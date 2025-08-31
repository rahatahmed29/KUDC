import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function QuestionSection() {
  const [qsn, setQsn] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/questions/submit', {
        question: qsn,
      });
      navigate('/questions/list');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <section className="px-6 sm:px-10 pb-48 pt-24   from-white to-lightGold animate-fade-in bg-[url('./assets/images/bgpattern-min.jpg')] bg-cover bg-center bg-no-repeat  ">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-10">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-5xl font-bold text-green-900 mb-4 border-b-4 border-green-900 inline-block pb-2">
            Ask Masayel
          </h2>
          <p className="text-gray-700 text-lg">
            Our honourable Mufti of the central mosque will answer your queries.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-6 items-center justify-center"
        >
          <div className="w-full md:w-2/3">
            <textarea
              className="w-full h-48 p-4 border-2 border-cyan-800 rounded-xl resize-none shadow-md focus:outline-none focus:ring-2 focus:ring-green-700"
              placeholder="Type your question here..."
              value={qsn}
              onChange={(e) => setQsn(e.target.value)}
              required
            />
          </div>

          <div className="w-full md:w-auto text-center">
            <button
              type="submit"
              className="px-6 py-3 w-full bg-green-700 text-white font-semibold rounded-xl shadow-lg hover:bg-green-900 transition-all duration-300"
            >
              Submit
            </button>
          </div>
        </form>

        {/* See All */}
        <div className="text-center mt-10">
          <Link
            to="/questions/list"
            className="inline-block text-green-800 font-semibold hover:underline hover:text-green-900 transition"
          >
            See All Questions & Answers →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default QuestionSection;
