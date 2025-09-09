export default function Play() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("game");
  const title = name ? `Play ${name}` : "Play";
  const facts = [
    "India recycles about 30% of its plastic — let’s boost that!",
    "Turning off lights can cut household energy use by 10%.",
    "A sapling can absorb ~20 kg of CO₂ annually as it grows.",
    "Composting kitchen waste reduces landfill methane.",
    "Carpooling reduces urban emissions and traffic.",
  ];

  return (
    <section className="bg-neutral-50">
      <div className="container py-16">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-arcade text-2xl md:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-foreground/70">Playable web builds coming soon. Meanwhile, gear up and learn tips while we prep the arena.</p>

          <div className="mt-6 rounded-2xl border bg-gradient-to-br from-emerald-100 via-yellow-100 to-sky-100 p-6 shadow-[0_0_24px_rgba(16,185,129,0.2)]">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border bg-white/80 p-4">
                <h2 className="font-semibold">Controls</h2>
                <ul className="mt-2 list-disc pl-5 text-sm space-y-1 text-foreground/80">
                  <li>Move: Arrow keys / WASD</li>
                  <li>Jump: Space</li>
                  <li>Interact/Answer: E or Enter</li>
                </ul>
              </div>
              <div className="rounded-xl border bg-white/80 p-4">
                <h2 className="font-semibold">Eco Facts</h2>
                <div className="mt-2 grid gap-2">
                  {facts.map((f, i) => (
                    <div key={i} className="rounded-lg bg-gradient-to-r from-emerald-50 to-emerald-100 p-3 text-sm shadow animate-pulse">
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 rounded-xl border border-dashed bg-white/70 p-6 text-center text-sm text-foreground/70">
              Arcade canvas loading soon — stay tuned for gameplay!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
