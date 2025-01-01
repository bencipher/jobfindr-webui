import { useState } from "react";
import { JobType } from "../utils/types";

const Job = ({ job }: { job: JobType }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const elapsedTime =
    (new Date().getTime() - new Date(job.created_at).getTime()) /
    (1000 * 3600 * 24);
  const elapsedText =
    elapsedTime < 1
      ? `${Math.floor(elapsedTime * 24)}hrs ago`
      : `${Math.floor(elapsedTime)}d ago`;

  return (
    <div className="border rounded-lg p-4 mb-4">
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
          {job.company.company_name} • {job.work_location || "Remote"}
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
      <button
        className="mt-4 w-full text-left text-blue-600 hover:text-blue-800"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? "Hide Details" : "Show Details"}
      </button>
      {isExpanded && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-bold">Job Overview</h3>
            <p>{job.job_overview}</p>
            <h3 className="font-bold mt-4">Job Requirements</h3>
            <ul>
              {job.job_requirement.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
            <h3 className="font-bold mt-4">Job Responsibilities</h3>
            <ul>
              {job.job_responsibilities.map((resp, index) => (
                <li key={index}>{resp}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold">Job Benefits</h3>
            <ul>
              {job.job_benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
            <h3 className="font-bold mt-4">Company Information</h3>
            {job.company.company_name && (
              <p>
                <strong>Company Name:</strong> {job.company.company_name}
              </p>
            )}
            {job.company.company_website && (
              <p>
                <strong>Website:</strong> {job.company.company_website}
              </p>
            )}
            {job.company.company_description && (
              <p>
                <strong>Description:</strong> {job.company.company_description}
              </p>
            )}
            {job.company.company_email && (
              <p>
                <strong>Email:</strong> {job.company.company_email}
              </p>
            )}
            {job.company.company_phone && (
              <p>
                <strong>Phone:</strong> {job.company.company_phone}
              </p>
            )}
            {job.company.industry && (
              <p>
                <strong>Industry:</strong> {job.company.industry}
              </p>
            )}
            {job.company.company_size && (
              <p>
                <strong>Company Size:</strong> {job.company.company_size}
              </p>
            )}
          </div>
        </div>
      )}
      <a
        href={job.application_link}
        className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Apply Now
      </a>
    </div>
  );
};

export default Job;
