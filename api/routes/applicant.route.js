import applicantRepo from './../repositories/applicant.repo.js';
import express from 'express';

const router = express.Router();

router.route('/')
    .get(applicantRepo.getAll);
router.route('/id/:id')
    .get(applicantRepo.getById);

router.route('/')
    .post(applicantRepo.insert);
router.route('/')
    .put(applicantRepo.update);
router.route('/:id')
    .delete(applicantRepo.delete);



export default router;
