import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Home";
import About from "./components/About";
import Aryan from"./components/Aryan";
// import Navbar from "./components/Navbar";
import Extra from "./components/Extra";
import Sign from "./components/Sign";
import ProtectedRoute from "./components/ProtectedRoute";
import Table from "./components/Table";

function App() {
  return (
    <>
     
      <Routes>
        <Route path="/" element={<Extra/>}/>
        {/* <Route path="/Home" element={} /> */}
        <Route path="home" element={
          <ProtectedRoute>
            <>
            <Home />
       
          </>
          </ProtectedRoute>} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/aryan" element={<Aryan/>}/>
         <Route path="/sign" element={<Sign/>}/>
{ <Route path="/table" element={<Table/>}/>}
      </Routes>
    </>
  );
}

export default App;
