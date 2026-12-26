import React from 'react';
import {C,MONO} from '../theme';
import {Code} from './Code';
import {PAD,CODEX,S,state,sz,lh} from './layout';

export const Editor:React.FC<{s:S;t:number;dim:(l:number)=>number}>=({s,t,dim})=>{
  const {lines,cur,typing}=state(s,t);
  const caret= typing || Math.floor(t*1.9)%2===0;
  return <>{lines.map((ln,i)=><div key={i} style={{position:'absolute',left:0,top:PAD+i*lh(s),width:1452,height:lh(s),background:i===cur?'#ffffff08':undefined,
      display:'flex',alignItems:'center',fontFamily:MONO,fontSize:sz(s),whiteSpace:'pre',fontVariantLigatures:'none'}}>
    <span style={{width:CODEX,paddingLeft:52,boxSizing:'border-box',color:C.dim}}>{i+1}</span>
    <span style={{opacity:dim(i)}}><Code s={ln}/></span>
    {i===cur && <span style={{width:3,height:sz(s)*1.1,background:'#d4d4d4',opacity:caret?1:0}}/>}
  </div>)}</>;
};

