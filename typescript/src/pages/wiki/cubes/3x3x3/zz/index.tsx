import cases from "./cases";
import { mapCases } from "./../../../components/cubeCases";

import "./index.css";

function Zz() {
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

          <table>
            <tr>
              <td>2</td>
              <td>Move 1 edge to F/B-Face and make a F/B-Turn (+4)</td>
            </tr>
            <tr>
              <td>4</td>
              <td>Move the misoriented edges to the F/B-Face and make a F/B-Turn</td>
            </tr>
            <tr>
              <td>6</td>
              <td>Move 3 misoriented edges to the F/B-Face and make a F/B-Turn (+4)</td>
            </tr>
            <tr>
              <td>8</td>
              <td>4+4</td>
            </tr>
            <tr>
              <td>10</td>
              <td>4+6</td>
            </tr>
            <tr>
              <td>12</td>
              <td>4+8</td>
            </tr>
          </table>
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

        <h4>2.1.2 - Multiblocking (14 Cases)</h4>
        <h5>2.1.2.1 - Two parallel F2L-Blocks (2 Cases)</h5>

        {mapCases(cases["1"]["2"]["1"])}

        <h5>2.1.2.2 - Two adjacent F2L-Blocks (3 Cases)</h5>

        {mapCases(cases["1"]["2"]["2"])}

        <h5>2.1.2.3 - Adjacent F2L and D-Layer-Blocks (4 Cases)</h5>

        {mapCases(cases["1"]["2"]["3"])}

        <h5>2.1.2.4 - Diagonally opposite F2L and D-Layer-Blocks (5 Cases)</h5>

        {mapCases(cases["1"]["2"]["4"])}

        <h3>2.2 - Left/Right-hand 1x1x2 block (49 Cases)</h3>
        <h4>2.2.1 - D-Layer pairs (15 Cases)</h4>
        <h5>2.2.1.1 - Pieces seperated (8 Cases)</h5>

        {mapCases(cases["2"]["1"]["1"])}

        <h5>2.2.1.1 - Pieces connected (7 Cases)</h5>

        {mapCases(cases["2"]["1"]["2"])}

        <h4>2.2.2 - F2L-Pairs (34 Cases)</h4>
        <h5>2.2.2.1 - Pieces seperated (9 Cases)</h5>
        <h6>2.2.2.1.1 - Basic (3 Cases)</h6>

        {mapCases(cases["2"]["2"]["1"]["1"])}

        <h6>2.2.2.1.2 - Corner already placed (3 Cases)</h6>

        {mapCases(cases["2"]["2"]["1"]["2"])}

        <h6>2.2.2.1.3 - Edge already placed (3 Cases)</h6>

        {mapCases(cases["2"]["2"]["1"]["3"])}

        <h5>2.2.2.2 - Pieces connected (5 Cases)</h5>

        {mapCases(cases["2"]["2"]["2"])}

        <h5>2.2.2.3 - Openslotting (20 Cases)</h5>
        <h6>2.2.2.3.1 - Basic (6 Cases)</h6>

        {mapCases(cases["2"]["2"]["3"]["1"])}

        <h6>2.2.2.3.2 - Corner trapped (3 Cases)</h6>

        {mapCases(cases["2"]["2"]["3"]["2"])}

        <h6>2.2.2.3.3 - Edge trapped (3 Cases)</h6>

        {mapCases(cases["2"]["2"]["3"]["3"])}

        <h6>2.2.2.3.4 - Both trapped (3 Cases)</h6>

        {mapCases(cases["2"]["2"]["3"]["4"])}

        <h6>2.2.2.3.5 - Connected (5 Cases)</h6>

        {mapCases(cases["2"]["2"]["3"]["5"])}

        <h2>3 - Last layer</h2>

        <div className="text">
          For the last Layer use any method. Optimal would be ZBLL.
        </div>
    </>
  );
}

export default Zz;
