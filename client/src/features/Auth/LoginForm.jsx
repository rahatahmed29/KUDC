import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const [values, setValues] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'http://localhost:3000/login',
        values,
        { withCredentials: true }
      );
      const { role } = res.data;
      console.log('This is role:', role);
      if (role === 'admin') {
        navigate('/dashboard');
      } else {
        alert('Access denied. Not an admin');
      }
    } catch (err) {
      console.log(err);
      alert('Login failed. Please try again.');
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-green-50">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-10 border border-green-100">
        <h2 className="text-3xl font-bold text-center text-green-900 mb-8">
           Login
        </h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-green-800 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-green-800 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-green-800 hover:bg-green-900 text-white font-semibold py-2 rounded-lg transition"
          >
            Log In
          </button>
        </form>
      </div>
    </section>
  );
}

export default LoginForm;
