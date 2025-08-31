import React, { useState } from 'react';
import Navbar from '../layouts/Navbar';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreateEvent() {
  const [event, setEvent] = useState({
    Event_Title: '',
    S_Description: '',
    Description: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setEvent({ ...event, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/events/create', event);
      console.log(res.data);
      navigate('/dashboard');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-3xl mx-auto p-6 mt-10 bg-white shadow-xl rounded-2xl">
        <h2 className="text-3xl font-bold mb-8 text-center text-green-800">Create New Event</h2>

        <form onSubmit={handleCreate} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-lg font-semibold mb-1 text-gray-700">Event Title</label>
            <input
              type="text"
              name="Event_Title"
              onChange={handleChange}
              value={event.Event_Title}
              placeholder="Enter event title"
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-lg font-semibold mb-1 text-gray-700">Short Description</label>
            <textarea
              name="S_Description"
              onChange={handleChange}
              value={event.S_Description}
              placeholder="Enter a short summary..."
              className="w-full border rounded-xl px-4 py-3 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          {/* Full Description */}
          <div>
            <label className="block text-lg font-semibold mb-1 text-gray-700">Detailed Description</label>
            <textarea
              name="Description"
              onChange={handleChange}
              value={event.Description}
              placeholder="Write the full event details here..."
              className="w-full border rounded-xl px-4 py-3 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-green-700 text-white px-8 py-3 rounded-xl hover:bg-green-800 transition duration-300 font-semibold shadow-md"
            >
              Create Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateEvent;
