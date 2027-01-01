export function mapCases(
  cases: { id: string; image: string; name: string; algorithm: string }[],
) {
  return (
    <>
      <div className="grid">
        {cases.map((cubeCase) => (
          <div className="box" key={cubeCase.id}>
            <img src={cubeCase.image} className="image" />
            <div className="name">{cubeCase.name}</div>
            <div className="algorithm">{cubeCase.algorithm}</div>
          </div>
        ))}
      </div>
    </>
  );
}

export function mapCasesWithText(
  cases: {
    id: string;
    image: string;
    name: string;
    algorithm: string;
    text: string;
  }[],
) {
  return (
    <>
      <div className="grid">
        {cases.map((cubeCase) => (
          <div className="box" key={cubeCase.id}>
            <img src={cubeCase.image} className="image" />
            <div className="name">{cubeCase.name}</div>
            <div className="algorithm">{cubeCase.algorithm}</div>
            <div className="text">{cubeCase.text}</div>
          </div>
        ))}
      </div>
    </>
  );
}

export function mapCasesWithStyle(
  cases: {
    id: string;
    image: string;
    name: string;
    algorithm: string;
  }[],
  grid: string,
) {
  return (
    <>
      <div className={grid}>
        {cases.map((cubeCase) => (
          <div className="box" key={cubeCase.id}>
            <img src={cubeCase.image} className="image" />
            <div className="name">{cubeCase.name}</div>
            <div className="algorithm">{cubeCase.algorithm}</div>
          </div>
        ))}
      </div>
    </>
  );
}

function getImage(
  images: { files: Record<string, string>; prefix: string },
  filename: string,
) {
  return images.files[`./assets/${images.prefix}-${filename}.svg`];
}

export function createCase(
  images: { files: Record<string, string>; prefix: string },
  id: string,
  name: string,
  algorithm: string[],
) {
  return {
    id,
    image: getImage(images, id),
    name,
    algorithm: algorithm[0] ?? algorithm[0],
  };
}

export function createCaseWithText(
  images: { files: Record<string, string>; prefix: string },
  id: string,
  name: string,
  algorithm: string[],
  text: string,
) {
  return {
    id,
    image: getImage(images, id),
    name,
    algorithm: algorithm[0] ?? algorithm[0],
    text,
  };
}
