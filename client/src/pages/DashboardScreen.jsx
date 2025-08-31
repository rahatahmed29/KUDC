import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../layouts/Navbar';
import Card from '../components/Card';
import QnaSection from '../features/Dashboard/qnaSection';

function DashboardScreen() {
  const [event, setEvent] = useState([]);
  const [competition, setCompetition] = useState([]);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get('http://localhost:3000/events');
        setEvent(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchEvent();
  }, []);

  useEffect(() => {
  const fetchCompetition = async () => {
    try {
      const res = await axios.get('http://localhost:3000/competition');
      console.log(res);
      setCompetition(res.data);
    } catch (err) {
      console.log('Error in fetching comp data:',err);
    }
  };
  fetchCompetition();
}, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-green-50 to-white text-gray-900">
      {/* Navbar */}
      <Navbar />

      {/* User Management */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-white shadow-md rounded-xl p-6 mb-12 text-center">
          <h2 className="text-3xl font-bold text-green-900 mb-4">User Management</h2>
          <Link
            to="/user"
            className="inline-block px-6 py-2 rounded-xl bg-green-700 text-white font-medium hover:bg-green-800 transition"
          >
            Show All Users
          </Link>
        </div>
      </section>

      {/* Event List */}
     <section className='border-2 border-green-900 m-5 rounded-xl'>

       <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-bold text-cyan-800">All Events</h2>
        </div>

        {event.length === 0 ? (
          <p className="text-center text-gray-600">No events found.</p>
        ) : (
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {event.map((item) => (
              <div
                key={item.Event_ID}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 p-4 flex flex-col justify-between"
              >
                <Card
                  Img={item.Img}
                  Title={item.Event_Title}
                  S_Description={item.S_Description}
                />
                <div className="mt-4 text-center">
                  <Link
                    to={`/events/update/${item.Event_ID}`}
                    className="inline-block px-5 py-2 rounded-lg bg-green-600 text-white hover:bg-green-800 transition"
                  >
                    Update Event
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Event */}
      <div className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-6 text-green-800">Create a New Event</h2>
        <Link
          to="/events/create"
          className="inline-block text-5xl font-bold text-green-900 border-4 border-green-800 px-6 py-3 rounded-full hover:bg-green-800 hover:text-white transition"
        >
          +
        </Link>
      </div>
     </section>

        {/* Competition List */}

        <section className='border-2 border-green-900 m-5 mt-28 rounded-xl'>

<div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-bold text-cyan-800">All Competitions</h2>
        </div>

        {event.length === 0 ? (
          <p className="text-center text-gray-600">No events found.</p>
        ) : (
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {competition.map((item) => (
              <div
                key={item.Comp_ID}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 p-4 flex flex-col justify-between"
              >
                <Card
                  Img={item.Img}
                  Title={item.Title}
                  S_Description={item.S_Description}
                />
                <div className="mt-4 text-center">
                  <Link
                    to={`/competition/update/${item.Comp_ID}`}
                    className="inline-block px-5 py-2 rounded-lg bg-green-600 text-white hover:bg-green-800 transition"
                  >
                    Update Competiton
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create competition */}
<section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-6 text-green-800">Create a New Competition</h2>
        <Link
          to="/competition/create"
          className="inline-block text-5xl font-bold text-green-900 border-4 border-green-800 px-6 py-3 rounded-full hover:bg-green-800 hover:text-white transition"
        >
          +
        </Link>
      </section>

        </section>
      
      

      {/* QNA Section */}
      <section className="border-2 border-green-900 m-5 mt-28 px-6 py-8 rounded-xl">
        <h2 className="text-4xl text-center font-bold text-green-900 underline mb-10">
          QNA Section
        </h2>
        <QnaSection />
      </section>
    </div>
  );
}

export default DashboardScreen;
// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import axios from 'axios';
// import { motion } from 'framer-motion';
// import toast, { Toaster } from 'react-hot-toast';

// import Navbar from '../layouts/Navbar';
// import Sidebar from '../features/Dashboard/Sidebar';
// import Card from '../components/Card';
// import DeleteModal from '../features/Dashboard/DeleteModal';
// import QnaSection from '../features/Dashboard/qnaSection';

// function DashboardScreen() {
//   const [event, setEvent] = useState([]);
//   const [page, setPage] = useState(1);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [selectedEvent, setSelectedEvent] = useState(null);

//   const EVENTS_PER_PAGE = 6;

//   useEffect(() => {
//     fetchEvent();
//   }, []);

//   const fetchEvent = async () => {
//     try {
//       const res = await axios.get('http://localhost:3000/events');
//       setEvent(res.data);
//     } catch (err) {
//       toast.error('Failed to fetch events');
//       console.error(err);
//     }
//   };

//   const openDeleteModal = (event) => {
//     setSelectedEvent(event);
//     setModalOpen(true);
//   };

//   const closeDeleteModal = () => {
//     setModalOpen(false);
//     setSelectedEvent(null);
//   };

//   const confirmDelete = async () => {
//     try {
//       await axios.delete(`http://localhost:3000/events/${selectedEvent.Event_ID}`);
//       toast.success('Event deleted successfully');
//       setEvent((prev) => prev.filter((e) => e.Event_ID !== selectedEvent.Event_ID));
//       closeDeleteModal();
//     } catch (err) {
//       toast.error('Failed to delete event');
//       console.error(err);
//     }
//   };

//   // Pagination logic
//   const totalPages = Math.ceil(event.length / EVENTS_PER_PAGE);
//   const paginatedEvents = event.slice(
//     (page - 1) * EVENTS_PER_PAGE,
//     page * EVENTS_PER_PAGE
//   );

//   return (
//     <div className="flex bg-green-50 min-h-screen">
//       <Sidebar />

//       <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto">
//         <Navbar />

//         <Toaster position="top-right" />

//         {/* User Management */}
//         <section className="bg-white shadow rounded-xl p-6 mb-12 text-center">
//           <h2 className="text-3xl font-bold text-green-900 mb-6">User Management</h2>
//           <Link
//             to="/user"
//             className="inline-block px-6 py-2 rounded-xl bg-green-700 text-white font-medium hover:bg-green-800 transition"
//           >
//             Show All Users
//           </Link>
//         </section>

//         {/* Events Section */}
//         <section className="mb-12">
//           <h2 className="text-4xl font-bold text-cyan-800 mb-8 text-center">Events</h2>
//           {paginatedEvents.length === 0 ? (
//             <p className="text-center text-gray-600">No events found.</p>
//           ) : (
//             <motion.div
//               initial={{ opacity: 0, y: 40 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//               className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//             >
//               {paginatedEvents.map((item) => (
//                 <div
//                   key={item.Event_ID}
//                   className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 p-4 flex flex-col justify-between"
//                 >
//                   <Card Img={item.Img} Title={item.Event_Title} S_Description={item.S_Description} />

//                   <div className="mt-4 flex justify-between">
//                     <Link
//                       to={`/events/update/${item.Event_ID}`}
//                       className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-800 transition"
//                     >
//                       Update
//                     </Link>

//                     <button
//                       onClick={() => openDeleteModal(item)}
//                       className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-800 transition"
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </motion.div>
//           )}

//           {/* Pagination */}
//           {totalPages > 1 && (
//             <div className="flex justify-center gap-3 mt-10">
//               {[...Array(totalPages)].map((_, idx) => (
//                 <button
//                   key={idx}
//                   onClick={() => setPage(idx + 1)}
//                   className={`px-4 py-2 rounded ${
//                     page === idx + 1
//                       ? 'bg-green-700 text-white'
//                       : 'bg-white border border-green-700 text-green-700 hover:bg-green-700 hover:text-white transition'
//                   }`}
//                 >
//                   {idx + 1}
//                 </button>
//               ))}
//             </div>
//           )}
//         </section>

//         {/* Create Event */}
//         <section className="text-center mb-16">
//           <h2 className="text-3xl font-bold mb-6 text-green-800">Create a New Event</h2>
//           <Link
//             to="/events/create"
//             className="inline-block text-5xl font-bold text-green-900 border-4 border-green-800 px-6 py-3 rounded-full hover:bg-green-800 hover:text-white transition"
//           >
//             +
//           </Link>
//         </section>



//         {/* Create Competition */}
//         <section className="mb-12">
//           <h2 className="text-4xl font-bold text-cyan-800 mb-8 text-center">Competition</h2>
//           {paginatedEvents.length === 0 ? (
//             <p className="text-center text-gray-600">No events found.</p>
//           ) : (
//             <motion.div
//               initial={{ opacity: 0, y: 40 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//               className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//             >
//               {paginatedEvents.map((item) => (
//                 <div
//                   key={item.Event_ID}
//                   className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 p-4 flex flex-col justify-between"
//                 >
//                   <Card Img={item.Img} Title={item.Event_Title} S_Description={item.S_Description} />

//                   <div className="mt-4 flex justify-between">
//                     <Link
//                       to={`/events/update/${item.Event_ID}`}
//                       className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-800 transition"
//                     >
//                       Update
//                     </Link>

//                     <button
//                       onClick={() => openDeleteModal(item)}
//                       className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-800 transition"
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </motion.div>
//           )}

//           {/* Pagination */}
//           {totalPages > 1 && (
//             <div className="flex justify-center gap-3 mt-10">
//               {[...Array(totalPages)].map((_, idx) => (
//                 <button
//                   key={idx}
//                   onClick={() => setPage(idx + 1)}
//                   className={`px-4 py-2 rounded ${
//                     page === idx + 1
//                       ? 'bg-green-700 text-white'
//                       : 'bg-white border border-green-700 text-green-700 hover:bg-green-700 hover:text-white transition'
//                   }`}
//                 >
//                   {idx + 1}
//                 </button>
//               ))}
//             </div>
//           )}
//         </section>

//         <section className="text-center mb-16">
//           <h2 className="text-3xl font-bold mb-6 text-green-800">Create a New Event</h2>
//           <Link
//             to="/events/create"
//             className="inline-block text-5xl font-bold text-green-900 border-4 border-green-800 px-6 py-3 rounded-full hover:bg-green-800 hover:text-white transition"
//           >
//             +
//           </Link>
//         </section>

        

//         {/* QNA Section */}
//         <section className="bg-white py-16 border-t-2 border-green-200 rounded-xl shadow-lg px-10">
//           <h2 className="text-4xl text-center font-bold text-green-900 underline mb-10">
//             QNA Section
//           </h2>
//           <QnaSection />
//         </section>

//         {/* Delete Confirmation Modal */}
//         <DeleteModal
//           isOpen={modalOpen}
//           onClose={closeDeleteModal}
//           onConfirm={confirmDelete}
//           eventTitle={selectedEvent?.Event_Title}
//         />
//       </main>
//     </div>
//   );
// }

// export default DashboardScreen;
