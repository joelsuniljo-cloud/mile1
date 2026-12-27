import React,{useRef,useEffect,useState} from 'react'
import {mountReel} from './reel'
import {Mark} from './interactive'
import './studio.css'

const pillars=[
['Creative Strategy','Every creative decision starts with a business objective, not a prompt.','board'],
['Storytelling','Narratives that capture attention, create emotion and leave an impression.','ai-film'],
['Consumer Psychology','Understanding what makes people stop, watch, remember and act.','avatar-1'],
['Art Direction','A deliberate visual language built around each brand’s identity.','look'],
['Consistent Execution','Maintaining creative quality across frames, formats and campaigns.','strip'],
['Client Partnership','Clear communication, structured approvals and dependable delivery.','content-desk']]
const stages=[
['Discovery','We study the brand, its audience and competitors, then agree on what the film needs to achieve.','The brief','Introduce a beauty device through a familiar morning routine.'],
['Creative Strategy','We define the message, emotional hook and creative direction.','The insight','An unexpected video call turns an ordinary morning into a race against the clock.'],
['Concept & Script','We map out the story, dialogue and sequence of shots.','Opening scene','INT. BEDROOM — MORNING. A laptop lights up. She glances at the screen, then at her reflection.'],
['Art Direction & Storyboarding','We plan the composition, lighting, colour and characters for each shot.','board'],
['AI Production','We direct and refine individual shots, checking the product, movement and lighting against the storyboard.','product-1'],
['Post-production','We cut the sequence, design the sound and grade the colour so each shot feels part of the same story.','strip'],
['Review & Delivery','We collect feedback, refine the edit and deliver the approved versions for each channel.','product-1']]
const work=[
['product-1','LUME','Beauty & product storytelling','Introduce a skincare device in a way that feels familiar.','An unexpected video call gives the morning routine a deadline.','Warm bedroom light carries through to the product close-ups. The cut from the laptop to the device gives the viewer a reason to look closer.'],
['ai-film','Khalli Walli','Narrative filmmaking','Build tension between two characters on a rooftop.','The space between the characters tells us as much as their dialogue.','A wide shot establishes the city and the distance between them. The edit moves closer as the conversation unfolds, holding on reactions under the same string lights.'],
['product-2','Green Share Herbals','Product communication','Make an ingredient-led product story easy to follow.','A familiar moment at a desk gives viewers a way into the story.','Simple line drawings introduce the everyday problem. The film then switches to warm, textured close-ups of the ingredients, giving each one a moment on screen.']]
const comparisonShots = [
 ['arjun-sofa','Plan for 2027','Arjun on the sofa with his AI companions','plan-for-2027'],
 ['arjun-ai','Plan for 2027','Arjun and his floating AI companion','plan-for-2027'],
 ['riya-door','Plan for 2027','Riya speaking to Arjun at the doorway','plan-for-2027'],
 ['arjun-riya','Plan for 2027','Arjun and Riya sharing a New Year moment','plan-for-2027'],
 ['khalli-dialogue','Khalli Walli','The older character speaking on the rooftop','ai-film'],
 ['khalli-reaction','Khalli Walli','The younger character reacting during the conversation','ai-film'],
 ['khalli-two-shot','Khalli Walli','The two characters facing each other on the rooftop','ai-film'],
 ['lume-laptop','LUME','The protagonist looking at her laptop','product-1'],
 ['lume-product','LUME','The protagonist applying the skincare device','product-1'],
]
export function FilmPreviews({children}){
 const wall=useRef(null),[paused,setPaused]=useState(false)
 useEffect(()=>{
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)')
  if(preference.matches||navigator.connection?.saveData)setPaused(true)
  const change=e=>{if(e.matches)setPaused(true)}
  preference.addEventListener?.('change',change)
  return()=>preference.removeEventListener?.('change',change)
 },[])
 useEffect(()=>{
  const videos=[...wall.current.querySelectorAll('video')]
  const visible=new Set()
  const sync=video=>{
   if(paused||document.hidden||!visible.has(video))video.pause()
   else {video.muted=true;video.play()?.catch(()=>{})}
  }
  if(paused){videos.forEach(v=>v.pause());return}
  if(!('IntersectionObserver' in window))return
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(({target,isIntersecting,intersectionRatio})=>{
    if(isIntersecting&&intersectionRatio>=.35)visible.add(target)
    else visible.delete(target)
    sync(target)
   })
  },{threshold:.35})
  videos.forEach(v=>observer.observe(v))
  const visibility=()=>videos.forEach(sync)
  document.addEventListener('visibilitychange',visibility)
  return()=>{observer.disconnect();document.removeEventListener('visibilitychange',visibility);videos.forEach(v=>v.pause())}
 },[paused])
 return <div className="comparisonSide mileSide" ref={wall}>
    {children}
    <div className="comparisonFrames">
     {comparisonShots.map(([id,project,description,slug])=>
      <a key={id} href={'/work/'+slug} className="comparisonShot" aria-label={project+' — '+description+'. Watch film.'}>
       <video src={'/previews/studio-comparison/'+id+'.mp4'} poster={'/media/studio-comparison/'+id+'.webp'} muted loop playsInline preload="none" disablePictureInPicture aria-hidden="true" tabIndex={-1}/>
       <span className="comparisonShotLabel">{project}<span aria-hidden="true">↗</span></span>
      </a>
     )}
    </div>
    <div className="comparisonFoot"><p className="comparisonNote">Character continuity. Creative direction. Intentional storytelling.</p><button type="button" className="comparisonToggle" onClick={()=>setPaused(value=>!value)} aria-label={paused?'Play film previews':'Pause film previews'}>{paused?'▶ Play previews':'Ⅱ Pause previews'}</button></div>
 </div>
}
function CreativeComparison(){
 return <section className="pad creativeComparison" aria-label="AI slop versus Mile 1">
  <div className="comparisonColumns">
   <div className="comparisonSide slopSide">
    <div className="comparisonHeading"><h2>AI <em>Slop.</em></h2><p>Generation-first content.</p></div>
    <div className="slopFrames">
     <figure><img src="/media/studio-comparison/slop-1.webp" loading="lazy" alt="Stylised animated fruit characters in a decorated wedding setting" width="335" height="597"/></figure>
     <figure><img src="/media/studio-comparison/slop-2.webp" loading="lazy" alt="Stylised animated family characters in a rural courtyard" width="335" height="597"/></figure>
    </div>
    <p className="comparisonNote">Example imagery for visual comparison.</p>
   </div>
   <span className="comparisonVs" aria-hidden="true">VS</span>
   <FilmPreviews>
    <div className="comparisonHeading"><h2>Mile <em>1.</em></h2><p>Story-first production.</p></div>
   </FilmPreviews>
  </div>
 </section>
}
function Timeline(){
 const ref=useRef(),[step,set]=useState(0)
 useEffect(()=>{
 const el=ref.current
 const update=()=>{const distance=el.offsetHeight-el.firstChild.offsetHeight;if(distance>5)set(Math.round(6*Math.min(1,Math.max(0,-el.getBoundingClientRect().top/distance))))}
 update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update)
 return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
 },[])
 function jump(i){const el=ref.current,d=el.offsetHeight-el.firstChild.offsetHeight;if(d>5)window.scrollTo({top:scrollY+el.getBoundingClientRect().top+d*i/6,behavior:'instant'});set(i)}
 const [title,copy,asset,note]=stages[step]
 return <section ref={ref} className="production"><div className="sequence">
 <h2>Great films begin long before <em>the first frame.</em></h2>
 <div className="ticks" aria-label="Select a production stage">{stages.map(([label],i)=><button key={label} onClick={()=>jump(i)} aria-pressed={i===step} aria-label={label}>0{i+1}</button>)}</div>
 <div className="sequenceBody" key={step}><div><h3>{title}</h3><p>{copy}</p></div>
 {note?<div className="paper"><small>LUME / {asset} study</small><strong>{note}</strong></div>:step===6?<video controls playsInline preload="none" src="/cases/product-1.mp4" poster="/media/product-1.webp"/>:step===4?<video muted playsInline controls preload="metadata" src="/previews/product-1.mp4" poster="/media/product-1.webp"/>:<figure><img src={'/media/'+asset+'.webp'} alt={step===3?'Coastal scene storyboard':'Khalli Walli editing timeline'}/><figcaption>{step===3?'Storyboard study · Coastal scene':'Khalli Walli · Edit sequence'}</figcaption></figure>}</div>
 </div></section>
}
export default function Studio(){
 const reel=useRef()
 useEffect(()=>mountReel(reel.current),[])
 return <div className="studioPage">
 <section className="reel" ref={reel}><div className="reelStage">
 <div className="reelIntro"><small>The Studio / Mile 1</small><h1>AI is the tool.<br/><em>Ideas</em> are the advantage.</h1><p>We bring together creative strategy, human insight, storytelling and AI-powered production to create content that serves a purpose.</p></div>
 <div className="reelNow"><small>On the timeline</small><div className="reelName">Plan for 2027</div></div>
 <canvas tabIndex={0} aria-label="Drag the film or use left and right arrow keys to choose a project"/>
 <div className="reelBar"><button aria-label="Pause reel">Ⅱ</button><output aria-live="off">01 / 07　Plan for 2027</output><small className="reelHint">Drag the film</small><a className="link cta" href="/work/plan-for-2027">Watch film</a></div>
 </div></section>
 <section className="pad reveal"><h2>Anyone can generate.<br/><em>Not everyone can create.</em></h2><p>Knowing what to create, why it matters, and how it connects with an audience is where the real work begins.</p>
 <div className="three">{['What to create','Why it matters','How it connects'].map((v,i)=><div key={v}><small>0{i+1}</small>{v}</div>)}</div></section>
 <CreativeComparison/>
 <section className="pad"><h2>What makes us <em>different.</em></h2><div className="pillars">{pillars.map(([name,copy,img])=><div key={name} tabIndex={0}><img loading="lazy" src={'/media/'+img+'.webp'} alt=""/><h3>{name}</h3><p>{copy}</p></div>)}</div></section>
 <Timeline/>
 <section className="pad"><h2>Every frame has <em>a reason.</em></h2>{work.map(([id,name,type,...notes])=><article className="reason reveal" key={id}><video controls playsInline preload="none" poster={'/media/'+id+'.webp'} src={'/cases/'+id+'.mp4'} aria-label={name}/><div><small>{type}</small><h3>{name}</h3>{notes.map((v,i)=><p key={v}><strong>{['Objective','Creative insight','Execution'][i]}</strong> {v}</p>)}<a className="link cta" href={'/work/'+id}>View project</a></div></article>)}</section>
 <section className="pad blend reveal"><h2>Human-led. <em>AI-powered.</em></h2><div className="fusion"><div><h3>Human intelligence</h3><p>Strategy<br/>Taste<br/>Empathy<br/>Creative judgement<br/>Art direction</p></div><div className="join" aria-hidden="true">{[0,1,2].map(i=><Mark i={i} key={i}/>)}</div><div><h3>Artificial intelligence</h3><p>Visual exploration<br/>Generation<br/>Rapid iteration<br/>Production flexibility<br/>Scale</p></div></div><h3>Better creative possibilities.</h3></section>
 <section className="pad partner"><h2>Creativity without <em>the chaos.</em></h2><div><p>Before production, we agree on deliverables, deadlines and who signs off. You know when to expect a script, a storyboard and a first cut.</p><p>We collect feedback at each review, track revisions and keep approved brand references together. When the next campaign starts, the team can pick up where we left off.</p></div></section>
 <section className="pad finale"><h2>Don’t just make content.<br/><em>Make people feel something.</em></h2><p>Let’s turn your next business objective into something worth watching.</p><a className="link cta" href="/contact">Start a conversation</a></section>
 </div>
}
