// ─────────────────────────────────────────────────────────────
// Metro Facility Management — all site content lives here.
// Edit text, phone numbers, services and jobs in this one file.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Metro Facility Management',
  short: 'Metro',
  url: (import.meta.env.SITE as string).replace(/\/$/, ''),
  email: 'info@metrofacility.in',
  phones: ['+91 99235 52388', '+91 90960 88191', '+91 79724 73955', '0712 275 0473'],
  whatsapp: '919923552388',
  address: '507, Anand Nagar, Near Sakkardara Police Station, Nagpur 440024, Maharashtra',
  hours: 'Mon–Sat, 9 AM – 7 PM · 24×7 emergency support',
  mapEmbed: 'https://www.google.com/maps?q=' + encodeURIComponent('507 Anand Nagar, Sakkardara, Nagpur 440024') + '&output=embed',
  social: { facebook: '', instagram: '', linkedin: '', youtube: '' } as Record<string, string>,
};

export const tel = (p: string) => { const d = p.replace(/[^0-9+]/g, ''); return 'tel:' + (d.startsWith('0') ? '+91' + d.slice(1) : d); };
/** One label for the main call-to-action, used everywhere. */
export const CTA = 'Get a Free Quote';
export const STATS_ASOF = 'Figures as of 2026';
export const wa = (text = '') =>
  `https://wa.me/${SITE.whatsapp}${text ? '?text=' + encodeURIComponent(text) : ''}`;

/** Unsplash CDN (free licence). Pass a photo id like "photo-123…". */
export const img = (id: string, w = 1600, h?: number) => {
  if (id.startsWith('px-')) { // Pexels photo (free licence)
    const n = id.slice(3);
    return `https://images.pexels.com/photos/${n}/pexels-photo-${n}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}${h ? `&h=${h}` : ''}`;
  }
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;
};
export const srcset = (id: string, widths = [480, 800, 1200, 1600, 2200]) =>
  widths.map((w) => `${img(id, w)} ${w}w`).join(', ');

// Photo library (Unsplash ids)
export const P = {
  // Pest control (Pexels)
  pestHome: 'px-4098778',
  pestFog: 'px-19789837',
  pestKitchen: 'px-4098785',
  pestTermite: 'px-18087296',
  pestSprayer: 'px-16851694',
  cockroach: 'px-27033323',
  heroGuardCity: 'photo-1772743227731-e16af7c8d85a',
  guardEntrance: 'photo-1762474293029-6a7f3698312c',
  guardStore: 'photo-1773580995586-b0195c43386c',
  guardFloor: 'photo-1485230405346-71acb9518d9c',
  vip: 'photo-1618371690240-e0d46eead4b8',
  cctv: 'photo-1557597774-9d273605dfa9',
  cctvPole: 'photo-1618482914248-29272d021005',
  industrialWorker: 'photo-1759542877976-5d870f7cd0a9',
  cleanDesk: 'photo-1627905646269-7f034dcc5738',
  vacuumOffice: 'photo-1781637590564-01c65dbf2039',
  hotelCorridor: 'photo-1580256081112-e49377338b7f',
  sprayGlove: 'photo-1628177142898-93e36e4e3a50',
  cleanGlass: 'photo-1581578731548-c64695cc6952',
  windowLift: 'photo-1482449609509-eae2a7ea42b7',
  cleanFloor: 'photo-1437326300822-01d8f13c024f',
  officeHall: 'photo-1497366754035-f200968a6e72',
  officeOpen: 'photo-1577412647305-991150c7d163',
  officeGlass: 'photo-1765371514743-45bd8e6c0a28',
  pestSpray: 'photo-1747659629851-a92bd71149f6',
  flies: 'photo-1638820842410-dbe10a8a61f0',
  bees: 'photo-1572731561221-96d988d74dc9',
  teamHands: 'photo-1521737604893-d14cc237f11d',
  teamLaptops: 'photo-1522071820081-009f0129c71c',
  warehouse: 'photo-1586528116311-ad8dd3c8310d',
  // Project management (Unsplash)
  poolDeck: 'photo-1572331165267-854da2b10ccc',
  poolGarden: 'photo-1576013551627-0cc20b96c2a7',
  banquetHall: 'photo-1519167758481-83f550bb49b3',
  gym: 'photo-1534438327276-14e5300c3a48',
  lawn: 'photo-1558904541-efa843a96f01',
};

export const STATS = [
  { value: 200, suffix: '+', label: 'Corporate & govt. clients' },
  { value: 1200, suffix: '+', label: 'Trained associates' },
  { value: 500, suffix: '+', label: 'Sites managed' },
  { value: 24, suffix: '×7', label: 'Supervision & support' },
];

export type Service = {
  slug: string; title: string; kicker: string; icon: string; short: string; intro: string;
  hero: string; items: { name: string; text: string; img: string }[]; benefits: string[];
};

export const SERVICES: Service[] = [
  {
    slug: 'security', title: 'Security Services', kicker: 'Protect', icon: 'shield',
    short: 'Police-verified guards, supervisors and bouncers, trained to prevent trouble, not just react to it.',
    intro: 'Our security teams stop loss before it happens. Every guard is police-verified, trained in access control, fire safety and emergency response, and supervised round the clock by field officers who carry out surprise night checks.',
    hero: P.guardFloor,
    items: [
      { name: 'Corporate Security', text: 'Front desk, access control and visitor management for offices and IT parks.', img: P.guardEntrance },
      { name: 'Industrial Security', text: 'Gate control, material checks and night patrolling for plants and warehouses.', img: P.industrialWorker },
      { name: 'Retail & Residential', text: 'Malls, showrooms, gated societies and bungalows with visitor logs.', img: P.guardStore },
      { name: 'Bouncers & VIP Protection', text: 'Crowd control and close protection for events, hotels and venues.', img: P.vip },
    ],
    benefits: ['Police-verified, uniformed staff', 'Surprise night checks by field officers', 'Replacement within 24 hours', 'Daily attendance & incident reports'],
  },
  {
    slug: 'staffing', title: 'Manpower & Staffing', kicker: 'Empower', icon: 'users',
    short: 'Permanent, temporary, contract and IT staffing — with payroll and compliance handled.',
    intro: 'We source, screen and deploy the right people fast — and take full responsibility for payroll, PF, ESIC and labour-law compliance, so you can focus on your core business.',
    hero: P.teamLaptops,
    items: [
      { name: 'Contract Staffing', text: 'Fully managed workforce with payroll on our books.', img: P.warehouse },
      { name: 'Temporary Staffing', text: 'Quick deployment for seasonal peaks, projects and events.', img: P.industrialWorker },
      { name: 'Permanent Hiring', text: 'Screened candidates for long-term roles across functions.', img: P.teamHands },
      { name: 'IT & Office Staff', text: 'Data entry, admin, support engineers and IT administrators.', img: P.officeOpen },
    ],
    benefits: ['PF, ESIC & labour-law compliance', 'Payroll & attendance management', 'Replacement guarantee', 'MetroCare helpline for associates'],
  },
  {
    slug: 'housekeeping', title: 'Housekeeping Services', kicker: 'Clean', icon: 'sparkles',
    short: 'Mechanised cleaning and daily upkeep for offices, hospitals, industries and homes.',
    intro: 'Clean spaces keep people healthy and productive. We deliver scheduled dusting, mopping, washroom hygiene, waste management and deep cleaning — using modern machines, safe chemicals and supervisor checklists.',
    hero: P.vacuumOffice,
    items: [
      { name: 'Corporate Housekeeping', text: 'Workstations, cabins, pantries and washrooms kept spotless daily.', img: P.cleanDesk },
      { name: 'Hospitality & Hospitals', text: 'Hotel floors, wards and corridors cleaned to hygiene protocols.', img: P.hotelCorridor },
      { name: 'Façade & Glass Cleaning', text: 'High-rise window and glass façade cleaning with safety gear.', img: P.windowLift },
      { name: 'Deep Cleaning', text: 'One-time deep cleaning for offices, factories and homes.', img: P.cleanFloor },
    ],
    benefits: ['Trained, uniformed staff', 'Mechanised scrubbers & vacuums', 'Checklists & supervisor audits', 'Eco-friendly chemicals'],
  },
  {
    slug: 'pest-control', title: 'Pest Control', kicker: 'Prevent', icon: 'bug',
    short: 'Nagpur’s pest control specialists for homes, offices, hospitals, hotels and factories.',
    intro: 'Pest control is our core work. Pests damage property, spread disease and hurt your reputation. Our trained technicians inspect your premises, find the source, treat it with the right method and come back to check, using integrated pest management. Products are applied as per label instructions, and safety precautions are explained before every treatment.',
    hero: P.pestHome,
    items: [
      { name: 'Cockroach & Ant Control', text: 'Odourless gel baiting and targeted spray for kitchens, hotels, hospitals and homes.', img: P.cockroach },
      { name: 'Termite Control', text: 'Pre-construction soil treatment and post-construction drill-fill-seal anti-termite treatment.', img: P.pestTermite },
      { name: 'Rodent Control', text: 'Bait stations, traps and entry-point proofing for warehouses, offices and godowns.', img: P.pestSprayer },
      { name: 'Mosquito & Fly Control', text: 'Fogging, larvicide treatment and fly-catchers for campuses, societies and factories.', img: P.pestFog },
      { name: 'Bed Bug & Lizard Control', text: 'Room-by-room treatment for hostels, hotels and homes, with a follow-up visit.', img: P.pestKitchen },
      { name: 'Bee & Wasp Removal', text: 'Safe hive and nest removal with preventive treatment.', img: P.bees },
    ],
    benefits: ['Trained, supervised technicians', 'Low-odour, registered products', 'One-time and annual (AMC) plans', 'Free follow-up visits', 'Treatment report after every visit', 'Homes, offices, hospitals and industries'],
  },
  {
    slug: 'project-management', title: 'Project Management', kicker: 'Manage', icon: 'building',
    short: 'Complete operation of swimming pools, banquet halls, clubhouses and other shared amenities.',
    intro: 'Some facilities need a full team, not just one service. We take charge of swimming pools, banquet halls, clubhouses and similar amenities — staffing, daily upkeep, safety checks and supervision — and run them as one managed project with a single point of contact.',
    hero: P.poolDeck,
    items: [
      { name: 'Swimming Pool Management', text: 'Trained lifeguards, pool attendants, water testing and daily cleaning.', img: P.poolGarden },
      { name: 'Banquet Hall Management', text: 'Event-day staff, housekeeping, security and upkeep for halls and lawns.', img: P.banquetHall },
      { name: 'Clubhouse & Gym', text: 'Front desk, attendants and cleaning for clubhouses, gyms and amenity areas.', img: P.gym },
      { name: 'Gardens & Common Areas', text: 'Gardeners and maintenance staff for lawns, landscapes and shared spaces.', img: P.lawn },
    ],
    benefits: ['One team for the whole facility', 'Trained lifeguards and attendants', 'Daily checklists and safety checks', 'Single monthly invoice'],
  },
];

export const INDUSTRIES = [
  { name: 'Corporate Offices', img: P.officeGlass },
  { name: 'Hospitals & Healthcare', img: P.hotelCorridor },
  { name: 'Factories & Warehouses', img: P.warehouse },
  { name: 'Government & PSUs', img: P.officeHall },
  { name: 'Retail & Malls', img: P.guardStore },
  { name: 'Residential Societies', img: P.guardEntrance },
];

export const CLIENTS = [
  ['AIIMS', 'aiims'], ['BHEL', 'bhel'], ['State Bank of India', 'sbi1'], ['Food Corporation of India', 'fci'],
  ['India Post', 'indianpost'], ['Mahindra', 'mahindra'], ['Taj', 'taj'], ['NIT', 'nit'], ['NSSO', 'nsso'],
  ['Air India', 'air'], ['Kendriya Vidyalaya', 'kvm'], ['Ordnance Factory', 'ofc'], ['J Mart', 'jmart'],
  ['Kulguru', 'kulguru'], ['Navadyam', 'navadyam'], ['Navi', 'navi'], ['Chanduram', 'chanduram'],
  ['Tathastu', 'tathastu'], ['Baba', 'baba'],
].map(([name, file]) => ({ name, logo: `/img/clients/${file}.webp` }));

export const WHY = [
  { icon: 'badge', title: 'ISO 9001:2015 & MSME registered', text: 'Registered for security, staffing, housekeeping and pest control services across India.' },
  { icon: 'scale', title: '100% statutory compliance', text: 'PF, ESIC, minimum wages and labour laws handled by a dedicated compliance team.' },
  { icon: 'headset', title: 'MetroCare 24×7', text: 'Clients and associates get instant help on WhatsApp or phone — any day, any hour.' },
  { icon: 'radar', title: 'Field supervision', text: 'Officers audit every site with surprise checks, so quality never slips.' },
];

export const PROCESS = [
  { title: 'Tell us your need', text: 'Call, WhatsApp or send the form — site, service and shifts.' },
  { title: 'Free site survey', text: 'Our officer visits, assesses risks and suggests the right team.' },
  { title: 'Clear proposal', text: 'Transparent, GST-compliant pricing with statutory costs shown.' },
  { title: 'Deploy in 48–72 hours', text: 'Trained staff on site, with daily reports and supervision.' },
];

/** Add only real client quotes. Section stays hidden while empty. */
export const TESTIMONIALS: { quote: string; name: string; role: string }[] = [];

export const FAQS = [
  { q: 'Which cities do you serve?', a: 'We are headquartered in Nagpur and deploy teams across Maharashtra and other states, depending on the requirement. Tell us your location and we will confirm.' },
  { q: 'How quickly can you deploy staff?', a: 'For most security and housekeeping requirements we deploy within 48–72 hours of the agreement.' },
  { q: 'Are your guards and staff verified?', a: 'Yes. Every security guard is police-verified. All other associates go through ID and address verification, and everyone completes induction training before deployment.' },
  { q: 'Do you handle PF, ESIC and payroll?', a: 'Yes. All associates are on our payroll and we take full responsibility for statutory compliance — you get one GST-compliant monthly invoice.' },
  { q: 'Do you offer annual pest control contracts?', a: 'Yes — one-time treatments as well as quarterly and annual contracts with free follow-up visits.' },
];

export const JOBS = [
  { title: 'Security Guard', type: 'Full-time', location: 'Nagpur & nearby', text: '10th pass, physically fit, 18–45 years. Ex-servicemen preferred.' },
  { title: 'Security Supervisor', type: 'Full-time', location: 'Nagpur', text: '2+ years as guard/supervisor, basic reporting skills.' },
  { title: 'Housekeeping Staff', type: 'Full-time', location: 'Nagpur & nearby', text: 'Freshers welcome. Training on machines and chemicals provided.' },
  { title: 'Pest Control Technician', type: 'Full-time', location: 'Nagpur', text: 'Experience preferred; two-wheeler with licence required.' },
  { title: 'Field Officer', type: 'Full-time', location: 'Nagpur', text: 'Graduate, 2+ years in facility management, own two-wheeler.' },
];

export const serviceOptions = [...SERVICES.map((s) => s.title), 'Multiple / Integrated Services'];
