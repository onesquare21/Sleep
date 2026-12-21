import { useState } from 'react';
import { Mail, Phone, Clock, CheckCircle2, MessageSquare, Package } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { Accordion } from '../components/ui/Accordion';

export function ContactPage() {
  const { navigate, showToast } = useStore();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: 'Product Inquiry',
    orderNumber: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.email.trim() || !form.email.includes('@')) nextErrors.email = 'Please enter a valid email address.';
    if (!form.message.trim() || form.message.trim().length < 10) nextErrors.message = 'Please enter a brief message (at least 10 characters).';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    showToast('Inquiry validated locally (no external email sent).');
  };

  return (
    <div className="bg-white">
      {/* 01. Premium Contact Hero */}
      <section className="bg-[#F5FAFC] border-b border-[#E3EBEF] py-14 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#039AA2] mb-2">01 · Contact {BRAND.name}</p>
          <h1 className="text-3xl md:text-5xl font-bold text-[#053C60] mb-3">We are here to help you navigate our catalog.</h1>
          {/* 02. Friendly Contact Introduction */}
          <p className="text-base text-[#647582] max-w-2xl leading-relaxed">
            Use the inquiry form below for product category questions, order assistance, or general store feedback. Contact details shown below are editable placeholders pending operational confirmation.
          </p>
        </div>
      </section>

      {/* 03. Contact Form + 04–07. Support Info */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold text-[#053C60] mb-6">Send a Message</h2>

            {submitted ? (
              <div className="p-8 bg-[#F5FAFC] border border-[#A6D6EA] rounded-xl text-center">
                <CheckCircle2 className="w-9 h-9 text-[#039AA2] mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-[#053C60] mb-2">Message Preview Received</h3>
                <p className="text-sm text-[#647582] max-w-md mx-auto mb-5">
                  Thank you, {form.fullName}. This design preview validated your message locally without transmitting data externally.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ fullName: '', email: '', phone: '', inquiryType: 'Product Inquiry', orderNumber: '', message: '' });
                  }}
                  className="px-5 py-2 text-sm font-medium text-[#053C60] border border-[#053C60] rounded-md hover:bg-white cursor-pointer"
                >
                  Send Another Preview
                </button>
              </div>
            ) : (
              <form onSubmit={validateAndSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-medium text-[#263746] mb-1.5">Full Name *</label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-sm border rounded-md ${errors.fullName ? 'border-[#9A2C2C]' : 'border-[#E3EBEF]'}`}
                      placeholder="Jordan Miller"
                    />
                    {errors.fullName && <p className="text-xs text-[#9A2C2C] mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-medium text-[#263746] mb-1.5">Email Address *</label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-sm border rounded-md ${errors.email ? 'border-[#9A2C2C]' : 'border-[#E3EBEF]'}`}
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="text-xs text-[#9A2C2C] mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-medium text-[#263746] mb-1.5">Phone Number (Optional)</label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-type" className="block text-xs font-medium text-[#263746] mb-1.5">Inquiry Type</label>
                    <select
                      id="c-type"
                      value={form.inquiryType}
                      onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md bg-white"
                    >
                      <option value="Product Inquiry">Product Inquiry</option>
                      <option value="Order Support">Order Support</option>
                      <option value="Prescription Question">Prescription Question</option>
                      <option value="Shipping & Returns">Shipping & Returns</option>
                      <option value="General Feedback">General Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-order" className="block text-xs font-medium text-[#263746] mb-1.5">Order Number (Optional)</label>
                  <input
                    id="c-order"
                    type="text"
                    value={form.orderNumber}
                    onChange={(e) => setForm({ ...form, orderNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E3EBEF] rounded-md tabular-nums"
                    placeholder="e.g., STH-1000"
                  />
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-medium text-[#263746] mb-1.5">Message *</label>
                  <textarea
                    id="c-msg"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`w-full px-3.5 py-2.5 text-sm border rounded-md ${errors.message ? 'border-[#9A2C2C]' : 'border-[#E3EBEF]'}`}
                    placeholder="How can we assist you today?"
                  />
                  {errors.message && <p className="text-xs text-[#9A2C2C] mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="px-7 py-3 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl font-semibold text-[#053C60] mb-4">Customer Support Information</h2>

            <div className="p-5 bg-[#F8FBFC] border border-[#E3EBEF] rounded-lg flex items-start gap-3.5">
              <Mail className="w-5 h-5 text-[#039AA2] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-[#053C60]">Email Contact</h3>
                <p className="text-sm text-[#647582] mt-1 break-all">{BRAND.placeholders.email}</p>
              </div>
            </div>

            <div className="p-5 bg-[#F8FBFC] border border-[#E3EBEF] rounded-lg flex items-start gap-3.5">
              <Phone className="w-5 h-5 text-[#039AA2] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-[#053C60]">Phone Support</h3>
                <p className="text-sm text-[#647582] mt-1">{BRAND.placeholders.phone}</p>
              </div>
            </div>

            <div className="p-5 bg-[#F8FBFC] border border-[#E3EBEF] rounded-lg flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-[#039AA2] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-[#053C60]">Business Hours</h3>
                <p className="text-sm text-[#647582] mt-1">{BRAND.placeholders.hours}</p>
                <p className="text-xs text-[#647582] mt-2">{BRAND.placeholders.address}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 08. Product Inquiry & 09. Order Support */}
      <section className="bg-[#F5FAFC] border-t border-b border-[#E3EBEF] py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-white border border-[#E3EBEF] rounded-lg">
            <MessageSquare className="w-6 h-6 text-[#039AA2] mb-3" />
            <h2 className="text-xl font-semibold text-[#053C60] mb-2">Product Inquiry Support</h2>
            <p className="text-sm text-[#647582] leading-relaxed mb-4">
              Need help locating CPAP masks, compatible tubing, or specifications in our dedicated Oxygen Concentrators collection?
            </p>
            <button type="button" onClick={() => navigate('products')} className="text-sm font-medium text-[#039AA2] hover:text-[#053C60] cursor-pointer">
              Browse product catalog
            </button>
          </div>
          <div className="p-6 bg-white border border-[#E3EBEF] rounded-lg">
            <Package className="w-6 h-6 text-[#039AA2] mb-3" />
            <h2 className="text-xl font-semibold text-[#053C60] mb-2">Order & Policy Support</h2>
            <p className="text-sm text-[#647582] leading-relaxed mb-4">
              Review editable shipping, tracking, hygiene return rules, and cancellation guidelines before submitting an order question.
            </p>
            <div className="flex flex-wrap gap-4 text-sm font-medium text-[#039AA2]">
              <button type="button" onClick={() => navigate('shipping')} className="hover:text-[#053C60] cursor-pointer">Shipping Policy</button>
              <button type="button" onClick={() => navigate('returns')} className="hover:text-[#053C60] cursor-pointer">Return Policy</button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 py-14">
        <h2 className="text-2xl font-semibold text-[#053C60] mb-6">Frequently Asked Questions</h2>
        <Accordion
          items={[
            { id: 'cnt-1', question: 'Are these contact details live?', answer: 'No—email, phone, business hours, and mailing address are clearly marked editable placeholders ready to be updated prior to launch.' },
            { id: 'cnt-2', question: 'Can support provide individualized medical advice?', answer: 'No. Always consult your prescribing physician or qualified healthcare provider regarding diagnosis, pressure settings, or oxygen flow requirements.' },
          ]}
        />
      </section>

      {/* 11. Final Contact CTA */}
      <section className="bg-[#053C60] text-white py-14">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-3">Ready to return to the catalog?</h2>
          <button type="button" onClick={() => navigate('products')} className="mt-2 px-6 py-3 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] cursor-pointer">
            Shop Products
          </button>
        </div>
      </section>
    </div>
  );
}
