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
        className="relative w-full max-w-2xl rounded-3xl bg-[#121C29] border border-[#00E5FF]/60 shadow-[0_0_50px_rgba(0,229,255,0.28)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#0B111A]/80 border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#00E5FF] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 relative min-h-[220px] bg-[#0B111A]">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121C29] via-transparent to-transparent md:bg-gradient-to-r" />
            <div className="absolute bottom-3 left-3 right-3">
              <span className="inline-block px-2.5 py-1 rounded-full bg-[#0B111A]/90 border border-[#00E5FF]/50 text-[11px] font-mono-tech text-[#00E5FF]">
                {product.powerRange}
              </span>
            </div>
          </div>

          <div className="md:col-span-7 p-6 space-y-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">{product.title}</h3>
              <p className="text-sm text-[#94A3B8] mt-0.5">{product.shortDesc}</p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {product.keySpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="p-2.5 rounded-xl bg-[#0B111A]/90 border border-white/10"
                >
                  <div className="text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    {spec.label}
                  </div>
                  <div className="text-xs font-semibold text-white mt-0.5">{spec.value}</div>
                </div>
              ))}
            </div>

            <div>
              <div className="text-xs font-medium text-[#94A3B8] mb-1.5">Ideal Deployment Sites:</div>
              <div className="flex flex-wrap gap-1.5">
                {product.idealFor.map((place) => (
                  <span
                    key={place}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-200"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#14B8A6]" />
                    {place}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectForConsultation(product)}
                className="btn-glow-teal w-full py-3 rounded-full text-sm font-semibold text-white flex items-center justify-center gap-2 cursor-pointer"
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
        className="relative w-full max-w-md rounded-3xl bg-[#121C29] border border-[#14B8A6]/60 shadow-[0_0_45px_rgba(20,184,166,0.28)] p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#0B111A] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {viewMode === 'login' ? (
          <div className="space-y-5">
            <div className="text-center">
              <div className="voltifi-nav-logo text-xl tracking-widest mb-1">VOLTIFI</div>
              <h3 className="font-display text-xl font-bold text-white">
                Partner CMS &amp; Telemetry Login
              </h3>
              <p className="text-xs text-[#94A3B8] mt-1">
                Monitor live charger uptime, energy dispensed, and instant settlement payouts.
              </p>
            </div>

            <form onSubmit={handleDemoSignIn} className="space-y-3.5">
              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block">
                <span className="block text-[11px] text-[#94A3B8]">Partner ID or Email*</span>
                <input
                  type="text"
                  value={partnerId}
                  onChange={(e) => setPartnerId(e.target.value)}
                  placeholder="partner@voltifi.in"
                  className="w-full bg-transparent text-sm text-white focus:outline-none mt-0.5"
                />
              </label>

              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block">
                <span className="block text-[11px] text-[#94A3B8]">Password / OTP*</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm text-white focus:outline-none mt-0.5"
                />
              </label>

              <button
                type="submit"
                className="btn-glow-teal w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer"
              >
                Access Live CMS Dashboard
              </button>
            </form>

            <div className="text-center pt-2 border-t border-white/10">
              <p className="text-xs text-[#94A3B8]">
                Not a Voltifi infrastructure partner yet?{' '}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookConsultation();
                  }}
                  className="text-[#00E5FF] font-medium hover:underline cursor-pointer"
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
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-[#10B981]">
                  <Radio className="w-3.5 h-3.5 animate-pulse" /> OCPP 2.0.1 LIVE TELEMETRY
                </span>
                <h4 className="font-display text-lg font-bold text-white">
                  Pune Sahakar Nagar Hub #04
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setViewMode('login')}
                className="text-xs text-[#94A3B8] hover:text-white underline cursor-pointer"
              >
                Sign out
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-2xl bg-[#0B111A] border border-[#10B981]/40">
                <div className="text-[11px] text-[#94A3B8]">Today&apos;s Revenue</div>
                <div className="text-lg font-bold text-[#10B981]">₹14,820</div>
                <div className="text-[10px] text-emerald-400">+19.4% vs last week</div>
              </div>
              <div className="p-3 rounded-2xl bg-[#0B111A] border border-[#00E5FF]/40">
                <div className="text-[11px] text-[#94A3B8]">Active Sessions</div>
                <div className="text-lg font-bold text-[#00E5FF]">5 / 6 Bays</div>
                <div className="text-[10px] text-cyan-300">99.6% Network Uptime</div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B111A] border border-white/10 p-3 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-white font-medium flex items-center gap-1.5">
                  <BatteryCharging className="w-4 h-4 text-[#00E5FF]" /> DC-120kW Dual Gun #1
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono-tech">
                  CHARGING (84%)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white font-medium flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#14B8A6]" /> Swap Locker Kiosk #2
                </span>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono-tech">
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
              className="btn-glow-teal w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer"
            >
              Deploy a Hub Like This — Book Consultation
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
