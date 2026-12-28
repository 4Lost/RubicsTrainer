const images = import.meta.glob(
  "./assets/*.svg",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function getImage(filename: string) {
  return images[`./assets/CFOP-${filename}.svg`];
}

function createCase(id: string, name: string, algorithm: string[]) {
  return {
    id,
    image: getImage(id),
    name,
    algorithm[0] ?? algorithm[0],
  };
}

const cases = {
  "1": {
    "1": [
      createCase("1-1-01", "", ["U R U' R'"]),
      createCase("1-1-02", "", ["U' R U2 R' U F' U' F"]),
      createCase("1-1-03", "", ["U F' U F U' F' U' F"]),
      createCase("1-1-04", "", ["F' U F U' d' F U F'"]),
      createCase("1-1-05", "", ["U' R U' R' U R U R'"]),
      createCase("1-1-06", "", ["R U' R' U d R' U' R"]),
      createCase("1-1-07", "", ["U' F' U F"]),
      createCase("1-1-08", "", ["U F' U2 F U' R U R'"]),
      createCase("1-1-09", "", ["R U2 R' U' R U R'"]),
      createCase("1-1-10", "", ["y' R' U' R U2 R' U' R U R' U' R"]),
      createCase("1-1-11", "", ["F' U2 F U F' U' F"]),
      createCase("1-1-12", "", ["R U R' U2 R U R' U' R U R'"]),
    ],
    "2": [
      createCase("1-2-01", "", ["U' R U2 R' U' R U2 R'"]),
      createCase("1-2-02", "", ["F' U' F"]),
      createCase("1-2-03", "", ["U' R U R' U' R U2 R'"]),
      createCase("1-2-04", "", ["U F' U' F U' F' U' F"]),
      createCase("1-2-05", "", ["U' R U R' U R U R'"]),
      createCase("1-2-06", "", ["U F' U' F U F' U2 F"]),
      createCase("1-2-07", "", ["R U R'"]),
      createCase("1-2-08", "", ["U F' U2 F U F' U2 F"]),
      createCase("1-2-09", "", ["U2 R U R' U R U' R'"]),
      createCase("1-2-10", "", ["U' F' U2 F U' F' U F"]),
      createCase("1-2-11", "", ["U R U2 R' U R U' R'"]),
      createCase("1-2-12", "", ["U2 F' U' F U' F' U F"]),
    ],
    "3": [
      createCase("1-3-01", "", ["U' F' U F U R U' R'"]),
      createCase("1-3-02", "", ["U R U' R' U' F' U F"]),
      createCase("1-3-03", "", ["R U R' U' R U R'"]),
      createCase("1-3-04", "", ["F' U F U' F' U F"]),
      createCase("1-3-05", "", ["R U' R' U R U' R'"]),
      createCase("1-3-06", "", ["F' U' F U F' U' F"]),
    ],
    "4": [
      createCase("1-4-01", "", ["R U R' U' R U R' U' R U R'"]),
      createCase("1-4-02", "", ["R U' R' d R' U R"]),
      createCase("1-4-03", "", ["U F' U F U F' U2 F"]),
      createCase("1-4-04", "", ["U F' U' F d' F U F'"]),
      createCase("1-4-05", "", ["U' R U' R' U' R U2 R'"]),
      createCase("1-4-06", "", ["U' R U R' d R' U' R"]),
    ],
    "5": [
      createCase("1-5-01", "", ["R U' R' d R' U2 R U R' U2 R"]),
      createCase("1-5-02", "", ["R U' R' U R U2 R' U R U' R'"]),
      createCase("1-5-03", "", ["R U R' U' R U' R' U d R' U' R"]),
      createCase("1-5-04", "", ["R U' R' U' R U R' U' R U2 R'"]),
      createCase("1-5-05", "", ["R U' R' d R' U' R U' R' U' R"]),
    ],
  },
  "2": {
    "1": {
      "1": [
        createCase("2-1-1-1", "", ["R U B' l U l2 x' U' R' F R F'"]),
        createCase("2-1-1-2", "", ["R' F R F' U2 R' F R y' R2 U2 R"]),
        createCase("2-1-1-3", "", ["f R U R' U' f' U' F R U R' U' F'"]),
        createCase("2-1-1-4", "", ["f R U R' U' f' U F R U R' U' F'"]),
        createCase("2-1-1-5", "", ["R U R' U R' F R F' U2 R' F R F'"]),
        createCase("2-1-1-6", "", ["M' U2 M U2 M' U M U2 M' U2 M"]),
        createCase("2-1-1-7", "", ["r' R U R U R' U' r R2 F R F'"]),
        createCase("2-1-1-8", "", ["r U R' U R U2 r2 U' R U' R' U2 r"]),
      ],
      "2": [
        createCase("2-1-2-1", "Pi", ["L U' R' U L' U R U R' U R"]),
        createCase("2-1-2-2", "H", ["R U R' U R U' R' U R U2 R'"]),
        createCase("2-1-2-3", "Anti-Sune", ["L' U' L U' L' U2 L"]),
        createCase("2-1-2-4", "Sune", ["R' U2 R U R' U R"]),
        createCase("2-1-2-5", "T", ["R' F' L F R F' L' F"]),
        createCase("2-1-2-6", "U", ["R2 D R' U2 R D' R' U2 R'"]),
        createCase("2-1-2-7", "L", ["R' F' L' F R F' L F"]),
      ],
      "3": [
        createCase("2-1-3-1", "", ["M' U' M U2 M' U' M"]),
        createCase("2-1-3-2", "", ["L' R U R' U' L R' F R F'"]),
      ],
      "4": [
        createCase("2-1-4-1", "", ["R U R' U' R U' R' F' U' F R U R'"]),
        createCase("2-1-4-2", "", ["F R' F R2 U' R' U' R U R' F2"]),
        createCase("2-1-4-3", "", ["R U R' U R U2 R' F R U R' U' F'"]),
        createCase("2-1-4-4", "", ["R' U' R U' R' U2 R F R U R' U' F'"]),
      ],
      "5": [
        createCase("2-1-5-1", "", ["r U R' U R U2 r'"]),
        createCase("2-1-5-2", "", ["l' U' L U' L' U2 l"]),
        createCase("2-1-5-3", "", ["r U R' U R' F R F' R U2 r'"]),
        createCase("2-1-5-4", "", ["M' R' U' R U' R' U2 R U' R r'"]),
      ],
      "6": [
        createCase("2-1-6-1", "", ["L F' L' U' L U F U' L'"]),
        createCase("2-1-6-2", "", ["R' F R U R' U' F' U R"]),
      ],
      "7": [
        createCase("2-1-7-1", "", ["R U R' U' R' F R2 U R' U' F'"]),
        createCase("2-1-7-2", "", ["R U R' U R' F R F' R U2 R'"]),
        createCase("2-1-7-3", "", ["R U2 R2 F R F' R U2 R'"]),
        createCase("2-1-7-4", "", ["F R' F' R U R U' R'"]),
      ],
      "8": [
        createCase("2-1-8-1", "", ["R' U' R' F R F' R' F R F' U R"]),
        createCase("2-1-8-2", "", ["F R U R' U' R U R' U' F'"]),
        createCase("2-1-8-3", "", ["r U' r2 U r2 U r2 U' r"]),
        createCase("2-1-8-4", "", ["r' U r2 U' r2 U' r2 U r'"]),
        createCase("2-1-8-5", "", ["l' U2 L U L' U' L U L' U l"]),
        createCase("2-1-8-6", "", ["r U2 R' U' R U R' U' R U' r'"]),
      ],
      "9": [
        createCase("2-1-9-1", "", ["F U R U' R2 F' R U R U' R'"]),
        createCase("2-1-9-2", "", ["R' F R U R' F' R F U' F'"]),
        createCase("2-1-9-3", "", ["l' U' l L' U' L U l' U l"]),
        createCase("2-1-9-4", "", ["r U r' R U R' U' r U' r'"]),
      ],
      "10": [
        createCase("2-1-10-1", "", ["R' U' F U R U' R' F' R"]),
        createCase("2-1-10-2", "", ["L U F' U' L' U L F L'"]),
        createCase("2-1-10-3", "", ["F' U' L' U L F"]),
        createCase("2-1-10-4", "", ["F U R U' R' F'"]),
      ],
      "11": [
        createCase("2-1-11-1", "", ["F U R U' R' U R U' R' F'"]),
        createCase("2-1-11-2", "", ["R U R' U R U' B U' B' R'"]),
        createCase("2-1-11-3", "", ["R' F R U R U' R2 F' R2 U' R' U R U R'"]),
        createCase("2-1-11-4", "", ["r' U' r U' R' U R U' R' U R r' U r"]),
      ],
      "12": [
        createCase("2-1-12-1", "", ["R U R2 U' R' F R U R U' F'"]),
        createCase("2-1-12-2", "", ["R' U' R' F R F' U R"]),
      ],
      "13": [
        createCase("2-1-13-1", "", ["l' U2 L U L' U l"]),
        createCase("2-1-13-2", "", ["r U2 R' U' R U' r'"]),
      ],
      "14": [
        createCase("2-1-14-1", "", ["R U R' U' R' F R F'"]),
        createCase("2-1-14-2", "", ["F R U R' U' F'"]),
      ],
      "15": [
        createCase("2-1-15-1", "", ["L' U' L U' L' U L U L F' L' F"]),
        createCase("2-1-15-2", "", ["R U R' U R U' R' U' R' F R F'"]),
      ],
    },
    "2": {
      "1": [
        createCase("2-2-1-1", "A-Perm(a)", ["l' U R' D2 R U' R' D2 R2"]),
        createCase("2-2-1-2", "A-Perm(b)", ["r U' L D2 L' U L D2 L2"]),
        createCase("2-2-1-3", "E-Perm", ["x' R U' R' D R U R' D' R U R' D R U' R' D'"]),
      ],
      "2": [
        createCase("2-2-2-1", "Z-Perm", ["M2 U M2 U M' U2 M2 U2 M' U2"]),
        createCase("2-2-2-2", "H-Perm", ["M2 U M2 U2 M2 U M2"]),
        createCase("2-2-2-3", "U-Perm(a)", ["R U' R U R U R U' R' U' R2"]),
        createCase("2-2-2-4", "U-Perm(b)", ["R2 U R U R' U' R' U' R' U R'"]),
      ],
      "3": [
        createCase("2-2-3-1", "J-Perm(a)", ["L' U' L F L' U' L F' L2 U L U"]),
        createCase("2-2-3-2", "J-Perm(b)", ["R U2 R' U' R U2 L' U R' U' L"]),
        createCase("2-2-3-3", "T-Perm", ["F R U' R' U R U R2 F' R U R U' R'"]),
        createCase("2-2-3-4", "R-Perm(a)", ["L U2 L' U2 L F' L' U' L U L F L2 U"]),
        createCase("2-2-3-5", "R-Perm(b)", ["R' U2 R U2 R' F R U R' U' R' F' R2 U'"]),
        createCase("2-2-3-6", "F-Perm", ["R U' R' U R2 y R U R' U' F' d R2 F R F'"]),
      ],
      "4": [
        createCase("2-2-4-1", "V-Perm", ["R' U R' d' R' F' R2 U' R' U R' F R F"]),
        createCase("2-2-4-2", "N-Perm(a)", ["L U' R U2 L' U R' L U' R U2 L' U R' U'"]),
        createCase("2-2-4-3", "N-Perm(b)", ["L' U R' U2 L U' L' R U R' U2 L U' R U"]),
        createCase("2-2-4-4", "Y-Perm", ["F R' F' R U R U' R2 U' R U l U' R' U F"]),
      ],
      "5": [
        createCase("2-2-5-1", "G-Perm(a)", ["R2 u R' U R' U' R u' R2 y' R' U R"]),
        createCase("2-2-5-2", "G-Perm(b)", ["R' U' R y R2 u R' U R U' R u' R2"]),
        createCase("2-2-5-3", "G-Perm(c)", ["R2 u' R U' R U R' u R2 y R U' R'"]),
        createCase("2-2-5-4", "G-Perm(d)", ["R U R' F2 D' L U' L' U L' D F2"]),
      ],
    },
  },
};

export default cases;
