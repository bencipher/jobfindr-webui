import React from "react";
import { JobType } from "../utils/types";

interface SingleJobProps {
  listing: JobType;
  remainingText: string;
  socialHandler: (platform: string) => void;
  consent: boolean;
  setConsent: React.Dispatch<React.SetStateAction<boolean>>;
  submitHandler: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
}

const SingleJob: React.FC<SingleJobProps> = ({
  listing,
  remainingText,
  socialHandler,
  consent,
  setConsent,
  submitHandler,
}) => {
  return (
    <div className="bg-gray-100 min- flex flex-col items-center justify-center p-4">
      <header className="bg-gradient-to-r from-green-900 to-green-700 text-white p-6 rounded-lg w-full max-w-4xl mb-8 shadow-lg">
        <h1 className="text-3xl font-bold">Job Listing</h1>
        <p className="mt-2">Find your dream listing with us</p>
      </header>
      <main className="bg-white p-8 rounded-lg shadow-lg w-full max-w-4xl space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-green-900">
              {listing.job_title}
            </h2>
            <p className="text-gray-600">
              {listing.commitment_type} • {listing.experience_level}
            </p>
          </div>
          <div className="text-gray-500">{remainingText}</div>
        </div>
        <div className="mt-2">
          <p className="text-gray-600">
            {listing.company && listing.company.company_name} •{" "}
            {listing.work_location || "Remote"}
          </p>
          <div className="flex space-x-2 mt-2">
            {listing.tags &&
              listing.tags.slice(0, 3).map((tag: string, index: number) => (
                <span
                  key={index}
                  className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-bold text-green-900">Job Overview</h3>
            <p>{listing.job_overview}</p>
            <h3 className="font-bold mt-4 text-green-900">Job Requirements</h3>
            <ul className="list-disc pl-6">
              {listing.job_requirement &&
                listing.job_requirement.map((req: string, index: number) => (
                  <li key={index}>{req}</li>
                ))}
            </ul>
            {listing.job_responsibilities &&
              listing.job_responsibilities.length > 0 && (
                <>
                  <h3 className="font-bold mt-4 text-green-900">
                    Job Responsibilities
                  </h3>
                  <ul className="list-disc pl-6">
                    {listing.job_responsibilities.map(
                      (resp: string, index: number) => (
                        <li key={index}>{resp}</li>
                      )
                    )}
                  </ul>
                </>
              )}
          </div>
          <div>
            <h3 className="font-bold text-green-900">Job Benefits</h3>
            <ul className="list-disc pl-6">
              {listing.job_benefits &&
                listing.job_benefits.map((benefit: string, index: number) => (
                  <li key={index}>{benefit}</li>
                ))}
            </ul>
            {listing.company && (
              <div className="mt-4">
                <h3 className="font-bold text-green-900">
                  Company Information
                </h3>
                {listing.company.company_name && (
                  <p>
                    <strong>Company Name:</strong>{" "}
                    {listing.company.company_name}
                  </p>
                )}
                {listing.company.company_website && (
                  <p>
                    <strong>Website:</strong> {listing.company.company_website}
                  </p>
                )}
                {listing.company.company_description && (
                  <p>
                    <strong>Description:</strong>{" "}
                    {listing.company.company_description}
                  </p>
                )}
                {listing.company.company_email && (
                  <p>
                    <strong>Email:</strong> {listing.company.company_email}
                  </p>
                )}
                {listing.company.company_phone && (
                  <p>
                    <strong>Phone:</strong> {listing.company.company_phone}
                  </p>
                )}
                {listing.company.industry && (
                  <p>
                    <strong>Industry:</strong> {listing.company.industry}
                  </p>
                )}
                {listing.company.company_size && (
                  <p>
                    <strong>Company Size:</strong>{" "}
                    {listing.company.company_size}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            Jobfindr is a service to help locate listing listings online. We do
            not guarantee that you will get the listing and have no affiliation
            or authority with the companies. Only jobs tagged with "Verified"
            are directly posted on Jobfindr. We will not be liable for any
            damages caused by the company or the misuse of the listing seekers
            on those sites.
          </p>
          <div className="mt-3 flex items-center">
            <input
              type="checkbox"
              id="agree"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="agree" className="text-sm text-gray-600">
              I agree to the{" "}
              <a
                href="/terms"
                className="text-green-600 hover:text-green-800"
                target="_blank"
                rel="noopener noreferrer"
              >
                terms and conditions
              </a>
            </label>
          </div>
        </div>
        <a
          href={consent ? listing.application_link : ""}
          target="_blank"
          rel="noopener"
          className={`mt-4 inline-block text-center ${
            consent
              ? "bg-green-600 hover:bg-green-700"
              : "bg-gray-300 cursor-not-allowed"
          } text-white px-4 py-2 rounded transition-colors`}
          onClick={submitHandler}
        >
          Apply Now
        </a>
      </main>
      <footer className="mt-8 w-full max-w-4xl text-center">
        <div className="flex justify-center space-x-4 mb-4">
          <button
            onClick={() => socialHandler("twitter")}
            className="bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded transition-colors"
          >
            Share on Twitter
          </button>
          <button
            onClick={() => socialHandler("linkedin")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors"
          >
            Share on LinkedIn
          </button>
          <button
            onClick={() => socialHandler("email")}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
          >
            Share via Email
          </button>
        </div>
        <a
          href="https://x.com/jobfindr_ng"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-600 hover:text-green-800"
        >
          Follow us on X
        </a>
        <span className="mx-2">|</span>
        <a
          href="/feedback"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-600 hover:text-green-800"
        >
          Provide Feedback
        </a>
      </footer>
    </div>
  );
};

export default SingleJob;
