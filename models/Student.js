const studentSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // Link with User

    fatherName: { type: String, required: true },
    aadhar: { type: String, unique: true, required: true },
    dob: { type: Date, required: true },
    age: { type: Number },
    rollNo: { type: String, unique: true, required: true },
    studentImage: { type: String }, // store image path or URL

    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    branch: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
