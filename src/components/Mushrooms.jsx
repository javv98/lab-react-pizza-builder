import { MUSHROOM_POSITIONS } from "../data/ingredients";

function Mushrooms() {
  return (
    <>
      {MUSHROOM_POSITIONS.map((position, index) => (
        <section
          key={`mushroom-${position}`}
          className={`mushroom ${position}`}
        >
          <div className="cap">{index + 1}</div>
          <div className="stem"></div>
        </section>
      ))}
    </>
  );
}

export default Mushrooms;