import { useAuth0 } from "@auth0/auth0-react";
import { useRef, useState } from "react";
import { applyConfigured } from "../utils/auth";
import { logFilterUsage } from "../utils/analytics";

export default function ApplyButton({ jobId }: { jobId: string }) {
  const { isAuthenticated, isLoading, loginWithRedirect, getAccessTokenSilently } = useAuth0();
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reauthenticate, setReauthenticate] = useState(false);
  const signedIn = isAuthenticated && !reauthenticate;
  const pending = useRef(false);

  if (!applyConfigured) return <p role="status">Applications are temporarily unavailable.</p>;

  async function start(signup = false) {
    if (pending.current || isLoading || (signedIn && !agreed)) return;
    pending.current = true;
    setBusy(true);
    setError("");
    try {
      const id = encodeURIComponent(jobId);
      if (!signedIn) {
        await loginWithRedirect({
          appState: { returnTo: "/jobs/" + id },
          authorizationParams: signup ? { screen_hint: "signup" } : reauthenticate ? { prompt: "login" } : {},
        });
        return;
      }
      const path = "/api/apply/" + id;
      // A successful POST grants a short-lived, job-specific HttpOnly cookie.
      // Only the subsequent server navigation can redeem it. Never parse a destination here.
      const token = await getAccessTokenSilently();
      const result = await fetch(path, {
        method: "POST", cache: "no-store", redirect: "error", credentials: "same-origin",
        headers: { Authorization: "Bearer " + token },
      });
      if (result.status === 401) {
        setReauthenticate(true);
        setAgreed(false);
        setError("Please sign in again to continue.");
        return;
      }
      if (result.status !== 204) {
        setError(result.status === 410 ? "This job has closed." :
          result.status === 403 ? "Your account cannot start this application." :
          "Applications are temporarily unavailable. Please try again later.");
        return;
      }
      window.location.assign(path);
      logFilterUsage({ jobId, timeOfApplication: new Date().toISOString() });
    } catch (reason) {
      if (reason && typeof reason === "object" && "error" in reason &&
          ["login_required", "consent_required", "interaction_required"].includes(String(reason.error))) {
        setReauthenticate(true);
        setAgreed(false);
        setError("Please sign in again to continue.");
        return;
      }
      setError("We could not start your application. Please try again.");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="mt-4">
      {signedIn && (
        <div className="mb-3 text-sm text-gray-600">
          <label>
            <input type="checkbox" className="mr-2" checked={agreed}
              onChange={event => setAgreed(event.target.checked)} />
            I want to continue to the employer&apos;s application site.
          </label>
        </div>
      )}
      <button type="button" onClick={() => start()} disabled={busy || isLoading || (signedIn && !agreed)}
        className="rounded bg-green-700 px-4 py-2 text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-500">
        {busy || isLoading ? "Please wait…" : signedIn ? "Apply now" : "Sign in to apply"}
      </button>
      {!isAuthenticated && !isLoading && (
        <button type="button" disabled={busy} className="ml-3 text-green-800 underline"
          onClick={() => start(true)}>Create an account</button>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </div>
  );
}
