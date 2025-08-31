import { deleteQsnByID, getAllQuestions, getAnswerByID, postAnswer, postQuestion } from "../models/questionModel.js"
//get questions
export const getQuestions = async (req, res) => {
    try {
        const questions = await getAllQuestions()
        console.log(questions)
        return res.json(questions)

    } catch (err) {
        console.log(err)
        res.status(500).json({ Message: 'Error fetching competitions' })
    }
}

//submit qsn

export const submitQuestion = async (req, res) => {

    try {
        await postQuestion(req)
        res.json({ Message: 'Question added successfulluy' })

    } catch (err) {
        console.log(err)
        res.json({ Message: 'Error adding question' })
    }

}

//Answer  submission from dashoard
export const submitAnswer = async (req, res) => {

    try {
        await postAnswer(req)
        res.json({ Message: 'Answer added successfulluy' })

    } catch (err) {
        console.log('Answer error:',err)
        res.json({ Message: 'Error adding answer' })
    }

}

//Fetching answer of specific question
export const getAnswer = async (req, res) => {
    try {
        const id=req.params.id
        const answer = await getAnswerByID(id)
        console.log(answer)
        return res.json(answer)

    } catch (err) {
        console.log('Error in server on fetching answer by specific id',err)
        res.status(500).json({ Message: 'Error fetching answer of specific id' })
    }
}

export const deleteQuestion=async(req,res)=>{


const id = req.params.id
    
    try {
        await deleteQsnByID(id)
        return res.json({ Message: 'Question deleted Successfully' })
    } catch (err) {
        return res.json({ Message: 'Error deleting' })
    }

}