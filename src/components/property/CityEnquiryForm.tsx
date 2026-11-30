'use client';

import { useState } from 'react';

const EMAIL = 'info@pajasaapartments.com';

const field =
  'w-full rounded-xl border border-[#E8E8E8] bg-white px-3.5 py-2.5 text-sm text-[#3F3F3F] outline-none transition focus:border-[#F59A16] focus:ring-2 focus:ring-[#F59A16]/20';
const label = 'block text-xs font-semibold text-[#666666] mb-1.5';

// No enquiry API exists yet, so the form opens the visitor's email app
// with the details filled in.
export function CityEnquiryForm({ cityName }: { cityName: string }) {
  const [checkIn, setCheckIn] = useState('');
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? '').trim() || '-';
    const body = [
      `Name: ${v('name')}`,
      `Work email: ${v('email')}`,
      `City: ${cityName}`,
      `Preferred area: ${v('area')}`,
      `Check-in: ${v('checkin')}`,
      `Check-out: ${v('checkout')}`,
    ].join('\n');
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Quote request: ${cityName}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-white p-6 sm:p-7 shadow-xl space-y-4 text-[#3F3F3F]">
      <div>
        <label htmlFor="eq-name" className={label}>Name</label>
        <input id="eq-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="eq-email" className={label}>Work email</label>
        <input id="eq-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="eq-in" className={label}>Check-in</label>
          <input id="eq-in" name="checkin" type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor="eq-out" className={label}>Check-out</label>
          <input id="eq-out" name="checkout" type="date" min={checkIn || undefined} className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="eq-area" className={label}>Preferred area</label>
        <input id="eq-area" name="area" placeholder={`Area in ${cityName}`} className={field} />
      </div>
      <button type="submit" className="w-full rounded-xl bg-[#F59A16] hover:bg-[#E08905] text-[#3F3F3F] font-bold py-3 transition cursor-pointer">
        Request quote
      </button>
      {sent && (
        <p role="status" className="text-xs text-[#666666]">
          Your email app should open with these details. If it didn&apos;t, write to{' '}
          <a href={`mailto:${EMAIL}`} className="font-semibold text-[#E08905] underline">{EMAIL}</a>.
        </p>
      )}
    </form>
  );
}
