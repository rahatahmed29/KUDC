import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CompetitionRegForm() {
  const [values, setValues] = useState({
    email: '',
    phone: '',
    name: '',
    address: '',
    institute: '',
    edu:'',
    registerd: ''
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/register', values);
      console.log(res);
      navigate('/');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-green-50 p-4">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white shadow-xl rounded-2xl w-full max-w-2xl p-8 space-y-6"
      >
        <h2 className="text-2xl font-bold text-green-800 text-center mb-4">Register</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-700">Email Address</label>
            <input 
              type="email" 
              onChange={(e) => setValues({ ...values, email: e.target.value })} 
              className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required 
            />
          </div>


         

          <div>
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input 
              type="text" 
              onChange={(e) => setValues({ ...values, name: e.target.value })} 
              className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required 
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Phone Number</label>
            <input 
              type="tel" 
              onChange={(e) => setValues({ ...values, phone: e.target.value })} 
              className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required 
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Address</label>
            <input 
              type="text" 
              onChange={(e) => setValues({ ...values, address: e.target.value })} 
              className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required 
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Institute</label>
            <input 
              type="text" 
              onChange={(e) => setValues({ ...values, institute: e.target.value })} 
              className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required 
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Education Level</label>
            <input 
              type="number" 
              onChange={(e) => setValues({ ...values, edu: e.target.value })} 
              className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required 
            />
          </div>
        </div>

        <button 
          type="submit" s
          className="w-full bg-blue-700 text-white py-2 px-4 rounded-md hover:bg-blue-800 transition duration-300"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default CompetitionRegForm;
