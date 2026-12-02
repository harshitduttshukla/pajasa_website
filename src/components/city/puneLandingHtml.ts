// City landing content from the approved Google Sites design
// (https://sites.google.com/view/pajasaserviceapartmentsinpune-/full-page-embed),
// minus its own header and footer, recoloured to the PAJASA light theme.
// Behaviour (filters, FAQ, enquiry pop-up) lives in CityLanding.tsx.
export const PUNE_LANDING_HTML = `
<section id="home" class="relative overflow-hidden">
    <div class="relative w-full min-h-[480px] sm:min-h-[540px] lg:min-h-[600px]">
      <img src="/images/hero-service-apartment.jpg" fetchpriority="high"
        alt="Premium furnished service apartment living room in Pune"
        class="absolute inset-0 w-full h-full object-cover object-center" />
      <div class="absolute inset-0 bg-gradient-to-r from-[#0d2b4e] via-[#0d2b4e]/80 to-transparent lg:via-[#0d2b4e]/60 pointer-events-none"></div>
      <div class="relative z-10 max-w-7xl mx-auto flex flex-col justify-center min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] px-6 sm:px-10 lg:px-8 py-16">
        <div class="max-w-xl space-y-5">
          <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
            PREMIUM <span class="text-[#F59A16]">Service Apartments</span> in Pune
          </h1>
          <p class="text-base sm:text-lg text-white/90 font-medium leading-relaxed">
            Corporate Accommodation for Business, Relocation and Long-Term Comfort in Pune
          </p>
          <div class="pt-2">
            <h2 class="sr-only">Select Area</h2>
            <div class="relative inline-block">
              <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1f1f1f] pointer-events-none" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <select id="heroAreaSelect" aria-label="Select area in Pune" onchange="quickFilterArea(this.value, true)" class="appearance-none pl-11 pr-10 py-3.5 w-52 truncate rounded-full bg-[#F59A16] hover:bg-[#e08a0b] text-[#1f1f1f] font-bold text-sm shadow-md cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-white/70">
                <option value="ALL">Select Area</option><!--CITY_AREAS-->
              </select>
              <svg class="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1f1f1f] pointer-events-none" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===================================================================== -->
  <!-- 3. PROPERTY SEARCH SECTION (TWO-COLUMN WITH LEFT STICKY SIDEBAR)      -->
  <!-- ===================================================================== -->
  <section id="properties-section" class="py-14 lg:py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col lg:flex-row gap-8 items-start">

        <!-- LEFT STICKY FILTER SIDEBAR -->
        <aside class="w-full lg:w-72 shrink-0 lg:sticky lg:top-24 space-y-6">
          <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div class="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 class="font-display font-bold text-base text-[#3F3F3F] flex items-center gap-2">
                <svg class="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                <span>Filter Properties</span>
              </h3>
              <button id="resetFiltersBtn" type="button" class="text-xs font-semibold text-amber-600 hover:text-amber-700 cursor-pointer">
                Reset All
              </button>
            </div>

            <!-- Search by Area Dropdown -->
            <div class="mt-5">
              <label for="areaFilter" class="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Search by Area
              </label>
              <select id="areaFilter" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-[#3F3F3F] focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option value="ALL">All Areas in Pune</option><!--CITY_AREAS-->
              </select>
            </div>

            <!-- Apartment Type Vertical Checkboxes -->
            <div class="mt-6">
              <span class="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Apartment Type
              </span>
              <div class="space-y-2.5 text-sm text-slate-700"><!--CITY_TYPES--></div>
            </div>
          </div>

          <!-- Bulk / Team Stay Callout Card -->
          <div class="bg-white rounded-2xl p-6 text-[#3F3F3F] shadow-sm border border-[#E6E1D6]">
            <span class="text-[11px] font-bold uppercase tracking-widest text-[#D9850F] block">BULK / TEAM STAY?</span>
            <p class="mt-2 text-sm text-[#666666] leading-relaxed">
              Get special monthly corporate rates with GST invoice.
            </p>
            <button type="button" onclick="openEnquireModal('Pune Bulk / Team Stay Corporate Tariff')" class="mt-4 w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#3F3F3F] font-display font-bold text-xs transition-colors cursor-pointer">
              Request Corporate Tariff
            </button>
          </div>
        </aside>

        <!-- RIGHT MAIN CONTENT AREA (2-Column Property Grid = 20 Properties) -->
        <div class="flex-1 min-w-0">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F]">
                Luxury Service Apartments in Pune
              </h2>
            </div>
            <span id="propertyCountBadge" class="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#3F3F3F] shadow-2xs self-start sm:self-auto shrink-0"><!--CITY_COUNT--></span>
          </div>

          <!-- 2-Column Property Grid: All 20 Pune Cards Present in HTML DOM by Default -->
          <div id="propertyGrid" class="grid grid-cols-1 md:grid-cols-2 gap-6"><!--CITY_CARDS--></div>

          <!-- Empty Filter State -->
          <div id="emptyState" class="hidden bg-white rounded-2xl border border-slate-200 p-12 text-center mt-6">
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">No properties match your selected filters</h3>
            <p class="text-sm text-slate-500 mt-1">Try selecting a different Pune area or resetting your apartment type checkboxes.</p>
            <button type="button" onclick="resetAllFilters()" class="mt-5 px-5 py-2.5 rounded-xl bg-[#F59A16] text-[#3F3F3F] text-xs font-bold hover:bg-amber-600 transition-colors cursor-pointer">
              Reset Filters
            </button>
          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- ===================================================================== -->
  <!-- 4. WARM-CREAM (#F7F4EE) EDITORIAL, AMENITIES & COMPARISON SECTIONS    -->
  <!-- ===================================================================== -->
  <section id="about-pajasa" class="py-16 lg:py-24 bg-[#F7F4EE] border-t border-[#E6E1D6]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

      <!-- SECTION A: What you get in a Pune serviced apartment -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          What you get in a Pune serviced apartment
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          A service apartment in Pune is a fully furnished home with hotel-style support. It suits business travellers, relocating employees, medical visitors and families who want more space than a hotel room offers.
        </p>

        <!-- 10 crisp white inclusion cards in a 4-column grid -->
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="relative bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <svg class="absolute top-3 right-3 w-5 h-5" viewBox="0 0 24 24" fill="#F59A16" role="img" aria-label="Featured amenity"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F] pr-6">Dedicated caretaker</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">One point of contact for help at any hour.</p>
          </div>
          <div class="relative bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <svg class="absolute top-3 right-3 w-5 h-5" viewBox="0 0 24 24" fill="#F59A16" role="img" aria-label="Featured amenity"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F] pr-6">Complimentary breakfast</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Available in PAJASA apartments; confirm on each listing.</p>
          </div>
          <div class="relative bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <svg class="absolute top-3 right-3 w-5 h-5" viewBox="0 0 24 24" fill="#F59A16" role="img" aria-label="Featured amenity"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F] pr-6">Dedicated workspace</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">A desk and chair so you can work comfortably from home.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Fully furnished</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Living area, bedrooms, wardrobes and quality linen.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Equipped kitchen</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Cook yourself, or have the caretaker prepare homely meals.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">High-speed Wi-Fi</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Free internet for work from home.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Air conditioning and TV</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">AC and a flat-screen or Smart TV in the bedrooms.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Washing machine and fridge</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Laundry and food storage at home.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Housekeeping</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Daily or weekly cleaning and linen changes.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">24/7 security</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">CCTV and controlled access in the building.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Power backup</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Keeps lights, Wi-Fi and cooling running.</p>
          </div>
        </div>
      </div>

      <!-- SECTION B: Service apartments in Pune by length of stay -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          Service apartments in Pune by length of stay
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          Whether you need a few nights, a monthly rental or a two-month assignment, the longer you stay the lower your effective nightly cost.
        </p>

        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">1–6 nights</h3>
            <span class="block text-xs font-bold text-[#D9850F] mt-1">Business trips</span>
            <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Nightly rates on studios and 1 BHKs, for client meetings and short visits.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">1–3 weeks</h3>
            <span class="block text-xs font-bold text-[#D9850F] mt-1">Projects and training</span>
            <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Weekly stays for audits, site visits and induction programmes.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">1 month</h3>
            <span class="block text-xs font-bold text-[#D9850F] mt-1">Monthly service apartments</span>
            <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Monthly rentals bring the nightly cost down, with utilities included.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">2 months</h3>
            <span class="block text-xs font-bold text-[#D9850F] mt-1">Assignments</span>
            <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Service apartments in Pune for 2 months suit project phases and house-hunting during a move.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">3 months or more</h3>
            <span class="block text-xs font-bold text-[#D9850F] mt-1">Long-term corporate lease</span>
            <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Extended stay rentals with monthly consolidated GST invoicing.</p>
          </div>
        </div>
      </div>

      <!-- SECTION C: Where to stay in Pune -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          Where to stay in Pune
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          Pick the neighbourhood closest to your office. Each area has its own page with apartments, nearby business parks and transport links.
        </p>

        <!-- 6 neighbourhood cards (3x2 grid) -->
        <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Service apartments in Hinjawadi</h3>
              <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Pune’s largest IT and software hub across Phases 1, 2 and 3. Ideal for engineering teams, onsite consultants and long-term project deployments.
              </p>
            </div>
            <span class="mt-4 block text-xs font-bold text-[#D9850F]">Near Rajiv Gandhi Infotech Park Phase 1, 2 &amp; 3</span>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Service apartments in Kharadi</h3>
              <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                East Pune’s premier GCC and IT corridor with modern gated residences, riverside promenades and effortless access to the airport.
              </p>
            </div>
            <span class="mt-4 block text-xs font-bold text-[#D9850F]">Near EON IT Park &amp; World Trade Center</span>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Service apartments in Viman Nagar</h3>
              <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Upscale residential neighbourhood minutes from the airport, retail malls and corporate offices, suited to frequent flyers and visiting executives.
              </p>
            </div>
            <span class="mt-4 block text-xs font-bold text-[#D9850F]">Near Pune International Airport &amp; Weikfield IT Park</span>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Service apartments in Koregaon Park and Kalyani Nagar</h3>
              <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Tree-lined avenues, diplomatic residences and fine dining combined with quick connectivity to central Pune business districts.
              </p>
            </div>
            <span class="mt-4 block text-xs font-bold text-[#D9850F]">Near Trump Towers, Cerebrum IT Park &amp; Bund Garden</span>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Service apartments in Baner and Balewadi</h3>
              <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Vibrant corporate and lifestyle belt along the Mumbai–Bengaluru highway with contemporary 1, 2 and 3 BHK apartments.
              </p>
            </div>
            <span class="mt-4 block text-xs font-bold text-[#D9850F]">Near Balewadi High Street &amp; Cummins India Office</span>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Service apartments in Magarpatta and Hadapsar</h3>
              <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Integrated township living with walk-to-work convenience, landscaped parks and immediate access to IT SEZs in South-East Pune.
              </p>
            </div>
            <span class="mt-4 block text-xs font-bold text-[#D9850F]">Near Magarpatta Cybercity &amp; SP Infocity</span>
          </div>
        </div>

        <!-- More Pune areas pill tags -->
        <div class="mt-8">
          <h3 class="font-display font-bold text-sm text-[#3F3F3F]">More Pune areas</h3>
          <div class="mt-3 flex flex-wrap gap-2.5">
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Wakad</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Aundh</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Yerwada</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Senapati Bapat Road</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Bavdhan</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Kothrud</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Pimple Saudagar</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Pimpri-Chinchwad</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Camp</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Boat Club Road</span>
          </div>
        </div>
      </div>

      <!-- SECTION D: Which Pune area is right for you? -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          Which Pune area is right for you?
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          Pune’s IT parks span from Hinjawadi in the west to Kharadi and Magarpatta in the east. Stay close to your campus to save hours in daily commute.
        </p>

        <h3 class="mt-6 font-display font-bold text-sm text-[#3F3F3F]">Pune areas compared</h3>
        <div class="mt-3 bg-white rounded-xl border border-[#E6E1D6] overflow-x-auto shadow-2xs">
          <table class="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr class="border-b-2 border-[#F59A16] bg-[#EFECE4] text-[#3F3F3F]">
                <th class="py-3.5 px-4 font-bold">Area</th>
                <th class="py-3.5 px-4 font-bold">Best for</th>
                <th class="py-3.5 px-4 font-bold">Nearby offices and landmarks</th>
                <th class="py-3.5 px-4 font-bold">Listing rates</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#E6E1D6] text-[#4B5563]">
              <tr>
                <td class="py-3.5 px-4 font-bold text-[#3F3F3F]">Hinjawadi</td>
                <td class="py-3.5 px-4">IT teams, software engineers and long-term project deployments</td>
                <td class="py-3.5 px-4">Rajiv Gandhi Infotech Park Phase 1, 2 &amp; 3, Blue Ridge, Megapolis</td>
                <td class="py-3.5 px-4 font-bold text-[#3F3F3F] whitespace-nowrap">₹3,200–₹7,200</td>
              </tr>
              <tr>
                <td class="py-3.5 px-4 font-bold text-[#3F3F3F]">Kharadi</td>
                <td class="py-3.5 px-4">GCC employees, banking tech and consulting teams</td>
                <td class="py-3.5 px-4">EON IT Park, World Trade Center Pune, Gera Commerzone</td>
                <td class="py-3.5 px-4 font-bold text-[#3F3F3F] whitespace-nowrap">₹3,200–₹6,500</td>
              </tr>
              <tr>
                <td class="py-3.5 px-4 font-bold text-[#3F3F3F]">Viman Nagar</td>
                <td class="py-3.5 px-4">Frequent flyers, short business visits and corporate leadership</td>
                <td class="py-3.5 px-4">Pune International Airport, Weikfield IT Park, Phoenix Marketcity</td>
                <td class="py-3.5 px-4 font-bold text-[#3F3F3F] whitespace-nowrap">₹4,500–₹6,400</td>
              </tr>
              <tr>
                <td class="py-3.5 px-4 font-bold text-[#3F3F3F]">Koregaon Park &amp; Kalyani Nagar</td>
                <td class="py-3.5 px-4">Senior executives, expats and diplomatic stays</td>
                <td class="py-3.5 px-4">Trump Towers, Cerebrum IT Park, Bund Garden, Commerzone Yerwada</td>
                <td class="py-3.5 px-4 font-bold text-[#3F3F3F] whitespace-nowrap">₹4,100–₹8,500</td>
              </tr>
              <tr>
                <td class="py-3.5 px-4 font-bold text-[#3F3F3F]">Baner &amp; Balewadi</td>
                <td class="py-3.5 px-4">Corporate training batches, automotive and IT professionals</td>
                <td class="py-3.5 px-4">Balewadi High Street, Cummins India Office, Pancard Club Road</td>
                <td class="py-3.5 px-4 font-bold text-[#3F3F3F] whitespace-nowrap">₹4,400–₹7,800</td>
              </tr>
              <tr>
                <td class="py-3.5 px-4 font-bold text-[#3F3F3F]">Magarpatta &amp; Hadapsar</td>
                <td class="py-3.5 px-4">Walk-to-work township living and relocating families</td>
                <td class="py-3.5 px-4">Magarpatta Cybercity, SP Infocity, Amanora Park Town</td>
                <td class="py-3.5 px-4 font-bold text-[#3F3F3F] whitespace-nowrap">₹4,300–₹5,600</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Business parks and offices near our Pune apartments -->
        <div class="mt-12">
          <h2 class="font-display font-extrabold text-xl sm:text-2xl text-[#3F3F3F] tracking-tight">
            Business parks and offices near our Pune apartments
          </h2>
          <p class="mt-2.5 text-sm sm:text-base text-[#4B5563]">
            Looking for a service apartment near a specific campus? These are the Pune IT parks and business hubs our guests ask about most.
          </p>
          <div class="mt-4 flex flex-wrap gap-2.5">
            <button type="button" onclick="openEnquireModal('Service apartments near Rajiv Gandhi Infotech Park')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#D9850F] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Rajiv Gandhi Infotech Park</button>
            <button type="button" onclick="openEnquireModal('Service apartments near EON IT Park')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#D9850F] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">EON IT Park</button>
            <button type="button" onclick="openEnquireModal('Service apartments near World Trade Center Pune')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#D9850F] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">World Trade Center Pune</button>
            <button type="button" onclick="openEnquireModal('Service apartments near Magarpatta Cybercity')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#D9850F] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Magarpatta Cybercity</button>
            <button type="button" onclick="openEnquireModal('Service apartments near Balewadi High Street')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#D9850F] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Balewadi High Street</button>
            <button type="button" onclick="openEnquireModal('Service apartments near Cerebrum IT Park')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#D9850F] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Cerebrum IT Park</button>
            <button type="button" onclick="openEnquireModal('Service apartments near Commerzone Yerwada')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#D9850F] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Commerzone Yerwada</button>
            <button type="button" onclick="openEnquireModal('Service apartments near SP Infocity')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#D9850F] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">SP Infocity</button>
          </div>
        </div>
      </div>

    </div>
  </section>

  <!-- ===================================================================== -->
  <!-- SECTION E: APARTMENT TYPES AND WHAT THEY COST (White Contrast Band)   -->
  <!-- ===================================================================== -->
  <section class="py-16 lg:py-20 bg-white border-t border-b border-[#E6E1D6]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
        Apartment types and what they cost
      </h2>
      <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
        Rates below are taken from our current Pune listings. Monthly and long-stay corporate rates are lower: email your requirement for a quote.
      </p>

      <h3 class="mt-8 font-display font-bold text-sm text-[#3F3F3F]">Nightly rates by apartment type in Pune</h3>
      <div class="mt-3 overflow-x-auto rounded-xl border border-[#E6E1D6]">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b-2 border-[#F59A16] bg-[#F7F4EE] text-[#3F3F3F]">
              <th class="py-3.5 px-4 font-bold">Type</th>
              <th class="py-3.5 px-4 font-bold">Best for</th>
              <th class="py-3.5 px-4 font-bold">Example areas</th>
              <th class="py-3.5 px-4 font-bold">Nightly rate</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#E6E1D6] text-[#4B5563]">
            <tr>
              <td class="py-3.5 px-4 font-bold text-[#3F3F3F]">Private room in 3/4 BHK</td>
              <td class="py-3.5 px-4">A solo traveller who wants a shared corporate home</td>
              <td class="py-3.5 px-4">Hinjawadi, Kharadi</td>
              <td class="py-3.5 px-4 font-bold text-[#3F3F3F] whitespace-nowrap">From ₹2,800</td>
            </tr>
            <tr>
              <td class="py-3.5 px-4 font-bold text-[#3F3F3F]">1 RK</td>
              <td class="py-3.5 px-4">Solo consultants and project trainees</td>
              <td class="py-3.5 px-4">Wakad, Kharadi</td>
              <td class="py-3.5 px-4 font-bold text-[#3F3F3F] whitespace-nowrap">From ₹3,100</td>
            </tr>
            <tr>
              <td class="py-3.5 px-4 font-bold text-[#3F3F3F]">Studio</td>
              <td class="py-3.5 px-4">Short trips and solo stays</td>
              <td class="py-3.5 px-4">Wakad, Aundh, Koregaon Park</td>
              <td class="py-3.5 px-4 font-bold text-[#3F3F3F] whitespace-nowrap">From ₹3,600</td>
            </tr>
            <tr>
              <td class="py-3.5 px-4 font-bold text-[#3F3F3F]">1 BHK</td>
              <td class="py-3.5 px-4">Professionals and couples</td>
              <td class="py-3.5 px-4">Viman Nagar, Magarpatta, Balewadi</td>
              <td class="py-3.5 px-4 font-bold text-[#3F3F3F] whitespace-nowrap">From ₹4,200</td>
            </tr>
            <tr>
              <td class="py-3.5 px-4 font-bold text-[#3F3F3F]">2 BHK</td>
              <td class="py-3.5 px-4">Two colleagues, families, extended stays</td>
              <td class="py-3.5 px-4">Hinjawadi, Kharadi, Aundh, Baner</td>
              <td class="py-3.5 px-4 font-bold text-[#3F3F3F] whitespace-nowrap">₹5,600–₹7,400</td>
            </tr>
            <tr>
              <td class="py-3.5 px-4 font-bold text-[#3F3F3F]">3 BHK</td>
              <td class="py-3.5 px-4">Teams and group bookings</td>
              <td class="py-3.5 px-4">Koregaon Park, Baner, Hinjawadi</td>
              <td class="py-3.5 px-4 font-bold text-[#3F3F3F] whitespace-nowrap">₹7,200–₹8,900</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Side-by-Side Comparison Below -->
      <div class="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <!-- Left: Serviced apartment or hotel in Pune? -->
        <div>
          <h3 class="font-display font-extrabold text-xl text-[#3F3F3F]">Serviced apartment or hotel in Pune?</h3>
          <table class="mt-4 w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr class="border-b-2 border-[#F59A16] text-[#3F3F3F]">
                <th class="py-2.5 pr-3 font-bold"></th>
                <th class="py-2.5 px-3 font-bold">Serviced apartment</th>
                <th class="py-2.5 pl-3 font-bold">Hotel room</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#E6E1D6] text-[#4B5563]">
              <tr>
                <td class="py-3 pr-3 font-bold text-[#3F3F3F]">Space</td>
                <td class="py-3 px-3">Separate living, dining and bedrooms</td>
                <td class="py-3 pl-3">A single room</td>
              </tr>
              <tr>
                <td class="py-3 pr-3 font-bold text-[#3F3F3F]">Kitchen</td>
                <td class="py-3 px-3">Fully equipped, or a caretaker cooks</td>
                <td class="py-3 pl-3">Room service only</td>
              </tr>
              <tr>
                <td class="py-3 pr-3 font-bold text-[#3F3F3F]">Stay length</td>
                <td class="py-3 px-3">Daily, weekly or monthly</td>
                <td class="py-3 pl-3">Mostly nightly</td>
              </tr>
              <tr>
                <td class="py-3 pr-3 font-bold text-[#3F3F3F]">Privacy</td>
                <td class="py-3 px-3">One dedicated caretaker</td>
                <td class="py-3 pl-3">Shared lobbies and many staff</td>
              </tr>
              <tr>
                <td class="py-3 pr-3 font-bold text-[#3F3F3F]">Long-stay cost</td>
                <td class="py-3 px-3">Lower, with utilities included</td>
                <td class="py-3 pl-3">Rises with every night</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Right: Budgeting a month in Pune -->
        <div>
          <h3 class="font-display font-extrabold text-xl text-[#3F3F3F]">Budgeting a month in Pune</h3>
          <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
            Indicative extra monthly costs besides the apartment rate. Utilities and housekeeping are included in your tariff.
          </p>
          <div class="mt-4 divide-y divide-[#E6E1D6] border-b border-[#E6E1D6] text-xs sm:text-sm">
            <div class="py-3.5 flex items-center justify-between">
              <span class="font-bold text-[#3F3F3F]">Food and groceries</span>
              <span class="font-bold text-[#3F3F3F]">₹6,000–₹9,500</span>
            </div>
            <div class="py-3.5 flex items-center justify-between">
              <span class="font-bold text-[#3F3F3F]">Local transport</span>
              <span class="font-bold text-[#3F3F3F]">₹2,500–₹4,500</span>
            </div>
            <div class="py-3.5 flex items-center justify-between">
              <span class="font-bold text-[#3F3F3F]">Miscellaneous</span>
              <span class="font-bold text-[#3F3F3F]">₹4,000–₹6,500</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===================================================================== -->
  <!-- SECTION F & G: CORPORATE, TIERS & RELOCATION STAYS (Warm Cream)       -->
  <!-- ===================================================================== -->
  <section class="py-16 lg:py-24 bg-[#F7F4EE]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

      <!-- SECTION F: Corporate service apartments in Pune -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          Corporate service apartments in Pune
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          Housing for IT and GCC teams, project crews, relocating employees and visiting executives, billed the way your finance team needs.
        </p>

        <!-- 4 top-bordered pillars -->
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">GST invoices</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Valid B2B tax invoices from our Maharashtra registration, so your team can claim input tax credit.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Dedicated relationship manager</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">One contact for bookings, changes, check-in and any issue during the stay.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Flexible leases</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Short stays, monthly rentals, project-based accommodation and bulk inventory for teams.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Zero brokerage</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Book directly with PAJASA. We handle sourcing, onboarding and ongoing support.</p>
          </div>
        </div>

        <div class="mt-8">
          <h3 class="font-display font-bold text-sm text-[#3F3F3F]">Industries we house in Pune</h3>
          <div class="mt-3 flex flex-wrap gap-2.5">
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">IT &amp; SaaS</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Automotive</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Engineering</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">BFSI</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Pharma</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Consulting</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Manufacturing</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">R&amp;D</span>
          </div>
        </div>
      </div>

      <!-- Budget, executive and luxury service apartments in Pune -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          Budget, executive and luxury service apartments in Pune
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          Every PAJASA apartment passes the same quality checklist, so the difference between tiers is space, location and finish, not basics like cleanliness and security.
        </p>

        <!-- 3 tier cards -->
        <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Budget and studio</h3>
              <span class="block text-xs font-bold text-[#D9850F] mt-1">From ₹3,100 a night</span>
              <p class="mt-3 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                A 1 RK in Wakad or Kharadi, or a studio in Aundh. Compact, fully equipped and cost-effective for solo travelers.
              </p>
            </div>
            <p class="mt-4 text-xs text-[#4B5563]"><strong class="text-[#3F3F3F]">Good for:</strong> solo travellers and short stays</p>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Executive 1 BHK and 2 BHK</h3>
              <span class="block text-xs font-bold text-[#D9850F] mt-1">₹4,200–₹7,400 a night</span>
              <p class="mt-3 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Separate bedroom or two, a living room and a kitchen in Hinjawadi, Kharadi, Viman Nagar and Magarpatta.
              </p>
            </div>
            <p class="mt-4 text-xs text-[#4B5563]"><strong class="text-[#3F3F3F]">Good for:</strong> professionals, couples and two colleagues sharing</p>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Luxury 3 BHK</h3>
              <span class="block text-xs font-bold text-[#D9850F] mt-1">₹7,200–₹8,900 a night</span>
              <p class="mt-3 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Spacious 3 bedroom, 3 bathroom apartments in Koregaon Park, Baner and Hinjawadi, with room for a whole team or family.
              </p>
            </div>
            <p class="mt-4 text-xs text-[#4B5563]"><strong class="text-[#3F3F3F]">Good for:</strong> teams, senior managers and families</p>
          </div>
        </div>
      </div>

      <!-- SECTION G: Relocation, medical and family stays in Pune -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          Relocation, medical and family stays in Pune
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          Not every guest is travelling for work. Serviced apartments also suit people who need a comfortable base for weeks rather than days.
        </p>

        <!-- 4 columns -->
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Relocation stays</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">A furnished home while you find a house or wait for your belongings, on a monthly basis.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Expat &amp; diplomatic apartments</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Apartments in Koregaon Park, Kalyani Nagar and Hinjawadi, popular with European, Japanese and US expat teams.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Medical stays near Ruby Hall &amp; Jehangir Hospital</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">A kitchen, privacy and space for the family. Tell us your hospital and we will suggest a nearby residence in Koregaon Park, Bund Garden or Camp.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Holiday and family stays</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Green, peaceful 2 and 3 BHK apartments in Aundh, Baner and Koregaon Park for extended family visits.</p>
          </div>
        </div>
      </div>

    </div>
  </section>

  <!-- ===================================================================== -->
  <!-- 5. HOW TO BOOK SERVICE APARTMENTS IN PUNE MONTHLY BASIS (6 Cards)     -->
  <!-- ===================================================================== -->
  <section class="py-16 lg:py-20 bg-[#F7F4EE] text-[#3F3F3F]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-14">
        <span class="text-xs font-bold uppercase tracking-widest text-[#D9850F]">SIMPLE 6-STEP PROCESS</span>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] mt-2">
          How to book Service Apartments in Pune Monthly Basis
        </h2>
        <p class="text-sm sm:text-base text-[#666666] mt-3">
          A transparent, zero-brokerage workflow tailored for monthly corporate bookings and executive relocations.
        </p>
      </div>

      <!-- 6 Cards with Forward Direction Arrow Connectors (>) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        <!-- Card 01 -->
        <div class="bg-white border border-[#E6E1D6] rounded-2xl p-6 flex flex-col justify-between hover:border-amber-500/60 transition-all group">
          <div>
            <div class="flex items-center justify-between mb-5">
              <span class="w-10 h-10 rounded-xl bg-amber-500 text-[#3F3F3F] font-display font-extrabold text-base flex items-center justify-center shadow">01</span>
              <span class="w-9 h-9 rounded-full bg-[#EFECE4] text-[#D9850F] font-display font-extrabold text-base flex items-center justify-center group-hover:translate-x-1 transition-transform" title="Next Step">&gt;</span>
            </div>
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Know your stay needs</h3>
            <p class="text-sm text-[#666666] mt-2 leading-relaxed">
              Define your preferred Pune IT corridor, apartment configuration (Studio to 3 BHK), check-in dates, and number of guests.
            </p>
          </div>
        </div>

        <!-- Card 02 -->
        <div class="bg-white border border-[#E6E1D6] rounded-2xl p-6 flex flex-col justify-between hover:border-amber-500/60 transition-all group">
          <div>
            <div class="flex items-center justify-between mb-5">
              <span class="w-10 h-10 rounded-xl bg-amber-500 text-[#3F3F3F] font-display font-extrabold text-base flex items-center justify-center shadow">02</span>
              <span class="w-9 h-9 rounded-full bg-[#EFECE4] text-[#D9850F] font-display font-extrabold text-base flex items-center justify-center group-hover:translate-x-1 transition-transform" title="Next Step">&gt;</span>
            </div>
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Explore Properties as per location</h3>
            <p class="text-sm text-[#666666] mt-2 leading-relaxed">
              Browse PAJASA’s verified listings near Hinjawadi, Kharadi, Viman Nagar, Koregaon Park, Baner, or Magarpatta.
            </p>
          </div>
        </div>

        <!-- Card 03 -->
        <div class="bg-white border border-[#E6E1D6] rounded-2xl p-6 flex flex-col justify-between hover:border-amber-500/60 transition-all group">
          <div>
            <div class="flex items-center justify-between mb-5">
              <span class="w-10 h-10 rounded-xl bg-amber-500 text-[#3F3F3F] font-display font-extrabold text-base flex items-center justify-center shadow">03</span>
              <span class="w-9 h-9 rounded-full bg-[#EFECE4] text-[#D9850F] font-display font-extrabold text-base flex items-center justify-center group-hover:translate-x-1 transition-transform" title="Next Step">&gt;</span>
            </div>
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Check for availability</h3>
            <p class="text-sm text-[#666666] mt-2 leading-relaxed">
              Submit a quick enquiry to receive real-time monthly inventory, all-inclusive corporate quotes, and tailored options within hours.
            </p>
          </div>
        </div>

        <!-- Card 04 -->
        <div class="bg-white border border-[#E6E1D6] rounded-2xl p-6 flex flex-col justify-between hover:border-amber-500/60 transition-all group">
          <div>
            <div class="flex items-center justify-between mb-5">
              <span class="w-10 h-10 rounded-xl bg-amber-500 text-[#3F3F3F] font-display font-extrabold text-base flex items-center justify-center shadow">04</span>
              <span class="w-9 h-9 rounded-full bg-[#EFECE4] text-[#D9850F] font-display font-extrabold text-base flex items-center justify-center group-hover:translate-x-1 transition-transform" title="Next Step">&gt;</span>
            </div>
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Take a property visit</h3>
            <p class="text-sm text-[#666666] mt-2 leading-relaxed">
              Schedule an in-person walkthrough or a live video tour with our Pune field executive to inspect the apartment firsthand.
            </p>
          </div>
        </div>

        <!-- Card 05 -->
        <div class="bg-white border border-[#E6E1D6] rounded-2xl p-6 flex flex-col justify-between hover:border-amber-500/60 transition-all group">
          <div>
            <div class="flex items-center justify-between mb-5">
              <span class="w-10 h-10 rounded-xl bg-amber-500 text-[#3F3F3F] font-display font-extrabold text-base flex items-center justify-center shadow">05</span>
              <span class="w-9 h-9 rounded-full bg-[#EFECE4] text-[#D9850F] font-display font-extrabold text-base flex items-center justify-center group-hover:translate-x-1 transition-transform" title="Next Step">&gt;</span>
            </div>
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Book Service apartments in Pune by PAJASA</h3>
            <p class="text-sm text-[#666666] mt-2 leading-relaxed">
              Lock in your monthly stay with simple digital documentation, zero brokerage, and instant GST-compliant confirmation.
            </p>
          </div>
        </div>

        <!-- Card 06 -->
        <div class="bg-white border border-[#F59A16]/40 rounded-2xl p-6 flex flex-col justify-between hover:border-[#F59A16] transition-all group">
          <div>
            <div class="flex items-center justify-between mb-5">
              <span class="w-10 h-10 rounded-xl bg-[#F59A16] text-[#3F3F3F] font-display font-extrabold text-base flex items-center justify-center shadow">06</span>
              <span class="w-9 h-9 rounded-full bg-[#F59A16]/20 text-[#D9850F] flex items-center justify-center" title="Check In Ready">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
            </div>
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Check In Hassle free</h3>
            <p class="text-sm text-[#666666] mt-2 leading-relaxed">
              Arrive to a sanitized, fully stocked apartment with active Wi-Fi and dedicated 24/7 PAJASA hospitality support throughout your stay.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===================================================================== -->
  <!-- 6. CORPORATE CTA BANNER, INTERACTIVE FAQS & FOOTER                    -->
  <!-- ===================================================================== -->
  <!-- Dark Forest-Slate Corporate CTA Banner -->
  <section class="py-16 bg-gradient-to-r from-amber-500 via-amber-500 to-amber-600">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white rounded-3xl p-8 sm:p-12 lg:p-14 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#E8E8E8]">
        <div class="max-w-2xl text-center lg:text-left">
          <span class="inline-block px-3.5 py-1 rounded-full bg-amber-500/20 text-[#D9850F] text-xs font-bold uppercase tracking-wider mb-3">
            CORPORATE &amp; LONG-STAY DESK
          </span>
          <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-[#3F3F3F] leading-tight">
            Looking for Tailored Corporate Stays in Pune?
          </h2>
          <p class="text-[#666666] text-sm sm:text-base mt-3 leading-relaxed">
            Connect with our Pune accommodation specialists for exclusive monthly rates, multi-apartment IT team bookings, and immediate move-in options.
          </p>
        </div>

        <div class="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
          <button type="button" onclick="openEnquireModal('Pune Corporate Priority Callback')" class="w-full sm:w-auto px-7 py-4 bg-amber-500 hover:bg-amber-400 text-[#3F3F3F] font-display font-bold text-sm sm:text-base rounded-2xl shadow-lg transition-all cursor-pointer text-center">
            Enquire Now
          </button>
          <a href="tel:+919136900900" class="w-full sm:w-auto px-7 py-4 bg-[#F59A16]/10 hover:bg-[#F59A16]/20 text-[#3F3F3F] border border-[#E8E8E8] font-display font-bold text-sm sm:text-base rounded-2xl transition-all text-center flex items-center justify-center gap-2">
            <svg class="w-5 h-5 text-[#D9850F]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>+91 91369 00900</span>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- Interactive FAQ Accordion -->
  <section class="py-16 lg:py-20 bg-slate-50">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <span class="text-xs font-bold uppercase tracking-widest text-amber-600">GOT QUESTIONS?</span>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] mt-1">
          Frequently Asked Questions (FAQs)
        </h2>
        <p class="text-sm sm:text-base text-slate-600 mt-2">
          Everything you need to know about booking PAJASA Service Apartments in Pune.
        </p>
      </div>

      <div id="faqContainer" class="space-y-4">
        <!-- FAQ 1 -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button type="button" onclick="toggleFaq(0)" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer">
            <span class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">What is included in the tariff of PAJASA Service Apartments in Pune?</span>
            <span id="faqIcon-0" class="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 transition-transform duration-200 rotate-180">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </button>
          <div id="faqBody-0" class="block px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            Our all-inclusive corporate tariff covers fully furnished accommodation, high-speed fiber Wi-Fi, daily housekeeping with linen changes, fully equipped kitchen access, Smart TV, washing machine, 24/7 security, and water/gas utilities. Electricity is included up to generous corporate limits.
          </div>
        </div>

        <!-- FAQ 2 -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button type="button" onclick="toggleFaq(1)" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer">
            <span class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Can we book PAJASA service apartments on a monthly basis for IT relocation in Pune?</span>
            <span id="faqIcon-1" class="w-8 h-8 rounded-full bg-slate-100 text-[#3F3F3F] flex items-center justify-center shrink-0 transition-transform duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </button>
          <div id="faqBody-1" class="hidden px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            Yes! PAJASA specializes in monthly and extended stays (30 days to 12+ months) across Hinjawadi, Kharadi, Viman Nagar, Baner, and Magarpatta. Monthly bookings enjoy discounted corporate rates, zero brokerage fees, and flexible extension options.
          </div>
        </div>

        <!-- FAQ 3 -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button type="button" onclick="toggleFaq(2)" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer">
            <span class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Do you provide GST-compliant invoices for corporate reimbursements?</span>
            <span id="faqIcon-2" class="w-8 h-8 rounded-full bg-slate-100 text-[#3F3F3F] flex items-center justify-center shrink-0 transition-transform duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </button>
          <div id="faqBody-2" class="hidden px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            Absolutely. PAJASA Apartments provides 100% compliant GST tax invoices under our Maharashtra corporate hospitality registration, enabling seamless input tax credit and hassle-free HR/finance reimbursement.
          </div>
        </div>

        <!-- FAQ 4 -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button type="button" onclick="toggleFaq(3)" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer">
            <span class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Are the kitchens fully functional for self-cooking during long stays?</span>
            <span id="faqIcon-3" class="w-8 h-8 rounded-full bg-slate-100 text-[#3F3F3F] flex items-center justify-center shrink-0 transition-transform duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </button>
          <div id="faqBody-3" class="hidden px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            Yes, every 1 BHK, 2 BHK, and 3 BHK service apartment includes a private modular kitchen equipped with a gas/induction stove, refrigerator, microwave, electric kettle, cookware, dinnerware, and cutlery. Studios feature convenient kitchenette setups.
          </div>
        </div>

        <!-- FAQ 5 -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button type="button" onclick="toggleFaq(4)" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer">
            <span class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Can we inspect the apartment before confirming a monthly booking?</span>
            <span id="faqIcon-4" class="w-8 h-8 rounded-full bg-slate-100 text-[#3F3F3F] flex items-center justify-center shrink-0 transition-transform duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </button>
          <div id="faqBody-4" class="hidden px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            Yes. You or your company’s relocation coordinator can schedule a physical property visit or a live video walkthrough with our Pune team prior to booking.
          </div>
        </div>

        <!-- FAQ 6 -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button type="button" onclick="toggleFaq(5)" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer">
            <span class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">What is the minimum stay duration at PAJASA Service Apartments in Pune?</span>
            <span id="faqIcon-5" class="w-8 h-8 rounded-full bg-slate-100 text-[#3F3F3F] flex items-center justify-center shrink-0 transition-transform duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </button>
          <div id="faqBody-5" class="hidden px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            We cater to both short-term business trips (starting from 3–7 nights in select residences) as well as monthly and long-term corporate assignments.
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Corporate Footer -->
  


  <!-- ===================================================================== -->
  <!-- INTERACTIVE CORPORATE ENQUIRY / QUICK-VIEW MODAL                      -->
  <!-- ===================================================================== -->
  <div id="enquireModal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
    <div class="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 animate-fadeIn">
      <div class="bg-[#FAFAF8] border-b border-[#E8E8E8] px-6 py-5 flex items-center justify-between">
        <div>
          <span class="text-[11px] font-bold uppercase tracking-widest text-[#D9850F]">PAJASA Pune Desk</span>
          <h3 id="modalTitle" class="font-display font-bold text-lg text-[#3F3F3F] mt-0.5">Enquire About Service Apartment</h3>
        </div>
        <button type="button" onclick="closeEnquireModal()" class="w-9 h-9 rounded-full bg-[#F59A16]/10 hover:bg-[#F59A16]/20 text-[#3F3F3F] flex items-center justify-center transition-colors cursor-pointer">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form id="enquiryForm" onsubmit="handleEnquirySubmit(event)" class="p-6 space-y-4">
        <div id="modalPropertySummary" class="hidden p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-[#3F3F3F] font-medium"></div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
            <input type="text" required placeholder="e.g. Siddharth Kulkarni" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Phone / WhatsApp *</label>
            <input type="tel" required placeholder="+91 98XXX XXXXX" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Work Email *</label>
            <input type="email" required placeholder="name@company.com" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Stay Duration</label>
            <select class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-500">
              <option>Monthly Basis (30+ Nights)</option>
              <option>1 - 3 Weeks</option>
              <option>2 Months Assignment</option>
              <option>3+ Months Corporate Lease</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Preferred Area &amp; Requirement</label>
          <textarea rows="2" placeholder="Specify preferred Pune IT hub, apartment configuration, or GST billing need..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"></textarea>
        </div>

        <button type="submit" class="w-full py-3.5 bg-amber-500 hover:bg-amber-600 text-[#3F3F3F] font-display font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer">
          Get Instant Availability &amp; Tariff
        </button>
      </form>

      <div id="enquirySuccess" class="hidden p-8 text-center">
        <div class="w-14 h-14 rounded-full bg-[#FFF3E0] text-[#D9850F] flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h4 class="font-display font-bold text-xl text-[#3F3F3F]">Enquiry Received!</h4>
        <p class="text-sm text-slate-600 mt-2">
          Our Pune Corporate Desk has received your request and will share matching apartment options &amp; monthly tariffs shortly.
        </p>
        <button type="button" onclick="closeEnquireModal()" class="mt-6 px-6 py-2.5 bg-[#F59A16] text-[#3F3F3F] text-sm font-semibold rounded-xl hover:bg-amber-600 transition-colors cursor-pointer">
          Back to Properties
        </button>
      </div>
    </div>
  </div>

  <!-- ===================================================================== -->
  <!-- JAVASCRIPT: LIVE FILTERING (ON EXISTING 20 DOM CARDS), FAQ & MODAL    -->
  <!-- ===================================================================== -->
  
`;
