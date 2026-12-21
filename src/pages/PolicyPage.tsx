import { BRAND } from '../data/brand';
import { PolicySection } from '../data/policies';
import { useStore } from '../context/StoreContext';
import { Accordion } from '../components/ui/Accordion';

interface PolicyPageProps {
  title: string;
  subtitle: string;
  sections: PolicySection[];
  showReturnExtras?: boolean;
}

export function PolicyPage({ title, subtitle, sections, showReturnExtras = false }: PolicyPageProps) {
  const { navigate } = useStore();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(`policy-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white">
      <section className="bg-[#F5FAFC] border-b border-[#E3EBEF] py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-xs font-medium text-[#039AA2] mb-2">Company Policy · {BRAND.name}</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#053C60] mb-3">{title}</h1>
          <p className="text-base text-[#647582] max-w-2xl leading-relaxed mb-4">{subtitle}</p>
          <p className="text-xs text-[#647582]">Last Updated: {BRAND.placeholders.lastUpdated}</p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Table of Contents */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-[#F8FBFC] border border-[#E3EBEF] rounded-lg p-5">
          <h2 className="text-xs font-semibold text-[#053C60] mb-3">Table of Contents</h2>
          <nav className="space-y-1.5" aria-label="Policy table of contents">
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToSection(s.id)}
                className="block w-full text-left text-xs text-[#647582] hover:text-[#039AA2] py-1 transition-colors cursor-pointer"
              >
                {s.title}
              </button>
            ))}
          </nav>
        </aside>

        {/* Legal Document Content */}
        <article className="lg:col-span-9 max-w-[78ch] space-y-10">
          {showReturnExtras && (
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pb-6 border-b border-[#E3EBEF]">
              {[
                { step: 'Step 01', label: 'Submit RMA Request' },
                { step: 'Step 02', label: 'Receive Approval' },
                { step: 'Step 03', label: 'Ship Sealed Package' },
                { step: 'Step 04', label: 'Inspection & Refund' },
              ].map((st) => (
                <div key={st.step} className="p-4 bg-[#F5FAFC] border border-[#E3EBEF] rounded-lg">
                  <p className="text-xs font-medium text-[#039AA2]">{st.step}</p>
                  <p className="text-sm font-semibold text-[#053C60] mt-1">{st.label}</p>
                </div>
              ))}
            </div>
          )}

          {sections.map((sec) => (
            <section key={sec.id} id={`policy-${sec.id}`} className="scroll-mt-24 pb-8 border-b border-[#E3EBEF] last:border-b-0">
              <h2 className="text-xl font-semibold text-[#053C60] mb-3">{sec.title}</h2>
              <div className="space-y-3 text-[15px] text-[#647582] leading-relaxed">
                {sec.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                {sec.bullets && (
                  <ul className="list-disc pl-5 space-y-1.5 pt-1">
                    {sec.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

          {showReturnExtras && (
            <div className="pt-4">
              <h2 className="text-xl font-semibold text-[#053C60] mb-4">Return & Refund FAQ</h2>
              <Accordion
                items={[
                  { id: 'ret-1', question: 'Why are opened CPAP masks restricted?', answer: 'For health and hygiene compliance, unsealed masks, pillows, cushions, and headgear cannot generally be resold once opened unless defective or shipped in error.' },
                  { id: 'ret-2', question: 'Where do I enter confirmed return windows?', answer: 'Replace every bracketed [Editable Placeholder] directly inside the policy data prior to launching your live WooCommerce store.' },
                ]}
              />
            </div>
          )}

          <div className="p-6 bg-[#F5FAFC] border border-[#E3EBEF] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-[#053C60]">Have a question about this policy?</h3>
              <p className="text-xs text-[#647582] mt-1">Contact support using the editable contact form.</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#039AA2] rounded-md hover:bg-[#027E85] whitespace-nowrap cursor-pointer"
            >
              Contact Support
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
