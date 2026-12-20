import { Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import Wiki from "./pages/wiki";
import WikiRubicsNotation from "./pages/wiki/3x3x3/notation";

export default function App() {
  return (
    <Routes>
      {/* Pages with Header */}
      <Route path="/" element={<Home />} />
      <Route path="/wiki" element={<Wiki />} />
      <Route
        path="/wiki/3x3x3-rubics-notation"
        element={<WikiRubicsNotation />}
      />
      <Route
        path="/wiki/3x3x3-rubics-beginner"
        element={<WikiRubicsNotation />}
      />
      <Route
        path="/wiki/3x3x3-rubics-fridrich"
        element={<WikiRubicsNotation />}
      />
    </Routes>
  );
}
