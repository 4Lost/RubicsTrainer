import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidenav from "/src/pages/wiki/components/sidebar";
import "./index.css";

function Wiki() {
  const [selected, setSelected] = useState<string | null>(null);
  const navigate = useNavigate();

  return (
    <div className="page-layout">
      <aside className="sidebar">
        <Sidenav cube="3x3x3-rubics" algorithm="notation" />
      </aside>

      <main className="content">{/* Your page content */}</main>
    </div>
  );
}

export default Wiki;
