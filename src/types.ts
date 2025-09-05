export type Service = { title: string; description: string };
export type Project = { title: string; image: string; description: string; url?: string };
export type Testimonial = { quote: string; author?: string };
export type BlogPost = { title: string; summary?: string; url?: string };

export type Portfolio = {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
  template: "templateA" | "templateB";
  hero: { name: string; title: string; tagline?: string; profileImage?: string };
  about: { bio: string; email?: string; phone?: string; location?: string; socials?: string[] };
  skills: string[];
  services: Service[];
  portfolio: Project[];
  testimonials: Testimonial[];
  blog?: BlogPost[];
  contact?: { message?: string; email?: string; phone?: string };
};
