import { SectionTitle } from './UI/SectionTitle';
import { GlassCard } from './UI/GlassCard';
import { Terminal, Layout, Database, Languages } from 'lucide-react';

const skills = [
  {
    category: "Programming",
    icon: Terminal,
    items: ["Java", "Python (Basics)"]
  },
  {
    category: "Design",
    icon: Layout,
    items: ["UI/UX Designing", "Figma", "Prototyping"]
  },
  {
    category: "Database",
    icon: Database,
    items: ["SQL"]
  },
  {
    category: "Languages",
    icon: Languages,
    items: ["Tamil", "English"]
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <SectionTitle title="Skills & Expertise" subtitle="My technical toolkit and creative capabilities" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <GlassCard key={index} delay={index * 0.1} className="h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                  <skill.icon size={20} />
                </div>
                <h3 className="font-bold text-lg">{skill.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded-full text-gray-300 hover:bg-white/10 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
