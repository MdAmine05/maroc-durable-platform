
import React from 'react';
import { BookOpen, Users, Star } from 'lucide-react';

const StatsCard = ({ icon: Icon, title, value, trend, color }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <h3 className="text-2xl font-bold mt-1">{value}</h3>
          {trend && (
            <p className={`text-xs mt-1 ${
              trend > 0 ? 'text-green-500' : trend < 0 ? 'text-red-500' : 'text-gray-500'
            }`}>
              {trend > 0 ? '+' : ''}{trend}% depuis le mois dernier
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
};

const StatsCards = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <StatsCard 
        icon={BookOpen}
        title="Total de cours publiés"
        value={stats.totalCourses}
        trend={stats.coursesTrend}
        color="bg-brand-teal"
      />
      <StatsCard 
        icon={Users}
        title="Total d'apprenants"
        value={stats.totalStudents}
        trend={stats.studentsTrend}
        color="bg-brand-blue"
      />
      <StatsCard 
        icon={Star}
        title="Note moyenne"
        value={`${stats.averageRating.toFixed(1)}/5`}
        trend={stats.ratingTrend}
        color="bg-brand-sun"
      />
    </div>
  );
};

export default StatsCards;
