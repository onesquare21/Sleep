import { useState, useEffect } from 'react';
import { ChevronRight, Heart, Minus, Plus, ShieldCheck, Truck, FileText } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MediaFrame } from '../components/ui/MediaFrame';
import { ProductCard } from '../components/ui/ProductCard';

export function ProductDetailPage() {
  const { routeState, navigate, addToCart, wishlist, toggleWishlist, recordView } = useStore();
  const product = PRODUCTS.find((p) => p.slug === routeState.productSlug) ?? PRODUCTS[0];

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0] ?? 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'included' | 'compat' | 'shipping' | 'docs'>('specs');

  useEffect(() => {
    setSelectedImage(0);
    setSelectedVariant(product.variants[0] ?? 'Standard');
    setQuantity(1);
    recordView(product.id);
  }, [product.id, product.variants, recordView]);

  const category = CATEGORIES.find((c) => c.slug === product.category);
  const isSaved = wishlist.includes(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
  const fallbackRelated = related.length > 0 ? related : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="bg-white">
      {/* Breadcrumbs */}
      <div className="bg-[#F8FBFC] border-b border-[#E3EBEF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex items-center gap-2 text-xs text-[#647582] overflow-x-auto no-scrollbar whitespace-nowrap">
          <button type="button" onClick={() => navigate('home')} className="hover:text-[#039AA2] cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <button type="button" onClick={() => navigate('products')} className="hover:text-[#039AA2] cursor-pointer">
            Products
          </button>
          {category && (
            <>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              <button
                type="button"
                onClick={() => navigate({ route: 'products', category: category.slug })}
                className="hover:text-[#039AA2] cursor-pointer"
              >
                {category.name}
              </button>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-[#053C60] font-medium truncate">{product.name}</span>
        </div>
      </div>

      {/* Main Contiguous Purchase Module */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Gallery Left */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <MediaFrame
              src={product.gallery[selectedImage] ?? product.image}
              alt={product.name}
              loading="eager"
              className="aspect-[4/3] w-full rounded-xl border border-[#E3EBEF] bg-[#F8FBFC]"
            />
            {product.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setSelectedImage(i)}
                    className={`rounded-md overflow-hidden border transition-colors cursor-pointer ${
                      selectedImage === i ? 'border-[#039AA2] ring-1 ring-[#039AA2]' : 'border-[#E3EBEF] hover:border-[#A6D6EA]'
                    }`}
                  >
                    <MediaFrame src={img} alt={`${product.name} view ${i + 1}`} className="aspect-[4/3]" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sticky Purchase Module Right */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#647582] mb-2">
                <span>{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{product.sku}</span>
              </div>
              <h1 className="text-3xl md:text-[34px] font-bold text-[#053C60] leading-tight mb-3">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-baseline gap-3 mb-4">
                <span className="text-2xl font-semibold text-[#053C60] tabular-nums">{product.priceDisplay}</span>
                {product.compareAtDisplay && (
                  <span className="text-sm text-[#647582] line-through tabular-nums">{product.compareAtDisplay}</span>
                )}
                <span className="text-xs text-[#647582]">· {product.ratingDisplay}</span>
              </div>
              <p className="text-sm text-[#647582] leading-relaxed">{product.fullDescription}</p>
            </div>

            {product.rxRequired && (
              <div className="p-4 bg-[#F5FAFC] border border-[#A6D6EA] rounded-lg flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#198AAF] shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-[#053C60]">U.S. Prescription Required</p>
                  <p className="text-xs text-[#647582] mt-0.5 leading-relaxed">
                    Federal regulations require a valid prescription before shipping this device. Verification workflow is configured during WooCommerce setup.
                  </p>
                </div>
              </div>
            )}

            {/* Variant Selector */}
            <div>
              <p className="text-xs font-semibold text-[#053C60] mb-2.5">Configuration / Variation</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      selectedVariant === variant
                        ? 'border-[#039AA2] bg-[#F5FAFC] text-[#053C60]'
                        : 'border-[#E3EBEF] text-[#647582] hover:border-[#053C60]'
                    }`}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>

            {/* Availability & Qty & Buy CTA */}
            <div className="pt-4 border-t border-[#E3EBEF] space-y-4">
              <p className="text-xs font-medium text-[#263746]">Status: {product.availabilityLabel}</p>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center border border-[#E3EBEF] rounded-md">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-11 flex items-center justify-center text-[#053C60] hover:bg-[#F5FAFC] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-11 flex items-center justify-center text-[#053C60] hover:bg-[#F5FAFC] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={product.cardState === 'out-of-stock'}
                  onClick={() => addToCart(product, selectedVariant, quantity, true)}
                  className="flex-1 min-w-[180px] h-11 px-6 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] disabled:bg-[#E3EBEF] disabled:text-[#647582] disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {product.cardState === 'out-of-stock' ? 'Currently Unavailable' : 'Add to Cart'}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Save to wishlist"
                  className="w-11 h-11 border border-[#E3EBEF] rounded-md flex items-center justify-center text-[#647582] hover:text-[#039AA2] hover:border-[#039AA2] cursor-pointer"
                >
                  <Heart className="w-5 h-5" fill={isSaved ? '#039AA2' : 'none'} stroke={isSaved ? '#039AA2' : 'currentColor'} />
                </button>
              </div>
            </div>

            {/* Key Features */}
            <div className="pt-5 border-t border-[#E3EBEF]">
              <h2 className="text-sm font-semibold text-[#053C60] mb-3">Key Template Highlights</h2>
              <ul className="space-y-2 text-sm text-[#647582]">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="text-[#039AA2] mt-1">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Policy Notes */}
            <div className="pt-4 border-t border-[#E3EBEF] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#647582]">
              <div className="flex items-start gap-2">
                <Truck className="w-4 h-4 text-[#198AAF] shrink-0 mt-0.5" />
                <span>{product.shippingNote}</span>
              </div>
              <div className="flex items-start gap-2">
                <FileText className="w-4 h-4 text-[#198AAF] shrink-0 mt-0.5" />
                <span>Warranty: {product.warrantyNote}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Specs & Information Tabs */}
      <section className="bg-[#F8FBFC] border-t border-b border-[#E3EBEF] py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-[#E3EBEF] mb-8">
            {(
              [
                { id: 'specs', label: 'Technical Specifications' },
                { id: 'included', label: "What's Included" },
                { id: 'compat', label: 'Compatibility' },
                { id: 'shipping', label: 'Shipping & Warranty' },
                { id: 'docs', label: 'Documentation' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-[#039AA2] text-[#053C60]'
                    : 'border-transparent text-[#647582] hover:text-[#053C60]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-white border border-[#E3EBEF] rounded-lg p-6 md:p-8">
            {activeTab === 'specs' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <tbody className="divide-y divide-[#E3EBEF]">
                    {product.specs.map((s) => (
                      <tr key={s.label}>
                        <th className="py-3 pr-6 font-semibold text-[#053C60] w-1/3">{s.label}</th>
                        <td className="py-3 text-[#647582] tabular-nums">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'included' && (
              <ul className="space-y-2.5 text-sm text-[#647582]">
                {product.included.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#039AA2]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'compat' && <p className="text-sm text-[#647582] leading-relaxed">{product.compatibility}</p>}

            {activeTab === 'shipping' && (
              <div className="space-y-3 text-sm text-[#647582] leading-relaxed">
                <p><strong className="text-[#053C60]">Shipping:</strong> {product.shippingNote}</p>
                <p><strong className="text-[#053C60]">Warranty:</strong> {product.warrantyNote}</p>
                <button type="button" onClick={() => navigate('shipping')} className="text-[#039AA2] font-medium hover:underline cursor-pointer">
                  View full Shipping Policy
                </button>
              </div>
            )}

            {activeTab === 'docs' && (
              <p className="text-sm text-[#647582] leading-relaxed">{product.documentationNote}</p>
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl font-semibold text-[#053C60] mb-6">Related Catalog Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fallbackRelated.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
