import { useState } from 'react';
import { motion } from 'motion/react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { Mail, Phone, MapPin, Calendar, Linkedin, Instagram, ArrowRight, CheckCircle2 } from 'lucide-react';
import portraitImg from '../../imports/hero_gpt.png';

const contactItems = [
  { icon: Mail, label: 'Email', value: 'hello@successwithsuman.com', href: 'mailto:hello@successwithsuman.com' },
  { icon: Phone, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: Calendar, label: 'Schedule a call', value: 'calendly.com/successwithsuman', href: 'https://calendly.com' },
  { icon: MapPin, label: 'Office', value: 'Mumbai, India', href: '#' },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: 'Strategy call', message: '' });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm({ ...form, [key]: value });
  }

  return (
    <div className="bg-white overflow-x-hidden">
      <Header />

      {/* HERO , bottom-text editorial overlay */}
      <section className="relative w-full min-h-[80vh] overflow-hidden bg-violet-soft">
        <img
          src={portraitImg}
          alt="Suman Manjrekar"
          className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(15,11,46,0.25) 0%, transparent 25%, transparent 50%, rgba(15,11,46,0.85) 88%, rgba(15,11,46,0.95) 100%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-10 min-h-[80vh] flex flex-col pt-32 sm:pt-36 md:pt-40 pb-14 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[11px] tracking-[0.3em] text-white uppercase flex items-center gap-3"
            style={{ textShadow: '0 1px 10px rgba(15,11,46,0.6)' }}
          >
            <span className="w-10 h-px bg-white/70" />
            Get In Touch
          </motion.div>

          <div className="mt-auto max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[1] text-white"
              style={{ textShadow: '0 2px 30px rgba(15,11,46,0.5)' }}
            >
              Let's architect<br />
              <span className="text-violet-soft italic">your wealth,</span><br />
              on purpose.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-10 text-base md:text-xl text-white/90 leading-relaxed max-w-2xl"
              style={{ textShadow: '0 2px 20px rgba(15,11,46,0.5)' }}
            >
              Tell me a little about where you are and where you want to go. You'll hear back
              within one business day , clarity, no scripts, no sales pressure.
            </motion.p>
          </div>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="px-5 sm:px-6 md:px-10 pt-20 md:pt-28 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8">
          <motion.div className="md:col-span-7 p-6 sm:p-10 md:p-12 rounded-[2rem] bg-off-white border border-violet-line" {...fadeUp}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 rounded-full bg-violet-soft text-violet grid place-items-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-3xl sm:text-4xl tracking-tighter mb-3">Message received.</h2>
                <p className="text-ink-soft max-w-md mx-auto">
                  Thank you, {form.name || 'friend'}. I'll personally reply within one business day.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="font-mono text-xs tracking-widest text-violet uppercase mb-2">Strategy Call Request</div>
                <h2 className="text-2xl sm:text-3xl tracking-tighter mb-6">A few details to get us started.</h2>

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Full name" required>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-violet-line focus:border-violet focus:outline-none focus:ring-4 focus:ring-violet/10 transition-all"
                      placeholder="Your name"
                    />
                  </Field>
                  <Field label="Email" required>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-violet-line focus:border-violet focus:outline-none focus:ring-4 focus:ring-violet/10 transition-all"
                      placeholder="you@example.com"
                    />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Phone">
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-violet-line focus:border-violet focus:outline-none focus:ring-4 focus:ring-violet/10 transition-all"
                      placeholder="+91 98XXX XXXXX"
                    />
                  </Field>
                  <Field label="I'm interested in">
                    <select
                      value={form.interest}
                      onChange={(e) => update('interest', e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-violet-line focus:border-violet focus:outline-none focus:ring-4 focus:ring-violet/10 transition-all appearance-none"
                    >
                      <option>Strategy call</option>
                      <option>Silver Membership</option>
                      <option>Gold Membership</option>
                      <option>Platinum Membership</option>
                      <option>The Masterclass</option>
                      <option>Something else</option>
                    </select>
                  </Field>
                </div>

                <Field label="What would you like to discuss?">
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-violet-line focus:border-violet focus:outline-none focus:ring-4 focus:ring-violet/10 transition-all resize-none"
                    placeholder="A few lines about your goals, current situation, or questions..."
                  />
                </Field>

                <motion.button
                  type="submit"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-violet text-white rounded-full hover:bg-violet-deep transition-all shadow-[0_8px_24px_-8px_rgba(91,75,255,0.45)] hover:shadow-[0_12px_30px_-10px_rgba(91,75,255,0.6)]"
                >
                  Send message <ArrowRight className="w-4 h-4" />
                </motion.button>
                <p className="text-xs text-ink-mute">
                  Your details stay private. No newsletters, no third-party sharing.
                </p>
              </form>
            )}
          </motion.div>

          <motion.div className="md:col-span-5 space-y-4" {...fadeUp}>
            {contactItems.map(({ icon: Icon, label, value, href }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -4 }}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-violet-line hover:border-violet transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-violet-soft text-violet grid place-items-center shrink-0 group-hover:bg-violet group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-xs tracking-widest text-ink-mute uppercase">{label}</div>
                  <div className="text-ink mt-1 break-words">{value}</div>
                </div>
              </motion.a>
            ))}

            <div className="p-6 rounded-2xl bg-ink text-white">
              <div className="font-mono text-xs tracking-widest text-violet-soft uppercase mb-3">Stay Connected</div>
              <p className="text-white/70 text-sm leading-relaxed mb-5">
                Follow along for short, free insights on protection, planning and the MMH Formula.
              </p>
              <div className="flex gap-3">
                {[Linkedin, Instagram].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-violet text-white grid place-items-center transition-colors">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm text-ink-soft mb-2">
        {label}{required && <span className="text-violet"> *</span>}
      </span>
      {children}
    </label>
  );
}
