const bcrypt = require('bcrypt');
const User = require('./models/user');
const seedAdmin = async () => {
    try {
        const existingAdmin = "devisannidhi@gmail.com";
        const existingAdminUser = await User.findOne({ email: existingAdmin });
        if (existingAdminUser) {
            console.log("Admin user already exists");
            return;
        }
        const hashedPassword = await bcrypt.hash("Admin@123", 10);
        const adminUser = new User({
            name: "Admin User",
            email: existingAdmin,
            password: hashedPassword,
            role: "admin"
        });
        await adminUser.save();
        console.log("Admin user created successfully");
    }
    catch (error) {
        console.error("Error creating admin user:", error);
    }
};
module.exports=seedAdmin;