import "./App.css";
import logo_byn from "../src/assets/logo_byn.png";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeComponent from "./components/Home/HomeComponent.jsx";
import AboutComponent from "./components/About/AboutComponent.jsx";
import Navbar from "./components/Navbar/NavbarComponent.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomeComponent />} />
        <Route path="/about" element={<AboutComponent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
