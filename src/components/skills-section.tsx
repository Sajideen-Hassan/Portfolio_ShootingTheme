import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Code2, Database, Server, Wrench, Sparkles } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
  category: string;
}

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories = [
    {
      name: 'Frontend',
      icon: Code2,
      color: 'from-cyan-400 to-blue-500',
      skills: [
        { name: 'React', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Tailwind CSS', level: 92 },
        { name: 'Next.js', level: 88 }
      ]
    },
    {
      name: 'Backend',
      icon: Server,
      color: 'from-purple-400 to-pink-500',
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Express', level: 88 },
        { name: 'REST APIs', level: 92 },
        { name: 'GraphQL', level: 85 }
      ]
    },
    {
      name: 'Database',
      icon: Database,
      color: 'from-green-400 to-emerald-500',
      skills: [
        { name: 'MongoDB', level: 90 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'Redis', level: 80 },
        { name: 'Firebase', level: 88 }
      ]
    },
    {
      name: 'Tools',
      icon: Wrench,
      color: 'from-orange-400 to-red-500',
      skills: [
        { name: 'Git', level: 95 },
        { name: 'Docker', level: 82 },
        { name: 'AWS', level: 80 },
        { name: 'CI/CD', level: 85 }
      ]
    }
  ];

  return (
    <section id="skills" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <div className="text-cyan-400 mb-4 tracking-widest text-sm">WEAPON LOADOUT</div>
          <h2 className="text-white mb-4">SKILLS & TECHNOLOGIES</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A comprehensive arsenal of modern development tools and technologies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="relative"
            >
              {/* Category Card */}
              <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-cyan-400/30 p-8 relative overflow-hidden group hover:border-cyan-400 transition-all">
                {/* Corner accents */}
                <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-cyan-400/50" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2 border-cyan-400/50" />

                {/* Icon */}
                <motion.div
                  className={`w-16 h-16 rounded-full bg-gradient-to-br ${category.color} p-0.5 mb-6 mx-auto`}
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                    <category.icon className="w-8 h-8 text-white" />
                  </div>
                </motion.div>

                <h3 className="text-white text-center mb-8">{category.name}</h3>

                {/* Skills List */}
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skill.name}
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-300 text-sm">{skill.name}</span>
                        <span className="text-cyan-400 text-sm">{skill.level}%</span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="h-2 bg-slate-800 rounded-full overflow-hidden relative">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${category.color} relative`}
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.1 }}
                        >
                          {hoveredSkill === skill.name && (
                            <motion.div
                              className="absolute inset-0 bg-white"
                              animate={{ opacity: [0.3, 0.6, 0.3] }}
                              transition={{ duration: 0.8, repeat: Infinity }}
                            />
                          )}
                        </motion.div>
                      </div>

                      {/* Particle effect on hover */}
                      {hoveredSkill === skill.name && (
                        <>
                          {Array.from({ length: 5 }).map((_, i) => (
                            <motion.div
                              key={i}
                              className={`absolute w-1 h-1 bg-gradient-to-r ${category.color} rounded-full`}
                              style={{
                                left: '50%',
                                top: '50%'
                              }}
                              initial={{ scale: 0, x: 0, y: 0 }}
                              animate={{
                                scale: [0, 1, 0],
                                x: (Math.random() - 0.5) * 100,
                                y: (Math.random() - 0.5) * 100,
                                opacity: [1, 0]
                              }}
                              transition={{ duration: 1, delay: i * 0.1 }}
                            />
                          ))}
                        </>
                      )}
                    </div>
                  ))}
                </div>

                {/* Hover glow effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none`}
                />
                
                {/* Animated scan line */}
                <motion.div
                  className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100"
                  animate={{ y: [0, 300] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating skill badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 flex flex-wrap justify-center gap-4"
        >
          {['Responsive Design', 'Agile', 'TDD', 'Microservices', 'Cloud Architecture'].map((badge, i) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 1 + i * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="px-6 py-3 bg-slate-900/50 border border-cyan-400/30 text-cyan-400 text-sm relative overflow-hidden group cursor-pointer"
            >
              <Sparkles className="inline-block w-4 h-4 mr-2" />
              {badge}
              <motion.div
                className="absolute inset-0 bg-cyan-400/10"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
