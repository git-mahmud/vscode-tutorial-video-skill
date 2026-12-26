import React from 'react';
import {C,UI,MONO,ease,vis} from '../theme';

export const TitleCard:React.FC<{t:number;a:number;b:number;title:string;kicker:string}>=({t,a,b,title,kicker})=>{
  const o=vis(t,a,b); if(o<=0) return null;
  return <div style={{position:'absolute',inset:0,background:`rgba(30,30,30,${(a===0?.95:.95*ease(t,a,.3))*(1-ease(t,b-.3,.3))})`}}>
    <div style={{position:'absolute',top:170,width:1452,textAlign:'center',opacity:o}}>
      <div style={{fontFamily:MONO,fontSize:30,color:C.teal,transform:`translateY(${(1-ease(t,a+.05))*16}px)`}}>{kicker}</div>
      <div style={{fontFamily:UI,fontWeight:700,fontSize:76,color:'#fff',marginTop:16,transform:`translateY(${(1-ease(t,a+.18))*22}px)`,opacity:ease(t,a+.18)}}>{title}</div>
    </div></div>;
};

