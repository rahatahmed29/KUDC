import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../layouts/Navbar';

function UserList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:3000/');
        console.log(res.data);
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <Navbar />
      <section className="p-4 sm:p-6 md:p-10 bg-gray-100 min-h-screen">
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow-lg rounded-xl">
            <thead>
              <tr className="bg-green-800 text-white text-sm sm:text-base">
                <th className="py-3 px-4 sm:px-5">Name</th>
                <th className="py-3 px-4 sm:px-5">Address</th>
                <th className="py-3 px-4 sm:px-5">Discipline</th>
                <th className="py-3 px-4 sm:px-5">Student ID</th>
                <th className="py-3 px-4 sm:px-5">Email</th>
                <th className="py-3 px-4 sm:px-5">Phone</th>
                <th className="py-3 px-4 sm:px-5">Password</th>
                <th className="py-3 px-4 sm:px-5">Role</th>
                <th className="py-3 px-4 sm:px-5">Competition</th>
              </tr>
            </thead>
            <tbody>
              {data.map((user) => (
                <tr
                  key={user.User_ID}
                  className="border-t text-sm sm:text-base hover:bg-green-50 transition-colors"
                >
                  <td className="py-2 px-4 sm:px-5">{user.Name}</td>
                  <td className="py-2 px-4 sm:px-5">{user.Address}</td>
                  <td className="py-2 px-4 sm:px-5">{user.Discipline}</td>
                  <td className="py-2 px-4 sm:px-5">{user.Student_ID}</td>
                  <td className="py-2 px-4 sm:px-5">{user.Email}</td>
                  <td className="py-2 px-4 sm:px-5">{user.Phone_No}</td>
                  <td className="py-2 px-4 sm:px-5">{user.Password}</td>
                  <td className="py-2 px-4 sm:px-5">{user.Role}</td>
                  <td className="py-2 px-4 sm:px-5">{user.competition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default UserList;
