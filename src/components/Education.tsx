import { SectionTitle } from './UI/SectionTitle';
import { GlassCard } from './UI/GlassCard';
import { GraduationCap, Calendar } from 'lucide-react';

export const Education = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <SectionTitle title="Education" />
        
        <div className="max-w-4xl mx-auto space-y-6">
          <GlassCard className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between p-8">
            <div>
              <div className="flex items-center gap-2 text-violet-400 mb-2">
                <GraduationCap size={20} />
                <span className="font-medium">Bachelor of Science - Software Systems</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Kongu Engineering College, Perundurai, Erode</h3>
              <div className="mt-4 inline-block px-3 py-1 bg-green-500/10 text-green-400 text-sm rounded-full border border-green-500/20">
                GPA: 8.06
              </div>
            </div>
            <div className="flex items-center gap-2 text-gray-500 bg-white/5 px-4 py-2 rounded-full">
              <Calendar size={16} />
              <span>2023 – 2026</span>
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between p-8">
            <div>
              <div className="flex items-center gap-2 text-blue-400 mb-2">
                <GraduationCap size={20} />
                <span className="font-medium">High Secondary Education</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">J.K.K.Rangammal Girls Higher Secondary School</h3>
              <div className="mt-4 inline-block px-3 py-1 bg-blue-500/10 text-blue-400 text-sm rounded-full border border-blue-500/20">
                Percentage: 75.16
              </div>
            </div>
            <div className="flex items-center gap-2 text-gray-500 bg-white/5 px-4 py-2 rounded-full">
              <Calendar size={16} />
              <span>2022 – 2023</span>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};
