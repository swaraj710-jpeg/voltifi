import React, { useState } from 'react';
import { INDIAN_STATES } from '../data/voltifiData';
import { Check, ChevronDown } from 'lucide-react';

export interface ConsultationPreselect {
  chargerType?: 'AC Chargers' | 'DC Chargers' | 'Battery Swapping';
  propertyType?: string;
  timestamp?: number;
}

interface ConsultationFormProps {
  preselect?: ConsultationPreselect;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({ preselect }) => {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('VLT-2026-8941');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedDetails, setSubmittedDetails] = useState<{
    firstName: string;
    lastName: string;
    city: string;
    stateVal: string;
    pinCode: string;
    proceedAs: 'Business' | 'Individual';
  } | null>(null);

  // Personal fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [proceedAs, setProceedAs] = useState<'Business' | 'Individual'>('Business');

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const missingFields = [
      !firstName.trim() && 'First Name',
      !lastName.trim() && 'Last Name',
      !email.trim() && 'Email',
      !mobile.trim() && 'Mobile Number',
      !city.trim() && 'City',
      !stateVal.trim() && 'State',
      !pinCode.trim() && 'PinCode',
      !proceedAs && 'Applicant Type',
    ].filter((field): field is string => Boolean(field));

    if (missingFields.length > 0) {
      setErrorMessage(`Please complete the required fields: ${missingFields.join(', ')}.`);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    const details = {
      firstName,
      lastName,
      email: email.trim(),
      mobile,
      city,
      stateVal,
      pinCode,
      proceedAs,
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '3e364a2b-9d0b-4729-a508-066cbb766486',
          subject: 'New VOLTIFI Consultation Request',
          from_name: 'VOLTIFI Website',
          'First Name': details.firstName,
          'Last Name': details.lastName,
          Email: details.email,
          'Mobile Number': details.mobile,
          City: details.city,
          State: details.stateVal,
          'PIN Code': details.pinCode,
          'Applicant Type': details.proceedAs,
          'Property Type': preselect?.propertyType ?? 'Not selected',
          'Charger Type': preselect?.chargerType ?? 'Not selected',
          'Preselection Timestamp': preselect?.timestamp ?? 'Not provided',
        }),
      });
      const result: { success?: boolean; message?: string } = await response.json();

      if (!result.success) {
        setErrorMessage(result.message || 'We could not submit your request. Please try again.');
        return;
      }

      const randomNum = Math.floor(1000 + Math.random() * 9000);
      setReferenceId(`VLT-2026-${randomNum}`);
      setSubmittedDetails(details);
      setFirstName('');
      setLastName('');
      setEmail('');
      setMobile('');
      setCity('');
      setStateVal('');
      setPinCode('');
      setProceedAs('Business');
      setSubmitted(true);
    } catch {
      setErrorMessage('We could not submit your request. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmittedDetails(null);
    setErrorMessage('');
    setFirstName('');
    setLastName('');
    setEmail('');
    setMobile('');
    setCity('');
    setStateVal('');
    setPinCode('');
    setProceedAs('Business');
  };

  return (
    <div className="w-full max-w-[560px] mx-auto">
      <div className="consultation-shell rounded-[28px] p-6 sm:p-9 relative overflow-hidden">
        {/* Subtle top cyan ambient light */}
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(0,229,255,0.16) 0%, transparent 70%)',
          }}
        />

        {/* Centered Title */}
        <h3 className="relative z-10 font-display text-2xl sm:text-[28px] font-semibold text-white text-center tracking-tight mb-6">
          Book a Free Consultation
        </h3>

        {!submitted && (preselect?.chargerType || preselect?.propertyType) && (
          <div className="relative z-10 mb-4 px-4 py-2 rounded-full bg-[#0F4C5C]/40 border border-[#14B8A6]/40 text-xs text-center text-[#00E5FF]">
            Selected Interest:{' '}
            <span className="text-white font-semibold">
              {[preselect.chargerType, preselect.propertyType].filter(Boolean).join(' • ')}
            </span>
          </div>
        )}

        {/* PERSONAL DETAILS FORM */}
        {!submitted && (
          <form onSubmit={handleFinalSubmit} className="space-y-3.5 relative z-10">
            {/* Row 1 (2 columns): First Name* and Last Name* */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block cursor-text">
                <span className="block text-[11px] font-medium text-[#94A3B8] leading-tight">
                  First Name*
                </span>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="eg. John"
                  className="w-full bg-transparent text-sm text-white placeholder-[#CBD5E1]/75 focus:outline-none mt-0.5"
                  required
                />
              </label>

              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block cursor-text">
                <span className="block text-[11px] font-medium text-[#94A3B8] leading-tight">
                  Last Name*
                </span>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="eg. Doe"
                  className="w-full bg-transparent text-sm text-white placeholder-[#CBD5E1]/75 focus:outline-none mt-0.5"
                  required
                />
              </label>
            </div>

            {/* Row 2 (Full width): Email* */}
            <label className="capsule-input-wrap rounded-full px-5 py-2.5 block cursor-text">
              <span className="block text-[11px] font-medium text-[#94A3B8] leading-tight">
                Email*
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="eg. example@gmail.com"
                className="w-full bg-transparent text-sm text-white placeholder-[#CBD5E1]/75 focus:outline-none mt-0.5"
                required
              />
            </label>

            {/* Row 3 (Full width): Mobile Number* */}
            <label className="capsule-input-wrap rounded-full px-5 py-2.5 block cursor-text">
              <span className="block text-[11px] font-medium text-[#94A3B8] leading-tight">
                Mobile Number*
              </span>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="91 9876543210"
                className="w-full bg-transparent text-sm text-white placeholder-[#CBD5E1]/75 focus:outline-none mt-0.5"
                required
              />
            </label>

            {/* Row 4 (2 columns): City* and State* dropdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block cursor-text">
                <span className="block text-[11px] font-medium text-[#94A3B8] leading-tight">
                  City*
                </span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Eg. Mumbai"
                  className="w-full bg-transparent text-sm text-white placeholder-[#CBD5E1]/75 focus:outline-none mt-0.5"
                  required
                />
              </label>

              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block relative cursor-pointer">
                <span className="block text-[11px] font-medium text-[#94A3B8] leading-tight">
                  State*
                </span>
                <div className="relative flex items-center">
                  <select
                    value={stateVal}
                    onChange={(e) => setStateVal(e.target.value)}
                    aria-label="State"
                    className="w-full bg-transparent text-sm text-white focus:outline-none mt-0.5 appearance-none pr-6 cursor-pointer"
                    required
                  >
                    <option value="" className="bg-[#121C29] text-slate-300">
                      Enter your state
                    </option>
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st} className="bg-[#121C29] text-white">
                        {st}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#94A3B8] absolute right-0 pointer-events-none" />
                </div>
              </label>
            </div>

            {/* Row 5 (Half width): PinCode* */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block cursor-text">
                <span className="block text-[11px] font-medium text-[#94A3B8] leading-tight">
                  PinCode*
                </span>
                <input
                  type="text"
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  placeholder="400097"
                  maxLength={6}
                  className="w-full bg-transparent text-sm text-white placeholder-[#CBD5E1]/75 focus:outline-none mt-0.5"
                  required
                />
              </label>
            </div>

            {/* Radio group: Proceed as* with Business (default in glowing cyan) and Individual */}
            <div className="pt-2 pb-1 px-1">
              <span className="block text-sm font-medium text-white mb-2.5">
                Proceed as*
              </span>
              <div className="flex items-center gap-6">
                {(['Business', 'Individual'] as const).map((option) => {
                  const selected = proceedAs === option;
                  return (
                    <label
                      key={option}
                      onClick={() => setProceedAs(option)}
                      className="inline-flex items-center gap-2.5 cursor-pointer select-none group"
                    >
                      <input
                        type="radio"
                        name="proceedAs"
                        value={option}
                        checked={selected}
                        onChange={() => setProceedAs(option)}
                        required
                        className="sr-only"
                      />
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${
                          selected
                            ? 'border-[#00E5FF] bg-[#00E5FF]/15 shadow-[0_0_10px_rgba(0,229,255,0.65)]'
                            : 'border-slate-500 bg-transparent group-hover:border-slate-300'
                        }`}
                      >
                        {selected && (
                          <span className="w-2 h-2 rounded-full bg-[#00E5FF]" />
                        )}
                      </span>
                      <span
                        className={`text-sm transition-colors ${
                          selected ? 'text-white font-medium' : 'text-[#94A3B8]'
                        }`}
                      >
                        {option}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Full-width rounded pill CTA button in glowing dark teal */}
            <div className="pt-2">
              {errorMessage && (
                <div
                  role="alert"
                  className="mb-3 rounded-2xl bg-[#0B111A]/90 border border-[#14B8A6]/40 p-3.5 text-sm text-[#CBD5E1]"
                >
                  {errorMessage}
                </div>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-glow-teal w-full py-3.5 rounded-full text-white font-display font-semibold text-base tracking-wide cursor-pointer"
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </form>
        )}

        {/* CONFIRMATION STATE */}
        {submitted && (
          <div className="text-center py-4 space-y-4 relative z-10">
            <div className="w-16 h-16 rounded-full bg-[#10B981]/20 border-2 border-[#10B981] flex items-center justify-center mx-auto shadow-[0_0_24px_rgba(16,185,129,0.4)]">
              <Check className="w-8 h-8 text-[#10B981]" />
            </div>

            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-xs font-mono-tech text-[#00E5FF] mb-2">
                Booking ID: {referenceId}
              </span>
              <h4 className="font-display text-xl font-bold text-white">
                Consultation Request Confirmed!
              </h4>
              <p className="text-sm text-[#94A3B8] mt-1 max-w-md mx-auto">
                Thank you,{' '}
                <span className="text-white font-medium">
                  {submittedDetails?.firstName} {submittedDetails?.lastName}
                </span>
                . Our EV Infrastructure Specialist for{' '}
                <span className="text-[#14B8A6] font-medium">{submittedDetails?.city || 'Mumbai'}</span> will contact you
                within 4 business hours to schedule your Free Site Assessment.
              </p>
            </div>

            <div className="rounded-2xl bg-[#0B111A]/90 border border-white/10 p-3.5 text-xs text-left grid grid-cols-2 gap-2">
              <div>
                <span className="text-[#94A3B8] block">Applicant Type</span>
                <span className="text-white font-semibold">{submittedDetails?.proceedAs} Partner</span>
              </div>
              <div>
                <span className="text-[#94A3B8] block">Location</span>
                <span className="text-white font-semibold">
                  {submittedDetails?.city || 'Mumbai'}, {submittedDetails?.stateVal || 'Maharashtra'} ({submittedDetails?.pinCode || '400097'})
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="btn-glow-teal px-8 py-3 rounded-full text-sm font-semibold text-white cursor-pointer"
            >
              Book Another Site Consultation
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
