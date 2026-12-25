import { Auth0Provider, useAuth0 } from "@auth0/auth0-react";
import { loginConfigured, loginReturnPath } from "../utils/auth";
import Spinner from "../components/Spinner";

function SessionReady({ children }: { children: React.ReactNode }) {
  const { isLoading } = useAuth0();
  return isLoading ? <Spinner loading /> : <>{children}</>;
}

export function Auth0ProviderWithNavigate({ children }: { children: React.ReactNode }) {
  const domain = import.meta.env.VITE_AUTH0_DOMAIN;
  const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;
  const redirectUri = import.meta.env.VITE_AUTH0_CALLBACK_URL;
  if (!loginConfigured) {
    return <>{children}</>;
  }
  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{ redirect_uri: redirectUri, audience: import.meta.env.VITE_AUTH0_AUDIENCE }}
      onRedirectCallback={state => {
        window.history.replaceState(null, "", loginReturnPath(state?.returnTo));
      }}
    >
      <SessionReady>{children}</SessionReady>
    </Auth0Provider>
  );
}
