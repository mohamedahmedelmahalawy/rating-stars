import { useState } from "react";
import Star from "../star/Star";
import Modal from "../modal/Modal";

function Rating({ title }: { title: string }) {
  const [rating, setRating] = useState<number>(0);
  const [hover, setHover] = useState<number>(0);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const stars: number[] = Array.from({ length: 5 }, (_, i) => i + 1);

  const starMessages = ["Terrible", "Poor", "Fair", "Good", "Excellent"];

  const colors = [
    "",
    "text-yellow-100",
    "text-yellow-200",
    "text-yellow-300",
    "text-yellow-400",
    "text-yellow-500",
  ];

  const submitHandler = () => {
    setSubmitted(true);
  };
  const closeHandler = () => {
    setSubmitted(false);
    setRating(0);
    setHover(0);
  };
  //   console.log("Rating", rating);
  //   console.log("Hover", hover);
  return (
    <div className="flex flex-col items-center bg-blue-950 p-8 gap-4">
      <h2 className="text-3xl font-bold">{title}</h2>
      <div>
        {stars.map((star) => {
          return (
            <Star
              key={star}
              star={star}
              rating={rating}
              hover={hover}
              colors={colors}
              hoverHandler={setHover}
              clickHandler={setRating}
            />
          );
        })}
      </div>
      {(hover > 0 || rating > 0) && (
        <h3 className="text-xl font-semibold">
          {hover > 0
            ? starMessages[hover - 1]
            : rating > 0
              ? starMessages[rating - 1]
              : ""}
        </h3>
      )}
      {hover <= 0 && rating <= 0 && (
        <h3 className="text-xl font-semibold">No Rating</h3>
      )}
      <button
        onClick={submitHandler}
        disabled={rating === 0}
        className="bg-blue-400 text-black px-6 py-2 rounded-xl font-semibold hover:bg-blue-600 hover:text-white hover:shadow-md hover:shadow-amber-200 disabled:bg-gray-500
        disabled:shadow-none
        disabled:text-black"
      >
        Submit
      </button>
      {submitted && <Modal closeHandler={closeHandler} rating={rating} />}
    </div>
  );
}

export default Rating;
