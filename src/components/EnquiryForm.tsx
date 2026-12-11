import React, { useEffect, useState } from 'react';
import { Upload, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { BRAND, CONFIRMED_SERVICES } from '../data/brandData';
import { BorderlessCTA } from './BorderlessCTA';

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  location?: string;
  projectType?: string;
  service?: string;
  description?: string;
  photos?: string;
}

interface SubmissionReceipt {
  referenceId: string;
  smtpDispatched: boolean;
  message: string;
  uploadedCount: number;
}

export const EnquiryForm: React.FC = () => {
  const [csrfToken, setCsrfToken] = useState<string>('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [projectType, setProjectType] = useState<'Residential' | 'Commercial'>('Residential');
  const [service, setService] = useState<string>('Microcement');
  const [approxArea, setApproxArea] = useState('');
  const [description, setDescription] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState(''); // Honeypot anti-spam
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/csrf-token', { credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.csrfToken) {
          setCsrfToken(data.csrfToken);
        }
      })
      .catch(() => {
        // Handled on submit if backend is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviews(urls);
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    const combined = [...files, ...selected].slice(0, 3);
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const invalid = combined.find(
      (f) => !allowedTypes.includes(f.type) || f.size > 5 * 1024 * 1024
    );

    if (invalid) {
      setErrors((prev) => ({
        ...prev,
        photos: 'Accepted formats: JPG, PNG, or WebP up to 5 MB each (maximum 3 photographs).',
      }));
      return;
    }

    setErrors((prev) => ({ ...prev, photos: undefined }));
    setFiles(combined);
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const validateClient = (): boolean => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (location.trim().length < 2) {
      nextErrors.location = 'Please provide your San Diego County project location.';
    }
    if (!service) {
      nextErrors.service = 'Please select a surface service.';
    }
    if (description.trim().length < 15) {
      nextErrors.description = 'Please describe your project scope (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validateClient()) return;

    setSubmitting(true);
    try {
      let tokenToUse = csrfToken;
      if (!tokenToUse) {
        const tokenRes = await fetch('/api/csrf-token', { credentials: 'same-origin' });
        if (tokenRes.ok) {
          const tokenData = await tokenRes.json();
          tokenToUse = tokenData.csrfToken;
          setCsrfToken(tokenToUse);
        }
      }

      const formData = new FormData();
      formData.append('fullName', fullName.trim());
      formData.append('phone', phone.trim());
      formData.append('email', email.trim());
      formData.append('location', location.trim());
      formData.append('projectType', projectType);
      formData.append('service', service);
      formData.append('approxArea', approxArea.trim());
      formData.append('description', description.trim());
      formData.append('website', websiteTrap);
      files.forEach((file) => {
        formData.append('photos', file);
      });

      const response = await fetch('/api/enquiries', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'X-CSRF-Token': tokenToUse,
        },
        body: formData,
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.ok) {
        setServerError(
          result?.error ||
            'Unable to submit your enquiry right now. Please verify your details or reach us via @chavarin_coatings on Instagram.'
        );
        return;
      }

      setReceipt({
        referenceId: result.referenceId,
        smtpDispatched: Boolean(result.smtpDispatched),
        message: result.message,
        uploadedCount: result.uploadedCount ?? files.length,
      });

      // Reset form fields on verified server acceptance
      setFullName('');
      setPhone('');
      setEmail('');
      setLocation('');
      setApproxArea('');
      setDescription('');
      setFiles([]);
      setErrors({});
    } catch {
      setServerError(
        'Network error while submitting your enquiry. Please try again or message @chavarin_coatings on Instagram.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="py-12 border-t border-b border-white/20">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-[#C9AD79] shrink-0 mt-1" aria-hidden="true" />
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9AD79]">
              Enquiry Logged · Reference {receipt.referenceId}
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
              Project Enquiry Received
            </h3>
            <p className="text-base text-white/85 leading-relaxed max-w-xl">
              {receipt.message}
              {receipt.uploadedCount > 0 &&
                ` (${receipt.uploadedCount} project photograph${receipt.uploadedCount > 1 ? 's' : ''} attached and validated.)`}
            </p>
            {!receipt.smtpDispatched && (
              <p className="text-sm text-[#E6DCCD]/85 leading-relaxed max-w-xl">
                Note: Direct email forwarding is not yet configured on this server; your enquiry has been securely recorded under reference{' '}
                <span className="font-semibold tabular-nums text-white">{receipt.referenceId}</span>. For immediate direct messaging, connect with{' '}
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-[#C9AD79] hover:text-white"
                >
                  {BRAND.instagramHandle}
                </a>
                .
              </p>
            )}
            <div className="pt-2">
              <BorderlessCTA
                label="SUBMIT ANOTHER PROJECT"
                onClick={() => setReceipt(null)}
                tone="light"
                size="sm"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Honeypot anti-spam trap */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website-trap">Leave this field empty</label>
        <input
          id="website-trap"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteTrap}
          onChange={(e) => setWebsiteTrap(e.target.value)}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 py-4 px-5 bg-[#BD7657]/20 border-b-2 border-[#BD7657] text-white"
        >
          <AlertCircle className="w-5 h-5 text-[#C9AD79] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm leading-relaxed">{serverError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
        {/* Full Name */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="enquiry-full-name"
            className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9AD79]"
          >
            Full Name *
          </label>
          <input
            id="enquiry-full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="bg-transparent border-0 border-b border-white/30 focus:border-[#C9AD79] focus:outline-none py-3 text-base text-white placeholder:text-white/40 transition-colors"
          />
          {errors.fullName && (
            <span className="text-xs text-[#E6DCCD] font-medium">{errors.fullName}</span>
          )}
        </div>

        {/* Phone Number */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="enquiry-phone"
            className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9AD79]"
          >
            Phone Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(619) 000-0000"
            className="bg-transparent border-0 border-b border-white/30 focus:border-[#C9AD79] focus:outline-none py-3 text-base text-white placeholder:text-white/40 transition-colors tabular-nums"
          />
          {errors.phone && (
            <span className="text-xs text-[#E6DCCD] font-medium">{errors.phone}</span>
          )}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="enquiry-email"
            className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9AD79]"
          >
            Email Address *
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@domain.com"
            className="bg-transparent border-0 border-b border-white/30 focus:border-[#C9AD79] focus:outline-none py-3 text-base text-white placeholder:text-white/40 transition-colors"
          />
          {errors.email && (
            <span className="text-xs text-[#E6DCCD] font-medium">{errors.email}</span>
          )}
        </div>

        {/* Project Location */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="enquiry-location"
            className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9AD79]"
          >
            Project Location (San Diego County) *
          </label>
          <input
            id="enquiry-location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Neighborhood or area in San Diego County"
            className="bg-transparent border-0 border-b border-white/30 focus:border-[#C9AD79] focus:outline-none py-3 text-base text-white placeholder:text-white/40 transition-colors"
          />
          {errors.location && (
            <span className="text-xs text-[#E6DCCD] font-medium">{errors.location}</span>
          )}
        </div>

        {/* Residential or Commercial */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9AD79]">
            Property Sector *
          </span>
          <div className="flex items-center gap-8 pt-1">
            {(['Residential', 'Commercial'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setProjectType(type)}
                aria-pressed={projectType === type}
                className={`border-0 bg-transparent py-2 min-h-[44px] text-sm font-bold uppercase tracking-[0.1em] cursor-pointer transition-colors border-b-2 ${
                  projectType === type
                    ? 'text-[#C9AD79] border-b-[#C9AD79]'
                    : 'text-white/60 border-b-transparent hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Service Required */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="enquiry-service"
            className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9AD79]"
          >
            Service Required *
          </label>
          <select
            id="enquiry-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="bg-[#293239] border-0 border-b border-white/30 focus:border-[#C9AD79] focus:outline-none py-3 text-base text-white transition-colors"
          >
            {CONFIRMED_SERVICES.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
          {errors.service && (
            <span className="text-xs text-[#E6DCCD] font-medium">{errors.service}</span>
          )}
        </div>
      </div>

      {/* Approximate Project Area */}
      <div className="flex flex-col gap-2 max-w-md">
        <label
          htmlFor="enquiry-area"
          className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9AD79]"
        >
          Approximate Project Area (Optional)
        </label>
        <input
          id="enquiry-area"
          type="text"
          value={approxArea}
          onChange={(e) => setApproxArea(e.target.value)}
          placeholder="e.g. 650 sq ft living area, or 2 wet-room walls"
          className="bg-transparent border-0 border-b border-white/30 focus:border-[#C9AD79] focus:outline-none py-3 text-base text-white placeholder:text-white/40 transition-colors"
        />
      </div>

      {/* Project Description */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="enquiry-description"
          className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9AD79]"
        >
          Project Description & Surface Goals *
        </label>
        <textarea
          id="enquiry-description"
          rows={4}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe existing substrate conditions, desired aesthetic, interior or exterior scope, and timeline."
          className="bg-transparent border-0 border-b border-white/30 focus:border-[#C9AD79] focus:outline-none py-3 text-base text-white placeholder:text-white/40 transition-colors resize-y"
        />
        {errors.description && (
          <span className="text-xs text-[#E6DCCD] font-medium">{errors.description}</span>
        )}
      </div>

      {/* Optional Project Photographs */}
      <div className="flex flex-col gap-3">
        <label
          htmlFor="enquiry-photos"
          className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9AD79]"
        >
          Optional Project Photographs (Up to 3 · JPG, PNG, WebP · Max 5 MB)
        </label>

        <div className="flex flex-wrap items-center gap-6">
          <label
            htmlFor="enquiry-photos"
            className="inline-flex items-center gap-3 py-3 min-h-[44px] text-sm font-bold uppercase tracking-[0.08em] text-white hover:text-[#C9AD79] cursor-pointer transition-colors border-b border-white/30"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Attach Site Photographs</span>
            <input
              id="enquiry-photos"
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>

          {files.length > 0 && (
            <span className="text-xs text-white/70 tabular-nums">
              {files.length} / 3 file{files.length > 1 ? 's' : ''} selected
            </span>
          )}
        </div>

        {errors.photos && (
          <span className="text-xs text-[#E6DCCD] font-medium">{errors.photos}</span>
        )}

        {previews.length > 0 && (
          <div className="flex flex-wrap gap-5 pt-2">
            {previews.map((src, idx) => (
              <div key={src} className="relative w-28 h-20 overflow-hidden bg-[#181C20]">
                <img
                  src={src}
                  alt={`Uploaded site preview ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  aria-label={`Remove photograph ${idx + 1}`}
                  className="absolute top-1 right-1 bg-[#293239]/85 text-white p-1 border-0 cursor-pointer hover:text-[#C9AD79]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Borderless Primary Submit CTA */}
      <div className="pt-4 flex flex-wrap items-center justify-between gap-6 border-t border-white/15">
        <BorderlessCTA
          type="submit"
          label={submitting ? 'SENDING PROJECT ENQUIRY' : 'GET YOUR PROJECT QUOTE'}
          tone="light"
          size="lg"
          disabled={submitting}
        />
        <span className="text-xs text-white/60">
          Or message directly on Instagram:{' '}
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C9AD79] hover:text-white underline font-semibold"
          >
            {BRAND.instagramHandle}
          </a>
        </span>
      </div>
    </form>
  );
};
