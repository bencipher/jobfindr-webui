import React from "react";
import { withAuthenticationRequired } from "@auth0/auth0-react";
import { loginConfigured } from "../../utils/auth";
import { PageLoader } from "../page-loader";

interface ProtectedRouteProps {
  element: React.ComponentType<any>;
  [key: string]: any;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  element,
  ...args
}) => {
  const Component = React.useMemo(() => withAuthenticationRequired(element, {
    onRedirecting: () => <PageLoader />,
  }), [element]);
  if (!loginConfigured) return <p role="alert">Sign-in is temporarily unavailable.</p>;
  return <Component {...args} />;
};

export default ProtectedRoute;
