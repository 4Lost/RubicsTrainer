import { Outlet, useParams } from "react-router-dom";
import Sidenav from "./../sidebar";
import "./index.css";

export default function WikiLayout() {
  const { cube, alg } = useParams();

  return (
    <div className="page-layout">
      <aside className="sidebar">
        <Sidenav cube={cube} algorithm={alg} />
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
