import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { algorithms } from "./algorithms";
import "./index.css";

function Wiki() {
  const [selected, setSelected] = useState<string | null>(null);
  const navigate = useNavigate();

  return (
    <>
      <section id="center">
        <div className="selectionText">
          You can now browse the available algorithm sets.
        </div>
        <div className="algorithms">
          {algorithms.map((cube) => (
            <div
              key={cube.id}
              className={`cube ${selected === cube.id ? "selected" : ""}`}
              onClick={() => setSelected(selected === cube.id ? null : cube.id)}
            >
              <img src={cube.icon} className="cube-logo" alt="Rubik's Cube" />
              <span className="cube-name">{cube.name}</span>

              {selected === cube.id && (
                <div className="subelements">
                  {cube.items.map((item) => (
                    <div
                      key={item.name}
                      className="subelement"
                      onClick={() => navigate(`/wiki/${selected}/${item.id}`)}
                    >
                      {item.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Wiki;
