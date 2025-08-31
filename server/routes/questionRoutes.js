import express from 'express'
import { deleteQuestion, getAnswer, getQuestions, submitAnswer, submitQuestion } from '../controllers/questionController.js';
const router=express.Router();
router.get('/',getQuestions)
router.post('/submit',submitQuestion)
router.put('/answer',submitAnswer)
router.get('/answer/:id',getAnswer)
router.delete('/delete/:id',deleteQuestion)
export default router;