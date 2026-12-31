export type NavigationTab = 
  | 'home'
  | 'about'
  | 'about-story'
  | 'about-profile'
  | 'about-leadership'
  | 'about-values'
  | 'businesses'
  | 'products'
  | 'capabilities'
  | 'industries'
  | 'quality'
  | 'sustainability'
  | 'careers'
  | 'investors-media'
  | 'contact';

export interface ProductItem {
  id: string;
  title: string;
  category: string;
  subCategory: string;
  description: string;
  technicalSpecs: {
    substrate: string;
    barrierProperties: string;
    thicknessRange: string;
    printingTechnology: string;
    applications: string[];
    certifications: string[];
  };
  features: string[];
  image: string;
  featured?: boolean;
}

export interface CapabilityItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Extrusion' | 'Printing' | 'Lamination' | 'Conversion' | 'Quality & R&D';
  description: string;
  machinery: string;
  keySpecs: string[];
  image: string;
  statsLabel: string;
  statsValue: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  keyRequirements: string[];
  solutionsProvided: string[];
  image: string;
  accentColor?: string;
}

export interface BusinessDivision {
  id: string;
  name: string;
  divisionCode: string;
  tagline: string;
  description: string;
  facilities: string;
  annualCapacity: string;
  coreOfferings: string[];
  image: string;
  link: string;
}

export interface LeadershipMember {
  name: string;
  designation: string;
  committee?: string;
  bio: string;
  image: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: 'Corporate' | 'Sustainability' | 'Financial' | 'Innovation' | 'Awards';
  date: string;
  summary: string;
  content: string;
  image: string;
  readTime: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Management Trainee';
  experience: string;
  education: string;
  deadline: string;
  responsibilities: string[];
}

export interface OfficeLocation {
  city: string;
  type: 'Head Office & Main Plant' | 'Regional Corporate Hub' | 'Manufacturing Plant 2' | 'Liaison Office';
  address: string;
  phone: string;
  email: string;
  hours: string;
  coordinates: { lat: number; lng: number };
  mapEmbedUrl: string;
}

export interface AnnualReport {
  year: string;
  title: string;
  category: 'Annual Report' | 'Quarterly Financials' | 'Sustainability Report' | 'Corporate Governance';
  fileSize: string;
  publishDate: string;
}
