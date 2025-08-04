import './Scene.css';
import {Rnd} from 'react-rnd';
import {useRef} from 'react';
import { randomInt } from './randomId';

const psize = 40;
const sqsize = psize/2;

export function Sample1(){
    return <Scene polyminos={[trimino1(3,2, 0, "orange"), trimino1(1,4, 90, "blue")]} modele={{css_class:"cscene"}}/>
}

export function Scene({modele, polyminos}){
    const {css_class} = modele;
    return <div id="escene" className={css_class}>
        {polyminos.map((pol)=><RndPoly contour={trimino_base} 
                        vars={pol}
                        key={randomInt()}/>)}
    </div>
}

function getStyle(position, adeg){
    let {x, y} = position;
    x*=psize;
    y*=psize;
    return {left:`${x}px`, top:`${y}px`, transform:`rotate(${adeg}deg)`};
}

export function trimino1(x, y, adeg=0, color="orange"){
    return {position:{x,y}, adeg, color}
}

function Polymino({contour, color, scale, position, adeg}){
    return <div className='cpolymino' style={getStyle(position, adeg)}>
        {figure(contour, color, scale)}
    </div>
}

function RndPoly({contour, vars}){
    const compo=useRef(null);
    const {color, position, adeg} = vars;
    return <Rnd ref={compo}
                enableResizing={false}
                default={{x: psize*position.x,
                    y: psize*position.y,
                    width:psize,
                    height:psize}}
                onDragStop={(e,d)=>{
                    const coord = getCoord(d);  //retenir!
                    const {x, y} = coord;
                    console.log(coord);
                    vars.position = coord;
                    compo.current.updatePosition({x:x*psize, y:y*psize})}}
                /*style={{transform: `rotate(${adeg}deg)`}}*/>
            {figure(contour, color, psize, adeg)}
        </Rnd>
    }

function togrid(x){
    return Math.floor(x/psize);
}

function getCoord(d){
    return {x: togrid(d.x), y: togrid(d.y)}
}

/*param modele du polymino*/
const trimino_base = <polygon points="0 0 2 0 2 1 1 1 1 2 0 2"></polygon>;

/*ok pour le trimino escalier*/
function  figure(contour, color, scale, adeg) 
    {const dsize=2*scale;
    return <svg width={dsize} height={dsize}>
        <g fill={color} transform={(adeg?`rotate(${adeg},${scale},${scale})`:'') + ` scale(${scale})`}>
            {contour}
        </g>
    </svg>
    }