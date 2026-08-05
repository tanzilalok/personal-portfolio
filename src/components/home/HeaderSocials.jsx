// src/components/home/HeaderSocials.jsx

import React from "react";

const HeaderSocials = () => {
  return (
    <div className="home__socials">
      <a
        href="https://www.instagram.com/_tanzil_alok/?__pwa=1"
        className="home__social-link"
        target="_blank"
        rel="noreferrer"
      >
        <i className="fa-brands fa-instagram"></i>
      </a>

      <a
        href="https://www.twitter.com/"
        className="home__social-link"
        target="_blank"
        rel="noreferrer"
      >
        <i className="fa-brands fa-twitter"></i>
      </a>

      <a
        href="https://www.behance.net/"
        className="home__social-link"
        target="_blank"
        rel="noreferrer"
      >
        <i className="fa-brands fa-behance"></i>
      </a>

      <a
        href="https://dribbble.com/"
        className="home__social-link"
        target="_blank"
        rel="noreferrer"
      >
        <i className="fa-brands fa-dribbble"></i>
      </a>

      {/* Direct Gmail compose link replaces Pinterest */}
      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=tanzilalok@gmail.com"
        className="home__social-link"
        target="_blank"
        rel="noreferrer"
      >
        <i className="fa-solid fa-envelope"></i>
      </a>
    </div>
  );
};

export default HeaderSocials;