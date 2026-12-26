import React from 'react';
import {C,UI} from '../theme';
export const WIN={x:36,y:26,w:1848,h:905};
const Abs:React.FC<any>=({x,y,w,h,style,children})=><div style={{position:'absolute',left:x,top:y,width:w,height:h,...style}}>{children}</div>;
/** Completely static VS Code chrome. Nothing here depends on time. */
export const Shell:React.FC<{file:string;project:string;language:string;children:React.ReactNode}>=({file,project,language,children})=>(
  <Abs x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} style={{background:C.editor,borderRadius:14,overflow:'hidden',boxShadow:'0 24px 70px rgba(0,0,0,.55), 0 0 0 1px #2b2b2b',fontFamily:UI,color:C.text}}>
    <Abs x={0} y={0} w={WIN.w} h={46} style={{background:C.title}}>
      {['#ff5f57','#febc2e','#28c840'].map((c,i)=><Abs key={c} x={20+i*25} y={15} w={16} h={16} style={{background:c,borderRadius:8}}/>)}
      <div style={{textAlign:'center',lineHeight:'46px',fontSize:22,color:'#a7a7a7'}}>{file} — {project} — Visual Studio Code</div>
    </Abs>
    <Abs x={0} y={46} w={64} h={827} style={{background:C.bar}}>
      <svg width={64} height={240} fill="none" stroke="#6f6f6f" strokeWidth={2.5}>
        <rect x={18} y={24} width={26} height={26} rx={4} stroke="#e0e0e0"/><circle cx={31} cy={89} r={13}/>
        <rect x={18} y={128} width={26} height={26} rx={4}/><rect x={18} y={180} width={26} height={26} rx={4}/></svg>
    </Abs>
    <Abs x={64} y={46} w={332} h={827} style={{background:C.side}}>
      <Abs x={20} y={15} style={{fontSize:19,letterSpacing:1,color:'#bbb',whiteSpace:'nowrap'}}>EXPLORER</Abs>
      <svg style={{position:'absolute',left:286,top:12}} width={28} height={30} fill="none" stroke="#ccc" strokeWidth={2}><path d="M4 2h11l7 7v8M4 2v24h10M15 2v7h7M21 19v10M16 24h10"/></svg>
      <Abs x={16} y={63} style={{fontSize:21,fontWeight:700,whiteSpace:'nowrap'}}>⌄&nbsp;{project.toUpperCase()}</Abs>
      <Abs x={0} y={100} w={332} h={46} style={{background:'#37373d',lineHeight:'46px',fontSize:23}}>
        <span style={{marginLeft:40,color:C.blue,fontWeight:700,fontSize:19}}>{file.split('.').pop()!.toUpperCase()}</span><span style={{marginLeft:12}}>{file}</span></Abs>
    </Abs>
    <Abs x={396} y={46} w={1452} h={53} style={{background:C.side}}>
      <Abs x={0} y={0} w={230} h={53} style={{background:C.editor,borderTop:`2px solid ${C.status}`,boxSizing:'border-box',lineHeight:'50px',fontSize:23,whiteSpace:'nowrap'}}>
        <span style={{marginLeft:20,color:C.blue,fontWeight:700,fontSize:19}}>{file.split('.').pop()!.toUpperCase()}</span><span style={{marginLeft:12}}>{file}</span><span style={{marginLeft:42,color:'#aaa'}}>×</span></Abs>
      <svg style={{position:'absolute',left:1360,top:15}} width={24} height={24}><path d="M4 3L20 12L4 21Z" fill="none" stroke={C.ok} strokeWidth={2.5} strokeLinejoin="round"/></svg>
    </Abs>
    <Abs x={396} y={99} w={1452} h={774}>{children}</Abs>
    <Abs x={0} y={873} w={WIN.w} h={32} style={{background:C.status,color:'#fff',fontSize:17,lineHeight:'32px',whiteSpace:'nowrap'}}>
      <Abs x={20} y={0}>⎇ main</Abs><Abs x={114} y={0}>ⓧ 0 &nbsp;▲ 0</Abs><Abs x={1565} y={0}>Spaces: 4</Abs><Abs x={1682} y={0}>UTF-8</Abs><Abs x={1768} y={0}>{language}</Abs>
    </Abs>
  </Abs>
);
