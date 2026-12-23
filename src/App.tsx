import React, { useEffect, useRef, useState } from 'react';
import {
  PRODUCTS_DATA,
  PROCESS_STEPS,
  DEPLOYMENT_LOCATIONS,
  ProductItem,
} from './data/voltifiData';
import {
  RupeeTrendGraphic,
  YoYGrowthChart,
} from './components/DeployIllustrations';
import { ConsultationForm, ConsultationPreselect } from './components/ConsultationForm';
import { ProductSpecModal } from './components/Modals';
import { Menu, X, ArrowUpRight, MapPin } from 'lucide-react';

const PROCESS_STEP_IMAGES = {
  assessment: '/images/step-assessment.png',
  plan: '/images/step-plan.png',
  install: '/images/step-install.png',
  onboard: '/images/step-onboarding.png',
  maintenance: '/images/step-maintenance.png',
  support: '/images/step-support.png',
};

const PROCESS_ANIMATION_TIMINGS = {
  STEP_DURATION_MS: 1100,
  STEP_STAGGER_MS: 850,
  CONNECTOR_DURATION_MS: 700,
  CONNECTOR_SWEEP_DURATION_MS: 4600,
  CONNECTOR_START_DELAY_MS: 350,
  EASING: 'cubic-bezier(0.33, 1, 0.68, 1)',
} as const;

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProductModal, setSelectedProductModal] = useState<ProductItem | null>(null);
  const [formPreselect, setFormPreselect] = useState<ConsultationPreselect | undefined>(undefined);
  const heroVisualRef = useRef<HTMLImageElement>(null);
  const opportunityCardsRef = useRef<HTMLDivElement>(null);
  const processStepsRef = useRef<HTMLDivElement>(null);
  const [opportunityChartsInView, setOpportunityChartsInView] = useState(false);
  const [processStepsInView, setProcessStepsInView] = useState(false);

  useEffect(() => {
    const cardsRow = opportunityCardsRef.current;
    if (!cardsRow) return;

    if (!('IntersectionObserver' in window)) {
      const frame = globalThis.requestAnimationFrame(() => setOpportunityChartsInView(true));
      return () => globalThis.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            setOpportunityChartsInView(true);
          } else if (entry.boundingClientRect.top > 0) {
            setOpportunityChartsInView(false);
          }
        });
      },
      { threshold: 0.25 },
    );

    observer.observe(cardsRow);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stepsContainer = processStepsRef.current;
    if (!stepsContainer) return;

    if (!('IntersectionObserver' in window)) {
      const frame = globalThis.requestAnimationFrame(() => setProcessStepsInView(true));
      return () => globalThis.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            setProcessStepsInView(true);
          } else if (entry.boundingClientRect.top > 0) {
            setProcessStepsInView(false);
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(stepsContainer);

    return () => observer.disconnect();
  }, []);

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleHeroPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || prefersReducedMotion()) return;

    const image = heroVisualRef.current;
    if (!image) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const rotateX = Math.max(-6, Math.min(6, (0.5 - y) * 12));
    const rotateY = Math.max(-6, Math.min(6, (x - 0.5) * 12));
    image.style.setProperty('--hero-rotate-x', `${rotateX}deg`);
    image.style.setProperty('--hero-rotate-y', `${rotateY}deg`);
  };

  const resetHeroTilt = () => {
    const image = heroVisualRef.current;
    if (!image) return;

    image.style.removeProperty('--hero-rotate-x');
    image.style.removeProperty('--hero-rotate-y');
  };

  const handleHeroPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' || prefersReducedMotion()) return;

    const image = heroVisualRef.current;
    if (!image) return;

    image.style.setProperty('--hero-translate-y', '-4px');
    image.style.setProperty('--hero-translate-z', '12px');
    image.style.setProperty('--hero-scale', '1.015');
  };

  const resetHeroTouch = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') return;

    const image = heroVisualRef.current;
    if (!image) return;

    image.style.removeProperty('--hero-translate-y');
    image.style.removeProperty('--hero-translate-z');
    image.style.removeProperty('--hero-scale');
  };

  const handleHeroPointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    resetHeroTilt();
    resetHeroTouch(event);
  };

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
    <div className="min-h-screen bg-white text-[#0F172A] selection:bg-[#213263]/20 selection:text-[#213263]">
      {/* =====================================================================
          1. TOP NAVIGATION BAR
      ====================================================================== */}
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#213263] shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="block h-9 w-32 overflow-hidden md:h-10 md:w-36"
          >
            <img
              src="/images/voltifi-logo.jpeg"
              alt="VOLTIFI"
              className="w-full h-full object-cover object-center"
            />
          </a>

          <nav className="hidden md:flex items-center gap-7 lg:gap-8">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="text-sm font-medium text-white/90 hover:text-[#DCE3F0] transition-colors"
            >
              About Us
            </a>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('products');
              }}
              className="text-sm font-medium text-white/90 hover:text-[#DCE3F0] transition-colors"
            >
              Products
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('how-it-works');
              }}
              className="text-sm font-semibold text-white/90 hover:text-[#60A5FA] transition-colors"
            >
              How It Works
            </a>
            <a
              href="#deployments"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('deployments');
              }}
              className="text-sm font-medium text-white/90 hover:text-[#DCE3F0] transition-colors"
            >
              Deployments
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('consultation')}
              className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#213263] shadow-sm transition-colors hover:bg-[#DCE3F0] cursor-pointer"
            >
              Book Consultation
            </button>
          </nav>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl border border-white/20 bg-[#152042] text-white transition-colors hover:bg-[#213263]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-b border-white/10 bg-[#152042] px-6 py-5 space-y-3.5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="block text-sm font-medium text-white/90 hover:text-[#DCE3F0] py-1"
            >
              About Us
            </a>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('products');
              }}
              className="block text-sm font-medium text-white/90 hover:text-[#DCE3F0] py-1"
            >
              Products
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('how-it-works');
              }}
              className="block text-sm font-semibold text-white/90 hover:text-[#60A5FA] py-1"
            >
              How It Works
            </a>
            <a
              href="#deployments"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('deployments');
              }}
              className="block text-sm font-medium text-white/90 hover:text-[#DCE3F0] py-1"
            >
              Deployments
            </a>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('consultation')}
                className="w-full rounded-full bg-white py-2.5 text-sm font-semibold text-[#213263] shadow-sm transition-colors hover:bg-[#DCE3F0]"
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
          className="relative isolate overflow-x-clip bg-gradient-to-r from-white via-[#F6F8FC] to-[#EEF1F7]"
        >
          <div className="pointer-events-none absolute -right-20 top-8 h-[34rem] w-[34rem] rounded-full border border-[#213263]/5 opacity-80" />
          <div className="pointer-events-none absolute right-8 top-24 h-[25rem] w-[25rem] rounded-full border border-[#2E4480]/15 opacity-70" />
          <div className="relative mx-auto grid min-w-0 min-h-[620px] max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:min-h-[680px] lg:grid-cols-12 lg:gap-8 lg:px-8">
            <div className="col-span-full -mb-6 text-center">
              <p className="font-brand text-3xl font-extrabold tracking-[0.14em] text-[#213263] sm:text-4xl">
                VOLTIFI
              </p>
              <p className="mt-1 whitespace-nowrap font-sans text-[10px] tracking-[0.22em] text-[#213263]/80 sm:text-xs">
                LIMITED LIABILITY PARTNERSHIP.
              </p>
            </div>
            <div className="relative z-10 min-w-0 max-w-xl lg:col-span-5">
              <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#111827] sm:text-5xl lg:text-6xl">
                POWERING THE FUTURE
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#4B5563] sm:text-lg">
                VOLTIFI delivers smart, reliable EV solutions, including AC and DC chargers and battery swapping stations, accelerating the shift towards a cleaner, smarter electric future.
              </p>
            </div>

            <div
              className="group relative mx-auto w-full min-w-0 max-w-[700px] overflow-visible [perspective:1100px] lg:col-span-7 lg:max-w-none"
              onPointerMove={handleHeroPointerMove}
              onPointerLeave={handleHeroPointerLeave}
              onPointerDown={handleHeroPointerDown}
              onPointerUp={resetHeroTouch}
              onPointerCancel={resetHeroTouch}
            >
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#213263]/5" />
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2E4480]/15" />
              <div className="reduce-motion-scale pointer-events-none absolute bottom-[5%] left-1/2 z-0 h-5 w-[70%] -translate-x-1/2 rounded-[50%] bg-[#152042]/20 blur-xl transition-all duration-500 group-hover:scale-90 group-hover:opacity-70 motion-reduce:scale-100 motion-reduce:transform-none motion-reduce:transition-none" />
              <img
                ref={heroVisualRef}
                src="/images/hero-ev-charger.png"
                alt="VOLTIFI DC fast charging station and electric sedan"
                className="reduce-motion-static relative z-10 h-auto w-full max-w-[700px] origin-center object-contain drop-shadow-[0_24px_38px_rgba(33,50,99,0.16)] [transform:translate3d(0,var(--hero-translate-y,0px),var(--hero-translate-z,0px))_scale(var(--hero-scale,1))_rotateX(var(--hero-rotate-x,0deg))_rotateY(var(--hero-rotate-y,0deg))] [transform-style:preserve-3d] [will-change:transform,filter] transition-[transform,filter] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:[--hero-translate-y:-10px] group-hover:[--hero-translate-z:48px] group-hover:[--hero-scale:1.06] group-hover:drop-shadow-[0_30px_42px_rgba(21,32,66,0.24)] active:[--hero-translate-y:-4px] active:[--hero-translate-z:12px] active:[--hero-scale:1.015] motion-reduce:transform-none motion-reduce:transition-none"
              />
            </div>
          </div>
        </section>

        {/* =====================================================================
            3. MARKET OPPORTUNITY SECTION ("INDIA IS GOING ELECTRIC. ARE YOU READY TO CHARGE AHEAD?")
        ====================================================================== */}
        <section className="relative z-10 overflow-hidden bg-gradient-to-br from-white via-[#F6F8FC] to-[#EEF1F7] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="relative z-10 max-w-5xl mx-auto">
            {/* Heading & Subtitle */}
            <div className="text-center sm:text-left max-w-2xl mb-8 sm:mb-10">
              <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-bold leading-tight tracking-tight">
                <span className="text-[#152042]">INDIA IS GOING ELECTRIC</span>
                <br />
                <span className="text-[#213263]">
                  ARE YOU READY TO CHARGE AHEAD?
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
                As India moves towards its 2030 EV adoption ambitions, opportunities for innovative charging and battery-swapping infrastructure are expanding. Be Part of the Transformation.
              </p>
            </div>

            {/* Two side-by-side opportunity cards */}
            <div ref={opportunityCardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl relative">
              {/* Left Card: ₹10,000+cr */}
              <div
                tabIndex={0}
                className="reduce-motion-static group relative flex flex-col justify-between overflow-visible rounded-2xl border border-[#213263]/10 bg-white p-6 shadow-[0_8px_24px_rgba(33,50,99,0.08)] backdrop-blur-sm transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(33,50,99,0.12)] focus-within:-translate-y-1 focus-within:shadow-[0_14px_30px_rgba(33,50,99,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#213263] focus-visible:outline-offset-2 motion-reduce:translate-none motion-reduce:transform-none motion-reduce:transition-none sm:p-7"
              >
                <div>
                  <div className="font-display text-3xl font-bold tracking-tight text-[#213263] sm:text-4xl">
                    ₹10,000+cr
                  </div>
                  <p className="mt-1 max-w-[240px] text-sm leading-snug text-[#475569] sm:text-base">
                    total PM E-Drive Scheme Budget
                  </p>
                </div>

                <RupeeTrendGraphic inView={opportunityChartsInView} />
              </div>

              {/* Right Card: 24.8% YoY */}
              <div
                tabIndex={0}
                className="reduce-motion-static group relative flex flex-col justify-between overflow-visible rounded-2xl border border-[#213263]/10 bg-white p-6 shadow-[0_8px_24px_rgba(33,50,99,0.08)] backdrop-blur-sm transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(33,50,99,0.12)] focus-within:-translate-y-1 focus-within:shadow-[0_14px_30px_rgba(33,50,99,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#213263] focus-visible:outline-offset-2 motion-reduce:translate-none motion-reduce:transform-none motion-reduce:transition-none sm:p-7"
              >
                <div>
                  <div className="font-display text-3xl font-bold tracking-tight text-[#213263] sm:text-4xl">
                    24.8% YoY*
                  </div>
                  <p className="mt-1 text-sm leading-snug text-[#475569] sm:text-base">
                    growth
                  </p>
                </div>

                <YoYGrowthChart inView={opportunityChartsInView} />
              </div>
              <p className="absolute left-0 right-0 top-full mt-2 text-right text-xs text-slate-500">
                *Growth figures may vary from year to year.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================================
            4. PRODUCTS SECTION ("DISCOVER OUR PRODUCTS")
        ====================================================================== */}
        <section id="products" className="relative z-10 bg-gradient-to-b from-white to-[#F6F8FC] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-5xl mx-auto">
            {/* Centered Heading & Subtitle */}
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#213263] uppercase tracking-wide">
                DISCOVER OUR PRODUCTS
              </h2>
              <p className="mt-2 text-sm text-[#475569] sm:text-base">
                Smart EV charging solutions for every requirement.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
              {PRODUCTS_DATA.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedProductModal(product)}
                  aria-label={`${product.title} Specs`}
                  className="group flex min-w-0 cursor-pointer flex-col items-center text-center"
                >
                  <span className="flex h-64 w-full items-end justify-center overflow-visible sm:h-72 md:h-80">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="max-h-full max-w-full w-auto object-contain transition-all duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-105 drop-shadow-[0_20px_28px_rgba(33,50,99,0.16)]"
                    />
                  </span>
                  <span className="mt-5 flex min-h-[112px] w-full max-w-[260px] flex-col items-center gap-1.5 text-center transition-all duration-300 ease-out md:pointer-events-none md:-translate-y-2 md:opacity-0 md:group-hover:pointer-events-auto md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:pointer-events-auto md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 motion-reduce:transform-none motion-reduce:transition-none">
                    <span className="font-display text-lg font-bold tracking-tight text-[#152042]">
                      {product.title}
                    </span>
                    <span className="text-sm leading-snug text-[#213263]/75">
                      {product.shortDesc}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-[#213263]/20 bg-white px-3.5 py-1 text-xs font-semibold text-[#213263] transition-colors group-hover:border-[#213263] group-hover:bg-[#213263] group-hover:text-white">
                      Specs <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            5. PROCESS SECTION ("HOW IT WORKS")
        ====================================================================== */}
        <section id="how-it-works" className="relative z-10 overflow-x-clip bg-[#F6F8FC] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-5xl mx-auto">
            {/* Centered Heading */}
            <div className="text-center mb-12 sm:mb-14">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#213263] uppercase tracking-wide">
                HOW IT WORKS
              </h2>
            </div>

            {/* 6-Step Horizontal Staggered Wave Timeline */}
            <div className="relative">
              {/* Subtle Dashed Curved Wave Path SVG (Desktop) */}
              <div className="hidden lg:block absolute inset-x-0 top-0 h-28 pointer-events-none z-0">
                <svg
                  viewBox="0 0 1000 120"
                  className={`process-connector-reveal w-full h-full overflow-visible ${
                    processStepsInView ? 'process-connector-visible' : 'process-connector-hidden'
                  }`}
                  style={{
                    clipPath: processStepsInView ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
                    transitionProperty: 'clip-path',
                    transitionDuration: `${PROCESS_ANIMATION_TIMINGS.CONNECTOR_SWEEP_DURATION_MS}ms`,
                    transitionTimingFunction: 'linear',
                    transitionDelay: processStepsInView
                      ? `${PROCESS_ANIMATION_TIMINGS.CONNECTOR_START_DELAY_MS}ms`
                      : '0ms',
                  }}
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
              <div
                ref={processStepsRef}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4 relative z-10"
              >
                {PROCESS_STEPS.map((step, index) => {
                  // Match staggered wave height from reference mockup:
                  // Steps 2 & 5 sit slightly lower on desktop to create the wave rhythm
                  const staggerClass =
                    index === 1 || index === 4 ? 'lg:mt-11' : 'lg:mt-0';

                  return (
                    <div
                      key={step.stepNumber}
                      className={`process-step-reveal group flex flex-col items-start sm:items-start ${staggerClass} ${
                        processStepsInView ? 'process-step-visible' : 'process-step-hidden'
                      }`}
                      style={{
                        transitionDuration: `${PROCESS_ANIMATION_TIMINGS.STEP_DURATION_MS}ms`,
                        transitionTimingFunction: PROCESS_ANIMATION_TIMINGS.EASING,
                        transitionDelay: processStepsInView
                          ? `${index * PROCESS_ANIMATION_TIMINGS.STEP_STAGGER_MS}ms`
                          : '0ms',
                      }}
                    >
                      <div className="relative z-10 mb-3.5 flex h-20 w-20 items-center justify-center overflow-visible bg-[#F6F8FC] md:h-24 md:w-24">
                        <img
                          src={PROCESS_STEP_IMAGES[step.iconKey]}
                          alt={step.title}
                          className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(33,50,99,0.14)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-105"
                        />
                      </div>

                      <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#0B111A] leading-snug mb-1.5 group-hover:text-[#213263] transition-colors">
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
        <section id="deployments" className="relative z-10 bg-gradient-to-b from-white to-[#F6F8FC] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-5xl mx-auto">
            {/* Centered Heading */}
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#213263] uppercase tracking-wide">
                WHERE WE DEPLOY
              </h2>
            </div>

            {/* 4-Column Grid of Deployment Cards */}
            <div className="grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {DEPLOYMENT_LOCATIONS.map((loc) => {
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleSelectDeploymentLocation(loc.label)}
                    className="group flex h-full min-h-[18rem] flex-col overflow-hidden rounded-2xl border border-[#213263]/10 bg-white text-center shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#213263] hover:bg-[#F6F8FC] hover:shadow-[0_14px_30px_rgba(33,50,99,0.14)]"
                  >
                    {loc.id === 'Offices' ? (
                      <div className="relative h-44 w-full overflow-hidden md:h-48">
                        <img
                          src="/images/office.jpeg"
                          alt="Office / Commercial"
                          className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="relative h-44 w-full overflow-hidden md:h-48">
                        <img
                          src={
                            loc.id === 'Parking Spaces'
                              ? '/images/deploy-parking.jpeg'
                              : loc.id === 'Residential'
                                ? '/images/deploy-residential.jpeg'
                                : '/images/deploy-highway.jpeg'
                          }
                          alt={loc.label}
                          className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                            loc.id === 'Parking Spaces'
                              ? 'object-[50%_70%]'
                              : loc.id === 'Residential'
                                ? 'object-[50%_46%]'
                                : 'object-[50%_44%]'
                          }`}
                        />
                      </div>
                    )}

                    <div className="flex flex-1 items-center justify-center px-4 py-5 text-center">
                      <h3 className="font-display text-base font-semibold text-[#152042] transition-colors group-hover:text-[#213263] sm:text-lg">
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
        <section id="consultation" className="relative z-10 bg-gradient-to-br from-[#EEF1F7] via-[#F6F8FC] to-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <ConsultationForm preselect={formPreselect} />
          </div>
        </section>
      </main>

      {/* =====================================================================
          8. FOOTER
      ====================================================================== */}
      <footer className="relative z-10 border-t border-[#2E4480]/30 bg-[#213263] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-3">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="inline-block h-9 w-32 overflow-hidden sm:h-10 sm:w-36"
            >
              <img
                src="/images/voltifi-logo.jpeg"
                alt="VOLTIFI"
                className="w-full h-full object-cover object-center"
              />
            </a>
            <p className="mt-1 whitespace-nowrap font-sans text-[8.5px] tracking-[0.18em] text-white/90 md:text-[9.5px]">
              LIMITED LIABILITY PARTNERSHIP.
            </p>
            <p className="mt-3 font-display text-xs tracking-[0.26em] text-white/80 uppercase">
              POWERING THE FUTURE
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
            Email:{' '}
            <a
              href="mailto:voltifi.ev@gmail.com"
              className="text-white/90 hover:text-[#DCE3F0] transition-colors"
            >
              voltifi.ev@gmail.com
            </a>{' '}
            | Phone No:{' '}
            <a
              href="tel:+919881012996"
              className="text-white/90 hover:text-[#DCE3F0] transition-colors"
            >
              +91 9881012996
            </a>{' '}
            | Website:{' '}
            <a
              href="https://www.voltifi.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/90 hover:text-[#DCE3F0] transition-colors"
            >
              www.voltifi.in
            </a>
          </p>

          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#94A3B8]">
            <MapPin className="w-3.5 h-3.5 text-[#DCE3F0]" />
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
