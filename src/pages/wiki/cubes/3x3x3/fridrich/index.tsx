import cases from "./cases";

import "./index.css";

function Fridrich() {
  return (
    <>
        <h1>Fridrich (CFOP)</h1>
        <h2>1 - First two Layers (41 Cases)</h2>
        <h3>1.1 - Corner & Edge connected in Top Layer (12 Cases)</h3>

        <div className="grid">
        {cases["1"]["1"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>1.2 - Corner & Edge seperated in Top Layer (12 Cases)</h3>

        <div className="grid">
        {cases["1"]["2"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>1.3 - Insert Edge in first two Layers (6 Cases)</h3>

        <div className="grid">
        {cases["1"]["3"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>1.4 - Insert Corner in first two Layers (6 Cases)</h3>

        <div className="grid">
        {cases["1"]["4"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>1.5 - Corner & Edge connected in first two Layers (5 Cases)</h3>

        <div className="grid">
        {cases["1"]["5"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h1>2 - Third Layer (78 Cases)</h1>
        <h2>2.1 - Orient last Layer (57 Cases)</h2>
        <h3>2.1.1 - No Edges flipped correctly (8 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["1"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.2 - All Edges flipped correctly (7 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["2"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.3 - All Corners flipped correctly (2 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["3"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.4 - Akward Shape (4 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["4"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.5 - Small lightning Bold (4 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["5"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.6 - Big lightning Bold (2 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["6"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.7 - Fish Shape (4 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["7"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.8 - Small L Shape (6 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["8"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.9 - Knight Move (4 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["9"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.10 - P Shape (4 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["10"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.11 - I Shape (4 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["11"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.12 - C Shape (2 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["12"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.13 - Square Shape (2 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["13"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.14 - T Shape (2 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["14"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.1.15 - W Shape (2 Cases)</h3>

        <div className="grid">
        {cases["2"]["1"]["15"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h2>2.2 - Permute last Layer (21 Cases)</h2>
        <h3>2.2.1 - All Edges correct (3 Cases)</h3>

        <div className="grid">
        {cases["2"]["2"]["1"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.2.2 - All Corners correct (4 Cases)</h3>

        <div className="grid">
        {cases["2"]["2"]["2"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.2.3 - Two adjoining Corners & two Edges (6 Cases)</h3>

        <div className="grid">
        {cases["2"]["2"]["3"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.2.4 - Two apposing Corners & two Edges (8 Cases)</h3>

        <div className="grid">
        {cases["2"]["2"]["4"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

        <h3>2.2.5 - Three Corners & three Edges (4 Cases)</h3>

        <div className="grid">
        {cases["2"]["2"]["5"].map((cubeCase) => (
            <div className="box" key={cubeCase.id}>
              <img src={cubeCase.image} className="image" />
              <div className="name">{cubeCase.name}</div>
              <div className="algorithm">{cubeCase.algorithm}</div>
            </div>))}
        </div>

      </>
  );
}

export default Fridrich;
