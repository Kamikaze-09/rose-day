import { useEffect, useState } from "react";
import "./App.css";

export default function Rose() {
  const [bloomed, setBloomed] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("roseBloomed");
    if (saved) setBloomed(true);
  }, []);

  const bloomRose = () => {
    if (bloomed) return;
    setBloomed(true);
    localStorage.setItem("roseBloomed", "true");
  };

  return (
    <div className="rose-container" onClick={bloomRose}>
      <div className={`rose ${bloomed ? "bloom" : ""}`}>
        <div className="petal p1" />
        <div className="petal p2" />
        <div className="petal p3" />
        <div className="petal p4" />
        <div className="center" />
      </div>

      {bloomed && (
        <div className="message">
          <p>Some roses bloom only once…</p>
          <span>for one person.</span>
        </div>
      )}
    </div>
  );
}
