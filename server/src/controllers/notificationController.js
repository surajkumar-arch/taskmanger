
import Notification from '../models/Notification.js';
export const listNotifications = async (req,res)=>{ const notes = await Notification.find({ user: req.user.id }).sort({ createdAt:-1 }).limit(100); res.json({ notifications: notes }); };
export const markRead = async (req,res)=>{ await Notification.updateOne({ _id: req.body.id, user: req.user.id }, { $set: { read:true } }); res.json({ ok:true }); };
