import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  type: 'work' | 'internship';
}

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const experiences: Experience[] = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      company: 'TechCorp Solutions',
      location: 'San Francisco, CA',
      period: '2023 - Present',
      description: [
        'Led development of microservices architecture serving 100K+ users',
        'Reduced API response time by 40% through optimization',
        'Mentored team of 5 junior developers'
      ],
      type: 'work'
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'Digital Innovations Inc',
      location: 'Remote',
      period: '2021 - 2023',
      description: [
        'Built and deployed 15+ production applications',
        'Implemented CI/CD pipelines reducing deployment time by 60%',
        'Collaborated with cross-functional teams on product strategy'
      ],
      type: 'work'
    },
    {
      id: 3,
      title: 'Software Engineering Intern',
      company: 'StartupX',
      location: 'San Francisco, CA',
      period: 'Summer 2021',
      description: [
        'Developed React components for company dashboard',
        'Wrote comprehensive unit tests achieving 85% coverage',
        'Participated in agile development processes'
      ],
      type: 'internship'
    },
    {
      id: 4,
      title: 'Web Development Intern',
      company: 'Creative Agency',
      location: 'Los Angeles, CA',
      period: 'Summer 2020',
      description: [
        'Created responsive websites for 10+ clients',
        'Improved page load times by 50% through optimization',
        'Assisted in UI/UX design and prototyping'
      ],
      type: 'internship'
    }
  ];

  return (
    <section id="experience" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <div className="text-cyan-400 mb-4 tracking-widest text-sm">MISSION TIMELINE</div>
          <h2 className="text-white mb-4">EXPERIENCE & JOURNEY</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A chronological map of professional milestones and achievements
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto relative">
          {/* Vertical timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-blue-500 to-cyan-400 hidden md:block" />

          {/* Experience items */}
          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 0 ? 'md:text-right' : 'md:flex-row-reverse'
                }`}
                onMouseEnter={() => setHoveredId(exp.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Content */}
                <div className={index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:col-start-2'}>
                  <motion.div
                    className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-cyan-400/30 p-8 relative overflow-hidden group hover:border-cyan-400 transition-all"
                    whileHover={{ scale: 1.02 }}
                  >
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-cyan-400/50" />
                    <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-cyan-400/50" />

                    {/* Type badge */}
                    <div className={`inline-block px-3 py-1 mb-4 text-xs border ${
                      exp.type === 'work' 
                        ? 'bg-cyan-500/10 border-cyan-400/50 text-cyan-400'
                        : 'bg-purple-500/10 border-purple-400/50 text-purple-400'
                    }`}>
                      {exp.type === 'work' ? 'FULL-TIME' : 'INTERNSHIP'}
                    </div>

                    <h3 className="text-white mb-2">{exp.title}</h3>
                    <div className="text-cyan-400 mb-4">{exp.company}</div>

                    <div className="flex items-center gap-4 text-slate-400 text-sm mb-6 flex-wrap">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 text-slate-300">
                      {exp.description.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={hoveredId === exp.id ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start gap-2"
                        >
                          <span className="text-cyan-400 mt-1.5">▹</span>
                          <span className="text-sm">{item}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Hover glow */}
                    <motion.div
                      className="absolute inset-0 bg-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    />

                    {/* Scan line effect */}
                    {hoveredId === exp.id && (
                      <motion.div
                        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                        animate={{ y: [0, 300] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      />
                    )}
                  </motion.div>
                </div>

                {/* Timeline node */}
                <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    className="relative"
                    animate={hoveredId === exp.id ? { scale: 1.5 } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 border-4 border-black relative z-10" />
                    {hoveredId === exp.id && (
                      <>
                        <motion.div
                          className="absolute inset-0 rounded-full bg-cyan-400"
                          animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        <div className="absolute inset-0 rounded-full bg-cyan-400 blur-xl opacity-50" />
                      </>
                    )}
                  </motion.div>
                </div>

                {/* Icon */}
                <div className={`hidden md:flex ${index % 2 === 0 ? 'justify-start md:pl-12' : 'justify-end md:pr-12'}`}>
                  <motion.div
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-900 to-slate-800 border border-cyan-400/30 flex items-center justify-center"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Briefcase className="w-8 h-8 text-cyan-400" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Starting point indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
            className="hidden md:flex absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-full mt-8 flex-col items-center"
          >
            <div className="w-4 h-4 rounded-full bg-cyan-400 mb-2" />
            <div className="text-cyan-400 text-sm">START</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
