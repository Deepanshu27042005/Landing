export default function Quizzes() {
  const categories = [
    { title: "Water & Sanitation", color: "bg-neer text-neer-foreground" },
    { title: "Energy & Climate", color: "bg-surya text-surya-foreground" },
    { title: "Waste Management", color: "bg-primary text-primary-foreground" },
    { title: "Biodiversity", color: "bg-accent text-accent-foreground" },
    { title: "All In One Quiz", color: "bg-gradient-to-br from-emerald-200 to-green-300 text-emerald-900" },
  ];

  return (
    <section className="container py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-extrabold tracking-tight">Quizzes</h1>
        <p className="mt-3 text-foreground/70">
          Age-appropriate quizzes aligned to NCERT and India-wide environmental topics. Pick a category to start.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {categories.map((c) => {
            const content = (
              <>
                <div className="text-lg font-semibold">{c.title}</div>
                <div className="mt-2 text-sm opacity-90">10 questions • 5 min</div>
              </>
            );
            if (c.title === "All In One Quiz") {
              return (
                <a
                  key={c.title}
                  href="https://xpquizz.netlify.app/"
                  target="_blank"
                  rel="noopener"
                  className={`rounded-xl border p-6 text-left shadow-sm transition hover:shadow ${c.color}`}
                >
                  {content}
                </a>
              );
            }
            return (
              <button
                key={c.title}
                className={`rounded-xl border p-6 text-left shadow-sm transition hover:shadow ${c.color}`}
              >
                {content}
              </button>
            );
          })}
        </div>

        <div className="mt-10 rounded-xl border p-6">
          <h2 className="font-semibold">Scoring</h2>
          <ul className="mt-2 list-disc pl-5 text-sm space-y-1 text-foreground/80">
            <li>Correct answers grant points and unlock learning cards for streaks.</li>
            <li>Explanations provided instantly for every incorrect answer.</li>
            <li>Progress contributes to school and district leaderboards.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
