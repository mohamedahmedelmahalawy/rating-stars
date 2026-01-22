import { useState } from "react";

function Rating() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  const stars: number[] = Array.from({ length: 5 }, (_, i) => i + 1);

  const starMessages = ["Terrible", "Poor", "Fair", "Good", "Excellent"];
  console.log("Rating", rating);
  console.log("Hover", hover);
  return (
    <div className="flex flex-col items-center bg-blue-950 p-8">
      <div>
        {stars.map((star) => {
          return (
            <span
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className={`text-6xl ${star <= (hover || rating) ? "active" : ""}`}
            >
              {"\u2605"}
            </span>
          );
        })}
      </div>
      <h3 className="text-xl font-semibold">
        {hover > 0
          ? starMessages[hover - 1]
          : rating > 0
            ? starMessages[rating - 1]
            : ""}
      </h3>
    </div>
  );
}

export default Rating;
