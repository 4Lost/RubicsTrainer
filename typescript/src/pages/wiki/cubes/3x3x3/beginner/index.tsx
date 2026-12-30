import cases from "./cases";
import { mapCases } from "./../../../components/cubeCases";

import "./index.css";

function Beginner() {
  return (
    <>
        <h1>Beginner</h1>
        <h2>1 - First two Layers (2 Cases)</h2>

        {mapCases(cases["1"])}

        <h1>2 - Third Layer (4 Cases)</h1>

        {mapCases(cases["2"])}

      </>
  );
}

export default Beginner;
