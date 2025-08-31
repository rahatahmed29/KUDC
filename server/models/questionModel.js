import { pool } from "../server.js";

export const getAllQuestions = async () => {


        const sql = 'SELECT * FROM Question'
        const [rows] = await pool.query(sql)
        return rows;


}

export const postQuestion = async (req) => {
        const sql = 'INSERT INTO Question (Content) Values(?)'
        const question = req.body.question
        return await pool.query(sql, [question])

}

export const postAnswer = async (req) => {
        // const sql = 'UPDATE INTO Answer (Content,Qsn_ID) Values(?,?)'
        const sql='UPDATE Answer SET Content=? WHERE Qsn_ID=?'
        const {answer,Qsn_ID} = req.body
        const [result] =await pool.query(sql, [answer,Qsn_ID])
return result
}

export const getAnswerByID= async (id) => {


        const sql = 'SELECT * FROM Answer WHERE Qsn_ID=?'
        const [rows] = await pool.query(sql,[id])
        console.log('Row from Answer table',rows)
        return rows[0];

}

export const deleteQsnByID= async (id)=>{
        const sql = 'DELETE FROM Question WHERE Qsn_ID=?'
        await pool.query(sql, [id])

       
}
