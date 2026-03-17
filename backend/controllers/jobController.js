const Job = require('../models/Job');

const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: 'open' }).populate('client', 'name profilePicture rating');
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('client', 'name profilePicture rating location')
      .populate('worker', 'name profilePicture rating location');
    
    if (job) {
      res.json(job);
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

const createJob = async (req, res) => {
  try {
    const { title, description, location, budget, category } = req.body;
    
    const job = new Job({
      title,
      description,
      location,
      budget,
      category,
      client: req.user._id
    });

    const createdJob = await job.save();
    res.status(201).json(createdJob);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

const applyForJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (job) {
      if (job.applicants.includes(req.user._id)) {
         return res.status(400).json({ message: 'Already applied' });
      }
      job.applicants.push(req.user._id);
      await job.save();
      res.json({ message: 'Applied successfully' });
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = { getJobs, getJobById, createJob, applyForJob };
