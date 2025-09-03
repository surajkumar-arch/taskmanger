
import Project from '../models/Project.js'; import User from '../models/User.js';
export const listProjects = async (req,res)=>{ const projects = await Project.find({ members: req.user.id }).sort({ updatedAt:-1 }); res.json({ projects }); };
export const createProject = async (req,res)=>{ const { name, description, password } = req.body; const p = await Project.create({ name, description, password, members:[req.user.id], createdBy: req.user.id }); res.status(201).json({ project: p }); };
export const getProject = async (req,res)=>{ const p = await Project.findById(req.params.id).populate('members','name email'); if(!p) return res.status(404).json({ message:'Not found' }); res.json({ project: p }); };
export const addMember = async (req,res)=>{ const { email } = req.body; const u = await User.findOne({ email }); if(!u) return res.status(404).json({ message:'User not found' }); const p = await Project.findById(req.params.id); p.members.push(u._id); await p.save(); res.json({ project: p }); };
