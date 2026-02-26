/**
 * as we cannot directly import
 * modules we defined functions here and initilize them in
 * a default export that is called before all other functions
 */

import {useState,useRef} from '/modules/react.js';
import react from '/modules/react.js';
import htm from '/modules/htm.js';
import latlon, {LatLonSpherical} from '/modules/lat-lon.js'

export const Test=(props)=>{
    const [x,setx]=useState(3);
    const test=useRef(1);
    const test2=react.useRef(3);
    const x2=new LatLonSpherical(54,13);
    return htm`<div className="row"> ${props.text} x=${x} test=${test.current} test2=${test2.current} x2=${x2+""}<//>`
}