const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: './.env' });
const User = require('./models/User');
const Resource = require('./models/Resource');

const seedData = async () => {
  const dbUri = process.env.MONGODB_URI;
  if (!dbUri) {
    console.error('Error: Could not find MONGODB_URI in ../backend/.env');
    process.exit(1);
  }

  console.log('Connecting to MongoDB Atlas...');
  await mongoose.connect(dbUri);
  console.log('Connected successfully! Seeding academic resources...');

  await User.deleteMany({});
  await Resource.deleteMany({});

  const adminPassword = await bcrypt.hash('Password123!', 10);
  const studentPassword = await bcrypt.hash('Password123!', 10);

  const admin = await User.create({
    name: 'Dr. Ramesh Kulkarni (Admin)',
    email: 'admin@college.edu',
    password: adminPassword,
    role: 'admin',
    department: 'Computer Engineering'
  });

  const student1 = await User.create({
    name: 'Aarav Sharma',
    email: 'student@college.edu',
    password: studentPassword,
    role: 'student',
    semester: 6
  });

  const student2 = await User.create({
    name: 'Sneha Deshmukh',
    email: 'sneha@college.edu',
    password: studentPassword,
    role: 'student',
    semester: 6
  });

  await Resource.create([
    {
      title: 'Operating Systems (OS) - Complete Notes & Process Synchronization',
      description: 'Detailed handwritten notes covering Semaphores, Deadlock Handling, Virtual Memory, and Page Replacement algorithms (SPPU 2019 Course).',
      category: 'Notes',
      subject: 'Operating Systems',
      semester: 5,
      resourceLink: 'https://drive.google.com/sample/os-notes.pdf',
      tags: ['os', 'semaphore', 'deadlock', 'sppu'],
      author: student1._id,
      status: 'approved',
      upvotes: 42,
      downvotes: 2,
      netScore: 40,
      algorithmicScore: 88.5
    },
    {
      title: 'Database Management Systems - Normalization & SQL Lab Manual',
      description: 'Complete SQL queries and PL/SQL procedures with ER diagram case studies for 3rd Year Computer Engineering lab.',
      category: 'Lab Manual',
      subject: 'DBMS',
      semester: 5,
      resourceLink: 'https://github.com/sample/dbms-lab-manual',
      tags: ['dbms', 'sql', 'normalization', 'lab'],
      author: student2._id,
      status: 'approved',
      upvotes: 35,
      downvotes: 1,
      netScore: 34,
      algorithmicScore: 76.2
    },
    {
      title: 'Theory of Computation (TOC) - PYQ Solutions 2022-2024',
      description: 'Step-by-step solutions for DFA/NFA conversion, Pushdown Automata, and Turing Machines from past university exams.',
      category: 'PYQ',
      subject: 'Theory of Computation',
      semester: 5,
      resourceLink: 'https://drive.google.com/sample/toc-pyq-solutions.pdf',
      tags: ['toc', 'automata', 'pyq', 'sppu'],
      author: student1._id,
      status: 'approved',
      upvotes: 61,
      downvotes: 4,
      netScore: 57,
      algorithmicScore: 94.1
    },
    {
      title: 'Computer Networks - Subnetting & Routing Protocols Guide',
      description: 'Comprehensive guide to IPv4 subnetting, OSPF, BGP, and TCP/IP handshake diagrams.',
      category: 'Notes',
      subject: 'Computer Networks',
      semester: 6,
      resourceLink: 'https://drive.google.com/sample/cn-notes.pdf',
      tags: ['cn', 'networks', 'subnetting'],
      author: student2._id,
      status: 'pending',
      upvotes: 0,
      downvotes: 0,
      netScore: 0,
      algorithmicScore: 0
    }
  ]);

  console.log('Sample engineering resources seeded successfully!');
  process.exit();
};

seedData();