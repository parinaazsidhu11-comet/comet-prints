import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  Gift,
  Package,
  Shield,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { ProductCard } from "../components/ProductCard";
import { ProductCategory, SAMPLE_PRODUCTS } from "../types";

// ── Data ─────────────────────────────────────────────────────────────────────

const deliveryBadges = [
  { icon: "⚡", label: "15-min delivery" },
  { icon: "🌟", label: "Premium Quality" },
  { icon: "🖼️", label: "Frames & Gifting" },
];

const howItWorks = [
  {
    step: "01",
    icon: Package,
    title: "Choose Paper",
    desc: "Browse our curated range of premium paper types — from glossy to matte, bond to cardstock.",
  },
  {
    step: "02",
    icon: Zap,
    title: "Upload File",
    desc: "Upload your PDF, image, or document. We handle formatting for pixel-perfect output.",
  },
  {
    step: "03",
    icon: Truck,
    title: "Get Delivered",
    desc: "A Comet rider delivers your printout to your door in minutes. Track it live.",
  },
];

const features = [
  {
    icon: Clock,
    title: "Lightning Fast",
    desc: "Most orders delivered in under 15 minutes. We move at comet speed.",
  },
  {
    icon: Star,
    title: "Premium Papers",
    desc: "Curated selection of high-gsm papers sourced from top global mills.",
  },
  {
    icon: CheckCircle,
    title: "Easy Ordering",
    desc: "Upload, select, done. Order in under 60 seconds from any device.",
  },
  {
    icon: Shield,
    title: "Guaranteed Quality",
    desc: "Not happy with your printout? We reprint it free. No questions asked.",
  },
];

const papers = [
  {
    name: "Glossy Photo",
    weight: "200 GSM",
    price: "₹8/sheet",
    tag: "Best Seller",
  },
  {
    name: "Matte Premium",
    weight: "160 GSM",
    price: "₹6/sheet",
    tag: "Popular",
  },
  { name: "Bond Paper", weight: "90 GSM", price: "₹3/sheet", tag: "Everyday" },
  {
    name: "Cardstock",
    weight: "300 GSM",
    price: "₹12/sheet",
    tag: "Heavy Duty",
  },
  {
    name: "Watercolor",
    weight: "300 GSM",
    price: "₹20/sheet",
    tag: "Specialty",
  },
];

const frameProducts = SAMPLE_PRODUCTS.filter(
  (p) => p.category === ProductCategory.frames,
).slice(0, 4);

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Graphic Designer",
    quote:
      "Comet saved my presentation! Got 20 glossy prints delivered in 12 minutes. The quality was stunning.",
    stars: 5,
  },
  {
    name: "Arjun Mehta",
    role: "Startup Founder",
    quote:
      "We use Comet for all our pitch decks now. Faster than our office printer, honestly.",
    stars: 5,
  },
  {
    name: "Sneha Rajan",
    role: "Photographer",
    quote:
      "The photo paper quality rivals professional studios. Comet is my go-to for client deliverables.",
    stars: 5,
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-widest mb-4 font-body">
      {children}
    </span>
  );
}

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {STAR_KEYS.slice(0, count).map((k) => (
        <Star key={k} className="w-4 h-4 fill-accent text-accent" />
      ))}
    </div>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      <div className="absolute inset-0">
        <img
          src="/assets/generated/comet-hero.dim_1200x700.jpg"
          alt="Comet premium printouts"
          className="w-full h-full object-cover opacity-25"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, oklch(var(--primary) / 0.55) 0%, oklch(var(--primary) / 0.82) 55%, oklch(var(--primary)) 100%)",
          }}
        />
      </div>

      {/* Comet streak decorations */}
      <motion.div
        className="absolute top-28 right-16 w-56 h-0.5 rounded-full opacity-50"
        style={{
          background:
            "linear-gradient(to left, oklch(var(--accent)), transparent)",
        }}
        initial={{ scaleX: 0, originX: "100%" }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
      />
      <motion.div
        className="absolute top-40 right-32 w-28 h-px rounded-full opacity-35"
        style={{
          background:
            "linear-gradient(to left, oklch(var(--accent)), transparent)",
        }}
        initial={{ scaleX: 0, originX: "100%" }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, delay: 0.7, ease: "easeOut" }}
      />

      <div className="relative z-10 container mx-auto px-6 py-28 lg:py-40 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <div className="max-w-xl">
            {/* Brand mark */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-8"
            >
              <img
                src="/assets/images/comet-logo.svg"
                alt="Comet Prints"
                className="h-10 w-auto brightness-[2] logo-svg"
              />
              <Badge className="ml-2 bg-accent/20 text-accent border-accent/30 text-xs">
                Now Live
              </Badge>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold text-5xl md:text-7xl leading-[1.05] text-balance text-primary-foreground mb-6"
            >
              Get Any Printout <span className="text-accent">In Minutes.</span>
            </motion.h1>

            {/* Subhead */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-body text-lg md:text-xl leading-relaxed mb-10 max-w-xl text-primary-foreground/80"
            >
              Upload your file, choose premium paper or a beautiful frame, and a
              Comet rider delivers to your door — faster than you can refill a
              printer.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-12"
            >
              <Link
                to="/shop"
                search={{ category: undefined }}
                data-ocid="hero-cta-shop"
              >
                <Button
                  size="lg"
                  className="font-body font-semibold text-base px-8 py-6 rounded-xl shadow-lg transition-smooth bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Shop Papers <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/orders" data-ocid="hero-cta-track">
                <Button
                  size="lg"
                  variant="outline"
                  className="font-body font-semibold text-base px-8 py-6 rounded-xl border-foreground/30 text-primary-foreground bg-foreground/10 hover:bg-foreground/20 transition-smooth"
                >
                  Track Order
                </Button>
              </Link>
            </motion.div>

            {/* Delivery badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              {deliveryBadges.map((b, i) => (
                <motion.span
                  key={b.label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-body font-medium border border-foreground/20 bg-foreground/10 backdrop-blur-sm text-primary-foreground"
                  data-ocid={`hero-badge-${i}`}
                >
                  <span>{b.icon}</span>
                  {b.label}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Right: hero image card — hidden on mobile */}
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, x: 40, rotate: 0 }}
            animate={{ opacity: 1, x: 0, rotate: 2 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <div
              className="rounded-2xl overflow-hidden shadow-elevated border border-foreground/10"
              style={{ rotate: "2deg" }}
            >
              <img
                src="/assets/generated/hero-prints-frames.dim_600x500.jpg"
                alt="Premium prints and frames"
                className="w-full h-full object-cover"
                style={{ maxHeight: "440px" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── How It Works ──────────────────────────────────────────────────────────────

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <SectionLabel>Simple Process</SectionLabel>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground text-balance">
            Print in 3 Easy Steps
          </h2>
          <p className="font-body text-muted-foreground text-lg mt-4 max-w-xl mx-auto">
            From upload to doorstep in minutes — no tech skills needed.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {howItWorks.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative group"
                data-ocid={`how-step-${i}`}
              >
                <div className="bg-card rounded-2xl p-8 border border-border shadow-subtle hover:shadow-premium transition-smooth h-full">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl shrink-0 bg-accent/10">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <span className="font-display font-bold text-5xl leading-none select-none text-accent/20">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                {i < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 z-10 text-2xl select-none text-accent/40">
                    →
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Why Comet ─────────────────────────────────────────────────────────────────

function WhyComet() {
  return (
    <section className="py-24 bg-muted/40">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <SectionLabel>Why Choose Us</SectionLabel>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground text-balance">
            Built for People Who Can't Wait
          </h2>
          <p className="font-body text-muted-foreground text-lg mt-4 max-w-xl mx-auto">
            Comet combines elite paper quality with hyperlocal speed. It's not
            just printing — it's precision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-5 bg-card rounded-2xl p-7 border border-border shadow-subtle hover:shadow-premium transition-smooth"
                data-ocid={`feature-card-${i}`}
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl shrink-0 bg-accent/10">
                  <Icon className="w-7 h-7 text-accent" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-xl text-foreground mb-1">
                    {feat.title}
                  </h3>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Paper Showcase ────────────────────────────────────────────────────────────

function PaperShowcase() {
  const featured = SAMPLE_PRODUCTS.filter(
    (p) => p.category !== ProductCategory.frames,
  ).slice(0, 3);
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <SectionLabel>Our Papers</SectionLabel>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground text-balance">
              Premium Paper Varieties
            </h2>
          </div>
          <Link
            to="/shop"
            search={{ category: undefined }}
            data-ocid="showcase-view-all"
          >
            <Button
              variant="outline"
              className="font-body font-medium rounded-xl transition-smooth shrink-0"
            >
              View All <ArrowRight className="ml-1.5 w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Scrollable quick-peek row */}
        <div className="flex gap-5 overflow-x-auto pb-4 -mx-2 px-2 snap-x snap-mandatory mb-14">
          {papers.map((paper, i) => (
            <motion.div
              key={paper.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="min-w-[210px] snap-start bg-card rounded-2xl p-6 border-2 border-accent/30 transition-smooth hover:shadow-premium cursor-pointer shrink-0"
              data-ocid={`paper-card-${i}`}
            >
              <div className="w-11 h-11 rounded-xl mb-4 flex items-center justify-center bg-accent/10">
                <span className="text-xl">📄</span>
              </div>
              <Badge className="text-xs mb-2 font-body bg-accent/12 text-accent border-none">
                {paper.tag}
              </Badge>
              <h3 className="font-display font-bold text-base text-foreground leading-tight mb-1">
                {paper.name}
              </h3>
              <p className="font-body text-xs text-muted-foreground mb-3">
                {paper.weight}
              </p>
              <p className="font-display font-bold text-lg text-accent">
                {paper.price}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Featured product cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <ProductCard
                product={{ ...p, id: BigInt(i) }}
                featured={i === 1}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Frames & Gifting ──────────────────────────────────────────────────────────

function FramesAndGifting() {
  return (
    <section
      id="frames"
      className="py-24 relative overflow-hidden bg-gradient-to-br from-primary/80 to-card"
    >
      {/* Decorative gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, oklch(var(--accent) / 0.12) 0%, transparent 60%)",
        }}
      />
      {/* Background image */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/assets/generated/frames-hero.dim_800x500.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 max-w-6xl">
        {/* Section header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold uppercase tracking-widest mb-4 font-body"
          >
            <Gift className="h-3.5 w-3.5" />
            Frames & Gifting
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-4xl md:text-5xl text-white text-balance"
          >
            The Perfect Finishing Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-body text-lg mt-4 max-w-xl mx-auto text-accent/80"
          >
            From classic wood to crystal acrylic — every frame tells a story.
            Print a memory, gift it beautifully.
          </motion.p>
        </div>

        {/* Horizontal scrollable frame cards */}
        <div className="flex gap-5 overflow-x-auto pb-4 -mx-2 px-2 snap-x snap-mandatory">
          {frameProducts.map((frame, i) => (
            <motion.div
              key={frame.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="min-w-[260px] snap-start bg-card/90 backdrop-blur-sm rounded-2xl overflow-hidden border border-foreground/10 shadow-elevated hover:shadow-elevated transition-smooth hover:-translate-y-1 shrink-0 accent-stripe"
              data-ocid={`frame-card-${i}`}
            >
              {/* Frame image */}
              <div className="h-44 overflow-hidden relative">
                <img
                  src={frame.imageUrl}
                  alt={frame.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-3 right-3">
                  <Badge className="bg-accent text-accent-foreground text-xs font-semibold px-2 py-0.5 rounded-full">
                    🎁 Gift Perfect
                  </Badge>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">
                <h3 className="font-display font-bold text-foreground text-base mb-1">
                  {frame.name}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-3">
                  {frame.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-accent text-sm">
                    from ₹{Number(frame.pricePerSheet).toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Gift className="h-3 w-3" /> Ready to gift
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            to="/shop"
            search={{ category: undefined }}
            data-ocid="frames-view-all-cta"
          >
            <Button
              size="lg"
              className="font-body font-semibold text-base px-10 py-6 rounded-xl shadow-lg transition-smooth bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Gift className="mr-2 w-5 h-5" />
              Browse All Frames <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ── Testimonials ──────────────────────────────────────────────────────────────

function Testimonials() {
  return (
    <section className="py-24 bg-muted/40">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <SectionLabel>Happy Customers</SectionLabel>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground text-balance">
            Loved by Thousands
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-card rounded-2xl p-7 border border-border shadow-subtle hover:shadow-premium transition-smooth flex flex-col"
              data-ocid={`testimonial-${i}`}
            >
              <StarRating count={t.stars} />
              <p className="font-body text-foreground leading-relaxed mt-4 mb-6 text-balance flex-1">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm text-primary-foreground shrink-0 gradient-accent">
                  {t.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm text-foreground truncate">
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA Banner ────────────────────────────────────────────────────────────────

function CTABanner() {
  return (
    <section className="py-24 relative overflow-hidden bg-primary">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 70% 50%, oklch(var(--accent) / 0.18) 0%, transparent 65%)",
        }}
      />
      <motion.div
        className="absolute top-8 left-1/4 w-48 h-px rounded-full opacity-30"
        style={{
          background:
            "linear-gradient(to right, transparent, oklch(var(--accent)))",
        }}
        initial={{ scaleX: 0, originX: "0%" }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, ease: "easeOut" }}
      />

      <div className="relative z-10 container mx-auto px-6 max-w-4xl text-center">
        <motion.span
          className="text-5xl block mb-6"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          ☄️
        </motion.span>

        <motion.h2 className="font-display font-bold text-4xl md:text-6xl text-primary-foreground text-balance mb-5">
          Print Anything.{" "}
          <span className="text-accent">Get It in Minutes.</span>
        </motion.h2>

        <motion.p
          className="font-body text-lg mb-10 max-w-xl mx-auto text-primary-foreground/75"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Join thousands of customers who never worry about printing again. Your
          first order ships in under 15 minutes, guaranteed.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link
            to="/shop"
            search={{ category: undefined }}
            data-ocid="cta-banner-shop"
          >
            <Button
              size="lg"
              className="font-body font-semibold text-base px-10 py-6 rounded-xl shadow-lg transition-smooth bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Shop Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Hero />
      <HowItWorks />
      <WhyComet />
      <PaperShowcase />
      <FramesAndGifting />
      <Testimonials />
      <CTABanner />
    </div>
  );
}
