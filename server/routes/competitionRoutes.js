import express from 'express'
import { getCompetition, getCompetitions, postCompetition, updateCompetition,deleteCompetition } from '../controllers/competitionController.js';
const router=express.Router();

router.get('/', getCompetitions)
router.get('/:id',getCompetition)
router.put('/:id',updateCompetition)
router.delete('/:id',deleteCompetition)
router.post('/create',postCompetition)
export default router;