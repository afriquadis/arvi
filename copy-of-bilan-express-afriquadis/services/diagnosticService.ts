import { GoogleGenAI, Type } from "@google/genai";
import { ALL_SYMPTOMS } from '../constants';
import type { DiagnosticReport, DiagnosticResultItem, Symptom, Pathology } from '../types';

// This is the shape of the data we expect the AI to return.
interface AiDiagnosticResultItem {
  pathology: Omit<Pathology, 'id' | 'symptoms'>;
  score: number;
  matchingSymptoms: string[];
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Defines the JSON structure we want the AI to respond with.
const responseSchema = {
    type: Type.ARRAY,
    description: "A list of the top 3 most likely pathologies based on the symptoms.",
    items: {
      type: Type.OBJECT,
      properties: {
        pathology: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Name of the pathology." },
            description: { type: Type.STRING, description: "A brief description of the pathology." },
            productKit: {
              type: Type.ARRAY,
              description: "A recommended product kit. Should contain exactly one item.",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Invent a plausible 'Pack' name, e.g., 'Pack Confort Digestif'." },
                  description: { type: Type.STRING, description: "A brief description, e.g., '3 produits • Traitement complet'." },
                  price: { type: Type.STRING, description: "Invent a plausible price in FCFA, e.g., '35 000 FCFA'." },
                },
              }
            },
            lifestyleAdvice: {
              type: Type.ARRAY,
              description: "A list of 3-4 practical lifestyle advice points.",
              items: { type: Type.STRING }
            },
            urgency: {
                type: Type.STRING,
                description: "The medical urgency level. Must be one of: 'faible', 'modérée', 'élevée'.",
            },
            categoryTag: { type: Type.STRING, description: "A short category tag for the pathology, e.g., 'Digestif', 'Métabolique'." },
          },
        },
        score: {
          type: Type.INTEGER,
          description: "A confidence score from 0 to 100 representing how well the symptoms match the pathology."
        },
        matchingSymptoms: {
           type: Type.ARRAY,
           description: "From the original list of user symptoms, list which ones are most relevant for this pathology.",
           items: { type: Type.STRING }
        }
      },
    }
};

const getSymptomById = (id: string): Symptom | undefined => ALL_SYMPTOMS.find(s => s.id === id);
const getSymptomByName = (name: string): Symptom | undefined => ALL_SYMPTOMS.find(s => s.name.trim().toLowerCase() === name.trim().toLowerCase());

export async function getDiagnostic(selectedSymptomIds: string[]): Promise<DiagnosticReport> {
  const selectedSymptomsDetails: Symptom[] = selectedSymptomIds
    .map(getSymptomById)
    .filter((s): s is Symptom => s !== undefined);

  if (selectedSymptomIds.length === 0) {
    return { results: [], selectedSymptoms: selectedSymptomsDetails };
  }

  const selectedSymptomNames = selectedSymptomsDetails.map(s => s.name).join(', ');

  const systemInstruction = "You are a helpful assistant for AFRIQUADIS, a natural products company. You provide preliminary health assessments based on user-provided symptoms. Your analysis is for informational purposes only and is not a substitute for professional medical advice. For product recommendations, you must invent a plausible 'Pack' name related to the pathology, describe it as containing '2 à 4 produits' for a 'Traitement complet', and invent a price in 'FCFA'. Ensure your response strictly adheres to the requested JSON schema.";

  const prompt = `Analyze the following symptoms: ${selectedSymptomNames}. Based on these, provide a report with the top 3 most likely pathologies. Respond with ONLY a valid JSON array that conforms to the provided schema.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema,
      },
    });

    const aiResults: AiDiagnosticResultItem[] = JSON.parse(response.text);

    const results: DiagnosticResultItem[] = aiResults.map(item => ({
      pathology: {
        ...item.pathology,
        id: item.pathology.name.toLowerCase().replace(/\s/g, '_'), // Create a simple ID
        symptoms: [], // Not needed for display, but completes the type
      },
      score: item.score,
      matchingSymptoms: item.matchingSymptoms
        .map(name => getSymptomByName(name))
        .filter((s): s is Symptom => s !== undefined),
    }));

    return {
      results,
      selectedSymptoms: selectedSymptomsDetails
    };

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // Return an empty report on error, which the UI will handle gracefully.
    return {
      results: [],
      selectedSymptoms: selectedSymptomsDetails
    };
  }
}