import { SearchCard } from '@/components/home/SearchCard';

export function CityLandingHero({ city }: { city: string }) {
  return (
    <section className="city-landing pt-20 bg-[#1E1B4B] text-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 justify-center sm:min-h-[540px] lg:min-h-[600px] px-4 sm:px-10 lg:px-8 py-8 sm:py-16">
        <div className="max-w-xl space-y-3 sm:space-y-5">
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            <span className="text-[#F59A16]">PREMIUM</span> Service Apartments in <span className="text-[#F59A16]">{city}</span>
          </h1>
          <p className="text-sm sm:text-lg text-white/90 font-medium leading-relaxed">
            {`Fully Furnished Service Apartments in ${city} for Business Stays, Relocations & Extended Stays.`}
          </p>
        </div>
        <div className="w-full sm:max-w-sm lg:w-[380px] shrink-0 mx-auto lg:mx-0">
          <SearchCard city={city.toLowerCase()} />
        </div>
      </div>
    </section>
  );
}
