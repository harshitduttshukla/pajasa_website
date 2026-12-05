'use client';

import React from 'react';
import { Users, Star, Building2, MapPin } from 'lucide-react';
import { SearchCard } from './SearchCard';

export function HeroSection() {
  return (
    <section className="relative bg-[#fafaf8] pt-[68px] pb-12 lg:pb-16">
      {/* Edge-to-edge banner image with text overlay */}
      <div className="relative w-full sm:min-h-[540px] lg:min-h-[600px] overflow-hidden">
          <img
            src="/images/hero-service-apartment.webp"
            srcSet="/images/hero-service-apartment-mobile.webp 640w, /images/hero-service-apartment.webp 1280w"
            sizes="100vw"
            alt="Premium service apartment living room with city view"
            width={1280}
            height={720}
            className="absolute inset-0 w-full h-full object-cover object-center"
            fetchPriority="high"
          />
          {/* Navy gradient on the left so text stays readable */}
          <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-[#0d2b4e]/90 via-[#0d2b4e]/60 to-[#0d2b4e]/30 sm:from-[#0d2b4e] sm:via-[#0d2b4e]/80 sm:to-transparent lg:via-[#0d2b4e]/60 lg:to-transparent pointer-events-none" />

          <div
            className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 justify-center sm:min-h-[540px] lg:min-h-[600px] px-4 sm:px-10 lg:px-8 py-8 sm:py-12"
          >
            <div className="max-w-xl space-y-3 sm:space-y-5">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              PREMIUM <span className="text-[#F59A16]">Service Apartments</span>
            </h1>

            <p className="text-sm sm:text-lg text-white/90 font-medium leading-relaxed">
              Fully Furnished Service Apartments for Business Travel, Employee Relocation and Extended Stays.
            </p>

            </div>
            <div className="w-full sm:max-w-sm lg:w-[380px] mx-auto lg:mx-0 shrink-0">
              <SearchCard />
            </div>
          </div>
      </div>

      {/* Stats strip */}
      <div className="mt-8 bg-[#FFF4E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 md:grid-cols-4 gap-y-5">
          {[
            { Icon: Users, value: '5,000+', label: 'Guests Served' },
            { Icon: Star, value: '4.8/5', label: 'Guest Rating' },
            { Icon: Building2, value: '500+', label: 'Properties' },
            { Icon: MapPin, value: '6+', label: 'Cities' },
          ].map(({ Icon, value, label }, i) => (
            <div
              key={label}
              className={`flex items-center justify-center gap-3 ${i > 0 ? 'md:border-l md:border-[#E5D5C0]' : ''}`}
            >
              <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-[#9A5200] shrink-0" strokeWidth={1.5} />
              <div>
                <div className="text-xl sm:text-2xl font-bold text-[#9A5200] leading-tight">{value}</div>
                <div className="text-xs sm:text-sm text-[#3F3F3F]">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
