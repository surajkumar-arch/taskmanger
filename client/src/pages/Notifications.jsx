
import React,{useEffect,useState} from 'react'; import api from '../services/http';
export default function Notifications(){ const [notes,setNotes]=useState([]);
  useEffect(()=>{ api.get('/notifications').then(r=>setNotes(r.data.notifications)).catch(()=>{}); },[]);
  return (<div><h3>Notifications</h3><div style={{marginTop:12}}>{notes.map(n=>(<div key={n._id} className="card" style={{marginBottom:8}}><strong>{n.title}</strong><div>{n.body}</div></div>))}</div></div>);
}
