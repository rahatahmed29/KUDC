import React from 'react';

function Card({ Title, Img, S_Description, variant }) {
  const cardStyles = `
    max-w-sm rounded-2xl overflow-hidden 
    shadow-lg transition-transform transform hover:scale-105 duration-300 
    border border-white/30 backdrop-blur-lg 
    ${variant === 'event' ? 'bg-white/30' : 'bg-lightGold'}
    ${variant === 'article' ? 'border-l-4 border-green-800 rounded-l-none pl-3' : ''}
  `;

  return (
    <div className={cardStyles}>
      {/* <img
        className="w-full h-48 object-cover rounded-t-2xl"
        src={Img}
        alt="Event"
      /> */}

      <div className="p-5 h-[300px]">
        <h5 className="mb-2 text-2xl font-semibold tracking-tight text-gray-800">
          {Title}
        </h5>
        <p className="mb-4 text-gray-700 text-sm">{S_Description}</p>

        <a
          href="#"
          className="inline-flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-white bg-green-800 rounded-xl hover:bg-green-950 transition-all duration-300"
        >
          Read more
          <svg
            className="ml-2 w-3.5 h-3.5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}

export default Card;
