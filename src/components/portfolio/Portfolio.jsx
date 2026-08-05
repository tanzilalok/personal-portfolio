import React, { useState } from 'react';
import "./portfolio.css";
import Menu from './Menu';

const Portfolio = () => {
    const [items, setItems] = useState(Menu);
    const [activeFilter, setActiveFilter] = useState("Everything");

    const filterItem = (categoryItem) => {
        setActiveFilter(categoryItem);
        const updatedItems = Menu.filter((curElem) => {
            return curElem.category === categoryItem;
        });

        setItems(updatedItems);
    };

    return (
        <section className="work container section" id="portfolio">
            <h2 className="section__title">Recent Works</h2>

            <div className="work__filters">
                <span 
                    className={activeFilter === "Everything" ? "work__item active-work" : "work__item"} 
                    onClick={() => { setItems(Menu); setActiveFilter("Everything"); }}
                >
                    Everything
                </span>
                <span 
                    className={activeFilter === "Web Dev" ? "work__item active-work" : "work__item"} 
                    onClick={() => filterItem("Web Dev")}
                >
                    Web Dev
                </span>
                <span 
                    className={activeFilter === "AI & ML" ? "work__item active-work" : "work__item"} 
                    onClick={() => filterItem("AI & ML")}
                >
                    AI & ML
                </span>
                <span 
                    className={activeFilter === "Marketing" ? "work__item active-work" : "work__item"} 
                    onClick={() => filterItem("Marketing")}
                >
                    Marketing
                </span>
            </div>

            <div className="work__container grid">
                {items.map((elem) => {
                    const { id, image, title, category } = elem;
                    return (
                        <div className="work__card" key={id}>
                            <div className="work__thumbnail">
                                <img src={image} alt={title} className="work__img" />
                                <div className="work__mask"></div>
                            </div>

                            <span className="work__category">{category}</span>
                            <h3 className="work__title">{title}</h3>
                            <a href="#" className="work__button">
                                <i className="icon-link work__button-icon"></i>
                            </a>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Portfolio;