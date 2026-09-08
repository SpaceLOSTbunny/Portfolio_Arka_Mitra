import { useEffect, useRef, useState } from "react";
import "./Intro.css";

export default function Intro({ onFinish }) {
  const [hiding, setHiding] = useState(false);
  const finishedRef = useRef(false);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setHiding(true);
    setTimeout(onFinish, 550);
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timer = setTimeout(finish, 2800);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`intro ${hiding ? "intro--hide" : ""}`} role="presentation">
      <div className="intro__content">
        <div className="intro__mark">AM</div>
        <div className="intro__name">
          <span>Arka</span>
          <span>Mitra</span>
        </div>
        <div className="intro__bar">
          <div className="intro__bar-fill" />
        </div>
      </div>

      <button className="intro__skip" onClick={finish} type="button">
        Skip
      </button>
    </div>
  );
}
