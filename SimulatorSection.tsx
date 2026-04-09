import { useRef, useLayoutEffect, useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Calculator, TrendingUp, Hash, DollarSign, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const tickerItems = ['Live Difficulty', 'Live Hashrate', 'Block Reward', 'Fee Estimates'];

export function SimulatorSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const simulatorCardRef = useRef<HTMLDivElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);

  const [hashpower, setHashpower] = useState(5);
  const [btcPrice, setBtcPrice] = useState(94200);
  const [includeElectricity, setIncludeElectricity] = useState(false);

  // Simple earnings calculation
  const estimatedMonthly = Math.round(
    hashpower * 0.00015 * btcPrice * 30 * (includeElectricity ? 0.85 : 1)
  );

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
        simulatorCardRef.current,
        { x: '55vw', opacity: 0, scale: 0.985 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0.06
      );

      const inputGroups = simulatorCardRef.current?.querySelectorAll('.input-group');
      if (inputGroups) {
        scrollTl.fromTo(
          inputGroups,
          { y: 24, opacity: 0 },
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
        simulatorCardRef.current,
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
    <section ref={sectionRef} className="section-pinned z-[80]">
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
          Earnings
          <br />
          <span className="text-primary">Simulator</span>
        </h2>
        <p className="text-text-secondary text-lg leading-relaxed">
          Adjust hashpower and market assumptions to estimate your monthly yield.
        </p>
      </div>

      {/* Right Simulator Card */}
      <div
        ref={simulatorCardRef}
        className="absolute right-[6vw] top-[16vh] w-[46vw] max-w-[600px] h-auto glass-card p-8"
      >
        <div className="space-y-6">
          {/* Hashpower Slider */}
          <div className="input-group">
            <div className="flex items-center gap-2 mb-3">
              <Hash className="w-4 h-4 text-primary" />
              <span className="font-mono text-xs text-text-secondary uppercase tracking-wider">
                Hashpower (TH/s)
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Slider
                value={[hashpower]}
                onValueChange={(value) => setHashpower(value[0])}
                min={0.5}
                max={50}
                step={0.5}
                className="flex-1"
              />
              <span className="font-heading font-bold text-text-primary w-20 text-right">
                {hashpower} TH/s
              </span>
            </div>
          </div>

          {/* BTC Price Slider */}
          <div className="input-group">
            <div className="flex items-center gap-2 mb-3">
              <DollarSign className="w-4 h-4 text-primary" />
              <span className="font-mono text-xs text-text-secondary uppercase tracking-wider">
                BTC Price (USD)
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Slider
                value={[btcPrice]}
                onValueChange={(value) => setBtcPrice(value[0])}
                min={50000}
                max={150000}
                step={1000}
                className="flex-1"
              />
              <span className="font-heading font-bold text-text-primary w-20 text-right">
                ${btcPrice.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Electricity Toggle */}
          <div className="input-group flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/5">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <span className="font-mono text-xs text-text-secondary uppercase tracking-wider">
                Include electricity
              </span>
            </div>
            <Switch
              checked={includeElectricity}
              onCheckedChange={setIncludeElectricity}
            />
          </div>

          {/* Result */}
          <div className="input-group p-6 rounded-xl bg-primary/10 border border-primary/30">
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="w-4 h-4 text-primary" />
              <span className="font-mono text-xs text-primary uppercase tracking-wider">
                Estimated Monthly
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-heading font-bold text-4xl text-text-primary">
                ~${estimatedMonthly.toLocaleString()}
              </span>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <p className="text-text-secondary text-xs mt-2">
              Estimates only. Actual results vary with difficulty and fees.
            </p>
          </div>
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
