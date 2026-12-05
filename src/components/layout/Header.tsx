'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone } from 'lucide-react';
import { MobileNav } from './MobileNav';

interface HeaderProps {
  onOpenBookingModal?: () => void;
}

export function Header({ onOpenBookingModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '/' },
    { label: 'SERVICES', href: '/services' },
    { label: 'ABOUT US', href: '/about-us' },
    { label: 'BLOG', href: '/blog' },
    { label: 'CONTACT', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-white border-b border-[#E8E8E8] ${
          isScrolled ? 'shadow-md' : 'shadow-xs'
        }`}
      >
        {/* Main Primary Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-3.5">
          {/* Logo Left */}
          <Link href="/" className="flex items-center gap-3 focus-visible:ring-2 focus-visible:ring-[#F59A16] rounded-lg shrink-0">
            <img
              src="https://dcdza1qr0mu11.cloudfront.net/uploads/wp/2024/11/pajasa_apartments.webp.webp"
              alt="PAJASA Service Apartments"
              width={100}
              height={100}
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>

          {/* Navigation Links Center */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-xs font-bold tracking-wider transition-colors relative py-1 ${
                    isActive
                      ? 'text-[#F59A16] border-b-2 border-[#F59A16]'
                      : 'text-[#3F3F3F] hover:text-[#F59A16]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Section: Phone + Book Now */}
          <div className="hidden lg:flex items-center gap-5">

            {/* Phone Number */}
            <a
              href="tel:+917738777602"
              className="flex items-center gap-1.5 text-xs font-bold text-[#3F3F3F] hover:text-[#F59A16] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#F59A16]" />
              <span>+91 77387 77602</span>
            </a>

            {/* Primary Orange ENQUIRE NOW CTA */}
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-lg bg-[#F59A16] hover:bg-[#e08a0b] text-[#3F3F3F] font-bold text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
            >
              ENQUIRE NOW
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="tel:+917738777602"
              className="p-2 rounded-lg bg-[#F59A16] text-[#3F3F3F] font-bold text-xs"
              aria-label="Call Helpline"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileNavOpen(true)}
              className="p-2 rounded-lg border border-[#E8E8E8] text-[#3F3F3F] hover:text-[#F59A16]"
              aria-label="Open Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileNav
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        onOpenBookingModal={() => onOpenBookingModal?.()}
      />
    </>
  );
}

