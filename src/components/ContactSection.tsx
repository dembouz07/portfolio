import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import SectionTechOrbit from './SectionTechOrbit';

const EMAILJS_SERVICE_ID = 'service_xhedllw';
const EMAILJS_TEMPLATE_ID = 'template_9yc2bmn';
const EMAILJS_PUBLIC_KEY = 'Lisa6KgS2tlRIzolZ';

interface ContactSectionProps {
  isDarkMode: boolean;
}

const fieldClass =
  'form-field mt-2 w-full rounded-xl border bg-transparent px-4 py-3 text-sm outline-none transition-all placeholder:opacity-55';

export default function ContactSection({ isDarkMode }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          reply_to: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('EmailJS error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-theme={isDarkMode ? 'dark' : 'light'}
      className="section-shell section-soft relative overflow-hidden"
    >
      <SectionTechOrbit variant="contact" side="right" index="06" />
      <div className="page-container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="section-heading mx-auto">
            Un projet DevOps ou Cloud AWS ?
            <span style={{ color: 'var(--accent)' }}> Construisons-le ensemble.</span>
          </h2>
          <p className="section-intro mx-auto">
            Une mission, une opportunité ou simplement une idée à challenger ?
            Décrivez-moi votre besoin et je vous répondrai dès que possible.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[.78fr_1.22fr]">
          <aside
            className="rounded-[2rem] border p-6 sm:p-8"
            style={{
              borderColor: 'color-mix(in srgb, var(--accent) 25%, var(--line))',
              background: 'var(--text)',
              color: 'var(--bg)',
            }}
          >
            <p className="text-xs font-extrabold uppercase tracking-[.15em] opacity-60">Parlons de votre projet</p>
            <h3 className="display-font mt-4 text-3xl font-extrabold leading-tight">
              Je suis à un message de votre prochaine idée.
            </h3>
            <p className="mt-4 text-sm leading-relaxed opacity-70">
              Disponible pour des collaborations DevOps, Cloud AWS et développement d’applications.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href="mailto:ousinfaye4@gmail.com"
                className="flex items-center gap-4 rounded-2xl border p-4 transition-transform hover:translate-x-1"
                style={{ borderColor: 'color-mix(in srgb, currentColor 12%, transparent)' }}
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                  style={{ background: 'color-mix(in srgb, currentColor 10%, transparent)' }}
                >
                  <Mail size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-[.1em] opacity-55">E-mail</span>
                  <span className="block truncate text-sm font-bold">ousinfaye4@gmail.com</span>
                </span>
              </a>
              <a
                href="tel:+221786520284"
                className="flex items-center gap-4 rounded-2xl border p-4 transition-transform hover:translate-x-1"
                style={{ borderColor: 'color-mix(in srgb, currentColor 12%, transparent)' }}
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                  style={{ background: 'color-mix(in srgb, currentColor 10%, transparent)' }}
                >
                  <Phone size={19} />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[.1em] opacity-55">Téléphone</span>
                  <span className="block text-sm font-bold">+221 78 652 02 84</span>
                </span>
              </a>
              <div
                className="flex items-center gap-4 rounded-2xl border p-4"
                style={{ borderColor: 'color-mix(in srgb, currentColor 12%, transparent)' }}
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                  style={{ background: 'color-mix(in srgb, currentColor 10%, transparent)' }}
                >
                  <MapPin size={19} />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[.1em] opacity-55">Localisation</span>
                  <span className="block text-sm font-bold">Dakar, Sénégal</span>
                </span>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://github.com/dembouz07"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full border border-current/15 transition-transform hover:-translate-y-1"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/ousseynou-faye-489725325/"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full border border-current/15 transition-transform hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.cv.fr/d/7fjw9ESx1YVFpMS0Jr1Acj/view"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex items-center gap-2 text-sm font-bold"
              >
                Mon CV
                <ArrowUpRight size={16} />
              </a>
            </div>
          </aside>

          <form
            onSubmit={handleSubmit}
            className="glass-card rounded-[2rem] p-6 sm:p-8"
            aria-label="Formulaire de contact"
          >
            <div aria-live="polite">
              {submitStatus === 'success' && (
                <div
                  className="mb-6 flex items-start gap-3 rounded-xl border p-4 text-sm"
                  style={{ borderColor: 'var(--accent)', background: 'var(--accent-soft)' }}
                >
                  <CheckCircle2 className="mt-0.5 shrink-0" size={18} style={{ color: 'var(--accent)' }} />
                  <span><strong>Message envoyé.</strong> Merci, je vous répondrai dans les meilleurs délais.</span>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm">
                  <AlertCircle className="mt-0.5 shrink-0 text-red-500" size={18} />
                  <span>L’envoi a échoué. Vous pouvez me joindre directement par e-mail.</span>
                </div>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold" htmlFor="name">
                Prénom et nom
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Votre nom"
                  className={fieldClass}
                  style={{ borderColor: 'var(--line)', color: 'var(--text)', boxShadow: '0 0 0 0 var(--accent-soft)' }}
                />
              </label>
              <label className="text-sm font-bold" htmlFor="email">
                Adresse e-mail
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="vous@entreprise.com"
                  className={fieldClass}
                  style={{ borderColor: 'var(--line)', color: 'var(--text)', boxShadow: '0 0 0 0 var(--accent-soft)' }}
                />
              </label>
            </div>

            <label className="mt-5 block text-sm font-bold" htmlFor="subject">
              Sujet
              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Ex. Mission DevOps / Cloud"
                className={fieldClass}
                style={{ borderColor: 'var(--line)', color: 'var(--text)', boxShadow: '0 0 0 0 var(--accent-soft)' }}
              />
            </label>

            <label className="mt-5 block text-sm font-bold" htmlFor="message">
              Votre message
              <textarea
                id="message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Parlez-moi de votre besoin, du contexte et de vos délais…"
                className={`${fieldClass} resize-none`}
                style={{ borderColor: 'var(--line)', color: 'var(--text)', boxShadow: '0 0 0 0 var(--accent-soft)' }}
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="button-primary mt-6 w-full disabled:cursor-wait disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Envoi en cours…
                </>
              ) : (
                <>
                  Envoyer le message
                  <Send size={17} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
