import { useJobs } from '../hooks/useJobs';
import { 
  Briefcase, 
  Send, 
  MessageCircle, 
  CheckCircle, 
  XCircle,
  TrendingUp,
  Calendar
} from 'lucide-react';

interface DashboardProps {
  stats: ReturnType<typeof useJobs>['getStats'];
}

export function Dashboard({ stats }: DashboardProps) {
  const {
    total,
    applied,
    interview,
    offer,
    rejected,
    responseRate,
    successRate,
  } = stats();

  const statCards = [
    { 
      title: 'Total Applications', 
      value: total, 
      icon: Briefcase, 
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    { 
      title: 'Applied', 
      value: applied, 
      icon: Send, 
      color: 'bg-gray-500',
      textColor: 'text-gray-600',
      bgColor: 'bg-gray-50'
    },
    { 
      title: 'Interviews', 
      value: interview, 
      icon: MessageCircle, 
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    { 
      title: 'Offers', 
      value: offer, 
      icon: CheckCircle, 
      color: 'bg-green-500',
      textColor: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    { 
      title: 'Rejected', 
      value: rejected, 
      icon: XCircle, 
      color: 'bg-red-500',
      textColor: 'text-red-600',
      bgColor: 'bg-red-50'
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Job Search Dashboard</h2>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Calendar size={16} />
          <span>{new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
        {statCards.map((stat) => (
          <div key={stat.title} className={`${stat.bgColor} rounded-lg p-4`}>
            <div className="flex items-center gap-2 mb-2">
              <div className={`${stat.color} p-1.5 rounded-lg`}>
                <stat.icon size={16} className="text-white" />
              </div>
              <span className="text-xs text-gray-600 font-medium">{stat.title}</span>
            </div>
            <p className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Progress Bars */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <TrendingUp size={16} />
              Response Rate
            </span>
            <span className="text-sm font-semibold text-gray-900">{responseRate}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${responseRate}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Percentage of applications that received any response
          </p>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <CheckCircle size={16} />
              Success Rate
            </span>
            <span className="text-sm font-semibold text-gray-900">{successRate}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500 rounded-full transition-all duration-500"
              style={{ width: `${successRate}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Percentage of applications that resulted in an offer
          </p>
        </div>
      </div>
    </div>
  );
}
