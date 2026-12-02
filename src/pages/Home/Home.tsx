import { useEffect } from "react";

export function Home() {
  useEffect(() => {
    document.title = "Home | nazozokc";
  });
  return (
    <>
      <h1 className="HomeH1">Home</h1>
    </>
  );
}

export default Home;
