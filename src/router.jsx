// src/router.jsx
import AboutScreen from "./Screen/AboutScreen"; // Ini halaman yang super lengkap
import HomeScreen from "./Screen/HomeScreen"; // Ini halaman utama

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <HomeScreen />,
      },
      {
        path: "/about", // Begitu diklik "About Us" di Navbar, dia lari ke sini
        element: <AboutScreen />,
      },
    ],
  },
]);
