import Header from "./components/Header/Header";
import { Outlet, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer/Footer";
import FeedBackForm from "./components/Navbar/FeedBackForm";
import NotFoundPage from "./Pages/NotFoundPage";

function Layout() {
  return (
    <>
      <Header />
      <FeedBackForm />

      <Outlet />

      <Footer />
    </>
  );
}

export default Layout;
