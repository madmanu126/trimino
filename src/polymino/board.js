import './board.css';
import { useState } from 'react';

export function Board({size, dominos, selected, setXY, sq=25}){
    const nbsq = Math.floor(size/sq);
   
    function updateXY(evt){
        const nevent = evt.nativeEvent;
        const x = nevent.offsetX;
		const y = nevent.offsetY;
		setXY({x:Math.floor(x/sq), y:Math.floor(y/sq)});
    }
    
    /*Axes(board) + zones grises + grille + liste polys + selected*/
    return <svg id="svgBoard" width={size} height={size} onClick={(evt)=>updateXY(evt)}>
			
            <Grid sqsize={sq} nb="16"></Grid>
            <Dispo scale={sq}>
                {dominos.map(({at, fill, rota, key})=>
                    <Domino key={key} at={at} fill={fill} rota={rota}/>
                    )}
            </Dispo>
            <g transform={`scale(${sq})`} style={{stroke:"yellow", strokeWidth:'.2'}}>
                {selected&&<Domino at={selected.at} fill={selected.fill} rota={selected.rota}/>}
            </g>
            
        </svg>
}

function ZoneGrise(nsize, nbsq){
    const nbsq2 = (nbsq-nbsq%2)/2;
    return <g transform={`scale(${nsize})`}style={{fill:'gray'}}>
                <rect x="0" y="0" width="2" height="2"></rect>
                <rect x="0" y={nbsq-2} width="2" height="2"></rect>
                <rect x={nbsq-2} y="0" width="2" height="2"></rect>
                <rect x={nbsq-2} y={nbsq-2} width="2" height="2"></rect>
                <rect x={nbsq2} y="0" width="1" height="1"></rect>
                <rect x={nbsq2} y={nbsq-1} width="1" height="1"></rect>
                <rect x={nbsq-1} y={nbsq2} width="1" height="1"></rect>
                <rect x="0" y={nbsq2} width="1" height="1"></rect>
                <rect x={nbsq2} y={nbsq2} width="1" height="1" style={{fill:'red'}}></rect>
            </g>
}

export function Grid({sqsize,nb}){
    const size = Number(sqsize)*Number(nb);
    let rows = [0];
    for(var nd=1;nd<nb;++nd){
        rows.push(nd);
    }
    let horiz = <path d={rows.map((x)=>` M 0,${x*sqsize} H ${size}`).join(' ')}></path>;
    let verti = <path d={rows.map((x)=>` M ${x*sqsize},0 V ${size}`).join(' ')}></path>;
    return <g className='grid'>{horiz}{verti}</g>
}

function Dispo({scale, children}){
    return <g transform={`scale(${scale})`}>
        {children}
    </g>
}

export function Domino({at, rota, fill, key}){
    const transform=`rotate(${rota}, ${at.x+.5}, ${at.y+.5})`;
    return <g transform={transform} style={{fill: fill}}>
        <rect id={key} x={at.x} y={at.y} width="2" height="1"></rect>
    </g>
}

function exemple(){
    return <g>
        <Domino at={{x:5, y:4}} fill="blue" rota="90"/>
        <Domino at={{x:3, y:2}} fill="orange" rota="0"/> 
    </g>
}

