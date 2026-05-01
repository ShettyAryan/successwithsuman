import { createBrowserRouter } from "react-router";
import RootLayout from "./RootLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Framework from "./pages/Framework";
import Masterclass from "./pages/Masterclass";
import Contact from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "framework", Component: Framework },
      { path: "masterclass", Component: Masterclass },
      { path: "contact", Component: Contact },
    ],
  },
]);
