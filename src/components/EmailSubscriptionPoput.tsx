import axios from "axios";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";

const EmailSubscriptionPopup: React.FC = () => {
  const [modalCanDisplay, setModalCanDisplay] = useState(false);
  const [hasSubscribed, setHasSubscribed] = useState(false);

  useEffect(() => {
    const storeData = localStorage.getItem("hasSubscribed") === "true";
    if (storeData) {
      setHasSubscribed(storeData);
      console.log(
        `hasSubscribed is ${storeData}\n modalCanDisplay is ${modalCanDisplay}`
      );
      setModalCanDisplay(!storeData);
    }
  }, []); // Run only on initial mount

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subscribe_all: false,
    subscribe_imp: false, // Adding state for both checkboxes
  });
  // Handle input changes in the form
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value, // Update checkbox values properly
    });
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    // Example: Determine the campaign based on user selection
    if (formData.subscribe_all) {
      console.log("Send updates for all campaigns.");
    } else if (formData.subscribe_imp) {
      console.log("Send updates only for important events.");
    }
    try {
      const url = "https://api.sender.net/v2/subscribers";
      const apiKey = import.meta.env.VITE_SENDNET_API_KEY;
      const nameParts = formData.name.split(" ");
      const firstname = nameParts[0];
      const lastname = nameParts.slice(1).join(" ");

      const data = {
        email: formData.email,
        firstname,
        lastname,
        subscribe_to_all_updates: formData.subscribe_imp ? 1 : 0,
        subscribe_to_major_updates: formData.subscribe_all ? 1 : 0,

        groups: [import.meta.env.VITE_SENDNET_GROUP_ID],
        trigger_automation: false,
      };

      const headers = {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      };
      console.log(`Sending ${JSON.stringify(data, null, 2)}`);
      const response = await axios.post(url, data, { headers });

      if (response.status === 200) {
        console.log("Subscription response:", response);
        toast.success("You have successfully subscribed to my newsletter.");
      } else {
        toast.error("Failed to subscribe. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      localStorage.setItem("hasSubscribed", "true");
      setModalCanDisplay(false); // Close the popup
      window.location.reload();
    }
  };

  const handleClose = () => {
    setModalCanDisplay(false);
  };

  // Desktop: Show modal on tab close or tab switch
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY < 10 && !hasSubscribed) {
        setModalCanDisplay(!hasSubscribed);
      }
    };
    window.addEventListener("mousemove", handleMouseMove); // Add mouse move event listener

    return () => {
      window.removeEventListener("mousemove", handleMouseMove); // Clean up mouse move event listener
    };
  });

  // Mobile: Show modal after 1 minute
  useEffect(() => {
    if (modalCanDisplay == false || hasSubscribed == true) return; // Prevent creating a timer if modal is already displayed
    const timer = setTimeout(() => {
      setModalCanDisplay(true);
    }, 60000); // 1 minute

    return () => clearTimeout(timer); // Clean up timer on unmount or state change
  }, []);

  return (
    <>
      {modalCanDisplay && (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 relative">
          {modalCanDisplay && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg relative">
                <button
                  onClick={handleClose}
                  className="absolute top-3 right-3 text-gray-600 hover:text-gray-800 transition duration-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
                <h2 className="text-2xl font-bold mb-4">
                  Subscribe to Our Newsletter
                </h2>
                <form onSubmit={handleSubscribe} className="space-y-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-gray-700 font-medium mb-1"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-gray-700 font-medium mb-1"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="subscribe_all"
                        name="subscribe_all"
                        checked={formData.subscribe_all}
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      <label htmlFor="subscribe_all" className="text-gray-700">
                        Send me all updates, including new job listings.
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="subscribe_imp"
                        name="subscribe_imp"
                        checked={formData.subscribe_imp}
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      <label htmlFor="subscribe_imp" className="text-gray-700">
                        Just update me on new features and important events.
                      </label>
                    </div>
                    <div className="flex justify-end pt-5">
                      <button
                        type="submit"
                        className="bg-blue-600 text-white px-4 py-2 rounded-md shadow-md hover:bg-blue-700 transition duration-300"
                      >
                        Subscribe
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
      ;
    </>
  );
};
export default EmailSubscriptionPopup;
