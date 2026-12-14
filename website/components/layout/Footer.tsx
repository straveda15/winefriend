"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock3, Mail } from "lucide-react";
import { Container } from "./Container";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { exploreLinks, serviceLinks, contactInfo, socialLinks, legalLinks } from "@/data/footer";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { GrapevineDecoration } from "@/components/ui/GrapevineDecoration";
import { gsap, ScrollTrigger } from "@/lib/animations";
import { mapHref } from "@/lib/contact";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  // Use a static year to avoid Next.js prerendering issues with dynamic values
  const currentYear = 2026;

  useGSAP(() => {
    const footer = footerRef.current;
    if (!footer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const columns = footer.querySelectorAll<HTMLElement>(".wf-footer-main > *");
    const bottomBar = footer.querySelector<HTMLElement>(".wf-footer-bottom");
    const reveal = gsap.timeline({
      scrollTrigger: {
        trigger: footer,
        start: "top 92%",
        once: true,
      },
      defaults: { ease: "power3.out" },
    });
    reveal.fromTo(columns, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .65, stagger: .1 });
    if (bottomBar) reveal.fromTo(bottomBar, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .45 }, "-=.25");
  }, { scope: footerRef });

  return (
    <footer ref={footerRef} className="wf-footer bg-[#24211D] text-white pt-4 lg:pt-5 pb-2">
      <GrapevineDecoration className="wf-vine wf-vine--bottom-left wf-vine--footer" variant="champagne" />
      <Container className="wf-botanical-content">
        <div className="wf-footer-main grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[repeat(4,auto)] lg:justify-between gap-4 lg:gap-5 mb-3">
          {/* Brand */}
          <div>
            <BrandLogo inverse />
            <SocialIcons links={socialLinks} className="mt-4" />
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-white mb-3">
              Explore
            </h4>
            <nav className="flex flex-col gap-2">
              {exploreLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-sans text-sm text-white/50 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-white mb-3">
              Services
            </h4>
            <nav className="flex flex-col gap-2">
              {serviceLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-sans text-sm text-white/50 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-white mb-3">
              Contact Us
            </h4>
            <div className="flex flex-col gap-2">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open The WineFriend location in Google Maps"
                  className="wf-footer-contact-copy whitespace-pre-line text-sm text-white/50 transition-colors hover:text-white"
                >
                  {contactInfo.location}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <div className="wf-footer-contact-copy flex flex-col gap-1">
                  {contactInfo.contactPerson && <span className="text-sm text-white/70">{contactInfo.contactPerson}</span>}
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {contactInfo.phone.map((num) => (
                      <a key={num} href={`tel:${num.replace(/\s/g, "")}`} className="text-sm text-white/50 hover:text-white transition-colors whitespace-nowrap">
                        {num}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              {contactInfo.hours && (
                <div className="flex items-start gap-3">
                  <Clock3 className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                  <span className="wf-footer-contact-copy text-xs text-white/50">{contactInfo.hours}</span>
                </div>
              )}
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <div className="wf-footer-contact-copy flex flex-col gap-1">
                  {(contactInfo.emails ?? [contactInfo.email]).map((email) => (
                    <a
                      key={email}
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wf-footer-contact-copy text-sm text-white/50 underline decoration-gold/50 underline-offset-4 hover:text-white transition-colors"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="wf-footer-bottom border-t border-white/10 pt-2.5 flex flex-col lg:flex-row items-center justify-between gap-2.5 lg:gap-4">
          <p className="text-xs text-white/30 font-sans">
            &copy; {currentYear} WineFriend<sup className="wf-trademark-inline" aria-hidden="true">™</sup>. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:pr-12">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-white/30 font-sans py-1 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {/* Takes its own line on phones; sits after a thin divider from 640px up. */}
            <span className="flex basis-full items-center justify-center gap-2 text-xs text-white/30 font-sans sm:basis-auto sm:border-l sm:border-white/15 sm:pl-6">
              Developed by
              <Image src="/straveda-logo-white.png" alt="Straveda" width={480} height={72} unoptimized className="h-3 w-auto" />
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
