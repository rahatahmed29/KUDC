import express from 'express'
import mysql from 'mysql2/promise'
import bcrypt from 'bcryptjs';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import competitionRoutes from './routes/competitionRoutes.js'
import questionRoutes from './routes/questionRoutes.js'
import articleRoutes from './routes/articleRoutes.js'

dotenv.config();
const app = express()                                

const JWT_SECRET=process.env.JWT_SECRET
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials:true
}));
app.use(cookieParser())

//Routes//
app.use('/competition',competitionRoutes)
app.use('/questions',questionRoutes)
app.use('/article',articleRoutes)

const port = 3000
export const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'admin123',
    database: 'kudc_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0

})
app.get('/', async (req, res) => {
    try {
        const sql = 'SELECT * FROM User'
        const [rows] = await pool.query(sql)
        console.log(rows)
        return res.json(rows)
    } catch (err) {
        console.log('Database Error :', err)
        res.status(500).json({ Message: 'Internal Server Error' })
    }

})
app.get('/events', async (req, res) => {
    try {
        const sql = 'SELECT * FROM Event'
        const [rows] = await pool.query(sql)
        console.log(rows)
        return res.json(rows)
    } catch (err) {
        console.log(err)
        return res.json({ Message: 'Error' })
    }
}
)

app.get('/events/:id', async (req, res) => {
    try {
        const eventId = req.params.id
        const sql = 'SELECT * FROM Event WHERE Event_ID=?'
        const [row] = await pool.query(sql, [eventId])
        return res.json(row[0])
    } catch (err) {
        return res.json({ Message: 'Error fetching data from db' })
    }
})


app.post('/register', async (req, res) => {
    try {
        const sql = 'INSERT INTO User (Email, Phone_No, Name, Address,Discipline, Student_ID,Role,Password) VALUES (?)'
        console.log(req.body)
        const hashedPass=await bcrypt.hash(req.body.password,10)
        const userInfo = [req.body.email, req.body.phone, req.body.name, req.body.address, req.body.discipline, req.body.student_ID, req.body.role || 'user',hashedPass]
        const [result] = await pool.query(sql, [userInfo])
        console.log(result)
        return res.json(result)
    } catch (err) {
        console.log(err)
        return res.json({ Message: 'Can not post in database' })
    }
})

app.post('/events/create', async (req, res) => {
    const sql = 'INSERT INTO Event (Event_Title,S_Description,Description) VALUES(?) '
    const eventInfo = [req.body.Event_Title,req.body.S_Description,req.body.Description]
    try {
        await pool.query(sql, [eventInfo])
        res.json({Message:'Event created successfulluy'})

    } catch (err) {
        console.log(err)
res.json({Message:'Error creating event'})
    }

    



})

app.post('/login',async (req,res)=>{
    const {email,password}=req.body
    console.log('Password:',password)
const sql='SELECT * FROM User WHERE Email=?'
    try{
const [rows]=await pool.query(sql,[email])
    console.log('Query result:', rows); // Debug

if(rows.length===0){
    return res.status(401).json({Message:'Invalid Email or Password'})
}
const user=rows[0]
    console.log('User from DB:', user); // Debug

const isMatch=await bcrypt.compare(password,user.Password)
    console.log('Password match:', isMatch); // Debug

if(!isMatch){
    return res.status(401).json({Message:'Invalid'})
}
const token=jwt.sign({
    id: user.User_ID,
    email:user.Email,
    role: user.Role
},
JWT_SECRET,
{
 expiresIn: '7d'
})

res.cookie('token',token,{
    httpOnly:true,
    secure: false,
    sameSite: 'Lax',
    maxAge:7 * 24 * 60 * 60 * 1000
})
return res.json({Message:'Login Successful',role:user.Role})
    }catch(err){
console.log(err)
return res.status(500).json({Message:'Server Error'})

    }
    
})

app.put('/events/:id', async (req, res) => {
    console.log(req.body)
    const eventId = req.params.id
    const { Event_Title, S_Description, Description } = req.body;
    const sql = 'UPDATE Event SET Event_Title=?, S_Description=?, Description=? WHERE Event_ID=?';


    try {
        await pool.query(sql, [Event_Title, S_Description, Description, eventId]);

        return res.json({ Message: 'Event Updated Successfully' })
    } catch (err) {
        console.log(err)
        return res.json({ Message: 'Update Failed' })
    }
})

app.delete('/events/:id', async (req, res) => {
    const id = req.params.id
    const sql = 'DELETE FROM Event WHERE Event_ID=?'
    try {
        await pool.query(sql, [id])
        return res.json({ Message: 'Event deleted Successfully' })
    } catch (err) {
        return res.json({ Message: 'Error deleting' })
    }
})


app.listen(port, () => {
    console.log('Server is listening')
})