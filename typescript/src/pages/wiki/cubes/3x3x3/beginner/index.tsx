import cases from "./cases";
import { mapCasesWithText } from "./../../../components/cubeCases";

import "./index.css";

function Beginner() {
  return (
    <>
        <h1>Beginner</h1>
        <h2>1 - Secound Layer (2 Cases)</h2>

        {mapCasesWithText(cases["1"])}

        <h2>2 - Third Layer (4 Cases)</h2>
        <h3>2.1 - Edges (2 Cases)</h3>

        {mapCasesWithText(cases["2"]["1"])}

        <h3>2.1 - Corners (2 Cases)</h3>

        {mapCasesWithText(cases["2"]["2"])}
      </>
  );
}

export default Beginner;
