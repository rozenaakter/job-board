import mongoose, {Schema} from "mongoose";

const ApplicationShema = new Schema({
  jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
  userId: {  type:Schema.Types.ObjectId , ref: "User", required: true},
  cvUrl: String,
  status: {type: String, enum: ['pending', 'accepted', 'rejected'], default:'pending'},
},{timestamps: true})

export default mongoose.models.Application || mongoose.model('Application', ApplicationShema);