import { useEffect, useState } from "react";
import "./App.css";

const releases = [
  { title: "Onnula Di", credit: "ASHWIN AZER", kind: "SINGLE", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85", href: "https://open.spotify.com/search/Ashwin%20Azer%20Onnula%20Di" },
  { title: "Marupiravi", credit: "ASHWIN AZER", kind: "RELEASE", image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85", href: "https://open.spotify.com/search/Ashwin%20Azer%20Marupiravi" },
  { title: "Heatwaves", credit: "ASHWIN AZER × WYNN ZARIAH", kind: "COLLABORATION", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=85", href: "https://open.spotify.com/search/Ashwin%20Azer%20Heatwaves" },
];

function Singularity() {
  return <div className="singularity" aria-label="Animated 369 singularity artwork">
    <div className="singularity-grid" /><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
    <div className="singularity-core"><span>369</span></div>
    <span className="orbit-caption caption-top">ONE SIGNAL / INFINITE FORMS</span><span className="orbit-caption caption-bottom">FREQUENCY ∞.369</span>
    <i className="particle particle-a" /><i className="particle particle-b" /><i className="particle particle-c" />
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState("00:00:00");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()));
    update(); const id = window.setInterval(update, 1000); return () => window.clearInterval(id);
  }, []);
  function joinCircle(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent("Join the AZER Circle");
    const body = encodeURIComponent("Please add me to AZER Circle updates.\n\nEmail: " + email);
    window.location.href = "mailto:hello@ashwinazer.com?subject=" + subject + "&body=" + body;
    setSubmitted(true);
  }
  return <main>
    <div className="grain" />
    <div className="broadcast"><span className="live-dot" /> TRANSMISSION ACTIVE <b>/</b> YOU ARE PART OF THE SIGNAL <time>{clock} IST</time></div>
    <header className="header">
      <a className="logo" href="#home">AZER<span>.</span></a>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>{menuOpen ? "CLOSE −" : "MENU +"}</button>
      <nav className={menuOpen ? "navigation navigation-open" : "navigation"} onClick={() => setMenuOpen(false)}>
        <a href="#frequencies">FREQUENCIES</a><a href="#releases">RELEASES</a><a href="#about">THE MONAD</a><a href="#circle">AZER CIRCLE <small>369</small></a>
      </nav>
      <a className="nav-cta" href="#releases">ENTER THE FREQUENCY ↗</a>
    </header>
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><i /> INDEPENDENT ARTIST · PRODUCER · WORLD BUILDER</p>
        <h1>ONE<br /><span className="outline">SOURCE.</span><br />INFINITE<br /><em>FREQUENCIES.</em></h1>
        <p className="hero-lede">Sounds for the space between who you are and who you're becoming.</p>
        <div className="hero-buttons"><a className="btn-primary" href="#releases">LISTEN TO THE SIGNAL <b>↗</b></a><a className="link-arrow" href="#about">DISCOVER THE MONAD ↓</a></div>
        <div className="hero-micro"><span>COIMBATORE, IN</span><span>INDEPENDENT BY DESIGN</span></div>
      </div>
      <div className="hero-visual"><Singularity /><div className="visual-caption"><span>FIG. 00369</span><span>THE POINT WHERE ALL THINGS MEET.</span></div></div>
      <span className="vertical-note">SOUND IS A SHAPE OF ENERGY — 001</span>
    </section>
    <div className="ticker"><div>{Array.from({length:4},(_,i)=><span key={i}>WE ARE THE FREQUENCY <b>✳</b> MANY FORMS. ONE SOURCE. <b>✳</b> 3 — 6 — 9 <b>✳</b> WE ARE AZER <b>✳</b></span>)}</div></div>
    <section className="section intro" id="about">
      <div className="section-meta"><span>001 / THE MONAD</span><span>AN IDEA, NOT AN IDENTITY</span></div>
      <div className="intro-grid"><div><p className="eyebrow">A UNIVERSE IN A NOTE</p><h2>Not a genre.<br />A <em>point of origin.</em></h2></div>
        <div className="intro-text"><p className="intro-lede">AZER begins with a simple thought: everything is connected.</p><p>Every sound, every person, every version of ourselves — a different expression of the same source. The music is the invitation. The world around it is still unfolding.</p><a className="underlined" href="#frequencies">EXPLORE THE FREQUENCIES <b>↗</b></a></div>
      </div><div className="watermark">369</div>
    </section>
    <section className="section frequencies" id="frequencies">
      <div className="section-meta"><span>002 / FREQUENCIES</span><span>THREE ENTRY POINTS</span></div>
      <div className="section-heading"><h2>Choose your<br /><em>frequency.</em></h2><p>Different doors. Same universe.<br />Stay curious. Follow what resonates.</p></div>
      <div className="frequency-cards">
        {[["01","∿","The Sound","Melodies that feel like memories from a life you haven't lived yet."],["02","◎","The Signal","Visual worlds, ideas and experiments that live beyond the track."],["03","∞","The Circle","Azer is more than an audience. Many frequencies, moving as one."]].map(([n,s,t,d])=><article className="frequency-card" key={n}><div className="card-top">{n} / 03 <span>↗</span></div><div className="frequency-symbol">{s}</div><h3>{t}</h3><p>{d}</p><div className="card-bottom">AZER / 369 <b>✳</b></div></article>)}
      </div>
    </section>
    <section className="section releases" id="releases">
      <div className="section-meta"><span>003 / SOUND ARCHIVE</span><span>SELECTED TRANSMISSIONS</span></div>
      <div className="section-heading"><h2>Recent<br /><em>transmissions.</em></h2><a className="underlined" href="https://open.spotify.com/search/Ashwin%20Azer" target="_blank" rel="noreferrer">FIND THE MUSIC <b>↗</b></a></div>
      <div className="release-grid">{releases.map((r,i)=><a className="release" href={r.href} target="_blank" rel="noreferrer" key={r.title}><div className="release-art"><img src={r.image} alt="" loading="lazy" /><span className="release-kind">{r.kind}</span><span className="release-number">0{i+1}</span><span className="release-open">↗</span></div><div className="release-info"><div><h3>{r.title}</h3><p>{r.credit}</p></div><b>↗</b></div></a>)}</div>
      <p className="archive-note">A LIVING ARCHIVE. MORE FREQUENCIES ON THE WAY.</p>
    </section>
    <section className="manifesto"><div className="manifesto-mark">◉</div><p className="eyebrow">THE AZER MANIFESTO / 369</p><h2>Many voices.<br /><em>One resonance.</em></h2><p>No borders between art and life. No fixed shape. No final form.<br />We keep becoming — together.</p><a className="btn-outline" href="#circle">FIND YOUR CIRCLE ↗</a></section>
    <section className="section circle" id="circle">
      <div className="section-meta"><span>004 / AZER CIRCLE</span><span>369 · ONE COMMUNITY</span></div>
      <div className="circle-grid"><div><p className="eyebrow"><i /> THE SIGNAL CONTINUES</p><h2>You're not<br />just <em>listening.</em></h2><p className="circle-copy">You're part of the frequency. Get new releases, behind-the-scenes notes and transmissions from the world of AZER.</p></div>
        <form className="signup" onSubmit={joinCircle}><label htmlFor="email">YOUR EMAIL FREQUENCY</label><div className="email-row"><input id="email" type="email" value={email} onChange={e=>{setEmail(e.target.value);setSubmitted(false)}} placeholder="you@somewhere.com" required /><button aria-label="Join AZER Circle">↗</button></div><p>{submitted ? "Your email app should open with a ready-to-send request." : "No noise. Just meaningful transmissions, when they happen."}</p></form>
      </div><div className="circle-stamp"><span>369</span><small>AZER CIRCLE · AZER CIRCLE ·</small></div>
    </section>
    <footer className="footer"><div className="footer-main"><a className="logo" href="#home">AZER<span>.</span></a><p>ONE SOURCE. INFINITE FREQUENCIES.</p><a href="#home">BACK TO ORIGIN ↑</a></div><div className="footer-sub"><span>© {new Date().getFullYear()} ASHWIN AZER</span><div><a href="https://www.instagram.com/theashwinazer/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="https://www.youtube.com/@AshwinAzer" target="_blank" rel="noreferrer">YOUTUBE ↗</a><a href="https://open.spotify.com/search/Ashwin%20Azer" target="_blank" rel="noreferrer">SPOTIFY ↗</a></div><span>MADE OF FREQUENCY <b>369</b></span></div></footer>
  </main>;
}