
import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import dotenv from 'dotenv';
import morgan from 'morgan';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/auth.js';
import projectRoutes from './routes/projects.js';
import taskRoutes from './routes/tasks.js';
import commentRoutes from './routes/comments.js';
import notifRoutes from './routes/notifications.js';
import chatRoutes from './routes/chat.js';
import { attachIO } from './utils/io.js';
import Task from './models/Task.js';
import cron from 'node-cron';
import dayjs from 'dayjs';

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, { cors: { origin: process.env.CLIENT_ORIGIN?.split(',') || ['http://localhost:5173'], credentials: true } });
attachIO(io);

io.on('connection', socket=>{
  socket.on('join:project', ({projectId})=> socket.join('project:'+projectId));
  socket.on('leave:project', ({projectId})=> socket.leave('project:'+projectId));
  socket.on('chat:message', async (msg)=>{
    try{
      const Chat = (await import('./models/ChatMessage.js')).default;
      const created = await Chat.create(msg);
      io.to('project:'+msg.project).emit('chat:message', created);
    }catch(e){ console.error('chat save error', e.message); }
  });
});

mongoose.connect(process.env.MONGODB_URI).then(()=>console.log('Mongo connected')).catch(e=>console.error(e.message));

app.use(helmet());
app.use(morgan('dev'));
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || ['http://localhost:5173'], credentials: true }));
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.get('/api/health', (req,res)=> res.json({ ok:true, time: new Date().toISOString() }));
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/notifications', notifRoutes);
app.use('/api/chat', chatRoutes);

// reminders
cron.schedule('*/10 * * * *', async ()=>{
  try{
    const soon = dayjs().add(1, 'hour').toDate();
    const tasks = await Task.find({ dueAt: { $lte: soon }, completed: false }).limit(10);
    if(tasks.length) io.emit('reminder:soon', { tasks: tasks.map(t=>({ id: t._id, title: t.title })) });
  }catch(e){ console.error(e.message); }
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=> console.log('Server running on', PORT));
