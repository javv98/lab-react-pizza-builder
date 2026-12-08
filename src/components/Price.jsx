import { useState } from "react";

function Price({
  pepperoni,
  mushrooms,
  greenPeppers,
  whiteSauce,
  glutenFreeCrust,
}) {

  let finalPrice = 10

  if (pepperoni) {finalPrice += 1}
  if (mushrooms) {finalPrice += 1}
  if (greenPeppers) {finalPrice += 1}
  if (whiteSauce) {finalPrice += 3}
  if (glutenFreeCrust) {finalPrice += 5}

  return (
    <aside className="panel price">
      <h2>Your pizza's price</h2>
      <b>$10 cheese pizza</b>
      <ul>
        {pepperoni ? <li>$1 pepperoni</li> : null}
        {mushrooms ? <li>$1 mushrooms</li> : null}
        {greenPeppers ? <li>$1 green peppers</li> : null}
        {whiteSauce ? <li>$3 white sauce</li> : null}
        {glutenFreeCrust ? <li>$5 gluten-free crust</li> : null}
      </ul>
      <strong>${finalPrice}</strong>
    </aside>
  );
}

export default Price;
