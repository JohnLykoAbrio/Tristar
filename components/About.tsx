import Link from "next/link";

const PILLARS = [
  { icon: "🚢", label: "Export & Shipping"      },
  { icon: "🔬", label: "Agricultural Research"  },
  { icon: "💻", label: "IT & Management"        },
  { icon: "🚛", label: "Transport & Logistics"  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-slate-50 py-24 px-6"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

        {/* ── Image frame ── */}
        <div className="relative">
          {/* Main frame */}
          <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-green-800 to-green-600 flex items-center justify-center relative">
            {/* Dot pattern overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #fff 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <span
              aria-hidden="true"
              className="text-[120px] relative z-10"
              style={{ filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.5))" }}
            >
              🍌
            </span>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl px-5 py-4 shadow-xl flex items-center gap-3 border border-green-50">
            <div className="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              🌱
            </div>
            <div>
              <strong className="font-display font-black text-[18px] text-green-700 block leading-none">
                Est. 1990s
              </strong>
              <span className="text-[11px] text-slate-500 font-medium">
                Davao, Philippines
              </span>
            </div>
          </div>

          {/* Accent square */}
          <div
            aria-hidden="true"
            className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl border-2 border-green-200/60 -z-10"
          />
        </div>

        {/* ── Content ── */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-green-600 mb-3">
            Who We Are
          </p>

          <h2
            id="about-heading"
            className="font-display font-black leading-[1.1] tracking-tight text-slate-900 mb-5"
            style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)" }}
          >
            Growing <span className="text-green-600">Bananas,</span>
            <br />
            Sustaining Futures
          </h2>

          <p className="text-[1.05rem] text-slate-600 leading-[1.8] mb-4">
            The TriStar Group of Banana Companies is the banana production and exporting
            arm of the JVA Group, based in Davao. While the group&apos;s major interest
            is in the commercial production of bananas for export, it also supports
            service companies in the fields of transport and logistics, management and
            information technology (IT), export marketing and shipping services, and
            agricultural research and laboratory services.
          </p>

          <p className="text-[1.05rem] text-slate-600 leading-[1.8] mb-8">
            We operate with a commitment to quality, sustainability, and the welfare of
            our farming communities — delivering world-class Philippine bananas to global
            markets.
          </p>

          {/* Pillars grid */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {PILLARS.map((p) => (
              <div
                key={p.label}
                className="bg-white border border-green-100 rounded-xl px-4 py-3.5 flex items-center gap-3 hover:border-green-300 hover:shadow-sm transition-all"
              >
                <span className="text-[22px] leading-none flex-shrink-0">{p.icon}</span>
                <span className="text-[13px] font-semibold text-slate-700">{p.label}</span>
              </div>
            ))}
          </div>

          <Link
            href="#"
            className="inline-flex items-center gap-1.5 text-green-600 hover:text-green-700 font-semibold text-[14px] border-b-[1.5px] border-green-200 hover:border-green-500 pb-0.5 transition-colors"
          >
            Read Our Full Story
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
