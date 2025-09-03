
import ChatMessage from '../models/ChatMessage.js';
export const listMessages = async (req,res)=>{ const msgs = await ChatMessage.find({ project: req.params.projectId }).sort({ createdAt:1 }).populate('author','name email'); res.json({ messages: msgs }); };
