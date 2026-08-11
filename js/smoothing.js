export const SMOOTHING_ENABLED=true;export const SMOOTHING_FACTOR=.65;export const FAST_MOVEMENT_FACTOR=.32;
let previous=null;
export function smoothLandmarks(raw){if(!SMOOTHING_ENABLED||!raw)return raw;if(!previous||previous.length!==raw.length){previous=raw.map(point=>({...point}));return previous;}let movement=0;for(let i=0;i<raw.length;i+=8)movement+=Math.hypot(raw[i].x-previous[i].x,raw[i].y-previous[i].y);const alpha=movement>0.035?FAST_MOVEMENT_FACTOR:SMOOTHING_FACTOR;previous=raw.map((point,i)=>({x:previous[i].x+(point.x-previous[i].x)*alpha,y:previous[i].y+(point.y-previous[i].y)*alpha,z:previous[i].z+(point.z-previous[i].z)*alpha}));return previous;}
export function clearSmoothing(){previous=null;}
