"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { scrollToHeroForm } from "@/lib/scroll-to-hero-form";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_4px_20px_rgba(15,23,42,0.08)]" : "shadow-none"
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <div className="flex h-14 min-w-0 items-center justify-between gap-3 sm:h-[58px] sm:gap-4">
          <a href="/custom-amazon-sp-api-development" className="min-w-0 shrink">
            <Image
              src="/assets/logo.svg"
              alt="Ecomsellertool"
              width={212}
              height={39}
              priority
              className="h-7 w-auto max-w-[148px] sm:h-[39px] sm:max-w-none"
            />
          </a>

          <a
            href="#hero-form"
            onClick={scrollToHeroForm}
            className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg bg-[#1727A2] px-3 py-2 text-[13px] font-medium leading-none text-white shadow-[0_4px_14px_rgba(23,39,162,0.28)] transition-colors hover:bg-[#121F7A] sm:px-4 sm:py-2.5 sm:text-[14px]"
          >
            <span className="sm:hidden">Book Demo</span>
            <span className="hidden sm:inline">Book Free Demo</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M3 8H13M13 8L9 4M13 8L9 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
