import Link from "next/link";

const PRODUCTS = [
  {
    emoji: "🍌",
    name:    "Cavendish Gold",
    detail:  "Premium export-grade, uniform sizing & optimal Brix levels",
    tag:     "Export Ready",
    bg:      "from-green-950 to-green-800",
  },
  {
    emoji: "🌱",
    name:    "Organic Select",
    detail:  "Certified organic, chemical-free cultivation for premium markets",
    tag:     "Organic",
    bg:      "from-green-800 to-green-700",
  },
  {
    emoji: "📦",
    name:    "Packaged Bundles",
    detail:  "Retail-ready carton packing with custom branding options",
    tag:     "Retail",
    bg:      "from-amber-900 to-amber-700",
  },
];

export default function Products() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="bg-green-900 py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-yellow-400 mb-3">
              Our Products
            </p>
            <h2
              id="products-heading"
              className="font-display font-black leading-[1.1] tracking-tight text-white"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)" }}
            >
              Premium{" "}
              <span className="text-green-300">Banana</span>{" "}
              Varieties
            </h2>
          </div>
          <Link
            href="#"
            className="text-yellow-400 hover:text-yellow-300 text-[14px] font-semibold transition-colors self-start sm:self-auto"
          >
            View All Products →
          </Link>
        </div>

        {/* Product cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
          {PRODUCTS.map((p) => (
            <article
              key={p.name}
              className="group rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Image area */}
              <div
                className={`relative w-full aspect-[4/3] bg-gradient-to-br ${p.bg} flex items-center justify-center text-[80px]`}
              >
                <span
                  aria-hidden="true"
                  className="transition-transform duration-500 group-hover:scale-110"
                  style={{ filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.5))" }}
                >
                  {p.emoji}
                </span>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Info area */}
              <div className="bg-white/[0.06] border border-white/[0.08] px-5 py-4">
                <h3 className="font-display font-bold text-[1.1rem] text-white mb-1">
                  {p.name}
                </h3>
                <p className="text-[13px] text-white/55 leading-snug">{p.detail}</p>
                <span className="inline-block mt-3 bg-yellow-400/15 text-yellow-300 text-[11px] font-bold px-3 py-1 rounded-lg border border-yellow-400/25 tracking-wide uppercase">
                  {p.tag}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Featured strip */}
        <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <span aria-hidden="true" className="text-[56px] leading-none flex-shrink-0">🌾</span>
          <div className="flex-1">
            <h3 className="font-display font-black text-[1.6rem] text-white mb-1">
              Plantation Tours Available
            </h3>
            <p className="text-[14px] text-white/55">
              Visit our certified Davao plantations and see the TriStar quality process
              firsthand.
            </p>
          </div>
          <Link
            href="#footer"
            className="flex-shrink-0 bg-yellow-400 hover:scale-[1.03] text-green-900 font-bold text-[14px] px-6 py-3 rounded-full transition-transform"
          >
            Inquire Now
          </Link>
        </div>
      </div>
    </section>
  );
}
