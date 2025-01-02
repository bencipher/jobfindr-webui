import { createClient } from "@supabase/supabase-js";
import { JobType } from "./types";
import { setSearchQuery } from "../store/ListingNav/filtersSlice";

// Initialize Supabase client
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
);

// Function to fetch all job listings
export const fetchJobs = async (): Promise<JobType[]> => {
  const { data, error } = await supabase.from("job_listings").select(`
        *,
        company:organizations (
          id,
          company_name,
          company_website,
          company_description,
          company_email,
          company_phone,
          work_location,
          source,
          industry,
          company_size
        )
      `);

  if (error) {
    throw new Error(error.message);
  }

  return data as JobType[];
};

export const paginateJobResult = async (
  pageNumber: number,
  jobsPerPage: number,
  experienceLevel?: string,
  commitmentType?: string,
  //   industry?: string,
  sortKey?: number
) => {
  const startIndex = (pageNumber - 1) * jobsPerPage;
  const stopIndex = startIndex + jobsPerPage - 1;
  const orderField = sortKey === 1 ? "created_at" : "job_title";

  let query = supabase
    .from("job_listings")
    .select(
      `*,
        company:organizations (
          id,
          company_name,
          company_website,
          company_description,
          company_email,
          company_phone,
          work_location,
          source,
          industry,
          company_size
        )`
    );

  if (experienceLevel) {
    query = query.eq('experience_level', experienceLevel);
  }
  if (commitmentType) {
    query = query.eq('commitment_type', commitmentType);
  }
  //   if (industry) {
  //     query = query.eq('industry', industry);
  //   }

  const { data, error } = await query
    .order(orderField)
    .range(startIndex, stopIndex);

  if (error) {
    throw new Error(error.message);
  }
  console.log(`Fetched Data \n${console.log(JSON.stringify(data, null, 2))}`)
  return data; // Return the fetched data
};

export const countJobListings = async () => {
  const { error, count } = await supabase
    .from("job_listings")
    .select("*", { count: "exact", head: true });

  if (error) {
    throw new Error(error.message);
  }

  return count;
};

// Function to fetch a single job by ID
export const fetchJobById = async (id: string) => {
  const { data, error } = await supabase
    .from("job_listings")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

// Function to add a new job
export const addJob = async (newJob: any) => {
  const { data, error } = await supabase.from("job_listings").insert([newJob]);

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

// Function to update a job
export const updateJob = async (job: any) => {
  const { data, error } = await supabase
    .from("job_listings")
    .update(job)
    .eq("id", job.id);

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

// Function to delete a job
export const deleteJob = async (id: string) => {
  const { data, error } = await supabase
    .from("job_listings")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

// Function to search jobs using Supabase RPC
export const searchJobs = async (keyword: string, orderBy: number): Promise<JobType[]> => {
  const orderField = orderBy === 1 ? "created_at" : "job_title";
  console.log(orderField, keyword)
  const { data, error } = await supabase.rpc("search_jobs", { keyword }).order(orderField);

  if (error) {
    throw new Error(error.message);
  }

  return data as JobType[];
};


// Function to get distinct commitment types
export const getDistinctCommitmentTypes = async (): Promise<string[]> => {
  const { data, error } = await supabase.rpc("get_distinct_commitment_types");

  if (error) {
    throw new Error(error.message);
  } else {
    return data;
  }
};

// Function to get distinct industries from organizations
export const getDistinctIndustries = async (): Promise<string[]> => {
  const { data, error } = await supabase.rpc("get_distinct_industries");

  if (error) {
    throw new Error(error.message);
  }
  return data;
};

// Start Generation Here
// Function to get distinct experience levels
export const getDistinctExperienceLevels = async (): Promise<string[]> => {
  const { data, error } = await supabase.rpc("get_distinct_experience_levels");

  if (error) {
    throw new Error(error.message);
  }
  console.log("Data type:", typeof data);
  console.log("Data:", data);
  return data;
};



export default supabase;