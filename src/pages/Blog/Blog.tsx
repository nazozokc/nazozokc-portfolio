import { useEffect } from "react";

function Blog() {
  useEffect(() => {
    document.title = "Blog | nazozokc";
  }, []);

  return (
    <>
      <h1>Blog</h1>
    </>
  );
}

export default Blog;
