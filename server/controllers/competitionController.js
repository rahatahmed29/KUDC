import { pool } from "../server.js";

import { getAllCompetition, getCompDetails } from "../models/competitionModel.js"


export const getCompetitions= async (req,res)=>{
try{
const competitions=await getAllCompetition()
return res.json(competitions)

}catch(err){
    console.log(err)
    res.status(500).json({Message:'Error fetching competitions'})
}


}

export const getCompetition=  async (req, res) => {
    try {
        const row= await getCompDetails(req)
       console.log(row[0])
        return res.json(row[0])
    } catch (err) {
        console.log(err)
        return res.json({ Message: 'Error fetching data from db' })
    }
}

//Get id wise competition details
export const getCompByID= async (req,res)=>{

 async (req, res) => {
    try {
        const CompID = req.params.id
        const sql = 'SELECT * FROM Competition WHERE Comp_ID=?'
        const [row] = await pool.query(sql, [CompID])
        return res.json(row[0])
    } catch (err) {
        return res.json({ Message: 'Error fetching data from db' })
    }
}
} 
//Update competition
export const updateCompetition= async (req, res) => {
    console.log('Updated',req.body)
    const CompID = req.params.id
    const { Title, Short_Description, Description } = req.body;
    const sql = 'UPDATE Competition SET Title=?, Short_Description=?, Description=? WHERE Comp_ID=?';


    try {
        await pool.query(sql, [Title, Short_Description, Description, CompID]);

        return res.json({ Message: 'Competition Updated Successfully' })
    } catch (err) {
        console.log(err)
        return res.json({ Message: 'Update Failed' })
    }
}

//Post a competition
export const postCompetition=async (req, res) => {
    const sql = 'INSERT INTO Competition (Title,Short_Description,Description) VALUES(?) '
    const competitionInfo = [req.body.Title,req.body.Short_Description,req.body.Description]
    try {
        await pool.query(sql, [competitionInfo])
        res.json({Message:'Competition created successfulluy'})

    } catch (err) {
        console.log(err)
res.json({Message:'Error creating Competition'})
    }
}

//Delete a competition
export const deleteCompetition=async (req, res) => {
    const id = req.params.id
    const sql = 'DELETE FROM Competition WHERE Comp_ID=?'
    try {
        await pool.query(sql, [id])
        return res.json({ Message: 'Competition deleted Successfully' })
    } catch (err) {
        return res.json({ Message: 'Error deleting' })
    }
}