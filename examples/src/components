import React from 'react';
import {C,UI,ease,vis} from '../theme';

export const Box:React.FC<{t:number;a:number;b:number;x:number;y:number;w?:number;accent?:string;center?:boolean;children:React.ReactNode}>=({t,a,b,x,y,w,accent,center,children})=>{
  const o=vis(t,a,b); if(o<=0) return null;
  return <div style={{position:'absolute',left:x,top:y,width:w,opacity:o,transform:`translateY(${(1-ease(t,a))*14}px) scale(${.97+.03*ease(t,a)})`,
    background:C.card,border:`1px solid ${C.border}`,borderLeft:accent?`5px solid ${accent}`:`1px solid ${C.border}`,borderRadius:8,
    boxShadow:'0 14px 36px rgba(0,0,0,.5)',padding:'16px 24px',fontFamily:UI,fontSize:28,lineHeight:1.55,color:'#d0d0d0',textAlign:center?'center':'left',boxSizing:'border-box'}}>{children}</div>;
};
