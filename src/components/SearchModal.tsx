import { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MediaFrame } from './ui/MediaFrame';

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    if (isSearchOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.brand.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.shortDescription.toLowerCase().includes(trimmed)
      ).slice(0, 6)
    : PRODUCTS.slice(0, 4);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ route: 'products', search: query.trim() || undefined });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Sleep Therapy Hub"
    >
      <button
        type="button"
        onClick={() => setIsSearchOpen(false)}
        className="fixed inset-0 bg-[#053C60]/40 backdrop-blur-[1px] cursor-pointer"
        aria-label="Close search"
      />

      <div className="relative z-10 w-full max-w-2xl bg-white border border-[#E3EBEF] rounded-xl shadow-[0_24px_64px_rgba(5,60,96,0.18)] overflow-hidden">
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 px-5 py-4 border-b border-[#E3EBEF]">
          <Search className="w-5 h-5 text-[#647582] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search CPAP machines, masks, supplies, or oxygen concentrators..."
            className="flex-1 text-base text-[#263746] placeholder:text-[#647582]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search dialog"
            className="w-9 h-9 flex items-center justify-center rounded-md text-[#647582] hover:bg-[#F5FAFC] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        <div className="p-5 max-h-[65vh] overflow-y-auto space-y-6">
          <div>
            <p className="text-xs font-medium text-[#647582] mb-3">
              {trimmed ? `Matching suggestions (${matches.length})` : 'Popular catalog templates'}
            </p>
            {matches.length === 0 ? (
              <p className="text-sm text-[#647582] py-4">
                No products matched “{query}”. Try searching for CPAP, Mask, ResMed, Inogen, or Oxygen.
              </p>
            ) : (
              <div className="divide-y divide-[#E3EBEF]">
                {matches.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => navigate({ route: 'product-detail', productSlug: p.slug })}
                    className="w-full py-3 flex items-center gap-4 text-left hover:bg-[#F8FBFC] rounded-md px-2 transition-colors cursor-pointer"
                  >
                    <MediaFrame src={p.image} alt={p.name} className="w-14 h-12 rounded border border-[#E3EBEF] shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#053C60] truncate">{p.name}</p>
                      <p className="text-xs text-[#647582] truncate">
                        {p.brand} · {p.priceDisplay}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#647582] shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#E3EBEF]">
            <p className="text-xs font-medium text-[#647582] mb-2.5">Browse by category</p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => navigate({ route: 'products', category: cat.slug })}
                  className="px-3 py-1.5 text-xs font-medium text-[#053C60] bg-[#F5FAFC] border border-[#E3EBEF] rounded-md hover:border-[#039AA2] hover:text-[#039AA2] transition-colors cursor-pointer"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
