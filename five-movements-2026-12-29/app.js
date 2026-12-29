// Plain grey bodies and things: every way of one movement in its own panel, all at the same instant, seen from the same side.
// No film picture is used here. main.js builds the page around it; prog/shoot5.js takes single pictures with it.
import * as THREE from './lib/three.module.min.js';
import {OrbitControls} from './lib/OrbitControls.js';

const V3=THREE.Vector3,RAD=Math.PI/180,LENS=32;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ease=k=>k*k*(3-2*k);
const decode=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)};
const curve=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
/** the direction towards a camera: az 0 stands at +z, 90 at +x; el degrees up */
const toward=(az,el)=>new V3(Math.cos(el*RAD)*Math.sin(az*RAD),Math.sin(el*RAD),Math.cos(el*RAD)*Math.cos(az*RAD));
const angles=v=>{const l=v.length()||1;return{az:Math.atan2(v.x,v.z)/RAD,el:Math.asin(clamp(v.y/l,-1,1))/RAD}};
const apart=(a,b)=>((b-a)%360+540)%360-180;                                   // from a to b by the shorter way round
const q0=new THREE.Quaternion(),q1=new THREE.Quaternion(),v0=new V3(),v1=new V3(),m0=new THREE.Matrix4();

/** reads a json file and tells how many bytes have come */
export async function readJson(url,tell){
  const r=await fetch(url);if(!r.ok)throw new Error(url+' '+r.status);
  if(!tell||!r.body)return r.json();
  const rd=r.body.getReader(),dec=new TextDecoder(),parts=[];
  for(;;){const{done,value}=await rd.read();if(done)break;tell(value.length);parts.push(dec.decode(value,{stream:true}))}
  return JSON.parse(parts.join('')+dec.decode());
}
async function loadSkin(tell){
  const k=await readJson('data/skin.json',tell);
  return{nb:k.bones.length,n:k.nverts,names:k.bones,at:Object.fromEntries(k.bones.map((n,i)=>[n,i])),index:new THREE.BufferAttribute(decode(k.faces,Uint16Array),1),si:new THREE.Uint8BufferAttribute(decode(k.skinIndex,Uint8Array),4),sw:new THREE.BufferAttribute(decode(k.skinWeight,Uint16Array),4,true)};
}

/** The bodies' meshes: one geometry for each different body; triangles and skin weights are shared by all of them. */
class Shapes{
  constructor(skin,creases){
    this.skin=skin;this.all=new Map();
    const plain=(color,roughness=.82)=>creases.into(new THREE.MeshStandardMaterial({color,roughness}));
    this.cloth=[plain(0xd0d2d4),plain(0x6c727b)];                             // first person light grey, second dark grey
    this.thing=Object.assign(plain(0xa1978a,.9),{polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
    this.edge=new THREE.LineBasicMaterial({color:0x2a231c});
    this.sight=new THREE.MeshBasicMaterial({color:0xc2410c});this.line=new THREE.CylinderGeometry(.0035,.0035,1,8).translate(0,.5,0);this.ball=new THREE.SphereGeometry(.014,16,12);   // where the eyes look
  }
  take(rest){
    let s=this.all.get(rest);
    if(!s){
      const q=decode(rest,Int16Array),v=new Float32Array(q.length);for(let k=0;k<q.length;k++)v[k]=q[k]*1e-4;
      const g=new THREE.BufferGeometry(),k=this.skin;g.setAttribute('position',new THREE.BufferAttribute(v,3));g.setIndex(k.index);g.computeVertexNormals();g.setAttribute('skinIndex',k.si);g.setAttribute('skinWeight',k.sw);
      this.all.set(rest,s={g,users:0});
    }
    s.users++;return s.g;
  }
  give(rest){                                                                  // the shared parts stay on the graphics card
    const s=this.all.get(rest);if(!s||--s.users>0)return;
    s.g.setIndex(null);s.g.deleteAttribute('skinIndex');s.g.deleteAttribute('skinWeight');s.g.dispose();this.all.delete(rest);
  }
}

/** points every 2 cm on a box or a cylinder, with the way they face */
function grain(shape,s,gap=.02){
  const p=[],n=[],put=(x,y,z,a,b,c)=>{p.push(x,y,z);n.push(a,b,c)},cut=l=>Math.max(1,Math.min(60,Math.round(l/gap)));
  if(shape==='cylinder'){
    const[r,h]=s,k=Math.max(8,cut(2*Math.PI*r)),l=cut(h);
    for(let i=0;i<k;i++){const a=2*Math.PI*i/k,x=Math.sin(a),z=Math.cos(a);for(let j=0;j<=l;j++)put(r*x,h*(j/l-.5),r*z,x,0,z);for(let q=.5;q<r/gap;q++)for(const y of[1,-1])put(q*gap*x,y*h/2,q*gap*z,0,y,0)}
  }else for(let d=0;d<3;d++){
    const e=(d+1)%3,f=(d+2)%3,a=cut(s[e]),b=cut(s[f]);
    for(const y of[1,-1])for(let i=0;i<a;i++)for(let j=0;j<b;j++){const c=[0,0,0],m=[0,0,0];c[d]=y*s[d]/2;c[e]=s[e]*((i+.5)/a-.5);c[f]=s[f]*((j+.5)/b-.5);m[d]=y;put(...c,...m)}
  }
  return{p,n};
}

/** One way of doing the movement: its people and things as a group, posed at any time. Time is counted in rows here. */
class Way{
  constructor(D,skin,shapes){
    const nb=skin.nb;Object.assign(this,{skin,shapes,frames:D.frames,last:D.frames-1,rate:D.rate||60,k:1/(D.scale||5000),look:D.look||{},group:new THREE.Group(),at:new V3(),paths:new Map()});
    this.people=D.people.map((p,i)=>{
      const g=shapes.take(p.rest),j0=decode(p.joint0,Float32Array),bones=[],inv=[],root=new THREE.Group();
      for(let b=0;b<nb;b++){const B=new THREE.Bone();bones.push(B);root.add(B);inv.push(new THREE.Matrix4().makeTranslation(-j0[3*b],-j0[3*b+1],-j0[3*b+2]))}
      const skel=new THREE.Skeleton(bones,inv),mesh=new THREE.SkinnedMesh(g,shapes.cloth[i%2]);mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;mesh.bind(skel,new THREE.Matrix4());this.group.add(root,mesh);
      return{name:p.name,first:p.first??0,last:p.last??this.last,rest:p.rest,mesh,root,skel,bones,q:decode(p.quat,Int16Array),t:decode(p.pos,Int16Array),pel:decode(p.pelvis,Float32Array)};
    });
    this.things=(D.things||[]).map(o=>{
      const g=new THREE.Group(),own=[],faces=[];
      for(const a of o.parts){
        const s=a.size,geo=a.shape==='cylinder'?new THREE.CylinderGeometry(s[0],s[0],s[1],56):new THREE.BoxGeometry(s[0],s[1],s[2]),e=new THREE.EdgesGeometry(geo,30),m=new THREE.Mesh(geo,shapes.thing),l=new THREE.LineSegments(e,shapes.edge);
        m.castShadow=m.receiveShadow=true;l.layers.set(1);for(const x of[m,l]){x.position.fromArray(a.at||[0,0,0]);x.quaternion.fromArray(a.turn||[0,0,0,1]).normalize();g.add(x)}
        m.updateMatrix();own.push(geo,e);faces.push({...grain(a.shape,s),geo,m:m.matrix});
      }
      this.group.add(g);const P=decode(o.pos,Float32Array),Q=decode(o.quat,Float32Array);return{name:o.name,g,own,faces,P,Q,np:P.length/3,nq:Q.length/4,parts:o.parts};
    });
    this.spots={};for(const[k,v]of Object.entries(D.spots||{}))this.spots[k]=decode(v,Float32Array);
  }
  /** the skin has no eyes to be seen: a line from between the eyes of person i to where both lines of sight cross. null takes it away */
  sight(i){this.ray?.removeFromParent();this.ray=null;if(i==null)return;const m=this.shapes.sight,g=this.ray=new THREE.Group(),l=new THREE.Mesh(this.shapes.line,m),b=new THREE.Mesh(this.shapes.ball,m);for(const x of[l,b]){x.layers.set(1);x.frustumCulled=false;g.add(x)}g.userData={who:Math.min(i,this.people.length-1),l,b};this.group.add(g)}
  see(){
    const{who,l,b}=this.ray.userData,P=this.people[who],L=P.bones[this.skin.at.l_eye],R=P.bones[this.skin.at.r_eye];if(!(this.ray.visible=P.mesh.visible))return;
    const u=new V3(0,0,1).applyQuaternion(L.quaternion),v=new V3(0,0,1).applyQuaternion(R.quaternion),w=L.position.clone().sub(R.position),k=u.dot(v),near=1-k*k>1e-6?(k*v.dot(w)-u.dot(w))/(1-k*k):0,far=near>.1&&near<2.5?near:0,to=u.add(v).normalize();   // far: 0 when they look ahead, into the distance
    l.position.copy(L.position).add(R.position).multiplyScalar(.5);l.quaternion.setFromUnitVectors(new V3(0,1,0),to);l.scale.set(1,far||1.6,1);b.visible=far>0;b.position.copy(l.position).addScaledVector(to,far);
  }
  /** the rows around t and how far between the middle two */
  rows(t){const F=this.frames;t=clamp(t,0,F-1);const a=clamp(Math.floor(t),0,Math.max(0,F-2));return[Math.max(0,a-1),a,Math.min(F-1,a+1),Math.min(F-1,a+2),t-a]}
  pose(t){
    const nb=this.skin.nb,[r0,a,b,r3,u]=this.rows(t),k=this.k;
    for(const P of this.people){
      const on=t>=P.first-.01&&t<=P.last+.01,T=P.t,Q=P.q;P.mesh.visible=on;if(!on)continue;
      for(let j=0;j<nb;j++){
        const B=P.bones[j],w=3*(r0*nb+j),x=3*(a*nb+j),y=3*(b*nb+j),z=3*(r3*nb+j),c=4*(a*nb+j),d=4*(b*nb+j);
        B.position.set(curve(T[w],T[x],T[y],T[z],u)*k,curve(T[w+1],T[x+1],T[y+1],T[z+1],u)*k,curve(T[w+2],T[x+2],T[y+2],T[z+2],u)*k);
        q0.set(Q[c],Q[c+1],Q[c+2],Q[c+3]).normalize();q1.set(Q[d],Q[d+1],Q[d+2],Q[d+3]).normalize();B.quaternion.slerpQuaternions(q0,q1,u);
      }
    }
    if(this.ray)this.see();
    for(const o of this.things){
      const P=o.P,x=3*Math.min(o.np-1,a),y=3*Math.min(o.np-1,b);o.g.position.set(mix(P[x],P[y],u),mix(P[x+1],P[y+1],u),mix(P[x+2],P[y+2],u));
      q0.fromArray(o.Q,4*Math.min(o.nq-1,a)).normalize();q1.fromArray(o.Q,4*Math.min(o.nq-1,b)).normalize();o.g.quaternion.slerpQuaternions(q0,q1,u);
    }
    return this;
  }
  /** a path (three numbers a row) read at any time */
  read(S,t,out=new V3()){const[,a,b,,u]=this.rows(t),x=3*a,y=3*b;return out.set(mix(S[x],S[y],u),mix(S[x+1],S[y+1],u),mix(S[x+2],S[y+2],u))}
  spot(id,t,out){return this.spots[id]?this.read(this.spots[id],t,out):null}
  /** the same path without its trembling, so that the camera does not hide a trembling hand: two running means over 2h+1 rows */
  calm(S,h){
    const F=this.frames;let a=S;
    for(let run=0;run<2;run++){const b=new Float32Array(3*F);for(let e=0;e<3;e++){let s=0,lo=0,hi=-1;for(let i=0;i<F;i++){const r=Math.min(h,i,F-1-i);while(hi<i+r)s+=a[3*(++hi)+e];while(lo<i-r)s-=a[3*(lo++)+e];while(hi>i+r)s-=a[3*(hi--)+e];b[3*i+e]=s/(2*r+1)}}a=b}
    return a;
  }
  /** middle of the people there, over the ground; at half height between the lowest and the highest joint. null when nobody is there */
  mid(t,out=new V3()){
    const nb=this.skin.nb,f=clamp(Math.round(t),0,this.last);let x=0,z=0,k=0,lo=1e9,hi=-1e9;
    for(const P of this.people)if(f>=P.first&&f<=P.last){x+=P.pel[3*f];z+=P.pel[3*f+2];k++;for(let b=0;b<nb;b++){const y=P.t[3*(f*nb+b)+1]*this.k;if(y<lo)lo=y;if(y>hi)hi=y}}
    return k?out.set(x/k,(Math.max(0,lo)+hi)/2,z/k):null;
  }
  joint(p,name,row,out=new V3()){const i=3*(clamp(Math.round(row),0,this.last)*this.skin.nb+this.skin.at[name]);return out.set(p.t[i],p.t[i+1],p.t[i+2]).multiplyScalar(this.k)}
  /** where person p faces, degrees; by: two joints, left and right */
  facing(p,row,by=['l_upleg','r_upleg']){const P=this.people[Math.min(p,this.people.length-1)],a=this.joint(P,by[0],row),b=this.joint(P,by[1],row);return Math.atan2(b.z-a.z,a.x-b.x)/RAD}
  /** the path of the head or of the middle between the feet */
  trail(p,part){const P=this.people[Math.min(p,this.people.length-1)],L=part==='head'?['c_head','c_head','l_eye','r_eye']:['l_foot','r_foot','l_ball','r_ball'],S=new Float32Array(3*this.frames);for(let i=0;i<this.frames;i++)for(const n of L){this.joint(P,n,i,v0);S[3*i]+=v0.x/4;S[3*i+1]+=v0.y/4+(part==='head'?.012:.02);S[3*i+2]+=v0.z/4}return S}
  person(name){return Math.max(0,this.people.findIndex(p=>p.name===name))}
  /** where a point of the skin runs that sits off the joint b of person p by a given step */
  carried(p,b,off){const P=this.people[Math.min(p,this.people.length-1)],nb=this.skin.nb,S=new Float32Array(3*this.frames);for(let i=0;i<this.frames;i++){const x=3*(i*nb+b),y=4*(i*nb+b);q0.set(P.q[y],P.q[y+1],P.q[y+2],P.q[y+3]).normalize();v0.copy(off).applyQuaternion(q0);S[3*i]=P.t[x]*this.k+v0.x;S[3*i+1]=P.t[x+1]*this.k+v0.y;S[3*i+2]=P.t[x+2]*this.k+v0.z}return S}
  /** the joint next to a point at a time, and the step from it to the point: to find the same point on another body */
  hold(p,t,at){const P=this.people[Math.min(p,this.people.length-1)],nb=this.skin.nb,i=clamp(Math.round(t),0,this.last);let best=0,min=1e9;for(let b=0;b<nb;b++){const x=3*(i*nb+b),d=(P.t[x]*this.k-at.x)**2+(P.t[x+1]*this.k-at.y)**2+(P.t[x+2]*this.k-at.z)**2;if(d<min){min=d;best=b}}const x=3*(i*nb+best),y=4*(i*nb+best);q0.set(P.q[y],P.q[y+1],P.q[y+2],P.q[y+3]).normalize().invert();return{b:best,off:new V3(at.x-P.t[x]*this.k,at.y-P.t[x+1]*this.k,at.z-P.t[x+2]*this.k).applyQuaternion(q0)}}
  /** all skins and things at t as points and triangles, for finding out what is in the way */
  solid(t){
    const s=this.skin,I=s.si.array,W=s.sw.array,V=[],T=[],M=new Float64Array(16*s.nb);let base=0;this.pose(t);
    for(const P of this.people){
      if(!P.mesh.visible)continue;P.root.updateMatrixWorld(true);P.bones.forEach((B,b)=>m0.multiplyMatrices(B.matrixWorld,P.skel.boneInverses[b]).toArray(M,16*b));
      const R=P.mesh.geometry.attributes.position.array,v=new Float32Array(3*s.n);
      for(let i=0;i<s.n;i++){const a=R[3*i],b=R[3*i+1],c=R[3*i+2];let x=0,y=0,z=0;for(let e=4*i;e<4*i+4;e++){const w=W[e]/65535;if(w){const o=16*I[e];x+=w*(M[o]*a+M[o+4]*b+M[o+8]*c+M[o+12]);y+=w*(M[o+1]*a+M[o+5]*b+M[o+9]*c+M[o+13]);z+=w*(M[o+2]*a+M[o+6]*b+M[o+10]*c+M[o+14])}}v[3*i]=x;v[3*i+1]=y;v[3*i+2]=z}
      V.push(v);T.push([s.index.array,base]);base+=s.n;
    }
    const extra=[];                                                             // points every 2 cm on the things, with the way they face
    for(const o of this.things){o.g.updateMatrixWorld(true);for(const f of o.faces){
      m0.multiplyMatrices(o.g.matrixWorld,f.m);const g=f.geo.attributes.position,v=new Float32Array(3*g.count);for(let i=0;i<g.count;i++)v0.fromBufferAttribute(g,i).applyMatrix4(m0).toArray(v,3*i);V.push(v);T.push([f.geo.index.array,base]);base+=g.count;
      for(let i=0;i<f.p.length;i+=3){v0.set(f.p[i],f.p[i+1],f.p[i+2]).applyMatrix4(m0);v1.set(f.n[i],f.n[i+1],f.n[i+2]).transformDirection(m0);extra.push(v0.x,v0.y,v0.z,v1.x,v1.y,v1.z)}}}
    const all=new Float32Array(3*base);let k=0;for(const v of V){all.set(v,k);k+=v.length}return{v:all,T,extra};
  }
  dispose(){for(const P of this.people){P.skel.dispose();this.shapes.give(P.rest)}for(const o of this.things)for(const g of o.own)g.dispose();this.group.removeFromParent();this.group.clear()}
}

/** What lies around a touch at one instant: the skin near it, and every triangle that could hide it from a camera or a lamp. */
class Around{
  constructor(way,t,at,near=.075,far=.7){
    const{v,T,extra}=way.solid(t),n=v.length/3,p=new Float32Array(v.length),here=new Uint8Array(n),tri=[],area=new Map();
    for(let i=0;i<n;i++){const x=p[3*i]=v[3*i]-at.x,y=p[3*i+1]=v[3*i+1]-at.y,z=p[3*i+2]=v[3*i+2]-at.z,d=x*x+y*y+z*z;here[i]=d<near*near?2:d<far*far?1:0}
    for(const[ix,base]of T)for(let k=0;k<ix.length;k+=3){
      const a=ix[k]+base,b=ix[k+1]+base,c=ix[k+2]+base,big=ix.length<1000;if(!(here[a]|here[b]|here[c]|big))continue;tri.push(a,b,c);if(big||!((here[a]|here[b]|here[c])&2))continue;
      const A=3*a,B=3*b,C=3*c,ux=p[B]-p[A],uy=p[B+1]-p[A+1],uz=p[B+2]-p[A+2],wx=p[C]-p[A],wy=p[C+1]-p[A+1],wz=p[C+2]-p[A+2],x=(uy*wz-uz*wy)/6,y=(uz*wx-ux*wz)/6,z=(ux*wy-uy*wx)/6;
      for(const q of[a,b,c])if(here[q]===2){const o=area.get(q);if(o){o[0]+=x;o[1]+=y;o[2]+=z}else area.set(q,[x,y,z])}
    }
    // points near the touch: place, the way they face, how much skin each stands for
    this.few=[];for(const[q,[x,y,z]]of area){const l=Math.hypot(x,y,z)||1e-9;this.few.push([p[3*q],p[3*q+1],p[3*q+2],x/l,y/l,z/l,l])}
    for(let i=0;i<extra.length;i+=6){const x=extra[i]-at.x,y=extra[i+1]-at.y,z=extra[i+2]-at.z;if(x*x+y*y+z*z<near*near)this.few.push([x,y,z,extra[i+3],extra[i+4],extra[i+5],.0004])}
    // only the points that are used
    const no=new Int32Array(n).fill(-1),used=[];this.tri=new Int32Array(tri.length);tri.forEach((q,i)=>{if(no[q]<0){no[q]=used.length;used.push(q)}this.tri[i]=no[q]});
    this.p=new Float32Array(3*used.length);used.forEach((q,i)=>{for(let e=0;e<3;e++)this.p[3*i+e]=p[3*q+e]});this.a=new Float32Array(used.length);this.b=new Float32Array(used.length);this.h=new Float32Array(used.length);
    this.W=near*1.2;this.floor=-at.y;this.sum=this.few.reduce((s,q)=>s+q[6],0)||1;
  }
  /** those of the points which are reached from the direction d: the triangles are laid flat along d on a fine grid, the highest counts. bent: how little a point may face d */
  seen(d,from=this.few,bent=.1){
    const G=36,W=this.W,k=G/(2*W),{p,a,b,h,tri}=this,z=new Float32Array(G*G).fill(-9),u=new V3().crossVectors(Math.abs(d.y)>.9?new V3(1,0,0):new V3(0,1,0),d).normalize(),v=new V3().crossVectors(d,u);
    for(let i=0,j=0;i<a.length;i++,j+=3){const x=p[j],y=p[j+1],q=p[j+2];a[i]=(x*u.x+y*u.y+q*u.z+W)*k-.5;b[i]=(x*v.x+y*v.y+q*v.z+W)*k-.5;h[i]=x*d.x+y*d.y+q*d.z}
    for(let i=0;i<tri.length;i+=3){
      const A=tri[i],B=tri[i+1],C=tri[i+2],xa=a[A],xb=a[B],xc=a[C];if(xa<0&&xb<0&&xc<0||xa>G&&xb>G&&xc>G)continue;const ya=b[A],yb=b[B],yc=b[C];if(ya<0&&yb<0&&yc<0||ya>G&&yb>G&&yc>G)continue;
      const x0=Math.max(0,Math.ceil(Math.min(xa,xb,xc))),x1=Math.min(G-1,Math.floor(Math.max(xa,xb,xc))),y0=Math.max(0,Math.ceil(Math.min(ya,yb,yc))),y1=Math.min(G-1,Math.floor(Math.max(ya,yb,yc))),D=(xb-xa)*(yc-ya)-(xc-xa)*(yb-ya);if(Math.abs(D)<1e-9)continue;
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const s=((x-xa)*(yc-ya)-(xc-xa)*(y-ya))/D,t=((xb-xa)*(y-ya)-(x-xa)*(yb-ya))/D;if(s<0||t<0||s+t>1)continue;const q=h[A]+s*(h[B]-h[A])+t*(h[C]-h[A]),c=y*G+x;if(q>z[c])z[c]=q}
    }
    return from.filter(q=>{
      if(q[3]*d.x+q[4]*d.y+q[5]*d.z<bent)return false;if(d.y<0&&q[1]+d.y*.6<this.floor)return false;
      const x=Math.round((q[0]*u.x+q[1]*u.y+q[2]*u.z+W)*k-.5),y=Math.round((q[0]*v.x+q[1]*v.y+q[2]*v.z+W)*k-.5);return x<0||y<0||x>=G||y>=G||q[0]*d.x+q[1]*d.y+q[2]*d.z>z[y*G+x]-.008;
    });
  }
  share(d){let s=0;for(const q of this.seen(d))s+=q[6];return s/this.sum}
}
/** the two sides to look at a touch from: where most of it is seen, rather level than from above; the second well away from the first. look: a side somebody has chosen, or null */
function pickSides(rounds,look){
  const low=Math.min(...rounds.map(r=>-r.floor)),up=low>.5?[8,28,-16]:[low<.15?12:8,30],all=[],n=Math.max(1,rounds.length),share=(az,el)=>{const d=toward(az,el);return rounds.reduce((s,r)=>s+r.share(d),0)/n};
  for(const el of up)for(let az=-180;az<180;az+=20)all.push({az,el,s:share(az,el)-.08*Math.abs(el-8)/20});
  const best=(f)=>all.reduce((a,b)=>f(b)>(a?f(a):-1e9)?b:a,null);let a=best(x=>x.s);
  if(look&&share(look.az,look.el)>.25*a.s)a=look;                               // a chosen side counts, unless nothing is to be seen from there
  const b=best(x=>{const far=Math.abs(apart(a.az,x.az));return far<70?-9:x.s-.12*(180-far)/110});
  return[{az:a.az,el:a.el},{az:b.az,el:b.el}];
}
/** the light for a camera at az, el: from the side and rather low, where most of what this camera sees near the touch is lit. [degrees beside the camera, degrees up] */
function pickLight(rounds,az,el){
  const D=toward(az,el),see=rounds.map(r=>r.seen(D));let best=[55,35],max=-1e9;
  for(const side of[58,-58,85,-85,38,-38])for(const up of[34,16]){
    const L=toward(az+side,up);let s=0;see.forEach((q,i)=>{let a=0,b=1e-9;for(const x of q)b+=x[6];for(const x of rounds[i].seen(L,q,.2))a+=x[6];s+=a/b});
    s=s/Math.max(1,rounds.length)-.16*Math.abs(Math.abs(side)-58)/20-.08*Math.abs(up-34)/18;if(s>max){max=s;best=[side,up]}
  }
  return best;
}

/** Soft darkening where two surfaces come close to each other (it falls on the light from all around, not on the lamp). For one panel: how far and how turned every dot is,
    then how much of its near surroundings each dot sees, then evened out over 4 x 4 dots. */
class Creases{
  constructor(){
    const target=(filter,o)=>new THREE.WebGLRenderTarget(8,8,{minFilter:filter,magFilter:filter,depthBuffer:false,generateMipmaps:false,...o});
    this.seen=target(THREE.NearestFilter,{depthBuffer:true,depthTexture:new THREE.DepthTexture(8,8)});this.raw=target(THREE.NearestFilter);this.even=target(THREE.LinearFilter);this.turned=new THREE.MeshNormalMaterial();
    const both={tD:{value:this.seen.depthTexture},panel:{value:new THREE.Vector2()},inv:{value:new THREE.Matrix4()}},vertexShader='void main(){gl_Position=vec4(position.xy,0.,1.);}',
      head='uniform highp sampler2D tD;uniform vec2 panel;uniform mat4 inv;vec3 at(vec2 c){float d=texelFetch(tD,ivec2(c),0).r;vec4 q=inv*vec4(c/panel*2.-1.,d*2.-1.,1.);return q.xyz/q.w;}\n';
    this.look=new THREE.ShaderMaterial({uniforms:{...both,tN:{value:this.seen.texture},reach:{value:.03},zoom:{value:1}},vertexShader,depthTest:false,depthWrite:false,fragmentShader:head+`uniform sampler2D tN;uniform float reach,zoom;
      void main(){vec2 c=gl_FragCoord.xy;gl_FragColor=vec4(1.);if(texelFetch(tD,ivec2(c),0).r>=1.)return;vec3 p=at(c),n=normalize(texelFetch(tN,ivec2(c),0).xyz*2.-1.);float r=min(reach*zoom*panel.y*.5/-p.z,panel.y*.2);if(r<1.)return;
      float turn=6.2832*fract(52.9829189*fract(dot(c,vec2(.06711056,.00583715)))),s=0.;for(int i=0;i<14;i++){float a=turn+float(i)*2.39996;vec2 o=floor(c+vec2(cos(a),sin(a))*(1.+r*sqrt((float(i)+.5)/14.)))+.5;if(o.x<0.||o.y<0.||o.x>panel.x||o.y>panel.y)continue;vec3 v=at(o)-p;float l=length(v);s+=max(0.,dot(n,v)/max(l,1e-5)-.16)*max(0.,1.-l*l/(reach*reach));}
      gl_FragColor=vec4(vec3(clamp(1.-s*.5,0.,1.)),1.);}`});
    this.blur=new THREE.ShaderMaterial({uniforms:{...both,tA:{value:this.raw.texture},reach:this.look.uniforms.reach},vertexShader,depthTest:false,depthWrite:false,fragmentShader:head+`uniform sampler2D tA;uniform float reach;
      void main(){vec2 c=gl_FragCoord.xy;float z=at(c).z,s=0.,k=0.;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){vec2 o=clamp(c+vec2(x,y),vec2(.5),panel-.5);float w=max(0.,1.-abs(at(o).z-z)/(reach*.5))+1e-4;s+=w*texelFetch(tA,ivec2(o),0).r;k+=w;}gl_FragColor=vec4(vec3(s/k),1.);}`});
    this.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.look);this.quad.frustumCulled=false;this.flat=new THREE.Scene().add(this.quad);this.eye=new THREE.Camera();
    const white=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);white.needsUpdate=true;this.white=white;this.use={tAO:{value:white},aoBox:{value:new THREE.Vector4()}};
  }
  /** lets a material take the darkening in */
  into(m){m.onBeforeCompile=s=>{Object.assign(s.uniforms,this.use);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D tAO;uniform vec4 aoBox;').replace('#include <aomap_fragment>','float open_=texture2D(tAO,(gl_FragCoord.xy-aoBox.xy)*aoBox.zw).r;reflectedLight.indirectDiffuse*=open_;reflectedLight.directDiffuse*=mix(1.,open_,.6);')};return m}
  size(w,h){if(w<=this.seen.width&&h<=this.seen.height)return;w=Math.max(w,this.seen.width);h=Math.max(h,this.seen.height);for(const t of[this.seen,this.raw,this.even])t.setSize(w,h)}
  off(){this.use.tAO.value=this.white;this.use.aoBox.value.set(0,0,0,0)}
  /** w, h: the panel in dots of its own; x, y, ratio: where it lies on the canvas */
  run(R,S,cam,w,h,x,y,ratio,dist){
    this.size(w,h);const u=this.look.uniforms,to=(t,scene,c)=>{t.viewport.set(0,0,w,h);t.scissor.set(0,0,w,h);t.scissorTest=true;R.setRenderTarget(t);R.render(scene,c)};
    u.panel.value.set(w,h);u.inv.value.copy(cam.projectionMatrixInverse);u.reach.value=clamp(dist*.05,.024,.12);u.zoom.value=cam.projectionMatrix.elements[5];
    R.shadowMap.autoUpdate=false;S.overrideMaterial=this.turned;to(this.seen,S,cam);S.overrideMaterial=null;this.quad.material=this.look;to(this.raw,this.flat,this.eye);this.quad.material=this.blur;to(this.even,this.flat,this.eye);R.setRenderTarget(null);R.shadowMap.autoUpdate=true;
    this.use.tAO.value=this.even.texture;this.use.aoBox.value.set(x*ratio,y*ratio,1/(ratio*this.even.width),1/(ratio*this.even.height));
  }
}

/** Floor, light and shadow; one of each for all panels. */
class Room{
  constructor(canvas,hold){
    const R=this.R=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:!!hold,powerPreference:'high-performance'});
    R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.88;R.setScissorTest(true);
    const S=this.S=new THREE.Scene(),BG=new THREE.Color(0xaeb3b7);S.background=BG;S.fog=new THREE.Fog(BG,12,34);S.add(new THREE.HemisphereLight(0xf7f8fa,0x8b8d90,1.4));
    const key=this.key=new THREE.DirectionalLight(0xffffff,2.4);key.castShadow=true;key.shadow.mapSize.set(2048,2048);S.add(key,key.target);
    const back=this.back=new THREE.DirectionalLight(0xffffff,.55);S.add(back,back.target);this.creases=new Creases();this.soft=true;
    const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#9a9ea1';g.fillRect(0,0,512,512);g.strokeStyle='#868a8d';g.lineWidth=4;g.strokeRect(0,0,512,512);
    const ft=new THREE.CanvasTexture(c);ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(80,80);ft.anisotropy=8;ft.colorSpace=THREE.SRGBColorSpace;
    const floor=new THREE.Mesh(new THREE.PlaneGeometry(80,80),this.creases.into(new THREE.MeshStandardMaterial({map:ft,roughness:.95})));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
    this.cam=new THREE.PerspectiveCamera(LENS,1,.02,80);
  }
  /** The light comes from L. The nearer the camera, the smaller the lit box and the finer the shadow: 1.3 m each way makes 1.3 mm a dot. */
  light(at,L,dist){
    const k=this.key,c=k.shadow.camera,r=clamp(dist*.9,1.3,4);k.target.position.copy(at);k.position.copy(at).addScaledVector(L,6);this.back.target.position.copy(at);this.back.position.set(at.x-4*L.x,at.y+4,at.z-4*L.z);
    c.left=c.bottom=-r;c.right=c.top=r;c.near=.5;c.far=13;c.updateProjectionMatrix();k.shadow.normalBias=r*.0016;k.shadow.bias=-.00008*Math.max(1,r/1.3);
  }
  /** one panel; x, y (from below), w, h in css pixels */
  draw(way,x,y,w,h,dist){
    const{R,S,cam,creases}=this,ratio=R.getPixelRatio();S.add(way.group);way.group.updateMatrixWorld(true);for(const P of way.people)P.skel.update();   // the bones must be up to date before the first pass
    if(this.soft){const k=Math.min(1,ratio);cam.layers.set(0);creases.run(R,S,cam,Math.round(w*k),Math.round(h*k),x,y,ratio/k,dist);if(k<1){const b=creases.use.aoBox.value;b.x=x*ratio;b.y=y*ratio}}else creases.off();
    cam.layers.enable(1);R.setViewport(x,y,w,h);R.setScissor(x,y,w,h);R.render(S,cam);S.remove(way.group);
  }
}

/** The stage: all ways beside each other. One camera angle and distance for all; each panel aims at its own people or its own touch. */
export class Stage{
  constructor(canvas){
    this.canvas=canvas;this.room=new Room(canvas);this.ways=[];this.cells=[];this.turn=0;this.dirty=true;this.t=-1;this.what=null;this.move=null;this.lamp=[42,46];this.lampEl=10;
    const rig=this.rig=new THREE.PerspectiveCamera(LENS,1,.02,80),c=this.ctl=new OrbitControls(rig,canvas);rig.position.set(1,1,4);
    Object.assign(c,{enableDamping:true,dampingFactor:.14,minDistance:.25,maxDistance:14});
    c.addEventListener('start',()=>{if(this.move)this.move.hands=true;this.touched=true});
    c.addEventListener('change',()=>{this.dirty=true});                         // the wheel moves the camera at once, outside frame()
    canvas.addEventListener('webglcontextrestored',()=>{this.dirty=true});
  }
  /** list: [{id,url}]; gives back those that came, or null when another movement was asked for meanwhile */
  async load(list,tell){
    const turn=++this.turn;if(!this.skin){this.skin=await(this.skinComes||=loadSkin(tell).catch(e=>{this.skinComes=null;throw e}));this.shapes||=new Shapes(this.skin,this.room.creases)}
    const got=await Promise.all(list.map(async w=>{try{return{...w,D:await readJson(w.url,tell)}}catch(e){console.warn(e.message);return{...w,D:null}}}));if(turn!==this.turn)return null;
    this.clear();for(const g of got)if(g.D)this.ways.push(Object.assign(new Way(g.D,this.skin,this.shapes),{id:g.id}));
    this.last=Math.max(0,...this.ways.map(w=>w.last));this.rate=this.ways[0]?.rate||60;this.measure();this.what=null;this.move=null;this.dirty=true;return got.filter(g=>g.D);
  }
  clear(){for(const w of this.ways)w.dispose();this.ways=[];this.sides=new Map()}
  /** the calm way of the middle of each group, what has to be in the picture around it (x, y, z, room to leave), and where the front is */
  measure(){
    let fx=0,fz=0;
    for(const w of this.ways){
      const S=new Float32Array(3*w.frames),nb=w.skin.nb,box=[];let some=0;while(some<w.last&&!w.mid(some))some++;for(let i=0;i<w.frames;i++){w.mid(Math.max(i,some),v0);S[3*i]=v0.x;S[3*i+1]=.88;S[3*i+2]=v0.z}w.paths.set('whole',w.calm(S,22));   // where nobody is there v0 stays as it was
      for(let i=0;i<w.frames;i+=6){
        const at=w.read(w.paths.get('whole'),i,v0),k=w.k;for(const P of w.people)if(i>=P.first&&i<=P.last)for(let b=0;b<nb;b++){const x=3*(i*nb+b);box.push(P.t[x]*k-at.x,P.t[x+1]*k-at.y,P.t[x+2]*k-at.z,.11)}
        w.pose(i);for(const o of w.things){o.g.updateMatrixWorld(true);for(const f of o.faces){m0.multiplyMatrices(o.g.matrixWorld,f.m);const g=f.geo.attributes.position;for(let q=0;q<g.count;q++){v1.fromBufferAttribute(g,q).applyMatrix4(m0).sub(at);if(Math.hypot(v1.x,v1.z)<1.7)box.push(v1.x,v1.y,v1.z,.04)}}}
      }
      w.box=new Float32Array(box);const i=w.last>>1,A=w.people[0],B=w.people[1];
      if(B){w.joint(A,'root',i,v0);w.joint(B,'root',i,v1);v1.sub(v0);fx+=-v1.z;fz+=v1.x}                                  // two people: look across them
      else if(A)for(const r of[0,i,w.last]){const f=w.facing(0,r)*RAD;fx+=Math.sin(f);fz+=Math.cos(f)}                      // one: from where he faces
    }
    this.front=Math.atan2(fx,fz)/RAD;
  }
  /** how the panels lie: cells [{x,y,w,h}] in css pixels from the top left corner of the canvas */
  fit(cells,ratio){this.cells=cells;const W=this.canvas.clientWidth,H=this.canvas.clientHeight;this.H=H;this.room.R.setPixelRatio(ratio);this.room.R.setSize(W,H,false);this.ctl.panSpeed=H/Math.max(1,cells[0]?.h||H);if(this.what==='whole'&&!this.touched)this.view(this.state().az,this.state().el,true);this.dirty=true}
  /** how fine the picture is: dots for each css pixel, and whether creases are darkened */
  fine(ratio,soft){this.room.R.setPixelRatio(ratio);this.room.soft=soft;this.dirty=true}
  /** how far away the camera must stand at az, el so that everybody is in the picture all the time */
  far(az,el){
    const d=toward(az,el),r=new V3(0,1,0).cross(d).normalize(),u=d.clone().cross(r),k=Math.tan(LENS*RAD/2);let far=2.2;
    this.ways.forEach((w,i)=>{const c=this.cells[i],B=w.box;if(!c)return;const a=k*c.w/c.h;for(let j=0;j<B.length;j+=4){const x=B[j],y=B[j+1],z=B[j+2],m=B[j+3];far=Math.max(far,x*d.x+y*d.y+z*d.z+Math.max((Math.abs(x*r.x+z*r.z)+m)/a,(Math.abs(x*u.x+y*u.y+z*u.z)+m)/k))}});
    return Math.min(far,10);
  }
  state(){const o=v1.copy(this.rig.position).sub(this.ctl.target),d=o.length();return{...angles(o),dist:d}}
  /** whole bodies, seen from az beside the front and el degrees up */
  view(az,el=10,quick){this.touched=false;this.go('whole',{az,el,dist:this.far(az,el),lamp:[42,46]},quick)}
  /** shows where the person of this name looks, in every panel; null: nobody */
  sight(name){for(const w of this.ways)w.sight(name==null?null:w.person(name));this.dirty=true}
  /** near a touch. key: name of the aim, path: way -> its points, time: the moment to choose the side for, in seconds, look: a good side or null, side: 0 or 1, round: how much around the spot counts, in metres,
      flank: {who, by} to look from the left and the right of a person instead, as he stands now.
      Two ways are enough to find a side; they stand for all. */
  near(key,{path,time,look,side=0,dist=.6,round=.075,flank},quick){
    for(const w of this.ways)if(!w.paths.has(key))w.paths.set(key,w.calm(path(w),7));
    let two=this.sides.get(key);
    if(flank&&!(two&&side)){const w=this.ways[0],f=w.facing(flank.who,time*this.rate,flank.by),az=this.state().az,L=[90,-90].map(a=>({az:f+a,el:flank.el??6,lamp:[side?-50:50,38]}));two=L.sort((a,b)=>Math.abs(apart(az,a.az))-Math.abs(apart(az,b.az)));this.sides.set(key,two)}
    if(!two){
      const t=time*this.rate,rounds=this.ways.slice(0,2).map(w=>new Around(w,t,w.read(w.paths.get(key),t,new V3()),round));two=pickSides(rounds,look&&(look[0]||look[1]||look[2])?angles(new V3(...look)):null);
      for(const s of two)s.lamp=pickLight(rounds,s.az,s.el);this.sides.set(key,two);this.dirty=true;
    }
    const a=Math.min(...this.cells.map(c=>c.w/c.h),9);this.touched=false;this.go(key,{...two[side],dist:dist*Math.max(1,.8/a)},quick);          // from a little further where the panels are narrow
  }
  go(what,to,quick){
    const now=this.state(),t=Math.max(0,this.t);for(const w of this.ways){w.off=w.off||new V3();if(this.what&&!quick)w.off.copy(this.aim(w,t));}
    this.what=what;for(const w of this.ways){if(quick||!w.seen)w.off.set(0,0,0);else w.off.sub(w.read(w.paths.get(what),t,v0));w.seen=true}
    const c=this.ctl;c.enableDamping=false;c.update();c.enableDamping=true;
    this.move={k:0,T:.55+Math.abs(apart(now.az,to.az))/360,from:{...now,pan:c.target.clone(),lamp:this.lamp},to};if(quick)this.step(9);this.dirty=true;
  }
  step(dt){
    const m=this.move;if(!m)return false;m.k=Math.min(1,m.k+dt/m.T);const e=ease(m.k),{from:a,to:b}=m;
    if(!m.hands){const p=this.ctl.target.copy(a.pan).multiplyScalar(1-e);this.rig.position.copy(toward(a.az+apart(a.az,b.az)*e,mix(a.el,b.el,e)).multiplyScalar(a.dist*Math.pow(b.dist/a.dist,e))).add(p)}
    this.lamp=[mix(a.lamp[0],b.lamp[0],e),mix(a.lamp[1],b.lamp[1],e)];this.lampEl=mix(a.el,b.el,e);this.left=1-e;if(m.k>=1){this.move=null;for(const w of this.ways)w.off.set(0,0,0)}return true;
  }
  /** what a panel aims at */
  aim(w,t){w.read(w.paths.get(this.what),t,w.at);if(this.move&&w.off)w.at.addScaledVector(w.off,this.left??1);return w.at}
  turnBy(az,el){const s=this.state(),p=this.ctl.target;if(this.move)this.move.hands=true;this.rig.position.copy(toward(s.az+az,clamp(s.el+el,-80,86)).multiplyScalar(s.dist)).add(p);this.touched=true;this.dirty=true}
  come(f){const p=this.ctl.target,s=this.state();if(this.move)this.move.hands=true;this.rig.position.sub(p).setLength(clamp(s.dist*f,.25,14)).add(p);this.touched=true;this.dirty=true}
  /** draws all panels at row t when anything has changed; gives back whether it did */
  frame(t,dt){
    if(!this.ways.length||!this.what||!this.cells.length)return false;
    let hot=this.step(dt)||this.dirty||t!==this.t,low=1e9;const{ctl,rig,room}=this,cam=room.cam;
    for(const w of this.ways)low=Math.min(low,this.aim(w,t).y);
    ctl.maxPolarAngle=Math.acos(clamp((.03-low-ctl.target.y)/Math.max(.1,rig.position.distanceTo(ctl.target)),-.96,1));                       // the camera stays above the floor
    if(ctl.update())hot=true;if(!hot)return false;
    const s=this.state(),L=toward(s.az+this.lamp[0],clamp(this.lamp[1]+(s.el-this.lampEl)*.6,6,78)),at=new V3();
    cam.fov=LENS;cam.near=clamp(s.dist*.05,.01,.1);cam.quaternion.copy(rig.quaternion);
    this.ways.forEach((w,i)=>{const c=this.cells[i];if(!c||c.w<2||c.h<2)return;w.pose(t);cam.aspect=c.w/c.h;cam.updateProjectionMatrix();cam.position.copy(w.at).add(rig.position);room.light(at.copy(w.at).add(ctl.target),L,s.dist);room.draw(w,c.x,this.H-c.y-c.h,c.w,c.h,s.dist)});
    this.t=t;this.dirty=false;return true;
  }
}

/** single pictures of single moments, for checking: used by prog/shoot5.js */
export async function pictures(canvas){
  const room=new Room(canvas,true),shapes=new Shapes(await loadSkin(),room.creases),ways=new Map();
  const way=async url=>{let w=ways.get(url);if(w)return w;w=new Way(await readJson(url),shapes.skin,shapes);if(ways.size>=3){const[k,o]=ways.entries().next().value;o.dispose();ways.delete(k)}ways.set(url,w);return w};
  return{async shot(url,j,W,H){
    const w=await way(url),t=clamp((+j.t||0)*w.rate,0,w.last),cam=room.cam,az=j.az??30,el=j.el??10,d=j.dist||(j.touch!=null||j.at?.6:4.6);let at;
    if(j.touch!=null){at=w.spot(j.touch,t);if(!at)throw new Error('no touch '+j.touch+' in '+url)}else at=j.at?new V3(...j.at):w.mid(t)||new V3(0,.88,0);
    const lamp=j.lamp||(d<1.6?pickLight([new Around(w,t,at)],az,el):[42,46]);room.R.setPixelRatio(1);room.R.setSize(W,H,false);
    cam.fov=j.lens||30;cam.aspect=W/H;cam.near=clamp(d*.05,.01,.1);cam.updateProjectionMatrix();cam.position.copy(at).addScaledVector(toward(az,el),d);cam.lookAt(at);
    room.light(at,toward(az+lamp[0],clamp(lamp[1]+(el-10)*.6*(d<1.6?0:1),6,78)),d);w.pose(t);room.soft=!j.plain;room.draw(w,0,0,W,H,d);return canvas.toDataURL('image/jpeg',.92);
  }};
}
