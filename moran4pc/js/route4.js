const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export function graph(roads){
 const nodes=[],ids=new Map(),edges=[],adj=[];
 const id=p=>{const k=p.map(v=>v.toFixed(1)).join(',');if(!ids.has(k)){ids.set(k,nodes.length);nodes.push(p);adj.push([]);}return ids.get(k);};
 for(const r of roads)for(let i=1;i<r.p.length;i++){const a=id(r.p[i-1]),b=id(r.p[i]);if(a===b)continue;const w=d(nodes[a],nodes[b]);edges.push({a,b,w});adj[a].push([b,w]);adj[b].push([a,w]);}
 const snap=p=>{let best=null;for(const e of edges){const a=nodes[e.a],b=nodes[e.b],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(e.w*e.w))),q=[a[0]+t*dx,a[1]+t*dz],dist=d(p,q);if(!best||dist<best.dist)best={...e,t,q,dist};}return best;};
 function path(from,to){
  const s=snap(from),t=snap(to);if(!s||!t||s.dist>60||t.dist>60)return null;
  if((s.a===t.a&&s.b===t.b)||(s.a===t.b&&s.b===t.a))return [s.q,t.q];
  const costs=Array(nodes.length).fill(Infinity),prev=Array(nodes.length).fill(-1),done=new Set();
  costs[s.a]=s.t*s.w;costs[s.b]=(1-s.t)*s.w;
  for(let i=0;i<nodes.length;i++){let u=-1;for(let j=0;j<nodes.length;j++)if(!done.has(j)&&(u<0||costs[j]<costs[u]))u=j;if(u<0||!Number.isFinite(costs[u]))break;done.add(u);for(const [v,w] of adj[u])if(!done.has(v)&&costs[u]+w<costs[v]){costs[v]=costs[u]+w;prev[v]=u;}}
  let end=costs[t.a]+t.t*t.w<=costs[t.b]+(1-t.t)*t.w?t.a:t.b;
  if(!Number.isFinite(costs[end]))return null;const seq=[];while(end>=0){seq.push(nodes[end]);end=prev[end];}
  return [s.q,...seq.reverse(),t.q].filter((p,i,a)=>!i||d(p,a[i-1])>.1);
 }
 return {path,snap};
}
export function length(points){return points.slice(1).reduce((n,p,i)=>n+d(p,points[i]),0);}
export function turn(a,b,c){const v=[b[0]-a[0],b[1]-a[1]],w=[c[0]-b[0],c[1]-b[1]],ang=Math.atan2(v[0]*w[1]-v[1]*w[0],v[0]*w[0]+v[1]*w[1])*180/Math.PI;return Math.abs(ang)<30?'직진':ang>0?'오른쪽':'왼쪽';}
