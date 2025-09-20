import "./App.css";
import Home from "./routes/Home";
import About from "./routes/About";
import { HashRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<div>Not Found</div>} />
      </Routes>
    </HashRouter>
  );
}
export default App;
