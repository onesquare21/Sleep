import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useStore } from '../context/StoreContext';

const FIGMA_PAGES = [
  '01 - Brand & Design System',
  '02 - Global Components',
  '03 - Homepage - Desktop (50 Sections)',
  '04 - Homepage - Tablet & Mobile',
  '05 - Product Catalog - Desktop',
  '06 - Product Catalog - Tablet & Mobile',
  '07 - Product Details - Ecommerce',
  '08 - About - Desktop (30 Sections)',
  '09 - About - Tablet & Mobile',
  '10 - Contact Page',
  '11 - Company Policies (4 Pages)',
  '12 - Cart & Checkout',
  '13 - Interactive Prototype',
  '14 - Developer Handoff',
];

export function DesignSystemPage() {
  const { navigate, showToast } = useStore();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyHex = (hex: string) => {
    try {
      navigator.clipboard?.writeText(hex);
    } catch {
      // Clipboard may be unavailable inside some iframes
    }
    setCopiedHex(hex);
    showToast(`Copied ${hex}`);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <div className="bg-white">
      <section className="bg-[#F5FAFC] border-b border-[#E3EBEF] py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#039AA2] mb-2">Developer Handoff & System Tokens</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#053C60] mb-3">Sleep Therapy Hub Design System</h1>
          <p className="text-base text-[#647582] max-w-2xl leading-relaxed">
            Interactive reference documenting the 14-part project architecture, exact official brand colors, typography scale, 8-point spacing tokens, responsive grids, component states, and WooCommerce handoff checklist.
          </p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-16">
        {/* Official Brand Colors */}
        <section>
          <h2 className="text-2xl font-semibold text-[#053C60] mb-6">01. Official Color Palette</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BRAND.colors.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => copyHex(c.hex)}
                className="text-left border border-[#E3EBEF] rounded-lg overflow-hidden bg-white hover:border-[#039AA2] transition-colors cursor-pointer"
              >
                <div className="h-20 w-full border-b border-[#E3EBEF]" style={{ backgroundColor: c.hex }} />
                <div className="p-3.5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-sm font-semibold text-[#053C60]">{c.name}</span>
                    {copiedHex === c.hex ? (
                      <Check className="w-3.5 h-3.5 text-[#039AA2]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#647582]" />
                    )}
                  </div>
                  <p className="text-xs font-mono text-[#198AAF] mb-1.5">{c.hex}</p>
                  <p className="text-xs text-[#647582] leading-snug">{c.role}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Typography & 8-pt Spacing */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 pt-8 border-t border-[#E3EBEF]">
          <div>
            <h2 className="text-2xl font-semibold text-[#053C60] mb-5">02. Typography Scale (DM Sans)</h2>
            <div className="space-y-4 text-[#053C60]">
              <div className="pb-3 border-b border-[#E3EBEF]"><p className="text-4xl font-bold">Display / Hero — 56px</p></div>
              <div className="pb-3 border-b border-[#E3EBEF]"><p className="text-3xl font-semibold">Heading H1 — 44–52px</p></div>
              <div className="pb-3 border-b border-[#E3EBEF]"><p className="text-2xl font-semibold">Heading H2 — 32–40px</p></div>
              <div className="pb-3 border-b border-[#E3EBEF]"><p className="text-lg font-medium">Heading H4 — 20–22px</p></div>
              <div className="pb-3 border-b border-[#E3EBEF]"><p className="text-base text-[#263746]">Body Regular — 16px / 1.6 line-height</p></div>
              <div><p className="text-xs font-mono text-[#647582] tabular-nums">Mono / Tabular Specs — IBM Plex Mono 12px</p></div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-[#053C60] mb-5">03. 8-Point Spacing & Grid Specs</h2>
            <div className="space-y-3">
              {[4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96].map((val) => (
                <div key={val} className="flex items-center gap-4 text-xs">
                  <span className="w-12 font-mono text-[#647582] tabular-nums">{val}px</span>
                  <div className="h-3 rounded bg-[#A6D6EA]" style={{ width: `${Math.min(val * 2.4, 240)}px` }} />
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-[#F5FAFC] border border-[#E3EBEF] rounded-lg text-xs text-[#647582] space-y-1">
              <p><strong className="text-[#053C60]">Desktop:</strong> 1440px frame · 1200px max content · 12 columns · 24px gutters</p>
              <p><strong className="text-[#053C60]">Tablet:</strong> 768px frame · flexible grid · 24px side margins</p>
              <p><strong className="text-[#053C60]">Mobile:</strong> 390px baseline (checked 375px & 430px) · 4 columns · 16px margins</p>
            </div>
          </div>
        </section>

        {/* Button Variants */}
        <section className="pt-8 border-t border-[#E3EBEF]">
          <h2 className="text-2xl font-semibold text-[#053C60] mb-5">04. Reusable Button Variants</h2>
          <div className="flex flex-wrap items-center gap-4 p-6 bg-[#F8FBFC] border border-[#E3EBEF] rounded-lg">
            <button type="button" onClick={() => showToast('Primary Teal button active')} className="px-5 py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] cursor-pointer">
              Primary Teal
            </button>
            <button type="button" onClick={() => showToast('Secondary Navy button active')} className="px-5 py-2.5 text-sm font-medium text-white bg-[#053C60] rounded-md hover:bg-[#042E4B] cursor-pointer">
              Secondary Navy
            </button>
            <button type="button" onClick={() => showToast('Outline button active')} className="px-5 py-2.5 text-sm font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-white cursor-pointer">
              Navy Outline
            </button>
            <button type="button" onClick={() => showToast('Text button active')} className="px-3 py-2 text-sm font-medium text-[#039AA2] hover:text-[#053C60] cursor-pointer">
              Text Action
            </button>
            <button type="button" disabled className="px-5 py-2.5 text-sm font-medium bg-[#E3EBEF] text-[#647582] rounded-md cursor-not-allowed">
              Disabled State
            </button>
          </div>
        </section>

        {/* 14-Page Architecture Map */}
        <section className="pt-8 border-t border-[#E3EBEF]">
          <h2 className="text-2xl font-semibold text-[#053C60] mb-5">05. Project Architecture (14-Page Structure)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FIGMA_PAGES.map((label) => (
              <div key={label} className="p-4 bg-[#F5FAFC] border border-[#E3EBEF] rounded-md text-sm font-medium text-[#053C60]">
                {label}
              </div>
            ))}
          </div>
        </section>

        {/* Quick Navigation */}
        <section className="pt-8 border-t border-[#E3EBEF]">
          <h2 className="text-2xl font-semibold text-[#053C60] mb-4">06. Interactive Page Links</h2>
          <div className="flex flex-wrap gap-2.5">
            {(
              [
                ['home', 'Homepage (50 Sections)'],
                ['products', 'Product Catalog'],
                ['about', 'About (30 Sections)'],
                ['contact', 'Contact Page'],
                ['privacy', 'Privacy Policy'],
                ['terms', 'Terms & Conditions'],
                ['shipping', 'Shipping Policy'],
                ['returns', 'Return & Refund Policy'],
                ['cart', 'Cart Page'],
                ['checkout', 'Checkout Preview'],
                ['account', 'My Account'],
              ] as const
            ).map(([route, label]) => (
              <button
                key={route}
                type="button"
                onClick={() => navigate(route)}
                className="px-4 py-2 text-xs font-medium text-[#053C60] bg-white border border-[#E3EBEF] rounded-md hover:border-[#039AA2] hover:text-[#039AA2] cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
