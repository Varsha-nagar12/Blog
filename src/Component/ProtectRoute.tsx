// import { Navigate } from "react-router-dom";

// export default function ProtectedRoute({ children }: any) {
//   const token = localStorage.getItem("token");

//   return token ? children : <Navigate to="/login" />;
// }



import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const token = localStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to="/login" />;
}




// import { Navigate } from "react-router-dom";

// export default function ProtectedRoute({ children }: any) {
//   const token = localStorage.getItem("token");

//   if (!token) {
//     return <Navigate to="/login" />;
//   }else{
//   console.log("error")
//   }

//   return children;
// }
