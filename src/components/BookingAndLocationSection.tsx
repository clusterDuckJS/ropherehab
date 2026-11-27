import { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  CalendarCheck,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Printer,
} from 'lucide-react';
import { CLINIC_INFO, REHAB_PILLARS } from '../data/clinicData';
import { useAccessibleFormSync } from '../hooks/useAccessibleFormSync';
import {
  isSupabaseConfigured,
  submitAppointmentRequest,
  type PreferredTime,
  type SubmissionResult,
} from '../lib/supabase';

interface BookingAndLocationSectionProps {
  selectedService: string;
  onServiceChange: (value: string) => void;
}

const SERVICE_OPTIONS = [
  'General Physiotherapy Assessment',
  ...REHAB_PILLARS.map((pillar) => pillar.title),
];

export function BookingAndLocationSection({
  selectedService,
  onServiceChange,
}: BookingAndLocationSectionProps) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const announcerRef = useAccessibleFormSync(formRef);

  const headingId = useId();
  const nameId = useId();
  const nameErrorId = useId();
  const phoneId = useId();
  const phoneHintId = useId();
  const phoneErrorId = useId();
  const emailId = useId();
  const emailHintId = useId();
  const emailErrorId = useId();
  const serviceId = useId();
  const notesId = useId();
  const wsibId = useId();
  const honeypotId = useId();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredTime, setPreferredTime] = useState<PreferredTime>('Morning');
  const [wsibOrInsurance, setWsibOrInsurance] = useState(false);
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<SubmissionResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService && !SERVICE_OPTIONS.includes(selectedService)) {
      onServiceChange(SERVICE_OPTIONS[0]);
    }
  }, [selectedService, onServiceChange]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    // Silent drop if bot filled the hidden honeypot
    if (honeypot.trim().length > 0) {
      return;
    }

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(
        'input:invalid, select:invalid, textarea:invalid'
      );
      form.reportValidity();
      firstInvalid?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitAppointmentRequest({
        full_name: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        service: selectedService,
        preferred_time: preferredTime,
        wsib_or_insurance: wsibOrInsurance,
        notes: notes.trim() || undefined,
      });

      setSubmission(result);
      setFullName('');
      setPhone('');
      setEmail('');
      setNotes('');
      setWsibOrInsurance(false);
      form.reset();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'We could not send your request right now. Please call 613.689.8000.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoSubject = encodeURIComponent(
    `Appointment Request — ${selectedService} (${preferredTime})`
  );
  const mailtoBody = encodeURIComponent(
    `Hello Rophe Rehab,\n\nI would like to request a physiotherapy appointment:\n- Service: ${selectedService}\n- Preferred Time: ${preferredTime}\n- WSIB / Direct Insurance Billing: ${
      wsibOrInsurance ? 'Yes' : 'No'
    }\n\nThank you!`
  );

  return (
    <section id="book-appointment" className="section-pad">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Booking &amp; Location</span>
          <h2>Request Your Belleville Physiotherapy Appointment</h2>
          <p>
            Select your service and preferred morning or evening window. Our clinic team will
            confirm your one-on-one visit promptly.
          </p>
        </div>

        <div className="booking-split">
          {/* Left Column: Accessible Appointment Request Form */}
          <div className="booking-card">
            <h3 id={headingId} style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>
              Appointment Request Form
            </h3>
            <p className="hint" style={{ marginBottom: '1.25rem' }}>
              Fields marked with <span aria-hidden="true">*</span>
              <span className="visually-hidden">an asterisk</span> are required.
            </p>

            {/* Single centralized polite live-region announcer for validation feedback */}
            <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

            <form
              ref={formRef}
              method="POST"
              action="#book-appointment"
              aria-labelledby={headingId}
              noValidate
              onSubmit={handleSubmit}
            >
              {/* Accessible Honeypot (hidden from keyboard & assistive tech) */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor={honeypotId}>Leave this field blank</label>
                <input
                  id={honeypotId}
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor={nameId}>
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id={nameId}
                  name="full_name"
                  type="text"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  minLength={2}
                  maxLength={100}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  data-error={nameErrorId}
                />
                <div id={nameErrorId} className="error-msg">
                  <span role="img" aria-label="Error">
                    <AlertCircle size={15} aria-hidden="true" />
                  </span>
                  <span>Please enter your full name (at least 2 characters).</span>
                </div>
              </div>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor={phoneId}>
                    Phone Number <span aria-hidden="true">*</span>
                  </label>
                  <span id={phoneHintId} className="hint">
                    Format: 613-555-0199
                  </span>
                  <input
                    id={phoneId}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    enterKeyHint="next"
                    required
                    pattern="[\d\s\-\.\(\)\+]{7,20}"
                    aria-describedby={phoneHintId}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    data-error={phoneErrorId}
                  />
                  <div id={phoneErrorId} className="error-msg">
                    <span role="img" aria-label="Error">
                      <AlertCircle size={15} aria-hidden="true" />
                    </span>
                    <span>Enter a valid phone number (at least 7 digits).</span>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor={emailId}>
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <span id={emailHintId} className="hint">
                    Format: you@example.com
                  </span>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    required
                    aria-describedby={emailHintId}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    data-error={emailErrorId}
                  />
                  <div id={emailErrorId} className="error-msg">
                    <span role="img" aria-label="Error">
                      <AlertCircle size={15} aria-hidden="true" />
                    </span>
                    <span>Enter an email address in the format you@example.com.</span>
                  </div>
                </div>
              </div>

              <div className="field">
                <label htmlFor={serviceId}>
                  Service Needed <span aria-hidden="true">*</span>
                </label>
                <select
                  id={serviceId}
                  name="service"
                  required
                  value={selectedService}
                  onChange={(e) => onServiceChange(e.target.value)}
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset className="radio-fieldset">
                <legend className="field-legend">Preferred Appointment Window</legend>
                <div className="radio-row">
                  {(['Morning', 'Evening', 'Either'] as const).map((slot) => (
                    <label key={slot} className="radio-option">
                      <input
                        type="radio"
                        name="preferred_time"
                        value={slot}
                        checked={preferredTime === slot}
                        onChange={() => setPreferredTime(slot)}
                      />
                      <span>{slot === 'Either' ? 'Either (First Available)' : `${slot} Hours`}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="field">
                <label htmlFor={notesId}>Reason for Visit or Questions (Optional)</label>
                <textarea
                  id={notesId}
                  name="notes"
                  maxLength={600}
                  enterKeyHint="done"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label htmlFor={wsibId} className="checkbox-option">
                  <input
                    id={wsibId}
                    name="wsib_or_insurance"
                    type="checkbox"
                    checked={wsibOrInsurance}
                    onChange={(e) => setWsibOrInsurance(e.target.checked)}
                  />
                  <span>I will be using WSIB or Direct Extended Health Insurance billing</span>
                </label>
              </div>

              <button
                type="submit"
                className="btn-pill btn-pill--primary"
                disabled={isSubmitting}
                style={{ width: '100%' }}
              >
                <CalendarCheck size={18} aria-hidden="true" />
                <span>{isSubmitting ? 'Submitting Request...' : 'Request Appointment'}</span>
              </button>

              {submitError && (
                <div className="form-status form-status--error" role="alert">
                  <strong>Submission could not be completed:</strong> {submitError}
                </div>
              )}

              {submission && (
                <div className="form-status form-status--success" role="status">
                  <strong>
                    {submission.mode === 'supabase'
                      ? 'Appointment request received!'
                      : 'Request prepared for our clinic team!'}
                  </strong>{' '}
                  Reference: <code>{submission.referenceId}</code>.{' '}
                  {submission.mode === 'supabase' ? (
                    <span>
                      Our Belleville reception desk will contact you shortly to confirm your
                      time slot.
                    </span>
                  ) : (
                    <span>
                      Direct online database storage is ready for Supabase connection. To send
                      your details right away from this static site, you can{' '}
                      <a href={`mailto:${CLINIC_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}>
                        email {CLINIC_INFO.email}
                      </a>{' '}
                      or call <a href={CLINIC_INFO.phoneHref}>{CLINIC_INFO.phoneDisplay}</a>.
                    </span>
                  )}
                </div>
              )}

              {!isSupabaseConfigured && !submission && (
                <p className="hint" style={{ marginTop: '0.85rem', marginBottom: 0 }}>
                  Prefer to book by phone? Call{' '}
                  <a href={CLINIC_INFO.phoneHref}>
                    <strong>{CLINIC_INFO.phoneDisplay}</strong>
                  </a>{' '}
                  for immediate scheduling.
                </p>
              )}
            </form>
          </div>

          {/* Right Column: Clinic Location, Direct Phone/Fax & Map */}
          <aside className="location-card" aria-label="Clinic location and contact details">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>
              Visit Our Belleville Clinic
            </h3>
            <p style={{ color: 'var(--color-espresso-muted)', marginBottom: '1rem' }}>
              Conveniently located on Maitland Drive with accessible ground-floor entry and
              dedicated patient parking.
            </p>

            <ul className="contact-list">
              <li>
                <span className="contact-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <strong>Address</strong>
                  <div>
                    <a
                      href={CLINIC_INFO.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressCityLine}
                    </a>
                  </div>
                </div>
              </li>

              <li>
                <span className="contact-icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <strong>Telephone</strong>
                  <div>
                    <a href={CLINIC_INFO.phoneHref}>{CLINIC_INFO.phoneDisplay}</a>
                  </div>
                </div>
              </li>

              <li>
                <span className="contact-icon" aria-hidden="true">
                  <Printer size={18} />
                </span>
                <div>
                  <strong>Fax (Referrals &amp; WSIB)</strong>
                  <div>{CLINIC_INFO.faxDisplay}</div>
                </div>
              </li>

              <li>
                <span className="contact-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <strong>Email</strong>
                  <div>
                    <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
                  </div>
                </div>
              </li>

              <li>
                <span className="contact-icon" aria-hidden="true">
                  <Clock size={18} />
                </span>
                <div>
                  <strong>Appointment Hours</strong>
                  <div>{CLINIC_INFO.hoursSummary}</div>
                </div>
              </li>
            </ul>

            <div className="map-frame-wrap">
              <iframe
                src={CLINIC_INFO.mapsEmbedUrl}
                title="Map showing Rophe Rehab at 415 Maitland Drive, Unit 3, Belleville, ON"
                width={600}
                height={250}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div style={{ marginTop: '1rem' }}>
              <a
                href={CLINIC_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--secondary"
                style={{ width: '100%' }}
              >
                <span>Open Directions in Google Maps</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
