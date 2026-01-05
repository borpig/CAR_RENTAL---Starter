import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";
// All future pages import here
import { Home } from "lucide-react"; // This import is currently unused
import HomePage from "./pages/HomePage.jsx";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div className="text-zinc-100 bg-zinc-900">
      <NavBar />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
