import { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, Shield, Search, HelpCircle } from 'lucide-react';
import { BRAND, IMAGES } from '../../data/brand';
import { CATEGORIES } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { Accordion } from '../../components/ui/Accordion';
import { MediaFrame } from '../../components/ui/MediaFrame';

export function HomeSectionsPart3() {
  const { navigate, showToast } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned || !cleaned.includes('@') || !cleaned.includes('.')) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterDone(true);
    showToast('Newsletter preference recorded in preview.');
  };

  return (
    <>
      {/* HOME / SECTION 28: Easy Product Discovery */}
      <section data-section="HOME / SECTION 28" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#647582] mb-2">28 · Shopping Experience</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-3">Easy Product Discovery</h2>
            <p className="text-base text-[#647582] leading-relaxed">
              Clear category hierarchies, live search suggestions, and side-by-side specification tables cut down browsing friction across desktop, tablet, and mobile devices.
            </p>
          </div>
          <div className="lg:col-span-6 flex items-center gap-4 p-6 bg-[#F5FAFC] border border-[#E3EBEF] rounded-lg">
            <Search className="w-6 h-6 text-[#039AA2] shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#053C60]">Structured Catalog Search</p>
              <p className="text-xs text-[#647582] mt-1">Filter immediately by CPAP machines, masks, supplies, oxygen concentrators, or sleep essentials.</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 29: Product Selection Support */}
      <section data-section="HOME / SECTION 29" className="bg-[#F8FBFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs font-medium text-[#647582] mb-2">29 · Shopping Experience</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-3">Product Selection Support</h2>
            <p className="text-sm md:text-base text-[#647582] leading-relaxed">
              Product detail pages clearly separate manufacturer specs, compatibility notes, included contents, and prescription requirements so customers can ask informed questions before purchasing.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {['Compatibility Notes', 'Included Checklist', 'OEM Documentation', 'Rx Disclosures'].map((label) => (
              <div key={label} className="p-4 bg-white border border-[#E3EBEF] rounded-md text-sm font-medium text-[#053C60]">
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 30: Shopping Experience Overview */}
      <section data-section="HOME / SECTION 30" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">30 · Shopping Experience</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-8">From browsing to checkout preview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {['01. Discover Category', '02. Review Specs & Rx', '03. Manage Cart Drawer', '04. Checkout Summary'].map((s) => (
              <div key={s} className="pt-4 border-t border-[#E3EBEF]">
                <h3 className="text-sm font-semibold text-[#053C60]">{s}</h3>
                <p className="text-xs text-[#647582] mt-1.5 leading-relaxed">Designed for responsive clarity across 1440px, 768px, and 390px viewports.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 31: Secure Shopping Information */}
      <section data-section="HOME / SECTION 31" className="bg-[#F5FAFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center gap-6">
          <Shield className="w-8 h-8 text-[#039AA2] shrink-0" strokeWidth={1.6} />
          <div className="flex-1">
            <p className="text-xs font-medium text-[#647582] mb-1">31 · Secure Shopping Information</p>
            <h2 className="text-2xl font-semibold text-[#053C60] mb-2">Honest privacy and payment readiness</h2>
            <p className="text-sm text-[#647582] leading-relaxed max-w-3xl">
              No payment gateway is represented as live in this design preview. Visual placeholders for Stripe, PayPal, and Authorize.Net demonstrate future checkout architecture until verified and activated. We make no unverified HIPAA or certification claims.
            </p>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 32: Customer Support Introduction */}
      <section data-section="HOME / SECTION 32" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8">
            <p className="text-xs font-medium text-[#647582] mb-2">32 · Customer Support Introduction</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-3">Clear pathways when you have a question.</h2>
            <p className="text-base text-[#647582] leading-relaxed">
              Whether you need help verifying an order status, locating a policy, or preparing a product inquiry, our Contact page keeps communication organized with structured forms and editable business contact placeholders.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <button type="button" onClick={() => navigate('contact')} className="px-5 py-2.5 text-sm font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-[#F5FAFC] cursor-pointer">
              Visit Contact Page
            </button>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 33: Frequently Asked Shopping Questions */}
      <section data-section="HOME / SECTION 33" className="bg-[#F8FBFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">33 · Shopping Questions</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-6">Frequently Asked Shopping Questions</h2>
          <Accordion
            items={[
              { id: 'shop-1', question: 'Do all products require a prescription?', answer: 'No. Replacement filters, tubing, cleaning accessories, and general sleep comfort items generally do not require a prescription. CPAP/APAP/BiPAP machines, select mask kits, and oxygen concentrators require a valid U.S. prescription.' },
              { id: 'shop-2', question: 'Why are prices shown as placeholders?', answer: 'To maintain accuracy and avoid inventing unverified pricing or stock figures, placeholder labels are shown until connected to verified WooCommerce catalog data.' },
              { id: 'shop-3', question: 'Can I return an opened mask or machine?', answer: 'For health and hygiene compliance, unsealed masks and used respiratory equipment are commonly restricted from standard returns. See our Return & Refund Policy page for details.' },
            ]}
          />
        </div>
      </section>

      {/* HOME / SECTION 34: Why Shop with Sleep Therapy Hub? */}
      <section data-section="HOME / SECTION 34" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">34 · Trust Principles</p>
          <h2 className="text-3xl font-semibold text-[#053C60] mb-8">Why Shop with Sleep Therapy Hub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Clean U.S. Retail Structure', desc: 'Built specifically around American shoppers with USD formatting and U.S. state checkout selectors.' },
              { title: 'No Fabricated Claims', desc: 'Free from invented seals, fake awards, unverified endorsements, or synthetic customer ratings.' },
              { title: 'Accessible Across Devices', desc: 'Readable typography, strong contrast ratios, keyboard focus outlines, and touch-friendly controls.' },
            ].map((c) => (
              <div key={c.title} className="p-6 bg-[#F5FAFC] border border-[#E3EBEF] rounded-lg">
                <h3 className="text-base font-semibold text-[#053C60] mb-2">{c.title}</h3>
                <p className="text-sm text-[#647582] leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 35: The Importance of Sleep Quality */}
      <section data-section="HOME / SECTION 35" className="bg-[#F5FAFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#198AAF] mb-2">35 · Sleep & Lifestyle</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-3">The Importance of Sleep Quality</h2>
            <p className="text-base text-[#647582] leading-relaxed">
              Consistent, restorative sleep supports everyday energy and comfort. Pairing a calm evening routine with properly fitted equipment helps many adults stay consistent over time.
            </p>
          </div>
          <div className="lg:col-span-6">
            <MediaFrame src={IMAGES.heroBedroom} alt="Peaceful bedroom environment supporting sleep quality" className="aspect-[16/10] rounded-lg border border-[#E3EBEF]" />
          </div>
        </div>
      </section>

      {/* HOME / SECTION 36: Building a Comfortable Sleep Environment */}
      <section data-section="HOME / SECTION 36" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#198AAF] mb-2">36 · Sleep & Lifestyle</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-8">Building a Comfortable Sleep Environment</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { n: '01', title: 'Cool & Quiet Bedroom', desc: 'Minimize distracting ambient light and position your machine on a stable, level nightstand.' },
              { n: '02', title: 'Tidy Tubing Placement', desc: 'Keep airflow hose gently routed so it does not tug against pillows during movement.' },
              { n: '03', title: 'Supportive Bedding', desc: 'Explore contoured pillows that provide comfortable clearance for mask headgear.' },
            ].map((item) => (
              <div key={item.n} className="pt-4 border-t border-[#E3EBEF]">
                <span className="text-xs font-mono text-[#039AA2]">{item.n}</span>
                <h3 className="text-base font-semibold text-[#053C60] mt-2 mb-1.5">{item.title}</h3>
                <p className="text-sm text-[#647582] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 37: Sleep Therapy Essentials */}
      <section data-section="HOME / SECTION 37" className="bg-[#F8FBFC] py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
          <div>
            <p className="text-xs font-medium text-[#198AAF] mb-1.5">37 · Sleep & Lifestyle</p>
            <h2 className="text-2xl font-semibold text-[#053C60]">Sleep Therapy Essentials</h2>
            <p className="text-sm text-[#647582] mt-1">Simple checklists for cushions, filters, water chambers, and travel pouches.</p>
          </div>
          <button type="button" onClick={() => navigate({ route: 'products', category: 'cpap-supplies' })} className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] inline-flex items-center gap-1.5 cursor-pointer">
            <span>View essentials</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* HOME / SECTION 38: Travel and Sleep Therapy */}
      <section data-section="HOME / SECTION 38" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <MediaFrame src={IMAGES.travelSleep} alt="Travel sleep therapy kit packed beside carry case" className="aspect-[16/10] rounded-lg border border-[#E3EBEF]" />
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#198AAF] mb-2">38 · Sleep & Lifestyle</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-3">Travel and Sleep Therapy</h2>
            <p className="text-base text-[#647582] leading-relaxed mb-4">
              Before flying, verify airline documentation for medical devices and battery watt-hour limits directly with your carrier and manufacturer.
            </p>
            <button type="button" onClick={() => navigate({ route: 'products', category: 'cpap-supplies', subcategory: 'power-and-charging' })} className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] cursor-pointer">
              Explore power & travel accessories
            </button>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 39: CPAP Comfort and Accessories */}
      <section data-section="HOME / SECTION 39" className="bg-[#F5FAFC] py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#198AAF] mb-2">39 · Sleep & Lifestyle</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-3">CPAP Comfort and Accessories</h2>
          <p className="text-base text-[#647582] max-w-3xl leading-relaxed">
            Small adjustments—such as checking cushion fit, using clean headgear straps, or keeping spare filters on hand—can make daily equipment routines smoother.
          </p>
        </div>
      </section>

      {/* HOME / SECTION 40: Maintaining Sleep Therapy Equipment */}
      <section data-section="HOME / SECTION 40" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#198AAF] mb-2">40 · Equipment Care</p>
            <h2 className="text-3xl font-semibold text-[#053C60] mb-3">Maintaining Sleep Therapy Equipment</h2>
            <p className="text-base text-[#647582] leading-relaxed mb-4">
              Follow the cleaning guidance supplied by your device manufacturer. Mild soap, warm water, and thorough air-drying are commonly recommended over unapproved harsh sanitizers.
            </p>
            <button type="button" onClick={() => navigate({ route: 'products', category: 'cpap-supplies', subcategory: 'cleaning' })} className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] cursor-pointer">
              Browse cleaning supplies
            </button>
          </div>
          <div className="lg:col-span-6">
            <MediaFrame src={IMAGES.cpapSupplies} alt="Clean tubing, filters, and maintenance kit" className="aspect-[4/3] rounded-lg border border-[#E3EBEF]" />
          </div>
        </div>
      </section>

      {/* HOME / SECTION 41: Helpful Sleep Resources */}
      <section data-section="HOME / SECTION 41" className="bg-[#F8FBFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#198AAF] mb-2">41 · Helpful Resources</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-8">Helpful Sleep Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Prescription Verification Guide', route: 'terms' as const, desc: 'Understand when U.S. prescription confirmation applies.' },
              { title: 'Shipping & Handling Overview', route: 'shipping' as const, desc: 'Review editable destination, tracking, and processing placeholders.' },
              { title: 'Return & Hygiene Guidelines', route: 'returns' as const, desc: 'Review medical device and mask return eligibility terms.' },
            ].map((r) => (
              <button
                key={r.title}
                type="button"
                onClick={() => navigate(r.route)}
                className="p-6 bg-white border border-[#E3EBEF] rounded-lg text-left hover:border-[#039AA2] transition-colors cursor-pointer"
              >
                <h3 className="text-base font-semibold text-[#053C60] mb-2">{r.title}</h3>
                <p className="text-sm text-[#647582] mb-3">{r.desc}</p>
                <span className="text-xs font-medium text-[#039AA2]">Read policy</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 42: Frequently Asked Questions */}
      <section data-section="HOME / SECTION 42" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">42 · Customer Engagement</p>
          <h2 className="text-3xl font-semibold text-[#053C60] mb-6">Frequently Asked Questions</h2>
          <Accordion
            items={[
              { id: 'faq-1', question: 'Where do I find oxygen concentrators?', answer: 'Oxygen concentrators have their own dedicated primary category in the top navigation mega menu, catalog tabs, homepage showcase, and footer.' },
              { id: 'faq-2', question: 'How is the ResMed AirSense 11 or Inogen One G5 displayed?', answer: 'Both are provided as structured Product Detail Page templates featuring tabs for specs, compatibility, included contents, and documentation.' },
              { id: 'faq-3', question: 'Does this prototype process live credit cards?', answer: 'No. Checkout clearly indicates that Stripe, PayPal, and Authorize.Net are visual integration placeholders only. No payment is charged.' },
            ]}
          />
        </div>
      </section>

      {/* HOME / SECTION 43: Product Support CTA */}
      <section data-section="HOME / SECTION 43" className="bg-[#F5FAFC] py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <HelpCircle className="w-6 h-6 text-[#039AA2] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-[#647582] mb-1">43 · Product Support CTA</p>
              <h2 className="text-2xl font-semibold text-[#053C60]">Have a question about a product category?</h2>
            </div>
          </div>
          <button type="button" onClick={() => navigate('contact')} className="px-5 py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] whitespace-nowrap cursor-pointer">
            Submit Inquiry
          </button>
        </div>
      </section>

      {/* HOME / SECTION 44: Newsletter Subscription */}
      <section data-section="HOME / SECTION 44" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[700px] mx-auto px-4 sm:px-6 text-center">
          <Mail className="w-6 h-6 text-[#039AA2] mx-auto mb-3" />
          <p className="text-xs font-medium text-[#647582] mb-1.5">44 · Newsletter Subscription</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-2">Stay informed on catalog updates</h2>
          <p className="text-sm text-[#647582] mb-6">
            Receive educational guides and store announcements once launched. Preview form validates locally.
          </p>

          {newsletterDone ? (
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#039AA2] bg-[#F5FAFC] border border-[#E3EBEF] px-5 py-3 rounded-md">
              <CheckCircle2 className="w-4 h-4" />
              <span>Thanks — your email was validated locally (no external email sent).</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" noValidate>
              <label htmlFor="home-newsletter" className="sr-only">Email address</label>
              <input
                id="home-newsletter"
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterError) setNewsletterError('');
                }}
                placeholder="you@example.com"
                className="flex-1 px-4 py-2.5 text-sm border border-[#E3EBEF] rounded-md text-[#263746] focus:border-[#039AA2] focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] whitespace-nowrap cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
          {newsletterError && <p className="mt-2 text-xs text-[#9A2C2C]">{newsletterError}</p>}
        </div>
      </section>

      {/* HOME / SECTION 45: Contact and Assistance Section */}
      <section data-section="HOME / SECTION 45" className="bg-[#F8FBFC] py-14 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <p className="text-xs font-medium text-[#647582] mb-1">45 · Contact & Assistance</p>
            <h2 className="text-2xl font-semibold text-[#053C60]">Editable Contact Details</h2>
          </div>
          <div className="p-5 bg-white border border-[#E3EBEF] rounded-lg">
            <p className="text-xs text-[#647582] mb-1">Email Placeholder</p>
            <p className="text-sm font-medium text-[#053C60] break-all">{BRAND.placeholders.email}</p>
          </div>
          <div className="p-5 bg-white border border-[#E3EBEF] rounded-lg">
            <p className="text-xs text-[#647582] mb-1">Phone & Hours Placeholder</p>
            <p className="text-sm font-medium text-[#053C60]">{BRAND.placeholders.phone}</p>
            <p className="text-xs text-[#647582] mt-1">{BRAND.placeholders.hours}</p>
          </div>
        </div>
      </section>

      {/* HOME / SECTION 46: Customer Experience Highlights (neutral, no fake testimonials) */}
      <section data-section="HOME / SECTION 46" className="bg-white py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">46 · Customer Experience Highlights</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-3">Focused on transparency over hype</h2>
          <p className="text-sm text-[#647582] max-w-2xl mb-8">
            Because no verified customer reviews are connected to this design preview, this section highlights brand service standards rather than fabricated testimonials.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Clear Product Specifications', desc: 'Uniform spec tables structured for rapid comparison.' },
              { title: 'Accessible Layout Hierarchy', desc: 'Consistent 8-point spacing and calm clinical typography.' },
              { title: 'Straightforward Policies', desc: 'Privacy, Terms, Shipping, and Returns linked across every page.' },
            ].map((h) => (
              <div key={h.title} className="pt-4 border-t border-[#E3EBEF]">
                <h3 className="text-base font-semibold text-[#053C60] mb-1.5">{h.title}</h3>
                <p className="text-sm text-[#647582]">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 47: Explore Our Product Collections */}
      <section data-section="HOME / SECTION 47" className="bg-[#F5FAFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#647582] mb-2">47 · Product Collections</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-8">Explore Our Five Product Collections</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => navigate({ route: 'products', category: c.slug })}
                className="p-5 bg-white border border-[#E3EBEF] rounded-lg text-left hover:border-[#039AA2] transition-colors cursor-pointer"
              >
                <p className="text-sm font-semibold text-[#053C60] mb-1">{c.name}</p>
                <p className="text-xs text-[#647582]">{c.subcategories.length} subcategories</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* HOME / SECTION 48: Premium Shopping CTA Banner */}
      <section data-section="HOME / SECTION 48" className="bg-[#053C60] text-white py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#A6D6EA] mb-2">48 · Premium Shopping Banner</p>
            <h2 className="text-3xl font-semibold">Organized care for every stage of sleep therapy.</h2>
          </div>
          <button type="button" onClick={() => navigate('products')} className="px-6 py-3 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] whitespace-nowrap cursor-pointer">
            Browse Catalog
          </button>
        </div>
      </section>

      {/* HOME / SECTION 49: Brand Promise and Customer Commitment */}
      <section data-section="HOME / SECTION 49" className="bg-[#F8FBFC] py-16 border-b border-[#E3EBEF]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-medium text-[#647582] mb-2">49 · Brand Promise</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#053C60] mb-3">
            Committed to clarity, respect, and responsible product presentation.
          </h2>
          <p className="text-base text-[#647582] leading-relaxed">
            Sleep Therapy Hub exists to make finding reliable sleep therapy equipment and respiratory supplies calm, transparent, and easy to navigate for U.S. households.
          </p>
        </div>
      </section>

      {/* HOME / SECTION 50: Final Homepage CTA */}
      <section data-section="HOME / SECTION 50" className="bg-white py-20">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-medium text-[#039AA2] mb-2">50 · {BRAND.tagline}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#053C60] mb-4">
            Start exploring Sleep Therapy Hub today.
          </h2>
          <p className="text-base text-[#647582] mb-8 max-w-xl mx-auto">
            Browse all five product categories or reach out through our contact form with any catalog inquiry.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('products')}
              className="px-7 py-3 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] transition-colors cursor-pointer"
            >
              Shop Now
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="px-7 py-3 text-sm font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-[#F5FAFC] transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
