import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../layouts/Navbar';

function EventUpdate() {
  const navigate = useNavigate();
  const [event, setEvent] = useState({});
  const { id } = useParams();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/events/${id}`);
        setEvent(res.data);
        console.log(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchEvent();
  }, [id]);

  const handleChange = (e) => {
    setEvent({ ...event, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/events/${id}`, event);
      navigate('/dashboard');
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (e) => {
    try {
      e.preventDefault();
      await axios.delete(`http://localhost:3000/events/${id}`);
      navigate('/dashboard');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-green-100">
      <Navbar />
      <form
        onSubmit={handleUpdate}
        className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl flex flex-col gap-8"
      >
        <h2 className="text-2xl font-bold text-center text-green-800">Update Event</h2>

        <div className="flex flex-col gap-2">
          <label className="text-lg font-semibold">Set Image:</label>
          <input type="file" className="p-2 border rounded-md" />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-lg font-semibold">Edit Title:</label>
          <input
            type="text"
            name="Event_Title"
            value={event.Event_Title || ''}
            onChange={handleChange}
            className="p-2 border border-slate-400 rounded-md focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-lg font-semibold">Edit Short Description:</label>
          <textarea
            name="S_Description"
            value={event.S_Description || ''}
            onChange={handleChange}
            className="p-2 border border-slate-400 rounded-md h-20 focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-lg font-semibold">Edit Description:</label>
          <textarea
            name="Description"
            value={event.Description || ''}
            onChange={handleChange}
            className="p-2 border border-slate-400 rounded-md h-24 focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="flex justify-between mt-4">
       
          <button
            type="submit"
            className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-lg transition-colors duration-300"
          >
            Update
          </button>

          
          <button
            type="submit" onClick={handleDelete}
            className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 rounded-lg transition-colors duration-300"
          >
            Delete
          </button>
        </div>
      </form>
    </div>
  );
}

export default EventUpdate;
