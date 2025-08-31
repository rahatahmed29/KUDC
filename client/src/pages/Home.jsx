import React from 'react';
import Hero from '../features/Hero';
import Event from '../features/Event';
import Article from '../features/Article';
import Question from '../features/Question/QuestionSection.jsx';
import CompetitionSection from '../features/Competition/CompetitionSection';

function Home() {
  return (
    <div>
      <Hero />
      <Event />
          <CompetitionSection />

      <Article />
      <Question />
    </div>
  );
}

export default Home;
