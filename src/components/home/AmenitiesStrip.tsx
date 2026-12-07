'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  AirVent, Armchair, Coffee, CookingPot, FileText, Monitor, ShieldCheck, Sparkles, UserCheck, WashingMachine, Wifi, Zap,
  Star,
} from 'lucide-react';

const AMENITIES = [
  { icon: Armchair, title: 'Fully furnished', description: 'Living area, bedrooms, wardrobes and quality linen.' },
  { icon: AirVent, title: 'Air conditioning and TV', description: 'AC and a flat-screen or Smart TV in the bedrooms.' },
  { icon: Monitor, title: 'Dedicated workspace', starred: true, description: 'A desk and chair so you can work comfortably from home.' },
  { icon: Wifi, title: 'High-speed Wi-Fi', description: 'Free internet for work from home.' },
  { icon: CookingPot, title: 'Equipped kitchen', description: 'Cook yourself, or have the caretaker prepare homely meals.' },
  { icon: Coffee, title: 'Complimentary breakfast', starred: true, description: 'Available in PAJASA apartments; confirm on each listing.' },
  { icon: Sparkles, title: 'Housekeeping', description: 'Daily or weekly cleaning and linen changes.' },
  { icon: UserCheck, title: 'Dedicated caretaker', starred: true, description: 'One point of contact for help at any hour.' },
  { icon: Zap, title: 'Power backup', description: 'Keeps lights, Wi-Fi and cooling running.' },
  { icon: FileText, title: 'GST corporate billing', starred: true, description: 'GST-compliant invoices for company bookings.' },
  { icon: WashingMachine, title: 'Washing machine and fridge', description: 'Laundry and food storage at home.' },
  { icon: ShieldCheck, title: '24/7 security', description: 'CCTV and controlled access in the building.' },
];

export function AmenitiesStrip() {
  return (
    <section className="py-16 sm:py-20 bg-[#FAFAF8] border-t border-[#E8E8E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-5xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#3F3F3F]">
            Premium Amenities at <span className="text-[#F59A16]">PAJASA</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] max-w-3xl mx-auto">PAJASA serviced apartments offer a comfortable living experience for business travellers, relocating professionals, medical tourists and long-term guests.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {AMENITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.06 }}
                className="relative flex flex-col sm:flex-row items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-[#E8E8E8] shadow-xs hover:shadow-md hover:border-[#F59A16]/40 transition-all"
              >
                {'starred' in item && item.starred && (
                  <Star className="absolute top-3 right-3 w-5 h-5 fill-[#F59A16] text-[#F59A16]" aria-label="Featured amenity" />
                )}
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#F59A16]" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-bold text-[#3F3F3F] pr-5">{item.title}</p>
                  <p className="text-xs text-[#666666] leading-snug mt-0.5">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
