import { type JobApplication, type JobColumn } from '../types/job';
import { JobCard } from './JobCard';
import { Plus } from 'lucide-react';

interface KanbanColumnProps {
  column: JobColumn;
  jobs: JobApplication[];
  onAddJob: (status: JobColumn['id']) => void;
  onEditJob: (job: JobApplication) => void;
  onDeleteJob: (id: string) => void;
  onDropJob: (jobId: string, newStatus: JobColumn['id']) => void;
}

export function KanbanColumn({
  column,
  jobs,
  onAddJob,
  onEditJob,
  onDeleteJob,
  onDropJob,
}: KanbanColumnProps) {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const jobId = e.dataTransfer.getData('jobId');
    if (jobId) {
      onDropJob(jobId, column.id);
    }
  };

  const handleDragStart = (e: React.DragEvent, jobId: string) => {
    e.dataTransfer.setData('jobId', jobId);
  };

  return (
    <div className="flex flex-col h-full min-w-[280px] w-full max-w-[320px]">
      {/* Column Header */}
      <div className={`${column.color} text-white px-4 py-3 rounded-t-lg flex justify-between items-center`}>
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-sm">{column.title}</h2>
          <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
            {jobs.length}
          </span>
        </div>
        <button
          onClick={() => onAddJob(column.id)}
          className="p-1 hover:bg-white/20 rounded transition-colors"
          title="Add new job"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Column Body */}
      <div
        className="flex-1 bg-gray-100 rounded-b-lg p-3 kanban-column overflow-y-auto"
        style={{ maxHeight: 'calc(100vh - 200px)' }}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {jobs.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">
            <p>No jobs yet</p>
            <button
              onClick={() => onAddJob(column.id)}
              className="mt-2 text-blue-500 hover:text-blue-600 font-medium"
            >
              + Add one
            </button>
          </div>
        ) : (
          jobs.map(job => (
            <div
              key={job.id}
              draggable
              onDragStart={(e) => handleDragStart(e, job.id)}
            >
              <JobCard
                job={job}
                onEdit={onEditJob}
                onDelete={onDeleteJob}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
