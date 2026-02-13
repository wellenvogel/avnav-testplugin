/**
 * as we cannot directly import
 * modules we defined functions here and initilize them in
 * a default export that is called before all other functions
 */

import {useState,useRef} from 'react';
import react from 'react';
import htm from 'htm';

export const Test=(props)=>{
    const [x,setx]=useState(3);
    const test=useRef(1);
    const test2=react.useRef(3);
    return htm`<div className="row"> ${props.text} x=${x} test=${test.current} test2=${test2.current}<//>`
}