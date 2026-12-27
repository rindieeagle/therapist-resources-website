import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Helmet } from 'react-helmet';
import GroupPracticeTraining from '@/components/GroupPracticeTraining';
import CreditBadge from '@/components/CreditBadge';
import { WIR_COURSE_LINKS } from '@/lib/wirCourseLinks';
import { HIPAA_2027_COURSE_LINK } from '@/lib/nbcc';
import FreeBadge from '@/components/FreeBadge';

const courses = [{
  title: "2027 Annual HIPAA Training",
  description: "A self-paced HIPAA refresher for therapists and practice staff. Work through records requests, a misdirected email, and a confidentiality question about using AI in supervision. The course includes a 2027 HIPAA checklist and a course summary you can submit to your licensing board for review.",
  instructor: "Rindie Eagle, MA, LPCC",
  level: "Home Study",
  cover: "/course-covers/2027-annual-hipaa.webp",
  coverBackground: "bg-[#0c314c]",
  duration: "1.5 Hours",
  enrollmentLink: HIPAA_2027_COURSE_LINK,
  cta: "Enroll for $15"
}, {
  title: "Write it Right Bundle",
  description: "Get all four Write it Right documentation courses (SOAP Notes, Treatment Planning, Diagnostic Assessment, and Discharge & Treatment Summary) in one bundle and save $41 versus buying them individually.",
  instructor: "Rindie Eagle, MA, LPCC & Renee Devine, MS, LMHC",
  level: "Save $41",
  cover: "/course-covers/write-it-right-bundle.webp",
  duration: "4 Courses",
  enrollmentLink: WIR_COURSE_LINKS.bundle,
  cta: "Get the Bundle"
}, {
  title: "Write it Right: The Golden Thread & Medical Necessity",
  description: "Establish the foundation of defensible documentation. Tie assessment, goals, and interventions into one continuous golden thread that demonstrates medical necessity.",
  instructor: "Rindie Eagle, MA, LPCC & Renee Devine, MS, LMHC",
  level: "Beginner",
  cover: "/course-covers/golden-thread-foundations.webp",
  duration: "1 Hour",
  enrollmentLink: WIR_COURSE_LINKS.foundations,
  isFree: true
}, {
  title: "Write it Right: SOAP Notes",
  description: "Master the art of writing effective SOAP notes. Clear, concise, and clinically sound documentation that saves you time.",
  instructor: "Rindie Eagle, MA, LPCC & Renee Devine, MS, LMHC",
  level: "Beginner",
  cover: "/course-covers/soap-notes.webp",
  duration: "2.5 Hours",
  enrollmentLink: WIR_COURSE_LINKS.soapNotes
}, {
  title: "Write it Right: Treatment Planning",
  description: "Build treatment plans that are individualized, measurable, and audit-ready. Connect goals to interventions with confidence.",
  instructor: "Rindie Eagle, MA, LPCC & Renee Devine, MS, LMHC",
  level: "Beginner",
  cover: "/course-covers/treatment-planning.webp",
  duration: "1.5 Hours",
  enrollmentLink: WIR_COURSE_LINKS.treatmentPlanning
}, {
  title: "Write it Right: Diagnostic Assessment",
  description: "Conduct and document thorough diagnostic assessments. From clinical interviews to differential diagnosis and written formulation.",
  instructor: "Rindie Eagle, MA, LPCC & Renee Devine, MS, LMHC",
  level: "Beginner",
  cover: "/course-covers/diagnostic-assessment.webp",
  duration: "3.5 Hours",
  enrollmentLink: WIR_COURSE_LINKS.diagnosticAssessment
}, {
  title: "Write it Right: Discharge & Treatment Summary",
  description: "Close cases with well-documented discharge and treatment summaries that communicate outcomes and support continuity of care.",
  instructor: "Rindie Eagle, MA, LPCC & Renee Devine, MS, LMHC",
  level: "Beginner",
  cover: "/course-covers/discharge-summary.webp",
  duration: "2 Hours",
  enrollmentLink: WIR_COURSE_LINKS.discharge
}, {
  title: "Sleep Hygiene 101",
  description: "What is good sleep hygiene and how to do set up good sleep habits. Perfect for those wanting to know the science behind sleep.",
  instructor: "Rindie Eagle",
  level: "Intermediate",
  cover: "/course-covers/sleep-hygiene-101.webp",
  coverBackground: "bg-[#f7eed7]",
  duration: "2 Hours",
  enrollmentLink: "https://experts.45d.ai/site/rindie"
}, {
  title: "Befriending Your Nervous System",
  description: "This course is for people who are done trying to “calm down” and ready to understand what their body is actually doing.",
  instructor: "Rindie Eagle",
  level: "Beginner",
  cover: "/course-covers/befriending-your-nervous-system.webp",
  coverBackground: "bg-[#f7eed7]",
  duration: "1.5 Hours",
  enrollmentLink: "https://experts.45d.ai/site/rindie"
}, {
  title: "Guide to Motivation",
  description: "Learn to effectively integrate mindfulness practices into your clinical work.",
  instructor: "Rindie Eagle",
  level: "Beginner",
  cover: "/course-covers/guide-to-motivation.webp",
  coverBackground: "bg-[#f7eed7]",
  duration: "1 Hours",
  enrollmentLink: "https://experts.45d.ai/site/rindie"
}, {
  title: "Attract Your Ideal Client",
  description: "A workbook to help you clarify your niche and describe your services to the clients you want to work with.",
  instructor: "Rindie Eagle",
  level: "Workbook",
  cover: "/course-covers/attract-your-ideal-client.webp",
  enrollmentLink: "https://drive.google.com/file/d/1_lnW1KFYhhN78Xl7hh0qk6vytT6XuJX7/view?usp=drive_link",
  cta: "Download Workbook",
  isWorkbook: true
}, /*{
  title: "Group Therapy Techniques",
  description: "Strategies for facilitating dynamic and effective therapy groups.",
  instructor: "Mark Wilson",
  level: "Intermediate",
  icon: Users,
  duration: "10 Hours",
  enrollmentLink: "https://unfold.unlikefraction.com/unfoldx/49a77eb1-4f8b-4453-b011-61c8d8558018?course=group-therapy"
}, {
  title: "Crisis Intervention",
  description: "Essential skills for managing psychiatric emergencies and crises.",
  instructor: "Rindie Eagle",
  level: "All Levels",
  icon: ShieldAlert,
  duration: "6 Hours",
  enrollmentLink: "https://unfold.unlikefraction.com/unfoldx/49a77eb1-4f8b-4453-b011-61c8d8558018?course=crisis"
}, {
  title: "Couples Therapy",
  description: "Navigating relationship dynamics and fostering connection in couples work.",
  instructor: "Dr. Emily Post",
  level: "Advanced",
  icon: Heart,
  duration: "14 Hours",
  enrollmentLink: "https://unfold.unlikefraction.com/unfoldx/49a77eb1-4f8b-4453-b011-61c8d8558018?course=couples"
}, {
  title: "Child Psychology",
  description: "Developmental perspectives and play therapy interventions for children.",
  instructor: "Rindie Eagle",
  level: "Intermediate",
  icon: Baby,
  duration: "12 Hours",
  enrollmentLink: "https://unfold.unlikefraction.com/unfoldx/49a77eb1-4f8b-4453-b011-61c8d8558018?course=child-psych"
}, {
  title: "Motivational Interviewing",
  description: "Enhancing motivation for change in resistant clients.",
  instructor: "James Miller",
  level: "Beginner",
  icon: MessageCircle,
  duration: "8 Hours",
  enrollmentLink: "https://unfold.unlikefraction.com/unfoldx/49a77eb1-4f8b-4453-b011-61c8d8558018?course=motivational"
}*/];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

const cardVariants = [
  {
    badge: 'border-[#BFDDE9] bg-white text-[#155E75] dark:border-sky-300/50 dark:bg-sky-300/30 dark:text-white',
    accent: 'border-[#F9C8D9] bg-[#FDEEF4] text-[#BE185D] dark:border-pink-300/55 dark:bg-pink-300/30 dark:text-white'
  },
  {
    badge: 'border-[#B6E1DA] bg-white text-[#0F766E] dark:border-cyan-400/40 dark:bg-cyan-500/30 dark:text-cyan-300',
    accent: 'border-[#BFDDE9] bg-white text-[#155E75] dark:border-sky-300/50 dark:bg-sky-300/30 dark:text-white'
  }
];

const CoursesPage = () => {
  return <>
    <Helmet>
      <title>Professional Courses | Rindie Eagle</title>
      <meta name="description" content="Enroll in professional development courses for therapists. Expand your clinical skills with expert-led training." />
    </Helmet>

    <div className="min-h-screen pt-20 pb-20 px-4">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden h-[40vh] min-h-[400px]">
        <img src="/rainbowbrain.png" alt="Professional Courses" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/80 to-primary/40 backdrop-blur-sm flex items-center justify-center">
          <div className="text-center p-6 max-w-3xl">
            <motion.h1 initial={{
              opacity: 0,
              y: -20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.6
            }} className="text-4xl md:text-6xl font-bold mb-6 tr-grad-text">
              Professional Development
            </motion.h1>
            <motion.p initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} transition={{
              duration: 0.6,
              delay: 0.2
            }} className="text-xl text-foreground/90">Deepen your clinical expertise with comprehensive, yet quick courses.</motion.p>
          </div>
        </div>
      </div>

      <GroupPracticeTraining />

      {/* Courses Grid */}
      <div className="container mx-auto max-w-6xl">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {courses.map((course, index) => {
            const variant = cardVariants[index % cardVariants.length];
            return <motion.div key={course.title} variants={itemVariants} whileHover={{
            scale: 1.02,
            y: -5
          }} className="group relative flex flex-col h-full overflow-hidden rounded-3xl border border-border bg-card shadow-[0_12px_28px_-12px_rgba(14,116,144,0.18)] transition-all duration-300 hover:shadow-cyan-500/20 dark:bg-white/5 dark:border-white/10 dark:shadow-2xl">
            <div className={`aspect-[3/2] overflow-hidden border-b border-border ${course.coverBackground || 'bg-white'}`}>
              <img
                src={course.cover}
                alt=""
                loading={index < 3 ? 'eager' : 'lazy'}
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="p-5 flex-grow flex flex-col">
              <div className="mb-3 flex flex-wrap gap-2">
                <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${variant.badge} dark:backdrop-blur-sm`}>
                  {course.level}
                </span>
                {course.duration && <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${variant.accent} dark:backdrop-blur-sm`}>
                  <Clock className="h-3 w-3" />
                  {course.duration}
                </span>}
                {course.isFree && <FreeBadge />}
              </div>

              <div className="mb-2 bg-gradient-to-r from-primary to-sky-500 bg-clip-text text-xs font-bold uppercase tracking-[0.06em] text-transparent dark:from-cyan-300 dark:to-sky-200">
                {course.isWorkbook ? 'Author' : 'Instructor'}: {course.instructor}
              </div>
              <h3 className="text-xl font-bold leading-snug text-foreground mb-2">{course.title}</h3>
              <p className="text-foreground/80 text-sm leading-relaxed mb-5">{course.description}</p>

              <div className="mt-auto space-y-4">
                <Button
                  asChild
                  className="w-full rounded-xl bg-gradient-to-r from-primary to-sky-600 py-5 text-sm font-bold text-primary-foreground border-0 shadow-lg shadow-cyan-900/20 transition-all duration-300 hover:from-primary/90 hover:to-sky-500 hover:shadow-cyan-500/40"
                >
                  <a href={course.enrollmentLink} target="_blank" rel="noopener noreferrer">
                    {course.cta || "Enroll Now"}
                  </a>
                </Button>
                <div className="flex items-center gap-2 border-t border-border pt-3 text-sm font-medium text-foreground/70 dark:border-white/10 dark:text-white/75">
                  <CreditBadge courseLink={course.enrollmentLink} />
                </div>
              </div>
            </div>
          </motion.div>;
          })}
        </motion.div>
      </div>
    </div>
  </>;
};
export default CoursesPage;
