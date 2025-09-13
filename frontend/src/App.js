import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Radio from "./pages/Radio";
import TV from "./pages/TV";
import Mission from "./pages/Mission";
import News from "./pages/News";

function App() {
  return (
    <div className="App min-h-screen bg-white">
      <BrowserRouter>
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/radio" element={<Radio />} />
            <Route path="/tv" element={<TV />} />
            <Route path="/mision" element={<Mission />} />
            <Route path="/noticias" element={<News />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;