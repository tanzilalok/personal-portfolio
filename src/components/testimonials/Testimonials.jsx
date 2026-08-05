import React from 'react';
import "./testimonials.css";
import Image1 from "../../assets/avatar-1.svg";
import Image3 from "../../assets/avatar-3.svg";

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper modules
import { Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const data = [
    {
        id: 1,
        image: Image1,
        title: "Tanvir Rahman",
        subtitle: "Operations Lead at InnovateX BD",
        comment:
            "Tanzil built custom AI automation workflows and chatbots that completely transformed our customer response time. Highly efficient and thorough!",
    },
    {
        id: 2,
        image: Image3,
        title: "Nusrat Jahan",
        subtitle: "Lead Data Scientist at DataCraft",
        comment:
            "Outstanding work on the machine learning predictive models. The pipelines were clean, accurate, and integrated seamlessly with our core infrastructure.",
    },
];

const Testimonials = () => {
    return (
        <section className="testimonials container section" id="testimonials">
            <h2 className="section__title">Clients & Reviews</h2>

            <Swiper 
                className="testimonials__container grid"
                modules={[Pagination]}
                spaceBetween={30}
                slidesPerView={1}
                loop={true}
                grabCursor={true}
                pagination={{ clickable: true }}
            >
                {data.map(({ id, image, title, subtitle, comment }) => {
                    return (
                        <SwiperSlide className="testimonial__item" key={id}>
                            <div className="thumb">
                                <img src={image} alt="" />
                            </div>
                            <h3 className="testimonials__title">{title}</h3>
                            <span className="subtitle">{subtitle}</span>
                            <div className="comment">{comment}</div>
                        </SwiperSlide>
                    );
                })}
            </Swiper>
        </section>
    );
};

export default Testimonials;