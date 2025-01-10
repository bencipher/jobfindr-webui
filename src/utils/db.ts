import { createClient } from "@supabase/supabase-js";
import { IssueData, JobType } from "./types";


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
  currentPageNumber: number,
  jobsPerPage: number,
  experienceLevel?: string,
  commitmentType?: string,
  industry?: string,
  sortKey?: number,
  searchQuery?: string
) => {
  const startIndex = (currentPageNumber - 1) * jobsPerPage;
  const stopIndex = startIndex + jobsPerPage;
  const orderField = sortKey === 1 ? "created_at" : "job_title";
  const sortDirection = "DESC";

  // Check if a search query is provided
  if (searchQuery) {
    searchQuery = searchQuery.replace(/ (?=\S)/g, "&");

    // RPC Call for search
    try {
      const { data: searchData, error: searchError } = await supabase.rpc("search_jobs", {
        keyword: searchQuery,
        exp_level: experienceLevel || null,
        commit_type: commitmentType || null,
        industry: industry || null,
        order_by: sortKey,
        order_direction: sortDirection,
        from_row: startIndex + 1, // RPC expects 1-based index
        to_row: stopIndex,
      });

      // console.log(
      //   `RPC Parameters - Keyword: ${searchQuery}, Experience Level: ${experienceLevel}, Commitment Type: ${commitmentType}, Industry: ${industry}, Order By: ${orderField}, Order Direction: ${sortDirection}, From Row: ${startIndex + 1}, To Row: ${stopIndex}`
      // );

      if (searchError) throw new Error(searchError.message);

      // console.log(`Search Results: ${JSON.stringify(searchData)}`);
      // console.log(`Size of Search Results: ${searchData.length}`);

      // Return search results directly
      return searchData || [];
    } catch (error: any) {
      console.error("Error during RPC search:", error);
      throw new Error(`Search failed: ${error.message}`);
    }
  } else {
    // Normal fetch for paginated results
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
      )
      .eq("is_active", true)
      .order(orderField, { ascending: false })
      .range(startIndex, stopIndex);

    // Apply additional filters for experience, commitment, and industry
    if (experienceLevel) {
      query = query.eq("experience_level", experienceLevel);
    }
    if (commitmentType) {
      query = query.eq("commitment_type", commitmentType);
    }
    if (industry) {
      query = query.eq("company.industry", industry); // Ensure correct join path
    }

    // Execute the query
    const { data, error } = await query;

    if (error) throw new Error(error.message);

    // console.log(`Fetched Data: ${JSON.stringify(data)}`);
    return data || [];

  }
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
    .eq("is_active", true)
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
  const { data, error } = await supabase.rpc("search_jobs", { keyword }).order(orderField);

  if (error) {
    throw new Error(error.message);
  }

  return data as JobType[];
};


// Function to get distinct commitment types
export const getDistinctCommitmentTypes = async (): Promise<{
  commitment_type: string;
}[]> => {
  const { data, error } = await supabase.rpc("get_distinct_commitment_types");

  if (error) {
    throw new Error(error.message);
  } else {
    return data;
  }
};

// Function to get distinct industries from organizations
export const getDistinctIndustries = async (): Promise<{
  industry: string;
}[]> => {
  const { data, error } = await supabase.rpc("get_distinct_industries");

  if (error) {
    throw new Error(error.message);
  }
  return data;
};

// Start Generation Here
// Function to get distinct experience levels
export const getDistinctExperienceLevels = async (): Promise<{
  experience_level: string;
}[]> => {
  const { data, error } = await supabase.rpc("get_distinct_experience_levels");

  if (error) {
    throw new Error(error.message);
  }
  return data;
};

export const saveIssueToDatabase = async (issueData: IssueData) => {
  console.log('Saving to DB')
  await supabase
    .from('IssueTracker')
    .insert([
      issueData,
    ])

}

export default supabase;