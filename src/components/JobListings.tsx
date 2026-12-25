import { useState, useEffect } from "react";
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

  const { showBoundary } = useErrorBoundary();
  const { experienceLevel, commitmentType, sortKey, industry, searchQuery } =
    useSelector((state: any) => state.navFilters);

  useEffect(() => {
    let cancelled = false;
    let pending = false;
    let finished = false;
    let page = 1;
    const seen = new Set<string>();
    setJobs([]);

    const loadNext = async () => {
      if (pending || finished || cancelled) return;
      pending = true;
      setLoading(true);
      try {
        const rows = await paginateJobResult(
          page, siteDefaults.jobsPerPage, experienceLevel, commitmentType,
          industry, sortKey, searchQuery
        );
        if (cancelled) return;
        const fresh = rows.filter(job => {
          if (seen.has(job.id)) return false;
          seen.add(job.id);
          return true;
        });
        setJobs(previous => [...previous, ...fresh]);
        finished = rows.length === 0;
        page += 1;
      } catch (error) {
        if (!cancelled) showBoundary(error);
      } finally {
        pending = false;
        if (!cancelled) setLoading(false);
      }
    };

    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        void loadNext();
      }
    };
    void loadNext();
    window.addEventListener("scroll", handleScroll);
    return () => {
      cancelled = true;
      window.removeEventListener("scroll", handleScroll);
    };
  }, [experienceLevel, commitmentType, sortKey, industry, searchQuery, showBoundary]);

  return (
    <section className="bg-blue-50 px-4 py-10">
      <div className="container-xl lg:container m-auto">
        {loading && jobs.length === 0 ? (
          <Spinner loading={loading} />
        ) : (
          <div className="container mx-auto p-4">
            {jobs.map((job) => (
              <Job
                key={job.id}
                job={job}
              />
            ))}
          </div>
        )}
        {loading && jobs.length > 0 && <Spinner loading={loading} />}
      </div>
    </section>
  );
};

export default JobListings;
