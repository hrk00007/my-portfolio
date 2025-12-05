// src/App.tsx (replace existing main area)
import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import TopTabs from "./components/TopTabs/TopTabs";
import MainCard from "./components/MainCard/MainCard";

// pages
import About from "./pages/About";
// import Resume from "./pages/Resume";
// import Projects from "./pages/Projects";
// import Certifications from "./pages/Certifications";
// import Extra from "./pages/Extra";
// import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="min-h-screen flex bg-[var(--bg)] text-white">
      <aside className="w-80 p-6">
        <Sidebar />
      </aside>

      <main className="flex-1 px-8 py-8 max-w-[1280px] mx-auto">
        {/* MainCard provides the rounded card background & padding */}
        <MainCard>
          {/* <TopTabs /> */}
          <Routes>
            <Route path="/" element={<About />} />
            {/* <Route path="/resume" element={<Resume />} /> */}
            {/* <Route path="/projects" element={<Projects />} /> */}
            {/* <Route path="/certifications" element={<Certifications />} /> */}
            {/* <Route path="/extra" element={<Extra />} /> */}
            {/* <Route path="/contact" element={<Contact />} /> */}
          </Routes>
        </MainCard>
      </main>
    </div>
  );
}
