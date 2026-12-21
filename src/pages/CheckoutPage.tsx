import { useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky',
  'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
  'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico',
  'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
  'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
  'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
];

export function CheckoutPage() {
  const { cart, cartCount, getProductById, navigate } = useStore();
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal' | 'authorize'>('stripe');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Texas',
    zip: '',
    notes: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.includes('@') || !form.address.trim() || !form.zip.trim()) {
      setError('Please complete all required contact and U.S. shipping fields.');
      return;
    }
    setError('');
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (submitted) {
    return (
      <div className="bg-white min-h-[70vh] py-16 px-4 sm:px-6">
        <div className="max-w-xl mx-auto bg-[#F5FAFC] border border-[#E3EBEF] rounded-xl p-8 text-center">
          <CheckCircle2 className="w-10 h-10 text-[#039AA2] mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-[#053C60] mb-2">Checkout Preview Submitted</h1>
          <p className="text-sm text-[#263746] font-medium mb-3">
            No real payment or transaction has occurred.
          </p>
          <p className="text-sm text-[#647582] leading-relaxed mb-6">
            This confirmation state previews the post-submission layout for <strong>{form.firstName} {form.lastName}</strong> ({form.city || 'U.S.'}, {form.state}). In live production, orders and payment gateways (Stripe, PayPal, or Authorize.Net) are connected only after verification.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] cursor-pointer"
            >
              Return Home
            </button>
            <button
              type="button"
              onClick={() => navigate('products')}
              className="px-5 py-2.5 text-sm font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-white cursor-pointer"
            >
              Browse Catalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <section className="bg-[#F5FAFC] border-b border-[#E3EBEF] py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h1 className="text-3xl font-bold text-[#053C60]">Checkout Interface Preview</h1>
          <p className="text-sm text-[#647582] mt-1">USA-focused checkout layout. Payment gateways below are visual placeholders only.</p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8 p-4 bg-[#F5FAFC] border border-[#A6D6EA] rounded-lg flex items-start gap-3 text-sm">
          <Info className="w-5 h-5 text-[#198AAF] shrink-0 mt-0.5" />
          <p className="text-[#263746] leading-relaxed">
            <strong>Design Prototype Notice:</strong> Stripe, PayPal, and Authorize.Net are displayed as visual integration options only and are <strong>not active</strong>. Submitting this form does not collect payment or create a real medical equipment order.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-[#053C60] pb-2 border-b border-[#E3EBEF]">Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="chk-first" className="block text-xs font-medium text-[#263746] mb-1.5">First Name *</label>
                  <input id="chk-first" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" />
                </div>
                <div>
                  <label htmlFor="chk-last" className="block text-xs font-medium text-[#263746] mb-1.5">Last Name *</label>
                  <input id="chk-last" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" />
                </div>
                <div>
                  <label htmlFor="chk-email" className="block text-xs font-medium text-[#263746] mb-1.5">Email Address *</label>
                  <input id="chk-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" />
                </div>
                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-medium text-[#263746] mb-1.5">Phone Number</label>
                  <input id="chk-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-[#053C60] pb-2 border-b border-[#E3EBEF]">Shipping Address (United States)</h2>
              <div>
                <label htmlFor="chk-addr" className="block text-xs font-medium text-[#263746] mb-1.5">Street Address *</label>
                <input id="chk-addr" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="chk-city" className="block text-xs font-medium text-[#263746] mb-1.5">City *</label>
                  <input id="chk-city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" />
                </div>
                <div>
                  <label htmlFor="chk-state" className="block text-xs font-medium text-[#263746] mb-1.5">State *</label>
                  <select id="chk-state" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md bg-white">
                    {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="chk-zip" className="block text-xs font-medium text-[#263746] mb-1.5">ZIP Code *</label>
                  <input id="chk-zip" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md tabular-nums" />
                </div>
              </div>
              <div>
                <label htmlFor="chk-notes" className="block text-xs font-medium text-[#263746] mb-1.5">Order Notes (Optional)</label>
                <textarea id="chk-notes" rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" placeholder="Delivery notes or prescription reference note..." />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-[#053C60] pb-2 border-b border-[#E3EBEF]">Payment Integration Placeholders</h2>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: 'stripe' as const, name: 'Stripe', desc: 'Card & digital wallet integration slot (Not active)' },
                  { id: 'paypal' as const, name: 'PayPal', desc: 'Express wallet integration slot (Not active)' },
                  { id: 'authorize' as const, name: 'Authorize.Net', desc: 'Merchant gateway integration slot (Not active)' },
                ].map((pm) => (
                  <label
                    key={pm.id}
                    className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                      paymentMethod === pm.id ? 'border-[#039AA2] bg-[#F5FAFC]' : 'border-[#E3EBEF]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-placeholder"
                      checked={paymentMethod === pm.id}
                      onChange={() => setPaymentMethod(pm.id)}
                      className="mt-1 accent-[#039AA2]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#053C60]">{pm.name}</p>
                      <p className="text-xs text-[#647582]">{pm.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {error && <p className="text-sm text-[#9A2C2C] font-medium">{error}</p>}
          </div>

          <aside className="lg:col-span-5 bg-[#F8FBFC] border border-[#E3EBEF] rounded-xl p-6 space-y-5 lg:sticky lg:top-24">
            <h2 className="text-lg font-semibold text-[#053C60]">Order Summary ({cartCount})</h2>
            {cart.length === 0 ? (
              <p className="text-sm text-[#647582]">No items added yet. You can still preview form validation.</p>
            ) : (
              <ul className="divide-y divide-[#E3EBEF] text-sm">
                {cart.map((item) => {
                  const p = getProductById(item.productId);
                  if (!p) return null;
                  return (
                    <li key={`${item.productId}-${item.variant}`} className="py-3 flex justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-medium text-[#053C60] truncate">{p.name}</p>
                        <p className="text-xs text-[#647582]">Qty {item.quantity} · {item.variant}</p>
                      </div>
                      <span className="text-xs font-medium text-[#263746] whitespace-nowrap">{p.priceDisplay}</span>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="pt-4 border-t border-[#E3EBEF] space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-[#647582]">Subtotal</span><span className="font-medium text-[#053C60]">Pending verified pricing</span></div>
              <div className="flex justify-between"><span className="text-[#647582]">Shipping Selection</span><span className="text-[#647582]">[Placeholder]</span></div>
              <div className="flex justify-between"><span className="text-[#647582]">Applicable Taxes</span><span className="text-[#647582]">[Calculated live]</span></div>
            </div>

            <button
              type="submit"
              className="w-full py-3 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] cursor-pointer"
            >
              Preview Order Confirmation (No Charge)
            </button>
          </aside>
        </form>
      </section>
    </div>
  );
}
