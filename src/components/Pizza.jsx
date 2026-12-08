import Crust from "./Crust";
import GreenPeppers from "./GreenPeppers";
import Mushrooms from "./Mushrooms";
import Pepperoni from "./Pepperoni";

function Pizza({
  pepperoni,
  mushrooms,
  greenPeppers,
  whiteSauce,
  glutenFreeCrust,
}) {
  return (
    <div id="pizza">
      {greenPeppers && <GreenPeppers />}
      {mushrooms && <Mushrooms />}
      {pepperoni && <Pepperoni />}
      <Crust whiteSauce={whiteSauce} isGlutenFree={glutenFreeCrust} />
    </div>
  );
}

export default Pizza;
