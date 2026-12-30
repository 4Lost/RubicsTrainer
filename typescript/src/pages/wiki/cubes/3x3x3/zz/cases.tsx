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
    "2": [
      createCase(images, "1-2-1", "", [""]),
      createCase(images, "1-2-2", "", [""]),
    ],
  },
  "2": [
    createCase(images, "2-1", "", [""]),
    createCase(images, "2-2", "", [""]),
    createCase(images, "2-3", "", [""]),
    createCase(images, "2-4", "", [""]),
  ],
};

export default cases;
