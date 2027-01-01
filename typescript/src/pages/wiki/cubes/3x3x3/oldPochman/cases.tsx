import { createCase } from "./../../../components/cubeCases";

const images = {
  files: import.meta.glob("./assets/*.svg", {
    eager: true,
    query: "?url",
    import: "default",
  }),
  prefix: "OP",
};

const cases = {
  "3": [
    createCase(images, "1-1", "T-Perm", [
      "R U R' U' R' F R2 U' R' U' R U R' F'",
    ]),
    createCase(images, "1-2", "Ja-Perm", [
      "R U R' F' R U R' U' R' F R2 U' R' U'",
    ]),
    createCase(images, "1-3", "Jb-Perm", ["y2 L' U2 L U L' U2 R U' L U R' y2"]),
    createCase(images, "1-4", "messed up Y-Perm", [
      "R U' R' U' R U R' F' R U R' U' R' F R",
    ]),
    createCase(images, "1-5", "Ra-Perm", [
      "y' L U2 L' U2 L F' L' U' L U L F L2 U y",
    ]),
  ],
};

export default cases;
