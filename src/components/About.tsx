import { SectionTitle } from './UI/SectionTitle';
import { GlassCard } from './UI/GlassCard';
import { User, Code, Palette, BookOpen } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <SectionTitle title="About Me" />
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <GlassCard className="p-8 md:p-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/20 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
            
            <h3 className="text-2xl font-bold mb-4 text-white">Who am I?</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              I am a UI/UX design enthusiast pursuing a B.Sc in Software Systems at Kongu Engineering College. As a fresher, I am passionate about learning UI/UX design and creating user-friendly, visually appealing digital experiences.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I enjoy exploring design principles, understanding user needs, and continuously improving my skills to grow as a UI/UX designer.
            </p>
          </GlassCard>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Code, label: "Development", desc: "Building robust systems" },
              { icon: Palette, label: "UI/UX Design", desc: "Crafting intuitive interfaces" },
              { icon: BookOpen, label: "Learning", desc: "Always exploring new tech" },
              { icon: User, label: "Leadership", desc: "Club Executive Member" }
            ].map((item, index) => (
              <GlassCard key={index} delay={index * 0.1} className="flex flex-col items-center text-center p-6">
                <div className="p-3 bg-violet-500/10 rounded-lg mb-3 text-violet-400">
                  <item.icon size={24} />
                </div>
                <h4 className="font-semibold text-white mb-1">{item.label}</h4>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
