import { VENDOR_PARTNERS } from '../data/surkioData';

export default function VendorTrustStrip({ onSelectVendor }) {
  const handlePick = (id) => {
    const mapped = id === 'Management' ? 'PMI & Axelos' : id;
    onSelectVendor(mapped);
    const el = document.getElementById('programs');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-white border-b border-slate-200 py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-slate-500">
            Global Certification Alignment Across Leading Technology &amp; Management Vendors
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {VENDOR_PARTNERS.map((vendor) => (
            <button
              key={vendor.id}
              type="button"
              onClick={() => handlePick(vendor.id)}
              className="group text-left p-3.5 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-surkio-blue hover:shadow-cardHover transition flex flex-col justify-between"
            >
              <div>
                <div
                  className={`h-1.5 w-10 rounded-full bg-gradient-to-r ${vendor.badgeColor} mb-2.5`}
                />
                <p className="text-sm font-extrabold text-slate-900 group-hover:text-surkio-blue transition">
                  {vendor.name}
                </p>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-snug">
                {vendor.specialty}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
