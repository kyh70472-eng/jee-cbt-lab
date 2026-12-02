"use client";

import Image from "next/image";
import { navLinks, site } from "@/config/site";
import { scrollToHash } from "./SmoothScroll";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-2/60">
      <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-10">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/photos/profile.jpg"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-full border border-gold/40 object-cover"
              />
              <div>
                <p className="font-display text-xl tracking-wide">{site.shortName}</p>
                <p className="text-[10px] uppercase tracking-[0.25em] text-mist">
                  {site.fullName}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">
              {site.venue}, Uttarakhand.
              <br />
              {site.datesLabel.replace("&", "and")}.
            </p>
            <p className="mt-3 text-sm text-mist">
              Powered by{" "}
              <a
                href={site.partnerUrl}
                target="_blank"
                rel="noreferrer"
                className="text-gold underline-offset-4 hover:underline"
              >
                {site.partnerName}
              </a>
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash(link.href);
                }}
                className="text-sm uppercase tracking-[0.18em] text-mist transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-gold px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              Follow {site.instagramHandle}
            </a>
            <a
              href={site.registerUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-mist underline-offset-4 transition-colors hover:text-paper hover:underline"
            >
              Delegate registrations
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.18em] text-mist md:flex-row">
          <p>© 2026 DPSMUN, Delhi Public School Ranipur Haridwar</p>
          <p>Every photo and film here comes straight from our own Instagram</p>
        </div>
      </div>
    </footer>
  );
}
