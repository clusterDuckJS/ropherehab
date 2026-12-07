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
  longDescription: string;
  tags: string[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface CareProcessStep {
  step: number;
  title: string;
  summary: string;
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
}

export interface AccordionItem {
  code: string;
  question: string;
  answer: string;
}

export interface PatientReview {
  id: string;
  initial: string;
  patientName: string;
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

export const REHAB_PILLARS: RehabPillar[] = [
  {
    id: 'injury-rehabilitation',
    number: '01',
    title: 'Injury Rehabilitation',
    description: 'Workplace, sports, and daily injury rehabilitation focused on restoring mobility.',
    longDescription:
      'Focused, one-on-one rehabilitation for WSIB workplace injuries, athletic sprains, and everyday strains—building strength safely back to full activity.',
    tags: ['WSIB Injuries', 'Sports Sprains', 'Return-to-Work'],
    image: {
      src: './images/injury-rehab-sports.jpg',
      alt: 'Physiotherapist assessing an athlete knee injury on the field',
      width: 1800,
      height: 1334,
    },
  },
  {
    id: 'pain-management',
    number: '02',
    title: 'Pain Management',
    description: 'Targeted acute and chronic musculoskeletal pain management plans.',
    longDescription:
      'Root-cause clinical assessment paired with McKenzie manual therapy, Gunn IMS / dry needling, and gentle modalities to help manage and reduce stubborn neck, back, and joint pain.',
    tags: ['Back & Neck', 'Gunn IMS', 'Manual Relief'],
    image: {
      src: './images/pain-management-care.jpg',
      alt: 'Clinician performing hands-on elbow and shoulder range-of-motion assessment',
      width: 1920,
      height: 1280,
    },
  },
  {
    id: 'neurological-care',
    number: '03',
    title: 'Neurological Care',
    description: 'Specialized functional mobility, balance, and neurological support.',
    longDescription:
      'Patient, milestone-driven neuromuscular retraining designed to improve gait confidence, coordination, and independence in daily routines.',
    tags: ['Gait Retraining', 'Mobility Pacing', 'Functional Care'],
    image: {
      src: './images/active-recovery-seniors.jpg',
      alt: 'Smiling older couple walking outdoors with steady confidence',
      width: 1920,
      height: 1277,
    },
  },
  {
    id: 'post-surgical-rehab',
    number: '04',
    title: 'Post-Surgical Rehab',
    description: 'Structured post-operative strength and range-of-motion restoration.',
    longDescription:
      'Coordinated post-operative protocols for joint replacements, ligament reconstructions, and spinal procedures—progressing at your tissue healing pace.',
    tags: ['Joint Replacement', 'Tendon Rebuild', 'ROM Milestones'],
    image: {
      src: './images/post-surgical-recovery.jpg',
      alt: 'Smiling swimmer returning to active movement in a pool',
      width: 1920,
      height: 1280,
    },
  },
  {
    id: 'balance-vestibular',
    number: '05',
    title: 'Balance & Vestibular',
    description: 'Dizziness, vertigo, equilibrium stability, and fall prevention care.',
    longDescription:
      'Targeted vestibular maneuvers for BPPV and vertigo, gaze-stabilization exercises, and progressive balance conditioning to reduce fall risk.',
    tags: ['Vertigo / BPPV', 'Equilibrium', 'Fall Prevention'],
    image: {
      src: './images/active-cycling-wellness.jpg',
      alt: 'Active older adults cycling comfortably along an autumn path',
      width: 1920,
      height: 1281,
    },
  },
  {
    id: 'pelvic-health',
    number: '06',
    title: 'Male & Female Pelvic Health',
    description: 'Private, compassionate pelvic floor physiotherapy for all genders.',
    longDescription:
      'Discreet, one-on-one pelvic floor rehabilitation in private treatment rooms—supporting core stability, continence, pre/post-natal recovery, and pelvic pain management.',
    tags: ['Private Suites', 'All Genders', 'Core Stability'],
    image: {
      src: './images/pelvic-health-care.jpg',
      alt: 'Calm, confident woman standing against a clean neutral studio wall',
      width: 1920,
      height: 1280,
    },
  },
];

export const CARE_PROCESS_STEPS: CareProcessStep[] = [
  {
    step: 1,
    title: 'Personalized Assessments & Re-examination',
    summary: 'Unhurried evaluation of your movement and history with ongoing progress checks.',
  },
  {
    step: 2,
    title: 'Pain Relief Strategies',
    summary: 'Targeted manual therapy, dry needling, and soothing modalities tailored to you.',
  },
  {
    step: 3,
    title: 'Preventive Care & Discharge Planning',
    summary: 'Monitored home exercises and ergonomics so your recovery lasts long-term.',
  },
];

export const THERAPEUTIC_MODALITIES: TherapeuticModality[] = [
  {
    id: 'education-exercise',
    name: 'Education & Exercise Prescription',
    category: 'Exercise & Posture',
    description: 'Progressive movements matched to your daily pace.',
  },
  {
    id: 'monitored-home-programs',
    name: 'Monitored Home Programs',
    category: 'Exercise & Posture',
    description: 'Guided at-home routines reviewed every visit.',
  },
  {
    id: 'postural-ergonomics',
    name: 'Postural & Ergonomics Training',
    category: 'Exercise & Posture',
    description: 'Workstation and lifting habits that prevent strain.',
  },
  {
    id: 'rom-strengthening',
    name: 'ROM / Strengthening / Proprioception',
    category: 'Exercise & Posture',
    description: 'Restores joint motion, strength, and stability.',
  },
  {
    id: 'electro-thermal',
    name: 'IFC, TENS, Laser, Ultrasound, Heat/Cold',
    category: 'Electro & Bracing',
    description: 'Soothing modalities to calm inflammation and pain.',
  },
  {
    id: 'gunn-ims',
    name: 'Gunn IMS / Dry Needling',
    category: 'Manual & Needling',
    description:
      'Performed by a registered physiotherapist trained and rostered with the College of Physiotherapists of Ontario to target deep myofascial trigger points.',
  },
  {
    id: 'kinesio-taping',
    name: 'Kinesio Taping',
    category: 'Electro & Bracing',
    description: 'Supportive taping reducing swelling during movement.',
  },
  {
    id: 'mckenzie-manual',
    name: 'McKenzie Manual Therapy',
    category: 'Manual & Needling',
    description: 'Directional spine and joint therapy for disc relief.',
  },
  {
    id: 'graston-myofascial',
    name: 'Graston & Myofascial Release',
    category: 'Manual & Needling',
    description: 'Soft-tissue mobilization restoring smooth tissue glide.',
  },
  {
    id: 'custom-braces',
    name: 'Custom Braces & Lumbar Supports',
    category: 'Electro & Bracing',
    description: 'Fitted orthopedic supports stabilizing healing joints.',
  },
];

export const BILLING_ACCORDIONS: AccordionItem[] = [
  {
    code: '01',
    question: 'Do you offer direct insurance billing?',
    answer:
      'Yes. Rophe Rehab provides direct billing to most major extended health insurance providers so you spend less time managing paperwork and out-of-pocket claims.',
  },
  {
    code: '02',
    question: 'Are you registered with WSIB?',
    answer:
      'Yes. We are a WSIB-registered clinic in Belleville and handle direct electronic WSIB report submissions for workplace injuries.',
  },
  {
    code: '03',
    question: 'Who provides treatment at Rophe Rehab?',
    answer:
      'All care is delivered one-on-one by our 2 Ontario-licensed registered physiotherapists in good standing, bringing over 25 years of combined clinical experience.',
  },
];

export const VISIT_FAQS: AccordionItem[] = [
  {
    code: '01',
    question: 'Do I need a doctor’s referral for physiotherapy?',
    answer:
      'No physician referral is required to book an assessment with a registered physiotherapist in Ontario, though some extended health insurers ask for one for reimbursement.',
  },
  {
    code: '02',
    question: 'What hours are available for appointments?',
    answer:
      'We offer flexible by-appointment morning and evening hours so you can schedule physiotherapy around work, school, and family commitments.',
  },
  {
    code: '03',
    question: 'What should I bring or wear to my first visit?',
    answer:
      'Please wear comfortable, loose-fitting clothing that allows easy movement of the area being assessed, along with any extended health insurance or WSIB claim details.',
  },
  {
    code: '04',
    question: 'Where are you located and is parking available?',
    answer:
      'We are located at 415 Maitland Drive, Unit 3, Belleville, ON K8N 0N4 with ground-floor access and free patient parking right outside the clinic.',
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'sambhu-s',
    initial: 'S',
    patientName: 'Sambhu S.',
    headline: 'Attentive care for a long-standing hamstring & calf injury',
    quote:
      'After living with a persistent hamstring and calf injury for eight years, Physiotherapist John Joy took the time to assess the root cause and guide a focused recovery plan.',
    rating: 5,
    visitContext: 'Verified Patient • Physiotherapist John Joy',
  },
  {
    id: 'mathew-e',
    initial: 'M',
    patientName: 'Mathew E.',
    headline: 'Unhurried care & personal follow-up calls',
    quote:
      'John Joy provides genuinely unhurried, one-on-one sessions and even makes thoughtful follow-up calls between appointments to check how I am progressing.',
    rating: 5,
    visitContext: 'Verified Patient • Physiotherapist John Joy',
  },
  {
    id: 'vera-lamb-pressick',
    initial: 'V',
    patientName: 'Vera Lamb Pressick',
    headline: 'Compassionate care that treats the whole person',
    quote:
      'From the warm welcome at reception to attentive, personalized physiotherapy, Rophe Rehab makes you feel heard, supported, and confident moving again.',
    rating: 5,
    visitContext: 'Verified Belleville Patient',
  },
];
