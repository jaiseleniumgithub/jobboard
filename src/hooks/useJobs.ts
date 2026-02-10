import { useLocalStorage } from './useLocalStorage';
import { type JobApplication, type JobStatus } from '../types/job';

const STORAGE_KEY = 'job-applications';

export function useJobs() {
  const [jobs, setJobs] = useLocalStorage<JobApplication[]>(STORAGE_KEY, []);

  const addJob = (job: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newJob: JobApplication = {
      ...job,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setJobs(prev => [newJob, ...prev]);
    return newJob;
  };

  const updateJob = (id: string, updates: Partial<JobApplication>) => {
    setJobs(prev =>
      prev.map(job =>
        job.id === id
          ? { ...job, ...updates, updatedAt: Date.now() }
          : job
      )
    );
  };

  const deleteJob = (id: string) => {
    setJobs(prev => prev.filter(job => job.id !== id));
  };

  const moveJob = (id: string, newStatus: JobStatus) => {
    updateJob(id, { status: newStatus });
  };

  const getJobsByStatus = (status: JobStatus) => {
    return jobs.filter(job => job.status === status);
  };

  const getStats = () => {
    const total = jobs.length;
    const applied = jobs.filter(j => j.status === 'applied').length;
    const interview = jobs.filter(j => j.status === 'interview').length;
    const offer = jobs.filter(j => j.status === 'offer').length;
    const rejected = jobs.filter(j => j.status === 'rejected').length;

    return {
      total,
      applied,
      interview,
      offer,
      rejected,
      responseRate: total > 0 ? Math.round(((interview + offer + rejected) / total) * 100) : 0,
      successRate: total > 0 ? Math.round((offer / total) * 100) : 0,
    };
  };

  return {
    jobs,
    addJob,
    updateJob,
    deleteJob,
    moveJob,
    getJobsByStatus,
    getStats,
  };
}
