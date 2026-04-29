"use client";

import Image from "next/image";

const PLANTATIONS = [
  {
    title: "North Operations",
    description:
      "Our northern plantations deliver premium Cavendish bananas with consistent yield, supported by modern irrigation and advanced farming systems.",
    image: "/north.png",
  },
  {
    title: "South Operations",
    description:
      "Our southern farms focus on sustainable agriculture and community-driven production across fertile regions of Mindanao.",
    image: "/south.png",
  },
];

export default function Plantations() {
  return (
    <section
      id="plantations"
      className="relative py-28 bg-gradient-to-br from-green-950 via-green-900 to-green-950 scroll-mt-24"
    >
      {/* soft background glow (same style as Hero) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 20% 30%, rgba(250,204,21,0.08), transparent 55%)," +
            "radial-gradient(circle at 80% 70%, rgba(34,197,94,0.08), transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-yellow-400 mb-3">
            Plantation Network
          </p>

          <h2 className="font-display font-black text-white tracking-tight mb-4"
              style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
            Our <span className="text-yellow-400">Plantations</span>
          </h2>

          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
            Strategically located across Mindanao, ensuring consistent quality,
            sustainability, and year-round banana production.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {PLANTATIONS.map((item) => (
            <div
              key={item.title}
              className="group relative rounded-3xl overflow-hidden border border-white/10 bg-white/[0.04] backdrop-blur-md hover:-translate-y-1 transition-all duration-300 shadow-xl"
            >
              {/* IMAGE */}
              <div className="relative h-80 w-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              </div>

              {/* CONTENT */}
              <div className="absolute bottom-0 p-7">
                <h3 className="text-yellow-400 font-bold text-xl mb-2">
                  {item.title}
                </h3>

                <p className="text-white/75 text-sm leading-relaxed max-w-md">
                  {item.description}
                </p>

                {/* hover underline accent */}
                <div className="mt-4 h-[2px] w-0 group-hover:w-24 bg-yellow-400 transition-all duration-300" />
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}