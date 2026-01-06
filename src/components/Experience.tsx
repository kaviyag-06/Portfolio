import { SectionTitle } from './UI/SectionTitle';
import { GlassCard } from './UI/GlassCard';
import { Briefcase, Award, BadgeCheck } from 'lucide-react';

const experiences = [
  {
    role: "Graphic Design Internship",
    company: "GrowAITech",
    period: "Nov 2024",
    desc: "Successfully completed internship in the domain of Graphic Design, gaining hands-on experience in creating logos, marketing materials, and digital illustrations."
  },
  {
    role: "UI/UX Design Traineeship",
    company: "Maiyyam Academy",
    period: "Jan 2025",
    desc: "Completed comprehensive UI/UX Design traineeship covering user interface and experience design principles."
  }
];

const certifications = [
  "Oracle APEX Cloud Developer – Global Certification",
  "Internet of Things",
  "Virtual Reality & Augmented Reality – Credit Course"
];

export const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="text-violet-400" size={28} />
              <h2 className="text-3xl font-bold text-white">Experience</h2>
            </div>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <GlassCard key={index} delay={index * 0.1} className="relative pl-8 border-l-2 border-l-violet-500/30 rounded-l-none">
                  <div className="absolute left-[-9px] top-8 w-4 h-4 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-blue-400 font-medium">{exp.company}</span>
                    <span className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">{exp.period}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{exp.desc}</p>
                </GlassCard>
              ))}

              {/* Membership Card - Styled exactly like Experience cards */}
              <GlassCard delay={0.3} className="relative pl-8 border-l-2 border-l-violet-500/30 rounded-l-none mt-6">
                <div className="absolute left-[-9px] top-8 w-4 h-4 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                <h3 className="text-xl font-bold text-white">Executive Member</h3>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-blue-400 font-medium">Cultural and Music Club</span>
                  <span className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">Membership</span>
                </div>
                <p className="text-gray-400 text-sm">Active participation in cultural activities and club management.</p>
              </GlassCard>
            </div>
          </div>

          {/* Certifications Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Award className="text-blue-400" size={28} />
              <h2 className="text-3xl font-bold text-white">Certifications</h2>
            </div>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <GlassCard key={index} delay={0.2 + (index * 0.1)} className="flex items-start gap-4 hover:bg-white/10">
                  <BadgeCheck className="text-green-400 shrink-0 mt-1" size={20} />
                  <span className="text-gray-200 font-medium">{cert}</span>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
