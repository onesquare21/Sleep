import { ArrowRight } from 'lucide-react';
import { BRAND, IMAGES } from '../data/brand';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MediaFrame } from '../components/ui/MediaFrame';
import { Accordion } from '../components/ui/Accordion';

export function AboutPage() {
  const { navigate } = useStore();

  const valuesSections = [
    { num: '21', title: 'Quality-Focused Product Selection', text: 'Structured catalog slots reserved for recognized sleep therapy and respiratory categories with verified documentation.' },
    { num: '22', title: 'Transparency and Trust', text: 'Clear placeholders instead of fabricated pricing, certifications, reviews, or unverified claims.' },
    { num: '23', title: 'Customer-First Thinking', text: 'Simple navigation, readable type scale, and responsive layouts built around everyday usability.' },
    { num: '24', title: 'Responsible Product Information', text: 'Educational overviews framed neutrally without individualized medical advice or unsupported promises.' },
    { num: '25', title: 'Continuous Improvement', text: 'Scalable design tokens and modular components ready to evolve alongside verified catalog growth.' },
  ];

  return (
    <div id="about-30-sections">
      {/* ABOUT / SECTION 01: Premium About Hero */}
      <section data-section="ABOUT / SECTION 01" className="bg-white border-b border-[#E3EBEF] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#039AA2] mb-3">01 · About {BRAND.name}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#053C60] leading-tight mb-4">
              {BRAND.tagline}
            </h1>
            <p className="text-base md:text-lg text-[#647582] leading-relaxed max-w-xl">
              An editorial introduction to Sleep Therapy Hub—a modern U.S. ecommerce concept dedicated to clear, trustworthy sleep therapy and respiratory care shopping.
            </p>
          </div>
          <div className="lg:col-span-6">
            <MediaFrame src={IMAGES.heroBedroom} alt="Calm bedroom illustrating Sleep Therapy Hub mission" className="aspect-[16/10] rounded-xl border border-[#E3EBEF]" />
          </div>
        </div>
      </section>

      {/* ABOUT / SECTION 02: Meet Sleep Therapy Hub */}
      <section data-section="ABOUT / SECTION 02" className="bg-[#F5FAFC] py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">02 · Meet Sleep Therapy Hub</p>
          <h2 className="text-3xl font-semibold text-[#053C60] mb-3">Designed for clarity in home healthcare retail.</h2>
          <p className="text-base text-[#647582] leading-relaxed">
            Built for customers across the United States, Sleep Therapy Hub organizes essential sleep equipment, masks, replacement supplies, and oxygen concentrators into a clean storefront free from cluttered banners.
          </p>
        </div>
      </section>

      {/* ABOUT / SECTION 03: Our Brand Story */}
      <section data-section="ABOUT / SECTION 03" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <MediaFrame src={IMAGES.travelSleep} alt="Travel sleep kit editorial image" className="aspect-[4/3] rounded-lg border border-[#E3EBEF]" />
          </div>
          <div className="md:col-span-7">
            <p className="text-xs font-medium text-[#647582] mb-2">03 · Our Brand Story</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-3">Replacing confusion with calm navigation.</h2>
            <p className="text-base text-[#647582] leading-relaxed">
              [Editable Placeholder: Insert verified founding story, team background, and launch timeline here once confirmed by company leadership. No unverified dates or milestones are fabricated in this design.]
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT / SECTION 04: What We Do */}
      <section data-section="ABOUT / SECTION 04" className="bg-[#F8FBFC] py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">04 · What We Do</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-3">Curated online access to sleep & respiratory categories.</h2>
          <p className="text-base text-[#647582] max-w-3xl leading-relaxed">
            We present structured product catalogs spanning CPAP/APAP/BiPAP devices, mask styles, daily maintenance supplies, dedicated oxygen concentrators, and complementary sleep essentials.
          </p>
        </div>
      </section>

      {/* ABOUT / SECTION 05: Our Approach to Sleep Therapy Products */}
      <section data-section="ABOUT / SECTION 05" className="bg-white py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs font-medium text-[#647582] mb-2">05 · Our Approach</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-3">Our Approach to Sleep Therapy Products</h2>
            <p className="text-sm md:text-base text-[#647582] leading-relaxed">
              Every listing is structured around practical facts shoppers need: clear category placement, prescription notices where required, included components, compatibility reminders, and direct manufacturer manual slots.
            </p>
          </div>
          <div className="p-6 bg-[#F5FAFC] border border-[#E3EBEF] rounded-lg">
            <img src={BRAND.logoUrl} alt="Sleep Therapy Hub official emblem" className="h-24 w-auto mx-auto object-contain" />
          </div>
        </div>
      </section>

      {/* ABOUT / SECTION 06: Our Mission */}
      <section data-section="ABOUT / SECTION 06" className="bg-[#053C60] text-white py-16">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#A6D6EA] mb-2">06 · Our Mission</p>
          <h2 className="text-3xl font-semibold leading-snug">
            Make exploring sleep therapy equipment clear, respectful, and straightforward for households across the United States.
          </h2>
        </div>
      </section>

      {/* ABOUT / SECTION 07: Our Vision */}
      <section data-section="ABOUT / SECTION 07" className="bg-[#F5FAFC] py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">07 · Our Vision</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-2">A trusted standard for online respiratory shopping.</h2>
          <p className="text-base text-[#647582] leading-relaxed">
            Calm design paired with transparent product documentation—supporting customers alongside their licensed healthcare providers.
          </p>
        </div>
      </section>

      {/* ABOUT / SECTION 08: Our Purpose */}
      <section data-section="ABOUT / SECTION 08" className="bg-white py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">08 · Our Purpose</p>
          <h2 className="text-2xl font-semibold text-[#053C60] mb-2">Helping everyday shoppers navigate complex equipment options.</h2>
          <p className="text-sm md:text-base text-[#647582] leading-relaxed">
            We organize terminology, mask silhouettes, and supply categories clearly so visitors can compare options without visual clutter.
          </p>
        </div>
      </section>

      {/* ABOUT / SECTION 09: Our Commitment to Customers */}
      <section data-section="ABOUT / SECTION 09" className="bg-[#F8FBFC] py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">09 · Our Commitment</p>
          <h2 className="text-2xl font-semibold text-[#053C60] mb-2">Plain-language American English on every page.</h2>
          <p className="text-sm md:text-base text-[#647582] leading-relaxed">
            From product cards to return policies, descriptions prioritize clarity and honesty over marketing exaggeration.
          </p>
        </div>
      </section>

      {/* ABOUT / SECTION 10: The Values Behind Our Brand */}
      <section data-section="ABOUT / SECTION 10" className="bg-white py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">10 · Brand Values Overview</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-6">The Values Behind Our Brand</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {['Clarity First', 'Honest Information', 'Thoughtful Accessibility'].map((v) => (
              <div key={v} className="pt-4 border-t border-[#E3EBEF]">
                <h3 className="text-base font-semibold text-[#053C60]">{v}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / SECTIONS 11–15: Product & Industry Focus */}
      {CATEGORIES.map((cat, idx) => (
        <section
          key={cat.slug}
          data-section={`ABOUT / SECTION ${11 + idx}`}
          className={`${idx % 2 === 0 ? 'bg-[#F5FAFC]' : 'bg-white'} py-14 border-b border-[#E3EBEF]`}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className={`md:col-span-5 ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
              <MediaFrame src={cat.image} alt={cat.name} className="aspect-[4/3] rounded-lg border border-[#E3EBEF]" />
            </div>
            <div className={`md:col-span-7 ${idx % 2 === 1 ? 'md:order-1' : ''}`}>
              <p className="text-xs font-medium text-[#198AAF] mb-2">
                {11 + idx} · Product Focus
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-3">{cat.name}</h2>
              <p className="text-base text-[#647582] leading-relaxed mb-5">{cat.intro}</p>
              <button
                type="button"
                onClick={() => navigate({ route: 'products', category: cat.slug })}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#039AA2] hover:text-[#053C60] cursor-pointer"
              >
                <span>Explore {cat.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      ))}

      {/* ABOUT / SECTIONS 16–20: Customer Experience */}
      {[
        { n: '16', title: 'A Simple Shopping Experience', text: 'Clean mega menus, instant search suggestions, and distraction-free product cards help shoppers move effortlessly from discovery to review.' },
        { n: '17', title: 'Product Information and Transparency', text: 'Specifications, pricing slots, availability labels, and warranty summaries remain clearly marked until verified against live vendor feeds.' },
        { n: '18', title: 'Helping Customers Explore Products', text: 'Educational comparison guides introduce CPAP, APAP, BiPAP, mask styles, and portable oxygen concentrators in plain language.' },
        { n: '19', title: 'Customer Support Philosophy', text: 'Direct inquiry routes for product questions and order assistance replace buried contact details and confusing support loops.' },
        { n: '20', title: 'Our Commitment to Clear Communication', text: 'Policy pages—Privacy, Terms, Shipping, and Returns—share consistent readable typography with internal table-of-contents navigation.' },
      ].map((item, i) => (
        <section
          key={item.n}
          data-section={`ABOUT / SECTION ${item.n}`}
          className={`${i % 2 === 0 ? 'bg-white' : 'bg-[#F8FBFC]'} py-12 border-b border-[#E3EBEF]`}
        >
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
            <p className="md:col-span-3 text-xs font-medium text-[#039AA2]">{item.n} · Customer Experience</p>
            <div className="md:col-span-9">
              <h2 className="text-xl md:text-2xl font-semibold text-[#053C60] mb-2">{item.title}</h2>
              <p className="text-sm md:text-base text-[#647582] leading-relaxed">{item.text}</p>
            </div>
          </div>
        </section>
      ))}

      {/* ABOUT / SECTIONS 21–25: Brand Values */}
      {valuesSections.map((v, i) => (
        <section
          key={v.num}
          data-section={`ABOUT / SECTION ${v.num}`}
          className={`${i % 2 === 0 ? 'bg-[#F5FAFC]' : 'bg-white'} py-12 border-b border-[#E3EBEF]`}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#647582] mb-1.5">{v.num} · Brand Value</p>
              <h2 className="text-xl md:text-2xl font-semibold text-[#053C60] mb-2">{v.title}</h2>
              <p className="text-sm md:text-base text-[#647582] leading-relaxed">{v.text}</p>
            </div>
            <span className="text-3xl font-semibold text-[#A6D6EA] tabular-nums shrink-0">{v.num}</span>
          </div>
        </section>
      ))}

      {/* ABOUT / SECTION 26: Why Explore Sleep Therapy Hub? */}
      <section data-section="ABOUT / SECTION 26" className="bg-white py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">26 · Brand Closing</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-2">Why Explore Sleep Therapy Hub?</h2>
          <p className="text-base text-[#647582] leading-relaxed">
            Whether comparing your first APAP system, browsing mask styles, restocking filters, or reviewing dedicated oxygen concentrator options, everything is laid out clearly on one consistent interface.
          </p>
        </div>
      </section>

      {/* ABOUT / SECTION 27: Our Promise to Customers */}
      <section data-section="ABOUT / SECTION 27" className="bg-[#F5FAFC] py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">27 · Our Promise</p>
          <h2 className="text-2xl font-semibold text-[#053C60] mb-2">Our Promise to Customers</h2>
          <p className="text-base text-[#647582] leading-relaxed">
            No hidden disclaimers, no fake countdown banners, and no invented healthcare certifications—only clear product presentation built to support informed decisions.
          </p>
        </div>
      </section>

      {/* ABOUT / SECTION 28: Frequently Asked Questions About Our Company */}
      <section data-section="ABOUT / SECTION 28" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">28 · Company FAQ</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-6">Frequently Asked Questions About Our Company</h2>
          <Accordion
            items={[
              { id: 'about-1', question: 'Where does Sleep Therapy Hub operate?', answer: 'The storefront is designed specifically for customers in the United States of America using USD currency. Confirmed office and fulfillment addresses will replace placeholders before launch.' },
              { id: 'about-2', question: 'Does this website provide medical advice?', answer: 'No. Educational sections introduce general product categories only and never replace guidance from a licensed physician or sleep specialist.' },
              { id: 'about-3', question: 'Are company contact details final?', answer: 'Placeholder email, phone, address, and business hours fields are clearly labeled and ready to be populated with confirmed operational information.' },
            ]}
          />
        </div>
      </section>

      {/* ABOUT / SECTION 29: Explore Our Product Collections */}
      <section data-section="ABOUT / SECTION 29" className="bg-[#F8FBFC] py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">29 · Collections</p>
          <h2 className="text-2xl font-semibold text-[#053C60] mb-6">Explore Our Product Collections</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => navigate({ route: 'products', category: c.slug })}
                className="p-4 bg-white border border-[#E3EBEF] rounded-lg text-left hover:border-[#039AA2] transition-colors cursor-pointer"
              >
                <span className="text-sm font-semibold text-[#053C60] block">{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / SECTION 30: Final Contact and Shopping CTA */}
      <section data-section="ABOUT / SECTION 30" className="bg-[#053C60] text-white py-20">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-medium text-[#A6D6EA] mb-2">30 · Next Step</p>
          <h2 className="text-3xl font-bold mb-4">Explore the catalog or reach out to our team.</h2>
          <p className="text-base text-[#DCE9F1] mb-8">
            Browse all five product categories or visit our Contact page for inquiries and support placeholders.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={() => navigate('products')} className="px-6 py-3 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] cursor-pointer">
              Shop Products
            </button>
            <button type="button" onClick={() => navigate('contact')} className="px-6 py-3 text-sm font-medium text-white border border-white/60 rounded-md hover:bg-white/10 cursor-pointer">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
