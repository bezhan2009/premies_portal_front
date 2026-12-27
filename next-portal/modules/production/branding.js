import React from 'react';
import * as jsxRuntimeExports from 'react/jsx-runtime';
export function LogoImageComponent({ width: i = 180, height: u = 64 }) {
    return jsxRuntimeExports.jsx("svg", {
      className: "logo-image daily-logo",
      xmlns: "http://www.w3.org/2000/svg",
      width: i,
      height: u,
      viewBox: "0 0 180 64",
      role: "img",
      "aria-label": "ACTIV DAILY",
      style: {
        color: "var(--primary-color, #ff2525)",
        background: "transparent"
      },
      children: jsxRuntimeExports.jsx("text", {
        x: "17",
        y: "43",
        fill: "currentColor",
        fontFamily: "Montserrat, sans-serif",
        fontSize: "22",
        fontWeight: "700",
        children: "ACTIV DAILY"
      })
    });
  }
  var it=2*Math.PI,P=t=>Math.max(0,Math.min(1,t)),vt=t=>t*t*(3-2*t);function ot(t,n){let e=document.createElement("canvas");e.width=e.height=48;let a=e.getContext("2d"),s=a.createRadialGradient(24,24,0,24,24,24);return s.addColorStop(0,n),s.addColorStop(t?.09:.28,n+"ea"),s.addColorStop(t?.18:.55,n+"48"),s.addColorStop(1,n+"00"),a.fillStyle=s,a.fillRect(0,0,48,48),e}function wt(t){let n=1214,e=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;return Array.from({length:t},(a,s)=>{let h=e()-.5,m=e(),C=e(),x=Math.floor(e()*380)/380*it,O=.5+.5*Math.sin(33*x+5*Math.sin(13*x));return{u:h,v:m,depth:m*m,phase:it*e(),strand:s%5,dust:s%11===0,spread:(e()-.5)*(.055+.28*e()**4),size:1.4+e()*1.9+3*C**13+16*C**100,light:.24+e()*.51+.7*C**9,angle:x+.28*m,radius:s%8===0?.365+.005*e():.13+m*(.16+.068*O)}})}function st(t){let n=t.getContext("2d"),e=t.closest("[data-login-surface]");if(!n||!e)return;let a=matchMedia("(prefers-reduced-motion: reduce)"),s=new AbortController,h={signal:s.signal,passive:!0},m=document.documentElement,C=()=>m.classList.contains("dark")||m.dataset.theme==="dark",x,O,J;function K(){if(x===C())return;x=C();let i=x?"#ffffff":"#41557a";O=ot(!1,i),J=ot(!0,i)}K();let Q=new MutationObserver(()=>{K(),b()});Q.observe(m,{attributes:!0,attributeFilter:["class","data-theme"]});let G=[],r=0,c=0,L=!1,q=0,U=0,y=0,H=0,T=0,z=0,R=0,X=0,g=null,d=null,M=null;function b(){!q&&L&&!document.hidden&&r&&c&&(q=requestAnimationFrame(at))}function at(i){if(q=0,!L||document.hidden||!r||!c||!n)return;let f=i-U;if(!a.matches&&f<(d||M||g?15:31))return b();let l=Math.min(.05,f/1e3);U=i,a.matches||(y+=l);let u=1-Math.exp(-l*9);z+=(H-z)*u,R+=(T-R)*u;let ct=d&&i-d.time>420;X+=((ct?1:0)-X)*(1-Math.exp(-l*5));let I=vt(X),_=M?P((i-M.time)/970):1;_===1&&(M=null);let $=Math.min(r,c),tt=Math.min(100,Math.max(56,$*.4)),et=y*.14;n.clearRect(0,0,r,c),n.globalCompositeOperation=x?"lighter":"source-over";for(let o of G){let S=o.u*1.3+z*(.06+.1*o.depth)+.018*Math.sin(y*.38+o.phase),dt=.048*Math.sin(S*9+y*.64+o.strand*.58)+.03*Math.sin(S*15-y*.48+o.strand*.93),v=(.5+S)*r,w=c*(o.dust?o.v+.05*Math.sin(y+o.phase):.29+1.22*S*S+.46*o.depth+dt+o.spread+R*(.1+o.v*.17)),A=o.light*(o.dust?.36:1-.83*o.v);if(I>.001&&!o.dust){let p=$*o.radius;v+=(r*(.5+z*.08)+p*Math.cos(o.angle+et)-v)*I,w+=(c*(.5+R*.08)+p*Math.sin(o.angle+et)-w)*I,A+=(o.light*.8-A)*I}if(g){let p=v-g.x,E=w-g.y,k=P(1-(p*p+E*E)/(tt*tt))**2;v+=p*k*.82,w+=E*k*.82,A*=1+1.8*k}if(M){let p=v-M.x,E=w-M.y,k=Math.sqrt(p*p+E*E)||1,j=Math.max(0,1-Math.abs(k-r*_*.95)/44)**2*(1-_);v+=23*j*p/k,w+=23*j*E/k,A+=j}if(v<-12||v>r+12||w<-12||w>c+12)continue;let B=o.size*(1-.24*I);n.globalAlpha=P(A*(.83+.17*Math.sin(y*1.3+o.phase))),n.drawImage(o.size>7?J:O,v-B/2,w-B/2,B,B)}a.matches||b()}function V(i){if(!i.isPrimary||a.matches||!L||!r||!c)return;let f=t.getBoundingClientRect(),l=i.clientX-f.left,u=i.clientY-f.top;H=P(l/r)-.5,T=P(u/c)-.5,g=l>=0&&l<=r&&u>=0&&u<=c?{x:l,y:u}:null,i.type==="pointerdown"&&i.button===0&&g&&(d={...g,id:i.pointerId,time:performance.now()},M=d),d&&Math.hypot(l-d.x,u-d.y)>16&&(d=null)}function Y(){g=d=M=null,z=R=H=T=X=0}function N(i){i.isPrimary&&(d?.id===i.pointerId&&(d=null),(i.type!=="pointerup"||i.pointerType!=="mouse")&&(g=null,H=T=0))}e.addEventListener("pointermove",V,h),e.addEventListener("pointerdown",V,h),e.addEventListener("pointerleave",N,h),window.addEventListener("pointerup",N,h),window.addEventListener("pointercancel",N,h),window.addEventListener("blur",Y,h),a.addEventListener("change",()=>{Y(),b()},h),document.addEventListener("visibilitychange",()=>{document.hidden?Y():b()},h);let W=new IntersectionObserver(([i])=>{L=i.isIntersecting,L||Y(),b()}),Z=new ResizeObserver(([i])=>{if({width:r,height:c}=i.contentRect,!r||!c)return;let f=Math.min(2,window.devicePixelRatio||1);t.width=Math.round(r*f),t.height=Math.round(c*f),n.setTransform(f,0,0,f,0,0);let l=(navigator.hardwareConcurrency||4)<=4,u=r<700?2300:l?4e3:9e3;G.length!==u&&(G=wt(u)),b()});return W.observe(t),Z.observe(t),()=>{s.abort(),Q.disconnect(),W.disconnect(),Z.disconnect(),cancelAnimationFrame(q)}}export function LoginStars(){let t=React.useRef(null);return React.useEffect(()=>t.current?st(t.current):void 0,[]),React.createElement("div",{className:"login-stars","aria-hidden":"true"},React.createElement("canvas",{ref:t}))}

