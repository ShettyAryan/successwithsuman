import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { CountUp } from '../components/CountUp';

import heroPortrait from '../../imports/hero_gpt.png';
import sittingPortrait from '../../imports/aboutinner_1.png';
import whySumanImg from '../../imports/why_suman.jpeg';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: 'easeOut' },
};

const stats = [
  { to: 19, suffix: '+', label: 'Years guiding wealth' },
  { to: 2095, suffix: '+', separator: true, label: 'Professionals advised' },
  { to: 7000, suffix: '+', separator: true, label: 'Hours of training' },
  { to: 100, prefix: 'Top ', label: 'Speakers of India' },
];

const pains = [
  { n: '01', t: 'High income, no real wealth' },
  { n: '02', t: 'A drawer of mismatched policies' },
  { n: '03', t: 'No protection or succession plan' },
  { n: '04', t: 'Markets that feel like gambling' },
];

const pillars = [
  {
    n: '01',
    title: 'Bulletproof systems',
    body: 'Wealth strategies designed to protect, multiply and outlive you, not chase returns.',
  },
  {
    n: '02',
    title: 'Personal CFO approach',
    body: 'I track inflows, optimise allocations, and decide like a CFO would for a business.',
  },
  {
    n: '03',
    title: 'Real-world clarity',
    body: 'No jargon. Frameworks built from 7,000+ training hours and 19+ years of practice.',
  },
  {
    n: '04',
    title: 'Built to compound',
    body: 'Repeatable systems so your wealth grows even when you are not watching it.',
  },
];

const testimonials = [
  {
    name: 'Dr. Anjali R.',
    role: 'Cardiologist · Mumbai',
    quote: 'Suman did not just plan my finances, she rebuilt my relationship with money. My income finally feels like wealth.',
  },
  {
    name: 'Rohan K.',
    role: 'Tech Director · Bengaluru',
    quote: 'In one quarter, my portfolio went from chaos to clarity. The cleanest framework I have seen.',
  },
  {
    name: 'Priya & Aman M.',
    role: 'Surgeons · Pune',
    quote: 'Insurance, MFs, pension, succession , finally one coherent system instead of five disconnected files.',
  },
];

export default function Home() {
  return (
    <div className="bg-white overflow-x-hidden">
      <Header />

      {/* HERO , bottom-text editorial overlay */}
      <section className="relative w-full min-h-[100vh] overflow-hidden bg-violet-soft">
        <img
          src={heroPortrait}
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

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-10 min-h-[100vh] flex flex-col pt-32 sm:pt-36 md:pt-40 pb-14 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.3em] text-white uppercase"
            style={{ textShadow: '0 1px 10px rgba(15,11,46,0.6)' }}
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-px bg-white/70" />
              Personal CFO · Wealth Coach
            </div>
            
          </motion.div>

          <div className="mt-auto max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[1] text-white"
              style={{ textShadow: '0 2px 30px rgba(15,11,46,0.5)' }}
            >
              High income.<br />
              <span className="text-violet-soft italic">Real wealth.</span><br />
              Quietly built.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-10 text-base md:text-xl text-white/90 leading-relaxed max-w-2xl"
              style={{ textShadow: '0 2px 20px rgba(15,11,46,0.5)' }}
            >
              I work as your Personal CFO , building bulletproof wealth systems for high-income
              professionals and doctors, designed to protect, multiply and outlive your earnings.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center gap-4"
            >
              <Button href="/contact" size="lg">
                Book a Strategy Call <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                href="/masterclass"
                variant="secondary"
                size="lg"
                className="!bg-transparent !text-white !border-white/40 hover:!bg-white/10"
              >
                Explore Masterclass
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS , clean typographic row */}
      <section className="px-5 sm:px-6 md:px-10 py-20 md:py-28">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-violet-line border border-violet-line rounded-3xl overflow-hidden">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white px-6 md:px-8 py-10 md:py-14"
              >
                <CountUp
                  to={s.to}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  separator={s.separator}
                  className="text-4xl md:text-6xl tracking-tighter text-ink block"
                />
                <div className="mt-4 font-mono text-[10px] tracking-[0.25em] text-ink-mute uppercase">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SUMAN , title + video */}
      <section className="relative overflow-hidden bg-white px-[40px] py-[50px]">
        <div aria-hidden className="absolute -top-40 -right-32 w-[28rem] h-[28rem] rounded-full bg-violet-tint blur-3xl opacity-60" />
        <div aria-hidden className="absolute -bottom-40 -left-32 w-[24rem] h-[24rem] rounded-full bg-violet-soft blur-3xl opacity-50" />

        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-14 md:mb-20"
          >
            <div className="font-mono text-[11px] tracking-[0.3em] text-violet uppercase mb-5 flex items-center justify-center gap-3">
              <span className="w-10 h-px bg-violet" />
              Why Suman
              <span className="w-10 h-px bg-violet" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-[1.05] text-ink">
              Not just an advisor.{' '}
              <span className="text-violet italic">A quiet architect</span> of legacy wealth.
            </h2>
            <p className="mt-6 text-base md:text-lg text-ink-soft leading-relaxed max-w-2xl mx-auto">
              Nineteen years inside the financial industry, 7,000+ training hours, 2,095+
              professionals guided. Hear it in Suman's own words.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[2rem] overflow-hidden shadow-[0_40px_80px_-20px_rgba(15,11,46,0.35)] bg-ink"
          >
            <div className="relative aspect-video w-full">
              <img
                src={heroPortrait}
                alt="Suman Manjrekar"
                className="absolute inset-0 w-full h-full object-cover object-[center_20%] opacity-90"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <button
                type="button"
                aria-label="Play video"
                className="absolute inset-0 grid place-items-center group"
              >
                <span className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/95 grid place-items-center shadow-2xl transition-transform group-hover:scale-110">
                  <span className="ml-1 w-0 h-0 border-y-[14px] border-y-transparent border-l-[22px] border-l-violet" />
                </span>
              </button>
              <div className="absolute left-6 bottom-6 md:left-10 md:bottom-10 text-white">
                <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/70">
                  Watch · 02:14
                </div>
                <div className="mt-2 text-lg md:text-xl tracking-tight">
                  A two-minute introduction from Suman.
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Button href="/about" size="lg">
              Read the full story <ArrowUpRight className="w-4 h-4" />
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Work with Suman
            </Button>
          </div>
        </div>
      </section>

      {/* PROBLEM , minimal split */}
      <section className="px-5 sm:px-6 md:px-10 py-24 md:py-32 bg-off-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 md:gap-16">
          <motion.div className="md:col-span-5" {...fadeUp}>
            <div className="font-mono text-[11px] tracking-[0.3em] text-violet uppercase mb-5">
              The Real Problem
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl tracking-tighter leading-[1] text-ink">
              Earning more is not the same as <span className="text-violet">building wealth</span>.
            </h2>
            <p className="mt-8 text-ink-soft leading-relaxed text-base md:text-lg max-w-md">
              Most high earners are one bad year away from financial chaos. Income is not a
              system. Strategy is.
            </p>
          </motion.div>

          <div className="md:col-span-7">
            {pains.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-baseline gap-8 py-7 md:py-8 border-b border-violet-line first:border-t"
              >
                <div className="font-mono text-xs tracking-[0.25em] text-violet shrink-0 w-8">
                  {p.n}
                </div>
                <h3 className="text-xl md:text-3xl tracking-tight text-ink">{p.t}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT , single portrait, calm split */}
      <section className="px-[40px] py-[80px]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 md:gap-20 items-center">
          <motion.div className="md:col-span-5" {...fadeUp}>
            <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-violet-tint">
              <img
                src={sittingPortrait}
                alt="Suman Manjrekar"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          <motion.div className="md:col-span-7" {...fadeUp}>
            <div className="font-mono text-[11px] tracking-[0.3em] text-violet uppercase mb-5">
              About Suman
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl tracking-tighter leading-[1] mb-8">
              I make your money <span className="text-violet">work harder</span> than you do.
            </h2>
            <div className="space-y-5 text-ink-soft leading-relaxed text-base md:text-lg max-w-xl">
              <p>
                Most high-income professionals and doctors are great at earning, but struggle to
                make their wealth grow at the same pace. That is where I step in.
              </p>
              <p>
                I work like your <span className="text-ink">Personal CFO and Wealth Coach</span> ,
                tracking inflows, optimising allocations, and architecting bulletproof systems
                that protect, multiply and outlive you.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 border-y border-violet-line">
              {[
                { v: 'IRDA', l: '& AMFI Certified' },
                { v: 'Top 100', l: 'Speakers of India' },
                { v: 'Author', l: 'Amazon Bestseller' },
              ].map((c, i) => (
                <div
                  key={c.v}
                  className={`py-6 ${i > 0 ? 'border-l border-violet-line' : ''}`}
                >
                  <div className="text-xl md:text-2xl tracking-tight">{c.v}</div>
                  <div className="font-mono text-[10px] tracking-[0.25em] text-ink-mute uppercase mt-2">
                    {c.l}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button href="/about" variant="secondary" size="lg">
                Read the full story <ArrowUpRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PILLARS , clean four-column with quiet portrait */}
      

      {/* BOOK , minimal editorial */}
      <section className="px-5 sm:px-6 md:px-10 py-24 md:py-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 md:gap-20 items-center">
          <motion.div className="md:col-span-5 flex justify-center md:justify-start" {...fadeUp}>
            <a
              href="https://amzn.in/d/0j7pyzSC"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full max-w-[320px] aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_30px_70px_-20px_rgba(15,11,46,0.35)]"
            >
              <img
                src="https://m.media-amazon.com/images/I/611QB2h-2tL._SY466_.jpg"
                alt="I Will Never Die"
                className="w-full h-full object-cover"
              />
            </a>
          </motion.div>

          <motion.div className="md:col-span-7" {...fadeUp}>
            <div className="font-mono text-[11px] tracking-[0.3em] text-violet uppercase mb-5">
              Amazon Bestseller
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl tracking-tighter leading-[1] mb-6">
              <span className="text-violet">"I Will Never Die."</span>
            </h2>
            <p className="text-ink-soft text-base md:text-lg leading-relaxed max-w-xl mb-8">
              A bestselling guide to building wealth that outlasts you. The legacy mindset,
              distilled into a roadmap thousands of professionals already follow.
            </p>

            <div className="flex items-center gap-2 mb-10">
              <div className="flex items-center gap-1 text-violet">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-ink-soft text-sm">4.8 · loved by professionals</span>
            </div>

            <Button href="https://amzn.in/d/0j7pyzSC" size="lg">
              Read the Book <ArrowUpRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS , quiet three-column */}
      <section className="bg-off-white px-[40px] py-[80px]">
        <div className="max-w-7xl mx-auto">
          <motion.div className="max-w-3xl mb-16 md:mb-20" {...fadeUp}>
            <div className="font-mono text-[11px] tracking-[0.3em] text-violet uppercase mb-5">
              Client Stories
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl tracking-tighter leading-[1]">
              Quiet wealth. <span className="text-violet">Loud results.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="bg-white rounded-3xl p-8 md:p-10 border border-violet-line"
              >
                <div className="flex items-center gap-1 text-violet mb-6">
                  {[...Array(5)].map((_, k) => (
                    <Star key={k} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <blockquote className="text-base md:text-lg text-ink leading-relaxed mb-8">
                  "{t.quote}"
                </blockquote>
                <figcaption className="pt-6 border-t border-violet-line">
                  <div className="text-sm">{t.name}</div>
                  <div className="font-mono text-[10px] tracking-[0.25em] text-ink-mute uppercase mt-1">
                    {t.role}
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA , single calm violet block */}
      <section className="px-5 sm:px-6 md:px-10 py-24 md:py-32">
        <motion.div
          className="relative max-w-7xl mx-auto rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-violet text-white px-8 sm:px-14 md:px-24 py-20 md:py-32 text-center"
          {...fadeUp}
        >
          <div aria-hidden className="absolute -top-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-violet-deep blur-3xl opacity-40" />
          <div aria-hidden className="absolute -bottom-32 -left-24 w-[24rem] h-[24rem] rounded-full bg-white/10 blur-3xl" />
          <div className="relative max-w-3xl mx-auto">
            <div className="font-mono text-[11px] tracking-[0.3em] text-white/70 uppercase mb-6 flex items-center justify-center gap-3">
              <span className="w-10 h-px bg-white/40" />
              Your Next Move
              <span className="w-10 h-px bg-white/40" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl tracking-tighter leading-[1] text-white">
              Stop working for money.{' '}
              <span className="text-violet-soft italic">Start making money work for you.</span>
            </h2>
            <p className="mt-8 text-base md:text-lg text-white/85 leading-relaxed mx-auto max-w-xl">
              Book a private strategy call. Walk away with clarity, whether or not we work together.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button
                href="/contact"
                size="lg"
                className="!bg-white !text-violet hover:!bg-violet-soft"
              >
                Book a Strategy Call <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                href="/masterclass"
                variant="secondary"
                size="lg"
                className="!bg-transparent !text-white !border-white/40 hover:!bg-white/10"
              >
                Explore Masterclass
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
