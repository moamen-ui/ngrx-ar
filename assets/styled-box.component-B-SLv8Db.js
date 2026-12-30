import{d as l,E as p,P as u,D as a,f as g,g as B,ɵ as m,F as _,h as b,j as i,k as o,l as r,G as w,n as d,H as y,J as v}from"./index-PVvJCPwk.js";const x=["*"],s=class s{constructor(){this.rotation=`${Math.round(Math.random()*360)}deg`,this.hostRef=l(p),this.platformId=l(u),this.width=a(0),this.height=a(0),this.viewBox=g(()=>`0 0 ${this.width()} ${this.height()}`)}ngAfterViewInit(){if(B(this.platformId))return;new ResizeObserver(t=>{for(const e of t){const{width:c,height:f}=this.hostRef.nativeElement.getBoundingClientRect();this.width.set(c),this.height.set(f)}}).observe(this.hostRef.nativeElement)}};s.ɵfac=function(t){return new(t||s)},s.ɵcmp=m({type:s,selectors:[["ngrx-styled-box"]],hostVars:2,hostBindings:function(t,e){t&2&&v("--%NS%background-blur-shapes-rotation",e.rotation)},ngContentSelectors:x,decls:17,vars:5,consts:[["fill","none","xmlns","http://www.w3.org/2000/svg"],["fill","white","fill-opacity","0.04"],["cx","285.5","cy","207","rx","114.5","ry","47","filter","url(#styledBoxEllipseBlur)","fill","url(#styledBoxEllipseGradient)",1,"backgroundBlurShapes"],["d","M90.4445 99.6809C79.1814 108.189 54.1311 204.578 17.3753 130.24C-19.3804 55.9033 63.3118 92.6761 91.3154 85.1726C119.319 77.669 135.912 69.9287 150.175 56.2242C164.438 42.5197 177.06 -48.3425 230.735 42.6908C284.409 133.724 163.166 63.7242 150.188 67.2014C137.211 70.6787 101.708 91.1726 90.4445 99.6809Z","filter","url(#styledBoxBlobBlur)","fill","#FB9C2D",1,"backgroundBlurShapes"],["id","styledBoxEllipseBlur","x","-77","y","-88","width","725","height","590","filterUnits","userSpaceOnUse","color-interpolation-filters","sRGB"],["flood-opacity","0","result","BackgroundImageFix"],["mode","normal","in","SourceGraphic","in2","BackgroundImageFix","result","shape"],["stdDeviation","124"],["id","styledBoxBlobBlur","x","-239.881","y","-245.322","width","732.25","height","651.535","filterUnits","userSpaceOnUse","color-interpolation-filters","sRGB"],["id","styledBoxEllipseGradient","x1","285.5","y1","160","x2","285.5","y2","254","gradientUnits","userSpaceOnUse"],["stop-color","#B1219B"],["offset","1","stop-color","#5306A1"]],template:function(t,e){t&1&&(_(),b(),i(0,"svg",0),o(1,"rect",1)(2,"ellipse",2)(3,"path",3),i(4,"defs")(5,"filter",4),o(6,"feFlood",5)(7,"feBlend",6)(8,"feGaussianBlur",7),r(),i(9,"filter",8),o(10,"feFlood",5)(11,"feBlend",6)(12,"feGaussianBlur",7),r(),i(13,"linearGradient",9),o(14,"stop",10)(15,"stop",11),r()()(),w(16)),t&2&&(d("viewBox",e.viewBox())("width",e.width())("height",e.height()),y(),d("width",e.width())("height",e.height()))},styles:[`[_nghost-%COMP%] {
  display: block;
  --%NS%background-blur-shapes-rotation: 27deg;
  border-radius: 32px;
  overflow: hidden;
  border: 1px solid var(--%NS%ngrx-border-color);
  position: relative;
}

svg[_ngcontent-%COMP%] {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.backgroundBlurShapes[_ngcontent-%COMP%] {
  transform: rotate(var(--%NS%background-blur-shapes-rotation));
  transform-origin: center;
}`]});let h=s;export{h as S};
