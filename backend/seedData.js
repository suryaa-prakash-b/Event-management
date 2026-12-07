const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Event = require('./models/Event');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/college_events');

const createSampleData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Event.deleteMany({});

    // Create Admin User
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = new User({
      name: 'Admin User',
      email: 'admin@college.edu',
      rollNumber: 'ADMIN001',
      password: adminPassword,
      department: 'CSE',
      role: 'admin'
    });
    await admin.save();

    // Create Student Users
    const studentPassword = await bcrypt.hash('student123', 10);
    const students = [
      {
        name: 'John Doe',
        email: 'john@college.edu',
        rollNumber: 'CSE001',
        password: studentPassword,
        department: 'CSE',
        role: 'student'
      },
      {
        name: 'Jane Smith',
        email: 'jane@college.edu',
        rollNumber: 'ECE001',
        password: studentPassword,
        department: 'ECE',
        role: 'student'
      }
    ];

    for (let studentData of students) {
      const student = new User(studentData);
      await student.save();
    }

    // Create 20 Sample Events
    const events = [
      // CSE Department (5 events)
      {
        name: 'AI/ML Hackathon 2024',
        description: '24-hour hackathon focused on AI and Machine Learning solutions',
        type: 'Hackathon',
        department: 'CSE',
        date: new Date('2026-03-15'),
        venue: 'Computer Lab 1',
        totalSeats: 50,
        facultyCoordinator: 'Dr. Smith',
        createdBy: admin._id
      },
      {
        name: 'Web Development Workshop',
        description: 'Learn modern web development with React and Node.js',
        type: 'Workshop',
        department: 'CSE',
        date: new Date('2026-03-20'),
        venue: 'Lab 2',
        totalSeats: 30,
        facultyCoordinator: 'Prof. Johnson',
        createdBy: admin._id
      },
      {
        name: 'CSE Research Paper Presentation',
        description: 'Present your research in Computer Science and Engineering',
        type: 'Paper Presentation',
        department: 'CSE',
        date: new Date('2026-03-25'),
        venue: 'Seminar Hall A',
        totalSeats: 80,
        facultyCoordinator: 'Dr. Brown',
        createdBy: admin._id
      },
      {
        name: 'CSE Tech Fest 2024',
        description: 'Annual technical and cultural festival by CSE department',
        type: 'Cultural Event',
        department: 'CSE',
        date: new Date('2026-04-01'),
        venue: 'Main Auditorium',
        totalSeats: 200,
        facultyCoordinator: 'Prof. Williams',
        createdBy: admin._id
      },
      {
        name: 'Mobile App Development Challenge',
        description: 'Create innovative mobile applications for Android and iOS',
        type: 'Hackathon',
        department: 'CSE',
        date: new Date('2026-04-10'),
        venue: 'Mobile Dev Lab',
        totalSeats: 40,
        facultyCoordinator: 'Dr. Wilson',
        createdBy: admin._id
      },

      // AI&DS Department (3 events)
      {
        name: 'Data Science Hackathon',
        description: 'Analyze big data and create predictive models',
        type: 'Hackathon',
        department: 'AI&DS',
        date: new Date('2026-03-22'),
        venue: 'AI Lab',
        totalSeats: 35,
        facultyCoordinator: 'Dr. Davis',
        createdBy: admin._id
      },
      {
        name: 'Deep Learning Workshop',
        description: 'Hands-on training with neural networks and TensorFlow',
        type: 'Workshop',
        department: 'AI&DS',
        date: new Date('2026-04-05'),
        venue: 'GPU Lab',
        totalSeats: 25,
        facultyCoordinator: 'Prof. Clark',
        createdBy: admin._id
      },
      {
        name: 'AI Research Symposium',
        description: 'Latest research in Artificial Intelligence and Data Science',
        type: 'Paper Presentation',
        department: 'AI&DS',
        date: new Date('2026-04-15'),
        venue: 'AI Conference Hall',
        totalSeats: 70,
        facultyCoordinator: 'Dr. Martinez',
        createdBy: admin._id
      },

      // ECE Department (4 events)
      {
        name: 'IoT Innovation Hackathon',
        description: 'Create smart IoT solutions for real-world problems',
        type: 'Hackathon',
        department: 'ECE',
        date: new Date('2026-03-28'),
        venue: 'Electronics Lab',
        totalSeats: 45,
        facultyCoordinator: 'Dr. Taylor',
        createdBy: admin._id
      },
      {
        name: 'PCB Design Workshop',
        description: 'Learn professional PCB design using industry tools',
        type: 'Workshop',
        department: 'ECE',
        date: new Date('2026-04-08'),
        venue: 'Design Lab',
        totalSeats: 20,
        facultyCoordinator: 'Prof. Scott',
        createdBy: admin._id
      },
      {
        name: 'ECE Research Conference',
        description: 'Electronics and Communication Engineering research papers',
        type: 'Paper Presentation',
        department: 'ECE',
        date: new Date('2026-04-18'),
        venue: 'ECE Auditorium',
        totalSeats: 90,
        facultyCoordinator: 'Dr. Hall',
        createdBy: admin._id
      },
      {
        name: 'ECE Tech Carnival',
        description: 'Technical exhibitions and cultural performances',
        type: 'Cultural Event',
        department: 'ECE',
        date: new Date('2026-04-25'),
        venue: 'ECE Block Courtyard',
        totalSeats: 150,
        facultyCoordinator: 'Prof. King',
        createdBy: admin._id
      },

      // EEE Department (3 events)
      {
        name: 'Smart Grid Hackathon',
        description: 'Develop solutions for intelligent power distribution',
        type: 'Hackathon',
        department: 'EEE',
        date: new Date('2026-04-12'),
        venue: 'Power Systems Lab',
        totalSeats: 30,
        facultyCoordinator: 'Dr. Anderson',
        createdBy: admin._id
      },
      {
        name: 'Solar Panel Installation Workshop',
        description: 'Hands-on solar energy system installation',
        type: 'Workshop',
        department: 'EEE',
        date: new Date('2026-04-20'),
        venue: 'Rooftop Lab',
        totalSeats: 18,
        facultyCoordinator: 'Prof. Roberts',
        createdBy: admin._id
      },
      {
        name: 'Power Systems Research Conference',
        description: 'Latest research in electrical power systems',
        type: 'Paper Presentation',
        department: 'EEE',
        date: new Date('2026-05-05'),
        venue: 'EEE Conference Hall',
        totalSeats: 75,
        facultyCoordinator: 'Dr. Baker',
        createdBy: admin._id
      },

      // MECH Department (3 events)
      {
        name: 'Robotics Design Hackathon',
        description: 'Build and program autonomous robots',
        type: 'Hackathon',
        department: 'MECH',
        date: new Date('2026-04-22'),
        venue: 'Robotics Lab',
        totalSeats: 40,
        facultyCoordinator: 'Dr. Miller',
        createdBy: admin._id
      },
      {
        name: 'CNC Machining Workshop',
        description: 'Computer Numerical Control machining techniques',
        type: 'Workshop',
        department: 'MECH',
        date: new Date('2026-05-08'),
        venue: 'CNC Lab',
        totalSeats: 16,
        facultyCoordinator: 'Prof. Collins',
        createdBy: admin._id
      },
      {
        name: 'MECH Makers Festival',
        description: 'Mechanical projects showcase with cultural events',
        type: 'Cultural Event',
        department: 'MECH',
        date: new Date('2026-05-15'),
        venue: 'Workshop Area',
        totalSeats: 120,
        facultyCoordinator: 'Dr. Evans',
        createdBy: admin._id
      },

      // CIVIL Department (2 events)
      {
        name: 'Smart City Planning Hackathon',
        description: 'Design sustainable urban infrastructure solutions',
        type: 'Hackathon',
        department: 'CIVIL',
        date: new Date('2026-05-10'),
        venue: 'Design Studio',
        totalSeats: 35,
        facultyCoordinator: 'Dr. Martinez',
        createdBy: admin._id
      },
      {
        name: 'AutoCAD for Civil Engineers',
        description: 'Professional drafting and design using AutoCAD',
        type: 'Workshop',
        department: 'CIVIL',
        date: new Date('2026-05-20'),
        venue: 'CAD Lab',
        totalSeats: 20,
        facultyCoordinator: 'Prof. Bailey',
        createdBy: admin._id
      }
    ];

    for (let eventData of events) {
      const event = new Event(eventData);
      await event.save();
    }

    console.log('✅ Sample data created successfully!');
    console.log('📊 Total Events Created:', events.length);
    console.log('🏢 Departments: CSE (5), AI&DS (3), ECE (4), EEE (3), MECH (3), CIVIL (2)');
    console.log('📝 Event Types: Hackathon (6), Workshop (6), Paper Presentation (4), Cultural Event (4)');
    console.log('');
    console.log('🔑 Login Credentials:');
    console.log('👨💼 Admin: admin@college.edu / admin123');
    console.log('👨🎓 Student: john@college.edu / student123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating sample data:', error);
    process.exit(1);
  }
};

createSampleData();