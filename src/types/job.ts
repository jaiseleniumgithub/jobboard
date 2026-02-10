export type JobStatus = 'applied' | 'interview' | 'offer' | 'rejected';

export interface JobApplication {
  id: string;
  companyName: string;
  position: string;
  jobBoard: string;
  resumeUsed: string;
  status: JobStatus;
  dateApplied: string;
  notes?: string;
  createdAt: number;
  updatedAt: number;
}

export interface JobColumn {
  id: JobStatus;
  title: string;
  color: string;
}

export const JOB_COLUMNS: JobColumn[] = [
  { id: 'applied', title: 'Applied', color: 'bg-blue-500' },
  { id: 'interview', title: 'Interview', color: 'bg-yellow-500' },
  { id: 'offer', title: 'Offer', color: 'bg-green-500' },
  { id: 'rejected', title: 'Rejected', color: 'bg-red-500' },
];
