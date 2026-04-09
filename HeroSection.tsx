import { useEffect, useRef, useLayoutEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Cpu, TrendingUp, Shield, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: 'Network Hashrate', value: '842 EH/s' },
  { label: 'Avg Block Time', value: '9.8 min' },
  { label: 'Difficulty', value: '98.5 T' },
  { label: 'Next Halving', value: '~Apr 2028' },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Background fade in
      tl.fromTo(
        bgRef.current,
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.2 }
      );

      // Headline animation
      const headlineWords = headlineRef.current?.querySelectorAll('.headline-word');
      if (headlineWords) {
        tl.fromTo(
          headlineWords,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.06 },
          '-=0.8'
        );
      }

      // Subheadline and CTAs
      const subContent = headlineRef.current?.querySelectorAll('.sub-content');
      if (subContent && subContent.length > 0) {
        tl.fromTo(
          subContent,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
          '-=0.3'
        );
      }

      // Card animation
      tl.fromTo(
        cardRef.current,
        { x: '18vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, duration: 0.9 },
        '-=0.6'
      );

      // Ticker animation
      tl.fromTo(
        tickerRef.current,
        { y: '12vh', opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.5'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset to visible when scrolling back to top
            gsap.set([headlineRef.current, cardRef.current, tickerRef.current], {
              opacity: 1,
              x: 0,
              y: 0,
            });
          },
        },
      });

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        cardRef.current,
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
    <section
      ref={sectionRef}
      className="section-pinned z-10"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/hero_bg_server_room.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/60 via-navy-900/40 to-navy-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center">
        {/* Left Headline Block */}
        <div
          ref={headlineRef}
          className="absolute left-[8vw] top-[18vh] w-[44vw] max-w-[600px]"
        >
          <h1 className="font-heading font-bold text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-text-primary tracking-tight mb-6">
            <span className="headline-word inline-block">The</span>{' '}
            <span className="headline-word inline-block">Future</span>{' '}
            <span className="headline-word inline-block">of</span>
            <br />
            <span className="headline-word inline-block">Bitcoin</span>{' '}
            <span className="headline-word inline-block">Mining</span>
            <br />
            <span className="headline-word inline-block text-primary">Is</span>{' '}
            <span className="headline-word inline-block text-primary">Here.</span>
          </h1>

          <p className="sub-content text-lg text-text-secondary mb-8 max-w-[400px]">
            AI-optimized hashpower, daily payouts, and zero hardware headaches.
          </p>

          <div className="sub-content flex gap-4">
            <Button className="btn-primary">Start Mining</Button>
            <Button className="btn-secondary">View Plans</Button>
          </div>
        </div>

        {/* Right Feature Card */}
        <div
          ref={cardRef}
          className="absolute right-[6vw] top-[22vh] w-[34vw] max-w-[480px] h-auto glass-card p-8 glow-blue"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-heading font-bold text-xl text-text-primary">
              AI-Optimized Mining
            </h3>
          </div>

          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <span className="text-text-secondary text-sm">
                Auto-switch pools for maximum yield
              </span>
            </li>
            <li className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <span className="text-text-secondary text-sm">
                Real-time difficulty adjustment
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <span className="text-text-secondary text-sm">
                99.9% uptime guarantee
              </span>
            </li>
          </ul>

          <a
            href="#features"
            className="inline-block mt-6 text-primary text-sm hover:underline"
          >
            Learn more →
          </a>
        </div>
      </div>

      {/* Bottom Ticker Strip */}
      <div
        ref={tickerRef}
        className="absolute bottom-0 left-0 right-0 h-[10vh] glass-card-sm border-t border-white/5 flex items-center justify-around px-8"
      >
        {stats.map((stat, index) => (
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
