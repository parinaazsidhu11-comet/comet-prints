import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Menu, Package, X, Zap } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Button } from "./Button";

function CometLogo() {
  return (
    <Link
      to="/"
      className="flex items-center group"
      aria-label="Comet Prints — Home"
    >
      <img
        src="/assets/images/comet-logo.svg"
        alt="Comet Prints"
        width={140}
        height={40}
        className="logo-svg h-10 w-auto object-contain"
      />
    </Link>
  );
}

const NAV_LINKS = [
  { to: "/shop", label: "Shop", framesCategory: false },
  { to: "/shop", label: "Frames", framesCategory: true },
  { to: "/orders", label: "My Orders", framesCategory: false },
];

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { isAuthenticated, isLoggingIn, login, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouterState();
  const navigate = useNavigate();
  const currentPath = router.location.pathname;
  const rawSearch =
    typeof router.location.search === "string" ? router.location.search : "";

  function isFramesSearch() {
    return rawSearch.includes("category=frames");
  }

  function handleNavClick(link: (typeof NAV_LINKS)[number]) {
    if (link.framesCategory) {
      navigate({ to: "/shop", search: { category: "frames" } });
    } else {
      navigate({ to: link.to as "/" });
    }
    setMenuOpen(false);
  }

  function isLinkActive(link: (typeof NAV_LINKS)[number]) {
    if (link.framesCategory) {
      return currentPath === "/shop" && isFramesSearch();
    }
    if (link.to === "/shop") {
      return currentPath === "/shop" && !isFramesSearch();
    }
    return currentPath === link.to || currentPath.startsWith(`${link.to}/`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b border-border shadow-subtle">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <CometLogo />

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = isLinkActive(link);
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-smooth ${isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}
                  data-ocid={`nav-${link.label.toLowerCase().replace(/ /g, "-")}`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Auth + CTA */}
          <div className="flex items-center gap-2">
            <Link to="/order" className="hidden sm:block">
              <Button variant="cta" size="sm" data-ocid="nav-order-cta">
                <Zap className="h-3.5 w-3.5" />
                Order Now
              </Button>
            </Link>

            {isAuthenticated ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                data-ocid="nav-logout-btn"
                className="hidden md:inline-flex"
              >
                Sign Out
              </Button>
            ) : (
              <Button
                variant="secondary"
                size="sm"
                onClick={login}
                loading={isLoggingIn}
                data-ocid="nav-login-btn"
                className="hidden md:inline-flex"
              >
                Sign In
              </Button>
            )}

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden p-2 rounded-lg hover:bg-muted transition-smooth"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-border bg-card/95 backdrop-blur-md px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => {
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-foreground hover:bg-muted transition-smooth w-full text-left"
                >
                  {link.to === "/orders" && <Package className="h-4 w-4" />}
                  {link.label}
                </button>
              );
            })}
            <div className="pt-2 pb-1 border-t border-border flex gap-2">
              <Link
                to="/order"
                className="flex-1"
                onClick={() => setMenuOpen(false)}
              >
                <Button
                  variant="cta"
                  size="sm"
                  className="w-full"
                  data-ocid="mobile-order-cta"
                >
                  <Zap className="h-3.5 w-3.5" />
                  Order Now
                </Button>
              </Link>
              {isAuthenticated ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="flex-1"
                >
                  Sign Out
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={login}
                  loading={isLoggingIn}
                  className="flex-1"
                  data-ocid="mobile-login-btn"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 bg-background">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <CometLogo />
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                Premium quality printouts and frames delivered to your door in
                minutes. Because waiting hours is so last decade.
              </p>
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground text-sm mb-4 tracking-widest uppercase">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {[
                  { to: "/" as const, label: "Home", frames: false },
                  { to: "/shop" as const, label: "Shop Papers", frames: false },
                  {
                    to: "/shop" as const,
                    label: "Frames & Gifting",
                    frames: true,
                  },
                  { to: "/orders" as const, label: "My Orders", frames: false },
                  {
                    to: "/order" as const,
                    label: "Place Order",
                    frames: false,
                  },
                ].map((l) => (
                  <li key={l.label}>
                    {l.frames ? (
                      <button
                        type="button"
                        onClick={() =>
                          navigate({
                            to: "/shop",
                            search: { category: "frames" },
                          })
                        }
                        className="text-sm text-muted-foreground hover:text-foreground transition-smooth text-left"
                      >
                        {l.label}
                      </button>
                    ) : (
                      <Link
                        to={l.to}
                        className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground text-sm mb-4 tracking-widest uppercase">
                Delivery Promise
              </h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Zap className="h-3.5 w-3.5 text-accent flex-shrink-0" />
                  Orders ready in 15–30 minutes
                </p>
                <p className="flex items-center gap-2">
                  <Zap className="h-3.5 w-3.5 text-accent flex-shrink-0" />
                  Premium paper & frames, every time
                </p>
                <p className="flex items-center gap-2">
                  <Zap className="h-3.5 w-3.5 text-accent flex-shrink-0" />
                  Real-time order tracking
                </p>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-2">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Comet Prints. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                className="underline hover:text-foreground transition-smooth"
                target="_blank"
                rel="noopener noreferrer"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
