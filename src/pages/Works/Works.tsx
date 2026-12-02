import { useEffect } from "react";

function Works() {
  useEffect(() => {
    document.title = "Blog | nazozokc";
  }, []);

  return (
    <>
      <h1>Works</h1>
    </>
  );
}

export default Works;
