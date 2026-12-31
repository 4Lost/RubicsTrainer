import cases from "./cases";
import { mapCases } from "./../../../components/cubeCases";

import "./index.css";

function Fridrich() {
  return (
    <>
        <h1>Fridrich (CFOP)</h1>
        <h2>1 - First two Layers (41 Cases)</h2>
        <h3>1.1 - Corner & Edge connected in Top Layer (12 Cases)</h3>

        {mapCases(cases["1"]["1"])}

        <h3>1.2 - Corner & Edge seperated in Top Layer (12 Cases)</h3>

        {mapCases(cases["1"]["2"])}

        <h3>1.3 - Insert Edge in first two Layers (6 Cases)</h3>

        {mapCases(cases["1"]["3"])}

        <h3>1.4 - Insert Corner in first two Layers (6 Cases)</h3>

        {mapCases(cases["1"]["4"])}

        <h3>1.5 - Corner & Edge connected in first two Layers (5 Cases)</h3>

        {mapCases(cases["1"]["5"])}

        <h2>2 - Third Layer (78 Cases)</h2>
        <h3>2.1 - Orient last Layer (57 Cases)</h3>
        <h4>2.1.1 - No Edges flipped correctly (8 Cases)</h4>

        {mapCases(cases["2"]["1"]["1"])}

        <h4>2.1.2 - All Edges flipped correctly (7 Cases)</h4>

        {mapCases(cases["2"]["1"]["2"])}

        <h4>2.1.3 - All Corners flipped correctly (2 Cases)</h4>

        {mapCases(cases["2"]["1"]["3"])}

        <h4>2.1.4 - Akward Shape (4 Cases)</h4>

        {mapCases(cases["2"]["1"]["4"])}

        <h4>2.1.5 - Small lightning Bold (4 Cases)</h4>

        {mapCases(cases["2"]["1"]["5"])}

        <h4>2.1.6 - Big lightning Bold (2 Cases)</h4>

        {mapCases(cases["2"]["1"]["6"])}

        <h4>2.1.7 - Fish Shape (4 Cases)</h4>

        {mapCases(cases["2"]["1"]["7"])}

        <h4>2.1.8 - Small L Shape (6 Cases)</h4>

        {mapCases(cases["2"]["1"]["8"])}

        <h4>2.1.9 - Knight Move (4 Cases)</h4>

        {mapCases(cases["2"]["1"]["9"])}

        <h4>2.1.10 - P Shape (4 Cases)</h4>

        {mapCases(cases["2"]["1"]["10"])}

        <h4>2.1.11 - I Shape (4 Cases)</h4>

        {mapCases(cases["2"]["1"]["11"])}

        <h4>2.1.12 - C Shape (2 Cases)</h4>

        {mapCases(cases["2"]["1"]["12"])}

        <h4>2.1.13 - Square Shape (2 Cases)</h4>

        {mapCases(cases["2"]["1"]["13"])}

        <h4>2.1.14 - T Shape (2 Cases)</h4>

        {mapCases(cases["2"]["1"]["14"])}

        <h4>2.1.15 - W Shape (2 Cases)</h4>

        {mapCases(cases["2"]["1"]["15"])}

        <h3>2.2 - Permute last Layer (21 Cases)</h3>
        <h4>2.2.1 - All Edges correct (3 Cases)</h4>

        {mapCases(cases["2"]["2"]["1"])}

        <h4>2.2.2 - All Corners correct (4 Cases)</h4>

        {mapCases(cases["2"]["2"]["2"])}

        <h4>2.2.3 - Two adjoining Corners & two Edges (6 Cases)</h4>

        {mapCases(cases["2"]["2"]["3"])}

        <h4>2.2.4 - Two apposing Corners & two Edges (8 Cases)</h4>

        {mapCases(cases["2"]["2"]["4"])}

        <h4>2.2.5 - Three Corners & three Edges (4 Cases)</h4>

        {mapCases(cases["2"]["2"]["5"])}

      </>
  );
}

export default Fridrich;
