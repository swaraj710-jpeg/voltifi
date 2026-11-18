export interface ProductItem {
  id: 'ac' | 'dc' | 'swap';
  title: string;
  shortDesc: string;
  image: string;
  powerRange: string;
  connectorTypes: string;
  idealFor: string[];
  keySpecs: { label: string; value: string }[];
  estimatedMonthlyRevenue: string;
  paybackPeriod: string;
}

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'ac',
    title: 'AC Chargers',
    shortDesc: 'Compact residential & workplace wall-mount units.',
    image: '/images/product-ac.png',
    powerRange: '3.3 kW – 22 kW',
    connectorTypes: 'Type 2 AC / Bharat AC001',
    idealFor: ['Residential Apartments', 'Corporate Offices', 'Hotel & Mall Parking', 'Society Visitor Bays'],
    keySpecs: [
      { label: 'Output Power', value: '7.4 kW / 11 kW / 22 kW' },
    ],
    estimatedMonthlyRevenue: '₹18,000 – ₹45,000 / unit',
    paybackPeriod: '11 – 15 Months',
  },
  {
    id: 'dc',
    title: 'DC Chargers',
    shortDesc: 'Heavy-duty highway & fleet fast charging.',
    image: '/images/product-dc.png',
    powerRange: '30 kW – 180 kW',
    connectorTypes: 'Dual-Gun CCS2 Fast Charge',
    idealFor: ['National Highways', 'Commercial EV Fleets', 'Public Charging Plazas', 'Fuel Retail Outlets'],
    keySpecs: [
      { label: 'Output Power', value: '30 kW / 60 kW / 120 kW / 180 kW' },
    ],
    estimatedMonthlyRevenue: '₹95,000 – ₹2,40,000 / unit',
    paybackPeriod: '14 – 18 Months',
  },
  {
    id: 'swap',
    title: 'Battery Swapping',
    shortDesc: 'Modular locker for instant battery exchange.',
    image: '/images/product-swap.png',
    powerRange: '8 – 16 Smart Slots',
    connectorTypes: 'Universal 48V / 60V / 72V LFP Packs',
    idealFor: ['Last-Mile Delivery Hubs', '2W & 3W Commercial Fleets', 'Metro Station Nodes', 'High-Density Urban Markets'],
    keySpecs: [
      { label: 'Swap Turnaround', value: 'Under 45 Seconds Instant Swap' },
      { label: 'Modular Capacity', value: '8, 12, or 16 Active Cooling Bays' },
      { label: 'Safety Telemetry', value: 'Cloud BMS + Aerosol Fire Suppression' },
      { label: 'Daily Throughput', value: 'Up to 220 Swaps / Station / Day' },
    ],
    estimatedMonthlyRevenue: '₹1,10,000 – ₹2,80,000 / kiosk',
    paybackPeriod: '12 – 16 Months',
  },
];

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  iconKey: 'assessment' | 'plan' | 'install' | 'onboard' | 'maintenance' | 'support';
  position: 'top' | 'bottom';
  timelineTag: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Free Site Assessment',
    description:
      'We cover end-to-end site planning and branding to get your charging locations deployment-ready.',
    iconKey: 'assessment',
    position: 'top',
    timelineTag: 'Days 1–2',
  },
  {
    stepNumber: 2,
    title: 'Execution Plan & Pricing',
    description:
      "From hardware recommendations & pricing, to a full installation plan, we've got you covered.",
    iconKey: 'plan',
    position: 'bottom',
    timelineTag: 'Days 3–4',
  },
  {
    stepNumber: 3,
    title: 'Charger Installation & Testing',
    description:
      'Our certified technicians install the charger(s) and test them for safety and compliance.',
    iconKey: 'install',
    position: 'top',
    timelineTag: 'Days 5–9',
  },
  {
    stepNumber: 4,
    title: 'Onboarding & Activation',
    description:
      'We complete your KYC, onboard you to Voltifi, and activate your chargers with access to the CMS dashboard and app.',
    iconKey: 'onboard',
    position: 'bottom',
    timelineTag: 'Day 10',
  },
  {
    stepNumber: 5,
    title: 'Service & Maintenance',
    description:
      'We provide regular on-site health checks, software updates, and fix issues proactively.',
    iconKey: 'maintenance',
    position: 'top',
    timelineTag: 'Ongoing',
  },
  {
    stepNumber: 6,
    title: '24/7 Customer Support',
    description:
      'Our support team is available 24/7 to assist with technical queries or user concerns.',
    iconKey: 'support',
    position: 'bottom',
    timelineTag: '24/7 Live',
  },
];

export interface DeploymentLocation {
  id: 'Offices' | 'Parking Spaces' | 'Residential' | 'Housing Societies';
  label: string;
  recommendedCharger: string;
  avgUtilization: string;
  footfallTag: string;
}

export const DEPLOYMENT_LOCATIONS: DeploymentLocation[] = [
  {
    id: 'Offices',
    label: 'Office / Commercial',
    recommendedCharger: 'AC Dual-Mount & 30kW DC',
    avgUtilization: '8.5 hrs/day workplace dwell',
    footfallTag: 'IT Parks & Commercial Complexes',
  },
  {
    id: 'Parking Spaces',
    label: 'Hotel / Parking Spaces',
    recommendedCharger: '60kW–120kW DC + Swapping',
    avgUtilization: 'High-turnover hospitality & parking bays',
    footfallTag: 'Hotels, Malls & Public Parking',
  },
  {
    id: 'Residential',
    label: 'Residential / Housing Societies',
    recommendedCharger: '7.4kW–22kW Smart AC Cluster',
    avgUtilization: 'Overnight resident & visitor charging',
    footfallTag: 'Homes, Villas & Gated Societies',
  },
  {
    id: 'Housing Societies',
    label: 'Highways',
    recommendedCharger: '60kW–180kW Dual-Gun Fast DC',
    avgUtilization: '24/7 intercity expressway transit',
    footfallTag: 'National Highways & Wayside Plazas',
  },
];

export const INDIAN_STATES: string[] = [
  'Maharashtra',
  'Karnataka',
  'Delhi NCR',
  'Gujarat',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Rajasthan',
  'Kerala',
  'Haryana',
  'Madhya Pradesh',
  'West Bengal',
  'Punjab',
  'Goa',
  'Andhra Pradesh',
  'Odisha',
  'Bihar',
  'Assam',
];
