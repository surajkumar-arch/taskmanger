
import React,{useState} from 'react'; import api from '../services/http';
export default function Forgot(){ const [email,setEmail]=useState(''); const [info,setInfo]=useState(null);
  const submit=async e=>{ e.preventDefault(); try{ const r = await api.post('/auth/forgot',{ email }); setInfo(r.data); }catch(e){ setInfo({ error:true }); } };
  return (<div className="card" style={{maxWidth:520,margin:'40px auto'}}><h3>Forgot password</h3>{info && <div style={{marginBottom:8}}>Reset token: <code>{info.resetToken}</code></div>}<form onSubmit={submit} style={{display:'grid',gap:8}}><input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" /><button className="btn" type="submit">Generate reset token (demo)</button></form></div>);
}
