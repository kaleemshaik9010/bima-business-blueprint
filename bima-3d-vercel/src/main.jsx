import {Component,lazy,Suspense} from 'react'
import {createRoot} from 'react-dom/client'
import {motion,MotionConfig,useMotionValue,useSpring} from 'framer-motion'
import './s.css'
const Scene=lazy(()=>import('./Scene.jsx'))
const URL_='https://superprofile.bio/vp/बीमा-बिज़नेस-blueprint'
const Cta=({children='अभी अपना Blueprint प्राप्त करें →'})=><a className="btn" href={URL_}>{children}</a>
const Fallback=()=><div className="fb"><div>बीमा बिज़नेस<b>BLUEPRINT</b><small>90-DAY WHATSAPP CLIENT SYSTEM</small></div></div>
class Safe extends Component{state={e:false};static getDerivedStateFromError(){return{e:true}}render(){return this.state.e?<Fallback/>:this.props.children}}
const In=({children,className=''})=><motion.div className={className} initial={{opacity:0,y:50,rotateX:14}} whileInView={{opacity:1,y:0,rotateX:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.8}} style={{transformPerspective:900}}>{children}</motion.div>
function Tilt({children,className}){const x=useSpring(useMotionValue(0)),y=useSpring(useMotionValue(0))
 return <In><motion.div className={className} style={{rotateX:x,rotateY:y,transformPerspective:800}} onPointerMove={e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();y.set(((e.clientX-r.left)/r.width-.5)*14);x.set(-((e.clientY-r.top)/r.height-.5)*14)}} onPointerLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.div></In>}
const feats=[['👥','Client Base से ज़्यादा Business','पुराने Clients की ज़रूरत समझकर Life, Health, Motor, Home और Business Insurance के उपयुक्त अवसर पहचानना।'],['⚙️','5 Client Acquisition Engines','Referral, Digital, Local Network, Partnerships और Community से Prospecting System।'],['🤝','Sales & Closing System','45-Minute Meeting Structure, Sales Scripts और 15 Common Objections के जवाब।'],['📱','Digital Client Acquisition','WhatsApp Funnel, Google Business Profile, Facebook, Reels और Lead Generation के तरीके।'],['📅','Renewal & Commission Planning','Renewal Calendar, Client Tracking, Commission Maths और 90-Day Roadmap।']]
const bonus=[['7-Day Quick Start Plan','पहले 7 दिनों का Action Plan'],['Client CRM & Tracking Sheet','Gold, Silver, Bronze Categorization'],['Ready-to-Use Sales Scripts','Call, WhatsApp, Meeting, Referral, Follow-up'],['15 Objections, 15 Answers','Customer Objections के Practical जवाब'],['Festival & Season Message Calendar','Festival, Birthday, Anniversary, Tax-Saving'],['WhatsApp Business Setup Checklist','Profile, Catalog, Labels, Broadcast List'],['Renewal Reminder Calendar','30, 15, 7 और 1 दिन पहले'],['90-Day Business Action Planner','13-Week Plan, Daily 90-Minute Routine'],['Insurance Quick Reference Cards','Persistency, IDV, NCB, Super Top-up, POSP']]
const small=matchMedia('(max-width:819px)').matches,still=matchMedia('(prefers-reduced-motion:reduce)').matches
function App(){return <MotionConfig reducedMotion="user">
 <div className="stage" aria-hidden="true"><Safe><Suspense fallback={<Fallback/>}><Scene small={small} still={still}/></Suspense></Safe></div>
 <main>
 <section className="hero"><In className="copy"><h1>रिश्तेदारों से आगे बढ़ाइए अपना बीमा बिज़नेस!</h1><p>नए Clients, Smart Follow-ups और Renewals के लिए बनाइए अपना 90-Day WhatsApp Business System.</p><div className="price">₹149 ONLY</div><Cta/><small>LIC, Life और General Insurance Agents के लिए Hindi PDF Guide</small></In></section>
 <section id="problem" className="veil"><In><h2>सिर्फ मेहनत नहीं, अब एक व्यवस्थित Business System भी ज़रूरी है।</h2></In>
  <div className="desk">{[['बिखरी Client Files','Organized Client Tracker'],['छूटे Follow-ups','WhatsApp Follow-up System'],['भूली Renewal Dates','Renewal Calendar']].map(([a,b],i)=><motion.div key={a} className="flip" initial={{rotateY:0,rotateZ:(i-1)*7}} whileInView={{rotateY:180,rotateZ:0}} viewport={{once:true,amount:.9}} transition={{delay:.8+i*.3,duration:1}}><div>{a}</div><div>{b}</div></motion.div>)}</div></section>
 <section className="veil"><h2>आप क्या सीखेंगे</h2><div className="grid">{feats.map(([i,h,p])=><Tilt key={h} className="glass"><i>{i}</i><h3>{h}</h3><p>{p}</p></Tilt>)}</div></section>
 <section className="veil"><h2>9 Practical Bonuses</h2><div className="grid">{bonus.map(([h,p],i)=><Tilt key={h} className="box"><div className={'cube c'+i%3}><b>0{i+1}</b><h3>{h}</h3><p>{p}</p></div></Tilt>)}</div></section>
 <section id="price" className="end"><In><h2>1 Main Blueprint + 9 Bonuses</h2><div className="price">ONLY ₹149</div><Cta>अभी खरीदें →</Cta><small>One-Time Payment | Instant PDF Download</small></In></section>
 <section id="final" className="end"><In><h2>आपके Insurance Business का अगला कदम यहीं से शुरू होता है!</h2><motion.div className="price" initial={{scale:.4,opacity:0}} whileInView={{scale:1,opacity:1}}>₹149</motion.div><Cta>अपना Blueprint प्राप्त करें — ₹149</Cta><small>यह educational guide है; business results की कोई guarantee नहीं है।</small></In></section>
 </main><div className="bar"><b>₹149</b><Cta>अभी खरीदें →</Cta></div></MotionConfig>}
createRoot(document.getElementById('root')).render(<App/>)
