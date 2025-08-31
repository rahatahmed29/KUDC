import { getAllArticles, getArticleDetails } from "../models/articleModel.js"

export const getArticles= async (req,res)=>{
try{
const articles=await getAllArticles()
return res.json(articles)

}catch(err){
    console.log(err)
    res.status(500).json({Message:'Error fetching articles'})
}

}


//get id wise article details
export const getArticle=  async (req, res) => {
    try {
        const row= await getArticleDetails(req)
       console.log(row[0])
        return res.json(row[0])
    } catch (err) {
        console.log(err)
        return res.json({ Message: 'Error fetching data from db' })
    }
}
