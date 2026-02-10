import { useState } from 'react';
import { useJobs } from './hooks/useJobs';
import { type JobApplication, type JobStatus, JOB_COLUMNS } from './types/job';
import { Dashboard } from './components/Dashboard';
import { KanbanColumn } from './components/KanbanColumn';
import { JobModal } from './components/JobModal';
import { Plus, LayoutDashboard, Kanban } from 'lucide-react';

type ViewMode = 'board' | 'dashboard';

function App() {
  const { addJob, updateJob, deleteJob, moveJob, getJobsByStatus, getStats } = useJobs();
  const [viewMode, setViewMode] = useState<ViewMode>('board');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState<JobStatus>('applied');
  const [editJob, setEditJob] = useState<JobApplication | null>(null);

  const handleAddJob = (status: JobStatus) => {
    setModalStatus(status);
    setEditJob(null);
    setIsModalOpen(true);
  };

  const handleEditJob = (job: JobApplication) => {
    setEditJob(job);
    setIsModalOpen(true);
  };

  const handleSaveJob = (jobData: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editJob) {
      updateJob(editJob.id, jobData);
    } else {
      addJob(jobData);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditJob(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <LayoutDashboard size={20} className="text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Job Board Assistant</h1>
            </div>

            <div className="flex items-center gap-3">
              {/* View Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('board')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'board'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Kanban size={16} />
                  Board
                </button>
                <button
                  onClick={() => setViewMode('dashboard')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'dashboard'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </button>
              </div>

              {/* Add Job Button */}
              <button
                onClick={() => handleAddJob('applied')}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                <Plus size={18} />
                Add Job
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {viewMode === 'dashboard' && <Dashboard stats={getStats} />}

        {/* Kanban Board */}
        <div className={`${viewMode === 'dashboard' ? 'mt-6' : ''}`}>
          {viewMode === 'board' && (
            <div className="flex gap-4 overflow-x-auto pb-4">
              {JOB_COLUMNS.map((column) => (
                <KanbanColumn
                  key={column.id}
                  column={column}
                  jobs={getJobsByStatus(column.id)}
                  onAddJob={handleAddJob}
                  onEditJob={handleEditJob}
                  onDeleteJob={deleteJob}
                  onDropJob={moveJob}
                />
              ))}
            </div>
          )}

          {viewMode === 'dashboard' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {JOB_COLUMNS.map((column) => {
                const columnJobs = getJobsByStatus(column.id);
                return (
                  <div key={column.id} className="bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className={`${column.color} text-white px-4 py-3 rounded-t-lg`}>
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-sm">{column.title}</h3>
                        <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
                          {columnJobs.length}
                        </span>
                      </div>
                    </div>
                    <div className="p-3 max-h-[300px] overflow-y-auto">
                      {columnJobs.length === 0 ? (
                        <p className="text-center text-gray-400 text-sm py-4">No jobs</p>
                      ) : (
                        columnJobs.slice(0, 5).map((job) => (
                          <div
                            key={job.id}
                            className="bg-gray-50 rounded-lg p-3 mb-2 hover:bg-gray-100 transition-colors cursor-pointer"
                            onClick={() => handleEditJob(job)}
                          >
                            <p className="font-medium text-sm text-gray-900 truncate">{job.position}</p>
                            <p className="text-xs text-gray-600">{job.companyName}</p>
                          </div>
                        ))
                      )}
                      {columnJobs.length > 5 && (
                        <p className="text-center text-xs text-gray-500 py-2">
                          +{columnJobs.length - 5} more
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Job Modal */}
      <JobModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveJob}
        initialStatus={modalStatus}
        editJob={editJob}
      />
    </div>
  );
}

export default App;
