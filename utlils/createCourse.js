const Course = require('../models/Course');

async function createCourses() {
    try {
        // let courses = await Course.find({});

        const courses = [
            {
                name: "Bachlor Of Technology (B. Tech)",
                branches: ["Computer Science and Engineering (CSE)", "Electrical Engineering (ECE)", "Mechanical Engineering (ME)", "Civil Engineering (CE)", "Computer Science (AI-ML)", "Information Technology (IT)"]
            },
            {
                name: "Master of Business Adminstration (MBA)",
                branches: ["Finance", "Marketing", "Human Resource Management", "Business Analytics", "International Business"]
            },
            {
                name: "Master Of Computer Applicatioin (MCA)",
                branches: ["Software Engineering", "Artificial Intelligence", "Machine Learning", "Cyber Security", "Computer Networking", "Information Technology"]
            },
            {
                name: "Bachelor of Business Adminstration (BBA)",
                branches: ["Finance", "Banking and Insurance", "Communication and Media", "Enterpreneurship", "Logistics and Supply Chain", "Information Technology"]
            },
            {
                name: "Bachelor Of Computer Applicatioin (BCA)",
                branches: ["Software Engineering", "Artificial Intelligence", "Machine Learning", "Cyber Security", "Computer Networking", "Information Technology"]
            }
        ];

        await Course.insertMany(courses);
        console.log("Courses inserted successfully");
    } catch (err) {
        console.error("Error inserting courses:", err);
    }
}
module.exports = createCourses;