// Question 1:
import React, {useState} from "react";

function App() {
    const [text, setText] = useState("");
    return (
        <div>
            <h2>Text Input</h2>
            <input type="text" placeholder="Type here" value={tetx} onChange={(e) => setText(e.target.value)}/>
            <h3>Live Preview:</h3>
            <p>{text}</p>
        </div>
    );
}

export default App;

// Question 2:
import React, { useState } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#222" : "#fff",
        color: darkMode ? "#fff" : "#000",
        height: "100vh",
        textAlign: "center",
        paddingTop: "50px",
      }}
    >
      <h1>{darkMode ? "Dark Mode" : "Light Mode"}</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Mode
      </button>
    </div>
  );
}

export default App;

