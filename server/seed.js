import { User } from './models/User.js';
import { Job } from './models/Job.js';

export const seedDatabase = async () => {
  try {
    const jobCount = await Job.countDocuments();
    if (jobCount > 0) {
      return; // Already seeded
    }

    console.log('[Seed] Seeding initial database records...');

    // Create demo users
    const employer = await User.create({
      name: 'TechRecruiter',
      email: 'employer@jobportal.com',
      password: 'password123',
      role: 'Employer',
    });

    const seeker = await User.create({
      name: 'jeevan',
      email: 'jeevan345@gmail.com',
      password: 'password123',
      role: 'Job Seeker',
    });

    // Create default jobs matching PDF screenshots
    await Job.create([
      {
        title: 'Frontend Developer',
        company: 'TechCorp',
        location: 'Remote',
        salary: '$50000',
        description: 'No description available',
        requirements: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Git'],
        jobType: 'Full-time',
        postedBy: employer._id,
      },
      {
        title: 'Backend Developer',
        company: 'DevSolutions',
        location: 'Onsite',
        salary: '$60000',
        description: 'No description available',
        requirements: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
        jobType: 'Full-time',
        postedBy: employer._id,
      },
      {
        title: 'Full Stack Engineer',
        company: 'CloudScale Inc.',
        location: 'Remote, Bangalore',
        salary: '₹15,00,000',
        description: 'Build high-performance web applications using MERN stack and modern cloud architectures.',
        requirements: ['React', 'Node.js', 'MongoDB', 'Docker', 'AWS'],
        jobType: 'Full-time',
        postedBy: employer._id,
      },
    ]);

    console.log('[Seed] Database seeded successfully with initial jobs and accounts.');
  } catch (error) {
    console.error('[Seed] Error seeding database:', error.message);
  }
};
