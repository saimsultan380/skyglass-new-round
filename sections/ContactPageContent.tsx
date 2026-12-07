'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import Button from '@/components/Button';
import HeroArtwork from '@/components/HeroArtwork';
import SectionHeader from '@/components/SectionHeader';
import RealisticIcon from '@/components/RealisticIcon';
import Accordion, { AccordionItem } from '@/components/Accordion';
import Testimonials from '@/sections/Testimonials';
import {
  getWhatsAppUrl,
  WA_MESSAGES,
  WHATSAPP_NUMBER_DISPLAY,
} from '@/lib/whatsapp';
import {
  afterContactSteps,
  contactFaqs,
  enquiryCategories,
  enquiryTypeOptions,
  infoToIncludeRows,
  preContactChecks,
  troubleshootTableRows,
} from '@/lib/contactData';
import { useSectionReveal } from '@/lib/motion';

export default function ContactPageContent() {
  const heroRef = useRef<HTMLElement>(null);
  const helpRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLElement>(null);
  const checksRef = useRef<HTMLElement>(null);
  const tableTroubleshootRef = useRef<HTMLElement>(null);
  const infoIncludeRef = useRef<HTMLElement>(null);
  const afterRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const closingRef = useRef<HTMLElement>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState(enquiryTypeOptions[0]);
  const [deviceModel, setDeviceModel] = useState('');
  const [iptvApp, setIptvApp] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [message, setMessage] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useSectionReveal(helpRef);
  useSectionReveal(formRef);
  useSectionReveal(checksRef);
  useSectionReveal(tableTroubleshootRef);
  useSectionReveal(infoIncludeRef);
  useSectionReveal(afterRef);
  useSectionReveal(faqRef);
  useSectionReveal(closingRef);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        el.querySelectorAll('[data-contact-hero-line]'),
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.09,
          clearProps: 'transform,opacity',
        },
        0.05
      ).fromTo(
        el.querySelectorAll('[data-contact-hero-fade]'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        0.3
      );
    });

    return () => mm.revert();
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const lines = [
      `Hi Sky Glass IPTV Support,`,
      `Enquiry: ${enquiryType}`,
      fullName.trim() ? `Name: ${fullName.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      deviceModel.trim() ? `Device: ${deviceModel.trim()}` : null,
      iptvApp.trim() ? `App: ${iptvApp.trim()}` : null,
      orderRef.trim() ? `Order Ref: ${orderRef.trim()}` : null,
      message.trim() ? `Message: ${message.trim()}` : null,
    ].filter(Boolean);

    const waUrl = getWhatsAppUrl(lines.join('\n'));
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* =====================================================================
          HERO SECTION
          ===================================================================== */}
      <section
        id="top"
        ref={heroRef}
        data-ga-section="contact_hero"
        className="relative pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px] opacity-60"
          style={{
            background:
              'radial-gradient(60% 55% at 18% 0%, rgba(254, 144, 36, 0.11) 0%, transparent 70%), radial-gradient(55% 55% at 82% 5%, rgba(75, 91, 255, 0.13) 0%, transparent 72%)',
          }}
        />

        <div className="site-container relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left 6 Columns */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div data-contact-hero-fade className="eyebrow-pill w-fit">
                <span className="h-2 w-2 rounded-full sky-gradient-bg" />
                <span>UK CUSTOMER &amp; TECHNICAL SUPPORT</span>
              </div>

              <h1 className="font-display text-[1.6rem] sm:text-[2.15rem] md:text-[2.55rem] lg:text-[2.85rem] font-medium tracking-[-0.03em] leading-[1.12] text-text-primary">
                <span className="block overflow-hidden pb-1">
                  <span data-contact-hero-line className="block">
                    <span className="sky-gradient-text">Contact Sky Glass IPTV</span> Support
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span data-contact-hero-line className="block text-accent-text">
                    For Subscription, Setup &amp; Reseller Help
                  </span>
                </span>
              </h1>

              <p
                data-contact-hero-fade
                className="text-sm sm:text-[15.5px] text-text-primary leading-relaxed measure-copy"
              >
                Need help with your Sky Glass IPTV subscription, app download or device installation? Our support team is here to guide you through subscription enquiries, account activation, installation questions, playback issues and reseller opportunities.
              </p>

              <p
                data-contact-hero-fade
                className="text-[13.5px] sm:text-[15px] text-text-secondary leading-relaxed measure-copy"
              >
                Whether you are a new visitor looking to request a 24-hour Sky Glass IPTV free trial or an existing customer who needs technical assistance, choose the relevant enquiry below and send us a few details. This helps us understand your request and provide more useful guidance.
              </p>

              <div
                data-contact-hero-fade
                className="pt-2 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
              >
                <Button
                  variant="primary"
                  href={getWhatsAppUrl(WA_MESSAGES.contactHeroSupport)}
                  external
                  className="min-h-[44px] sm:min-h-[48px] text-xs sm:text-sm px-3 sm:px-6 py-2.5 sm:py-3.5 whitespace-nowrap"
                >
                  WhatsApp Support
                </Button>
                <Button
                  variant="secondary"
                  href={getWhatsAppUrl(WA_MESSAGES.trialContact)}
                  external
                  className="min-h-[44px] sm:min-h-[48px] text-xs sm:text-sm px-3 sm:px-6 py-2.5 sm:py-3.5 whitespace-nowrap"
                >
                  24-Hour Free Trial
                </Button>
              </div>
            </div>

            {/* Right 6 Columns: Floating Liquid Glass Customer Support Graphic */}
            <div data-contact-hero-fade className="lg:col-span-6">
              <HeroArtwork
                src="/images/skyglass-contact-liquid-glass.webp"
                alt="Sky Glass IPTV 24/7 WhatsApp Customer Support, 24-hour free trial, activation and technical help"
                width={1440}
                height={960}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          01. HOW CAN WE HELP YOU TODAY? (7 ENQUIRY CATEGORIES)
          ===================================================================== */}
      <section ref={helpRef} id="enquiry-topics" data-ga-section="contact_topics" className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="01"
                eyebrow="CHOOSE YOUR ENQUIRY"
                title="How Can We Help You Today?"
              />
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Choose the type of assistance you need. We can help with general product information, subscription enquiries, supported app installation and account-related questions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {enquiryCategories.map((cat, idx) => {
              const spanClass =
                idx === 4 || idx === 5
                  ? 'lg:col-span-6'
                  : idx === 6
                    ? 'lg:col-span-12 sky-frame-border'
                    : idx === 0
                      ? 'lg:col-span-6'
                      : idx === 1
                        ? 'lg:col-span-6'
                        : idx === 2
                          ? 'lg:col-span-7'
                          : 'lg:col-span-5';

              return (
                <article
                  key={cat.number}
                  data-reveal
                  className={`rounded-3xl border border-border bg-bg-base p-6 sm:p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-card-hover flex flex-col justify-between gap-6 ${spanClass}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <RealisticIcon name={cat.icon} tone={cat.tone} size="md" />
                      <span className="inline-flex rounded-full bg-bg-raised border border-border px-3 py-1 font-mono text-xs font-medium text-accent-text">
                        {cat.number}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-text-primary">
                      {cat.number} {cat.title}
                    </h3>

                    <p className="text-[15px] text-text-secondary leading-relaxed measure-copy">
                      {cat.description}
                    </p>

                    {cat.listHeading && cat.bullets && (
                      <div className="pt-1 space-y-2.5">
                        <div className="font-display text-sm font-medium text-text-primary">
                          {cat.listHeading}
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {cat.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2.5 text-sm text-text-secondary leading-snug"
                            >
                              <RealisticIcon name="check" tone={cat.tone} size="xs" className="mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {cat.extraNote && (
                      <p className="rounded-2xl bg-bg-raised border border-border px-4 py-3 text-sm text-text-secondary leading-relaxed">
                        {cat.extraNote}
                      </p>
                    )}
                  </div>

                  <div>
                    <Button
                      variant={idx === 6 ? 'primary' : 'secondary'}
                      href={getWhatsAppUrl(WA_MESSAGES[cat.waKey])}
                      external
                      className="w-full sm:w-auto"
                    >
                      {cat.ctaLabel}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. CONTACT OUR SKY GLASS IPTV SUPPORT TEAM (FORM + CONTACT OPTIONS)
          ===================================================================== */}
      <section ref={formRef} id="support-form" data-ga-section="contact_form" className="py-16 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 5 Columns: Contact Options & Security Notice */}
            <div data-reveal className="lg:col-span-5 space-y-6">
              <SectionHeader
                index="02"
                eyebrow="SEND YOUR ENQUIRY"
                title="Contact Our Sky Glass IPTV Support Team"
              />

              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Send us your question using the contact option below. Select the enquiry type and explain what you need help with so your message can be directed appropriately.
              </p>

              <div className="rounded-3xl border border-border bg-bg-raised p-6 space-y-4">
                <div className="font-display text-lg font-medium text-text-primary">
                  Contact options
                </div>

                <div className="space-y-3 text-sm">
                  <div className="rounded-2xl bg-bg-base border border-border p-3.5">
                    <span className="eyebrow-mono text-[10px] block mb-0.5">
                      WhatsApp Support
                    </span>
                    <a
                      href={getWhatsAppUrl(WA_MESSAGES.contactHeroSupport)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm font-medium text-accent-text hover:underline"
                    >
                      {WHATSAPP_NUMBER_DISPLAY}
                    </a>
                  </div>

                  <div className="rounded-2xl bg-bg-base border border-dashed border-border p-3.5">
                    <span className="eyebrow-mono text-[10px] block mb-0.5">
                      Email Support
                    </span>
                    <span className="font-mono text-xs text-text-secondary">
                      [Insert Your Support Email Address]
                    </span>
                  </div>

                  <div className="rounded-2xl bg-bg-base border border-border p-3.5">
                    <span className="eyebrow-mono text-[10px] block mb-0.5">
                      Installation Guide
                    </span>
                    <Link
                      href="/installation-guide/"
                      className="font-mono text-xs text-accent-text hover:underline break-all"
                    >
                      https://skyglassiptv-app.com/installation-guide/
                    </Link>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl sky-gradient-soft border border-border p-4 flex items-start gap-3">
                <RealisticIcon name="shield-bolt" tone="amber-rose" size="xs" className="mt-0.5" />
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  Please provide enough information to explain your question, but do not include passwords, full payment-card details or private playlist links in a general contact form.
                </p>
              </div>
            </div>

            {/* Right 7 Columns: Interactive Contact Form (Dispatches to WhatsApp + GA4 form_submit) */}
            <div data-reveal className="lg:col-span-7">
              <form
                id="contact-support-form"
                onSubmit={handleSubmit}
                className="rounded-[32px] sky-frame-border-raised bg-bg-raised p-6 sm:p-8 lg:p-10 shadow-glow space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-sm font-medium text-text-primary mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-full-name"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-h-[46px] rounded-2xl border border-border bg-bg-base px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-text-primary mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[46px] rounded-2xl border border-border bg-bg-base px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-enquiry-type"
                      className="block text-sm font-medium text-text-primary mb-1.5"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="contact-enquiry-type"
                      name="enquiryType"
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="w-full min-h-[46px] rounded-2xl border border-border bg-bg-base px-4 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none"
                    >
                      {enquiryTypeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-device-model"
                      className="block text-sm font-medium text-text-primary mb-1.5"
                    >
                      Device Model
                    </label>
                    <input
                      id="contact-device-model"
                      name="deviceModel"
                      type="text"
                      value={deviceModel}
                      onChange={(e) => setDeviceModel(e.target.value)}
                      placeholder="e.g. Firestick 4K, Samsung TV, Android"
                      className="w-full min-h-[46px] rounded-2xl border border-border bg-bg-base px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-iptv-app"
                      className="block text-sm font-medium text-text-primary mb-1.5"
                    >
                      IPTV Application
                    </label>
                    <input
                      id="contact-iptv-app"
                      name="iptvApp"
                      type="text"
                      value={iptvApp}
                      onChange={(e) => setIptvApp(e.target.value)}
                      placeholder="e.g. TiviMate, IPTV Smarters, IBO Player"
                      className="w-full min-h-[46px] rounded-2xl border border-border bg-bg-base px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-order-ref"
                      className="block text-sm font-medium text-text-primary mb-1.5"
                    >
                      Order Reference (optional)
                    </label>
                    <input
                      id="contact-order-ref"
                      name="orderRef"
                      type="text"
                      value={orderRef}
                      onChange={(e) => setOrderRef(e.target.value)}
                      placeholder="Optional order ID"
                      className="w-full min-h-[46px] rounded-2xl border border-border bg-bg-base px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-text-primary mb-1.5"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your question, setup step, or issue (do not include passwords or payment details)."
                    className="w-full rounded-2xl border border-border bg-bg-base px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none resize-y"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <Button type="submit" variant="primary" className="w-full sm:w-auto">
                    Send Your Enquiry
                  </Button>

                  {submittedUrl && (
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm font-medium text-accent-text hover:underline"
                    >
                      WhatsApp opened — click here if it did not launch →
                    </a>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. BEFORE CONTACTING SUPPORT, CHECK THESE THINGS
          ===================================================================== */}
      <section ref={checksRef} className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="03"
                eyebrow="QUICK PRE-CHECKS"
                title="Before Contacting Sky Glass IPTV Support, Check These Things"
              />
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Some common setup and playback problems can be identified through a few simple checks. Before submitting a technical support request, review the following points. They may help you resolve the issue without waiting for further assistance.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {preContactChecks.map((item, idx) => (
              <article
                key={item.number}
                data-reveal
                className={`rounded-3xl border border-border bg-bg-base p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-card-hover flex flex-col justify-between gap-4 ${
                  idx === 6 ? 'sm:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <RealisticIcon name={item.icon} tone={item.tone} size="md" />
                  <span className="inline-flex rounded-full bg-bg-raised border border-border px-3 py-1 font-mono text-xs font-medium text-accent-text">
                    {item.number}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary mb-2">
                    {item.number} {item.title}
                  </h3>
                  <p className="text-[15px] text-text-secondary leading-relaxed measure-copy">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p data-reveal className="text-sm sm:text-[15px] text-text-secondary">
            If you have completed these checks and still need help, send our team a message with the details of the problem.
          </p>
        </div>
      </section>

      {/* =====================================================================
          04. COMMON PROBLEMS WE CAN HELP YOU TROUBLESHOOT
          ===================================================================== */}
      <section ref={tableTroubleshootRef} className="py-16 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="04"
                eyebrow="TROUBLESHOOTING MATRIX"
                title="Common Sky Glass IPTV Problems We Can Help You Troubleshoot"
              />
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Not every issue has the same cause. A clear description of what happens on your screen helps us suggest more relevant troubleshooting steps.
              </p>
            </div>
          </div>

          <div
            data-reveal
            className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden mb-6"
          >
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="sky-gradient-soft border-b border-border">
                  <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary w-2/5">
                    Common Problem
                  </th>
                  <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                    What You Can Check First
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {troubleshootTableRows.map((row) => (
                  <tr key={row.problem} className="hover:bg-bg-raised/70 transition-colors">
                    <td className="py-4 px-6 font-display font-medium text-text-primary">
                      {row.problem}
                    </td>
                    <td className="py-4 px-6 text-[15px] text-text-secondary">
                      {row.checkFirst}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div data-reveal className="sm:hidden space-y-3 mb-6">
            {troubleshootTableRows.map((row) => (
              <div
                key={row.problem}
                className="rounded-3xl border border-border bg-bg-base p-4 shadow-soft space-y-1.5"
              >
                <div className="font-display text-base font-medium text-text-primary">
                  {row.problem}
                </div>
                <div className="text-sm text-text-secondary leading-snug">
                  {row.checkFirst}
                </div>
              </div>
            ))}
          </div>

          <p data-reveal className="text-sm sm:text-[15px] text-text-secondary">
            If the issue continues, include the exact error message and explain which checks you have already tried. This gives the support team a clearer starting point.
          </p>
        </div>
      </section>

      {/* =====================================================================
          05. WHAT INFORMATION SHOULD YOU INCLUDE?
          ===================================================================== */}
      <section ref={infoIncludeRef} className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="05"
                eyebrow="FASTER RESOLUTION"
                title="What Information Should You Include in Your Support Request?"
              />
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                A detailed message can make troubleshooting more straightforward. You do not need to write a long explanation. Just include the information relevant to your enquiry.
              </p>
            </div>
          </div>

          <div
            data-reveal
            className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden mb-6"
          >
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="sky-gradient-soft border-b border-border">
                  <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary w-1/3">
                    Enquiry Type
                  </th>
                  <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                    Useful Information to Provide
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {infoToIncludeRows.map((row) => (
                  <tr key={row.type} className="hover:bg-bg-raised/70 transition-colors">
                    <td className="py-4 px-6 font-display font-medium text-text-primary">
                      {row.type}
                    </td>
                    <td className="py-4 px-6 text-[15px] text-text-secondary">
                      {row.info}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div data-reveal className="sm:hidden space-y-3 mb-6">
            {infoToIncludeRows.map((row) => (
              <div
                key={row.type}
                className="rounded-3xl border border-border bg-bg-base p-4 shadow-soft space-y-1.5"
              >
                <div className="font-display text-base font-medium text-text-primary">
                  {row.type}
                </div>
                <div className="text-sm text-text-secondary leading-snug">
                  {row.info}
                </div>
              </div>
            ))}
          </div>

          <div
            data-reveal
            className="rounded-3xl sky-frame-border bg-bg-base p-5 sm:p-6 shadow-soft flex items-start gap-3.5"
          >
            <RealisticIcon name="shield-bolt" tone="rose-orchid" size="sm" />
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              For your security, never share your account password, full payment-card number, card security code or other sensitive login information through a general enquiry form.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          06. WHAT HAPPENS AFTER YOU CONTACT US?
          ===================================================================== */}
      <section ref={afterRef} className="py-16 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="06"
                eyebrow="SUPPORT PROCESS"
                title="What Happens After You Contact Us?"
              />
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                We aim to make the support process clear, whether you are asking about a new subscription or reporting an issue with an existing account.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {afterContactSteps.map((st) => (
              <article
                key={st.step}
                data-reveal
                className="rounded-3xl border border-border bg-bg-base p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-card-hover flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <RealisticIcon name={st.icon} tone={st.tone} size="md" />
                  <span className="inline-flex rounded-full sky-gradient-soft border border-border px-3 py-1 font-mono text-xs font-medium text-accent-text">
                    {st.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-medium text-text-primary mb-2">
                    {st.title}
                  </h3>
                  <p className="text-[15px] text-text-secondary leading-relaxed">
                    {st.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div
            data-reveal
            className="rounded-2xl border border-dashed border-border bg-bg-raised px-5 py-4 text-sm text-text-secondary leading-relaxed"
          >
            Response times may vary depending on enquiry volume and the nature of your request. Add your actual support availability or response-time commitment here before publishing.
          </div>
        </div>
      </section>

      {/* =====================================================================
          07. VERIFIED CLIENT WHATSAPP FEEDBACK
          ===================================================================== */}
      <Testimonials index="07" surface="raised" id="client-feedback" />

      {/* =====================================================================
          08. FREQUENTLY ASKED QUESTIONS (16 CONTACT FAQS)
          ===================================================================== */}
      <section ref={faqRef} id="contact-faq" className="py-16 sm:py-24 lg:py-28 bg-bg-base border-t border-border">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div data-reveal className="lg:col-span-4 lg:sticky lg:top-24">
              <SectionHeader
                index="08"
                eyebrow="SUPPORT FAQ"
                title="Frequently Asked Questions"
              />
            </div>

            <div data-reveal className="lg:col-span-8">
              <Accordion>
                {contactFaqs.map((item, idx) => (
                  <AccordionItem key={item.q} title={item.q} defaultOpen={idx === 0}>
                    <p>{item.a}</p>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          09. CLOSING CTA BANNER
          ===================================================================== */}
      <section ref={closingRef} data-ga-section="contact_cta" className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div
            data-reveal
            className="rounded-[34px] sky-frame-border bg-bg-base p-7 sm:p-10 lg:p-14 shadow-glow grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <RealisticIcon name="support" tone="sky-spectrum" size="md" />
                <span className="eyebrow-pill">SKY GLASS IPTV SUPPORT</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.028em] text-text-primary">
                Get the Help You Need with Sky Glass IPTV
              </h2>
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
                Whether you want to compare subscription options, request a 24-hour free trial, download the app, complete your installation or discuss reseller access, our team is ready to review your enquiry.
              </p>
              <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed measure-copy">
                Send us your question with the relevant device or account information, and we will guide you towards the appropriate next step.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3.5">
              <Button
                variant="primary"
                href={getWhatsAppUrl(WA_MESSAGES.contactClosingSupport)}
                external
                className="w-full"
              >
                Contact Sky Glass IPTV Support
              </Button>
              <Button
                variant="secondary"
                href={getWhatsAppUrl(WA_MESSAGES.trialContact)}
                external
                className="w-full"
              >
                Request Your 24-Hour Free Trial
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
