import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Card from '../../components/Card';
import { Link } from 'react-router-dom';

function CompetitionSection() {

const [competition, setCompetition] = useState([]);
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
   <div>
  <section className="px-6 sm:px-10 pb-48 pt-24 bg-[url('./assets/images/bgpattern-min.jpg')] bg-cover bg-center bg-no-repeat  
 flex flex-col items-center">
    {/* Header */}
    <div className="mb-20 text-center">
      <h2 className="text-5xl font-bold text-green-900 mb-4 border-b-4 border-green-900 inline-block pb-2">
        COMPETITIONS
      </h2>
      <p className="text-gray-700 text-lg max-w-xl mx-auto">
        Discover the spirit of healthy competition! Participate and grow your
        knowledge, faith, and skills.
      </p>
    </div>

    {/* Cards */}
    <div className="flex flex-wrap justify-center gap-6">
      {competition.map((item) => (
        <Link key={item.Comp_ID} to={`competition/${item.Comp_ID}`}>
          <Card
            Img={item.Img}
            Title={item.Title}
            S_Description={item.Short_Description}
            variant="event" // Assuming "event" style for consistent layout
          />
        </Link>
      ))}
    </div>
  </section>
</div>

  )
}

export default CompetitionSection
