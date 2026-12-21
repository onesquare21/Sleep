import { useState, useRef, useEffect } from 'react';
import { Search, User, ShoppingCart, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function Header() {
  const { routeState, navigate, cartCount, setIsCartOpen, setIsSearchOpen } = useStore();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState<string | null>('cpap-machines');
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const linkClass = (active: boolean) =>
    `text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 border-b transition-colors cursor-pointer ${
      active
        ? 'text-[#053C60] border-[#039AA2]'
        : 'text-[#263746] border-transparent hover:text-[#039AA2] hover:border-[#039AA2]/40'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E3EBEF]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Official Logo */}
        <button
          type="button"
          onClick={() => {
            setMegaOpen(false);
            setMobileOpen(false);
            navigate('home');
          }}
          className="flex items-center shrink-0 cursor-pointer"
          aria-label="Sleep Therapy Hub Home"
        >
          <img
            src={BRAND.logoUrl}
            alt="Sleep Therapy Hub — Better Sleep • Healthier Living"
            className="h-11 md:h-12 w-auto object-contain"
          />
        </button>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => {
              setMegaOpen(false);
              navigate('home');
            }}
            className={linkClass(routeState.route === 'home')}
          >
            Home
          </button>

          <div
            ref={megaRef}
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              onClick={() => {
                setMegaOpen(false);
                navigate({ route: 'products', category: undefined, subcategory: undefined });
              }}
              aria-expanded={megaOpen}
              className={`inline-flex items-center gap-1 ${linkClass(
                routeState.route === 'products' || routeState.route === 'product-detail'
              )}`}
            >
              <span>Products</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${megaOpen ? 'rotate-180 text-[#039AA2]' : ''}`}
              />
            </button>

            {megaOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[920px] max-w-[92vw] z-50">
                <div className="bg-white border border-[#E3EBEF] rounded-xl shadow-[0_18px_48px_rgba(5,60,96,0.10)] p-7">
                  <div className="grid grid-cols-5 gap-6">
                    {CATEGORIES.map((cat) => (
                      <div key={cat.slug} className="min-w-0">
                        <button
                          type="button"
                          onClick={() => {
                            setMegaOpen(false);
                            navigate({ route: 'products', category: cat.slug, subcategory: undefined });
                          }}
                          className="text-left text-sm font-semibold text-[#053C60] hover:text-[#039AA2] transition-colors mb-3 block cursor-pointer"
                        >
                          {cat.name}
                        </button>
                        <ul className="space-y-2">
                          {cat.subcategories.map((sub) => (
                            <li key={sub.slug}>
                              <button
                                type="button"
                                onClick={() => {
                                  setMegaOpen(false);
                                  navigate({
                                    route: 'products',
                                    category: cat.slug,
                                    subcategory: sub.slug,
                                  });
                                }}
                                className="text-left text-[13px] text-[#647582] hover:text-[#039AA2] transition-colors cursor-pointer"
                              >
                                {sub.name}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E3EBEF] flex items-center justify-between gap-4">
                    <p className="text-xs text-[#647582]">
                      Dedicated Oxygen Concentrators collection and full CPAP equipment hierarchy.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setMegaOpen(false);
                        navigate({ route: 'products', category: undefined, subcategory: undefined });
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#039AA2] hover:text-[#053C60] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Browse All Products</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMegaOpen(false);
              navigate('about');
            }}
            className={linkClass(routeState.route === 'about')}
          >
            About
          </button>

          <button
            type="button"
            onClick={() => {
              setMegaOpen(false);
              navigate('contact');
            }}
            className={linkClass(routeState.route === 'contact')}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Search, Account, Cart Actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search products"
            className="w-10 h-10 flex items-center justify-center rounded-md text-[#263746] hover:text-[#039AA2] hover:bg-[#F5FAFC] transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={() => navigate({ route: 'account', accountTab: 'signin' })}
            aria-label="My Account"
            className="hidden sm:flex w-10 h-10 items-center justify-center rounded-md text-[#263746] hover:text-[#039AA2] hover:bg-[#F5FAFC] transition-colors cursor-pointer"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative h-10 px-2.5 flex items-center gap-1.5 rounded-md text-[#053C60] hover:text-[#039AA2] hover:bg-[#F5FAFC] transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-[18px] h-[18px]" strokeWidth={1.8} />
            <span className="text-xs font-semibold tabular-nums min-w-[18px] h-[18px] px-1 rounded-full bg-[#039AA2] text-white flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-md text-[#053C60] hover:bg-[#F5FAFC] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-white overflow-y-auto border-t border-[#E3EBEF]">
          <div className="px-4 py-5 space-y-6">
            <div className="space-y-1 border-b border-[#E3EBEF] pb-4">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'products', label: 'All Products' },
                  { id: 'about', label: 'About' },
                  { id: 'contact', label: 'Contact' },
                  { id: 'account', label: 'My Account' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate(item.id);
                  }}
                  className="w-full min-h-[44px] flex items-center justify-between px-2 text-[16px] font-medium text-[#053C60] hover:text-[#039AA2] cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#647582]" />
                </button>
              ))}
            </div>

            <div>
              <p className="px-2 text-xs font-medium text-[#647582] mb-2">Shop Categories</p>
              <div className="divide-y divide-[#E3EBEF] border-t border-b border-[#E3EBEF]">
                {CATEGORIES.map((cat) => {
                  const isOpen = mobileCatOpen === cat.slug;
                  return (
                    <div key={cat.slug}>
                      <button
                        type="button"
                        onClick={() => setMobileCatOpen(isOpen ? null : cat.slug)}
                        className="w-full min-h-[48px] px-2 flex items-center justify-between text-[15px] font-medium text-[#053C60] cursor-pointer"
                      >
                        <span>{cat.name}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#647582] transition-transform ${isOpen ? 'rotate-180 text-[#039AA2]' : ''}`}
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-3 pl-4 space-y-1">
                          <button
                            type="button"
                            onClick={() => {
                              setMobileOpen(false);
                              navigate({ route: 'products', category: cat.slug });
                            }}
                            className="w-full min-h-[40px] text-left text-sm font-medium text-[#039AA2] cursor-pointer"
                          >
                            View all {cat.name}
                          </button>
                          {cat.subcategories.map((sub) => (
                            <button
                              key={sub.slug}
                              type="button"
                              onClick={() => {
                                setMobileOpen(false);
                                navigate({
                                  route: 'products',
                                  category: cat.slug,
                                  subcategory: sub.slug,
                                });
                              }}
                              className="w-full min-h-[40px] text-left text-sm text-[#647582] hover:text-[#053C60] cursor-pointer"
                            >
                              {sub.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('cart');
                }}
                className="w-full min-h-[46px] bg-[#039AA2] text-white text-sm font-medium rounded-md hover:bg-[#027E85] cursor-pointer"
              >
                View Cart ({cartCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
