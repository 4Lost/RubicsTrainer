import lettering from "./assets/CFOP-1-1-01.svg";
import cases from "./cases";
import { mapCasesWithStyle } from "./../../../components/cubeCases";

import "./index.css";

function createRow(letter: string, edge: string, corner: string) {
  return (
    <>
      <tr>
        <td className={letter === "" ? "unavailable" : ""}>{letter}</td>
        <td className={edge === "" ? "unavailable" : ""}>{edge}</td>
        <td className={corner === "" ? "unavailable" : ""}>{corner}</td>
      </tr>
    </>
  );
}

function OldPochman() {
  return (
    <>
      <h1>Old Pochman</h1>
      <h2>1 - Overview</h2>

      <div className="text">
        Blindsolving conatins three steps:
        <ol>
          <li>
            Analysis: <br />
            You determin cyles of where wich cubie should go.
          </li>
          <li>
            {" "}
            Memorization:
            <br />
            Remember the determined cycles.
          </li>
          <li>
            Execution:
            <br />
            For every element of the cycle execute the change after another
            using the setup moves.
          </li>
        </ol>
      </div>

      <h2>2 - Steps</h2>
      <div className="text">
        <ol>
          <li>Look at the cube with yellow on top and orange on front.</li>
          <li>
            Determin the changes nessacary for the edges using the lettering
            <ul>
              <li>Check B slot and look to which letter the piece should go</li>
              <li>Remember the letter</li>
              <li>
                Check now where the piece in this place should go and note down
                the letter
              </li>
              <li>Continue until you reach a piece that should go to B</li>
              <li>
                If not all corners on wrong spaces where in the loop select one
                letter that has a wrong piece and note down
              </li>
              <li>Continue as earlier until the loop is finished</li>
              <li></li>
            </ul>
          </li>
          <li>Third step</li>
        </ol>
        x. If the number of unsolved corners is uneven, do a Ra-Prm after the
        edges and before the corners.
      </div>
      <h2>2 - Lettering</h2>
      <img src={lettering} className="lettering" />
      <h2>3 - Algorithms (5 Cases)</h2>
      {mapCasesWithStyle(cases["3"], "gridOne")}
      <h2>4 - Setup move list</h2>
      <table>
        <thead>
          <tr>
            <td></td>
            <td>Edge setup</td>
            <td>Corner setup</td>
          </tr>
        </thead>

        <tbody>
          {createRow("A", "<Jb>", "")}
          {createRow("B", "", "R D' <Y> D R'")}
          {createRow("C", "<Ja>", "F <Y> F'")}
          {createRow("D", "<T>", "F R' <Y> R F'")}
          {createRow("E", "l' <Jb> l", "F' D <Y> D' F")}
          {createRow("F", "d2 L <T> L' d2", "F2 D <Y> D' F2")}
          {createRow("G", "l' <Ja> l", "D R <Y> R' D'")}
          {createRow("H", "L' <T> L", "D <Y> D'")}
          {createRow("I", "", "R' <Y> R")}
          {createRow("J", "d L <T> L' d'", "R2 <Y> R2")}
          {createRow("K", "D' l' <Ja> l D", "R <Y> R'")}
          {createRow("L", "d' L' <T> L d", "<Y>")}
          {createRow("M", "l <Ja> l'", "R' F <Y> F' R")}
          {createRow("N", "L <T> L'", "")}
          {createRow("O", "l <Jb> l'", "D' R <Y> R' D")}
          {createRow("P", "d2 L' <T> L d2", "D' <Y> D")}
          {createRow("Q", "L' d L' <T> L d' L", "")}
          {createRow("R", "d' L <T> L' d", "F2 <Y> F2")}
          {createRow("S", "D l' <Ja> l D'", "D2 R <Y> R' D2")}
          {createRow("T", "d L' <T> L d'", "D2 <Y> D2")}
          {createRow("U", "D' L2 <T> L2 D", "F' <Y> F")}
          {createRow("V", "D2 L2 <T> L2 D2", "D' F' <Y> F D")}
          {createRow("W", "D L2 <T> L2 D'", "D2 F' <Y> F D2")}
          {createRow("X", "L2 <T> L2", "D F' <Y> F D'")}
        </tbody>
      </table>
    </>
  );
}

export default OldPochman;
