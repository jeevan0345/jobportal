import express from 'express';
import { Application } from '../models/Application.js';
import { Job } from '../models/Job.js';
import { protect, employerOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   POST /api/applications
// @desc    Apply for a job
router.post('/', protect, async (req, res) => {
  try {
    const { jobId, name, email, phone, coverLetter } = req.body;

    if (!jobId || !name || !email || !phone) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user already applied
    const existing = await Application.findOne({ job: jobId, applicant: req.user._id });
    if (existing) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      name,
      email,
      phone,
      coverLetter: coverLetter || '',
    });

    res.status(201).json({
      message: 'Application submitted successfully',
      application,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error submitting application' });
  }
});

// @route   GET /api/applications/my
// @desc    Get applications submitted by logged-in user
router.get('/my', protect, async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate('job')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching applications' });
  }
});

// @route   GET /api/applications/job/:jobId
// @desc    Get all applications for a specific job (Employer only)
router.get('/job/:jobId', protect, employerOnly, async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.postedBy && job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view applicants for this job' });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate('applicant', 'name email')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching applicants' });
  }
});

// @route   PATCH /api/applications/:id/status
// @desc    Update application status (Employer only)
router.patch('/:id/status', protect, employerOnly, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Pending', 'Reviewed', 'Accepted', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const application = await Application.findById(req.params.id).populate('job');
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (application.job.postedBy && application.job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this application' });
    }

    application.status = status;
    await application.save();

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error updating status' });
  }
});

export default router;
