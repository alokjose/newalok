import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { Card } from "./ui/card";

const education = [
  {
    degree: "Bachelor of Fine Arts",
    institution: "University of Arts",
    location: "New York, NY",
    period: "2018 - 2022",
    description: "Specialized in Digital Media and Visual Communication with honors.",
    achievements: ["Dean's List", "Best Portfolio Award", "GPA: 3.8/4.0"],
  },
  {
    degree: "Master of Design",
    institution: "Design Institute",
    location: "San Francisco, CA",
    period: "2022 - 2024",
    description: "Advanced studies in UX/UI Design and Interactive Media.",
    achievements: ["Outstanding Thesis", "Research Publication", "GPA: 3.9/4.0"],
  },
];

export function Education() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Education</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            My academic journey and achievements
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-500 to-pink-500" />

          <div className="space-y-12">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1">
                  <Card className="p-8 hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-start gap-4">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 360 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0"
                      >
                        <GraduationCap className="h-6 w-6 text-white" />
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="mb-2">{edu.degree}</h3>
                        <p className="mb-4">{edu.institution}</p>
                        <div className="flex flex-wrap gap-4 mb-4 text-slate-600">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span>{edu.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>{edu.period}</span>
                          </div>
                        </div>
                        <p className="text-slate-600 mb-4">{edu.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {edu.achievements.map((achievement) => (
                            <span
                              key={achievement}
                              className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full"
                            >
                              {achievement}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Timeline dot */}
                <div className="hidden md:block relative z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    className="w-6 h-6 bg-white border-4 border-purple-500 rounded-full"
                  />
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
