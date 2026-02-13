import { createBrowserRouter } from "react-router";
import  HomePage  from "../pages/HomePage";
import CaseStudyPage from "../pages/CaseStudyPage";
import  ServicesPage  from "../pages/ServicesPage";
import AboutPage from "../pages/AboutPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/case-studies",
    Component: CaseStudyPage,
  },
  {
    path: "/services",
    Component: ServicesPage,
  },
  {
    path: "/about-us",
    Component: AboutPage,
  }
]); 