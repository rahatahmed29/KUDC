import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Users', path: '/user' },
  { name: 'Create Event', path: '/events/create' },
  { name: 'QNA Section', path: '/questions/list' },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <nav className="w-64 h-screen bg-green-900 text-white fixed top-0 left-0 flex flex-col p-6">
      <h1 className="text-3xl font-bold mb-10">Admin Panel</h1>
      <ul className="flex flex-col gap-6">
        {links.map(({ name, path }) => (
          <li key={name}>
            <Link
              to={path}
              className={`block px-3 py-2 rounded-md font-semibold transition ${
                location.pathname === path
                  ? 'bg-green-700'
                  : 'hover:bg-green-800'
              }`}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
