import React, { useState, useEffect } from 'react';
import { TopBar } from './components/layout/TopBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { BusinessesPage } from './pages/BusinessesPage';
import { ProductsPage } from './pages/ProductsPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { QualityPage } from './pages/QualityPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { CareersPage } from './pages/CareersPage';
import { InvestorsPage } from './pages/InvestorsPage';
import { ContactPage } from './pages/ContactPage';

import { SearchModal } from './components/modals/SearchModal';
import { RFQModal } from './components/modals/RFQModal';
import { ProductDetailModal } from './components/modals/ProductDetailModal';

import { NavigationTab, ProductItem } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqProductTitle, setRfqProductTitle] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  // Scroll to top on navigation change
  const handleNavigate = (tab: NavigationTab) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRFQ = (productTitle?: string) => {
    setRfqProductTitle(productTitle || '');
    setRfqOpen(true);
  };

  const handleSelectProduct = (product: ProductItem) => {
    setSelectedProduct(product);
  };

  // Render the appropriate page view based on tab
  const renderCurrentPage = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      case 'about':
      case 'about-profile':
        return (
          <AboutPage
            initialSubTab="profile"
            onNavigate={handleNavigate}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      case 'about-story':
        return (
          <AboutPage
            initialSubTab="story"
            onNavigate={handleNavigate}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      case 'about-leadership':
        return (
          <AboutPage
            initialSubTab="leadership"
            onNavigate={handleNavigate}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      case 'about-values':
        return (
          <AboutPage
            initialSubTab="values"
            onNavigate={handleNavigate}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      case 'businesses':
        return (
          <BusinessesPage
            onNavigate={handleNavigate}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      case 'products':
        return (
          <ProductsPage
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      case 'capabilities':
        return (
          <CapabilitiesPage
            onNavigate={handleNavigate}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      case 'industries':
        return (
          <IndustriesPage
            onNavigate={handleNavigate}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      case 'quality':
        return (
          <QualityPage
            onNavigate={handleNavigate}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      case 'sustainability':
        return (
          <SustainabilityPage
            onNavigate={handleNavigate}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      case 'careers':
        return (
          <CareersPage
            onNavigate={handleNavigate}
          />
        );

      case 'investors-media':
        return (
          <InvestorsPage
            onNavigate={handleNavigate}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      case 'contact':
        return (
          <ContactPage
            onNavigate={handleNavigate}
            onOpenRFQ={handleOpenRFQ}
          />
        );

      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onOpenRFQ={handleOpenRFQ}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1E2530] flex flex-col font-sans selection:bg-[#0B2545] selection:text-white">
      {/* Top Corporate Strip */}
      <TopBar
        onNavigate={handleNavigate}
        onOpenRFQ={() => handleOpenRFQ()}
      />

      {/* Main Corporate Navigation Header */}
      <Navbar
        currentTab={currentTab}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenRFQ={() => handleOpenRFQ()}
      />

      {/* Page Content */}
      <main className="flex-1 w-full">
        {renderCurrentPage()}
      </main>

      {/* Corporate Multi-Column Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenRFQ={() => handleOpenRFQ()}
      />

      {/* Global Interactive Modals */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
        onSelectProduct={(product) => {
          setSearchOpen(false);
          setSelectedProduct(product);
        }}
      />

      <RFQModal
        isOpen={rfqOpen}
        onClose={() => setRfqOpen(false)}
        preselectedProduct={rfqProductTitle}
      />

      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={(productTitle) => {
          setSelectedProduct(null);
          handleOpenRFQ(productTitle);
        }}
      />
    </div>
  );
}
