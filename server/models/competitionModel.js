import { pool } from "../server.js";
export const getAllCompetition = async () => {
    const sql = 'SELECT * FROM Competition'

    const [rows] = await pool.query(sql)
    console.log(rows)
    return rows;
}
export const getCompDetails=async(req)=>{

 const compId = req.params.id
        const sql = 'SELECT * FROM Competition WHERE Comp_ID=?'
        const [row] = await pool.query(sql, [compId])
        return row;


}