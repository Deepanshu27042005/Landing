import { Link } from "react-router-dom";

export default function Collaborations() {
  const ngos = [
    {
      name: "Clean Rivers Punjab",
      img: "https://images.pexels.com/photos/9246491/pexels-photo-9246491.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800",
      blurb: "Partnering on riverbank cleanups and waste segregation drives across cities and towns.",
      href: "#",
    },
    {
      name: "Green Schools Initiative",
      img: "https://images.pexels.com/photos/7656729/pexels-photo-7656729.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800",
      blurb: "Co‑creating eco‑clubs, sapling plantations, and environmental audits with schools.",
      href: "#",
    },
    {
      name: "Youth for Earth",
      img: "https://images.pexels.com/photos/9037596/pexels-photo-9037596.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800",
      blurb: "Mobilizing student volunteers for beach and park cleanups with climate awareness campaigns.",
      href: "#",
    },
  ];

  return (
    <section className="bg-neutral-50">
      <div className="container py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-emerald-900">Collaborations</h1>
          <p className="mt-3 text-foreground/70">NGOs and community groups we proudly work with to amplify real‑world impact.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {ngos.map((n) => (
            <div key={n.name} className="group relative overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md">
              <img src={n.img} alt={n.name} className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="p-4">
                <div className="text-lg font-semibold text-emerald-900">{n.name}</div>
                <p className="mt-1 text-sm text-foreground/70">{n.blurb}</p>
                <div className="mt-3">
                  <a href={n.href} className="text-sm font-semibold text-emerald-700 hover:underline">Learn more →</a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/#contact" className="inline-flex items-center rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:shadow-lg">Partner with us</Link>
        </div>
      </div>
    </section>
  );
}
