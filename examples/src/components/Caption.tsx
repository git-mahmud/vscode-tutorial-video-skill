import React from 'react';
import {UI,ease} from '../theme';
import type {Lesson} from '../types';

export const Caption:React.FC<{t:number;lesson:Lesson}>=({t,lesson})=>{
  const caps=lesson.captions;
  let i=-1; while(i+1<caps.length && caps[i+1][0]-.05<=t) i++;
  if(i<0 || t>(lesson.captionsEnd??lesson.duration)) return null;
  return <div style={{position:'absolute',left:0,width:1920,top:980,display:'flex',justifyContent:'center'}}>
    <div style={{background:'rgba(0,0,0,.82)',borderRadius:8,padding:'0 26px',height:62,lineHeight:'62px',fontFamily:UI,fontWeight:500,fontSize:34,color:'#fff',whiteSpace:'nowrap',opacity:ease(t,caps[i][0]-.05,.18)}}>{caps[i][1]}</div></div>;
};

