import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { Palette, Camera, Music, Book, Plane, Coffee } from "lucide-react";

const hobbies = [
  { icon: Palette, name: "Drawing", color: "from-pink-500 to-rose-500" },
  { icon: Camera, name: "Photography", color: "from-purple-500 to-indigo-500" },
  { icon: Music, name: "Music", color: "from-blue-500 to-cyan-500" },
  { icon: Book, name: "Reading", color: "from-green-500 to-emerald-500" },
  { icon: Plane, name: "Traveling", color: "from-orange-500 to-amber-500" },
  { icon: Coffee, name: "Coffee Art", color: "from-yellow-500 to-orange-500" },
];

export function Hobbies() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Hobbies & Interests</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Things I love to do in my free time
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={hobby.name}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: "spring",
                stiffness: 260,
                damping: 20,
              }}
              whileHover={{ scale: 1.1, y: -10 }}
              className="cursor-pointer"
            >
              <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 bg-gradient-to-br ${hobby.color} rounded-2xl flex items-center justify-center`}
                >
                  <hobby.icon className="h-8 w-8 text-white" />
                </motion.div>
                <p className="text-center">{hobby.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
