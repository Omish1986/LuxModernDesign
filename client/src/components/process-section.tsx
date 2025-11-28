import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  MessageSquare, 
  Lightbulb, 
  Box, 
  Wrench, 
  CheckCircle2,
  type LucideIcon
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { itemVariants } from "@/lib/animation";
import type { ProcessStep } from "@shared/schema";

const stepIcons: LucideIcon[] = [
  MessageSquare,
  Lightbulb,
  Box,
  Wrench,
  CheckCircle2,
];

export function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  const { data: processSteps = [], isLoading, error } = useQuery<ProcessStep[]>({
    queryKey: ["/api/process"],
  });

  return (
    <section
      id="process"
      ref={ref}
      className="section-spacing bg-background overflow-hidden"
      data-testid="section-process"
    >
      <div className="luxury-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            How We Work
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">
            Our Design Process
          </h2>
          <p className="mt-6 text-muted-foreground font-light max-w-2xl mx-auto">
            A refined approach that ensures exceptional results from initial
            concept to final delivery.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="max-w-4xl mx-auto space-y-12">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex gap-8 pl-12">
                <Skeleton className="w-8 h-8 rounded-full flex-shrink-0" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-6 w-48" />
                  <Skeleton className="h-16 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Failed to load process steps. Please try again later.</p>
          </div>
        ) : (
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
            <motion.div
              className="absolute left-4 md:left-1/2 top-0 w-px bg-primary origin-top md:-translate-x-1/2"
              style={{ height: lineHeight }}
            />

            <div className="space-y-12 md:space-y-16">
              {processSteps.map((step, index) => (
                <ProcessStepCard 
                  key={step.id} 
                  step={step} 
                  index={index}
                  isInView={isInView}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ProcessStepCard({ 
  step, 
  index,
  isInView 
}: { 
  step: ProcessStep; 
  index: number;
  isInView: boolean;
}) {
  const Icon = stepIcons[index] || CheckCircle2;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ delay: index * 0.15 }}
      className={`relative flex items-start gap-8 pl-12 md:pl-0 ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      }`}
      data-testid={`step-process-${step.step}`}
    >
      <div className={`hidden md:block w-1/2 ${isEven ? "text-right pr-12" : "text-left pl-12"}`}>
        <div className={`inline-block ${isEven ? "text-right" : "text-left"}`}>
          <span className="text-sm text-muted-foreground tracking-wider uppercase">
            {step.duration}
          </span>
          <h3 className="font-serif text-2xl mt-2 mb-3">{step.title}</h3>
          <p className="text-muted-foreground font-light leading-relaxed">
            {step.description}
          </p>
        </div>
      </div>

      <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ delay: index * 0.15 + 0.2, duration: 0.4 }}
          className="w-8 h-8 rounded-full bg-primary flex items-center justify-center"
        >
          <Icon className="w-4 h-4 text-primary-foreground" />
        </motion.div>
      </div>

      <div className="md:w-1/2" />

      <div className="md:hidden">
        <span className="text-sm text-muted-foreground tracking-wider uppercase">
          {step.duration}
        </span>
        <h3 className="font-serif text-xl mt-2 mb-2">{step.title}</h3>
        <p className="text-muted-foreground font-light text-sm leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}
