import React from "react";
import { useEffect, useMemo, useState } from "react";
import { Routes, Route, Link, NavLink, useParams, useNavigate } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowUpRight, Menu, X, Instagram, Github, Linkedin, Mail, LockKeyhole, LayoutDashboard, Plus, Pencil, Trash2, LogOut, Eye, Send, Save, Search, Image, Globe, Heart } from "lucide-react";
import { posts as starterPosts } from "./data/posts";

const STORAGE_KEY = "ragunath-journal-posts-v1";
const ADMIN_KEY = "ragunath-journal-admin-demo";
const DEMO_PASSWORD = "journal2026"; // Demo only. Replace with Supabase Auth before public deployment.

function loadPosts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return starterPosts.map((p, i) => ({ ...p, id: p.slug, status: "published", createdAt: Date.now() - i }));
    const existing = JSON.parse(saved);
    // Add newly shipped starter stories without replacing or editing a reader's existing posts.
    const additions = starterPosts
      .filter(starter => !existing.some(post => post.slug === starter.slug))
      .map(starter => ({ ...starter, id: starter.slug, status: "published", createdAt: Date.now() - starterPosts.findIndex(p => p.slug === starter.slug) }));
    return [...existing, ...additions];
  } catch { return starterPosts.map((p) => ({ ...p, id: p.slug, status: "published" })); }
}
function dateLabel(value) {
  if (!value) return "DRAFT";
  const d = new Date(value);
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }).toUpperCase();
}
function readTime(content) {
  const words = (content || []).join(" ").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} MIN READ`;
}
function slugify(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function useJournal() {
  const [posts, setPosts] = useState(loadPosts);
  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(posts)), [posts]);
  return [posts, setPosts];
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header"><div className="header-inner">
    <Link className="wordmark" to="/" onClick={close}>ragunath<span>.</span></Link>
    <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X size={21}/> : <Menu size={21}/>}</button>
    <nav className={`nav-links ${open ? "is-open" : ""}`}>
      <NavLink to="/" onClick={close}>Home</NavLink><a href="/#writing" onClick={close}>Writing</a><a href="/#about" onClick={close}>About</a>
      <a className="nav-contact" href="/#writing" onClick={close}>Read my stories <ArrowUpRight size={14}/></a>
    </nav>
  </div></header>;
}
function Eyebrow({ children }) { return <div className="eyebrow"><span className="eyebrow-dot"/>{children}</div>; }
function PostRow({ post, index }) {
  return <Link to={`/journal/${post.slug}`} className="post-row"><div className="post-number">{String(index+1).padStart(2,"0")}</div>
    <div className="post-copy"><div className="post-meta"><span>{post.category}</span><i/>{post.date}<i/>{post.readTime}</div>
      <h3>{post.title}</h3><p>{post.excerpt}</p><span className="post-read">Read the story <ArrowUpRight size={15}/></span></div>
    <div className="post-image-wrap"><img src={post.image} alt={post.imageAlt || ""} className="post-image" loading="lazy"/></div><ArrowUpRight className="post-arrow" size={20}/>
  </Link>;
}
function Home({ posts }) {
  const published = posts.filter(p => p.status === "published").sort((a,b) => (b.createdAt||0)-(a.createdAt||0));
  return <><main>
    <section className="hero section-shell"><div className="hero-topline"><Eyebrow>A PERSONAL JOURNAL</Eyebrow><span className="hero-location">INDEPENDENTLY WRITTEN · EST. 2026</span></div>
      <div className="hero-content"><h1>From campus<br/>to <em>what comes</em><br/>next<span className="title-period">.</span></h1>
        <div className="hero-aside"><p>Notes from a fresher finding his way after college — job searches, first-city experiences, lessons from interviews and thoughts about starting a career.</p><a href="#writing" className="text-link">Explore the journal <ArrowDown size={15}/></a></div></div>
      <div className="hero-image-frame"><img src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2200&q=90" alt="Morning light over a quiet landscape"/><span className="image-note">A COLLECTION OF MOMENTS, IDEAS & IN-BETWEEN THOUGHTS</span><span className="image-index">01 — {String(published.length).padStart(2,"0")}</span></div>
      <div className="hero-bottom"><span>SCROLL A LITTLE</span><span className="scroll-line"/><span>THERE'S MORE BELOW</span></div>
    </section>
    <section className="intro-section section-shell" id="about"><div className="section-label"><span>01</span> A LITTLE INTRODUCTION</div><div className="intro-grid">
      <h2>Hey, I'm<br/><em>Ragunath.</em></h2><div className="intro-text"><p className="intro-lead">I am Ragunath S, a B.Tech Information Technology graduate learning to find my place in the professional world.</p>
      <p>I grew up in Tenkasi and studied at Kalasalingam University. This website is my personal space to write about life after college, the fresher job search, moving to cities like Bengaluru, Chennai and Hyderabad, workplace experiences and the lessons I pick up along the way. These are my thoughts and experiences, shared in my own words.</p>
      <a href="#writing" className="text-link">Read my experiences <ArrowUpRight size={15}/></a></div></div></section>
    <section className="writing-section section-shell" id="writing"><div className="section-heading"><div><div className="section-label"><span>02</span> THE JOURNAL</div><h2>Recent <em>writing.</em></h2></div><p>Small observations, longer stories<br/>and everything in between.</p></div>
      <div className="post-list">{published.length ? published.map((post,i)=><PostRow key={post.id || post.slug} post={post} index={i}/>) : <p className="empty-state">Your first story is waiting to be written.</p>}</div>
      <div className="archive-note"><span>THAT'S THE LATEST FOR NOW.</span><span>MORE STORIES, WHEN THEY'RE READY.</span></div></section>
    <section className="closing-section section-shell"><Eyebrow>UNTIL NEXT TIME</Eyebrow><h2>Stay curious.<br/><em>Stay a while.</em></h2><p>Thanks for spending a little time here. The internet feels smaller in a good way when we share what matters.</p><a className="round-link" href="/#writing" aria-label="Read the journal"><ArrowUpRight size={19}/></a></section>
  </main><Footer/></>;
}
function JournalArticle({ posts }) {
  const { slug } = useParams(); const post = posts.find(p => p.slug === slug && p.status === "published");
  const likeKey = `ragunath-journal-like-${slug}`;
  const [liked, setLiked] = useState(() => localStorage.getItem(likeKey) === "yes");
  useEffect(() => { setLiked(localStorage.getItem(likeKey) === "yes"); }, [likeKey]);
  function toggleLike() { const next = !liked; setLiked(next); if (next) localStorage.setItem(likeKey, "yes"); else localStorage.removeItem(likeKey); }
  if (!post) return <main className="not-found section-shell"><h1>That page wandered off.</h1><Link className="text-link" to="/">Back to the journal <ArrowLeft size={15}/></Link></main>;
  return <><main className="article-page section-shell"><Link to="/" className="back-link"><ArrowLeft size={15}/> Back to journal</Link>
    <div className="article-heading"><div className="post-meta"><span>{post.category}</span><i/>{post.date}<i/>{post.readTime}</div><h1>{post.title}</h1><p>{post.excerpt}</p></div>
    {post.image && <div className="article-cover"><img src={post.image} alt={post.imageAlt || ""}/></div>}
    <article className="article-body">{post.sections ? post.sections.map((section,i)=><section className="article-section" key={i}><h2>{section.heading}</h2>{section.paragraphs.map((p,j)=><p key={j}>{p}</p>)}</section>) : (post.content || []).map((p,i)=><p key={i}>{p}</p>)}<div className="article-end"><button className={`like-story ${liked ? "is-liked" : ""}`} onClick={toggleLike} aria-pressed={liked}><Heart size={16} fill={liked ? "currentColor" : "none"}/>{liked ? "YOU LIKED THIS STORY" : "LIKE THIS STORY"}</button><span>THANKS FOR READING</span></div></article>
    <div className="next-story"><span className="section-label">KEEP EXPLORING</span><Link to="/" className="text-link">Back to all writing <ArrowUpRight size={15}/></Link></div></main><Footer/></>;
}
function Footer() {
  return <footer className="site-footer section-shell"><div className="footer-top"><Link className="wordmark footer-wordmark" to="/">ragunath<span>.</span></Link><p>A fresher’s journey.<br/>Written honestly, shared openly.</p>
    <div className="social-links"><a href="mailto:ragunathsuresh2004@gmail.com" aria-label="Email Ragunath"><Mail size={17}/></a><a href="https://github.com/Ragunathapoorva" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://www.linkedin.com/in/ragunath-suresh-8b586b268/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a></div></div>
    <div className="footer-contact"><a href="mailto:ragunathsuresh2004@gmail.com">ragunathsuresh2004@gmail.com</a><span> · </span><a href="https://github.com/Ragunathapoorva" target="_blank" rel="noreferrer">GitHub</a><span> · </span><a href="https://www.linkedin.com/in/ragunath-suresh-8b586b268/" target="_blank" rel="noreferrer">LinkedIn</a></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} RAGUNATH</span><span>CREATED BY RAGUU & CAFFEINE.</span><a href="#top">BACK TO TOP ↑</a></div></footer>;
}
function AdminLogin() {
  const [password,setPassword] = useState(""); const [error,setError] = useState(""); const navigate = useNavigate();
  function submit(e) { e.preventDefault(); if(password === DEMO_PASSWORD) { sessionStorage.setItem(ADMIN_KEY,"yes"); navigate("/admin"); } else setError("That password doesn't match. Try again."); }
  return <main className="admin-wrap"><div className="admin-login panel"><div className="admin-mark"><LockKeyhole size={22}/></div><p className="admin-kicker">PRIVATE SPACE</p><h1>Welcome <em>back.</em></h1><p className="admin-muted">Sign in to manage your journal.</p>
    <form onSubmit={submit}><label htmlFor="password">Admin password</label><input id="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required/>{error && <p className="form-error">{error}</p>}<button className="admin-primary" type="submit">Enter dashboard <ArrowUpRight size={16}/></button></form>
    <Link to="/" className="admin-back"><ArrowLeft size={14}/> Back to website</Link><p className="demo-hint">Local demo password: <b>journal2026</b></p></div></main>;
}
function Editor({ initial, onSave, onCancel }) {
  const [form,setForm] = useState(initial || {title:"",category:"PERSONAL NOTES",excerpt:"",image:"",imageAlt:"",contentText:"",status:"draft"});
  const update = (key,value) => setForm(f=>({...f,[key]:value}));
  function submit(e) { e.preventDefault(); const slug=slugify(form.title); if(!slug) return; onSave({...form,slug,date:dateLabel(new Date()),readTime:readTime(form.contentText.split(/\n\n+/)),content:form.contentText.split(/\n\n+/).map(s=>s.trim()).filter(Boolean),imageAlt:form.imageAlt || form.title}); }
  return <form className="editor-form" onSubmit={submit}>
    <div className="editor-grid"><div className="editor-main">
      <label>Story title<input value={form.title} onChange={e=>update("title",e.target.value)} placeholder="Give your story a title" required/></label>
      <label>Short introduction<textarea rows="3" value={form.excerpt} onChange={e=>update("excerpt",e.target.value)} placeholder="A short description readers will see..." required/></label>
      <label>Your story<textarea className="story-input" rows="14" value={form.contentText} onChange={e=>update("contentText",e.target.value)} placeholder={"Write your story here...\n\nLeave a blank line between paragraphs."} required/></label>
    </div><aside className="editor-side">
      <label>Category<select value={form.category} onChange={e=>update("category",e.target.value)}>{["PERSONAL NOTES","MY JOURNEY","TECHNOLOGY","LEARNING","CAREER & EXPERIENCES","EVERYDAY LIFE","TRAVEL","ARTIFICIAL INTELLIGENCE"].map(c=><option key={c}>{c}</option>)}</select></label>
      <label>Cover image URL<input value={form.image} onChange={e=>update("image",e.target.value)} placeholder="https://..."/></label>
      <label>Image description<input value={form.imageAlt} onChange={e=>update("imageAlt",e.target.value)} placeholder="Describe the cover image"/></label>
      {form.image && <img className="editor-preview" src={form.image} alt="Cover preview" onError={e=>e.currentTarget.style.display="none"}/>}
      <label>Visibility<select value={form.status} onChange={e=>update("status",e.target.value)}><option value="draft">Save as draft</option><option value="published">Publish now</option></select></label>
      <p className="editor-tip">Your paragraphs will appear in the article in the same order you write them.</p>
    </aside></div><div className="editor-actions"><button type="button" className="admin-secondary" onClick={onCancel}>Cancel</button><button type="submit" className="admin-primary"><Save size={15}/> Save story</button></div>
  </form>;
}
function AdminDashboard({ posts,setPosts }) {
  const [editing,setEditing] = useState(null); const [creating,setCreating] = useState(false); const [query,setQuery] = useState(""); const navigate=useNavigate();
  const visible = useMemo(()=>posts.filter(p=>(p.title+" "+p.category).toLowerCase().includes(query.toLowerCase())),[posts,query]);
  function save(data) {
    const existing = editing && editing.id;
    const item={...data,id:existing || `${data.slug}-${Date.now()}`,createdAt: existing ? (posts.find(p=>p.id===existing)?.createdAt || Date.now()) : Date.now()};
    setPosts(old=> existing ? old.map(p=>p.id===existing?item:p) : [item,...old]); setEditing(null); setCreating(false);
  }
  function remove(id) { if(window.confirm("Delete this story permanently from this browser?")) setPosts(old=>old.filter(p=>p.id!==id)); }
  function logout() { sessionStorage.removeItem(ADMIN_KEY); navigate("/admin/login"); }
  if(creating || editing) return <main className="admin-wrap"><div className="admin-container"><div className="admin-top"><div><p className="admin-kicker">THE EDITOR</p><h1>{editing?"Edit your story":"Write a new story."}</h1></div><button className="admin-secondary" onClick={()=>{setEditing(null);setCreating(false)}}>Close editor</button></div><Editor key={editing?.id || "new"} initial={editing ? {...editing,contentText:(editing.content||[]).join("\n\n")} : undefined} onSave={save} onCancel={()=>{setEditing(null);setCreating(false)}}/></div></main>;
  return <main className="admin-wrap"><div className="admin-container"><div className="admin-top"><div><p className="admin-kicker">YOUR PRIVATE WORKSPACE</p><h1>Good to see you, <em>Ragunath.</em></h1><p className="admin-muted">A quiet place to shape your thoughts into stories.</p></div><button className="admin-secondary" onClick={logout}><LogOut size={15}/> Log out</button></div>
    <div className="admin-stats"><div className="admin-stat"><span>TOTAL STORIES</span><b>{posts.length}</b></div><div className="admin-stat"><span>PUBLISHED</span><b>{posts.filter(p=>p.status==="published").length}</b></div><div className="admin-stat"><span>DRAFTS</span><b>{posts.filter(p=>p.status!=="published").length}</b></div></div>
    <div className="admin-list-head"><div><p className="admin-kicker">THE JOURNAL</p><h2>Your stories</h2></div><button className="admin-primary" onClick={()=>setCreating(true)}><Plus size={16}/> New story</button></div>
    <div className="admin-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search your stories..."/></div>
    <div className="admin-table">{visible.map(p=><div className="admin-post" key={p.id || p.slug}><div className="admin-post-thumb">{p.image?<img src={p.image} alt=""/>:<Image size={20}/>}</div><div className="admin-post-info"><b>{p.title}</b><span>{p.category} · {p.date || "DRAFT"}</span></div><span className={`status-pill ${p.status==="published"?"is-published":""}`}>{p.status==="published"?"Published":"Draft"}</span><div className="admin-post-actions">{p.status==="published"&&<Link to={`/journal/${p.slug}`} title="View story"><Eye size={16}/></Link>}<button onClick={()=>setEditing(p)} title="Edit story"><Pencil size={16}/></button><button onClick={()=>remove(p.id || p.slug)} title="Delete story"><Trash2 size={16}/></button></div></div>)}
      {!visible.length && <p className="empty-state">No stories match that search.</p>}</div>
    <div className="admin-footnote"><Globe size={15}/> Changes are saved in this browser only. Connect Supabase before deploying publicly.</div>
    <Link to="/" className="admin-back"><ArrowLeft size={14}/> View public website</Link>
  </div></main>;
}
function AdminGate({posts,setPosts}) { return sessionStorage.getItem(ADMIN_KEY)==="yes" ? <AdminDashboard posts={posts} setPosts={setPosts}/> : <AdminLogin/>; }
export default function App() {
  const [posts,setPosts] = useJournal();
  return <div className="app-shell" id="top"><div className="grain" aria-hidden="true"/><Header/>
    <Routes><Route path="/" element={<Home posts={posts}/>}/><Route path="/journal/:slug" element={<JournalArticle posts={posts}/>}/><Route path="/admin/login" element={<AdminLogin/>}/><Route path="/admin" element={<AdminGate posts={posts} setPosts={setPosts}/>}/></Routes>
  </div>;
}
