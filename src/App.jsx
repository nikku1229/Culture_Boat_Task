import { BrowserRouter, Routes, Route } from "react-router-dom";

import Design from "./pages/Design";
import About from "./pages/About";

import Header from "./components/Header";
import Footer from "./components/Footer";

import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Design />} />
          <Route path="/design" element={<Design />} />
          <Route path="/about-us" element={<About />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
