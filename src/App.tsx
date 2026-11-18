import React, { useState } from 'react';
import {
  PRODUCTS_DATA,
  PROCESS_STEPS,
  DEPLOYMENT_LOCATIONS,
  ProductItem,
} from './data/voltifiData';
import {
  RupeeTrendGraphic,
  YoYGrowthChart,
  ProcessStepIcon,
  DeploymentIllustration,
} from './components/DeployIllustrations';
import { ConsultationForm, ConsultationPreselect } from './components/ConsultationForm';
import { ProductSpecModal } from './components/Modals';
import { Menu, X, ArrowUpRight, MapPin } from 'lucide-react';

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProductModal, setSelectedProductModal] = useState<ProductItem | null>(null);
  const [activeProcessStep, setActiveProcessStep] = useState<number | null>(null);
  const [formPreselect, setFormPreselect] = useState<ConsultationPreselect | undefined>(undefined);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectProductForConsultation = (product: ProductItem) => {
    setSelectedProductModal(null);
    const mappedCharger: ConsultationPreselect['chargerType'] =
      product.id === 'ac'
        ? 'AC Chargers'
        : product.id === 'dc'
        ? 'DC Chargers'
        : 'Battery Swapping';

    setFormPreselect({
      chargerType: mappedCharger,
      timestamp: Date.now(),
    });
    scrollToSection('consultation');
  };

  const handleSelectDeploymentLocation = (locationLabel: string) => {
    setFormPreselect({
      propertyType: locationLabel,
      timestamp: Date.now(),
    });
    scrollToSection('consultation');
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A] selection:bg-[#10B981]/25 selection:text-[#064E3B]">
      {/* =====================================================================
          1. TOP NAVIGATION BAR (Statiq-inspired deep forest-emerald header)
      ====================================================================== */}
      <header className="sticky top-0 z-40 w-full bg-[#052E24]/95 backdrop-blur-xl border-b border-[#10B981]/25 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between">
          {/* Pure white geometric VOLTIFI wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="voltifi-nav-logo text-xl sm:text-2xl tracking-[0.14em] select-none"
          >
            VOLTIFI
          </a>

          {/* Desktop Navigation Links + Glowing Pill CTA */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-8">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="text-sm font-medium text-white/90 hover:text-[#34D399] transition-colors"
            >
              About Us
            </a>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('products');
              }}
              className="text-sm font-medium text-white/90 hover:text-[#34D399] transition-colors"
            >
              Products
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('how-it-works');
              }}
              className="text-sm font-medium text-white/90 hover:text-[#34D399] transition-colors"
            >
              How It Works
            </a>
            <a
              href="#deployments"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('deployments');
              }}
              className="text-sm font-medium text-white/90 hover:text-[#34D399] transition-colors"
            >
              Deployments
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('consultation')}
              className="btn-glow-teal px-5 py-2 rounded-full text-sm font-display font-semibold text-white tracking-wide cursor-pointer"
            >
              Book Consultation
            </button>
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-[#064E3B] border border-[#10B981]/40 text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#052E24]/98 border-b border-[#10B981]/30 px-6 py-5 space-y-3.5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="block text-sm font-medium text-white hover:text-[#34D399] py-1"
            >
              About Us
            </a>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('products');
              }}
              className="block text-sm font-medium text-white hover:text-[#34D399] py-1"
            >
              Products
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('how-it-works');
              }}
              className="block text-sm font-medium text-white hover:text-[#34D399] py-1"
            >
              How It Works
            </a>
            <a
              href="#deployments"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('deployments');
              }}
              className="block text-sm font-medium text-white hover:text-[#34D399] py-1"
            >
              Deployments
            </a>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('consultation')}
                className="btn-glow-teal w-full py-2.5 rounded-full text-sm font-display font-semibold text-white"
              >
                Book Consultation
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* =====================================================================
            2. HERO SECTION
        ====================================================================== */}
        <section
          id="home"
          className="relative w-full min-h-[540px] sm:min-h-[630px] lg:min-h-[690px] flex flex-col justify-between overflow-hidden"
        >
          {/* Full-width atmospheric background image of EV charging & swapping hub at dusk */}
          <div className="absolute inset-0 z-0">
            <img
              src="/images/hero-hub.png"
              alt="Voltifi EV charging and battery swapping hub at dusk with electric scooters and white electric SUV"
              className="w-full h-full object-cover object-center sm:object-[center_60%]"
            />
            {/* Top dark navy atmospheric blend for glowing VOLTIFI title legibility */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(11,17,26,0.92) 0%, rgba(11,17,26,0.52) 28%, rgba(11,17,26,0.22) 62%, rgba(11,17,26,0.96) 96%, #0B111A 100%)',
              }}
            />
            {/* Left-side subtle dark gradient for left-aligned hero copy overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(11,17,26,0.78) 0%, rgba(11,17,26,0.35) 48%, transparent 80%)',
              }}
            />
          </div>

          {/* Hero Content Container */}
          <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-11 pb-24 sm:pb-32 flex-1 flex flex-col">
            {/* Top-Center Focal Branding: Large glowing electric-cyan "VOLTIFI" + "Limited liability partnership." */}
            <div className="text-center mx-auto mb-10 sm:mb-14">
              <h1 className="voltifi-hero-logo text-5xl sm:text-7xl md:text-[82px] leading-none select-none">
                VOLTIFI
              </h1>
              <p className="font-display text-xs sm:text-base md:text-lg text-white/95 tracking-[0.26em] uppercase mt-2.5 font-normal">
                Limited liability partnership.
              </p>
            </div>

            {/* Left-Aligned Hero Copy Overlay */}
            <div className="max-w-lg mt-2 sm:mt-4">
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.12] tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
                POWERING THE FUTURE
              </h2>
              <p className="mt-3.5 text-base sm:text-lg text-white/90 font-normal leading-relaxed max-w-md drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                VOLTIFI delivers smart, reliable EV solutions, including AC and DC chargers and battery swapping stations, accelerating the shift towards a cleaner, smarter electric future.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================================
            3. MARKET OPPORTUNITY SECTION ("INDIA IS GOING ELECTRIC. ARE YOU READY TO CHARGE AHEAD?")
        ====================================================================== */}
        <section className="relative z-10 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="relative z-10 max-w-5xl mx-auto">
            {/* Heading & Subtitle */}
            <div className="text-center sm:text-left max-w-2xl mb-8 sm:mb-10">
              <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-bold leading-tight tracking-tight">
                <span className="text-[#052E24]">INDIA IS GOING ELECTRIC</span>
                <br />
                <span className="text-[#059669]">
                  ARE YOU READY TO CHARGE AHEAD?
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed max-w-xl">
                As India moves towards its 2030 EV adoption ambitions, opportunities for innovative charging and battery-swapping infrastructure are expanding. Be Part of the Transformation.
              </p>
            </div>

            {/* Two side-by-side Statiq-themed contrasting cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl relative">
              {/* Left Card: ₹10,000+cr (Statiq Forest-Emerald Box) */}
              <div className="rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-[#052E24] via-[#064E3B] to-[#047857] border-2 border-[#10B981] shadow-[0_14px_32px_rgba(5,150,105,0.22)] hover:-translate-y-1 transition-all duration-300">
                <div>
                  <div className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    ₹10,000+cr
                  </div>
                  <p className="text-sm sm:text-base text-emerald-50 mt-1 leading-snug max-w-[240px]">
                    total PM E-Drive Scheme Budget
                  </p>
                </div>

                <RupeeTrendGraphic />
              </div>

              {/* Right Card: 24.8% YoY (Statiq Deep Teal-Ocean Box) */}
              <div className="rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-[#083344] via-[#0F4C5C] to-[#0D9488] border-2 border-[#2DD4BF] shadow-[0_14px_32px_rgba(13,148,136,0.22)] hover:-translate-y-1 transition-all duration-300">
                <div>
                  <div className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    24.8% YoY*
                  </div>
                  <p className="text-sm sm:text-base text-teal-50 mt-1 leading-snug">
                    growth
                  </p>
                </div>

                <YoYGrowthChart />
              </div>
              <p className="absolute top-full left-0 right-0 mt-2 text-right text-xs text-slate-500">
                *Growth figures may vary from year to year.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================================
            4. PRODUCTS SECTION ("DISCOVER OUR PRODUCTS")
        ====================================================================== */}
        <section id="products" className="relative z-10 py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            {/* Centered Heading & Subtitle */}
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#052E24] uppercase tracking-wide">
                DISCOVER OUR PRODUCTS
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#334155]">
                Smart EV charging solutions for every requirement.
              </p>
            </div>

            {/* 3-Column Grid of Cohesive Statiq-Themed Product Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRODUCTS_DATA.map((product, idx) => {
                const productCardThemes = [
                  {
                    border: 'border-2 border-[#10B981] shadow-[0_14px_30px_rgba(5,150,105,0.22)] hover:shadow-[0_18px_38px_rgba(5,150,105,0.35)]',
                    bodyBg: 'bg-gradient-to-br from-[#052E24] via-[#064E3B] to-[#047857]',
                    fadeColor: '#052E24',
                    badgeBorder: 'border-[#34D399] text-[#6EE7B7]',
                  },
                  {
                    border: 'border-2 border-[#14B8A6] shadow-[0_14px_30px_rgba(13,148,136,0.22)] hover:shadow-[0_18px_38px_rgba(13,148,136,0.35)]',
                    bodyBg: 'bg-gradient-to-br from-[#083344] via-[#0F4C5C] to-[#0D9488]',
                    fadeColor: '#083344',
                    badgeBorder: 'border-[#2DD4BF] text-[#99F6E4]',
                  },
                  {
                    border: 'border-2 border-[#059669] shadow-[0_14px_30px_rgba(6,95,70,0.22)] hover:shadow-[0_18px_38px_rgba(6,95,70,0.35)]',
                    bodyBg: 'bg-gradient-to-br from-[#0F172A] via-[#133A36] to-[#065F46]',
                    fadeColor: '#0F172A',
                    badgeBorder: 'border-[#10B981] text-[#6EE7B7]',
                  },
                ];
                const theme = productCardThemes[idx % productCardThemes.length];

                return (
                  <div
                    key={product.id}
                    onClick={() => setSelectedProductModal(product)}
                    className={`rounded-2xl overflow-hidden flex flex-col h-[390px] sm:h-[420px] cursor-pointer group relative hover:-translate-y-1.5 transition-all duration-300 ${theme.border}`}
                  >
                    {/* Top 65% Product Photography */}
                    <div className="relative h-[65%] w-full overflow-hidden bg-[#052E24]">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Smooth bottom fade into colorful card text area */}
                      <div
                        className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                        style={{
                          background: `linear-gradient(180deg, transparent 0%, ${theme.fadeColor} 100%)`,
                        }}
                      />
                      {/* Subtle hover badge for technical specs */}
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#052E24]/90 border text-[11px] font-mono-tech shadow-lg ${theme.badgeBorder}`}
                        >
                          Specs <ArrowUpRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>

                    {/* Bottom 35% Centered Title & Description */}
                    <div
                      className={`h-[35%] px-5 pb-5 pt-2 flex flex-col items-center justify-center text-center ${theme.bodyBg}`}
                    >
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#A7F3D0] transition-colors">
                        {product.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-emerald-50/90 leading-snug max-w-[250px]">
                        {product.shortDesc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            5. PROCESS SECTION ("HOW IT WORKS")
        ====================================================================== */}
        <section id="how-it-works" className="relative z-10 py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            {/* Centered Heading */}
            <div className="text-center mb-12 sm:mb-14">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0B111A] uppercase tracking-wide">
                HOW IT WORKS
              </h2>
            </div>

            {/* 6-Step Horizontal Staggered Wave Timeline */}
            <div className="relative">
              {/* Subtle Dashed Curved Wave Path SVG (Desktop) */}
              <div className="hidden lg:block absolute inset-x-0 top-0 h-28 pointer-events-none z-0">
                <svg
                  viewBox="0 0 1000 120"
                  className="w-full h-full overflow-visible"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Wave path connecting step 1 (top) -> 2 (bottom) -> 3 (top) -> 4 (bottom) -> 5 (top) -> 6 (top/right) */}
                  <path
                    d="M 75 32 C 135 32, 175 88, 240 88 C 305 88, 345 32, 410 32 C 475 32, 520 32, 580 32 C 640 32, 680 88, 745 88 C 810 88, 855 32, 925 32"
                    stroke="#64748B"
                    strokeOpacity="0.55"
                    strokeWidth="1.6"
                    strokeDasharray="5 5"
                  />
                  {/* Directional subtle arrowheads along the dashed curve */}
                  <polygon points="162,64 154,58 156,67" fill="#64748B" fillOpacity="0.7" />
                  <polygon points="328,56 320,62 323,52" fill="#64748B" fillOpacity="0.7" />
                  <polygon points="496,32 488,28 488,36" fill="#64748B" fillOpacity="0.7" />
                  <polygon points="665,62 657,56 659,65" fill="#64748B" fillOpacity="0.7" />
                  <polygon points="835,56 827,62 830,52" fill="#64748B" fillOpacity="0.7" />
                </svg>
              </div>

              {/* 6 Steps Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4 relative z-10">
                {PROCESS_STEPS.map((step, index) => {
                  // Match staggered wave height from reference mockup:
                  // Steps 2 & 5 sit slightly lower on desktop to create the wave rhythm
                  const staggerClass =
                    index === 1 || index === 4 ? 'lg:mt-11' : 'lg:mt-0';

                  return (
                    <div
                      key={step.stepNumber}
                      onMouseEnter={() => setActiveProcessStep(step.stepNumber)}
                      onMouseLeave={() => setActiveProcessStep(null)}
                      className={`group flex flex-col items-start sm:items-start ${staggerClass} transition-all duration-300`}
                    >
                      <div className="mb-3.5 self-start">
                        <ProcessStepIcon
                          iconKey={step.iconKey}
                          active={activeProcessStep === step.stepNumber}
                        />
                      </div>

                      <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#0B111A] leading-snug mb-1.5 group-hover:text-[#14B8A6] transition-colors">
                        {step.title}
                      </h3>

                      <p className="text-xs text-[#475569] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            6. DEPLOYMENT LOCATIONS ("WHERE WE DEPLOY")
        ====================================================================== */}
        <section id="deployments" className="relative z-10 py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            {/* Centered Heading */}
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#052E24] uppercase tracking-wide">
                WHERE WE DEPLOY
              </h2>
            </div>

            {/* 4-Column Grid of Harmonized Statiq-Themed Contrasting Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {DEPLOYMENT_LOCATIONS.map((loc, idx) => {
                const deployBoxStyles = [
                  'bg-gradient-to-br from-[#052E24] to-[#065F46] border-2 border-[#10B981] shadow-[0_12px_26px_rgba(5,150,105,0.22)] hover:from-[#0C4A6E] hover:to-[#0284C7] hover:border-[#38BDF8] hover:shadow-[0_14px_30px_rgba(2,132,199,0.38)]',
                  'bg-gradient-to-br from-[#083344] to-[#0E7490] border-2 border-[#2DD4BF] shadow-[0_12px_26px_rgba(14,116,144,0.22)] hover:from-[#0C4A6E] hover:to-[#0284C7] hover:border-[#38BDF8] hover:shadow-[0_14px_30px_rgba(2,132,199,0.38)]',
                  'bg-gradient-to-br from-[#064E3B] to-[#0D9488] border-2 border-[#34D399] shadow-[0_12px_26px_rgba(13,148,136,0.22)] hover:from-[#0C4A6E] hover:to-[#0284C7] hover:border-[#38BDF8] hover:shadow-[0_14px_30px_rgba(2,132,199,0.38)]',
                  'bg-gradient-to-br from-[#0F172A] to-[#134E4A] border-2 border-[#14B8A6] shadow-[0_12px_26px_rgba(19,78,74,0.22)] hover:from-[#0C4A6E] hover:to-[#0284C7] hover:border-[#38BDF8] hover:shadow-[0_14px_30px_rgba(2,132,199,0.38)]',
                ];
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleSelectDeploymentLocation(loc.label)}
                    className={`rounded-2xl p-6 sm:p-7 flex flex-col items-center justify-between text-center cursor-pointer group hover:-translate-y-1.5 transition-all duration-300 ${deployBoxStyles[idx % deployBoxStyles.length]}`}
                  >
                    <div className="w-full py-2 group-hover:scale-105 transition-transform duration-300">
                      <DeploymentIllustration type={loc.id} />
                    </div>

                    <div className="mt-4">
                      <h3 className="font-display text-base sm:text-lg font-semibold text-white group-hover:text-[#E0F2FE] transition-colors">
                        {loc.label}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            7. INTERACTIVE CONSULTATION FORM ("Book a Free Consultation")
        ====================================================================== */}
        <section id="consultation" className="relative z-10 py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <ConsultationForm preselect={formPreselect} />
          </div>
        </section>
      </main>

      {/* =====================================================================
          8. FOOTER
      ====================================================================== */}
      <footer className="relative z-10 border-t border-[#10B981]/30 bg-[#052E24] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-3">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="voltifi-nav-logo text-2xl sm:text-3xl tracking-[0.16em] inline-block"
            >
              VOLTIFI
            </a>
            <p className="font-display text-xs tracking-[0.26em] text-white/80 uppercase mt-1">
              POWERING THE FUTURE
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
            Email:{' '}
            <a
              href="mailto:voltifi.ev@gmail.com"
              className="text-white/90 hover:text-[#00E5FF] transition-colors"
            >
              voltifi.ev@gmail.com
            </a>{' '}
            | Phone No:{' '}
            <a
              href="tel:+919881012996"
              className="text-white/90 hover:text-[#00E5FF] transition-colors"
            >
              +91 9881012996
            </a>{' '}
            | Website:{' '}
            <a
              href="https://www.voltifi.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/90 hover:text-[#00E5FF] transition-colors"
            >
              www.voltifi.in
            </a>
          </p>

          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#94A3B8]">
            <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" />
            <span>Pune, Maharashtra</span>
          </p>
        </div>
      </footer>

      {/* Interactive Modal for Product Specs */}
      <ProductSpecModal
        product={selectedProductModal}
        onClose={() => setSelectedProductModal(null)}
        onSelectForConsultation={handleSelectProductForConsultation}
      />
    </div>
  );
}

export default App;
