import cases from "./cases";
import { mapCases } from "./../../../components/cubeCases";

import "./index.css";

function LayerByLayer() {
  return (
    <>
        <h1>Layer by layer (28 cases)</h1>
        <h2>1 - First layer (7 cases)</h2>
        <h3>1.1 - Edges (4 cases)</h3>

        {mapCases(cases["1"]["1"])}

        <h3>1.2 - Corners (3 cases)</h3>

        {mapCases(cases["1"]["1"])}

        <h2>2 - Second layer (4 cases)</h2>

        {mapCases(cases["2"])}

        <h2>3 - Last layer (17 cases)</h2>
        <h3>3.1 - Permute edges (2 cases)</h3>

        {mapCases(cases["3"]["1"])}

        <h3>3.2 - Orient edges (3 cases)</h3>

        {mapCases(cases["3"]["2"])}

        <h3>3.3 - Permute corners (4 cases)</h3>

        {mapCases(cases["3"]["3"])}

        <h3>3.4 - Orient corners (8 cases)</h3>

        {mapCases(cases["3"]["4"])}
    </>
  );
}

export default LayerByLayer;
