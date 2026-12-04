import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Categories from "./pages/Categories";


function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/checkout" element={<Checkout />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;