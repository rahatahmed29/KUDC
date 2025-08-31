import axios from 'axios'
import React, { useEffect, useState } from 'react'

function AnswerComponent({Qsn_ID}) {
  
    
      const [data,setData]=useState({})
    useEffect(()=>{
        const fetchData=async ()=>{
            try{
           const res= await axios.get(`http://localhost:3000/questions/answer/${Qsn_ID}`)
        
           setData(res.data)

           
        }catch(err){
            console.log('Specific answer error:',err)
        }
    }
    fetchData()
    },[Qsn_ID])
  return (
    <div className='  pl-5 border-b-2 border-gray-300'>
       <p >{data.Content}</p>
      
    </div>
  )
    
  
}

export default AnswerComponent
