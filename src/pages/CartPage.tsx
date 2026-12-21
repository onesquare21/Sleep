import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MediaFrame } from '../components/ui/MediaFrame';

export function CartPage() {
  const { cart, cartCount, getProductById, updateCartQty, removeFromCart, navigate } = useStore();

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="bg-[#F5FAFC] border-b border-[#E3EBEF] py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h1 className="text-3xl font-bold text-[#053C60]">Shopping Cart</h1>
          <p className="text-sm text-[#647582] mt-1 tabular-nums">
            {cartCount} item{cartCount === 1 ? '' : 's'} currently in your prototype cart
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        {cart.length === 0 ? (
          <div className="py-16 text-center bg-[#F8FBFC] border border-[#E3EBEF] rounded-xl">
            <ShoppingBag className="w-12 h-12 text-[#A6D6EA] mx-auto mb-4" strokeWidth={1.5} />
            <h2 className="text-xl font-semibold text-[#053C60] mb-2">Your cart is empty</h2>
            <p className="text-sm text-[#647582] max-w-md mx-auto mb-6">
              Browse CPAP machines, masks, replacement supplies, and our dedicated Oxygen Concentrators collection to add templates to your cart.
            </p>
            <button
              type="button"
              onClick={() => navigate('products')}
              className="px-6 py-3 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] cursor-pointer"
            >
              Browse Product Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 divide-y divide-[#E3EBEF] border-t border-b border-[#E3EBEF]">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <div key={`${item.productId}-${item.variant}`} className="py-6 flex flex-col sm:flex-row gap-5">
                    <button
                      type="button"
                      onClick={() => navigate({ route: 'product-detail', productSlug: product.slug })}
                      className="shrink-0 cursor-pointer"
                    >
                      <MediaFrame src={product.image} alt={product.name} className="w-28 h-24 rounded-md border border-[#E3EBEF]" />
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs text-[#647582]">{product.brand}</p>
                          <button
                            type="button"
                            onClick={() => navigate({ route: 'product-detail', productSlug: product.slug })}
                            className="text-left text-base font-semibold text-[#053C60] hover:text-[#039AA2] cursor-pointer"
                          >
                            {product.name}
                          </button>
                          <p className="text-xs text-[#647582] mt-1">{item.variant}</p>
                        </div>
                        <span className="text-sm font-semibold text-[#053C60] whitespace-nowrap tabular-nums">
                          {product.priceDisplay}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#E3EBEF] rounded-md">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.productId, item.variant, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-9 h-9 flex items-center justify-center hover:bg-[#F5FAFC] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-9 text-center text-sm font-medium tabular-nums">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.productId, item.variant, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-9 h-9 flex items-center justify-center hover:bg-[#F5FAFC] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variant)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#647582] hover:text-[#053C60] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="lg:col-span-4 bg-[#F8FBFC] border border-[#E3EBEF] rounded-xl p-6 space-y-5 lg:sticky lg:top-24">
              <h2 className="text-lg font-semibold text-[#053C60]">Order Summary</h2>
              <div className="space-y-3 text-sm border-b border-[#E3EBEF] pb-4">
                <div className="flex justify-between">
                  <span className="text-[#647582]">Items ({cartCount})</span>
                  <span className="font-medium text-[#263746]">Pending verified pricing</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#647582]">Shipping</span>
                  <span className="text-[#647582]">TBD at launch</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#647582]">Estimated Tax</span>
                  <span className="text-[#647582]">TBD by U.S. state</span>
                </div>
              </div>
              <p className="text-xs text-[#647582] leading-relaxed">
                This storefront uses placeholder pricing until connected to verified catalog SKUs. Checkout demonstrates the layout flow without charging a payment method.
              </p>
              <button
                type="button"
                onClick={() => navigate('checkout')}
                className="w-full py-3 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] cursor-pointer"
              >
                Proceed to Checkout Preview
              </button>
              <button
                type="button"
                onClick={() => navigate('products')}
                className="w-full py-2.5 text-sm font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-white cursor-pointer"
              >
                Continue Browsing
              </button>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
