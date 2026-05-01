import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { ArrowRight, Shield, TrendingUp, Compass, Landmark, Check, ChevronDown, Linkedin, Play, Star } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import portraitImg from '../../imports/masterclass_hero.png';
import { CountUp } from '../components/CountUp';

const pains = [
  'High income but no real wealth on the balance sheet.',
  'Random SIPs, mismatched policies, scattered investments.',
  'No clarity on protection, taxes, or succession.',
  'Markets feel like gambling instead of a system.',
];

const services = [
  {
    icon: Shield,
    title: 'Insurance Solutions',
    tag: 'Protect',
    body: 'Term, health and asset protection engineered to ringfence your family, without the noise of agent-driven products.',
    points: ['Custom term cover sizing', 'Health & critical illness audit', 'HUF & nominee structuring'],
  },
  {
    icon: TrendingUp,
    title: 'Mutual Funds',
    tag: 'Multiply',
    body: 'Goal-mapped, AMFI-compliant portfolios that compound quietly. No noise, no churn, just clean asset allocation.',
    points: ['Goal-bucketed portfolios', 'Tax-efficient allocations', 'Quarterly rebalancing'],
  },
  {
    icon: Compass,
    title: 'Financial Planning',
    tag: 'Direct',
    body: 'Your full financial picture in one map: income, expenses, taxes, goals, risks. The CFO view of your life.',
    points: ['Cash flow architecture', 'Goal-based roadmap', 'Annual strategy reviews'],
  },
  {
    icon: Landmark,
    title: 'Pension & Legacy',
    tag: 'Hold',
    body: 'Retirement and succession plans that do not just retire you comfortably, they outlive you.',
    points: ['Pension structuring', 'Estate & succession plan', 'Generational wealth design'],
  },
];

const process = [
  { step: '01', title: 'Discover', body: 'We map your income, goals, risks and current portfolio. No assumptions.' },
  { step: '02', title: 'Design', body: 'I architect your MMH plan, Money Management, Mindset, Healing, across every asset class.' },
  { step: '03', title: 'Deploy', body: 'We execute together: insurance, MFs, pension, succession, all integrated.' },
  { step: '04', title: 'Defend', body: 'Quarterly reviews so your wealth compounds with your life, not against it.' },
];

const faqs = [
  { q: 'Who do you typically work with?', a: 'High-income professionals and doctors who earn well but want their wealth to grow with the same intensity.' },
  { q: 'Are you a product seller or an advisor?', a: 'A strategist. I architect systems. Products are chosen because they fit the system, never because of commissions.' },
  { q: 'What does engagement look like?', a: 'A discovery call, then a custom MMH plan, then ongoing quarterly reviews. You stay in control.' },
  { q: 'Are you certified?', a: 'Yes, IRDA & AMFI certified, with 19+ years of experience and 7,000+ hours of training.' },
  { q: 'Do you work with clients outside India?', a: 'Yes, including NRIs. The frameworks adapt to your jurisdiction and goals.' },
  { q: 'How quickly will I see results?', a: 'Clarity is immediate. Compounding is patient. Most clients feel in control within the first 30 days.' },
];

const linkedinPosts = [
  {
    name: 'Dr. Anjali R.',
    role: 'Cardiologist · Mumbai',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=faces',
    quote: 'Suman is the rare advisor who treats your money like a CFO treats a balance sheet. Strategic, calm, ruthless about clarity.',
  },
  {
    name: 'Rohan K.',
    role: 'Tech Director · Bengaluru',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=faces',
    quote: 'A LinkedIn DM became the most valuable financial decision of my career. The MMH plan is a quiet game-changer.',
  },
  {
    name: 'Ishaan M.',
    role: 'Fintech Founder',
    avatar: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=200&h=200&fit=crop&crop=faces',
    quote: 'I have read every personal finance book on the shelf. Suman shipped me a system in 90 days.',
  },
];

const trustpilotReviews = [
  {
    name: 'Aditya Verma',
    role: 'Verified Review',
    rating: 5,
    date: '2 weeks ago',
    quote: 'Five years in, my net worth is up, my stress is down, and I finally understand every rupee. Worth every minute.',
  },
  {
    name: 'Meera S.',
    role: 'Verified Review',
    rating: 5,
    date: '1 month ago',
    quote: 'Genuinely the most ethical financial professional I have ever worked with. No nonsense, no upselling, just clarity.',
  },
  {
    name: 'Vikram J.',
    role: 'Verified Review',
    rating: 4,
    date: '2 months ago',
    quote: 'Clear frameworks, patient explanations, and proactive reviews. Recommended without reservation.',
  },
];

const videoTestimonials = [
  {
    name: 'Priya & Aman M.',
    role: 'Surgeons',
    poster: 'https://images.unsplash.com/photo-1573497019418-b400bb3ab074?w=600&h=900&fit=crop',
  },
  {
    name: 'Karan S.',
    role: 'Investment Banker',
    poster: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=900&fit=crop',
  },
  {
    name: 'Dr. Neha P.',
    role: 'Dentist & Founder',
    poster: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=900&fit=crop',
  },
];

const tabs = [
  { id: 'linkedin' as const, label: 'LinkedIn', icon: Linkedin },
  { id: 'video' as const, label: 'Video', icon: Play },
  { id: 'trustpilot' as const, label: 'Trustpilot', icon: Star },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.button
      onClick={() => setOpen(!open)}
      whileHover={{ y: -2 }}
      className="w-full text-left p-6 rounded-2xl bg-white border border-violet-line hover:border-violet transition-colors"
    >
      <div className="flex items-center justify-between gap-6">
        <span className="text-lg">{q}</span>
        <ChevronDown className={`w-5 h-5 text-violet shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-ink-soft leading-relaxed mt-4">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function Masterclass() {
  const [activeTab, setActiveTab] = useState<'linkedin' | 'video' | 'trustpilot'>('linkedin');

  return (
    <div className="bg-white overflow-x-hidden">
      <Header />

      {/* HERO , bottom-text editorial overlay */}
      <section className="relative w-full min-h-[100vh] overflow-hidden bg-violet-soft">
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
              'linear-gradient(180deg, rgba(15,11,46,0.25) 0%, transparent 25%, transparent 55%, rgba(15,11,46,0.85) 90%, rgba(15,11,46,0.95) 100%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-10 min-h-[100vh] flex flex-col pt-32 sm:pt-36 md:pt-40 pb-14 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[11px] tracking-[0.3em] text-white uppercase flex items-center gap-3"
            style={{ textShadow: '0 1px 10px rgba(15,11,46,0.6)' }}
          >
            <span className="w-10 h-px bg-white/70" />
            The Masterclass
          </motion.div>

          <div className="mt-auto max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[1] text-white"
              style={{ textShadow: '0 2px 30px rgba(15,11,46,0.5)' }}
            >
              Built around<br />
              <span className="text-violet-soft italic">your life stage</span>,<br />
              not a sales script.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-10 text-base md:text-xl text-white/90 leading-relaxed max-w-2xl"
              style={{ textShadow: '0 2px 20px rgba(15,11,46,0.5)' }}
            >
              Four pillars. One integrated system. Every move aligned to your MMH plan ,
              Money Management, Mindset, Healing.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center gap-4"
            >
              <Button href="/contact" size="lg">
                Book Your Seat <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                href="/"
                variant="secondary"
                size="lg"
                className="!bg-transparent !text-white !border-white/40 hover:!bg-white/10"
              >
                Meet Suman
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS WITH TABS */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24 bg-off-white">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-12" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">Real Voices</div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl tracking-tighter leading-[1.05]">
              Don't take my word.<br /> Take <span className="text-violet">theirs</span>.
            </h2>
          </motion.div>

          <motion.div className="flex justify-center mb-10" {...fadeUp}>
            <div className="inline-flex p-1.5 rounded-full bg-white border border-violet-line">
              {tabs.map(t => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className="relative px-5 md:px-7 py-2.5 rounded-full text-sm transition-colors"
                  >
                    {active && (
                      <motion.div
                        layoutId="tab-bg"
                        className="absolute inset-0 bg-violet rounded-full"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className={`relative inline-flex items-center gap-2 ${active ? 'text-white' : 'text-ink-soft hover:text-ink'}`}>
                      <Icon className="w-4 h-4" />
                      {t.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            {activeTab === 'linkedin' && (
              <motion.div
                key="linkedin"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="grid md:grid-cols-3 gap-5"
              >
                {linkedinPosts.map((t, i) => (
                  <motion.figure
                    key={t.name}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="p-7 rounded-2xl bg-white border border-violet-line flex flex-col"
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                        <div className="text-sm">{t.name}</div>
                        <div className="text-xs text-ink-mute">{t.role}</div>
                      </div>
                      <Linkedin className="w-4 h-4 text-violet ml-auto" />
                    </div>
                    <blockquote className="text-ink leading-relaxed flex-1">"{t.quote}"</blockquote>
                    <div className="mt-5 pt-4 border-t border-violet-line text-xs text-ink-mute font-mono tracking-widest">
                      VIA LINKEDIN
                    </div>
                  </motion.figure>
                ))}
              </motion.div>
            )}

            {activeTab === 'video' && (
              <motion.div
                key="video"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="grid md:grid-cols-3 gap-5"
              >
                {videoTestimonials.map((v, i) => (
                  <motion.figure
                    key={v.name}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="group relative aspect-[9/14] rounded-2xl overflow-hidden cursor-pointer bg-violet-soft"
                  >
                    <img src={v.poster} alt={v.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="absolute inset-0 grid place-items-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-white/95 grid place-items-center shadow-2xl group-hover:bg-violet group-hover:text-white text-violet transition-colors">
                        <Play className="w-6 h-6 fill-current ml-1" />
                      </div>
                    </motion.div>
                    <figcaption className="absolute bottom-5 left-5 right-5 text-white">
                      <div>{v.name}</div>
                      <div className="text-xs text-white/70">{v.role}</div>
                    </figcaption>
                  </motion.figure>
                ))}
              </motion.div>
            )}

            {activeTab === 'trustpilot' && (
              <motion.div
                key="trustpilot"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="grid md:grid-cols-3 gap-5"
              >
                {trustpilotReviews.map((t, i) => (
                  <motion.figure
                    key={t.name}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="p-7 rounded-2xl bg-white border border-violet-line flex flex-col"
                  >
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, idx) => (
                        <div
                          key={idx}
                          className={`w-7 h-7 grid place-items-center ${idx < t.rating ? 'bg-[#00B67A]' : 'bg-ink-mute/20'}`}
                        >
                          <Star className="w-4 h-4 text-white fill-white" />
                        </div>
                      ))}
                    </div>
                    <blockquote className="text-ink leading-relaxed flex-1">"{t.quote}"</blockquote>
                    <figcaption className="mt-6 pt-5 border-t border-violet-line flex items-center justify-between">
                      <div>
                        <div className="text-sm">{t.name}</div>
                        <div className="text-xs text-ink-mute">{t.role} · {t.date}</div>
                      </div>
                      <span className="font-mono text-xs tracking-widest text-[#00B67A]">TRUSTPILOT</span>
                    </figcaption>
                  </motion.figure>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10">
          <motion.div className="md:col-span-5" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">The Real Problem</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-tight">
              Earning more is not the same as <span className="text-violet">building wealth</span>.
            </h2>
          </motion.div>
          <div className="md:col-span-7 grid sm:grid-cols-2 gap-4">
            {pains.map((p, i) => (
              <motion.div
                key={p}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-white border border-violet-line"
              >
                <span className="text-3xl text-violet">×</span>
                <p className="mt-3 text-ink leading-relaxed">{p}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MMH FORMULA */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">The Signature System</div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl tracking-tighter leading-[1.05]">
              The <span className="text-violet">MMH</span> Formula
            </h2>
            <p className="mt-6 text-lg text-ink-soft max-w-2xl mx-auto">
              A simple, repeatable framework distilled from 19+ years and 7,000+ training hours.
              Three moves. Infinite compounding.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { letter: 'M', word: 'Money Management', body: 'Tax-aware allocations, cash-flow architecture and bulletproof portfolio design that turns income into lasting wealth.', accent: 'bg-violet text-white' },
              { letter: 'M', word: 'Mindset', body: 'The beliefs and behaviours that quietly govern every rupee. Rebuild them and your numbers follow.', accent: 'bg-violet-soft text-violet-deep' },
              { letter: 'H', word: 'Healing', body: 'Repair the money wounds, fear, guilt, scarcity, so wealth feels safe to build, hold and pass on.', accent: 'bg-ink text-white' },
            ].map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="relative p-8 rounded-2xl border border-violet-line bg-white"
              >
                <div className={`w-20 h-20 rounded-2xl ${m.accent} grid place-items-center text-4xl tracking-tighter mb-6`}>
                  {m.letter}
                </div>
                <div className="font-mono text-xs tracking-widest text-ink-mute mb-2">STEP 0{i + 1}</div>
                <h3 className="text-3xl tracking-tighter mb-3">{m.word}</h3>
                <p className="text-ink-soft leading-relaxed">{m.body}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href="/framework" size="lg">Explore The Full Framework <ArrowRight className="w-4 h-4" /></Button>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <motion.div className="mb-14" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">The Four Pillars</div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl tracking-tighter leading-[1.05]">What I help you with.</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map(({ icon: Icon, title, tag, body, points }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group p-7 sm:p-10 rounded-2xl bg-white border border-violet-line hover:border-violet transition-all hover:shadow-[0_20px_50px_-20px_rgba(91,75,255,0.25)]"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-violet-soft text-violet grid place-items-center group-hover:bg-violet group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-xs tracking-widest text-violet bg-violet-soft px-3 py-1 rounded-full uppercase">{tag}</span>
                </div>
                <h3 className="text-3xl tracking-tighter mb-3">{title}</h3>
                <p className="text-ink-soft leading-relaxed mb-6">{body}</p>
                <ul className="space-y-2 border-t border-violet-line pt-5">
                  {points.map(p => (
                    <li key={p} className="flex items-start gap-3 text-sm text-ink">
                      <Check className="w-4 h-4 text-violet shrink-0 mt-0.5" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24 bg-off-white">
        <div className="max-w-7xl mx-auto">
          <motion.div className="mb-14" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">How We Work</div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl tracking-tighter leading-[1.05]">A four-step path<br />from chaos to clarity.</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-8 rounded-2xl bg-white border border-violet-line"
              >
                <div className="font-mono text-xs tracking-widest text-violet">{p.step}</div>
                <div className="text-2xl tracking-tighter mt-3 mb-3">{p.title}</div>
                <p className="text-sm text-ink-soft leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10 items-center">
          <motion.div className="md:col-span-5" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">The Proof</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-tight">
              19+ years.<br />2,095+ professionals.<br /><span className="text-violet">One quiet system.</span>
            </h2>
            <p className="mt-6 text-ink-soft leading-relaxed">
              The MMH Formula isn't theory. It's the playbook thousands of professionals already trust to
              protect, multiply and pass on what they earn.
            </p>
          </motion.div>
          <div className="md:col-span-7 grid sm:grid-cols-2 gap-5">
            {[
              { to: 2095, suffix: '+', separator: true, l: 'Professionals guided' },
              { to: 7000, suffix: '+', separator: true, l: 'Hours of training' },
              { to: 19, suffix: '+', l: 'Years of experience' },
              { to: 4.4, decimals: 1, suffix: '★', l: 'Trustpilot rating' },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="p-8 rounded-2xl bg-violet text-white"
              >
                <CountUp
                  to={s.to}
                  decimals={s.decimals}
                  suffix={s.suffix}
                  separator={s.separator}
                  className="text-5xl tracking-tighter text-white block"
                />
                <div className="mt-2 text-white/80 text-sm">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24 bg-off-white">
        <div className="max-w-4xl mx-auto">
          <motion.div className="text-center mb-14" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">FAQ</div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl tracking-tighter leading-[1.05]">Questions, answered.</h2>
          </motion.div>
          <div className="space-y-3">
            {faqs.map(f => <FAQItem key={f.q} {...f} />)}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24 bg-off-white">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-12 md:mb-16" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">Membership</div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl tracking-tighter leading-[1.05]">
              Choose how you want to <span className="text-violet">work with me</span>.
            </h2>
            <p className="mt-6 text-base md:text-lg text-ink-soft max-w-2xl mx-auto">
              Three tiers of partnership. Same MMH Formula at the core. Different levels of depth, access and care.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                tier: 'Silver',
                price: '₹49,000',
                cadence: 'per year',
                tag: 'Foundations',
                accent: 'bg-white text-ink border-violet-line',
                priceClass: 'text-ink',
                btn: 'secondary' as const,
                features: [
                  'Annual MMH wealth blueprint',
                  'Insurance & portfolio audit',
                  'Quarterly check-in calls',
                  'Email support within 48h',
                ],
              },
              {
                tier: 'Gold',
                price: '₹1,49,000',
                cadence: 'per year',
                tag: 'Most popular',
                accent: 'bg-violet text-white border-violet ring-4 ring-violet/15',
                priceClass: 'text-white',
                btn: 'primary' as const,
                highlight: true,
                features: [
                  'Everything in Silver',
                  'Personal CFO sessions, monthly',
                  'Tax & succession planning',
                  'Priority WhatsApp support',
                  'Exclusive masterclass access',
                ],
              },
              {
                tier: 'Platinum',
                price: '₹3,99,000',
                cadence: 'per year',
                tag: 'Concierge',
                accent: 'bg-ink text-white border-ink',
                priceClass: 'text-white',
                btn: 'primary' as const,
                features: [
                  'Everything in Gold',
                  'Family office level review',
                  'Estate, HUF & legacy architecture',
                  'On-call advisor, same day',
                  'Annual in-person strategy day',
                ],
              },
            ].map((m, i) => (
              <motion.div
                key={m.tier}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className={`relative p-7 sm:p-9 rounded-3xl border ${m.accent} flex flex-col`}
              >
                {m.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-violet text-xs font-mono tracking-widest uppercase shadow">
                    Most Popular
                  </div>
                )}
                <div className={`font-mono text-xs tracking-widest uppercase ${m.highlight ? 'text-white/80' : m.tier === 'Platinum' ? 'text-white/70' : 'text-violet'}`}>
                  {m.tag}
                </div>
                <div className="mt-2 text-3xl sm:text-4xl tracking-tighter">{m.tier}</div>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className={`text-4xl sm:text-5xl tracking-tighter ${m.priceClass}`}>{m.price}</span>
                  <span className={`text-sm ${m.highlight || m.tier === 'Platinum' ? 'text-white/70' : 'text-ink-mute'}`}>{m.cadence}</span>
                </div>
                <ul className={`mt-7 space-y-3 flex-1 border-t pt-7 ${m.highlight ? 'border-white/20' : m.tier === 'Platinum' ? 'border-white/15' : 'border-violet-line'}`}>
                  {m.features.map(f => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className={`w-5 h-5 rounded-full grid place-items-center shrink-0 mt-0.5 ${m.highlight ? 'bg-white text-violet' : m.tier === 'Platinum' ? 'bg-violet text-white' : 'bg-violet text-white'}`}>✓</span>
                      <span className={m.highlight || m.tier === 'Platinum' ? 'text-white/90' : 'text-ink'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button
                    href="/contact"
                    variant={m.btn}
                    size="md"
                    className={`w-full ${m.highlight ? '!bg-white !text-violet hover:!bg-violet-soft' : m.tier === 'Platinum' ? '!bg-violet hover:!bg-violet-deep' : ''}`}
                  >
                    Choose {m.tier} <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24">
        <motion.div
          className="max-w-7xl mx-auto rounded-[2rem] bg-ink text-white p-8 sm:p-12 md:p-20 grid md:grid-cols-12 gap-10 items-center relative overflow-hidden"
          {...fadeUp}
        >
          <div className="absolute -bottom-32 -right-32 w-[28rem] h-[28rem] bg-violet/40 rounded-full blur-3xl" />
          <div className="md:col-span-8 relative">
            <div className="font-mono text-xs tracking-widest text-violet-soft uppercase mb-4">Ready When You Are</div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl tracking-tighter leading-[1.05] text-white">
              Let's architect your wealth, <span className="text-violet-soft">on purpose</span>.
            </h2>
          </div>
          <div className="md:col-span-4 relative flex md:justify-end">
            <Button href="/contact" size="lg" className="!bg-white !text-violet hover:!bg-violet-soft">
              Enroll Now <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
