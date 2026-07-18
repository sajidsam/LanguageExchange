import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const TITLE_MAP = {
  "/": "Language Exchange | Learn Languages in a Friendly Atmosphere",
  "/find-tutors": "Find Tutors | Language Exchange",
  "/add-tutorials": "Add Tutorials | Language Exchange",
  "/my-tutorials": "My Tutorials | Language Exchange",
  "/my-booked-tutors": "My Booked Tutors | Language Exchange",
  "/login": "Login | Language Exchange",
  "/register": "Register | Language Exchange",
};

const RouteTitle = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (TITLE_MAP[pathname]) {
      document.title = TITLE_MAP[pathname];
    } else if (pathname.startsWith("/find-tutors/")) {
      const cat = decodeURIComponent(pathname.replace("/find-tutors/", ""));
      document.title = `${cat} Tutors | Language Exchange`;
    } else if (pathname.startsWith("/tutor/")) {
      document.title = "Tutor Details | Language Exchange";
    } else {
      document.title = "Language Exchange";
    }
  }, [pathname]);

  return null;
};

export default RouteTitle;
