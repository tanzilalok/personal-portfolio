import React from 'react';
import "./pricing.css";
import Image1 from "../../assets/price-1.svg";
import Image2 from "../../assets/price-2.svg";
import Image3 from "../../assets/price-3.svg";

const Pricing = () => {
    return (
        <section className="pricing container section" id="pricing">
            <h2 className="section__title">Service Packages</h2>

            <div className="pricing__container grid">
                <div className="pricing__item">
                    <img src={Image1} alt="" className="pricing__img" />
                    <h3 className="pricing__plan">Digital Marketing</h3>
                    <p className="pricing__title">SEO, social media campaigns, content strategy, and brand growth</p>
                    <p className="pricing__support">Weekly performance reports</p>
                    <h3 className="price">
                        <em>BDT</em> 15,000 <span>/ Project</span>
                    </h3>
                    <a href="#contact" className="btn">Get Started</a>
                </div>

                <div className="pricing__item best">
                    <span className="badge">Recommended</span>
                    <img src={Image2} alt="" className="pricing__img" />
                    <h3 className="pricing__plan">AI Automation</h3>
                    <p className="pricing__title">Workflow automation, custom AI chatbots, and process integration</p>
                    <p className="pricing__support">Priority support & maintenance</p>
                    <h3 className="price">
                        <em>BDT</em> 20,000 <span>/ Solution</span>
                    </h3>
                    <a href="#contact" className="btn">Get Started</a>
                </div>

                <div className="pricing__item">
                    <img src={Image3} alt="" className="pricing__img" />
                    <h3 className="pricing__plan">Machine Learning</h3>
                    <p className="pricing__title">Custom predictive models, data analysis, and advanced ML pipelines</p>
                    <p className="pricing__support">End-to-end integration & training</p>
                    <h3 className="price">
                        <em>BDT</em> 30,000 <span>/ System</span>
                    </h3>
                    <a href="#contact" className="btn">Get Started</a>
                </div>
            </div>
        </section>
    );
};

export default Pricing;