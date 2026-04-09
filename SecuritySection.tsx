import { useRef, useLayoutEffect } from 'react';
import { Shield, Lock, Eye, FileCheck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const securityItems = [
  {
    icon: Shield,
    title: 'Cold Wallet Custody',
    description: '95% of funds stored offline.',
  },
  {
    icon: Lock,
    title: '2FA + Encryption',
    description: 'TLS 1.3 and mandatory 2FA.',
  },
  {
    icon: Eye,
    title: 'Real-Time Monitoring',
    description: '24/7 threat detection.',
  },
  {
    icon: FileCheck,
    title: 'Compliance Ready',
    description: 'KYC/AML workflows built-in.',
  },
];

const tickerItems = ['SOC 2', 'ISO 27001', 'Cold Storage', '24/7 Ops'];

export function SecuritySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const securityCardRef = useRef<HTMLDivElement>(null);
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
        securityCardRef.current,
        { x: '55vw', opacity: 0, scale: 0.985 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0.06
      );

      const gridItems = securityCardRef.current?.querySelectorAll('.security-item');
      if (gridItems) {
        scrollTl.fromTo(
          gridItems,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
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
        securityCardRef.current,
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
    <section ref={sectionRef} className="section-pinned z-[60]">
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
        className="absolute left-[8vw] top-[16vh] w-[34vw] max-w-[440px]"
      >
        <h2 className="font-heading font-bold text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] text-text-primary tracking-tight mb-4">
          Security
          <br />
          <span className="text-primary">First</span>
        </h2>
        <p className="text-text-secondary text-lg leading-relaxed">
          Cold-wallet custody, encrypted connections, and real-time monitoring.
        </p>
      </div>

      {/* Right Security Card */}
      <div
        ref={securityCardRef}
        className="absolute right-[6vw] top-[16vh] w-[46vw] max-w-[600px] h-auto glass-card p-8"
      >
        <div className="grid grid-cols-2 gap-4">
          {securityItems.map((item, index) => (
            <div
              key={index}
              className="security-item p-5 rounded-xl bg-white/[0.03] border border-white/5"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-heading font-semibold text-text-primary mb-2">
                {item.title}
              </h4>
              <p className="text-text-secondary text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Ticker */}
      <div
        ref={tickerRef}
        className="absolute bottom-0 left-0 right-0 h-[10vh] glass-card-sm border-t border-white/5 flex items-center justify-around px-8"
      >
        {tickerItems.map((item, index) => (
          <div key={index} className="text-center">
            <span className="font-mono text-xs text-text-secondary uppercase tracking-wider">
              {item}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
