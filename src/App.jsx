import { useState, useEffect, useRef } from "react";
import "./App.css";
import topImage from './assets/top.jpeg';
import diya1 from './assets/diya1.jpeg';
import diya2 from './assets/diya2.jpeg';
import diya3 from './assets/diya3.jpeg';
import diya4 from './assets/diya4.jpeg';
import diya6 from './assets/diya6.jpeg';
import diya7 from './assets/diya7.jpeg';

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Plus+Jakarta+Sans:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --b50: #EEF5FF; --b100: #DAEAFF; --b200: #B5D4F4;
    --b300: #85B7EB; --b400: #378ADD; --b500: #185FA5; --b600: #0C447C;
    --cream: #FAFAF7; --soft: #F4F1EC;
  }
  html { scroll-behavior: smooth; }
  body { font-family: 'Plus Jakarta Sans', sans-serif; background: var(--cream); color: #2d2d2d; overflow-x: hidden; }

  /* ENTRY */
  .entry {
    position: fixed; inset: 0; background: var(--b50);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    z-index: 200; transition: opacity 0.9s ease, transform 0.9s ease;
  }
  .entry.out { opacity: 0; transform: scale(1.04); pointer-events: none; }
  .entry-tag {
    font-size: 0.72rem; letter-spacing: 0.3em; text-transform: uppercase;
    color: var(--b400); margin-bottom: 1.2rem;
    animation: fadeUp 1s ease 0.5s both;
  }
  .entry-name {
    font-family: 'Playfair Display', serif; font-size: clamp(3rem, 9vw, 6rem);
    font-weight: 400; color: var(--b500); letter-spacing: 0.04em;
    animation: fadeUp 1.1s ease 0.7s both;
  }
  .entry-btn {
    margin-top: 3rem; padding: 0.85rem 2.8rem;
    border: 1.5px solid var(--b500); background: transparent; color: var(--b500);
    font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.85rem;
    letter-spacing: 0.2em; text-transform: uppercase; cursor: pointer;
    transition: all 0.3s; border-radius: 2px;
    animation: fadeUp 1s ease 1.2s both;
  }
  .entry-btn:hover { background: var(--b500); color: #fff; }

  /* PETALS */
  .petal {
    position: absolute; border-radius: 50% 0 50% 0;
    background: rgba(55,138,221,0.12);
    animation: floatUp linear infinite;
  }
  @keyframes floatUp {
    0% { transform: translateY(110vh) rotate(0deg); opacity: 0; }
    10% { opacity: 1; }
    100% { transform: translateY(-10vh) rotate(540deg); opacity: 0; }
  }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 50%; transform: translateX(-50%); z-index: 100;
    padding: 1.1rem 2.5rem; display: flex; align-items: center; justify-content: center;
    background: rgba(250,250,247,0.88); backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(55,138,221,0.1);
    width: 100%; max-width: 1200px;
  }
  .nav-logo { font-family: 'Playfair Display', serif; font-size: 1.2rem; color: var(--b500); font-weight: 400; text-align: center; }
  .nav-links { display: flex; gap: 1.8rem; }
  .nav-links a { font-size: 0.78rem; letter-spacing: 0.14em; text-transform: uppercase; color: #777; text-decoration: none; transition: color 0.25s; }
  .nav-links a:hover { color: var(--b500); }

  /* HERO */
  .hero {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    padding: 6rem 2rem 4rem; text-align: center; position: relative; overflow: hidden;
  }
  .hero-bg { position: absolute; inset: 0; background: radial-gradient(ellipse 70% 55% at 55% 45%, rgba(181,212,244,0.25) 0%, transparent 70%); }
  .hero-content { max-width: 640px; position: relative; z-index: 1; }
  .hero-photo {
    width: 140px; height: 140px; border-radius: 50%; object-fit: cover;
    border: 2.5px solid var(--b200); margin: 0 auto 2rem; display: block;
    box-shadow: 0 6px 28px rgba(24,95,165,0.12);
  }
  .hero-eyebrow { font-size: 0.72rem; letter-spacing: 0.28em; text-transform: uppercase; color: var(--b400); margin-bottom: 1.2rem; }
  .hero-title { font-family: 'Playfair Display', serif; font-size: clamp(2.4rem, 6vw, 4.2rem); font-weight: 400; color: var(--b600); line-height: 1.15; margin-bottom: 1.4rem; }
  .hero-title em { font-style: italic; color: var(--b400); }
  .hero-desc { font-size: 1rem; line-height: 1.9; color: #666; max-width: 500px; margin: 0 auto; font-weight: 300; }
  .scroll-hint { margin-top: 3.5rem; display: flex; flex-direction: column; align-items: center; gap: 0.4rem; color: #aaa; font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase; }
  .scroll-line { width: 1px; height: 36px; background: linear-gradient(to bottom, var(--b300), transparent); animation: pulse 2s ease-in-out infinite; }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }

  /* SECTIONS */
  section { padding: 5rem 2rem; }
  .container { max-width: 860px; margin: 0 auto; }
  .sec-label { font-size: 0.7rem; letter-spacing: 0.32em; text-transform: uppercase; color: var(--b400); display: block; margin-bottom: 0.8rem; }
  .sec-title { font-family: 'Playfair Display', serif; font-size: clamp(1.8rem, 4.5vw, 2.8rem); font-weight: 400; color: var(--b600); line-height: 1.25; margin-bottom: 2.2rem; }

  /* QUALITIES */
  .qualities-bg { background: var(--soft); }
  .q-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 1.2rem; }
  .q-card {
    background: #fff; border: 1px solid rgba(55,138,221,0.12); border-radius: 10px;
    padding: 1.6rem; transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s; cursor: default;
  }
  .q-card:hover { transform: translateY(-5px); box-shadow: 0 12px 32px rgba(24,95,165,0.09); border-color: rgba(55,138,221,0.35); }
  .q-icon { font-size: 1.4rem; margin-bottom: 0.8rem; }
  .q-title { font-family: 'Playfair Display', serif; font-size: 1.2rem; color: var(--b500); margin-bottom: 0.4rem; }
  .q-desc { font-size: 0.88rem; line-height: 1.8; color: #666; font-weight: 300; }

  /* MOMENTS */
  .moment { display: grid; grid-template-columns: 36px 1fr; gap: 1.4rem; margin-bottom: 2.2rem; align-items: start; }
  .m-num { font-family: 'Playfair Display', serif; font-size: 2.2rem; color: var(--b200); line-height: 1; }
  .m-title { font-family: 'Playfair Display', serif; font-size: 1.25rem; color: var(--b600); margin-bottom: 0.4rem; }
  .m-text { font-size: 0.92rem; line-height: 1.85; color: #666; font-weight: 300; }

  /* SORRY */
  .sorry-bg { background: var(--b50); }
  .sorry-card {
    background: #fff; max-width: 580px; margin: 0 auto; border-radius: 14px;
    padding: 3rem; box-shadow: 0 16px 50px rgba(24,95,165,0.08);
    border: 1px solid rgba(55,138,221,0.12);
  }
  .sorry-title { font-family: 'Playfair Display', serif; font-size: 1.9rem; color: var(--b600); margin-bottom: 1.4rem; font-weight: 400; }
  .sorry-text { font-size: 0.96rem; line-height: 1.95; color: #555; margin-bottom: 1.2rem; font-weight: 300; }
  .sorry-divider { width: 48px; height: 1.5px; background: var(--b200); margin: 1.4rem 0; }
  .sorry-note { font-family: 'Playfair Display', serif; font-size: 1.05rem; color: var(--b400); font-style: italic; }

  /* STARS */
  .stars-bg { background: var(--soft); text-align: center; }
  .stars-wrap { display: flex; flex-direction: column; align-items: center; gap: 1.4rem; }
  .stars-row { display: flex; gap: 0.9rem; flex-wrap: wrap; justify-content: center; }
  .star-btn {
    width: 48px; height: 48px; border-radius: 50%;
    border: 1.5px solid var(--b200); background: #fff; cursor: pointer;
    font-size: 1.3rem; transition: all 0.3s; display: flex; align-items: center; justify-content: center;
  }
  .star-btn:hover, .star-btn.lit { background: var(--b50); border-color: var(--b400); transform: scale(1.14); box-shadow: 0 3px 14px rgba(55,138,221,0.22); }
  .star-msg { font-family: 'Playfair Display', serif; font-size: 1.15rem; color: var(--b500); font-style: italic; min-height: 1.8rem; transition: opacity 0.35s; }

  /* SHAYARI */
  .shayari-box { max-width: 520px; margin: 0 auto; padding: 2.5rem; }
  .shayari-open { font-family: 'Playfair Display', serif; font-size: 3rem; color: var(--b200); line-height: 0.6; display: block; margin-bottom: 1rem; }
  .shayari-text { font-family: 'Playfair Display', serif; font-size: clamp(1.1rem, 2.5vw, 1.4rem); line-height: 2; color: var(--b600); font-style: italic; font-weight: 400; }
  .shayari-line { display: block; }

  /* GALLERY */
  .gallery-bg { background: var(--soft); }
  .gallery-note { background: rgba(55,138,221,0.06); border: 1px dashed var(--b200); border-radius: 10px; padding: 1.8rem; text-align: center; color: #666; font-size: 0.88rem; line-height: 1.7; margin-bottom: 1.2rem; }
  .g-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.9rem; }
  .g-ph { background: linear-gradient(135deg, var(--b50), var(--b100)); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; border: 1px solid var(--b200); overflow: hidden; }
  .g-ph:hover { transform: scale(1.05); box-shadow: 0 8px 25px rgba(24,95,165,0.15); }

  /* FOOTER */
  footer { padding: 2.5rem; text-align: center; border-top: 1px solid rgba(55,138,221,0.08); color: #aaa; font-size: 0.82rem; }
  .footer-name { font-family: 'Playfair Display', serif; font-size: 1.3rem; color: var(--b400); margin-bottom: 0.3rem; }

  /* REVEAL */
  .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.75s ease, transform 0.75s ease; }
  .reveal.show { opacity: 1; transform: none; }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }

  @media (max-width: 1024px) {
    .nav { 
      padding: 0.8rem 1.2rem; 
      justify-content: center !important;
      max-width: 100%;
    }
    .nav-logo { font-size: 1rem; }
    .sorry-card { padding: 1.5rem; }
    .g-grid { grid-template-columns: repeat(2, 1fr); gap: 0.8rem; }
    .hero-title { font-size: 2.8rem; }
  }
  
  @media (max-width: 768px) {
    .nav { padding: 0.6rem 1rem; }
    .nav-logo { font-size: 0.9rem; }
    .hero { padding: 5rem 1rem 3rem; }
    .hero-photo { width: 110px; height: 110px; }
    .hero-title { font-size: 2.4rem; }
    .hero-desc { font-size: 0.9rem; }
    .sec-title { font-size: 2rem; }
    .q-grid { grid-template-columns: repeat(2, 1fr); gap: 0.8rem; }
    .g-grid { grid-template-columns: repeat(2, 1fr); gap: 0.6rem; }
    .g-ph { max-height: 180px; }
  }
  
  @media (max-width: 600px) {
    .nav { padding: 0.5rem 0.8rem; }
    .nav-logo { font-size: 0.85rem; }
    .sorry-card { padding: 1.2rem; }
    .g-grid { 
      grid-template-columns: 1fr; 
      max-width: 280px; 
      margin: 0 auto; 
      gap: 1rem; 
    }
    .g-ph { 
      aspect-ratio: auto; 
      max-height: none; 
      border-radius: 8px;
      min-height: 120px;
    }
    .hero { 
      padding: 4rem 0.8rem 2rem; 
      min-height: 90vh;
    }
    .hero-photo { 
      width: 100px; 
      height: 100px; 
      border-width: 2px;
    }
    .hero-title { 
      font-size: 2rem; 
      margin-bottom: 1rem;
    }
    .hero-desc { 
      font-size: 0.85rem; 
      line-height: 1.6;
      max-width: 100%;
    }
    .hero-eyebrow { font-size: 0.65rem; }
    .scroll-hint { margin-top: 2rem; }
    .q-grid { 
      grid-template-columns: 1fr; 
      gap: 0.8rem; 
    }
    .q-card { padding: 1.2rem; }
    .q-title { font-size: 1.1rem; }
    .q-desc { font-size: 0.85rem; }
    .sec-title { font-size: 1.8rem; }
    .container { padding: 0 0.8rem; }
    section { padding: 2.5rem 0.8rem; }
    .moment { gap: 1rem; }
    .m-num { font-size: 1.8rem; }
    .m-title { font-size: 1.1rem; }
    .m-text { font-size: 0.85rem; }
    .sorry-card { padding: 1.5rem; }
    .sorry-title { font-size: 1.5rem; }
    .sorry-text { font-size: 0.85rem; }
    .shayari-box { padding: 1.5rem; }
    .shayari-open { font-size: 2rem; }
    .shayari-text { font-size: 1rem; }
    .stars-row { gap: 0.6rem; }
    .star-btn { 
      width: 40px; 
      height: 40px; 
      font-size: 1.1rem; 
    }
    .star-msg { font-size: 1rem; }
    footer { padding: 1.5rem 0.8rem; }
    .footer-name { font-size: 1.1rem; }
  }
  
  @media (max-width: 480px) {
    .nav { padding: 0.4rem 0.6rem; }
    .nav-logo { font-size: 0.8rem; }
    .g-grid { 
      max-width: 240px; 
      gap: 0.8rem; 
    }
    .g-ph { 
      aspect-ratio: auto; 
      max-height: none; 
      border-radius: 6px;
      min-height: 100px;
    }
    .hero { 
      padding: 3rem 0.6rem 1.5rem; 
      min-height: 85vh;
    }
    .hero-photo { 
      width: 90px; 
      height: 90px; 
    }
    .hero-title { 
      font-size: 1.8rem; 
    }
    .hero-desc { 
      font-size: 0.8rem; 
    }
    .hero-eyebrow { font-size: 0.6rem; }
    .sec-title { font-size: 1.6rem; }
    .q-card { padding: 1rem; }
    .q-title { font-size: 1rem; }
    .q-desc { font-size: 0.8rem; }
    .sorry-card { padding: 1.2rem; }
    .sorry-title { font-size: 1.3rem; }
    .sorry-text { font-size: 0.8rem; }
    .shayari-box { padding: 1.2rem; }
    .shayari-open { font-size: 1.8rem; }
    .shayari-text { font-size: 0.9rem; }
    .star-btn { 
      width: 36px; 
      height: 36px; 
      font-size: 1rem; 
    }
    .star-msg { font-size: 0.9rem; }
    section { padding: 2rem 0.6rem; }
    footer { padding: 1.2rem 0.6rem; }
    .footer-name { font-size: 1rem; }
  }
  
  @media (max-width: 360px) {
    .nav-logo { font-size: 0.75rem; }
    .g-grid { 
      max-width: 200px; 
      gap: 0.6rem; 
    }
    .g-ph { 
      aspect-ratio: auto; 
      max-height: none; 
      border-radius: 4px;
      min-height: 80px;
    }
    .hero-title { 
      font-size: 1.6rem; 
    }
    .hero-desc { 
      font-size: 0.75rem; 
    }
    .sec-title { font-size: 1.4rem; }
    .q-card { padding: 0.8rem; }
    .q-title { font-size: 0.9rem; }
    .q-desc { font-size: 0.75rem; }
    .sorry-card { padding: 1rem; }
    .sorry-title { font-size: 1.2rem; }
    .sorry-text { font-size: 0.75rem; }
    .shayari-box { padding: 1rem; }
    .shayari-open { font-size: 1.6rem; }
    .shayari-text { font-size: 0.85rem; }
    .star-btn { 
      width: 32px; 
      height: 32px; 
      font-size: 0.9rem; 
    }
    .star-msg { font-size: 0.85rem; }
    section { padding: 1.5rem 0.5rem; }
    footer { padding: 1rem 0.5rem; }
  }
`;

const starMsgs = [
  "Aap jo seedha sach bolti hain . 🌿",
  "Apne papa ki baat maanna . 💙",
  "Sabka acha sochna aapki fitrat hai. 🌸",
  "Professional dedication aur mehnat. ✨",
  "Jab bhi confusion ho, aap seedha baat karti hain. 🌊",
  "Mature hoke sochna sab ke bas ki baat nahi hoti. 🕊️",
  "Aap dusron ko bhi grow karvati hain. 🌟",
  "Ek baar bharosa kiya toh nibhaya bhi. ⭐",
];
const starEmojis = ["🌟","⭐","💫","✦","🌙","☀️","🌠","💙"];

export default function DiyaWebsite() {
  const [entered, setEntered] = useState(false);
  const [litStar, setLitStar] = useState(null);
  const [starMsg, setStarMsg] = useState("");
  const [msgVisible, setMsgVisible] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const mainRef = useRef(null);

  useEffect(() => {
    const style_el = document.createElement("style");
    style_el.textContent = style;
    document.head.appendChild(style_el);
    return () => document.head.removeChild(style_el);
  }, []);

  useEffect(() => {
    if (!entered) return;
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); obs.unobserve(e.target); } }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [entered]);

  function handleStar(i) {
    setLitStar(i);
    setMsgVisible(false);
    setTimeout(() => { setStarMsg(starMsgs[i]); setMsgVisible(true); }, 220);
  }

  function openImagePreview(img) {
    setSelectedImage(img);
  }

  function closeImagePreview() {
    setSelectedImage(null);
  }

  const petals = Array.from({ length: 16 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: `${7 + Math.random() * 7}px`,
    dur: `${9 + Math.random() * 11}s`,
    delay: `${Math.random() * 9}s`,
  }));

  return (
    <>
    <div className="page-wrapper">

      {/* ENTRY */}
      <div className={`entry ${entered ? "out" : ""}`}>
        {petals.map(p => (
          <div key={p.id} className="petal" style={{ left: p.left, width: p.size, height: p.size, animationDuration: p.dur, animationDelay: p.delay }} />
        ))}
        <p className="entry-tag">Kuch baatein, directly</p>
        <h1 className="entry-name">Diya Sharma</h1>
        <button className="entry-btn" onClick={() => setEntered(true)}>Open ✦</button>
      </div>

      {/* MAIN */}
      <div ref={mainRef} style={{ opacity: entered ? 1 : 0, transition: "opacity 0.8s ease 0.2s" }}>

        <nav className="nav">
          <span className="nav-logo">for Diya ✦</span>
        </nav>

        {/* HERO */}
        <section className="hero">
          <div className="hero-bg" />
          <div className="hero-content">
            <img className="hero-photo" src={topImage} alt="Diya" />
            <p className="hero-eyebrow">Seedhi baat Simply</p>
            <h1 className="hero-title">Hey, <em>Diya</em> —</h1>
            <p className="hero-desc">Kuch baatein kehni thi jo shayad kehni chahiye thi pehle. Yeh page wahi hai — simple, seedha, aur dil se.</p>
            <div className="scroll-hint">
              <div className="scroll-line" />
              <span>Scroll karo</span>
            </div>
          </div>
        </section>

        {/* QUALITIES */}
        <section id="qualities" className="qualities-bg">
          <div className="container">
            <span className="sec-label reveal">Honestly speaking</span>
            <h2 className="sec-title reveal">Aap mein jo cheezein genuinely<br/>achi hain</h2>
            <div className="q-grid">
              {[
                { icon: "🌿", title: "Honest rehna", desc: "Aap kabhi kuch chhupaati nahi. Jo sach hai woh seedha bolta hai." },
                { icon: "💙", title: "Genuine care", desc: "Aap sirf apni nahi, poori family ki parwah karti hain. Yeh sachchi care hai" },
                { icon: "🌸", title: "Respect", desc: "Apne papa ki baat sunna, sabko izzat dena family ko priorty dena" },
                { icon: "✨", title: "Dedicated work", desc: "Apne Work mein itni mehnat, dedication, aur consistency bhi" },
                { icon: "🌊", title: "Clear communication", desc: "Jab bhi koi confusion ho, aap directly baat karti hain" },
                { icon: "🕊️", title: "Samajhdari", desc: "Badi mushkilon mein bhi jo aapne maturity se handle kiya" },
              ].map((q, i) => (
                <div key={i} className="q-card reveal" style={{ transitionDelay: `${i * 0.07}s` }}>
                  <div className="q-icon">{q.icon}</div>
                  <h3 className="q-title">{q.title}</h3>
                  <p className="q-desc">{q.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MOMENTS */}
        <section id="moments">
          <div className="container">
            <span className="sec-label reveal">Kuch yaadein</span>
            <h2 className="sec-title reveal">Jo moments genuinely<br/>yaad hain</h2>

            {[
              {
                title: "First Time — woh serious moment",
                text: "Jab sabke saamne pehli baar mila — main toh bilkul serious baitha tha, aur aap andar hi andar smile kar rahi thi. Woh cheez notice hui. Woh ek real moment tha.",
              },
              {
                title: "Jab aapne seedha baat ki",
                text: "Jab bich main ek issue hua tha starting main you know kiske karan — aapne us par bharosa nahi kiya, seedha aa ke baat ki. Yeh sach mein ek badi cheez thi. Isse pata chala ki aap actually bahut samajhdaar hain.",
              },
              {
                title: "When We Talks",
                text: "Jis tarah se aap baat karti hain — seedha, saaf, aur calm — woh genuinely acha lagta hai",
              },
            ].map((m, i) => (
              <div key={i} className="moment reveal">
                <span className="m-num">0{i + 1}</span>
                <div>
                  <h3 className="m-title">{m.title}</h3>
                  <p className="m-text">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SORRY */}
        <section id="sorry" className="sorry-bg">
          <div className="container">
            <div className="sorry-card reveal">
              <h2 className="sorry-title">Jo hua — woh khatam hua</h2>
              <p className="sorry-text">
                Honestly — mujhe pata hai ki kaise sab cheezen hogayi main nhi chahta tha aur jo miscommunication hui— woh meri side se thi. Yeh main accept karta hoon.
              </p>
              <div className="sorry-divider" />
              <p className="sorry-text">
                Maafi maangna easy hai — isliye bas "sorry" nahi bol raha. Jo hua woh genuinely khatam karna chahta hoon. Aage woh cheezen dobara nahi hogi kuch bhi i guaranteed this time please Accept my Sorry.
              </p>
              <div className="sorry-divider" />
              <p className="sorry-note">
                Baat seedhi hai: i want your Sorry i know aap abhi tak mujhse naraz ho. but please kya hum ye sab theek nhi kar sakte - as friends, respectfully.
              </p>
            </div>
          </div>
        </section>

        {/* STARS */}
        <section id="stars" className="stars-bg">
          <div className="container">
            <span className="sec-label reveal" style={{ textAlign: "center", display: "block" }}>Interactive</span>
            <h2 className="sec-title reveal" style={{ textAlign: "center" }}>Aap ke baare mein<br/>kuch seedhi baatein</h2>
            <p className="reveal" style={{ textAlign: "center", color: "#888", fontSize: "0.88rem", marginBottom: "2rem" }}>Kisi bhi star pe click karo</p>
            <div className="stars-wrap">
              <div className="stars-row">
                {starEmojis.map((em, i) => (
                  <button key={i} className={`star-btn${litStar === i ? " lit" : ""}`} onClick={() => handleStar(i)}>
                    {em}
                  </button>
                ))}
              </div>
              <p className="star-msg" style={{ opacity: msgVisible ? 1 : 0 }}>{starMsg}</p>
            </div>
          </div>
        </section>

        {/* SHAYARI */}
        <section id="shayari">
          <div className="container">
            <span className="sec-label reveal" style={{ textAlign: "center", display: "block" }}>Shayari</span>
            <h2 className="sec-title reveal" style={{ textAlign: "center" }}>Aap ke liye</h2>
            <div className="shayari-box reveal">
              <span className="shayari-open">"</span>
              <div className="shayari-text">
                <span className="shayari-line">Seedhi baat karna aapki pehchaan hai,</span>
                <span className="shayari-line">Sach mein yeh ek bahut badi shaan hai.</span>
                <br />
                <span className="shayari-line">Jo khatam hua woh waqt tha, hum nahi —</span>
                <span className="shayari-line">Aage ki raah pe koi gilaah nahi.</span>
                <br />
                <span className="shayari-line">Dost ki tarah kehna tha yeh dil se,</span>
                <span className="shayari-line">Sorry — aur ek nayi shuruat, khulke.</span>
              </div>
              <span className="shayari-open" style={{ float: "right", marginTop: "0.5rem" }}>"</span>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section id="gallery" className="gallery-bg">
          <div className="container">
            <span className="sec-label reveal">Photos</span>
            <h2 className="sec-title reveal">Kuch tasveerein</h2>
            <div className="gallery-note reveal">
              💙 Yahan aapki special moments hain — <strong>real memories jo humne saath bitaye.</strong>
            </div>
            <div className="g-grid reveal">
              {[diya1, diya2, diya3, diya4, diya6, diya7].map((img, i) => (
                <div key={i} className="g-ph" onClick={() => openImagePreview(img)} style={{ cursor: 'pointer', transition: 'transform 0.3s ease' }}>
                  <img src={img} alt={`Diya ${i + 1}`} style={{ width: '100%', height: 'auto', objectFit: 'contain', borderRadius: '10px' }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer>
          <p className="footer-name">Diya Sharma ✦</p>
          <p>Honestly likha — dil se, as a friend.</p>
        </footer>

      </div>
      </div>

      {/* IMAGE PREVIEW MODAL */}
      {selectedImage && (
        <div 
          className="image-modal" 
          onClick={closeImagePreview}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            cursor: 'pointer'
          }}
        >
          <img 
            src={selectedImage} 
            alt="Preview" 
            style={{
              maxWidth: '90vw',
              maxHeight: '90vh',
              objectFit: 'contain',
              borderRadius: '10px'
            }}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={closeImagePreview}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'rgba(255, 255, 255, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              color: 'white',
              fontSize: '24px',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}