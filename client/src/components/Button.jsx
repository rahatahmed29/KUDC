import React from 'react';

function Button({ label }) {
  return (
    <div>
      <button className="border-green-900 border-2 bg-green-900 p-1 rounded-xl text-custom ">
        {label}
      </button>
    </div>
  );
}

export default Button;
