import "./App.css";
import AuthPage from "./auth/Login";
import Footer from "./common/Footer";
import Header from "./common/Header";
import Add from "./components/Add";
import Home from "./components/Home";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";

const Layout = () => (
  <>
    <Header />
    <Outlet />
    <Footer />
  </>
);

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/", // Default route
          element: <AuthPage />, // Login page at "/"
        },
        {
          path: "/home",
          element: <Home />, // Home page at "/home"
        },
        {
          path: "/add",
          element: <Add />, // Add page at "/add"
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
