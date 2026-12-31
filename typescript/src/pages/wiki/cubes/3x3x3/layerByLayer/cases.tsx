import { createCase } from "./../../../components/cubeCases";

const images = {
  files: import.meta.glob(
    "./assets/*.svg",
    {
      eager: true,
      query: "?url",
      import: "default",
    }
  ),
  prefix: "LBL"
};

const cases = {
  "1" : {
    "1": [
      createCase(images, "1-1-1", "", ["F2"]),
      createCase(images, "1-1-2", "", ["F' U' R U"]),
      createCase(images, "1-1-3", "", ["F U' R U"]),
      createCase(images, "1-1-4", "", ["U' R U"]),
    ],
    "2": [
      createCase(images, "1-2-1", "", ["F D F'"]),
      createCase(images, "1-2-2", "", ["R' D' R"]),
      createCase(images, "1-2-3", "", ["F L D2 L' F'"]),
    ],
  },
  "2": [
    createCase(images, "2-1", "", ["D' R' D R D F D' F'"]),
    createCase(images, "2-2", "", ["D L D' L' D' F' D F"]),
    createCase(images, "2-3", "", ["R' D' R D2 R' D2 R D' F D F'"]),
    createCase(images, "2-4", "", ["F2 D2 F2 D2 F2"]),
  ],
  "3": {
    "1": [
      createCase(images, "3-1-1", "", ["U F R U R' U' F'"]),
      createCase(images, "3-1-2", "", ["F' L' U L F R U' R' U"]),
    ],
    "2": [
      createCase(images, "3-2-1", "", ["R E R2 E2 R U' R' E2 R2 E' R' U"]),
      createCase(images, "3-2-2", "", ["R E R2 E2 R U2 R' E2 R2 E' R' U2"]),
      createCase(images, "3-2-3", "", ["F L B 4x(R E) B' L' F'"]),
    ],
    "3": [
      createCase(images, "3-3-1", "", ["R' U L U' R U L' U'"]),
      createCase(images, "3-3-2", "", ["U L U' R' U L' U' R"]),
      createCase(images, "3-3-3", "", ["M' F R F' L' B2 L F R' F' M U2"]),
      createCase(images, "3-3-4", "", ["2x(M2 U2 M2 U)"]),
    ],
    "4": [
      createCase(images, "3-4-1", "", ["R' D R F D F' U' F D' F' R' D' R U"]),
      createCase(images, "3-4-2", "", ["U' R' D R F D F' U F D' F' R' D' R"]),
      createCase(images, "3-4-3", "", ["R' D R F D F' U2 F D' F' R' D' R U2"]),
      createCase(images, "3-4-4", "", ["U2 R' D R F D F' U2 F D' F' R' D' R"]),
      createCase(images, "3-4-5", "", ["R L2 U' L' U L U' L' U R' F 2x(U' L U L') F' L'"]),
      createCase(images, "3-4-6", "", ["L F 2x(L U' L' U) F' R U' L U' L U' L U L2 R'"]),
      createCase(images, "3-4-7", "", ["R U' L U L' U' L U L' R'", "F' L U' L' U L U' L' U F"]),
      createCase(images, "3-4-8", "", ["F' 2x(U' L U L') F", "R 2x(L U' L' U) R'"]),
    ],
  },
};

export default cases;
