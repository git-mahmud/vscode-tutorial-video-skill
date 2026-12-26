import React from 'react';
import {C,UI,MONO,ease,vis} from '../theme';
import {Code} from './Code';
import {Box} from './Box';
import {PAD,CODEX,S,sz,lh} from './layout';

const COL=(name?:string)=>(C as any)[name??'']??name??C.teal;
/** card text: `inline code`, **bold**, newline */
const Rich:React.FC<{s:string}>=({s})=><>{s.split(/(`[^`]*`|\*\*[^*]*\*\*|\n)/).map((p,i)=>
  p==='\n'?<br key={i}/>:p.startsWith('`')?<span key={i} style={{fontFamily:MONO,whiteSpace:'pre'}}><Code s={p.slice(1,-1)}/></span>
  :p.startsWith('**')?<b key={i} style={{color:'#fff'}}>{p.slice(2,-2)}</b>:<React.Fragment key={i}>{p}</React.Fragment>)}</>;

export const Overlay:React.FC<{o:any;s:S;t:number;lines:string[]}>=({o,s,t,lines})=>{
  if(o.type==='card') return <Box t={t} a={o.t0} b={o.t1} x={o.x??CODEX} y={o.y??PAD+(o.line??2)*lh(s)} w={o.w} accent={o.accent?COL(o.accent):undefined} center={o.center}><Rich s={o.text}/></Box>;
  if(o.type==='highlight'){ const to=o.to??o.from; const n=o.chars??Math.max(...lines.slice(o.from,to+1).map(l=>l.length),4);
    return <div style={{position:'absolute',left:CODEX-12,top:PAD+o.from*lh(s)+2,width:n*sz(s)*.6+24,height:(to-o.from+1)*lh(s)-4,opacity:vis(t,o.t0,o.t1),background:COL(o.color)+'22',border:`2px solid ${COL(o.color)}99`,borderRadius:6,boxSizing:'border-box'}}/>; }
  if(o.type==='flow') return <Box t={t} a={o.t0} b={o.t1} x={o.x??CODEX} y={o.y??PAD+(o.line??2)*lh(s)} w={o.w??820}>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>{o.steps.map((p:any,i:number)=><React.Fragment key={i}>
      {i>0&&<span style={{fontSize:40,color:C.dim,opacity:ease(t,p.t)}}>→</span>}
      <div style={{textAlign:'center',width:220,opacity:ease(t,p.t),transform:`translateY(${(1-ease(t,p.t))*12}px)`}}>
        <div style={{fontFamily:MONO,fontSize:56,color:COL(p.color??'num')}}>{p.value}</div><div style={{fontSize:23,color:'#aaa'}}>{p.label}</div></div></React.Fragment>)}</div></Box>;
  if(o.type==='columns'){ const n=o.cards.length, w=Math.min(460,(1452-36-(n-1)*18)/n), x0=(1452-n*w-(n-1)*18)/2;
    return <>
      <div style={{position:'absolute',top:80,width:1452,textAlign:'center',fontFamily:UI,fontWeight:700,fontSize:48,color:'#fff',opacity:vis(t,o.t0,o.t1)}}>{o.title}</div>
      {o.cards.map((c:any,i:number)=><Box key={i} t={t} a={c.t} b={o.t1} x={x0+i*(w+18)} y={190} w={w} accent={c.accent?COL(c.accent):undefined}>
        <div style={{fontWeight:600,borderBottom:`1px solid ${C.border}`,paddingBottom:10,marginBottom:14}}>{c.title}</div>
        <div style={{minHeight:150}}>{c.code.map((l:string,j:number)=><div key={j} style={{fontFamily:MONO,fontSize:20,whiteSpace:'pre',lineHeight:'42px'}}><Code s={l}/></div>)}</div></Box>)}
      {(o.footer??[]).map((f:any,i:number)=><div key={i} style={{position:'absolute',top:530,width:1452,textAlign:'center',fontFamily:UI,fontSize:38,color:'#d4d4d4',opacity:vis(t,f.t0,f.t1)}}><Rich s={f.text}/></div>)}
    </>; }
  return null;
};

