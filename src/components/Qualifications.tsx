import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { Award, Star, Trophy } from "lucide-react";
import { Card } from "./ui/card";

const qualifications = [
  {
    icon: Trophy,
    title: "Professional Designer",
    organization: "Design Association",
    year: "2023",
    description: "Certified professional with expertise in visual communication and digital design.",
  },
  {
    icon: Award,
    title: "UX/UI Specialist",
    organization: "UX Institute",
    year: "2022",
    description: "Advanced certification in user experience and interface design principles.",
  },
  {
    icon: Star,
    title: "Web Development Expert",
    organization: "Tech Academy",
    year: "2021",
    description: "Comprehensive training in modern web technologies and frameworks.",
  },
  {
    icon: Award,
    title: "Digital Art Certification",
    organization: "Art Guild",
    year: "2020",
    description: "Recognition for excellence in digital illustration and creative artwork.",
  },
];

export function Qualifications() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Qualifications</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Professional certifications and recognitions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {qualifications.map((qual, index) => (
            <motion.div
              key={qual.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Card className="p-8 hover:shadow-xl transition-all duration-300 h-full relative overflow-hidden">
                <motion.div
                  className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-bl-full"
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring" }}
                />
                <div className="relative">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6"
                  >
                    <qual.icon className="h-8 w-8 text-white" />
                  </motion.div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="flex-1">{qual.title}</h3>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
                      {qual.year}
                    </span>
                  </div>
                  <p className="mb-3 text-purple-600">{qual.organization}</p>
                  <p className="text-slate-600">{qual.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
