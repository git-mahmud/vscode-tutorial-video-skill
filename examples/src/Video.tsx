import React from 'react';
import {AbsoluteFill,useCurrentFrame,useVideoConfig} from 'remotion';
import {ease} from './theme';
import type {Lesson} from './types';
import {state} from './components/layout';
import {Shell} from './components/Shell';
import {Editor} from './components/Editor';
import {Terminal} from './components/Terminal';
import {Pointer} from './components/Pointer';
import {Overlay} from './components/Overlays';
import {TitleCard} from './components/TitleCard';
import {Caption} from './components/Caption';

export const Video:React.FC<{lesson:Lesson}>=({lesson:L})=>{
  const t=useCurrentFrame()/useVideoConfig().fps;
  const scenes=L.scenes;
  const s=scenes.find(x=>t>=x.t0&&t<x.t1)??scenes[scenes.length-1];
  const {lines}=state(s,t);
  // {type:'dim',t,from,to}: fade code that is skipped
  const dim=(l:number)=>(s.overlays??[]).reduce((v:number,o:any)=>o.type==='dim'&&l>=o.from&&l<=o.to?v*(1-.65*ease(t,o.t)):v,1);
  const fade= s===scenes[scenes.length-1]?1:1-ease(t,s.t1-.25,.25);
  return <AbsoluteFill style={{fontVariantLigatures:'none',fontFeatureSettings:'"liga" 0, "calt" 0',background:'radial-gradient(ellipse at 50% 0%, #161c28 0%, #0e1118 65%)'}}>
    <Shell file={L.file} project={L.project} language={L.language}>
      <div style={{position:'absolute',inset:0,opacity:fade}}>
        {!s.blank && <Editor s={s} t={t} dim={dim}/>}
        {(s.overlays??[]).map((o:any,i:number)=><Overlay key={i} o={o} s={s} t={t} lines={lines}/>)}
        {(s.runs??[]).map((r,i,all)=>(!all[i+1]||t<all[i+1].click) && <Terminal key={i} t={t} at={r.click+.12} out={r.out} file={L.file} project={L.project}/>)}
      </div>
      {L.titles.map((c,i)=><TitleCard key={i} t={t} a={c.t0} b={c.t1} title={c.title} kicker={L.kicker}/>)}
    </Shell>
    {(s.runs??[]).map((r,i)=><Pointer key={i} t={t} click={r.click}/>)}
    <Caption t={t} lesson={L}/>
  </AbsoluteFill>;
};
