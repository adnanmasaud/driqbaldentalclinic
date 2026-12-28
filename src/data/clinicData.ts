export type ServiceCategory = 'all' | 'preventive' | 'restorative' | 'cosmetic';

export interface DentalService {
  id: string;
  number: string;
  title: string;
  description: string;
  category: Exclude<ServiceCategory, 'all'>;
  iconName:
    | 'stethoscope'
    | 'sparkles'
    | 'smile'
    | 'sun'
    | 'shield'
    | 'layers'
    | 'heart-pulse'
    | 'wrench';
}

export interface ClinicGalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: string;
}

export const CLINIC_INFO = {
  name: 'BrightSmile Dental Care',
  shortName: 'BrightSmile',
  doctorName: 'Dr. Javaid Iqbal',
  doctorTitle: 'Senior Dental Surgeon',
  qualifications: 'BDS, MDS (Prosthodontics)',
  qualificationsShort: 'BDS, MDS',
  experienceYears: 10,
  experienceLabel: '10 Years of Clinical Experience',
  establishedYear: 2018,
  clinicType: 'Private Dental Clinic',
  location: 'Gulshan-e-Iqbal, Karachi, Pakistan',
  locationShort: 'Gulshan-e-Iqbal, Karachi',
  email: 'contact@brightsmile.demo',
  phoneDisplay: '+92 878300 12345',
  phoneHref: 'tel:+9287830012345',
  whatsappDigits: '9287830012345',
  hoursSummary: 'Mon – Sat, 10:00 AM – 8:00 PM',
  sundayStatus: 'Closed',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Gulshan-e-Iqbal,Karachi,Pakistan&t=&z=13&ie=UTF8&iwloc=&output=embed',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Gulshan-e-Iqbal+Karachi+Pakistan',
} as const;

export const WORKING_HOURS = [
  {day: 'Monday', hours: '10:00 AM – 8:00 PM', isOpen: true},
  {day: 'Tuesday', hours: '10:00 AM – 8:00 PM', isOpen: true},
  {day: 'Wednesday', hours: '10:00 AM – 8:00 PM', isOpen: true},
  {day: 'Thursday', hours: '10:00 AM – 8:00 PM', isOpen: true},
  {day: 'Friday', hours: '10:00 AM – 8:00 PM', isOpen: true},
  {day: 'Saturday', hours: '10:00 AM – 8:00 PM', isOpen: true},
  {day: 'Sunday', hours: 'Closed', isOpen: false},
] as const;

export const NAV_LINKS = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'services', label: 'Services'},
  {id: 'why-choose-us', label: 'Why Choose Us'},
  {id: 'reviews', label: 'Reviews'},
  {id: 'contact', label: 'Contact'},
] as const;

export const TRUST_HIGHLIGHTS = [
  {
    id: 'experience',
    numericTarget: 10,
    suffix: ' Years',
    displayValue: '10 Years',
    label: 'Clinical Experience',
    detail: 'General & advanced care',
    iconName: 'award' as const,
  },
  {
    id: 'established',
    numericTarget: 2018,
    suffix: '',
    displayValue: '2018',
    label: 'Established',
    detail: 'Serving Gulshan-e-Iqbal',
    iconName: 'calendar' as const,
  },
  {
    id: 'qualifications',
    numericTarget: null,
    suffix: '',
    displayValue: 'BDS, MDS',
    label: 'Professional Qualifications',
    detail: 'Prosthodontics focus',
    iconName: 'graduation' as const,
  },
  {
    id: 'availability',
    numericTarget: 6,
    suffix: ' Days',
    displayValue: '6 Days',
    label: 'Weekly Availability',
    detail: 'Monday to Saturday',
    iconName: 'clock' as const,
  },
];

/**
 * Editable clinic service list. Confirm availability of individual procedures
 * directly with BrightSmile Dental Care before publishing final copy.
 */
export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'general-dentistry',
    number: '01',
    title: 'General Dentistry',
    description: 'Routine dental examinations and general oral healthcare.',
    category: 'preventive',
    iconName: 'stethoscope',
  },
  {
    id: 'dental-cleaning-scaling',
    number: '02',
    title: 'Dental Cleaning & Scaling',
    description: 'Professional cleaning to support healthy teeth and gums.',
    category: 'preventive',
    iconName: 'sparkles',
  },
  {
    id: 'cosmetic-dentistry',
    number: '03',
    title: 'Cosmetic Dentistry',
    description: 'Dental treatments focused on improving smile aesthetics.',
    category: 'cosmetic',
    iconName: 'smile',
  },
  {
    id: 'teeth-whitening',
    number: '04',
    title: 'Teeth Whitening',
    description:
      'Professional approaches to improving the appearance of tooth color.',
    category: 'cosmetic',
    iconName: 'sun',
  },
  {
    id: 'dental-crowns-bridges',
    number: '05',
    title: 'Dental Crowns & Bridges',
    description: 'Restorative solutions for damaged or missing teeth.',
    category: 'restorative',
    iconName: 'shield',
  },
  {
    id: 'dental-implants',
    number: '06',
    title: 'Dental Implants',
    description: 'Information about tooth replacement solutions.',
    category: 'restorative',
    iconName: 'layers',
  },
  {
    id: 'root-canal-treatment',
    number: '07',
    title: 'Root Canal Treatment',
    description:
      'Treatment focused on addressing infection or damage inside a tooth.',
    category: 'restorative',
    iconName: 'heart-pulse',
  },
  {
    id: 'prosthodontics',
    number: '08',
    title: 'Prosthodontics',
    description: 'Specialized dental restoration and replacement solutions.',
    category: 'restorative',
    iconName: 'wrench',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    id: 'experienced-surgeon',
    title: 'Experienced Dental Surgeon',
    description:
      'Care led by Dr. Javaid Iqbal, bringing 10 years of clinical experience to every consultation.',
    iconName: 'user-check' as const,
  },
  {
    id: 'qualifications',
    title: 'Professional Dental Qualifications',
    description:
      'Trained with BDS and MDS (Prosthodontics) credentials focused on oral health and restorative care.',
    iconName: 'graduation-cap' as const,
  },
  {
    id: 'comprehensive-care',
    title: 'General and Advanced Dental Care',
    description:
      'Structured around routine oral health checkups as well as restorative and prosthodontic care needs.',
    iconName: 'shield-check' as const,
  },
  {
    id: 'patient-focused',
    title: 'Patient-Focused Approach',
    description:
      'Clear communication and attentive consultations designed to keep every visit comfortable and calm.',
    iconName: 'heart-handshake' as const,
  },
  {
    id: 'location',
    title: 'Convenient Gulshan-e-Iqbal Location',
    description:
      'Accessible private clinic setting located in Gulshan-e-Iqbal, Karachi for local families and residents.',
    iconName: 'map-pin' as const,
  },
  {
    id: 'hours',
    title: 'Flexible Weekly Clinic Hours',
    description:
      'Open six days a week from Monday to Saturday, 10:00 AM – 8:00 PM, for daytime and evening visits.',
    iconName: 'clock' as const,
  },
];

export const MEDIA_ASSETS = {
  heroTreatmentRoom: '/src/assets/images/gallery_treatment_room_1797936512540.jpg',
  aboutInterior: '/src/assets/images/about_clinic_interior_1797936511707.jpg',
  doctorPortrait: '/src/assets/images/doctor_portrait_1797936513427.jpg',
  galleryReception: '/src/assets/images/gallery_reception_area_1797936514514.jpg',
  galleryEquipment: '/src/assets/images/gallery_dental_equipment_1797936513316.jpg',
} as const;

export const GALLERY_ITEMS: ClinicGalleryItem[] = [
  {
    id: 'reception-lounge',
    src: MEDIA_ASSETS.galleryReception,
    alt: 'Representative reception desk and serene patient waiting lounge with soft aqua accents',
    title: 'Reception & Waiting Lounge',
    caption: 'Calm, welcoming reception area designed for patient comfort.',
    category: 'Interior',
  },
  {
    id: 'treatment-suite',
    src: MEDIA_ASSETS.heroTreatmentRoom,
    alt: 'Representative modern dental treatment room with ergonomic white and teal chair',
    title: 'Treatment Room & Dental Chair',
    caption: 'Daylit treatment suite featuring a clean, ergonomic clinical layout.',
    category: 'Clinical Suite',
  },
  {
    id: 'clinical-instruments',
    src: MEDIA_ASSETS.galleryEquipment,
    alt: 'Representative sterilized dental instruments arranged neatly on a stainless steel tray',
    title: 'Clinical Hygiene & Preparation',
    caption: 'Orderly preparation focused on cleanliness and careful instrument handling.',
    category: 'Equipment',
  },
  {
    id: 'consultation-corridor',
    src: MEDIA_ASSETS.aboutInterior,
    alt: 'Representative contemporary dental clinic hallway with fluted aqua glass consultation room',
    title: 'Consultation Suite & Interior',
    caption: 'Private, well-lit consultation spaces supporting focused care.',
    category: 'Interior',
  },
];

export const APPOINTMENT_TIME_SLOTS = [
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '01:00 PM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
  '05:00 PM',
  '05:30 PM',
  '06:00 PM',
  '06:30 PM',
  '07:00 PM',
  '07:30 PM',
] as const;

export interface PatientReview {
  id: string;
  name: string;
  description: string;
}

/**
 * Sample patient reviews requested for layout preview.
 * Replace with verified patient feedback prior to live launch.
 */
export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'review-1',
    name: 'Ayesha Siddiqui',
    description:
      'Dr. Javaid Iqbal explained my treatment options clearly and took the time to answer every question. The clinic feels calm, clean, and welcoming from the moment you step in.',
  },
  {
    id: 'review-2',
    name: 'Bilal Ahmed',
    description:
      'I visited for a routine checkup and cleaning. Everything was organized, punctual, and comfortable. Having evening hours until 8 PM makes scheduling much easier.',
  },
  {
    id: 'review-3',
    name: 'Sana Tariq',
    description:
      'Very professional approach to dental restoration. My crown consultation felt unhurried and reassuring, and every step was communicated plainly before starting.',
  },
  {
    id: 'review-4',
    name: 'Kamran Qureshi',
    description:
      'Appreciated how easy it was to request an appointment over WhatsApp. The clinic environment is neat and quiet, and Dr. Javaid Iqbal made the entire visit stress-free.',
  },
  {
    id: 'review-5',
    name: 'Mariam Raza',
    description:
      'A reliable dental clinic right in Gulshan-e-Iqbal. The focus on hygiene and patient comfort really stood out during my consultation.',
  },
];

