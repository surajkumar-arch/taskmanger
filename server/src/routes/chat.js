
import express from 'express'; import requireAuth from '../middlewares/auth.js'; import { listMessages } from '../controllers/chatController.js'; const r = express.Router(); r.use(requireAuth); r.get('/:projectId/messages', listMessages); export default r;
