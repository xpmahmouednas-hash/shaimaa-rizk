"use client";
import {useEffect,useState} from "react";
import {motion} from "framer-motion";
import {Instagram,Facebook,Youtube,Music2,Send,MessageCircle,Linkedin,Camera,Heart,Sparkles,ArrowUpRight} from "lucide-react";
import {supabaseBrowser} from "@/lib/supabase";
type Profile={full_name:string;headline:string|null;bio:string|null;avatar_url:string|null;cover_url:string|null};
type Social={id:string;platform:string;label:string;url:string;is_visible:boolean};
const icons:Record<string,any>={instagram:Instagram,facebook:Facebook,youtube:Youtube,tiktok:Music2,telegram:Send,whatsapp:MessageCircle,linkedin:Linkedin,snapchat:Camera};
const fallback:Profile={full_name:"Shaimaa Rizk",headline:"A little space for my world",bio:"Welcome to my personal space. Here you can discover a little about me, my interests, and the places where we can connect.",avatar_url:null,cover_url:null};
export default function Home(){
 const [profile,setProfile]=useState<Profile>(fallback);const [socials,setSocials]=useState<Social[]>([]);const [loading,setLoading]=useState(true);
 useEffect(()=>{(async()=>{try{const db=supabaseBrowser();const [{data:p},{data:s}]=await Promise.all([db.from("profile").select("full_name,headline,bio,avatar_url,cover_url").eq("id",1).maybeSingle(),db.from("social_links").select("id,platform,label,url,is_visible").eq("is_visible",true).order("sort_order")]);if(p)setProfile({...fallback,...p});if(s)setSocials(s as Social[])}catch(e){console.info("Showing preview content.",e)}finally{setLoading(false)}})()},[]);
 return <main><nav className="topbar"><a className="brand" href="#">SR<span>.</span></a><a className="navlink" href="#about">About</a><a className="navlink" href="#connect">Connect</a></nav>
 <section className="hero"><div className="cover" style={profile.cover_url?{backgroundImage:`linear-gradient(90deg,#5d263b55,#5d263b11),url(${profile.cover_url})`}:{}}><div className="cover-shine"/><span className="cover-tag"><Sparkles size={14}/> PERSONAL JOURNAL</span></div>
 <motion.div className="profile-wrap" initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.8}}><div className="avatar">{profile.avatar_url?<img src={profile.avatar_url} alt="Shaimaa Rizk"/>:<span>SR</span>}</div><div className="intro"><span className="eyebrow">A WARM WELCOME</span><h1>{profile.full_name}</h1><p className="headline">{profile.headline||fallback.headline}</p></div></motion.div></section>
 <section id="about" className="content"><motion.article className="about-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><div className="section-kicker"><Heart size={15}/> A LITTLE ABOUT ME</div><h2>My story, <em>my way.</em></h2><p>{profile.bio||fallback.bio}</p></motion.article>
 <section id="connect" className="social-section"><div className="section-kicker"><Sparkles size={15}/> LET’S CONNECT</div><h2>Find me <em>around.</em></h2>{socials.length?<div className="social-grid">{socials.map(s=>{const Icon=icons[s.platform.toLowerCase()]||ArrowUpRight;return <a className="social-card" key={s.id} href={s.url} target="_blank" rel="noopener noreferrer"><span className="social-icon"><Icon size={21}/></span><span><b>{s.label||s.platform}</b><small>Visit profile</small></span><ArrowUpRight className="arrow" size={17}/></a>})}</div>:<p className="empty">Social profiles will appear here soon.</p>}</section>
 <footer><span>Made with <Heart size={13} fill="currentColor"/> for Shaimaa</span><span>© {new Date().getFullYear()} Shaimaa Rizk</span></footer></section>{loading&&<div className="loading">Preparing your space…</div>}</main>
}
