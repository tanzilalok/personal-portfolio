import React from 'react';
import "./blog.css";
import Image1 from "../../assets/blog-1.svg";
import Image2 from "../../assets/blog-2.svg";
import Image3 from "../../assets/blog-3.svg";

const Blog = () => {
    return (
        <section className="blog container section" id="blog">
            <h2 className="section__title">Latest Posts</h2>

            <div className="blog__container grid">
                <div className="blog__card">
                    <div className="blog__thumb">
                        <a href="#"><span className="blog__category">Automation</span></a>
                        <a href="#"><img src={Image1} alt="" className="blog__img" /></a>
                    </div>
                    <div className="blog__details">
                        <h3 className="blog__title">Building Intelligent AI Agents for Task Automation</h3>
                        <div className="blog__meta">
                            <span>15 July, 2026</span>
                            <span className="blog__dot">.</span>
                            <span>Tanzil</span>
                        </div>
                    </div>
                </div>

                <div className="blog__card">
                    <div className="blog__thumb">
                        <a href="#"><span className="blog__category">Machine Learning</span></a>
                        <a href="#"><img src={Image2} alt="" className="blog__img" /></a>
                    </div>
                    <div className="blog__details">
                        <h3 className="blog__title">Fine-Tuning Predictive Models for Real-World Data Pipelines</h3>
                        <div className="blog__meta">
                            <span>28 July, 2026</span>
                            <span className="blog__dot">.</span>
                            <span>Tanzil</span>
                        </div>
                    </div>
                </div>

                <div className="blog__card">
                    <div className="blog__thumb">
                        <a href="#"><span className="blog__category">AI Engineering</span></a>
                        <a href="#"><img src={Image3} alt="" className="blog__img" /></a>
                    </div>
                    <div className="blog__details">
                        <h3 className="blog__title">Integrating Custom LLM Workflows into Web Applications</h3>
                        <div className="blog__meta">
                            <span>02 August, 2026</span>
                            <span className="blog__dot">.</span>
                            <span>Tanzil</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Blog;