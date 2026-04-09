import { useRef, useLayoutEffect } from 'react';
import { Quote, Users, Globe, Activity, Headphones } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "Uptime has been rock solid. Payouts land like clockwork.",
    name: 'Alex R.',
    role: 'Hobbyist',
    avatar: 'AR',
  },
  {
    quote:
      "We scaled from 5 TH to 500 TH without a single support ticket.",
    name: 'Sam T.',
    role: 'Fund Manager',
    avatar: 'ST',
  },
  {
    quote:
      "The simulator made the decision easy. Results matched the estimate.",
    name: 'Priya M.',
    role: 'Developer',
    avatar: 'PM',
  },
  {
    quote:
      "Finally, a cloud miner that feels like a real product.",
    name: 'Jordan K.',
    role: 'Trader',
    avatar: 'JK',
  },
];

const tickerStats = [
  { label: 'Miners', value: '2.4M+' },
  { label: 'Countries', value: '170' },
  { label: 'Uptime', value: '99.9%' },
  { label: 'Support', value: '24/7' },
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const testimonialsCardRef = useRef<HTMLDivElement>(null);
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
        testimonialsCardRef.current,
        { x: '55vw', opacity: 0, scale: 0.985 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0.06
      );

      const quoteBlocks = testimonialsCardRef.current?.querySelectorAll('.quote-block');
      if (quoteBlocks) {
        scrollTl.fromTo(
          quoteBlocks,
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
        testimonialsCardRef.current,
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
    <section ref={sectionRef} className="section-pinned z-[90]">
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
          Trusted by
          <br />
          <span className="text-primary">Miners</span>
        </h2>
        <p className="text-text-secondary text-lg leading-relaxed">
          From hobbyists to institutions, miners choose monarchwrld for uptime
          and transparency.
        </p>
      </div>

      {/* Right Testimonials Card */}
      <div
        ref={testimonialsCardRef}
        className="absolute right-[6vw] top-[16vh] w-[46vw] max-w-[600px] h-auto glass-card p-8"
      >
        <div className="grid grid-cols-2 gap-4">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="quote-block p-5 rounded-xl bg-white/[0.03] border border-white/5"
            >
              <Quote className="w-5 h-5 text-primary/50 mb-3" />
              <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="font-mono text-xs text-primary">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <div className="font-heading font-medium text-text-primary text-sm">
                    {testimonial.name}
                  </div>
                  <div className="text-text-secondary text-xs">
                    {testimonial.role}
                  </div>
                </div>
              </div>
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
            <div className="flex items-center justify-center gap-2 mb-1">
              {index === 0 && <Users className="w-3 h-3 text-primary" />}
              {index === 1 && <Globe className="w-3 h-3 text-primary" />}
              {index === 2 && <Activity className="w-3 h-3 text-primary" />}
              {index === 3 && <Headphones className="w-3 h-3 text-primary" />}
              <span className="font-mono text-xs text-text-secondary uppercase tracking-wider">
                {stat.label}
              </span>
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
