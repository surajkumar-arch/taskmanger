
import mongoose from 'mongoose';
const schema = new mongoose.Schema({ project:{ type: mongoose.Schema.Types.ObjectId, ref:'Project' }, author:{ type: mongoose.Schema.Types.ObjectId, ref:'User' }, body:String }, { timestamps:true });
export default mongoose.model('ChatMessage', schema);
