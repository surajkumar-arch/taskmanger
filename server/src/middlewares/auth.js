
import jwt from 'jsonwebtoken';
export default function requireAuth(req,res,next){
  const token = req.headers.authorization?.split(' ')[1] || req.cookies?.token;
  if(!token) return res.status(401).json({ message: 'Unauthorized' });
  try{ const data = jwt.verify(token, process.env.JWT_SECRET); req.user = { id: data.id, email: data.email, role: data.role }; next(); }catch(e){ return res.status(401).json({ message: 'Invalid token' }); }
}
