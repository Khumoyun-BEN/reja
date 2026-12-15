// public/crazy.js — reja uchun "ahmoqona" animatsiyalar
(function () {
  // ===== CSS ni o'zi qo'shadi =====
  const css = `
  @keyframes cz-shake{0%,100%{transform:translate(0,0)}10%{transform:translate(-25px,10px) rotate(-2deg)}20%{transform:translate(20px,-15px) rotate(2deg)}30%{transform:translate(-15px,20px)}40%{transform:translate(25px,5px) rotate(1deg)}50%{transform:translate(-20px,-10px)}60%{transform:translate(15px,15px) rotate(-1deg)}70%{transform:translate(-10px,-20px)}80%{transform:translate(10px,10px)}90%{transform:translate(-5px,-5px)}}
  .cz-shake{animation:cz-shake .6s linear}
  .cz-layer{position:fixed;inset:0;pointer-events:none;z-index:99999;overflow:hidden}
  .cz-p{position:absolute;will-change:transform}
  .cz-big{font:900 min(90px,8vw)/1 Impact,"Arial Black",sans-serif;color:#fff;-webkit-text-stroke:4px #000;text-align:center;white-space:nowrap}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  // ===== Yordamchilar =====
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function layer(ms) {                     // butun ekran ustidagi vaqtinchalik qatlam
    const l = document.createElement("div");
    l.className = "cz-layer";
    document.body.appendChild(l);
    setTimeout(() => l.remove(), ms);
    return l;
  }
  function el(parent, html, style) {       // qatlamga element qo'shadi
    const d = document.createElement("div");
    d.className = "cz-p";
    d.innerHTML = html;
    Object.assign(d.style, style);
    parent.appendChild(d);
    return d;
  }
  function shake() {                       // ekranni silkitadi
    const c = document.querySelector(".container") || document.body;
    c.classList.remove("cz-shake");
    void c.offsetWidth;
    c.classList.add("cz-shake");
  }

  // ===== Ovozlar (fayl kerak emas, brauzer o'zi yasaydi) =====
  let ac;
  function beep(type, f1, f2, dur, vol) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f1, ac.currentTime);
      o.frequency.exponentialRampToValueAtTime(f2, ac.currentTime + dur);
      g.gain.setValueAtTime(vol, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      o.connect(g).connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + dur);
    } catch (e) {}
  }
  function boom(dur) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const n = ac.sampleRate * dur, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = b; f.type = "lowpass"; f.frequency.value = 600; g.gain.value = 0.7;
      s.connect(f).connect(g).connect(ac.destination);
      s.start();
    } catch (e) {}
  }

  // ===== 1. REJA QO'SHILGANDA =====
  window.crazyAdd = function (text) {
    const L = layer(3500);

    // kamalak chaqnashi
    el(L, "", { inset: "0", background: "linear-gradient(45deg,#f0f,#0ff,#ff0,#f00)" })
      .animate([{ opacity: 0.85, filter: "hue-rotate(0deg)" }, { opacity: 0, filter: "hue-rotate(720deg)" }],
               { duration: 1000, easing: "ease-out", fill: "forwards" });

    // ulkan aylanuvchi yozuv
    el(L, `<div class="cz-big" style="text-shadow:8px 8px 0 #f0f,-8px -8px 0 #0ff">YANGI REJA!!!<br><span style="font-size:min(48px,5vw)">${esc(text)}</span></div>`,
       { left: "50%", top: "50%" })
      .animate([
        { transform: "translate(-50%,-50%) scale(0) rotate(-720deg)", opacity: 1 },
        { transform: "translate(-50%,-50%) scale(1.4) rotate(15deg)", offset: 0.35 },
        { transform: "translate(-50%,-50%) scale(1) rotate(-8deg)", offset: 0.6 },
        { transform: "translate(-50%,-50%) scale(1.1) rotate(5deg)", opacity: 1, offset: 0.8 },
        { transform: "translate(-50%,-50%) scale(6)", opacity: 0 }
      ], { duration: 2400, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" });

    // emoji yomg'iri
    for (let i = 0; i < 60; i++) {
      el(L, pick(["🎉", "🚀", "🔥", "🤪", "🦄", "💯", "🥳", "🌮", "🐸"]),
         { left: rnd(0, 100) + "vw", top: "-90px", fontSize: rnd(30, 90) + "px" })
        .animate([{ transform: "translateY(0) rotate(0)" },
                  { transform: `translateY(${innerHeight + 180}px) rotate(${rnd(-720, 720)}deg)` }],
                 { duration: rnd(1200, 2800), delay: rnd(0, 700), easing: "cubic-bezier(.3,0,.8,1)", fill: "both" });
    }

    // ekran bo'ylab uchib o'tuvchi raketa
    el(L, "🚀", { left: "-160px", top: "85vh", fontSize: "150px" })
      .animate([{ transform: "translate(0,0)" }, { transform: `translate(${innerWidth + 320}px,-${innerHeight}px)` }],
               { duration: 1400, delay: 300, easing: "ease-in", fill: "both" });

    shake();
    beep("sawtooth", 120, 1800, 0.6, 0.15);
    setTimeout(() => beep("square", 600, 1200, 0.15, 0.1), 450);
  };

  // ===== 2. REJA O'CHIRILGANDA (qora tuynukka so'riladi) =====
  window.crazyDelete = function (li) {
    const r = li.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const L = layer(3200);

    el(L, "", { left: cx + "px", top: cy + "px", width: "40px", height: "40px", borderRadius: "50%",
                background: "radial-gradient(circle,#000 40%,#6b00ff 70%,transparent 72%)", boxShadow: "0 0 80px 30px #6b00ff" })
      .animate([{ transform: "translate(-50%,-50%) scale(0) rotate(0)" },
                { transform: "translate(-50%,-50%) scale(6) rotate(360deg)", offset: 0.5 },
                { transform: "translate(-50%,-50%) scale(0) rotate(900deg)" }],
               { duration: 1400, easing: "ease-in-out", fill: "forwards" });

    li.animate([{ transform: "scale(1) rotate(0)" },
                { transform: "scale(1.1) rotate(-10deg)", filter: "hue-rotate(180deg) saturate(5)", offset: 0.2 },
                { transform: "scale(0) rotate(1080deg)", opacity: 0 }],
               { duration: 900, delay: 200, easing: "ease-in", fill: "forwards" });

    beep("sine", 900, 60, 0.9, 0.2);

    setTimeout(() => {
      for (let i = 0; i < 30; i++) {                         // bosh suyaklar portlashi
        const a = rnd(0, Math.PI * 2), d = rnd(150, 600);
        el(L, pick(["💀", "☠️", "👻", "🪦", "😵"]), { left: cx + "px", top: cy + "px", fontSize: rnd(24, 70) + "px" })
          .animate([{ transform: "translate(-50%,-50%) scale(0)" },
                    { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d}px)) scale(1) rotate(${rnd(-540, 540)}deg)`, opacity: 0 }],
                   { duration: rnd(900, 1600), easing: "cubic-bezier(.1,.8,.3,1)", fill: "forwards" });
      }
      el(L, `<div class="cz-big" style="font-size:min(120px,12vw);color:#ff2a2a;text-shadow:0 0 30px #f00">🪦 R.I.P</div>`, { left: "50%", top: "45%" })
        .animate([{ transform: "translate(-50%,-50%) scale(3)", opacity: 0 },
                  { transform: "translate(-50%,-50%) scale(1)", opacity: 1, offset: 0.2 },
                  { transform: "translate(-50%,-50%) rotate(-3deg)", opacity: 1, offset: 0.8 },
                  { transform: "translate(-50%,200%) rotate(40deg)", opacity: 0 }],
                 { duration: 1800, fill: "forwards" });
      shake();
      boom(1.2);
    }, 700);

    return new Promise((res) => setTimeout(res, 1100));
  };

  // ===== 3. HAMMASINI O'CHIRISH (yadro portlashi) =====
  window.crazyNuke = function () {
    const L = layer(6000);

    [3, 2, 1].forEach((n, i) => {                             // 3-2-1 sanash
      setTimeout(() => {
        el(L, `<div class="cz-big" style="font-size:260px;color:#ff0000">${n}</div>`, { left: "50%", top: "50%" })
          .animate([{ transform: "translate(-50%,-50%) scale(0.3)", opacity: 1 },
                    { transform: "translate(-50%,-50%) scale(2)", opacity: 0 }],
                   { duration: 600, fill: "forwards" });
        beep("square", 880, 880, 0.2, 0.15);
        shake();
      }, i * 600);
    });

    setTimeout(() => {
      el(L, "", { inset: "0", background: "#fff" })          // oq chaqnash
        .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1500, fill: "forwards" });
      el(L, `<div style="font-size:300px">💥</div>`, { left: "50%", top: "55%" })
        .animate([{ transform: "translate(-50%,-50%) scale(0)" }, { transform: "translate(-50%,-50%) scale(3)", opacity: 0 }],
                 { duration: 2000, easing: "ease-out", fill: "forwards" });
      el(L, `<div class="cz-big" style="font-size:min(80px,6vw);color:#ffeb3b;text-shadow:0 0 40px #f00">☢️ HAMMASI YO'Q QILINDI ☢️</div>`, { left: "50%", top: "30%" })
        .animate([{ transform: "translate(-50%,-50%) scale(0)" },
                  { transform: "translate(-50%,-50%) scale(1.2)", offset: 0.3 },
                  { transform: "translate(-50%,-50%) scale(1)", opacity: 1, offset: 0.8 },
                  { transform: "translate(-50%,-50%) scale(1)", opacity: 0 }],
                 { duration: 2400, fill: "forwards" });

      document.querySelectorAll("#item-list li").forEach((li, i) => {   // rejalar pastga qulaydi
        li.animate([{ transform: "translate(0,0) rotate(0)" },
                    { transform: `translate(${rnd(-300, 300)}px,${innerHeight}px) rotate(${rnd(-720, 720)}deg)`, opacity: 0 }],
                   { duration: rnd(800, 1500), delay: i * 60, easing: "cubic-bezier(.5,0,1,1)", fill: "forwards" });
      });

      boom(2.5);
      shake();
      setTimeout(shake, 600);
      setTimeout(shake, 1200);
    }, 1800);

    return new Promise((res) => setTimeout(res, 4300));
  };
})();
