
import express from 'express'; import { register, login, me, google, forgot, reset } from '../controllers/authController.js'; import requireAuth from '../middlewares/auth.js'; const r=express.Router();
r.post('/register', register); r.post('/login', login); r.post('/google', google); r.post('/forgot', forgot); r.post('/reset', reset); r.get('/me', requireAuth, me); export default r;
