import { Link } from "react-router-dom";
import { Play } from "lucide-react";

export default function Games() {
  const games = [
    { title: "Eco‑Sort", href: "/play?game=Eco%E2%80%91Sort", img: "https://images.pexels.com/photos/33194532/pexels-photo-33194532.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900" },
    { title: "Cleaning Champs", href: "/play?game=Cleaning%20Champs", img: "https://images.pexels.com/photos/2990641/pexels-photo-2990641.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900" },
    { title: "Man vs Trash", href: "/play?game=Man%20vs%20Trash", img: "https://images.pexels.com/photos/18069362/pexels-photo-18069362.png?auto=compress&cs=tinysrgb&w=1200&h=900" },
    { title: "Forest Guardian", href: "/play?game=Forest%20Guardian", img: "https://images.pexels.com/photos/19835567/pexels-photo-19835567.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900" },
    { title: "Ocean Rescue", href: "/play?game=Ocean%20Rescue", img: "https://images.pexels.com/photos/33194532/pexels-photo-33194532.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900" },
    { title: "Solar Squad", href: "/play?game=Solar%20Squad", img: "https://images.pexels.com/photos/18328908/pexels-photo-18328908.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900" },
    { title: "Recycle Rush", href: "/play?game=Recycle%20Rush", img: "https://images.pexels.com/photos/2990641/pexels-photo-2990641.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900" },
    { title: "Nature Lab", href: "/play?game=Nature%20Lab", img: "https://images.pexels.com/photos/8472009/pexels-photo-8472009.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900" },
    { title: "River Rangers", href: "/play?game=River%20Rangers", img: "https://images.pexels.com/photos/9246491/pexels-photo-9246491.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900" },
  ];

  return (
    <section className="bg-neutral-50">
      <div className="container py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-emerald-900 font-arcade">Games</h1>
          <p className="mt-3 text-foreground/70">Play and learn with eco‑themed adventures. Choose a game to begin.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {games.map((g) => (
            <div key={g.title} className="group relative overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-xl hover:rotate-1">
              <img src={g.img} alt={g.title} className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105 pixelate" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <Link to={g.href} target="_blank" rel="noopener" className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-lg">
                  <Play className="h-4 w-4" />
                  <span>Play {g.title}</span>
                </Link>
              </div>
              <div className="absolute left-3 bottom-3 font-arcade text-[10px] uppercase tracking-wide text-white [text-shadow:0_1px_2px_rgba(0,0,0,.9)]">{g.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
