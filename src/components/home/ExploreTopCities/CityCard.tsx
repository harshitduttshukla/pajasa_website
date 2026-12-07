'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Building2 } from 'lucide-react';
import { CityAccommodation } from './types';
import { useCityPropertyCount } from '@/lib/useCityPropertyCount';

interface CityCardProps {
  city: CityAccommodation;
}

export function CityCard({ city }: CityCardProps) {
  const [imgSrc, setImgSrc] = useState(city.image);
  const [hasError, setHasError] = useState(false);

  // Direct link to PAJASA city route, e.g. /in/mumbai/ or /in/pune/
  const targetHref = city.slug.startsWith('/')
    ? city.slug
    : `/${city.countryCode}/${city.slug}`;
  const count = useCityPropertyCount(targetHref);

  const handleImageError = () => {
    if (!hasError) {
      setHasError(true);
      // High-reliability PAJASA fallback
      setImgSrc('https://dcdza1qr0mu11.cloudfront.net/uploads/wp/2025/05/Service-Apartment-in-Mumbai-by-PAJASA-1170x921.webp.webp');
    }
  };

  return (
    <Link
      href={targetHref}
      prefetch={targetHref === '/in/mumbai/' ? true : undefined}
      className="group relative flex flex-col w-full h-full rounded-2xl overflow-hidden bg-white border border-[#E8E8E8] shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.14)] hover:-translate-y-1 transition-all duration-300 select-none"
      aria-label={`Service apartments in ${city.name}`}
    >
      {/* City image */}
      <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-100">
        <Image
          src={imgSrc}
          alt={`Service apartments in ${city.name}`}
          fill
          sizes="(max-width: 640px) 72vw, (max-width: 768px) 46vw, (max-width: 1024px) 31vw, 20vw"
          unoptimized
          onError={handleImageError}
          className="object-cover img-zoom"
        />
        {count !== null && count > 0 && <div className="absolute top-3 left-3 z-10">
          <span className="px-2.5 py-1 rounded-md bg-[#F59A16] text-[#3F3F3F] text-[10px] font-extrabold flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5" />
            {count} {count === 1 ? 'Property' : 'Properties'}
          </span>
        </div>}
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 space-y-1">
        <h3 title={city.name} className="text-base font-extrabold text-[#3F3F3F] group-hover:text-[#F59A16] transition-colors truncate">
          {city.name}
        </h3>
        <p className="text-xs text-[#666666] truncate">Service Apartments in {city.name}</p>
      </div>
    </Link>
  );
}
