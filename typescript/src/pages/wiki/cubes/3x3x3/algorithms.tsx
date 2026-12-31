import c3x3x3 from "./../assets/3x3x3.svg";

import Notation from "./notation";
import OldPochman from "./oldPochman";
import MTwo from "./m2";
import Beginner from "./beginner";
import LayerByLayer from "./layerByLayer";
import Fridrich from "./fridrich";
import Zz from "./zz";
import Zbll from "./zbll";

export const rubicsAlgorithms = [
  {
    id: "3x3x3-rubics",
    icon: c3x3x3,
    name: "3x3x3 Rubic's cube",
    items: [
      {
        id: "notation",
        name: "Notation",
        page: <Notation />,
      },
      {
        id: "oldPochman",
        name: "Old Pochman ()",
        page: <OldPochman />,
      },
      {
        id: "m2",
        name: "M2 ()",
        page: <MTwo />,
      },
      {
        id: "beginner",
        name: "Beginner",
        page: <Beginner />,
      },
      {
        id: "layerByLayer",
        name: "Layer by layer",
        page: <LayerByLayer />,
      },
      {
        id: "fridrich",
        name: "Fridrich (CFOP)",
        page: <Fridrich />,
      },
      {
        id: "zz",
        name: "ZZ ()",
        page: <Zz />,
      },
      {
        id: "zbll",
        name: "Zborowski-Bruchem last layer (ZBLL)",
        page: <Zbll />,
      },
    ],
  },
];

export default rubicsAlgorithms;
