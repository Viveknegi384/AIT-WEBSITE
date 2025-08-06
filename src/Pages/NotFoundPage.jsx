import { NavLink } from "react-router-dom";
import { pageError } from "../assets/Images/Open";

function NotFoundPage() {
  return (
    <div className="flex flex-col h-[calc(100vh)] items-center justify-center bg-cblue-50">
      <img src={pageError} className="" />
      <p className="text-white text-lg">
        Oops! The page you are looking for does not exist.
      </p>
      <NavLink to="/" className="underline text-center text-blue pointer">
        Go to Home Page
      </NavLink>
    </div>
  );
}

export default NotFoundPage;
