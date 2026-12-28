import cases from "./cases";

import "./index.css";

function Beginner() {
  return (
    <>
        <h1>Beginner</h1>
        <h2>1 - First two Layers (2 Cases)</h2>

        <div className="grid">
        {cases["1"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h1>2 - Third Layer (4 Cases)</h1>

        <div className="grid">
        {cases["2"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

      </>
  );
}

export default Beginner;
