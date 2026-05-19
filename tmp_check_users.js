const mongoose = require('mongoose');
const User = require('./Backend/models/User');
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecoDB';
(async ()=>{
  await mongoose.connect(MONGO_URI);
  const users = await User.find().lean();
  console.log('Users:', users);
  process.exit(0);
})().catch(err=>{console.error(err);process.exit(1);});