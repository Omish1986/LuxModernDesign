import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInLeft, fadeInRight, lineReveal } from "@/lib/animation";

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="section-spacing bg-background"
      data-testid="section-about"
    >
      <div className="luxury-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={fadeInLeft.initial}
            animate={isInView ? fadeInLeft.animate : fadeInLeft.initial}
            transition={{ ...fadeInLeft.transition, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-md">
              <motion.img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80"
                alt="Modern interior design by Atelier studio"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.6 }}
              />
            </div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-8 -right-8 md:bottom-12 md:-right-12 bg-card border border-card-border p-6 md:p-8 rounded-md"
            >
              <p className="font-serif text-4xl md:text-5xl text-primary">15+</p>
              <p className="text-sm text-muted-foreground tracking-wider uppercase mt-1">
                Years of Excellence
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={fadeInRight.initial}
            animate={isInView ? fadeInRight.animate : fadeInRight.initial}
            transition={{ ...fadeInRight.transition, delay: 0.4 }}
            className="lg:pl-8"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4"
            >
              Our Story
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight mb-6"
            >
              Where Vision Meets
              <br />
              <span className="italic text-muted-foreground">Craftsmanship</span>
            </motion.h2>

            <motion.div
              initial={lineReveal.initial}
              animate={isInView ? lineReveal.animate : lineReveal.initial}
              transition={{ ...lineReveal.animate.transition, delay: 0.5 }}
              className="w-20 h-px bg-primary mb-8"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="space-y-5 text-muted-foreground font-light leading-relaxed"
            >
              <p>
                Founded in 2009, Atelier is a premier interior design and architecture
                studio dedicated to creating exceptional spaces that inspire and endure.
                Our philosophy centers on the belief that great design is a harmonious
                balance of aesthetics, functionality, and the unique personality of each client.
              </p>
              <p>
                We approach every project as a collaborative journey, working closely
                with our clients to understand their vision, lifestyle, and aspirations.
                From concept to completion, our team of skilled designers, architects,
                and craftsmen bring meticulous attention to detail and an unwavering
                commitment to quality.
              </p>
              <p>
                Our work spans residential estates, luxury apartments, boutique hotels,
                and commercial spaces across the globe, each reflecting our signature
                blend of timeless elegance and contemporary sophistication.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-10 pt-8 border-t border-border"
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                    alt="Victoria Chen, Founder"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-display text-2xl italic text-foreground">
                    Victoria Chen
                  </p>
                  <p className="text-sm text-muted-foreground tracking-wider uppercase">
                    Founder & Creative Director
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
