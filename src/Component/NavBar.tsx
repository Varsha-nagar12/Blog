import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">Blue<span>Blog</span></div>

      <ul className={`nav-links ${open ? "show" : ""}`}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/blog">List</Link></li>
        <li><Link to="/register" className="nav-btn">Register</Link></li>
        <li><Link to="/login" className="nav-btn">Login</Link></li>
      </ul>

      <div className="menu" onClick={() => setOpen(!open)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}




// import { Link, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";

// export default function Navbar() {
//   const navigate = useNavigate();
//   const [isAuth, setIsAuth] = useState(false);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     setIsAuth(!!token);
//   }, []);

//   const logout = () => {
//     localStorage.removeItem("token");
//     setIsAuth(false);
//     navigate("/login");
//   };

//   return (
//     <nav className="navbar">
//       <div className="logo">BlueBlog</div>

//       <ul className="nav-links">
//         {!isAuth ? (
//           <>
//             <li><Link to="/">Home</Link></li>
//             <li><Link to="/register">Register</Link></li>
//             <li><Link to="/login">Login</Link></li>
//           </>
//         ) : (
//           <>
//             <li><Link to="/dashboard">Dashboard</Link></li>
//             <li><Link to="/blogs">All Blogs</Link></li>
//             <li><Link to="/my-blogs">My Blogs</Link></li>
//             <li><Link to="/create-blog">Create Blog</Link></li>
//             <li>
//               <button className="logout-btn-nav" onClick={logout}>
//                 Logout
//               </button>
//             </li>
//           </>
//         )}
//       </ul>
//     </nav>
//   );
// }
