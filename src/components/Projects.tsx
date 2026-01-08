import { SectionTitle } from './UI/SectionTitle';
import { GlassCard } from './UI/GlassCard';
import { ExternalLink, Figma } from 'lucide-react';

const projects = [
  {
    title: "IoT-Enabled Hydroponics Using Fish Tank Water",
    subtitle: "Smart Approach to Sustainable Plant Growth",
    type: "Project",
    description: "This research creates an IoT-enabled hydroponic system that uses nutrient-rich water from fish tanks to grow plants like lettuce, spinach, mint, and tomatoes. The system includes automatic fish feeding and real-time monitoring of water quality (pH, temperature) through sensors and microcontrollers. It maintains ideal growth conditions by automatically controlling water flow and lighting while keeping fish healthy. The fish waste naturally turns into nutrients that benefit plant growth, eliminating the need for chemical fertilizers."
  },
  {
    title: "KEC Hackathon 2025",
    subtitle: "Virtual Reality for Rehabilitation",
    type: "Hackathon",
    description: "Presented a project on 'Virtual Reality for Rehabilitation' in Kongu Engineering College. Conducted in-depth research and analysis for the Virtual Reality for Rehabilitation project ensuring alignment with current technological advancements and rehabilitation practices."
  },
  {
    title: "Virtual Reality",
    subtitle: "KSR Engineering College, Tiruchengode",
    type: "Paper Presentation",
    description: "Presented a paper on 'Virtual Reality' demonstrating expertise in emerging technologies and their applications."
  },
  {
    title: "Edge Computing",
    subtitle: "Karpagam Institute of Technology, Coimbatore",
    type: "Paper Presentation",
    description: "Presented a paper on 'Edge Computing', showcasing understanding of distributed computing architectures and their real-world implementations."
  }
];

const figmaDesigns = [
  {
    title: "E-commerce Shop UI",
    description: "A modern e-commerce interface design with focus on user experience and product showcase.",
    link: "https://www.figma.com/proto/bVAdPQdCDCWIDR2j6Y3bkQ/Shop?node-id=0-1&t=IrGKA20FnEcgVafa-1"
  },
  {
    title: "Music Streaming App",
    description: "UI/UX design for a YouTube Music inspired streaming application with modern aesthetics.",
    link: "https://www.figma.com/proto/Yt0sR9v29XINxC6I8F0zpi/YT-Music?node-id=0-1&t=gXhhwCXVfrxCFz5R-1"
  },
  {
    title: "Poster Design",
    description: "Clean and professional portfolio website design showcasing work and skills.",
    link: "https://www.figma.com/proto/XGvXH1aJe1vfVwGNX1T2cc/Untitled?t=gXhhwCXVfrxCFz5R-1"
  },
  {
    title: "Mobile App Design",
    description: "Modern mobile application interface with intuitive navigation and user flow.",
    link: "https://www.figma.com/proto/t23dWeRRMTMnzqhZ4T3VP2/Untitled?t=gXhhwCXVfrxCFz5R-1"
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <SectionTitle title="Projects & Presentations" subtitle="Showcasing innovation and research" />
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const accentColor = (project as any).accentColor;
            
            const badgeStyle = accentColor 
              ? { backgroundColor: `${accentColor}20`, color: accentColor, borderColor: `${accentColor}30` }
              : { backgroundColor: 'rgba(139, 92, 246, 0.2)', color: '#c4b5fd' }; 

            const titleStyle = accentColor
              ? { color: accentColor }
              : { color: 'white' };

            return (
              <GlassCard key={index} delay={index * 0.1} className="flex flex-col h-full group">
                <div className="flex justify-between items-start mb-4">
                  <span 
                    className="px-3 py-1 text-xs font-medium rounded-full border border-transparent"
                    style={badgeStyle}
                  >
                    {project.type}
                  </span>
                  <ExternalLink size={18} className="text-gray-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-1" style={titleStyle}>
                  {project.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4">{project.subtitle}</p>
                <p className="text-gray-300 leading-relaxed text-sm">{project.description}</p>
              </GlassCard>
            );
          })}
        </div>

        {/* UI/UX Designs Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">UI/UX Designs</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {figmaDesigns.map((design, index) => (
              <a 
                href={design.link} 
                target="_blank" 
                rel="noopener noreferrer"
                key={`design-${index}`}
                className="group"
              >
                <GlassCard 
                  delay={(projects.length + index) * 0.1} 
                  className="flex flex-col h-full transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/20"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Figma size={20} className="text-violet-400" />
                      <span className="text-sm text-violet-400">Figma Design</span>
                    </div>
                    <ExternalLink size={16} className="text-gray-500 group-hover:text-violet-400 transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-violet-300 transition-colors">
                    {design.title}
                  </h3>
                  <p className="text-gray-300 text-sm">{design.description}</p>
                  <div className="mt-3 text-xs text-violet-400 flex items-center">
                    View on Figma
                    <svg className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </GlassCard>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};