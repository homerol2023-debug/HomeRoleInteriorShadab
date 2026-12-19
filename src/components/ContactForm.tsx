import React, { useState, useEffect } from 'react';
import { Send, MapPin, Phone, MessageSquare, AlertCircle, CheckCircle2, Copy, Check, ExternalLink } from 'lucide-react';
import { siteConfig, isWhatsAppConfigured } from '../data/siteConfig';
import { servicesData } from '../data/services';
import { SocialLinks } from './SocialLinks';

interface FormState {
  fullName: string;
  phone: string;
  propertyType: string;
  areaSqFt: string;
  service: string;
  location: string;
  timeline: string;
  notes: string;
}

interface ContactFormProps {
  initialService?: string;
  initialBudgetDetails?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  initialService,
  initialBudgetDetails,
}) => {
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    phone: '',
    propertyType: 'Apartment',
    areaSqFt: '',
    service: 'Complete Home Interiors',
    location: 'Sohna',
    timeline: 'Within 1-2 Months',
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [preparedMessage, setPreparedMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  // Sync initial service if passed from Service card or Budget Estimator
  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  // Sync initial budget notes if passed from Budget Estimator
  useEffect(() => {
    if (initialBudgetDetails) {
      setFormData((prev) => ({
        ...prev,
        notes: prev.notes ? `${prev.notes}\n\n[Budget Estimator Note]: ${initialBudgetDetails}` : `[Budget Estimator Note]: ${initialBudgetDetails}`
      }));
    }
  }, [initialBudgetDetails]);

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormState, string>> = {};

    if (!formData.fullName.trim()) {
      errs.fullName = 'Please enter your full name.';
    }

    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!cleanPhone) {
      errs.phone = 'Please enter your mobile number.';
    } else if (cleanPhone.length !== 10 || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      errs.phone = 'Enter a valid 10-digit Indian mobile number (starting with 6-9).';
    }

    if (!formData.propertyType) {
      errs.propertyType = 'Please select your property type.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildWhatsAppMessage = (): string => {
    const lines = [
      `*New Interior Design Enquiry for HomeRole Interior*`,
      ``,
      `*Name:* ${formData.fullName.trim()}`,
      `*Contact:* +91 ${formData.phone.trim()}`,
      `*Property Type:* ${formData.propertyType}`,
      formData.areaSqFt.trim() ? `*Approx. Area:* ${formData.areaSqFt.trim()} sq.ft.` : '',
      `*Service Required:* ${formData.service}`,
      `*Project Location:* ${formData.location}`,
      `*Preferred Timeline:* ${formData.timeline}`,
      formData.notes.trim() ? `*Project Details:* ${formData.notes.trim()}` : '',
      ``,
      `_Enquiry prepared via HomeRole Interior website_`
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = buildWhatsAppMessage();
    setPreparedMessage(message);

    if (isWhatsAppConfigured(siteConfig.whatsappNumber)) {
      const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, '');
      const encodedText = encodeURIComponent(message);
      const url = `https://wa.me/${cleanNumber}?text=${encodedText}`;
      setWhatsappUrl(url);
      window.open(url, '_blank', 'noopener,noreferrer');
      setSubmissionSuccess(true);
    } else {
      // Show guided configuration preview modal
      setPreviewModalOpen(true);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(preparedMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="bg-[#FFFDF9] py-16 lg:py-24 border-b border-[#263D30]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs uppercase font-semibold tracking-widest text-[#B59465]">
              Get In Touch
            </span>
            <span className="h-px w-6 bg-[#B59465]/40" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#192B21] tracking-tight">
            Your Dream Home Begins With a Conversation.
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#73766F] leading-relaxed">
            Share your space requirements, room preferences, and timeline. We will connect directly on WhatsApp to explore ideas and prepare your personalized consultation.
          </p>
        </div>

        {/* 2-Column Layout: Form & Info Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-8 bg-[#F5F1E9] p-6 sm:p-8 rounded-xs border border-[#263D30]/12 shadow-xs">
            
            {submissionSuccess && (
              <div className="mb-6 p-4 bg-[#263D30] text-[#FFFDF9] rounded-xs flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#B59465] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm space-y-1.5">
                  <p className="font-semibold">WhatsApp chat ready!</p>
                  <p className="text-[#F5F1E9]/80">
                    Please review and click &ldquo;Send&rdquo; in WhatsApp to submit your message directly to HomeRole Interior.
                  </p>
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B59465] hover:text-[#FFFDF9] underline underline-offset-4"
                    >
                      <span>Open WhatsApp Chat</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              
              {/* Row 1: Name and Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#192B21] mb-1.5">
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Rajesh Sharma"
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FFFDF9] border rounded-xs text-[#192B21] placeholder-[#73766F]/60 focus:outline-none focus:ring-1 focus:ring-[#263D30] ${
                      errors.fullName ? 'border-rose-500' : 'border-[#263D30]/20'
                    }`}
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#192B21] mb-1.5">
                    Indian Mobile Number <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-sm text-[#73766F] font-medium">+91</span>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      maxLength={10}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                      placeholder="9876543210"
                      className={`w-full pl-12 pr-3.5 py-2.5 text-sm bg-[#FFFDF9] border rounded-xs text-[#192B21] placeholder-[#73766F]/60 focus:outline-none focus:ring-1 focus:ring-[#263D30] ${
                        errors.phone ? 'border-rose-500' : 'border-[#263D30]/20'
                      }`}
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
                </div>
              </div>

              {/* Row 2: Property Type and Approximate Area */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="propertyType" className="block text-xs font-semibold uppercase tracking-wider text-[#192B21] mb-1.5">
                    Property Type <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="propertyType"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF9] border border-[#263D30]/20 rounded-xs text-[#192B21] focus:outline-none focus:ring-1 focus:ring-[#263D30]"
                  >
                    <option value="Apartment / High-Rise">Apartment / High-Rise</option>
                    <option value="Builder Floor">Builder Floor</option>
                    <option value="Independent House / Villa">Independent House / Villa</option>
                    <option value="Commercial / Other">Commercial / Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="areaSqFt" className="block text-xs font-semibold uppercase tracking-wider text-[#192B21] mb-1.5">
                    Approximate Area (sq. ft.)
                  </label>
                  <input
                    type="text"
                    id="areaSqFt"
                    name="areaSqFt"
                    value={formData.areaSqFt}
                    onChange={(e) => setFormData({ ...formData, areaSqFt: e.target.value })}
                    placeholder="e.g. 1650"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF9] border border-[#263D30]/20 rounded-xs text-[#192B21] placeholder-[#73766F]/60 focus:outline-none focus:ring-1 focus:ring-[#263D30]"
                  />
                </div>
              </div>

              {/* Row 3: Required Service and Project Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-[#192B21] mb-1.5">
                    Required Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF9] border border-[#263D30]/20 rounded-xs text-[#192B21] focus:outline-none focus:ring-1 focus:ring-[#263D30]"
                  >
                    {servicesData.map((s) => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                    <option value="General Interior Consultation">General Interior Consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="location" className="block text-xs font-semibold uppercase tracking-wider text-[#192B21] mb-1.5">
                    Project Location
                  </label>
                  <select
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF9] border border-[#263D30]/20 rounded-xs text-[#192B21] focus:outline-none focus:ring-1 focus:ring-[#263D30]"
                  >
                    <option value="Sohna">Sohna (South Gurugram)</option>
                    <option value="Sohna Road (Badshahpur/Subhash Chowk)">Sohna Road (Badshahpur/Subhash Chowk)</option>
                    <option value="Golf Course Extension Road">Golf Course Extension Road</option>
                    <option value="Southern Peripheral Road (SPR)">Southern Peripheral Road (SPR)</option>
                    <option value="New Gurugram (Sec 81-95)">New Gurugram (Sectors 81–95)</option>
                    <option value="Central Gurugram">Central Gurugram</option>
                    <option value="Other Haryana Location">Other Location</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Timeline */}
              <div>
                <label htmlFor="timeline" className="block text-xs font-semibold uppercase tracking-wider text-[#192B21] mb-1.5">
                  Preferred Start Timeline
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF9] border border-[#263D30]/20 rounded-xs text-[#192B21] focus:outline-none focus:ring-1 focus:ring-[#263D30]"
                >
                  <option value="Immediate (Possession Ready)">Immediate (Possession Ready)</option>
                  <option value="Within 1-2 Months">Within 1-2 Months</option>
                  <option value="Within 3-6 Months">Within 3-6 Months</option>
                  <option value="Early Planning / Research Stage">Early Planning / Research Stage</option>
                </select>
              </div>

              {/* Row 5: Notes */}
              <div>
                <label htmlFor="notes" className="block text-xs font-semibold uppercase tracking-wider text-[#192B21] mb-1.5">
                  Optional Project Description / Floor Plan Notes
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Share details like apartment society name, key rooms to renovate, or specific design preferences..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF9] border border-[#263D30]/20 rounded-xs text-[#192B21] placeholder-[#73766F]/60 focus:outline-none focus:ring-1 focus:ring-[#263D30]"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-[#FFFDF9] bg-[#263D30] hover:bg-[#192B21] transition-all rounded-xs shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263D30]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Consultation Enquiry via WhatsApp</span>
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#73766F] leading-tight">
                <AlertCircle className="w-4 h-4 text-[#B59465] shrink-0" aria-hidden="true" />
                <span>
                  WhatsApp enquiries are prepared with your details. You will have full opportunity to review and confirm the message before sending.
                </span>
              </div>

            </form>

          </div>

          {/* Right Column: Studio Information & Direct Coordinates */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-[#FFFDF9] p-6 rounded-xs border border-[#263D30]/12 shadow-2xs space-y-5">
              <h3 className="font-serif text-lg font-bold text-[#192B21] pb-3 border-b border-[#263D30]/10">
                Studio Location
              </h3>

              <div className="flex items-start gap-3 text-sm text-[#73766F]">
                <MapPin className="w-5 h-5 text-[#263D30] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#192B21]">HomeRole Interior</p>
                  <p>{siteConfig.location.displayString}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#73766F]">
                <Phone className="w-5 h-5 text-[#263D30] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#192B21]">Call / WhatsApp</p>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(siteConfig.defaultWhatsAppMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#263D30] underline underline-offset-4 transition-colors tabular-nums"
                  >
                    {siteConfig.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-[#263D30]/10 space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#192B21] block">
                  Follow Us
                </span>
                <SocialLinks variant="light" showLabels />
              </div>

              <div className="pt-3 border-t border-[#263D30]/10 space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#192B21] block">
                  Key Service Corridors:
                </span>
                <ul className="text-xs text-[#73766F] space-y-1">
                  {siteConfig.location.serviceAreas.map((area, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B59465]" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Respectful Static Architecture Notice */}
            <div className="p-5 rounded-xs bg-[#F5F1E9] border border-[#263D30]/10 text-xs text-[#73766F] space-y-2">
              <span className="font-semibold text-[#192B21] block">Privacy & Direct Connection</span>
              <p className="leading-relaxed">
                As a privacy-focused static website, your enquiry is not stored on external advertising databases. It connects you directly with HomeRole Interior over WhatsApp for genuine design discussions.
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* WhatsApp Preview & Configuration Modal (Shown when placeholder number is in use) */}
      {previewModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#192B21]/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-title"
        >
          <div className="bg-[#FFFDF9] rounded-xs border border-[#263D30]/20 max-w-lg w-full p-6 shadow-2xl space-y-5">
            
            <div className="flex items-center gap-3 text-[#263D30]">
              <MessageSquare className="w-6 h-6 text-[#B59465]" />
              <h3 id="preview-title" className="font-serif text-lg font-bold text-[#192B21]">
                Enquiry Ready for WhatsApp
              </h3>
            </div>

            <p className="text-xs text-[#73766F] leading-relaxed">
              Your inquiry has been formatted below.
              <span className="block mt-1 text-[#263D30] font-medium">
                (Owner Note: To enable 1-click WhatsApp redirects, configure your verified business phone number in <code>src/data/siteConfig.ts</code>).
              </span>
            </p>

            <div className="bg-[#F5F1E9] p-4 rounded-xs border border-[#263D30]/10 max-h-60 overflow-y-auto font-mono text-xs text-[#192B21] whitespace-pre-wrap leading-relaxed select-all">
              {preparedMessage}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={copyToClipboard}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-[#FFFDF9] bg-[#263D30] hover:bg-[#192B21] rounded-xs transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-[#B59465]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Enquiry Message'}</span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewModalOpen(false)}
                className="px-4 py-2.5 text-xs font-semibold text-[#192B21] bg-[#F5F1E9] hover:bg-[#EAE4D7] rounded-xs transition-colors border border-[#263D30]/10"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
