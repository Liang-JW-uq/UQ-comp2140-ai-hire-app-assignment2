import analyticsRepo from './../repositories/analytics.repo.js';
import express from 'express';

const router = express.Router();


router.route('/stats')
    .get(analyticsRepo.getAnalysis);
router.route("/applicants")
    .get(analyticsRepo.getApplicantStats)
router.route("/templates")
    .get(analyticsRepo.getTemplateStats)

// router.route('/mock')
//     .get(analyticsRepo.getMockData);


export default router