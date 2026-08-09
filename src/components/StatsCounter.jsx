import React from 'react';
import { Award, Users, Calendar, Clock } from 'lucide-react';

const stats = [
  {
    id: 'projects',
    value: '100+',
    label: 'Projects Completed',
    description: 'High-quality graphics, banners & reel edits',
    icon: Award,
    color: 'text-red-500',
    bg: 'bg-red-500/10',
  },
  {
    id: 'clients',
    value: '50+',
    label: 'Happy Clients',
    description: 'Businesses, political leaders & creators',
    icon: Users,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },
  {
    id: 'experience',
    value: '5+',
    label: 'Years Experience',
    description: 'Mastery in design & visual strategy',
    icon: Calendar,
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
  },
  {
    id: 'support',
    value: '24×7',
    label: 'Dedicated Support',
    description: 'Always available for urgent updates',
    icon: Clock,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },
];

const StatsCounter = () => {
  return (
    <section className="py-12 bg-zinc-900/50 dark:bg-zinc-950/80 border-y border-zinc-800/80 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="bg-zinc-900 dark:bg-zinc-900/90 border border-zinc-800/80 p-6 rounded-2xl text-center transform hover:-translate-y-1 transition-all duration-300 shadow-xl group"
              >
                <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-zinc-200 dark:text-zinc-300">
                  {stat.label}
                </div>
                <div className="text-xs text-zinc-400 mt-1 font-medium">
                  {stat.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
