const SERVICES = [
  {
    icon:  "🌿",
    title: "Banana Production",
    desc:
      "Commercial cultivation of premium-grade Cavendish bananas across thousands of hectares of certified plantation land in Davao and surrounding regions.",
  },
  {
    icon:  "🚢",
    title: "Export & Logistics",
    desc:
      "End-to-end export management and shipping services connecting Philippine bananas to key markets across Asia, the Middle East, and beyond.",
  },
  {
    icon:  "💻",
    title: "IT & Management",
    desc:
      "In-house information technology and management consulting services that power efficient operations across the entire TriStar group of companies.",
  },
  {
    icon:  "🔬",
    title: "Agricultural Research",
    desc:
      "Dedicated laboratory and research services focused on crop health, disease prevention, soil management, and continuous varietal improvement.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-green-600 mb-3">
            What We Do
          </p>
          <h2
            id="services-heading"
            className="font-display font-black leading-[1.1] tracking-tight text-slate-900 mb-4"
            style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)" }}
          >
            Our Business <span className="text-green-600">Areas</span>
          </h2>
          <p className="text-[1.05rem] text-slate-600 max-w-xl mx-auto leading-[1.75]">
            TriStar operates across the full banana value chain — from farm to
            international market — supported by a suite of specialized service companies.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((svc) => (
            <article
              key={svc.title}
              className="group bg-slate-50 border border-green-100 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_48px_rgba(22,163,74,0.12)] hover:border-green-300 cursor-default"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-green-100 group-hover:bg-green-600 rounded-2xl flex items-center justify-center text-[28px] mb-5 transition-colors duration-300">
                {svc.icon}
              </div>

              <h3 className="font-display font-bold text-[1.15rem] text-slate-900 mb-2.5">
                {svc.title}
              </h3>
              <p className="text-[14px] text-slate-600 leading-[1.65]">{svc.desc}</p>

              <div className="mt-6 flex items-center gap-1 text-[13px] font-semibold text-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
