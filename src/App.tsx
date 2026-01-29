import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Contact from "./pages/Contact";
import AboutApp from "./pages/AboutApp";
import Projects from "./pages/Projects";


const router = createBrowserRouter([
  {
    path: "/",
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "aboutApp", element: <AboutApp /> },
      { path: "services", element: <Services /> },
      { path: "services/:slug", element: <ServiceDetail /> },
      { path: "contact", element: <Contact /> },
      { path: "projects", element: <Projects /> },
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
