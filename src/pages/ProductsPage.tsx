import { useState, useMemo, useEffect } from 'react';
import { Search, SlidersHorizontal, X, ChevronRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS, BRANDS, CategorySlug } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ui/ProductCard';
import { MediaFrame } from '../components/ui/MediaFrame';

export function ProductsPage() {
  const { routeState, navigate, recentlyViewed, getProductById } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>(routeState.category ?? 'all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>(routeState.subcategory ?? 'all');
  const [searchQuery, setSearchQuery] = useState<string>(routeState.search ?? '');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [rxFilter, setRxFilter] = useState<'all' | 'rx' | 'no-rx'>('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<'all' | 'standard' | 'out-of-stock'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'name-asc' | 'name-desc'>('featured');
  const [visibleCount, setVisibleCount] = useState(9);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(routeState.category ?? 'all');
    setSelectedSubcategory(routeState.subcategory ?? 'all');
    if (routeState.search !== undefined) setSearchQuery(routeState.search);
    setVisibleCount(9);
  }, [routeState.category, routeState.subcategory, routeState.search]);

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === selectedCategory);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]));
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedSubcategory('all');
    setSearchQuery('');
    setSelectedBrands([]);
    setRxFilter('all');
    setAvailabilityFilter('all');
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedSubcategory !== 'all' && p.subcategory !== selectedSubcategory) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (rxFilter === 'rx' && !p.rxRequired) return false;
      if (rxFilter === 'no-rx' && p.rxRequired) return false;
      if (availabilityFilter === 'out-of-stock' && p.cardState !== 'out-of-stock') return false;
      if (availabilityFilter === 'standard' && p.cardState === 'out-of-stock') return false;
      if (
        q &&
        !(
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'name-asc') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'name-desc') return [...list].sort((a, b) => b.name.localeCompare(a.name));
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [selectedCategory, selectedSubcategory, selectedBrands, rxFilter, availabilityFilter, searchQuery, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const recentProducts = recentlyViewed
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-[#053C60] mb-3">Category</h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSelectedSubcategory('all');
            }}
            className={`w-full text-left text-sm py-1.5 px-2.5 rounded-md cursor-pointer ${
              selectedCategory === 'all' ? 'bg-[#F5FAFC] text-[#039AA2] font-medium' : 'text-[#647582] hover:text-[#053C60]'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.slug);
                setSelectedSubcategory('all');
              }}
              className={`w-full text-left text-sm py-1.5 px-2.5 rounded-md cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'bg-[#F5FAFC] text-[#039AA2] font-medium'
                  : 'text-[#647582] hover:text-[#053C60]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-5 border-t border-[#E3EBEF]">
        <h3 className="text-sm font-semibold text-[#053C60] mb-3">Brand</h3>
        <div className="space-y-2">
          {BRANDS.map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 text-sm text-[#647582] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="accent-[#039AA2] w-4 h-4 rounded"
              />
              <span className="truncate">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-5 border-t border-[#E3EBEF]">
        <h3 className="text-sm font-semibold text-[#053C60] mb-3">Prescription Requirement</h3>
        <div className="space-y-1.5">
          {(
            [
              { id: 'all', label: 'All Items' },
              { id: 'rx', label: 'Rx Required' },
              { id: 'no-rx', label: 'No Rx Required' },
            ] as const
          ).map((opt) => (
            <label key={opt.id} className="flex items-center gap-2.5 text-sm text-[#647582] cursor-pointer">
              <input
                type="radio"
                name="rx-filter"
                checked={rxFilter === opt.id}
                onChange={() => setRxFilter(opt.id)}
                className="accent-[#039AA2]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-5 border-t border-[#E3EBEF]">
        <h3 className="text-sm font-semibold text-[#053C60] mb-3">Catalog State</h3>
        <div className="space-y-1.5">
          {(
            [
              { id: 'all', label: 'All States' },
              { id: 'standard', label: 'Standard / Template Active' },
              { id: 'out-of-stock', label: 'Out of Stock Preview' },
            ] as const
          ).map((opt) => (
            <label key={opt.id} className="flex items-center gap-2.5 text-sm text-[#647582] cursor-pointer">
              <input
                type="radio"
                name="avail-filter"
                checked={availabilityFilter === opt.id}
                onChange={() => setAvailabilityFilter(opt.id)}
                className="accent-[#039AA2]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-5 border-t border-[#E3EBEF]">
        <h3 className="text-sm font-semibold text-[#053C60] mb-2">Price Range (USD)</h3>
        <p className="text-xs text-[#647582] leading-relaxed">
          Price range slider activates automatically once verified product pricing replaces catalog placeholders.
        </p>
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full py-2 text-xs font-medium text-[#053C60] border border-[#E3EBEF] rounded-md hover:bg-[#F5FAFC] cursor-pointer"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      {/* 01. Product Page Hero & 02. Breadcrumbs */}
      <section className="bg-[#F5FAFC] border-b border-[#E3EBEF] py-10 md:py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-[#647582] mb-4" aria-label="Breadcrumb">
            <button type="button" onClick={() => navigate('home')} className="hover:text-[#039AA2] cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedSubcategory('all');
              }}
              className="hover:text-[#039AA2] cursor-pointer"
            >
              Products
            </button>
            {activeCategoryObj && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-[#053C60] font-medium">{activeCategoryObj.name}</span>
              </>
            )}
          </nav>

          <h1 className="text-3xl md:text-4xl font-bold text-[#053C60] mb-3">
            {activeCategoryObj ? activeCategoryObj.name : 'Complete Product Catalog'}
          </h1>
          <p className="text-base text-[#647582] max-w-2xl leading-relaxed">
            {activeCategoryObj
              ? activeCategoryObj.intro
              : 'Browse all five primary categories—including our dedicated Oxygen Concentrators collection—using live search, structured filters, and honest placeholder templates.'}
          </p>
        </div>
      </section>

      {/* 03. Main Category Navigation */}
      <section className="border-b border-[#E3EBEF] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSelectedSubcategory('all');
            }}
            className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#053C60] text-white'
                : 'bg-[#F5FAFC] text-[#263746] hover:text-[#039AA2]'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.slug as CategorySlug);
                setSelectedSubcategory('all');
              }}
              className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'bg-[#053C60] text-white'
                  : 'bg-[#F5FAFC] text-[#263746] hover:text-[#039AA2]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* 04. Featured Category Cards (shown on All view) */}
      {selectedCategory === 'all' && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setSelectedSubcategory('all');
                }}
                className="group text-left bg-[#F8FBFC] border border-[#E3EBEF] rounded-lg overflow-hidden hover:border-[#039AA2] transition-colors cursor-pointer"
              >
                <MediaFrame src={cat.image} alt={cat.name} className="aspect-[4/3] border-b border-[#E3EBEF]" />
                <div className="p-3">
                  <p className="text-sm font-semibold text-[#053C60] group-hover:text-[#039AA2] truncate">{cat.name}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 06. Subcategory Navigation */}
      {activeCategoryObj && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSubcategory('all')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                selectedSubcategory === 'all'
                  ? 'border-[#039AA2] bg-[#F5FAFC] text-[#039AA2]'
                  : 'border-[#E3EBEF] text-[#647582] hover:text-[#053C60]'
              }`}
            >
              All {activeCategoryObj.name}
            </button>
            {activeCategoryObj.subcategories.map((sub) => (
              <button
                key={sub.slug}
                type="button"
                onClick={() => setSelectedSubcategory(sub.slug)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  selectedSubcategory === sub.slug
                    ? 'border-[#039AA2] bg-[#F5FAFC] text-[#039AA2]'
                    : 'border-[#E3EBEF] text-[#647582] hover:text-[#053C60]'
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Main Catalog Workspace: Sidebar + Toolbar + Grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
        {/* 07. Search + 10. Sort + Mobile Filter Toggle */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E3EBEF]">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#647582] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search catalog templates..."
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-[#E3EBEF] rounded-md text-[#263746] focus:border-[#039AA2] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#053C60] border border-[#E3EBEF] rounded-md hover:bg-[#F5FAFC] cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>

            <span className="text-xs text-[#647582] whitespace-nowrap tabular-nums">
              {filteredProducts.length} result{filteredProducts.length === 1 ? '' : 's'}
            </span>

            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'name-asc' | 'name-desc')}
              className="px-3 py-2.5 text-sm border border-[#E3EBEF] rounded-md bg-white text-[#263746] focus:border-[#039AA2] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="name-asc">Name: A–Z</option>
              <option value="name-desc">Name: Z–A</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 09. Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 pr-4 border-r border-[#E3EBEF]">
            <FilterPanel />
          </aside>

          {/* 08. Product Grid */}
          <div className="lg:col-span-9">
            {visibleProducts.length === 0 ? (
              <div className="p-12 text-center bg-[#F8FBFC] border border-[#E3EBEF] rounded-lg">
                <h2 className="text-lg font-semibold text-[#053C60] mb-2">No products match your filters</h2>
                <p className="text-sm text-[#647582] mb-5">Clear one or more active filters to view all catalog templates.</p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {visibleProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>

                {/* 11. Pagination / Load More */}
                {filteredProducts.length > visibleCount && (
                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 6)}
                      className="px-6 py-2.5 text-sm font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-[#F5FAFC] cursor-pointer"
                    >
                      Load More Products ({filteredProducts.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* 12. Recently Viewed Products */}
      {recentProducts.length > 0 && (
        <section className="bg-[#F8FBFC] border-t border-[#E3EBEF] py-14">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-semibold text-[#053C60] mb-6">Recently Viewed</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentProducts.map((p) => (
                <ProductCard key={p.id} product={p} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 13. Product Support CTA */}
      <section className="bg-white border-t border-[#E3EBEF] py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold text-[#053C60] mb-1">Need help locating a category or spec?</h2>
            <p className="text-sm text-[#647582]">Send a product inquiry or review our prescription and shipping policy pages.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="px-6 py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] whitespace-nowrap cursor-pointer"
          >
            Contact Support
          </button>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Product filters">
          <button
            type="button"
            className="fixed inset-0 bg-[#053C60]/40 cursor-pointer"
            onClick={() => setMobileFiltersOpen(false)}
            aria-label="Close filters"
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-6 border-r border-[#E3EBEF]">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E3EBEF]">
              <h2 className="text-base font-semibold text-[#053C60]">Filter Catalog</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-md text-[#647582] hover:bg-[#F5FAFC] cursor-pointer"
                aria-label="Close filter drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterPanel />
          </div>
        </div>
      )}
    </div>
  );
}
