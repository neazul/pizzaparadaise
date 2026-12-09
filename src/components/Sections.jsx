import { useState } from "react";
import * as A from "../assets";
import { menu, offers, features, reviews } from "../data";

const Title = ({ sub, children }) => (
  <div className="section-title">
    <h2>{children}</h2>
    <p>{sub}</p>
  </div>
);
export const Banner = ({ children, sub }) => (
  <section className="container page-banner">
    <div className="banner-card">
      <h1>{children}</h1>
      <p>{sub}</p>
    </div>
  </section>
);
const Burst = ({ children, small, round }) => (
  <div className={"burst" + (small ? " sm" : "") + (round ? " round" : "")}>
    {children}
  </div>
);

export function Hero() {
  return (
    <section className="container hero-section">
      <div className="hero-card">
        <div className="hero-copy">
          <p className="script-intro">Welcome to</p>
          <h1>
            Pizza <br />
            <span>Paradise</span>
          </h1>
          <h2>Good Food. Good Mood.</h2>
          <p className="hero-description">
            Indulge in the perfect blend of fresh ingredients, cheesy goodness
            and irresistible taste!
          </p>
          <div className="row-wrap">
            <a className="btn btn-orange" href="#menu">
              Order Now →
            </a>
            <a className="btn-watch" href="#gallery">
              <span className="play">▶</span> Watch Video
            </a>
          </div>
        </div>
        <img className="hero-img" src={A.heroPizza} alt="Cheesy pizza slice" />
        <img className="deco basil b-hero" src={A.basil} alt="" />
      </div>
    </section>
  );
}

export function MenuGrid({
  items = menu,
  onAdd,
  cols = 4,
  subtitle,
  children,
}) {
  return (
    <section className="container section-pad">
      <Title sub={subtitle}>{children}</Title>
      <div className={"grid c" + cols}>
        {items.map((p) => (
          <div className="card menu-card" key={p.id}>
            <img src={p.img} alt={p.name} />
            <h5>{p.name}</h5>
            <small>{p.tag}</small>
            <div className="price">৳ {p.price}</div>
            <button className="btn btn-orange btn-sm" onClick={() => onAdd(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Promo() {
  return (
    <section className="container promo-section">
      <div className="promo-card">
        <div className="promo-copy">
          <span className="tag-pill">Limited Time Offer</span>
          <h2>
            Get <span>30%</span> OFF
          </h2>
          <h3>on Your First Order!</h3>
          <a className="btn btn-orange" href="#menu">
            Order Now →
          </a>
        </div>
        <img className="promo-img" src={A.promoPizza} alt="30% off pizza" />
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="container section-pad">
      <Title sub="Because you deserve the best!">
        Why <span>Choose</span> Us?
      </Title>
      <div className="grid c5 why-row">
        {features.map(([img, label]) => (
          <div className="why-item" key={label}>
            <img src={img} alt="" />
            <h6>{label}</h6>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Fresh() {
  return (
    <section className="container section-pad">
      <div className="card fresh-card">
        <div>
          <h2 className="about-title">
            Made with <span>Fresh Ingredients</span>
          </h2>
          <p>
            Ripe tomatoes, fresh basil, mushrooms and real mozzarella — every
            pizza is built from ingredients picked for taste and baked to order.
          </p>
          <a className="btn btn-orange" href="#menu">
            See the Menu →
          </a>
        </div>
        <img src={A.fresh} alt="Tomatoes, basil and mushrooms" />
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section className="container section-pad rel">
      <img className="deco basil b-left" src={A.basil} alt="" />
      <img className="deco basil b-right" src={A.basil} alt="" />
      <Title sub="A glimpse of our delicious pizzas!">
        Pizza <span>Gallery</span>
      </Title>
      <div className="gallery-grid">
        <div className="g-big">
          <img src={A.margherita} alt="" />
        </div>
        <div>
          <img src={A.cheesePull} alt="" />
        </div>
        <div>
          <img src={A.pepperoni} alt="" />
        </div>
        <div className="g-wide">
          <img src={A.veggie} alt="" />
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="container section-pad">
      <div className="card about-card">
        <div>
          <h2 className="about-title">
            About <span>Pizza Paradise</span>
          </h2>
          <p>
            At Pizza Paradise, we believe pizza is more than just food — it’s a
            feeling! With fresh ingredients, delicious recipes, and a passion
            for great taste, we bring you the best pizza experience in town.
          </p>
          <a className="btn btn-orange" href="#contact">
            Learn More →
          </a>
        </div>
        <img
          className="about-img"
          src={A.restaurant}
          alt="Pizza Paradise restaurant"
        />
      </div>
    </section>
  );
}

export function Offers() {
  return (
    <section className="container section-pad">
      <Title sub="More Pizza, More Savings!">
        Our Special <span>Offers</span>
      </Title>
      <div className="grid c3 s">
        {offers.map((o) => (
          <div className="card offer-card" key={o.badge}>
            <img src={o.img} alt="" />
            <img className="badge-img" src={o.bimg} alt={o.badge} />
            <h5>{o.title}</h5>
            <small>{o.sub || "\u00a0"}</small>
            <a className="btn btn-orange btn-sm" href="#menu">
              Order Now →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="container section-pad rel">
      <img className="deco quote q-left" src={A.quote} alt="" />
      <Title sub="Real people. Real reviews.">
        What Our <span>Customers</span> Say
      </Title>
      <div className="grid c3 s">
        {reviews.map((r) => (
          <div className="card review-card" key={r.name}>
            <img src={r.img} alt={r.name} />
            <h5>{r.name}</h5>
            <img className="stars-img" src={A.stars} alt="5 stars" />
            <p>“{r.text}”</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (email) setDone(true);
  };
  return (
    <section className="container newsletter-section">
      <div className="newsletter-card">
        <div className="row-wrap">
          <span className="mail-icon">✉</span>
          <div>
            <h5>Subscribe to Our Newsletter</h5>
            <small>Get the latest offers and updates!</small>
          </div>
        </div>
        {done ? (
          <p className="thanks">Thanks for subscribing! 🍕</p>
        ) : (
          <form className="news-form" onSubmit={submit}>
            <input
              type="email"
              required
              placeholder="Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="btn btn-orange">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}

export function Craving() {
  return (
    <section className="container section-pad">
      <div className="craving-card">
        <div className="craving-copy">
          <h2>Craving for Pizza?</h2>
          <p>Order now and enjoy the best pizza at your doorstep!</p>
          <a className="btn btn-dark" href="#menu">
            Order Now →
          </a>
        </div>
        <img className="craving-img" src={A.cta} alt="Pizza" />
      </div>
    </section>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <section className="container section-pad">
      <Title sub="We’d love to hear from you!">
        Get In <span>Touch</span>
      </Title>
      <div className="grid c2">
        <div className="card contact-card">
          <h5>Visit Us</h5>
          <p>⚲ Chittagong, Bangladesh</p>
          <h5>Call Us</h5>
          <p>☎ +880 1234 567890</p>
          <h5>Email</h5>
          <p>✉ hello@pizzaparadise.com</p>
          <h5>Opening Hours</h5>
          <p>Every day, 11:00 AM – 11:00 PM</p>
        </div>
        <form
          className="card contact-card"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          {sent ? (
            <p className="thanks">
              Thanks {form.name || "friend"}, we’ll get back to you soon!
            </p>
          ) : (
            <>
              <input
                required
                placeholder="Your Name"
                value={form.name}
                onChange={set("name")}
              />
              <input
                required
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={set("email")}
              />
              <textarea
                required
                rows="5"
                placeholder="Your Message"
                value={form.message}
                onChange={set("message")}
              />
              <button className="btn btn-orange">Send Message →</button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
