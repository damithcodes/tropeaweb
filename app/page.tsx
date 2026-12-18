"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { images, site } from "@/lib/site";

const ease = [0.2, 0.8, 0.2, 1] as const;

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

const benefits = [
  {
    title: "Cooking",
    text: "Curries, tempering and frying — the quiet base of everyday Sri Lankan meals.",
    img: images.coconut,
    tag: "01 / Kitchen",
  },
  {
    title: "Hair care",
    text: "Massage a little into scalp and ends, rest, then wash out for soft shine.",
    img: images.splash,
    tag: "02 / Ritual",
  },
  {
    title: "Skin care",
    text: "A few warm drops for dry hands, elbows and heels. Simple, gentle, daily.",
    img: images.pieces,
    tag: "03 / Glow",
  },
  {
    title: "Baking",
    text: "Cakes and biscuits with a gentle coconut note, straight from the bottle.",
    img: images.label,
    tag: "04 / Sweet",
  },
];

const rituals = [
  ["Crack", "A mature coconut, opened at its best."],
  ["Press", "The white flesh gives up its clear, golden oil."],
  ["Settle", "Left to become bright, clean and calm."],
  ["Bottle", "Sealed into 750 ml of everyday Tropea."],
  ["Pour", "Into the pan, the palm, the ritual."],
];

const faqs = [
  [
    "How do I order?",
    "Choose your size and quantity, add your name, phone and delivery address, then send the ready-written WhatsApp message to 074 119 3166. You can also call 076 447 9628.",
  ],
  [
    "What sizes and prices are available?",
    "Tropea White Coconut Oil comes in 750 ml (Rs. 1,260) and 500 ml (Rs. 860) bottles.",
  ],
  [
    "Is delivery available?",
    "Yes — delivery can be arranged island-wide. Delivery is FREE when you buy three 750 ml bottles. Tropea confirms any delivery charge on WhatsApp before you pay.",
  ],
  [
    "Can I use it for hair and skin too?",
    "Yes. A little warmed between the palms works for scalp, ends, hands, elbows and heels. Patch-test first if your skin is sensitive.",
  ],
];

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState<"750 ml" | "500 ml">("750 ml");
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [error, setError] = useState("");

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bottleY = useTransform(heroProgress, [0, 1], [0, 130]);
  const bottleRotate = useTransform(heroProgress, [0, 1], [0, -5]);
  const titleY = useTransform(heroProgress, [0, 1], [0, -70]);
  const glowScale = useTransform(heroProgress, [0, 1], [1, 1.35]);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1900);
    return () => clearTimeout(t);
  }, []);

  const unitPrice = site.prices[size];
  const total = unitPrice * qty;
  const freeDelivery = size === "750 ml" && qty >= 3;
  const money = (n: number) => `Rs. ${n.toLocaleString("en-US")}`;

  const orderText = useMemo(
    () =>
      `New Tropea order\nWhite Coconut Oil ${size} x ${qty} (${money(unitPrice)} each)\nTotal: ${money(total)}${freeDelivery ? "\nDelivery: FREE (3+ x 750 ml offer)" : ""}\nName: ${form.name}\nPhone: ${form.phone}\nAddress: ${form.address}`,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [qty, form, size, unitPrice, total, freeDelivery],
  );

  const whatsappLink = (text: string) =>
    site.whatsappNumber
      ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`
      : "";

  const sendOrder = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError("Add your name, phone number and delivery address to send the order.");
      return;
    }
    setError("");
    window.open(whatsappLink(orderText), "_blank", "noopener,noreferrer");
  };

  return (
    <main>
      {/* ---------- Loader ---------- */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="loader"
            exit={{ opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 0.7, ease }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotateY: 70 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.1, ease }}
              className="loader-logo"
            >
              <Image src={images.logo} alt="Tropea" width={420} height={140} priority />
            </motion.div>
            <div className="loader-bar"><span /></div>
            <p>white coconut oil · by Tropea </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      {/* ---------- Nav ---------- */}
      <header className="nav">
        <a href="#home" className="nav-logo" aria-label="Tropea home">
          <Image src={images.logo} alt="Tropea" width={150} height={50} priority />
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#story" onClick={() => setMenuOpen(false)}>Story</a>
          <a href="#benefits" onClick={() => setMenuOpen(false)}>Uses</a>
          <a href="#ritual" onClick={() => setMenuOpen(false)}>Ritual</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
        </nav>
        <div className="nav-actions">
          <a className="btn btn-small" href="#order">Order now</a>
          <button
            className="menu-btn"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <section
        className="hero"
        id="home"
        ref={heroRef}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setTilt({
            x: (e.clientX - r.left) / r.width - 0.5,
            y: (e.clientY - r.top) / r.height - 0.5,
          });
        }}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <div className="hero-grain" aria-hidden />
        <motion.div className="hero-glow" style={{ scale: glowScale }} aria-hidden />
        {[...Array(14)].map((_, i) => (
          <span
            key={i}
            className="drop"
            aria-hidden
            style={
              {
                "--i": i,
                left: `${6 + ((i * 67) % 88)}%`,
                top: `${10 + ((i * 41) % 74)}%`,
                animationDelay: `${i * 0.55}s`,
              } as React.CSSProperties
            }
          />
        ))}

        <motion.div className="hero-copy" style={{ y: titleY }}>
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: loading ? 0 : 1, y: loading ? 24 : 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
          >
            ✦ Pure · Natural · Healthy
          </motion.p>
          <h1>
            {["Liquid", "sunlight,", "bottled."].map((word, i) => (
              <span className="line-mask" key={word}>
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: loading ? "110%" : "0%" }}
                  transition={{ duration: 1, delay: 0.25 + i * 0.14, ease }}
                >
                  {i === 1 ? <em>{word}</em> : word}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: loading ? 0 : 1, y: loading ? 24 : 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
          >
            Tropea white coconut oil — pure quality, trusted excellence,
            made with care in Morawaka. One bottle for curries, hair, skin
            and baking, delivered island-wide and ordered in seconds on
            WhatsApp.
          </motion.p>
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: loading ? 0 : 1, y: loading ? 24 : 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
          >
            <a className="btn" href="#order">Order on WhatsApp</a>
            <a className="btn btn-ghost" href="#product">See the bottle</a>
          </motion.div>
          <motion.ul
            className="hero-facts"
            initial={{ opacity: 0 }}
            animate={{ opacity: loading ? 0 : 1 }}
            transition={{ duration: 0.8, delay: 1.05 }}
          >
            <li><strong>Rs. 1,260</strong><span>750 ml bottle</span></li>
            <li><strong>Rs. 860</strong><span>500 ml bottle</span></li>
            <li><strong>FREE delivery</strong><span>on 3 × 750 ml bottles</span></li>
          </motion.ul>
        </motion.div>

        <motion.div className="hero-stage" style={{ y: bottleY, rotate: bottleRotate }}>
          <div
            className="hero-bottle-wrap"
            style={{
              transform: `perspective(1100px) rotateY(${tilt.x * 14}deg) rotateX(${-tilt.y * 10}deg) translate3d(${tilt.x * 18}px, ${tilt.y * 14}px, 0)`,
            }}
          >
            <Image
              src={images.bottle}
              alt="Tropea white coconut oil bottle with coconuts, palm leaves and a golden oil splash"
              width={1672}
              height={941}
              priority
              className="hero-bottle"
            />
          </div>
          <div className="hero-chip chip-a">100% natural</div>
          <div className="hero-chip chip-b">safe for your family</div>
        </motion.div>

      </section>

      {/* ---------- Story ---------- */}
      <section className="section story" id="story">
        <div className="story-media">
          <Reveal>
            <div className="story-img main-img">
              <Image src={images.splash} alt="Golden coconut oil splash with palm leaves" width={1000} height={700} />
            </div>
          </Reveal>
          <Reveal delay={0.15} className="story-img-float">
            <div className="story-img small-img">
              <Image src={images.coconut} alt="Fresh coconut, halved" width={640} height={600} />
            </div>
          </Reveal>
          <div className="story-stamp">pure quality<br />trusted excellence</div>
        </div>
        <div className="story-copy">
          <Reveal><p className="eyebrow dark">✦ The Tropea story</p></Reveal>
          <Reveal delay={0.08}>
            <h2>One simple product,<br /><em>made beautifully.</em></h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p>
              From Morawaka, Tropea is built around a single idea: pure,
              premium-quality white coconut oil, made with care for everyday
              life. It moves from the tempering pan to a Sunday hair ritual
              without missing a beat — and has represented Sri Lankan quality
              at exhibitions from Deniyaya to Colombo.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="story-stats">
              <div><strong>2 sizes</strong><span>500 ml &amp; 750 ml</span></div>
              <div><strong>100%</strong><span>natural coconut oil</span></div>
              <div><strong>Island-wide</strong><span>delivery arranged</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Benefits ---------- */}
      <section className="section benefits" id="benefits">
        <div className="section-head">
          <Reveal><p className="eyebrow dark">✦ One bottle, many uses</p></Reveal>
          <Reveal delay={0.08}><h2>Four rituals,<br /><em>one golden pour.</em></h2></Reveal>
        </div>
        <div className="benefit-grid">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1}>
              <article className="benefit-card">
                <div className="benefit-img">
                  <Image src={b.img} alt={b.title} width={800} height={620} />
                  <span className="benefit-tag">{b.tag}</span>
                </div>
                <div className="benefit-body">
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                  <span className="benefit-arrow">→</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Ritual ---------- */}
      <section className="ritual" id="ritual">
        <div className="section-head light">
          <Reveal><p className="eyebrow">✦ From palm to pour</p></Reveal>
          <Reveal delay={0.08}><h2>The journey of<br /><em>every drop.</em></h2></Reveal>
        </div>
        <div className="ritual-track">
          {rituals.map(([title, text], i) => (
            <Reveal key={title} delay={i * 0.08} className="ritual-card-wrap">
              <article className="ritual-card">
                <span className="ritual-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="ritual-drop" aria-hidden />
              </article>
            </Reveal>
          ))}
        </div>
        <div className="ritual-banner">
          <Image src={images.palm} alt="Palm leaves" width={1400} height={660} />
          <div className="ritual-banner-copy">
            <Reveal>
              <h3>“Clear as morning,<br />golden as evening.”</h3>
              <p>That is the Tropea standard in every bottle.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Product + Order ---------- */}
      <section className="section product" id="product">
        <div className="product-stage">
          <Reveal>
            <div className="product-frame">
              <div className="product-glow" aria-hidden />
              <Image src={images.bottle} alt="Tropea white coconut oil 750 ml bottle with coconuts" width={1672} height={941} className="product-photo" />
              <span className="product-badge">Rs. 1,260 · 750 ml</span>
            </div>
          </Reveal>
        </div>

        <div className="order" id="order">
          <Reveal><p className="eyebrow dark">✦ Order Tropea</p></Reveal>
          <Reveal delay={0.08}><h2>White Coconut Oil,<br /><em>from Rs. 860.</em></h2></Reveal>
          <Reveal delay={0.16}>
            <p className="order-sub">
              Pick your size and quantity, leave your details, and send.
              Your WhatsApp message is written for you — Tropea confirms
              delivery on WhatsApp. Prefer to talk? Call {site.callNumber}.
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="size-row" role="radiogroup" aria-label="Bottle size">
              {(["750 ml", "500 ml"] as const).map((s) => (
                <button
                  key={s}
                  role="radio"
                  aria-checked={size === s}
                  className={size === s ? "size-option active" : "size-option"}
                  onClick={() => setSize(s)}
                >
                  <strong>{s}</strong>
                  <span>{money(site.prices[s])}</span>
                  {s === "750 ml" && <em>free delivery × 3</em>}
                </button>
              ))}
            </div>

            <div className="qty-row">
              <span>Quantity</span>
              <div className="qty">
                <button aria-label="Fewer bottles" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <strong aria-live="polite">{qty} {qty > 1 ? "bottles" : "bottle"}</strong>
                <button aria-label="More bottles" onClick={() => setQty((q) => Math.min(99, q + 1))}>+</button>
              </div>
            </div>

            <div className="total-row">
              <span>Total{freeDelivery ? " · delivery FREE 🎉" : ""}</span>
              <strong>{money(total)}</strong>
            </div>
            {!freeDelivery && size === "750 ml" && (
              <p className="free-hint">Add {3 - qty} more 750 ml {3 - qty === 1 ? "bottle" : "bottles"} for FREE delivery.</p>
            )}

            <div className="form-grid">
              <label>
                Your name
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Sisuru Karunasena"
                  autoComplete="name"
                />
              </label>
              <label>
                Phone number
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="07X XXX XXXX"
                  type="tel"
                  autoComplete="tel"
                />
              </label>
              <label className="full">
                Delivery address
                <textarea
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House, street, city…"
                  rows={3}
                  autoComplete="street-address"
                />
              </label>
            </div>

            <div className="order-preview" aria-label="WhatsApp message preview">
              <span>WhatsApp preview</span>
              <pre>{orderText}</pre>
            </div>

            {error && <p className="form-error" role="alert">{error}</p>}

            <button className="btn btn-whatsapp" onClick={sendOrder}>
              Send order on WhatsApp →
            </button>
            <p className="order-note">No payment here. Tropea confirms delivery on WhatsApp first · Call {site.callNumber}</p>
          </Reveal>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="section steps">
        {[
          ["Fill in your order", "Choose 500 ml or 750 ml, the quantity, and your delivery details."],
          ["Send on WhatsApp", "Your message is written for you. Just press send to 074 119 3166."],
          ["Confirm delivery", "Tropea confirms delivery island-wide — free on 3 × 750 ml."],
        ].map(([title, text], i) => (
          <Reveal key={title} delay={i * 0.12}>
            <article className="step">
              <span>{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          </Reveal>
        ))}
      </section>

      {/* ---------- Gallery strip ---------- */}
      <section className="gallery" aria-label="Tropea gallery">
        {[images.coconut, images.label, images.pieces, images.heroWide, images.palm].map(
          (src, i) => (
            <div className="gallery-item" key={src + i}>
              <Image src={src} alt="" width={700} height={520} />
            </div>
          ),
        )}
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section faq" id="faq">
        <div className="section-head">
          <Reveal><p className="eyebrow dark">✦ Questions</p></Reveal>
          <Reveal delay={0.08}><h2>Before you <em>pour.</em></h2></Reveal>
        </div>
        <div className="faq-list">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={i * 0.06}>
              <details className="faq-item">
                <summary>{q}<span>+</span></summary>
                <p>{a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="final-cta">
        <Image src={images.bottle} alt="" width={1672} height={941} className="final-bottle" />
        <Reveal>
          <p className="eyebrow">✦ Tropea · Morawaka · Island-wide delivery</p>
          <h2>Your kitchen is<br /><em>waiting for gold.</em></h2>
          <a className="btn btn-gold" href="#order">Order your bottle — from Rs. 860</a>
        </Reveal>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="footer">
        <div className="footer-top">
          <Image src={images.logo} alt="Tropea" width={190} height={64} className="footer-logo" />
          <nav>
            <a href="#story">Story</a>
            <a href="#benefits">Uses</a>
            <a href="#order">Order</a>
            <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer">Facebook ↗</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Tropea coconut oil · {site.location} · WhatsApp {site.whatsappDisplay} · Call {site.callNumber}</span>
          <span className="credit">
            Website crafted by{" "}
            <a href={site.creatorUrl} target="_blank" rel="noopener noreferrer">
              {site.creatorName}
            </a>{" "}
            · nebultax.com
          </span>
        </div>
      </footer>

      <a
        className="wa-float"
        href={
          site.whatsappNumber
            ? whatsappLink("Hello Tropea, I want to know about your coconut oil.")
            : "#order"
        }
        target={site.whatsappNumber ? "_blank" : undefined}
        rel="noopener noreferrer"
      >
        <span aria-hidden>◉</span> WhatsApp us
      </a>
    </main>
  );
}
