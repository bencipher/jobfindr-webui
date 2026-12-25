import { useAuth0 } from "@auth0/auth0-react";

export function useAuthHandler() {
  const { loginWithRedirect, logout, user } = useAuth0();
  return {
    user,
    login: () => loginWithRedirect({ appState: { returnTo: window.location.pathname + window.location.search } }),
    logout: () => logout({ logoutParams: { returnTo: window.location.origin } }),
  };
}
