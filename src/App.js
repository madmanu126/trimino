import {useState} from "react";
import {Board} from './polymino/board';
import {Selector} from './polymino/selector';
import { randomInt } from "./polymino/randomId";
import './App.css';

function App() {
    const [dominos, setDominos] = useState([]);
    const [sDomino, setsDomino] = useState(); 
    function addPolymino({color, adeg}){
        if(sDomino) 
            setDominos([...dominos, {...sDomino, key:randomInt()}]);
        setsDomino({at:{x:0, y:0}, fill: color, rota: adeg});
    }
    function setXY(pos){
        setsDomino({...sDomino, at: pos})
    }
    function deletePolymino(){
        setDominos(dominos.pop());
    }
    function clear(){
        setDominos([]);
    }
  return (
    <div className="app">
        <h1>Polymino App</h1>
        <Board dominos={dominos} selected={sDomino} setXY={setXY} size="416" sq="32"/>
        <Selector out={addPolymino}/>
        <div className="buttons">
            <button onClick={deletePolymino}>{"<<"}</button>
            <button onClick={clear}>CLR</button>
        </div>
        
    </div>
  );
}
function Test(){
    const expolys = [{at:{x:1, y:4}, fill:"blue", rota:"90", key:randomInt()},
        {at:{x:3, y:8}, fill:"orange", rota:"0", key:randomInt()}];
    return <Selector polymino='#pental' out={(id)=>console.log(id)}/>
}


export default App;
