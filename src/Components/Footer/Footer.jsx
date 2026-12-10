import React from "react";
import "./Footer.css";
import { Link, NavLink } from "react-router-dom";
// import footer_logo from "../Assets/logo_big.png";
import instagram_icon from "../Assets/instagram_icon.png";
import pintester_icon from "../Assets/pintester_icon.png";
import whatsapp_icon from "../Assets/whatsapp_icon.png";
const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-logo">
        {/* <img src={footer_logo} alt="" /> */}
        <Link style={{ textDecoration: "none" }} to={"/"}>
          <p>
            <span>Big</span>
            <span style={{ color: "white" }}>Shop</span>
          </p>
        </Link>
      </div>
      <ul className="footer-links">
        {/* <li>Company</li> */}
        <Link to={"/"} style={{ textDecoration: "none", color: "white" }}>
          Home
        </Link>
        <li>Products</li>
        {/* <li>Offices</li> */}
        <li>
          <Link
            style={{ textDecoration: "none", color: "white" }}
            to={"/about"}
          >
            About
          </Link>
        </li>
        <Link
          style={{ textDecoration: "none", color: "white" }}
          to={"/contactform"}
        >
          Contact
        </Link>
      </ul>
      <div className="footer-social-icon">
        <div className="footer-iconse-container">
          <img src={instagram_icon} alt="" />
        </div>
        <div className="footer-iconse-container">
          <img src={pintester_icon} alt="" />
        </div>
        <div className="footer-iconse-container">
          <img src={whatsapp_icon} alt="" />
        </div>
      </div>
      <div className="footer-copyright">
        <hr />
        <p> copyright @ 2024 All Right Reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
