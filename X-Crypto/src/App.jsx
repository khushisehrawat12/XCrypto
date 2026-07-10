import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="px-6 md:px-20 bg-white dark:bg-black text-black dark:text-white min-h-screen">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}
