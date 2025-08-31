import axios from 'axios';
import React, { useEffect, useState } from 'react';
import AnswerComponent from './AnswerComponent';

function QuestionList() {
  const [data, setData] = useState([]);
  const [answerID, setAnswerID] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:3000/questions');
        setData(res.data);
      } catch (err) {
        console.log('Error fetching questions', err);
      }
    };
    fetchData();
  }, []);

  return (
    <section className="min-h-screen px-4 py-10 bg-gradient-to-br from-white to-green-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-green-900 mb-10">
          Questions & Answers
        </h2>

        {data.length === 0 ? (
          <p className="text-center text-gray-500">No questions available.</p>
        ) : (
          <ul className="space-y-6">
            {data.map((item) => (
              <li
                key={item.Qsn_ID}
                className="bg-white rounded-xl shadow-lg border border-green-100 p-6 transition hover:shadow-xl"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <p className="text-lg text-gray-800 font-medium max-w-2xl">
                    {item.Content}
                  </p>
                  <button
                    onClick={() =>
                      setAnswerID((prevID) =>
                        prevID === item.Qsn_ID ? null : item.Qsn_ID
                      )
                    }
                    className="bg-green-700 hover:bg-green-900 text-white px-5 py-2 rounded-lg text-sm transition"
                  >
                    {answerID === item.Qsn_ID ? 'Hide Answer' : 'See Answer'}
                  </button>
                </div>

                {answerID === item.Qsn_ID && (
                  <div className="mt-4 border-t pt-4">
                    <AnswerComponent Qsn_ID={item.Qsn_ID} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default QuestionList;
