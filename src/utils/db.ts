import type { JobType } from "./types";

async function publicJobs<T>(params: Record<string, string>): Promise<T> {
  const response = await fetch("/api/jobs?" + new URLSearchParams(params), { credentials: "omit" });
  if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(response.status === 404 ? "Job unavailable" : "Listings temporarily unavailable");
  }
  return response.json();
}

export const paginateJobResult = (
  page: number, size: number, exp = "", commit = "", industry = "", sort = 1, q = ""
) => publicJobs<JobType[]>({ page: String(page), size: String(size), sort: String(sort), exp, commit, industry, q });

export const fetchJobById = (id: string) => publicJobs<JobType>({ id });
export const getDistinctCommitmentTypes = () =>
  publicJobs<{ commitment_type: string }[]>({ filter: "commitment_type" });
export const getDistinctIndustries = () => publicJobs<{ industry: string }[]>({ filter: "industry" });
export const getDistinctExperienceLevels = () =>
  publicJobs<{ experience_level: string }[]>({ filter: "experience_level" });
