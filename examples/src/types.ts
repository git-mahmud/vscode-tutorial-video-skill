import type {S} from './components/layout';
export type Lesson={file:string;project:string;language:string;kicker:string;duration:number;captionsEnd?:number;
  captions:[number,string][];titles:{t0:number;t1:number;title:string}[];scenes:S[]};
