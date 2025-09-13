import Header from "./Header";
import reactLogo from "./assets/react.svg";
import "./App.css";

function App() {
  
  return (
    <div>
      <img src={reactLogo} className="image" />
      <Header text="HELLO WORLD!!" color="darkCyan" />

    </div>
  ); 
}

export default App; 
