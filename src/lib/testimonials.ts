/**
 * Client testimonials shown on the homepage.
 *
 * Only add real quotes from real clients, with their permission. The section
 * stays hidden while this list is empty. Example entry:
 *
 *   {
 *     quote: "QuantumPath rebuilt our customer portal in eight weeks ...",
 *     name: "Jane Smith",
 *     role: "Operations Director",
 *     company: "Example Ltd",
 *   },
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [];
