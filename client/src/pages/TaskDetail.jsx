
import React,{useEffect,useState} from 'react'; import api from '../services/http'; import { useParams } from 'react-router-dom';
export default function TaskDetail(){ const { id } = useParams(); const [task,setTask]=useState(null);
  useEffect(()=>{ api.get('/tasks/'+id).then(r=>setTask(r.data.task)).catch(()=>{}); },[id]);
  const upload = async e=>{ const f=e.target.files[0]; const fd = new FormData(); fd.append('files', f); const r = await api.post('/tasks/upload', fd); alert('Uploaded: '+ JSON.stringify(r.data.attachments)); };
  if(!task) return <div className="card">Loading...</div>;
  return (<div className="card"><h3>{task.title}</h3><div>{task.description}</div><div style={{marginTop:8}}><input type="file" onChange={upload} /></div></div>);
}
