import { useEffect, useState } from "react";

export default function AllBlogs() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/post")
      .then(res => res.json())
      .then(data => setBlogs(data));
  }, []);

  return (
    <div>
      <h2>All Blogs</h2>
      

      {blogs.map((blog: any) => (
        <div key={blog._id}>
          <h3>{blog.title}</h3>
          <p>{blog.description}</p>
          <small>By {blog.author?.name}</small>
        </div>
      ))}
    </div>
  );
}
