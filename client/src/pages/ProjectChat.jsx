
import React,{useEffect,useState,useRef} from 'react'; import { useParams } from 'react-router-dom'; import api from '../services/http'; import { io } from 'socket.io-client';
export default function ProjectChat(){ const { id } = useParams(); const [msgs,setMsgs]=useState([]); const [text,setText]=useState(''); const sref = useRef(null);
  useEffect(()=>{ api.get('/chat/'+id+'/messages').then(r=>setMsgs(r.data.messages)).catch(()=>{}); const s = io((import.meta.env.VITE_API_BASE||'http://localhost:5000'), { path:'/socket.io' }); sref.current = s; s.emit('join:project', { projectId: id }); s.on('chat:message', m => setMsgs(ms => [...ms, m])); return ()=>{ s.emit('leave:project', { projectId: id }); s.disconnect(); } },[id]);
  const send = ()=>{ if(!text) return; sref.current.emit('chat:message', { project: id, author: localStorage.getItem('tm_user')? JSON.parse(localStorage.getItem('tm_user')).id : null, body: text }); setText(''); };
  return (<div><h3>Chat</h3><div style={{maxHeight:400,overflow:'auto',marginBottom:8}}>{msgs.map(m=>(<div key={m._id} className="card"><strong>{m.author?.name||'Unknown'}</strong><div>{m.body}</div></div>))}</div><div style={{display:'flex',gap:8}}><input className="input" value={text} onChange={e=>setText(e.target.value)} /><button className="btn" onClick={send}>Send</button></div></div>);
}
