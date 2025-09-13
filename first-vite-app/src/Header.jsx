import "./Header.css";

export default function Header ({color, text}) { 
    // const styles = {
    //     color: "blue",
    //     border: "2px solid black",
    // }
    return (
    <h1 className="Header" style={{color: color}}> 
    {text} 
    </h1>
    ); 
  }

