
import mongoose from 'mongoose'; import bcrypt from 'bcryptjs';
const schema = new mongoose.Schema({ name:String, email:{type:String,unique:true,index:true}, password:String, avatar:String, role:{type:String,default:'user'} }, { timestamps:true });
schema.pre('save', async function(next){ if(!this.isModified('password')) return next(); const s = await bcrypt.genSalt(10); this.password = await bcrypt.hash(this.password, s); next(); });
schema.methods.comparePassword = function(p){ return bcrypt.compare(p, this.password); };
export default mongoose.model('User', schema);
