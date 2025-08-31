import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function EventDetails() {
  const [data, setData] = useState({});
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/events/${id}`);
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, [id]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-green-50 px-4 py-10 flex justify-center">
      <div className="max-w-4xl bg-white backdrop-blur-xl shadow-xl p-8 rounded-2xl">
        {data.Img && (
          <img
            src={data.Img}
            alt={data.Event_Title}
            className="w-full h-64 object-cover rounded-xl mb-6 shadow-lg"
          />
        )}
        <h1 className="text-4xl font-bold text-green-900 mb-4">{data.Event_Title}</h1>
        <p className="text-gray-800 text-lg leading-relaxed mb-6">{data.Description}</p>
       
      </div>
    </div>
  );
}

export default EventDetails;
