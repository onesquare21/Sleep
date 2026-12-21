import { ArrowRight, Compass, ShieldCheck, Headphones, PackageCheck } from 'lucide-react';
import { BRAND, IMAGES } from '../../data/brand';
import { CATEGORIES } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { MediaFrame } from '../../components/ui/MediaFrame';

export function HomeSectionsPart1() {
  const { navigate } = useStore();

  return (
    <>
      {/* HOME / SECTION 01: Premium Hero Banner */}
      <section data-section="HOME / SECTION 01" className="bg-white border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#039AA2] mb-4">
                01 · {BRAND.tagline}
              </p>
              <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-bold text-[#053C60] mb-5">
                Better Sleep Starts with the Right Support.
              </h1>
              <p className="text-base sm:text-lg text-[#647582] leading-relaxed mb-8 max-w-lg">
                Sleep Therapy Hub brings together CPAP machines, masks, replacement supplies, portable oxygen concentrators, and sleep essentials in one clear U.S. catalog.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('products')}
                  className="px-6 py-3 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Shop Products
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ route: 'products', category: 'sleep-improvement' })}
                  className="px-6 py-3 text-sm font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-[#F5FAFC] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Explore Sleep Solutions
                </button>
              </div>
              <p className="mt-6 text-xs text-[#647582]">
                United States · USD ($) · Design preview uses clearly marked catalog placeholders.
              </p>
            </div>

            <div className="lg:col-span-7 flex">
              <MediaFrame
                src={IMAGES.heroBedroom}
                alt="Sunlit modern bedroom with compact bedside sleep therapy device"
                loading="eager"
                className="w-full min-h-[300px] lg:h-full aspect-[16/10] lg:aspect-auto rounded-xl border border-[#E3EBEF]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 02: Brand Introduction */}
      <section data-section="HOME / SECTION 02" className="bg-[#F5FAFC] py-16 md:py-24 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <MediaFrame
              src={IMAGES.cpapMachine}
              alt="Clean studio image of modern auto-CPAP sleep therapy machine"
              className="aspect-[4/3] rounded-lg border border-[#E3EBEF]"
            />
          </div>
          <div className="lg:col-span-7 lg:pl-6">
            <p className="text-xs font-medium text-[#647582] mb-2">02 · Brand Introduction</p>
            <h2 className="text-3xl md:text-[36px] leading-tight font-semibold text-[#053C60] mb-4">
              A calmer, clearer way to shop respiratory and sleep care.
            </h2>
            <p className="text-base text-[#647582] leading-relaxed mb-6 max-w-2xl">
              Navigating therapy equipment should not feel like reading a hospital manual. Sleep Therapy Hub organizes essential devices, mask styles, supplies, and dedicated oxygen concentrators into straightforward collections designed for everyday American shoppers.
            </p>
            <button
              type="button"
              onClick={() => navigate('about')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#039AA2] hover:text-[#053C60] transition-colors cursor-pointer"
            >
              <span>Learn more about our approach</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 03: Shopping Benefits */}
      <section data-section="HOME / SECTION 03" className="bg-white py-16 md:py-20 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#647582] mb-2">03 · Shopping Benefits</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60]">Built around straightforward shopping.</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Compass, title: 'Organized Categories', text: 'Separate collections for machines, masks, supplies, oxygen, and sleep essentials.' },
              { icon: ShieldCheck, title: 'Prescription Clarity', text: 'Devices requiring a U.S. prescription are marked clearly before checkout.' },
              { icon: PackageCheck, title: 'Transparent Placeholders', text: 'No invented pricing, ratings, or unverified claims inside this storefront.' },
              { icon: Headphones, title: 'Support Pathways', text: 'Direct routes for product questions, order assistance, and policy guidance.' },
            ].map((item) => (
              <div key={item.title} className="pt-5 border-t border-[#E3EBEF]">
                <item.icon className="w-5 h-5 text-[#039AA2] mb-3" strokeWidth={1.7} />
                <h3 className="text-base font-semibold text-[#053C60] mb-1.5">{item.title}</h3>
                <p className="text-sm text-[#647582] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 04: Featured Category Overview */}
      <section data-section="HOME / SECTION 04" className="bg-[#F8FBFC] py-16 md:py-24 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#647582] mb-2">04 · Featured Category Overview</p>
              <h2 className="text-3xl font-semibold text-[#053C60]">Core sleep therapy collections</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('products')}
              className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>View full catalog</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.filter((c) => c.slug !== 'oxygen-concentrators').map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => navigate({ route: 'products', category: cat.slug })}
                className="group text-left bg-white border border-[#E3EBEF] rounded-lg overflow-hidden hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <MediaFrame src={cat.image} alt={cat.name} className="aspect-[4/3] border-b border-[#E3EBEF]" />
                <div className="p-5">
                  <h3 className="text-base font-semibold text-[#053C60] group-hover:text-[#039AA2] transition-colors mb-1.5">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-[#647582] line-clamp-2">{cat.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 05: Brand Experience Highlight */}
      <section data-section="HOME / SECTION 05" className="bg-[#053C60] text-white py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium text-[#A6D6EA] mb-2">05 · Brand Experience Highlight</p>
            <h2 className="text-2xl md:text-4xl font-semibold leading-tight mb-3">
              Simple discovery. Honest product details. Helpful customer care.
            </h2>
            <p className="text-base text-[#DCE9F1] max-w-2xl leading-relaxed">
              Every catalog page pairs clean photography with structured specifications, clear prescription labeling, and direct policy links so shoppers know exactly what to verify before ordering.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => navigate('design-system')}
              className="px-6 py-3 text-sm font-medium text-[#053C60] bg-white rounded-md hover:bg-[#F5FAFC] transition-colors whitespace-nowrap cursor-pointer"
            >
              Inspect Design System
            </button>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 06: CPAP Machines Feature Banner */}
      <section data-section="HOME / SECTION 06" className="bg-white py-16 md:py-20 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="text-xs font-medium text-[#647582] mb-2">06 · Product Category Showcase</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-3">CPAP Machines</h2>
            <p className="text-base text-[#647582] leading-relaxed mb-5">
              Compare CPAP bundles, auto-adjusting APAP units, dual-pressure BiPAP devices, travel systems, and alternative therapy categories in one organized view.
            </p>
            <p className="text-xs text-[#647582] mb-6">
              CPAP Bundles · APAP Machines · BiPAP Machines · Travel CPAP · Alternatives
            </p>
            <button
              type="button"
              onClick={() => navigate({ route: 'products', category: 'cpap-machines' })}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] transition-colors cursor-pointer"
            >
              Explore CPAP Machines
            </button>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <MediaFrame src={IMAGES.cpapMachine} alt="CPAP machines showcase" className="aspect-[4/3] rounded-lg border border-[#E3EBEF]" />
          </div>
        </div>
      </section>

      {/* HOME / SECTION 07: CPAP Masks Feature Banner */}
      <section data-section="HOME / SECTION 07" className="bg-[#F5FAFC] py-16 md:py-20 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <MediaFrame src={IMAGES.cpapMask} alt="CPAP masks showcase" className="aspect-[4/3] rounded-lg border border-[#E3EBEF]" />
          </div>
          <div className="lg:col-span-6 lg:pl-4">
            <p className="text-xs font-medium text-[#647582] mb-2">07 · Product Category Showcase</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-3">CPAP Masks</h2>
            <p className="text-base text-[#647582] leading-relaxed mb-5">
              Mask fit plays a major role in nightly comfort. Browse nasal, nasal pillow, and full face options alongside multi-size fit packs and mask bundles.
            </p>
            <p className="text-xs text-[#647582] mb-6">
              Nasal Masks · Nasal Pillow Masks · Full Face Masks · Mask Bundles · Fit Packs
            </p>
            <button
              type="button"
              onClick={() => navigate({ route: 'products', category: 'cpap-masks' })}
              className="px-5 py-2.5 text-sm font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-white transition-colors cursor-pointer"
            >
              Browse CPAP Masks
            </button>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 08: CPAP Supplies Feature Banner */}
      <section data-section="HOME / SECTION 08" className="bg-white py-16 md:py-20 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#647582] mb-2">08 · Product Category Showcase</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-3">CPAP Supplies</h2>
            <p className="text-base text-[#647582] leading-relaxed mb-6">
              Keep your daily routine fresh with tubing, air filters, resupply bundles, gentle cleaning essentials, and portable power accessories.
            </p>
            <button
              type="button"
              onClick={() => navigate({ route: 'products', category: 'cpap-supplies' })}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#039AA2] hover:text-[#053C60] cursor-pointer"
            >
              <span>Shop supplies & care</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-7">
            <MediaFrame src={IMAGES.cpapSupplies} alt="Flat-lay of CPAP tubing, filters, and travel case" className="aspect-[16/10] rounded-lg border border-[#E3EBEF]" />
          </div>
        </div>
      </section>

      {/* HOME / SECTION 09: Oxygen Concentrator Showcase */}
      <section data-section="HOME / SECTION 09" className="bg-[#F5FAFC] py-16 md:py-24 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <MediaFrame src={IMAGES.oxygenConcentrator} alt="Portable oxygen concentrator studio photograph" className="aspect-[4/3] rounded-lg border border-[#E3EBEF]" />
          </div>
          <div className="lg:col-span-6 lg:pl-6">
            <p className="text-xs font-medium text-[#198AAF] mb-2">09 · Dedicated Collection</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#053C60] mb-4">Oxygen Concentrators</h2>
            <p className="text-base text-[#647582] leading-relaxed mb-6">
              Oxygen concentrators live in their own primary navigation category—never buried under CPAP accessories—making it simple to compare portable and home stationary systems.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate({ route: 'products', category: 'oxygen-concentrators' })}
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] transition-colors cursor-pointer"
              >
                Explore Oxygen Collection
              </button>
              <button
                type="button"
                onClick={() => navigate({ route: 'product-detail', productSlug: 'inogen-one-g5-oxygen-concentrator' })}
                className="px-5 py-2.5 text-sm font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-white transition-colors cursor-pointer"
              >
                Inogen One G5 Template
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 10: Travel CPAP Collection */}
      <section data-section="HOME / SECTION 10" className="bg-white py-16 md:py-20 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="relative rounded-xl overflow-hidden border border-[#E3EBEF]">
            <MediaFrame src={IMAGES.travelSleep} alt="Compact travel sleep therapy kit inside bright hotel room" className="w-full h-[360px] md:h-[420px]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#053C60]/90 via-[#053C60]/60 to-transparent flex items-center">
              <div className="p-8 md:p-12 max-w-xl text-white">
                <p className="text-xs font-medium text-[#A6D6EA] mb-2">10 · Travel CPAP Collection</p>
                <h2 className="text-3xl font-semibold mb-3">Therapy designed to pack cleanly.</h2>
                <p className="text-sm md:text-base text-[#DCE9F1] leading-relaxed mb-6">
                  Explore compact travel machines, protective carry cases, and DC power options prepared for frequent flyers and weekend trips.
                </p>
                <button
                  type="button"
                  onClick={() => navigate({ route: 'products', category: 'cpap-machines', subcategory: 'travel-cpap-machines' })}
                  className="px-5 py-2.5 text-sm font-medium text-[#053C60] bg-white rounded-md hover:bg-[#F5FAFC] cursor-pointer"
                >
                  View Travel CPAP
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 11: CPAP Accessories Showcase */}
      <section data-section="HOME / SECTION 11" className="bg-[#F8FBFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#647582] mb-2">11 · CPAP Accessories Showcase</p>
            <h2 className="text-3xl font-semibold text-[#053C60]">Everyday accessories that support comfort</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Cleaning & Hygiene', sub: 'cleaning', desc: 'Gentle care washes, brushes, and unscented wipes built around OEM guidance.' },
              { title: 'Power & Charging', sub: 'power-and-charging', desc: 'DC adapters, backup power kits, and charging accessories for travel and outages.' },
              { title: 'Resupply Bundles', sub: 'resupply-bundles', desc: 'Grouped filters, tubing, and replacement cushion packs for convenient upkeep.' },
            ].map((item) => (
              <button
                key={item.sub}
                type="button"
                onClick={() => navigate({ route: 'products', category: 'cpap-supplies', subcategory: item.sub })}
                className="p-6 text-left bg-white border border-[#E3EBEF] rounded-lg hover:border-[#039AA2] transition-colors cursor-pointer"
              >
                <h3 className="text-lg font-semibold text-[#053C60] mb-2">{item.title}</h3>
                <p className="text-sm text-[#647582] leading-relaxed mb-4">{item.desc}</p>
                <span className="text-sm font-medium text-[#039AA2]">Browse subcategory</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 12: Sleep Improvement Collection */}
      <section data-section="HOME / SECTION 12" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#647582] mb-2">12 · Sleep Improvement Collection</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-3">Essentials beyond machines and masks.</h2>
            <p className="text-base text-[#647582] leading-relaxed mb-6">
              Explore home sleep study coordination, anti-snoring comfort accessories, and contoured pillows crafted for calmer nights.
            </p>
            <button
              type="button"
              onClick={() => navigate({ route: 'products', category: 'sleep-improvement' })}
              className="px-5 py-2.5 text-sm font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-[#F5FAFC] cursor-pointer"
            >
              Explore Sleep Improvement
            </button>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { name: 'Home Sleep Study', slug: 'home-sleep-study', desc: 'Coordinate testing options from home.' },
              { name: 'Anti-Snoring', slug: 'anti-snoring', desc: 'Explore comfort-focused positional aids.' },
              { name: 'Sleep Essentials', slug: 'sleep-essentials', desc: 'Bedroom accessories and pillows.' },
            ].map((s) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => navigate({ route: 'products', category: 'sleep-improvement', subcategory: s.slug })}
                className="p-5 bg-[#F5FAFC] border border-[#E3EBEF] rounded-lg text-left hover:border-[#039AA2] transition-colors cursor-pointer"
              >
                <h3 className="text-sm font-semibold text-[#053C60] mb-1.5">{s.name}</h3>
                <p className="text-xs text-[#647582] leading-relaxed">{s.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 13: Explore All Products CTA */}
      <section data-section="HOME / SECTION 13" className="bg-[#F5FAFC] py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#647582] mb-1">13 · Complete Catalog Access</p>
            <h2 className="text-2xl font-semibold text-[#053C60]">Ready to browse all 5 primary categories?</h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('products')}
            className="px-6 py-3 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] whitespace-nowrap cursor-pointer"
          >
            Explore All Products
          </button>
        </div>
      </section>
    </>
  );
}
