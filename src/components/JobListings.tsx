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

  const [normalPage, setNormalPage] = useState(1);
  const [searchPage, setSearchPage] = useState(1);

  const { showBoundary } = useErrorBoundary();

  const filters = useSelector((state: any) => state.navFilters);
  const { experienceLevel, commitmentType, sortKey, industry, searchQuery } =
    filters;

  const currentPage = searchQuery ? searchPage : normalPage;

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
        sortKey,
        searchQuery
      );

      setJobs((prevJobs) =>
        currentPage === 1
          ? newJobs
          : [
              ...prevJobs,
              ...newJobs, //.filter((job: JobType) => !prevJobs.includes(job)),
            ]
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
    searchQuery,
    showBoundary,
  ]);

  // Reset jobs and pagination when filters or searchQuery changes
  useEffect(() => {
    setJobs([]); // Clear existing jobs

    if (searchQuery) {
      setSearchPage(1); // Reset search page
    } else {
      setNormalPage(1); // Reset normal page
    }
  }, [experienceLevel, commitmentType, sortKey, searchQuery]);
  // Trigger job fetching when page or filters change
  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  // Infinite scroll handler
  const handleScroll = useCallback(() => {
    if (
      window.innerHeight + document.documentElement.scrollTop >=
      document.documentElement.offsetHeight - 100
    )
      if (searchQuery) {
        setSearchPage((prevPage) => prevPage + 1); // Increment search page
      } else {
        setNormalPage((prevPage) => prevPage + 1); // Increment normal page
      }
  }, [searchQuery]);

  // useEffect(() => {
  //   const jobIdsList = jobs.map((job) => job.id);
  //   const jobIdsSet = new Set();
  //   const duplicates: { id: string; name: string; url: string }[] = [];

  //   jobIdsList.forEach((id, index) => {
  //     if (jobIdsSet.has(id)) {
  //       duplicates.push({
  //         id: id,
  //         name: jobs[index].job_title,
  //         url: jobs[index].application_link,
  //       });
  //     } else {
  //       jobIdsSet.add(id);
  //     }
  //   });

  //   console.log(`List size: ${jobIdsList.length}, Set size: ${jobIdsSet.size}`);
  //   console.log("Duplicates:", duplicates);
  // }, [jobs]);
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
              <Job
                key={`${job.id}_${job.application_link
                  .slice(-20)
                  .replace(/-/g, "_")}`}
                job={job}
              />
            ))}
          </div>
        )}
        {loading && currentPage > 1 && <Spinner loading={loading} />}
      </div>
    </section>
  );
};

export default JobListings;
