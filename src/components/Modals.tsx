import React, { useState } from 'react';
import { ProductItem } from '../data/voltifiData';
import { X, Zap, Shield, CheckCircle2, ArrowRight, Activity, Lock, BatteryCharging, Radio } from 'lucide-react';

interface ProductSpecModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onSelectForConsultation: (product: ProductItem) => void;
}

export const ProductSpecModal: React.FC<ProductSpecModalProps> = ({
  product,
  onClose,
  onSelectForConsultation,
}) => {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#213263]/10 bg-white shadow-[0_20px_60px_rgba(33,50,99,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#213263]/15 bg-white text-slate-600 transition-colors hover:border-[#3B82F6] hover:text-[#2563EB]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="relative min-h-[220px] bg-[#F5F8FF] md:col-span-5">
            <img
              src={product.image}
              alt={product.title}
              className="h-full w-full object-contain p-6"
            />
            <div className="absolute bottom-3 left-3 right-3">
              <span className="inline-block rounded-full border border-[#2563EB]/20 bg-white/90 px-2.5 py-1 text-[11px] font-mono-tech text-[#2563EB]">
                {product.powerRange}
              </span>
            </div>
          </div>

          <div className="md:col-span-7 p-6 space-y-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#213263]">{product.title}</h3>
              <p className="mt-0.5 text-sm text-[#475569]">{product.shortDesc}</p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {product.keySpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-[#213263]/10 bg-[#F5F8FF] p-2.5"
                >
                  <div className="text-[10px] uppercase tracking-wider text-[#64748B]">
                    {spec.label}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-[#213263]">{spec.value}</div>
                </div>
              ))}
            </div>

            <div>
              <div className="mb-1.5 text-xs font-medium text-[#64748B]">Ideal Deployment Sites:</div>
              <div className="flex flex-wrap gap-1.5">
                {product.idealFor.map((place) => (
                  <span
                    key={place}
                    className="inline-flex items-center gap-1 rounded-full border border-[#213263]/10 bg-[#F5F8FF] px-2.5 py-0.5 text-xs text-slate-700"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#2563EB]" />
                    {place}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectForConsultation(product)}
                className="btn-primary-glow w-full py-3 rounded-full text-sm font-semibold text-white flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Configure {product.title} in Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface PartnerLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookConsultation: () => void;
}

export const PartnerLoginModal: React.FC<PartnerLoginModalProps> = ({
  isOpen,
  onClose,
  onBookConsultation,
}) => {
  const [partnerId, setPartnerId] = useState('');
  const [password, setPassword] = useState('');
  const [viewMode, setViewMode] = useState<'login' | 'demo-cms'>('login');

  if (!isOpen) return null;

  const handleDemoSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setViewMode('demo-cms');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-[#213263]/10 bg-white p-6 shadow-[0_20px_60px_rgba(33,50,99,0.2)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#213263]/15 bg-white text-slate-500 hover:text-[#2563EB]"
        >
          <X className="w-4 h-4" />
        </button>

        {viewMode === 'login' ? (
          <div className="space-y-5">
            <div className="text-center">
              <div className="mx-auto mb-2 h-9 w-32 overflow-hidden rounded-lg bg-[#213263]">
                <img
                  src="/images/voltifi-logo.jpeg"
                  alt="VOLTIFI"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <h3 className="font-display text-xl font-bold text-[#213263]">
                Partner CMS &amp; Telemetry Login
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                Monitor live charger uptime, energy dispensed, and instant settlement payouts.
              </p>
            </div>

            <form onSubmit={handleDemoSignIn} className="space-y-3.5">
              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block">
                <span className="block text-[11px] text-[#64748B]">Partner ID or Email*</span>
                <input
                  type="text"
                  value={partnerId}
                  onChange={(e) => setPartnerId(e.target.value)}
                  placeholder="partner@voltifi.in"
                  className="mt-0.5 w-full bg-transparent text-sm text-[#0F172A] focus:outline-none"
                />
              </label>

              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block">
                <span className="block text-[11px] text-[#64748B]">Password / OTP*</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-0.5 w-full bg-transparent text-sm text-[#0F172A] focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="btn-primary-glow w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer"
              >
                Access Live CMS Dashboard
              </button>
            </form>

            <div className="border-t border-[#213263]/10 pt-2 text-center">
              <p className="text-xs text-[#64748B]">
                Not a Voltifi infrastructure partner yet?{' '}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookConsultation();
                  }}
                  className="text-[#3B82F6] font-medium hover:underline cursor-pointer"
                >
                  Book a Free Consultation
                </button>
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-[#2563EB]">
                  <Radio className="w-3.5 h-3.5 animate-pulse" /> OCPP 2.0.1 LIVE TELEMETRY
                </span>
                <h4 className="font-display text-lg font-bold text-[#213263]">
                  Pune Sahakar Nagar Hub #04
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setViewMode('login')}
                className="cursor-pointer text-xs text-[#64748B] underline hover:text-[#2563EB]"
              >
                Sign out
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl border border-[#2563EB]/20 bg-[#F5F8FF] p-3">
                <div className="text-[11px] text-[#64748B]">Today&apos;s Revenue</div>
                <div className="text-lg font-bold text-[#2563EB]">₹14,820</div>
                <div className="text-[10px] text-[#60A5FA]">+19.4% vs last week</div>
              </div>
              <div className="rounded-2xl border border-[#3B82F6]/20 bg-[#F5F8FF] p-3">
                <div className="text-[11px] text-[#64748B]">Active Sessions</div>
                <div className="text-lg font-bold text-[#3B82F6]">5 / 6 Bays</div>
                <div className="text-[10px] text-[#60A5FA]">99.6% Network Uptime</div>
              </div>
            </div>

            <div className="space-y-2 rounded-2xl border border-[#213263]/10 bg-[#F5F8FF] p-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-medium text-[#213263]">
                  <BatteryCharging className="w-4 h-4 text-[#3B82F6]" /> DC-120kW Dual Gun #1
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#2563EB]/20 text-[#60A5FA] font-mono-tech">
                  CHARGING (84%)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-medium text-[#213263]">
                  <Zap className="w-4 h-4 text-[#2563EB]" /> Swap Locker Kiosk #2
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#2563EB]/20 text-[#60A5FA] font-mono-tech">
                  14/16 PACKS READY
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookConsultation();
              }}
              className="btn-primary-glow w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer"
            >
              Deploy a Hub Like This — Book Consultation
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
