import React, { useContext, useRef, useState } from "react";
import "./Navbar.css";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import nav_dropdown from "../Assets/dropdown_icon.png";
import { Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";

const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const { getTotalCartItems } = useContext(ShopContext);
  const menuRef = useRef();

  const dropdown_toggle = (e) => {
    menuRef.current.classList.toggle("nav-menu-visible");
    e.target.classList.toggle("open");
  };

  return (
    <div className="navbar">
      {/* Logo */}
      <div className="nav-logo">
        <img src={logo} alt="logo" />
        <p>
          <span>Big</span>Shop
        </p>
      </div>

      {/* Dropdown icon */}
      <img
        className="nav-dropdown"
        onClick={dropdown_toggle}
        src={nav_dropdown}
        alt="menu"
      />

      {/* Menu */}
      <ul ref={menuRef} className="nav-menu">
        <li onClick={() => setMenu("shop")}>
          <Link to="/" style={{ textDecoration: "none" }}>
            Shop {menu === "shop" && <hr />}
          </Link>
        </li>

        <li onClick={() => setMenu("mens")}>
          <Link to="/mens" style={{ textDecoration: "none" }}>
            Men {menu === "mens" && <hr />}
          </Link>
        </li>

        <li onClick={() => setMenu("womens")}>
          <Link to="/womens" style={{ textDecoration: "none" }}>
            Women {menu === "womens" && <hr />}
          </Link>
        </li>

        <li onClick={() => setMenu("kids")}>
          <Link to="/kids" style={{ textDecoration: "none" }}>
            Kids {menu === "kids" && <hr />}
          </Link>
        </li>
      </ul>

      {/* Login & Cart */}
      <div className="nav-login-cart">
        {localStorage.getItem("auth-token") ? (
          <button
            onClick={() => {
              localStorage.removeItem("auth-token");
              window.location.replace("/");
            }}
          >
            Logout
          </button>
        ) : (
          <Link to="/login">
            <button>Login</button>
          </Link>
        )}

        <Link to="/cart">
          <img src={cart_icon} alt="cart" />
        </Link>

        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  );
};

export default Navbar;



























/*
import React, { useContext, useRef, useState } from "react";
 import "./Navbar.css";
 import logo from "../Assets/logo.png";
 import cart_icon from "../Assets/cart_icon.png";
 import { Link } from "react-router-dom";
 import { ShopContext } from "../../Context/ShopContext";
 import nav_dropdown from "../Assets/dropdown_icon.png";
// const Navbar = () => {
//   const [menu, setMenu] = useState("shop");
//   const { getTotalCartItems } = useContext(ShopContext);
//   const menuRef = useRef();
//   const dropdown_toggle = (e) => {
//     menuRef.current.classList.toggle("nav-menu-visible");
//     e.target.classList.toggle("open");
//   };
//   return (
//     <div className="navbar">
//       <div className="nav-logo">
//         {/* <img src={logo} alt="" /> 
//         <p><span>Big</span>Shop</p>
//       </div>
//       <img className="nav-dropdown" onClick={dropdown_toggle} src={nav_dropdown} alt="" />
//       <ul ref={menuRef} className="nav-menu">
//         <li
//           onClick={() => {
//             setMenu("shop");
//           }}
//         >
//           <Link style={{ textDecoration: "none" }} to={"/"}>
//             Shop {menu === "shop" ? <hr /> : ""}
//           </Link>
//         </li>
//         <li
//           onClick={() => {
//             setMenu("mens");
//           }}
//         >
//           <Link style={{ textDecoration: "none" }} to={"/mens"}>
//             Men {menu === "mens" ? <hr /> : ""}
//           </Link>
//         </li>
//         <li
//           onClick={() => {
//             setMenu("womens");
//           }}
//         >
//           <Link style={{ textDecoration: "none" }} to={"/womens"}>
//             Women {menu === "womens" ? <hr /> : ""}
//           </Link>{" "}
//         </li>
//         <li
//           onClick={() => {
//             setMenu("kids");
//           }}
//         >
//           {" "}
//           <Link style={{ textDecoration: "none" }} to={"/kids"}>
//             Kids {menu === "kids" ? <hr /> : ""}
//           </Link>
//         </li>
//       </ul>
//       <div className="nav-login-cart">
//         <Link to={"/login"}>
//           <button>Login</button>
//         </Link>
//         <Link to={"/cart"}>
//           {" "}
//           <img src={cart_icon} alt="" />
//         </Link>
//         <div className="nav-cart-count"> {getTotalCartItems()} </div>
//       </div>
//     </div>
//   );
// };
 //export default Navbar;
 /*
 //import React, { useContext, useRef, useState } from "react";
 import "./Navbar.css";
// import logo from "../Assets/logo.png";
 //import cart_icon from "../Assets/cart_icon.png";
 //import { Link } from "react-router-dom";
 //import { ShopContext } from "../../Context/ShopContext";
 //import nav_dropdown from "../Assets/dropdown_icon.png";
 const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const { getTotalCartItems } = useContext(ShopContext);
  const menuRef = useRef();
  const dropdown_toggle = (e) => {
     menuRef.current.classList.toggle("nav-menu-visible");
    e.target.classList.toggle("open");
   };
  return (
     <div className="navbar">
<div className="nav-logo">
  / <img src={logo} alt="" /> 
  <p><span>Big</span>Shop</p>
 </div>
      <img className="nav-dropdown" onClick={dropdown_toggle} src={nav_dropdown}alt=""/>
      <ul ref={menuRef} className="nav-menu">
       <li onClick={() => {setMenu("shop");}}>
          <Link style={{ textDecoration: "none" }} to={"/"}>
            Shop {menu === "shop" ? <hr /> : ""}
         </Link>
        </li>
 <li  onClick={() => { setMenu("mens");}}>
  <Link style={{ textDecoration: "none" }} to={"/mens"}>
     Men {menu === "mens" ? <hr /> : ""}
  </Link>
</li>
 <li onClick={() => { setMenu("womens");}}>
  <Link style={{ textDecoration: "none" }} to={"/womens"}>
   </Link>{" "}
 </li>
 <li onClick={() => { setMenu("kids"); }}>
 {" "}
  <Link style={{ textDecoration: "none" }} to={"/kids"}>
  </Link>
 </li>
      </ul>
<div className="nav-login-cart">
  {localStorage.getItem("auth-token")
     ? (
    <button onClick={() => {localStorage.removeItem("auth-token");
      window.location.replace("/"); }}>Logout</button>)
     : (<Link to={"/login"}><button>Login</button></Link>)}
  <Link to={"/cart"}>
    <img src={cart_icon} alt="" />
 </Link>
  <div className="nav-cart-count"> {getTotalCartItems()} </div>
</div>
</div>
  );
};
 export default Navbar;

 */
/*
import React, { useContext, useRef, useState } from "react";
import "./Navbar.css";
// import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";
import nav_dropdown from "../Assets/dropdown_icon.png";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { getTotalCartItems } = useContext(ShopContext);
  return (
    <nav>
      <Link className="title" style={{ textDecoration: "none" }} to={"/"}>
        <div className="nav-logo">
          <p>
            <span>Big</span>Shop
          </p>
        </div>
      </Link>
      <div
        className="menu"
        onClick={() => {
          setMenuOpen(!menuOpen);
        }}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
      <ul className={menuOpen ? "open" : ""}>
        <div className="con">
          <li>
            <NavLink style={{ textDecoration: "none" }} to={"/"}>
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink style={{ textDecoration: "none" }} to={"/mens"}>
              Men
            </NavLink>
          </li>
          <li>
            <NavLink style={{ textDecoration: "none" }} to={"/womens"}>
              Women
            </NavLink>
          </li>
          <li>
            <NavLink style={{ textDecoration: "none" }} to={"/kids"}>
              Kids
            </NavLink>
          </li>
        </div>
        <div className="nav-login-cart">
          {localStorage.getItem("auth-token") ? (
            <button
              onClick={() => {
                localStorage.removeItem("auth-token");
                window.location.replace("/");
              }}
            >
              Logout
            </button>
          ) : (
            <Link to={"/login"}>
              <button>Login</button>
            </Link>
          )}
          <Link to={"/cart"}>
            <img src={cart_icon} alt="" />
          </Link>
          <div className="nav-cart-count"> {getTotalCartItems()} </div>
        </div>
      </ul>
    </nav>
  );
};
export default Navbar;
*/