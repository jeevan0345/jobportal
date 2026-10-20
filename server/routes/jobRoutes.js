import express from 'express';
import { Job } from '../models/Job.js';
import { Application } from '../models/Application.js';
import { protect, optionalAuth, employerOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   GET /api/jobs
// @desc    Get all jobs with search and filter
router.get('/', optionalAuth, async (req, res) => {
  try {
    const { search, location, jobType } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (location && location !== 'All') {
      query.location = { $regex: location, $options: 'i' };
    }

    if (jobType && jobType !== 'All') {
      query.jobType = { $regex: jobType, $options: 'i' };
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });

    // If user is authenticated, check which jobs they've applied for
    let userAppliedJobIds = new Set();
    if (req.user) {
      const userApplications = await Application.find({ applicant: req.user._id }).select('job');
      userAppliedJobIds = new Set(userApplications.map((app) => app.job.toString()));
    }

    const formattedJobs = jobs.map((job) => ({
      _id: job._id,
      title: job.title,
      company: job.company,
      location: job.location,
      salary: job.salary,
      description: job.description,
      requirements: job.requirements,
      jobType: job.jobType,
      createdAt: job.createdAt,
      postedBy: job.postedBy,
      hasApplied: userAppliedJobIds.has(job._id.toString()),
    }));

    res.json(formattedJobs);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching jobs' });
  }
});

// @route   GET /api/jobs/my/posted
// @desc    Get all jobs posted by the logged-in employer
router.get('/my/posted', protect, employerOnly, async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id }).sort({ createdAt: -1 });
    
    // Add application counts
    const jobsWithCounts = await Promise.all(
      jobs.map(async (job) => {
        const count = await Application.countDocuments({ job: job._id });
        return {
          ...job.toObject(),
          applicantCount: count,
        };
      })
    );

    res.json(jobsWithCounts);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching employer jobs' });
  }
});

// @route   GET /api/jobs/:id
// @desc    Get single job by ID
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    let hasApplied = false;
    if (req.user) {
      const app = await Application.findOne({ job: job._id, applicant: req.user._id });
      hasApplied = !!app;
    }

    res.json({
      ...job.toObject(),
      hasApplied,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching job details' });
  }
});

// @route   POST /api/jobs
// @desc    Post a new job (Employers only)
router.post('/', protect, employerOnly, async (req, res) => {
  try {
    const { title, company, location, salary, description, requirements, jobType } = req.body;

    if (!title || !company || !location || !salary) {
      return res.status(400).json({ message: 'Please fill in Title, Company, Location, and Salary' });
    }

    // Process requirements if passed as string or array
    let reqList = [];
    if (Array.isArray(requirements)) {
      reqList = requirements;
    } else if (typeof requirements === 'string' && requirements.trim().length > 0) {
      reqList = requirements.split(',').map((r) => r.trim()).filter(Boolean);
    }

    const job = await Job.create({
      title,
      company,
      location,
      salary,
      description: description || 'No description available',
      requirements: reqList,
      jobType: jobType || 'Full-time',
      postedBy: req.user._id,
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error creating job' });
  }
});

// @route   DELETE /api/jobs/:id
// @desc    Delete a job
router.delete('/:id', protect, employerOnly, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.postedBy && job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this job' });
    }

    await Job.findByIdAndDelete(req.params.id);
    await Application.deleteMany({ job: req.params.id });

    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error deleting job' });
  }
});

export default router;
