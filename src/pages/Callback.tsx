import { Link } from "react-router-dom";

export default function Callback() {
  return (
    <div role="alert" className="p-6 text-center">
      Sign-in could not be completed. <Link to="/" className="underline">Return to jobs</Link>
    </div>
  );
}
