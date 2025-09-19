import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/Main.layouts";
import Private from "../layouts/Private.layouts";


//page of layout public
import Home from "../pages/home";
import Abouts from "../pages/about";
import Contact from "../pages/contacts";


export default function AppRouter() {
    return (
        <Router>
            {/* route public */}
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={< Abouts />} />
                    <Route path="/contact" element={< Contact />} />
                </Route>
                <Route element={<Private />}>
                    <Route />
                    <Route />
                </Route>
            </Routes>
        </Router>



    )
}