/* Detail Baaz hero: 3D story animation. Loaded lazily by main.js (desktop, WebGL, no reduced motion). */

(function(){
var stage=document.getElementById("hero"),cv=document.getElementById("hero-canvas");
function fail(){stage.classList.remove("has3d")}
if(!window.THREE){fail("The 3D animation could not load.");return}
var renderer;try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){fail("This device cannot show the 3D animation.");return}
stage.classList.add("has3d");renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
var V=THREE.Vector3,scene=new THREE.Scene();scene.background=new THREE.Color(0);scene.fog=new THREE.Fog(0,11,22);
var cam=new THREE.PerspectiveCamera(32,16/9,.1,60);
var clamp=function(v,a,b){return Math.min(b,Math.max(a,v))},seg=function(t,a,b){return clamp((t-a)/(b-a),0,1)},ease=function(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2};

/* studio reflections: dark room with white and golden light strips */
var ec=document.createElement("canvas");ec.width=1024;ec.height=512;var g=ec.getContext("2d");
g.fillStyle="#040404";g.fillRect(0,0,1024,512);
var gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,"#1a1a1a");gr.addColorStop(.55,"#050505");gr.addColorStop(1,"#0b0b0b");g.fillStyle=gr;g.fillRect(0,0,1024,512);
g.fillStyle="#fff";[[80,50,320,46],[560,70,300,34],[300,150,140,16],[820,140,160,18]].forEach(function(r){g.fillRect(r[0],r[1],r[2],r[3])});
g.fillRect(470,20,14,300);g.fillRect(960,30,12,260);
g.fillStyle="#ffc400";g.fillRect(150,190,260,20);g.fillRect(650,200,220,16);g.fillRect(40,60,10,240);
var et=new THREE.CanvasTexture(ec);et.mapping=THREE.EquirectangularReflectionMapping;et.encoding=THREE.sRGBEncoding;
scene.environment=new THREE.PMREMGenerator(renderer).fromEquirectangular(et).texture;
scene.add(new THREE.AmbientLight(0xffffff,.18));
var key=new THREE.DirectionalLight(0xffffff,.9);key.position.set(-4,7,5);scene.add(key);
var rim=new THREE.DirectionalLight(0xffc400,.8);rim.position.set(5,3,-6);scene.add(rim);
var sweep=new THREE.PointLight(0xffe08a,0,6,2);sweep.position.set(3,1.7,1.9);scene.add(sweep);
var cabin=new THREE.PointLight(0xfff1d6,0,3.2,2);cabin.position.set(.15,1.35,.1);scene.add(cabin);

/* floor */
var fl=new THREE.Mesh(new THREE.CircleGeometry(9,64),new THREE.MeshStandardMaterial({color:0x050505,metalness:.7,roughness:.32}));fl.rotation.x=-Math.PI/2;scene.add(fl);
var ring=new THREE.Mesh(new THREE.RingGeometry(3.75,3.8,96),new THREE.MeshBasicMaterial({color:0xffc400}));ring.rotation.x=-Math.PI/2;ring.position.y=.01;scene.add(ring);

/* body paint: dusty until the cleaning edge (world X) passes */
var U={uEdge:{value:9}};
function patch(m){m.onBeforeCompile=function(s){s.uniforms.uEdge=U.uEdge;
 s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vWP;").replace("#include <begin_vertex>","#include <begin_vertex>\nvWP=(modelMatrix*vec4(transformed,1.0)).xyz;");
 s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vWP;\nuniform float uEdge;")
 .replace("void main() {","void main() {\nfloat dirt=1.0-smoothstep(uEdge-0.12,uEdge+0.12,vWP.x);dirt*=0.7+0.3*fract(sin(dot(floor(vWP.xz*60.0),vec2(12.9898,78.233)))*43758.5453);")
 .replace("#include <color_fragment>","#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(0.30,0.26,0.20),vec3(0.17,0.12,0.07),1.0-smoothstep(0.4,0.8,vWP.y)),dirt*0.9);")
 .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,0.92,dirt);")
 .replace("#include <metalnessmap_fragment>","#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,0.05,dirt);")}}
var paint=new THREE.MeshPhysicalMaterial({color:0x080808,metalness:.92,roughness:.06,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.4});patch(paint);
var glass=new THREE.MeshPhysicalMaterial({color:0x0a0a0a,metalness:.2,roughness:.04,transparent:true,opacity:.3,envMapIntensity:1.5,depthWrite:false});
var dark=new THREE.MeshStandardMaterial({color:0x0b0b0b,roughness:.7,metalness:.2});
var yel=new THREE.MeshStandardMaterial({color:0xffc400,roughness:.4,emissive:0x553f00});
var car=new THREE.Group();scene.add(car);
function ext(sh,depth,bev){var o=new THREE.ExtrudeGeometry(sh,{depth:depth,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:4,curveSegments:18});o.translate(0,0,-depth/2);return o}
var s1=new THREE.Shape();s1.moveTo(-2.3,.35);s1.lineTo(-2.3,.78);s1.quadraticCurveTo(-2.3,.98,-2,1);s1.lineTo(1.3,1);s1.lineTo(2,.9);s1.quadraticCurveTo(2.3,.86,2.3,.62);s1.lineTo(2.3,.35);s1.closePath();
car.add(new THREE.Mesh(ext(s1,1.7,.08),paint));
var s2=new THREE.Shape();s2.moveTo(1,.98);s2.bezierCurveTo(.85,1.25,.6,1.38,.35,1.4);s2.lineTo(-.7,1.41);s2.bezierCurveTo(-1.2,1.3,-1.45,1.12,-1.55,.98);s2.closePath();
car.add(new THREE.Mesh(ext(s2,1.5,.03),glass));
var roof=new THREE.Mesh(new THREE.BoxGeometry(1.1,.05,1.52),paint);roof.position.set(-.18,1.43,0);car.add(roof);
[[1.45,.9],[1.45,-.9],[-1.45,.9],[-1.45,-.9]].forEach(function(p){var w=new THREE.Group();
 var t=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.24,28),dark);var r=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.26,20),new THREE.MeshStandardMaterial({color:0xbdbdbd,metalness:.95,roughness:.25}));var c=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.28,12),yel);
 [t,r,c].forEach(function(m){m.rotation.x=Math.PI/2;w.add(m)});w.position.set(p[0],.34,p[1]);car.add(w)});
[[2.3,.72,.6],[2.3,.72,-.6]].forEach(function(p){var l=new THREE.Mesh(new THREE.BoxGeometry(.08,.1,.34),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:1.4}));l.position.set(p[0]+.05,p[1],p[2]);car.add(l)});
[[-2.34,.82,.62],[-2.34,.82,-.62]].forEach(function(p){var l=new THREE.Mesh(new THREE.BoxGeometry(.06,.08,.3),new THREE.MeshStandardMaterial({color:0xff1a1a,emissive:0xff1a1a,emissiveIntensity:1.2}));l.position.set(p[0],p[1],p[2]);car.add(l)});
[.95,-.95].forEach(function(z){var s=new THREE.Mesh(new THREE.BoxGeometry(4.3,.025,.02),new THREE.MeshBasicMaterial({color:0xffc400}));s.position.set(0,.42,z);car.add(s)});
var grille=new THREE.Mesh(new THREE.BoxGeometry(.05,.16,.8),dark);grille.position.set(2.36,.55,0);car.add(grille);
/* cabin: seats, dashboard, wheel */
var dashMat=new THREE.MeshStandardMaterial({color:0x4a4338,roughness:.95});
var dash=new THREE.Mesh(new THREE.BoxGeometry(.34,.16,1.3),dashMat);dash.position.set(.85,1.02,0);car.add(dash);
var accent=new THREE.Mesh(new THREE.BoxGeometry(.012,.014,1.25),new THREE.MeshBasicMaterial({color:0xffc400}));accent.position.set(.683,1.04,0);car.add(accent);
[.38,-.38].forEach(function(z){var s=new THREE.Mesh(new THREE.BoxGeometry(.5,.16,.46),dark);s.position.set(.1,.92,z);car.add(s);var b=new THREE.Mesh(new THREE.BoxGeometry(.12,.5,.46),dark);b.position.set(-.2,1.15,z);car.add(b)});
var wheel=new THREE.Mesh(new THREE.TorusGeometry(.15,.02,8,20),dark);wheel.position.set(.5,1.08,.38);wheel.rotation.y=Math.PI/2;wheel.rotation.x=.4;car.add(wheel);
/* door (near side), hinged at the front edge */
var doorPivot=new THREE.Group();doorPivot.position.set(.65,.72,.95);car.add(doorPivot);
var door=new THREE.Mesh(new THREE.BoxGeometry(1.05,.56,.05),paint);door.position.x=-.525;doorPivot.add(door);
var recess=new THREE.Mesh(new THREE.PlaneGeometry(1.05,.56),new THREE.MeshBasicMaterial({color:0x040404}));recess.position.set(.125,.72,.935);car.add(recess);

/* door inner panel and dashboard details */
var inMat=new THREE.MeshStandardMaterial({color:0x4a4338,roughness:.95}),metal=new THREE.MeshStandardMaterial({color:0x888888,metalness:.8,roughness:.4});
function dpart(g,m,x,y,z){var o=new THREE.Mesh(g,m);o.position.set(x,y,z);doorPivot.add(o);return o}
var inner=dpart(new THREE.PlaneGeometry(1,.5),inMat,-.525,0,-.03);inner.rotation.y=Math.PI;
dpart(new THREE.BoxGeometry(.5,.06,.09),inMat,-.6,-.03,-.07);dpart(new THREE.BoxGeometry(.16,.03,.04),metal,-.2,.14,-.05);
[-.7,-.8,-.9].forEach(function(x){dpart(new THREE.BoxGeometry(.05,.03,.02),dark,x,.09,-.05)});dpart(new THREE.BoxGeometry(.3,.1,.07),dark,-.5,-.2,-.06);
[.3,-.1,-.45].forEach(function(z){var v=new THREE.Mesh(new THREE.BoxGeometry(.03,.05,.16),dark);v.position.set(.8,1.11,z);car.add(v)});
var gauge=new THREE.Mesh(new THREE.BoxGeometry(.04,.12,.32),dark);gauge.position.set(.66,1.1,.38);car.add(gauge);
/* soap foam and water droplets */
var N=220,foam=new THREE.InstancedMesh(new THREE.SphereGeometry(.08,8,6),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9}),N),fp=[],dm=new THREE.Object3D();
for(var i=0;i<N;i++){var k=i%10,p,sd=0;
 if(k<3)p=[1.15+Math.random()*1.1,.93+Math.random()*.03,(Math.random()-.5)*1.45];
 else if(k<4)p=[-.7+Math.random()*1,1.46,(Math.random()-.5)*1.3];
 else if(k<5)p=[-2.15+Math.random()*.6,1.02,(Math.random()-.5)*1.45];
 else{p=[-1.9+Math.random()*4,.5+Math.random()*.45,(Math.random()<.5?-1:1)*.97];sd=1}
 fp.push({x:p[0],y:p[1],z:p[2],s:.8+Math.random()*.9,side:sd})}
scene.add(foam);
var DN=45,drops=new THREE.InstancedMesh(new THREE.SphereGeometry(.02,6,5),new THREE.MeshStandardMaterial({color:0xcfe8ff,roughness:.05,transparent:true,opacity:.75}),DN),dp=[];
for(var j=0;j<DN;j++)dp.push({x:-1.9+Math.random()*3.9,y:.5+Math.random()*.45,z:(j%2?-1:1)*.985,o:Math.random()*.3});
scene.add(drops);

/* people */
var UPV=new V(0,1,0),tmp=new V();
function limb(m,a,b){tmp.subVectors(b,a);var L=tmp.length();m.position.copy(a).addScaledVector(tmp,.5);m.scale.y=L;m.quaternion.setFromUnitVectors(UPV,tmp.normalize())}
function Person(){
 var o={group:new THREE.Group()},skin=new THREE.MeshStandardMaterial({color:0xb98a5e,roughness:.8}),blk=new THREE.MeshStandardMaterial({color:0x0b0b0b,roughness:.6});
 function cyl(r,h,m,y,x){var c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),m);c.position.set(x||0,y,0);return c}
 o.legs=[-.1,.1].map(function(x){var p=new THREE.Group();p.position.set(x,.92,0);var l=cyl(.085,.9,blk,-.45);p.add(l);var s=new THREE.Mesh(new THREE.BoxGeometry(.13,.07,.26),yel);s.position.set(0,-.9,.05);p.add(s);o.group.add(p);return p});
 o.up=new THREE.Group();o.up.position.y=.92;o.group.add(o.up);
 o.up.add(cyl(.19,.6,blk,.32));o.up.add(cyl(.2,.035,yel,.42));
 var head=new THREE.Mesh(new THREE.SphereGeometry(.11,14,10),skin);head.position.set(0,.76,.01);o.up.add(head);
 var cap=new THREE.Mesh(new THREE.SphereGeometry(.118,14,8,0,Math.PI*2,0,Math.PI/2),blk);cap.position.set(0,.79,.01);o.up.add(cap);
 var br=new THREE.Mesh(new THREE.BoxGeometry(.17,.012,.11),yel);br.position.set(0,.8,.13);o.up.add(br);
 o.sh=[-.2,.2].map(function(x){var s=new THREE.Object3D();s.position.set(x,.58,0);o.up.add(s);return s});
 o.arms=[0,1].map(function(){var a={u:new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1,10),blk),f:new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,1,10),blk),h:new THREE.Mesh(new THREE.SphereGeometry(.052,10,8),skin)};scene.add(a.u,a.f,a.h);return a});
 scene.add(o.group);return o}
var S=new V(),E=new V(),Tg=new V(),pole=new V(),dr=new V();
function reach(o,i,target,side){o.sh[i].getWorldPosition(S);Tg.copy(target);dr.subVectors(Tg,S);var d=clamp(dr.length(),.1,.9),L=.46;dr.normalize();
 var h=Math.sqrt(Math.max(L*L-d*d/4,0));pole.set(side*.6,-1,0);pole.addScaledVector(dr,-pole.dot(dr)).normalize();
 E.copy(S).addScaledVector(dr,d/2).addScaledVector(pole,h);var a=o.arms[i];Tg.copy(S).addScaledVector(dr,d);limb(a.u,S,E);limb(a.f,E,Tg);a.h.position.copy(Tg)}
var p1=new Person(),p2=new Person();
var bottle=new THREE.Group();bottle.add(new THREE.Mesh(new THREE.CylinderGeometry(.04,.045,.2,10),new THREE.MeshStandardMaterial({color:0xdddddd,roughness:.4})));var bn=new THREE.Mesh(new THREE.BoxGeometry(.08,.04,.04),yel);bn.position.set(0,.12,.03);bottle.add(bn);
var cloth1=new THREE.Mesh(new THREE.BoxGeometry(.11,.03,.09),yel),cloth2=cloth1.clone(),brush=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.17,8),new THREE.MeshStandardMaterial({color:0x222222}));
scene.add(bottle,cloth1,cloth2,brush);
var rv=new V(),A1=new V(),A2=new V(),B1=new V(),B2=new V(),B3=new V();
function rest(o,i,ry,out){o.sh[i].getWorldPosition(out);out.y-=.58;out.x+=Math.sin(ry)*.1;out.z+=Math.cos(ry)*.1;return out}
function show(o,v){o.group.visible=v;o.arms.forEach(function(a){a.u.visible=a.f.visible=a.h.visible=v})}
function pose(o,x,z,ry,lean,walk,t){o.group.position.set(x,0,z);o.group.rotation.y=ry;o.up.rotation.x=lean+Math.sin(t*1.6)*.015;o.up.position.y=.92+Math.sin(t*7)*.012*walk;
 o.legs[0].rotation.x=Math.sin(t*7)*.5*walk;o.legs[1].rotation.x=-Math.sin(t*7)*.5*walk;o.group.updateMatrixWorld(true)}
var T_END=18.4;
function orb(th){var r=cam.aspect<1.1?12:8;return[Math.cos(th)*r,2,Math.sin(th)*r]}
var CK=[[0,[7,1.8,6],[0,.8,0]],[2.6,[4.6,1.5,4.2],[.5,.85,.5]],[4,[-.6,1.55,2.7],[.62,.85,1.45]],[6,[-.6,1.5,2.6],[.5,.9,1.3]],[7,[-.2,1.22,.04],[.85,1.06,.12]],[9.2,[-.1,1.2,.05],[.88,1.05,.2]],[10.6,[3.6,1.7,3.8],[.2,.9,.2]],[12.4,[4,1.6,4.4],[0,.85,0]],[13.6,[3.6,1.3,1.9],[1.5,.95,-.2]],[15,"o",[0,.8,0]]];
function camera(t){
 if(t>=15){var o=orb(.6+.2*(t-15));cam.position.set(o[0],o[1],o[2]);cam.lookAt(0,.8,0);return}
 for(var i=1;i<CK.length;i++){if(t<=CK[i][0]){var a=CK[i-1],b=CK[i],u=ease(seg(t,a[0],b[0])),bp=b[1]==="o"?orb(.6):b[1];
  cam.position.set(a[1][0]+(bp[0]-a[1][0])*u,a[1][1]+(bp[1]-a[1][1])*u,a[1][2]+(bp[2]-a[1][2])*u);
  cam.lookAt(a[2][0]+(b[2][0]-a[2][0])*u,a[2][1]+(b[2][1]-a[2][1])*u,a[2][2]+(b[2][2]-a[2][2])*u);return}}}
function render(t){
camera(t);
 var wIn=ease(seg(t,6.3,7))*(1-ease(seg(t,9.2,9.8)));cabin.intensity=2.6*wIn;var fv=32+16*wIn;if(Math.abs(cam.fov-fv)>.01){cam.fov=fv;cam.updateProjectionMatrix()}
 /* the dirty-to-clean transformation sweeps over the car in scene 5 */
 var sw=seg(t,13,15.4),edge=2.6-5.4*ease(sw);U.uEdge.value=edge;sweep.position.x=edge;sweep.intensity=3.4*Math.sin(Math.PI*sw);
 var gl=ease(seg(t,13,15));glass.opacity=Math.max(.08,.6-.3*gl-.35*wIn);glass.color.setRGB(.2-.16*gl,.18-.14*gl,.14-.1*gl);
 var sp=seg(t,9.8,12.2),ff=2.6-5.2*sp;
 fp.forEach(function(f,i){var s=clamp((f.x-ff)/.3,0,1)*clamp((edge-f.x)/.25,0,1)*f.s;dm.position.set(f.x,f.y-(f.side?.06*seg(t,11,14)*f.s:0),f.z);dm.scale.setScalar(Math.max(s,.0001));dm.updateMatrix();foam.setMatrixAt(i,dm.matrix)});foam.instanceMatrix.needsUpdate=true;
 var dv=seg(t,10.4,11.2)*(1-seg(t,13.4,14.2));
 dp.forEach(function(d,i){dm.position.set(d.x,d.y-((t*.12+d.o)%.3),d.z);dm.scale.setScalar(Math.max(dv,.0001));dm.updateMatrix();drops.setMatrixAt(i,dm.matrix)});drops.instanceMatrix.needsUpdate=true;
 /* door */
 doorPivot.rotation.y=1.5*(ease(seg(t,2.8,3.8))-ease(seg(t,9.4,10.2)));recess.visible=doorPivot.rotation.y>.02;doorPivot.updateMatrixWorld(true);
 var cd=ease(seg(t,4,5.9)),ep=ease(seg(t,6.9,9.2));
 inMat.color.setRGB(.29-.25*cd,.26-.22*cd,.22-.18*cd);inMat.roughness=.95-.65*cd;
 dashMat.color.setRGB(.42-.29*ep,.37-.24*ep,.3-.16*ep);dashMat.roughness=.95-.72*ep;dashMat.emissive.setRGB(.12*ep,.09*ep,0);
 var ex=ease(seg(t,15,16.8)),ex2=ease(seg(t,15.2,17)),gone=t>17.3;show(p1,!gone);show(p2,!gone);
 /* detailer 1: foam, then the final wipe */
 var a1=ease(seg(t,0,2.4)),x1=7-(7-1.9)*a1-3.5*ease(sp)+3.5*ease(seg(t,12.4,13.2))+ex*7;
 var mv1=(t<2.5||(t>15&&t<16.9))?1:((t>9.8&&t<13.2)?.45:0),ry1=-Math.PI/2*(1-ease(seg(t,1.9,2.5)))+ease(seg(t,14.8,15.4))*Math.PI/2;
 var wsp=ease(seg(t,9.6,10))*(1-ease(seg(t,12.2,12.6))),ww=ease(seg(t,12.8,13.2))*(1-ease(seg(t,14.4,14.9))),u1=seg(t,12.8,14.4);
 pose(p1,x1,-1.25,ry1,.06+.14*wsp+.1*ww,mv1,t);
 rest(p1,1,ry1,A1);B1.set(x1+.1,1+Math.sin(t*6)*.04,-.7);B2.set(1.9-.9*u1+Math.sin(t*10)*.05,.97-.03*u1,-.5+Math.sin(t*10)*.12);
 A1.lerp(B1,wsp).lerp(B2,ww);rest(p1,0,ry1,A2);reach(p1,0,A2,-1);reach(p1,1,A1,1);
 var hp=p1.arms[1].h.position;bottle.position.copy(hp);bottle.position.y+=.05;bottle.visible=t<12.8&&!gone;cloth1.position.copy(hp);cloth1.visible=t>=12.8&&!gone;
 /* detailer 2: door panel, dashboard, then the side panels */
 var a2=ease(seg(t,.3,2.6)),x2=7-(7-.38)*a2+.07*ease(seg(t,6,6.8))+ex2*7,z2=1.55-.43*ease(seg(t,6,6.8));
 var ry2=-Math.PI/2+Math.PI*ease(seg(t,2,2.8))+Math.PI/2*ease(seg(t,5.7,6.4))-Math.PI/2*ease(seg(t,15,15.6));
 var mv2=(t<2.7||(t>15.2&&t<17.1))?1:((t>6&&t<6.8)?.5:0);
 var wd=ease(seg(t,2.8,3.3))*(1-ease(seg(t,5.7,6.2))),wh=ease(seg(t,6.6,7))*(1-ease(seg(t,9.2,9.6))),ws=ease(seg(t,10.2,10.6))*(1-ease(seg(t,13.4,14)));
 pose(p2,x2,z2,ry2,.08+.2*wd+.34*wh+.16*ws,mv2,t);
 var o4=ease(seg(t,3.5,4)),lx=-.95+(-.6+.3*Math.sin(t*3.2)+.95)*o4;
 doorPivot.localToWorld(B1.set(lx,.03+.1*Math.sin(t*6)*o4,-.06));
 B2.set(.85,1.12+Math.cos(t*9)*.015,.72-.4*ep+Math.sin(t*9)*.05);
 B3.set(.5-1.3*ease(seg(t,10.4,12.6))+Math.sin(t*8)*.1,.82+Math.sin(t*5)*.1,.99);
 rest(p2,1,ry2,A1);A1.lerp(B1,wd).lerp(B2,wh).lerp(B3,ws);
 rest(p2,0,ry2,A2);B2.set(.85,1.12,.5-.3*ep+Math.sin(t*9)*.04);A2.lerp(B2,wh);
 reach(p2,0,A2,-1);reach(p2,1,A1,1);
 cloth2.position.copy(p2.arms[1].h.position);cloth2.visible=!gone;brush.position.copy(p2.arms[0].h.position);brush.visible=wh>.05&&!gone;
 audio.update(t);renderer.render(scene,cam)}
/* music: generated with the Web Audio API, starts only after the viewer taps Sound */
var audio=(function(){var ctx,master,pads=[],lp,pg,nf,ng,on=false,prev=0;
 function init(){ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
  lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=400;pg=ctx.createGain();pg.gain.value=0;lp.connect(pg);pg.connect(master);
  [110,164.8,220,261.6].forEach(function(f,i){var o=ctx.createOscillator();o.type=i%2?"triangle":"sawtooth";o.frequency.value=f;o.detune.value=(i-1.5)*5;var g=ctx.createGain();g.gain.value=.12;o.connect(g);g.connect(lp);o.start();pads.push(o)});
  var b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  var nz=ctx.createBufferSource();nz.buffer=b;nz.loop=true;nf=ctx.createBiquadFilter();nf.type="bandpass";nf.Q.value=1.2;nf.frequency.value=300;ng=ctx.createGain();ng.gain.value=0;nz.connect(nf);nf.connect(ng);ng.connect(master);nz.start()}
 function chime(){var n=ctx.currentTime;[880,1318.5,1760].forEach(function(f,i){var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.16/(i+1),n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+2.6);o.connect(g);g.connect(master);o.start(n);o.stop(n+2.7)})}
 return{toggle:function(){if(!ctx)init();on=!on;if(ctx.state==="suspended")ctx.resume();master.gain.setTargetAtTime(on?.55:0,ctx.currentTime,.12);return on},
  hold:function(h){if(!ctx||!on)return;if(h)ctx.suspend();else ctx.resume()},
  update:function(t){if(!ctx||!on){prev=t;return}var n=ctx.currentTime;
   pg.gain.setTargetAtTime((.25+.5*seg(t,0,6)+.25*seg(t,13,15.4))*.5,n,.2);
   lp.frequency.setTargetAtTime(350+900*seg(t,2,10)+1800*seg(t,13,15.6),n,.2);
   pads[3].frequency.setTargetAtTime(t<13?261.6:277.2,n,.4);
   nf.frequency.setTargetAtTime(300+4200*seg(t,13,15.4),n,.1);
   ng.gain.setTargetAtTime(.22*Math.sin(Math.PI*seg(t,13,15.4))+.03*seg(t,9.8,12.6),n,.1);
   if(prev<16.4&&t>=16.4)chime();prev=t}}})();
document.getElementById("snd").addEventListener("click",function(){var o=audio.toggle();this.textContent="Sound: "+(o?"on":"off");this.setAttribute("aria-pressed",o)});
function resize(){var w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;if(w/h>1.3)cam.setViewOffset(w,h,-w*.16,0,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix()}
resize();if(window.ResizeObserver)new ResizeObserver(resize).observe(stage);else window.addEventListener("resize",resize);
var start=0,raf=0,vis=true;
function loop(now){if(!start)start=now;render((now-start)/1000);raf=requestAnimationFrame(loop)}
function play(){cancelAnimationFrame(raf);start=0;raf=requestAnimationFrame(loop)}
var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(reduce){render(T_END+1);}
else{play();
 if(window.IntersectionObserver)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis){play();audio.hold(false)}else{cancelAnimationFrame(raf);audio.hold(true)}}).observe(stage);
 document.addEventListener("visibilitychange",function(){if(document.hidden){cancelAnimationFrame(raf);audio.hold(true)}else if(vis){play();audio.hold(false)}})}
})();
