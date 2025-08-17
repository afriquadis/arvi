import React from 'react';
import type { SymptomCategory, Symptom } from './types';
import { LungsIcon, StomachIcon, BrainIcon, BodyIcon, UrinaryIcon, SkinIcon, FemaleIcon, MaleIcon } from './components/icons/CategoryIcons';

export const SYMPTOM_CATEGORIES: SymptomCategory[] = [
  {
    id: 'general',
    name: 'Général',
    icon: React.createElement(BodyIcon, null),
    colorClass: 'brand-orange',
    symptoms: [
      { id: 'fatigue', name: 'Fatigue intense / Épuisement', weight: 5 },
      { id: 'fever', name: 'Fièvre', weight: 4 },
      { id: 'headache', name: 'Maux de tête', weight: 3 },
      { id: 'weight_loss', name: 'Perte de poids inexpliquée', weight: 5 },
      { id: 'excessive_thirst', name: 'Soif excessive', weight: 4 },
      { id: 'frequent_urination', name: 'Envie fréquente d\'uriner', weight: 4 },
      { id: 'dizziness', name: 'Vertiges / Étourdissements', weight: 3 },
      { id: 'pallor', name: 'Pâleur de la peau', weight: 4 },
      { id: 'chills', name: 'Frissons', weight: 4 },
      { id: 'sweating', name: 'Sueurs (notamment nocturnes)', weight: 3 },
    ],
  },
  {
    id: 'digestive',
    name: 'Digestif',
    icon: React.createElement(StomachIcon, null),
    colorClass: 'brand-orange',
    symptoms: [
      { id: 'abdominal_pain', name: 'Douleurs abdominales', weight: 5 },
      { id: 'nausea', name: 'Nausées / Vomissements', weight: 4 },
      { id: 'bloating', name: 'Ballonnements / Gaz', weight: 2 },
      { id: 'heartburn', name: 'Brûlures d\'estomac', weight: 3 },
      { id: 'diarrhea', name: 'Diarrhée', weight: 3 },
      { id: 'constipation', name: 'Constipation', weight: 2 },
      { id: 'loss_of_appetite', name: 'Perte d\'appétit', weight: 4 },
    ],
  },
  {
    id: 'respiratory',
    name: 'Respiratoire',
    icon: React.createElement(LungsIcon, null),
    colorClass: 'brand-orange',
    symptoms: [
      { id: 'cough', name: 'Toux sèche ou grasse', weight: 4 },
      { id: 'shortness_of_breath', name: 'Essoufflement', weight: 5 },
      { id: 'sore_throat', name: 'Mal de gorge', weight: 3 },
      { id: 'nasal_congestion', name: 'Nez bouché / qui coule', weight: 2 },
    ],
  },
  {
    id: 'urinary',
    name: 'Urinaire',
    icon: React.createElement(UrinaryIcon, null),
    colorClass: 'brand-orange',
    symptoms: [
        { id: 'urinary_pain', name: 'Douleur ou brûlure en urinant', weight: 5 },
        { id: 'urinary_urgency', name: 'Besoin urgent et fréquent d\'uriner', weight: 4 },
        { id: 'dark_urine', name: 'Urine trouble, foncée ou odorante', weight: 3 },
        { id: 'blood_in_urine', name: 'Sang dans les urines', weight: 5 },
    ],
  },
  {
    id: 'skin_hair',
    name: 'Peau & Cheveux',
    icon: React.createElement(SkinIcon, null),
    colorClass: 'brand-orange',
    symptoms: [
        { id: 'rash', name: 'Éruptions cutanées / Rougeurs', weight: 4 },
        { id: 'itching', name: 'Démangeaisons intenses', weight: 3 },
        { id: 'acne', name: 'Acné sévère ou persistante', weight: 2 },
        { id: 'hair_loss', name: 'Perte de cheveux anormale', weight: 4 },
    ],
  },
  {
    id: 'gyneco',
    name: 'Gynécologie',
    icon: React.createElement(FemaleIcon, null),
    colorClass: 'brand-orange',
    symptoms: [
        { id: 'period_pain', name: 'Douleurs menstruelles intenses', weight: 4 },
        { id: 'irregular_periods', name: 'Règles irrégulières', weight: 5 },
        { id: 'vaginal_discharge', name: 'Pertes inhabituelles', weight: 3 },
        { id: 'hot_flashes', name: 'Bouffées de chaleur', weight: 4 },
    ],
  },
   {
    id: 'virility',
    name: 'Virilité',
    icon: React.createElement(MaleIcon, null),
    colorClass: 'brand-orange',
    symptoms: [
        { id: 'low_libido', name: 'Baisse de la libido', weight: 5 },
        { id: 'erectile_dysfunction', name: 'Troubles de l\'érection', weight: 5 },
        { id: 'prostate_issues', name: 'Difficultés à uriner (jet faible)', weight: 4 },
    ],
  },
  {
    id: 'mood',
    name: 'Humeur',
    icon: React.createElement(BrainIcon, null),
    colorClass: 'brand-orange',
    symptoms: [
      { id: 'irritability', name: 'Irritabilité / Changement d\'humeur', weight: 3 },
      { id: 'concentration_issues', name: 'Difficultés de concentration', weight: 4 },
      { id: 'blurred_vision', name: 'Vision floue', weight: 2 },
      { id: 'anxiety', name: 'Anxiété / Stress', weight: 3 },
      { id: 'sleep_disturbances', name: 'Troubles du sommeil', weight: 4 },
    ],
  },
];

export const ALL_SYMPTOMS: Symptom[] = SYMPTOM_CATEGORIES.flatMap(cat => cat.symptoms);