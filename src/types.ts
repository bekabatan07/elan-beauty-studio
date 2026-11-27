export type ServiceCategory =
  | "Manicure & Pedicure"
  | "Facial Treatments"
  | "Hair Care"
  | "Makeup"
  | "Brows & Lashes";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  price: number;
  durationMinutes: number;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: number;
  image: string;
  alt: string;
  note: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  span: string;
  aspect: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  service: string;
}

export type BookingServiceOption = Pick<Service, "id" | "name" | "category">;

export interface BookingSuccess {
  name: string;
  serviceName: string;
  specialistName: string;
  date: string;
  time: string;
}
