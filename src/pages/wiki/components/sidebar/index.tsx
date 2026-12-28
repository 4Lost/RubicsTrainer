import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { algorithms } from "./../../algorithms";
import "./index.css";

interface SidenavProps {
  cube: string;
  algorithm: string;
}

function Sidenav({ cube, algorithm }: SidenavProps) {
  const [selected, setSelected] = useState<{
    cube: string | null;
    algorithm: string | null;
  }>({
    cube: cube,
    algorithm: algorithm,
  });
  const navigate = useNavigate();

  return (
    <>
      <section id="center">
        <div className="algorithms">
          {algorithms.map((cube) => (
            <div
              key={cube.id}
              className={`cube ${selected.cube === cube.id ? "selected" : ""}`}
              onClick={() =>
                setSelected({
                  cube: selected.cube === cube.id ? null : cube.id,
                  algorithm: null,
                })
              }
            >
              <span className="cube-name">{cube.name}</span>

              {selected.cube === cube.id && (
                <div className="subelements">
                  {cube.items.map((item) => (
                    <div
                      key={item.id}
                      className={`subelement ${selected.algorithm === item.id ? "selected" : ""}`}
                      onClick={() => navigate(`/wiki/${selected.cube}/${item.id}`)}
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
