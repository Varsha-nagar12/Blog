import { Route, Routes } from "react-router-dom";
import Navbar from "./NavBar";
import Home from "./Home";
import Footer from "./Footer";
import Register from "./Register";
import Login from "./Login";
import Dashboard from "./DashBoard";
import allblog from "./AllBlog";
import AllBlogs from "./AllBlog";



export default function App()
{
    return <>
     <Navbar/>
     <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/login" element={<Login/>} />




        <Route path="/dashbord" element={<Dashboard/>}/>
        <Route path="/blogs" element={<AllBlogs/>}/>
       {/* <Route path="my-blogs" element={</>} */}
        {/* <Route path="/create-blog" element={</>}/> */}

     </Routes>
     <Footer/>
       </>
}

