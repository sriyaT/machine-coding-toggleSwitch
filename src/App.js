import {useState} from 'react';

export default function App() {
  // TODO: Implement a toggle switch with ON/OFF state
  
  const [toggle, setToggle] = useState(false);
 const  handleToggle = () => {
 setToggle(!toggle);
 }

  return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <h1>Toggle Switch</h1>
      <div>
        <button onClick={handleToggle}>Toggle</button>
      </div>
      <p style={{color: toggle ? "green" : "red"}}>{toggle ? "ON" : "OFF"}</p>
    </div>
  );
}
