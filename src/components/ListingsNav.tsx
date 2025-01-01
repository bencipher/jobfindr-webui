import React, { useState } from "react";

// Mock data for filters
const mockLanguages = ["English", "Spanish", "French", "German"];
const mockCommitmentTypes = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
];
const mockLocations = ["Remote", "New York", "San Francisco", "London"];
const mockIndustries = ["Tech", "Finance", "Healthcare", "Education"];

// Mock function to simulate search
const mockSearch = (query: string, jobs: any[]): any[] => {
  return jobs.filter(
    (job) =>
      job.job_title.toLowerCase().includes(query.toLowerCase()) ||
      job.job_overview.toLowerCase().includes(query.toLowerCase()) ||
      job.tags.some((tag: string) =>
        tag.toLowerCase().includes(query.toLowerCase())
      )
  );
};

// Mock function to simulate filtering
const mockFilter = (jobs: any[], filters: any): any[] => {
  return jobs.filter((job) => {
    return (
      (!filters.experienceLevel ||
        job.experience_level === filters.experienceLevel) &&
      (!filters.languages.length ||
        filters.languages.every((lang: string) =>
          job.languages.includes(lang)
        )) &&
      (!filters.commitmentType ||
        job.commitment_type === filters.commitmentType) &&
      (!filters.location || job.work_location === filters.location) &&
      (!filters.industry || job.company.industry === filters.industry)
    );
  });
};

// Mock function to simulate sorting
const mockSort = (jobs: any[], sortBy: string): any[] => {
  return [...jobs].sort((a, b) => {
    if (sortBy === "title") {
      return a.job_title.localeCompare(b.job_title);
    } else if (sortBy === "datePosted") {
      return (
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }
    return 0;
  });
};

const Navbar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [commitmentType, setCommitmentType] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [sortBy, setSortBy] = useState("datePosted");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    // Trigger search function here
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOptions = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );
    setSelectedLanguages(selectedOptions);
    // Trigger filter function here
  };

  const handleSortToggle = () => {
    setSortBy((prev) => (prev === "datePosted" ? "title" : "datePosted"));
    // Trigger sort function here
  };

  return (
    <div className="flex flex-col space-y-4 p-4 bg-white shadow-md mt-4 mb-8">
      <div className="flex space-x-4">
        <div className="relative flex-grow">
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search job listings..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-10 p-2 border border-gray-300 rounded-lg"
          />
        </div>
      </div>
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
          <select
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
            className="pl-10 p-2 border border-gray-300 rounded-lg"
          >
            <option value="">Experience Level</option>
            <option value="Entry">Entry</option>
            <option value="Mid">Mid</option>
            <option value="Senior">Senior</option>
          </select>
        </div>
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
            />
          </svg>
          <select
            value={selectedLanguages}
            onChange={handleLanguageChange}
            className="pl-10 p-2 border border-gray-300 rounded-lg"
          >
            {mockLanguages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <select
            value={commitmentType}
            onChange={(e) => setCommitmentType(e.target.value)}
            className="pl-10 p-2 border border-gray-300 rounded-lg"
          >
            <option value="">Commitment Type</option>
            {mockCommitmentTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="pl-10 p-2 border border-gray-300 rounded-lg"
          >
            <option value="">Location</option>
            {mockLocations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="pl-10 p-2 border border-gray-300 rounded-lg"
          >
            <option value="">Industry</option>
            {mockIndustries.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center space-x-2">
          <div className="hidden md:flex items-center space-x-2">
            <span className="text-gray-600 ">Sort By: </span>
            <span className="text-gray-600">Date Posted</span>
            <button
              onClick={handleSortToggle}
              className="relative w-12 h-6 bg-gray-200 rounded-full p-1 transition-colors duration-200"
            >
              <div
                className={`absolute w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-200 ${
                  sortBy === "datePosted" ? "translate-x-0" : "translate-x-6"
                }`}
              />
            </button>
            <span className="text-gray-600">Title</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
