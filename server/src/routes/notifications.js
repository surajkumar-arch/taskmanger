
import express from 'express'; import requireAuth from '../middlewares/auth.js'; import { listNotifications, markRead } from '../controllers/notificationController.js'; const r = express.Router(); r.use(requireAuth); r.get('/', listNotifications); r.post('/mark-read', markRead); export default r;
