import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const { navigate } = useStore();

  const footerLink = 'text-sm text-[#DCE9F1] hover:text-white transition-colors text-left cursor-pointer';

  return (
    <footer className="bg-[#053C60] text-white border-t border-[#0A4D78]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-block bg-white rounded-lg p-3 cursor-pointer"
              aria-label="Sleep Therapy Hub Home"
            >
              <img
                src={BRAND.logoUrl}
                alt="Sleep Therapy Hub — Better Sleep • Healthier Living"
                className="h-14 w-auto object-contain"
              />
            </button>
            <p className="text-sm font-medium text-[#A6D6EA]">{BRAND.tagline}</p>
            <p className="text-sm text-[#DCE9F1] leading-relaxed max-w-xs">
              A U.S.-focused online destination for CPAP machines, masks, supplies, portable oxygen concentrators, and sleep improvement essentials.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              <li>
                <button type="button" onClick={() => navigate('home')} className={footerLink}>
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('products')} className={footerLink}>
                  Products
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('about')} className={footerLink}>
                  About
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('contact')} className={footerLink}>
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ route: 'account', accountTab: 'signin' })}
                  className={footerLink}
                >
                  My Account
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('design-system')}
                  className="text-sm text-[#A6D6EA] hover:text-white transition-colors text-left cursor-pointer"
                >
                  Design System & Handoff
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Shop Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Shop Categories</h3>
            <ul className="space-y-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => navigate({ route: 'products', category: cat.slug })}
                    className={footerLink}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company Policies */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Company Policies</h3>
            <ul className="space-y-2.5">
              <li>
                <button type="button" onClick={() => navigate('privacy')} className={footerLink}>
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('terms')} className={footerLink}>
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('shipping')} className={footerLink}>
                  Shipping Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('returns')} className={footerLink}>
                  Return & Refund Policy
                </button>
              </li>
            </ul>
            <div className="mt-6 pt-4 border-t border-white/15 space-y-1.5 text-xs text-[#C7DCE8]">
              <p>Email: {BRAND.placeholders.email}</p>
              <p>Phone: {BRAND.placeholders.phone}</p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#C7DCE8]">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved. Market: United States (USD).
          </p>
          <p>
            Payment Gateway Placeholders: Stripe · PayPal · Authorize.Net (Activation pending verification)
          </p>
        </div>
      </div>
    </footer>
  );
}
