const images = import.meta.glob(
  "./assets/*.svg",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function getImage(filename: string) {
  return images[`./assets/Beg-${filename}.svg`];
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
    createCase("1-1", "", [""]),
    createCase("1-2", "", [""]),
  },
  "2": {
    createCase("2-1", "", [""]),
    createCase("2-2", "", [""]),
    createCase("2-3", "", [""]),
    createCase("2-4", "", [""]),
  },
};

export default cases;
