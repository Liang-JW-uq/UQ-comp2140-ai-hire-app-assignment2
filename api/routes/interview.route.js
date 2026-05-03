import express from 'express';

const router = express.Router();
import interviewRepo from "./../repositories/interview.repo.js";


router.route('/')
    .get(interviewRepo.getAll)
router.route('/:id')
    .get(interviewRepo.getById)
router.route('/')
    .put(interviewRepo.update);
router.route('/')
    .post(interviewRepo.insert);
router.route("/submit")
    .post(interviewRepo.submit)


export default router;