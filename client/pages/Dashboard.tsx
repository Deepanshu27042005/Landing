export default function Dashboard() {
  const stats = [
    { label: "Surya Points", value: 1240, color: "bg-gradient-to-br from-yellow-200 to-amber-300" },
    { label: "Neer Points", value: 980, color: "bg-gradient-to-br from-sky-200 to-cyan-300" },
    { label: "Streak", value: 12, color: "bg-gradient-to-br from-emerald-200 to-green-300" },
  ];
  const badges = ["Recycler", "River Ranger", "Tree Planter", "Quiz Master"];

  return (
    <section className="bg-neutral-50">
      <div className="container py-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-arcade text-2xl md:text-4xl">Player Dashboard</h1>
          <p className="mt-2 text-sm text-foreground/70">Your progress, badges, and quests — all in one place.</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className={`rounded-2xl border ${s.color} p-6 shadow transition hover:shadow-xl`}>
                <div className="text-xs uppercase opacity-70">{s.label}</div>
                <div className="mt-2 text-3xl font-extrabold">{s.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border bg-white p-6">
              <h2 className="font-semibold">Badges</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {badges.map((b) => (
                  <span key={b} className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900 shadow">{b}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border bg-white p-6">
              <h2 className="font-semibold">Quests</h2>
              <ul className="mt-2 list-disc pl-5 text-sm space-y-1 text-foreground/80">
                <li>Complete 3 quizzes this week</li>
                <li>Recycle 10 items at home</li>
                <li>Plant a sapling and upload a photo</li>
              </ul>
            </div>
            <div className="rounded-2xl border bg-white p-6">
              <h2 className="font-semibold">Leaderboard</h2>
              <ol className="mt-2 list-decimal pl-5 text-sm space-y-1">
                <li>You — 2220 pts</li>
                <li>Aria — 2100 pts</li>
                <li>Dev — 1980 pts</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
