import { type JobApplication } from '../types/job';
import { Calendar, FileText, ExternalLink, Trash2, Edit3 } from 'lucide-react';

interface JobCardProps {
  job: JobApplication;
  onEdit: (job: JobApplication) => void;
  onDelete: (id: string) => void;
}

export function JobCard({ job, onEdit, onDelete }: JobCardProps) {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this job application?')) {
      onDelete(job.id);
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(job);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3 hover:shadow-md transition-shadow cursor-move group">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900 text-sm line-clamp-1 flex-1">
          {job.position}
        </h3>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleEdit}
            className="p-1 text-gray-400 hover:text-blue-600 rounded"
            title="Edit"
          >
            <Edit3 size={14} />
          </button>
          <button
            onClick={handleDelete}
            className="p-1 text-gray-400 hover:text-red-600 rounded"
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-700 font-medium mb-2">{job.companyName}</p>

      <div className="space-y-1.5 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <ExternalLink size={12} />
          <span className="line-clamp-1">{job.jobBoard}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <FileText size={12} />
          <span className="line-clamp-1">{job.resumeUsed}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar size={12} />
          <span>{new Date(job.dateApplied).toLocaleDateString()}</span>
        </div>
      </div>

      {job.notes && (
        <div className="mt-2 pt-2 border-t border-gray-100">
          <p className="text-xs text-gray-500 line-clamp-2">{job.notes}</p>
        </div>
      )}
    </div>
  );
}
