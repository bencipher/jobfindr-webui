import { useState, useEffect, useCallback } from "react";
import Job from "./Job";
import { JobType } from "../utils/types";
import Spinner from "./Spinner";
import siteDefaults from "../config/siteDefaults.json";
import { useErrorBoundary } from "react-error-boundary";
import { paginateJobResult } from "../utils/db";
import { useSelector } from "react-redux";

const JobListings = () => {
  const [jobs, setJobs] = useState<JobType[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const { showBoundary } = useErrorBoundary();

  const filters = useSelector((state: any) => state.navFilters);
  const { experienceLevel, commitmentType, sortKey, industry } = filters;

  // Fetch paginated and filtered jobs
  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      const newJobs = await paginateJobResult(
        currentPage,
        siteDefaults.jobsPerPage,
        experienceLevel,
        commitmentType,
        industry,
        sortKey
      );

      setJobs((prevJobs) =>
        currentPage === 1 ? newJobs : [...prevJobs, ...newJobs]
      ); // Reset jobs when it's a new filter or first page
    } catch (error) {
      showBoundary(error);
    } finally {
      setLoading(false);
    }
  }, [
    currentPage,
    experienceLevel,
    commitmentType,
    sortKey,
    industry,
    showBoundary,
  ]);

  // Reset jobs and current page when filters change
  useEffect(() => {
    setJobs([]); // Clear existing jobs
    setCurrentPage(1); // Reset page to 1
  }, [experienceLevel, commitmentType, sortKey]);

  // Trigger job fetching when page or filters change
  useEffect(() => {
    loadJobs();
    console.log("Changes Detected, reloadig");
  }, [loadJobs]);

  // Infinite scroll handler
  const handleScroll = useCallback(() => {
    if (
      window.innerHeight + document.documentElement.scrollTop >=
      document.documentElement.offsetHeight - 100
    ) {
      setCurrentPage((prevPage) => prevPage + 1);
    }
  }, []);

  // Attach and detach scroll event listener
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <section className="bg-blue-50 px-4 py-10">
      <div className="container-xl lg:container m-auto">
        {loading && currentPage === 1 ? (
          <Spinner loading={loading} />
        ) : (
          <div className="container mx-auto p-4">
            {jobs.map((job) => (
              <Job key={job.id} job={job} />
            ))}
          </div>
        )}
        {loading && currentPage > 1 && <Spinner loading={loading} />}
      </div>
    </section>
  );
};

export default JobListings;
