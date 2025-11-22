import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

const skillCategories = [
  {
    category: "Design",
    skills: ["Photoshop", "Illustrator", "Figma", "Sketch", "InDesign", "After Effects"],
    color: "from-purple-500 to-pink-500",
  },
  {
    category: "Development",
    skills: ["HTML/CSS", "JavaScript", "React", "TypeScript", "Node.js", "Git"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    category: "Art",
    skills: ["Drawing", "Watercolor", "Sketching", "Digital Art", "Portrait", "Landscape"],
    color: "from-orange-500 to-red-500",
  },
  {
    category: "Other",
    skills: ["Communication", "Team Work", "Problem Solving", "Time Management", "Creativity"],
    color: "from-green-500 to-emerald-500",
  },
];

export function Skills() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Skills & Expertise</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            A diverse set of skills across design, development, and creative arts
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <Card className="p-8 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`h-1 w-16 bg-gradient-to-r ${category.color} rounded-full`} />
                  <h3>{category.category}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <Badge variant="secondary" className="px-4 py-2 cursor-default">
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
