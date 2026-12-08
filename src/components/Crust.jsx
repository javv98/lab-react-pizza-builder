function Crust({ isGlutenFree, whiteSauce }) {

  return (
    <section className={`crust ${isGlutenFree ? "crust-gluten-free" : ""}`}>
      <section className="cheese"></section>
      <section className={`sauce ${whiteSauce ? "sauce-white" : ""}`}></section>
    </section>
  );
}

export default Crust;
