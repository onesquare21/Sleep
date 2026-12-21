import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ui/ProductCard';

type TabId = 'signin' | 'register' | 'forgot' | 'profile' | 'orders' | 'wishlist';

export function AccountPage() {
  const { routeState, wishlist, getProductById, showToast } = useStore();
  const [tab, setTab] = useState<TabId>(routeState.accountTab ?? 'signin');
  const [message, setMessage] = useState('');

  const savedProducts = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handlePreviewSubmit = (e: React.FormEvent, label: string) => {
    e.preventDefault();
    setMessage(`${label} interface validated locally. Live authentication is connected during production deployment.`);
    showToast(`${label} preview completed.`);
  };

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="bg-[#F5FAFC] border-b border-[#E3EBEF] py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h1 className="text-3xl font-bold text-[#053C60]">My Account</h1>
          <p className="text-sm text-[#647582] mt-1">
            Interface preview covering Sign In, Registration, Forgot Password, Profile, Order History, and saved Wishlist.
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-[#E3EBEF] mb-8">
          {(
            [
              { id: 'signin', label: 'Sign In' },
              { id: 'register', label: 'Register' },
              { id: 'forgot', label: 'Forgot Password' },
              { id: 'profile', label: 'Profile Overview' },
              { id: 'orders', label: 'Order History' },
              { id: 'wishlist', label: `Wishlist (${savedProducts.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setMessage('');
              }}
              className={`px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
                tab === t.id ? 'border-[#039AA2] text-[#053C60]' : 'border-transparent text-[#647582] hover:text-[#053C60]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {message && (
          <div className="mb-6 p-4 bg-[#F5FAFC] border border-[#A6D6EA] rounded-md text-sm text-[#053C60]">
            {message}
          </div>
        )}

        {tab === 'signin' && (
          <form onSubmit={(e) => handlePreviewSubmit(e, 'Sign In')} className="max-w-md space-y-4">
            <div>
              <label htmlFor="acc-email" className="block text-xs font-medium text-[#263746] mb-1.5">Email Address</label>
              <input id="acc-email" type="email" required className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" />
            </div>
            <div>
              <label htmlFor="acc-pass" className="block text-xs font-medium text-[#263746] mb-1.5">Password</label>
              <input id="acc-pass" type="password" required className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" />
            </div>
            <button type="submit" className="w-full py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] cursor-pointer">
              Sign In (UI Preview)
            </button>
          </form>
        )}

        {tab === 'register' && (
          <form onSubmit={(e) => handlePreviewSubmit(e, 'Registration')} className="max-w-md space-y-4">
            <div>
              <label htmlFor="reg-name" className="block text-xs font-medium text-[#263746] mb-1.5">Full Name</label>
              <input id="reg-name" type="text" required className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" />
            </div>
            <div>
              <label htmlFor="reg-email" className="block text-xs font-medium text-[#263746] mb-1.5">Email Address</label>
              <input id="reg-email" type="email" required className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" />
            </div>
            <div>
              <label htmlFor="reg-pass" className="block text-xs font-medium text-[#263746] mb-1.5">Create Password</label>
              <input id="reg-pass" type="password" required className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" />
            </div>
            <button type="submit" className="w-full py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] cursor-pointer">
              Create Account (UI Preview)
            </button>
          </form>
        )}

        {tab === 'forgot' && (
          <form onSubmit={(e) => handlePreviewSubmit(e, 'Password Reset')} className="max-w-md space-y-4">
            <p className="text-sm text-[#647582]">Enter your account email to preview the reset link confirmation state.</p>
            <input type="email" required placeholder="you@example.com" className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md" />
            <button type="submit" className="px-6 py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] cursor-pointer">
              Send Reset Preview
            </button>
          </form>
        )}

        {tab === 'profile' && (
          <div className="max-w-2xl bg-[#F8FBFC] border border-[#E3EBEF] rounded-lg p-6 space-y-3 text-sm">
            <h2 className="text-lg font-semibold text-[#053C60]">Account Dashboard Placeholder</h2>
            <p className="text-[#647582]">Name: [Customer Name Placeholder]</p>
            <p className="text-[#647582]">Default Shipping Address: [Street, City, State, ZIP Placeholder]</p>
            <p className="text-[#647582]">Prescription Status: [Connected to live verification workflow post-launch]</p>
          </div>
        )}

        {tab === 'orders' && (
          <div className="bg-[#F8FBFC] border border-[#E3EBEF] rounded-lg p-8 text-center">
            <h2 className="text-base font-semibold text-[#053C60] mb-1">No live orders yet</h2>
            <p className="text-sm text-[#647582]">Order history and detailed shipment tracking appear here once connected to WooCommerce.</p>
          </div>
        )}

        {tab === 'wishlist' && (
          savedProducts.length === 0 ? (
            <div className="bg-[#F8FBFC] border border-[#E3EBEF] rounded-lg p-8 text-center">
              <h2 className="text-base font-semibold text-[#053C60] mb-1">Your saved list is empty</h2>
              <p className="text-sm text-[#647582]">Tap the heart icon on any product card to save templates locally.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )
        )}
      </section>
    </div>
  );
}
