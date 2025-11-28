import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  Palette, 
  Building2, 
  LayoutGrid, 
  Hammer, 
  Armchair,
  type LucideIcon
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { containerVariants, itemVariants } from "@/lib/animation";
import type { Service } from "@shared/schema";

const iconMap: Record<string, LucideIcon> = {
  Palette,
  Building2,
  LayoutGrid,
  Hammer,
  Armchair,
};

const serviceImages: Record<string, string> = {
  "interior-design": "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "architecture": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "space-planning": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "renovation": "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "furniture-design": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
};

export function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { data: services = [], isLoading, error } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  return (
    <section
      id="services"
      ref={ref}
      className="section-spacing bg-card"
      data-testid="section-services"
    >
      <div className="luxury-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            What We Do
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">
            Our Services
          </h2>
          <p className="mt-6 text-muted-foreground font-light max-w-2xl mx-auto">
            From concept to completion, we offer comprehensive design services
            tailored to bring your vision to life with exceptional quality.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[4/3] rounded-md" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Failed to load services. Please try again later.</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {services.map((service, index) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                index={index}
                isLast={index === services.length - 1}
              />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

function ServiceCard({ 
  service, 
  index,
  isLast 
}: { 
  service: Service; 
  index: number;
  isLast: boolean;
}) {
  const Icon = iconMap[service.icon] || Palette;
  const image = serviceImages[service.type] || serviceImages["interior-design"];

  return (
    <motion.div
      variants={itemVariants}
      className={`group relative bg-background border border-border rounded-md overflow-hidden ${
        isLast ? "md:col-span-2 lg:col-span-1" : ""
      }`}
      data-testid={`card-service-${service.id}`}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <motion.img
          src={image}
          alt={service.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className="relative p-6 lg:p-8">
        <div className="flex items-start gap-4 mb-4">
          <div className="p-3 bg-primary/10 rounded-md">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-serif text-xl lg:text-2xl mb-2">{service.title}</h3>
            <p className="text-muted-foreground font-light text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, height: 0 }}
          whileHover={{ opacity: 1, height: "auto" }}
          className="overflow-hidden"
        >
          <div className="pt-4 border-t border-border mt-4">
            <ul className="grid grid-cols-2 gap-2">
              {service.features.map((feature) => (
                <li
                  key={feature}
                  className="text-xs text-muted-foreground flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-primary rounded-full" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
      </div>
    </motion.div>
  );
}
