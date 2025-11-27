import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Award, Megaphone, Users, TrendingUp } from 'lucide-react';

interface AmbassadorRole {
  id: number;
  organization: string;
  role: string;
  period: string;
  achievements: string[];
  stats: {
    reach: string;
    events: string;
    engagement: string;
  };
}

export function AmbassadorSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const ambassadorRoles: AmbassadorRole[] = [
    {
      id: 1,
      organization: 'GitHub',
      role: 'Campus Expert',
      period: '2022 - Present',
      achievements: [
        'Organized 15+ workshops on open source contribution',
        'Built a community of 200+ student developers',
        'Led hackathon initiatives reaching 500+ participants'
      ],
      stats: {
        reach: '500+',
        events: '15',
        engagement: '95%'
      }
    },
    {
      id: 2,
      organization: 'Microsoft',
      role: 'Student Ambassador',
      period: '2021 - 2023',
      achievements: [
        'Conducted Azure workshops for 300+ students',
        'Created technical content with 10K+ views',
        'Represented Microsoft at 8 tech conferences'
      ],
      stats: {
        reach: '300+',
        events: '12',
        engagement: '92%'
      }
    },
    {
      id: 3,
      organization: 'AWS',
      role: 'Cloud Ambassador',
      period: '2021 - 2022',
      achievements: [
        'Delivered cloud computing seminars to 250+ students',
        'Published 20+ technical articles on AWS services',
        'Achieved AWS Solutions Architect certification'
      ],
      stats: {
        reach: '250+',
        events: '10',
        engagement: '90%'
      }
    }
  ];

  return (
    <section id="ambassador" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <div className="text-cyan-400 mb-4 tracking-widest text-sm">LEADERSHIP ROLES</div>
          <h2 className="text-white mb-4">CAMPUS AMBASSADOR</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Representing leading tech companies and fostering developer communities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {ambassadorRoles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              onHoverStart={() => setSelectedId(role.id)}
              onHoverEnd={() => setSelectedId(null)}
              className="relative group"
            >
              {/* Holographic card effect */}
              <motion.div
                className="relative bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-2 border-cyan-400/30 p-8 overflow-hidden hover:border-cyan-400 transition-all"
                whileHover={{ 
                  rotateY: 5,
                  rotateX: 5,
                  z: 50
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Holographic overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 100%'],
                  }}
                  transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
                />

                {/* ID Badge Header */}
                <div className="relative mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-cyan-400 text-xs tracking-widest">AMBASSADOR ID</div>
                    <div className="text-cyan-400 text-xs">#{role.id.toString().padStart(4, '0')}</div>
                  </div>
                  
                  <div className="relative">
                    {/* Organization badge */}
                    <motion.div
                      className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 p-0.5"
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                        <Award className="w-10 h-10 text-cyan-400" />
                      </div>
                    </motion.div>

                    {/* Animated ring */}
                    {selectedId === role.id && (
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.2, opacity: [0.5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <div className="w-24 h-24 rounded-full border-2 border-cyan-400" />
                      </motion.div>
                    )}
                  </div>

                  <h3 className="text-white text-center mb-1">{role.organization}</h3>
                  <div className="text-cyan-400 text-center text-sm mb-2">{role.role}</div>
                  <div className="text-slate-500 text-center text-xs">{role.period}</div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent mb-6" />

                {/* Achievements */}
                <div className="mb-6">
                  <div className="text-slate-400 text-xs mb-3 flex items-center gap-2">
                    <Megaphone className="w-3 h-3" />
                    KEY ACHIEVEMENTS
                  </div>
                  <ul className="space-y-2">
                    {role.achievements.map((achievement, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: index * 0.2 + i * 0.1 }}
                        className="text-slate-300 text-sm flex items-start gap-2"
                      >
                        <span className="text-cyan-400 mt-1">▹</span>
                        <span className="flex-1">{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center p-3 bg-slate-800/50 border border-cyan-400/20 relative overflow-hidden group/stat">
                    <motion.div
                      className="absolute inset-0 bg-cyan-400/10"
                      initial={{ y: '100%' }}
                      whileHover={{ y: '0%' }}
                      transition={{ duration: 0.3 }}
                    />
                    <Users className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                    <div className="text-white text-sm relative z-10">{role.stats.reach}</div>
                    <div className="text-slate-500 text-xs relative z-10">Reach</div>
                  </div>
                  
                  <div className="text-center p-3 bg-slate-800/50 border border-cyan-400/20 relative overflow-hidden group/stat">
                    <motion.div
                      className="absolute inset-0 bg-cyan-400/10"
                      initial={{ y: '100%' }}
                      whileHover={{ y: '0%' }}
                      transition={{ duration: 0.3 }}
                    />
                    <Award className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                    <div className="text-white text-sm relative z-10">{role.stats.events}</div>
                    <div className="text-slate-500 text-xs relative z-10">Events</div>
                  </div>
                  
                  <div className="text-center p-3 bg-slate-800/50 border border-cyan-400/20 relative overflow-hidden group/stat">
                    <motion.div
                      className="absolute inset-0 bg-cyan-400/10"
                      initial={{ y: '100%' }}
                      whileHover={{ y: '0%' }}
                      transition={{ duration: 0.3 }}
                    />
                    <TrendingUp className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                    <div className="text-white text-sm relative z-10">{role.stats.engagement}</div>
                    <div className="text-slate-500 text-xs relative z-10">Rate</div>
                  </div>
                </div>

                {/* Corner accents with animation */}
                <div className="absolute top-0 left-0 w-20 h-20">
                  <motion.div
                    className="absolute top-0 left-0 w-full h-full border-l-2 border-t-2 border-cyan-400/50 group-hover:border-cyan-400 transition-colors"
                    animate={selectedId === role.id ? {
                      borderColor: ['rgba(34, 211, 238, 0.5)', 'rgba(34, 211, 238, 1)', 'rgba(34, 211, 238, 0.5)']
                    } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                </div>
                <div className="absolute bottom-0 right-0 w-20 h-20">
                  <motion.div
                    className="absolute bottom-0 right-0 w-full h-full border-r-2 border-b-2 border-cyan-400/50 group-hover:border-cyan-400 transition-colors"
                    animate={selectedId === role.id ? {
                      borderColor: ['rgba(34, 211, 238, 0.5)', 'rgba(34, 211, 238, 1)', 'rgba(34, 211, 238, 0.5)']
                    } : {}}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                  />
                </div>

                {/* Scan line effect */}
                {selectedId === role.id && (
                  <motion.div
                    className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                    animate={{ y: [0, 400] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  />
                )}

                {/* Verification badge */}
                <motion.div
                  className="absolute top-4 right-4 w-8 h-8"
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                    <Award className="w-4 h-4 text-white" />
                  </div>
                  {selectedId === role.id && (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-cyan-400 blur-lg"
                      animate={{ opacity: [0.3, 0.7, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
