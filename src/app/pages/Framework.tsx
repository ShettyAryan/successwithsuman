import { motion } from 'motion/react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { CountUp } from '../components/CountUp';
import { ArrowRight, Wallet, Brain, HeartHandshake, Check, Sparkles } from 'lucide-react';
import portraitImg from '../../imports/hero_gpt.png';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const pillars = [
  {
    icon: Wallet,
    letter: 'M',
    title: 'Money Management',
    tag: 'The Architecture',
    body:
      'The mechanics: cash-flow design, tax-aware allocations, insurance, mutual funds, pension and succession. Built like a CFO would build them, not like a salesperson would pitch them.',
    points: [
      'Cash-flow & income velocity mapping',
      'Goal-bucketed portfolio architecture',
      'Insurance & risk audit',
      'Tax, estate and succession structuring',
    ],
    accent: 'bg-violet text-white',
    block: 'bg-white border-violet-line',
  },
  {
    icon: Brain,
    letter: 'M',
    title: 'Mindset',
    tag: 'The Operating System',
    body:
      'The beliefs and behaviours that quietly govern every rupee. Most "money problems" are mindset problems wearing a financial mask. Rebuild the OS and the numbers follow.',
    points: [
      'Money story & belief audit',
      'Decision frameworks for volatility',
      'Identity-led wealth habits',
      'Discipline systems that compound',
    ],
    accent: 'bg-violet-soft text-violet-deep',
    block: 'bg-violet-tint border-violet-line',
  },
  {
    icon: HeartHandshake,
    letter: 'H',
    title: 'Healing',
    tag: 'The Inner Work',
    body:
      'Repair the wounds money carries, fear, guilt, shame, scarcity, so wealth feels safe to build, hold and pass on. Without this, every plan eventually self-sabotages.',
    points: [
      'Money trauma & scarcity work',
      'Generational pattern release',
      'Permission to receive and grow',
      'Legacy-ready emotional regulation',
    ],
    accent: 'bg-ink text-white',
    block: 'bg-ink text-white border-ink',
  },
];

const journey = [
  { step: '01', title: 'Diagnose', body: 'A 360° look at your money, mind and history. Where the leaks really are.' },
  { step: '02', title: 'Design', body: 'A custom MMH plan, tuned to your life stage and family system.' },
  { step: '03', title: 'Deploy', body: 'We execute the architecture together, calmly, in sequence.' },
  { step: '04', title: 'Defend', body: 'Quarterly reviews so the system compounds with your life.' },
];

const beliefs = [
  'Money is built outside-in (architecture) and inside-out (mindset and healing) at the same time.',
  'Most plans fail not from bad math, but from unhealed money stories.',
  'A wealth system should outlive its owner, not just retire them comfortably.',
  'Clarity is the rarest financial asset. Everything compounds from it.',
];

export default function Framework() {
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
            The MMH Framework
          </motion.div>

          <div className="mt-auto max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[1] text-white"
              style={{ textShadow: '0 2px 30px rgba(15,11,46,0.5)' }}
            >
              Where <span className="text-violet-soft italic">money,<br />mind and meaning</span> meet.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-10 text-base md:text-xl text-white/90 leading-relaxed max-w-2xl"
              style={{ textShadow: '0 2px 20px rgba(15,11,46,0.5)' }}
            >
              A three-part operating system distilled from 19+ years and 7,000+ training hours.
              Wealth treated as architecture, OS, and inner story , all at once.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center gap-4"
            >
              <Button href="/contact" size="lg">
                Apply It To Your Life <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                href="/masterclass"
                variant="secondary"
                size="lg"
                className="!bg-transparent !text-white !border-white/40 hover:!bg-white/10"
              >
                See It In Action
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MMH OVERVIEW */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <motion.div className="grid grid-cols-3 gap-3 sm:gap-5 mb-12 md:mb-16" {...fadeUp}>
            {[
              { l: 'M', w: 'Money Management' },
              { l: 'M', w: 'Mindset' },
              { l: 'H', w: 'Healing' },
            ].map((m, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="aspect-square sm:aspect-[4/3] rounded-2xl border border-violet-line bg-violet-tint p-4 sm:p-6 flex flex-col justify-between"
              >
                <div className="text-4xl sm:text-5xl md:text-6xl tracking-tighter text-violet leading-none">{m.l}</div>
                <div className="text-sm sm:text-base md:text-lg tracking-tight">{m.w}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="max-w-3xl" {...fadeUp}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-tight">
              Most advisors fix one of these. <span className="text-violet">I fix all three, in sequence.</span>
            </h2>
            <p className="mt-6 text-ink-soft leading-relaxed">
              Money management without mindset is a beautiful plan that gets sabotaged. Mindset without healing is
              willpower with an expiry date. Healing without architecture is awareness with no compounding. The MMH
              Framework integrates the three, so the system actually holds.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PILLARS DETAIL */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24 bg-off-white">
        <div className="max-w-7xl mx-auto space-y-6 md:space-y-8">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55 }}
                className={`p-6 sm:p-10 md:p-14 rounded-[2rem] border ${p.block} grid md:grid-cols-12 gap-8 md:gap-12 items-start`}
              >
                <div className="md:col-span-5">
                  <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl ${p.accent} grid place-items-center text-5xl md:text-6xl tracking-tighter mb-6`}>
                    {p.letter}
                  </div>
                  <div className={`font-mono text-xs tracking-widest uppercase mb-3 ${i === 2 ? 'text-violet-soft' : 'text-violet'}`}>
                    Pillar 0{i + 1} · {p.tag}
                  </div>
                  <h3 className={`text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-tight ${i === 2 ? 'text-white' : ''}`}>
                    {p.title}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className={`text-base md:text-lg leading-relaxed ${i === 2 ? 'text-white/80' : 'text-ink-soft'}`}>
                    {p.body}
                  </p>
                  <ul className="mt-7 grid sm:grid-cols-2 gap-3">
                    {p.points.map(pt => (
                      <li key={pt} className="flex items-start gap-3 text-sm">
                        <span className={`w-5 h-5 rounded-full grid place-items-center shrink-0 mt-0.5 ${i === 2 ? 'bg-white text-ink' : 'bg-violet text-white'}`}>
                          <Check className="w-3 h-3" />
                        </span>
                        <span className={i === 2 ? 'text-white/90' : 'text-ink'}>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-start gap-3 mt-8">
                    <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${i === 2 ? 'text-violet-soft' : 'text-violet'}`} />
                    <p className={`text-sm ${i === 2 ? 'text-white/70' : 'text-ink-mute'}`}>
                      Worked into every Silver, Gold and Platinum membership, with depth scaled to your tier.
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* JOURNEY */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <motion.div className="mb-12 md:mb-16 max-w-3xl" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">The Journey</div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl tracking-tighter leading-[1.05]">
              From scattered to <span className="text-violet">sovereign</span>, in four moves.
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {journey.map((j, i) => (
              <motion.div
                key={j.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-7 sm:p-8 rounded-2xl bg-white border border-violet-line"
              >
                <div className="font-mono text-xs tracking-widest text-violet">{j.step}</div>
                <div className="text-2xl tracking-tighter mt-3 mb-3">{j.title}</div>
                <p className="text-sm text-ink-soft leading-relaxed">{j.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BELIEFS */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24 bg-off-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10">
          <motion.div className="md:col-span-5" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">Core Beliefs</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-tight">
              The principles the framework <span className="text-violet">refuses to compromise on</span>.
            </h2>
          </motion.div>
          <div className="md:col-span-7 space-y-4">
            {beliefs.map((b, i) => (
              <motion.div
                key={b}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-violet-line"
              >
                <div className="font-mono text-xs text-violet shrink-0 mt-1">0{i + 1}</div>
                <p className="text-ink leading-relaxed">{b}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-5">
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
              className="p-8 rounded-2xl bg-violet-tint border border-violet-line"
            >
              <CountUp
                to={s.to}
                decimals={s.decimals}
                suffix={s.suffix}
                separator={s.separator}
                className="text-4xl md:text-5xl tracking-tighter text-violet-deep block"
              />
              <div className="mt-2 text-ink-soft text-sm">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24">
        <motion.div className="max-w-7xl mx-auto rounded-[2rem] bg-violet text-white p-8 sm:p-12 md:p-20 text-center relative overflow-hidden" {...fadeUp}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_60%)]" />
          <div className="relative">
            
            <h2 className="text-3xl sm:text-4xl md:text-6xl tracking-tighter leading-[1.05] max-w-3xl mx-auto text-white">
              Ready to live inside the framework?
            </h2>
            <p className="mt-6 text-base md:text-lg text-white/85 max-w-xl mx-auto">
              Book a private strategy call. We'll walk through where you sit on the MMH map, with full clarity, no pressure.
            </p>
            <div className="mt-10">
              <Button href="/contact" variant="secondary" size="lg" className="!bg-white !text-violet hover:!bg-violet-soft">
                Book a Strategy Call <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
