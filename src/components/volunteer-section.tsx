import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Heart, Users, Code, Award } from 'lucide-react';

interface VolunteerRole {
  id: number;
  title: string;
  organization: string;
  period: string;
  description: string;
  impact: string;
  icon: typeof Heart;
}

export function VolunteerSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const volunteerRoles: VolunteerRole[] = [
    {
      id: 1,
      title: 'Tech Mentor',
      organization: 'Code for Good',
      period: '2022 - Present',
      description: 'Teaching coding fundamentals to underserved communities',
      impact: '50+ students mentored',
      icon: Code
    },
    {
      id: 2,
      title: 'Workshop Leader',
      organization: 'Girls Who Code',
      period: '2021 - Present',
      description: 'Leading web development workshops for young women',
      impact: '30+ workshops conducted',
      icon: Users
    },
    {
      id: 3,
      title: 'Hackathon Organizer',
      organization: 'Local Tech Community',
      period: '2020 - 2023',
      description: 'Organizing and judging community hackathon events',
      impact: '500+ participants reached',
      icon: Award
    },
    {
      id: 4,
      title: 'Open Source Contributor',
      organization: 'Various Projects',
      period: '2019 - Present',
      description: 'Contributing to open source projects and helping maintainers',
      impact: '100+ contributions',
      icon: Heart
    }
  ];

  return (
    <section id="volunteer" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <div className="text-cyan-400 mb-4 tracking-widest text-sm">COMMUNITY MISSIONS</div>
          <h2 className="text-white mb-4">VOLUNTEER & IMPACT</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Giving back to the community through technology and mentorship
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {volunteerRoles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 50, rotateY: -20 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, rotateY: 5 }}
              className="relative group perspective-1000"
            >
              <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-cyan-400/30 p-8 relative overflow-hidden hover:border-cyan-400 transition-all h-full">
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity"
                />

                {/* Corner decorations */}
                <div className="absolute top-0 right-0 w-16 h-16">
                  <div className="absolute top-0 right-0 w-full h-full border-r-2 border-t-2 border-cyan-400/30 group-hover:border-cyan-400 transition-colors" />
                </div>
                <div className="absolute bottom-0 left-0 w-16 h-16">
                  <div className="absolute bottom-0 left-0 w-full h-full border-l-2 border-b-2 border-cyan-400/30 group-hover:border-cyan-400 transition-colors" />
                </div>

                {/* Icon */}
                <motion.div
                  className="relative mb-6"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 p-0.5">
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                      <role.icon className="w-8 h-8 text-cyan-400" />
                    </div>
                  </div>
                  <motion.div
                    className="absolute inset-0 rounded-full bg-cyan-400 blur-xl opacity-0 group-hover:opacity-30"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>

                {/* Content */}
                <div className="relative z-10 text-center">
                  <h3 className="text-white mb-2">{role.title}</h3>
                  <div className="text-cyan-400 text-sm mb-4">{role.organization}</div>
                  
                  <div className="text-slate-400 text-xs mb-4 flex items-center justify-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                    {role.period}
                  </div>

                  <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                    {role.description}
                  </p>

                  {/* Impact badge */}
                  <motion.div
                    className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-xs"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Heart className="w-3 h-3" />
                    {role.impact}
                  </motion.div>
                </div>

                {/* Particle effects on hover */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                      style={{
                        left: `${20 + i * 20}%`,
                        top: '50%'
                      }}
                      animate={{
                        y: [0, -30, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.2
                      }}
                    />
                  ))}
                </motion.div>

                {/* Scan line */}
                <motion.div
                  className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100"
                  animate={{ y: [0, 300] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional impact stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { value: '500+', label: 'People Helped' },
            { value: '100+', label: 'Hours Volunteered' },
            { value: '30+', label: 'Events Organized' },
            { value: '50+', label: 'Students Mentored' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
              className="text-center p-6 bg-slate-900/50 border border-cyan-400/30 relative overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/10 to-cyan-400/0"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
              />
              <div className="text-white text-3xl mb-2">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
