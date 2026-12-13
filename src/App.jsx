import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navibar from "./components/Navibar";
import Footer from "./components/Footer";
const App = () => {
  return (
    <div>
      <Navibar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
