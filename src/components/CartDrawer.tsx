import { useEffect } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MediaFrame } from './ui/MediaFrame';

export function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartCount,
    getProductById,
    updateCartQty,
    removeFromCart,
    navigate,
  } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    if (isCartOpen) {
      document.addEventListener('keydown', onKey);
    }
    return () => document.removeEventListener('keydown', onKey);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button
        type="button"
        className="fixed inset-0 bg-[#053C60]/40 backdrop-blur-[1px] cursor-pointer"
        aria-label="Close cart drawer"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-[#E3EBEF] shadow-[0_16px_48px_rgba(5,60,96,0.18)]">
        <div className="px-6 py-4 border-b border-[#E3EBEF] flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#053C60]">Shopping Cart</h2>
            <p className="text-xs text-[#647582] tabular-nums">{cartCount} item{cartCount === 1 ? '' : 's'} selected</p>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="w-10 h-10 flex items-center justify-center rounded-md text-[#647582] hover:text-[#053C60] hover:bg-[#F5FAFC] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#A6D6EA] mb-4" strokeWidth={1.5} />
              <h3 className="text-base font-semibold text-[#053C60] mb-1">Your cart is empty</h3>
              <p className="text-sm text-[#647582] max-w-xs mb-6">
                Explore CPAP machines, masks, supplies, and dedicated oxygen concentrators.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('products');
                }}
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] transition-colors cursor-pointer"
              >
                Explore Products
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E3EBEF]">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={`${item.productId}-${item.variant}`} className="py-4 flex gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsCartOpen(false);
                        navigate({ route: 'product-detail', productSlug: product.slug });
                      }}
                      className="shrink-0 cursor-pointer"
                    >
                      <MediaFrame
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 rounded-md border border-[#E3EBEF]"
                      />
                    </button>
                    <div className="flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={() => {
                          setIsCartOpen(false);
                          navigate({ route: 'product-detail', productSlug: product.slug });
                        }}
                        className="text-left text-sm font-semibold text-[#053C60] hover:text-[#039AA2] line-clamp-2 cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <p className="text-xs text-[#647582] mt-0.5 truncate">{item.variant}</p>
                      <p className="text-xs font-medium text-[#263746] mt-1 tabular-nums">{product.priceDisplay}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#E3EBEF] rounded-md">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.productId, item.variant, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#263746] hover:bg-[#F5FAFC] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.productId, item.variant, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#263746] hover:bg-[#F5FAFC] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variant)}
                          aria-label={`Remove ${product.name}`}
                          className="p-2 text-[#647582] hover:text-[#053C60] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-[#E3EBEF] bg-[#F8FBFC] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#647582]">Subtotal</span>
                <span className="font-semibold text-[#053C60]">Pending verified pricing</span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#647582]">
                <span>Shipping & Taxes</span>
                <span>Calculated upon verification</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('checkout');
                }}
                className="w-full py-3 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] transition-colors cursor-pointer"
              >
                Proceed to Checkout Preview
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('cart');
                }}
                className="w-full py-2.5 text-sm font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-white transition-colors cursor-pointer"
              >
                View Full Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
