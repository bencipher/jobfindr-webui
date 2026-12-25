import {
  Outlet,
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import JobListing from "./pages/JobListingPage";
import JobDetailPage from "./pages/JobDetailPage";
import BaseLayout from "./layouts/BaseLayout";
import AddNewJob from "./pages/AddNewJobPage";
import EditJob from "./pages/EditJobPage";
import JobSearchResults from "./pages/JobSearchPage";
import ProtectedRoute from "./components/auth/ProtectedRouter";
import Callback from "./pages/Callback";
import axiosInstance from "./utils/axios";
import ErrorHandler from "./components/ErrorComponent";
import { useAuth0 } from "@auth0/auth0-react";
import ReactGA from "react-ga4";
import { useEffect, useState } from "react";
import AboutPage from "./pages/AboutPage";
import FeedbackPage from "./pages/FeedbackPage";
import JobSinglePage, { jobLoader } from "./pages/JobSinglePage";

const App = () => {
  useEffect(() => {
    if (!import.meta.env.VITE_ANALYTICS_GA_CODE) return;
    ReactGA.initialize(import.meta.env.VITE_ANALYTICS_GA_CODE);
    ReactGA.send({
      hitType: "pageview",
      page: window.location.pathname,
      title: "Jobfindr Root Page",
    });
  }, []);

  const { getAccessTokenSilently } = useAuth0();
  const [router] = useState(() => createAppRouter(getAccessTokenSilently));
  return <RouterProvider router={router} />;
};

function createAppRouter(getAccessTokenSilently: () => Promise<string>) {
  const authConfig = async () => ({
    headers: { Authorization: "Bearer " + await getAccessTokenSilently() },
  });

  const saveJobHandler = async (newJob: any) => {
    const res = await axiosInstance.post("/jobs", newJob, await authConfig());
    return res.data;
  };

  const deleteJob = async (id: string) => {
    const res = await axiosInstance.delete(`/jobs/${id}`, await authConfig());
    return res.data;
  };

  const updateJob = async (job: any) => {
    const res = await axiosInstance.put(`/jobs/${job.id}`, job, await authConfig());
    return res.data;
  };

  const Root = () => (
    <ErrorHandler>
      <Outlet />
    </ErrorHandler>
  );

  const RoutesJSX = (
    <Route path="/" element={<Root />}>
      <Route path="/" element={<BaseLayout />}>
        <Route index element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="jobs" element={<JobListing />} />
        <Route path="jobs/search" element={<JobSearchResults />} />
        <Route path="callback" element={<Callback />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="feedback" element={<FeedbackPage />} />
        {import.meta.env.VITE_BACKEND_URL && (
          <Route
            path="/job/:id"
            element={
              <ProtectedRoute element={JobDetailPage} deleteJob={deleteJob} />
            }
            loader={jobLoader}
          />
        )}
        <Route
          path="/jobs/:id"
          element={<JobSinglePage />}
          loader={jobLoader}
        />
        {import.meta.env.VITE_BACKEND_URL && (
          <Route
            path="add-job"
            element={
              <ProtectedRoute element={AddNewJob} addJobSubmit={saveJobHandler} />
            }
          />
        )}
        {import.meta.env.VITE_BACKEND_URL && (
          <Route
            path="/jobs/edit/:id"
            element={
              <ProtectedRoute element={EditJob} updateJobSubmit={updateJob} />
            }
            loader={jobLoader}
          />
        )}
      </Route>
    </Route>
  );

  return createBrowserRouter(createRoutesFromElements(RoutesJSX));
}

export default App;
