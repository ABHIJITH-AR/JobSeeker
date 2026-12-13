/* eslint-disable no-console */
require('dotenv').config();

const connectDB = require('../config/db');
const User = require('../models/User');
const JobSeekerProfile = require('../models/JobSeekerProfile');
const EmployerProfile = require('../models/EmployerProfile');
const Notification = require('../models/Notification');

const WITH_DEMO = process.argv.includes('--with-demo');

async function ensureUser({ name, email, phone, password, role }) {
  const existing = await User.findOne({ email });
  if (existing) {
    if (role && existing.role !== role) {
      existing.role = role;
      await existing.save({ validateBeforeSave: false });
      console.log(`Updated role to ${role}: ${email}`);
    } else {
      console.log(`User already exists: ${email} (${existing.role})`);
    }
    return existing;
  }
  const user = await User.create({ name, email, phone, password, role });
  console.log(`Created ${user.role}: ${email}`);
  return user;
}

async function ensureAdmin() {
  const email = (process.env.ADMIN_EMAIL || 'admin@jobseeker.in').toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe@12345';
  const name = process.env.ADMIN_NAME || 'Site Administrator';
  const phone = process.env.ADMIN_PHONE || '9999999999';

  const existing = await User.findOne({ email });
  if (existing) {
    if (existing.role !== 'admin') {
      existing.role = 'admin';
      existing.isActive = true;
      await existing.save({ validateBeforeSave: false });
      console.log(`Promoted existing user ${email} to admin.`);
    } else {
      console.log(`Admin already exists: ${email}`);
    }
    return existing;
  }

  const admin = await User.create({ name, email, phone, password, role: 'admin', isActive: true });
  console.log('----------------------------------------------------');
  console.log(' Admin account created');
  console.log(` Email:    ${email}`);
  console.log(' Password: (ADMIN_PASSWORD from server/.env)');
  console.log(' Change this password after first login.');
  console.log('----------------------------------------------------');
  return admin;
}

const DEMO_EMPLOYERS = [
  {
    name: 'Rahul Menon',
    email: 'demo.employer@jobseeker.in',
    phone: '9876500001',
    password: 'Demo@12345',
    companyName: 'TechNova Solutions',
    companyEmail: 'careers@technova.example',
    website: 'https://technova.example',
    industry: 'Information Technology',
    companySize: '201-500 employees',
    state: 'Karnataka',
    district: 'Bengaluru Urban',
    city: 'Bengaluru',
    address: 'Outer Ring Road, Bengaluru',
    description:
      'TechNova Solutions builds cloud products and data platforms for enterprises. We are a product-first team focused on engineering excellence and employee growth.',
    isVerified: true,
  },
  {
    name: 'Priya Sharma',
    email: 'hr.bharatinfotech@jobseeker.in',
    phone: '9876500002',
    password: 'Demo@12345',
    companyName: 'Bharat Infotech',
    companyEmail: 'jobs@bharatinfotech.example',
    website: 'https://bharatinfotech.example',
    industry: 'IT Services',
    companySize: '501-1000 employees',
    state: 'Maharashtra',
    district: 'Pune',
    city: 'Pune',
    address: 'Hinjawadi IT Park, Pune',
    description:
      'Bharat Infotech delivers digital transformation, ERP and staffing solutions to clients across India and overseas.',
    isVerified: true,
  },
  {
    name: 'Arjun Nair',
    email: 'talent@keralacare.example',
    phone: '9876500003',
    password: 'Demo@12345',
    companyName: 'KeralaCare Health',
    companyEmail: 'hr@keralacare.example',
    website: 'https://keralacare.example',
    industry: 'Healthcare',
    companySize: '51-200 employees',
    state: 'Kerala',
    district: 'Ernakulam',
    city: 'Kochi',
    address: 'Infopark, Kochi',
    description:
      'KeralaCare Health operates multi-speciality clinics and diagnostic centres across Kerala with a patient-first approach.',
    isVerified: false,
  },
];


async function seedDemo() {
  for (const data of DEMO_EMPLOYERS) {
    const user = await ensureUser({ ...data, role: 'employer' });

    const existingProfile = await EmployerProfile.findOne({ user: user._id });
    if (!existingProfile) {
      await EmployerProfile.create({
        user: user._id,
        companyName: data.companyName,
        companyEmail: data.companyEmail,
        contactNumber: data.phone,
        website: data.website,
        industry: data.industry,
        companySize: data.companySize,
        address: data.address,
        state: data.state,
        district: data.district,
        city: data.city,
        description: data.description,
        isVerified: data.isVerified,
        verifiedAt: data.isVerified ? new Date() : null,
      });
      console.log(`Created employer profile: ${data.companyName}`);
    }
  }

  const seeker = await ensureUser({
    name: 'Demo Job Seeker',
    email: 'demo.seeker@jobseeker.in',
    phone: '9876500010',
    password: 'Demo@12345',
    role: 'jobseeker',
  });

  const seekerProfile = await JobSeekerProfile.findOne({ user: seeker._id });
  if (!seekerProfile) {
    await JobSeekerProfile.create({
      user: seeker._id,
      fullName: 'Demo Job Seeker',
      phone: '9876500010',
      state: 'Kerala',
      district: 'Ernakulam',
      city: 'Kochi',
      address: 'Kakkanad, Kochi',
      education: 'B.E / B.Tech',
      collegeName: 'Cochin University of Science and Technology',
      graduationYear: 2024,
      skills: ['React.js', 'Node.js', 'JavaScript', 'MongoDB', 'SQL'],
      experience: 'Fresher',
      careerObjective:
        'Motivated software engineering graduate looking for a full stack development role where I can contribute to real products and grow quickly.',
    });
    console.log('Created demo job seeker profile (upload a resume to apply).');
  }

  await Notification.create({
    user: seeker._id,
    type: 'system',
    title: 'Welcome to the JobSeeker demo',
    message: 'Your demo account is ready. Upload a resume from the Resume page to apply for private jobs.',
    link: '/dashboard/resume',
  });

  console.log('Demo data seeding complete.');
}

async function main() {
  await connectDB();
  await ensureAdmin();

  if (WITH_DEMO) {
    await seedDemo();
  } else {
    console.log('Skipping demo data. Run "npm run seed:demo" inside server/ to add demo employers and a job seeker.');
  }

  console.log('Seeding finished.');
  process.exit(0);
}

main().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
