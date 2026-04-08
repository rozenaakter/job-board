import mongoose, { Schema } from 'mongoose';

const UserSchema = new Schema({
  name: { type: String, required: true},
  email:{ type: String, required: true, unique: true },
  image: String,
  role: {type: String, enum: ['seeker', 'employer'], default: 'seeker'},
  cvUrl:String,
},{timestamps: true})
export default mongoose.models.User || mongoose.model('User', UserSchema)