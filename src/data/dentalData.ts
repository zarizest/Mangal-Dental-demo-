import { DentalService, Testimonial, BeforeAfterCase, DentalFAQ, TreatmentEstimateItem } from '../types';

export const CLINIC_INFO = {
  name: 'Mangal Dental',
  tagline: 'Advanced Dental Care & Implant Center',
  doctorName: 'Dr. Deepak',
  doctorQualification: 'BDS, MDS (Endodontics & Implantology)',
  doctorExperience: '14+ Years of Clinical Excellence',
  phone: '099600 60163',
  formattedPhone: '+91 99600 60163',
  whatsappNumber: '919960060163',
  email: 'care@mangaldental.com',
  address: {
    street: 'Dashmesh Nagar, New Usmanpura',
    city: 'Chhatrapati Sambhajinagar (Aurangabad)',
    state: 'Maharashtra',
    pincode: '431001',
    landmark: 'Near Usmanpura Circle',
    distanceNote: '1.9 km from City Center',
  },
  rating: 5.0,
  reviewCount: 31,
  openingHours: [
    { day: 'Monday – Saturday', time: '9:30 AM – 10:30 PM', isToday: true, open: true },
    { day: 'Sunday', time: '10:00 AM – 2:00 PM (Emergency by Call)', isToday: false, open: true },
  ],
  closesAt: '10:30 PM',
  status: 'Open Today',
  googleMapsShareUrl: 'https://share.google/XNOHeDpu3XsfJipgd',
  googleMapsEmbedQuery: 'Dashmesh Nagar, New Usmanpura, Chhatrapati Sambhajinagar, Maharashtra 431001',
  features: [
    '100% Painless Computerized Anesthesia',
    'Advanced Class-B Autoclave Sterilization',
    'Digital Low-Radiation Intraoral X-Rays',
    'German Implant Systems with Lifetime Warranty',
    'Transparent Pricing & 0% Interest EMI',
    'Emergency Walk-in Support'
  ]
};

export const SERVICES_DATA: DentalService[] = [
  {
    id: 'root-canal',
    title: 'Single-Sitting Rotary Root Canal',
    category: 'root-canal',
    shortDesc: 'Painless microscopic pulp treatment saving your natural tooth with high-precision apex locators.',
    fullDesc: 'Mangal Dental specializes in pain-free single-visit rotary endodontics. Using microscopic magnifiers and electronic apex locators, we clean infected root canals thoroughly with zero discomfort, followed by bio-inert 3D obturation.',
    duration: '35 - 45 mins',
    priceRange: '₹2,499 – ₹4,999',
    isPopular: true,
    isEmergency: true,
    icon: 'Activity',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
    benefits: [
      'Painless procedure with computer-assisted local anesthesia',
      'Completed in a single convenient appointment in 90% of cases',
      'Preserves original tooth structure and natural jawbone health',
      'Includes digital pre & post X-ray verification'
    ],
    procedureSteps: [
      'Digital diagnostic 3D X-ray mapping',
      'Gentle painless numbing of the target area',
      'Rotary precision cleaning & disinfection of root canals',
      'Biocompatible sealing & high-strength aesthetic post'
    ],
    recoveryTime: 'Immediate return to daily work (eat normally within 2 hours)',
    recommendedFor: 'Severe toothache, sensitivity to hot/cold, deep decay or trauma',
    anesthesiaLevel: 'Local Painless'
  },
  {
    id: 'dental-implants',
    title: 'Digital Dental Implants & Fixed Teeth',
    category: 'implants',
    shortDesc: 'Permanent titanium tooth replacement anchored firmly to the jaw with life-like ceramic crowns.',
    fullDesc: 'Replace one or multiple missing teeth with Grade-5 titanium implants that fuse seamlessly with the jawbone. We offer immediate loading implants and computer-guided placement for maximum precision and longevity.',
    duration: '45 - 60 mins',
    priceRange: '₹18,000 – ₹35,000',
    isPopular: true,
    icon: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
    benefits: [
      'Permanent solution that looks, feels, and bites like natural teeth',
      'Prevents facial sagging and jawbone deterioration',
      'No trimming needed on adjacent healthy teeth',
      'Lifetime manufacturer warranty on implant screws'
    ],
    procedureSteps: [
      'CBCT Bone density scan & 3D virtual planning',
      'Keyhole surgical placement of titanium fixture',
      'Osseointegration healing period or immediate temp crown',
      'Custom CAD/CAM Zirconia crown delivery & fitment'
    ],
    recoveryTime: '24 - 48 hours for soft tissue healing',
    recommendedFor: 'Missing teeth, loose dentures, difficulty in chewing food',
    anesthesiaLevel: 'Local Painless'
  },
  {
    id: 'teeth-whitening',
    title: 'Laser Teeth Whitening & Smile Design',
    category: 'cosmetic',
    shortDesc: 'Instant 6–8 shades brighter smile in under 45 minutes using cold-blue LED whitening technology.',
    fullDesc: 'Get rid of deep stains from tea, coffee, smoking, and age with our enamel-safe laser teeth whitening. We also provide customized porcelain veneers and composite bonding for celebrity smile design.',
    duration: '40 - 50 mins',
    priceRange: '₹3,500 – ₹8,000',
    isPopular: true,
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
    benefits: [
      'Enamel-safe pH neutral whitening gels with anti-sensitivity buffer',
      'Up to 8 shades lighter in a single relaxing session',
      'Long-lasting sparkle with included home touch-up maintenance kit',
      'Removes stubborn fluorosis and lifestyle stains'
    ],
    procedureSteps: [
      'Professional ultrasonic plaque & stain removal',
      'Gingival barrier gum protection coating',
      'Application of dental-grade whitening accelerator',
      'Cold LED light activation for 3 cycles of 12 minutes'
    ],
    recoveryTime: 'Instant results, zero downtime',
    recommendedFor: 'Yellowish teeth, wedding/event prep, coffee or tobacco stains',
    anesthesiaLevel: 'None'
  },
  {
    id: 'orthodontics-aligners',
    title: 'Clear Aligners & Invisible Braces',
    category: 'orthodontics',
    shortDesc: 'Discreet, removable clear aligners and ceramic clips for perfect teeth alignment without metal wires.',
    fullDesc: 'Correct crooked, spaced, or crowded teeth with custom 3D printed transparent aligners. Easily removable for meals and brushing, providing a virtually invisible path to a straight smile for teens and adults.',
    duration: 'Monthly checks (3–12 months)',
    priceRange: '₹22,000 – ₹65,000',
    icon: 'Smile',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
    benefits: [
      '100% invisible transparent medical-grade aligners',
      'Eat whatever you want by easily removing the trays',
      'No wire cuts, emergency poke wires, or diet restrictions',
      '3D digital simulation preview of your final smile before starting'
    ],
    procedureSteps: [
      'Digital 3D intraoral scanner impression',
      'AI-assisted orthodontist treatment plan & staging',
      'Delivery of custom aligner sets with wear guidance',
      'Periodic progress tracking every 4 to 6 weeks'
    ],
    recoveryTime: 'Adapts comfortably within 2–3 days',
    recommendedFor: 'Crowded teeth, gaps, overbite, underbite, crossbite',
    anesthesiaLevel: 'None'
  },
  {
    id: 'pediatric-dentistry',
    title: 'Child Dental Care & Preventive Dentistry',
    category: 'pediatric',
    shortDesc: 'Gentle, friendly dental care for toddlers and kids in a fun, reassuring environment.',
    fullDesc: 'We make visits enjoyable for little ones. Dr. Deepak uses child-friendly psychology to provide painless cavity fillings, fluoride treatments, pit & fissure sealants, and space maintainers.',
    duration: '20 - 30 mins',
    priceRange: '₹800 – ₹2,500',
    icon: 'Heart',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
    benefits: [
      'Anxiety-free, positive reinforcement clinic atmosphere',
      'Fluoride varnish to strengthen enamel against sugary snacks',
      'Preventive pit & fissure sealants preventing 80% of childhood cavities',
      'Gentle habit-breaking appliances (thumb sucking, tongue thrusting)'
    ],
    procedureSteps: [
      'Fun introductory interactive examination',
      'Gentle ultrasonic teeth cleaning',
      'Fluoride enamel protection shield application',
      'Reward badge and interactive oral hygiene coaching for kids'
    ],
    recoveryTime: 'Immediate',
    recommendedFor: 'Child tooth decay, milk tooth pain, routine checkups from age 1',
    anesthesiaLevel: 'Gentle Sedation'
  },
  {
    id: 'crowns-bridges',
    title: 'CAD/CAM Zirconia Crowns & Bridges',
    category: 'cosmetic',
    shortDesc: 'Metal-free, unbreakable German zirconia crowns precision-milled for natural chewing comfort.',
    fullDesc: 'Restore fractured or root-canal treated teeth with biocompatible, digitally designed zirconia crowns. They mimic natural tooth translucency and withstand maximum chewing pressure without chipping.',
    duration: '2 appointments (3 days apart)',
    priceRange: '₹3,500 – ₹10,500',
    icon: 'Award',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80',
    benefits: [
      '5 to 15-year warranty cards with authenticity scanner',
      '100% metal-free with no black gum lines over time',
      'High-strength monolithic zirconia for heavy back molars',
      'Custom shade matching with surrounding teeth'
    ],
    procedureSteps: [
      'Digital 3D intraoral optical scanning (no gooey trays)',
      'Computerized robotic CAD/CAM milling in certified dental lab',
      'Color tone, bite verification & precise marginal fitment',
      'Permanent high-bond adhesive cementation'
    ],
    recoveryTime: 'Normal chewing same evening',
    recommendedFor: 'Post-RCT teeth, cracked enamel, replacing old metal crowns',
    anesthesiaLevel: 'Local Painless'
  },
  {
    id: 'teeth-cleaning',
    title: 'Ultrasonic Scaling & Deep Polishing',
    category: 'general',
    shortDesc: 'Deep tartar, calculus, and nicotine stain removal preserving pink healthy gums and fresh breath.',
    fullDesc: 'Comprehensive gum health revitalization using piezoelectric ultrasonic micro-vibrations that dislodge hardened tartar without harming tooth enamel, followed by diamond paste polishing.',
    duration: '25 - 35 mins',
    priceRange: '₹999 – ₹1,800',
    icon: 'CheckCircle2',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
    benefits: [
      'Prevents gum bleeding, pyorrhea, and early tooth loosening',
      'Eliminates chronic bad breath (halitosis) bacteria',
      'Removes tough tea, tobacco, and gutkha stains safely',
      'Smoothens tooth surfaces preventing rapid bacterial recolonization'
    ],
    procedureSteps: [
      'Antiseptic chlorhexidine pre-rinse',
      'Piezoelectric water-cooled ultrasonic tartar scaling',
      'Interdental flossing and subgingival irrigation',
      'Fine silica abrasive paste rotary polishing'
    ],
    recoveryTime: 'Instant refreshed feeling',
    recommendedFor: 'Bleeding gums, yellow build-up, bad breath, annual routine care',
    anesthesiaLevel: 'None'
  },
  {
    id: 'wisdom-tooth',
    title: 'Painless Wisdom Tooth Extraction',
    category: 'emergency',
    shortDesc: 'Minimally invasive surgical removal of impacted wisdom teeth with rapid recovery protocols.',
    fullDesc: 'Impacted or horizontally tilted wisdom teeth causing jaw pain and swelling are gently extracted using Atraumatic surgical techniques. We prioritize minimal bone removal for swelling-free rapid recovery.',
    duration: '30 - 45 mins',
    priceRange: '₹2,500 – ₹5,500',
    isEmergency: true,
    icon: 'Zap',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
    benefits: [
      'Advanced computer numbing technique for 0% pain during procedure',
      'Minimizes post-procedure swelling and jaw stiffness',
      'Relieves chronic head, ear, and jaw aches caused by impaction',
      'Includes cold compression pack and postoperative medication guide'
    ],
    procedureSteps: [
      'High-resolution panoramic OPG / RVG nerve distance analysis',
      'Deep targeted painless local block anesthesia',
      'Atraumatic tooth sectioning with micro-surgical instruments',
      'Hemostatic sponge placement and dissolving micro-sutures'
    ],
    recoveryTime: '2 to 3 days for soft diet, rapid return to work',
    recommendedFor: 'Swelling behind molars, lockjaw, severe radiating lower jaw pain',
    anesthesiaLevel: 'Local Painless'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'rev-1',
    author: 'S. Kulkarni',
    rating: 5,
    date: '2 weeks ago',
    treatment: 'Root Canal Treatment & Zirconia Crown',
    quote: 'Professional treatment, hygienic clinic, and caring staff.',
    fullReview: 'I had severe tooth pain and was terrified of root canals. Dr. Deepak explained every single step calmly. The treatment was 100% painless! The clinic in New Usmanpura is exceptionally clean and well-maintained. Highly recommended for anyone in Sambhajinagar looking for honest dental care.',
    verifiedGoogle: true,
    doctorMention: 'Dr. Deepak',
    avatarBg: 'bg-teal-600'
  },
  {
    id: 'rev-2',
    author: 'Amitabh Deshmukh',
    rating: 5,
    date: '1 month ago',
    treatment: 'Dental Implants',
    quote: 'Doctor Deepak : Knowledge, great at his work, understands our needs.',
    fullReview: 'Got two dental implants done here. Dr. Deepak is truly a master of his craft. He didn’t push unnecessary treatments, gave transparent pricing options, and the implants feel just like my original teeth now. Outstanding doctor in Chhatrapati Sambhajinagar!',
    verifiedGoogle: true,
    doctorMention: 'Dr. Deepak',
    avatarBg: 'bg-emerald-600'
  },
  {
    id: 'rev-3',
    author: 'Pooja Patil',
    rating: 5,
    date: '3 weeks ago',
    treatment: 'Teeth Whitening & Smile Correction',
    quote: 'I highly recommend this clinic to anyone looking for quality dental care.',
    fullReview: 'Visited for laser teeth whitening before my cousin’s wedding. The result exceeded my expectations! My smile is so much brighter without any sensitivity. The staff is polite, and appointment timings are strictly respected.',
    verifiedGoogle: true,
    doctorMention: 'Dr. Deepak',
    avatarBg: 'bg-amber-600'
  },
  {
    id: 'rev-4',
    author: 'Rajesh Solanke',
    rating: 5,
    date: '2 months ago',
    treatment: 'Wisdom Tooth Removal',
    quote: 'Painless extraction and super fast recovery. Zero swelling next day!',
    fullReview: 'My wisdom tooth was impacted horizontally. I was worried about facial swelling, but Dr. Deepak extracted it in just 20 minutes smoothly. He even called the next day to check on my recovery. Genuine 5-star clinic.',
    verifiedGoogle: true,
    doctorMention: 'Dr. Deepak',
    avatarBg: 'bg-indigo-600'
  },
  {
    id: 'rev-5',
    author: 'Sneha Jadhav',
    rating: 5,
    date: '1 month ago',
    treatment: 'Pediatric Dental Care for 5yo',
    quote: 'Best pediatric friendly clinic! My daughter was not scared at all.',
    fullReview: 'Taking a 5-year-old to a dentist is usually a nightmare, but Dr. Deepak handled her with so much warmth and patience. She got her cavity filled without a single tear. Thank you Mangal Dental team!',
    verifiedGoogle: true,
    doctorMention: 'Dr. Deepak',
    avatarBg: 'bg-rose-600'
  },
  {
    id: 'rev-6',
    author: 'Ganesh Shinde',
    rating: 5,
    date: '3 months ago',
    treatment: 'Full Mouth Scaling & Gum Treatment',
    quote: 'Very hygienic setup, sterilized equipment opened right in front of you.',
    fullReview: 'What impressed me most is the sterilization protocol. Autoclave sealed pouches opened before your eyes. Cleanest dental clinic in Dashmesh Nagar area.',
    verifiedGoogle: true,
    doctorMention: 'Dr. Deepak',
    avatarBg: 'bg-cyan-700'
  }
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'case-1',
    title: 'Laser Teeth Brightening & Enamel Polish',
    category: 'Cosmetic Dentistry',
    description: 'Removed 6 years of deep tea and tobacco stains with single-sitting cold blue laser whitening.',
    beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
    timeframe: 'Single 45-min Session',
    details: ['8 Shades Lighter on VITA Scale', 'Zero Dentin Hypersensitivity', 'Polished Enamel Texture']
  },
  {
    id: 'case-2',
    title: 'Front Molar Implant with Zirconia Crown',
    category: 'Implantology',
    description: 'Replaced fractured premolar with immediate titanium fixture and natural translucent zirconia crown.',
    beforeImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=600&q=80',
    timeframe: 'Same-day Temp, Final in 8 weeks',
    details: ['100% Bite Strength Restored', 'Natural Gum Contour Maintained', '15-Year Crown Warranty']
  },
  {
    id: 'case-3',
    title: 'Invisible Clear Aligners for Midline Gap',
    category: 'Orthodontics',
    description: 'Closed a 4.5mm midline diastema and corrected minor lower crowding without metal brackets.',
    beforeImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
    timeframe: '5.5 Months (11 Aligner Trays)',
    details: ['100% Discreet Daily Wear', 'No Food Restrictions', 'Stable Midline Occlusion']
  }
];

export const ESTIMATE_ITEMS: TreatmentEstimateItem[] = [
  {
    id: 'est-1',
    category: 'General & Checkup',
    name: 'Comprehensive Consultation & Digital X-Ray',
    minCost: 300,
    maxCost: 500,
    units: 'per visit',
    description: 'Includes doctor oral cancer screening, digital RVG X-ray, and personalized treatment quotation.',
    emiAvailable: false
  },
  {
    id: 'est-2',
    category: 'General & Checkup',
    name: 'Ultrasonic Teeth Cleaning & Stain Removal',
    minCost: 999,
    maxCost: 1800,
    units: 'full mouth',
    description: 'Complete ultrasonic tartar removal, subgingival gum cleaning, and diamond luster polishing.',
    emiAvailable: false
  },
  {
    id: 'est-3',
    category: 'Root Canal Therapy',
    name: 'Rotary Single-Sitting Root Canal Treatment',
    minCost: 2499,
    maxCost: 4500,
    units: 'per tooth',
    description: 'Painless computerized rotary RCT with digital apex locators and bio-ceramic sealers.',
    emiAvailable: true,
    monthlyEmiFrom: 850
  },
  {
    id: 'est-4',
    category: 'Crowns & Bridges',
    name: 'High-Translucency German CAD/CAM Zirconia Crown',
    minCost: 4500,
    maxCost: 9500,
    units: 'per tooth',
    description: 'Metal-free, 10-year warranty CAD/CAM milled ceramic crown with custom shade matching.',
    emiAvailable: true,
    monthlyEmiFrom: 1500
  },
  {
    id: 'est-5',
    category: 'Implantology',
    name: 'Titanium Dental Implant (Complete with Crown)',
    minCost: 19999,
    maxCost: 32000,
    units: 'per implant unit',
    description: 'Grade-5 biocompatible titanium fixture, abutment, and permanent zirconia crown with lifetime warranty.',
    emiAvailable: true,
    monthlyEmiFrom: 2999
  },
  {
    id: 'est-6',
    category: 'Cosmetic & Aligners',
    name: 'In-Office Cold Laser Teeth Whitening',
    minCost: 3500,
    maxCost: 7500,
    units: 'full mouth session',
    description: 'Instant 6–8 shades brighter smile in 45 minutes with gum barrier protection.',
    emiAvailable: true,
    monthlyEmiFrom: 1200
  },
  {
    id: 'est-7',
    category: 'Cosmetic & Aligners',
    name: 'Clear Invisible Aligners (Mild to Moderate)',
    minCost: 28000,
    maxCost: 55000,
    units: 'complete treatment',
    description: '3D printed custom aligner trays with 3D digital simulation and periodic doctor monitoring.',
    emiAvailable: true,
    monthlyEmiFrom: 3500
  }
];

export const FAQS_DATA: DentalFAQ[] = [
  {
    id: 'faq-1',
    category: 'rct',
    question: 'Is root canal treatment really painless at Mangal Dental?',
    answer: 'Yes, 100%. Modern endodontics has evolved tremendously. Dr. Deepak uses computerized local anesthesia delivery and rotary instruments that gently clean the root canals without pressure or vibration. Most patients describe it as no more uncomfortable than getting a simple routine filling.'
  },
  {
    id: 'faq-2',
    category: 'general',
    question: 'What are your clinic timings in Dashmesh Nagar?',
    answer: 'Mangal Dental is open Monday through Saturday from 9:30 AM to 10:30 PM. We also accommodate emergency walk-in cases and evening visits for working professionals who need after-office dental care.'
  },
  {
    id: 'faq-3',
    category: 'implants',
    question: 'How long do dental implants last and what is the recovery like?',
    answer: 'Dental implants have a 98% success rate and are engineered to last a lifetime with normal brushing and flossing. After minor implant placement, most patients resume routine desk work the following day with minimal to no soreness.'
  },
  {
    id: 'faq-4',
    category: 'pricing',
    question: 'Do you offer zero-interest EMI or flexible payment options?',
    answer: 'Yes, for major treatments like dental implants, braces, aligners, and multiple zirconia crowns, we provide flexible monthly installment plans (EMI) with zero processing fees so quality dental care is accessible to every family.'
  },
  {
    id: 'faq-5',
    category: 'emergency',
    question: 'How quickly can I be seen if I have severe toothache right now?',
    answer: 'We prioritize active emergency toothache cases immediately. You can call our emergency line at 099600 60163 or book an instant emergency slot on this website. Our team will prepare the operatory for fast pain relief upon your arrival.'
  }
];
