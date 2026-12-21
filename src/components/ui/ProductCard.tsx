import { Heart } from 'lucide-react';
import { ProductItem, CATEGORIES } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { MediaFrame } from './MediaFrame';

interface ProductCardProps {
  product: ProductItem;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { navigate, addToCart, wishlist, toggleWishlist } = useStore();
  const isSaved = wishlist.includes(product.id);
  const categoryName = CATEGORIES.find((c) => c.slug === product.category)?.name ?? 'Equipment';

  const statusText =
    product.cardState === 'out-of-stock'
      ? 'Unavailable'
      : product.cardState === 'sale-placeholder'
        ? 'Promo Slot'
        : product.rxRequired
          ? 'Rx Required'
          : 'No Rx Required';

  const goToDetail = () => {
    navigate({ route: 'product-detail', productSlug: product.slug });
  };

  return (
    <article className="group flex flex-col bg-white border border-[#E3EBEF] rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(5,60,96,0.06)]">
      <div className="relative">
        <button
          type="button"
          onClick={goToDetail}
          className="block w-full text-left focus-visible:outline-offset-[-2px]"
          aria-label={`View details for ${product.name}`}
        >
          <MediaFrame
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            className="aspect-[4/3] w-full bg-[#F8FBFC] border-b border-[#E3EBEF]"
            imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </button>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-[#E3EBEF] flex items-center justify-center text-[#647582] hover:text-[#039AA2] transition-colors cursor-pointer"
        >
          <Heart className="w-4 h-4" fill={isSaved ? '#039AA2' : 'none'} stroke={isSaved ? '#039AA2' : 'currentColor'} />
        </button>
      </div>

      <div className={`flex flex-col flex-1 ${compact ? 'p-4' : 'p-5'}`}>
        <div className="flex items-center gap-2 text-xs text-[#647582] mb-1.5 truncate">
          <span className="truncate">{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{statusText}</span>
        </div>

        <button
          type="button"
          onClick={goToDetail}
          className="text-left text-[16px] leading-snug font-semibold text-[#053C60] group-hover:text-[#039AA2] transition-colors mb-2 line-clamp-2 cursor-pointer"
        >
          {product.name}
        </button>

        {!compact && (
          <p className="text-sm text-[#647582] leading-relaxed mb-4 line-clamp-2">
            {product.shortDescription}
          </p>
        )}

        <div className="mt-auto pt-3 border-t border-[#E3EBEF]">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <div className="flex items-baseline gap-2">
              <span className="text-[15px] font-semibold text-[#263746] tabular-nums">
                {product.priceDisplay}
              </span>
              {product.compareAtDisplay && (
                <span className="text-xs text-[#647582] line-through tabular-nums">
                  {product.compareAtDisplay}
                </span>
              )}
            </div>
            <span className="text-xs text-[#647582] truncate">{categoryName}</span>
          </div>

          <div className="text-xs text-[#647582] mb-3 truncate">{product.availabilityLabel}</div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={goToDetail}
              className="px-3 py-2 text-xs font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-[#F5FAFC] transition-colors whitespace-nowrap cursor-pointer"
            >
              View Details
            </button>
            <button
              type="button"
              disabled={product.cardState === 'out-of-stock'}
              onClick={() => addToCart(product)}
              className="px-3 py-2 text-xs font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] disabled:bg-[#E3EBEF] disabled:text-[#647582] disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
            >
              {product.cardState === 'out-of-stock' ? 'Unavailable' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
