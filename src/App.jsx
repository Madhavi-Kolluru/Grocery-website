
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Categories from "./pages/Categories";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        {/* Common Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />

            {/* Redirect unknown routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Common Footer */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
