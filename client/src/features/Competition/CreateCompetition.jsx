import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Navbar from '../../layouts/Navbar';

function CreateCompetition() {
   const [competition, setCompetition] = useState({
    Title: '',
    Short_Description: '',
    Description: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setCompetition({ ...competition, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/competition/create', competition);
      console.log(res.data);
      navigate('/dashboard');
    } catch (err) {
      console.log(err);
    }
  };
  const handleDelete = async (e) => {
    try {
      e.preventDefault();
      await axios.delete(`http://localhost:3000/competition/${id}`);
      navigate('/dashboard');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="max-w-3xl mx-auto p-6 mt-10 bg-white shadow-xl rounded-2xl">
        <h2 className="text-3xl font-bold mb-8 text-center text-green-800">Create New Competition</h2>

        <form onSubmit={handleCreate} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-lg font-semibold mb-1 text-gray-700">Competition Title</label>
            <input
              type="text"
              name="Title"
              onChange={handleChange}
              value={competition.Title}
              placeholder="Enter competition title"
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-lg font-semibold mb-1 text-gray-700">Short Description</label>
            <textarea
              name="Short_Description"
              onChange={handleChange}
              value={competition.Short_Description}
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
              value={competition.Description}
              placeholder="Write the full event details here..."
              className="w-full border rounded-xl px-4 py-3 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-between">
            <div>
                <button
              type="submit"
              className="bg-green-700 text-white px-8 py-3 rounded-xl hover:bg-green-800 transition duration-300 font-semibold shadow-md"
            >
              Create 
            </button>
            </div>
           
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateCompetition
