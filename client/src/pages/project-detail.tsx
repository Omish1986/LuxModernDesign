import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, MapPin, Calendar, Layers, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { containerVariants, itemVariants } from "@/lib/animation";
import type { Project } from "@shared/schema";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  
  const { data: project, isLoading, error } = useQuery<Project>({
    queryKey: ["/api/projects", id],
    enabled: !!id,
  });

  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.3], ["0%", "20%"]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (isLoading) {
    return (
      <main className="min-h-screen pt-24">
        <div className="luxury-container">
          <Skeleton className="h-[60vh] w-full rounded-md mb-12" />
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-4">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-32 w-full" />
            </div>
            <div className="space-y-4">
              <Skeleton className="h-6 w-32" />
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-6 w-24" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl mb-4">Project Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The project you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/#projects">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Projects
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen" data-testid={`page-project-${project.id}`}>
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{ y }}
        >
          <img
            src={project.images[0]}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-black/30 to-transparent" />
        </motion.div>

        <div className="absolute top-0 left-0 right-0 pt-24 px-6">
          <div className="luxury-container">
            <Link href="/#projects">
              <Button
                variant="outline"
                size="sm"
                className="bg-white/10 border-white/30 text-white backdrop-blur-sm hover:bg-white/20"
                data-testid="button-back-projects"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Projects
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 pb-12 px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="luxury-container"
          >
            <Badge variant="secondary" className="mb-4 bg-white/90 text-foreground">
              {project.category}
            </Badge>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-4">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-white/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{project.year}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="luxury-container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid lg:grid-cols-3 gap-12 lg:gap-16"
          >
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <h2 className="font-serif text-2xl md:text-3xl mb-6">
                Project Overview
              </h2>
              <p className="text-muted-foreground font-light leading-relaxed text-lg">
                {project.description}
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
                Materials Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.materials.map((material) => (
                  <Badge key={material} variant="outline" className="font-light">
                    {material}
                  </Badge>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <Separator className="my-16" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-12"
          >
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
                  <Layers className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-serif text-xl">The Challenge</h3>
              </div>
              <p className="text-muted-foreground font-light leading-relaxed">
                {project.challenge}
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
                  <ChevronRight className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-serif text-xl">Our Solution</h3>
              </div>
              <p className="text-muted-foreground font-light leading-relaxed">
                {project.solution}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {project.beforeImage && project.afterImage && (
        <section className="py-12 bg-card">
          <div className="luxury-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h2 className="font-serif text-2xl md:text-3xl mb-4">
                Before & After
              </h2>
              <p className="text-muted-foreground font-light">
                Drag the slider to see the transformation
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <BeforeAfterSlider
                beforeImage={project.beforeImage}
                afterImage={project.afterImage}
              />
            </motion.div>
          </div>
        </section>
      )}

      <section className="section-spacing">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="font-serif text-2xl md:text-3xl">
              Project Gallery
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {project.images.map((image, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`overflow-hidden rounded-md ${
                  index === 0 ? "md:col-span-2" : ""
                }`}
              >
                <motion.img
                  src={image}
                  alt={`${project.title} - Image ${index + 1}`}
                  className="w-full h-full object-cover aspect-[16/10]"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="luxury-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-2xl md:text-3xl mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-muted-foreground font-light mb-8 max-w-xl mx-auto">
              Let's discuss how we can transform your space into something extraordinary.
            </p>
            <Link href="/#contact">
              <Button size="lg" data-testid="button-start-project">
                Get in Touch
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
