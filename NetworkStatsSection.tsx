import { useRef, useLayoutEffect } from 'react';
import { Activity, Clock, Gauge, Fuel } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    icon: Activity,
    label: 'Network Hashrate',
    value: '842 EH/s',
    trend: '+2.4% vs last week',
  },
  {
    icon: Clock,
    label: 'Block Time (24h)',
    value: '9.8 min',
    trend: '-1.2% vs target',
  },
  {
    icon: Gauge,
    label: 'Difficulty',
    value: '98.5 T',
    trend: 'Next adjustment ~3 days',
  },
  {
    icon: Fuel,
    label: 'Mempool Fee (median)',
    value: '12 sats/vB',
    trend: 'Low congestion',
  },
];

const tickerStats = [
  { label: 'BTC Price', value: '$94,200' },
  { label: '24h Volume', value: '$28B' },
  { label: 'Market Cap', value: '$1.86T' },
  { label: 'Dominance', value: '58.2%' },
];

export function NetworkStatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const statsCardRef = useRef<HTMLDivElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);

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
        headlineRef.current,
        { x: '-55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        statsCardRef.current,
        { x: '55vw', opacity: 0, scale: 0.985 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0.06
      );

      const metricBlocks = statsCardRef.current?.querySelectorAll('.metric-block');
      if (metricBlocks) {
        scrollTl.fromTo(
          metricBlocks,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.025, ease: 'none' },
          0.14
        );
      }

      scrollTl.fromTo(
        tickerRef.current,
        { y: '12vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        statsCardRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        tickerRef.current,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned z-30">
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

      {/* Left Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[8vw] top-[18vh] w-[34vw] max-w-[440px]"
      >
        <h2 className="font-heading font-bold text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] text-text-primary tracking-tight mb-4">
          Live Network
          <br />
          <span className="text-primary">Pulse</span>
        </h2>
        <p className="text-text-secondary text-lg leading-relaxed">
          Track hashrate, difficulty, and block times—updated continuously.
        </p>
      </div>

      {/* Right Stats Card */}
      <div
        ref={statsCardRef}
        className="absolute right-[6vw] top-[18vh] w-[44vw] max-w-[560px] h-auto glass-card p-8"
      >
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="metric-block p-5 rounded-xl bg-white/[0.03] border border-white/5"
            >
              <div className="flex items-center gap-2 mb-3">
                <stat.icon className="w-4 h-4 text-primary" />
                <span className="font-mono text-xs text-text-secondary uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
              <div className="font-heading font-bold text-2xl text-text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-text-secondary text-xs">{stat.trend}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Ticker */}
      <div
        ref={tickerRef}
        className="absolute bottom-0 left-0 right-0 h-[10vh] glass-card-sm border-t border-white/5 flex items-center justify-around px-8"
      >
        {tickerStats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="font-mono text-xs text-text-secondary uppercase tracking-wider mb-1">
              {stat.label}
            </div>
            <div className="font-heading font-bold text-lg text-text-primary">
              {stat.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
