const User = require('../models/User');
const { hashPassword } = require('./bcrypt');
async function makeAdmin() {
    try {
        let existingEmail = await User.findOne({ email: process.env.ADMIN_EMAIL });
        if (!existingEmail) {
            const admin = new User({
                firstName: process.env.ADMIN_FIRST_NAME,
                lastName: process.env.ADMIN_LAST_NAME,
                email: process.env.ADMIN_EMAIL,
                phoneNo: process.env.ADMIN_PHONENO,
                password: await hashPassword(process.env.ADMIN_PASSWORD),
                role: 'admin'
            });
            await admin.save();
            console.log("admin created successfully");
        }

    } catch (error) {
        console.log(error);
    }
}

module.exports = makeAdmin;