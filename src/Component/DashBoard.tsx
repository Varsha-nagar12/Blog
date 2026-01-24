// import { useNavigate } from "react-router-dom";

// export default function Dashboard() {
//   const navigate = useNavigate();

//   const logout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   return (
//     <section className="dashboard">
//       <div className="dashboard-box">
//         <h2>Welcome to BlueBlog 👋</h2>
//         <p>Manage your blogs and explore content</p>

//         <div className="dashboard-actions">
//           <button onClick={() => navigate("/blogs")}>
//             📚 View All Blogs
//           </button>

//           <button onClick={() => navigate("/create-blog")} className="primary">
//             ✍️ Create New Blog
//           </button>
//         </div>

//         <button className="logout-btn" onClick={logout}>
//           Logout
//         </button>
//       </div>
//     </section>
//   );
// }




import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <section className="dashboard">
      <div className="dashboard-box">
        <h2>Welcome to BlueBlog 👋</h2>
        <p>Manage your blogs and explore content</p>

        <div className="dashboard-actions">
          <button onClick={() => navigate("/blogs")}>
            📚 All Blogs
          </button>

          <button onClick={() => navigate("/my-blogs")}>
            📝 My Blogs
          </button>

          <button
            onClick={() => navigate("/create-blog")}
            className="primary"
          >
            ✍️ Create New Blog
          </button>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </section>
  );
}
