
import React,{useState} from 'react'; import api from '../services/http'; import { useNavigate } from 'react-router-dom';
export default function Reset(){ const [token,setToken]=useState(''); const [password,setPassword]=useState(''); const nav = useNavigate();
  const submit=async e=>{ e.preventDefault(); await api.post('/auth/reset',{ token, password }); alert('Reset done'); nav('/login'); };
  return (<div className="card" style={{maxWidth:520,margin:'40px auto'}}><h3>Reset password</h3><form onSubmit={submit} style={{display:'grid',gap:8}}><input className="input" value={token} onChange={e=>setToken(e.target.value)} placeholder="Reset token" /><input className="input" value={password} onChange={e=>setPassword(e.target.value)} placeholder="New password" /><button className="btn" type="submit">Reset</button></form></div>);
}
