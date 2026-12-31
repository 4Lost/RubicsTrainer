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
  prefix: "CFOP"
};

const cases = {
  "1": {
    "1": [
      createCase(images, "1-1-01", "", ["U R U' R'"]),
      createCase(images, "1-1-02", "", ["U' R U2 R' U F' U' F"]),
      createCase(images, "1-1-03", "", ["U F' U F U' F' U' F"]),
      createCase(images, "1-1-04", "", ["F' U F U' d' F U F'"]),
      createCase(images, "1-1-05", "", ["U' R U' R' U R U R'"]),
      createCase(images, "1-1-06", "", ["R U' R' U d R' U' R"]),
      createCase(images, "1-1-07", "", ["U' F' U F"]),
      createCase(images, "1-1-08", "", ["U F' U2 F U' R U R'"]),
      createCase(images, "1-1-09", "", ["R U2 R' U' R U R'"]),
      createCase(images, "1-1-10", "", ["y' R' U' R U2 R' U' R U R' U' R"]),
      createCase(images, "1-1-11", "", ["F' U2 F U F' U' F"]),
      createCase(images, "1-1-12", "", ["R U R' U2 R U R' U' R U R'"]),
    ],
    "2": [
      createCase(images, "1-2-01", "", ["U' R U2 R' U' R U2 R'"]),
      createCase(images, "1-2-02", "", ["F' U' F"]),
      createCase(images, "1-2-03", "", ["U' R U R' U' R U2 R'"]),
      createCase(images, "1-2-04", "", ["U F' U' F U' F' U' F"]),
      createCase(images, "1-2-05", "", ["U' R U R' U R U R'"]),
      createCase(images, "1-2-06", "", ["U F' U' F U F' U2 F"]),
      createCase(images, "1-2-07", "", ["R U R'"]),
      createCase(images, "1-2-08", "", ["U F' U2 F U F' U2 F"]),
      createCase(images, "1-2-09", "", ["U2 R U R' U R U' R'"]),
      createCase(images, "1-2-10", "", ["U' F' U2 F U' F' U F"]),
      createCase(images, "1-2-11", "", ["U R U2 R' U R U' R'"]),
      createCase(images, "1-2-12", "", ["U2 F' U' F U' F' U F"]),
    ],
    "3": [
      createCase(images, "1-3-1", "", ["U' F' U F U R U' R'"]),
      createCase(images, "1-3-2", "", ["U R U' R' U' F' U F"]),
      createCase(images, "1-3-3", "", ["R U R' U' R U R'"]),
      createCase(images, "1-3-4", "", ["F' U F U' F' U F"]),
      createCase(images, "1-3-5", "", ["R U' R' U R U' R'"]),
      createCase(images, "1-3-6", "", ["F' U' F U F' U' F"]),
    ],
    "4": [
      createCase(images, "1-4-1", "", ["R U R' U' R U R' U' R U R'"]),
      createCase(images, "1-4-2", "", ["R U' R' d R' U R"]),
      createCase(images, "1-4-3", "", ["U F' U F U F' U2 F"]),
      createCase(images, "1-4-4", "", ["U F' U' F d' F U F'"]),
      createCase(images, "1-4-5", "", ["U' R U' R' U' R U2 R'"]),
      createCase(images, "1-4-6", "", ["U' R U R' d R' U' R"]),
    ],
    "5": [
      createCase(images, "1-5-1", "", ["R U' R' d R' U2 R U R' U2 R"]),
      createCase(images, "1-5-2", "", ["R U' R' U R U2 R' U R U' R'"]),
      createCase(images, "1-5-3", "", ["R U R' U' R U' R' U d R' U' R"]),
      createCase(images, "1-5-4", "", ["R U' R' U' R U R' U' R U2 R'"]),
      createCase(images, "1-5-5", "", ["R U' R' d R' U' R U' R' U' R"]),
    ],
  },
  "2": {
    "1": {
      "1": [
        createCase(images, "2-1-01-1", "", ["R U B' l U l2 x' U' R' F R F'"]),
        createCase(images, "2-1-01-2", "", ["R' F R F' U2 R' F R y' R2 U2 R"]),
        createCase(images, "2-1-01-3", "", ["f R U R' U' f' U' F R U R' U' F'"]),
        createCase(images, "2-1-01-4", "", ["f R U R' U' f' U F R U R' U' F'"]),
        createCase(images, "2-1-01-5", "", ["R U R' U R' F R F' U2 R' F R F'"]),
        createCase(images, "2-1-01-6", "", ["M' U2 M U2 M' U M U2 M' U2 M"]),
        createCase(images, "2-1-01-7", "", ["r' R U R U R' U' r R2 F R F'"]),
        createCase(images, "2-1-01-8", "", ["r U R' U R U2 r2 U' R U' R' U2 r"]),
      ],
      "2": [
        createCase(images, "2-1-02-1", "Pi", ["L U' R' U L' U R U R' U R"]),
        createCase(images, "2-1-02-2", "H", ["R U R' U R U' R' U R U2 R'"]),
        createCase(images, "2-1-02-3", "Anti-Sune", ["L' U' L U' L' U2 L"]),
        createCase(images, "2-1-02-4", "Sune", ["R' U2 R U R' U R"]),
        createCase(images, "2-1-02-5", "T", ["R' F' L F R F' L' F"]),
        createCase(images, "2-1-02-6", "U", ["R2 D R' U2 R D' R' U2 R'"]),
        createCase(images, "2-1-02-7", "L", ["R' F' L' F R F' L F"]),
      ],
      "3": [
        createCase(images, "2-1-03-1", "", ["M' U' M U2 M' U' M"]),
        createCase(images, "2-1-03-2", "", ["L' R U R' U' L R' F R F'"]),
      ],
      "4": [
        createCase(images, "2-1-04-1", "", ["R U R' U' R U' R' F' U' F R U R'"]),
        createCase(images, "2-1-04-2", "", ["F R' F R2 U' R' U' R U R' F2"]),
        createCase(images, "2-1-04-3", "", ["R U R' U R U2 R' F R U R' U' F'"]),
        createCase(images, "2-1-04-4", "", ["R' U' R U' R' U2 R F R U R' U' F'"]),
      ],
      "5": [
        createCase(images, "2-1-05-1", "", ["r U R' U R U2 r'"]),
        createCase(images, "2-1-05-2", "", ["l' U' L U' L' U2 l"]),
        createCase(images, "2-1-05-3", "", ["r U R' U R' F R F' R U2 r'"]),
        createCase(images, "2-1-05-4", "", ["M' R' U' R U' R' U2 R U' R r'"]),
      ],
      "6": [
        createCase(images, "2-1-06-1", "", ["L F' L' U' L U F U' L'"]),
        createCase(images, "2-1-06-2", "", ["R' F R U R' U' F' U R"]),
      ],
      "7": [
        createCase(images, "2-1-07-1", "", ["R U R' U' R' F R2 U R' U' F'"]),
        createCase(images, "2-1-07-2", "", ["R U R' U R' F R F' R U2 R'"]),
        createCase(images, "2-1-07-3", "", ["R U2 R2 F R F' R U2 R'"]),
        createCase(images, "2-1-07-4", "", ["F R' F' R U R U' R'"]),
      ],
      "8": [
        createCase(images, "2-1-08-1", "", ["R' U' R' F R F' R' F R F' U R"]),
        createCase(images, "2-1-08-2", "", ["F R U R' U' R U R' U' F'"]),
        createCase(images, "2-1-08-3", "", ["r U' r2 U r2 U r2 U' r"]),
        createCase(images, "2-1-08-4", "", ["r' U r2 U' r2 U' r2 U r'"]),
        createCase(images, "2-1-08-5", "", ["l' U2 L U L' U' L U L' U l"]),
        createCase(images, "2-1-08-6", "", ["r U2 R' U' R U R' U' R U' r'"]),
      ],
      "9": [
        createCase(images, "2-1-09-1", "", ["F U R U' R2 F' R U R U' R'"]),
        createCase(images, "2-1-09-2", "", ["R' F R U R' F' R F U' F'"]),
        createCase(images, "2-1-09-3", "", ["l' U' l L' U' L U l' U l"]),
        createCase(images, "2-1-09-4", "", ["r U r' R U R' U' r U' r'"]),
      ],
      "10": [
        createCase(images, "2-1-10-1", "", ["R' U' F U R U' R' F' R"]),
        createCase(images, "2-1-10-2", "", ["L U F' U' L' U L F L'"]),
        createCase(images, "2-1-10-3", "", ["F' U' L' U L F"]),
        createCase(images, "2-1-10-4", "", ["F U R U' R' F'"]),
      ],
      "11": [
        createCase(images, "2-1-11-1", "", ["F U R U' R' U R U' R' F'"]),
        createCase(images, "2-1-11-2", "", ["R U R' U R U' B U' B' R'"]),
        createCase(images, "2-1-11-3", "", ["R' F R U R U' R2 F' R2 U' R' U R U R'"]),
        createCase(images, "2-1-11-4", "", ["r' U' r U' R' U R U' R' U R r' U r"]),
      ],
      "12": [
        createCase(images, "2-1-12-1", "", ["R U R2 U' R' F R U R U' F'"]),
        createCase(images, "2-1-12-2", "", ["R' U' R' F R F' U R"]),
      ],
      "13": [
        createCase(images, "2-1-13-1", "", ["l' U2 L U L' U l"]),
        createCase(images, "2-1-13-2", "", ["r U2 R' U' R U' r'"]),
      ],
      "14": [
        createCase(images, "2-1-14-1", "", ["R U R' U' R' F R F'"]),
        createCase(images, "2-1-14-2", "", ["F R U R' U' F'"]),
      ],
      "15": [
        createCase(images, "2-1-15-1", "", ["L' U' L U' L' U L U L F' L' F"]),
        createCase(images, "2-1-15-2", "", ["R U R' U R U' R' U' R' F R F'"]),
      ],
    },
    "2": {
      "1": [
        createCase(images, "2-2-1-1", "A-Perm(a)", ["l' U R' D2 R U' R' D2 R2"]),
        createCase(images, "2-2-1-2", "A-Perm(b)", ["r U' L D2 L' U L D2 L2"]),
        createCase(images, "2-2-1-3", "E-Perm", ["x' R U' R' D R U R' D' R U R' D R U' R' D'"]),
      ],
      "2": [
        createCase(images, "2-2-2-1", "Z-Perm", ["M2 U M2 U M' U2 M2 U2 M' U2"]),
        createCase(images, "2-2-2-2", "H-Perm", ["M2 U M2 U2 M2 U M2"]),
        createCase(images, "2-2-2-3", "U-Perm(a)", ["R U' R U R U R U' R' U' R2"]),
        createCase(images, "2-2-2-4", "U-Perm(b)", ["R2 U R U R' U' R' U' R' U R'"]),
      ],
      "3": [
        createCase(images, "2-2-3-1", "J-Perm(a)", ["L' U' L F L' U' L F' L2 U L U"]),
        createCase(images, "2-2-3-2", "J-Perm(b)", ["R U2 R' U' R U2 L' U R' U' L"]),
        createCase(images, "2-2-3-3", "T-Perm", ["F R U' R' U R U R2 F' R U R U' R'"]),
        createCase(images, "2-2-3-4", "R-Perm(a)", ["L U2 L' U2 L F' L' U' L U L F L2 U"]),
        createCase(images, "2-2-3-5", "R-Perm(b)", ["R' U2 R U2 R' F R U R' U' R' F' R2 U'"]),
        createCase(images, "2-2-3-6", "F-Perm", ["R U' R' U R2 y R U R' U' F' d R2 F R F'"]),
      ],
      "4": [
        createCase(images, "2-2-4-1", "V-Perm", ["R' U R' d' R' F' R2 U' R' U R' F R F"]),
        createCase(images, "2-2-4-2", "N-Perm(a)", ["L U' R U2 L' U R' L U' R U2 L' U R' U'"]),
        createCase(images, "2-2-4-3", "N-Perm(b)", ["L' U R' U2 L U' L' R U R' U2 L U' R U"]),
        createCase(images, "2-2-4-4", "Y-Perm", ["F R' F' R U R U' R2 U' R U l U' R' U F"]),
      ],
      "5": [
        createCase(images, "2-2-5-1", "G-Perm(a)", ["R2 u R' U R' U' R u' R2 y' R' U R"]),
        createCase(images, "2-2-5-2", "G-Perm(b)", ["R' U' R y R2 u R' U R U' R u' R2"]),
        createCase(images, "2-2-5-3", "G-Perm(c)", ["R2 u' R U' R U R' u R2 y R U' R'"]),
        createCase(images, "2-2-5-4", "G-Perm(d)", ["R U R' F2 D' L U' L' U L' D F2"]),
      ],
    },
  },
};

export default cases;
