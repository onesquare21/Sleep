/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X, CheckCircle2 } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AccountPage } from './pages/AccountPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import {
  PRIVACY_SECTIONS,
  TERMS_SECTIONS,
  SHIPPING_SECTIONS,
  RETURN_SECTIONS,
} from './data/policies';

function AppContent() {
  const { routeState, toast, dismissToast } = useStore();

  const renderPage = () => {
    switch (routeState.route) {
      case 'home':
        return <HomePage />;
      case 'products':
        return <ProductsPage />;
      case 'product-detail':
        return <ProductDetailPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return (
          <PolicyPage
            title="Privacy Policy"
            subtitle="How Sleep Therapy Hub collects, uses, stores, and protects information. Includes editable placeholders pending final legal review."
            sections={PRIVACY_SECTIONS}
          />
        );
      case 'terms':
        return (
          <PolicyPage
            title="Terms & Conditions"
            subtitle="Guidelines governing website use, product information, prescription verification, orders, and disclaimers."
            sections={TERMS_SECTIONS}
          />
        );
      case 'shipping':
        return (
          <PolicyPage
            title="Shipping Policy"
            subtitle="Editable placeholders for U.S. shipping destinations, order processing, tracking, and prescription verification timelines."
            sections={SHIPPING_SECTIONS}
          />
        );
      case 'returns':
        return (
          <PolicyPage
            title="Return & Refund Policy"
            subtitle="Overview of return eligibility, hygiene restrictions on respiratory care products, and editable refund placeholders."
            sections={RETURN_SECTIONS}
            showReturnExtras
          />
        );
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'account':
        return <AccountPage />;
      case 'design-system':
        return <DesignSystemPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#263746]">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <CartDrawer />
      <SearchModal />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#053C60] text-white px-4 py-3 rounded-lg shadow-[0_10px_30px_rgba(5,60,96,0.22)] flex items-center gap-3 text-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-[#A6D6EA] shrink-0" />
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
