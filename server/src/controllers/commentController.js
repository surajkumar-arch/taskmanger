
import Comment from '../models/Comment.js'; import Task from '../models/Task.js'; import { getIO } from '../utils/io.js';
export const listComments = async (req,res)=>{ const comments = await Comment.find({ task: req.params.taskId }).sort({ createdAt:1 }).populate('author','name email'); res.json({ comments }); };
export const createComment = async (req,res)=>{ const { task, body } = req.body; const t = await Task.findById(task); if(!t) return res.status(404).json({ message:'Task not found' }); const c = await Comment.create({ task, author: req.user.id, body }); const pop = await c.populate('author','name email'); getIO()?.to('project:' + (t.project||'')).emit('comment:created', { comment: pop, taskId: task }); res.status(201).json({ comment: pop }); };
