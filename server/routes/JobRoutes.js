import express from 'express'
import { getJobById, getJobs } from '../controllers/jobController.js';

const router = express.Router()

// router to get all job data
router.get('/', getJobs)

// route to get a single job by id
router.get('/:id', getJobById)

export default router;
