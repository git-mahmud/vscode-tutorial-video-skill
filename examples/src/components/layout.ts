// editor-local coordinates: origin = top-left of the editor area
export const PAD=26, CODEX=136;
export type S={t0:number;t1:number;size?:number;lineHeight?:number;ops?:any[];runs?:{click:number;out:string[]}[];overlays?:any[];blank?:boolean};
export const sz=(s:S)=>s.size??44, lh=(s:S)=>s.lineHeight??72;
export const state=(s:S,t:number)=>{
  const lines:string[]=['']; let cur=0, typing=false;
  for(const [a,b,l,txt,k] of (s.ops??[]) as [number,number,number,string,string?][]){
    if(t<a) continue;
    while(lines.length<=l) lines.push('');
    cur=l;
    if(k==='clear') lines[l]='';
    else if(k==='enter') lines[l]=txt;
    else { const n=Math.min(txt.length,Math.floor((t-a)/(b-a)*txt.length)+1); lines[l]+=txt.slice(0,n); if(t<b) typing=true; }
  }
  return {lines,cur,typing};
};

