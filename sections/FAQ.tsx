'use client';

import { useRef } from 'react';
import Accordion, { AccordionItem } from '@/components/Accordion';
import SectionHeader from '@/components/SectionHeader';
import { faqItems } from '@/lib/faqData';
import { useSectionReveal } from '@/lib/motion';

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="faq" className="py-16 sm:py-24 lg:py-28 bg-bg-base border-t border-border">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div data-reveal className="lg:col-span-4 lg:sticky lg:top-24">
            <SectionHeader
              index="13"
              eyebrow="COMMON QUESTIONS"
              title="Frequently Asked Questions About Sky Glass IPTV"
            />
          </div>

          <div data-reveal className="lg:col-span-8">
            <Accordion>
              {faqItems.map((item, idx) => (
                <AccordionItem key={item.q} title={item.q} defaultOpen={idx === 0}>
                  <p>{item.a}</p>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
