import axios from "axios";
import { useState } from "react";
import { IssueFormData } from "../utils/types";
// import { sendEmailNotification } from "../utils/emailService";
import { saveIssueToDatabase } from "../utils/db";

const mockLabels = [
  "Design suggestion",
  "Documentation",
  "Errors and Bugs",
  "Feature Requests",
  "Things to consider",
];

const FeedbackPage = () => {
  const [formData, setFormData] = useState<IssueFormData>({
    title: "",
    body: "",
    labels: [],
    email: "",
    phone: "",
    receiveUpdates: false,
    name: "",
    images: [],
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null); // State for error messages

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileArray = Array.from(files);
      setFormData((prev) => ({
        ...prev,
        images: fileArray,
      }));
    }
  };

  const uploadImagesToCloudinary = async (
    images: File[],
    cloudName: string,
    uploadPreset = "github-issues"
  ) => {
    try {
      const imageUrls = await Promise.all(
        images.map(async (image) => {
          const formData = new FormData();
          formData.append("file", image);
          formData.append("upload_preset", uploadPreset);

          const response = await axios.post(
            `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
            formData
          );

          return response.data?.secure_url;
        })
      );
      return imageUrls;
    } catch (error: any) {
      console.error("Error uploading images:", error.message);
      throw new Error("Image upload failed"); //use toast message here
    }
  };

  const createGitHubIssueWithImages = async (
    title: string,
    body: string,
    labels: string[],
    imageUrls: string[],
    owner: string,
    repo: string,
    token: string
  ) => {
    try {
      const markdownImageLinks = imageUrls
        .map((url, index) => `![Image ${index + 1}](${url})`)
        .join("\n\n");

      const issueBody = `${body}\n\n${markdownImageLinks}`;

      const response = await axios.post(
        `https://api.github.com/repos/${owner}/${repo}/issues`,
        {
          title,
          body: issueBody,
          labels: [labels],
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github+json",
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error("Error creating GitHub issue:", error.message);
      throw new Error("GitHub issue creation failed");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null); // Reset error state
    console.log("Form Data:", formData); // Log the form data
    try {
      const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
      const githubToken = import.meta.env.VITE_GITHUB_ACCESS_TOKEN;
      const owner = import.meta.env.VITE_REPO_OWNER;
      const repo = import.meta.env.VITE_REPO_NAME;
      let imageUrls = [];
      // Step 1: Upload Images to Cloudinary
      if (formData.images) {
        imageUrls = await uploadImagesToCloudinary(formData.images, cloudName);

        console.log("Images uploaded: ", imageUrls);
      }

      // Step 2: Create GitHub Issue
      const issueResponse = await createGitHubIssueWithImages(
        formData.title,
        formData.body,
        formData.labels,
        imageUrls,
        owner,
        repo,
        githubToken
      );

      // Step 3: Extract relevant information from the response
      const { state, html_url, comments_url, title } = issueResponse;

      const user_email = formData.email;

      await saveIssueToDatabase({
        user_full_name: formData.name,
        user_feedback_email: user_email,
        user_phone: formData.phone,
        issue_title: title,
        issue_url: html_url,
        comments_url: comments_url,
        issue_status: state,
      });

      // // Step 5: Send notification email to the user
      // if (user_email) {
      //   await sendEmailNotification({
      //     to: formData.email,
      //     subject: "Your Issue has been Created",
      //     body: `Your issue titled "${title}" has been created successfully. You can track it here: ${html_url}. You can also add comments here: ${comments_url}.`,
      //   });
      // }

      setSubmitted(true);
    } catch (error: any) {
      console.error("Submission failed:", error.message);
      setError(error.message); // Set error message for user feedback
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="p-8 text-center">
          <svg
            className="w-20 h-20 mx-auto mb-4 text-green-600"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <h2 className="text-2xl font-bold mb-2">
            Issue Created Successfully!
          </h2>
          <p className="text-gray-600">
            Thank you for your submission. We will get back to you soon.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <p className="text-red-500">{error}</p>}{" "}
      {/* Display error message */}
      <div className="max-w-3xl mx-auto px-4 mt-10 sm:px-6 lg:px-8 pt-20">
        <div className="mb-5">
          <label
            htmlFor="labels"
            className="block text-xl font-medium text-gray-700"
          >
            Select a category for your feedback
          </label>
          <select
            id="labels"
            name="labels"
            value={formData.labels[0] || ""}
            onChange={handleInputChange}
            className="mt-1 block w-full shadow-sm sm:text-sm border border-gray-300 rounded-md"
          >
            <option value="">Select a category</option>
            {mockLabels.map((label) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-5 mt-5">
          <label
            htmlFor="title"
            className="block text-xl font-medium text-gray-700"
          >
            A one line description
          </label>
          <input
            type="text"
            name="title"
            id="title"
            value={formData.title}
            onChange={handleInputChange}
            className="mt-1 block w-full shadow-sm sm:text-sm border border-gray-300 rounded-md"
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="body"
            className="block text-xl font-medium text-gray-700"
          >
            Full Description (Markdown supported)
          </label>
          <textarea
            name="body"
            id="body"
            value={formData.body}
            onChange={handleInputChange}
            className="mt-1 block w-full shadow-sm sm:text-sm border border-gray-300 rounded-md"
            rows={10}
          />
        </div>
        <div className="mb-5">
          <label className="block text-xl font-medium text-gray-700">
            Upload Screenshots (if any)
          </label>
          <input
            type="file"
            name="images"
            id="images"
            onChange={handleFileChange}
            className="mt-1 block w-full shadow-sm sm:text-sm border border-gray-300 rounded-md"
            multiple
          />
        </div>
        <div className="flex items-center mt-5">
          <input
            id="receive-updates"
            name="receiveUpdates"
            type="checkbox"
            checked={formData.receiveUpdates}
            onChange={handleInputChange}
            className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
          />
          <label
            htmlFor="receive-updates"
            className="ml-2 block text-sm text-gray-900"
          >
            Receive updates about this issue
          </label>
        </div>
        {formData.receiveUpdates && (
          <div className="space-y-4 mt-10">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleInputChange}
                className="mt-1 block w-full shadow-sm sm:text-sm border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleInputChange}
                className="mt-1 block w-full shadow-sm sm:text-sm border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700"
              >
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                id="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="mt-1 block w-full shadow-sm sm:text-sm border border-gray-300 rounded-md"
              />
            </div>
          </div>
        )}
        <div className="pt-5">
          <div className="flex justify-end">
            <button
              type="submit"
              className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Create Issue
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default FeedbackPage;
