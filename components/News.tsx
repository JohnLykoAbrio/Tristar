import Link from "next/link";
import Image from "next/image";

const FEATURED = {
  tag:     "Export",
  title:   "TriStar Expands Export Operations to New Asian Markets",
  excerpt:
    "TriStar Group has secured new long-term supply agreements with major importers in South Korea and Vietnam, expanding its export footprint significantly across Southeast and East Asia.",
  date:    "April 2026",
 
};

const NEWS_ITEMS = [
  {
    tag:   "Sustainability",
    title: "New Organic Certification Achieved for Davao North Plantation",
    date:  "March 2026",
  },
  {
    tag:   "Research",
    title: "TriStar Lab Partners with UPLB on Banana Disease Resistance Study",
    date:  "February 2026",
  },
  {
    tag:   "Community",
    title: "Annual Farmer Support Program Benefits 1,200 Smallholder Families",
    date:  "January 2026",
  },
  {
    tag:   "Careers",
    title: "TriStar Announces 80 New Positions Across Davao Operations",
    date:  "December 2025",
  },
];

const TAG_COLORS: Record<string, string> = {
  Export:        "bg-green-100 text-green-700",
  Sustainability: "bg-teal-100 text-teal-700",
  Research:      "bg-blue-100 text-blue-700",
  Community:     "bg-purple-100 text-purple-700",
  Careers:       "bg-amber-100 text-amber-700",
};

export default function News() {
  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="bg-slate-50 py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-green-600 mb-3">
              Latest Updates
            </p>
            <h2
              id="news-heading"
              className="font-display font-black leading-[1.1] tracking-tight text-slate-900"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)" }}
            >
              News &amp; <span className="text-green-600">Announcements</span>
            </h2>
          </div>
          <Link
            href="#"
            className="text-green-600 hover:text-green-700 text-[14px] font-semibold transition-colors self-start sm:self-auto"
          >
            View All News →
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">

          {/* Featured */}
          <article className="bg-white rounded-2xl overflow-hidden border border-green-100 hover:shadow-[0_12px_40px_rgba(22,163,74,0.10)] transition-shadow">
            <div className="relative h-52 overflow-hidden" aria-hidden="true">
  <Image
    src="/banana_industry.jpg" // 👉 put your image in /public/images/
    alt="TriStar export operations"
    fill
    className="object-cover"
    priority
  />

  {/* Optional overlay (keeps your green brand feel) */}
  <div className="absolute inset-0 bg-gradient-to-br from-green-900/60 to-green-600/40" />
</div>
            <div className="p-7">
              <span
                className={`inline-block text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-lg mb-4 ${TAG_COLORS[FEATURED.tag] ?? "bg-green-100 text-green-700"}`}
              >
                {FEATURED.tag}
              </span>
              <h3 className="font-display font-bold text-[1.3rem] text-slate-900 leading-[1.3] mb-3">
                {FEATURED.title}
              </h3>
              <p className="text-[14px] text-slate-600 leading-[1.65] mb-5">
                {FEATURED.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-slate-500 font-medium">
                  📅 {FEATURED.date}
                </span>
                <Link
                  href="#"
                  className="text-green-600 hover:text-green-700 text-[13px] font-bold transition-colors"
                >
                  Read More →
                </Link>
              </div>
            </div>
          </article>

          {/* Sidebar list */}
          <div className="flex flex-col gap-4">
            {NEWS_ITEMS.map((item) => (
              <article
                key={item.title}
                className="bg-white rounded-xl p-5 border border-green-100 hover:border-green-400 hover:shadow-[0_4px_16px_rgba(22,163,74,0.08)] transition-all cursor-pointer"
              >
                <span
                  className={`inline-block text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-lg mb-2.5 ${TAG_COLORS[item.tag] ?? "bg-green-100 text-green-700"}`}
                >
                  {item.tag}
                </span>
                <h3 className="text-[14px] font-semibold text-slate-800 leading-[1.4] mb-2">
                  {item.title}
                </h3>
                <span className="text-[12px] text-slate-500">📅 {item.date}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
