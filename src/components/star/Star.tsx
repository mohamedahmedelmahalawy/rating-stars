interface StarProps {
  star: number;
  rating: number;
  hover: number;
  colors: string[];
  hoverHandler: (star: number) => void;
  clickHandler: (star: number) => void;
}

function Star({
  star,
  rating,
  hover,
  colors,
  hoverHandler,
  clickHandler,
}: StarProps) {
  return (
    <span
      key={star}
      onClick={() => clickHandler(star)}
      onMouseEnter={() => hoverHandler(star)}
      onMouseLeave={() => hoverHandler(0)}
      className={`text-6xl ${star <= (hover || rating) ? colors[hover || rating] : "text-gray-300"}`}
    >
      {"\u2605"}
    </span>
  );
}

export default Star;
