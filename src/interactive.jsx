import React, { useEffect, useState, useRef } from "react";
import { flows } from "./data";
import {
  Pause,
  Play,
  Mail,
  FileText,
  Phone,
  Calendar,
  CheckCircle2,
  MessagesSquare,
  Database,
  BarChart3,
  Headphones,
  Send,
} from "lucide-react";
export const media = (n) => "/media/" + n + ".webp";
export const clamp = (n, max = 1) => Math.max(0, Math.min(n, max));
const shape =
  "M58 14H86Q90 14 90 18V58Q90 62 86 62H76Q72 62 72 58V32H58Q54 32 54 28V18Q54 14 58 14Z";
const pieces = [
  <rect x="11" y="52" width="18" height="36" rx="4" />,
  <rect x="37" y="32" width="18" height="56" rx="4" />,
  <path d={shape} />,
];
export function Mark({ i }) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
      {pieces[i]}
    </svg>
  );
}
export function Grid({ hero = false }) {
  const ref = useRef();
  useEffect(() => {
    const c = ref.current,
      g = c.getContext("2d"),
      parent = c.parentElement;
    if (!g || !window.Path2D) return;
    const logo = new Path2D(shape);
    logo.rect(11, 52, 18, 36);
    logo.rect(37, 32, 18, 56);
    let x = -999,
      y = -999,
      id;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let previous = window.scrollY, next = 0, cursor = 0, order = [];
    const flashes = new Map();
    function schedule() {
      cancelAnimationFrame(id);
      id = requestAnimationFrame(draw);
    }
    function glitter() {
      const scroll = Math.max(0, window.scrollY);
      const distance = scroll - previous;
      previous = scroll;
      if (reduced.matches || scroll > parent.clientHeight * .8 || !scroll) {
        if (!flashes.size) return;
        flashes.clear();
        next = 0;
        schedule();
        return;
      }
      if (distance <= 0 || !order.length) return;
      const now = performance.now();
      next = Math.max(now, next);
      // Space out the individual glints even during a fast wheel gesture.
      for (let n = 0; n < Math.ceil(distance / 3) && next < now + 180; n++) {
        flashes.set(order[cursor++ % order.length], next);
        next += 18;
      }
      schedule();
    }
    function draw(now = performance.now()) {
      const w = c.clientWidth,
        h = c.clientHeight,
        cols = hero ? Math.max(12, Math.round(w / (w < 600 ? 30 : 42))) : w < 600 ? 12 : w < 900 ? 18 : 26,
        rows = hero ? Math.max(1, Math.round(h * cols / w)) : h < 370 ? 7 : 10;
      if (!w || !h) return;
      if (hero && order.length !== rows * cols) {
        flashes.clear();
        order = Array.from({length: rows * cols}, (_, i) => i);
        for (let k = order.length - 1; k > 0; k--) {
          const t = Math.floor(Math.random() * (k + 1));
          [order[k], order[t]] = [order[t], order[k]];
        }
      }
      for (const [key, start] of flashes) {
        if (now - start >= 360 || reduced.matches) flashes.delete(key);
      }
      if (flashes.size) schedule();
      g.clearRect(0, 0, w, h);
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) {
          const a = (w * (i + 0.5)) / cols,
            b = (h * (j + 0.5)) / rows,
            odd = (i + j) % 2,
            f = clamp(1 - Math.hypot(a - x, b - y) / 175),
            start = flashes.get(j * cols + i),
            age = now - start,
            glint = age >= 0 ? Math.min(age / 65, (360 - age) / 295) : 0,
            power = Math.max(glint, f * f * (3 - 2 * f));
          const size =
            Math.min((w / cols) * 0.58, (h / rows) * 0.66, 26) *
            (1 + power * 0.2);
          g.save();
          g.translate(a, b);
          g.scale(size / 100, size / 100);
          if (odd) g.rotate(Math.PI);
          g.translate(-50, -50);
          const base = hero && b > h * .71 ? .065 : .15;
          g.globalAlpha = base + (1 - base) * power;
          g.fillStyle = !power ? "#8694aa" : odd ? "#2e7dff" : "white";
          if (power > 0.15) {
            g.shadowBlur = 16 * power;
            g.shadowColor = g.fillStyle;
          }
          g.fill(logo);
          g.restore();
        }
    }
    function resize() {
      let d = Math.min(devicePixelRatio || 1, 3);
      c.width = c.clientWidth * d;
      c.height = c.clientHeight * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      draw();
    }
    function move(e) {
      const r = c.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      const bounds = parent.getBoundingClientRect();
      parent.style.setProperty("--x", clamp((e.clientX-bounds.left) / bounds.width) * 2 - 1);
      parent.style.setProperty("--y", clamp((e.clientY-bounds.top) / bounds.height) * 2 - 1);
      cancelAnimationFrame(id);
      id = requestAnimationFrame(draw);
    }
    function leave() {
      x = y = -999;
      parent.style.setProperty("--x", 0);
      parent.style.setProperty("--y", 0);
      draw();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    if (hero) window.addEventListener("scroll", glitter, { passive: true });
    parent.addEventListener("pointermove", move, {passive:true});
    parent.addEventListener("pointerdown", move, {passive:true});
    parent.addEventListener("pointercancel", leave);
    parent.addEventListener("pointerleave", leave);
    return () => {
      ro.disconnect();
      if (hero) window.removeEventListener("scroll", glitter);
      cancelAnimationFrame(id);
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerdown", move);
      parent.removeEventListener("pointercancel", leave);
      parent.removeEventListener("pointerleave", leave);
    };
  }, [hero]);
  return <canvas aria-hidden="true" ref={ref} />;
}
export function Hero() {
  return (
    <section className="intro">
      <div className="stage">
        <Grid hero />
        <div className="mark" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ "--i": i }}>
              <Mark i={i} />
            </span>
          ))}
        </div>
        <div className="heroCaption">
          <h1>
            AI Production <em>House</em>
          </h1>
          <p>AI video production & workflow automation</p>
        </div>
        <a
          className="scroll"
          href="#selected"
          aria-label="Scroll to AI Video Studio"
        >
          ↓
        </a>
      </div>
    </section>
  );
}
const industries = [
  [
    "Beauty & fragrance",
    "Product films, launch ads and creator-style content.",
    "/work/product-1",
  ],
  [
    "Manufacturing",
    "Technical explainers and product comparisons.",
    "/contact",
  ],
  [
    "Fashion & sport",
    "Campaign imagery and short-form brand films.",
    "/contact",
  ],
  [
    "Technology",
    "SaaS walkthroughs and automated lead routing.",
    "/work/saas-explainer",
  ],
  ["Hospitality", "Destination films and property showcases.", "/contact"],
];
export function Industries() {
  const [pos, set] = useState(0),
    drag = useRef(),
    [held, hold] = useState(false);
  const active = ((Math.round(pos) % 5) + 5) % 5;
  function move(e) {
    if (!drag.current) return;
    set(
      drag.current.start +
        (e.clientX - drag.current.x) / (e.currentTarget.clientWidth * 0.29),
    );
  }
  function end() {
    drag.current = null;
    hold(false);
    set((n) => Math.round(n));
  }
  return (
    <section className="industries pad reveal">
      <div>
        <h2>
          <em>Industries</em>
        </h2>
        <div className="choices">
          {industries.map(([n], i) => (
            <button
              key={n}
              aria-pressed={i === active}
              onClick={() => set(Math.round(pos) + ((i - active + 7) % 5) - 2)}
            >
              {n}
            </button>
          ))}
        </div>
        <p aria-live="polite">{industries[active][1]}</p>
        <a className="link" href={industries[active][2]}>
          {industries[active][2] === "/contact"
            ? "Discuss your project"
            : "View example"}
        </a>
      </div>
      <div
        role="group"
        aria-label="Industry gallery. Drag or use arrow keys."
        tabIndex={0}
        className={"deck " + (held ? "held" : "")}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          hold(true);
          drag.current = { x: e.clientX, start: pos };
        }}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            set(pos + (e.key === "ArrowRight" ? 1 : -1));
          }
        }}
      >
        {industries.map(([name], i) => {
          const d = ((i - pos + 50002) % 5) - 2;
          return (
            <img
              key={name}
              loading="lazy"
              draggable="false"
              src={media("sector" + i)}
              alt={name}
              style={{
                zIndex: 10 - Math.round(d),
                opacity: clamp((d + 1) * 1.5) * clamp((3 - d) * 2),
                transform:
                  "translateX(" +
                  -d * 44 +
                  "%) translateZ(" +
                  -d * 170 +
                  "px) rotateY(" +
                  (24 + d * 9) +
                  "deg)",
                filter: "brightness(" + clamp(1 - d * 0.19) + ")",
              }}
            />
          );
        })}
        <span>{held ? "↔" : "Drag"}</span>
      </div>
    </section>
  );
}
export function Process() {
  const [p, set] = useState(0),
    ref = useRef(),
    manual = useRef(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(100);
      return;
    }
    const update = () => {
      if (!manual.current)
        set(
          Math.round(
            100 *
              clamp(
                (innerHeight * 0.84 - ref.current.getBoundingClientRect().top) /
                  (innerHeight * 0.67),
              ),
          ),
        );
    };
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <section ref={ref} className="process pad">
      <div>
        <h2>
          Our <em>Process</em>
        </h2>
        {["Brief", "Production", "Delivery"].map((v, i) => (
          <button
            key={v}
            aria-pressed={Math.round(p / 50) === i}
            onClick={() => {
              manual.current = true;
              set(i * 50);
            }}
          >
            {v}
          </button>
        ))}
        <p aria-live="polite">
          {
            [
              "We agree on the audience, the message and the action a viewer should take.",
              "You approve the script and sample frames before we animate, edit and add sound.",
              "We review the cut with you and deliver the approved files in the formats you need.",
            ][Math.round(p / 50)]
          }
        </p>
      </div>
      <div className="blueprint" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              transform:
                "translate3d(" +
                (i - 1) * (100 - p) * 0.26 +
                "%," +
                (1 - i) * (100 - p) * 0.13 +
                "%,0)",
            }}
          >
            {Array.from({ length: 12 }, (_, j) => (
              <span
                key={j}
                style={{ transform: "translateZ(" + j * 2 + "px)" }}
              >
                <Mark i={i} />
              </span>
            ))}
          </div>
        ))}
      </div>
      <label>
        Assemble{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={p}
          onChange={(e) => {
            manual.current = true;
            set(+e.target.value);
          }}
        />
      </label>
    </section>
  );
}
const icons = [
  [Mail, Database, Calendar],
  [FileText, Play, Calendar],
  [MessagesSquare, Database, Headphones],
  [Phone, Calendar, Send],
  [FileText, Database, CheckCircle2],
  [Database, BarChart3, Send],
];
export function Workflows({ full = false }) {
  const [n, set] = useState(0),
    [key, replay] = useState(0);
  const [name, title, copy, pic, ...steps] = flows[n];
  return (
    <section
      id="workflows"
      className={"flows pad " + (full ? "full" : "reveal")}
    >
      {full ? (
        <div className="pair">
          <div aria-live="polite">
            <h2>{name}</h2>
            <p>{copy}</p>
          </div>
          <img
            className="flowImage"
            key={name}
            src={media("flow" + pic)}
            alt={name + " agent and connected applications"}
            loading="lazy"
          />
        </div>
      ) : (
        <h2>
          AI <em className="titleAccent">Workflow</em> Automation
        </h2>
      )}
      <div className="tabs">
        {flows.map(([item], i) => (
          <button
            key={item}
            aria-pressed={n === i}
            onClick={() => {
              set(i);
              replay(key + 1);
            }}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="example" aria-live="polite" key={n + "-" + key}>
        <div>
          <h3>{title}</h3>
          {!full && <p>{copy}</p>}
          <button className="link" onClick={() => replay(key + 1)}>
            <Play size={13} fill="currentColor" /> Replay demo
          </button>
        </div>
        {full && pic !== 5 && (
          <img
            className="screens"
            src={media("steps" + pic)}
            alt={title + " demonstration"}
            loading="lazy"
          />
        )}
        <ol aria-label={name + " example"}>
          {steps.map(([step, main, note], i) => {
            let Icon = icons[n][i];
            return (
              <li key={step} style={{ "--i": i }}>
                <Icon strokeWidth={1.3} />
                <div>
                  <small>{step}</small>
                  <strong>{main}</strong>
                  <p>{note}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="row">
        <small>Illustrative workflow</small>
        <a className="link" href={full ? "#enquire" : "/automation"}>
          {full ? "Discuss your workflow" : "Explore automation"}
        </a>
      </div>
    </section>
  );
}
export function Roller() {
  const [paused, pause] = useState(false),
    r = useRef(),
    finger = useRef();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) pause(true);
  }, []);
  const tasks = [
    "Update the CRM.",
    "Send a follow-up.",
    "Book the call.",
    "Route a ticket.",
    "Schedule a post.",
    "Build a report.",
  ];
  return (
    <section className="machine">
      <h1>
        AI <em className="titleAccent">Workflow</em> Automation
      </h1>
      <div
        className="roller"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          finger.current = e.clientY;
        }}
        onPointerMove={(e) => {
          if (finger.current == null) return;
          const a = r.current.getAnimations()[0];
          if (a)
            a.currentTime +=
              ((finger.current - e.clientY) * 12000) /
              (r.current.offsetHeight / 2);
          finger.current = e.clientY;
        }}
        onPointerUp={() => (finger.current = null)}
        onPointerCancel={() => (finger.current = null)}
      >
        <div
          ref={r}
          className="tasks"
          aria-hidden="true"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {[...tasks, ...tasks].map((v, i) => (
            <div key={i}>{v}</div>
          ))}
        </div>
        <div className="band">
          <em>Already done.</em>
          <button
            aria-label={paused ? "Play animation" : "Pause animation"}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        </div>
      </div>
      <div className="row">
        <p>We build AI workflows for the tasks your team repeats.</p>
        <a className="link" href="#workflows">
          Explore workflows
        </a>
      </div>
    </section>
  );
}
