
import mongoose from 'mongoose';
const subSchema = new mongoose.Schema({ title:String, completed:{type:Boolean,default:false} });
const schema = new mongoose.Schema({
  title:String, description:String, project:{ type: mongoose.Schema.Types.ObjectId, ref:'Project' },
  status:{type:String,enum:['todo','inprogress','done'],default:'todo'}, priority:{type:String,enum:['low','medium','high'],default:'medium'},
  dueAt:Date, tags:[String], subtasks:[subSchema], assignees:[{type: mongoose.Schema.Types.ObjectId, ref:'User'}],
  attachments:[{ filename:String, url:String }], completed:{type:Boolean,default:false}, createdBy:{type: mongoose.Schema.Types.ObjectId, ref:'User'}, deleted:{type:Boolean,default:false}
},{ timestamps:true });
export default mongoose.model('Task', schema);
