import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../../data/brand';
import { PRODUCTS } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../../components/ui/ProductCard';
import { MediaFrame } from '../../components/ui/MediaFrame';

export function HomeSectionsPart2() {
  const { navigate } = useStore();
  const [maskTab, setMaskTab] = useState<'nasal' | 'pillow' | 'full'>('nasal');

  const machines = PRODUCTS.filter((p) => p.category === 'cpap-machines').slice(0, 3);
  const masks = PRODUCTS.filter((p) => p.category === 'cpap-masks').slice(0, 3);
  const supplies = PRODUCTS.filter((p) => p.category === 'cpap-supplies').slice(0, 3);
  const oxygen = PRODUCTS.filter((p) => p.category === 'oxygen-concentrators');
  const recommended = PRODUCTS.filter((p) => p.recommended).slice(0, 3);
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller).slice(0, 3);

  const maskGuide = {
    nasal: {
      title: 'Nasal Masks',
      summary: 'Covers the nose gently with minimal contact across the bridge. Commonly explored by people who breathe primarily through their nose during sleep.',
      note: 'Review sizing templates and prescription requirements with your clinician.',
    },
    pillow: {
      title: 'Nasal Pillow Masks',
      summary: 'Uses soft silicone pillows seated just beneath the nostrils for an ultra-minimal footprint and unobstructed field of view.',
      note: 'Often favored by side sleepers or readers who wear glasses before bed.',
    },
    full: {
      title: 'Full Face Masks',
      summary: 'Seals gently over both nose and mouth so airflow stays consistent for mouth breathers or those experiencing nasal congestion.',
      note: 'Check manufacturer safety notices regarding magnetic headgear clips if applicable.',
    },
  };

  return (
    <>
      {/* HOME / SECTION 14: Featured CPAP Machines */}
      <section data-section="HOME / SECTION 14" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#647582] mb-1.5">14 · Featured Products</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60]">Featured CPAP Machines</h2>
            </div>
            <button type="button" onClick={() => navigate({ route: 'products', category: 'cpap-machines' })} className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] whitespace-nowrap cursor-pointer">
              See all machines
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {machines.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 15: Popular CPAP Masks */}
      <section data-section="HOME / SECTION 15" className="bg-[#F8FBFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#647582] mb-1.5">15 · Featured Products</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60]">Popular CPAP Masks</h2>
            </div>
            <button type="button" onClick={() => navigate({ route: 'products', category: 'cpap-masks' })} className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] whitespace-nowrap cursor-pointer">
              See all masks
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {masks.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 16: Selected CPAP Accessories */}
      <section data-section="HOME / SECTION 16" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#647582] mb-1.5">16 · Featured Products</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60]">Selected CPAP Accessories</h2>
            </div>
            <button type="button" onClick={() => navigate({ route: 'products', category: 'cpap-supplies' })} className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] whitespace-nowrap cursor-pointer">
              See all supplies
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {supplies.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 17: Featured Oxygen Concentrators */}
      <section data-section="HOME / SECTION 17" className="bg-[#F5FAFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#198AAF] mb-1.5">17 · Featured Oxygen Collection</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60]">Featured Oxygen Concentrators</h2>
            </div>
            <button type="button" onClick={() => navigate({ route: 'products', category: 'oxygen-concentrators' })} className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] whitespace-nowrap cursor-pointer">
              View Oxygen collection
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {oxygen.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 18: Recommended Sleep Products */}
      <section data-section="HOME / SECTION 18" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-xs font-medium text-[#647582] mb-1.5">18 · Featured Products</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60]">Recommended Sleep Products</h2>
            <p className="text-sm text-[#647582] mt-1">Placeholder selections ready to be mapped to verified WooCommerce merchandising tags.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommended.map((p) => <ProductCard key={p.id} product={p} compact />)}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 19: Best-Selling Products */}
      <section data-section="HOME / SECTION 19" className="bg-[#F8FBFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-xs font-medium text-[#647582] mb-1.5">19 · Featured Products</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60]">Best-Selling Product Templates</h2>
            <p className="text-sm text-[#647582] mt-1">Sales rank, pricing, and ratings are marked as placeholders until connected to live verified store data.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bestSellers.map((p) => <ProductCard key={p.id} product={p} compact />)}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 20: Explore Product Catalog CTA */}
      <section data-section="HOME / SECTION 20" className="bg-white py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-medium text-[#647582] mb-2">20 · Full Storefront Catalog</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-3">
            Compare categories, filter by type, and review full product specs.
          </h2>
          <button
            type="button"
            onClick={() => navigate('products')}
            className="mt-2 px-6 py-3 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Explore Product Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* HOME / SECTION 21: Understanding CPAP Therapy */}
      <section data-section="HOME / SECTION 21" className="bg-[#F5FAFC] py-16 md:py-20 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#198AAF] mb-2">21 · Product Knowledge</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-4">Understanding CPAP Therapy</h2>
            <p className="text-base text-[#647582] leading-relaxed mb-4">
              Continuous Positive Airway Pressure (CPAP) machines deliver a steady stream of pressurized air through a hose and mask during sleep to help keep the airway open as prescribed by a clinician.
            </p>
            <p className="text-xs text-[#647582]">
              Educational overview only. Always follow guidance from your licensed healthcare provider.
            </p>
          </div>
          <div className="lg:col-span-6 bg-white border border-[#E3EBEF] rounded-lg p-6">
            <svg viewBox="0 0 480 150" className="w-full h-auto" role="img" aria-label="Diagram comparing steady CPAP airflow pressure over time">
              <line x1="40" y1="120" x2="460" y2="120" stroke="#E3EBEF" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="120" stroke="#E3EBEF" strokeWidth="1.5" />
              <path d="M40 60 L450 60" stroke="#039AA2" strokeWidth="3" fill="none" />
              <text x="48" y="48" fill="#053C60" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">Fixed Prescribed Pressure (CPAP)</text>
              <text x="40" y="140" fill="#647582" fontSize="11" fontFamily="DM Sans, sans-serif">Inhalation</text>
              <text x="215" y="140" fill="#647582" fontSize="11" fontFamily="DM Sans, sans-serif">Exhalation</text>
              <text x="385" y="140" fill="#647582" fontSize="11" fontFamily="DM Sans, sans-serif">Overnight Cycle</text>
            </svg>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 22: What Is an APAP Machine? */}
      <section data-section="HOME / SECTION 22" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 bg-[#F8FBFC] border border-[#E3EBEF] rounded-lg p-6 order-2 lg:order-1">
            <svg viewBox="0 0 480 150" className="w-full h-auto" role="img" aria-label="Diagram comparing responsive APAP airflow curve">
              <line x1="40" y1="120" x2="460" y2="120" stroke="#E3EBEF" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="120" stroke="#E3EBEF" strokeWidth="1.5" />
              <path d="M40 85 C100 85, 120 45, 190 50 C250 54, 280 90, 340 72 C390 58, 410 38, 450 42" stroke="#198AAF" strokeWidth="3" fill="none" />
              <text x="48" y="28" fill="#053C60" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">Auto-Adjusting Range (APAP)</text>
              <text x="40" y="140" fill="#647582" fontSize="11" fontFamily="DM Sans, sans-serif">Lower need</text>
              <text x="200" y="140" fill="#647582" fontSize="11" fontFamily="DM Sans, sans-serif">Adaptive response</text>
              <text x="380" y="140" fill="#647582" fontSize="11" fontFamily="DM Sans, sans-serif">Sleep position shift</text>
            </svg>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <p className="text-xs font-medium text-[#198AAF] mb-2">22 · Product Knowledge</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-4">What Is an APAP Machine?</h2>
            <p className="text-base text-[#647582] leading-relaxed mb-4">
              Auto-adjusting Positive Airway Pressure (APAP) devices operate within a prescribed minimum and maximum pressure window, adjusting breath by breath as airflow needs change through the night.
            </p>
            <button type="button" onClick={() => navigate({ route: 'products', category: 'cpap-machines', subcategory: 'apap-machines' })} className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] cursor-pointer">
              Browse APAP machines
            </button>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 23: Understanding BiPAP Machines */}
      <section data-section="HOME / SECTION 23" className="bg-[#F5FAFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#198AAF] mb-2">23 · Product Knowledge</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-4">Understanding BiPAP Machines</h2>
            <p className="text-base text-[#647582] leading-relaxed mb-4">
              Bi-level systems provide two distinct prescribed settings: a higher inspiratory pressure (IPAP) when breathing in and a lower expiratory pressure (EPAP) when breathing out.
            </p>
            <button type="button" onClick={() => navigate({ route: 'products', category: 'cpap-machines', subcategory: 'bipap-machines' })} className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] cursor-pointer">
              Browse BiPAP category
            </button>
          </div>
          <div className="lg:col-span-6 bg-white border border-[#E3EBEF] rounded-lg p-6">
            <svg viewBox="0 0 480 150" className="w-full h-auto" role="img" aria-label="Diagram comparing BiPAP dual inhalation and exhalation pressure levels">
              <line x1="40" y1="120" x2="460" y2="120" stroke="#E3EBEF" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="120" stroke="#E3EBEF" strokeWidth="1.5" />
              <path d="M40 90 L80 90 L80 42 L170 42 L170 90 L250 90 L250 42 L340 42 L340 90 L450 90" stroke="#053C60" strokeWidth="3" fill="none" />
              <text x="90" y="34" fill="#053C60" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">IPAP (Inhale)</text>
              <text x="180" y="108" fill="#647582" fontSize="11" fontFamily="DM Sans, sans-serif">EPAP (Exhale)</text>
              <text x="260" y="34" fill="#053C60" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">IPAP (Inhale)</text>
            </svg>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 24: Choosing the Right CPAP Mask */}
      <section data-section="HOME / SECTION 24" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-medium text-[#198AAF] mb-2">24 · Product Knowledge</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-3">Choosing the Right CPAP Mask</h2>
            <p className="text-base text-[#647582]">Compare general mask styles side by side before exploring sizing templates.</p>
          </div>

          <div className="inline-flex p-1 bg-[#F5FAFC] border border-[#E3EBEF] rounded-lg mb-8">
            {(
              [
                { id: 'nasal', label: 'Nasal Masks' },
                { id: 'pillow', label: 'Nasal Pillow' },
                { id: 'full', label: 'Full Face' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMaskTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  maskTab === tab.id ? 'bg-white text-[#053C60] shadow-sm' : 'text-[#647582] hover:text-[#053C60]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border border-[#E3EBEF] rounded-lg p-6 md:p-8 bg-[#F8FBFC]">
            <div className="md:col-span-7">
              <h3 className="text-2xl font-semibold text-[#053C60] mb-3">{maskGuide[maskTab].title}</h3>
              <p className="text-base text-[#647582] leading-relaxed mb-4">{maskGuide[maskTab].summary}</p>
              <p className="text-sm text-[#263746] mb-6">{maskGuide[maskTab].note}</p>
              <button
                type="button"
                onClick={() => navigate({ route: 'products', category: 'cpap-masks' })}
                className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Shop {maskGuide[maskTab].title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="md:col-span-5">
              <MediaFrame src={IMAGES.cpapMask} alt={maskGuide[maskTab].title} className="aspect-[4/3] rounded-md border border-[#E3EBEF]" />
            </div>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 25: CPAP Supplies and Replacement Essentials */}
      <section data-section="HOME / SECTION 25" className="bg-[#F8FBFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#198AAF] mb-2">25 · Product Knowledge</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-2">CPAP Supplies and Replacement Essentials</h2>
            <p className="text-sm text-[#647582]">Always consult your specific manufacturer manual for exact replacement guidance.</p>
          </div>
          <div className="overflow-x-auto bg-white border border-[#E3EBEF] rounded-lg">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E3EBEF] bg-[#F5FAFC] text-[#053C60]">
                  <th className="py-3.5 px-5 font-semibold">Supply Component</th>
                  <th className="py-3.5 px-5 font-semibold">Typical Role</th>
                  <th className="py-3.5 px-5 font-semibold">Inspection Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3EBEF] text-[#647582]">
                <tr><td className="py-3.5 px-5 font-medium text-[#263746]">Mask Cushions / Pillows</td><td className="py-3.5 px-5">Primary facial seal</td><td className="py-3.5 px-5">Replace when worn, cracked, or losing seal [Verify OEM]</td></tr>
                <tr><td className="py-3.5 px-5 font-medium text-[#263746]">Disposable Air Filters</td><td className="py-3.5 px-5">Inlet dust filtration</td><td className="py-3.5 px-5">Inspect periodically for discoloration [Verify OEM]</td></tr>
                <tr><td className="py-3.5 px-5 font-medium text-[#263746]">Tubing & Headgear</td><td className="py-3.5 px-5">Airflow path & stability</td><td className="py-3.5 px-5">Check straps for stretch and hose for pinholes</td></tr>
                <tr><td className="py-3.5 px-5 font-medium text-[#263746]">Water Chamber</td><td className="py-3.5 px-5">Heated humidification</td><td className="py-3.5 px-5">Follow manufacturer distilled water & drying guidance</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 26: Portable Oxygen Concentrator Overview */}
      <section data-section="HOME / SECTION 26" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <MediaFrame src={IMAGES.oxygenConcentrator} alt="Portable oxygen concentrator overview" className="aspect-[4/3] rounded-lg border border-[#E3EBEF]" />
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#198AAF] mb-2">26 · Product Knowledge</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-4">Portable Oxygen Concentrator Overview</h2>
            <p className="text-base text-[#647582] leading-relaxed mb-4">
              Portable oxygen concentrators filter ambient room air to deliver concentrated oxygen on the go using rechargeable battery packs, while stationary home units focus on continuous indoor operation.
            </p>
            <p className="text-sm text-[#647582] mb-5">
              Pulse-dose vs. continuous-flow suitability is determined strictly by your prescribing physician.
            </p>
            <button type="button" onClick={() => navigate({ route: 'products', category: 'oxygen-concentrators' })} className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] cursor-pointer">
              Explore Oxygen Concentrators
            </button>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 27: Sleep Therapy Product Guide */}
      <section data-section="HOME / SECTION 27" className="bg-[#F5FAFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <p className="text-xs font-medium text-[#198AAF] mb-2">27 · Product Guide</p>
            <h2 className="text-3xl font-semibold text-[#053C60]">Sleep Therapy Product Guide</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: 'Step 01', title: 'Review Your Prescription', desc: 'Confirm whether your provider prescribed CPAP, APAP, BiPAP, or supplemental oxygen.' },
              { step: 'Step 02', title: 'Compare Categories', desc: 'Use our structured filters to review device styles, mask fits, and compatible supplies.' },
              { step: 'Step 03', title: 'Verify Details Before Purchase', desc: 'Check manufacturer manuals, return hygiene terms, and shipping timelines.' },
            ].map((item) => (
              <div key={item.step} className="bg-white border border-[#E3EBEF] rounded-lg p-6">
                <p className="text-xs font-medium text-[#039AA2] mb-2">{item.step}</p>
                <h3 className="text-lg font-semibold text-[#053C60] mb-2">{item.title}</h3>
                <p className="text-sm text-[#647582] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
