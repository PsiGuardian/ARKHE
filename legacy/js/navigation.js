// Shared logical obstacle for the cube, including its front door projection.
export const ARK_BOUNDS=Object.freeze({minX:-3.05,maxX:3.05,minZ:-3.05,maxZ:3.25});
export const inArk=(x,z)=>x>ARK_BOUNDS.minX&&x<ARK_BOUNDS.maxX&&z>ARK_BOUNDS.minZ&&z<ARK_BOUNDS.maxZ;
// Return the first safe waypoint around a rectangular obstacle. Stable tie-break order.
function intersects(a,b){const {minX,maxX,minZ,maxZ}=ARK_BOUNDS;let lo=0,hi=1;for(const [v,d,l,h] of [[a.x,b.x-a.x,minX,maxX],[a.z,b.z-a.z,minZ,maxZ]]){if(Math.abs(d)<1e-10){if(v<=l||v>=h)return false;continue;}const u=(l-v)/d,t=(h-v)/d;lo=Math.max(lo,Math.min(u,t));hi=Math.min(hi,Math.max(u,t));if(hi-lo<1e-8)return false;}return hi-lo>1e-8;}
export function routeAroundArk(a,b){
 const {minX,maxX,minZ,maxZ}=ARK_BOUNDS;
 if(inArk(b.x,b.z)){
  const edges=[{x:minX-.02,z:Math.max(minZ,Math.min(maxZ,a.z))},{x:maxX+.02,z:Math.max(minZ,Math.min(maxZ,a.z))},{x:Math.max(minX,Math.min(maxX,a.x)),z:minZ-.02},{x:Math.max(minX,Math.min(maxX,a.x)),z:maxZ+.02}];
  return edges.sort((p,q)=>Math.hypot(p.x-a.x,p.z-a.z)-Math.hypot(q.x-a.x,q.z-a.z))[0];
 }
 if(!intersects(a,b))return b;
 const corners=[{x:minX-.06,z:minZ-.06},{x:minX-.06,z:maxZ+.06},{x:maxX+.06,z:minZ-.06},{x:maxX+.06,z:maxZ+.06}];
 const nodes=[a,...corners,b],d=nodes.map(()=>Infinity),prev=nodes.map(()=>-1),done=new Set();d[0]=0;
 for(let k=0;k<nodes.length;k++){let i=-1;for(let j=0;j<nodes.length;j++)if(!done.has(j)&&(i===-1||d[j]<d[i]))i=j;if(i<0||!Number.isFinite(d[i]))break;done.add(i);if(i===nodes.length-1)break;for(let j=1;j<nodes.length;j++){if(done.has(j)||intersects(nodes[i],nodes[j]))continue;const dist=d[i]+Math.hypot(nodes[i].x-nodes[j].x,nodes[i].z-nodes[j].z);if(dist<d[j]){d[j]=dist;prev[j]=i;}}}
 let j=nodes.length-1;if(prev[j]<0)return a;while(prev[j]>0)j=prev[j];return nodes[j];
}
export function arkContact(a){const b=ARK_BOUNDS;return a.x>=b.minX-.14&&a.x<=b.maxX+.14&&a.z>=b.minZ-.14&&a.z<=b.maxZ+.14;}
