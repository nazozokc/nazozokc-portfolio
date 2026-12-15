import { useEffect } from "react";
import "./Home.css";

export function Home() {
  useEffect(() => {
    document.title = "Home | nazozokc";
  });

  return (
    <>
      <div className="aboutbox">
        <p>Engineer</p>
      </div>
    </>
  );
}

export default Home;
