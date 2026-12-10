import React from "react";
import "./Offers.css";
import exclusive_image from "../Assets/exclusive_image.png";
const Offers = () => {
  return (
    <div className="offers">
      <div className="offers-left">
        <h1>Exclusive</h1>
        <h1>offers for you</h1>
        <p>Only our best-seller product</p>
        <button>check new</button>
      </div>
      <div className="offers-rigth">
        <img src={exclusive_image} alt="" />
      </div>
    </div>
  );
};

export default Offers;
