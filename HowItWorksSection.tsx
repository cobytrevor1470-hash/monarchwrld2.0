import { useRef, useLayoutEffect } from 'react';
import { UserPlus, Sliders, Wallet, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Create Your Account',
    description: 'Email + wallet address. Verified in seconds.',
  },
  {
    number: '02',
    icon: Sliders,
    title: 'Choose Hashpower',
    description: 'Pick a plan or build a custom bundle.',
  },
  {
    number: '03',
    icon: Wallet,
    title: 'Receive Daily Payouts',
    description: 'BTC hits your wallet every 24 hours.',
  },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const stepsCardRef = useRef<HTMLDivElement>(null);
  const miniCardRef = useRef<HTMLDivElement>(null);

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
        stepsCardRef.current,
        { x: '55vw', opacity: 0, scale: 0.985 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0.06
      );

      const stepItems = stepsCardRef.current?.querySelectorAll('.step-item');
      if (stepItems) {
        scrollTl.fromTo(
          stepItems,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.14
        );
      }

      scrollTl.fromTo(
        miniCardRef.current,
        { y: '30vh', opacity: 0 },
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
        stepsCardRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        miniCardRef.current,
        { y: 0, opacity: 1 },
        { y: '16vh', opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned z-40">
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
        className="absolute left-[8vw] top-[14vh] w-[40vw] max-w-[520px]"
      >
        <h2 className="font-heading font-bold text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] text-text-primary tracking-tight mb-4">
          Start Mining in
          <br />
          <span className="text-primary">3 Steps</span>
        </h2>
        <p className="text-text-secondary text-lg leading-relaxed">
          No contracts. No hidden fees. Upgrade or pause anytime.
        </p>
      </div>

      {/* Right Steps Card */}
      <div
        ref={stepsCardRef}
        className="absolute right-[6vw] top-[14vh] w-[34vw] max-w-[440px] h-auto glass-card p-8"
      >
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="step-item flex items-start gap-4 p-5 rounded-xl bg-white/[0.03] border border-white/5"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-2">
                  <step.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="font-mono text-xs text-primary text-center">
                  {step.number}
                </div>
              </div>
              <div className="pt-1">
                <h4 className="font-heading font-semibold text-text-primary mb-1">
                  {step.title}
                </h4>
                <p className="text-text-secondary text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Left Mini Card */}
      <div
        ref={miniCardRef}
        className="absolute left-[8vw] bottom-[10vh] w-[18vw] max-w-[240px] h-auto glass-card-sm p-6"
      >
        <h4 className="font-heading font-semibold text-text-primary mb-2">
          Get Started
        </h4>
        <p className="text-text-secondary text-sm mb-4">
          Create a free account and claim your welcome bonus.
        </p>
        <Button className="btn-primary w-full text-sm">
          Create Account
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </section>
  );
}
