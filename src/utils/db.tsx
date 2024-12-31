import { createClient } from "@supabase/supabase-js";

// Initialize Supabase client
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
);

// Function to fetch all job listings
export const fetchJobs = async () => {
  const { data, error } = await supabase.from("job_listings").select("*");
  if (error) {
    throw new Error(error.message);
  }

  return data;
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
