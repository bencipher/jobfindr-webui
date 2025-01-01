import { useState, useEffect, useCallback } from "react";
import Job from "./Job";
import { JobType } from "../utils/types";
import Spinner from "./Spinner";
import siteDefaults from "../config/siteDefaults.json";
import { useErrorBoundary } from "react-error-boundary";
import { paginateJobResult } from "../utils/db";

const JobListings = () => {
  const [jobs, setJobs] = useState<JobType[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const { showBoundary } = useErrorBoundary();

  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      const newJobs = await paginateJobResult(
        currentPage,
        siteDefaults.jobsPerPage
      );
      setJobs((prevJobs) => [...prevJobs, ...newJobs]);
    } catch (error) {
      showBoundary(error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, showBoundary]);

  const handleScroll = useCallback(() => {
    if (
      window.innerHeight + document.documentElement.scrollTop >=
      document.documentElement.offsetHeight - 100
    ) {
      setCurrentPage((prevPage) => prevPage + 1);
    }
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <section className="bg-blue-50 px-4 py-10">
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
          Job Listings
        </h2>
        {loading ? (
          <Spinner loading={loading} />
        ) : (
          <div className="container mx-auto p-4">
            {jobs.map((job) => (
              <Job key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default JobListings;
