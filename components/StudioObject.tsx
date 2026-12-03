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
  gl_Position=vec4(p.x*2.72/uAspect,p.y*2.72,1.01005*w-.201005,w);
}`;
const fragment = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vPosition;
varying vec3 vColor;
// Analytic studio environment: broad softboxes, narrow edge strips and a dark floor.
// This is a procedural metallic shader, not a photograph or a ray-traced environment.
float softbox(vec3 r, vec3 direction, float tightness){
  return pow(max(dot(r,normalize(direction)),0.),tightness);
}
void main(){
  vec3 n=normalize(vNormal);
  vec3 v=normalize(vec3(0.,0.,4.8)-vPosition);
  vec3 r=reflect(-v,n);
  float ndv=max(dot(n,v),0.);
  float fresnel=pow(1.-ndv,5.);
  float upper=clamp(r.y*.5+.5,0.,1.);
  vec3 env=mix(vec3(.035,.045,.052),vec3(.35,.39,.42),upper);
  env+=vec3(1.0,.94,.82)*softbox(r,vec3(-.7,.9,.6),9.)*1.5;
  env+=vec3(.67,.82,1.)*softbox(r,vec3(.95,.1,.2),32.)*1.35;
  env+=vec3(1.,.68,.34)*softbox(r,vec3(.4,.8,-.7),17.)*.9;
  float strip=pow(max(0.,1.-abs(r.y-.28)*7.),5.)*smoothstep(-.5,.5,r.x);
  env+=vec3(1.,.92,.76)*strip*.65;
  float brushed=.985+.015*sin(vPosition.y*380.+vPosition.x*24.);
  float diffuse=max(dot(n,normalize(vec3(-.5,1.,.5))),0.);
  vec3 f0=clamp(vColor,vec3(.08),vec3(.92));
  vec3 metal=mix(f0,vec3(.95,.95,.92),fresnel);
  vec3 col=(env*metal*1.45+f0*(.045+diffuse*.11))*brushed;
  // Exposure and soft highlight roll-off before display gamma.
  col=col/(col+vec3(.74));
  col=pow(max(col,vec3(0.)),vec3(.4545));
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`;

type Vec3=[number,number,number];
function mesh(){
  const out:number[]=[];
  const emit=(p:Vec3,n:Vec3,c:Vec3,layer:number)=>out.push(...p,...n,...c,layer);
  const signed=(x:number)=>Math.sign(x)*Math.pow(Math.abs(x),.55);
  const rotate=(v:Vec3,a:number):Vec3=>[v[0]*Math.cos(a)+v[2]*Math.sin(a),v[1],-v[0]*Math.sin(a)+v[2]*Math.cos(a)];
  const colors:Vec3[]=[[.16,.20,.23],[.78,.46,.20],[.24,.29,.33],[.84,.56,.28],[.23,.28,.31]];
  for(let k=0;k<5;k++){
    const layer=k-2, angle=k*.19-.38, outer=1.14-k*.045, inner=outer-.205, half=.047, bevel=.023;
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
      return [rotate([x*rad,y+layer*.46,z*rad],angle),rotate([nx*rn,yn,nz*rn],angle)];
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
    return [[n[0]*.49,n[1]*.49,n[2]*.49],n];
  };
  for(let i=0;i<18;i++)for(let j=0;j<36;j++){
    const a=sphere(i,j),b=sphere(i+1,j),c=sphere(i+1,j+1),d=sphere(i,j+1);
    for(const [p,n] of [a,b,c,a,c,d])emit(p,n,[.91,.60,.28],0);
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
      let turnX=.32,turnY=.32,separation=.035,lastTime=0;
      let observer:IntersectionObserver|undefined,resize:ResizeObserver|undefined;
      const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;lastTime=0;};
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
      function draw(now:number){
        frame=0;if(!alive||!visible||!preference.matches)return;
        const r=el.getBoundingClientRect();if(!r.width||!r.height)return;
        const scale=Math.min(window.devicePixelRatio||1,1.5,800/Math.max(r.width,r.height));
        const w=Math.max(1,Math.round(r.width*scale)),h=Math.max(1,Math.round(r.height*scale));
        if(surface.width!==w||surface.height!==h){surface.width=w;surface.height=h;}
        const progress=Math.max(0,Math.min(1,-r.top/(r.height||1)));
        gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        const targetX=.62+px*.42+progress*.32,targetY=.36+py*.22,targetSpread=progress*.09;
        const dt=lastTime?Math.min(50,now-lastTime):16;
        lastTime=now;
        const ease=1-Math.exp(-dt/95);
        turnX+=(targetX-turnX)*ease;turnY+=(targetY-turnY)*ease;separation+=(targetSpread-separation)*ease;
        gl.uniform2f(turn,turnX,turnY);
        gl.uniform1f(aspect,w/h);gl.uniform1f(spread,separation);
        gl.drawArrays(gl.TRIANGLES,0,data.length/10);
        if(gl.getError()!==gl.NO_ERROR){alive=false;setReady(false);return;}
        if(!shown){shown=true;setReady(true);}
        if(Math.abs(targetX-turnX)+Math.abs(targetY-turnY)+Math.abs(targetSpread-separation)>.0015)schedule();else lastTime=0;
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
          <linearGradient id="sculpt-metal" x1="0" x2=".9" y1="0" y2="1"><stop stopColor="#4f6069"/><stop offset=".23" stopColor="#252e34"/><stop offset=".48" stopColor="#79868b"/><stop offset=".54" stopColor="#303a40"/><stop offset="1" stopColor="#11191f"/></linearGradient>
          <linearGradient id="sculpt-gold" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#e8c693"/><stop offset=".24" stopColor="#7e5834"/><stop offset=".5" stopColor="#b98a54"/><stop offset=".58" stopColor="#f0d5a5"/><stop offset="1" stopColor="#593d25"/></linearGradient>
          <radialGradient id="sculpt-core" cx=".34" cy=".21" r=".8"><stop stopColor="#fff4db"/><stop offset=".16" stopColor="#e5bd80"/><stop offset=".4" stopColor="#a9753c"/><stop offset=".7" stopColor="#4c3524"/><stop offset=".9" stopColor="#b78855"/><stop offset="1" stopColor="#3a2b21"/></radialGradient>
        </defs>
        <ellipse cx="240" cy="406" rx="132" ry="15" fill="#000" opacity=".3"/>
        {[0,1,2,3,4].map(i=><g key={i} transform={"translate(240 "+(339-i*65)+") scale("+(1-i*.035)+")"}>
          <path d="M-142 0Q-145-6-134-11L-12-60Q0-65 12-60L134-11Q145-6 142 0V8Q145 13 134 17L12 67Q0 72-12 67L-134 17Q-145 13-142 8Z" fill={i%2?"#62452b":"#202a30"} stroke="#9a9d97" strokeOpacity=".45"/>
          <path fillRule="evenodd" d="M-142 0Q-145-6-134-11L-12-60Q0-65 12-60L134-11Q145-6 142 0L12 54Q0 59-12 54Z M-113-1 0-48 113-1 0 45Z" fill={i%2?"url(#sculpt-gold)":"url(#sculpt-metal)"} stroke={i%2?"#e0bc88":"#899ba2"} strokeOpacity=".8" strokeWidth="1.2"/>
          <path d="M-132 5 0 60 132 5" fill="none" stroke={i%2?"#e8cba0":"#a8b5ba"} strokeOpacity=".65"/>
          {i===2&&<circle cy="-15" r="45" fill="url(#sculpt-core)"/>}
        </g>)}
      </svg>
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true"/>
    </div>
    <figcaption className="sr-only">A visual metaphor for assembling business logic, data, infrastructure and intelligence into a governed system.</figcaption>
  </figure>;
}
