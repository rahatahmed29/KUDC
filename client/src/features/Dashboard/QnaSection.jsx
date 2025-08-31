import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function QnaSection() {
  const [data, setData] = useState([]);
  const [answer, setAnswer] = useState('');
  const [answerID, setAnswerID] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:3000/questions');
        setData(res.data);
      } catch (err) {
        console.log('Error fetching questions', err);
        toast.error('Failed to load questions.');
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put('http://localhost:3000/questions/answer', {
        answer: answer,
        Qsn_ID: answerID,
      });
      toast.success('Answer submitted!');
      setAnswer('');
      setAnswerID(null);
      navigate('/questions/list');
    } catch (err) {
      toast.error('Failed to submit answer.');
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/questions/delete/${id}`);
      toast.success('Question deleted!');
      setData(data.filter((item) => item.Qsn_ID !== id));
    } catch (err) {
      toast.error('Failed to delete.');
      console.log('Error deleting', err);
    }
  };

  return (
    <section className="bg-white shadow-xl rounded-xl p-10 mt-10  border-green-800">
      <h2 className="text-3xl font-bold text-green-900 mb-8 text-center">Manage Questions</h2>

      {data.length === 0 ? (
        <p className="text-center text-gray-500">No questions yet.</p>
      ) : (
        <div className="space-y-6">
          {data.map((item) => (
            <div
              key={item.Qsn_ID}
              className="bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-sm"
            >
              <div className="flex justify-between items-start gap-6">
                <p className="text-lg font-medium text-gray-800 max-w-xl">{item.Content}</p>
                <div className="flex-shrink-0 flex gap-3">
                  <button
                    onClick={() =>
                      setAnswerID((prevID) => (prevID === item.Qsn_ID ? null : item.Qsn_ID))
                    }
                    className="bg-green-700 hover:bg-green-900 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    {answerID === item.Qsn_ID ? 'Cancel' : 'Answer'}
                  </button>
                  <button
                    onClick={() => handleDelete(item.Qsn_ID)}
                    className="bg-red-700 hover:bg-red-900 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {answerID === item.Qsn_ID && (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <textarea
                    className="w-full border-2 border-green-700 rounded-lg p-4 resize-none focus:outline-none focus:ring-2 focus:ring-green-800"
                    rows="4"
                    placeholder="Write your answer here..."
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    required
                  ></textarea>
                  <div className="text-right">
                    <button
                      type="submit"
                      className="bg-green-800 hover:bg-green-900 text-white px-6 py-2 rounded-lg shadow"
                    >
                      Submit Answer
                    </button>
                  </div>
                </form>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default QnaSection;
