const NotFoundPage = () => {
  return (
    <div className="min- bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-blue-900 mb-8">
            About Jobfindr
          </h1>
          <p className="text-xl text-blue-800 mb-8">
            At Jobfindr, we are dedicated to simplifying your job search. Our
            mission is to connect job seekers with verified job opportunities
            quickly and efficiently. With over 100 new job postings daily, we
            ensure you have access to the latest opportunities without the
            hassle of signing up or registering.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">
                Our Mission
              </h2>
              <p className="text-blue-800">
                To provide job seekers with fast, direct access to verified job
                listings, eliminating unnecessary barriers and streamlining the
                job search process.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">
                Our Vision
              </h2>
              <p className="text-blue-800">
                To become the go-to platform for job seekers looking for
                reliable and up-to-date job opportunities, ensuring a seamless
                and stress-free experience.
              </p>
            </div>
          </div>
          <div className="mt-12 bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">
              Why Choose Jobfindr?
            </h2>
            <ul className="list-disc list-inside text-blue-800">
              <li className="mb-2">
                Verified job listings from trusted employers
              </li>
              <li className="mb-2">No sign-up or registration required</li>
              <li className="mb-2">Over 100 new job postings daily</li>
              <li className="mb-2">Direct links to job applications</li>
              <li className="mb-2">User-friendly and intuitive interface</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
export default NotFoundPage;
