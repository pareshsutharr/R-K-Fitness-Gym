import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "plans", label: "Plans" },
  { id: "facilities", label: "Facilities" },
  { id: "gallery", label: "Gallery" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

const GALLERY_TILES = [
  // Update these labels/colors to reflect real gallery photos later.
  { title: "Strength Floor", palette: "from-fuchsia-600/70 via-purple-600/40 to-zinc-900" },
  { title: "Cardio Bay", palette: "from-lime-500/70 via-emerald-500/40 to-zinc-900" },
  { title: "Functional Zone", palette: "from-cyan-500/70 via-blue-500/40 to-zinc-900" },
  { title: "Free Weights", palette: "from-yellow-400/70 via-orange-500/40 to-zinc-900" },
  { title: "Coaching Corner", palette: "from-rose-500/70 via-pink-500/40 to-zinc-900" },
  { title: "Transformation Wall", palette: "from-violet-500/70 via-indigo-500/40 to-zinc-900" },
  { title: "HIIT Area", palette: "from-teal-500/70 via-green-500/40 to-zinc-900" },
  { title: "Evening Batch", palette: "from-amber-400/70 via-red-500/40 to-zinc-900" },
];

const TESTIMONIALS = [
  { name: "Rahul Patel", text: "Great trainers and disciplined environment. I saw visible fat loss in just a few weeks." },
  { name: "Priya Shah", text: "The gym is clean, motivating, and very beginner-friendly. Staff is supportive every day." },
  { name: "Amit Yadav", text: "Excellent strength setup and proper guidance. Workouts are practical and result-focused." },
  { name: "Neha Verma", text: "I joined for fitness and stayed for the community. Very positive atmosphere and coaching." },
  { name: "Sanjay Kumar", text: "Flexible timings and strong trainer support helped me stay consistent with my routine." },
];

const PLAN_DATA = [
  {
    title: "1 Month",
    subtitle: "Starter",
    price: "₹____",
    popular: false,
    benefits: [
      "Full gym access",
      "Basic trainer guidance",
      "Flexible workout timing",
      "Cardio + strength zones",
      "Progress tracking support",
    ],
  },
  {
    title: "3 Months",
    subtitle: "Best Value",
    price: "₹____",
    popular: true,
    benefits: [
      "Everything in Starter",
      "Goal-based training plan",
      "Technique correction support",
      "Priority trainer attention",
      "Best value commitment",
    ],
  },
  {
    title: "6 Months",
    subtitle: "Transformation",
    price: "₹____",
    popular: false,
    benefits: [
      "Long-term transformation focus",
      "Structured progression plan",
      "Body recomposition guidance",
      "Habit and consistency support",
      "Performance milestone tracking",
    ],
  },
];

const FACILITIES = [
  { name: "Cardio Zone", desc: "Treadmills, cycles, and endurance-focused setup." },
  { name: "Strength Training", desc: "Free weights and machine stations for all levels." },
  { name: "Functional Training", desc: "Dynamic routines for agility, stamina, and mobility." },
  { name: "Personal Training", desc: "One-on-one coaching with personalized progression." },
  { name: "Weight Loss Program", desc: "Targeted routines for fat loss and conditioning." },
  { name: "Transformation Support", desc: "Long-term plans with check-ins and accountability." },
];

const RESULTS = [
  { title: "Fat Loss Journey", text: "Structured workouts with consistent progress tracking." },
  { title: "Muscle Gain", text: "Strength progression with form-first coaching." },
  { title: "Strength Progress", text: "Measured improvements in lifts and endurance." },
];

const BUSINESS = {
  name: "R K Fitness Gym",
  phoneDisplay: "092653 68522",
  phoneInternational: "919265368522",
  area: "Pandesara, Surat",
  rating: "4.9",
  reviewCount: 212,
  address:
    "First floor, Bank of India, 544, MAIN ROAD, Gujarat Housing Board, JALARAM NAGAR, Pandesara, Udhana, Surat, Gujarat 394221",
  hours: "Open • Closes 9:30 pm", // Update if listing hours change.
};

const defaultInquiry =
  "Hello Sir, I want membership details for R K Fitness Gym (Pandesara). Please share plans, fees and timings.";

export function encodeWhatsAppText(text) {
  return encodeURIComponent(text || "");
}

export function openWhatsApp(message) {
  const url = `https://wa.me/${BUSINESS.phoneInternational}?text=${encodeWhatsAppText(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [showToast, setShowToast] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", goal: "Weight Loss", message: "" });

  const directionsUrl = useMemo(() => {
    const query = encodeURIComponent(BUSINESS.address);
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) setActiveSection(visible[0].target.id);
      },
      { threshold: [0.2, 0.5, 0.7], rootMargin: "-20% 0px -30% 0px" }
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (lightboxIndex < 0) return;

    const onKey = (event) => {
      if (event.key === "Escape") setLightboxIndex(-1);
      if (event.key === "ArrowRight") setLightboxIndex((prev) => (prev + 1) % GALLERY_TILES.length);
      if (event.key === "ArrowLeft") setLightboxIndex((prev) => (prev - 1 + GALLERY_TILES.length) % GALLERY_TILES.length);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false);
    }
  };

  const submitForm = (event) => {
    event.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const sendFormToWhatsApp = () => {
    const message = `Hello Sir, I am interested in R K Fitness Gym (Pandesara).%0AName: ${form.name || "-"}%0APhone: ${form.phone || "-"}%0AGoal: ${form.goal || "-"}%0AMessage: ${form.message || "-"}`.replaceAll(
      "%0A",
      "\n"
    );
    openWhatsApp(message);
  };

  return (
    <div className="min-h-screen scroll-smooth bg-zinc-950 text-zinc-100 selection:bg-lime-400 selection:text-zinc-900">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(168,85,247,0.25),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(163,230,53,0.15),transparent_30%),linear-gradient(to_bottom,rgba(9,9,11,1),rgba(9,9,11,0.95))]" />

      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          isScrolled ? "border-zinc-800/80 bg-zinc-950/80 backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-left">
            <p className="text-base font-bold tracking-wide text-white md:text-lg">R K Fitness Gym</p>
          </button>

          <div className="hidden items-center gap-2 md:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeSection === link.id
                    ? "bg-fuchsia-500/20 text-fuchsia-200 ring-1 ring-fuchsia-400/40"
                    : "text-zinc-300 hover:bg-zinc-800/60 hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollToSection("contact")}
              className="rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-zinc-900 shadow-[0_0_30px_rgba(163,230,53,0.35)] transition hover:bg-lime-300"
            >
              Join Now
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-xl border border-zinc-700 p-2 text-zinc-200 md:hidden"
              aria-label="Toggle menu"
            >
              <span className="block h-0.5 w-5 bg-current" />
              <span className="mt-1 block h-0.5 w-5 bg-current" />
              <span className="mt-1 block h-0.5 w-5 bg-current" />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-zinc-800 bg-zinc-950/95 px-4 pb-4 md:hidden"
            >
              <div className="flex flex-col gap-2 pt-3">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={`rounded-xl px-3 py-2 text-left text-sm ${
                      activeSection === link.id ? "bg-fuchsia-500/20 text-fuchsia-200" : "text-zinc-200"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-8 md:px-8">
        <section className="grid gap-8 pb-10 pt-4 md:grid-cols-2 md:items-center md:gap-10 md:pt-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="mb-3 inline-flex items-center rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 px-3 py-1 text-xs font-medium text-fuchsia-200">
              {BUSINESS.area}
            </p>
            <h1 className="text-4xl font-black leading-tight text-white md:text-6xl">
              Pandesara&apos;s Most Trusted Gym for Real Results.
            </h1>
            <p className="mt-4 max-w-xl text-zinc-300 md:text-lg">
              4.9★ rated by 212+ members - Strength • Fat Loss • Transformation
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => scrollToSection("plans")}
                className="rounded-2xl bg-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_40px_rgba(217,70,239,0.35)] hover:bg-fuchsia-400"
              >
                View Plans
              </button>
              <button
                onClick={() => openWhatsApp(defaultInquiry)}
                className="rounded-2xl border border-lime-400/50 bg-lime-400/10 px-5 py-3 text-sm font-semibold text-lime-300 hover:bg-lime-400/20"
              >
                WhatsApp Now
              </button>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Strength Training", "Weight Loss", "Personal Coaching"].map((tag) => (
                <span key={tag} className="rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-1 text-xs text-zinc-200">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-fuchsia-700/40 via-zinc-900 to-lime-600/20 p-6 shadow-2xl"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_0%,rgba(163,230,53,0.2),transparent_35%)]" />
            <div className="relative space-y-4">
              <div className="h-56 rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950 md:h-72" />
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { k: "4.9★", v: "Rating" },
                  { k: "212", v: "Reviews" },
                  { k: "9:30 PM", v: "Open till" },
                ].map((item) => (
                  <div key={item.v} className="rounded-2xl border border-zinc-700/80 bg-zinc-900/80 p-3 text-center">
                    <p className="text-lg font-bold text-white">{item.k}</p>
                    <p className="text-xs text-zinc-400">{item.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <section className="grid gap-3 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            `4.9★ Rated (${BUSINESS.reviewCount} Reviews)`,
            "Certified Trainers",
            "Clean Equipment",
            "Friendly Community",
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 text-sm text-zinc-200">
              {item}
            </div>
          ))}
        </section>

        <section id="about" className="scroll-mt-24 py-12">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Why R K Fitness Gym?</h2>
          <p className="mt-4 max-w-3xl text-zinc-300">
            R K Fitness Gym combines quality equipment, an energetic environment, and trainers who focus on practical
            progress. Members get personal attention, smart workout structure, and ongoing motivation for fat loss,
            strength, and transformation goals.
          </p>
          <p className="mt-3 max-w-3xl text-zinc-400">
            I trained here for around 3 months earlier and genuinely liked the atmosphere and trainers.
          </p>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {[
              "Modern Strength & Cardio Setup",
              "Fat Loss & Body Recomposition Programs",
              "Personal Training Guidance",
            ].map((point) => (
              <div key={point} className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 text-zinc-100">
                <p className="text-lime-300">◆</p>
                <p className="mt-2 text-sm">{point}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="plans" className="scroll-mt-24 py-12">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Membership Plans</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {PLAN_DATA.map((plan) => (
              <div
                key={plan.title}
                className={`relative rounded-3xl border p-6 ${
                  plan.popular
                    ? "border-fuchsia-400 bg-gradient-to-b from-fuchsia-500/15 to-zinc-900 shadow-[0_0_40px_rgba(217,70,239,0.25)]"
                    : "border-zinc-800 bg-zinc-900/70"
                }`}
              >
                {plan.popular && (
                  <span className="absolute right-4 top-4 rounded-full bg-lime-400 px-3 py-1 text-xs font-bold text-zinc-900">
                    Most Popular
                  </span>
                )}
                <p className="text-sm text-zinc-400">{plan.subtitle}</p>
                <h3 className="mt-1 text-2xl font-bold text-white">{plan.title}</h3>
                <p className="mt-3 text-3xl font-black text-lime-300">{plan.price}</p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                  {plan.benefits.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
                <button
                  onClick={() => openWhatsApp(defaultInquiry)}
                  className="mt-6 w-full rounded-xl bg-lime-400 px-4 py-3 text-sm font-semibold text-zinc-900 hover:bg-lime-300"
                >
                  Enquire on WhatsApp
                </button>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-zinc-400">Prices may vary. Contact for latest offers.</p>
          <p className="mt-2 text-xs text-zinc-500">{/* Update prices in PLAN_DATA above when finalizing plans. */}</p>
        </section>

        <section id="facilities" className="scroll-mt-24 py-12">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Facilities / Services</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map((item) => (
              <div key={item.name} className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
                <p className="text-lg text-fuchsia-300">⬢</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{item.name}</h3>
                <p className="mt-2 text-sm text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-12">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Transformations &amp; Progress</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {RESULTS.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-5"
              >
                <div className="h-36 rounded-2xl bg-gradient-to-br from-fuchsia-500/30 via-zinc-900 to-lime-500/20" />
                <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{item.text}</p>
              </div>
            ))}
          </div>
          <button
            onClick={() => scrollToSection("contact")}
            className="mt-6 rounded-xl bg-fuchsia-500 px-5 py-3 text-sm font-semibold text-white hover:bg-fuchsia-400"
          >
            Start Your Journey
          </button>
        </section>

        <section id="gallery" className="scroll-mt-24 py-12">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Inside the Gym</h2>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {GALLERY_TILES.map((tile, index) => (
              <button
                key={tile.title}
                onClick={() => setLightboxIndex(index)}
                className={`group relative h-36 overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br ${tile.palette} p-3 text-left transition hover:scale-[1.02] md:h-44`}
              >
                <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/10" />
                <p className="relative text-sm font-medium text-white">{tile.title}</p>
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-zinc-500">{/* Update GALLERY_TILES above with real media labels when ready. */}</p>
        </section>

        <section id="reviews" className="scroll-mt-24 py-12">
          <h2 className="text-3xl font-bold text-white md:text-4xl">What Members Say</h2>
          <div className="mt-4 rounded-2xl border border-lime-400/30 bg-lime-400/10 p-4 text-lime-200">
            {BUSINESS.rating}★ Google Rating ({BUSINESS.reviewCount} reviews)
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <div key={item.name} className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
                <p className="text-sm text-zinc-300">“{item.text}”</p>
                <p className="mt-3 text-sm font-semibold text-white">- {item.name}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-zinc-500">Based on Google reviews</p>
        </section>

        <section id="contact" className="scroll-mt-24 py-12">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Visit R K Fitness Gym, Pandesara</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <form onSubmit={submitForm} className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6">
              <div className="grid gap-4">
                <label className="text-sm">
                  <span className="mb-1 block text-zinc-300">Name *</span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none ring-fuchsia-400/40 focus:ring"
                    placeholder="Your name"
                  />
                </label>

                <label className="text-sm">
                  <span className="mb-1 block text-zinc-300">Phone *</span>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none ring-fuchsia-400/40 focus:ring"
                    placeholder="Your phone"
                  />
                </label>

                <label className="text-sm">
                  <span className="mb-1 block text-zinc-300">Goal</span>
                  <select
                    value={form.goal}
                    onChange={(e) => setForm((prev) => ({ ...prev, goal: e.target.value }))}
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none ring-fuchsia-400/40 focus:ring"
                  >
                    <option>Weight Loss</option>
                    <option>Muscle Gain</option>
                    <option>Fitness</option>
                    <option>Other</option>
                  </select>
                </label>

                <label className="text-sm">
                  <span className="mb-1 block text-zinc-300">Message</span>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    rows={4}
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none ring-fuchsia-400/40 focus:ring"
                    placeholder="Tell us your fitness goal"
                  />
                </label>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    className="rounded-xl bg-fuchsia-500 px-5 py-3 text-sm font-semibold text-white hover:bg-fuchsia-400"
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={sendFormToWhatsApp}
                    className="rounded-xl bg-lime-400 px-5 py-3 text-sm font-semibold text-zinc-900 hover:bg-lime-300"
                  >
                    Send on WhatsApp
                  </button>
                </div>
              </div>
            </form>

            <aside className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6">
              <h3 className="text-xl font-semibold text-white">Contact Details</h3>
              <p className="mt-4 text-sm text-zinc-300">{BUSINESS.address}</p>
              <a href={`tel:+${BUSINESS.phoneInternational}`} className="mt-3 block text-lime-300 hover:text-lime-200">
                {BUSINESS.phoneDisplay}
              </a>
              <p className="mt-2 text-sm text-zinc-300">{BUSINESS.hours}</p>
              <p className="mt-1 text-xs text-zinc-500">{/* Update BUSINESS.hours above if gym timings change. */}</p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => openWhatsApp(defaultInquiry)}
                  className="rounded-xl bg-lime-400 px-4 py-2 text-sm font-semibold text-zinc-900"
                >
                  WhatsApp
                </button>
                <a
                  href={`tel:+${BUSINESS.phoneInternational}`}
                  className="rounded-xl border border-zinc-700 px-4 py-2 text-sm text-zinc-200"
                >
                  Call Now
                </a>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-zinc-700 px-4 py-2 text-sm text-zinc-200"
                >
                  Directions
                </a>
              </div>

              <div className="mt-6 rounded-2xl border border-zinc-700 bg-zinc-950 p-6 text-center text-sm text-zinc-400">
                Google Map Embed
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800 bg-zinc-950/90">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p className="text-lg font-semibold text-white">Train Consistently. Transform Confidently.</p>
            <p className="mt-1 text-sm text-zinc-400">{BUSINESS.name}</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-zinc-400">
            {NAV_LINKS.map((link) => (
              <button key={link.id} onClick={() => scrollToSection(link.id)} className="hover:text-white">
                {link.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-zinc-500">© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
        </div>
      </footer>

      <button
        onClick={() => openWhatsApp(defaultInquiry)}
        className="fixed bottom-5 right-5 z-50 rounded-full bg-lime-400 px-5 py-3 text-sm font-bold text-zinc-900 shadow-[0_0_30px_rgba(163,230,53,0.4)] hover:bg-lime-300"
      >
        WhatsApp
      </button>

      <AnimatePresence>
        {lightboxIndex >= 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(-1)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl border border-zinc-700 bg-zinc-950 p-4"
            >
              <div
                className={`h-[55vh] rounded-2xl bg-gradient-to-br ${GALLERY_TILES[lightboxIndex].palette} p-4 md:h-[65vh]`}
              >
                <p className="text-lg font-semibold text-white">{GALLERY_TILES[lightboxIndex].title}</p>
              </div>
              <button
                onClick={() => setLightboxIndex(-1)}
                className="absolute right-7 top-7 rounded-full bg-black/40 px-3 py-1 text-sm text-white"
              >
                ✕
              </button>
              <button
                onClick={() => setLightboxIndex((prev) => (prev - 1 + GALLERY_TILES.length) % GALLERY_TILES.length)}
                className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-black/40 px-3 py-2 text-white"
              >
                ←
              </button>
              <button
                onClick={() => setLightboxIndex((prev) => (prev + 1) % GALLERY_TILES.length)}
                className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-black/40 px-3 py-2 text-white"
              >
                →
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-24 left-1/2 z-50 w-[90%] max-w-sm -translate-x-1/2 rounded-xl border border-lime-400/40 bg-zinc-900 px-4 py-3 text-center text-sm text-lime-200"
          >
            Thanks! We&apos;ll contact you shortly.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
