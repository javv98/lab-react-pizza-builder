import { GREEN_PEPPER_POSITIONS } from "../data/ingredients";

function GreenPeppers() {
  return (
    <>
      {GREEN_PEPPER_POSITIONS.map((position) => (
        <section
          key={`green-pepper-${position}`}
          className={`green-pepper ${position}`}
        />
      ))}
    </>
  );
}

export default GreenPeppers;
