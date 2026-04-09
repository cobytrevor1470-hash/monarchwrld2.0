import { useRef, useLayoutEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Mail, Gift, PauseCircle, Cpu, Wallet, Globe, Headphones } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  { icon: Mail, text: 'Instant email verification' },
  { icon: Gift, text: 'Welcome bonus for new miners' },
  { icon: PauseCircle, text: 'Upgrade or pause anytime' },
];

const tickerItems = [
  { icon: Cpu, text: 'AI-Optimized' },
  { icon: Wallet, text: 'Daily Payouts' },
  { icon: Globe, text: 'Global Farms' },
  { icon: Headphones, text: '24/7 Support' },
];

export function FinalCTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const ctaCardRef = useRef<HTMLDivElement>(null);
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
        ctaCardRef.current,
        { x: '55vw', opacity: 0, scale: 0.985 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0.06
      );

      const bulletItems = ctaCardRef.current?.querySelectorAll('.bullet-item');
      if (bulletItems) {
        scrollTl.fromTo(
          bulletItems,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.025, ease: 'none' },
          0.16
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
        ctaCardRef.current,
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
    <section ref={sectionRef} className="section-pinned z-[110]">
      {/* Background - Different image for final CTA */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/cta_bg_server_room_alt.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-navy-900/80" />
      </div>

      {/* Left Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[8vw] top-[18vh] w-[40vw] max-w-[520px]"
      >
        <h2 className="font-heading font-bold text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] text-text-primary tracking-tight mb-4">
          Start Mining in
          <br />
          <span className="text-primary">60 Seconds</span>
        </h2>
        <p className="text-text-secondary text-lg leading-relaxed">
          No setup. No maintenance. Just hashpower and daily payouts.
        </p>
      </div>

      {/* Right CTA Card */}
      <div
        ref={ctaCardRef}
        className="absolute right-[6vw] top-[18vh] w-[34vw] max-w-[440px] h-auto glass-card p-8 glow-blue"
      >
        <h3 className="font-heading font-bold text-xl text-text-primary mb-6">
          Create Your Free Account
        </h3>

        <ul className="space-y-4 mb-8">
          {benefits.map((benefit, index) => (
            <li key={index} className="bullet-item flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <benefit.icon className="w-4 h-4 text-primary" />
              </div>
              <span className="text-text-secondary text-sm">{benefit.text}</span>
            </li>
          ))}
        </ul>

        <Button className="btn-primary w-full">
          Start Mining Now
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      {/* Bottom Ticker */}
      <div
        ref={tickerRef}
        className="absolute bottom-0 left-0 right-0 h-[10vh] glass-card-sm border-t border-white/5 flex items-center justify-around px-8"
      >
        {tickerItems.map((item, index) => (
          <div key={index} className="text-center">
            <div className="flex items-center justify-center gap-2">
              <item.icon className="w-3 h-3 text-primary" />
              <span className="font-mono text-xs text-text-secondary uppercase tracking-wider">
                {item.text}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
