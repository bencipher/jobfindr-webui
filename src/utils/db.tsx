import { createClient } from "@supabase/supabase-js";
import { JobType } from "./types";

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
  jobsPerPage: number
) => {
  const startIndex = (pageNumber - 1) * jobsPerPage;
  const stopIndex = startIndex + jobsPerPage - 1;

  const { data, error } = await supabase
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
    )
    .order("created_at") // Changed to order by created_at or another relevant field
    .range(startIndex, stopIndex);

  if (error) {
    throw new Error(error.message);
  }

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

export default supabase;


