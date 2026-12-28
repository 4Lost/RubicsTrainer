import c3x3x3 from "./../assets/3x3x3.svg";
import Notation from "./notation";

import Fridrich from "./fridrich";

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
        id: "beginner",
        name: "Beginner",
        page: <Notation />,
      },
      {
        id: "fridrich",
        name: "Fridrich (CFOP)",
        page: <Fridrich />,
      },
    ],
  },
];

export default rubicsAlgorithms;
