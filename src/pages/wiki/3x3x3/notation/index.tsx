import Sidenav from "./../../components/sidebar";
import notation from "./assets/3x3x3-notation.svg";
import "./index.css";

function Wiki() {
  return (
    <div className="page-layout">
      <aside className="sidebar">
        <Sidenav cube="3x3x3-rubics" algorithm="notation" />
      </aside>

      <main className="content">
        <h1>Notation</h1>
        <div className="box">
          <img src={notation} className="navigation" alt="Rubik's Cube" />
          <div className="explanation">
            <u>Wide moves</u>
            <br />f = F S
            <br />r = F R'
            <br />b = B S'
            <br />l = L M
            <br />u = U E'
            <br />d = D E
            <br />x = R M' L'
            <br />y = U E' D'
            <br />z = F S B'
          </div>
          <div className="explanation">
            All moves are clockwise from the point of the face.
            <br />
            Letters followed by a 2 indicate a 180 degree move.
            <br />
            Letters followed by a ' indicate a reverse move.
          </div>
        </div>
      </main>
    </div>
  );
}

export default Wiki;
