import express from 'express';

const router = express.Router();
import templateRepo from "./../repositories/template.repo.js";


router.route('/')
    .get(templateRepo.getAll)
router.route('/:id')
    .get(templateRepo.getById)

router.route('/')
    .put(templateRepo.update);
router.route('/')
    .post(templateRepo.insert);
router.route('/:id')
    .delete(templateRepo.delete);

    
export default router;