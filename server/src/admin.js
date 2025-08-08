// addAdmin.js
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/user.model')

const MONGO_URI = "mongodb://localhost:27017/new_proj"|| process.env.MONGO_URL;


async function createAdmin() {
  await mongoose.connect(MONGO_URI);

  const existing = await User.findOne({ name: 'admin' });
  if (existing) {
    console.log('Admin already exists.');
  } else {
    const hashedPassword = await bcrypt.hash('admin123', 10);

    await User.create({
      name: 'admin',
      email: 'fosocoadmin@gmail.com',
      password: hashedPassword,
      role: 'admin',

    });

    console.log('Admin created successfully.');
  }

  await mongoose.disconnect();
}

createAdmin().catch(console.error);
