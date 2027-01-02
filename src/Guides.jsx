import React from 'react'
import {pricingEnabled} from './features.js'
import {offerings,articles,notes} from './editorial'
import {projects,contentDesk} from './data'
const questions=[
 ['What does an AI video agency do?','Our Bengaluru team develops concepts, writes scripts, directs AI-generated shots and edits the film with sound and colour grading.'],
 ['How do I hire AI video creators?','Send your audience, objective, deadline and a reference film. Include the number of videos, running time and channels so we can scope the project.'],
 ['What does AI video production cost?',pricingEnabled ? 'Prices start at ₹750 for 15 seconds at 720p. Rates are ₹50 per second for 720p, ₹75 for 1080p and ₹180 for 4K. One minor revision round is included per video, up to 10 seconds. AI scene regeneration costs ₹25 per affected second for 720p, ₹37 for 1080p and ₹90 for 4K, with a ₹250 minimum per request. Major concept or script changes are quoted separately.' : 'We quote each project based on the creative brief, number of scenes, duration, deliverable formats and revision requirements. Share your brief for a tailored quotation.'],
 ['Can AI footage look realistic?','Lighting, movement and the way characters react all affect realism. Watch the rooftop dialogue in Khalli Walli to judge the finished sequence.'],
 ['Can I use the video in paid advertising?','Tell us where the ad will run so we can review usage rights for music, voices, likenesses and supplied assets with you before production.'],
 ['How long will production take?','The schedule depends on the number of scenes, formats and approval rounds. Share your launch date so we can agree on script, preview and delivery dates.'],
 ['Can you use my actual product?','Yes. Send clear photos, packaging artwork and a demonstration of any specific actions. We can incorporate original product footage where precision matters.'],
 ['How do you keep a character consistent?','We work from approved character references and review consecutive shots for changes in features, wardrobe and lighting.'],
 ['Do you work with agencies under their brand?','Yes. We can work through your account team and agree on client communication, confidentiality and delivery requirements upfront.'],
 ['When should I use a live shoot?','Consider live footage for genuine testimonials or a precise demonstration. AI can help explore fictional scenes, locations and visual variations.']
]
export function Directory(){return <section className="pad directory" id="video-services"><h2>AI video <em>services</em></h2><div>{offerings.map(([slug,title])=><a key={slug} href={'/'+slug}>{title} ↗</a>)}</div></section>}
export function FAQ(){return <section className="pad directory"><h2>Before you <em>book</em></h2>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}<p><a className="link" href={pricingEnabled ? "/pricing" : "/contact"}>{pricingEnabled ? "Calculate your video budget" : "Request a quote"}</a> · <a className="link" href="/insights">Read our production guides</a></p></section>}
function Example({id}){
 const title=projects.find(p=>p[0]===id)?.[1] || contentDesk.name
 const preview=!['content-desk','product-4'].includes(id)
 const play=e=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData)e.currentTarget.querySelector('video')?.play()?.catch(()=>{})}
 const stop=e=>e.currentTarget.querySelector('video')?.pause()
 return <a href={'/work/'+id} onPointerEnter={play} onPointerLeave={stop} onFocus={play} onBlur={stop}>
 {preview?<video preload="none" muted playsInline loop poster={'/media/'+id+'.webp'} src={'/previews/'+id+'.mp4'} aria-hidden="true"/>:<img loading="lazy" src={'/media/'+id+'.webp'} alt={title+' film still'}/>}{title} ↗</a>
}
export function CaseNote({id,type}){
 const item=offerings.find(o=>[o[3],o[4]].includes(id)) || offerings[{'AI Product Ads':1,'AI UGC/Avatar':2,'AI Cinematic Reel':4}[type]??4]
 return <section className="caseNote">{notes[id]&&<><h2>Behind the <em>film</em></h2><p>{notes[id][1]}</p></>}<a className="link" href={'/'+item[0]}>{item[1]} services</a></section>
}
export function Guide({path}){
 const offer=offerings.find(o=>'/'+o[0]===path)
 const key=path.split('/')[2], article=articles[key]
 if(offer){
 const [,title,lead,first,second,q,a,guide]=offer
 return <article className="pad guidePage"><a href="/#video-services">All video services</a>
 <h1>{title.split(' ').slice(0,-1).join(' ')} <em>{title.split(' ').pop()}</em></h1><p>{lead}</p>
 <div className="examples"><Example id={first}/><Example id={second}/></div>
 <details open><summary>{q}</summary><p>{a}</p></details><h2>From brief to delivery</h2><p>We agree on the audience and message, then share a script and visual direction for approval. After production, we edit the shots, mix sound and review the final formats with you.</p>
 {pricingEnabled && <p><a className="link" href="/pricing">From ₹750 for 15 seconds · Calculate pricing</a></p>}
 <p><a className="link" href={'/insights/'+guide}>{articles[guide][0]}</a></p><a className="cta link" href="/contact">Discuss your video</a></article>
 }
 if(article)return <article className="pad guidePage"><a href="/insights">All insights</a><h1>{article[0]}</h1><p>{article[1]}</p>{article[2].map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}<p><a className="link" href={{'choosing-an-ai-video-agency':'/studio','ai-video-production-cost-india':pricingEnabled ? '/pricing' : '/contact','plan-for-2027-continuity':'/work/plan-for-2027','product-video-brief':'/work/product-1'}[key]}>{({'choosing-an-ai-video-agency':'Meet our AI video creators','ai-video-production-cost-india':pricingEnabled ? 'Calculate your monthly price' : 'Request a project quote','plan-for-2027-continuity':'Watch Plan for 2027','product-video-brief':'Watch LUME'})[key]}</a></p><a className="link cta" href="/contact">Start a project</a></article>
 return <section className="pad guidePage"><h1>Studio <em>insights</em></h1>{Object.entries(articles).map(([slug,[title,lead]])=><a className="insightRow" href={'/insights/'+slug} key={slug}><h2>{title} ↗</h2><p>{lead}</p></a>)}</section>
}
