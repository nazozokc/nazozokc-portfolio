import { useEffect } from "react";

function Works() {
  useEffect(() => {
    document.title = "Works | nazozokc";
  }, []);

  return (
    <>
      <h1>Works</h1>
    </>
  );
}

export default Works;
