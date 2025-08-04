import {Domino} from './board';
import {useState} from 'react';
import './selector.css';

export function Selector({polymino, out}){
    function updateGame(adeg){
        out({color, adeg});
        setColor(color==blue?orange:blue);
    }
    const Ecolor={blue:'blue', orange:'orange'}
    const {blue, orange} = Ecolor;
    const [color, setColor] = useState(blue);
    return <div id="selector">
        <h2>{color} joue:</h2>
        <svg width="120" height="120" onClick={()=>updateGame(0)}>
            <g transform="scale(32)">
                <Domino at={{x:1, y:1}} fill={color} rota={0} />
            </g>
        </svg>
        <svg width="120" height="120" onClick={()=>updateGame(90)}>
            <g transform="scale(32)">
                <Domino at={{x:1, y:1}} fill={color} rota={90} />
            </g>
        </svg>
    </div>
}

function oldBar(setter){
    return <>
            <button onClick={()=>setter('blue')}>BLEU</button>
            <button onClick={()=>setter('orange')}>ORANGE</button>
        </>
}