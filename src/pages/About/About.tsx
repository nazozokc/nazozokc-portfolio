import { useEffect } from "react";

function About() {
  useEffect(() => {
    document.title = "About | nazozokc";
  }, []);

  return (
    <>
      <h1>About</h1>
    </>
  );
}

export default About;
