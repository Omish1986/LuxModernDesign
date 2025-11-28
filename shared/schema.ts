import { z } from "zod";

export const projectCategories = ["modern", "minimal", "commercial", "residential"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export const serviceTypes = [
  "interior-design",
  "architecture", 
  "space-planning",
  "renovation",
  "furniture-design"
] as const;
export type ServiceType = (typeof serviceTypes)[number];

export const budgetRanges = [
  "$10,000 - $25,000",
  "$25,000 - $50,000",
  "$50,000 - $100,000",
  "$100,000 - $250,000",
  "$250,000+"
] as const;
export type BudgetRange = (typeof budgetRanges)[number];

export interface Project {
  id: string;
  title: string;
  location: string;
  category: ProjectCategory;
  year: number;
  description: string;
  challenge: string;
  solution: string;
  materials: string[];
  images: string[];
  beforeImage?: string;
  afterImage?: string;
  featured: boolean;
}

export const projectSchema = z.object({
  id: z.string(),
  title: z.string(),
  location: z.string(),
  category: z.enum(projectCategories),
  year: z.number(),
  description: z.string(),
  challenge: z.string(),
  solution: z.string(),
  materials: z.array(z.string()),
  images: z.array(z.string()),
  beforeImage: z.string().optional(),
  afterImage: z.string().optional(),
  featured: z.boolean(),
});

export interface Service {
  id: string;
  type: ServiceType;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const serviceSchema = z.object({
  id: z.string(),
  type: z.enum(serviceTypes),
  title: z.string(),
  description: z.string(),
  icon: z.string(),
  features: z.array(z.string()),
});

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  quote: string;
  avatar?: string;
  rating: number;
  projectId?: string;
}

export const testimonialSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  company: z.string().optional(),
  quote: z.string(),
  avatar: z.string().optional(),
  rating: z.number().min(1).max(5),
  projectId: z.string().optional(),
});

export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
  duration: string;
}

export const processStepSchema = z.object({
  id: z.string(),
  step: z.number(),
  title: z.string(),
  description: z.string(),
  duration: z.string(),
});

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar?: string;
  signature?: string;
}

export const contactInquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  serviceType: z.enum(serviceTypes),
  budget: z.enum(budgetRanges),
  message: z.string().min(10, "Please provide more details about your project"),
  floorPlanFile: z.string().optional(),
});

export type ContactInquiry = z.infer<typeof contactInquirySchema>;

export interface ContactInquiryRecord extends ContactInquiry {
  id: string;
  createdAt: string;
}

export interface StudioInfo {
  name: string;
  tagline: string;
  mission: string;
  philosophy: string;
  foundedYear: number;
  founder: TeamMember;
  address: string;
  email: string;
  phone: string;
  socialLinks: {
    instagram?: string;
    pinterest?: string;
    linkedin?: string;
    houzz?: string;
  };
}
