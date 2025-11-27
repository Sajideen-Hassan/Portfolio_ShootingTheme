import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { User, MapPin, Mail, Briefcase, Code2 } from 'lucide-react';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = [
    { label: 'Years Experience', value: '3+', icon: Briefcase },
    { label: 'Projects Completed', value: '25+', icon: Code2 },
    { label: 'Technologies', value: '15+', icon: Code2 },
    { label: 'Clients Satisfied', value: '10+', icon: User }
  ];

  return (
    <section id="about" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <div className="text-cyan-400 mb-4 tracking-widest text-sm">MISSION BRIEFING</div>
          <h2 className="text-white mb-4">ABOUT THE DEVELOPER</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-slate-900/50 to-slate-800/50 border border-cyan-400/30 p-8 backdrop-blur-sm">
              {/* Glowing corner effects */}
              <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-cyan-400" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-cyan-400" />
              
              <motion.div
                animate={{ boxShadow: ['0 0 20px rgba(0, 255, 255, 0.3)', '0 0 40px rgba(0, 255, 255, 0.5)', '0 0 20px rgba(0, 255, 255, 0.3)'] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 p-1"
              >
                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                  <User className="w-24 h-24 text-cyan-400" />
                </div>
              </motion.div>

              <div className="text-center space-y-4">
                <h3 className="text-white">Full Stack Developer</h3>
                <div className="flex items-center justify-center gap-2 text-slate-400">
                  <MapPin className="w-4 h-4" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-slate-400">
                  <Mail className="w-4 h-4" />
                  <span>developer@mission.com</span>
                </div>
              </div>

              {/* Animated scan line */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent"
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                style={{ pointerEvents: 'none' }}
              />
            </div>
          </motion.div>

          {/* About Text & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="text-slate-300 space-y-4">
              <p>
                Passionate full-stack developer specializing in building exceptional digital experiences. 
                With expertise in modern web technologies and a keen eye for design, I transform complex 
                problems into elegant, user-friendly solutions.
              </p>
              <p>
                My mission is to create innovative applications that make a difference. From concept to 
                deployment, I bring ideas to life with clean code, cutting-edge technology, and a 
                commitment to excellence.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  className="bg-slate-900/50 border border-cyan-400/30 p-6 relative overflow-hidden group hover:border-cyan-400 transition-colors"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/10 to-cyan-400/0"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                  />
                  <stat.icon className="w-8 h-8 text-cyan-400 mb-3" />
                  <div className="text-white text-2xl mb-1">{stat.value}</div>
                  <div className="text-slate-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
