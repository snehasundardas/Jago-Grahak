import { useEffect, useState } from "react";

const slides = [
  {
    title: "File complaints in seconds",
    subtitle: "Guided forms with validation keep submissions clean.",
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
  },
  {
    title: "Track status live",
    subtitle: "Dashboard shows latest updates and analytics snapshots.",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
  },
  {
    title: "Voice-powered search",
    subtitle: "Say “search by name” or “filter by status” to find cases.",
    gradient: "from-amber-500 via-orange-500 to-rose-500",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4200);
    return () => clearInterval(id);
  }, []);

  const current = slides[index];

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-lg bg-gradient-to-r text-white p-6 md:p-10 h-48 flex items-center"
      style={{ backgroundImage: `linear-gradient(120deg, rgba(0,0,0,0.35), rgba(0,0,0,0.15))` }}>
      <div className={`absolute inset-0 bg-gradient-to-r ${current.gradient} opacity-90`} aria-hidden />
      <div className="relative z-10 space-y-2">
        <p className="text-sm uppercase tracking-wide text-white/80">Jago Grahak</p>
        <h2 className="text-2xl md:text-3xl font-bold drop-shadow-sm">{current.title}</h2>
        <p className="text-white/90 text-sm md:text-base">{current.subtitle}</p>
      </div>
      <div className="absolute bottom-4 right-4 flex gap-2">
        {slides.map((_, i) => (
          <span
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-6 rounded-full cursor-pointer transition-all ${
              i === index ? "bg-white" : "bg-white/50"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}


