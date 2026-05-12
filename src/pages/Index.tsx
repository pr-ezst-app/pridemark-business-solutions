import { useState, useRef, useCallback, useEffect } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.ezst.app/projects/1d4167e7-ff67-4720-ad53-088bd1c535a7/files/86e3ac26-96dc-401b-992c-570b104015c0.jpg";
const BEFORE_IMG = "https://cdn.ezst.app/projects/1d4167e7-ff67-4720-ad53-088bd1c535a7/files/e8410f97-4078-4ab0-a2a8-2927a92b5358.jpg";
const TEAM_IMG = "https://cdn.ezst.app/projects/1d4167e7-ff67-4720-ad53-088bd1c535a7/files/774e13b0-d41b-40b0-86c5-c0a4c5763bb5.jpg";

const NAV_LINKS = ["Home", "Services", "Portfolio", "Pricing", "About", "Blog", "Contact"];

const SERVICES = [
  { icon: "Home", title: "Residential Cleaning", desc: "Deep cleaning for your home — every room, every corner, impeccably done.", tag: "Most Popular" },
  { icon: "Building2", title: "Office Cleaning", desc: "Keep your workspace pristine. Daily, weekly, or custom schedules.", tag: "" },
  { icon: "Sparkles", title: "Deep Cleaning", desc: "Full-scale sanitization from top to bottom. Perfect after renovations.", tag: "" },
  { icon: "Sofa", title: "Upholstery Cleaning", desc: "Refresh sofas, chairs, and carpets with professional steam cleaning.", tag: "" },
  { icon: "Wind", title: "Post-Construction", desc: "Remove dust, debris, and residue after any construction project.", tag: "" },
  { icon: "Leaf", title: "Eco-Friendly Cleaning", desc: "Safe, green products that protect your family and the environment.", tag: "Green" },
];

const PORTFOLIO_ITEMS = [
  { label: "Kitchen", before: BEFORE_IMG, after: HERO_IMG },
  { label: "Living Room", before: BEFORE_IMG, after: HERO_IMG },
  { label: "Office Space", before: BEFORE_IMG, after: HERO_IMG },
];

const PRICING = [
  {
    name: "Essential",
    price: "$89",
    period: "per visit",
    features: ["Up to 2 bedrooms", "Kitchen & bathrooms", "Vacuuming & mopping", "Surface wipe-down"],
    highlight: false,
  },
  {
    name: "Standard",
    price: "$149",
    period: "per visit",
    features: ["Up to 4 bedrooms", "Full deep clean", "Inside appliances", "Eco products", "Window interiors"],
    highlight: true,
  },
  {
    name: "Premium",
    price: "$249",
    period: "per visit",
    features: ["Unlimited rooms", "Post-reno cleanup", "Upholstery cleaning", "Organizing service", "Priority booking", "Free follow-up"],
    highlight: false,
  },
];

const TESTIMONIALS = [
  { name: "Sarah M.", role: "Homeowner", text: "Pridemark transformed our house after renovation. Absolutely spotless — we couldn't believe the results!", rating: 5 },
  { name: "James T.", role: "Office Manager", text: "We've been using Pridemark weekly for 2 years. Consistent, professional, and genuinely trustworthy.", rating: 5 },
  { name: "Alicia R.", role: "Airbnb Host", text: "Our listing went from 3.8 to 4.9 stars after switching to Pridemark. Guests always mention how clean it is.", rating: 5 },
  { name: "David K.", role: "Restaurant Owner", text: "After late events, Pridemark has us ready to open by morning. Lifesavers. Outstanding team.", rating: 5 },
];

const BLOG_POSTS = [
  { date: "May 5, 2026", tag: "Tips", title: "7 Areas Most People Miss When Cleaning Their Home", excerpt: "Even the most diligent cleaners overlook these hidden spots. Here's your complete checklist." },
  { date: "Apr 28, 2026", tag: "Guide", title: "Eco-Friendly Cleaning: Products That Actually Work", excerpt: "We tested 40+ green products so you don't have to. Our honest, science-backed picks." },
  { date: "Apr 12, 2026", tag: "Business", title: "How a Clean Office Boosts Employee Productivity by 15%", excerpt: "Research confirms what we've always known — workspace cleanliness directly impacts performance." },
];

function BeforeAfterSlider({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePos = useCallback((clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPos((x / rect.width) * 100);
  }, []);

  const onMouseDown = () => { dragging.current = true; };
  const onMouseMove = (e: React.MouseEvent) => { if (dragging.current) updatePos(e.clientX); };
  const onMouseUp = () => { dragging.current = false; };
  const onTouchMove = (e: React.TouchEvent) => { updatePos(e.touches[0].clientX); };

  return (
    <div
      ref={sliderRef}
      className="ba-slider rounded-2xl overflow-hidden"
      style={{ height: 340 }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchMove={onTouchMove}
    >
      <img src={before} alt="Before" className="w-full h-full object-cover" />
      <div className="ba-after" style={{ width: `${pos}%` }}>
        <img
          src={after}
          alt="After"
          style={{ width: sliderRef.current?.offsetWidth || 400 }}
          className="h-full object-cover object-left"
        />
      </div>
      <div className="ba-line" style={{ left: `${pos}%` }} />
      <div className="ba-handle" style={{ left: `${pos}%` }}>
        <div className="flex items-center gap-0.5">
          <Icon name="ChevronLeft" size={14} />
          <Icon name="ChevronRight" size={14} />
        </div>
      </div>
      <div className="absolute bottom-3 left-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full font-body">Before</div>
      <div className="absolute bottom-3 right-3 bg-mint/90 text-white text-xs px-2 py-1 rounded-full font-body">After</div>
    </div>
  );
}

function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur shadow-sm" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-mint rounded-lg flex items-center justify-center">
            <Icon name="Sparkles" size={16} className="text-white" />
          </div>
          <span className="font-display text-xl font-bold text-navy">Pridemark</span>
        </div>

        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-body text-navy/70 hover:text-mint transition-colors duration-200">
              {link}
            </a>
          ))}
        </div>

        <a href="#contact" className="hidden md:inline-flex items-center gap-2 bg-mint text-white text-sm font-body font-medium px-5 py-2.5 rounded-full hover:bg-mint/90 transition-colors">
          Get a Free Quote
        </a>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          <Icon name={open ? "X" : "Menu"} size={22} />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-border px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-body text-navy/70" onClick={() => setOpen(false)}>
              {link}
            </a>
          ))}
          <a href="#contact" className="inline-flex items-center justify-center bg-mint text-white text-sm font-body font-medium px-5 py-2.5 rounded-full">
            Get a Free Quote
          </a>
        </div>
      )}
    </nav>
  );
}

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      {/* Hero */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-navy">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Clean space" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-mint/20 border border-mint/30 text-mint text-xs font-body px-3 py-1.5 rounded-full mb-6">
              <Icon name="Star" size={12} />
              Rated #1 Cleaning Service in the City
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              Spotless.<br />
              <span className="text-mint italic">Every Time.</span>
            </h1>
            <p className="font-body text-white/70 text-lg leading-relaxed mb-8 max-w-md">
              Premium residential and commercial cleaning that transforms your space. Trusted by 2,000+ clients across the city.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 bg-mint text-white font-body font-semibold px-7 py-3.5 rounded-full hover:bg-mint/90 transition-colors">
                Book a Cleaning
                <Icon name="ArrowRight" size={16} />
              </a>
              <a href="#portfolio" className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 font-body font-medium px-7 py-3.5 rounded-full hover:bg-white/20 transition-colors">
                View Our Work
              </a>
            </div>

            <div className="flex gap-8 mt-12">
              {[["2,000+", "Happy Clients"], ["5★", "Average Rating"], ["8 yrs", "In Business"]].map(([num, label]) => (
                <div key={label}>
                  <div className="font-display text-2xl font-bold text-white">{num}</div>
                  <div className="font-body text-white/50 text-xs mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden md:block animate-slide-up">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
              <p className="font-body text-white/80 text-sm mb-4 flex items-center gap-2">
                <Icon name="Sliders" size={14} className="text-mint" />
                Drag to see the transformation
              </p>
              <BeforeAfterSlider before={BEFORE_IMG} after={HERO_IMG} />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-mint-light text-mint text-xs font-body font-medium px-3 py-1.5 rounded-full mb-4">
              What We Do
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mb-4">Our Services</h2>
            <p className="font-body text-navy/60 max-w-md mx-auto">From cozy homes to busy offices — we handle every space with the same meticulous care.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div key={s.title} className="group bg-white border border-border rounded-2xl p-7 hover-lift hover:border-mint/30 transition-all duration-300 relative">
                {s.tag && (
                  <span className="absolute top-5 right-5 text-[10px] font-body font-semibold bg-mint text-white px-2 py-0.5 rounded-full">
                    {s.tag}
                  </span>
                )}
                <div className="w-12 h-12 bg-mint-light rounded-xl flex items-center justify-center mb-5 group-hover:bg-mint/20 transition-colors">
                  <Icon name={s.icon} size={22} className="text-mint" />
                </div>
                <h3 className="font-display text-xl font-bold text-navy mb-2">{s.title}</h3>
                <p className="font-body text-navy/60 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio / Before & After */}
      <section id="portfolio" className="section-pad bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-mint-light text-mint text-xs font-body font-medium px-3 py-1.5 rounded-full mb-4">
              Transformations
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mb-4">See the Difference</h2>
            <p className="font-body text-navy/60 max-w-md mx-auto">Drag the slider on any image to reveal the before/after transformation.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PORTFOLIO_ITEMS.map((item) => (
              <div key={item.label} className="group">
                <BeforeAfterSlider before={item.before} after={item.after} />
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="font-display font-semibold text-navy text-lg">{item.label}</span>
                  <span className="text-xs font-body text-navy/50 flex items-center gap-1">
                    <Icon name="Sliders" size={12} />
                    Drag to reveal
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-mint-light text-mint text-xs font-body font-medium px-3 py-1.5 rounded-full mb-4">
              Transparent Pricing
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mb-4">Simple, Clear Plans</h2>
            <p className="font-body text-navy/60 max-w-md mx-auto">No surprises, no hidden fees. Just honest pricing for exceptional cleaning.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-start">
            {PRICING.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 border relative ${
                  plan.highlight
                    ? "bg-navy border-navy shadow-2xl scale-105"
                    : "bg-white border-border hover:border-mint/30"
                } hover-lift transition-all`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-mint text-white text-xs font-body font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className={`font-display text-2xl font-bold mb-1 ${plan.highlight ? "text-white" : "text-navy"}`}>{plan.name}</h3>
                <div className="flex items-end gap-1 mb-6">
                  <span className={`font-display text-4xl font-black ${plan.highlight ? "text-mint" : "text-navy"}`}>{plan.price}</span>
                  <span className={`font-body text-sm pb-1 ${plan.highlight ? "text-white/50" : "text-navy/50"}`}>{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <Icon name="Check" size={14} className="text-mint flex-shrink-0" />
                      <span className={`font-body text-sm ${plan.highlight ? "text-white/80" : "text-navy/70"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`block text-center font-body font-semibold text-sm py-3 rounded-full transition-colors ${
                    plan.highlight
                      ? "bg-mint text-white hover:bg-mint/90"
                      : "bg-mint-light text-mint hover:bg-mint/20"
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section-pad bg-cream">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img src={TEAM_IMG} alt="Pridemark team" className="rounded-2xl w-full object-cover h-96" />
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-mint rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name="Shield" size={20} className="text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-navy text-sm">Fully Insured</div>
                <div className="font-body text-navy/60 text-xs">Background-checked team</div>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 bg-mint-light text-mint text-xs font-body font-medium px-3 py-1.5 rounded-full mb-6">
              Our Story
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mb-6 leading-tight">
              Cleaning is<br />
              <span className="text-mint italic">Our Craft</span>
            </h2>
            <p className="font-body text-navy/60 leading-relaxed mb-6">
              Founded in 2018, Pridemark was built on one belief: every space deserves to be genuinely clean — not just surface-level tidy. We've grown from a two-person team to 30+ trained professionals serving thousands of homes and businesses.
            </p>
            <p className="font-body text-navy/60 leading-relaxed mb-8">
              We use only eco-certified products, thorough checklists, and a quality guarantee on every visit. Your satisfaction isn't just our goal — it's our standard.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {[["30+", "Trained Staff"], ["98%", "Client Retention"], ["15K+", "Cleanings Done"]].map(([num, label]) => (
                <div key={label} className="text-center bg-white rounded-xl p-4">
                  <div className="font-display text-2xl font-black text-mint">{num}</div>
                  <div className="font-body text-navy/60 text-xs mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section-pad bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-mint/20 border border-mint/30 text-mint text-xs font-body font-medium px-3 py-1.5 rounded-full mb-4">
              Client Reviews
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">What Clients Say</h2>
            <p className="font-body text-white/50 max-w-md mx-auto">Over 500 five-star reviews. Here's what our clients love most.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Icon key={i} name="Star" size={14} className="text-mint" />
                  ))}
                </div>
                <p className="font-body text-white/80 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div>
                  <div className="font-display font-bold text-white text-sm">{t.name}</div>
                  <div className="font-body text-white/40 text-xs">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-14">
            <div>
              <div className="inline-flex items-center gap-2 bg-mint-light text-mint text-xs font-body font-medium px-3 py-1.5 rounded-full mb-4">
                Insights
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-navy">Cleaning Blog</h2>
            </div>
            <a href="#blog" className="hidden md:inline-flex items-center gap-2 text-mint font-body text-sm font-medium hover:gap-3 transition-all">
              All posts <Icon name="ArrowRight" size={14} />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {BLOG_POSTS.map((post) => (
              <article key={post.title} className="group cursor-pointer">
                <div className="bg-cream rounded-2xl h-44 mb-5 flex items-center justify-center group-hover:bg-mint-light transition-colors">
                  <Icon name="BookOpen" size={32} className="text-mint/40 group-hover:text-mint transition-colors" />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-body font-medium bg-mint-light text-mint px-2.5 py-0.5 rounded-full">{post.tag}</span>
                  <span className="text-xs font-body text-navy/40">{post.date}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-navy mb-2 group-hover:text-mint transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="font-body text-navy/60 text-sm leading-relaxed">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section-pad bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-mint-light text-mint text-xs font-body font-medium px-3 py-1.5 rounded-full mb-4">
              Get in Touch
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mb-4">Book Your Cleaning</h2>
            <p className="font-body text-navy/60 max-w-sm mx-auto">Tell us about your space and we'll get back within 2 hours with a free quote.</p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="block font-body text-sm font-medium text-navy mb-2">Full Name</label>
                <input type="text" placeholder="Jane Smith" className="w-full border border-border rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-mint focus:ring-1 focus:ring-mint transition-colors" />
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-navy mb-2">Email</label>
                <input type="email" placeholder="jane@example.com" className="w-full border border-border rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-mint focus:ring-1 focus:ring-mint transition-colors" />
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-navy mb-2">Phone</label>
                <input type="tel" placeholder="+1 (555) 000-0000" className="w-full border border-border rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-mint focus:ring-1 focus:ring-mint transition-colors" />
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-navy mb-2">Service Type</label>
                <select className="w-full border border-border rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-mint focus:ring-1 focus:ring-mint transition-colors bg-white">
                  <option>Residential Cleaning</option>
                  <option>Office Cleaning</option>
                  <option>Deep Cleaning</option>
                  <option>Post-Construction</option>
                  <option>Upholstery Cleaning</option>
                </select>
              </div>
            </div>
            <div className="mb-6">
              <label className="block font-body text-sm font-medium text-navy mb-2">Message (optional)</label>
              <textarea rows={4} placeholder="Tell us about your space, preferred schedule, or any special requests..." className="w-full border border-border rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-mint focus:ring-1 focus:ring-mint transition-colors resize-none" />
            </div>
            <button className="w-full bg-mint text-white font-body font-semibold py-4 rounded-full hover:bg-mint/90 transition-colors flex items-center justify-center gap-2">
              Request Free Quote
              <Icon name="ArrowRight" size={16} />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              { icon: "Phone", label: "Call Us", value: "+1 (555) 012-3456" },
              { icon: "Mail", label: "Email", value: "hello@pridemark.com" },
              { icon: "MapPin", label: "Service Area", value: "City-wide coverage" },
            ].map(({ icon, label, value }) => (
              <div key={label} className="flex items-center gap-4 bg-white rounded-2xl p-5">
                <div className="w-10 h-10 bg-mint-light rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon name={icon} size={18} className="text-mint" />
                </div>
                <div>
                  <div className="font-body text-xs text-navy/50">{label}</div>
                  <div className="font-body font-medium text-navy text-sm">{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-mint rounded-lg flex items-center justify-center">
              <Icon name="Sparkles" size={16} className="text-white" />
            </div>
            <span className="font-display text-xl font-bold text-white">Pridemark</span>
          </div>
          <p className="font-body text-white/40 text-sm">© 2026 Pridemark Cleaning Services. All rights reserved.</p>
          <div className="flex gap-4">
            {["Facebook", "Instagram", "Linkedin"].map(s => (
              <a key={s} href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-mint/30 transition-colors">
                <Icon name={s} size={14} className="text-white/70" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
