export default function Learning() {
  const modules = [
    {
      title: "Waste Management Basics",
      desc: "Reduce, reuse, recycle — interactive lessons with real‑world challenges.",
      img: "https://images.pexels.com/photos/19835567/pexels-photo-19835567.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800",
    },
    {
      title: "Water & Sanitation",
      desc: "Conserve water and keep rivers clean through scenario‑based learning.",
      img: "https://images.pexels.com/photos/9246491/pexels-photo-9246491.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800",
    },
    {
      title: "Biodiversity & Forests",
      desc: "Understand local flora and fauna, and how to protect habitats.",
      img: "https://images.pexels.com/photos/5371303/pexels-photo-5371303.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800",
    },
  ];

  return (
    <section className="bg-neutral-50">
      <div className="container py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-emerald-900">Learning</h1>
          <p className="mt-3 text-foreground/70">Short, engaging lessons aligned to curriculum — earn points as you learn.</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {modules.map((m) => (
            <div key={m.title} className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md">
              <img src={m.img} alt={m.title} className="aspect-[4/3] w-full object-cover" />
              <div className="p-4">
                <div className="text-lg font-semibold text-emerald-900">{m.title}</div>
                <p className="mt-1 text-sm text-foreground/70">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
