import "./Works.css";
import { useEffect } from "react";

function Works() {
  useEffect(() => {
    document.title = "Works | nazozokc";
  }, []);

  return (
    <>
      <div className="Works">
        <h1>Works</h1>
      </div>
    </>
  );
}

export default Works;
