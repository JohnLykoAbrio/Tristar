import Link from "next/link";
import Image from "next/image";

const BUSINESS = [
  "Less-chemical Cavendish Bananas",
  "Upland Premia Bananas",
  "Regular Cavendish Bananas",
  "Brands: Gracio, Eco, Coop, Premia, Shizen-Okoku ®",
  "Marketing, Technical & Laboratory Services",
  "Hauling & Logistics",
  "Management Consultants; MIS/Accounting Services",
];

export default function FullStoryPage() {
  return (
    <div className="bg-white">

      {/* ── HERO SECTION (same feel as homepage) ── */}
      <section className="relative bg-gradient-to-br from-green-800 to-green-600 text-white px-6 py-28 overflow-hidden">

        {/* pattern */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="max-w-5xl mx-auto relative z-10">
          <p className="uppercase text-xs tracking-[0.2em] text-green-200 mb-3">
            Company Profile
          </p>

          <h1
            className="font-display font-black leading-tight tracking-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            TriStar Group of Banana Companies
          </h1>

          <p className="text-lg text-green-100 max-w-2xl leading-relaxed">
            A proudly Filipino-owned enterprise leading banana production,
            export, and sustainable agricultural innovation in the Philippines.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">

          {/* LEFT: TEXT */}
          <div>

            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Our Business
            </h2>

            <ul className="space-y-3 mb-10">
              {BUSINESS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-slate-600"
                >
                  <span className="text-green-600 mt-1">✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-6 text-slate-600 leading-relaxed">
              <div>
                <strong className="text-slate-900">Head Office:</strong>
                <p>
                  2/F JFM Corporate Center, 848 Atis St., Juna Subdivision,
                  Matina, Davao City, Philippines
                </p>
              </div>

              <div>
                <strong className="text-slate-900">Plantation:</strong>
                <p>Davao, Southern Mindanao, Philippines</p>
              </div>
            </div>

          </div>

          {/* RIGHT: VISUAL CARD (matches homepage style) */}
          <div className="relative">

            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-green-700 to-green-500 flex items-center justify-center relative shadow-xl">

              {/* pattern */}
              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #fff 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              
            </div>

            {/* floating badge (same style as About section) */}
            <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl px-5 py-4 shadow-xl flex items-center gap-3 border border-green-50">
              <div className="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
                🌱
              </div>
              <div>
                <strong className="font-black text-[18px] text-green-700 block leading-none">
                  Est. 1990s
                </strong>
                <span className="text-[11px] text-slate-500 font-medium">
                  Davao, Philippines
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto flex items-center gap-4">

          <Link
            href="/"
            className="px-5 py-2.5 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition"
          >
            ← Back to Home
          </Link>

        

        </div>
      </section>

    </div>
  );
}