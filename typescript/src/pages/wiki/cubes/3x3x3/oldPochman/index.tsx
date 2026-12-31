import cases from "./cases";
import { mapCases } from "./../../../components/cubeCases";

import "./index.css";

function createRow(letter: string, edge: string, corner: string) {
  return (
    <>
      <tr>
        <td>{letter}</td>
        <td>{edge}</td>
        <td>{corner}</td>
      </tr>
    </>
  );
}

function OldPochman() {
  return (
    <>
      <h1>Old Pochman</h1>
      <h2>1 - Steps</h2>

      <div className="text">
        x. If the number of unsolved corners is uneven, do a Ra-Prm after the
        edges and before the corners.
      </div>

      <h2>2 - Algorithms (5 Cases)</h2>

      {mapCases(cases["2"])}

      <h2>3 - Lettering</h2>
      <h2>4 - Setup move list</h2>

      <table>
        <th>
          <td></td>
          <td>Edge setup</td>
          <td>Corner setup</td>
        </th>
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
      </table>
    </>
  );
}

export default OldPochman;
