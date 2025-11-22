import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { Card } from "./ui/card";
import { User, Heart, Target } from "lucide-react";

export function About() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const cards = [
    {
      icon: User,
      title: "Who I Am",
      description: "A passionate creator with a love for both art and technology, always seeking to blend creativity with innovation.",
    },
    {
      icon: Heart,
      title: "What I Love",
      description: "Drawing, design, and development. I believe in the power of visual storytelling and user-centered experiences.",
    },
    {
      icon: Target,
      title: "My Goal",
      description: "To create meaningful work that inspires others and makes a positive impact in the digital world.",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">About Me</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Get to know more about who I am and what drives my passion
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="p-8 hover:shadow-xl transition-shadow duration-300 h-full">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6"
                >
                  <card.icon className="h-8 w-8 text-white" />
                </motion.div>
                <h3 className="mb-4">{card.title}</h3>
                <p className="text-slate-600">{card.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
