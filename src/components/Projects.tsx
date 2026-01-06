import { SectionTitle } from './UI/SectionTitle';
import { GlassCard } from './UI/GlassCard';
import { ExternalLink } from 'lucide-react';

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

export const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <SectionTitle title="Projects & Presentations" subtitle="Showcasing innovation and research" />
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            // Default violet-ish styles since FitNexa (custom color) is removed
            // Keeping logic generic in case custom colors are needed later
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
      </div>
    </section>
  );
};
