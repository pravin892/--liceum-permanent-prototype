import { useMemo, useState } from "react";
import Header from "../components/Header.jsx";

const jobs = [
  { id: 1, posted: "Posted 21/9/2026", title: "AI Enginner", level: "Entry", rate: "$4-6/hr", status: "Already Hired", subtitle: "AI-Powered Customer Support Assistant", description: "Developed an AI-powered customer support assistant using Python, NLP, and Large Language Models (LLMs). The system understands user queries and generates relevant responses.", skills: ["Artificial Intelligence", "Product Development"], liked: true },
  { id: 2, posted: "Posted 14/10/2026", title: "AI Engineer", level: "Intermediate", rate: "Fixed budget: $1500", description: "Develop, train, and optimize machine learning and deep learning models. Build AI-powered applications using Python and frameworks such as TensorFlow, PyTorch, or Scikit-learn.", skills: ["Artificial Intelligence", "Product Development"], liked: false },
  { id: 3, posted: "Posted 18/10/2026", title: "Python Developer", level: "Intermediate", rate: "$20-30/hr", description: "Build scalable Python services, integrate APIs, and maintain backend workflows for a growing product team.", skills: ["Python", "Backend Development"], liked: false },
];

export default function WorkerProjects({ user, onNavigate, onLogout }) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("All Projects");
  const [favorites, setFavorites] = useState(jobs.filter(j => j.liked).map(j => j.id));
  const shown = useMemo(() => jobs.filter(j => (tab !== "Favorites" || favorites.includes(j.id)) && `${j.title} ${j.description} ${j.skills.join(" ")}`.toLowerCase().includes(query.toLowerCase())), [query, tab, favorites]);
  return <div className="app">
    <Header user={user} onNavigate={onNavigate} onLogout={onLogout} />
    <main className="projects worker-projects-page">
      <div className="worker-search-row">
        <div className="search"><span>⌕</span><input placeholder="Search for a job" value={query} onChange={e => setQuery(e.target.value)} /></div>
        <select className="worker-sort" aria-label="Sort projects"><option>Best Match</option><option>Newest</option><option>Budget: High to Low</option></select>
        <button className="worker-filter" onClick={() => alert("Filters coming soon")}>☷ &nbsp;Filters</button>
      </div>
      <div className="tabs"><button className={tab === "All Projects" ? "selected" : ""} onClick={() => setTab("All Projects")}>All Projects</button><button className={tab === "Favorites" ? "selected" : ""} onClick={() => setTab("Favorites")}>Favorites</button></div>
      {shown.length ? shown.map(job => <article className="project worker-job-card" key={job.id}>
        <div className="worker-job-actions"><button title="Not interested" onClick={() => alert("Thanks for your feedback")}>♧</button><button title="Save project" className={favorites.includes(job.id) ? "liked" : ""} onClick={() => setFavorites(old => old.includes(job.id) ? old.filter(id => id !== job.id) : [...old, job.id])}>{favorites.includes(job.id) ? "♥" : "♡"}</button></div>
        <small>{job.posted}</small><h2>{job.title}</h2><div className="meta"><span>▥ &nbsp;{job.level}</span><strong>◆ &nbsp;{job.rate}</strong></div>
        {job.status && <span className="worker-hired-badge">{job.status}</span>}
        {job.subtitle && <h3>{job.subtitle}</h3>}<p className="desc">{job.description}</p><a className="more" onClick={e => e.currentTarget.previousSibling.classList.toggle("full")}>more</a>
        <div className="tags">{job.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
      </article>) : <p className="empty">No projects found.</p>}
    </main><button className="help">?</button>
  </div>;
}
