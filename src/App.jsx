
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Checkout from "./pages/Checkout";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        {/* Reusable Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
  <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Reusable Footer */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
