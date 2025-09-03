
import React,{useEffect,useState} from 'react'; import api from '../services/http';
export default function Dashboard(){ const [stats,setStats]=useState({projects:0,tasks:0}); useEffect(()=>{ Promise.all([api.get('/projects').catch(()=>({data:{projects:[]}})), api.get('/tasks').catch(()=>({data:{tasks:[]}})) ]).then(([p,t])=> setStats({ projects: p.data.projects.length, tasks: t.data.tasks.length })) },[]);
  return (<div className="grid" style={{gap:12}}><div className="card"><h3>Overview</h3><div style={{display:'flex',gap:12,marginTop:8}}><div className="card"><strong>{stats.projects}</strong><div>Projects</div></div><div className="card"><strong>{stats.tasks}</strong><div>Tasks</div></div></div></div><div className="card"><h3>Quick Actions</h3><div style={{marginTop:8}}><a href="/projects" className="btn">Projects</a> <a href="/tasks" className="btn" style={{marginLeft:8}}>Tasks</a></div></div></div>);
}
