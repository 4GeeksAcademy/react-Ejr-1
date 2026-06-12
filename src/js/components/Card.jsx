import React from "react";

const Card = () => {
  return (
    <div className="card" style={{ width: "18rem" }}>
      <img src="https://picsum.photos/200/150" className="card-img-top" alt="imagen de prueba" />
      <div className="card-body">
        <h5 className="card-title">Tarjeta Especial</h5>
        <p className="card-text">
          Some quick example text to build on the card title and make up the bulk of the card’s content.
        </p>
        <a href="#" className="btn btn-primary">Go somewhere</a>
      </div>
    </div>
  );
};

export default Card;