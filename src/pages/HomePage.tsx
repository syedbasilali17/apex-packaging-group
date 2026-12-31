import React from 'react';
import { HeroSlider } from '../components/home/HeroSlider';
import { CorporateIntro } from '../components/home/CorporateIntro';
import { CorporateStats } from '../components/home/CorporateStats';
import { BusinessUnits } from '../components/home/BusinessUnits';
import { CapabilitiesGrid } from '../components/home/CapabilitiesGrid';
import { SolutionsShowcase } from '../components/home/SolutionsShowcase';
import { IndustriesSection } from '../components/home/IndustriesSection';
import { QualityAssurance } from '../components/home/QualityAssurance';
import { SustainabilityImpact } from '../components/home/SustainabilityImpact';
import { OurPeopleSection } from '../components/home/OurPeopleSection';
import { NewsSection } from '../components/home/NewsSection';
import { CareersHighlight } from '../components/home/CareersHighlight';
import { CorporateCTA } from '../components/home/CorporateCTA';
import { NavigationTab, ProductItem } from '../types';

interface HomePageProps {
  onNavigate: (tab: NavigationTab) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenRFQ: (productTitle?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProduct,
  onOpenRFQ
}) => {
  return (
    <div className="w-full">
      {/* 1. HERO (Company first, not product first) */}
      <HeroSlider 
        onNavigate={onNavigate} 
        onOpenRFQ={() => onOpenRFQ()} 
      />

      {/* 2. ABOUT COMBINE PACKAGES ("BUILT ON EXPERTISE. DRIVEN BY INNOVATION.") */}
      <CorporateIntro onNavigate={onNavigate} />

      {/* 3. COMPANY STATISTICS */}
      <CorporateStats />

      {/* 4. OUR BUSINESS / DIVISIONS (01 Flexible Packaging, 02 Printing & Conversion, 03 Custom Packaging Solutions) */}
      <BusinessUnits onNavigate={onNavigate} />

      {/* 5. MANUFACTURING CAPABILITIES (Manufacturing, Printing, Lamination, Slitting, Conversion, Quality Control) */}
      <CapabilitiesGrid onNavigate={onNavigate} />

      {/* 6. OUR PRODUCTS (Flexible Packaging, Laminated Packaging, Pouches & Sachets, Films / Rolls) */}
      <SolutionsShowcase
        onNavigate={onNavigate}
        onSelectProduct={onSelectProduct}
        onRequestQuote={(productTitle) => onOpenRFQ(productTitle)}
      />

      {/* 7. INDUSTRIES WE SERVE (Food, Pharma, Personal Care, Agriculture, Consumer Goods, Industrial) */}
      <IndustriesSection onNavigate={onNavigate} />

      {/* 8. QUALITY (QUALITY ASSURANCE & CERTIFICATIONS) */}
      <QualityAssurance onNavigate={onNavigate} />

      {/* 9. SUSTAINABILITY (PACKAGING FOR A BETTER FUTURE: PEOPLE, PLANET, PROGRESS) */}
      <SustainabilityImpact onNavigate={onNavigate} />

      {/* 10. OUR PEOPLE (Employees, Skills, Culture, Growth, Collaboration) */}
      <OurPeopleSection onNavigate={onNavigate} />

      {/* 11. NEWS / MEDIA (1 large featured story + 2 smaller supporting stories) */}
      <NewsSection onNavigate={onNavigate} />

      {/* 12. CAREERS (BUILD YOUR FUTURE WITH US) */}
      <CareersHighlight onNavigate={onNavigate} />

      {/* 13. CONTACT (CONTACT COMBINE PACKAGES: Head Office, Address, Phone, Email, Business Hours, Map, Inquiry Form) */}
      <CorporateCTA 
        onNavigate={onNavigate} 
        onOpenRFQ={() => onOpenRFQ()} 
      />
    </div>
  );
};
