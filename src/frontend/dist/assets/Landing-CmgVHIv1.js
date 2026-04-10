import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, B as Button, P as Package, Z as Zap } from "./index-Bs-LFfwt.js";
import { B as Badge } from "./badge-Bir8n_fv.js";
import { P as ProductCard, G as Gift } from "./ProductCard-BOalEqms.js";
import { m as motion, S as SAMPLE_PRODUCTS, P as ProductCategory } from "./index-CNKIvc1j.js";
import { A as ArrowRight, C as Clock } from "./clock-C-smmHlw.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode);
const deliveryBadges = [
  { icon: "⚡", label: "15-min delivery" },
  { icon: "🌟", label: "Premium Quality" },
  { icon: "🖼️", label: "Frames & Gifting" }
];
const howItWorks = [
  {
    step: "01",
    icon: Package,
    title: "Choose Paper",
    desc: "Browse our curated range of premium paper types — from glossy to matte, bond to cardstock."
  },
  {
    step: "02",
    icon: Zap,
    title: "Upload File",
    desc: "Upload your PDF, image, or document. We handle formatting for pixel-perfect output."
  },
  {
    step: "03",
    icon: Truck,
    title: "Get Delivered",
    desc: "A Comet rider delivers your printout to your door in minutes. Track it live."
  }
];
const features = [
  {
    icon: Clock,
    title: "Lightning Fast",
    desc: "Most orders delivered in under 15 minutes. We move at comet speed."
  },
  {
    icon: Star,
    title: "Premium Papers",
    desc: "Curated selection of high-gsm papers sourced from top global mills."
  },
  {
    icon: CircleCheckBig,
    title: "Easy Ordering",
    desc: "Upload, select, done. Order in under 60 seconds from any device."
  },
  {
    icon: Shield,
    title: "Guaranteed Quality",
    desc: "Not happy with your printout? We reprint it free. No questions asked."
  }
];
const papers = [
  {
    name: "Glossy Photo",
    weight: "200 GSM",
    price: "₹8/sheet",
    tag: "Best Seller"
  },
  {
    name: "Matte Premium",
    weight: "160 GSM",
    price: "₹6/sheet",
    tag: "Popular"
  },
  { name: "Bond Paper", weight: "90 GSM", price: "₹3/sheet", tag: "Everyday" },
  {
    name: "Cardstock",
    weight: "300 GSM",
    price: "₹12/sheet",
    tag: "Heavy Duty"
  },
  {
    name: "Watercolor",
    weight: "300 GSM",
    price: "₹20/sheet",
    tag: "Specialty"
  }
];
const frameProducts = SAMPLE_PRODUCTS.filter(
  (p) => p.category === ProductCategory.frames
).slice(0, 4);
const testimonials = [
  {
    name: "Priya Sharma",
    role: "Graphic Designer",
    quote: "Comet saved my presentation! Got 20 glossy prints delivered in 12 minutes. The quality was stunning.",
    stars: 5
  },
  {
    name: "Arjun Mehta",
    role: "Startup Founder",
    quote: "We use Comet for all our pitch decks now. Faster than our office printer, honestly.",
    stars: 5
  },
  {
    name: "Sneha Rajan",
    role: "Photographer",
    quote: "The photo paper quality rivals professional studios. Comet is my go-to for client deliverables.",
    stars: 5
  }
];
function SectionLabel({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-widest mb-4 font-body", children });
}
const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];
function StarRating({ count }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: STAR_KEYS.slice(0, count).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 fill-accent text-accent" }, k)) });
}
function Hero() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-screen flex items-center overflow-hidden bg-primary", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: "/assets/generated/comet-hero.dim_1200x700.jpg",
          alt: "Comet premium printouts",
          className: "w-full h-full object-cover opacity-25"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0",
          style: {
            background: "linear-gradient(to bottom, oklch(var(--primary) / 0.55) 0%, oklch(var(--primary) / 0.82) 55%, oklch(var(--primary)) 100%)"
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute top-28 right-16 w-56 h-0.5 rounded-full opacity-50",
        style: {
          background: "linear-gradient(to left, oklch(var(--accent)), transparent)"
        },
        initial: { scaleX: 0, originX: "100%" },
        animate: { scaleX: 1 },
        transition: { duration: 1.2, delay: 0.4, ease: "easeOut" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute top-40 right-32 w-28 h-px rounded-full opacity-35",
        style: {
          background: "linear-gradient(to left, oklch(var(--accent)), transparent)"
        },
        initial: { scaleX: 0, originX: "100%" },
        animate: { scaleX: 1 },
        transition: { duration: 0.9, delay: 0.7, ease: "easeOut" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 container mx-auto px-6 py-28 lg:py-40 max-w-6xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
            className: "flex items-center gap-2 mb-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/images/comet-logo.svg",
                  alt: "Comet Prints",
                  className: "h-10 w-auto brightness-[2] logo-svg"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "ml-2 bg-accent/20 text-accent border-accent/30 text-xs", children: "Now Live" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.h1,
          {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.1 },
            className: "font-display font-bold text-5xl md:text-7xl leading-[1.05] text-balance text-primary-foreground mb-6",
            children: [
              "Get Any Printout ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "In Minutes." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.2 },
            className: "font-body text-lg md:text-xl leading-relaxed mb-10 max-w-xl text-primary-foreground/80",
            children: "Upload your file, choose premium paper or a beautiful frame, and a Comet rider delivers to your door — faster than you can refill a printer."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.3 },
            className: "flex flex-wrap gap-3 mb-12",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/shop",
                  search: { category: void 0 },
                  "data-ocid": "hero-cta-shop",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "lg",
                      className: "font-body font-semibold text-base px-8 py-6 rounded-xl shadow-lg transition-smooth bg-accent text-accent-foreground hover:bg-accent/90",
                      children: [
                        "Shop Papers ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 w-4 h-4" })
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/orders", "data-ocid": "hero-cta-track", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  variant: "outline",
                  className: "font-body font-semibold text-base px-8 py-6 rounded-xl border-foreground/30 text-primary-foreground bg-foreground/10 hover:bg-foreground/20 transition-smooth",
                  children: "Track Order"
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.6, delay: 0.5 },
            className: "flex flex-wrap gap-3",
            children: deliveryBadges.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.span,
              {
                initial: { opacity: 0, scale: 0.85 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.4, delay: 0.5 + i * 0.1 },
                className: "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-body font-medium border border-foreground/20 bg-foreground/10 backdrop-blur-sm text-primary-foreground",
                "data-ocid": `hero-badge-${i}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: b.icon }),
                  b.label
                ]
              },
              b.label
            ))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "hidden md:block",
          initial: { opacity: 0, x: 40, rotate: 0 },
          animate: { opacity: 1, x: 0, rotate: 2 },
          transition: { duration: 0.8, delay: 0.4, ease: "easeOut" },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-2xl overflow-hidden shadow-elevated border border-foreground/10",
              style: { rotate: "2deg" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/hero-prints-frames.dim_600x500.jpg",
                  alt: "Premium prints and frames",
                  className: "w-full h-full object-cover",
                  style: { maxHeight: "440px" }
                }
              )
            }
          )
        }
      )
    ] }) })
  ] });
}
function HowItWorks() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "how-it-works", className: "py-24 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 max-w-6xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Simple Process" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-4xl md:text-5xl text-foreground text-balance", children: "Print in 3 Easy Steps" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-lg mt-4 max-w-xl mx-auto", children: "From upload to doorstep in minutes — no tech skills needed." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-8", children: howItWorks.map((item, i) => {
      const Icon = item.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 32 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: i * 0.12 },
          className: "relative group",
          "data-ocid": `how-step-${i}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-8 border border-border shadow-subtle hover:shadow-premium transition-smooth h-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-12 h-12 rounded-xl shrink-0 bg-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-5xl leading-none select-none text-accent/20", children: item.step })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: item.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground leading-relaxed", children: item.desc })
            ] }),
            i < howItWorks.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block absolute top-1/2 -right-4 z-10 text-2xl select-none text-accent/40", children: "→" })
          ]
        },
        item.step
      );
    }) })
  ] }) });
}
function WhyComet() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 max-w-6xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Why Choose Us" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-4xl md:text-5xl text-foreground text-balance", children: "Built for People Who Can't Wait" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-lg mt-4 max-w-xl mx-auto", children: "Comet combines elite paper quality with hyperlocal speed. It's not just printing — it's precision." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-6", children: features.map((feat, i) => {
      const Icon = feat.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: i % 2 === 0 ? -24 : 24 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: i * 0.1 },
          className: "flex gap-5 bg-card rounded-2xl p-7 border border-border shadow-subtle hover:shadow-premium transition-smooth",
          "data-ocid": `feature-card-${i}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-14 h-14 rounded-2xl shrink-0 bg-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-7 h-7 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-1", children: feat.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground leading-relaxed", children: feat.desc })
            ] })
          ]
        },
        feat.title
      );
    }) })
  ] }) });
}
function PaperShowcase() {
  const featured = SAMPLE_PRODUCTS.filter(
    (p) => p.category !== ProductCategory.frames
  ).slice(0, 3);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 max-w-6xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Our Papers" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-4xl md:text-5xl text-foreground text-balance", children: "Premium Paper Varieties" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/shop",
          search: { category: void 0 },
          "data-ocid": "showcase-view-all",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "font-body font-medium rounded-xl transition-smooth shrink-0",
              children: [
                "View All ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-1.5 w-4 h-4" })
              ]
            }
          )
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-5 overflow-x-auto pb-4 -mx-2 px-2 snap-x snap-mandatory mb-14", children: papers.map((paper, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.45, delay: i * 0.08 },
        className: "min-w-[210px] snap-start bg-card rounded-2xl p-6 border-2 border-accent/30 transition-smooth hover:shadow-premium cursor-pointer shrink-0",
        "data-ocid": `paper-card-${i}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl mb-4 flex items-center justify-center bg-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "📄" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs mb-2 font-body bg-accent/12 text-accent border-none", children: paper.tag }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground leading-tight mb-1", children: paper.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground mb-3", children: paper.weight }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg text-accent", children: paper.price })
        ]
      },
      paper.name
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: featured.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { delay: i * 0.1, duration: 0.5 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProductCard,
          {
            product: { ...p, id: BigInt(i) },
            featured: i === 1
          }
        )
      },
      p.name
    )) })
  ] }) });
}
function FramesAndGifting() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "frames",
      className: "py-24 relative overflow-hidden bg-gradient-to-br from-primary/80 to-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse at 30% 50%, oklch(var(--accent) / 0.12) 0%, transparent 60%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "/assets/generated/frames-hero.dim_800x500.jpg",
            alt: "",
            "aria-hidden": "true",
            className: "w-full h-full object-cover opacity-10"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 container mx-auto px-6 max-w-6xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-14", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.span,
              {
                initial: { opacity: 0, scale: 0.8 },
                whileInView: { opacity: 1, scale: 1 },
                viewport: { once: true },
                transition: { duration: 0.4 },
                className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold uppercase tracking-widest mb-4 font-body",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-3.5 w-3.5" }),
                  "Frames & Gifting"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.h2,
              {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.5, delay: 0.1 },
                className: "font-display font-bold text-4xl md:text-5xl text-white text-balance",
                children: "The Perfect Finishing Touch"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 16 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.5, delay: 0.2 },
                className: "font-body text-lg mt-4 max-w-xl mx-auto text-accent/80",
                children: "From classic wood to crystal acrylic — every frame tells a story. Print a memory, gift it beautifully."
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-5 overflow-x-auto pb-4 -mx-2 px-2 snap-x snap-mandatory", children: frameProducts.map((frame, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: i * 0.1 },
              className: "min-w-[260px] snap-start bg-card/90 backdrop-blur-sm rounded-2xl overflow-hidden border border-foreground/10 shadow-elevated hover:shadow-elevated transition-smooth hover:-translate-y-1 shrink-0 accent-stripe",
              "data-ocid": `frame-card-${i}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-44 overflow-hidden relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: frame.imageUrl,
                      alt: frame.name,
                      className: "w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent text-accent-foreground text-xs font-semibold px-2 py-0.5 rounded-full", children: "🎁 Gift Perfect" }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-base mb-1", children: frame.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-3", children: frame.description }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-accent text-sm", children: [
                      "from ₹",
                      Number(frame.pricePerSheet).toLocaleString("en-IN")
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-3 w-3" }),
                      " Ready to gift"
                    ] })
                  ] })
                ] })
              ]
            },
            frame.name
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: 0.4 },
              className: "text-center mt-12",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/shop",
                  search: { category: void 0 },
                  "data-ocid": "frames-view-all-cta",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "lg",
                      className: "font-body font-semibold text-base px-10 py-6 rounded-xl shadow-lg transition-smooth bg-accent text-accent-foreground hover:bg-accent/90",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "mr-2 w-5 h-5" }),
                        "Browse All Frames ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 w-4 h-4" })
                      ]
                    }
                  )
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
function Testimonials() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 max-w-6xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Happy Customers" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-4xl md:text-5xl text-foreground text-balance", children: "Loved by Thousands" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: testimonials.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, delay: i * 0.12 },
        className: "bg-card rounded-2xl p-7 border border-border shadow-subtle hover:shadow-premium transition-smooth flex flex-col",
        "data-ocid": `testimonial-${i}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { count: t.stars }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-foreground leading-relaxed mt-4 mb-6 text-balance flex-1", children: [
            '"',
            t.quote,
            '"'
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm text-primary-foreground shrink-0 gradient-accent", children: t.name.charAt(0) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground truncate", children: t.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground", children: t.role })
            ] })
          ] })
        ]
      },
      t.name
    )) })
  ] }) });
}
function CTABanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 relative overflow-hidden bg-primary", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 pointer-events-none",
        style: {
          background: "radial-gradient(ellipse at 70% 50%, oklch(var(--accent) / 0.18) 0%, transparent 65%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute top-8 left-1/4 w-48 h-px rounded-full opacity-30",
        style: {
          background: "linear-gradient(to right, transparent, oklch(var(--accent)))"
        },
        initial: { scaleX: 0, originX: "0%" },
        whileInView: { scaleX: 1 },
        viewport: { once: true },
        transition: { duration: 1, ease: "easeOut" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 container mx-auto px-6 max-w-4xl text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.span,
        {
          className: "text-5xl block mb-6",
          initial: { opacity: 0, scale: 0.7 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          children: "☄️"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.h2, { className: "font-display font-bold text-4xl md:text-6xl text-primary-foreground text-balance mb-5", children: [
        "Print Anything.",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "Get It in Minutes." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.p,
        {
          className: "font-body text-lg mb-10 max-w-xl mx-auto text-primary-foreground/75",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: 0.2 },
          children: "Join thousands of customers who never worry about printing again. Your first order ships in under 15 minutes, guaranteed."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: 0.3 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/shop",
              search: { category: void 0 },
              "data-ocid": "cta-banner-shop",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  className: "font-body font-semibold text-base px-10 py-6 rounded-xl shadow-lg transition-smooth bg-accent text-accent-foreground hover:bg-accent/90",
                  children: [
                    "Shop Now ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 w-5 h-5" })
                  ]
                }
              )
            }
          )
        }
      )
    ] })
  ] });
}
function Landing() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(HowItWorks, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WhyComet, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PaperShowcase, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FramesAndGifting, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Testimonials, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CTABanner, {})
  ] });
}
export {
  Landing as default
};
