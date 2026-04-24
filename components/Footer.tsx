import Link from "next/link";

const QUICK_LINKS = [
  { label: "About Us",           href: "#about"    },
  { label: "Plantations",        href: "#"         },
  { label: "Support Groups",     href: "#"         },
  { label: "News & Updates",     href: "#news"     },
  { label: "Career Opportunities", href: "#"       },
];

const SERVICES = [
  { label: "Banana Production",    href: "#services" },
  { label: "Export & Logistics",   href: "#services" },
  { label: "IT & Management",      href: "#services" },
  { label: "Agricultural Research",href: "#services" },
  { label: "Laboratory Services",  href: "#"         },
];

const CONTACT = [
  { icon: "📍", text: "Davao City, Philippines", href: "#" },
  { icon: "📞", text: "+63 (82) 000-0000",       href: "tel:+63820000000" },
  { icon: "✉️", text: "info@tristar.com.ph",     href: "mailto:info@tristar.com.ph" },
  { icon: "🌐", text: "Economy & FOREX",          href: "#" },
  { icon: "⛅", text: "Weather Monitoring",        href: "#" },
];

const SOCIALS = [
  { label: "Facebook", short: "f",  href: "#" },
  { label: "LinkedIn", short: "in", href: "#" },
  { label: "Twitter",  short: "𝕏",  href: "#" },
  { label: "YouTube",  short: "▶",  href: "#" },
];

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white mb-5">
        {title}
      </h3>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="text-[13.5px] text-white/55 hover:text-green-400 transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-slate-900">

      {/* Top grid */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 xl:gap-14">

        {/* Brand */}
        <div>
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 bg-green-700 rounded-lg flex items-center justify-center text-yellow-400 text-lg font-bold select-none">
              ★
            </div>
            <span className="font-display font-black text-[22px] tracking-tight text-white leading-none">
              Tri<span className="text-green-400">Star</span>
            </span>
          </div>

          <p className="text-[13.5px] text-white/55 leading-[1.75] mb-6 max-w-xs">
            The banana production and exporting arm of the JVA Group, based in Davao,
            Philippines. Committed to quality, sustainability, and community.
          </p>

          {/* Socials */}
          <div className="flex gap-2.5">
            {SOCIALS.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-9 h-9 rounded-lg bg-white/[0.07] border border-white/10 flex items-center justify-center text-[14px] text-white/60 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all"
              >
                {s.short}
              </Link>
            ))}
          </div>

          {/* JVA badge */}
          <div className="mt-8 inline-flex items-center gap-2 bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5">
            <span className="text-green-400 text-[18px]">🌿</span>
            <span className="text-[12px] text-white/50">
              A proud member of the <strong className="text-white/70 font-semibold">JVA Group</strong>
            </span>
          </div>
        </div>

        <FooterCol title="Company"  items={QUICK_LINKS} />
        <FooterCol title="Services" items={SERVICES}    />

        {/* Contact */}
        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white mb-5">
            Contact
          </h3>
          <ul className="flex flex-col gap-3">
            {CONTACT.map((c) => (
              <li key={c.text}>
                <Link
                  href={c.href}
                  className="flex items-start gap-2.5 text-[13.5px] text-white/55 hover:text-green-400 transition-colors group"
                >
                  <span className="mt-0.5 text-[14px] flex-shrink-0">{c.icon}</span>
                  <span>{c.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[12.5px] text-white/35">
            © {year} TriStar Group of Banana Companies. All rights reserved.
            A member of the JVA Group.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Sitemap"].map((t) => (
              <Link
                key={t}
                href="#"
                className="text-[12px] text-white/35 hover:text-green-400 transition-colors"
              >
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
