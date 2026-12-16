import type { Testimonial } from "@/content/work";

// Sample quotes are for development and previews only; production shows real client words or nothing.
export const visibleTestimonials = (all: Testimonial[]) =>
  process.env.VERCEL_ENV === "production" ? all.filter((t) => !t.isSample) : all;
