// Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="bg-gray-900 text-gray-300 px-6 py-8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-2">KU Deeni Community</h3>
          <p className="text-sm">Building community with knowledge, faith, and action.</p>
        </div>
        <div>
          <h4 className="uppercase font-semibold mb-2">Resources</h4>
          <ul className="text-sm space-y-1">
            <li><a href="#" className="hover:text-white transition">Flowbite</a></li>
            <li><a href="#" className="hover:text-white transition">Tailwind CSS</a></li>
          </ul>
        </div>
        <div>
          <h4 className="uppercase font-semibold mb-2">Follow us</h4>
          <ul className="text-sm space-y-1">
            <li><a href="#" className="hover:text-white transition">Github</a></li>
            <li><a href="#" className="hover:text-white transition">Discord</a></li>
          </ul>
        </div>
        <div>
          <h4 className="uppercase font-semibold mb-2">Legal</h4>
          <ul className="text-sm space-y-1">
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm">
        © 2025 KU Deeni Community Organizer. All rights reserved.
      </div>
    </motion.footer>
  );
}

export default Footer;
