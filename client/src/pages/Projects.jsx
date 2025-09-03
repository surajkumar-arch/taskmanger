
import React,{useEffect,useState} from 'react'; import api from '../services/http'; import { Link } from 'react-router-dom';
export default function Projects(){ const [projects,setProjects]=useState([]); const [name,setName]=useState('New Project'); const [password,setPassword]=useState('');
  useEffect(()=>{ api.get('/projects').then(r=>setProjects(r.data.projects)).catch(()=>{}); },[]);
  const create=async ()=>{ const r=await api.post('/projects',{ name, description:'', password }); setProjects([r.data.project,...projects]); };
  return (<div><div className="card" style={{display:'flex',gap:8,alignItems:'center'}}><input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Project name"/><input className="input" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Project password (optional)"/><button className="btn" onClick={create}>Create</button></div><div style={{marginTop:12,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:12}}>{projects.map(p=>(<div key={p._id} className="card"><h4>{p.name}</h4><div>{p.description}</div><div style={{marginTop:8}}><Link to={'/projects/'+p._id+'/chat'} className="btn">Chat</Link></div></div>))}</div></div>);
}
