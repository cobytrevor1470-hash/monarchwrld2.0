import { useRef, useLayoutEffect } from 'react';
import { Bitcoin, Coins, CircleDollarSign } from 'lucide-react';

// Custom Dogecoin-like icon component
const DogeIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M8 12h8" />
    <path d="M12 8v8" />
  </svg>
);
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const assets = [
  {
    icon: Bitcoin,
    name: 'Bitcoin',
    algorithm: 'SHA-256',
    feature: 'Daily payouts',
    color: '#F7931A',
  },
  {
    icon: Coins,
    name: 'Litecoin',
    algorithm: 'Scrypt (merge)',
    feature: 'LTC + DOGE',
    color: '#345D9D',
  },
  {
    icon: DogeIcon,
    name: 'Dogecoin',
    algorithm: 'AuxPoW',
    feature: 'Merged with LTC',
    color: '#C2A633',
  },
  {
    icon: CircleDollarSign,
    name: 'Bitcoin Cash',
    algorithm: 'SHA-256',
    feature: 'Low fees',
    color: '#8DC351',
  },
];

const tickerItems = ['BTC', 'LTC', 'DOGE', 'BCH'];

export function AssetSupportSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const assetsCardRef = useRef<HTMLDivElement>(null);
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
        assetsCardRef.current,
        { x: '55vw', opacity: 0, scale: 0.985 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0.06
      );

      const assetTiles = assetsCardRef.current?.querySelectorAll('.asset-tile');
      if (assetTiles) {
        scrollTl.fromTo(
          assetTiles,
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
        assetsCardRef.current,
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
    <section ref={sectionRef} className="section-pinned z-[70]">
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
          Mine Multiple
          <br />
          <span className="text-primary">Assets</span>
        </h2>
        <p className="text-text-secondary text-lg leading-relaxed">
          Switch pools instantly. Stack BTC, LTC, DOGE, and BCH from one
          dashboard.
        </p>
      </div>

      {/* Right Assets Card */}
      <div
        ref={assetsCardRef}
        className="absolute right-[6vw] top-[16vh] w-[46vw] max-w-[600px] h-auto glass-card p-8"
      >
        <div className="grid grid-cols-2 gap-4">
          {assets.map((asset, index) => (
            <div
              key={index}
              className="asset-tile p-5 rounded-xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${asset.color}20` }}
                >
                  <asset.icon
                    className="w-5 h-5"
                    style={{ color: asset.color }}
                  />
                </div>
                <h4 className="font-heading font-semibold text-text-primary">
                  {asset.name}
                </h4>
              </div>
              <div className="space-y-1">
                <div className="font-mono text-xs text-text-secondary">
                  {asset.algorithm}
                </div>
                <div className="text-text-secondary text-sm">{asset.feature}</div>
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
