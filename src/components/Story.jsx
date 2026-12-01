
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Story = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section id="story" ref={sectionRef} className="py-20 px-4 relative">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* My Journey Block */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="glass rounded-[2rem] p-8 md:p-12 shadow-2xl space-y-8"
          >
            {/* Story text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-6">
                My Journey
              </h2>
              <p className="text-lg md:text-xl text-foreground/90 leading-relaxed text-center">
                From the Navy, to the IT field, to Therapy… It's been a variable smorgasbord of experiences to draw from in order to help others.
              </p>
            </motion.div>

            {/* Quote section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="relative rounded-2xl bg-[#F1F7FA] px-8 py-7 dark:bg-white/5"
            >
              <Quote className="absolute right-6 top-5 w-10 h-10 text-primary/20" aria-hidden="true" />
              <blockquote className="space-y-4">
                <p className="text-2xl md:text-3xl italic text-foreground/95 leading-relaxed">
                  "Follow your heart, but take your brain with you."
                </p>
                <cite className="text-lg text-primary not-italic font-semibold">
                  Alfred Adler
                </cite>
              </blockquote>
            </motion.div>

            {/* Additional context */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-foreground/80 leading-relaxed text-center"
            >
              This quote perfectly encapsulates my approach to therapy and resource development. Combining empathy with evidence-based practices to create tools that truly serve clinicians and their clients.
            </motion.p>
          </motion.div>

          {/* Newsletter signup */}
          <motion.div
            id="happy-therapist-signup"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="glass rounded-[2rem] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header section with background */}
            <div 
              className="relative p-6 sm:p-8 md:p-10 text-center"
              style={{
                background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("/laptop-bg.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">
                Join The Happy Therapist
              </h2>
              <p className="text-white/90 text-sm sm:text-base md:text-lg mb-4 sm:mb-6 leading-relaxed">
                In the newsletter, I share client handouts, clinical examples, and practical ways to use technology in your practice.
                I’ll also let you know when I have a new course.
              </p>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-white">
                Get the free SOAP Note Self-Assessment Rubric when you sign up.
              </p>
            </div>

            <div className="flex flex-1 items-center justify-center p-6 sm:p-8 md:p-10">
              <a
                href="https://happytherapist.paperform.co/"
                className="w-full rounded-lg bg-primary px-8 py-4 text-center font-semibold text-primary-foreground shadow-lg transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Sign up for The Happy Therapist
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Story;
