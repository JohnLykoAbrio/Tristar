const ITEMS = [
  "Banana Production & Export",
  "Agricultural Research & Innovation",
  "Transport & Logistics",
  "IT & Management Services",
  "JVA Group Member",
  "Davao-Based Operations",
  "Sustainable Agriculture",
  "Premium Cavendish Bananas",
];

export default function Ticker() {
  // Duplicate for seamless loop
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="bg-green-800 text-green-100 py-3 overflow-hidden"
    >
      <div className="flex gap-12 animate-ticker whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="text-[13px] font-medium tracking-wide flex-shrink-0">
            <span className="text-yellow-400 mr-2 text-[10px]">★</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
