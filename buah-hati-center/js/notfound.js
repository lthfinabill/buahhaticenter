// Halaman 404: puzzle logo. Geser (atau ketuk) tiap potongan kembali ke tempatnya.
const NS = "http://www.w3.org/2000/svg";
const make = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

export async function initPuzzle(lang) {
  const en = lang === "en", ace = lang === "ace";
  const box = document.querySelector(".nf-board"); if (!box) return;
  const txt = await (await fetch("/assets/img/logo-mark.svg")).text();
  const p = [...new DOMParser().parseFromString(txt, "image/svg+xml").querySelectorAll("path")];
  const parts = [[[p[0], p[1]], 500, 900], [[p[2]], 1500, -500], [[p[3]], -250, 850], [[p[4]], -1300, -420]];
  const svg = make("svg", { viewBox: "-200 -150 3200 2450", fill: "none" });
  const status = document.querySelector(".nf-status");
  let done = 0;
  const clone = (list) => list.map((x) => document.importNode(x, true));
  parts.forEach(([list]) => { const g = make("g", { class: "nf-slot" }); g.append(...clone(list)); svg.append(g); });
  parts.forEach(([list, dx, dy], i) => {
    const g = make("g", { class: "nf-piece", tabindex: "0", role: "button", "aria-label": (en ? "Put back piece " : ace ? "Pasang keuneukoh " : "Pasang potongan ") + (i + 1) });
    g.append(...clone(list));
    let x = dx, y = dy, start = null, moved = false, fixed = false;
    const draw = () => (g.style.transform = `translate(${x}px,${y}px)`);
    const point = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    const home = () => {
      if (fixed) return; fixed = true; x = y = 0; g.classList.add("fixed"); g.removeAttribute("tabindex"); draw(); done++;
      if (done < parts.length) status.textContent = en ? `${done} of 4 pieces in place` : ace ? `${done} nibak 4 keuneukoh ka meupasang` : `${done} dari 4 potongan terpasang`;
      else { status.textContent = en ? "Yay, you did it! The heart is whole again." : ace ? "Alhamdulillah, ka jeut! Haté nyan ka utôh lom." : "Hore, berhasil! Hatinya utuh lagi."; box.classList.add("won"); }
    };
    g.addEventListener("pointerdown", (e) => { if (fixed) return; start = point(e); start.x -= x; start.y -= y; moved = false; g.setPointerCapture(e.pointerId); g.classList.add("drag"); });
    g.addEventListener("pointermove", (e) => { if (!start || fixed) return; const q = point(e); const nx = q.x - start.x, ny = q.y - start.y; if (Math.hypot(nx - x, ny - y) > 8) moved = true; x = nx; y = ny; draw(); });
    g.addEventListener("pointerup", () => { g.classList.remove("drag"); if (start && (!moved || Math.hypot(x, y) < 320)) home(); start = null; });
    g.addEventListener("pointercancel", () => { g.classList.remove("drag"); start = null; });
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); home(); } });
    draw(); svg.append(g);
  });
  box.append(svg);
}
