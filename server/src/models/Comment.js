
import mongoose from 'mongoose';
const schema = new mongoose.Schema({ task:{ type: mongoose.Schema.Types.ObjectId, ref:'Task' }, author:{ type: mongoose.Schema.Types.ObjectId, ref:'User' }, body:String }, { timestamps:true });
export default mongoose.model('Comment', schema);
