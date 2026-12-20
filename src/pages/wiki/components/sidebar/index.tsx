import { useState } from "react";
import { algorithms } from "/src/pages/wiki/algorithms.ts";
import "./index.css";

interface SidenavProps {
  cube: string;
  algorithm: string;
}

function Sidenav({ cube, algorithm }: SidenavProps) {
  const [selected, setSelected] = useState<string | null>(cube);
  return (
    <>
      <section id="center">
        <div className="algorithms">
          {algorithms.map((cube) => (
            <div
              key={cube.id}
              className={`cube ${selected === cube.id ? "selected" : ""}`}
              onClick={() => setSelected(selected === cube.id ? null : cube.id)}
            >
              <span className="cube-name">{cube.name}</span>

              {selected === cube.id && (
                <div className="subelements">
                  {cube.items.map((item) => (
                    <div
                      key={item.name}
                      className="subelement"
                      onClick={() => navigate(item.path)}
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

export default Sidenav;
