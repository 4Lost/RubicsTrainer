import { createCaseWithText } from "./../../../components/cubeCases";

const images = {
  files: import.meta.glob(
    "./assets/*.svg",
    {
      eager: true,
      query: "?url",
      import: "default",
    }
  ),
  prefix: "BEG"
};

const cases = {
  "1": [
    createCaseWithText(images, "1-1", "", ["D L D' L' D' F' D F"], "Enter edge to the left."),
    createCaseWithText(images, "1-2", "", ["D' R' D R D F D' F'"], "Enter edge to the right."),
  ],
  "2": {
    "1": [
      createCaseWithText(images, "2-1-1", "", ["U F R U R' U' F'"], "Permute Edges."),
      createCaseWithText(images, "2-1-2", "", ["4 x (F M)"], "Orient edges. This move has to be exectuted a even number of times. Turn U in between to move next flipped edge to the rotation spot."),
    ],
    "2": [
      createCaseWithText(images, "2-2-1", "", ["F D F2 D2 F2 D' F' U F D F2 D2 F2 D' F' U'"], "Permute corners."),
      createCaseWithText(images, "2-2-2", "", ["R F R' F'"], "Orient corners. This move has to be exectuted a multiple of three number of times. Turn U in between to move next turned corner to the rotation spot."),
    ],
  },
};

export default cases;
