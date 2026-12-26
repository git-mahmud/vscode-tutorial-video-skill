import React from 'react';
import {C} from '../theme';
const CONTROL=['if','elif','else','for','while','return','break','continue','import','from','try','except','finally','with','as','pass','raise','yield'];
const DECL=['def','class','True','False','None','and','or','not','in','is','lambda','global'];
const BUILTIN=['print','input','len','range','int','float','str','bool','list','dict','type','sum','max','min'];
/** Python-first highlighter in VS Code Dark+ colours. Good enough for short lesson snippets. */
export const Code:React.FC<{s:string}> = ({s}) => {
  const parts = s.match(/f?"[^"]*"?|f?'[^']*'?|#.*|\b\d+(\.\d+)?\b|[A-Za-z_]\w*|[(){}\[\]]|\s+|./g) ?? [];
  return <>{parts.map((p,i)=>{
    let c=C.text;
    if(p.startsWith('#')) c=C.green; else if(/^f?["']/.test(p)) c=C.str; else if(/^\d/.test(p)) c=C.num;
    else if(CONTROL.includes(p)) c=C.kw; else if(DECL.includes(p)) c=C.blue; else if(BUILTIN.includes(p)) c=C.fn;
    else if(/^[A-Za-z_]/.test(p)) c=C.variable; else if(/[(){}\[\]]/.test(p)) c=C.paren;
    return <span key={i} style={{color:c}}>{p}</span>;
  })}</>;
};
