"use client";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import TestimonialListingsCard, { Testimonial } from "./TestimonialListingsCard";

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

const TestimonialListingsSlider = ({ testimonials }: TestimonialSliderProps) => {
  return (
    <>
      <Swiper
        className="overflow-hidden"
        spaceBetween={30}
        modules={[Navigation, Pagination]}
        navigation={{
          nextEl: ".testimonial-next__active",
          prevEl: ".testimonial-prev__active",
        }}
        pagination={{
          el: ".testimonial_pagination__active",
          clickable: true,
        }}
        breakpoints={{
          300: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 2 },
          1200: { slidesPerView: 3 },
        }}
      >
        {testimonials.map((testimonial) => (
          <SwiperSlide key={testimonial.id} style={{ height: "auto" }}>
            <TestimonialListingsCard testimonial={testimonial} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="rounded-arrow arrowY-center-position" style={{ width: "102%" }}>
        <button className="testimonial-prev__active swiper_button _prev">
          <i className="fa-solid fa-chevron-left" />
        </button>
        {/* End prev */}

        <button className="testimonial-next__active swiper_button _next">
          <i className="fa-solid fa-chevron-right"></i>
        </button>
        {/* End Next */}
      </div>
      {/* End .col for navigation  */}
    </>
  );
};

export default TestimonialListingsSlider;
