import { fetchJobById } from "../utils/db";
import SingleJobListing from "../components/SingleJob";
import { useErrorBoundary } from "react-error-boundary";
import { useLoaderData } from "react-router-dom";

const JobSinglePage = () => {
  const { showBoundary } = useErrorBoundary();
  const { job, error }: any = useLoaderData();
  if (error) {
    showBoundary(error);
    return null;
  }
  const elapsedTime =
    (new Date().getTime() - new Date(job.created_at).getTime()) /
    (1000 * 3600 * 24);
  const elapsedText =
    elapsedTime < 1
      ? `${Math.floor(elapsedTime * 24)}hrs ago`
      : `${Math.floor(elapsedTime)}d ago`;

  const shareOnSocialMedia = (platform: string) => {
    const url = window.location.href;
    switch (platform) {
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?url=${url}&text=Check%20out%20this%20job%20posting%20on%20Jobfindr!`,
          "_blank"
        );
        break;
      case "linkedin":
        window.open(
          `https://www.linkedin.com/shareArticle?url=${url}&title=${job.job_title}`,
          "_blank"
        );
        break;
      case "email":
        window.open(
          `mailto:?subject=Job%20Posting%20for%20${job.job_title}&body=Check%20out%20this%20job%20posting%20on%20Jobfindr:%20${url}`,
          "_blank"
        );
        break;
      default:
        break;
    }
  };
  return (
    <SingleJobListing
      listing={job}
      remainingText={elapsedText}
      socialHandler={shareOnSocialMedia}
    />
  );
};

const jobLoader = async ({ params }: any) => {
  try {
    const res = await fetchJobById(params.id);
    return { job: res, error: null };
  } catch (err) {
    return { job: null, error: err };
  }
};


export { JobSinglePage as default, jobLoader };
