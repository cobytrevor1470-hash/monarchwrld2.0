import { useRef, useLayoutEffect } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'What is cloud mining?',
    answer:
      'Cloud mining allows you to mine cryptocurrency without owning or maintaining hardware. You rent hashpower from our data centers, and we handle all the technical operations, maintenance, and electricity costs. You receive daily payouts directly to your wallet.',
  },
  {
    question: 'How do payouts work?',
    answer:
      'Payouts are processed automatically every 24 hours. Once your mining rewards reach the minimum threshold, they are sent directly to your designated wallet address. You can track all payouts in real-time through your dashboard.',
  },
  {
    question: 'Can I switch coins?',
    answer:
      'Yes! You can switch between supported cryptocurrencies (BTC, LTC, DOGE, BCH) at any time from your dashboard. Our AI automatically optimizes your hashpower allocation based on current market conditions and profitability.',
  },
  {
    question: 'Is there a minimum withdrawal?',
    answer:
      'The minimum withdrawal is 0.001 BTC or equivalent in other cryptocurrencies. There are no withdrawal fees for standard payouts. Express withdrawals may incur a small network fee.',
  },
  {
    question: 'What happens if difficulty spikes?',
    answer:
      'Our AI monitoring system tracks network difficulty in real-time. If difficulty increases significantly, the system automatically switches to the most profitable pools and algorithms to maintain optimal returns for your hashpower.',
  },
  {
    question: 'How do I contact support?',
    answer:
      'Our support team is available 24/7 via live chat, email (support@monarchwrld.com), and Discord. Pro and Enterprise users also have access to a dedicated account manager for priority assistance.',
  },
];

export function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Accordion animation
      gsap.fromTo(
        accordionRef.current,
        { x: '10vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Accordion items stagger
      const items = accordionRef.current?.querySelectorAll('[data-accordion-item]');
      if (items) {
        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.06,
            duration: 0.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: accordionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-[100] py-20 min-h-screen"
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/hero_bg_server_room.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-navy-900/90" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Title */}
          <div ref={titleRef} className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="font-heading font-bold text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] text-text-primary tracking-tight mb-4">
              Frequently Asked
              <br />
              <span className="text-primary">Questions</span>
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed">
              Everything you need to know before you start.
            </p>
          </div>

          {/* Right Accordion */}
          <div ref={accordionRef}>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  data-accordion-item
                  className="glass-card-sm border border-white/5 px-6 data-[state=open]:bg-white/[0.05]"
                >
                  <AccordionTrigger className="text-text-primary font-heading font-medium text-left hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-text-secondary pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
