import React from "react";

const Jumbotron = () => {
  return (
    <div className="p-5 mb-4 bg-light rounded-3 text-start">
      <div className="container-fluid py-5">
        <h1 className="display-5 fw-bold">¡bienvenido a mi web!</h1>
        <p className="col-md-8 fs-4">
          esto es una prueba de Jumbotron, 
          Emmanuel Rodriguez 
        </p>
        <button className="btn btn-primary btn-lg" type="button">
          haz clic aquí
        </button>
      </div>
    </div>
  );
};

export default Jumbotron;