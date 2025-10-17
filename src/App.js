import React, { useState } from "react";
import logo from "./logo.svg";
import "./App.css";

function App() {
  const [studentName] = useState("Soojeong Lim");
  const [studentID] = useState("101503901");
  const [college] = useState("George Brown College, Toronto");

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h2>Welcome to Fullstack Development - I</h2>
        <h3>React JS Programming Week09 Lab exercise</h3>
        <p>{studentID}</p>
        <h3>{studentName}</h3>
        <p>{college}</p>
      </header>
    </div>
  );
}

export default App;
