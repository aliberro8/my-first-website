import { useState } from "react";

function TeamCard({ name, role, file }: { name: string; role: string; file: string }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(/[\s.]+/)
    .map((s) => s[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="rounded-xl border border-white/10 bg-neutral-900 p-3 text-center xs:p-4 sm:p-6">
      {!failed ? (
        <img
          src={`/images/${file}`}
          alt={name}
          className="mx-auto h-16 w-16 rounded-full object-cover ring-4 ring-yellow-400/40 xs:h-20 xs:w-20 sm:h-24 sm:w-24"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-yellow-400 text-lg font-black text-black ring-4 ring-yellow-400/40 xs:h-20 xs:w-20 xs:text-xl sm:h-24 sm:w-24 sm:text-2xl">
          {initials}
        </div>
      )}
      <h3 className="mt-1.5 text-sm font-black xs:mt-2 xs:text-base sm:mt-3 sm:text-xl">{name}</h3>
      <p className="text-xs font-semibold text-yellow-400 xs:text-sm">{role}</p>
    </div>
  );
}

export default function About() {
  const team = [
    { n: "ALI.B", r: "Founder & CEO", file: "ali_b.jpg" },
    { n: "ADAM.B", r: "Founder & CEO", file: "adam_b.jpg" },
    { n: "ALI.K", r: "Lead Coach", file: "ali_k.jpg" },
  ];

  const journey = [
    {
      y: "2020",
      t: "The Beginning",
      d:
        "What started as a small idea in a home garage quickly became a mission: to build a trusted online destination for high-quality gym and fitness products. With passion, dedication, and a clear vision, we took the first step toward creating something meaningful for athletes and fitness enthusiasts.",
    },
    {
      y: "2022",
      t: "Launching Our First Collection",
      d:
        "After months of planning and selecting products carefully, our website officially launched. Our first collection of gym essentials and supplements reached customers and quickly gained attention for quality, reliability, and customer-focused service.",
    },
    {
      y: "2024",
      t: "Earning Customer Trust",
      d:
        "As our community grew, so did our reputation. Thousands of customers chose our products and shared positive experiences. Their support and trust helped us grow into a reliable name in fitness, built on consistency and product quality.",
    },
    {
      y: "2026",
      t: "Growing Beyond Borders",
      d:
        "Today, we proudly serve a growing fitness community around the world. With thousands of satisfied customers and expanding product collections, our website continues to grow stronger while staying committed to helping athletes achieve their goals with products they can trust.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-3 py-6 xs:py-8 sm:py-12 sm:px-6 lg:px-8">
      <p className="text-[9px] font-bold uppercase tracking-wider text-yellow-400 xs:text-[10px] sm:text-sm">About Us</p>
      <h1 className="mt-1 text-xl font-black xs:text-2xl sm:text-4xl md:text-5xl">Built by athletes, for athletes.</h1>

      <div className="mt-4 grid gap-4 xs:mt-5 xs:gap-5 sm:mt-10 md:grid-cols-2 md:gap-10">
        <div>
          <h2 className="text-base font-bold xs:text-lg sm:text-2xl">Our Mission</h2>
          <p className="mt-1.5 text-xs text-white/75 leading-relaxed xs:mt-2 xs:text-sm sm:mt-3">
            Fuel Your Fitness started in a garage gym with a simple goal: deliver supplements
            powerful enough for pro athletes, but priced for everyone. We obsess over
            ingredients, testing, and transparency — because what you put in your body matters.
          </p>
        </div>
        <div>
          <h2 className="text-base font-bold xs:text-lg sm:text-2xl">What Drives Us</h2>
          <p className="mt-1.5 text-xs text-white/75 leading-relaxed xs:mt-2 xs:text-sm sm:mt-3">
            We believe the gym is the great equalizer. No matter your background or starting
            point, the iron always tells the truth. Our job is to make sure you have the fuel,
            recovery, and gear to keep showing up — rep after rep, day after day.
          </p>
        </div>
      </div>

      {/* Our Journey */}
      <h2 className="mt-6 text-base font-bold xs:mt-8 xs:text-lg sm:mt-16 sm:text-2xl">Our Journey</h2>
      <ol className="relative mt-3 border-l-2 border-yellow-400/40 pl-3 xs:mt-4 xs:pl-4 sm:mt-6 sm:pl-6">
        {journey.map((s) => (
          <li key={s.y} className="mb-4 last:mb-0 xs:mb-5 sm:mb-10">
            <span className="absolute -left-2 grid h-4 w-4 place-items-center rounded-full bg-yellow-400 xs:-left-2" />
            <div className="text-[9px] font-bold uppercase tracking-wider text-yellow-400 xs:text-[10px] sm:text-xs">
              {s.y} — <span className="text-white">{s.t}</span>
            </div>
            <p className="mt-0.5 text-xs text-white/75 leading-relaxed xs:mt-1 xs:text-sm sm:mt-2">{s.d}</p>
          </li>
        ))}
      </ol>

      {/* Team */}
      <h2 className="mt-6 text-base font-bold xs:mt-8 xs:text-lg sm:mt-16 sm:text-2xl">Meet the Team</h2>
      <div className="mt-3 grid gap-3 xs:mt-4 xs:gap-4 sm:mt-6 sm:gap-6 sm:grid-cols-3">
        {team.map((p) => (
          <TeamCard key={p.n} name={p.n} role={p.r} file={p.file} />
        ))}
      </div>
    </div>
  );
}
