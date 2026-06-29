require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/userModel');
const Role = require('../models/roleModel');

const seedAdmin = async () => {
  try {
    const mongoUri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.xgyce0q.mongodb.net/pos-server?retryWrites=true&w=majority`;
    await mongoose.connect(mongoUri);

    const adminRole = await Role.findOne({ name: 'admin' });
    if (!adminRole) {
      console.log('Admin role not found. Run seedRoles.js first.');
      process.exit(1);
    }

    const existingAdmin = await User.findOne({ email: 'admin@pos.com' });
    if (existingAdmin) {
      console.log('Admin user already exists. Email: admin@pos.com');
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash('admin123', 10);

    const admin = await User.create({
      name: 'Super Admin',
      email: 'admin@pos.com',
      phone: '1234567890',
      password: hashedPassword,
      role: 'admin',
      permissions: adminRole.permissions
    });

    console.log('Admin user created successfully!');
    console.log('Email: admin@pos.com');
    console.log('Password: admin123');
    console.log('Role: admin');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();
