import { useRef, useLayoutEffect } from 'react';
import { Check, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: 'Starter',
    hashpower: '0.5 TH/s',
    price: '$29',
    period: '/mo',
    description: 'Perfect for first-time miners',
    features: ['Daily payouts', 'Email support', 'Basic analytics'],
    highlighted: false,
  },
  {
    name: 'Pro',
    hashpower: '5 TH/s',
    price: '$199',
    period: '/mo',
    description: 'Best for steady growth',
    features: ['Priority payouts', '24/7 support', 'Advanced analytics', 'API access'],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    hashpower: '50 TH/s',
    price: '$1,499',
    period: '/mo',
    description: 'Priority support + custom terms',
    features: ['Instant payouts', 'Dedicated manager', 'Custom contracts', 'White-label options'],
    highlighted: false,
  },
];

const tickerItems = [
  'Starter from $29',
  'Pro $199',
  'Enterprise custom',
  'No hidden fees',
];

export function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const pricingCardRef = useRef<HTMLDivElement>(null);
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
        pricingCardRef.current,
        { x: '55vw', opacity: 0, scale: 0.985 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0.06
      );

      const planColumns = pricingCardRef.current?.querySelectorAll('.plan-column');
      if (planColumns) {
        scrollTl.fromTo(
          planColumns,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.033, ease: 'none' },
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
        pricingCardRef.current,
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
    <section ref={sectionRef} className="section-pinned z-50">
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
          Transparent
          <br />
          <span className="text-primary">Pricing</span>
        </h2>
        <p className="text-text-secondary text-lg leading-relaxed">
          Pay for hashpower. Keep the rewards. No maintenance fees.
        </p>
      </div>

      {/* Right Pricing Card */}
      <div
        ref={pricingCardRef}
        className="absolute right-[6vw] top-[16vh] w-[46vw] max-w-[600px] h-auto glass-card p-6"
      >
        <div className="grid grid-cols-3 gap-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`plan-column rounded-xl p-4 ${
                plan.highlighted
                  ? 'bg-primary/10 border border-primary/30'
                  : 'bg-white/[0.03] border border-white/5'
              }`}
            >
              {plan.highlighted && (
                <div className="flex items-center gap-1 mb-2">
                  <Zap className="w-3 h-3 text-primary" />
                  <span className="font-mono text-[10px] text-primary uppercase tracking-wider">
                    Popular
                  </span>
                </div>
              )}
              <h4 className="font-heading font-semibold text-text-primary mb-1">
                {plan.name}
              </h4>
              <div className="font-mono text-xs text-text-secondary mb-2">
                {plan.hashpower}
              </div>
              <div className="flex items-baseline mb-3">
                <span className="font-heading font-bold text-2xl text-text-primary">
                  {plan.price}
                </span>
                <span className="text-text-secondary text-sm">{plan.period}</span>
              </div>
              <p className="text-text-secondary text-xs mb-4">{plan.description}</p>
              <ul className="space-y-2 mb-4">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-2">
                    <Check className="w-3 h-3 text-primary flex-shrink-0" />
                    <span className="text-text-secondary text-xs">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full text-xs ${
                  plan.highlighted ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                Select
              </Button>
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
