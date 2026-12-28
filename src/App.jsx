import {Guide, FAQ, Directory, CaseNote} from "./Guides";
import {offerings, articles} from "./editorial";
import Studio, { FilmPreviews } from "./Studio";
import { mountReel } from "./reel";
import React, { useEffect, useState, useRef } from "react";
import {
  Grid,
  Hero,
  Process,
  Industries,
  Workflows,
  Roller,
  media,
  clamp,
} from "./interactive";
import { projects, flows, categories, contentDesk } from "./data";
import { Menu, X, Play, Pause } from "lucide-react";
const email = "hello@mile1.co.in";
function Header({ path }) {
  const [open, toggle] = useState(false);
  return (
    <header
      className={open ? "open" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <a href="/" className="brand" aria-label="Mile 1 home">
        <img src="/media/logo-horizontal.webp" alt="Mile 1 Start Right" width={1520} height={320} />
      </a>
      <nav id="links">
        {["Work", "Studio", "Automation", "Pricing"].map((l) => (
          <a
            key={l}
            href={"/" + l.toLowerCase()}
            aria-current={
              path.split("/")[1] === l.toLowerCase() ? "page" : undefined
            }
          >
            {l}
          </a>
        ))}
      </nav>
      <a
        href="/contact"
        className="link cta"
        aria-current={path === "/contact" ? "page" : undefined}
      >
        Get in touch
      </a>
      <button
        className="menu"
        aria-controls="links"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Footer({ path }) {
  return (
    <footer>
      <span>Bengaluru, India</span><a href="/#video-services">Video services</a><a href="/insights">Insights</a>
      {path != "/contact" && <a href="/contact" className="link cta">Start a project</a>}
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
function Touch() {
  return (
    <section className="touch">
      <Grid />
      <h2>
        <a href="/contact">
          Get in <em>touch</em>
          <b>.</b>
        </a>
      </h2>
      <a className="link" href={"mailto:" + email}>
        {email}
      </a>
    </section>
  );
}
function Contact({ brief = false }) {
  const [draft, set] = useState("");
  function submit(e) {
    e.preventDefault();
    const {
      name,
      email: sender,
      message,
    } = Object.fromEntries(new FormData(e.currentTarget));
    if (!message.trim() || (!brief && !name.trim())) return;
    let link =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(
        brief ? "Workflow enquiry" : "Project enquiry from " + name,
      ) +
      "&body=" +
      encodeURIComponent(
        message.trim() + "\n\n" + (name || "") + "\n" + sender,
      );
    set(link);
    window.location.href = link;
  }
  return (
    <section className={brief ? "brief pad" : "contact pad"} id="enquire">
      {brief ? (
        <h2>
          What would you <em>automate?</em>
        </h2>
      ) : (
        <div className="contactIntro">
          <Grid />
          <h1>
            Get in{" "}
            <em>
              touch<b>.</b>
            </em>
          </h1>
          <a className="link" href={"mailto:" + email}>
            {email}
          </a>
        </div>
      )}
      <form onSubmit={submit} onChange={() => set("")}>
        {!brief && (
          <label>
            Your name
            <input
              name="name"
              required
              pattern=".*\S.*"
              autoComplete="name"
              maxLength="90"
            />
          </label>
        )}
        <label>
          {brief ? "Work email" : "Email address"}
          <input
            name="email"
            autoComplete="email"
            type="email"
            required
            maxLength="160"
          />
        </label>
        <label>
          {brief ? "Describe a repetitive task" : "What do you need help with?"}
          <textarea
            name="message"
            rows={brief ? 2 : 4}
            placeholder={
              brief
                ? "Which tools do you use today?"
                : "A few lines about your project are enough."
            }
            required
            maxLength="1200"
            onInput={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim() ? "" : "Please add a short description.",
              )
            }
          />
        </label>
        <button className="link cta">
          {brief ? "Discuss your workflow" : "Open email draft"}{" "}
        </button>
        <small role="status">
          {draft
            ? "Send the draft in your email app. If it didn’t open, email " +
              email +
              "."
            : "Your email app will open so you can review and send."}
        </small>
      </form>
    </section>
  );
}
function StudioHero({ home = false }) {
  const Tag = home ? "h2" : "h1";
  return (
    <section className="studioHero">
      <img src={media("studio")} alt="" loading={home ? "lazy" : "eager"} />
      <div>
        <Tag>
          The <em>Studio</em>
        </Tag>
        <p>Mile 1 is an independent AI production house in Bengaluru.</p>
        <a href={home ? "/studio" : "#craft"} className="link cta">
          {home ? "Meet our AI video creators" : "Inside our process"}
        </a>
      </div>
    </section>
  );
}
const anchors = [
  "films",
  "product-ads",
  "avatar-ugc",
  "explainer",
  "cinematic-reel",
];
function ContentDeskVideo({ caption = "Product walkthrough" }) {
  return (
    <figure className="deskVideo">
      <video
        controls
        playsInline
        preload="none"
        poster="/media/content-desk.webp"
        aria-label="Mile 1 Content Desk product walkthrough"
        width={1920}
        height={1080}
      >
        <source src="/cases/content-desk.mp4" type="video/mp4" />
        Your browser does not support video playback. <a href="/cases/content-desk.mp4">Watch the walkthrough</a>.
      </video>
      <figcaption><span>{caption}</span><span>01:02</span></figcaption>
    </figure>
  );
}
function ContentDeskFeature({ work = false }) {
  const Title = work ? "h3" : "h2";
  return (
    <section className={work ? "group deskFeature" : "pad deskFeature"} id="content-desk" aria-labelledby="desk-heading">
      {work && <div className="row deskCategory"><h2><AccentWords text="AI Workflow Automation" /></h2><small>1 case study</small></div>}
      <div className="deskLayout">
        <div className="deskIntro">
          <small className="deskKicker">AI workflow automation · In-house product</small>
          <Title id="desk-heading" className="deskTitle">{work ? <><AccentWords text="Mile 1" /><br /><AccentWords text="Content Desk." /></> : <>Mile 1<br />Content <em className="deskAccent">Desk.</em></>}</Title>
          <p className="deskLead">From a website to an approved month.</p>
          <p>One workspace to understand a brand, plan its content, create carousels and reels, and get client approvals. Built by Mile 1 for agencies and content teams.</p>
          <a href="/work/content-desk" className="link cta">Explore the case study</a>
        </div>
        <ContentDeskVideo />
      </div>
      <ol className="deskStages" aria-label="Content Desk workflow">
        {contentDesk.steps.map(([label], i) => <li key={label}><span>{String(i + 1).padStart(2, "0")}</span>{label}</li>)}
      </ol>
    </section>
  );
}
function ContentDeskCase() {
  return (
    <article className="pad deskCase">
      <a href="/work#content-desk" className="link">Back to AI Automation</a>
      <div className="deskCaseIntro">
        <div>
          <small className="deskKicker">AI workflow automation · In-house product</small>
          <h1>Mile 1<br />Content <em className="deskAccent">Desk.</em></h1>
        </div>
        <div><h2>From a website to an approved month.</h2><p>{contentDesk.description}</p></div>
      </div>
      <ContentDeskVideo />
      <section className="deskProblem">
        <h2>The challenge.</h2>
        <p>Content teams have to move between research, brand guidelines, spreadsheets, creative tools and approval messages. We built Content Desk to connect those steps in a single client workspace, with human approval at the end.</p>
      </section>
      <section className="deskProcess">
        <h2>How it <em className="deskAccent">works.</em></h2>
        <ol>
          {contentDesk.steps.map(([label, copy], i) => <li key={label}><span>{String(i + 1).padStart(2, "0")}</span><h3>{label}</h3><p>{copy}</p></li>)}
        </ol>
      </section>
      <section className="deskOutcome">
        <h2>One connected workflow.</h2>
        <p>The result is a brand-aligned content plan, drafts and creative assets, plus a private review link that brings the client’s decisions back into the same workspace.</p>
        <a className="link cta" href="/automation">Explore AI workflow automation</a>
        <a className="link cta" href="/contact">Discuss a similar build</a>
      </section>
    </article>
  );
}
function AccentWords({ text }) {
  return text.split(/\s+/).map((word, i) => (
    <React.Fragment key={i}>{i > 0 && " "}{i % 2 === 1 ? <em>{word}</em> : word}</React.Fragment>
  ));
}
function Work() {
  const [grid, layout] = useState(true);
  return (
    <section className="pad workPage">
      <div className="row">
        <h1>
          Our <em>Work</em>
        </h1>
        <button className="link cta" onClick={() => layout(!grid)}>
          {grid ? "Index view" : "Grid view"}
        </button>
      </div>
      <div className="tabs collection" id="collection">
        {categories.map((n, i) => (
          <a key={n} href={"#" + anchors[i]}>
            {n}
          </a>
        ))}
        <a href="#content-desk">AI Automation</a>
      </div>
      {categories.map((type, i) => {
        const videos = projects.filter((p) => p[2] === type);
        return (
          <section className="group" id={anchors[i]} key={type}>
            <div className="row">
              <h2><AccentWords text={type} /></h2>
              <small>
                {videos.length} {videos.length === 1 ? "video" : "videos"}
              </small>
            </div>
            <div className={grid ? "shelf" : "shelf list"}>
              {videos.map(([id, name, category, desc, duration, tall], j) => (
                <a
                  key={id}
                  className={tall ? "portrait" : "wide"}
                  href={"/work/" + id}
                  aria-label={"Play " + name + " · " + category + " " + (j + 1)}
                >
                  <div className="cover">
                    <img
                      src={media(id)}
                      loading={i === 0 && j < 3 ? "eager" : "lazy"}
                      alt={name + " — " + category + " video thumbnail"}
                      width={tall ? 720 : 1280}
                      height={tall ? 1280 : 720}
                    />
                    <span>
                      <Play size={18} fill="currentColor" />
                    </span>
                  </div>
                  <div className="row">
                    <h3><AccentWords text={name} /></h3>
                    <small>{String(Math.floor(duration / 60)).padStart(2, "0")}:{String(duration % 60).padStart(2, "0")}</small>
                  </div>
                </a>
              ))}
            </div>
            <a className="link" href="#collection">
              All categories ↑
            </a>
          </section>
        );
      })}
      <ContentDeskFeature work />
    </section>
  );
}
function Project({ item }) {
  const [id, name, type, desc, duration, tall] = item;
  const orderedProjects = categories.flatMap(category => projects.filter(project => project[2] === category));
  const next = orderedProjects[(orderedProjects.indexOf(item) + 1) % orderedProjects.length];
  return (
    <article className={"pad watch " + (tall ? "vertical" : "")}>
      <div>
        <a className="link" href={"/work#" + anchors[categories.indexOf(type)]}>
          Back to {type}
        </a>
        <h1>
          <em>{name}</em>
        </h1>
        <small>
          {type} · {duration} seconds
        </small>
        <p>{desc}</p>
        <p>Explore more <a className="link" href={"/work#" + anchors[categories.indexOf(type)]}>{type} videos</a> from Mile 1.</p>
      </div>
      <video
        src={"/cases/" + id + ".mp4"}
        controls
        playsInline
        preload="none"
        poster={media(id)}
        aria-label={name}
        width={tall ? 720 : 1280}
        height={tall ? 1280 : 720}
      />
      <CaseNote id={id} type={type} />
      <div className="row">
        <a className="link cta" href="/contact">
          Start a project
        </a>
        <a className="link cta" href={"/work/" + next[0]}>
          Next · {next[1]}
        </a>
      </div>
    </article>
  );
}
const featuredVideoIds = ["plan-for-2027", "product-1", "ai-film", "avatar-6", "avatar-1", "product-2", "saas-explainer"];
function PortfolioWall() {
  const wall = useRef(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || navigator.connection?.saveData) setPaused(true);
    const reduceMotion = (event) => { if (event.matches) setPaused(true); };
    motion.addEventListener?.("change", reduceMotion);
    return () => motion.removeEventListener?.("change", reduceMotion);
  }, []);
  useEffect(() => {
    const videos = [...(wall.current?.querySelectorAll("video") || [])];
    const visible = new Set();
    const sync = (video) => {
      if (paused || document.hidden || !visible.has(video)) {
        video.pause();
      } else {
        video.muted = true;
        video.play()?.catch(() => {});
      }
    };
    if (paused) {
      videos.forEach((video) => video.pause());
      return;
    }
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) visible.add(entry.target);
        else visible.delete(entry.target);
        sync(entry.target);
      }
    }, { threshold: 0.2 });
    videos.forEach((video) => observer.observe(video));
    const onVisibility = () => videos.forEach(sync);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      videos.forEach((video) => video.pause());
    };
  }, [paused]);
  return (
    <section className="portfolioWall" aria-label="Featured video projects" ref={wall}>
      <div className="portfolioMosaic">
        {featuredVideoIds.map((id) => {
          const [, name, category, , , portrait] = projects.find((project) => project[0] === id);
          return (
            <a className={"portfolioTile " + (portrait ? "tilePortrait" : "tileWide") + " tile-" + id} key={id} href={"/work/" + id} aria-label={"View " + name + " — " + category}>
              <video src={"/previews/" + id + ".mp4"} poster={media(id)} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} disablePictureInPicture />
              <div className="tileTitle"><span>{name}</span><Play aria-hidden="true" size={20} fill="currentColor" /></div>
            </a>
          );
        })}
      </div>
      <div className="portfolioActions">
        <a className="link cta portfolioCTA" href="/work">Full portfolio</a>
        <button className="previewToggle" type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play video previews" : "Pause video previews"}>
          {paused ? <Play size={15} /> : <Pause size={15} />}<span>{paused ? "Play previews" : "Pause previews"}</span>
        </button>
      </div>
    </section>
  );
}
function HomeReel() {
  const reel = useRef(null);
  useEffect(() => mountReel(reel.current, { compact: true }), []);
  return (
    <div ref={reel} className="homeReel reelStage" role="region" aria-label="Interactive film reel">
      <canvas tabIndex={0} aria-label="Drag the film or use left and right arrow keys to choose a project" />
      <div className="reelBar">
        <button type="button" aria-label="Pause reel">Ⅱ</button>
        <output aria-live="off">01 / 07　Plan for 2027</output>
        <a className="link cta" href="/work/plan-for-2027">Watch film</a>
      </div>
      <small className="reelHint">Drag the film</small>
    </div>
  );
}
const rupees = value => "₹" + value.toLocaleString("en-IN");
function Quantity({label, value, set, min}) {
  const valid = value !== "" && Number.isSafeInteger(+value) && +value >= min;
  return <div className="priceLine">
    <span>{label}</span>
    <div className="priceSteps">
      <button type="button" aria-label={"Decrease " + label} disabled={!valid || +value <= min} onClick={()=>set(+value-1)}>−</button>
      <input aria-label={label} type="number" inputMode="numeric" min={min} step="1" value={value} aria-invalid={!valid} onChange={e=>set(e.target.value)}/>
      <button type="button" aria-label={"Increase " + label} onClick={()=>set(valid ? +value+1 : min)}>+</button>
    </div>
    {!valid && <small>Enter a whole number of {min} or more.</small>}
  </div>
}
const resolutionRates = {"720p":50,"1080p":75,"4K":180};
function Pricing() {
  const [resolution,setResolution] = useState("720p");
  const rate = resolutionRates[resolution];
  const [seconds,setSeconds] = useState(15);
  const [videos,setVideos] = useState(1);
  const [iterations,setIterations] = useState(0);
  const [regenerationSeconds,setRegenerationSeconds] = useState(0);
  const base = seconds * rate * videos;
  const minorExtra = iterations * 150;
  const regenerationExtra = +regenerationSeconds > 0 ? Math.max(250, regenerationSeconds * 25) : 0;
  const extra = minorExtra + regenerationExtra;
  const valid = [seconds,videos,iterations,regenerationSeconds].every((v,i)=>v!=="" && Number.isSafeInteger(+v) && +v >= [15,1,0,0][i]) && Number.isSafeInteger(base+extra);
  return <div className="pad pricingPage">
    <h1>AI video <em>pricing.</em></h1>
    <p className="startingRate">Starting at <strong>₹750</strong> for 15 seconds at 720p</p>
    <h2 id="calculator-title" style={{fontSize:"clamp(1.2rem, 1.65vw, 1.65rem)", marginBottom:"0.75rem", letterSpacing:"-0.035em"}}>Pricing calculator</h2>
    <section className="priceDesk" aria-labelledby="calculator-title" style={{marginTop:0}}>
      <div>
        <fieldset className="priceResolution">
          <legend>Video resolution</legend>
          <div className="priceResolutionOptions">
            {Object.entries(resolutionRates).map(([quality,price])=>
              <label className="priceResolutionOption" key={quality}>
                <input type="radio" name="video-resolution" value={quality} checked={resolution===quality} onChange={()=>setResolution(quality)}/>
                <span><strong>{quality}</strong><small>{rupees(price)}/sec</small></span>
              </label>
            )}
          </div>
        </fieldset>
        <Quantity label="Seconds per video" min={15} value={seconds} set={setSeconds}/>
        <Quantity label="Videos per month" min={1} value={videos} set={setVideos}/>
        <Quantity label="Additional minor revision rounds" min={0} value={iterations} set={setIterations}/>
        <Quantity label="AI regeneration seconds (one request)" min={0} value={regenerationSeconds} set={setRegenerationSeconds}/>
        <div style={{marginTop:"1.5rem"}}>
          <strong>Revision policy</strong>
          <p>One minor revision round is included per video. Additional minor revisions cost ₹150 per round.</p>
          <p>AI scene regeneration costs ₹25 per affected second, with a ₹250 minimum per request. Enter seconds for one regeneration request to estimate its cost.</p>
          <p>Major concept or script changes are quoted separately.</p>
        </div>
      </div>
      <div className="priceResult">
        <span>Monthly total</span>
        <output aria-live="polite">{valid ? rupees(base+extra) : "—"}</output>
        <p>{valid ? resolution+" · "+rupees(rate)+"/sec · "+rupees(seconds*rate)+" per video × "+videos+(minorExtra ? " + "+rupees(minorExtra)+" for additional minor revisions" : "")+(regenerationExtra ? " + "+rupees(regenerationExtra)+" for AI regeneration" : "") : "Check the quantities to see your total."}</p>
        <a className="link cta" href="/contact">Start a project</a>
      </div>
    </section>
    <FilmPreviews><h2>The <em>quality</em> you can expect.</h2></FilmPreviews>
  </div>
}
function Home() {
  return (
    <>
      <Hero />
      <section id="selected" className="selected pad">
        <div>
          <h2>
            AI <em className="titleAccent">Video</em> Studio
          </h2>
          <p>AI-powered films, product ads, creator-led content and explainers. From the first frame to the final cut.</p>
          <a href="/work" className="link cta">
            Explore our work
          </a>
        </div>
        <HomeReel />
        <a
          className="film"
          href="/work"
          aria-label="Explore AI video portfolio"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--cursor",
              100 * clamp((e.clientX - r.left) / r.width) + "%",
            );
          }}
        >
          <img src={media("strip")} alt="" />
        </a>
        <PortfolioWall />
      </section>
      <Workflows />
      <section id="services" className="pad pair development reveal">
        <div>
          <h2>
            AI <em className="titleAccent">Development</em>
          </h2>
          {[
            "Custom applications",
            "Knowledge assistants",
            "API integrations",
          ].map((l, i) => (
            <details key={l}>
              <summary>{l}</summary>
              <p>
                {
                  [
                    "Review scripts, annotate cuts and track approvals in one shared workspace.",
                    "Search your internal documents and see the sources behind each answer.",
                    "Keep your CRM, forms, calendar and reporting tools in sync.",
                  ][i]
                }
              </p>
            </details>
          ))}
          <a className="link cta" href="/contact">
            Discuss a build
          </a>
        </div>
        <ContentDeskVideo caption="Mile 1 Content Desk · Product walkthrough" />
      </section>
      <Industries />
      <Process />
      <Directory />
      <StudioHero home />
      <FAQ />
      <Touch />
    </>
  );
}
export default function App({ path }) {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.05 },
    );
    document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));
    let frame,
      root = document.documentElement;
    const update = () => {
      const y = scrollY;
      root.style.setProperty("--scroll", clamp(y / (innerHeight * 0.65)));
      root.style.setProperty("--pan", clamp(y / innerHeight));
      frame = null;
    };
    function scroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    if (!reduced) {
      update();
      window.addEventListener("scroll", scroll);
    }
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  const item = projects.find((p) => path === "/work/" + p[0]);
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header path={path} />
      <main id="main">
        {offerings.some(o => path === "/"+o[0]) || path === "/insights" || Object.keys(articles).some(k=>path==="/insights/"+k) ? <Guide path={path}/> : item ? (
          <Project item={item} />
        ) : path === "/work/content-desk" ? (
          <ContentDeskCase />
        ) : path === "/" ? (
          <Home />
        ) : path === "/pricing" ? (
          <Pricing />
        ) : path === "/studio" ? (
          <Studio />
        ) : path === "/automation" ? (
          <>
            <Roller />
            <Workflows full />
            <ContentDeskFeature />
            <section className="pad guide">
              <h2>
                What we <em>automate</em>
              </h2>
              {flows.map(([label, title, copy]) => (
                <details key={label}>
                  <summary>{label}</summary>
                  <p>{copy}</p>
                </details>
              ))}
            </section>
            <Contact brief />
          </>
        ) : path === "/work" ? (
          <Work />
        ) : path === "/contact" ? (
          <Contact />
        ) : (
          <section className="pad">
            <h1>Page unavailable</h1>
            <a href="/">Home</a>
          </section>
        )}
      </main>
      <Footer path={path} />
    </div>
  );
}
