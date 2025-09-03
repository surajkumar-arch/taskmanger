
import express from 'express'; import requireAuth from '../middlewares/auth.js'; import { listComments, createComment } from '../controllers/commentController.js'; const r=express.Router(); r.use(requireAuth); r.get('/task/:taskId', listComments); r.post('/', createComment); export default r;
