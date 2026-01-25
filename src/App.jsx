import { useState } from "react";
import "./App.css" 

function App() {

  const [topics, setTopic] = useState([
    "Instalacion de node",
    "uso de NPM"
  ]);

  const [newTopic, setNewTopic] = useState("");

  const addtopic = () => {
    if (newTopic.trim() === "") return;
      setTopic([...topics, newTopic]);
      setNewTopic("");
  };

  return (
  <div className="main-container">
    <h1>Frontend week3 activity</h1>
    <div className="contenedor-listas">
      {/* seccion dinamica */}
      <div>
        <input type="text" 
        placeholder="Escribe un nuevo tema" 
        value={newTopic}
        onChange={(e) => setNewTopic(e.target.value)}  
        />
        <button onClick={addtopic}>Agregar a la lista</button>
      </div>

      <h3>listado de temas</h3>
      <ol>
        {topics.map((topicName, index) => (
          <li key={index}>{topicName}</li>
        ))}
      </ol>
      <hr />
      <ul>
        <li>VScode</li>
        <li>Git y Github</li>
        <li>HTML y CSS</li>
        <li>JavaScript</li>
        <li>React</li>
      </ul>
      
    </div>
  </div>  );
}
export default App;
