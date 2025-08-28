const courseSchema = new mongoose.Schema({
    name: { type: String, enum: ["B.Tech", "MBA", "MCA"], required: true },
    branches: [{ type: String, required: true }] // e.g. ["CSE", "ECE", "ME"]
}, { timestamps: true });

module.exports = mongoose.model("Course", courseSchema);
