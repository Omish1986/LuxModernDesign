import type { 
  ContactInquiry, 
  ContactInquiryRecord, 
  Project, 
  Service, 
  Testimonial, 
  ProcessStep 
} from "@shared/schema";
import { randomUUID } from "crypto";

const sampleProjects: Project[] = [
  {
    id: "1",
    title: "Serene Minimalist Villa",
    location: "Los Angeles, CA",
    category: "minimal",
    year: 2024,
    description: "A contemporary villa that embraces minimalist design principles, featuring clean lines, natural materials, and an abundance of natural light. The project seamlessly integrates indoor and outdoor living spaces.",
    challenge: "The clients desired a home that felt expansive yet intimate, with spaces that could adapt to both family life and entertaining. The sloping site presented both challenges and opportunities for the architectural design.",
    solution: "We designed a series of interconnected pavilions that step down the hillside, each framing specific views of the surrounding landscape. Large sliding glass panels blur the boundary between interior and exterior, while carefully positioned skylights bring light deep into the home.",
    materials: ["Italian Travertine", "White Oak", "Blackened Steel", "Floor-to-Ceiling Glass", "Polished Concrete"],
    images: [
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    ],
    beforeImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    afterImage: "https://images.unsplash.com/photo-1600210492493-0946911123ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    id: "2",
    title: "Contemporary Urban Loft",
    location: "New York, NY",
    category: "modern",
    year: 2024,
    description: "A dramatic transformation of a raw industrial space into a sophisticated urban residence. The design celebrates the building's heritage while introducing modern comforts and elegant finishes.",
    challenge: "Converting a former manufacturing space into a functional family home while preserving the authentic industrial character. The open floor plan required careful zoning to create private areas without sacrificing the sense of volume.",
    solution: "We introduced a sculptural mezzanine that floats within the double-height space, housing private bedrooms while maintaining visual connection to the living areas below. Custom steel and glass partitions define zones without blocking light.",
    materials: ["Exposed Brick", "Brushed Concrete", "Matte Black Steel", "Warm Oak Flooring", "Venetian Plaster"],
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    ],
    beforeImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    afterImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    id: "3",
    title: "Boutique Hotel Lobby",
    location: "Miami, FL",
    category: "commercial",
    year: 2023,
    description: "A stunning hotel lobby design that captures the essence of Miami's Art Deco heritage while introducing contemporary luxury elements. The space serves as both a grand entrance and a sophisticated social hub.",
    challenge: "Creating a memorable first impression that reflects the hotel's brand identity while accommodating high traffic flow and multiple functions including check-in, lounge areas, and event space.",
    solution: "We designed a flowing layout with distinct zones defined by custom lighting installations and varying ceiling heights. A dramatic central bar anchors the space, while intimate seating alcoves provide quieter moments.",
    materials: ["Pink Marble", "Brass Accents", "Tropical Hardwoods", "Terrazzo Flooring", "Custom Hand-Blown Glass"],
    images: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    ],
    beforeImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    afterImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    featured: false,
  },
  {
    id: "4",
    title: "Coastal Beach House",
    location: "Malibu, CA",
    category: "residential",
    year: 2023,
    description: "A beachfront residence designed to maximize ocean views while providing protection from the elements. The architecture responds to its coastal setting with materials and forms that will age gracefully.",
    challenge: "Designing a home that embraces its spectacular oceanfront location while meeting strict coastal building regulations and protecting interiors from salt air and sun exposure.",
    solution: "Deep overhangs and operable louvers control solar gain while framing views. We specified marine-grade materials throughout and designed the landscape to stabilize dunes while creating private outdoor rooms.",
    materials: ["Weathered Teak", "Limestone", "Stainless Steel", "Natural Linen", "Hand-Forged Iron"],
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    ],
    beforeImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    afterImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    id: "5",
    title: "Zen Garden Retreat",
    location: "Portland, OR",
    category: "minimal",
    year: 2023,
    description: "A meditation retreat center inspired by Japanese design principles. The architecture creates a sense of tranquility through careful proportions, natural materials, and a strong connection to the surrounding garden.",
    challenge: "Designing spaces conducive to meditation and mindfulness while accommodating groups of varying sizes. The rainy Pacific Northwest climate required careful attention to indoor-outdoor transitions.",
    solution: "We created a series of pavilions connected by covered walkways, each oriented to capture specific views of the meticulously designed garden. Deep eaves provide shelter while maintaining visual connection to nature.",
    materials: ["Japanese Hinoki Cedar", "River Stone", "Rice Paper Screens", "Bamboo", "Natural Clay Plaster"],
    images: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    ],
    beforeImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    afterImage: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    featured: false,
  },
  {
    id: "6",
    title: "Executive Office Suite",
    location: "Chicago, IL",
    category: "commercial",
    year: 2022,
    description: "A prestigious corporate headquarters designed to inspire creativity and foster collaboration. The space balances executive gravitas with a welcoming atmosphere for clients and employees alike.",
    challenge: "Creating distinct zones for focused work, collaboration, and client entertainment within an open floor plan. The design needed to project success while remaining approachable and functional.",
    solution: "We organized the space around a central 'living room' that serves as the heart of the office. Private offices ring the perimeter with glass walls that can be frosted for privacy. Custom millwork provides both storage and display.",
    materials: ["Walnut Paneling", "Polished Nickel", "Leather Upholstery", "Calacatta Marble", "Mohair Fabrics"],
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    ],
    beforeImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    afterImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    featured: false,
  },
];

const sampleServices: Service[] = [
  {
    id: "interior-design",
    type: "interior-design",
    title: "Interior Design",
    description: "Complete interior transformations that reflect your personal style and enhance your daily living experience.",
    icon: "Palette",
    features: ["Concept Development", "Material Selection", "Custom Furnishings", "Color Consultation"],
  },
  {
    id: "architecture",
    type: "architecture",
    title: "Architecture",
    description: "Innovative architectural solutions that balance form and function to create iconic structures.",
    icon: "Building2",
    features: ["New Construction", "Renovations", "Sustainable Design", "Historic Preservation"],
  },
  {
    id: "space-planning",
    type: "space-planning",
    title: "Space Planning",
    description: "Strategic spatial arrangements that optimize flow, functionality, and the experience of your environment.",
    icon: "LayoutGrid",
    features: ["Floor Plans", "Traffic Flow Analysis", "Zoning", "3D Visualization"],
  },
  {
    id: "renovation",
    type: "renovation",
    title: "Renovation & Construction",
    description: "Expert renovation services that breathe new life into existing spaces while respecting their heritage.",
    icon: "Hammer",
    features: ["Project Management", "Contractor Coordination", "Quality Control", "Timeline Management"],
  },
  {
    id: "furniture-design",
    type: "furniture-design",
    title: "Furniture Design",
    description: "Bespoke furniture pieces crafted to perfectly complement your space and express your unique taste.",
    icon: "Armchair",
    features: ["Custom Design", "Artisan Craftsmanship", "Material Sourcing", "Installation"],
  },
];

const sampleTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    role: "Homeowner",
    company: "Pacific Heights Residence",
    quote: "Atelier transformed our home into a sanctuary. Their attention to detail and understanding of our lifestyle was remarkable. Every corner now tells a story.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    id: "2",
    name: "James Chen",
    role: "CEO",
    company: "TechVision Inc.",
    quote: "The office space they designed has completely changed how our team works. It's inspiring, functional, and reflects our company culture perfectly.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    role: "Hotel Owner",
    company: "The Meridian Boutique Hotel",
    quote: "Working with Atelier was a dream. They understood the hospitality industry and created spaces that our guests absolutely love. Bookings increased 40% after renovation.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
];

const sampleProcessSteps: ProcessStep[] = [
  {
    id: "1",
    step: 1,
    title: "Consultation",
    description: "We begin with an in-depth conversation to understand your vision, lifestyle, and project requirements.",
    duration: "1-2 Weeks",
  },
  {
    id: "2",
    step: 2,
    title: "Concept & Moodboard",
    description: "Our team develops initial concepts, material palettes, and curated moodboards for your approval.",
    duration: "2-3 Weeks",
  },
  {
    id: "3",
    step: 3,
    title: "3D Visualization",
    description: "Experience your space before it's built with photorealistic 3D renderings and virtual walkthroughs.",
    duration: "2-4 Weeks",
  },
  {
    id: "4",
    step: 4,
    title: "Execution",
    description: "We manage every aspect of construction and installation, ensuring quality at every step.",
    duration: "8-16 Weeks",
  },
  {
    id: "5",
    step: 5,
    title: "Final Delivery",
    description: "Your transformed space is revealed, complete with styling, finishing touches, and documentation.",
    duration: "1-2 Weeks",
  },
];

export interface IStorage {
  createContactInquiry(inquiry: ContactInquiry): Promise<ContactInquiryRecord>;
  getContactInquiries(): Promise<ContactInquiryRecord[]>;
  getContactInquiry(id: string): Promise<ContactInquiryRecord | undefined>;
  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  getProjectsByCategory(category: string): Promise<Project[]>;
  getServices(): Promise<Service[]>;
  getService(id: string): Promise<Service | undefined>;
  getTestimonials(): Promise<Testimonial[]>;
  getProcessSteps(): Promise<ProcessStep[]>;
}

export class MemStorage implements IStorage {
  private contactInquiries: Map<string, ContactInquiryRecord>;
  private projects: Map<string, Project>;
  private services: Map<string, Service>;
  private testimonials: Map<string, Testimonial>;
  private processSteps: ProcessStep[];

  constructor() {
    this.contactInquiries = new Map();
    this.projects = new Map();
    this.services = new Map();
    this.testimonials = new Map();
    this.processSteps = sampleProcessSteps;

    sampleProjects.forEach(p => this.projects.set(p.id, p));
    sampleServices.forEach(s => this.services.set(s.id, s));
    sampleTestimonials.forEach(t => this.testimonials.set(t.id, t));
  }

  async createContactInquiry(inquiry: ContactInquiry): Promise<ContactInquiryRecord> {
    const id = randomUUID();
    const record: ContactInquiryRecord = {
      ...inquiry,
      id,
      createdAt: new Date().toISOString(),
    };
    this.contactInquiries.set(id, record);
    return record;
  }

  async getContactInquiries(): Promise<ContactInquiryRecord[]> {
    return Array.from(this.contactInquiries.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getContactInquiry(id: string): Promise<ContactInquiryRecord | undefined> {
    return this.contactInquiries.get(id);
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async getProjectsByCategory(category: string): Promise<Project[]> {
    if (category === "all") {
      return this.getProjects();
    }
    return Array.from(this.projects.values()).filter(p => p.category === category);
  }

  async getServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async getService(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values());
  }

  async getProcessSteps(): Promise<ProcessStep[]> {
    return this.processSteps;
  }
}

export const storage = new MemStorage();
