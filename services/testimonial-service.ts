"use server";
import testimonials from "@/data/testimonials.json";

// Static reviews - edit karne ke liye data/testimonials.json update karo
export async function getTestimonials() {
  return testimonials;
}
