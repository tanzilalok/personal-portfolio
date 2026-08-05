/*import React from 'react';
import "./services.css";
import Image1 from "../../assets/service-1.svg";
import Image2 from "../../assets/service-2.svg";
import Image3 from "../../assets/service-3.svg";

const data = [
  {
    id: 1,
    image: Image1,
    title: "AI Automation",
    description:
      "Designing intelligent workflow automations and integrating AI models to optimize business operations and maximize efficiency.",
  },
  {
    id: 2,
    image: Image2,
    title: "Digital Marketing",
    description:
      "Creating data-driven digital marketing campaigns, brand strategies, and online growth solutions to reach target audiences effectively.",
  },
  {
    id: 3,
    image: Image3,
    title: "Machine Learning",
    description:
      "Developing predictive models, data analysis pipelines, and smart algorithms tailored to solve complex technical challenges.",
  },
];

const Services = () => {
    return (
        <section className="services container section" id="services">
            <h2 className="section__title">Services</h2>

            <div className="services__container grid">
                {data.map(({ id, image, title, description }) => {
                    return (
                        <div className="services__card" key={id}>
                            <img src={image} alt="" className="services__img" />

                            <h3 className="services__title">{title}</h3>
                            <p className="services__description">{description}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Services;*/
import React from 'react';
import "./services.css";
import { FaRobot, FaBullhorn, FaBrain } from 'react-icons/fa';

const data = [
  {
    id: 1,
    icon: <FaRobot className="services__icon" />,
    title: "AI Automation",
    description:
      "Designing intelligent workflow automations and integrating AI models to optimize business operations and maximize efficiency.",
  },
  {
    id: 2,
    icon: <FaBullhorn className="services__icon" />,
    title: "Digital Marketing",
    description:
      "Creating data-driven digital marketing campaigns, brand strategies, and online growth solutions to reach target audiences effectively.",
  },
  {
    id: 3,
    icon: <FaBrain className="services__icon" />,
    title: "Machine Learning",
    description:
      "Developing predictive models, data analysis pipelines, and smart algorithms tailored to solve complex technical challenges.",
  },
];

const Services = () => {
    return (
        <section className="services container section" id="services">
            <h2 className="section__title">Services</h2>

            <div className="services__container grid">
                {data.map(({ id, icon, title, description }) => {
                    return (
                        <div className="services__card" key={id}>
                            {icon}
                            <h3 className="services__title">{title}</h3>
                            <p className="services__description">{description}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Services;