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
  prefix: "ZZ"
};

const cases = {
  "1" : {
    "1": [
      createCase(images, "1-1-1", "", ["R' U' R U R2 U' R'"]),
      createCase(images, "1-1-2", "", ["R2 D' R U R' D"]),
    ],
    "2": {
      "1": [
        createCase(images, "1-2-1-1", "", ["R U R2 U2 R'"]),
        createCase(images, "1-2-1-2", "", ["U' R' U2 R U R' U' R2 U R"]),
      ],
      "2": [
        createCase(images, "1-2-2-1", "", ["U' R2 U R"]),
        createCase(images, "1-2-2-2", "", ["R U' R' U' R' U R"]),
        createCase(images, "1-2-2-3", "", ["U' R' U' R U2 R2 U2 R'"]),
      ],
      "3": [
        createCase(images, "1-2-3-1", "", ["R' U' R' U' R'"]),
        createCase(images, "1-2-3-2", "", ["U R' U2 R2 U2 R U R'"]),
        createCase(images, "1-2-3-3", "", ["R' U' R' U R U2 R' U2 R'"]),
        createCase(images, "1-2-3-4", "", ["U' R' U' R U R2 U' R2 U' R"]),
      ],
      "4": [
        createCase(images, "1-2-4-1", "", ["U L' U R' U' R' L U2 R'"]),
        createCase(images, "1-2-4-2", "", ["U R' U' R U R2 U' R' U' R'"]),
        createCase(images, "1-2-4-3", "", ["U R' U2 R'"]),
        createCase(images, "1-2-4-4", "", ["U R' U' R U R U' R' U' R'"]),
        createCase(images, "1-2-4-5", "", ["U' R2 U2 R2 U R U' R'"]),
      ],
    },
  },
  "2": {
    "1": {
      "1" : [
        createCase(images, "2-2-1-1", "", ["R U' R'"]),
        createCase(images, "2-2-1-2", "", ["R2 U R2"]),
        createCase(images, "2-2-1-3", "", ["U2 R' U2"]),
        createCase(images, "2-2-1-4", "", ["U R U'"]),
        createCase(images, "2-2-1-5", "", ["U' R'"]),
        createCase(images, "2-2-1-6", "", ["R2 U R' U"]),
        createCase(images, "2-2-1-7", "", ["R U"]),
        createCase(images, "2-2-1-8", "", ["R U2 R U'"]),
      ],
      "2": [
        createCase(images, "2-2-2-1", "", ["U' R' U R' U'"]),
        createCase(images, "2-2-2-2", "", ["U' R' U R U'"]),
        createCase(images, "2-2-2-3", "", ["R U' R' U2"]),
        createCase(images, "2-2-2-4", "", ["R U2 R2 U'"]),
        createCase(images, "2-2-2-5", "", ["U' R U R2"]),
        createCase(images, "2-2-2-6", "", ["R U R' U' R"]),
        createCase(images, "2-2-2-7", "", ["U' R U R' U"]),
      ],
    },
    "2": {
      "1": {
        "1": [
          createCase(images, "2-2-1-1-1", "", ["R U R'"]),
          createCase(images, "2-2-1-1-2", "", ["R U2 R' U2 R U' R'"]),
          createCase(images, "2-2-1-1-3", "", ["R U2 R' U R U' R'"]),
        ],
        "2": [
          createCase(images, "2-2-1-2-1", "", ["R U2 R' U2 R U R'"]),
          createCase(images, "2-2-1-2-2", "", ["L F2 U F2 U' F2 L'"]),
          createCase(images, "2-2-1-2-3", "", ["R U' R' U R U' R'"]),
        ],
        "3": [
          createCase(images, "2-2-1-3-1", "", ["R U R' U2 R U R'"]),
          createCase(images, "2-2-1-3-2", "", ["R U' R' U2 R U' R'"]),
          createCase(images, "2-2-1-3-3", "", ["R2 U R2 U R2 U2 R2"]),
        ],
      },
      "2": [
        createCase(images, "2-2-2-1", "", ["F2 L D' L D L2 F2"]),
        createCase(images, "2-2-2-2", "", ["R' U2 R2 U R2 U R"]),
        createCase(images, "2-2-2-3", "", ["U' R U' R' U R U R'"]),
        createCase(images, "2-2-2-4", "", ["U2 R2 U2 R' U' R U' R2"]),
        createCase(images, "2-2-2-5", "", ["R U2 R' U' R U R'"]),
      ],
      "3": {
        "1": [
          createCase(images, "2-2-3-1-1", "", ["U L' U R U' L"]),
          createCase(images, "2-2-3-1-2", "", ["U' R U2 R' U' R U R' U' R"]),
          createCase(images, "2-2-3-1-3", "", ["R2 U2 R2 U' R2 U' R'"]),
          createCase(images, "2-2-3-1-4", "", ["R U R' U' R U' R' U' R"]),
          createCase(images, "2-2-3-1-5", "", ["U' R U2 R' U R U' R' U R"]),
          createCase(images, "2-2-3-1-6", "", ["U' R U' R' U R U' R' U R"]),
        ],
        "2": [
          createCase(images, "2-2-3-2-1", "", ["R U2 R' U R"]),
          createCase(images, "2-2-3-2-2", "", ["R U' R' U' R"]),
          createCase(images, "2-2-3-2-3", "", ["R U L' U R' U' L R"]),
        ],
        "3": [
          createCase(images, "2-2-3-3-1", "", ["U2 R U R' U' R"]),
          createCase(images, "2-2-3-3-2", "", ["R U' R' U R"]),
          createCase(images, "2-2-3-3-3", "", ["R U R' U R U' R' U' R"]),
        ],
        "4": [
          createCase(images, "2-2-3-4-1", "", ["R' U2 R' U R U' R U2 R2"]),
          createCase(images, "2-2-3-4-2", "", ["R U' R U2 R2 U' R2 U' R'"]),
          createCase(images, "2-2-3-4-3", "", ["R U R2 U2 R U R' U R2"]),
        ],
        "5": [
          createCase(images, "2-2-3-5-1", "", ["R U R' U2 R U' R' U' R"]),
          createCase(images, "2-2-3-5-2", "", ["U' R U R' U' R U R' U' R"]),
          createCase(images, "2-2-3-5-3", "", ["R U' R' U2 R U' R' U R"]),
          createCase(images, "2-2-3-5-4", "", ["U R' U2 R U R' U R2"]),
          createCase(images, "2-2-3-5-5", "", ["U L' U2 L U L' U L R"]),
        ],
      },
    },
  },
};

export default cases;
