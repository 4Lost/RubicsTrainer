import cases from "./cases";
import { mapCases } from "./../../../components/cubeCases";

import "./index.css";

function Beginner() {
  return (
    <>
        <h1>ZZ ()</h1>
        <h2>1 - EO Line</h2>
        <h3>1.1 - Edge Orientation</h3>
        <h4>1.1.1 - EO Detection</h4>

        <div className="text">
          Check all U/D-Face edges and the F/B-Face edges on the E-Slice for bad edges. The edges are good if they have the color of the U/D-Face or the color of the F/B-Face with the L/R-Face color as secound color. Keep track of all bad edges.
        </div>

        <h4>1.1.2 - EO Strategy</h4>

        <div className="text">
          F/B-Turn changes orientation of all edges on F/B-Face. <br/>
          Number of all bad edges:
          2: Move 1 edge to F/B-Face and make a F/B-Turn (+4)
          4: Move the misoriented edges to the F/B-Face and make a F/B-Turn
          6: Move 3 misoriented edges to the F/B-Face and make a F/B-Turn (+4)
          8: 4+4
          10: 4+6
          12: 4+8
        </div>

        <h3>1.2 - Line</h3>

        <div className="text">
          Solve DF-Edge and DB-Edge intuitively without F/B-Turns.
        </div>

        <h2>2 - F2L-Blockbuilding (65 Cases)</h2>
        <h3>2.1 - Left/Right-hand 1x2x2 Block (16 Cases)</h3>

        <div className="text">
          Make a 1x1x2 Block, insert the other Edge in the L/R-Face and add the block to it.
        </div>

        <h4>2.1.1 - Badly connected blocks (2 Cases)</h4>

        {mapCases(cases["1"]["1"])}

        <h1>2 - Third Layer (4 Cases)</h1>

        {mapCases(cases["1"]["2"])}

      </>
  );
}

export default Beginner;
