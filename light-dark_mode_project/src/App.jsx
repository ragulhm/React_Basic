
import React ,{useState} from "react";

const App = () =>{

  //! state setup
  const [isDark ,setIsDark] = useState(false);
  //! handle toggle function
  const toggletheme = () =>{
    setIsDark(!isDark);
  }
  //! define styles

  const lightStyles = {
    backgroundColor: isDark ? "#333" : "#fff",
    color: isDark ? "#fff" : "#000",
    height: "100vh",
    display: "center",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    transition: "all 0.5s ease"
  };
  const darkStyles = {
    backgroundColor: isDark ? "#333" : "#fff",
    color: isDark ? "#fff" : "#000",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    transition: "all 0.5s ease",
    border: isDark ? "1px solid #fff" : "1px solid #000"
  };

  return (
    <div style ={darkStyles}>
      <h1>{isDark ? "Dark Mode" : "Light Mode"}</h1>
      <p>This is basic theme switcher usind useState </p>

      <button onClick={() => toggletheme ()}> Switch to {isDark ? "Light" : "Dark"}Mode  </button>
       </div>
  )
};

export default App;