import { Link, NavLink } from "react-router-dom";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "px-2.5 py-1.5 rounded-md text-xs font-medium transition-all duration-200 cursor-pointer",
    isActive
      ? "bg-neutral-200 text-emerald-900"
      : "text-foreground/70 hover:text-emerald-900 hover:bg-neutral-200/70 focus-visible:bg-neutral-200/80 hover:shadow-none",
  );

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full text-emerald-900 border-b border-emerald-200 backdrop-blur supports-[backdrop-filter]:bg-emerald-50/70">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-lg">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white text-emerald-700">GX</span>
          <span>GreenXP</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 ml-auto">
          <a href="/#contributions" className={navLinkClass({ isActive: false })}>Contributions</a>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className={navLinkClass({ isActive: false })}>
                <span className="inline-flex items-center gap-1">Services <ChevronDown className="h-3.5 w-3.5" /></span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem asChild>
                <Link to="/games">Games</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/quizzes">Quiz</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/learning">Learning</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Link to="/collaborations" className={navLinkClass({ isActive: false })}>Collaborations</Link>
          <a href="https://xpdashboard.netlify.app/" target="_blank" rel="noopener" className={navLinkClass({ isActive: false })}>Dashboard</a>
          <a href="/#about" className={navLinkClass({ isActive: false })}>About</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container grid gap-6 py-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-extrabold text-lg">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white text-emerald-700">GX</span>
            <span>GreenXP</span>
          </div>
          <p className="mt-3 text-sm text-foreground/70">
            Eco‑friendly gaming for learning. Made in India.
          </p>
        </div>
        <div className="md:col-span-2">
          <h3 className="text-sm font-semibold">Contact</h3>
          <p className="mt-3 text-sm text-foreground/70">For partnerships and schools onboarding: hello@greenxp.example</p>
        </div>
      </div>
      <div className="border-t">
        <div className="container flex flex-col items-center justify-center gap-1 py-4 text-xs text-foreground/60 text-center">
          <span>© {new Date().getFullYear()} GreenXP</span>
          <span>Made for SIH — Ministry of Punjab</span>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col bg-gradient-to-b from-secondary/40 via-background to-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
