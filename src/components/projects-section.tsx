import { motion, useInView, AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';
import { ExternalLink, Github, Code2, Users, TrendingUp, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  live: string;
  stats: {
    users: string;
    performance: string;
    uptime: string;
  };
  metrics: Array<{ name: string; value: number }>;
}

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack marketplace with real-time inventory management, payment integration, and advanced analytics dashboard.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBwbGF0Zm9ybXxlbnwxfHx8fDE3NjQxNDA0MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      github: 'https://github.com',
      live: 'https://demo.com',
      stats: {
        users: '10K+',
        performance: '98/100',
        uptime: '99.9%'
      },
      metrics: [
        { name: 'Jan', value: 4000 },
        { name: 'Feb', value: 3000 },
        { name: 'Mar', value: 5000 },
        { name: 'Apr', value: 7000 }
      ]
    },
    {
      id: 2,
      title: 'AI Chat Application',
      description: 'Real-time messaging platform with AI-powered responses, file sharing, and end-to-end encryption.',
      tech: ['Next.js', 'OpenAI', 'Socket.io', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1662974770404-468fd9660389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGF0JTIwYXBwbGljYXRpb258ZW58MXx8fHwxNzY0MDg4MzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      github: 'https://github.com',
      live: 'https://demo.com',
      stats: {
        users: '5K+',
        performance: '95/100',
        uptime: '99.8%'
      },
      metrics: [
        { name: 'Jan', value: 2000 },
        { name: 'Feb', value: 3500 },
        { name: 'Mar', value: 4200 },
        { name: 'Apr', value: 5800 }
      ]
    },
    {
      id: 3,
      title: 'Task Management System',
      description: 'Collaborative project management tool with kanban boards, time tracking, and team analytics.',
      tech: ['React', 'Express', 'MongoDB', 'Redis'],
      image: 'https://images.unsplash.com/photo-1649478680984-01586ce84ac0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9qZWN0JTIwbWFuYWdlbWVudHxlbnwxfHx8fDE3NjQxMDY4OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      github: 'https://github.com',
      live: 'https://demo.com',
      stats: {
        users: '8K+',
        performance: '97/100',
        uptime: '99.9%'
      },
      metrics: [
        { name: 'Jan', value: 3000 },
        { name: 'Feb', value: 4500 },
        { name: 'Mar', value: 5500 },
        { name: 'Apr', value: 6500 }
      ]
    },
    {
      id: 4,
      title: 'Analytics Dashboard',
      description: 'Real-time data visualization platform with customizable widgets and advanced reporting capabilities.',
      tech: ['TypeScript', 'D3.js', 'Node.js', 'TimescaleDB'],
      image: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFseXRpY3MlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzY0MDQ5MzYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      github: 'https://github.com',
      live: 'https://demo.com',
      stats: {
        users: '3K+',
        performance: '96/100',
        uptime: '99.7%'
      },
      metrics: [
        { name: 'Jan', value: 1500 },
        { name: 'Feb', value: 2200 },
        { name: 'Mar', value: 3100 },
        { name: 'Apr', value: 4000 }
      ]
    }
  ];

  return (
    <section id="projects" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <div className="text-cyan-400 mb-4 tracking-widest text-sm">MISSION DOSSIERS</div>
          <h2 className="text-white mb-4">FEATURED PROJECTS</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A collection of successful missions showcasing technical expertise and innovation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-cyan-400/30 overflow-hidden hover:border-cyan-400 transition-all">
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden bg-slate-800">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20" />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                    initial={{ opacity: 0.6 }}
                    whileHover={{ opacity: 0.3 }}
                  />
                  
                  {/* Mission ID overlay */}
                  <div className="absolute top-4 left-4 px-4 py-2 bg-black/70 border border-cyan-400/50 text-cyan-400 text-sm backdrop-blur-sm">
                    MISSION #{project.id.toString().padStart(3, '0')}
                  </div>

                  {/* Hover effect */}
                  <motion.div
                    className="absolute inset-0 bg-cyan-400/10"
                    initial={{ opacity: 0, scale: 0 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm mb-6 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-slate-800 border border-cyan-400/30 text-cyan-400 text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <Users className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                      <div className="text-white text-sm">{project.stats.users}</div>
                      <div className="text-slate-500 text-xs">Users</div>
                    </div>
                    <div className="text-center">
                      <TrendingUp className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                      <div className="text-white text-sm">{project.stats.performance}</div>
                      <div className="text-slate-500 text-xs">Score</div>
                    </div>
                    <div className="text-center">
                      <Zap className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                      <div className="text-white text-sm">{project.stats.uptime}</div>
                      <div className="text-slate-500 text-xs">Uptime</div>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 py-2 px-4 bg-slate-800 border border-cyan-400/30 text-cyan-400 text-center hover:bg-cyan-400 hover:text-black transition-all flex items-center justify-center gap-2"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                    <a
                      href={project.live}
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 py-2 px-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-center hover:from-cyan-400 hover:to-blue-500 transition-all flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live
                    </a>
                  </div>
                </div>

                {/* Animated corner accents */}
                <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-cyan-400/50 group-hover:border-cyan-400 transition-colors" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-cyan-400/50 group-hover:border-cyan-400 transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-slate-900 border-2 border-cyan-400 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 text-cyan-400 hover:text-white text-2xl z-10"
              >
                ×
              </button>

              {/* Header */}
              <div className="p-8 border-b border-cyan-400/30">
                <div className="text-cyan-400 mb-2 text-sm tracking-widest">
                  MISSION #{selectedProject.id.toString().padStart(3, '0')} - DETAILED ANALYSIS
                </div>
                <h3 className="text-white mb-4">{selectedProject.title}</h3>
                <p className="text-slate-400">{selectedProject.description}</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-6 p-8 border-b border-cyan-400/30">
                <div className="text-center p-6 bg-slate-800/50 border border-cyan-400/30">
                  <Users className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                  <div className="text-white text-2xl mb-1">{selectedProject.stats.users}</div>
                  <div className="text-slate-400 text-sm">Active Users</div>
                </div>
                <div className="text-center p-6 bg-slate-800/50 border border-cyan-400/30">
                  <TrendingUp className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                  <div className="text-white text-2xl mb-1">{selectedProject.stats.performance}</div>
                  <div className="text-slate-400 text-sm">Performance</div>
                </div>
                <div className="text-center p-6 bg-slate-800/50 border border-cyan-400/30">
                  <Zap className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                  <div className="text-white text-2xl mb-1">{selectedProject.stats.uptime}</div>
                  <div className="text-slate-400 text-sm">Uptime</div>
                </div>
              </div>

              {/* Metrics Chart */}
              <div className="p-8">
                <h4 className="text-white mb-6">User Growth Metrics</h4>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={selectedProject.metrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="name" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        border: '1px solid #22d3ee',
                        borderRadius: '0'
                      }}
                    />
                    <Bar dataKey="value" fill="#22d3ee" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Tech Stack */}
              <div className="p-8 border-t border-cyan-400/30">
                <h4 className="text-white mb-4">Technology Stack</h4>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-slate-800 border border-cyan-400/30 text-cyan-400"
                    >
                      <Code2 className="inline-block w-4 h-4 mr-2" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}