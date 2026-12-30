import{K as I,L as C,Q as W,S as x,T as H,ɵ as f,j as a,U as F,l as s,H as r,V as $,W as X,X as k,Y as J,Z as _,_ as K,q as m,$ as U,n as y,a0 as Q,D as Y,k as G,a1 as P,a2 as h,a3 as Z,a4 as T,a5 as V,a6 as M,y as v,B as d,z as q,a7 as O,d as w,a8 as tt,a9 as nt,aa as R,ab as et,ac as ot,f as L,ad as rt}from"./index-PVvJCPwk.js";const it={name:"Rob Wormald",picture:"rob-wormald.jpg",twitter:"robwormald",website:"http://github.com/robwormald",bio:"عضو في فريق Angular في Google ضمن برامج المطورين (Developer Programs)، ومن المهتمين بالبرمجة التفاعلية، ومن مؤسسي NgRx.",group:"Alumni"},at={name:"Brandon Roberts",picture:"brandonroberts.jpg",twitter:"brandontroberts",website:"http://github.com/brandonroberts",bio:"عضو في فريق Angular في مجالي التوثيق والتطوير، وعضو سابق في برنامج Google Developer Experts (GDE).",group:"Core"},st={name:"Mike Ryan",picture:"mike-ryan.jpg",twitter:"mikeryandev",website:"http://github.com/mikeryandev",bio:"من المؤسسين الأوائل لـ NgRx، وعضو في برنامج Google Developer Experts لـ Angular، والمنصب الحالي: Principal Architect في LiveLoveApp.",group:"Core"},ct={name:"Victor Savkin",picture:"victor.png",twitter:"victorsavkin",website:"http://blog.nrwl.io",bio:"من مؤسسي شركة Nrwl، ومن المشاركين في تطوير الـ dependency injection والـ change detection والـ forms والـ router في Angular.",group:"Alumni"},pt={name:"Ward Bell",picture:"wardbell.jpg",website:"https://github.com/wardbell",twitter:"wardbell",bio:"خبرة واسعة في JavaScript وNode.js® و.NET، ومن المتحدثين المعتادين في المؤتمرات ومقدمي البودكاست والمدربين، وعضو في برنامج Google Developer Experts لـ Angular وبرنامج Microsoft MVP، ومن مؤلفي PluralSight، إلى جانب رئاسة شركة IdeaBlade، وهي شركة استشارات برمجيات للمؤسسات ومطوّرة مكتبة breeze.js. مع أمنية بالمزيد من النوم وقضاء وقت أطول في الجبال.",group:"Alumni"},ut={name:"John Papa",picture:"john-papa.jpg",website:"https://github.com/johnpapa",twitter:"john_papa",bio:"أب وزوج متفانٍ، والمنصب الحالي: Principal Developer Advocate في Microsoft، وخريج برامج Google Developer Experts وMicrosoft RD وMVP.",group:"Alumni"},lt={name:"Tim Deschryver",picture:"timd.jpg",twitter:"tim_deschryver",website:"https://timdeschryver.dev",bio:"عضو في برنامج Microsoft MVP، مع مدونة لمشاركة المعرفة.",group:"Core"},gt={name:"Wes Grimes",picture:"wesgrimes.jpg",website:"https://github.com/wesleygrimes",bio:"مجال العمل: هندسة البرمجيات في قطاع التأمين، والكتابة لموقعي Angular in Depth وUltimate Courses.",group:"Alumni"},bt={name:"Marko Stanimirović",picture:"marko.jpg",twitter:"markostdev",website:"https://github.com/markostanimirovic",bio:"عضو أساسي في فريق NgRx، وعضو في برنامج Google Developer Experts لـ Angular، ومن منظمي مجموعة Angular Belgrade. من اهتماماته المساهمة في البرمجيات مفتوحة المصدر، ومشاركة المعرفة عبر المقالات التقنية والمحاضرات، وعزف الغيتار. مع ماجستير في هندسة البرمجيات من جامعة بلغراد.",group:"Core"},mt={name:"Rainer Hahnekamp",picture:"rainer.jpg",twitter:"rainerhahnekamp",website:"https://www.rainerhahnekamp.com/",bio:"شغف بتطوير تطبيقات Angular وSpring، وعضو في برنامج Google Developer Experts لـ Angular، مع تدريب واستشارات في AngularArchitects.",group:"Core"},dt={robwormald:it,brandonroberts:at,MikeRyanDev:st,vsavkin:ct,wardbell:pt,johnpapa:ut,timdeschryver:lt,wesleygrimes:gt,"alex-okrushko":{name:"Alex Okrushko",picture:"alex-okrushko.jpg",twitter:"alexokrushko",website:"https://github.com/alex-okrushko",bio:"عضو في فريق NgRx، وعضو في برنامج Google Developer Experts لـ Angular، ومن منظمي مجموعة @AngularToronto، والمنصب الحالي: Principal Architect في Cisco.",group:"Core"},markostanimirovic:bt,rainerhahnekamp:mt},B=["Core","Alumni"],p=class p{getContributors(){return I(dt).pipe(C(t=>{const e={};return Object.keys(t).forEach(i=>{const c=t[i],D=c.group,E=e[D];E?E.push(c):e[D]=[c]}),e}),C(t=>Object.keys(t).map(e=>{const i=B.indexOf(e);return{name:e,order:i===-1?B.length:i,contributors:t[e].sort(this.compareContributors)}}).sort(this.compareGroups)))}compareContributors(n,t){return n.name.toUpperCase()>t.name.toUpperCase()?1:-1}compareGroups(n,t){return n.order===t.order?n.name>t.name?1:-1:n.order>t.order?1:-1}};p.ɵfac=function(t){return new(t||p)},p.ɵprov=W({token:p,factory:p.ɵfac,providedIn:"root"});let N=p;const _t=(o,n)=>n.name;function ht(o,n){if(o&1){const t=X();a(0,"button",2),k("click",function(){const i=J(t).$implicit,c=_();return K(c.selectGroup(i.name))}),m(1),s()}if(o&2){const t=n.$implicit,e=_();U("selected",e.selectedGroup()===t.name),y("aria-pressed",e.selectedGroup()===t.name),r(),Q(" ",e.groupLabel(t.name)," ")}}const xt={Core:"الفريق الأساسي",Alumni:"الأعضاء السابقون"},u=class u{constructor(){this.groupNames=x(),this.selectedGroup=x(),this.groupSelected=H()}groupLabel(n){return xt[n]??n}selectGroup(n){this.groupSelected.emit(n)}};u.ɵfac=function(t){return new(t||u)},u.ɵcmp=f({type:u,selectors:[["ngrx-contributor-navigation"]],inputs:{groupNames:[1,"groupNames"],selectedGroup:[1,"selectedGroup"]},outputs:{groupSelected:"groupSelected"},decls:3,vars:0,consts:[[1,"groups-navigation"],["type","button",3,"selected"],["type","button",3,"click"]],template:function(t,e){t&1&&(a(0,"div",0),F(1,ht,2,4,"button",1,_t),s()),t&2&&(r(),$(e.groupNames()))},styles:[`.groups-navigation[_ngcontent-%COMP%] {
  display: flex;
  background: var(--%NS%ngrx-bg-elevated);
  width: fit-content;
  padding: 5px;
  gap: 5px;
  margin-top: 50px;
  margin-bottom: 50px;
  border-radius: 5px;
}

.groups-navigation[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  background: none;
  border: none;
  color: var(--%NS%ngrx-text-muted);
  padding: 2px 10px;
  cursor: pointer;
  margin: 0;
  border-radius: 2px;
  font-size: 18px;
}

.groups-navigation[_ngcontent-%COMP%]   button.selected[_ngcontent-%COMP%] {
  background: var(--%NS%ngrx-bg-overlay);
  color: var(--%NS%ngrx-text);
}`]});let S=u;function vt(o,n){if(o&1&&(a(0,"a",5),G(1,"img",8),s()),o&2){const t=_();h("href","https://twitter.com/"+t.contributor().twitter,T),r(),h("alt",t.contributor().name+" على Twitter")}}function ft(o,n){if(o&1&&(a(0,"a",5),G(1,"img",9),s()),o&2){const t=_();h("href",t.contributor().website,T),r(),h("alt","الموقع الشخصي لـ "+t.contributor().name)}}const l=class l{constructor(){this.contributor=x.required(),this.bioVisible=Y(!1)}toggleBio(){this.bioVisible.set(!this.bioVisible())}};l.ɵfac=function(t){return new(t||l)},l.ɵcmp=f({type:l,selectors:[["ngrx-contributor-card"]],inputs:{contributor:[1,"contributor"]},decls:14,vars:12,consts:[[1,"contributor"],[1,"contributor-photo"],[3,"src","alt"],[1,"contributor-info"],[1,"contributor-links"],["target","_blank","rel","noopener noreferrer",3,"href"],["type","button",1,"view-bio",3,"click"],[1,"contributor-bio-preview",3,"click"],["src","images/bios/card-icons/twitter.svg",3,"alt"],["src","images/bios/card-icons/link.svg",3,"alt"]],template:function(t,e){t&1&&(a(0,"div",0)(1,"div",1),G(2,"img",2),s(),a(3,"div",3)(4,"h3"),m(5),s(),a(6,"div",4),P(7,vt,2,2,"a",5),P(8,ft,2,2,"a",5),s(),a(9,"button",6),k("click",function(){return e.toggleBio()}),m(10," عرض النبذة "),s()(),a(11,"div",7),k("click",function(){return e.toggleBio()}),a(12,"p"),m(13),s()()()),t&2&&(r(2),h("alt",Z(e.contributor().name))("src","images/bios/"+e.contributor().picture,T),r(3),V(e.contributor().name),r(2),M(e.contributor().twitter?7:-1),r(),M(e.contributor().website?8:-1),r(),y("aria-expanded",e.bioVisible())("aria-label","عرض النبذة التعريفية لـ "+e.contributor().name),r(2),U("show",e.bioVisible()),y("aria-hidden",!e.bioVisible()),r(2),V(e.contributor().bio))},styles:[`.contributor[_ngcontent-%COMP%] {
  overflow: hidden;
  position: relative;
  width: fit-content;
  align-items: center;
  min-height: 240px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}

.contributor-photo[_ngcontent-%COMP%] {
  width: 200px;
  height: 210px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--%NS%ngrx-text);
  border-bottom: solid 4px var(--%NS%ngrx-accent);
}

.contributor-photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {
  height: 100%;
  width: auto;
  object-fit: cover;
  display: block;
}

.contributor-info[_ngcontent-%COMP%] {
  width: 200px;
  padding: 15px 0 0;
  text-align: center;
  background: var(--%NS%ngrx-bg-overlay);
}

.contributor-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  margin-top: 0;
  margin-bottom: 8px;
  font-size: 16px;
  font-weight: 500;
}

.view-bio[_ngcontent-%COMP%] {
  display: block;
  width: 100%;
  margin: 10px 0 0;
  border: none;
  color: var(--%NS%ngrx-accent);
  font-size: 14px;
  cursor: pointer;
  background: var(--%NS%ngrx-bg-elevated);
  padding: 6px 0;
}

.view-bio[_ngcontent-%COMP%]:hover {
  color: var(--%NS%ngrx-text);
}

.contributor-links[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.contributor-links[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {
  opacity: 0.8;
}

.contributor-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {
  opacity: 1;
}

.contributor-bio-preview[_ngcontent-%COMP%] {
  position: absolute;
  top: 0;
  inset-inline-end: 0;
  width: 100%;
  height: 100%;
  background: var(--%NS%ngrx-bg-overlay);
  color: var(--%NS%ngrx-text);
  padding: 15px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transform: translateX(-100%);
  transition: transform 0.3s ease-in-out;
  pointer-events: none;
  z-index: 2;
  cursor: pointer;
  background-image: url("/ngrx-ar/images/bios/card-icons/back.svg");
  background-repeat: no-repeat;
  background-position: left 12px bottom 12px;
}

.contributor-bio-preview.show[_ngcontent-%COMP%] {
  transform: translateX(0);
  pointer-events: auto;
}

.contributor-bio-preview[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--%NS%ngrx-text);
  font-size: 12px;
  line-height: 16px;
}`]});let j=l;const wt=(o,n)=>n.name;function Ct(o,n){if(o&1&&q(0,"ngrx-contributor-card",1),o&2){const t=n.$implicit;O("contributor",t)}}function kt(o,n){if(o&1&&(v(0,"div",0),F(1,Ct,1,1,"ngrx-contributor-card",1,wt),d()),o&2){const t=_();r(),$(t.contributors())}}function yt(o,n){o&1&&(v(0,"p"),m(1,"لا يوجد مساهمون"),d())}const g=class g{constructor(){this.contributors=x([])}};g.ɵfac=function(t){return new(t||g)},g.ɵcmp=f({type:g,selectors:[["ngrx-contributor-list"]],inputs:{contributors:[1,"contributors"]},decls:2,vars:1,consts:[[1,"contributor-list"],[3,"contributor"]],template:function(t,e){t&1&&P(0,kt,3,0,"div",0)(1,yt,2,0,"p"),t&2&&M(e.contributors()&&e.contributors().length>0?0:1)},dependencies:[j],styles:[`.contributor-list[_ngcontent-%COMP%] {
  margin-top: 30px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 50px;
  justify-items: center;
  width: 900px;
  max-width: 100%;
}
@media only screen and (max-width: 900px) {
  .contributor-list[_ngcontent-%COMP%] {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media only screen and (max-width: 600px) {
  .contributor-list[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media only screen and (max-width: 480px) {
  .contributor-list[_ngcontent-%COMP%] {
    grid-template-columns: repeat(1, 1fr);
  }
}`]});let A=g;const b=class b{constructor(){this.contributorService=w(N),this.route=w(tt),this.router=w(nt),this.contributors=R(this.contributorService.getContributors().pipe(et(1)),{initialValue:[]}),this.filterTerm=R(this.route.queryParamMap.pipe(C(n=>n.get("group")||"Core"),ot("Core")),{initialValue:"Core"}),this.groupNames=L(()=>this.contributors().map(n=>({name:n.name,order:n.order}))),this.selectedGroup=L(()=>{const n=this.contributors(),t=this.filterTerm(),e=n.find(i=>i.name===t);return e?e.contributors:[]})}setGroup(n){this.router.navigate([],{relativeTo:this.route,queryParams:{group:n},queryParamsHandling:"merge"})}};b.ɵfac=function(t){return new(t||b)},b.ɵcmp=f({type:b,selectors:[["ngrx-about-page"]],decls:5,vars:3,consts:[[1,"page"],[3,"groupSelected","groupNames","selectedGroup"],[3,"contributors"]],template:function(t,e){t&1&&(v(0,"div",0)(1,"h1"),m(2,"فريق NgRx"),d(),v(3,"ngrx-contributor-navigation",1),rt("groupSelected",function(c){return e.setGroup(c)}),d(),q(4,"ngrx-contributor-list",2),d()),t&2&&(r(3),O("groupNames",e.groupNames())("selectedGroup",e.filterTerm()),r(),O("contributors",e.selectedGroup()))},dependencies:[S,A],styles:[`.page[_ngcontent-%COMP%] {
  padding: 32px;
}

.page[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {
  margin-top: 35px;
}`]});let z=b;export{z as default};
