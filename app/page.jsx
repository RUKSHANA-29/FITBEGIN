import { User, Salad, Dumbbell, ShowerHead, Archive, Users, ThumbsUp, TrendingUp, ArrowRight, ArrowUpRight, Activity, UserCheck } from "lucide-react";

const nav = ["Home", "About", "Services", "Trainers", "Blog", "Contact"];
const facilities = [
  [User, "1 - 1 Trainer", "Personalized training tailored to your goals, with full attention from a certified expert to maximize results.", "#e8e6f2"],
  [Salad, "Nutrition Plan", "Get a diet plan that adapts to your lifestyle, food preferences, medical conditions, and fitness targets.", "#dfeee8"],
  [Dumbbell, "Exclusive Instruments", "Fully equipped with the latest smart technology to deliver precise, high-quality output and results.", "#fdf1d6"],
  [ShowerHead, "Shower Facility", "Clean, private, and fully equipped showers with hot water and premium amenities for your comfort.", "#dcf3f8"],
  [Archive, "Personal Locker", "Keep your belongings safe and accessible with our secure personal lockers featuring smart lock access.", "#f8e0e3"],
  [Users, "Fitness Community", "A motivating global fitness community with expert trainers, group workouts, and modern facilities.", "#ebebeb"],
];
const services = [["Personal Training", "#dff5b0"], ["Assessments", "#bad6e3"], ["Group Fitness Classes", "#dab5f2"], ["Nutrition Coaching", "#ffbfc0"]];
const trainers = [["Alex Carter", "Strength Coach"], ["Iron Zen", "Fitness Coach"], ["FlexFuel", "Cardio Trainer"], ["Andy Jay", "Bodybuilding Coach"]];
const reviews = [
  ["Celia Almeda", "Corporate Professional", "Joining this gym has been the best decision for my health. The trainers are incredibly supportive, and the group classes keep me motivated every day!", "#ffc1c1"],
  ["Caleb Hart", "Fitness Enthusiast", "The strength and conditioning program here has taken my performance to the next level. I've gained muscle, endurance, and confidence!", "#ffdfab"],
  ["Harper Quinn", "Homemaker", "I love how clean and safe the facility is. The yoga and Zumba classes are perfect for my routine — fun, energizing, and beginner-friendly.", "#b4ebcc"],
];
const Head = ({ title, text }) => (<header className="head"><h2>{title}</h2><p>{text}</p></header>);

export default function Home() {
  return (
    <>
      <nav className="nav">
        <a href="#home" className="logo">FITBEGIN</a>
        <div className="links">{nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}</div>
        <a href="#contact" className="member">Membership</a>
      </nav>
      <main>
        <section id="home" className="hero">
          <span className="water">FITNESS</span>
          <div className="wrap split">
            <div className="copy">
              <p className="eyebrow">UNLEASH YOUR POTENTIAL</p>
              <h1>Once you start <span>EXERCISING</span> Never Stop</h1>
              <p className="lead">As soon as you start using our advanced training methodologies, you will see how effective and transformative they are. Start your journey to a healthier you today.</p>
              <div className="stats"><div><b>500+</b><small>MEMBERS</small></div><div><b>50+</b><small>TRAINERS</small></div></div>
            </div>
            <img className="heroImg" src="/img/hero.jpg" alt="Woman leaping, with a 100% Guaranteed badge" />
          </div>
        </section>

        <section className="wrap block">
          <p className="kicker">WHY CHOOSE US</p>
          <Head title="Top Facilities" text="Discover a wide range of premium amenities designed to enhance your workout experience and support your fitness goals perfectly." />
          <div className="facilities">
            {facilities.map(([Icon, title, text, tint]) => (
              <article key={title}>
                <i className="ico" style={{ "--tint": tint }}><Icon size={22} /></i>
                <h3>{title}</h3><p>{text}</p>
                <Icon className="ghost" size={120} />
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="wrap block">
          <div className="about">
            <div>
              <span className="tag">About Company</span>
              <h2>We believe in doing the right thing</h2>
              <p>Foster a supportive and inclusive environment where our team can thrive. We believe in doing the right thing, always.</p>
              <div className="minis">
                {[[ThumbsUp, "Growth", "#ffdf80"], [TrendingUp, "Revenue", "#8cc4a8"]].map(([Icon, t, bg]) => (
                  <article key={t}><i style={{ background: bg }}><Icon size={20} /></i><h3>{t}</h3><p>Our mission&apos;s to drive grow &amp; improve progress.</p></article>
                ))}
              </div>
              <a href="#services" className="pill">Learn More <ArrowRight size={16} /></a>
            </div>
            <img src="/img/about.jpg" alt="Group fitness class" />
          </div>
        </section>

        <section id="services" className="wrap block">
          <Head title="Services" text="Train smarter, eat better, and recover faster with our complete range of services." />
          <div className="services">
            {services.map(([t, bg], i) => (
              <article key={t} style={{ "--bg": bg }}>
                <div className="pic"><img src={`/img/s${i}.jpg`} alt={t} /></div>
                <footer><h3>{t}</h3><span><ArrowUpRight size={18} /></span></footer>
              </article>
            ))}
          </div>
          <div className="banner">
            <div>
              <span className="chip">Premium Fitness Experience</span>
              <h2>Build your best body at our <em>fitness club</em></h2>
              <p>Discover a space designed to inspire your best self. From cutting-edge equipment to expert coaching, group classes, and recovery zones — we have everything you need to transform.</p>
              <a href="#trainers" className="pill">Explore Now <ArrowRight size={16} /></a>
            </div>
            <div className="collage">
              {[0, 1, 2, 3].map((i) => <img key={i} src={`/img/g${i}.jpg`} alt="Gym training" />)}
              <div className="badge one"><i><Activity size={18} /></i><span><b>Modern</b>Equipment</span></div>
              <div className="badge two"><i><UserCheck size={18} /></i><span><b>24/7</b>Expert Support</span></div>
            </div>
          </div>
        </section>

        <section id="trainers" className="wrap block narrow">
          <Head title="Our Trainers" text="Dedicated to helping you achieve your fitness goals with personalized guidance and motivation." />
          <div className="trainers">
            {trainers.map(([n, r], i) => (
              <article key={n}><img src={`/img/t${i}.jpg`} alt={n} /><div><b>{n}</b><span>{r}</span></div></article>
            ))}
          </div>
        </section>

        <section className="wrap block">
          <Head title="Testimonial" text="See what our customers have to say about their experience working with us." />
          <div className="reviews">
            {reviews.map(([n, role, q, bg], i) => (
              <article key={n} style={{ background: bg }}>
                <img src={`/img/a${i}.jpg`} alt={n} />
                <p>&quot; {q} &quot;</p>
                <div className="stars" aria-label="5 stars">★★★★★</div>
                <h3>{n}</h3><small>{role}</small>
              </article>
            ))}
          </div>
        </section>

        <section id="blog" className="wrap block narrow">
          <div className="blogHead"><h2>BLOG</h2><a href="#blog" className="pill">Read Our Blog <ArrowRight size={16} /></a></div>
          <div className="blog">
            <article className="feature">
              <img src="/img/b0.jpg" alt="Two women stretching" />
              <div><small>Category. GYM | 22 Feb</small><h3>BEST FULL-BODY<br />HOME GYM MACHINES!</h3></div>
            </article>
            <article className="lime">
              <h3>READY, SET, GO!<br />HOW TO START<br />RUNNING TO<br />STAY FIT</h3>
              <p>Walking Is Recognized As A Safe And Effective Mode Of Exercise When The Goal Is To Improve Fitness, Health, Or Both. Something As Simple As A Daily Brisk Walk Can Help Someone ...</p>
              {[1, 2].map((k) => <a key={k} href="#blog">HOW TO READ GOLF GREEN GRAIN LIKE A PRO <ArrowRight size={16} /></a>)}
            </article>
            <article className="blue"><h3>OVERCOMING LAZINESS IN SPORTS</h3><img src="/img/b1.jpg" alt="Woman running" /></article>
            <article className="athlete"><img src="/img/b2.jpg" alt="Core training" /><h3>ATHLETIC TRAINING IS FTAN HARD STYLES OF TRAINING</h3></article>
            <article className="cats">
              <div>{["Medical Knowledge", "Bodybuilding", "Reggie Food", "Sickness", "Life Style", "Diet", "Diseases", "Healthy Food"].map((t) => <span key={t}>{t}</span>)}</div>
              <a href="#blog">View All Categories <span><ArrowRight size={16} /></span></a>
            </article>
          </div>
        </section>
      </main>

      <footer id="contact" className="foot">
        <div className="wrap cols">
          <div>
            <b className="logo">FITBEGIN</b>
            <p>Curated journeys, cinematic cars, concierge drivers—engineered for bold, confident explorers.</p>
            <div className="live">LIVE FLEET STATUS<br /><em>48 cities</em><br /><b>active now</b></div>
            <div className="social"><span>IG</span><span>in</span><span>Bē</span></div>
          </div>
          {[["EXPLORE", "Fleet Gallery", "Signature Routes", "Concierge", "Sustainability"], ["COMPANY", "About Us", "Press & Awards", "Privacy Policy", "Term & Condition"]].map(([h, ...l]) => (
            <div key={h}><h4>{h}</h4>{l.map((x) => <a key={x} href="#contact">{x}</a>)}</div>
          ))}
          <div>
            <h4>SIGNAL ALERTS</h4>
            <p>Drop your email for crew-only dropoffs, prototype reveals, and midnight road calls.</p>
            <div className="sub"><input type="email" placeholder="you@email.com" aria-label="Email" /><button type="button">Notify</button></div>
            <small>No spam. Just bespoke invites and route whispers.</small>
          </div>
        </div>
        <div className="wrap legal"><span>© 2026 FitBegin. Crafted for motion over stasis.</span><span>Need a bespoke route? <b>Request a curator call</b></span></div>
      </footer>
    </>
  );
}
