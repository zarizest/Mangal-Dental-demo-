export interface ServiceItem {
  id: string;
  title: string;
  category: 'cosmetic' | 'implants' | 'orthodontics' | 'rct' | 'pediatric' | 'general' | 'preventive';
  tagline: string;
  description: string;
  fullDetails: string;
  priceGuide: string;
  duration: string;
  sessions: string;
  anesthesia: string;
  recovery: string;
  highlightBadge?: string;
  image: string;
  iconName: string;
  benefits: string[];
  procedureSteps: { title: string; desc: string }[];
  idealFor: string[];
  beforeAfterCase?: {
    beforeImg: string;
    afterImg: string;
    caseTitle: string;
    notes: string;
    timeframe: string;
  };
}

export const DENTAL_SERVICES: ServiceItem[] = [
  {
    id: 'teeth-whitening',
    title: 'Laser Teeth Whitening',
    category: 'cosmetic',
    tagline: 'Brighten your smile up to 8 shades in just 45 minutes',
    description: 'Advanced dental-grade blue LED & laser activated bleaching technology safely removes deep coffee, tea, and tobacco stains without enamel damage.',
    fullDetails: 'Mangal Dental utilizes cool-light laser bleaching with desensitizing fluoride varnish. The procedure breaks down chromogen pigments in the enamel and dentin layers safely under Dr. Deepak’s direct clinical supervision.',
    priceGuide: '₹3,500 – ₹7,000',
    duration: '45 - 60 Mins',
    sessions: '1 Single Visit',
    anesthesia: 'None (Non-invasive)',
    recovery: 'Immediate (Avoid dark liquids for 48 hrs)',
    highlightBadge: 'Most Popular Cosmetic',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
    benefits: [
      'Removes deep extrinsic & intrinsic stains',
      'Zero harm to natural enamel structure',
      'Built-in desensitizer for sensitivity-free comfort',
      'Results last 12-24 months with basic maintenance'
    ],
    procedureSteps: [
      { title: '1. Shade Assessment', desc: 'Pre-treatment shade matching with digital spectrophotometer guide.' },
      { title: '2. Gingival Barrier', desc: 'Gums and lips are gently isolated with light-cured protective dam.' },
      { title: '3. Laser Bleaching Gel', desc: 'Active 35% hydrogen peroxide gel applied in three 15-minute cycles.' },
      { title: '4. Enamel Polishing & Fluoride', desc: 'Final rinse and remineralizing soothing polish applied.' }
    ],
    idealFor: [
      'Stained teeth from tea, coffee, smoking, or turmeric',
      'Pre-wedding & special occasion smile upgrades',
      'Age-related tooth yellowing'
    ],
    beforeAfterCase: {
      beforeImg: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80',
      afterImg: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=700&q=80',
      caseTitle: 'Severe Coffee & Nicotine Discoloration',
      notes: '7 shades improvement achieved in a single 50-minute clinical laser session.',
      timeframe: 'Single 50 min appointment'
    }
  },
  {
    id: 'dental-implants',
    title: 'Titanium Dental Implants',
    category: 'implants',
    tagline: 'Permanent, natural-feeling tooth replacements that last a lifetime',
    description: 'Precision Swiss & German grade titanium posts fused into the jawbone, topped with custom CAD/CAM zirconia ceramic crowns for permanent chewing power.',
    fullDetails: 'Mangal Dental specializes in single-tooth, multiple-tooth, and All-on-4/6 full arch rehabilitation using 3D CBCT guided implant placement to ensure 99.2% success rates with minimal discomfort.',
    priceGuide: '₹18,000 – ₹38,000 per tooth',
    duration: '30 - 45 Mins per implant',
    sessions: '2-3 Clinical Stages',
    anesthesia: 'Computer-Controlled Local Anesthesia (100% Painless)',
    recovery: '3-5 days soft diet, osseointegration over 8-12 weeks',
    highlightBadge: 'Lifetime Warranty Post',
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    benefits: [
      'Preserves jawbone density and facial contour',
      'No trimming needed on adjacent healthy teeth',
      'Restores 100% natural chewing and biting force',
      'Biocompatible grade-4 titanium with lifetime integrity'
    ],
    procedureSteps: [
      { title: '1. 3D CBCT Scan & Virtual Plan', desc: 'Digital mapping of nerve canals, bone height, and exact implant angle.' },
      { title: '2. Micro-Surgical Placement', desc: 'Minimally invasive keyhole incision to set the titanium fixture.' },
      { title: '3. Healing & Osseointegration', desc: 'Bone fuses solidly to implant surface creating a natural root anchor.' },
      { title: '4. Zirconia Crown Bonding', desc: 'Custom shade-matched monolithic zirconia crown fixed permanently.' }
    ],
    idealFor: [
      'Missing single or multiple teeth from trauma or decay',
      'Patients tired of loose removable dentures',
      'Restoring full chewing capability for nuts and solid foods'
    ],
    beforeAfterCase: {
      beforeImg: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=700&q=80',
      afterImg: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=700&q=80',
      caseTitle: 'Upper Front Incisor Replacement',
      notes: 'Immediate post-extraction implant placement with custom zirconia crown restoration.',
      timeframe: 'Completed over 10 weeks'
    }
  },
  {
    id: 'clear-aligners',
    title: 'Invisible Braces & Clear Aligners',
    category: 'orthodontics',
    tagline: 'Straighten crooked teeth discreetly without metal wires or brackets',
    description: 'Custom-molded transparent medical-grade polyurethane trays gently shift teeth into optimal alignment invisibly, comfortably, and removable while eating.',
    fullDetails: 'Digital 3D intraoral optical scanning creates a step-by-step 3D video simulation of your entire tooth movement before you even start treatment.',
    priceGuide: '₹35,000 – ₹75,000 complete case',
    duration: 'Checkups every 6-8 weeks',
    sessions: 'Monthly tray adjustments',
    anesthesia: 'None required',
    recovery: 'Zero downtime; wear 20-22 hours daily',
    highlightBadge: 'Discreet Orthodontics',
    iconName: 'Smile',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80',
    benefits: [
      'Virtually invisible to friends and colleagues',
      'Removable for meals, brushing, and flossing',
      'No painful cuts or mouth ulcers from metal wires',
      'Predictable 3D digital timeline from day 1'
    ],
    procedureSteps: [
      { title: '1. 3D Digital Scan', desc: 'High-speed intraoral scanner captures 3D bite in 5 minutes without messy putty.' },
      { title: '2. 3D Video Simulation', desc: 'Doctor reviews custom treatment simulation showing final smile preview.' },
      { title: '3. Custom Tray Delivery', desc: 'Patient receives set of numbered aligners to switch every 10-14 days.' },
      { title: '4. Retention Protocol', desc: 'Final clear retainers provided to maintain ideal smile alignment.' }
    ],
    idealFor: [
      'Adults and working professionals seeking invisible teeth straightening',
      'Crowded teeth, gaps, overbites, or underbites',
      'Relapse correction from past teenage braces'
    ],
    beforeAfterCase: {
      beforeImg: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80',
      afterImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80',
      caseTitle: 'Severe Anterior Crowding & Overlap',
      notes: '14 sets of aligners corrected crowding and alignment in 7 months.',
      timeframe: '7 Months total'
    }
  },
  {
    id: 'root-canal',
    title: 'Single-Sitting Painless Root Canal (RCT)',
    category: 'rct',
    tagline: 'Relieve agonizing toothache and save your infected natural tooth',
    description: 'Rotary endodontics with digital apex locators and warm vertical condensation clears pulp infections comfortably in a single relaxed 45-minute session.',
    fullDetails: 'At Mangal Dental, Dr. Deepak uses microscopic magnification, rubber dam isolation, and advanced apex locators to eliminate 100% of bacterial infection while preserving maximum natural tooth structure.',
    priceGuide: '₹2,500 – ₹4,500 per tooth',
    duration: '40 - 50 Mins',
    sessions: '1 Single Sitting (90% of cases)',
    anesthesia: 'High-Efficacy Painless Local Block',
    recovery: 'Immediate relief from acute ache; 24-hr mild tenderness',
    highlightBadge: 'Painless Tech Guarantee',
    iconName: 'Zap',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80',
    benefits: [
      'Stops severe throbbing tooth pain instantly',
      'Saves your natural tooth from extraction',
      'Single-sitting convenience saves clinic visits',
      'Hermetic 3D obturation prevents re-infection'
    ],
    procedureSteps: [
      { title: '1. Gentle Anesthesia & Access', desc: 'Painless numbing followed by micro-access cavity preparation.' },
      { title: '2. Rotary Cleaning & Biomechanical Prep', desc: 'Nickel-titanium rotary files clean infected root canals with zero friction.' },
      { title: '3. Ultrasonic Irrigation', desc: 'Disinfects microscopic lateral canals from stubborn bacteria.' },
      { title: '4. Biocompatible Gutta-Percha Seal', desc: 'Canals sealed hermetically; prepared for supportive crown.' }
    ],
    idealFor: [
      'Severe pain while chewing, hot/cold sensitivity, or spontaneous throbbing',
      'Deep dental decay reaching the internal nerve pulp',
      'Traumatic tooth fracture with nerve exposure'
    ],
    beforeAfterCase: {
      beforeImg: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=700&q=80',
      afterImg: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=700&q=80',
      caseTitle: 'Molar Abscess & Internal Decay',
      notes: 'Painless single sitting RCT with monolithic ceramic crown restoration.',
      timeframe: 'Single session (45 mins)'
    }
  },
  {
    id: 'ceramic-crowns-bridges',
    title: 'Zirconia Crowns & Ceramic Bridges',
    category: 'cosmetic',
    tagline: 'Ultra-durable, natural-looking tooth caps made with CAD/CAM precision',
    description: 'Metal-free, 100% translucent multi-layered Zirconia and E-Max ceramic crowns that blend seamlessly with your natural teeth and resist chipping.',
    fullDetails: 'Every crown is digitally sculpted on 3D computer software to match the exact bite anatomy, shade translucency, and natural enamel ridges of your surrounding dentition.',
    priceGuide: '₹4,000 – ₹10,000 per crown',
    duration: '2 appointments (3-4 days apart)',
    sessions: 'Prep visit + Final cementation',
    anesthesia: 'Mild local anesthesia during tooth prep',
    recovery: 'Normal diet within 2 hours of bonding',
    highlightBadge: 'Metal-Free 10-15 Year Warranty',
    iconName: 'Crown',
    image: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=900&q=80',
    benefits: [
      'No black metal lines visible at the gumline',
      'Extreme compressive strength (1200+ MPa)',
      'Highly biocompatible & gentle on opposing natural enamel',
      'Computerized fit prevents food lodgment and secondary decay'
    ],
    procedureSteps: [
      { title: '1. Conservative Tooth Prep', desc: 'Minimal 0.5-1.0mm reduction preserving healthy tooth bulk.' },
      { title: '2. 3D Digital Impression', desc: 'Optical 3D scanning eliminates gagging and messy silicone paste.' },
      { title: '3. Laboratory CAD/CAM Milling', desc: 'Robotic 5-axis milling from high-translucency multilayer zirconia blocks.' },
      { title: '4. Resin Cementation', desc: 'High-strength adhesive bonding for permanent tight seal.' }
    ],
    idealFor: [
      'Teeth weakened by root canal treatments or large fillings',
      'Severely broken, cracked, or worn down teeth',
      'Replacing old dark metal-ceramic caps'
    ],
    beforeAfterCase: {
      beforeImg: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80',
      afterImg: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=700&q=80',
      caseTitle: 'Cracked Bicuspid Restoration',
      notes: 'Custom E-Max ceramic crown matching adjacent enamel hue and translucency.',
      timeframe: '4 Days (2 visits)'
    }
  },
  {
    id: 'pediatric-dentistry',
    title: 'Child Care & Pediatric Dentistry',
    category: 'pediatric',
    tagline: 'Gentle, friendly, and anxiety-free dental treatments for kids & teens',
    description: 'Specialized preventive fluoride therapies, pit & fissure sealants, painless milk tooth restorations, and habit-breaking appliances designed for young children.',
    fullDetails: 'Mangal Dental provides a calm, playful clinic atmosphere where Dr. Deepak and our team ensure little ones feel safe, fearless, and enthusiastic about good dental habits.',
    priceGuide: '₹800 – ₹2,500',
    duration: '20 - 35 Mins',
    sessions: 'Single Visit',
    anesthesia: 'Topical strawberry flavored numbing gel',
    recovery: 'Instant recovery with fun sticker rewards',
    highlightBadge: 'Kid-Friendly & Fear-Free',
    iconName: 'HeartHandshake',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
    benefits: [
      'Fluoride varnish prevents 80% of childhood cavities',
      'Pit & fissure sealants protect newly erupted permanent molars',
      'Positive psychological conditioning eliminates dental fear early',
      'Guidance on thumb sucking, tongue thrusting, and early orthodontic signs'
    ],
    procedureSteps: [
      { title: '1. Friendly Meet & Tour', desc: 'Child gets familiar with the dental chair, mirror, and gentle lights.' },
      { title: '2. Gentle Oral Health Check', desc: 'Non-threatening examination of milk teeth and jaw development.' },
      { title: '3. Preventive Application', desc: 'Cavity-fighting remineralizing fluoride glaze painted on teeth.' },
      { title: '4. Celebration & Certificate', desc: 'Child receives brave patient badge and dental care chart.' }
    ],
    idealFor: [
      'Children aged 1 to 14 years for regular routine checkups',
      'Early childhood caries (bottle decay) treatment',
      'Space maintainers for premature baby tooth loss'
    ]
  },
  {
    id: 'ultrasonic-scaling',
    title: 'Ultrasonic Scaling & Deep Stain Polishing',
    category: 'preventive',
    tagline: 'Fresh breath and plaque-free gums with gentle ultrasonic technology',
    description: 'Thorough removal of hard calculus, tartar, and bacterial plaque from below the gum line using gentle micro-vibrations with aerated water spray.',
    fullDetails: 'Routine 6-month cleaning prevents gingivitis, bleeding gums, bad breath, and periodontitis. Mangal Dental finishes with air-polishing and enamel remineralization.',
    priceGuide: '₹1,000 – ₹2,200',
    duration: '25 - 35 Mins',
    sessions: '1 Visit every 6 months',
    anesthesia: 'None (Completely non-invasive)',
    recovery: 'Instant; refreshingly clean feeling',
    highlightBadge: 'Essential Hygiene Routine',
    iconName: 'Activity',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80',
    benefits: [
      'Eliminates chronic bad breath (halitosis)',
      'Prevents gum bleeding and bone loss',
      'Removes tough yellow tea, coffee, and paan stains',
      'Protects cardiovascular health linked to periodontal bacteria'
    ],
    procedureSteps: [
      { title: '1. Gum Pocket Examination', desc: 'Check for gingival inflammation and calculus buildup depth.' },
      { title: '2. Piezo-Ultrasonic Debridement', desc: 'Vibrating water-cooled tip gently loosens tartar effortlessly.' },
      { title: '3. Interdental Flossing', desc: 'Removes micro-debris from tight tooth contacts.' },
      { title: '4. Prophy Paste Air Polishing', desc: 'Smooths tooth surfaces to resist future stain adhesion.' }
    ],
    idealFor: [
      'Anyone who hasn’t had a professional cleaning in 6+ months',
      'Gums that bleed during morning brushing',
      'Smokers and frequent tea/coffee consumers'
    ],
    beforeAfterCase: {
      beforeImg: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80',
      afterImg: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=700&q=80',
      caseTitle: 'Severe Tartar & Calculus Buildup',
      notes: 'Complete subgingival ultrasonic debridement restored healthy pink gums.',
      timeframe: 'Single 30 min session'
    }
  },
  {
    id: 'wisdom-tooth-surgery',
    title: 'Impacted Wisdom Tooth Extraction',
    category: 'general',
    tagline: 'Minimally traumatic removal of troublesome or painful third molars',
    description: 'Painless microsurgical removal of impacted, tilted, or trapped wisdom teeth to alleviate jaw pain, swelling, and crowding of front teeth.',
    fullDetails: 'Mangal Dental uses piezosurgical bone preservation and localized sutures to ensure quick healing, minimal postoperative swelling, and zero intraoperative pain.',
    priceGuide: '₹3,000 – ₹6,500',
    duration: '25 - 40 Mins',
    sessions: '1 Procedure + 1 Quick 5-min suture check',
    anesthesia: 'High-strength profound local block',
    recovery: '2-3 days gentle eating; full recovery in 7 days',
    highlightBadge: 'Emergency Pain Relief',
    iconName: 'Flame',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    benefits: [
      'Ends repeated cheek biting and pericoronitis infections',
      'Prevents decay on adjacent valuable second molars',
      'Eliminates severe headaches and radiating jaw soreness',
      'Smooth piezosurgical cut for minimal post-op swelling'
    ],
    procedureSteps: [
      { title: '1. OPG Digital X-Ray', desc: 'Assess exact root curvature and proximity to mandibular nerve.' },
      { title: '2. Profound Local Numbness', desc: 'Area is checked thoroughly to guarantee 100% numbness before start.' },
      { title: '3. Sectioning & Gentle Delivery', desc: 'Tooth is safely divided into minor pieces for effortless removal.' },
      { title: '4. PRF Collagen & Resorbable Suture', desc: 'Promotes rapid natural clot formation and clean healing.' }
    ],
    idealFor: [
      'Swollen, tender gums behind the last molar (pericoronitis)',
      'Wisdom teeth trapped horizontally against adjacent molars',
      'Difficulty opening mouth wide or chewing on back teeth'
    ]
  }
];

export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  timeAgo: string;
  badge?: string;
  reviewText: string;
  doctorMention: string;
  treatment: string;
  likes: number;
  ownerResponse?: string;
}

export const CLINIC_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'S. Kulkarni',
    rating: 5,
    timeAgo: '2 weeks ago',
    badge: 'Local Guide • 52 Reviews',
    reviewText: 'Doctor Deepak : Knowledge, great at his work, understands our needs. I had severe pain in my lower molar and was terrified of root canal. He explained everything calmly and did the RCT completely pain-free in a single sitting! Highly recommended for quality dental care.',
    doctorMention: 'Dr. Deepak',
    treatment: 'Single Sitting Root Canal',
    likes: 12,
    ownerResponse: 'Thank you Mr. Kulkarni for trusting Mangal Dental. We are glad you had a comfortable, pain-free experience!'
  },
  {
    id: 'rev-2',
    author: 'Anjali Deshmukh',
    rating: 5,
    timeAgo: '1 month ago',
    badge: 'Verified Patient',
    reviewText: 'Professional treatment, hygienic clinic, and caring staff. The clinic is equipped with modern instruments and proper sterilization protocols. Got my teeth whitening and cleaning done before my sister’s wedding and the results are unbelievable!',
    doctorMention: 'Dr. Deepak & Clinical Staff',
    treatment: 'Laser Teeth Whitening & Scaling',
    likes: 8
  },
  {
    id: 'rev-3',
    author: 'Pravin Jadhav',
    rating: 5,
    timeAgo: '2 months ago',
    badge: 'Verified Patient',
    reviewText: 'I highly recommend this clinic to anyone looking for quality dental care in Chhatrapati Sambhajinagar. Got 2 titanium dental implants done. Dr. Deepak’s hand is very light and prices are very transparent with no hidden surprises. The clinic remains open till 10:30 PM which is a blessing for working professionals.',
    doctorMention: 'Dr. Deepak',
    treatment: 'Titanium Dental Implants',
    likes: 15,
    ownerResponse: 'Thank you Pravin ji! Keeping evening hours up to 10:30 PM is our commitment to serving busy patients in Aurangabad/Sambhajinagar.'
  },
  {
    id: 'rev-4',
    author: 'Meera Patil',
    rating: 5,
    timeAgo: '3 months ago',
    badge: 'Verified Patient',
    reviewText: 'Took my 6 year old daughter for cavity filling. She was very scared at first, but the doctor handled her so patiently and gently that she didn’t even realize when the treatment was completed. Best child dentist in New Usmanpura area!',
    doctorMention: 'Dr. Deepak',
    treatment: 'Pediatric Care & Cavity Filling',
    likes: 6
  },
  {
    id: 'rev-5',
    author: 'Vikram Joshi',
    rating: 5,
    timeAgo: '4 months ago',
    badge: 'Verified Patient',
    reviewText: 'Had a fractured front tooth and needed emergency attention. Dr. Deepak fitted a zirconia ceramic crown that matches my surrounding teeth 100%. You cannot tell which tooth was restored. True craftsmanship and polite staff.',
    doctorMention: 'Dr. Deepak',
    treatment: 'Zirconia Aesthetic Crown',
    likes: 9
  }
];

export const CLINIC_INFO = {
  name: 'Mangal Dental',
  subtitle: 'Advanced Dental Clinic & Implant Center',
  leadDoctor: 'Dr. Deepak (B.D.S, M.D.S Implantology & Endodontics)',
  phone: '099600 60163',
  phoneDisplay: '+91 99600 60163',
  whatsapp: '919960060163',
  address: 'Dashmesh Nagar, New Usmanpura, Chhatrapati Sambhajinagar, Maharashtra 431001',
  landmark: 'Near New Usmanpura, 1.9 km from railway station area',
  rating: 5.0,
  reviewCount: 31,
  openingHours: 'Open Today • Closes 10:30 PM',
  weekdaysHours: '9:30 AM – 1:30 PM | 5:00 PM – 10:30 PM',
  sundayHours: '10:00 AM – 2:00 PM (Prior Appointment & Emergencies)',
  googleMapsUrl: 'https://maps.google.com/?q=Mangal+Dental+Dashmesh+Nagar+New+Usmanpura+Chhatrapati+Sambhajinagar',
  shareLink: 'https://share.google/XNOHeDpu3XsfJipgd'
};
