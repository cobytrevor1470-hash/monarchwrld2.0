import { useRef, useLayoutEffect } from 'react';
import { Rocket, Wallet, Globe, Users } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    icon: Rocket,
    title: 'Zero Setup',
    description: 'Start in under 2 minutes. No config files. No maintenance.',
  },
  {
    icon: Wallet,
    title: 'Daily Payouts',
    description: 'BTC sent to your wallet every 24 hours.',
  },
  {
    icon: Globe,
    title: 'Global Uptime',
    description: 'Redundant farms with auto-failover monitoring.',
  },
];

export function WhyCloudMiningSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftBlockRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const miniStatRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        leftBlockRef.current,
        { x: '-55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        rightCardRef.current,
        { x: '55vw', opacity: 0, scale: 0.985 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0.06
      );

      const pillarItems = rightCardRef.current?.querySelectorAll('.pillar-item');
      if (pillarItems) {
        scrollTl.fromTo(
          pillarItems,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.14
        );
      }

      scrollTl.fromTo(
        miniStatRef.current,
        { y: '30vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      // SETTLE (30% - 70%) - hold position

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        leftBlockRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightCardRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        miniStatRef.current,
        { y: 0, opacity: 1 },
        { y: '16vh', opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned z-20">
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/hero_bg_server_room.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-navy-900/85" />
      </div>

      {/* Left Statement Block */}
      <div
        ref={leftBlockRef}
        className="absolute left-[8vw] top-[18vh] w-[40vw] max-w-[520px]"
      >
        <span className="eyebrow mb-4 block">WHY CLOUD MINING</span>
        <h2 className="font-heading font-bold text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] text-text-primary tracking-tight mb-6">
          No hardware.
          <br />
          No noise.
          <br />
          <span className="text-primary">No limits.</span>
        </h2>
        <p className="text-text-secondary text-lg leading-relaxed">
          We run industrial-grade rigs in low-cost energy regions. You just
          choose hashpower and collect daily payouts.
        </p>
      </div>

      {/* Right Pillars Card */}
      <div
        ref={rightCardRef}
        className="absolute right-[6vw] top-[18vh] w-[34vw] max-w-[440px] h-auto glass-card p-8"
      >
        <div className="space-y-6">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="pillar-item flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                <pillar.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-text-primary mb-1">
                  {pillar.title}
                </h4>
                <p className="text-text-secondary text-sm">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Left Mini Stat Card */}
      <div
        ref={miniStatRef}
        className="absolute left-[8vw] bottom-[10vh] w-[18vw] max-w-[240px] h-auto glass-card-sm p-6"
      >
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-4 h-4 text-primary" />
          <span className="font-mono text-xs text-text-secondary uppercase tracking-wider">
            Active Miners
          </span>
        </div>
        <div className="font-heading font-bold text-3xl text-text-primary mb-1">
          2.4M+
        </div>
        <div className="text-text-secondary text-sm">Across 170 countries</div>
      </div>
    </section>
  );
}
