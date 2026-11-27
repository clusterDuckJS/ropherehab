export interface ClinicInfo {
  name: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  faxDisplay: string;
  email: string;
  addressLine1: string;
  addressCityLine: string;
  fullAddress: string;
  hoursSummary: string;
  establishedYear: number;
  mapsQueryUrl: string;
  mapsEmbedUrl: string;
}

export interface RehabPillar {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
  headerTone: 'honey' | 'ivory';
}

export interface CareProcessStep {
  step: number;
  title: string;
  summary: string;
  detail: string;
}

export type ModalityCategory =
  | 'All'
  | 'Manual & Needling'
  | 'Exercise & Posture'
  | 'Electro & Bracing';

export interface TherapeuticModality {
  id: string;
  name: string;
  category: Exclude<ModalityCategory, 'All'>;
  description: string;
  tone: 'honey' | 'taupe';
}

export interface CredentialItem {
  id: string;
  title: string;
  detail: string;
}

export interface PatientReview {
  id: string;
  patientName: string;
  therapistName?: string;
  headline: string;
  quote: string;
  rating: number;
  visitContext: string;
}

export const CLINIC_INFO: ClinicInfo = {
  name: 'Rophe Rehab',
  tagline: 'Belleville Physiotherapy',
  phoneDisplay: '613.689.8000',
  phoneHref: 'tel:+16136898000',
  faxDisplay: '613.689.8100',
  email: 'info@ropherehab.ca',
  addressLine1: '415 Maitland Drive, Unit 3',
  addressCityLine: 'Belleville, ON K8N 0N4',
  fullAddress: '415 Maitland Drive, Unit 3, Belleville ON K8N 0N4',
  hoursSummary: 'By-appointment morning & evening hours',
  establishedYear: 2009,
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=415+Maitland+Drive+Unit+3+Belleville+ON+K8N+0N4',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=415+Maitland+Drive,+Unit+3,+Belleville,+ON+K8N+0N4&output=embed',
};

export const HERO_TRUST_BADGES: string[] = [
  'Serving Quinte Since 2009',
  'WSIB Registered & Direct Billing',
  'Morning & Evening Hours',
];

export const REHAB_PILLARS: RehabPillar[] = [
  {
    id: 'injury-rehabilitation',
    number: '1',
    title: 'Injury Rehabilitation',
    description:
      'Workplace, sports, and daily injury recovery programs restoring full mobility.',
    highlights: ['WSIB workplace injuries', 'Sports & sprain recovery', 'Return-to-work conditioning'],
    headerTone: 'honey',
  },
  {
    id: 'pain-management',
    number: '2',
    title: 'Pain Management',
    description:
      'Targeted acute and chronic musculoskeletal pain relief plans.',
    highlights: ['Back, neck & joint care', 'Evidence-based pain relief', 'Root-cause assessment'],
    headerTone: 'ivory',
  },
  {
    id: 'neurological-care',
    number: '3',
    title: 'Neurological Care',
    description:
      'Specialized functional mobility, balance, and neurological support.',
    highlights: ['Gait & functional retraining', 'Neuromuscular coordination', 'Tailored pacing plans'],
    headerTone: 'honey',
  },
  {
    id: 'post-surgical-rehab',
    number: '4',
    title: 'Post-Surgical Rehab',
    description:
      'Structured post-operative strength and range-of-motion restoration.',
    highlights: ['Joint replacement protocols', 'Tendon & ligament rebuild', 'Milestone tracking'],
    headerTone: 'ivory',
  },
  {
    id: 'balance-vestibular',
    number: '5',
    title: 'Balance & Vestibular',
    description:
      'Dizziness, vertigo, equilibrium stability, and fall prevention care.',
    highlights: ['Vertigo & BPPV relief', 'Gaze & balance retraining', 'Senior fall prevention'],
    headerTone: 'ivory',
  },
  {
    id: 'pelvic-health',
    number: '6',
    title: 'Male & Female Pelvic Health',
    description:
      'Private, compassionate pelvic floor physiotherapy for all genders.',
    highlights: ['Discreet one-on-one rooms', 'Core & pelvic stability', 'Pre/post-natal & pelvic pain'],
    headerTone: 'honey',
  },
];

export const CARE_PROCESS_STEPS: CareProcessStep[] = [
  {
    step: 1,
    title: 'Personalized Assessments & Re-examination',
    summary: 'Unhurried one-on-one evaluation of how you move, feel, and live.',
    detail:
      'We take time to listen to your health history, pinpoint the root cause of discomfort, and continuously re-examine progress at key checkpoints.',
  },
  {
    step: 2,
    title: 'Pain Relief Strategies',
    summary: 'Targeted manual therapy, dry needling, and gentle modalities.',
    detail:
      'Your physiotherapist pairs hands-on techniques with evidence-based modalities to calm irritation and restore comfortable range of motion.',
  },
  {
    step: 3,
    title: 'Preventive Care & Discharge Planning',
    summary: 'Sustainable strength, ergonomics, and lifelong self-management.',
    detail:
      'Before discharge, you leave with a clear, monitored home program and practical ergonomic habits so your recovery lasts long-term.',
  },
];

export const THERAPEUTIC_MODALITIES: TherapeuticModality[] = [
  {
    id: 'education-exercise',
    name: 'Education & Exercise Prescription',
    category: 'Exercise & Posture',
    description:
      'Clear biomechanical coaching paired with progressive exercises tailored to your daily routine and recovery pace.',
    tone: 'honey',
  },
  {
    id: 'monitored-home-programs',
    name: 'Monitored Home Programs',
    category: 'Exercise & Posture',
    description:
      'Guided at-home movement plans regularly reviewed and adapted during your follow-up clinic visits.',
    tone: 'taupe',
  },
  {
    id: 'postural-ergonomics',
    name: 'Postural & Ergonomics Training',
    category: 'Exercise & Posture',
    description:
      'Practical workstation, lifting, and posture adjustments that reduce recurring strain at work and home.',
    tone: 'taupe',
  },
  {
    id: 'rom-strengthening',
    name: 'ROM / Strengthening / Proprioception',
    category: 'Exercise & Posture',
    description:
      'Restores joint range of motion, muscular endurance, and joint-position stability after injury or surgery.',
    tone: 'honey',
  },
  {
    id: 'electro-thermal',
    name: 'IFC, TENS, Laser, Ultrasound, Heat/Cold',
    category: 'Electro & Bracing',
    description:
      'Non-invasive therapeutic modalities to ease acute inflammation, support tissue healing, and modulate pain.',
    tone: 'honey',
  },
  {
    id: 'gunn-ims',
    name: 'Gunn IMS / Dry Needling',
    category: 'Manual & Needling',
    description:
      'Precision intramuscular stimulation targeting stubborn myofascial trigger points and neuropathic muscle tension.',
    tone: 'taupe',
  },
  {
    id: 'kinesio-taping',
    name: 'Kinesio Taping',
    category: 'Electro & Bracing',
    description:
      'Supportive elastic taping that assists joint alignment, reduces swelling, and promotes confident movement.',
    tone: 'taupe',
  },
  {
    id: 'mckenzie-manual',
    name: 'McKenzie Manual Therapy',
    category: 'Manual & Needling',
    description:
      'Evidence-backed mechanical diagnosis and directional spine/extremity therapy for lasting disc and joint relief.',
    tone: 'honey',
  },
  {
    id: 'graston-myofascial',
    name: 'Graston & Myofascial Release',
    category: 'Manual & Needling',
    description:
      'Instrument-assisted and hands-on soft-tissue mobilization to break up adhesions and restore smooth gliding.',
    tone: 'honey',
  },
  {
    id: 'custom-braces',
    name: 'Custom Braces & Lumbar Supports',
    category: 'Electro & Bracing',
    description:
      'Individually fitted orthopedic braces and lumbar supports designed to stabilize healing joints during activity.',
    tone: 'taupe',
  },
];

export const CLINIC_CREDENTIALS: CredentialItem[] = [
  {
    id: 'ontario-licensed',
    title: '2 Ontario-Licensed Physiotherapists',
    detail: 'Registered physiotherapists in good standing with over 25 years of combined clinical experience.',
  },
  {
    id: 'wsib-electronic',
    title: 'WSIB Electronic Submissions',
    detail: 'Registered WSIB clinic providing direct electronic report submissions for workplace injuries.',
  },
  {
    id: 'direct-billing',
    title: 'Direct Insurance Billing',
    detail: 'Seamless direct billing to major extended health insurers so you can focus on recovery.',
  },
  {
    id: 'flexible-hours',
    title: 'Morning & Evening Appointments',
    detail: 'By-appointment morning and evening hours designed to fit work and family schedules.',
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'sambhu-s',
    patientName: 'Sambhu S.',
    therapistName: 'John Joy',
    headline: '8-year hamstring & calf injury resolved in 5 visits',
    quote:
      'After living with a persistent hamstring and calf injury for eight years, Therapist John Joy identified the underlying issue and helped resolve it in just five focused visits.',
    rating: 5,
    visitContext: 'Verified Patient Review • Therapist John Joy',
  },
  {
    id: 'mathew-e',
    patientName: 'Mathew E.',
    therapistName: 'John Joy',
    headline: 'Unhurried care & thoughtful follow-up calls',
    quote:
      'John Joy provides genuinely unhurried, one-on-one care. Even the personal follow-up calls between sessions showed how invested the clinic is in my steady recovery.',
    rating: 5,
    visitContext: 'Verified Patient Review • Therapist John Joy',
  },
  {
    id: 'vera-lamb-pressick',
    patientName: 'Vera Lamb Pressick',
    headline: 'Compassionate care that treats the whole person',
    quote:
      'From the warm welcome at reception to attentive, personalized physiotherapy sessions, Rophe Rehab makes you feel heard, supported, and confident moving again.',
    rating: 5,
    visitContext: 'Verified Belleville Patient Review',
  },
];
