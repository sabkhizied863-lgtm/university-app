import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StudentProvider } from "./Context/StudentProvider";
import { Header } from "./Component/Header";
import { Navbar } from "./Component/Navbar";
import { Footer } from "./Component/Footer";
import Home from "./Pages/Home";
import Etudiants from "./Pages/Etudiants";
import DetailEtudiant from "./Pages/DetailEtudiant";
import Contact from "./Pages/Contact";
import NotFound from "./Pages/NotFound";
import "./App.css";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <div className="app-wrapper">
          <Header />
          <Navbar />
          <main className="app-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/etudiants" element={<Etudiants />} />
              <Route path="/etudiants/:id" element={<DetailEtudiant />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;
