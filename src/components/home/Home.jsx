import React from "react";
import "./home.css";
import Me from "../../assets/profile.png";
import HeaderSocials from "./HeaderSocials";
import ScrollDown from "./ScrollDown";
import Shapes from "./Shapes";
const Home = () => {
  return (
    <section className="home container" id="home">
      <div className="intro">
        <img src={Me} alt="" className="home__img" />

        <h1 className="home__name">Tanzil Ahmed Alok</h1>

        <span className="home__education">
          I'm a frontend developer who loves turning ideas into smooth, responsive web applications. Beyond coding, I leverage AI automation, data analytics, and marketing strategies to build things that actually make an impact.
        </span>

        <HeaderSocials />
        <button
  type="button"
  className="btn"
  onClick={() => {
    console.log("Hire Me clicked!");

    const contact = document.getElementById("contact");
    console.log(contact);

    if (contact) {
      contact.scrollIntoView({
        behavior: "smooth",
      });
    }
  }}
>
  Hire Me
</button>
        <ScrollDown/>
      </div>
      <Shapes/>
    </section>
  );
};

export default Home;