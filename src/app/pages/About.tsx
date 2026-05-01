import { motion } from 'motion/react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { CountUp } from '../components/CountUp';
import { ArrowRight, BadgeCheck, Mic, BookOpen, GraduationCap, Trophy, Star } from 'lucide-react';
import portraitImg from '../../imports/hero_gpt.png';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const timeline = [
  { year: '2006', title: 'Began the journey', body: 'Started in financial services, learning the trade from the ground up, one family at a time.' },
  { year: '2011', title: 'Earned the certifications', body: 'IRDA and AMFI certified, with a focus on protection-first wealth design.' },
  { year: '2017', title: 'Built the MMH Formula', body: 'Distilled 11 years of practice into a three-pillar framework: Money Management, Mindset, Healing.' },
  { year: '2022', title: 'Published the bestseller', body: '"I Will Never Die" hit Amazon shelves. A philosophy of legacy-first wealth, in print.' },
  { year: '2025', title: 'Top 100 Speakers of India', body: 'Recognised among India\'s top voices on personal finance, wealth and money mindset.' },
  { year: 'Today', title: '2,095+ professionals served', body: 'A growing ecosystem of doctors, founders and high-income professionals running on MMH.' },
];

const credentials = [
  { icon: BadgeCheck, label: 'IRDA & AMFI', sub: 'Certified Advisor' },
  { icon: GraduationCap, label: '7,000+ hrs', sub: 'Of training' },
  { icon: Mic, label: 'Top 100', sub: 'Speakers of India' },
  { icon: BookOpen, label: 'Bestselling', sub: 'Author, Amazon' },
  { icon: Trophy, label: '19+ years', sub: 'In the field' },
  { icon: Star, label: '4.4★', sub: 'Trustpilot rating' },
];

const values = [
  { title: 'Strategy first.', body: 'Every recommendation is engineered around your life, never around a commission ladder.' },
  { title: 'Clarity over cleverness.', body: 'No jargon, no theatre. The simplest plan that compounds is the best plan.' },
  { title: 'The whole person.', body: 'Money is mathematics, mindset and memory. I refuse to fix only one of the three.' },
  { title: 'Built to outlive.', body: 'A plan that retires you comfortably is fine. A plan that outlives you is the goal.' },
];

export default function About() {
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
            About Suman
          </motion.div>

          <div className="mt-auto max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[1] text-white"
              style={{ textShadow: '0 2px 30px rgba(15,11,46,0.5)' }}
            >
              Personal CFO.<br />
              Wealth Coach.<br />
              <span className="text-violet-soft italic">Author.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-10 text-base md:text-xl text-white/90 leading-relaxed max-w-2xl"
              style={{ textShadow: '0 2px 20px rgba(15,11,46,0.5)' }}
            >
              Nineteen years inside the financial industry taught me one thing: the math is not
              what fails people. The story they tell themselves about money is. So I built a
              framework that fixes both , MMH.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center gap-4"
            >
              <Button href="/contact" size="lg">
                Work With Me <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                href="/framework"
                variant="secondary"
                size="lg"
                className="!bg-transparent !text-white !border-white/40 hover:!bg-white/10"
              >
                Explore the MMH Framework
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24 bg-off-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10 md:gap-14">
          <motion.div className="md:col-span-5" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">My Story</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-tight">
              Why I do this work.
            </h2>
          </motion.div>
          <motion.div className="md:col-span-7 space-y-5 text-ink-soft text-base md:text-lg leading-relaxed" {...fadeUp}>
            <p>
              I started in financial services almost two decades ago, watching brilliant doctors, founders and
              professionals earn beautifully, and still feel quietly anxious about money.
            </p>
            <p>
              The plans on paper looked fine. Yet they kept getting sabotaged, by fear, by old family stories, by a
              quiet belief that wealth was for someone else. The math was solvable. The story was not, until we worked
              on it directly.
            </p>
            <p className="text-ink">
              That is when MMH was born. <span className="text-violet">Money Management for the architecture, Mindset for the operating system, Healing for the wounds underneath.</span> Three pillars, working at once.
            </p>
            <p>
              Today I work as a Personal CFO and Wealth Coach to high-income professionals, doctors and founders, with
              the same belief I started with: making money is the easy part. Keeping it, growing it, protecting it,
              that is where freedom lives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <motion.div className="mb-10 md:mb-14 max-w-2xl" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">Credentials</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-tight">
              The receipts <span className="text-violet">behind the work</span>.
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {credentials.map(({ icon: Icon, label, sub }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="flex items-center gap-4 p-5 rounded-2xl bg-violet-tint border border-violet-line"
              >
                <div className="w-11 h-11 rounded-xl bg-white text-violet grid place-items-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-ink tracking-tight">{label}</div>
                  <div className="text-xs text-ink-soft">{sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24 bg-off-white">
        <div className="max-w-7xl mx-auto">
          <motion.div className="mb-10 md:mb-14 max-w-2xl" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">The Journey</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-tight">
              Two decades, in <span className="text-violet">six chapters</span>.
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-violet-line md:-translate-x-1/2" />
            <div className="space-y-6 md:space-y-10">
              {timeline.map((t, i) => (
                <motion.div
                  key={t.year}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5 }}
                  className={`relative grid md:grid-cols-2 md:gap-12 items-start ${i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}
                >
                  <div className={`pl-12 md:pl-0 ${i % 2 === 1 ? 'md:text-left md:pl-12' : 'md:text-right md:pr-12'}`}>
                    <div className="font-mono text-xs tracking-widest text-violet">{t.year}</div>
                    <div className="text-2xl tracking-tighter mt-2 mb-2">{t.title}</div>
                    <p className="text-sm text-ink-soft leading-relaxed">{t.body}</p>
                  </div>
                  <span className="absolute left-4 md:left-1/2 top-2 w-3 h-3 rounded-full bg-violet ring-4 ring-violet-soft md:-translate-x-1/2" />
                  <div />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <motion.div className="mb-10 md:mb-14 max-w-2xl" {...fadeUp}>
            <div className="font-mono text-xs tracking-widest text-violet uppercase mb-4">What I Stand For</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-tight">
              Four lines I will <span className="text-violet">not cross</span>.
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="p-7 sm:p-8 rounded-2xl bg-white border border-violet-line"
              >
                <div className="text-2xl tracking-tighter mb-3">{v.title}</div>
                <p className="text-ink-soft leading-relaxed">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOK */}
      <section className="px-5 sm:px-6 md:px-10 py-16 md:py-24">
        <motion.div className="max-w-7xl mx-auto rounded-[2rem] bg-ink text-white p-6 sm:p-10 md:p-16 grid md:grid-cols-12 gap-10 md:gap-12 items-center relative overflow-hidden" {...fadeUp}>
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-violet/30 rounded-full blur-3xl" />
          <div className="md:col-span-7 relative">
            <div className="font-mono text-xs tracking-widest text-violet-soft uppercase mb-4">Amazon Bestseller</div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl tracking-tighter leading-[1.05] mb-6 text-white">
              "I Will Never Die."
            </h2>
            <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-xl">
              The full philosophy behind the MMH Framework, in print. Legacy-first wealth, written for the people
              who actually want to build something that outlives them.
            </p>
            <div className="mt-8">
              <Button
                href="https://amzn.in/d/0j7pyzSC"
                size="lg"
                className="!bg-white !text-violet hover:!bg-violet-soft"
              >
                View on Amazon <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="md:col-span-5 relative">
            <motion.a
              href="https://amzn.in/d/0j7pyzSC"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ rotate: -2, scale: 1.03, y: -4 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="block aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-violet"
            >
              <ImageWithFallback
                src="https://m.media-amazon.com/images/I/611QB2h-2tL._SY466_.jpg"
                alt="I Will Never Die book cover"
                className="w-full h-full object-cover"
              />
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* PROOF */}
      <section className="px-5 sm:px-6 md:px-10 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-5">
          {[
            { to: 2095, suffix: '+', separator: true, l: 'Professionals guided' },
            { to: 19, suffix: '+', l: 'Years of experience' },
            { to: 7000, suffix: '+', separator: true, l: 'Hours of training' },
            { to: 4.4, decimals: 1, suffix: '★', l: 'Trustpilot rating' },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="p-6 sm:p-8 rounded-2xl bg-violet-tint border border-violet-line"
            >
              <CountUp
                to={s.to}
                decimals={s.decimals}
                suffix={s.suffix}
                separator={s.separator}
                className="text-3xl sm:text-4xl md:text-5xl tracking-tighter text-violet-deep block"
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
              Want me as your Personal CFO?
            </h2>
            <p className="mt-6 text-base md:text-lg text-white/85 max-w-xl mx-auto">
              Book a private strategy call. Walk away with clarity, whether or not we work together.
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
