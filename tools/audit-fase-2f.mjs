import {norm} from './contrato-fase-2f.mjs';
const shingles=q=>{const w=norm([q.stem,q.textoBase??'',...q.options].join(' ')).split(/\s+/).filter(Boolean);return new Set(w.slice(0,-2).map((_,i)=>w.slice(i,i+3).join(' ')));};
export class SimilarityIndex{
 constructor(){this.entries=[];this.index=new Map();}
 add(d,q){const terms=shingles(q),i=this.entries.length;this.entries.push({key:d+':'+q.id,terms});for(const s of terms){let a=this.index.get(s);if(!a)this.index.set(s,a=[]);a.push(i);}}
 candidates(q,threshold=.55){const terms=shingles(q),counts=new Map();for(const s of terms)for(const i of this.index.get(s)??[])counts.set(i,(counts.get(i)??0)+1);const out=[];for(const [i,n] of counts){const e=this.entries[i],u=terms.size+e.terms.size-n;const score=u?n/u:0;if(score>=threshold)out.push({key:e.key,similarity:score});}return out.sort((a,b)=>b.similarity-a.similarity||a.key.localeCompare(b.key));}
}
