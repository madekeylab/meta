export const CENTER={lat:37.4308875,lng:127.131921875};
const R=6378137,rad=Math.PI/180,kx=R*rad*Math.cos(CENTER.lat*rad),kz=R*rad;
export const toLocal=(lat,lng)=>[(lng-CENTER.lng)*kx,-(lat-CENTER.lat)*kz];
export const toLatLng=(x,z)=>({lat:CENTER.lat-z/kz,lng:CENTER.lng+x/kx});
export const ROAD_W={main:14,street:8,alley:5,foot:2.6};
export function rng(seed){let s=seed>>>0||1;return()=>((s=(s*1664525+1013904223)>>>0)/4294967296);}
