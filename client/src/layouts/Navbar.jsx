// Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import flower from '../assets/images/golden_flower.png';
import Button from '../components/Button';
import { motion } from 'framer-motion';

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-green-950 text-white shadow-lg sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center p-3 px-6">
        <div>
          <img src={flower} alt="Logo" width={40} height={40} className="hover:scale-110 transition duration-300" />
        </div>
        <ul className="hidden md:flex gap-6 text-custom text-lg">
          <li><Link to="/" className="hover:text-yellow-300 transition duration-300">Home</Link></li>
          <li><Link to="/" className="hover:text-yellow-300 transition duration-300">About Us</Link></li>
          <li><Link to="/" className="hover:text-yellow-300 transition duration-300">Contact</Link></li>
          <li><Link to="/dashboard/login" className="hover:text-yellow-300 transition duration-300">Dashboard</Link></li>
        </ul>
        <div className="flex gap-3 items-center">
          <Link to="/login" className="hover:scale-50 transition duration-300">
            <Button label='Log in' className="border-2 bg-green-800 borde rounded-full px-4 py-1" />
          </Link>
          <Link to="/register" className="hover:scale-105 transition duration-300">
            <Button label='Sign Up' className="border border-green-700 rounded-full px-4 py-1" />
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;