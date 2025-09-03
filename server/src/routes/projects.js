
import express from 'express'; import requireAuth from '../middlewares/auth.js'; import { listProjects, createProject, getProject, addMember } from '../controllers/projectController.js'; const r=express.Router(); r.use(requireAuth); r.get('/', listProjects); r.post('/', createProject); r.get('/:id', getProject); r.post('/:id/members', addMember); export default r;
