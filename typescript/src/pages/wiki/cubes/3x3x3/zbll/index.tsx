import cases from "./cases";
import { mapCases } from "./../../../components/cubeCases";

import "./index.css";

function Zbll() {
  return (
    <>
        <h1>Zborowski-Bruchem last layer (ZBLL - 778 Cases)</h1>
        <h2>1 - Last slot (306 cases)</h2>
        <h3>1.1 - Corner and edges connected in top layer (96 cases)</h3>
        <h4>1.1.1 - ConU_1a (16 cases)</h4>

        {mapCases(cases["1"]["1"]["1"])}

        <h4>1.1.2 - ConU_2a (16 cases)</h4>

        {mapCases(cases["1"]["1"]["2"])}

        <h4>1.1.1.3 - ConU_3a (16 cases)</h4>

        {mapCases(cases["1"]["1"]["3"])}

        <h4>1.1.1.4 - ConU_1b (16 cases)</h4>

        {mapCases(cases["1"]["1"]["4"])}

        <h4>1.1.1.5 - ConU_2b (16 cases)</h4>

        {mapCases(cases["1"]["1"]["5"])}

        <h4>1.1.1.6 - ConU_3b (16 cases)</h4>

        {mapCases(cases["1"]["1"]["6"])}

        <h3>1.2 - Corner and edges seperated in top layer (96 cases)</h3>
        <h4>1.2.1 - SepU_1a (16 cases)</h4>

        {mapCases(cases["1"]["2"]["1"])}

        <h4>1.2.2 - SepU_2a (16 cases)</h4>

        {mapCases(cases["1"]["2"]["2"])}

        <h4>1.2.3 - SepU_3a (16 cases)</h4>

        {mapCases(cases["1"]["2"]["3"])}

        <h4>1.2.4 - SepU_1b (16 cases)</h4>

        {mapCases(cases["1"]["2"]["4"])}

        <h4>1.2.5 - SepU_2b (16 cases)</h4>

        {mapCases(cases["1"]["2"]["5"])}

        <h4>1.2.6 - SepU_3b (16 cases)</h4>

        {mapCases(cases["1"]["2"]["6"])}

        <h3>1.3 - Insert edge in first two layers (48 cases)</h3>
        <h4>1.3.1 - InsertE_1 (16 cases)</h4>

        {mapCases(cases["1"]["3"]["1"])}

        <h4>1.3.2 - InsertE_2 (16 cases)</h4>

        {mapCases(cases["1"]["3"]["2"])}

        <h4>1.3.3 - InsertE_3 (16 cases)</h4>

        {mapCases(cases["1"]["3"]["3"])}

        <h3>1.4 - Insert corner in first two layers (48 cases)</h3>
        <h4>1.4.1 - InsertC_1 (16 cases)</h4>

        {mapCases(cases["1"]["4"]["1"])}

        <h4>1.4.2 - InsertC_2 (16 cases)</h4>

        {mapCases(cases["1"]["4"]["2"])}

        <h4>1.4.3 - InsertC_3 (16 cases)</h4>

        {mapCases(cases["1"]["4"]["3"])}

        <h3>1.5 - Corner and edge connected in first two layers (18 cases)</h3>
        <h4>1.5.1 - ConF2L_1 (16 cases)</h4>

        {mapCases(cases["1"]["5"]["1"])}

        <h4>1.5.2 - ConF2L_2 (16 cases)</h4>

        {mapCases(cases["1"]["5"]["2"])}

        <h4>1.5.3 - ConF2L_3 (16 cases)</h4>

        {mapCases(cases["1"]["5"]["3"])}

        <h2>2 - Last layer (472 cases)</h2>
        <h3>2.1 - Sune (72 cases)</h3>
        <h4>2.1.1 - PLL correct (1 cases)</h4>

        {mapCases(cases["2"]["1"]["1"])}

        <h4>2.1.2 - All edges correct (10 cases)</h4>

        {mapCases(cases["2"]["1"]["2"])}

        <h4>2.1.3 - All corners correct (11 cases)</h4>

        {mapCases(cases["2"]["1"]["3"])}

        <h4>2.1.4 - Two adjoining corners and two edges (24 cases)</h4>

        {mapCases(cases["2"]["1"]["4"])}

        <h4>2.1.5 - Two opposing corners and two edges (10 cases)</h4>

        {mapCases(cases["2"]["1"]["5"])}

        <h4>2.1.6 - Three corners and three edges (16 cases)</h4>

        {mapCases(cases["2"]["1"]["6"])}
        <h3>2.2 - Anti-Sune (72 cases)</h3>
        <h4>2.2.1 - PLL correct (1 cases)</h4>

        {mapCases(cases["2"]["2"]["1"])}

        <h4>2.2.2 - All edges correct (10 cases)</h4>

        {mapCases(cases["2"]["2"]["2"])}

        <h4>2.2.3 - All corners correct (11 cases)</h4>

        {mapCases(cases["2"]["2"]["3"])}

        <h4>2.2.4 - Two adjoining corners and two edges (24 cases)</h4>

        {mapCases(cases["2"]["2"]["4"])}

        <h4>2.2.5 - Two opposing corners and two edges (10 cases)</h4>

        {mapCases(cases["2"]["2"]["5"])}

        <h4>2.2.6 - Three corners and three edges (16 cases)</h4>

        {mapCases(cases["2"]["2"]["6"])}

        <h3>2.3 - U (72 cases)</h3>
        <h4>2.3.1 - PLL correct (1 cases)</h4>

        {mapCases(cases["2"]["3"]["1"])}

        <h4>2.3.2 - All edges correct (10 cases)</h4>

        {mapCases(cases["2"]["3"]["2"])}

        <h4>2.3.3 - All corners correct (11 cases)</h4>

        {mapCases(cases["2"]["3"]["3"])}

        <h4>2.3.4 - Two adjoining corners and two edges (24 cases)</h4>

        {mapCases(cases["2"]["3"]["4"])}

        <h4>2.3.5 - Two opposing corners and two edges (10 cases)</h4>

        {mapCases(cases["2"]["3"]["5"])}

        <h4>2.3.6 - Three corners and three edges (16 cases)</h4>

        {mapCases(cases["2"]["3"]["6"])}

        <h3>2.4 - T (72 cases)</h3>
        <h4>2.4.1 - PLL correct (1 cases)</h4>

        {mapCases(cases["2"]["4"]["1"])}

        <h4>2.4.2 - All edges correct (10 cases)</h4>

        {mapCases(cases["2"]["4"]["2"])}

        <h4>2.4.3 - All corners correct (11 cases)</h4>

        {mapCases(cases["2"]["4"]["3"])}

        <h4>2.4.4 - Two adjoining corners and two edges (24 cases)</h4>

        {mapCases(cases["2"]["4"]["4"])}

        <h4>2.4.5 - Two opposing corners and two edges (10 cases)</h4>

        {mapCases(cases["2"]["4"]["5"])}

        <h4>2.4.6 - Three corners and three edges (16 cases)</h4>

        {mapCases(cases["2"]["1"]["6"])}

        <h3>2.5 - L (72 cases)</h3>
        <h4>2.5.1 - PLL correct (1 cases)</h4>

        {mapCases(cases["2"]["5"]["1"])}

        <h4>2.5.2 - All edges correct (10 cases)</h4>

        {mapCases(cases["2"]["5"]["2"])}

        <h4>2.5.3 - All corners correct (11 cases)</h4>

        {mapCases(cases["2"]["5"]["3"])}

        <h4>2.5.4 - Two adjoining corners and two edges (24 cases)</h4>

        {mapCases(cases["2"]["5"]["4"])}

        <h4>2.5.5 - Two opposing corners and two edges (10 cases)</h4>

        {mapCases(cases["2"]["5"]["5"])}

        <h4>2.5.6 - Three corners and three edges (16 cases)</h4>

        {mapCases(cases["2"]["5"]["6"])}

        <h3>2.6 - Pi (72 cases)</h3>
        <h4>2.6.1 - PLL correct (1 cases)</h4>

        {mapCases(cases["2"]["6"]["1"])}

        <h4>2.6.2 - All edges correct (10 cases)</h4>

        {mapCases(cases["2"]["6"]["2"])}

        <h4>2.6.3 - All corners correct (11 cases)</h4>

        {mapCases(cases["2"]["6"]["3"])}

        <h4>2.6.4 - Two adjoining corners and two edges (24 cases)</h4>

        {mapCases(cases["2"]["6"]["4"])}

        <h4>2.6.5 - Two opposing corners and two edges (10 cases)</h4>

        {mapCases(cases["2"]["6"]["5"])}

        <h4>2.6.6 - Three corners and three edges (16 cases)</h4>

        {mapCases(cases["2"]["6"]["6"])}

        <h3>2.7 - H (40 cases)</h3>
        <h4>2.7.1 - PLL correct (1 cases)</h4>

        {mapCases(cases["2"]["6"]["1"])}

        <h4>2.7.2 - All edges correct (6 cases)</h4>

        {mapCases(cases["2"]["7"]["2"])}

        <h4>2.7.3 - All corners correct (7 cases)</h4>

        {mapCases(cases["2"]["7"]["3"])}

        <h4>2.7.4 - Two adjoining corners and two edges (12 cases)</h4>

        {mapCases(cases["2"]["7"]["4"])}

        <h4>2.7.5 - Two opposing corners and two edges (6 cases)</h4>

        {mapCases(cases["2"]["7"]["5"])}

        <h4>2.7.6 - Three corners and three edges (8 cases)</h4>

        {mapCases(cases["2"]["7"]["6"])}

    </>
  );
}

export default Zbll;
