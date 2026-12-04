import { getTestimonials } from "@/services/testimonial-service";
import TestimonialListingsSlider from "./TestimonialListingsSlider";

const TestimonialListings = async () => {
  // Static reviews - data/testimonials.json se aate hain
  const testimonials = await getTestimonials();

  if (testimonials.length === 0) return null;

  return <TestimonialListingsSlider testimonials={testimonials} />;
};

export default TestimonialListings;
