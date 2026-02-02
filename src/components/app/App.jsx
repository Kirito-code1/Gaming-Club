import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Home from "../Home";
import Navbar from '../Navbar'
import Category from "../Category";
import Settings from "../Settings";
import CategoryPage from "../CategoryPage";
export default function App() {
  return (
    <>
    <div>
        <BrowserRouter>
        <Navbar/>
        <Routes>
            <Route path="/" element = {<Home/>} />
            <Route path="/category" element ={<Category/>} />
            <Route path="/category/:id" element={<CategoryPage />} />
            <Route path="/settings" element = {<Settings/>}/>
        </Routes>
        </BrowserRouter>
    </div>
    </>
  );
}