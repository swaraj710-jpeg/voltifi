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
        {/* Subtle top blue ambient light */}
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
          }}
        />

        {/* Centered Title */}
        <h3 className="relative z-10 mb-6 text-center font-display text-2xl font-semibold tracking-tight text-[#213263] sm:text-[28px]">
          Book a Free Consultation
        </h3>

        {!submitted && (preselect?.chargerType || preselect?.propertyType) && (
          <div className="relative z-10 mb-4 rounded-full border border-[#2563EB]/20 bg-[#EEF2FF] px-4 py-2 text-center text-xs text-[#2563EB]">
            Selected Interest:{' '}
            <span className="font-semibold text-[#213263]">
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
                <span className="block text-[11px] font-medium leading-tight text-[#64748B]">
                  First Name*
                </span>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="eg. John"
                  className="mt-0.5 w-full bg-transparent text-sm text-[#0F172A] placeholder-[#64748B]/75 focus:outline-none"
                  required
                />
              </label>

              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block cursor-text">
                <span className="block text-[11px] font-medium leading-tight text-[#64748B]">
                  Last Name*
                </span>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="eg. Doe"
                  className="mt-0.5 w-full bg-transparent text-sm text-[#0F172A] placeholder-[#64748B]/75 focus:outline-none"
                  required
                />
              </label>
            </div>

            {/* Row 2 (Full width): Email* */}
            <label className="capsule-input-wrap rounded-full px-5 py-2.5 block cursor-text">
              <span className="block text-[11px] font-medium leading-tight text-[#64748B]">
                Email*
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="eg. example@gmail.com"
                className="mt-0.5 w-full bg-transparent text-sm text-[#0F172A] placeholder-[#64748B]/75 focus:outline-none"
                required
              />
            </label>

            {/* Row 3 (Full width): Mobile Number* */}
            <label className="capsule-input-wrap rounded-full px-5 py-2.5 block cursor-text">
              <span className="block text-[11px] font-medium leading-tight text-[#64748B]">
                Mobile Number*
              </span>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="91 9876543210"
                className="mt-0.5 w-full bg-transparent text-sm text-[#0F172A] placeholder-[#64748B]/75 focus:outline-none"
                required
              />
            </label>

            {/* Row 4 (2 columns): City* and State* dropdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block cursor-text">
                <span className="block text-[11px] font-medium leading-tight text-[#64748B]">
                  City*
                </span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Eg. Mumbai"
                  className="mt-0.5 w-full bg-transparent text-sm text-[#0F172A] placeholder-[#64748B]/75 focus:outline-none"
                  required
                />
              </label>

              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block relative cursor-pointer">
                <span className="block text-[11px] font-medium leading-tight text-[#64748B]">
                  State*
                </span>
                <div className="relative flex items-center">
                  <select
                    value={stateVal}
                    onChange={(e) => setStateVal(e.target.value)}
                    aria-label="State"
                    className="mt-0.5 w-full appearance-none bg-transparent pr-6 text-sm text-[#0F172A] focus:outline-none cursor-pointer"
                    required
                  >
                    <option value="" className="bg-white text-slate-600">
                      Enter your state
                    </option>
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st} className="bg-white text-slate-900">
                        {st}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-0 pointer-events-none w-4 h-4 text-[#64748B]" />
                </div>
              </label>
            </div>

            {/* Row 5 (Half width): PinCode* */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="capsule-input-wrap rounded-full px-5 py-2.5 block cursor-text">
                <span className="block text-[11px] font-medium leading-tight text-[#64748B]">
                  PinCode*
                </span>
                <input
                  type="text"
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  placeholder="400097"
                  maxLength={6}
                  className="mt-0.5 w-full bg-transparent text-sm text-[#0F172A] placeholder-[#64748B]/75 focus:outline-none"
                  required
                />
              </label>
            </div>

            {/* Radio group: Proceed as* with Business selected by default and Individual */}
            <div className="pt-2 pb-1 px-1">
              <span className="mb-2.5 block text-sm font-medium text-[#213263]">
                Proceed as*
              </span>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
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
                            ? 'border-[#3B82F6] bg-[#3B82F6]/15 shadow-[0_0_10px_rgba(59,130,246,0.65)]'
                            : 'border-slate-400 bg-transparent group-hover:border-[#2563EB]'
                        }`}
                      >
                        {selected && (
                          <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
                        )}
                      </span>
                      <span
                        className={`text-sm transition-colors ${
                          selected ? 'font-medium text-[#213263]' : 'text-[#64748B]'
                        }`}
                      >
                        {option}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Full-width rounded pill primary CTA button */}
            <div className="pt-2">
              {errorMessage && (
                <div
                  role="alert"
                  className="mb-3 rounded-2xl border border-[#2563EB]/20 bg-[#EEF2FF] p-3.5 text-sm text-[#334155]"
                >
                  {errorMessage}
                </div>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full border border-[#213263]/20 bg-white py-3.5 font-display text-base font-semibold tracking-wide text-[#213263] transition-colors hover:bg-[#EEF2FF] cursor-pointer"
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </form>
        )}

        {/* CONFIRMATION STATE */}
        {submitted && (
          <div className="text-center py-4 space-y-4 relative z-10">
            <div className="w-16 h-16 rounded-full bg-[#2563EB]/20 border-2 border-[#2563EB] flex items-center justify-center mx-auto shadow-[0_0_24px_rgba(37,99,235,0.4)]">
              <Check className="w-8 h-8 text-[#2563EB]" />
            </div>

            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/40 text-xs font-mono-tech text-[#3B82F6] mb-2">
                Booking ID: {referenceId}
              </span>
              <h4 className="font-display text-xl font-bold text-[#213263]">
                Consultation Request Confirmed!
              </h4>
              <p className="mx-auto mt-1 max-w-md text-sm text-[#475569]">
                Thank you,{' '}
                <span className="font-medium text-[#213263]">
                  {submittedDetails?.firstName} {submittedDetails?.lastName}
                </span>
                . Our EV Infrastructure Specialist for{' '}
                <span className="font-medium text-[#2563EB]">{submittedDetails?.city || 'Mumbai'}</span> will contact you
                within 4 business hours to schedule your Free Site Assessment.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[#213263]/10 bg-[#F5F8FF] p-3.5 text-left text-xs">
              <div>
                <span className="block text-[#64748B]">Applicant Type</span>
                <span className="font-semibold text-[#213263]">{submittedDetails?.proceedAs} Partner</span>
              </div>
              <div>
                <span className="block text-[#64748B]">Location</span>
                <span className="font-semibold text-[#213263]">
                  {submittedDetails?.city || 'Mumbai'}, {submittedDetails?.stateVal || 'Maharashtra'} ({submittedDetails?.pinCode || '400097'})
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="btn-primary-glow px-8 py-3 rounded-full text-sm font-semibold text-white cursor-pointer"
            >
              Book Another Site Consultation
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
