import c3x3x3 from "./cubes/assets/3x3x3.svg";
import rubicsAlgorithms from "./cubes/3x3x3/algorithms";
import RubicsNotation from "./cubes/3x3x3/notation";

export const algorithms = [
  {
    id: "2x2x2-rubics",
    icon: c3x3x3,
    name: "3x3x3 Rubic's cube",
    items: [
      {
        id: "notation",
        name: "Notation",
        page: <RubicsNotation />,
      },
    ],
  },
  ...rubicsAlgorithms
];

export default algorithms;
