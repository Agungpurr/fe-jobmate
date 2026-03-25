// src/types.ts

// Tipe untuk menampilkan detail pekerjaan
export interface DisplayJob {
  id: string;
  title: string;
  companyName: string;
  companyLogo: string;
  location: string;
  postedDate: string;
  salary: number | null;
  skillsRequired: string[];
  type: string[];
  employmentType: string;
  posted: string;
  logo: string;
}
// Tipe untuk keahlian pengguna
export interface UserSkill {
  id: string;
  name: string;
  level: string;
}

// Tipe data dasar untuk pekerjaan
export interface JobData {
  id: string;
  jobTitle?: string;
  companyName?: string;
  location?: string;
  jobDescription?: string;
  skillsRequired?: string[];
  category?: string;
  jobType?: string;
  postedAt?: Date;
  salary?: {
    min?: number;
    max?: number;
    currency?: string;
  };
}

// Tipe pekerjaan yang direkomendasikan, dengan skor kemiripan
export interface RecommendedJob extends JobData {
  similarityScore?: number;
}

// Tipe untuk bookmark yang sudah di-enrich dengan detail job
export interface EnrichedBookmark {
  id: string;
  jobId: string;
  jobDetails: DisplayJob | null;
}

// Tipe untuk lamaran yang sudah di-enrich dengan detail job
export interface AppliedJob {
  id: string;
  jobId: string;
  jobDetails: DisplayJob | null;
}
