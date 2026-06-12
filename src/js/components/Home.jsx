import React from "react";
import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron";
import Card from "./Card";

const Home = () => {
  return (
    <div className="text-center">
      
      
        
		<div><Navbar /></div>
	
	
        <div><Jumbotron /></div>
      
      
      
      <div className="d-flex flex-wrap justify-content-center gap-4 my-5 p-3">
        <Card />
        <Card />
        <Card />
      </div>

    </div>
  );
};

export default Home;