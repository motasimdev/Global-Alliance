import { createBrowserRouter } from "react-router";
import Root from "../components/layouts/Root";
// import Home from "../components/pages/Home";
// import About from "../components/pages/About";
// import University from "../components/pages/University";
// import Blog from "../components/pages/Blog";
// import Contact from "../components/pages/Contact";
// import BlogDetails from "../components/layouts/blog/BlogDetails";
// import BecomeAPartner from "../components/pages/BecomeAPartner";
// import universityDetails from "../components/layouts/university/universityDetails";
// import Login from "../components/pages/Login";
// import Signup from "../components/pages/Signup";
// import Error from "../components/pages/Error";
// import Recruiter from "../components/pages/Recruiter";
// import Destination from "../components/pages/Destination";
// import Destination_Details from "../components/pages/Destination_Details";

const AppRoutes = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        lazy: () => import("../components/pages/Home").then((m) => ({ Component: m.default })),
      },
      {
        path: "about-us",
        lazy: () => import("../components/pages/About").then((m) => ({ Component: m.default })),
      },
      {
        path: "university",
        lazy: () => import("../components/pages/University").then((m) => ({ Component: m.default })),
      },
      {
        path: "university-details/:slug",
        lazy: () => import("../components/layouts/university/universityDetails").then((m) => ({ Component: m.default })),
      },
      {
        path: "destination",
        lazy: () => import("../components/pages/Destination").then((m) => ({ Component: m.default })),
      },
      {
        path: "destination/:slug",
        lazy: () => import("../components/pages/Destination_Details").then((m) => ({ Component: m.default })),
      },
      {
        path: "recruiter",
        lazy: () => import("../components/pages/Recruiter").then((m) => ({ Component: m.default })),
      },
      {
        path: "blogs",
        lazy: () => import("../components/pages/Blog").then((m) => ({ Component: m.default })),
      },
      {
        path: "blog/:slug",
        lazy: () => import("../components/layouts/blog/BlogDetails").then((m) => ({ Component: m.default })),
      },
      {
        path: "contact",
        lazy: () => import("../components/pages/Contact").then((m) => ({ Component: m.default })),
      },
      {
        path: "login",
        lazy: () => import("../components/pages/Login").then((m) => ({ Component: m.default })),
      },
      {
        path: "signup",
        lazy: () => import("../components/pages/Signup").then((m) => ({ Component: m.default })),
      },
      {
        path: "become-a-partner",
        lazy: () => import("../components/pages/BecomeAPartner").then((m) => ({ Component: m.default })),
      },
      {
        path: "*",
        lazy: () => import("../components/pages/Error").then((m) => ({ Component: m.default })),
      },
    ],
  },
]);

export default AppRoutes;
