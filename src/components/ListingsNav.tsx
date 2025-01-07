import React, { useState, useEffect } from "react";
import {
  getDistinctCommitmentTypes,
  getDistinctExperienceLevels,
  getDistinctIndustries,
} from "../utils/db";

import { useDispatch, useSelector } from "react-redux";
import {
  setSearchQuery,
  setCommitmentType,
  setIndustry,
  setExperienceLevel,
  setSortKey,
} from "../store/ListingNav/filtersSlice";
import { logFilterUsage } from "../utils/analytics";

const Navbar: React.FC = () => {
  const [expLevels, setExpLevels] = useState<string[]>([]);
  const [commitmentTypes, setCommitmentTypes] = useState<string[]>([]);
  const [industries, setIndustries] = useState<string[]>([]);

  const dispatch = useDispatch();
  const filters = useSelector((state: any) => state.navFilters);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
    logFilterUsage({ searchKey: e.target.value });
  };

  const handleCommitmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setCommitmentType(e.target.value));
    logFilterUsage({ commitmentType: e.target.value });
  };

  const handleIndustryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setIndustry(e.target.value));
    logFilterUsage({ industryType: e.target.value });
  };

  const handleExperienceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setExperienceLevel(e.target.value));
    logFilterUsage({ experienceType: e.target.value });
  };

  const handleSortToggle = () => {
    dispatch(setSortKey());
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [expLevelsData, commitmentsData, industriesData] =
          await Promise.all([
            getDistinctExperienceLevels(),
            getDistinctCommitmentTypes(),
            getDistinctIndustries(),
          ]);

        // Process experience levels
        const experienceLevels: string[] = expLevelsData.map(
          (level: { experience_level: string }) => level.experience_level
        );

        // Process commitment types
        const commitmentTypes: string[] = commitmentsData.map(
          (type: { commitment_type: string }) => type.commitment_type
        );

        // Process industries with type checking
        const industries: string[] = industriesData.flatMap(
          (industryObj: { industry: string }) => {
            const industry =
              typeof industryObj === "string"
                ? industryObj
                : industryObj.industry;
            return industry
              ? industry.split(",").map((item) => item.trim())
              : [];
          }
        );

        // Update state
        setExpLevels(experienceLevels);
        setCommitmentTypes(commitmentTypes);
        setIndustries(industries);
      } catch (error) {
        console.error("Error fetching distinct values:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="sticky top-0 z-10 flex flex-col space-y-4 p-4 bg-white shadow-md mt-4 mb-8">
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
            value={filters.searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-10 p-2 border border-gray-300 rounded-lg"
          />
        </div>
      </div>
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide justify-start md:justify-center">
        <div className="relative">
          <select
            value={filters.experienceLevel}
            onChange={handleExperienceChange}
            className="pl-10 p-2 border border-gray-300 rounded-lg"
          >
            <option value="">Experience Level</option>
            {expLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
        <div className="relative">
          <select
            value={filters.commitmentType}
            onChange={handleCommitmentChange}
            className="pl-10 p-2 border border-gray-300 rounded-lg"
          >
            <option value="">Commitment Type</option>
            {commitmentTypes.map((commitment) => (
              <option key={commitment} value={commitment}>
                {commitment}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <select
            value={filters.industry}
            onChange={handleIndustryChange}
            className="pl-10 p-2 border border-gray-300 rounded-lg"
          >
            <option value="">Industry</option>
            {industries.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center space-x-2 min-w-[150px]">
          <div className="flex items-center space-x-2">
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 9l6 6 6-6"
              />
            </svg>
            <span className="text-gray-600 block w-fit whitespace-nowrap">
              Date Posted
            </span>
            <button
              onClick={handleSortToggle}
              className="relative w-10 h-6 bg-gray-200 rounded-full p-1 transition-colors duration-200"
            >
              <div
                className={`absolute w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 m-auto top-0 left-0 bottom-0 ${
                  filters.sortKey === 1
                    ? "translate-x-0"
                    : "translate-x-5 right-5"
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
