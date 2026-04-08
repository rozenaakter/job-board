import mongoose, {Schema} from "mongoose";

const JobSchema = new Schema({
  title: {type: String, required: true},
  company: {type: String, required: true},
  location: String,
  type: {type:String, enum: ['remote', 'onsite','hybrid']},
  salary: String,
  description: String,
  skill: [String],
  postedBy: {type: Schema.Types.ObjectId, ref: "User"},
}, {timestamps: true})

export default mongoose.models.Job || mongoose.model('Job', JobSchema);