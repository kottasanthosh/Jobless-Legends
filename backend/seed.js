const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Job = require('./models/Job');
const bcrypt = require('bcryptjs');

dotenv.config();

const seedDatabase = async () => {
  try {
    mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/local-worker-connect');
    console.log('MongoDB connected for seeding...');

    // Clear existing data
    await User.deleteMany();
    await Job.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // 1. Create Mock Clients
    const clients = await User.insertMany([
      { name: 'Amit Desai', email: 'amit@example.com', password: hashedPassword, role: 'client', location: 'Mumbai, MH', rating: 4.8 },
      { name: 'Priya Sharma', email: 'priya@example.com', password: hashedPassword, role: 'client', location: 'Delhi, DL', rating: 5.0 },
      { name: 'Rahul Verma', email: 'rahul@example.com', password: hashedPassword, role: 'client', location: 'Bangalore, KA', rating: 4.5 }
    ]);

    // 2. Create Mock Workers (Focus on Daily Wage)
    const workers = await User.insertMany([
      { name: 'Ramesh Kumar', email: 'ramesh@example.com', password: hashedPassword, role: 'worker', location: 'Mumbai, MH', rating: 4.9, hourlyRate: 800, skills: ['Masonry', 'Heavy Lifting', 'Construction'] },
      { name: 'Suresh Singh', email: 'suresh@example.com', password: hashedPassword, role: 'worker', location: 'Delhi, DL', rating: 4.7, hourlyRate: 600, skills: ['Cleaning', 'Loading/Unloading', 'Helper'] },
      { name: 'Manoj Tiwari', email: 'manoj@example.com', password: hashedPassword, role: 'worker', location: 'Pune, MH', rating: 4.6, hourlyRate: 700, skills: ['Farm Harvesting', 'Agriculture', 'Labour'] },
      { name: 'Kishan Patel', email: 'kishan@example.com', password: hashedPassword, role: 'worker', location: 'Ahmedabad, GJ', rating: 4.8, hourlyRate: 900, skills: ['Factory Helper', 'Packaging', 'Sorting'] },
      { name: 'Abdul Khan', email: 'abdul@example.com', password: hashedPassword, role: 'worker', location: 'Hyderabad, TS', rating: 4.5, hourlyRate: 500, skills: ['Event Setup', 'Tent House Helper', 'Catering Helper'] }
    ]);

    // 3. Create Mock Jobs (Focus on Daily Wage in India)
    await Job.insertMany([
      {
        title: 'Construction Site Helper',
        description: 'Need 2 helpers for mixing cement and carrying bricks at a new residential construction site.',
        location: 'Andheri West, Mumbai, MH',
        budget: 800,
        category: 'Daily Wage',
        client: clients[0]._id,
        status: 'open'
      },
      {
        title: 'Loading and Unloading Goods',
        description: 'Need strong individuals to unload boxes from a truck to the warehouse storage unit.',
        location: 'Okhla Phase 1, Delhi, DL',
        budget: 600,
        category: 'Daily Wage',
        client: clients[1]._id,
        status: 'open'
      },
      {
        title: 'Farm Harvest Worker',
        description: 'Need laborers for full-day sugarcane harvesting in the farm.',
        location: 'Baramati, Pune, MH',
        budget: 500,
        category: 'Daily Wage',
        client: clients[0]._id,
        status: 'open'
      },
      {
        title: 'Event Tent and Chair Setup',
        description: 'Assistance required for setting up chairs, tables, and decorations for a marriage function.',
        location: 'Banjara Hills, Hyderabad, TS',
        budget: 700,
        category: 'Daily Wage',
        client: clients[2]._id,
        status: 'open'
      },
      {
        title: 'Warehouse Packaging Assistant',
        description: 'Need helpers for folding boxes and taping e-commerce packages.',
        location: 'Whitefield, Bangalore, KA',
        budget: 650,
        category: 'Daily Wage',
        client: clients[2]._id,
        status: 'open'
      }
    ]);

    console.log('Database seeded successfully with Indian Daily Wage data!');
    process.exit();
  } catch (error) {
    console.error('Error seeding data: ', error);
    process.exit(1);
  }
};

seedDatabase();
