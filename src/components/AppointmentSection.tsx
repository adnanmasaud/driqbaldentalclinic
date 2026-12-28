import React, {useEffect, useMemo, useState} from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  APPOINTMENT_TIME_SLOTS,
  CLINIC_INFO,
  DENTAL_SERVICES,
} from '../data/clinicData';
import {
  AppointmentRequestPayload,
  FormattedBookingResult,
  buildGeneralWhatsAppUrl,
  getTodayIsoDate,
  isSundayIsoDate,
  prepareWhatsAppAppointmentRequest,
  submitAppointmentToDatabase,
} from '../lib/booking';
import {Reveal} from './Reveal';

interface AppointmentSectionProps {
  preselectedService: string;
}

type FormErrors = Partial<Record<keyof AppointmentRequestPayload, string>>;

const INITIAL_FORM: AppointmentRequestPayload = {
  fullName: '',
  phone: '',
  email: '',
  preferredDate: '',
  preferredTime: '',
  service: DENTAL_SERVICES[0].title,
  message: '',
};

export function AppointmentSection({
  preselectedService,
}: AppointmentSectionProps) {
  const [form, setForm] = useState<AppointmentRequestPayload>({
    ...INITIAL_FORM,
    service: preselectedService || DENTAL_SERVICES[0].title,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] =
    useState<FormattedBookingResult | null>(null);
  const [saveStatus, setSaveStatus] = useState<{
    saved: boolean;
    error?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const todayIso = useMemo(() => getTodayIsoDate(), []);

  useEffect(() => {
    if (!preselectedService) return;
    setForm((prev) => ({...prev, service: preselectedService}));
    setSubmittedResult(null);
    setSaveStatus(null);
  }, [preselectedService]);

  const validate = (values: AppointmentRequestPayload): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter the patient’s full name.';
    }

    const phoneDigits = values.phone.replace(/\D/g, '');
    if (!values.phone.trim()) {
      nextErrors.phone = 'Please provide a contact phone number.';
    } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      nextErrors.phone = 'Enter a valid phone number (10–15 digits).';
    }

    if (values.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(values.email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }

    if (!values.preferredDate) {
      nextErrors.preferredDate = 'Please choose a preferred appointment date.';
    } else if (values.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Please select today or an upcoming date.';
    } else if (isSundayIsoDate(values.preferredDate)) {
      nextErrors.preferredDate =
        'The clinic is closed on Sundays. Please pick Monday through Saturday.';
    }

    if (!values.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time slot.';
    }

    if (!values.service) {
      nextErrors.service = 'Please select a dental service.';
    }

    return nextErrors;
  };

  const handleFieldChange = (
    field: keyof AppointmentRequestPayload,
    value: string,
  ) => {
    setForm((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setCopied(false);

    const formatted = prepareWhatsAppAppointmentRequest(form);
    const result = await submitAppointmentToDatabase(form);

    setSaveStatus(result);
    setSubmittedResult(formatted);
    setIsSubmitting(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedResult) return;
    try {
      await navigator.clipboard.writeText(submittedResult.messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#20343D] placeholder:text-[#718096]/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B]';

  return (
    <section
      id="appointment"
      className="bg-[#F2FAFA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Booking Guidance */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#087E8B] mb-2">
              Appointments
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.65rem)] font-bold tracking-tight text-[#20343D] leading-[1.15]">
              Book Your Dental Appointment
            </h2>
            <p className="mt-4 text-[16px] leading-[1.68] text-[#718096] max-w-[46ch]">
              Take the first step towards a healthier smile. Contact BrightSmile
              Dental Care to arrange your dental consultation.
            </p>

            <div className="mt-8 pt-6 border-t border-[#20343D]/12 space-y-5">
              <div className="flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#20343D]">
                    Clinic Hours
                  </p>
                  <p className="text-sm text-[#718096] tabular-nums">
                    Monday to Saturday, 10:00 AM – 8:00 PM
                  </p>
                  <p className="text-xs text-[#718096] mt-0.5">
                    Sunday: Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#20343D]">
                    Call Directly
                  </p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="text-sm font-medium text-[#087E8B] hover:underline tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle
                  className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#20343D]">
                    WhatsApp Request Workflow
                  </p>
                  <p className="text-sm text-[#718096] leading-relaxed">
                    Submitting this form prepares your pre-filled message for
                    WhatsApp so our reception can review and confirm your
                    requested slot directly.
                  </p>
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#087E8B] hover:text-[#06636E]"
                  >
                    <span>Message directly on WhatsApp</span>
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Form or Ready-to-Send Confirmation */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-[24px] bg-white border border-[#20343D]/10 p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-36px_rgba(32,52,61,0.25)]">
              {submittedResult ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5">
                    {saveStatus?.saved ? (
                      <CheckCircle2
                        className="w-7 h-7 text-[#087E8B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="w-7 h-7 text-amber-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#20343D]">
                        {saveStatus?.saved
                          ? 'Appointment Request Saved'
                          : 'Send Your Request via WhatsApp'}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#718096]">
                        {saveStatus?.saved
                          ? 'Your booking request has been saved for the clinic team to review. It is pending confirmation—you can also send the message below via WhatsApp for a faster reply.'
                          : saveStatus?.error ??
                            'Could not save your request online right now. Please tap below to send your pre-filled details via WhatsApp.'}
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-xl bg-[#F2FAFA] border border-[#087E8B]/15 p-4 text-xs sm:text-sm font-body leading-relaxed text-[#20343D]">
                    {submittedResult.messageText}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submittedResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087E8B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#06636E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#20343D]/15 bg-white px-5 py-3.5 text-sm font-semibold text-[#20343D] transition-colors hover:bg-[#F2FAFA] hover:border-[#087E8B]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#087E8B]" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedResult(null);
                        setSaveStatus(null);
                      }}
                      className="px-4 py-3 text-sm font-medium text-[#718096] hover:text-[#20343D] transition-colors"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                >
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-medium text-[#20343D] mb-1.5"
                    >
                      Patient Full Name <span className="text-[#087E8B]">*</span>
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g., Ahmed Khan"
                      value={form.fullName}
                      onChange={(e) =>
                        handleFieldChange('fullName', e.target.value)
                      }
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'error-patient-name' : undefined
                      }
                      className={`${inputBase} ${
                        errors.fullName
                          ? 'border-red-500'
                          : 'border-[#20343D]/15 focus:border-[#087E8B]'
                      }`}
                    />
                    {errors.fullName ? (
                      <p
                        id="error-patient-name"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    ) : null}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-medium text-[#20343D] mb-1.5"
                    >
                      Phone Number <span className="text-[#087E8B]">*</span>
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="+92 300 0000000"
                      value={form.phone}
                      onChange={(e) =>
                        handleFieldChange('phone', e.target.value)
                      }
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? 'error-patient-phone' : undefined
                      }
                      className={`${inputBase} tabular-nums ${
                        errors.phone
                          ? 'border-red-500'
                          : 'border-[#20343D]/15 focus:border-[#087E8B]'
                      }`}
                    />
                    {errors.phone ? (
                      <p
                        id="error-patient-phone"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    ) : null}
                  </div>

                  {/* Email Address (Optional) */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="patient-email"
                      className="block text-sm font-medium text-[#20343D] mb-1.5"
                    >
                      Email Address{' '}
                      <span className="text-xs font-normal text-[#718096]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="patient-email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={form.email}
                      onChange={(e) =>
                        handleFieldChange('email', e.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'error-patient-email' : undefined
                      }
                      className={`${inputBase} ${
                        errors.email
                          ? 'border-red-500'
                          : 'border-[#20343D]/15 focus:border-[#087E8B]'
                      }`}
                    />
                    {errors.email ? (
                      <p
                        id="error-patient-email"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    ) : null}
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block text-sm font-medium text-[#20343D] mb-1.5"
                    >
                      Preferred Date <span className="text-[#087E8B]">*</span>
                    </label>
                    <input
                      id="preferred-date"
                      type="date"
                      required
                      min={todayIso}
                      value={form.preferredDate}
                      onChange={(e) =>
                        handleFieldChange('preferredDate', e.target.value)
                      }
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={
                        errors.preferredDate
                          ? 'error-preferred-date'
                          : undefined
                      }
                      className={`${inputBase} tabular-nums ${
                        errors.preferredDate
                          ? 'border-red-500'
                          : 'border-[#20343D]/15 focus:border-[#087E8B]'
                      }`}
                    />
                    {errors.preferredDate ? (
                      <p
                        id="error-preferred-date"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.preferredDate}</span>
                      </p>
                    ) : null}
                  </div>

                  {/* Preferred Time */}
                  <div>
                    <label
                      htmlFor="preferred-time"
                      className="block text-sm font-medium text-[#20343D] mb-1.5"
                    >
                      Preferred Time <span className="text-[#087E8B]">*</span>
                    </label>
                    <select
                      id="preferred-time"
                      required
                      value={form.preferredTime}
                      onChange={(e) =>
                        handleFieldChange('preferredTime', e.target.value)
                      }
                      aria-invalid={Boolean(errors.preferredTime)}
                      aria-describedby={
                        errors.preferredTime
                          ? 'error-preferred-time'
                          : undefined
                      }
                      className={`${inputBase} tabular-nums ${
                        errors.preferredTime
                          ? 'border-red-500'
                          : 'border-[#20343D]/15 focus:border-[#087E8B]'
                      }`}
                    >
                      <option value="">Select a time slot</option>
                      {APPOINTMENT_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.preferredTime ? (
                      <p
                        id="error-preferred-time"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.preferredTime}</span>
                      </p>
                    ) : null}
                  </div>

                  {/* Dental Service */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="dental-service"
                      className="block text-sm font-medium text-[#20343D] mb-1.5"
                    >
                      Dental Service <span className="text-[#087E8B]">*</span>
                    </label>
                    <select
                      id="dental-service"
                      required
                      value={form.service}
                      onChange={(e) =>
                        handleFieldChange('service', e.target.value)
                      }
                      aria-invalid={Boolean(errors.service)}
                      className={`${inputBase} ${
                        errors.service
                          ? 'border-red-500'
                          : 'border-[#20343D]/15 focus:border-[#087E8B]'
                      }`}
                    >
                      {DENTAL_SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="General Consultation">
                        General Consultation
                      </option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="additional-message"
                      className="block text-sm font-medium text-[#20343D] mb-1.5"
                    >
                      Additional Message{' '}
                      <span className="text-xs font-normal text-[#718096]">
                        (Optional)
                      </span>
                    </label>
                    <textarea
                      id="additional-message"
                      rows={3}
                      placeholder="Briefly share your dental concern or preferred timing notes..."
                      value={form.message}
                      onChange={(e) =>
                        handleFieldChange('message', e.target.value)
                      }
                      className={`${inputBase} resize-none border-[#20343D]/15 focus:border-[#087E8B]`}
                    />
                  </div>

                  <div className="sm:col-span-2 pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087E8B] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-[#06636E] hover:-translate-y-0.5 shadow-[0_12px_28px_-16px_rgba(8,126,139,0.75)] disabled:opacity-65 disabled:hover:translate-y-0 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            className="w-4 h-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Saving Request...</span>
                        </>
                      ) : (
                        <>
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Request Appointment</span>
                        </>
                      )}
                    </button>

                    <p className="text-xs text-[#718096]">
                      Saves your request &amp; prepares a WhatsApp message.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
