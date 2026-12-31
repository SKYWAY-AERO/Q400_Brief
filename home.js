/* Front page of Q400 Brief: the aircraft, the routes and a runway made of light, from night into daylight.
   The light engine comes from the owner's own Q400 Systems Pro website. Developed by Samson T. */
(function(){
var $=function(s){return document.querySelector(s)},calm=matchMedia('(prefers-reduced-motion: reduce)').matches,body=document.body,sky=$('.sky'),stick=$('.stick'),scenes=[].slice.call(document.querySelectorAll('.scene')),pad=$('.dawn .pad'),day=$('.day'),belt=$('.belt'),line=$('.line ol'),steps=[].slice.call(line.children),words=[],down=$('.down'),dead=false;
var cl=function(v,a,b){return v<a?a:v>b?b:v},sm=function(v){v=cl(v,0,1);return v*v*(3-2*v)};
var q=$('.say2 p');q.textContent.trim().split(/\s+/).forEach(function(w,i){if(!i)q.textContent='';var s=document.createElement('span');s.textContent=w;q.append(s,' ');words.push(s)});
var at=0,H=innerHeight,W=innerWidth,last=0,wideDay=matchMedia('(min-width:761px)'),M={},cur=scrollY,vel=0,dirty=true,end=$('.end'),dawn=$('.dawn'),lis=[].slice.call(belt.children),touch=navigator.maxTouchPoints>0;
/* the bar of the browser comes and goes on a phone or tablet: the page keeps one height, so nothing jumps */
function stableH(){var h=innerHeight;if(touch){var a=Math.max(screen.width,screen.height),b=Math.min(screen.width,screen.height),s=innerWidth>innerHeight?b:a;h=Math.max(h,Math.min(h+96,s-(innerWidth>=700?44:50)))}return Math.round(h)}
function setH(){H=stableH();W=innerWidth;document.documentElement.style.setProperty('--H',H+'px')}
var hw=0,hb=0;function resized(){var land=innerWidth>innerHeight;if(innerWidth!==W||land!==hb||!touch||innerHeight>H+4){hb=land;setH();measure()}document.documentElement.style.setProperty('--gap0',Math.max(0,H-innerHeight)+'px');dirty=true}
function box(e){var t=0,x=e;while(x){t+=x.offsetTop;x=x.offsetParent}return{t:t,h:e.offsetHeight}}
function measure(){if(dead)return;tab=-2;M={sky:box(sky),dawn:box(dawn),pad:box(pad),q:box(q),day:box(day),line:box(line),end:box(end),beltW:belt.scrollWidth};M.tabs=tabs.map(function(a){return box(a._s)});M.li=lis.map(function(l){return{x:l.offsetLeft,w:l.offsetWidth}});dirty=true}
var was={};function put(e,k,v){var id=e._i||(e._i=++uid),n=id+k;if(was[n]===v)return;was[n]=v;if(k==='o')e.style.opacity=v;else if(k==='t')e.style.transform=v;else if(k==='v')e.style.visibility=v;else e.style.setProperty(k,v)}
var uid=0,tab=-2,hd=$('header'),mb=$('.mb'),tabs=[].slice.call(document.querySelectorAll('nav a'));tabs.forEach(function(a){a._s=$(a.getAttribute('href'))});
var sheet=$('#sheet'),dir=0,ly=0,idx=[].slice.call(document.querySelectorAll('.idx button')),ix=$('.idx');function menu(o,b){sheet.classList.toggle('on',o);body.classList.toggle('open',o);dirty=true;mb.setAttribute('aria-label',o?'Close the menu':'Menu');mb.setAttribute('aria-expanded',o);document.documentElement.classList.toggle('locked',o);if(o)sheet.querySelector('a').focus({preventScroll:true});else if(b)mb.focus({preventScroll:true})}
mb.onclick=function(){var o=!sheet.classList.contains('on');menu(o,!o)};sheet.addEventListener('click',function(e){if(e.target===sheet)menu(false,1);else if(e.target.closest('a,[data-in]'))menu(false)});document.addEventListener('keydown',function(e){if(!sheet.classList.contains('on'))return;if(e.key==='Escape')menu(false,1);if(e.key==='Tab'){var l=[mb].concat([].slice.call(sheet.querySelectorAll('a,button'))),a=l[0],z=l[l.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
idx.forEach(function(b,i){b.onclick=function(){scrollTo({top:M.sky.t+(M.sky.h-H)*i/3,behavior:calm?'auto':'smooth'})}});
var bub=$('.bub'),mainEl=$('#main'),nv=$('nav');function bubble(i){if(i<0){bub.style.opacity=0;return}var a=tabs[i];if(!a.offsetWidth)return;bub.style.width=a.offsetWidth+'px';bub.style.transform='translateX('+a.offsetLeft+'px)';bub.style.opacity=1}
function barNow(){}
function lay(y){at=cl((y-M.sky.t)/(M.sky.h-H),0,1)*3;
 scenes.forEach(function(e,i){var d=at-i,o=i===3?sm((d+.32)/.24):sm(1-(Math.abs(d)-.14)/.24);if(!i&&d<0)o=1;put(e,'o',o.toFixed(3));put(e,'v',o<.01?'hidden':'visible');if(i<3&&!calm){put(e,'--y',(-d*110).toFixed(1)+'px');put(e,'--s',(1-Math.min(.12,Math.abs(d)*.16)).toFixed(4))}});put(ix,'--at',at.toFixed(3));idx.forEach(function(b,i){b.classList.toggle('on',Math.round(at)===i)});put(down,'o',cl(1-at*5,0,.8).toFixed(2));
 var k=sm((H*1.05-(M.pad.t-y))/(H*.98));put(pad,'--tilt',calm?'0deg':(38*(1-k)).toFixed(2)+'deg');put(pad,'--grow',calm?1:(.8+.2*k).toFixed(4));
 var n=cl((H*.86-(M.q.t-y))/(H*.42+M.q.h*.4),0,1)*words.length;words.forEach(function(w,i){put(w,'o',(.16+.84*cl(n-i,0,1)).toFixed(2))});
 var dt=y-M.day.t;if(wideDay.matches&&dt>-H&&dt<M.day.h){var f=cl(dt/(M.day.h-H),0,1);f=f+Math.sin(f*Math.PI*2*(lis.length-1))*-.018;var bx=-f*Math.max(0,M.beltW-W);put(belt,'t','translate3d('+bx.toFixed(1)+'px,0,0)');put(day,'--fly',cl(f,0,1).toFixed(4));
  lis.forEach(function(l,i){var c=(M.li[i].x+M.li[i].w*.5+bx-W/2)/W,a=cl(c,-1.2,1.2);l._p=l._p||l.firstChild;l._w=l._w||l.lastChild;if(!calm){put(l._p,'t','perspective(1400px) rotateY('+(-a*26).toFixed(2)+'deg) scale('+(1.02-Math.min(.16,Math.abs(a)*.2)).toFixed(4)+')');put(l._w,'t','translate3d('+(a*70).toFixed(1)+'px,0,0)')}put(l._w,'o',(1-cl(Math.abs(a)*1.5-.62,0,.85)).toFixed(2))})}
 else if(!wideDay.matches&&was.day!==0){was.day=0;belt.style.transform='';lis.forEach(function(l){l.firstChild.style.transform=l.lastChild.style.transform='';l.lastChild.style.opacity=''})}
 var m=cl((H*.8-(M.line.t-y))/(H*.42),0,1);put(line,'--done',m.toFixed(4));steps.forEach(function(s,i){s.classList.toggle('on',m>=i/3+.02)});
 var now=-1;M.tabs.forEach(function(b,i){if(y+H*.4>=b.t)now=i});if(y+H*.6>M.end.t)now=-1;put(hd,'--p',cl(y/Math.max(1,mainEl.offsetTop+M.end.t+M.end.h-H),0,1).toFixed(4));if(now!==tab){tab=now;bubble(now);tabs.forEach(function(a,i){if(i===now)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
 var mid=y+46;body.classList.toggle('dark',body.classList.contains('open')||mid<M.dawn.t+M.dawn.h-H*.32||mid>M.end.t)}
addEventListener('resize',resized);new ResizeObserver(function(){measure()}).observe(document.getElementById('main'));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
/* parts of the page rise softly when they come into view, one after the other */
(function(){var L=[].slice.call(document.querySelectorAll('.wbox>*,.dist>*,.kit2 .top>*,.bento article,.line h2,.line li,.dv>*,.ask h2,.ask details,.end h2,.end .acts'));if(calm||!('IntersectionObserver' in window))return;L.forEach(function(e){e.classList.add('rise');var n=[].indexOf.call(e.parentNode.children,e);e.style.setProperty('--d',Math.min(n,5)*80+'ms')});var io=new IntersectionObserver(function(q){q.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);setTimeout(function(){x.target.classList.remove('rise','in')},1700)}})},{rootMargin:'0px 0px -8% 0px'});L.forEach(function(e){io.observe(e)})})();
/* wind on a runway: only geometry, worked out here on the page */
(function(){var rw=$('#wR'),wd=$('#wD'),ws=$('#wS'),sv=$('.rose'),live=$('#wOut');function two(n){return (n<10?'0':'')+n}
 var c={r:+rw.value*10,d:+wd.value,s:+ws.value},run=0,flow=$('#flow'),fo=0,vis=true;
 function near(a,b,k){return a+(((b-a)%360+540)%360-180)*k}
 function paint(){var a=(c.d-c.r)*Math.PI/180,h=c.s*Math.cos(a),x=c.s*Math.sin(a);$('#rwy').setAttribute('transform','rotate('+c.r.toFixed(2)+' 200 200)');$('#win').setAttribute('transform','rotate('+c.d.toFixed(2)+' 200 200)');flow.setAttribute('transform','rotate('+c.d.toFixed(2)+' 200 200)');}
 function step(t){run=0;if(dead)return;var dt=Math.min(.05,(t-(step.l||t))/1000);step.l=t;var k=calm?1:1-Math.exp(-dt*11),r=+rw.value*10,d=+wd.value,s=+ws.value;c.r=near(c.r,r,k);c.d=near(c.d,d,k);c.s+=(s-c.s)*k;fo+=c.s*dt*5;flow.style.strokeDashoffset=(-fo%120).toFixed(1);paint();if(vis&&!calm)go()}
 function go(){if(!run)run=requestAnimationFrame(step)}
 new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis){step.l=0;go()}}).observe(sv);
 function put(){var r=+rw.value,d=+wd.value,s=+ws.value,a=(d-r*10)*Math.PI/180,h=s*Math.cos(a),x=s*Math.sin(a),o=r>18?r-18:r+18;$('#wRt').textContent=two(r);$('#wDt').textContent=('00'+(d||360)).slice(-3)+'\u00b0';$('#wSt').textContent=s+' kt';$('#rn1').textContent=two(r);$('#rn2').textContent=two(o);$('#win').style.opacity=s?1:.25;flow.style.opacity=Math.min(.75,s/30);
  $('#hw').textContent=Math.round(Math.abs(h));$('#hwl').textContent=Math.round(h)>=0?'Headwind':'Tailwind';$('#hwb').classList.toggle('tail',Math.round(h)<0);$('#xw').textContent=Math.round(Math.abs(x));$('#xwl').textContent=Math.round(x)?'Crosswind from the '+(x>0?'right':'left'):'Crosswind';go()}
 [rw,wd,ws].forEach(function(i){i.addEventListener('input',put)});var on=0;function turn(e){var b=sv.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;if(x*x+y*y<300)return;wd.value=(Math.round((Math.atan2(x,-y)*180/Math.PI+360)/10)*10)%360;put()}
 sv.addEventListener('pointerdown',function(e){on=1;try{sv.setPointerCapture(e.pointerId)}catch(q){}turn(e)});sv.addEventListener('pointermove',function(e){if(on)turn(e)});['pointerup','pointercancel'].forEach(function(n){sv.addEventListener(n,function(){on=0})});put()})();
/* direct distance between two places of the network */
(function(){var a=$('#pA'),b=$('#pB'),o=$('#pN');if(!a)return;fetch('places.json?v=1').then(function(r){return r.json()}).then(function(L){[a,b].forEach(function(s,i){L.forEach(function(p,k){var t=document.createElement('option');t.value=k;t.textContent=p[1]+' ('+p[0]+')';if(p[0]===(i?'JIM':'ADD'))t.selected=true;s.appendChild(t)})});
 function put(){var p=L[a.value],q=L[b.value],k=Math.PI/180,c=Math.sin(p[2]*k)*Math.sin(q[2]*k)+Math.cos(p[2]*k)*Math.cos(q[2]*k)*Math.cos((p[3]-q[3])*k);o.textContent=Math.round(Math.acos(Math.min(1,Math.max(-1,c)))*3440.065).toLocaleString('en')}
 a.onchange=b.onchange=put;$('#pX').onclick=function(){var t=a.value;a.value=b.value;b.value=t;put()};put();$('.dist').hidden=false}).catch(function(){})})();
/* light points */
var g,cv,P,U,n=0,ok=false,seen=true,seenEnd=false,host=null,Q=Math.min(devicePixelRatio||1,2),slow=0,slowN=0,rnd=null,ptr=[9,9],ptrTo=[9,9],shapes=[],wide=1,T0=performance.now(),Pq;
var VS='attribute vec3 a,an,b,bn;attribute vec3 h;uniform mat3 ra,rb;uniform vec4 oa,ob;uniform float t,tm,px,asp,arc,sp,ma,mb,go;uniform vec3 hub;uniform vec2 ptr;varying vec4 c;'+
'void main(){float k=clamp(t*1.7-h.x*.7,0.,1.);k=k*k*(3.-2.*k);vec3 A=ra*a*oa.w+oa.xyz,B=rb*b*ob.w+ob.xyz,p=mix(A,B,k);float u=sin(3.14159*k);vec3 d=normalize(h-.5+.0001);'+
'float w=tm*.35+h.y*6.28;p+=d*u*(.35+h.z*1.15)+vec3(sin(w+p.y*3.),cos(w*.9+p.x*3.),sin(w*1.1))*u*.16;p+=d*.0035*sin(tm*1.4+h.z*50.);p=mix(p,(h-.5)*vec3(7.,4.6,4.),sp);'+
'float z=3.5-p.z;vec2 s=p.xy*3.1/z;vec2 q=s-ptr;float r=length(q);s+=q/(r+.001)*smoothstep(.34,0.,r)*.10*(1.-sp);gl_Position=vec4(s.x/asp,s.y,0.,1.);'+
'vec3 N=normalize(mix(ra*an,rb*bn,k)+.0001);float f=mix(smoothstep(-.12,.35,N.z),.75,max(u,sp));float e=mix(f,1.,arc*k);'+
'float L=max(dot(N,normalize(vec3(-.7,.45,.5))),0.),R=max(dot(N,normalize(vec3(.85,-.15,.45))),0.),W=max(dot(N,normalize(vec3(.1,.9,.55))),0.);'+
'vec3 C=vec3(.10,.38,1.)*(.35+1.1*L)+vec3(1.,.62,.18)*pow(R,1.3)*1.25+vec3(.75,.87,1.)*pow(W,2.)*1.0;vec3 G=mix(vec3(.22,.5,1.),h.z>.62?vec3(1.,.72,.32):vec3(.9,.95,1.),step(.45,h.y));C=mix(C,G,max(u*.75,max(sp,arc*k)));'+
'float pa=0.;float gA=ma*(1.-k)+mb*k;vec3 G0=mix(a,b,step(.5,k));if(gA>0.){float dd=distance(normalize(G0),hub);float up=smoothstep(.872,.888,length(G0));float ph=fract(dd*1.5-tm*.38+h.x*.03);pa=up*exp(-pow((ph-.5)*9.,2.))*gA;e*=mix(1.,.42+.75*pa,up);C+=vec3(1.,.8,.45)*pa*.55;}float gB=go*(mb>0.?0.:1.);if(go>0.){float ap=step(.46,G0.z)*step(abs(G0.x),.026);float rp=exp(-pow((fract(G0.z*.9+tm*1.15)-.5)*7.,2.));pa=max(pa,ap*rp*go);C+=vec3(1.,.95,.8)*ap*rp*go*1.4;}gl_PointSize=(1.+pa*.45)*px*(.75+h.z*1.5)*mix(1.,1.5,sp*h.y)*3.5/z;c=vec4(C,e*mix(.92,.55,sp)*smoothstep(.2,1.,z));}';
var FS='precision mediump float;varying vec4 c;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.18,d)*c.a;gl_FragColor=vec4(c.rgb*a,a*.6);}';
var VQ='attribute vec2 v;varying vec2 u;void main(){u=v;gl_Position=vec4(v,0.,1.);}';
/* the horizon: a thin bright rim, blue air above it, warm where the sun is coming up */
var FQ='precision highp float;varying vec2 u;uniform float asp,k,tm,top,rad;void main(){vec2 p=vec2(u.x*asp,u.y);float d=length(p-vec2(0.,top-rad))-rad;vec3 base=vec3(.004,.027,.086)+vec3(.012,.06,.2)*(1.-k)*exp(-length(p-vec2(asp*.35,.05))*1.3);float gr0=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);if(k<.002){gl_FragColor=vec4(base+(gr0-.5)/160.,1.);return;}float s=exp(-p.x*p.x*(1.6/(asp*asp)*3.));float o=max(d,0.),i=max(-d,0.);vec3 c=vec3(.004,.027,.086);'+
'c+=vec3(.05,.28,.95)*exp(-o*3.4)*(.2+.8*s)*(1.-.72*s*s)*step(0.,d)*k;c+=mix(vec3(.35,.7,1.),vec3(1.,.74,.36),s*s)*exp(-o*13.)*(.15+.95*s)*step(0.,d)*k;c+=vec3(1.,.42,.08)*exp(-o*5.)*s*s*s*1.5*step(0.,d)*k;c+=mix(vec3(.8,.9,1.),vec3(1.,.9,.72),s)*exp(-abs(d)*(80.-46.*s))*(.18+1.1*s*s)*k;'+
'c+=(vec3(.02,.16,.62)*exp(-i*2.6)+vec3(1.,.4,.08)*exp(-i*5.)*s*s*.75)*step(d,0.)*k;c+=vec3(.012,.06,.2)*(1.-k)*exp(-length(p-vec2(asp*.35,.05))*1.3);float gr=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(gr-.5)/160.,1.);}';
function prog(v,f){var p=g.createProgram();[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]].forEach(function(x){var s=g.createShader(x[0]);g.shaderSource(s,x[1]);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(s));g.attachShader(p,s)});g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw new Error('link');var U={},i,k=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(i=0;i<k;i++){var m=g.getActiveUniform(p,i).name;U[m]=g.getUniformLocation(p,m)}return{p:p,u:U}}
function buf(d){var b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);return b}
function open_(u){var v=new DataView(u.buffer,u.byteOffset),k=u.length/9,o=new Float32Array(k*6);for(var i=0;i<k;i++){for(var j=0;j<3;j++){o[i*6+j]=v.getInt16(i*9+j*2,true)/32767;o[i*6+3+j]=v.getInt8(i*9+6+j)/127}}return o}
/* where each shape stands: turn, tilt, size, left/right, up/down. Wide screens / upright screens */
var POSE=[{y:-1.0,x:.2,s:1.4,w:[.58,-.03],u:[0,.4],us:.84,sway:.24},{y:-.78,x:.12,s:1.12,w:[-.86,-.02],u:[0,.42],us:.72,sway:.34},{y:0,x:.3,s:1.45,w:[.62,-.2],u:[0,.36],us:.95,sway:.05}];
function mat(y,x,z){var a=Math.cos(y),b=Math.sin(y),c=Math.cos(x),d=Math.sin(x),e=Math.cos(z),f=Math.sin(z);/* column order: Rx*Ry*Rz */
 var Y=[[a,0,b],[0,1,0],[-b,0,a]],X=[[1,0,0],[0,c,-d],[0,d,c]],Z=[[e,-f,0],[f,e,0],[0,0,1]];function M(A,B){return A.map(function(r){return[0,1,2].map(function(j){return r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j]})})}var m=M(X,M(Y,Z));return[m[0][0],m[1][0],m[2][0],m[0][1],m[1][1],m[2][1],m[0][2],m[1][2],m[2][2]]}
var I3=[1,0,0,0,1,0,0,0,1],RAD=1.9,TOP=-.2;
function size(){if(!host)return;var w=host.clientWidth,hh=host.clientHeight,W2=Math.round(w*Q),H2=Math.round(hh*Q);if(!w||!hh)return;if(cv.width!==W2||cv.height!==H2){cv.width=W2;cv.height=H2}wide=w/hh;g.viewport(0,0,cv.width,cv.height);if(size.w!==wide){size.w=wide;TOP=wide>1?-.12:-.02;RAD=wide>1?1.45*wide:2.1;arc()}}
var arcBuf;function arc(){if(!rnd){rnd=new Float32Array(n*3);for(var q=0;q<n*3;q++)rnd[q]=Math.random()}var o=new Float32Array(n*6),i;for(i=0;i<n;i++){var f=rnd[i*3]+rnd[i*3+1]-1,th=f*Math.min(1.3,wide*1.15/RAD),q=Math.pow(rnd[i*3+2],3)*.22,r=RAD+q,x=Math.sin(th)*r,y=Math.cos(th)*r-RAD+TOP;o[i*6]=x*3.5/3.1;o[i*6+1]=y*3.5/3.1;o[i*6+2]=0;o[i*6+5]=1}if(arcBuf){g.bindBuffer(g.ARRAY_BUFFER,arcBuf);g.bufferData(g.ARRAY_BUFFER,o,g.STATIC_DRAW)}else arcBuf=buf(o);shapes[3]=arcBuf}
/* one light engine for two places: the sky at the top and the flight at the end */
function moveTo(h){if(host===h)return;host=h;h.insertBefore(cv,h.firstChild);h.classList.add('gl');size()}
function bind(b,l,m){g.bindBuffer(g.ARRAY_BUFFER,b);var x=g.getAttribLocation(P.p,l),y=g.getAttribLocation(P.p,m);g.enableVertexAttribArray(x);g.vertexAttribPointer(x,3,g.FLOAT,false,24,0);g.enableVertexAttribArray(y);g.vertexAttribPointer(y,3,g.FLOAT,false,24,12)}
function pose(i,tm,d){if(i===3)return{m:I3,o:[0,0,0,1]};var p=POSE[i],port=wide<1,s=port?p.us*Math.min(1,wide/.5):p.s*Math.min(1,wide/1.45),o=port?p.u:p.w,m=calm?0:tm;d=calm?0:cl(d,-1,1);
 /* the camera keeps moving a little while you scroll: the aircraft banks away, the world turns, the runway comes closer */
 var y=[.75,.9,.12][i]*d,r=[-.38,0,0][i]*d,z=[.34,.16,.55][i]*Math.max(0,d),t=[0,.1,-.1][i]*d;
 return{m:mat(p.y+y+Math.sin(m*.22)*(p.sway||0),p.x+t+Math.sin(m*.31)*.04,(p.roll?-m*.5:0)+r+(i?0:Math.sin(m*.4)*.035)),o:[port?o[0]:o[0]*wide/1.6,o[1]+(i?0:Math.sin(m*.55)*.018),z,s]}}
var hbuf,start=0,show=0;
function dots(a,b,A,B,u){U=P.u;bind(shapes[a],'a','an');bind(shapes[b],'b','bn');g.bindBuffer(g.ARRAY_BUFFER,hbuf);var h=g.getAttribLocation(P.p,'h');g.enableVertexAttribArray(h);g.vertexAttribPointer(h,3,g.FLOAT,false,0,0);
 g.uniformMatrix3fv(U.ra,false,A.m);g.uniformMatrix3fv(U.rb,false,B.m);g.uniform4fv(U.oa,A.o);g.uniform4fv(U.ob,B.o);g.uniform1f(U.t,u.t);g.uniform1f(U.tm,calm?0:u.tm);g.uniform1f(U.px,cv.height/900*(wide<1?1.9:2.35));g.uniform1f(U.asp,wide);g.uniform1f(U.arc,b===3?1:0);g.uniform1f(U.ma,a===1?1:0);g.uniform1f(U.mb,b===1?1:0);g.uniform1f(U.go,calm?0:a===2?1:0);g.uniform3f(U.hub,.6153,.156,.7727);g.uniform2fv(U.ptr,ptr);g.uniform1f(U.sp,u.sp);g.drawArrays(g.POINTS,0,n);g.uniform1f(U.sp,1);g.uniform1f(U.ma,0);g.uniform1f(U.mb,0);g.uniform1f(U.go,0);g.uniform1f(U.t,0);g.drawArrays(g.POINTS,0,900)}
function back(k,top){g.disable(g.BLEND);g.useProgram(Pq.p);for(var j=0;j<6;j++)g.disableVertexAttribArray(j);g.bindBuffer(g.ARRAY_BUFFER,Pq.b);var v=g.getAttribLocation(Pq.p,'v');g.enableVertexAttribArray(v);g.vertexAttribPointer(v,2,g.FLOAT,false,0,0);g.uniform1f(Pq.u.asp,wide);g.uniform1f(Pq.u.k,k);g.uniform1f(Pq.u.top,top);g.uniform1f(Pq.u.rad,RAD);g.drawArrays(g.TRIANGLES,0,3);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(P.p);for(j=0;j<6;j++)g.disableVertexAttribArray(j)}
function frame(ts){if(dead)return;requestAnimationFrame(frame);var real=(ts-last)/1000||0,dt=Math.min(.05,real);last=ts;
 /* one soft scroll value drives everything */
 var y=scrollY,d=y-cur;if(calm||Math.abs(d)>H*2.5||Math.abs(d)<.3)cur=y;else cur+=d*(1-Math.exp(-dt*(touch?13:10)));if(y!==barY){barY=y;barNow()}if(cur!==laid||dirty){laid=cur;dirty=false;lay(cur)}
 if(!ok||document.hidden)return;var top=y<M.sky.t+M.sky.h,bot=y+H>M.end.t;if(!top&&!bot){start2=0;return}
 /* a slower device gets a little less detail in place of stops and jumps */
 if(real>0&&real<.2){slow+=real;if(++slowN>=50){if(slow/slowN>.024&&Q>1&&ts-start>4000){Q=Math.max(1,Q-.35);size()}slow=slowN=0}}
 var tm=(ts-T0)/1000;if(!start)start=ts;ptr[0]+=(ptrTo[0]-ptr[0])*.12;ptr[1]+=(ptrTo[1]-ptr[1])*.12;
 if(top){moveTo(stick);var intro=calm?1:sm((ts-start)/2600);show=at;var i=Math.min(2,Math.floor(show)),f=show-i;back(sm((show-2.45)/.5),TOP);dots(i,i+1,pose(i,tm,f),pose(i+1,tm,f-1),{t:cl((f-.2)/.6,0,1),tm:tm,sp:1-intro});return}
 /* the last picture: climb out over the sunrise */
 moveTo(end);var e=cl((cur+H-M.end.t)/(H*1.05),0,1),p=sm(e),port=wide<1,s=(port?.44:.74);back(sm((e-.05)/.5),-.66);
 var fly={m:mat(-1.25+.18*p+Math.sin(tm*.25)*.05,.1-.2*p,.02+Math.sin(tm*.4)*.03),o:[wide*(port?.2:.62)*(1-1.12*p)+(port?0:.05),(port?-.52:-.36)+(port?.2:.26)*p+Math.sin(tm*.6)*.012,0,s]};dots(0,0,fly,fly,{t:0,tm:tm,sp:0})}
var start2=0,laid=-1,barY=-1;
function go(bin){if(dead)return;try{cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');g=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!g)throw new Error('no 3D');
 P=prog(VS,FS);Pq=prog(VQ,FQ);Pq.b=buf(new Float32Array([-1,-1,3,-1,-1,3]));var one=bin.length/3;[0,1,2].forEach(function(i){var o=open_(bin.subarray(i*one,(i+1)*one));n=o.length/6;shapes[i]=buf(o)});var h=new Float32Array(n*3);for(var i=0;i<n*3;i++)h[i]=Math.random();hbuf=buf(h);
 cv.style.opacity=0;cv.style.transition='opacity .9s';moveTo(stick);new ResizeObserver(function(){size()}).observe(stick);new ResizeObserver(function(){size()}).observe(end);requestAnimationFrame(function(){requestAnimationFrame(function(){cv.style.opacity=1})});cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ok=false;stick.classList.remove('gl')});
 stick.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;ptrTo=[(e.clientX/stick.clientWidth*2-1)*wide,1-e.clientY/stick.clientHeight*2]});stick.addEventListener('pointerleave',function(){ptrTo=[9,9]});ok=true;stick.classList.add('gl')}catch(e){console.warn(e)}
}
fetch('shapes.bin?v=2').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){go(new Uint8Array(b))}).catch(function(){});
hb=innerWidth>innerHeight;setH();resized();measure();requestAnimationFrame(frame);
window.Q4STOP=function(){dead=true;try{var e=g&&g.getExtension('WEBGL_lose_context');if(e)e.loseContext()}catch(x){}};window.Q4HOME=function(){return{ok:ok,at:at,show:show}};
})();
