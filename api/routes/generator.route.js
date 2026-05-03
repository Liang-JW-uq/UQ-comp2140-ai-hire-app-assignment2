import express from 'express';

import generatorRepo from './../repositories/generator.repo.js';

const router = express.Router();

router.route('/generate/questions')
    .post(generatorRepo.generateQuestions);


export default router;
