import Link from "next/link";
import Image from "next/image";


const STATS = [
  { value: "30+",   label: "Years of Excellence" },
  { value: "5,000+", label: "Hectares Cultivated" },
  { value: "20+",   label: "Export Markets"       },
];

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-700"
    >
      {/* Radial atmosphere */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 20% 80%, rgba(250,204,21,0.06) 0%, transparent 50%)," +
            "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.04) 0%, transparent 50%)," +
            "radial-gradient(circle at 50% 50%, rgba(74,222,128,0.04) 0%, transparent 60%)",
        }}
      />

      {/* Decorative circles */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[600px] h-[600px] border border-white/[0.04] rounded-full -top-40 -right-24" />
        <div className="absolute w-[400px] h-[400px] border border-white/[0.06] rounded-full -bottom-36 -left-24" />
        <div className="absolute w-[300px] h-[300px] border border-white/[0.03] rounded-full top-1/2 left-1/3 -translate-y-1/2" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pt-32 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 text-[11px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
            <span>★</span>
            <span>A Member of the JVA Group</span>
          </div>

          {/* Title */}
          <h1
  className="font-display font-black leading-[1.05] tracking-tight text-white mb-5"
  style={{ fontSize: "clamp(2.8rem, 6.5vw, 5rem)" }}
>
  TriStar
  <span
  className="block text-yellow-400"
  style={{ fontSize: "clamp(1.2rem, 2.5vw, 2rem)" }}
>
  Group of Banana Companies
</span>
</h1>

          {/* Tagline */}
          <p className="text-white/70 font-light leading-relaxed mb-8 max-w-lg"
             style={{ fontSize: "clamp(1rem, 1.8vw, 1.15rem)" }}>
            Davao&apos;s premier banana production and export company — growing quality
            fruit, building sustainable futures across Mindanao.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-14">
            <Link
              href="#about"
              className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-900 font-bold text-[15px] px-8 py-3.5 rounded-full transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(250,204,21,0.4)]"
            >
              Discover Our Story
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="#products"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-white/60 hover:bg-white/8 text-white font-semibold text-[15px] px-8 py-3.5 rounded-full transition-all"
            >
              View Products
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8">
            {STATS.map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-8">
                <div>
                  <span className="font-display font-black text-yellow-400 block leading-none"
                        style={{ fontSize: "2.2rem" }}>
                    {stat.value}
                  </span>
                  <span className="text-white/55 text-[11px] uppercase tracking-widest mt-1 block">
                    {stat.label}
                  </span>
                </div>
                {i < STATS.length - 1 && (
                  <div aria-hidden="true" className="w-10 h-px bg-white/15 hidden sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Floating banana visual */}
        <div
          aria-hidden="true"
          className="hidden lg:flex items-center justify-center"
        >
          <div className="relative w-80 h-80 xl:w-96 xl:h-96">
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full border border-white/[0.06] bg-white/[0.03]" />
            {/* Inner ring */}
            <div className="absolute inset-8 rounded-full border border-white/[0.05]" />
            <div className="absolute inset-0 flex items-center justify-center">
  <Image
    src="/bananalogo.jpg" // put your image in /public folder
    alt="Banana Product"
    width={1000}
    height={1000}
    className="object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
    priority
  />
</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/30 text-[11px] tracking-widest uppercase"
      >
        <span>Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
      </div>
    </section>
  );
}
