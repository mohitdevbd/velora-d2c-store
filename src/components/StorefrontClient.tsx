"use client";

import { useState, useMemo } from "react";
import {
  ShoppingBag,
  Sparkles,
  Star,
  Check,
  X,
  Plus,
  Minus,
  Truck,
  ShieldCheck,
  Leaf,
  RefreshCw,
  ArrowRight,
  Zap,
  FlaskConical,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { PRODUCTS, D2C_REVIEWS, type CategoryId, type Product } from "@/data/products";

interface CartItem {
  product: Product;
  quantity: number;
  isSubscription: boolean;
}

interface OrderConfirmation {
  orderNumber: string;
  total: number;
  estimatedDelivery: string;
}

const FREE_SHIPPING_THRESHOLD = 75;

export default function StorefrontClient() {
  const [category, setCategory] = useState<CategoryId>("all");
  const [purchaseMode, setPurchaseMode] = useState<"sub" | "once">("sub");
  const [cart, setCart] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1, isSubscription: true },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [orderResult, setOrderResult] = useState<OrderConfirmation | null>(null);

  // Interactive Routine Quiz State
  const [quizGoal, setQuizGoal] = useState<"barrier" | "aging" | "glow">("glow");
  const [quizStepDone, setQuizStepDone] = useState(false);

  const filteredProducts = useMemo(
    () => (category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)),
    [category]
  );

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + (item.isSubscription ? item.product.subPrice : item.product.price) * item.quantity,
        0
      ),
    [cart]
  );
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  function addToCart(product: Product, isSub: boolean) {
    setOrderResult(null);
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.isSubscription === isSub);
      if (idx > -1) {
        return prev.map((item, i) => (i === idx ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [...prev, { product, quantity: 1, isSubscription: isSub }];
    });
    setCartOpen(true);
  }

  function updateQty(index: number, delta: number) {
    setCart((prev) =>
      prev
        .map((item, i) => (i === index ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }

  async function handleCheckout() {
    setCheckoutLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((c) => ({
            id: c.product.id,
            name: c.product.name,
            quantity: c.quantity,
            unitPrice: c.isSubscription ? c.product.subPrice : c.product.price,
            isSubscription: c.isSubscription,
          })),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setOrderResult({
          orderNumber: data.orderNumber,
          total: data.total,
          estimatedDelivery: data.estimatedDelivery,
        });
        setCart([]);
      }
    } finally {
      setCheckoutLoading(false);
    }
  }

  const quizRecommendation = useMemo(() => {
    if (quizGoal === "barrier") return [PRODUCTS[0], PRODUCTS[5]];
    if (quizGoal === "aging") return [PRODUCTS[1], PRODUCTS[3]];
    return [PRODUCTS[4]];
  }, [quizGoal]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900">
      {/* Announcement Bar */}
      <div className="bg-stone-900 px-4 py-2.5 text-center text-xs font-medium tracking-wide text-stone-100">
        <span className="text-amber-300 font-semibold">FREE EXPRESS SHIPPING</span> ON ORDERS $75+ • SUBSCRIBE &amp; SAVE 20% + CANCEL ANYTIME
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2">
            <span className="font-serif text-2xl font-bold tracking-tight text-stone-900">VELORA</span>
            <span className="hidden rounded-full border border-stone-300 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-stone-600 sm:inline-block">
              Botanicals
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-bold uppercase tracking-widest text-stone-600 md:flex">
            <a href="#shop" className="hover:text-stone-950 transition">Shop All</a>
            <a href="#quiz" className="hover:text-stone-950 transition">Routine Quiz</a>
            <a href="#science" className="hover:text-stone-950 transition">Clinical Proof</a>
            <a href="#reviews" className="hover:text-stone-950 transition">Reviews</a>
          </nav>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-stone-800"
          >
            <ShoppingBag className="h-4 w-4 text-amber-300" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-stone-200/80">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-lime-900/10 px-3.5 py-1.5 text-xs font-bold text-lime-900">
              <FlaskConical className="h-3.5 w-3.5" />
              Dermatologist Formulated • Headless Shopify Speed (99/100 CWV)
            </div>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-stone-950 sm:text-6xl">
              Clinical Skincare &amp; Daily Longevity, <span className="italic text-lime-900">Simplified.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              High-potency bio-peptides and third-party tested daily supplements engineered to rebuild your skin
              barrier from the inside out—with zero filler ingredients.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#shop"
                className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-stone-800"
              >
                Shop Best Sellers
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#quiz"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-7 py-4 text-sm font-bold text-stone-900 transition hover:border-stone-900"
              >
                <Sparkles className="h-4 w-4 text-lime-800" />
                Take 30-Sec Routine Quiz
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-stone-200 pt-8">
              <div>
                <div className="font-serif text-2xl font-bold text-stone-950">94%</div>
                <div className="mt-0.5 text-xs text-stone-500">Calmer barrier in 28 days</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-stone-950">4.9★</div>
                <div className="mt-0.5 text-xs text-stone-500">3,900+ verified D2C reviews</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-stone-950">60-Day</div>
                <div className="mt-0.5 text-xs text-stone-500">Empty-bottle guarantee</div>
              </div>
            </div>
          </div>

          {/* Editorial Product Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-gradient-to-br from-stone-200/90 via-amber-50 to-lime-50 p-8 shadow-xl ring-1 ring-stone-200">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-stone-600">
                <span>Featured Ritual</span>
                <span className="rounded-full bg-stone-900 px-3 py-1 text-[10px] text-amber-200">Save $38</span>
              </div>

              {/* Stylized Minimalist Apothecary Bottle Visual */}
              <div className="my-8 flex items-end justify-center gap-4">
                <div className="flex h-44 w-20 flex-col items-center justify-between rounded-t-2xl rounded-b-lg bg-gradient-to-b from-stone-800 to-stone-950 p-3 text-center text-white shadow-2xl">
                  <div className="h-4 w-8 rounded-sm bg-amber-200/80" />
                  <div className="space-y-1">
                    <div className="font-serif text-[10px] tracking-widest">VELORA</div>
                    <div className="text-[8px] uppercase text-stone-400">Peptide 01</div>
                  </div>
                  <div className="h-1 w-8 rounded-full bg-lime-400/70" />
                </div>
                <div className="flex h-52 w-24 flex-col items-center justify-between rounded-t-3xl rounded-b-xl bg-gradient-to-b from-emerald-950 to-stone-950 p-3.5 text-center text-white shadow-2xl">
                  <div className="h-5 w-12 rounded-sm bg-stone-300" />
                  <div className="space-y-1">
                    <div className="font-serif text-xs tracking-widest">VELORA</div>
                    <div className="text-[9px] uppercase text-emerald-300">Cellular Greens</div>
                  </div>
                  <div className="text-[8px] text-stone-400">30 SERVINGS</div>
                </div>
                <div className="flex h-36 w-20 flex-col items-center justify-between rounded-t-xl rounded-b-lg bg-gradient-to-b from-amber-900 to-stone-950 p-3 text-center text-white shadow-2xl">
                  <div className="h-3 w-12 rounded-sm bg-stone-200" />
                  <div className="space-y-1">
                    <div className="font-serif text-[10px] tracking-widest">VELORA</div>
                    <div className="text-[8px] uppercase text-amber-200">Retinal PM</div>
                  </div>
                  <div className="h-1 w-8 rounded-full bg-amber-400/70" />
                </div>
              </div>

              <div className="rounded-2xl bg-white/90 p-5 backdrop-blur-sm ring-1 ring-stone-200/80">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-stone-950">The 3-Step Glass Skin &amp; Glow Kit</h3>
                    <p className="text-xs text-stone-500">Barrier Serum + Night Cream + Cellular Greens</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-extrabold text-stone-950">$134</div>
                    <div className="text-[11px] text-stone-400 line-through">$168</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(PRODUCTS[4], true)}
                  className="mt-4 w-full rounded-full bg-stone-950 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lime-900"
                >
                  Add Bundle to Bag — $134/mo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Bar */}
      <section className="border-b border-stone-200 bg-white py-6">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 text-xs font-semibold text-stone-700 sm:px-6 md:grid-cols-4 lg:px-8">
          <div className="flex items-center justify-center gap-2">
            <Truck className="h-4 w-4 text-lime-800" />
            Free Shipping $75+
          </div>
          <div className="flex items-center justify-center gap-2">
            <RefreshCw className="h-4 w-4 text-lime-800" />
            20% Off Subscriptions
          </div>
          <div className="flex items-center justify-center gap-2">
            <Leaf className="h-4 w-4 text-lime-800" />
            Clean &amp; Third-Party Tested
          </div>
          <div className="flex items-center justify-center gap-2">
            <Zap className="h-4 w-4 text-lime-800" />
            Sub-1s Headless Storefront
          </div>
        </div>
      </section>

      {/* Shop Catalog Section */}
      <section id="shop" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-lime-900">
                Clinical Formulations
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-950 sm:text-4xl">
                Shop Daily Essentials
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Purchase Mode Global Toggle */}
              <div className="inline-flex rounded-full bg-stone-200/80 p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setPurchaseMode("sub")}
                  className={`rounded-full px-3.5 py-1.5 transition ${
                    purchaseMode === "sub" ? "bg-stone-900 text-white" : "text-stone-600"
                  }`}
                >
                  Subscribe &amp; Save 20%
                </button>
                <button
                  type="button"
                  onClick={() => setPurchaseMode("once")}
                  className={`rounded-full px-3.5 py-1.5 transition ${
                    purchaseMode === "once" ? "bg-stone-900 text-white" : "text-stone-600"
                  }`}
                >
                  One-Time
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Products" },
              { id: "skincare", label: "Clinical Skincare" },
              { id: "supplements", label: "Daily Supplements" },
              { id: "bundles", label: "Value Bundles" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id as CategoryId)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  category === tab.id
                    ? "bg-stone-950 text-white"
                    : "bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-stone-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const displayPrice = purchaseMode === "sub" ? product.subPrice : product.price;
              return (
                <div
                  key={product.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-stone-200/80 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div>
                    {/* Visual Product Header */}
                    <div className={`relative flex h-56 flex-col items-center justify-center bg-gradient-to-br ${product.palette.bg} p-6`}>
                      {product.badge && (
                        <span className="absolute left-4 top-4 rounded-full bg-stone-950 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                          {product.badge}
                        </span>
                      )}
                      <div
                        className={`flex h-36 w-20 flex-col items-center justify-between rounded-t-2xl rounded-b-lg bg-gradient-to-b ${product.palette.bottle} p-3 text-center text-white shadow-xl transition duration-300 group-hover:scale-105`}
                      >
                        <div className="h-3.5 w-9 rounded-sm bg-stone-200/90" />
                        <div>
                          <div className="font-serif text-[10px] tracking-widest">VELORA</div>
                          <div className="mt-0.5 text-[7px] uppercase tracking-wider text-stone-300">
                            {product.category}
                          </div>
                        </div>
                        <div className="text-[7px] text-stone-400">{product.size.split("/")[0]}</div>
                      </div>
                      <span className="mt-3 text-[11px] font-semibold text-stone-500">{product.size}</span>
                    </div>

                    {/* Product Info */}
                    <div className="p-6">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1 font-bold text-stone-900">
                          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                          <span>{product.rating}</span>
                          <span className="font-normal text-stone-400">({product.reviewsCount})</span>
                        </div>
                        <span className="font-semibold text-lime-800">{product.clinicalStat.split(" ")[0]} Clinical</span>
                      </div>

                      <h3 className="mt-2 font-serif text-xl font-bold text-stone-950">{product.name}</h3>
                      <p className="mt-1 text-xs font-medium text-stone-500">{product.subtitle}</p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {product.keyActives.map((active) => (
                          <span
                            key={active}
                            className="rounded-full bg-stone-100 px-2.5 py-1 text-[10px] font-bold text-stone-700"
                          >
                            {active}
                          </span>
                        ))}
                      </div>

                      <ul className="mt-4 space-y-1.5 text-xs text-stone-600">
                        {product.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime-800" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-stone-100 p-6 pt-4">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-2xl font-extrabold text-stone-950">${displayPrice}</span>
                        {purchaseMode === "sub" && (
                          <span className="ml-2 text-xs text-stone-400 line-through">${product.price}</span>
                        )}
                      </div>
                      <span className="text-[11px] font-semibold text-lime-800">
                        {purchaseMode === "sub" ? "Auto-deliver • Save 20%" : "One-time purchase"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(product, purchaseMode === "sub")}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-stone-950 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lime-900"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add to Bag — ${displayPrice}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 30-Second Routine Finder */}
      <section id="quiz" className="bg-stone-900 py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Personalized D2C Regimen Builder
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              Build Your Custom 2-Minute Daily Routine
            </h2>
            <p className="mt-3 text-sm text-stone-400">
              Select your primary skin &amp; wellness goal to unlock a dermatologist-matched protocol.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { id: "barrier", title: "Calm Redness & Barrier", desc: "Sensitive, dry, or compromised skin" },
              { id: "aging", title: "Firmness & Overnight Repair", desc: "Fine lines, dullness & deep sleep" },
              { id: "glow", title: "Complete Inside-Out Glow", desc: "Full skincare + gut-skin supplement kit" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setQuizGoal(opt.id as "barrier" | "aging" | "glow");
                  setQuizStepDone(true);
                }}
                className={`rounded-2xl p-5 text-left transition ring-1 ${
                  quizGoal === opt.id
                    ? "bg-amber-200/15 ring-amber-300 text-white"
                    : "bg-white/5 ring-white/10 text-stone-300 hover:bg-white/10"
                }`}
              >
                <div className="font-serif text-lg font-semibold">{opt.title}</div>
                <div className="mt-1 text-xs text-stone-400">{opt.desc}</div>
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-lime-400">
                  {quizStepDone ? "Your Matched Protocol" : "Recommended Protocol"}
                </div>
                <h3 className="mt-1 font-serif text-2xl font-semibold">
                  {quizRecommendation.map((p) => p.name).join(" + ")}
                </h3>
                <p className="mt-1 text-xs text-stone-400">
                  Includes 20% subscription savings &amp; free carbon-neutral express shipping.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  quizRecommendation.forEach((p) => addToCart(p, true));
                }}
                className="shrink-0 rounded-full bg-amber-300 px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-stone-950 transition hover:bg-amber-200"
              >
                Add Full Routine — $
                {quizRecommendation.reduce((s, p) => s + p.subPrice, 0)}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Proof & Speed Architecture */}
      <section id="science" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-lime-900">
                Verified Clinical Standards
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-950 sm:text-4xl">
                Bioavailable Actives. Zero Synthetic Fillers.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone-600">
                Every batch is third-party lab assayed for potency and purity. Built on a modern headless commerce
                architecture optimized for sub-second Core Web Vitals, instant cart drawer upsells, and seamless
                Shopify Storefront API integration.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  { stat: "0.7s", label: "Avg Mobile LCP Load Time" },
                  { stat: "+34%", label: "Subscription AOV Lift" },
                  { stat: "100%", label: "Traceable Clinical Actives" },
                  { stat: "60 Days", label: "Risk-Free Trial Guarantee" },
                ].map((m) => (
                  <div key={m.label} className="rounded-2xl bg-[#FAF8F5] p-4 ring-1 ring-stone-200">
                    <div className="font-serif text-2xl font-bold text-stone-950">{m.stat}</div>
                    <div className="mt-1 text-xs text-stone-500">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div id="reviews" className="space-y-4">
              {D2C_REVIEWS.map((rev) => (
                <div key={rev.name} className="rounded-2xl bg-[#FAF8F5] p-6 ring-1 ring-stone-200/80">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-amber-500" />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-lime-900">{rev.verified}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-stone-700">&ldquo;{rev.quote}&rdquo;</p>
                  <div className="mt-3 text-xs font-bold text-stone-900">
                    {rev.name} <span className="font-normal text-stone-500">• {rev.product}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-stone-950 py-12 text-stone-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6 lg:px-8">
          <div className="font-serif text-lg font-bold tracking-wider text-white">VELORA BOTANICALS</div>
          <div>© 2026 Velora Botanicals Inc. • Headless Shopify &amp; D2C Storefront Architecture</div>
          <div className="flex items-center gap-2 text-lime-400">
            <ShieldCheck className="h-4 w-4" />
            Storefront API Ready
          </div>
        </div>
      </footer>

      {/* Slide-Over Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/60 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-stone-900" />
                <h3 className="font-serif text-lg font-bold text-stone-950">Your Bag ({cartCount})</h3>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="rounded-full p-2 text-stone-500 hover:bg-stone-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="border-b border-stone-100 bg-[#FAF8F5] px-6 py-3">
              <div className="text-xs font-semibold text-stone-700">
                {freeShippingRemaining === 0
                  ? "🎉 You unlocked FREE Carbon-Neutral Express Shipping!"
                  : `Add $${freeShippingRemaining} more for FREE Express Shipping`}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
                <div
                  className="h-full rounded-full bg-lime-800 transition-all duration-300"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {orderResult ? (
                <div className="rounded-2xl bg-emerald-50 p-6 text-center ring-1 ring-emerald-200">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h4 className="mt-3 font-serif text-xl font-bold text-stone-950">Order Confirmed!</h4>
                  <p className="mt-1 text-xs text-stone-600">
                    Order <strong className="font-mono">{orderResult.orderNumber}</strong> • Total: $
                    {orderResult.total}
                  </p>
                  <p className="mt-2 text-xs text-emerald-800">{orderResult.estimatedDelivery}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderResult(null);
                      setCartOpen(false);
                    }}
                    className="mt-5 rounded-full bg-stone-950 px-6 py-2.5 text-xs font-bold text-white"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center text-sm text-stone-500">
                  Your bag is empty. Add a clinical essential to get started.
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, idx) => {
                    const price = item.isSubscription ? item.product.subPrice : item.product.price;
                    return (
                      <div
                        key={`${item.product.id}-${item.isSubscription}`}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-stone-200 p-4"
                      >
                        <div>
                          <h4 className="font-serif text-sm font-bold text-stone-950">{item.product.name}</h4>
                          <p className="text-[11px] text-lime-800 font-semibold">
                            {item.isSubscription ? "Subscribe & Save 20% (Monthly)" : "One-Time Purchase"}
                          </p>
                          <div className="mt-2 inline-flex items-center gap-3 rounded-full border border-stone-200 px-2.5 py-1">
                            <button type="button" onClick={() => updateQty(idx, -1)} aria-label="Decrease">
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-xs font-bold">{item.quantity}</span>
                            <button type="button" onClick={() => updateQty(idx, 1)} aria-label="Increase">
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-extrabold text-stone-950">${price * item.quantity}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && !orderResult && (
              <div className="border-t border-stone-200 bg-[#FAF8F5] p-6">
                <div className="flex justify-between text-sm font-bold text-stone-900">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="mt-1 flex justify-between text-xs text-stone-500">
                  <span>Shipping</span>
                  <span>{freeShippingRemaining === 0 ? "FREE" : "$8"}</span>
                </div>
                <button
                  type="button"
                  disabled={checkoutLoading}
                  onClick={handleCheckout}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-stone-950 py-4 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-lime-900 disabled:opacity-60"
                >
                  {checkoutLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Creating Checkout Session...
                    </>
                  ) : (
                    <>Express Checkout — ${subtotal + (freeShippingRemaining === 0 ? 0 : 8)}</>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
