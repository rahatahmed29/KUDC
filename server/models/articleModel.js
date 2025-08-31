import { pool } from "../server.js";
export const getAllArticles= async () => {
    const sql = 'SELECT * FROM Article'

    const [rows] = await pool.query(sql)
    console.log(rows)
    return rows;
}

//Article details by ID
export const getArticleDetails=async(req)=>{

 const ArticleId = req.params.id
        const sql = 'SELECT * FROM Article WHERE Article_ID=?'
        const [row] = await pool.query(sql, [ArticleId])
        return row;


}