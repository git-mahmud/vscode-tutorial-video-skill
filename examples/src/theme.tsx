import {interpolate, Easing, staticFile, continueRender, delayRender} from 'remotion';
export const C = {bg:'#0e1118', editor:'#1e1e1e', side:'#252526', bar:'#333333', title:'#323233', status:'#007acc', card:'#252526', border:'#3c3c3c',
  text:'#d4d4d4', dim:'#858585', str:'#ce9178', num:'#b5cea8', fn:'#dcdcaa', kw:'#c586c0', blue:'#569cd6', variable:'#9cdcfe', paren:'#ffd700', green:'#6a9955', teal:'#4ec9b0', red:'#f48771', ok:'#89d185'};
export const UI='TutInter', MONO='TutMono';
const fonts:[string,string,string][]=[['i400',UI,'400'],['i500',UI,'500'],['i600',UI,'600'],['i700',UI,'700'],['m400',MONO,'400'],['m700',MONO,'700']];
if (typeof document!=='undefined') { const h=delayRender();
  Promise.all(fonts.map(([f,n,w])=>new FontFace(n,`url(${staticFile(f+'.woff2')})`,{weight:w}).load().then(x=>(document.fonts as any).add(x)))).then(()=>continueRender(h)); }
const clamp={extrapolateLeft:'clamp' as const, extrapolateRight:'clamp' as const};
export const ease=(t:number,a:number,d=.45)=>interpolate(t,[a,a+d],[0,1],{...clamp,easing:Easing.out(Easing.cubic)});
export const io=(t:number,a:number,d:number)=>interpolate(t,[a,a+d],[0,1],{...clamp,easing:Easing.inOut(Easing.cubic)});
/** fade in at a, fade out ending at b (exit faster than entrance) */
export const vis=(t:number,a:number,b:number)=>ease(t,a)*(1-ease(t,b-.25,.25));
