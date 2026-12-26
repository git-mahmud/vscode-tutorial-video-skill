import React from 'react';
import {C,UI,MONO,ease} from '../theme';

const TERM_H=232;
export const Terminal:React.FC<{t:number;at:number;out:string[];file:string;project:string}>=({t,at,out,file,project})=>{
  const p=ease(t,at,.35); if(p<=0) return null;
  return <div style={{position:'absolute',left:0,bottom:0,width:1452,height:TERM_H,background:C.editor,borderTop:`1px solid ${C.border}`,opacity:p,transform:`translateY(${(1-p)*24}px)`,padding:'8px 20px',boxSizing:'border-box'}}>
    <div style={{display:'flex',gap:28,fontFamily:UI,fontSize:16,color:C.dim,letterSpacing:.5,marginBottom:6}}><span>PROBLEMS</span><span>OUTPUT</span><span style={{color:'#eee',borderBottom:`2px solid ${C.status}`}}>TERMINAL</span></div>
    <div style={{fontFamily:MONO,fontSize:24,lineHeight:'33px',color:C.text}}>
      <div><span style={{color:C.ok}}>{project} $</span> python {file}</div>
      {out.map((o,i)=><div key={i} style={{opacity:ease(t,at+.3+i*.15,.2)}}>{o}</div>)}
    </div></div>;
};

