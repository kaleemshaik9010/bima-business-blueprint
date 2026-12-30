import {useRef,useMemo,useEffect,useState} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Float,Sparkles,ContactShadows,Environment,Lightformer,RoundedBox} from '@react-three/drei'
import {CanvasTexture,SRGBColorSpace,MathUtils} from 'three'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const G='#d6b36a',F="'Noto Sans Devanagari',Inter,sans-serif"
function useTex(lines,bg='#0b1f38',fg=G,w=512,h=720){
 const [ready,set]=useState(0)
 useEffect(()=>{Promise.all([document.fonts.load("800 40px 'Noto Sans Devanagari'",'बीमा'),document.fonts.load('800 40px Inter')]).finally(()=>set(1))},[])
 return useMemo(()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d')
  x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle=G;x.lineWidth=6;x.strokeRect(20,20,w-40,h-40);x.textAlign='center';x.textBaseline='middle';x.fillStyle=fg
  lines.forEach(([t,s,y])=>{x.font=`800 ${s}px ${F}`;x.fillText(t,w/2,y*h,w-70)})
  const tx=new CanvasTexture(c);tx.colorSpace=SRGBColorSpace;tx.anisotropy=8;return tx},[ready])
}
function Slab({size,tex,color='#0b1f38',...p}){return <group {...p}>
 <RoundedBox args={size} radius={.03}><meshStandardMaterial color={color} metalness={.4} roughness={.4}/></RoundedBox>
 <mesh position-z={size[2]/2+.003}><planeGeometry args={[size[0]*.92,size[1]*.94]}/><meshStandardMaterial map={tex} roughness={.45}/></mesh></group>}
function Book(){
 const t=useTex([['बीमा बिज़नेस',62,.24],['BLUEPRINT',80,.39],['90-DAY WHATSAPP',36,.7],['CLIENT SYSTEM',36,.77]])
 const cover=<meshStandardMaterial color="#0b1f38" metalness={.55} roughness={.35}/>
 return <group>
  {[.2,-.2].map(z=><RoundedBox key={z} args={[2.1,3,.08]} radius={.03} position-z={z}>{cover}</RoundedBox>)}
  <RoundedBox args={[.14,3,.48]} radius={.05} position-x={-1.04}>{cover}</RoundedBox>
  <mesh position-x={.01}><boxGeometry args={[1.98,2.88,.32]}/><meshStandardMaterial color="#efe6cf" roughness={.9}/></mesh>
  {Array.from({length:7},(_,i)=><mesh key={i} position={[1.001,0,-.12+i*.04]}><boxGeometry args={[.004,2.87,.006]}/><meshStandardMaterial color="#b9a77c"/></mesh>)}
  <mesh position-z={.244}><planeGeometry args={[1.96,2.86]}/><meshStandardMaterial map={t} metalness={.35} roughness={.35}/></mesh></group>
}
function Props(){
 const phone=useTex([['WhatsApp Business',44,.12],['नमस्ते! Policy renewal',36,.36],['7 दिन बाकी है',36,.44],['✓✓ Follow-up sent',36,.66]],'#0d3b33','#fff')
 const dash=useTex([['Client Tracker',56,.14],['Gold ▮▮▮▮▮',46,.4],['Silver ▮▮▮▮',46,.58],['Bronze ▮▮▮',46,.76]],'#f4f6f9','#0b1f38')
 const cal=useTex([['Renewal Calendar',52,.16],['30 · 15 · 7 · 1',64,.5],['दिन पहले Reminder',42,.75]],'#f4f6f9','#0b1f38')
 const scr=useTex([['Sales Scripts',60,.18],['Call',44,.42],['Meeting',44,.58],['Referral',44,.74]],'#efe6cf','#0b1f38')
 return <>{[[phone,[.8,1.6,.1],[-1.9,.7,.3],.35],[dash,[1.3,1,.06],[1.9,1,-.4],-.4],[cal,[1.1,1,.06],[-1.8,-1.1,-.3],.4],[scr,[.9,1.2,.05],[1.8,-.9,.2],-.35]].map(([t,s,p,r],i)=>
  <Float key={i} speed={1.5} floatIntensity={.6}><Slab tex={t} size={s} position={p} rotation-y={r}/></Float>)}</>
}
const names=['Quick Start','CRM Sheet','Sales Scripts','15 Answers','Festival Calendar','WhatsApp Setup','Renewals','90-Day Planner','Quick Cards']
function Bonus({i}){const t=useTex([['BONUS 0'+(i+1),70,.3],[names[i],64,.65]],i%2?'#14335a':'#071426');return <Slab tex={t} size={[.55,.76,.18]} color={G}/>}
function Stage({small,still}){
 const rig=useRef(),book=useRef(),props=useRef(),ring=useRef(),s=useRef({x:small?0:1.7,y:small?1.3:0,k:small?.7:1,props:1,ring:small?0:.6,z:7})
 const {camera,invalidate}=useThree()
 useEffect(()=>{if(still){invalidate();return}
  const ctx=gsap.context(()=>{const to=(id,v)=>gsap.to(s.current,{...v,immediateRender:false,scrollTrigger:{trigger:id,start:'top bottom',end:'top top',scrub:1}})
   to('#problem',{x:small?0:2.6,y:0,k:.55,props:0,ring:0});to('#price',{x:0,y:small?1.2:.9,k:small?.55:.7,ring:1});to('#final',{y:small?1.1:.8,k:small?.7:.85,z:6})})
  return()=>ctx.revert()},[small,still])
 useFrame(({clock,pointer},d)=>{const v=s.current,t=still?0:clock.elapsedTime,l=(a,b)=>MathUtils.damp(a,b,4,d)
  rig.current.position.set(v.x,v.y,0);rig.current.scale.setScalar(v.k)
  book.current.rotation.y=Math.sin(t*.5)*.55-.25;book.current.position.y=Math.sin(t)*.08
  rig.current.rotation.x=l(rig.current.rotation.x,still?0:-pointer.y*.12);rig.current.rotation.y=l(rig.current.rotation.y,still?0:pointer.x*.18)
  props.current.scale.setScalar(Math.max(v.props,.001));props.current.visible=v.props>.02
  ring.current.visible=v.ring>.02;ring.current.children.forEach((c,i)=>{const a=i/9*Math.PI*2+t*.15;c.position.set(Math.cos(a)*2.7,Math.sin(a*2)*.25-.3,Math.sin(a)*1.6);c.scale.setScalar(Math.max(v.ring,.001))})
  camera.position.z=l(camera.position.z,v.z)})
 return <><group ref={rig}><group ref={book}><Book/></group><group ref={props}><Props/></group>
   <group ref={ring}>{names.map((_,i)=><group key={i}><Bonus i={i}/></group>)}</group>
   <ContactShadows position-y={-2} opacity={.6} blur={2.5} scale={9} color="#000" frames={still?1:Infinity}/></group>
  {!still&&<Sparkles count={small?40:120} scale={[12,8,4]} size={2.5} speed={.3} color={G}/>}</>
}
export default function Scene({small,still}){return <Canvas dpr={[1,small?1.5:2]} camera={{position:[0,0,7],fov:42}} frameloop={still?'demand':'always'} eventSource={document.getElementById('root')} eventPrefix="client">
 <ambientLight intensity={.6}/><spotLight position={[4,6,5]} intensity={90} angle={.5} penumbra={1} color="#ffe6b0"/><pointLight position={[-5,-1,3]} intensity={30} color="#4b7bd1"/>
 <Environment resolution={128}><Lightformer intensity={2} position={[0,4,4]} scale={[8,2,1]} color={G}/><Lightformer intensity={1} position={[-5,0,2]} scale={[2,6,1]}/></Environment>
 <Stage small={small} still={still}/></Canvas>}
