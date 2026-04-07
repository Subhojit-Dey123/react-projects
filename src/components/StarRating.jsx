import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

function StarRating({ noOfStars = 5 }) {
  const [ratings, setRatings] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div className="flex">
      {[...Array(noOfStars)].map((_, index) => {
        index += 1;
        return (
          <FaStar
            key={index}
            className={`cursor-pointer ${index <= (hover || ratings) ? "text-yellow-500" : "text-gray-500"}`}
            onClick={() => setRatings(index)}
            onMouseEnter={() => setHover(index)}
            onMouseLeave={() => setHover(0)}
            size={40}
          />
        );
      })}
    </div>
  );
}

export default StarRating;
