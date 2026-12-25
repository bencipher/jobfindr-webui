import { useState } from "react";
import { JobType } from "../utils/types";
import ApplyButton from "./ApplyButton";

const Job = ({ job }: { job: JobType }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const elapsedTime =
    (new Date().getTime() - new Date(job.created_at).getTime()) /
    (1000 * 3600 * 24);
  const elapsedText =
    elapsedTime < 1
      ? `${Math.floor(elapsedTime * 24)} hr${
          Math.floor(elapsedTime * 24) > 1 ? "s" : ""
        } ago`
      : `${Math.floor(elapsedTime)}d ago`;

  return (
    <div className="border rounded-lg p-4 mb-4 bg-white">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-bold text-lg">{job.job_title}</h2>
          <p className="text-sm text-gray-600">
            {job.commitment_type} • {job.experience_level}
          </p>
        </div>
        <div className="text-sm text-gray-500">{elapsedText}</div>
      </div>
      <div className="mt-2">
        <p className="text-sm">
          {job.company && job.company.company_name} •{" "}
          {job.work_location || "Location unspecified"}
        </p>
        <div className="flex space-x-2 mt-2">
          {job.tags &&
            job.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
        </div>
      </div>
      <div className="flex flex-col flex-col-reverse items-start md:flex-row  justify-between md:items-center">
        <button
          className="mt-4 flex items-center space-x-2 text-left text-black hover:text-gray-800"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
            <path
              fillRule="evenodd"
              d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
              clipRule="evenodd"
            />
          </svg>
          <span>{isExpanded ? "Hide Details" : "Show Details"}</span>
        </button>
        <a
          href={`/jobs/${job.id}`}
          target="_blank"
          className="mt-4 p-1 rounded flex items-center space-x-1 text-right text-white bg-[#16452a] hover:bg-[#1a4e27] w-fit"
        >
          <span>View it on single page</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5zM5 5a2 2 0 100 4h10a2 2 0 000-4H5zm0 6a2 2 0 100 4h6a2 2 0 000-4H5z" />
          </svg>
        </a>
      </div>
      {isExpanded && (
        <>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-bold">Job Overview</h3>
              <p>{job.job_overview}</p>
              <h3 className="font-bold mt-4">Job Requirements</h3>
              <ul>
                {job.job_requirement &&
                  job.job_requirement.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
              </ul>
              {job.job_responsibilities &&
                job.job_responsibilities.length > 0 && (
                  <>
                    <h3 className="font-bold mt-4">Job Responsibilities</h3>
                    <ul>
                      {job.job_responsibilities.map((resp, index) => (
                        <li key={index}>{resp}</li>
                      ))}
                    </ul>
                  </>
                )}
            </div>
            <div>
              <h3 className="font-bold">Job Benefits</h3>
              <ul>
                {job.job_benefits &&
                  job.job_benefits.map((benefit, index) => (
                    <li key={index}>{benefit}</li>
                  ))}
              </ul>
              {job.company && (
                <h3 className="font-bold mt-4">Company Information</h3>
              )}
              {job.company && job.company.company_name && (
                <p>
                  <strong>Company Name:</strong> {job.company.company_name}
                </p>
              )}
              {job.company && job.company.company_description && (
                <p>
                  <strong>Description:</strong>{" "}
                  {job.company.company_description}
                </p>
              )}
              {job.company && job.company.industry && (
                <p>
                  <strong>Industry:</strong> {job.company.industry}
                </p>
              )}
              {job.company && job.company.company_size && (
                <p>
                  <strong>Company Size:</strong> {job.company.company_size}
                </p>
              )}
            </div>
          </div>
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">
              Jobfindr is a service to help locate job listings online. We do
              not guarantee that you will get the job and have no affiliation or
              authority with the companies. Only jobs tagged with "Verified" are
              directly posted on Jobfindr. We will not be liable for any damages
              caused by the company or the misuse of the job seekers on those
              sites.
            </p>
          </div>
          <ApplyButton jobId={job.id} />
        </>
      )}
    </div>
  );
};

export default Job;
