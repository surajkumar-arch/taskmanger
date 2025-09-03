
import React,{useEffect,useState} from 'react'; import api from '../services/http'; import { Link } from 'react-router-dom'; import { io } from 'socket.io-client';
export default function Tasks(){ const [tasks,setTasks]=useState([]); useEffect(()=>{ api.get('/tasks').then(r=>setTasks(r.data.tasks)).catch(()=>{}); const s = io((import.meta.env.VITE_API_BASE||'http://localhost:5000'), { path:'/socket.io' }); s.on('task:created', d=> setTasks(t=>[d.task,...t])); s.on('task:updated', d=> setTasks(t=> t.map(x=> x._id===d.task._id? d.task:x))); return ()=> s.disconnect(); },[]);
  return (<div><h3>Tasks</h3><div style={{marginTop:12}}>{tasks.map(t=>(<div key={t._id} className="card" style={{marginBottom:8}}><Link to={'/tasks/'+t._id}><strong>{t.title}</strong></Link><div>{t.priority} | {t.status}</div></div>))}</div></div>);
}
