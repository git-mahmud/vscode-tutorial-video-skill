import React from 'react';
import {ease,io,vis} from '../theme';

// Mouse pointer: moves to the Run button, clicks, leaves. Absolute screen coords.
const RUN={x:36+396+1372,y:26+46+27};
export const Pointer:React.FC<{t:number;click:number}>=({t,click})=>{
  const o=vis(t,click-1.15,click+.8); if(o<=0) return null;
  const p=io(t,click-1.05,.95), x=1500+(RUN.x-1500)*p, y=520+(RUN.y-520)*p;
  const r=ease(t,click,.4), press=t>=click&&t<click+.12?.88:1;
  return <>
    {t>=click && <div style={{position:'absolute',left:RUN.x-30*r,top:RUN.y-30*r,width:60*r,height:60*r,borderRadius:99,border:'3px solid #fff',boxSizing:'border-box',opacity:(1-r)*.8}}/>}
    <svg style={{position:'absolute',left:x,top:y,opacity:o,transform:`scale(${press})`,transformOrigin:'0 0'}} width={34} height={46}><path d="M2 2V34L10 27L15 40L22 37L17 25L28 24Z" fill="#fff" stroke="#000" strokeWidth={2}/></svg>
  </>;
};

