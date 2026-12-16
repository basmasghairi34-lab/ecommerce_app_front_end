import React from "react";
import "./Hero.css";
// import hand_icon from "../Assets/hand_icon.png";
// import arrow_icon from "../Assets/arrow.png";
// import hero_image from "../Assets/hero_image.png";
const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <div className="bg"></div>
        <div className="bg bg2"></div>
        <div className="bg bg3"></div>
        {/* <h1>WELCOME</h1> */}

        <h1>Welcome to our Store</h1>
        <h2>Click here to get the latest collections</h2>
        {/* <div>
          <div className="hero-hand-icon">
            <p>new</p>
            <img src={hand_icon} alt="" />
          </div>
          <p>collections</p>
          <p>for every one</p>
        </div> */}
        <div className="hero-latest-btn">
          {/* <div>latest collections</div> */}
          <button className="button">
            <span>latest collections</span>
          </button>
          {/* 
          1111111111111111111
          <a href="#" class="animated-button3">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            Button
          </a> */}
          {/* <img src={arrow_icon} alt="" /> */}
        </div>
      </div>
      {/* <div className="hero-rigth">
        <img src={hero_image} alt="" />
      </div> */}
    </div>
  );
};

export default Hero;

// import React from "react";
// import "./Hero.css";
// import hand_icon from "../Assets/hand_icon.png";
// import arrow_icon from "../Assets/arrow.png";
// import hero_image from "../Assets/hero_image.png";
// const Hero = () => {
//   return (
//     <div className="hero">
//       <div className="hero-left">
//         <h1>WELCOME</h1>
//         <h2>All What You Need For Fitness</h2>
//         <h2>
//           Perfect Gym Store
//         </h2>
//         {/* <div>
//           <div className="hero-hand-icon">
//             <p>new</p>
//             <img src={hand_icon} alt="" />
//           </div>
//           <p>collections</p>
//           <p>for every one</p>
//         </div> */}
//         <div className="hero-latest-btn">
//           <div>latest collections</div>
//           {/* <img src={arrow_icon} alt="" /> */}
//         </div>
//       </div>
//       {/* <div className="hero-rigth">
//         <img src={hero_image} alt="" />
//       </div> */}
//     </div>
//   );
// };

// export default Hero;
