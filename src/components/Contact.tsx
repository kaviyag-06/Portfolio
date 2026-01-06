import { SectionTitle } from './UI/SectionTitle';
import { GlassCard } from './UI/GlassCard';
import { Phone, Mail, MapPin } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Footer Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionTitle
          title="Get In Touch"
          subtitle="Let's collaborate on your next project"
        />

        {/* Only Contact Info */}
        <div className="max-w-3xl mx-auto space-y-6">
          <GlassCard className="flex items-center gap-4 p-6">
            <div className="p-4 bg-violet-500/10 rounded-full text-violet-400">
              <Phone size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-400">Phone</p>
              <p className="text-lg font-medium text-white">
                +91 9944392874
              </p>
            </div>
          </GlassCard>

          <GlassCard className="flex items-center gap-4 p-6">
            <div className="p-4 bg-blue-500/10 rounded-full text-blue-400">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-400">Email</p>
              <a
                href="mailto:kaviyag455@gmail.com"
                className="text-lg font-medium text-white hover:text-blue-400 transition-colors"
              >
                kaviyag455@gmail.com
              </a>
            </div>
          </GlassCard>

          <GlassCard className="flex items-center gap-4 p-6">
            <div className="p-4 bg-pink-500/10 rounded-full text-pink-400">
              <MapPin size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-400">Address</p>
              <p className="text-lg font-medium text-white">
                78/G, 2nd Street, Thiruvalluvar Nagar,
                <br />
                Kumarapalayam, Namakkal
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};
