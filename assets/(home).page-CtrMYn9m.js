import{d as C,E as N,P as S,v as T,e as E,f as G,g as y,ɵ as v,h as D,j as e,k as i,l as L,n as B,o as F,p as k,q as a,M as $,t as U,u as z,w as q,x as j,y as c,z as I,B as p}from"./index-PVvJCPwk.js";import{S as H}from"./styled-box.component-B-SLv8Db.js";const Q=["svg"],Y=["lineGroup"],R=[["FF77EA","AA1BB6"],["7F00FF","B770FF"],["FB9C2D","FFCE94"]],f=class f{constructor(){this.WIDTH=1832,this.HEIGHT=1e3,this.viewBox=`0 0 ${this.WIDTH} ${this.HEIGHT}`,this.hostRef=C(N),this.platformId=C(S),this.svgRef=T.required("svg"),this.lineGroupRefs=E("lineGroup"),this.lineGroups=G(()=>this.lineGroupRefs().map((r,t)=>{const n=r.nativeElement,g=n.querySelector("path:nth-child(1)"),h=n.querySelector("path:nth-child(2)"),d=n.querySelector("path:nth-child(3)"),o=n.querySelector("circle"),l=n.querySelector("ellipse");if(!g||!h||!d)throw new Error(`Missing path elements in line group ${t}`);if(!o)throw new Error(`Missing circle element in line group ${t}`);if(!l)throw new Error(`Missing ellipse element in line group ${t}`);const u=this.getLengthOfPath(g),w=this.getLengthOfPath(h),A=this.getLengthOfPath(d);return{group:n,path1:g,path2:h,path3:d,path1Length:u,path2Length:w,path3Length:A,circle:o,ellipse:l}}))}moveCircleInLineGroup({path1:r,path2:t,path3:n,path1Length:g,path2Length:h,path3Length:d,circle:o,ellipse:l},u){if(u<.4){const _=u/.4,M=g*_,s=r.getPointAtLength(M);o.setAttribute("cx",`${s.x}`),o.setAttribute("cy",`${s.y}`),l.setAttribute("cx",`${s.x}`),l.setAttribute("cy",`${s.y}`)}else if(u<.4+.2){const _=(u-.4)/.2,M=h*_,s=t.getPointAtLength(M);o.setAttribute("cx",`${s.x}`),o.setAttribute("cy",`${s.y}`),l.setAttribute("cx",`${s.x}`),l.setAttribute("cy",`${s.y}`)}else{const _=(u-.6000000000000001)/.4,M=d*_,s=n.getPointAtLength(M);o.setAttribute("cx",`${s.x}`),o.setAttribute("cy",`${s.y}`),l.setAttribute("cx",`${s.x}`),l.setAttribute("cy",`${s.y}`)}}startCircleAnimation(){if(y(this.platformId)||window?.matchMedia("(prefers-reduced-motion: reduce)")?.matches)return;const r=7500,t=2500,n=Date.now();for(const{circle:h,ellipse:d}of this.lineGroups()){const[o,l]=R[Math.floor(Math.random()*R.length)];h.setAttribute("fill",`#${o}`),d.setAttribute("fill",`#${l}`)}const g=()=>{const o=(Date.now()-n)/r;this.lineGroups().forEach(l=>{this.moveCircleInLineGroup(l,o)}),o<1?this.animateRef=requestAnimationFrame(g):this.setTimeoutRef=setTimeout(()=>{this.startCircleAnimation()},t)};this.animateRef=requestAnimationFrame(g)}resizeSvgToCoverSelf(){if(y(this.platformId))return;new ResizeObserver(t=>{for(const n of t){const{width:g,height:h}=n.contentRect;this.svgRef().nativeElement.setAttribute("width",`${g}`),this.svgRef().nativeElement.setAttribute("height",`${h}`)}}).observe(this.hostRef.nativeElement)}ngAfterViewInit(){this.startCircleAnimation(),this.resizeSvgToCoverSelf()}ngOnDestroy(){this.animateRef&&cancelAnimationFrame(this.animateRef),this.setTimeoutRef&&clearTimeout(this.setTimeoutRef)}getLengthOfPath(r){return y(this.platformId)?0:r.getTotalLength()}};f.ɵfac=function(t){return new(t||f)},f.ɵcmp=v({type:f,selectors:[["ngrx-banner-animation"]],viewQuery:function(t,n){t&1&&F(n.svgRef,Q,5)(n.lineGroupRefs,Y,5),t&2&&k(2)},decls:76,vars:1,consts:[["svg",""],["lineGroup",""],["fill","none","preserveAspectRatio","xMidYMid slice","xmlns","http://www.w3.org/2000/svg","aria-hidden","true"],["filter","url(#filter0_f_232_269)","transform","translate(0 40)"],["d","M2436.88 841.563L2265.72 840.245L2091.19 739.48L2040.92 646.956L2096.35 614.956L1921.82 514.191L1866.39 546.191L1622.05 405.12L1240.21 504.661L821.333 262.825L938.317 74.3662L833.599 13.9072L861.312 -2.09285L686.782 -102.858L659.069 -86.8579L554.351 -147.317L623.103 -267.623L310.681 -450M2293.99 924.063L2241.08 893.519L2145.39 866.268L2040.67 805.809L1992.69 715.109L1853.07 634.497L1700.12 642.191L1665.21 622.038L1623.11 565.732L1518.39 505.273L1212.49 520.661L793.62 278.825L764.847 134.213L729.941 114.06L666.262 -50.7049L491.732 -151.47L359.301 -195.929L254.583 -256.388L198.097 -385M2168.28 976.486L2043.04 968.18L1973.23 927.874L1890.99 815.392L1752.46 735.41L1650.7 711.659L1442.45 589.426L1184.78 536.661L765.907 294.825L688.902 218.366L584.184 157.907L625.223 53.6011L590.317 33.4481L562.604 49.4481L492.792 9.14213L520.505 -6.85788L401.4 -139.623L261.776 -220.235L31.8203 -289M2029.72 1056.49L2022.52 1020.33L1917.81 959.874L1757.66 931.415L1583.13 830.65L1610.85 814.65L1471.22 734.038L1464.03 697.885L1429.12 677.732L1157.07 552.661L738.194 310.825L528.758 189.907L416.847 93.2951L381.941 73.1421L395.267 -15.1639L290.549 -75.6229L227.93 -79.7759L193.024 -99.9289L178.638 -172.235L-51.3181 -241M1891.15 1136.49L1856.25 1116.33L1849.05 1080.18L1639.62 959.262L1597.52 902.956L1527.71 862.65L1548.23 810.497L1443.51 750.038L1345.98 725.732L1129.35 568.661L710.482 326.825L543.145 262.213L438.426 201.754L431.233 165.601L326.515 105.142L312.129 32.8361L277.223 12.6831L124.272 20.3771L-15.352 -60.235L-79.0309 -225M1808.01 1184.49L1703.3 1124.03L1605.77 1099.72L1431.24 998.956L1451.76 946.803L1347.04 886.344L1374.76 870.344L1332.66 814.038L1193.03 733.426L1101.64 584.661L682.769 342.825L515.432 278.213L480.526 258.06L417.907 253.907L383.001 233.754L333.708 141.295L298.802 121.142L166.371 76.6831L-8.15873 -24.0819L-168.303 -52.5409L-112.877 -84.541L-182.689 -124.847L-356.159 -65M1617.83 1296.18L1629.2 1207.75L1524.48 1147.29L1458.27 1142.06L1355.73 1082.86L1328.02 1098.86L1295.84 1080.28L1391.76 943.66L1320.31 902.409L1255.94 896.747L1047.28 777.273L1073.93 600.661L655.056 358.825C653.747 358.069 612.765 355.742 592.437 354.672L452.813 274.06L230.05 241.448L195.144 221.295L173.565 112.836L33.9405 32.2241L-321.253 -44.8469L-376.679 -12.8469L-411.585 -33M1503.17 1360.49L1488.79 1288.18L1279.35 1167.26L1334.78 1135.26L1090.43 994.191L971.33 861.426L901.518 821.12L1046.22 616.661L627.343 374.825L564.724 370.672L425.1 290.06L369.674 322.06L154.105 325.601L84.293 285.295L153.045 164.989L-56.3912 44.0711L-146.723 55.9181L-522.436 31.0001","stroke","url(#paint0_radial_232_269)","stroke-opacity","0.72","stroke-width","4"],["d","M2436.88 881.563 L2265.72 880.245 L2091.19 779.48 L2040.92 686.956 L2096.35 654.956 L1921.82 554.191 L1866.39 586.191 L1622.05 445.12 L1240.21 544.661 L821.333 302.825 L938.317 114.366 L833.599 53.9072 L861.312 37.9072 L686.782 -62.8579 L659.069 -46.8579 L554.351 -107.31 L623.103 -227.623 L310.681 -410 M2293.99 964.063 L2241.08 933.519 L2145.39 906.268 L2040.67 845.809 L1992.69 755.109 L1853.07 674.497 L1700.12 682.191 L1665.21 662.038 L1623.11 605.732 L1518.39 545.273 L1212.49 560.661 L793.62 318.825 L764.847 174.213 L729.941 154.06 L666.262 -10.7049 L491.732 -111.47 L359.301 -155.929 L254.583 -216.388 L198.097 -345 M2168.28 1016.49 L2043.04 1008.18 L1973.23 967.874 L1890.99 855.392 L1752.46 775.41 L1650.7 751.659 L1442.45 629.426 L1184.78 576.661 L765.907 334.825 L688.902 258.366 L584.184 197.907 L625.223 93.6011 L590.317 73.4481 L562.604 89.4481 L492.792 49.1421 L520.505 33.1421 L401.4 -99.6229 L261.776 -180.235 L31.8203 -249 M2029.72 1096.49 L2022.52 1060.33 L1917.81 999.874 L1757.66 971.415 L1583.13 870.65 L1610.85 854.65 L1471.22 774.038 L1464.03 737.885 L1429.12 717.732 L1157.07 592.661 L738.194 350.825 L528.758 229.907 L416.847 133.295 L381.941 113.142 L395.267 24.8361 L290.549 -35.6229 L227.93 -39.7759 L193.024 -59.9289 L178.638 -132.235 L-51.3181 -201 M1891.15 1176.49 L1856.25 1156.33 L1849.05 1120.18 L1639.62 999.262 L1597.52 942.956 L1527.71 902.65 L1548.23 850.497 L1443.51 790.038 L1345.98 765.732 L1129.35 608.661 L710.482 366.825 L543.145 302.213 L438.426 241.754 L431.233 205.601 L326.515 145.142 L312.129 72.8361 L277.223 52.6831 L124.272 60.3771 L-15.352 -20.235 L-79.0309 -185 M1808.01 1224.49 L1703.3 1164.03 L1605.77 1139.72 L1431.24 1038.96 L1451.76 986.803 L1347.04 926.344 L1374.76 910.344 L1332.66 854.038 L1193.03 773.426 L1101.64 624.661 L682.769 382.825 L515.432 318.213 L480.526 298.06 L417.907 293.907 L383.001 273.754 L333.708 181.295 L298.802 161.142 L166.371 116.683 L-8.15873 15.9181 L-168.303 -12.5409 L-112.877 -44.541 L-182.689 -84.847 L-356.159 -25 M1617.83 1336.18 L1629.2 1247.75 L1524.48 1187.29 L1458.27 1182.06 L1355.73 1122.86 L1328.02 1138.86 L1295.84 1120.28 L1391.76 983.66 L1320.31 942.409 L1255.94 936.747 L1047.28 817.273 L1073.93 640.661 L655.056 398.825 C653.747 398.069 612.765 395.742 592.437 394.672 L452.813 314.06 L230.05 281.448 L195.144 261.295 L173.565 152.836 L33.9405 72.2241 L-321.253 -4.84695 L-376.679 27.1531 L-411.585 7.00005 M1503.17 1400.49 L1488.79 1328.18 L1279.35 1207.26 L1334.78 1175.26 L1090.43 1034.19 L971.33 901.426 L901.518 861.12 L1046.22 656.661 L627.343 414.825 L564.724 410.672 L425.1 330.06 L369.674 362.06 L154.105 365.601 L84.293 325.29 L153.045 204.989 L-56.3912 84.0711 L-146.723 95.9181 L-522.436 71.0001","stroke","url(#lineGradient)"],["d","M686.782 -62.8579 L861.312 37.9072 L833.599 53.9072 L938.317 114.366 L821.333 302.825"],["d","M821.333 302.825 L1240.21 544.661"],["d","M1240.21 544.661 L1622.05 445.12 L1866.39 586.191"],["cx","821.333","cy","302.825","rx","3","ry","6","filter","url(#ellipseFilter)"],["cx","821.333","cy","302.825","r","3"],["d","M666.262 -10.7049 L729.941 154.06 L764.847 174.213 L793.62 318.825"],["d","M793.62 318.825  L1212.49 560.661"],["d","M1212.49 560.661 L1518.39 545.273 L1623.11 605.732 L1665.21 662.038 L1700.12 682.191 L1853.07 674.497 L2293.99 964.063"],["cx","729.941","cy","154.06","r","3"],["d","M401.4 -99.6229 L520.505 33.1421 L492.792 49.1421 L562.604 89.4481 L590.317 73.4481 L625.223 93.6011 L584.184 197.907 L688.902 258.366 L765.907 334.825"],["d","M765.907 334.825 L1184.78 576.661"],["d","M1184.78 576.661 L1442.45 629.426 L1650.7 751.659 L1752.46 775.41 L1890.99 855.392"],["cx","520.505","cy","33.1421","r","3"],["d","M290.549 -35.6229 L395.267 24.8361 L381.941 113.142 L416.847 133.295 L528.758 229.907 L738.194 350.825"],["d","M738.194 350.825 L1157.07 592.661"],["d","M1157.07 592.661 L1429.12 717.732 L1464.03 737.885 L1471.22 774.038 L1610.85 854.65 L1583.13 870.65 L1757.66 971.415 L1917.81 999.874"],["cx","395.267","cy","24.8361","r","3"],["d","M-15.352 -20.235 L124.272 60.3771 L277.223 52.6831 L312.129 72.8361 L326.515 145.142 L431.233 205.601 L438.426 241.754 L543.145 302.213 L710.482 366.825"],["d","M710.482 366.825 L1129.35 608.661"],["d","M1129.35 608.661 L1345.98 765.732 L1443.51 790.038 L1548.23 850.497 L1527.71 902.65 L1597.52 942.956 L1639.62 999.262 L1849.05 1120.18"],["cx","1129.35","cy","608.661","r","3"],["d","M-8.15873 15.9181 L166.371 116.683 L298.802 161.142 L333.708 181.295 L383.001 273.754 L417.907 293.907 L480.526 298.06 L515.432 318.213 L682.769 382.825"],["d","M682.769 382.825 L1101.64 624.661"],["d","M1101.64 624.661 L1193.03 773.426 L1332.66 854.038 L1374.76 910.344 L1347.04 926.344 L1451.76 986.803 L1431.24 1038.96 L1605.77 1139.72"],["cx","166.371","cy","116.683","r","3"],["d","M-321.253 -4.84695 L33.9405 72.2241 L173.565 152.836 L195.144 261.295 L230.05 281.448 L452.813 314.06 L592.437 394.672 C612.765 395.742 653.747 398.069 655.056 398.825"],["d","M655.056 398.825 L1073.93 640.661"],["d","M1073.93 640.661 L1047.28 817.273 L1255.94 936.747 L1320.31 942.409 L1391.76 983.66 L1295.84 1120.28"],["cx","1073.93","cy","640.661","r","3"],["d","M-56.3912 84.0711 L153.045 204.989 L84.293 325.29 L154.105 365.601 L369.674 362.06 L425.1 330.06 L564.724 410.672 L627.343 414.825"],["d","M627.343 414.825 L1046.22 656.661"],["d","M1046.22 656.661 L901.518 861.12 L971.33 901.426 L1090.43 1034.19 L1334.78 1175.26"],["cx","153.045","cy","204.989","r","3"],["id","lineGradient","cx","0","cy","0","r","1","gradientUnits","userSpaceOnUse","gradientTransform","translate(915.654 500.281) rotate(33.9338) scale(1416.97 2755.16)"],["stop-color","#B1219B","stop-opacity","0.24"],["offset","0.385","stop-color","#8A1A79","stop-opacity","0.48"],["offset","1","stop-color","#FB9C2D"],["id","ellipseFilter","x","-30px","y","-30px","width","60px","height","60px","xmlns","http://www.w3.org/2000/svg"],["in","SourceGraphic","stdDeviation","6"],["id","filter0_f_232_269","x","-570.715","y","-498.995","width","3055.63","height","1907.64","filterUnits","userSpaceOnUse","color-interpolation-filters","sRGB"],["flood-opacity","0","result","BackgroundImageFix"],["mode","normal","in","SourceGraphic","in2","BackgroundImageFix","result","shape"],["stdDeviation","24","result","effect1_foregroundBlur_232_269"],["id","paint0_radial_232_269","cx","0","cy","0","r","1","gradientUnits","userSpaceOnUse","gradientTransform","translate(915.654 460.281) rotate(33.9338) scale(1416.97 2755.16)"],["stop-color","#B1219B","stop-opacity","0"],["offset","0.385","stop-color","#8A1A79","stop-opacity","0.3"]],template:function(t,n){t&1&&(D(),e(0,"svg",2,0)(2,"g",3),i(3,"path",4),L(),i(4,"path",5),e(5,"g",null,1),i(7,"path",6)(8,"path",7)(9,"path",8)(10,"ellipse",9)(11,"circle",10),L(),e(12,"g",null,1),i(14,"path",11)(15,"path",12)(16,"path",13)(17,"ellipse",9)(18,"circle",14),L(),e(19,"g",null,1),i(21,"path",15)(22,"path",16)(23,"path",17)(24,"ellipse",9)(25,"circle",18),L(),e(26,"g",null,1),i(28,"path",19)(29,"path",20)(30,"path",21)(31,"ellipse",9)(32,"circle",22),L(),e(33,"g",null,1),i(35,"path",23)(36,"path",24)(37,"path",25)(38,"ellipse",9)(39,"circle",26),L(),e(40,"g",null,1),i(42,"path",27)(43,"path",28)(44,"path",29)(45,"ellipse",9)(46,"circle",30),L(),e(47,"g",null,1),i(49,"path",31)(50,"path",32)(51,"path",33)(52,"ellipse",9)(53,"circle",34),L(),e(54,"g",null,1),i(56,"path",35)(57,"path",36)(58,"path",37)(59,"ellipse",9)(60,"circle",38),L(),e(61,"defs")(62,"radialGradient",39),i(63,"stop",40)(64,"stop",41)(65,"stop",42),L(),e(66,"filter",43),i(67,"feGaussianBlur",44),L(),e(68,"filter",45),i(69,"feFlood",46)(70,"feBlend",47)(71,"feGaussianBlur",48),L(),e(72,"radialGradient",49),i(73,"stop",50)(74,"stop",51)(75,"stop",42),L()()()),t&2&&B("viewBox",n.viewBox)},encapsulation:2});let b=f;const m=class m{};m.ɵfac=function(t){return new(t||m)},m.ɵcmp=v({type:m,selectors:[["ngrx-sponsors"]],decls:9,vars:0,consts:[[1,"logos"],["href","https://nx.dev","target","_blank","title","Nx"],["src","images/sponsors/nx.png","alt","شعار Nx","width","175","height","109",1,"nx"],["href","https://coderabbit.link/ngrx","target","_blank","title","CodeRabbit"],["src","images/sponsors/coderabbit-light-bg.png","alt","شعار CodeRabbit","width","320","height","47",1,"coderabbit"]],template:function(t,n){t&1&&(e(0,"h2"),a(1,"الرعاة الذهبيون"),L(),e(2,"p"),a(3," تساهم الرعايات في استمرار تطوير NgRx وصيانته. "),L(),e(4,"div",0)(5,"a",1),i(6,"img",2),L(),e(7,"a",3),i(8,"img",4),L()())},styles:[`[_nghost-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 32px;
  border-top: 1px solid var(--%NS%ngrx-border-color);
}

h2[_ngcontent-%COMP%] {
  font-weight: 500;
  font-family: "Thmanyah Sans", "Oxanium", sans-serif;
}

p[_ngcontent-%COMP%] {
  color: var(--%NS%ngrx-text-secondary);
  text-align: center;
}

.logos[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 24px;
  margin-top: 16px;
}

a[_ngcontent-%COMP%] {
  display: grid;
  place-items: center;
  height: 200px;
  padding: 24px 32px;
  border-radius: 16px;
  background: #fff;
  border: 1px solid var(--%NS%ngrx-border-color);
  transition: transform 0.2s ease;
}

a[_ngcontent-%COMP%]:hover {
  transform: translateY(-2px);
}



img[_ngcontent-%COMP%] {
  display: block;
  height: auto;
}

.nx[_ngcontent-%COMP%] {
  width: 175px;
}

.coderabbit[_ngcontent-%COMP%] {
  width: 310px;
}`]});let O=m;const x=class x{};x.ɵfac=function(t){return new(t||x)},x.ɵcmp=v({type:x,selectors:[["ngrx-home-page"]],decls:32,vars:0,consts:[[1,"banner"],["src","ngrx-logo.svg","alt","شعار NgRx","width","260"],[1,"mat-display-large"],[1,"cta-container"],["routerLink","/guide/store/walkthrough","mat-flat-button","",1,"cta"],["routerLink","/guide/signals/signal-store","mat-flat-button","",1,"cta"],[1,"content"],["inline",""],["routerLink","/guide/store/walkthrough","mat-flat-button",""],["routerLink","/guide/signals/signal-store","mat-flat-button",""],["href","https://github.com/sponsors/ngrx","target","_blank","rel","noopener noreferrer","mat-flat-button",""]],template:function(t,n){t&1&&(c(0,"div",0),I(1,"ngrx-banner-animation")(2,"img",1),c(3,"h1",2),a(4,"الحالة التفاعلية لـ Angular"),p(),c(5,"div",3)(6,"a",4),a(7,"تعلّم Global Store"),p(),c(8,"a",5),a(9,"تعلّم SignalStore"),p()()(),c(10,"div",6)(11,"ngrx-styled-box")(12,"mat-icon",7),a(13,"school"),p(),c(14,"h2"),a(15,"تعلّم"),p(),c(16,"p"),a(17," ابدأ مع NgRx من دليل البدء. ستتعلم كيف تفكر بطريقة تفاعلية وكيف تصمم تطبيقات Angular بنجاح. "),p(),c(18,"a",8),a(19,"تعلّم Global Store"),p(),c(20,"a",9),a(21,"تعلّم SignalStore"),p()(),c(22,"ngrx-styled-box")(23,"mat-icon",7),a(24,"volunteer_activism"),p(),c(25,"h2"),a(26,"دعم الفريق"),p(),c(27,"p"),a(28,"ادعم تطوير NgRx برعاية فريقه."),p(),c(29,"a",10),a(30,"رعاية الفريق"),p()()(),I(31,"ngrx-sponsors"))},dependencies:[b,$,U,H,z,q,j,O],styles:[`[_nghost-%COMP%] {
  display: block;
  position: relative;
}
@media only screen and (max-width: 1280px) {
  [_nghost-%COMP%] {
    z-index: 1;
  }
}

.banner[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100lvh;
  border-bottom: 1px solid var(--%NS%ngrx-border-color);
  position: relative;
}

img[_ngcontent-%COMP%] {
  margin-bottom: 16px;
}

h1[_ngcontent-%COMP%] {
  font-weight: 400;
  font-size: 32px;
  font-family: "Thmanyah Sans", "Oxanium", sans-serif;
  margin-bottom: 24px;
  text-align: center;
}

.cta-container[_ngcontent-%COMP%] {
  display: flex;
  gap: 2rem;
  justify-content: center;
  flex-wrap: wrap;
}

.cta[_ngcontent-%COMP%] {
  font-size: 1.1rem;
  padding: 1.5rem 2rem;
}

ngrx-banner-animation[_ngcontent-%COMP%] {
  position: absolute;
  top: 0;
  inset-inline-start: 0;
  inset-inline-end: 0;
  bottom: 0;
  z-index: 0;
}

img[_ngcontent-%COMP%], 
h1[_ngcontent-%COMP%], 
button[_ngcontent-%COMP%] {
  z-index: 1;
}

.content[_ngcontent-%COMP%] {
  display: grid;
  width: 100%;
  
  
  grid-template-columns: repeat(2, minmax(0, 500px));
  justify-content: center;
  
  gap: 24px;
  padding: 32px 32px;
}
@media only screen and (max-width: 1280px) {
  .content[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
}

ngrx-styled-box[_ngcontent-%COMP%] {
  display: grid;
  grid-template-rows: 40px 24px 1fr 40px;
  gap: 8px;
  padding: 24px;
}

ngrx-styled-box[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {
  color: var(--%NS%ngrx-accent);
  font-size: 32px;
}

ngrx-styled-box[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-weight: 500;
  font-size: 24px;
  font-family: "Thmanyah Sans", "Oxanium", sans-serif;
  margin: 0;
}

ngrx-styled-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  padding-bottom: 16px;
  color: var(--%NS%ngrx-text-secondary);
}

ngrx-styled-box[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  width: max-content;
}`]});let P=x;export{P as default};
