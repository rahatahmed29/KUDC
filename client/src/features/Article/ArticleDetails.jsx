import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';

function ArticleDetails() {
  const [data, setData] = useState({});
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/article/${id}`);
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, [id]);

  return (
    <div className='bg-gradient-to-br from-blue-50 to-green-100'>
    <div className="min-h-screen  flex  justify-center px-4 pt-12 pb-5">
      <div className="max-w-4xl bg-white/40 backdrop-blur-md shadow-lg p-8 rounded-2xl w-full">
        <h1 className="text-4xl font-bold text-green-900 mb-4">{data.Title}</h1>
        <p className="text-lg text-gray-800 mb-6 leading-relaxed">{data.Content}</p>
        
      </div>
     
    </div>
           

    </div>

  );
}

export default ArticleDetails
