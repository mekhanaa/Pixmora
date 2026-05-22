import { useState } from "react";

import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import About from "./components/about";
import Learn from "./components/learn";
import Help from "./components/help";
import CanvasEditor from "./components/CanvasEditor";

import "./style/style.css";

export default function App() {

  const [section, setSection] = useState("hero");

  return (
    <div className="app-container">

      <Navbar setSection={setSection} />

      {section === "hero" && (<><Hero /><CanvasEditor /></>)}

      {section === "about" && <About />}

      {section === "learn" && <Learn />}

      {section === "help" && <Help />}

    </div>
  );
}