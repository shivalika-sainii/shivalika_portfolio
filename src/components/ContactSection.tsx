import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ApiResponse {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  deliveredVia?: 'email_and_inbox' | 'inbox_saved';
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      errors.subject = 'Please add a short subject line.';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Please enter a message of at least 10 characters.';
    }
    return errors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => null)) as ApiResponse | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data?.error ||
            'Your message could not be submitted right now. Please try again or email Shivalika directly.'
        );
        return;
      }

      if (data.deliveredVia === 'email_and_inbox') {
        setSubmitSuccess(
          'Thank you — your message has been sent to Shivalika Saini and saved to the portfolio inbox.'
        );
      } else {
        setSubmitSuccess(
          'Thank you — your message has been recorded in the server inbox. Direct email delivery is not configured yet, so for urgent inquiries please write to shivalika235saini@gmail.com.'
        );
      }
      setForm(INITIAL_FORM);
    } catch {
      setSubmitError(
        'Network error while sending your message. Please verify your connection or email shivalika235saini@gmail.com directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-24 border-t border-[#E6E8F0]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#5B4FCF] mb-2">Get in Touch</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1E3D] headline-balance">
            Open to internships, analytics roles, and collaborations
          </h2>
          <p className="text-[15px] leading-relaxed text-[#3E4C66] mt-3">
            Reach out regarding MBA placements, Data Science and AI opportunities, Business
            Analyst or Data Analyst roles, or full-stack development projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="divide-y divide-[#E6E8F0] border-t border-b border-[#E6E8F0]">
              <div className="py-4 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#5B4FCF] mt-1 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#5E6B85]">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-[#0F1E3D] hover:text-[#5B4FCF] transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#3E4C66] hover:text-[#0F1E3D] hover:bg-[#F2F0FA] rounded-md transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#5B4FCF]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#5B4FCF] mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-[#5E6B85]">Phone</p>
                  <a
                    href={PROFILE.phoneHref}
                    className="text-sm font-medium text-[#0F1E3D] hover:text-[#5B4FCF] transition-colors tabular-nums"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Linkedin className="w-4 h-4 text-[#5B4FCF] mt-1 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#5E6B85]">LinkedIn</p>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#0F1E3D] hover:text-[#5B4FCF] transition-colors break-all"
                  >
                    linkedin.com/in/shivalika-saini-621982394
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Github className="w-4 h-4 text-[#5B4FCF] mt-1 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#5E6B85]">GitHub</p>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#0F1E3D] hover:text-[#5B4FCF] transition-colors break-all"
                  >
                    github.com/shivalika235sainii
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvDownloadName}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#0F1E3D] bg-[#F2F0FA] hover:bg-[#E4E0F5] rounded-lg transition-colors"
              >
                <Download className="w-4 h-4 text-[#5B4FCF]" />
                Download Curriculum Vitae (PDF)
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#F8F7FC] border border-[#E6E8F0] rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#0F1E3D] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0F1E3D] placeholder:text-[#8A94AA] transition-colors ${
                      fieldErrors.name ? 'border-[#C43E4B]' : 'border-[#DCE0EC] focus:border-[#5B4FCF]'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="text-xs text-[#B42334] mt-1">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#0F1E3D] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@company.com"
                    autoComplete="email"
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0F1E3D] placeholder:text-[#8A94AA] transition-colors ${
                      fieldErrors.email ? 'border-[#C43E4B]' : 'border-[#DCE0EC] focus:border-[#5B4FCF]'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="text-xs text-[#B42334] mt-1">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#0F1E3D] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  placeholder="Data Analyst opportunity / Collaboration inquiry"
                  className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0F1E3D] placeholder:text-[#8A94AA] transition-colors ${
                    fieldErrors.subject ? 'border-[#C43E4B]' : 'border-[#DCE0EC] focus:border-[#5B4FCF]'
                  }`}
                />
                {fieldErrors.subject && (
                  <p className="text-xs text-[#B42334] mt-1">{fieldErrors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#0F1E3D] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Share details about the role, project, or conversation you have in mind."
                  className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0F1E3D] placeholder:text-[#8A94AA] transition-colors resize-y ${
                    fieldErrors.message ? 'border-[#C43E4B]' : 'border-[#DCE0EC] focus:border-[#5B4FCF]'
                  }`}
                />
                {fieldErrors.message && (
                  <p className="text-xs text-[#B42334] mt-1">{fieldErrors.message}</p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#FDF2F2] border border-[#F5C6CB] text-xs text-[#8A1F2D]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              {submitSuccess && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#ECE9FC] border border-[#CFC7EE] text-xs text-[#0F1E3D]"
                >
                  <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#5B4FCF]" />
                  <span>{submitSuccess}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#5E6B85]">
                  Messages are validated and submitted to the portfolio backend.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#0F1E3D] hover:bg-[#5B4FCF] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
