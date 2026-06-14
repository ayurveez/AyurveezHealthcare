/**
 * Shared Type Definitions for Ayurveez Healthcare
 */

export interface Product {
  id: string;
  title: string;
  price: number;
  shortDetail: string;
  longDetail: string;
  category: 'supplements' | 'cosmetics' | 'immunity' | 'wellness' | 'medicine';
  image: string;
  benefits: string[];
  scientificName?: string;
  dosage?: string;
  rating: number;
  discount?: number;
  isOutOfStock?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  degree: string;
  experience: string;
  specialty: string;
  bio: string;
  image: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  prakrutiType?: string;
}

export interface PrakrutiQuestion {
  id: number;
  category: string;
  question: string;
  options: {
    text: string;
    value: string; // short abbreviation like V, P, K
    dosha: 'vata' | 'pitta' | 'kapha';
  }[];
}

export interface Appointment {
  id: string;
  patientName: string;
  patientAge: number;
  patientOccupation: string;
  patientAddress: string;
  chiefComplaint: string;
  prakruti: string;
  pregnant: boolean;
  notesByPatient?: string;
  status: 'Waiting' | 'Checked';
  type: 'Online' | 'Offline';
  date: string;
  time: string;
  diagnosisNotes?: string;
  recommendedMedicines?: string[];
  followUpDate?: string;
  checkedAt?: string;
  contactNumber: string;
}

export interface PrakrutiAnalysis {
  dominantDosha: 'Vata' | 'Pitta' | 'Kapha' | 'Vata-Pitta' | 'Pitta-Kapha' | 'Vata-Kapha' | 'Tridosha';
  scores: {
    vata: number;
    pitta: number;
    kapha: number;
  };
  dietAdvice: {
    favor: string[];
    avoid: string[];
    customRecipe: string;
  };
  lifestyleAdvice: string[];
  recommendedCombos: string[];
  geminiEnhanced?: boolean;
  summary: string;
}
