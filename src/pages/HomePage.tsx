import Hero from "../components/Hero";
// import JobListings from "../components/JobListings";
import ViewAllJobs from "../components/ViewAllJobs";
import HomeCards from "../components/HomeCards";

const HomePage = () => {
  return (
    <>
      <div className="min- bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-blue-900 mb-6">
              Your Fast Track to Verified Jobs
            </h1>
            <p className="text-xl text-blue-800 mb-8">
              No sign-ups, no hassle. Get direct links to over 100 verified job
              postings daily.
            </p>
            <a
              href="/jobs"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg shadow-lg hover:bg-blue-700 transition duration-300"
            >
              Explore Jobs Now
            </a>
          </div>
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <svg
                className="w-12 h-12 text-blue-600 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <h2 className="text-xl font-bold text-blue-900 mb-2">
                Verified Jobs
              </h2>
              <p className="text-blue-800">
                We ensure every job posting is verified, so you can apply with
                confidence.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <svg
                className="w-12 h-12 text-blue-600 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h2 className="text-xl font-bold text-blue-900 mb-2">
                Daily Updates
              </h2>
              <p className="text-blue-800">
                Over 100 new jobs posted daily, ensuring you never miss an
                opportunity.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <svg
                className="w-12 h-12 text-blue-600 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                />
              </svg>
              <h2 className="text-xl font-bold text-blue-900 mb-2">
                No Sign-Up
              </h2>
              <p className="text-blue-800">
                Skip the registration process and get direct access to job
                listings.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Hero />
      <ViewAllJobs />
      <HomeCards />
      {/* <JobListings /> */}
    </>
  );
};

export default HomePage;
