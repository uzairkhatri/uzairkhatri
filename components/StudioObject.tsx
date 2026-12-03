"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./StudioObject.module.css";

const vertex = `
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec3 aColor;
attribute float aLayer;
uniform vec2 uTurn;
uniform float uAspect;
uniform float uSpread;
varying vec3 vNormal;
varying vec3 vPosition;
varying vec3 vColor;
vec3 rotate(vec3 p) {
  float c=cos(uTurn.x),s=sin(uTurn.x);
  p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
  c=cos(uTurn.y);s=sin(uTurn.y);
  return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);
}
void main(){
  vec3 p=aPosition; p.y+=aLayer*uSpread;
  p=rotate(p);
  vPosition=p;vNormal=rotate(aNormal);vColor=aColor;
  float w=4.8-p.z;
  gl_Position=vec4(p.x*3.15/uAspect,p.y*3.15,1.01005*w-.201005,w);
}`;
const fragment = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vPosition;
varying vec3 vColor;
void main(){
  vec3 n=normalize(vNormal);
  vec3 v=normalize(vec3(0.,0.,4.8)-vPosition);
  vec3 l=normalize(vec3(-.7,1.,.8));
  vec3 l2=normalize(vec3(.9,.35,-.45));
  float diffuse=max(dot(n,l),0.);
  float fill=max(dot(n,l2),0.);
  float spec=pow(max(dot(n,normalize(l+v)),0.),42.);
  float rim=pow(1.-max(dot(n,v),0.),3.);
  vec3 refl=reflect(-v,n);
  float band=pow(max(0.,1.-abs(refl.y-.55)*1.9),7.);
  float stripe=pow(max(0.,1.-abs(refl.x+.4)*2.5),5.);
  vec3 col=vColor*(.32+.72*diffuse+.28*fill);
  col+=vec3(1.,.86,.63)*(spec*.72+band*.24+rim*.15);
  col+=vec3(.55,.73,.82)*stripe*.18;
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`;

type Vec3=[number,number,number];
function mesh(){
  const out:number[]=[];
  const emit=(p:Vec3,n:Vec3,c:Vec3,layer:number)=>out.push(...p,...n,...c,layer);
  const signed=(x:number)=>Math.sign(x)*Math.pow(Math.abs(x),.55);
  const rotate=(v:Vec3,a:number):Vec3=>[v[0]*Math.cos(a)+v[2]*Math.sin(a),v[1],-v[0]*Math.sin(a)+v[2]*Math.cos(a)];
  const colors:Vec3[]=[[.29,.34,.37],[.58,.40,.20],[.36,.43,.46],[.77,.56,.29],[.50,.55,.55]];
  for(let k=0;k<5;k++){
    const layer=k-2, angle=k*.155-.3, outer=1.13-k*.047, inner=outer-.34, half=.075, bevel=.035;
    const rings=[
      [inner+bevel,half,0,1],[outer-bevel,half,0,1],
      [outer,half-bevel,1,.65],[outer,-half+bevel,1,-.65],
      [outer-bevel,-half,0,-1],[inner+bevel,-half,0,-1],
      [inner,-half+bevel,-1,-.65],[inner,half-bevel,-1,.65],
    ];
    const point=(j:number,q:number):[Vec3,Vec3]=>{
      const theta=j*Math.PI*2/72, x=signed(Math.cos(theta)),z=signed(Math.sin(theta));
      const [rad,y,rn,yn]=rings[q];
      const nx=Math.sign(x)*Math.pow(Math.abs(x),2.6),nz=Math.sign(z)*Math.pow(Math.abs(z),2.6);
      return [rotate([x*rad,y+layer*.38,z*rad],angle),rotate([nx*rn,yn,nz*rn],angle)];
    };
    for(let j=0;j<72;j++)for(let q=0;q<rings.length;q++){
      const a=point(j,q),b=point(j+1,q),c=point(j+1,(q+1)%rings.length),d=point(j,(q+1)%rings.length);
      for(const [p,n] of [a,b,c,a,c,d])emit(p,n,colors[k],layer);
    }
  }
  // A small polished central core, lit by the same studio shader.
  const sphere=(i:number,j:number):[Vec3,Vec3]=>{
    const p=i*Math.PI/18,t=j*Math.PI*2/36;
    const n:Vec3=[Math.sin(p)*Math.cos(t),Math.cos(p),Math.sin(p)*Math.sin(t)];
    return [[n[0]*.39,n[1]*.39,n[2]*.39],n];
  };
  for(let i=0;i<18;i++)for(let j=0;j<36;j++){
    const a=sphere(i,j),b=sphere(i+1,j),c=sphere(i+1,j+1),d=sphere(i,j+1);
    for(const [p,n] of [a,b,c,a,c,d])emit(p,n,[.78,.54,.25],0);
  }
  return new Float32Array(out);
}

export default function StudioObject(){
  const host=useRef<HTMLDivElement>(null);
  const canvas=useRef<HTMLCanvasElement>(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const root=host.current, target=canvas.current;
    if(!root||!target)return;
    const el=root, surface=target;
    const preference=window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    if(!preference.matches)return;
    let dispose:undefined|(()=>void);
    try{
      const context=surface.getContext("webgl",{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:"low-power"});
      if(!context)return;
      const gl=context;
      const shaders:WebGLShader[]=[];
      const compile=(type:number,source:string)=>{
        const sh=gl.createShader(type);
        if(!sh)throw Error("Shader unavailable");
        shaders.push(sh);gl.shaderSource(sh,source);gl.compileShader(sh);
        if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error("Shader compile failed");
        return sh;
      };
      const program=gl.createProgram(),buffer=gl.createBuffer();
      if(!program||!buffer)return;
      let frame=0,visible=true,alive=true,shown=false,px=0,py=0;
      let observer:IntersectionObserver|undefined,resize:ResizeObserver|undefined;
      const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;};
      const lost=(e:Event)=>{e.preventDefault();alive=false;stop();setReady(false);};
      const pointer=(e:PointerEvent)=>{if(e.pointerType!=="mouse")return;const r=el.getBoundingClientRect();if(!r.width||!r.height)return;px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5;schedule();};
      const leave=()=>{px=0;py=0;schedule();};
      const change=()=>{if(!preference.matches){visible=false;stop();setReady(false);shown=false;}else{visible=true;schedule();}};
      const schedule=()=>{if(alive&&visible&&preference.matches&&!frame)frame=requestAnimationFrame(draw);};
      dispose=()=>{
        alive=false;stop();observer?.disconnect();resize?.disconnect();
        el.removeEventListener("pointermove",pointer);el.removeEventListener("pointerleave",leave);
        window.removeEventListener("scroll",schedule);preference.removeEventListener("change",change);
        surface.removeEventListener("webglcontextlost",lost);
        gl.deleteBuffer(buffer);gl.deleteProgram(program);shaders.forEach(s=>gl.deleteShader(s));
      };
      gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));
      gl.linkProgram(program);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error("Program link failed");
      gl.useProgram(program);
      const data=mesh();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
      for(const [name,size,offset] of [["aPosition",3,0],["aNormal",3,3],["aColor",3,6],["aLayer",1,9]] as const){
        const loc=gl.getAttribLocation(program,name);if(loc<0)throw Error("Attribute unavailable");
        gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,40,offset*4);
      }
      const turn=gl.getUniformLocation(program,"uTurn"),aspect=gl.getUniformLocation(program,"uAspect"),spread=gl.getUniformLocation(program,"uSpread");
      gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
      function draw(){
        frame=0;if(!alive||!visible||!preference.matches)return;
        const r=el.getBoundingClientRect();if(!r.width||!r.height)return;
        const scale=Math.min(window.devicePixelRatio||1,1.5,800/Math.max(r.width,r.height));
        const w=Math.max(1,Math.round(r.width*scale)),h=Math.max(1,Math.round(r.height*scale));
        if(surface.width!==w||surface.height!==h){surface.width=w;surface.height=h;}
        const progress=Math.max(0,Math.min(1,-r.top/(r.height||1)));
        gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.uniform2f(turn,.52+px*.52+progress*.32,.56+py*.28);
        gl.uniform1f(aspect,w/h);gl.uniform1f(spread,progress*.16);
        gl.drawArrays(gl.TRIANGLES,0,data.length/10);
        if(gl.getError()!==gl.NO_ERROR){alive=false;setReady(false);return;}
        if(!shown){shown=true;setReady(true);}
      }
      surface.addEventListener("webglcontextlost",lost);
      el.addEventListener("pointermove",pointer,{passive:true});el.addEventListener("pointerleave",leave,{passive:true});
      window.addEventListener("scroll",schedule,{passive:true});preference.addEventListener("change",change);
      observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false;if(visible)schedule();else stop();});
      observer.observe(el);resize=new ResizeObserver(schedule);resize.observe(el);schedule();
    }catch{dispose?.();setReady(false);}
    return()=>dispose?.();
  },[]);
  return <figure className={styles.figure} aria-label="Sculpture of layered metal architecture surrounding an intelligence core">
    <div ref={host} className={styles.stage} data-studio-renderer={ready?"webgl":"fallback"}>
      <svg className={styles.fallback} viewBox="0 0 480 440" aria-hidden="true">
        <defs>
          <linearGradient id="sculpt-metal" x1="0" x2=".9" y1="0" y2="1"><stop stopColor="#b6c0c4"/><stop offset=".42" stopColor="#536168"/><stop offset="1" stopColor="#20282b"/></linearGradient>
          <linearGradient id="sculpt-gold" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f3d29a"/><stop offset=".45" stopColor="#a87940"/><stop offset="1" stopColor="#422e1b"/></linearGradient>
          <radialGradient id="sculpt-core" cx=".35" cy=".25" r=".8"><stop stopColor="#ffedc4"/><stop offset=".4" stopColor="#d4a464"/><stop offset="1" stopColor="#594023"/></radialGradient>
        </defs>
        <ellipse cx="240" cy="397" rx="145" ry="23" fill="#000" opacity=".24"/>
        {[0,1,2,3,4].map(i=><g key={i} transform={"translate(240 "+(326-i*57)+")"}>
          {i===2&&<circle cy="-4" r="42" fill="url(#sculpt-core)"/>}
          <path d="M-142 0Q-146-7-134-13L-12-66Q0-72 12-66L134-13Q146-7 142 0V12Q145 17 134 22L12 75Q0 81-12 75L-134 22Q-145 17-142 12Z" fill={i%2?"#604529":"#303c40"} stroke="#a7a9a0" strokeOpacity=".35"/>
          <path fillRule="evenodd" d="M-142 0Q-146-7-134-13L-12-66Q0-72 12-66L134-13Q146-7 142 0L12 57Q0 63-12 57Z M-87-1 0-41 87-1 0 39Z" fill={i%2?"url(#sculpt-gold)":"url(#sculpt-metal)"} stroke={i%2?"#dfbd88":"#b4c0c3"} strokeOpacity=".75"/>
        </g>)}
      </svg>
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true"/>
    </div>
    <figcaption className="sr-only">A visual metaphor for assembling business logic, data, infrastructure and intelligence into a governed system.</figcaption>
  </figure>;
}
