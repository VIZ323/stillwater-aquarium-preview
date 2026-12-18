import{_ as e,a as t,c as n,g as r,i,o as a,r as o,s,t as c,u as l,v as u}from"./habitat-U21-71dh.js";import{$ as d,E as f,F as p,I as m,L as h,P as g,Q as _,T as v,U as y,Z as b,_t as x,b as S,d as C,ft as w,gt as T,h as E,i as D,lt as O,o as k,q as A,s as j,u as M,v as N,y as P}from"./three.module-B38qMXrK.js";function F(e,t,n=`button`){let r={capture:!0,signal:t},i=new Set,a,o=!1,s=e=>e.target instanceof Element?e.target.closest(`button`):null,c=()=>{o=!0},l=()=>{c(),i.clear()};function u(e){a&&Math.hypot(e.clientX-a.x,e.clientY-a.y)>=5&&c()}return window.addEventListener(`pointerdown`,e=>{i.size||(o=!1,a={x:e.clientX,y:e.clientY,button:s(e)}),(i.size||e.button!==0||!e.isPrimary)&&c(),i.add(e.pointerId)},r),window.addEventListener(`pointermove`,e=>{i.has(e.pointerId)&&u(e)},r),window.addEventListener(`pointerup`,e=>{i.delete(e.pointerId)&&(u(e),a?.button!==s(e)&&c())},r),window.addEventListener(`pointercancel`,e=>{i.delete(e.pointerId)&&c()},r),window.addEventListener(`blur`,l,{signal:t}),document.addEventListener(`visibilitychange`,l,{signal:t}),e.addEventListener(`scroll`,()=>{i.size&&c()},r),e.addEventListener(`wheel`,()=>{i.size&&c()},r),e.addEventListener(`click`,e=>{e.detail!==0&&s(e)?.matches(n)&&(o||i.size||a&&a.button!==s(e))&&(e.preventDefault(),e.stopImmediatePropagation())},r),()=>o}function I(e){let t=e=>[e[0],e[1],-e[2]];return[e,{front:t(e.front),back:t(e.back),outline:e.outline.map(t),root:e.root?.map(t),camber:-(e.camber??0)}]}var L=[{kind:`tetra`,name:`Neon tetra`,count:8,scale:[.8,1.11],depth:[1.61,2.91],speed:[.54,.9],mouth:[.227,-.009,0],mouthAngle:-.08,mouthSpan:.0185,jawTravel:.038,eye:[.179,-.006,.032],eyeRadius:.022,eyeLay:.33},{kind:`rasbora`,name:`Harlequin rasbora`,count:6,scale:[.91,1.16],depth:[2.76,3.85],speed:[.6,.95],mouth:[.241,.003,0],mouthAngle:-.06,mouthSpan:.019,jawTravel:.032,eye:[.177,.009,.038],eyeRadius:.025,eyeLay:.31,sections:[[-.241,.004,.023,.012],[-.204,.004,.029,.017],[-.16,.005,.039,.022],[-.112,.001,.06,.031],[-.06,-.004,.086,.046],[-.012,-.007,.102,.055],[.038,-.009,.108,.059],[.088,-.012,.104,.054],[.139,-.008,.078,.046],[.179,0,.054,.039],[.217,.002,.032,.025],[.238,.004,.014,.014],[.242,.004,.001,.002]],fins:[{front:[-.226,.019,0],back:[-.226,-.011,0],camber:.007,outline:[[-.253,.024,0],[-.288,.057,.004],[-.373,.112,.007],[-.38,.102,.005],[-.341,.048,.004],[-.294,.008,.001],[-.294,-.003,0],[-.361,-.054,-.003],[-.379,-.095,-.006],[-.37,-.105,-.006],[-.305,-.065,-.004],[-.254,-.019,0]]},{front:[.002,.091,0],back:[-.103,.058,0],camber:.006,outline:[[.002,.094,0],[-.049,.13,.004],[-.109,.153,.006],[-.117,.144,.003],[-.105,.09,0],[-.103,.058,0]]},{front:[-.055,-.069,0],back:[-.18,-.018,0],camber:-.004,outline:[[-.058,-.074,0],[-.081,-.112,.004],[-.103,-.105,.003],[-.137,-.064,0],[-.182,-.021,0]]},...I({front:[.111,-.016,.046],back:[.073,-.035,.047],camber:.007,outline:[[.11,-.018,.049],[.049,-.043,.084],[-.006,-.053,.11],[.012,-.064,.097],[.071,-.037,.052]]}),...I({front:[.005,-.089,.021],back:[-.037,-.077,.024],camber:.004,outline:[[.005,-.092,.022],[-.029,-.135,.055],[-.066,-.139,.052],[-.068,-.105,.037],[-.036,-.08,.026]]})]},{kind:`cory`,name:`Pygmy cory`,count:5,scale:[.76,.96],depth:[.15,.42],speed:[.31,.59],mouth:[.204,-.053,0],mouthAngle:-1,mouthSpan:.021,jawTravel:.026,eye:[.164,-.007,.043],eyeRadius:.019,eyeLay:.42,sections:[[-.222,.002,.015,.011],[-.18,.003,.021,.018],[-.135,.001,.031,.023],[-.091,-.001,.042,.03],[-.042,-.004,.048,.041],[.011,-.005,.055,.049],[.068,-.004,.061,.056],[.122,-.01,.055,.052],[.158,-.016,.046,.047],[.186,-.022,.036,.039],[.206,-.03,.026,.032],[.217,-.04,.016,.022],[.219,-.043,.006,.003]],fins:[{front:[-.212,.011,0],back:[-.212,-.013,0],camber:.004,outline:[[-.233,.019,0],[-.27,.036,.003],[-.31,.049,.006],[-.323,.043,.006],[-.317,.02,.003],[-.302,.003,0],[-.312,-.014,-.002],[-.322,-.036,-.004],[-.316,-.042,-.004],[-.283,-.036,-.002],[-.233,-.017,0]]},{front:[.071,.051,0],back:[-.041,.038,0],camber:.005,outline:[[.069,.055,0],[.02,.088,.003],[-.052,.117,.004],[-.059,.103,.003],[-.051,.069,.002],[-.042,.04,0]]},{front:[-.132,.029,0],back:[-.174,.02,0],camber:.003,outline:[[-.132,.031,0],[-.156,.045,.003],[-.165,.038,.002],[-.176,.02,0]]},{front:[-.072,-.037,0],back:[-.159,-.019,0],camber:-.004,outline:[[-.073,-.041,0],[-.096,-.071,.002],[-.126,-.06,.002],[-.159,-.023,0]]},...I({front:[.114,-.041,.038],back:[.052,-.052,.029],camber:.007,outline:[[.114,-.042,.04],[.054,-.058,.094],[-.014,-.067,.113],[-.019,-.073,.085],[.021,-.069,.051],[.055,-.054,.03]]}),...I({front:[.014,-.051,.023],back:[-.041,-.044,.02],camber:.005,outline:[[.013,-.052,.024],[-.023,-.086,.073],[-.065,-.083,.069],[-.074,-.07,.049],[-.044,-.046,.021]]})]},{kind:`cherry`,name:`Cherry barb`,count:6,scale:[.89,1.14],depth:[1.02,2.11],speed:[.46,.78],mouth:[.253,-.004,0],mouthAngle:-.13,mouthSpan:.019,jawTravel:.031,eye:[.173,.006,.044],eyeRadius:.022,eyeLay:.35,sections:[[-.271,.003,.004,.002],[-.257,.003,.017,.011],[-.22,.005,.021,.018],[-.173,.007,.038,.028],[-.11,.005,.048,.039],[-.05,.004,.061,.048],[.016,.001,.07,.054],[.075,-.002,.066,.053],[.127,-.003,.058,.05],[.165,-.004,.049,.045],[.2,-.006,.039,.037],[.232,-.006,.024,.025],[.25,-.004,.009,.014],[.256,-.004,.002,.002]],fins:[{front:[-.244,.017,0],back:[-.244,-.011,0],camber:.006,outline:[[-.264,.021,0],[-.307,.063,.002],[-.369,.087,.004],[-.377,.078,.005],[-.349,.043,.003],[-.319,.002,0],[-.355,-.05,-.003],[-.377,-.077,-.004],[-.354,-.079,-.003],[-.306,-.049,0],[-.265,-.017,0]]},{front:[.028,.066,0],back:[-.105,.05,0],camber:.004,outline:[[.024,.073,0],[0,.118,.004],[-.045,.137,.003],[-.081,.104,.002],[-.107,.054,0]]},{front:[-.055,-.054,0],back:[-.158,-.032,0],camber:-.004,outline:[[-.056,-.058,0],[-.086,-.117,.003],[-.112,-.106,.002],[-.161,-.033,0]]},...I({front:[.125,-.022,.044],back:[.073,-.043,.044],camber:.006,outline:[[.12,-.026,.047],[.039,-.064,.091],[.011,-.068,.088],[.015,-.074,.076],[.044,-.063,.058],[.075,-.045,.047]]}),...I({front:[.005,-.062,.024],back:[-.055,-.053,.026],camber:.004,outline:[[.005,-.067,.024],[-.02,-.115,.057],[-.061,-.114,.052],[-.071,-.091,.042],[-.057,-.056,.028]]})]},{kind:`honey`,name:`Honey gourami`,count:2,scale:[1.1,1.24],depth:[3.1,3.74],speed:[.24,.51],mouth:[.265,.022,0],mouthAngle:.21,mouthSpan:.0205,jawTravel:.034,eye:[.214,.02,.032],eyeRadius:.0255,eyeLay:.46,sections:[[-.293,.003,.007,.001],[-.285,.003,.02,.003],[-.271,.003,.029,.007],[-.254,.004,.038,.014],[-.24,0,.05,.017],[-.216,-.002,.073,.023],[-.189,-.004,.09,.029],[-.15,-.004,.105,.038],[-.11,-.002,.11,.044],[-.068,0,.113,.05],[-.022,0,.115,.054],[.024,.002,.115,.056],[.065,.004,.11,.055],[.101,.003,.104,.052],[.137,0,.094,.047],[.169,.001,.085,.041],[.198,.001,.073,.037],[.22,.002,.061,.033],[.238,.005,.047,.028],[.255,.011,.029,.022],[.262,.017,.019,.018],[.266,.02,.011,.014],[.269,.02,.006,.01],[.27,.021,.002,.003]],fins:[{front:[-.249,.041,0],back:[-.249,-.034,0],camber:.003,outline:[[-.253,.043,0],[-.294,.049,.001],[-.337,.064,.003],[-.358,.082,.004],[-.375,.077,.004],[-.383,.067,.005],[-.387,.05,.004],[-.39,.029,.002],[-.386,.013,.001],[-.385,-.004,0],[-.388,-.021,-.001],[-.391,-.037,-.002],[-.386,-.053,-.003],[-.379,-.068,-.004],[-.369,-.085,-.005],[-.355,-.086,-.005],[-.336,-.071,-.003],[-.295,-.048,-.001],[-.253,-.039,0]]},{front:[.071,.107,0],back:[-.249,.041,0],camber:.003,root:[[.071,.107,0],[.024,.113,0],[-.019,.109,0],[-.064,.108,0],[-.103,.103,0],[-.139,.095,0],[-.17,.087,0],[-.197,.075,0],[-.217,.064,0],[-.233,.053,0],[-.242,.046,0],[-.249,.041,0]],outline:[[.073,.113,0],[.032,.138,.001],[-.01,.15,.002],[-.047,.153,.002],[-.094,.156,.003],[-.135,.151,.004],[-.177,.138,.004],[-.218,.121,.003],[-.252,.107,.003],[-.282,.089,.002],[-.279,.068,.001],[-.253,.044,0]]},{front:[.101,-.096,0],back:[-.25,-.036,0],camber:-.003,root:[[.101,-.096,0],[.083,-.098,0],[.06,-.102,0],[.029,-.105,0],[-.007,-.106,0],[-.043,-.105,0],[-.084,-.105,0],[-.124,-.104,0],[-.158,-.097,0],[-.189,-.083,0],[-.217,-.064,0],[-.237,-.047,0],[-.25,-.036,0]],outline:[[.101,-.1,0],[.088,-.132,-.001],[.061,-.155,-.002],[.03,-.165,-.003],[-.003,-.172,-.004],[-.047,-.165,-.004],[-.088,-.165,-.004],[-.137,-.155,-.004],[-.177,-.146,-.004],[-.218,-.145,-.003],[-.248,-.131,-.003],[-.269,-.1,-.002],[-.253,-.039,0]]},...I({front:[.12,-.02,.047],back:[.111,-.05,.042],camber:.003,outline:[[.119,-.02,.049],[.079,-.028,.069],[.041,-.05,.092],[.035,-.063,.1],[.058,-.074,.085],[.089,-.064,.064],[.111,-.051,.045]]})]},{kind:`oto`,name:`Otocinclus`,count:4,scale:[.79,1],depth:[.28,.81],speed:[.31,.57],mouth:[.208,-.049,0],mouthAngle:-1.44,mouthSpan:.023,jawTravel:.02,eye:[.136,.037,.049],eyeRadius:.017,eyeLay:.42,sections:[[-.251,.003,.009,.009],[-.214,.002,.015,.013],[-.167,.004,.026,.021],[-.107,.007,.041,.033],[-.047,.012,.053,.043],[.016,.013,.063,.052],[.067,.011,.065,.061],[.111,.008,.06,.063],[.146,.003,.052,.057],[.176,-.008,.044,.047],[.199,-.016,.036,.035],[.216,-.022,.023,.027],[.229,-.024,.007,.007]],fins:[{front:[-.241,.015,0],back:[-.241,-.008,0],camber:.004,outline:[[-.263,.022,0],[-.305,.072,.003],[-.354,.082,.005],[-.358,.063,.006],[-.329,.026,.002],[-.302,.004,0],[-.336,-.031,-.004],[-.356,-.061,-.005],[-.344,-.073,-.003],[-.302,-.057,0],[-.261,-.013,0]]},{front:[.072,.071,0],back:[-.069,.053,0],camber:.004,outline:[[.069,.075,0],[.038,.134,.004],[.01,.156,.004],[-.028,.12,.003],[-.07,.055,0]]},{front:[-.075,-.028,0],back:[-.161,-.018,0],camber:-.004,outline:[[-.077,-.033,0],[-.111,-.06,.003],[-.14,-.053,.004],[-.164,-.022,0]]},...I({front:[.124,-.03,.05],back:[.056,-.034,.053],camber:.005,outline:[[.122,-.032,.052],[.057,-.048,.115],[-.021,-.054,.141],[-.01,-.059,.105],[.033,-.048,.073],[.056,-.035,.055]]}),...I({front:[.005,-.03,.034],back:[-.054,-.032,.034],camber:.004,outline:[[.003,-.032,.037],[-.022,-.042,.075],[-.066,-.05,.069],[-.071,-.045,.04],[-.054,-.032,.035]]})]},...[`guppy`,`danio`].map(e=>{let t=e===`guppy`;return{kind:e,name:t?`Fancy guppy`:`Zebra danio`,count:0,scale:t?[.81,.94]:[1,1.13],depth:t?[2.62,3.78]:[2.26,3.62],speed:t?[.42,.71]:[.85,1.27],mouth:[.231,.015,0],mouthAngle:.22,mouthSpan:.017,jawTravel:.031,eye:[.181,.012,.031],eyeRadius:t?.023:.019,eyeLay:.32,sections:[[-.244,.004,.014,.008],[-.207,.004,t?.028:.021,.014],[-.15,.005,t?.034:.032,.021],[-.089,.007,t?.045:.046,.026],[-.024,.002,t?.066:.055,.037],[.056,-.007,t?.082:.061,t?.051:.042],[.112,-.004,t?.073:.057,.041],[.173,.001,.047,.032],[.212,.01,.023,.021],[.232,.015,.002,.002]],fins:[{front:[-.226,.017,0],back:[-.226,-.011,0],camber:.009,outline:t?[[-.259,.045,0],[-.377,.145,.012],[-.411,.153,.009],[-.45,.104,.008],[-.468,.037,.003],[-.467,-.034,-.003],[-.449,-.094,-.005],[-.412,-.141,-.009],[-.379,-.134,-.008],[-.259,-.035,0]]:[[-.26,.026,0],[-.361,.087,.005],[-.368,.069,.004],[-.299,.003,0],[-.364,-.061,-.005],[-.36,-.079,-.006],[-.255,-.018,0]]},{front:[-.025,.053,0],back:[-.106,.039,0],camber:.005,outline:[[-.048,.091,0],[t?-.177:-.124,t?.132:.103,.007],[t?-.223:-.128,.071,.004],[-.108,.043,0]]},{front:[-.012,-.045,0],back:[-.118,-.027,0],outline:t?[[-.112,-.082,0],[-.12,-.072,0]]:[[-.071,-.09,0],[-.152,-.068,0]]},...I({front:[.121,-.013,.037],back:[.098,-.03,.038],outline:[[.09,-.022,.066],[.021,-.051,.097],[.04,-.06,.069]]}),...I({front:[.051,t?-.075:-.056,.016],back:[.009,-.052,.012],outline:[[.016,-.096,.046],[-.04,-.088,.034]]})]}})];function ee(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new j;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=R(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=R(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function R(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new k(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function z(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,B(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>B(e,c,l));return h.setIndex(u),h}function B(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var V=.2,H=Math.ceil(2*i/V)+3,U=Math.ceil(2*o/V)+3,te=Math.ceil(c/V)+3,ne=H*U,re=class{scene;cells=new Float32Array(H*U*te);occupied=!1;dirty=!0;constructor(e){this.scene=e}invalidate(){this.dirty=!0}rebuild(){this.cells.fill(0),this.occupied=!1;let e=new T,t=e.clone(),n=e.clone(),r=e.clone();this.scene.traverse(a=>{if(!(a instanceof h)||!a.userData.rootedLeaves)return;let{index:s,attributes:{position:c}}=a.geometry;if(s){this.occupied=!0,a.updateWorldMatrix(!0,!1);for(let l=0;l<s.count;l+=3){e.fromBufferAttribute(c,s.getX(l)),t.fromBufferAttribute(c,s.getX(l+1)),n.fromBufferAttribute(c,s.getX(l+2)),r.copy(e).add(t).add(n).multiplyScalar(1/3).applyMatrix4(a.matrixWorld);let u=t.sub(e).cross(n.sub(e)).length()*.5,d=(r.x+i)/V+1,f=r.y/V+1,p=(r.z+o)/V+1;if(d<0||f<0||p<0||d>=H-1||f>=te-1||p>=U-1)continue;let m=Math.floor(d),h=Math.floor(f),g=Math.floor(p);for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=(h+e)*ne+(g+t)*H+m,r=u*(1-Math.abs(f-h-e))*(1-Math.abs(p-g-t));this.cells[n]+=r*(1-(d-m)),this.cells[n+1]+=r*(d-m)}}}}),this.dirty=!1}density(e,t,n){if(this.dirty&&this.rebuild(),!this.occupied||Math.abs(e)>5.4||Math.abs(n)>2.15||t<0||t>4.55)return 0;let r=(1+Math.round(t/V))*ne+(1+Math.round((n+o)/V))*H+1+Math.round((e+i)/V),a=this.cells[r];return a/(a+.013)}};function ie(e){return e===`danio`||e===`guppy`?`
    vec2 uvSkin=fishRest.xy;
    float ventral = 1.-smoothstep(-.9,.12,fishFlank.x);
    float armor=smoothstep(.4,.98,abs(fishFlank.y));
    float gross = smoothstep(.1,.16,uvSkin.x);
    float rim = 1.-smoothstep(.001,.007,abs(uvSkin.x-.136-4.*uvSkin.y*uvSkin.y));
    vec3 silver=mix(vec3(.39,.32,.19),vec3(.87,.78,.58),ventral);
    ${e===`danio`?`
      float line=uvSkin.y+.007*sin(uvSkin.x*13.+fishTint)-.006;
      float morph=smoothstep(.91,1.09,fishTint);
      float axis=line*274.+morph*.69*sin(uvSkin.x*24.);
      silver=mix(vec3(.77,.81,.79),silver,.25+.75*morph);
      float ink=mix(smoothstep(-.17,.53,cos(axis)+mix(-.23,.28,morph)),.49,smoothstep(1.,4.,fwidth(axis)));
      // Reveal the outer bands without changing this individual's phase.
      ink*=1.-fishYoung*smoothstep(.012,.038,abs(line));
      silver=mix(silver,vec3(.019,.044,.132)+.085*armor,ink*(1.-gross));
    `:`
      vec2 fleck=uvSkin+.008*vec2(sin(uvSkin.y*82.+fishTint*42.),cos(uvSkin.x*57.));
      float angle=sin(fleck.x*55.+fishTint*14.)+.44*cos(fleck.y*124.)+.13*sin(187.*fleck.x-143.*fleck.y);
      float iris=(1.-smoothstep(-.097,.103,uvSkin.x));
      vec3 jewel=mix(vec3(.009,.39,.34),vec3(.025,.083,.32),smoothstep(.88,1.12,fishTint));
      silver=mix(silver,jewel,iris);
      silver=mix(silver,vec3(.018,.017,.034),smoothstep(.45,.94,angle)*iris);
      silver=mix(silver,vec3(.92,.135,.011),smoothstep(.73,1.06,-angle)*(1.-gross)*smoothstep(-.068,-.022,uvSkin.y));
      silver=mix(silver,vec3(.51,.48,.39)*(.84+.16*ventral),fishYoung*.84);
    `}
    float cheek=length((uvSkin-vec2(.147,.009))*vec2(1.38,.96));
    silver+=vec3(.14,.23,.22)*armor*(1.-smoothstep(.004,.055,cheek));
    silver*=1.-.28*smoothstep(.018,.082,uvSkin.y);
    vec2 scaleUV=uvSkin*vec2(89.,104.);
    scaleUV.x+=.5*floor(scaleUV.y);
    float tile=length(fract(scaleUV)-.5);
    silver*=1.+.22*armor*(smoothstep(.3,.48,tile)-.44)*(1.-smoothstep(.15,.52,fwidth(uvSkin.x)*89.));
    diffuseColor.rgb*=silver*(1.-.36*rim);
  `:`
    vec2 skin = fishRest.xy;
    float flank = smoothstep(.27, .91, abs(fishFlank.y));
    float dorsal = smoothstep(.15, .96, fishFlank.x);
    float belly = 1.0 - smoothstep(-.84, -.05, fishFlank.x);
    float gillCurve = .139 + .45 * (skin.y - .018) + 4.0 * skin.y * skin.y;
    float gill = (1.0 - smoothstep(.0025,.0105,abs(skin.x - gillCurve))) * flank;
    ${W(`bodyCloud`,`skin * vec2(14.6,26.7) + vec2(fishTint * 3.1,fishRest.z * 1.3)`)}
    ${W(`bodyGrain`,`skin * vec2(56.0,86.0) + vec2(9.8,4.5)`)}
    float footprint = max(fwidth(bodyGrainUV.x),fwidth(bodyGrainUV.y));
    float detail = (1.0 - smoothstep(.22,.59,footprint)) * flank
                 * (1.0 - smoothstep(.106,.170,skin.x));
    float grain = (bodyGrain - .5) * detail;
    float incidence = max(0.0,dot(normal,normalize(vViewPosition)));
    float grazing = smoothstep(.12,.43,incidence) * (1.0 - smoothstep(.67,.97,incidence));
    float relief;
    vec3 pigment;
    ${e===`cherry`?`
      float redMale = smoothstep(.92, 1.09, fishTint)*(1.-fishYoung);
      // Dark scale bases trail the broken lateral stripe. Use the
      // undeformed coordinates to keep each mark fixed as the fish bends.
      float stripeY = .003 + .004 * sin((skin.x + .11) * 12.0) + .005 * (bodyCloud - .5);
      float stripeOffset = skin.y - stripeY + grain * .008;
      float breadth = .015 - .006*smoothstep(.91,1.09,fishTint) + .005 * (bodyCloud - .5) + .007 * grain;
      float feather = min(.005, .55 * fwidth(stripeOffset));
      float stripe = (1.0 - smoothstep(.002 - feather,breadth + feather,abs(stripeOffset))) * flank;
      float gold = (1.0 - smoothstep(.003,.017,abs(stripeOffset - .015))) * flank;
      float underside = smoothstep(.01,.83,belly);
      float cheek = smoothstep(.088,.151,skin.x) * (1.0 - smoothstep(.19,.24,skin.x));
      vec3 fawn = mix(vec3(.451,.274,.135),vec3(.785,.696,.568),underside);
      fawn = mix(fawn,vec3(.137,.077,.047),dorsal * .88);
      vec3 vermilion = mix(vec3(.672,.127,.051),vec3(.799,.406,.273),underside);
      vermilion = mix(vermilion,vec3(.166,.049,.029),dorsal * .84);
      pigment = mix(fawn,vermilion,redMale);
      pigment = mix(pigment,mix(vec3(.54,.077,.125),vec3(.61,.044,.021),redMale),
                    cheek * (1.0 - dorsal) * (.41 + .43 * bodyGrain));
      float shimmer = .70 + .41 * grazing + .51 * grain;
      pigment += gold * mix(vec3(.39,.283,.081),vec3(.337,.147,.032),redMale) * shimmer;
      pigment *= 1.0 + (.37 * (bodyCloud - .5) + .30 * grain) * (.51 + .49 * flank);
      vec2 rows = vec2(54.0 * skin.x - 9.0 * stripeOffset, 58.0 * stripeOffset + .48 + .31 * grain);
      rows.x += .43 * floor(rows.y) + .41 * bodyCloud + .16 * grain;
      vec2 plate = fract(rows) - .5;
      vec2 cell = floor(rows);
      float seed = fract(sin(dot(cell,vec2(21.19,71.51))) * 823.17);
      float rowMask = smoothstep(-.057,-.028,stripeOffset) * (1.0 - smoothstep(-.012,.004,stripeOffset));
      // A narrow, tilted patch of pigment sits beneath each plate.
      // Its depth, width and density vary independently along the course.
      float scatter = fract(seed * 17.91);
      float stem = plate.x + .29 * (seed - .5) + (.13 + .32 * scatter) * plate.y;
      float end = plate.y + .27 * (scatter - .5) + .12 * grain;
      float spot = length(vec2(stem, end * (.43 + .26 * seed)));
      float bases = (1.0 - smoothstep(.015,.24 + scatter * .17,spot)) * rowMask * detail
                  * (.44 + .49 * seed + .20 * grain);
      float stripeDensity = mix(.89,.69,redMale) * (.95 + grain * .38 - .25 * cheek);
      vec3 ink = mix(vec3(.027,.016,.024),vec3(.063,.020,.025),redMale);
      pigment = mix(pigment, ink, clamp(stripe * stripeDensity + bases * .83 * (1.0 - stripe),0.0,.97));
      float edge = plate.x + .24 - .98 * plate.y * plate.y + .18 * plate.y * fishFlank.x;
      float rim = (1.0 - smoothstep(.016,.135,abs(edge))) * (1.0 - smoothstep(.30,.47,abs(plate.y)));
      float underlap = (1.0 - smoothstep(.023,.122,abs(edge + .13))) * (1.0 - smoothstep(.31,.47,abs(plate.y)));
      pigment *= 1.0 + detail * (.13 * rim * (.39 + .61 * grazing) - .15 * underlap + .24 * (seed - .5));
      relief = detail * (.000024 * rim - .000009 * underlap);
      pigment += vec3(.163,.133,.107) * underside * (.6 + .4 * bodyCloud);
      pigment *= 1.0 + .24 * (bodyGrain - .5) * detail;
      #if NUM_HEMI_LIGHTS > 0
        // Soft substrate bounce and a broken strip of light on exposed rims.
        float returnLight = detail * rim * (.41 + .59 * seed) * (.38 + .62 * grazing);
        vec3 pearl = mix(vec3(.118,.131,.144),vec3(.155,.108,.079),redMale);
        reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * pearl
          * (1.0 - .83 * stripe) * (.15 * returnLight + .14 * underside + .057 * flank);
        reflectedLight.indirectDiffuse += hemisphereLights[0].skyColor * pigment * .095 * underside;
      #endif
      roughnessFactor *= 1.27 + .20 * bodyCloud + .11 * stripe - .11 * rim * detail * grazing;
    `:`
      float ribbonY = .008 + .005 * sin(skin.x * 13.0 + .7) + .006 * (bodyCloud - .5);
      // Wrap the freckles around the crown, including the sloping snout.
      ${W(`scute`,`vec2(skin.x,skin.y - .63 * abs(fishRest.z)) * vec2(163.,195.) + vec2(bodyGrain,bodyCloud)`)}
      float scuteFade = 1. - smoothstep(.32,.91,max(fwidth(scuteUV.x),fwidth(scuteUV.y)));
      float stipple = scuteFade * (scute - .5);
      float dappling = .43 * (bodyCloud - .5) + .75 * (bodyGrain - .5)
                     * (1. - smoothstep(.30,.96,footprint)) + stipple;
      ribbonY -= .023 * smoothstep(.138,.224,skin.x);
      float ribbonWidth = .006 + .008*smoothstep(.91,1.09,fishTint) + .006 * bodyCloud + .005 * dappling;
      float stripe = (1.0 - smoothstep(ribbonWidth - .006,ribbonWidth + .006,
        abs(skin.y - ribbonY + .008 * grain))) * flank;
      stripe *= 1.0 - smoothstep(.164,.218,skin.x);
      float flecks = smoothstep(.25,.76,.58 * bodyCloud + .42 * (.5 + grain));
      float backMask = smoothstep(-.012,.037,skin.y - ribbonY) * (1.0 - belly);
      vec3 olive = mix(vec3(.205,.211,.119),vec3(.403,.364,.221),bodyCloud);
      pigment = mix(olive,vec3(.641,.613,.473),belly * .87);
      pigment = mix(pigment,vec3(.112,.136,.086),backMask * (.42 + .33 * dorsal) * (.54 + .46 * flecks));
      pigment = mix(pigment,vec3(.046,.052,.036),stripe * (.81 + .12 * bodyCloud + .14 * grain));
      float rimLight = (1.0 - smoothstep(.005,.023,abs(skin.y - ribbonY + .031))) * (1.0 - stripe);
      pigment += vec3(.047,.059,.047) * flank * rimLight * (.40 + .60 * grazing);

      float plateRow = skin.y - ribbonY;
      float plateLine = 52.0 * skin.x + 6.0 * abs(plateRow) + (bodyGrain - .5) * .26;
      float seam = 1.0 - smoothstep(.027,.143,abs(fract(plateLine + .5) - .5));
      float armour = detail * (1.0 - smoothstep(.010,.041,abs(abs(plateRow) - .023))) * (1.0 - stripe * .61);
      float saddle = smoothstep(.004,.028,plateRow) * (1. - belly);
      float freckles = smoothstep(.03,.40,dappling);
      float socket = 1. - smoothstep(.013,.027,length(skin - vec2(.136,.037)));
      pigment *= mix(vec3(1.),vec3(.73,.62,.53),saddle);
      pigment *= 1. - (.31 + .52 * saddle) * freckles - .32 * socket;
      float paleRow = 1. - smoothstep(.002,.012,abs(plateRow - ribbonWidth - .004 - stipple * .008));
      pigment += vec3(.23,.176,.097) * paleRow * flank * (.64 - .64 * stipple);
      pigment *= 1. + .19 * grain * backMask - .12 * armour * seam + .31 * stipple;
      pigment *= 1. - .42 * stripe - .24 * gill;
      #if NUM_HEMI_LIGHTS > 0
        reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * vec3(.18,.15,.102)
          * armour * (.17 + .43 * grazing) * (.65 + stipple) * (1. - seam);
      #endif
      // A front pane exposes the ventral surface. Sample in xz so
      // the throat and belly do not inherit stretched flank markings.
      vec2 ventral = fishRest.xz;
      ${W(`dermis`,`ventral * vec2(156.0,187.0) + vec2(3.11,8.32)`)}
      float resolvedSkin = 1.0 - smoothstep(.21,.86,max(fwidth(dermisUV.x),fwidth(dermisUV.y)));
      float tissue = (dermis - .5) * resolvedSkin;
      float lateral = abs(ventral.y);
      float throat = ventral.x - .124 + lateral * .52 - tissue * .003;
      float flush = exp(-throat * throat * 1800.0) * (.66 + .33 * smoothstep(.003,.025,lateral));
      float fold = 1.0 - smoothstep(.001,.005,abs(throat + .003));
      vec2 abdomen = (ventral - vec2(.023,0.0)) / vec2(.091,.047);
      float fullness = 1.0 - smoothstep(.49,1.13,length(abdomen) + tissue * .11);
      float keel = (1.0 - smoothstep(.001,.006,lateral)) * fullness;
      float pepper = smoothstep(.14,.36,tissue) * smoothstep(.009,.033,lateral)
                   * (1.0 - smoothstep(-.093,.13,ventral.x));
      vec3 ivory = mix(vec3(.47,.46,.307),vec3(.735,.75,.619),fullness);
      ivory = mix(ivory,vec3(.55,.195,.137),flush * (.83 + .25 * tissue));
      ivory *= 1.0 + .25 * tissue - .09 * fold - .74 * pepper + .094 * keel;
      pigment = mix(pigment,ivory,smoothstep(.24,.95,belly));
      relief = -.000017 * armour * seam + belly * (.000060 * tissue - .000031 * fold)
             + .000072 * stipple * saddle;
      roughnessFactor *= 1.46 + .16 * bodyCloud + .11 * stripe + .09 * armour * seam;
    `}
    vec3 surfaceX = dFdx(-vViewPosition);
    vec3 surfaceY = dFdy(-vViewPosition);
    vec3 crossX = cross(surfaceY,normal), crossY = cross(normal,surfaceX);
    float determinant = dot(surfaceX,crossX);
    vec3 slope = sign(determinant) * (dFdx(relief) * crossX + dFdy(relief) * crossY);
    normal = normalize(max(abs(determinant),.00000001) * normal - slope);
    metalnessFactor *= .58;
    diffuseColor.rgb *= pigment * (1.0 - .23 * gill);
  `}function W(e,t){return`
    vec2 ${e}UV = ${t};
    vec2 ${e}Cell = floor(${e}UV);
    vec2 ${e}Blend = fract(${e}UV);
    ${e}Blend *= ${e}Blend * (3.0 - 2.0 * ${e}Blend);
    vec4 ${e}X = fract((${e}Cell.x + vec4(0,1,0,1)) * .1031);
    vec4 ${e}Y = fract((${e}Cell.y + vec4(0,0,1,1)) * .11369);
    vec4 ${e}Origin = (${e}X + 19.19) * (${e}Y + 7.73);
    vec4 ${e}Lattice = fract(${e}Origin * (${e}X + ${e}Y + .37));
    float ${e} = mix(mix(${e}Lattice.x,${e}Lattice.y,${e}Blend.x),
                        mix(${e}Lattice.z,${e}Lattice.w,${e}Blend.x),${e}Blend.y);
  `}var ae=`
  vec2 skin = fishRest.xy;
  float flank = smoothstep(.23,.85,abs(fishFlank.y));
  float dorsal = smoothstep(.13,.95,fishFlank.x);
  float ventrum = 1.0 - smoothstep(-.91,-.16,fishFlank.x);
  float skull = smoothstep(.122,.220,skin.x);
  float male = honeyMale;
  float warm = clamp((fishTint - .79) * 2.44, 0.0, 1.0);
  vec3 eyeLine = normalize(vViewPosition);
  vec3 sideAxis = normalize(fishSideView);
  vec3 forwardAxis = normalize(fishForwardView);
  vec3 upAxis = normalize(cross(sideAxis,forwardAxis));
  float incidence = max(0.0,dot(normal,eyeLine));
  float sideView = abs(dot(eyeLine,sideAxis));

  // Pigment lies under the scale rows. Fine and broad patches use
  // separate fields and stay attached to the skin as the body bends.
  ${W(`cloud`,`skin * vec2(14.6,21.8) + vec2(7.8,3.1) + fishRest.z * 2.4`)}
  ${W(`grain`,`skin * vec2(47.0,72.5) + vec2(2.3,6.4)`)}
  float chroma = smoothstep(.18,.82,cloud * .84 + grain * .16);
  float sidePatch = smoothstep(.23,.87,.58 * cloud + .42 * grain);
  float uneven = cloud * .0063 + grain * .0020 - .0042;

  // The exposed faces overlap in staggered rows. Fade subpixel
  // relief before it causes aliasing as the fish turns.
  float tail = 1.0 - smoothstep(-.277,-.224,skin.x);
  // Compress the exposed rows as they wrap over the back and belly.
  float rowY = skin.y * (1.0 + .115 * fishFlank.x * fishFlank.x)
             - .009 * cos(skin.x * 7.7) + .004 * fishFlank.x * sin(skin.x * 17.0);
  // Track a continuous scalloped overlap. Adjacent rows meet half a
  // pitch apart, so the cusp of one scale sits under the next row.
  vec2 rows = vec2(68.0 * skin.x - 4.5 * rowY, (62.0 + 8.0 * tail) * rowY + 3.5 * skin.x * fishFlank.x);
  rows += vec2((cloud - .5) * .27 + .14 * sin(rows.y * .75), (grain - .5) * .085);
  // Both sides have distinct, body-locked variations in row spacing.
  vec2 courseWarp = skin * vec2(33.,39.) + vec2(fishTint * 13.,sign(fishRest.z) * 2.);
  ${W(`courseNoise`,`courseWarp`)}
  rows += vec2((.21 + .13 * male) * (courseNoise - .5), .19 * (sidePatch - .5) + .13 * male * (cloud - .5));
  float scalePixel = max(fwidth(rows.x),fwidth(rows.y));
  float row = floor(rows.y);
  float v = fract(rows.y) - .5;
  // Rounded chevrons on the back soften toward the belly. Evaluate
  // both adjacent courses with the same curvature at their shared edge.
  float chevron = (.48 + .39 * smoothstep(-.065,.062,skin.y)) * (.72 + .28 * grain);
  vec2 rowGap = vec2(abs(v),1.0 - abs(v));
  vec2 arch = mix(1.67 * rowGap * rowGap,
                  1.28 * (sqrt(rowGap * rowGap + .0064) - .08),chevron);
  // Evaluate the same two physical rows on either side of the seam.
  // Numeric order reverses at the boundary, including the half-pitch offset.
  vec2 courses = vec2(row,row + sign(v));
  vec2 localV = rows.y - courses - .5;
  vec2 pitch = rows.x + courses * .5 - arch + .084 * (grain - .5);
  vec2 edge = .5 - fract(pitch + .5);
  vec2 seedX = fract(floor(pitch + .5) * .1031);
  vec2 seedY = fract(courses * .11369);
  vec2 seeds = fract((seedX + 19.19) * (seedY + 7.73) * (seedX + seedY + .37));
  vec2 slopes = fract(seeds * 13.79) - .5;
  float blendWidth = .038 + .22 * min(.42,scalePixel);
  float adjacent = smoothstep(.295,.37,abs(v))
                 * smoothstep(-blendWidth,blendWidth,abs(edge.x) - abs(edge.y));
  vec2 weight = vec2(1. - adjacent,adjacent);
  float plateSeed = dot(weight,seeds);
  float tilt = dot(weight,slopes);

  float flankScales = (1.0 - smoothstep(.120,.192,skin.x)) * smoothstep(-.274,-.223,skin.x);
  float resolved = (1.0 - smoothstep(.18,.55,scalePixel)) * flankScales * flank
                 * (.76 + .24 * sidePatch) * (1.0 - .34 * ventrum);
  vec2 sideEdge = 1.0 - .36 * smoothstep(.34,.63,abs(localV));
  vec2 rims = (1.0 - smoothstep(vec2(.009),.074 + .036 * seeds,abs(edge))) * sideEdge;
  vec2 faces = smoothstep(-.50,-.28,edge) * (1.0 - smoothstep(-.062,.052,edge)) * sideEdge;
  vec2 shadows = smoothstep(.026,.070,edge) * (1.0 - smoothstep(.103,.226,edge)) * sideEdge;
  ${W(`fleck`,`skin * vec2(247.0,282.0) + vec2(16.3,3.7)`)}
  float detailFade = 1.0 - smoothstep(.13,.31,scalePixel);
  // Fine reflective inclusions follow the grain of each flank. Suppress
  // detail at grazing angles before the projected spacing falls below a pixel.
  vec2 dustAxes = vec2(skin.x + .35 * rowY,rowY - .28 * skin.x) * vec2(586.,463.);
  ${W(`dust`,`dustAxes + vec2(4.3,9.7)`)}
  float dustFade = 1. - smoothstep(.41,1.28,max(fwidth(dustUV.x),fwidth(dustUV.y)));
  float speck = (dust - .5) * dustFade;
  float mineral = ((fleck - .5) * .70 + .39 * speck) * detailFade;
  vec2 sheenPair = (.54 + .46 * sidePatch) * (.33 + .67 * seeds)
                 * smoothstep(-.26,.33,mineral + (slopes + .29 * fishFlank.x) * localV + .09);
  rims *= mix(vec2(1.),.35 + .65 * smoothstep(-.31,.22,mineral + .37 * slopes),detailFade);
  rims *= 1.0 + .72 * speck;
  // Broken edges on copper scales. Average the fine mottling out at tank distance.
  float copperDetail = male * detailFade * flankScales * flank;
  rims *= 1. - copperDetail * (.65 - .61 * smoothstep(-.09,.29,mineral + .29 * speck));
  float rim = dot(weight,rims);
  float face = dot(weight,faces);
  float underlap = dot(weight,shadows);
  float patchSheen = dot(weight,sheenPair);
  float scaleFan = dot(weight,((.10 + .17 * copperDetail) * faces + .72 * rims) * sheenPair) * resolved;
  float facet = dot(weight,rims * smoothstep(.02,.32,localV * slopes + mineral * .61)) * resolved;
  float scaleHeight = dot(weight,(.000014 * faces + .000012 * rims - .000009 * shadows)
                            * (.58 + .54 * seeds + .37 * mineral)) * resolved;
  vec3 surfaceX = dFdx(-vViewPosition);
  vec3 surfaceY = dFdy(-vViewPosition);
  vec3 crossX = cross(surfaceY,normal);
  vec3 crossY = cross(normal,surfaceX);
  float determinant = dot(surfaceX,crossX);
  vec3 relief = sign(determinant) * (dFdx(scaleHeight) * crossX + dFdy(scaleHeight) * crossY);
  normal = normalize(max(abs(determinant),.00000001) * normal - relief);

  float lateralY = .006 + .013 * smoothstep(-.248,.166,skin.x) + .0043 * sin(skin.x * 10.0);
  float offset = skin.y - lateralY + uneven * mix(.38,1.04,male);
  float platePigment = resolved * (plateSeed - .5) * (.052 + .14 * face + .12 * rim);
  // The stripe breaks into discrete scale bases as it approaches the gill.
  float fore = smoothstep(-.048,.177,skin.x);
  float ink = resolved * (.55 * (plateSeed - .5) + .29 * (face - underlap) + .38 * mineral);
  float stripeEdge = abs(offset + .028 * platePigment + .005 * (grain - .5)
                     + .006 * ink) + .006 * fore - .005 * ink;
  float stripe = (1.0 - smoothstep(.006 + .002 * grain,.020 + .002 * grain,stripeEdge)) * flank;
  stripe *= smoothstep(-.261,-.223,skin.x) * (1.0 - smoothstep(.177,.220,skin.x));
  float paleFlank = (1.0 - smoothstep(.021,.091,abs(offset + .029))) * flank;
  float aboveStripe = (1.0 - smoothstep(.020,.067,abs(offset - .045))) * flank;
  vec3 fawn = mix(vec3(.248,.166,.093),vec3(.486,.373,.203),chroma);
  vec3 silver = mix(fawn,vec3(.64,.628,.574),ventrum * .83);
  silver = mix(silver,vec3(.328,.195,.060),dorsal * (.78 + .21 * chroma));
  silver += vec3(.058,.078,.106) * aboveStripe * (.44 + .56 * sidePatch);
  silver *= mix(vec3(1.),vec3(1.21,.96,.61),smoothstep(.017,.087,offset));
  silver *= 1.0 - .08 * smoothstep(.025,.081,offset) * flank;
  float shoulderStripe = 1.0 - smoothstep(.053,.171,skin.x) * (.16 + .51 * grain);
  float scaleStripe = stripe * shoulderStripe * clamp(.91 + .37 * ink + .12 * (grain - .5),.50,.99);
  silver = mix(silver,vec3(.055,.021,.018),scaleStripe);
  float pearlBand = 1.0 - smoothstep(.006,.021,abs(offset - .024 + .005 * ink));
  silver += vec3(.416,.349,.432) * pearlBand * flank * (1.0 - skull) * (.43 + .76 * sidePatch + .48 * ink);

  // The rust across the shoulder grades into amber across the belly and tail.
  float warmBoundary = .008 + .032 * smoothstep(-.230,.164,skin.x) - uneven * 2.1;
  float shoulderCopper = smoothstep(warmBoundary - .042,warmBoundary + .011,skin.y)
                       * smoothstep(-.24,-.095,skin.x) * (1.0 - .86 * skull);
  float amberFlank = (1.0 - smoothstep(-.008,.090,skin.y - warmBoundary)) * (1.0 - .71 * skull);
  vec3 maize = mix(vec3(.452,.120,.017),vec3(.687,.271,.047),sidePatch);
  vec3 rust = mix(vec3(.476,.074,.012),vec3(.722,.145,.029),.69 * chroma + .31 * warm);
  vec3 copper = mix(maize,rust,shoulderCopper * (.86 + .14 * sidePatch));
  copper = mix(copper,vec3(.642,.198,.011),amberFlank * (.30 + .23 * cloud));
  copper = mix(copper,vec3(.471,.094,.021),dorsal * (.40 + .21 * cloud) * (1.0 - .67 * skull));
  copper = mix(copper,vec3(.394,.212,.106),skull * smoothstep(.005,.050,skin.y) * .70);

  float bibTop = mix(-.104,-.026,smoothstep(-.116,.184,skin.x)) + uneven + .009 * mineral;
  float bib = (1.0 - smoothstep(bibTop - .014,bibTop + .018,skin.y)) * smoothstep(-.126,-.034,skin.x);
  vec3 darkThroat = mix(vec3(.031,.039,.034),vec3(.105,.089,.062),grain * .57 + cloud * .36);
  // Normal aquarium phenotype. Nuptial black throat is not a permanent adult marker.
  copper = mix(copper,darkThroat,bib * .27);

  float gillY = skin.y + .023;
  // Follow the actual model's operculum, keeping the thin hinge visible.
  float gillX = .119 + .079 * gillY + 7.4 * gillY * gillY;
  float gillOffset = skin.x - gillX;
  float gillMask = (1.0 - smoothstep(.041,.081,abs(gillY))) * flank;
  float seam = (1.0 - smoothstep(.0014,.0065,abs(gillOffset))) * gillMask;
  // Wrap the grain around both sides of the snout.
  float cheekSide = smoothstep(-.015,.015,fishRest.z) * 2.0 - 1.0;
  float cheekArc = .84 * fishRest.z + (.270 - skin.x) * cheekSide;
  vec2 cheekUV = mat2(.864,.504,-.504,.864) * vec2(cheekArc, skin.y)
               * mix(vec2(287.0,319.0),vec2(413.0,492.0),male) + vec2(grain,cloud) * .55 + male * vec2(fleck,grain) * .82;
  ${W(`cheekGrain`,`cheekUV + vec2(3.7,12.6)`)}
  float cheekFootprint = max(fwidth(cheekUV.x),fwidth(cheekUV.y));
  float cheekBase = .5 + male * (.37 * (grain - .5) + .25 * mineral);
  // Overlap differently oriented pigment clusters. Stop resolving each
  // layer independently as the cheek shrinks to a few screen pixels.
  float cheekResolve = 1. - smoothstep(.32,.98,cheekFootprint);
  float mottling = .49 * (cheekGrain - .5) + .26 * speck + .33 * mineral + .21 * (grain - .5);
  float cheekVariation = mix(cheekBase,mix(cheekGrain,clamp(.5 + mottling,0.,1.),male),cheekResolve);
  float operculumTop = mix(-.004,.031,smoothstep(.135,.259,skin.x)) + uneven * 1.38;
  float cheekEdge = skin.y + .016 * (cheekVariation - .5) + .007 * (grain - .5);
  float operculum = smoothstep(-.016,.024,gillOffset)
                  * (1.0 - smoothstep(operculumTop - .021,operculumTop + .014,cheekEdge));
  // Dark fold under the mobile gill plate, running forward from its hinge.
  float foldY = -.047 + .37 * (skin.x - .135) + uneven * .45;
  float fold = (1.0 - smoothstep(.001,.006,abs(skin.y - foldY)))
             * smoothstep(.126,.148,skin.x) * (1.0 - smoothstep(.177,.209,skin.x));
  seam += fold * 2.1;
  // The recessed slot sits behind a narrow raised, light-catching lip.
  float slot = gillMask * (1. - smoothstep(.0005,.0045,abs(gillOffset + .002)));
  float lip = gillMask * (1. - smoothstep(.0,.006,abs(gillOffset - .004)));
  seam += slot * 1.65 * male;
  float cheekColor = operculum * (.53 + .45 * flank)
                   * (1.0 - smoothstep(.219,.254,skin.x));
  vec3 darkCheek = mix(vec3(.029,.043,.041),vec3(.111,.154,.124),cloud * .35 + cheekVariation * .65);
  float mask = smoothstep(-.011,.019,gillOffset)
             * (1.0 - smoothstep(operculumTop - .003,operculumTop + .039,cheekEdge));
  copper = mix(copper,vec3(.097,.115,.083),mask * .81);
  copper = mix(copper,darkCheek,cheekColor * .98);
  // A narrow warm hinge separates the reflective gill cover from the flank.
  float hingeLight = (1.0 - smoothstep(.002,.014,abs(gillOffset + .006))) * gillMask;
  copper += vec3(.15,.085,.019) * hingeLight * (.3 + cheekVariation);
  // Continue the mottled gill cover around the orbit and across the brow.
  float brow = smoothstep(.131,.204,skin.x) * smoothstep(-.015,.043,skin.y);
  copper *= 1.0 + (mask * .43 + brow * .63) * (cheekVariation - .5);
  copper += vec3(.28,.18,.076) * brow * smoothstep(.55,.84,cheekVariation);
  silver = mix(silver,vec3(.69,.87,.77),operculum * (.38 + .52 * cheekVariation));
  silver *= 1.0 + mask * (cheekVariation - .5) * .91;
  silver *= 1.0 - vec3(.38,.37,.31) * (1. - smoothstep(.001,.008,abs(gillOffset))) * gillMask;
  // Bronze flecks run from the jaw into the dark throat below the gill fold.
  float throatDust = smoothstep(-.014,.118,skin.x) * (1. - smoothstep(.20,.245,skin.x))
                   * (1. - smoothstep(-.017,.011,skin.y - foldY)) * flank;
  copper += vec3(.39,.24,.064) * throatDust * (.14 + smoothstep(.35,.83,cheekVariation) * (.51 + grain));
  float nostril = (1.0 - smoothstep(.56,1.32,length((skin - vec2(.245,.036)) * vec2(208.0,300.0)))) * flank;
  // The midline remains deeper copper even under the dorsal light.
  float lateral = flank * (1.0 - smoothstep(.009,.052,abs(offset + .009))) * (1.0 - skull);
  copper *= vec3(1.0,.99,.97) - vec3(.22,.53,.26) * lateral;
  copper += vec3(.145,.092,.024) * paleFlank * (1.0 - mask) * (1.0 - bib);
  float mantle = (1. - skull) * (1. - bib) * (1. - tail);
  copper *= mix(vec3(1.),mix(vec3(1.26,1.06,.55),vec3(1.39,.98,.61),shoulderCopper),mantle);
  // Rust is concentrated above the pectoral socket. The thinner rear
  // mantle deepens to bronze while the ventral rows retain amber pigment.
  float shoulder = smoothstep(-.077,.119,skin.x) * smoothstep(-.025,.045,skin.y);
  float rear = (1.0 - smoothstep(-.176,-.018,skin.x)) * smoothstep(.006,.061,skin.y);
  float bellyGold = (1.0 - smoothstep(-.063,.022,skin.y)) * smoothstep(-.177,.011,skin.x);
  float copperSkin = (1.0 - bib) * (1.0 - mask) * (1.0 - .82 * skull);
  copper *= 1.0 + copperSkin * (vec3(.43,.068,.11) * shoulder - vec3(.39,.29,.22) * rear
            + vec3(.55,.29,-.24) * bellyGold + vec3(.082,.052,-.58));
  copper += throatDust * vec3(.38,.24,.031) * (.16 + 1.56 * smoothstep(.32,.78,cheekVariation)) * (1.0 - .85 * cheekColor);
  copper *= 1.0 + shoulder * (1.0 - mask) * (.24 * mineral + .43 * (cheekVariation - .5));
  copper += lip * vec3(.07,.072,.045) * (.3 + cheekVariation);
  copper *= 1. + mask * (.23 * speck + .24 * mineral);
  vec3 pigment = mix(silver,copper,male);
  pigment = mix(pigment,mix(vec3(.339,.312,.232),vec3(.418,.176,.009),male),tail * .73);
  // The fin rays are visible through the skin over the last vertebrae.
  // Fan out from the same root segment as the caudal web.
  float rootSpan = .075 + .64 * max(0.,-.249 - skin.x);
  float rootU = .5 - (skin.y - .0035) / rootSpan;
  float rayIndex = 18. * rootU + .23 * sin(22.3 * rootU) + .1 * sin(40.5 * rootU);
  float rayDetail = 1. - smoothstep(.26,.76,fwidth(rayIndex));
  float rayCore = .5 + .5 * cos(6.283185 * rayIndex);
  float finRoot = (1. - smoothstep(-.293,-.251,skin.x + .004 * grain));
  vec3 rootTint = mix(vec3(.34,.303,.209),vec3(.41,.136,.009),male);
  pigment = mix(pigment,rootTint * (.87 + rayDetail * .67 * (rayCore - .5)),finRoot);
  float scalePigment = resolved * (.057 * face - (.16 + .20 * plateSeed + .17 * mineral) * underlap
                        + rim * (.045 + .44 * patchSheen + .15 * mineral) + .15 * tilt * face);
  // Bronze edges on the upper rows fade into the pearly lateral band.
  float bronze = resolved * aboveStripe * (1.0 - .62 * pearlBand) * (1.0 - male);
  float nacre = (1. - male) * (1. - .76 * stripe)
              * (.31 + .69 * smoothstep(.17,.80,grain + .73 * mineral));
  pigment *= 1. + nacre * (.46 * ink + resolved * (.32 * rim - .23 * underlap));
  pigment += bronze * vec3(.125,.062,.008) * (.41 + grain);
  pigment *= 1.0 - bronze * (underlap + .36 * face) * vec3(.23,.32,.46) * (.38 + .80 * grain);
  pigment *= 1.0 + (.14 - .038 * male) * speck * flankScales * flank + mineral * (.34 - .12 * male + .23 * resolved * (.54 + .65 * rim + .39 * face)) * (1.0 - .65 * skull);
  // A translucent amber belly below a deeper lateral band.
  float bandDepth = skin.y + .017 + .015 * (cloud - .5) + .005 * (grain - .5);
  float lateralShade = 1. - smoothstep(.0,.054,abs(bandDepth));
  pigment *= 1. + male * copperSkin * flank * (vec3(.15,.04,-.06)
           - vec3(.16,.23,.13) * lateralShade + vec3(.15,.19,.12) * smoothstep(.01,.077,-bandDepth));
  pigment *= 1. + copperDetail * (.15 * mineral + .25 * speck);
  // Copper gathers below the overlapping edge. Keep the thin upper
  // lip lighter, fading both together as the plates become subpixel.
  float overlapCopper = male * resolved * (.38 + .62 * smoothstep(-.062,.034,skin.y))
                      * (.24 + .81 * smoothstep(.19,.82,grain + .46 * mineral + .28 * (cloud - .5)));
  pigment *= 1.0 + overlapCopper * (vec3(.29,.42,.47) * (rim - .74 * underlap)
             + vec3(.18,.28,.24) * (plateSeed - .5) * (.52 + face));
  diffuseColor.rgb *= pigment * (1.0 + .91 * platePigment + scalePigment - .167 * seam - .21 * nostril);

  float grazing = smoothstep(.08,.34,incidence) * (1.0 - smoothstep(.67,.96,incidence));
  float skinRoughness = 1.16 + .123 * cloud + .067 * dorsal + .073 * grain;
  roughnessFactor *= skinRoughness + resolved * (.060 * underlap - (.038 * face + .075 * rim) * grazing);
  metalnessFactor *= .64;
`,oe=`
  // Separate the blue return of the wet surface from the warmer reflection
  // beneath the scales. Preserve the sharper moving glints added below.
  float amberLayer = male * copperSkin * (1.0 - .68 * shoulder);
  reflectedLight.directSpecular.b *= 1.0 - .65 * amberLayer;
  reflectedLight.indirectSpecular.b *= 1.0 - .61 * amberLayer;
  // Reflective platelets over the dark cheek are tilted toward the gill hinge.
  vec3 cheekNormal = normalize(normal + upAxis * (.20 + .42 * mineral) - forwardAxis * (.12 + .22 * speck + .26 * lip));
  float cheekIncidence = max(0.0,dot(cheekNormal,eyeLine));
  float coverAngle = smoothstep(.15,.48,cheekIncidence) * (1.0 - smoothstep(.67,.98,cheekIncidence));
  float coverProfile = smoothstep(.18,.58,sideView) * (1.0 - .51 * smoothstep(.81,1.0,sideView));
  float coverGlance = cheekColor * (1.0 - fold) * smoothstep(-.080,-.022,skin.y + uneven * 3.0) * (.42 + .58 * coverProfile)
                    * (.43 + .57 * coverAngle) * (.36 + 1.82 * smoothstep(.43,.82,cheekVariation) * (.48 + .95 * grain));
  float cheekFlash = cheekResolve * smoothstep(.59,.89,cheekVariation)
                   * smoothstep(-.07,.33,speck + .35 * (grain - .5));
  coverGlance *= 1. + .84 * cheekFlash;
  float pearlGlance = max(paleFlank * .49,aboveStripe) * (.37 + .63 * sideView)
                    * (.58 + .42 * grazing) * (1.0 - .95 * stripe);
  #if NUM_DIR_LIGHTS > 0
    vec3 key = directionalLights[0].direction;
    vec3 litKey = directionalLights[0].color * fishKeyVisibility;
    vec3 halfVector = normalize(key + eyeLine);
    vec3 scaleNormal = normalize(normal + forwardAxis * (.054 - .14 * rim + .23 * tilt)
                                      + upAxis * (.27 * (plateSeed - .5) + .24 * dot(weight,localV)));
    float alignment = max(0.0,dot(scaleNormal,halfVector));
    float highlight = pow(alignment,21.0) * max(0.0,dot(scaleNormal,key));
    // A broad reflection from the surface, with a narrower glint on individual plates.
    float reflectionBand = pow(max(0.0,dot(normal,halfVector)),mix(9.0,17.0,grain));
    float sparkle = pow(alignment,46.0) * facet * (.24 + .76 * plateSeed);
    vec3 reflection = mix(vec3(.61,.76,.78),vec3(.87,.59,.24),male);
    reflectedLight.directSpecular += litKey * reflection
                                   * (.79 * (.55 + .45 * grazing) * scaleFan * highlight + (.105 + .46 * copperDetail) * sparkle);
    reflectedLight.directSpecular += litKey * reflectionBand * flank * (.76 + .48 * sidePatch) * vec3(.006,.005,.003);
    float cheekGlint = pow(max(0.0,dot(cheekNormal,halfVector)),8.0) * max(0.0,dot(normal,key));
    vec3 blueGreen = mix(vec3(.021,.095,.133),vec3(.029,.157,.112),smoothstep(.42,.85,cheekIncidence));
    reflectedLight.directSpecular += litKey * blueGreen * (coverGlance * cheekGlint * male);
    float pearlGlint = pow(max(0.0,dot(normal,halfVector)),7.0) * max(0.0,dot(normal,key));
    reflectedLight.directSpecular += litKey * vec3(.058,.073,.088)
                                  * (pearlGlance * pearlGlint * (1.0 - male));
  #endif
  #if NUM_HEMI_LIGHTS > 0
    float shadowFlank = flank * smoothstep(-.98,-.72,fishFlank.x) * (1.0 - smoothstep(.13,.74,fishFlank.x));
    vec3 fillTint = pigment * shadowFlank * mix(.19,.20,male);
    // Light reflected from the substrate reaches the curved underside.
    fillTint += ventrum * (pigment * .072 + vec3(.014,.012,.009) * (1.0 - .76 * amberLayer)) * (1.0 - .53 * male * bib);
    reflectedLight.indirectDiffuse += mix(hemisphereLights[0].skyColor, hemisphereLights[0].groundColor, .48 * ventrum) * fillTint;
    vec3 scaleTint = mix(vec3(.54,.68,.72),vec3(.64,.45,.12),male);
    float sideSheen = flank * grazing * (1.0 - .74 * stripe * (1.0 - male)) * (.53 + .47 * sideView);
    reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * scaleTint
                                     * (.17 * scaleFan * (.55 + .45 * grazing) + .018 * sideSheen * (.56 + .44 * chroma));
    // Broken violet and cyan reflections below the lateral band.
    float pin = smoothstep(.43,.85,plateSeed) * smoothstep(.15,.48,mineral + .13 * grain)
              * resolved * (.49 * rim + .22 * face) * paleFlank * nacre
              * (1. - smoothstep(.04,.31,abs(dot(weight,localV) - .42 * tilt)));
    reflectedLight.indirectSpecular += hemisphereLights[0].skyColor
      * mix(vec3(.38,.31,.59),vec3(.22,.53,.61),sideView) * pin * (.48 + grazing);
    vec3 cheekFilm = mix(vec3(.019,.086,.125),vec3(.038,.163,.157),smoothstep(.34,.84,cheekIncidence));
    vec3 pearlFilm = mix(vec3(.086,.115,.125),vec3(.098,.079,.11),smoothstep(.39,.84,incidence));
    reflectedLight.indirectSpecular += hemisphereLights[0].skyColor
                                    * (cheekFilm * coverGlance * male + pearlFilm * pearlGlance * (1.0 - male));
  #endif
`,se=`
  float part = vHoneyFinPart;
  float pectoral = step(2.5, part);
  float caudal = 1.0 - step(.5, part);
  float dorsal = 1.0 - step(.5, abs(part - 1.0));
  float anal = 1.0 - step(.5, abs(part - 2.0));
  float male = honeyMale;
  float rayCount = mix(mix(mix(36.0, 22.0, dorsal), 18.0, caudal), 12.0, pectoral);

  float along = vUv.y;
  float across = vUv.x;
  float sweep = caudal * (.44 * sin((across - .5) * 3.14159) + .17 * sin(across * 7.1))
              + (anal + dorsal) * (.48 + .33 * sin(across * 4.8 + part));
  float spacing = .23 * sin(across * 22.3 + part) + .10 * sin(across * 40.5 - 1.7 * along + part);
  float rayGrid = across * rayCount + along * along * sweep + spacing * (1.0 - .37 * along);
  // The leading dorsal spines rake back towards the tail. Preserve the
  // existing fan at the rear, where the mesh already flares out.
  float maleCrest = dorsal * male * (1.0 - smoothstep(.54,.84,across));
  rayGrid -= maleCrest * smoothstep(.0,.29,across) * along * (1.18 + along * sweep);
  // Spread the anal rays around the middle of the fin, holding both insertions.
  float fanOut = sin(across * 6.283185) * (1.36 + .48 * male);
  rayGrid += anal * along * (fanOut - along * sweep);
  // Pectoral rays curve back from the short attachment line and split
  // toward the translucent trailing edge.
  rayGrid += pectoral * sin(3.14159 * along) * (.24 + .18 * sin(5.4 * across));
  float rayWidth = fwidth(rayGrid);
  float resolveRay = 1.0 - smoothstep(.58,1.30,rayWidth);
  float phase = fract(rayGrid + .5) - .5;
  float id = floor(rayGrid + .5);
  float rayVariation = fract(sin(id * 24.713 + part * 6.77) * 1481.93);
  float rayAxis = phase - (rayVariation - .5) * (.14 + .25 * along * along);
  float softRay = max(caudal + pectoral,smoothstep(.54,.82,across) * (anal + dorsal));
  float split = softRay * smoothstep(.34 + .13 * rayVariation,.91,along);
  float branch = split * (.20 + .12 * rayVariation);
  float distanceToRay = min(abs(rayAxis - branch),abs(rayAxis + branch * .78));
  float thickness = mix(.114,.044,along) * (.75 + .49 * rayVariation);
  float antialias = min(.23,.48 * rayWidth) + .015;
  float ridge = 1.0 - smoothstep(max(0.0,thickness - antialias),thickness + antialias,distanceToRay);
  float shoulder = 1.0 - smoothstep(thickness,.255 + .038 * split,distanceToRay);
  float root = 1.0 - smoothstep(.03,.57,along);
  float ends = smoothstep(.003,.10,across) * (1.0 - smoothstep(.90,.998,across));
  float joints = 8.1 * along + 2.4 * rayVariation * along + id * .38
               + .14 * sin(along * 19.0 + id);
  float joint = .5 + .5 * sin(joints * 6.28318);
  joint = mix(.5,joint,1.0 - smoothstep(.16,.59,fwidth(joints)));
  float rayFace = (.49 + .51 * rayVariation) * (.79 + .21 * joint);
  // A rib shades the membrane beside its core; at distance retain the mean coverage.
  float shaft = mix(.16 + .09 * split,(.72 * ridge + .28 * shoulder) * rayFace,resolveRay);
  shaft *= 1. - pectoral * (.16 + .51 * smoothstep(.38,.98,along));
  // Pigmented basal rays thin into translucent forks at unequal distances.
  float tailFade = caudal * male * smoothstep(.22,.91,along) * (.42 - .24 * rayVariation);
  shaft *= 1. - tailFade;
  float ribWeb = mix(.24,.75 * shoulder + .25 * ridge,resolveRay);

  ribWeb *= 1. - pectoral * (.12 + .36 * along);
  float darkAnal = anal * (1.0 - smoothstep(.40,.75,across));
  float frontDorsal = dorsal * (1.0 - smoothstep(.49,.81,across));
  // A thin translucent fold extends between the harder leading spines.
  float spines = (frontDorsal + .55 * darkAnal) * resolveRay;
  float tipLoss = spines * (1.0 - .23 * male * frontDorsal) * (.154 + .145 * dorsal * (1.0 - male))
                * smoothstep(.0,.39,distanceToRay) * (.64 + .36 * rayVariation);
  // The thin membrane recedes between rays at the edge of the fan.
  tipLoss += softRay * resolveRay * smoothstep(.05,.29,distanceToRay)
           * (.019 + .034 * rayVariation);
  tipLoss += .095 * darkAnal * male * resolveRay * smoothstep(.05,.36,distanceToRay);
  float tipCoverage = 1.0 - smoothstep(.965,1.015,along + tipLoss);
  float goldEdge = smoothstep(.78 - .09 * male * frontDorsal,.934 - .045 * male * frontDorsal,along + .68 * tipLoss);
  float goldSpine = frontDorsal * (.09 * smoothstep(.53,.83,along) + .91 * goldEdge);
  float analTint = darkAnal * (.36 + .64 * smoothstep(.28,.84,along));
  ${W(`finShade`,`vec2(across * 8.7 + .85 * along,along * 6.2 + part * 3.11)`)}
  float membraneGrain = mix(.5,finShade,1.0 - smoothstep(.23,.64,max(fwidth(finShadeUV.x),fwidth(finShadeUV.y))));
  float warmFold = smoothstep(.22,.76,membraneGrain + root * .16);
  vec3 amber = mix(vec3(.367,.169,.052),vec3(.594,.285,.079),warmFold * (.62 + .38 * root));
  vec3 olive = mix(vec3(.347,.333,.231),vec3(.077,.303,.276),analTint * (.67 + .23 * membraneGrain));
  amber = mix(amber,vec3(.314,.168,.051),caudal * smoothstep(.24,.94,along));
  vec3 membrane = mix(olive,amber,male);
  membrane = mix(membrane,vec3(.481,.465,.362),pectoral);
  membrane = mix(membrane,vec3(.025,.036,.027),darkAnal * male * (.89 + .08 * root));
  vec3 rayPigment = mix(vec3(.157,.162,.109),vec3(.213,.123,.066),male);
  rayPigment += caudal * male * vec3(.49,.226,.037) * (.54 + .46 * joint) * (1.0 - .82 * smoothstep(.22,.97,along));
  rayPigment = mix(rayPigment,vec3(.092,.38,.36),analTint * mix(.83,.021 + .28 * smoothstep(.69,.95,rayVariation) * joint,male));
  rayPigment *= 1.0 - .82 * darkAnal * male;
  vec3 dorsalTip = mix(vec3(.42,.46,.289),vec3(1.31,1.14,.035),male) * goldSpine * (.36 + .64 * male);
  float ribGlint = shaft * joint * warmFold * smoothstep(.24,.91,along);
  rayPigment += vec3(.32,.43,.36) * ribGlint * (.76 * dorsal + .48 * anal * (1.0 - male));
  membrane += vec3(.038,.079,.076) * analTint * (1.0 - male) * membraneGrain;
  diffuseColor.rgb = membrane * (.90 + .16 * membraneGrain + .12 * ribWeb)
                   + (rayPigment * (.71 + .29 * warmFold) + dorsalTip * .58) * shaft
                   + dorsalTip * (.55 + .34 * goldEdge * male);

  // The dorsal tips catch the strip above the tank.
  diffuseColor.rgb += vec3(1.17,1.14,.21) * male * goldEdge * dorsal
                    * (.21 + .79 * frontDorsal) * (.27 + .73 * ribWeb);
  // Light passing between the paired branches colors the distal web.
  diffuseColor.rgb += vec3(.18,.073,.009) * caudal * male * (1. - along) * warmFold;
  float web = mix(.22,.34,caudal + .54 * dorsal) + root * .39;
  web += .14 * (anal + dorsal) + .12 * caudal * (1.0 - along);
  web *= 1.0 - .24 * (1.0 - male) * frontDorsal * (1.0 - ribWeb);
  web *= 1.0 - (.37 * frontDorsal + .30 * anal) * (1.0 - ribWeb) * smoothstep(.34,.91,along);
  web *= 1.0 - (.38 + .28 * (1.0 - ribWeb)) * caudal * smoothstep(.18,.94,along);
  web = mix(web,.080 + .150 * root,pectoral);
  // Keep a warm base at the caudal peduncle where the web is thicker.
  membrane *= 1.0 - .12 * along;
  diffuseColor.rgb = mix(diffuseColor.rgb,membrane * 1.16,caudal * root * .51);
  float peduncle = caudal * (1.0 - smoothstep(.0,.46,along));
  diffuseColor.rgb = mix(diffuseColor.rgb,mix(vec3(.32,.296,.226),vec3(.49,.167,.028),male),peduncle * .84);
  // Pigment continues from the flank onto the bases of the unpaired fins.
  float saddle = male * (anal + dorsal) * (1.0 - smoothstep(.28,1.02,along));
  float amberWeb = saddle * (1.0 - darkAnal) * (1.0 - goldEdge);
  diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.73,.256,.004)
                     * (.56 + .51 * ribWeb + .57 * membraneGrain),amberWeb * .79);
  diffuseColor.b *= 1.0 - .75 * male * (caudal + anal * (1.0 - darkAnal));
  float spineTip = smoothstep(.51,.98,along) * shaft * male * (.56 + .86 * joint);
  diffuseColor.rgb += spineTip * (darkAnal + .65 * frontDorsal) * vec3(.48,.74,.58);
  web += .31 * peduncle + .58 * saddle + .36 * male * caudal * (1.0 - along);
  float tailAmber = male * caudal * (1.0 - smoothstep(.16,.76,along));
  diffuseColor.rgb += vec3(.30,.096,.003) * tailAmber * (.54 + ribWeb);
  diffuseColor.rgb *= 1.0 - .32 * male * caudal * along * (1.0 - ribWeb);
  diffuseColor.rgb += vec3(.12,.048,.006) * pectoral * male * (1.0 - along);
  web += .10 * male * pectoral * root;
  web += .38 * male * dorsal * goldEdge;
  diffuseColor.rgb *= 1.0 - male * frontDorsal * goldEdge * vec3(.03,.06,.76);
  // Pale, raised shafts over a thin olive-silver fold. Shade one side of
  // each rib and let the ridges merge as the fin recedes on screen.
  float crestFold = maleCrest * smoothstep(.18,.81,along);
  float ribSide = sin(6.28318 * phase) * resolveRay;
  float crestLight = crestFold * (.26 + .74 * ribWeb);
  diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.41,.51,.32) * (.78 + .41 * membraneGrain),
                         crestFold * (1.0 - .75 * goldEdge) * .78);
  diffuseColor.rgb *= 1.0 - .26 * crestFold * ribSide;
  diffuseColor.rgb += crestLight * vec3(.61,.78,.89) * (1.0 - .70 * goldEdge) * (.69 + .31 * joint);
  web += .32 * crestLight;
  // The turquoise tips stand out most on the female's lower fin.
  diffuseColor.rgb += vec3(.008,.36,.43) * (1. - male) * analTint * (.19 + .87 * shaft + .53 * joint * ribWeb);
  diffuseColor.rgb += vec3(.38,.23,.023) * (1. - male) * shaft * (anal - darkAnal + dorsal)
                    * (.24 + .76 * along) * (.4 + .6 * joint);
  web *= 1. - .55 * tailFade;
  float lessWebAtTips = tipCoverage * (1.0 - smoothstep(.956,.999,along) * (.37 - .25 * shaft));
  diffuseColor.a *= min(1.0,web + .081 * membraneGrain + .17 * ribWeb + .36 * shaft + .42 * goldSpine * male
                    + darkAnal * mix(.12,.26 + .12 * root,male)) * (.74 + .26 * ends) * lessWebAtTips;
`;function ce(e){if(e===`guppy`)return`mix(mix(vec3(1.,.52,.028),vec3(.97,.039,.012),smoothstep(.91,1.09,fishTint)),vec3(.042,.016,.068),
      clamp(smoothstep(.48,.83,sin(vUv.x*mix(38.,70.,smoothstep(.91,1.09,fishTint))+fishTint*21.)*sin(vUv.y*22.))+.52*edge,0.,1.))`;if(e===`danio`)return`mix(vec3(.65,.59,.34),vec3(.027,.066,.18),tail*smoothstep(-.3,.37,cos(23.*vUv.x)))`;if(e===`cherry`)return`
    mix(mix(vec3(.335,.306,.230),vec3(.527,.311,.158),root * .73 + .21 * ray),
        mix(vec3(.368,.135,.079),vec3(.523,.070,.036),.64 * root + .26 * ray),
        smoothstep(.90,1.09,fishTint)*(1.-fishYoung))
  `;if(e===`oto`)return`
    mix(mix(vec3(.342,.340,.266),vec3(.448,.404,.294),(.52 * root + .48 * ray) * (1.0 - .35 * edge)),
        vec3(.151,.164,.110),(tail * .84 + .16 * root)
        * mix(.28,smoothstep(-.22,.40,cos(vUv.y * 20.8 + 2.0 * vUv.x * vUv.x)),
              1.0 - smoothstep(.60,1.62,fwidth(vUv.y * 20.8))) * (.55 + .45 * ray))
  `}var le=.2*.8,ue=class{paths=new Map;detached=new Map;removeNitrogen;restoreNitrogen;detach(e){let t=this.paths.get(e);if(!t)return;let n=t.map(e=>e.w);this.paths.delete(e);let r=n.reduce((e,t)=>e+t,0)*le,i=r?this.removeNitrogen?.(r)??0:0;this.detached.set(e,{values:n,nitrogen:i}),this.detached.size>20&&this.detached.delete(this.detached.keys().next().value)}register(e,t){let n=this.detached.get(e),r=this.paths.get(e);this.paths.set(e,t.map(({point:t},i)=>new x(t.x,t.y,t.z,r?.[i].w??n?.values[i]??(e.startsWith(`branch/`)?0:.55)))),n&&(this.detached.delete(e),this.restoreNitrogen?.(n.nitrogen))}bind(e,t){if(!this.paths.size)return;let n=t?this.paths.get(t):[...this.paths.values()].flat(),r=e.onBeforeCompile,i=e.customProgramCacheKey();e.customProgramCacheKey=()=>i+`-film-`+n.length,e.onBeforeCompile=(t,i)=>{r.call(e,t,i),t.uniforms.woodFilm={value:n},t.fragmentShader=`uniform vec4 woodFilm[`+n.length+`];
`+t.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
          #include <metalnessmap_fragment>
          for (int j=0; j<${n.length}; j+=9) {
            vec3 radial = habitatWorld - woodFilm[j+4].xyz;
            if (dot(radial,radial) > .0256) continue;
            float weight = 0., cover = 0.;
            for (int i=0; i<9; i++) {
              vec4 cell = woodFilm[j+i];
              vec3 d = habitatWorld - cell.xyz;
              float w = 1. - smoothstep(.00004,.0016,dot(d,d));
              weight += w;
              cover += w * cell.w;
            }
            float stain = cover / max(1.,weight) * (.65 + .35 * bark.r);
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.052,.089,.020),stain * .74);
            roughnessFactor = mix(roughnessFactor,.74,stain);
          }
        `)},e.needsUpdate=!0}snapshot(){return Object.fromEntries([...this.paths].map(([e,t])=>[e,t.map(e=>e.w)]))}load(e){for(let[t,n]of this.paths){let r=e?.[t];Array.isArray(r)&&r.length===n.length&&r.every(e=>Number.isFinite(e)&&e>=0&&e<=1)&&n.forEach((e,t)=>{e.w=r[t]})}}get areaCm2(){let e=0;for(let t of this.paths.values())for(let n of t)e+=n.w;return e*le}density(e){let t=this.paths.get(e);return t?t.reduce((e,t)=>e+t.w,0)/t.length:0}evolve(e,t){for(let n of this.paths.values())for(let r of n)r.w=g.clamp(r.w*e+t,0,1)}graze(e,t,n){let r=this.paths.get(e);if(!r||!(n>0))return 0;let i=0;for(let e of r){let r=Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z),a=1-g.smoothstep(r,0,.04),o=e.w*Math.exp(-n*a);i+=e.w-o,e.w=o}return i*le}},de=[.06,.008,.1,.009,.14,.008,.19,.012,.25,.019,.31,.024,.37,.033,.42,.042,.46,.048],fe=new T(0,-.15,-1).normalize();function pe(e){let t=e.geometry,n=t.getAttribute(`position`),r=t.index,i=r?.count??n.count,a=new T,o=[];for(let t=0;t<i;t+=G){let s=new D,c=Math.min(i,t+G);for(let e=t;e<c;e++)s.expandByPoint(a.fromBufferAttribute(n,r?r.getX(e):e));o.push(s.applyMatrix4(e.matrixWorld).expandByScalar(1e-6))}return o}var G=384,me=class{blocks=new Map;cast(e,t){let n=this.blocks.get(e);if(!n)return this.ray.intersectObject(e,!1,t);let r=e.geometry,{start:i,count:a}=r.drawRange;try{for(let i=0;i<n.length;i++)this.ray.ray.intersectsBox(n[i])&&(r.setDrawRange(i*G,G),e.raycast(this.ray,t))}finally{r.setDrawRange(i,a)}return t.sort((e,t)=>e.distance-t.distance)}woodFilm=new ue;sites=[];ray=new d;normalMatrix=new p;from=new T;along=new T;constructor(e){e.updateMatrixWorld(!0);let t=e.getObjectByName(`Front glass panel`);if(t instanceof h&&t.geometry instanceof A){let e=t.geometry.parameters.width-i*2,n=t.getWorldPosition(this.from).z-e*.48;for(let[e,t,r]of[[.48,1.36,.38],[1.72,1.94,-.68],[-.67,1.88,.84],[2.63,1.02,.48],[.54,.78,-.73],[-.55,.94,.41],[1.43,.73,-.31],[2.83,1.65,-.22]])this.sites.push({id:this.sites.length,kind:`glass`,normal:new T(0,0,-1),point:new T(e,t,n),tangent:new T(r,1,0).normalize()})}let n=[`Twisted driftwood`,`Low weathered driftwood`].map(t=>e.getObjectByName(t)).filter(e=>e instanceof h);for(let e of n)this.blocks.set(e,pe(e));for(let[e,t]of[[.26,2.94],[-1.19,2.74],[-.26,2.89],[-2.15,2.29],[3.88,1.08]]){this.ray.set(this.from.set(e,t,o+.4),fe);let r=[];for(let e of n)this.cast(e,r);let i=r[0];if(!i?.normal||!(i.object instanceof h))continue;let a=i.point,c=i.normal.clone().applyNormalMatrix(this.normalMatrix.getNormalMatrix(i.object.matrixWorld));if(c.z<.32||a.y<s(a.x,a.z)+.16)continue;let l=new T(.96,e<1.57?.34:.03,-.17);l.addScaledVector(c,-l.dot(c)).normalize();let u=a.clone().addScaledVector(l,-.26),d=this.project(i.object,u,c);if(!d||Math.abs(d.point.clone().sub(u).dot(c))>.045||this.sites.some(e=>e.kind===`wood`&&e.point.distanceToSquared(a)<.46**2))continue;let f=[i.object.name,e,t].join(`/`);this.addPath(i.object,f,a,c,l)}this.blocks.clear();for(let e of new Set(n.flatMap(e=>e.material)))this.woodFilm.bind(e);this.syncBranches(e)}addPath(e,t,n,r,i){let a=[],o=[];for(let t=-27;t<=4;t++){let s=n.clone().addScaledVector(i,t*.02),c=this.project(e,s,r);if(!c?.normal){a.push(-.16);continue}if(a.push(c.point.clone().sub(s).dot(r)),t<-4)continue;let l=c.normal.clone().applyNormalMatrix(this.normalMatrix.getNormalMatrix(e.matrixWorld));l.dot(r)>.64&&o.push({point:c.point,normal:l})}if(o.length===9)return this.woodFilm.register(t,o),t.startsWith(`branch/`)&&a.some((e,t)=>{let a=n.clone().addScaledVector(i,(t-27)*.02).addScaledVector(r,e);return a.y<s(a.x,a.z)+.04})||this.sites.push({id:this.sites.length,kind:`wood`,woodKey:t,point:n,normal:r,tangent:i,trail:o,heights:a}),!0}branches=new Map;syncBranches(e){let t=new Map;e.traverse(e=>{e instanceof h&&e.userData.woodKey&&t.set(e.userData.woodKey,e)});for(let[e,n]of this.branches){if(n===t.get(e))continue;let r=this.sites.findIndex(t=>t.woodKey===e);r>=0&&this.sites.splice(r,1),t.has(e)||this.woodFilm.detach(e)}for(let[e,n]of t){if(this.branches.get(e)===n)continue;let{center:t,front:r,along:i}=n.userData.stem;for(let a of[0,.06,-.06,.12]){let o=t.clone().addScaledVector(i,a);this.ray.set(this.from.copy(o).addScaledVector(r,.35),this.along.copy(r).negate());let s=this.ray.intersectObject(n,!1)[0];if(!s?.normal||s.distance>.35)continue;let c=s.normal.clone().applyNormalMatrix(this.normalMatrix.getNormalMatrix(n.matrixWorld));if(c.dot(r)<.52)continue;let l=i.clone().addScaledVector(c,-i.dot(c)).normalize(),u=s.point.clone().addScaledVector(l,-.26),d=this.project(n,u,c);if(!(!d||Math.abs(d.point.clone().sub(u).dot(c))>.065)&&this.addPath(n,e,s.point,c,l)){for(let t of[n.material].flat())this.woodFilm.bind(t,e);break}}}this.branches=t}sample(e,t,n,r){if(n.copy(e.point).addScaledVector(e.tangent,t),r.copy(e.normal),!e.trail)return;let i=g.clamp(t/.02+4,0,8),a=Math.min(7,Math.floor(i)),o=i-a;n.copy(e.trail[a].point).lerp(e.trail[a+1].point,o),r.copy(e.trail[a].normal).lerp(e.trail[a+1].normal,o).normalize()}supportSlope(e,t,n){if(!e.heights)return 0;let r=this.heightAt(e.heights,t),i=-.28;for(let a=0;a<de.length;a+=2){let o=de[a]*n,s=this.heightAt(e.heights,t-o);i=Math.max(i,(s-r-de[a+1]*n+.005)/o)}return Math.min(.4,i)}heightAt(e,t){let n=g.clamp(t/.02+27,0,e.length-1),r=Math.min(e.length-2,Math.floor(n));return g.lerp(e[r],e[r+1],n-r)}project(e,t,n){return this.from.copy(t).addScaledVector(n,.24),this.along.copy(n).negate(),this.ray.set(this.from,this.along),this.cast(e,[]).find(e=>e.distance<.44)}};function K(e,t,n,r,s){let c=0;if(s)for(let r of s){let a=n-r.z;if(a<0||a>=1)continue;let s=Math.sqrt((e-r.x)**2+(t-r.y)**2+4e-4)-.91*a;if(Math.abs(s)>.56)continue;let l=g.smoothstep(a,0,.075)*(1-g.smoothstep(a,.17,1))*g.smoothstep(Math.min(i-Math.abs(e),o-Math.abs(t)),.025,.24);c+=.0019*l*Math.exp(-18*s*s)*Math.cos(11*s)}let l=(.55+.45*r)*n,u=Math.hypot((e-4.75)*.73,(t+1.6)*1.34),d=r*Math.exp(-u*1.7)*g.smoothstep(u,.01,.17);return a+c+.02*Math.sin(e*2.2+t*1.05+.77*l)+.011*Math.sin(e*1.29-t*3.25-1.12*l+.9)+.009*Math.sin(e*3.65+t*1.87+.61*l-.43)+.006*Math.sin(-e*2.65+t*4.79-.98*l+1.7)+.019*d*Math.sin(u*15.4-n*(2.2+r*2.2))}var q=Math.PI*2,he=.224,ge=.28,_e=.26,ve=.245,ye=.24,be=.035,xe=.0155,J=new T(0,1,0),Y=g.clamp,X=g.lerp,Z=g.damp,Se=[[-.237,.001,.023,.011],[-.211,.001,.02,.016],[-.17,.003,.029,.023],[-.123,.003,.044,.033],[-.07,.004,.063,.046],[-.01,0,.077,.056],[.054,-.004,.078,.056],[.106,-.007,.065,.051],[.151,-.008,.046,.043],[.182,-.008,.034,.034],[.207,-.007,.024,.023],[.219,-.007,.016,.015],[he,-.009,.009,.011],[.228,-.009,.001,.002]];function Ce(e,t,n,r,i){return .5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*i*i+(-e+3*t-3*n+r)*i*i*i)}function we(e,t,n,r){if(e*t<=0)return 0;let i=2*r+n,a=r+2*n;return(i+a)/(i/e+a/t)}function Te(e,t,n,r,i,a){let o=t[0]-e[0],s=n[0]-t[0],c=r[0]-n[0],l=(n[i]-t[i])/s,u=o>0?we((t[i]-e[i])/o,l,o,s):l,d=c>0?we(l,(r[i]-n[i])/c,s,c):l,f=a*a*(3-2*a);return X(t[i],n[i],f)+s*a*(1-a)*(u*(1-a)-d*a)}function Ee(e){let t=e.kind===`honey`,n=e.sections??Se,r=t||e.kind===`tetra`,i=r?n.map(([e,t,n,r])=>[e,t+n,t-n,r]):n,a=t?42:e.kind===`tetra`?28:24,o=t?5:e.kind===`rasbora`?4:3,s=t||e.kind===`rasbora`||e.kind===`tetra`,c=(i.length-1)*o,l=[],u=[],d=[];for(let n=0;n<=c;n++){let f=Math.min(Math.floor(n/o),i.length-2),p=n/o-f,m=i[Math.max(0,f-1)],h=i[f],_=i[f+1],v=i[Math.min(i.length-1,f+2)],y=X(h[0],_[0],p),b=s?Te(m,h,_,v,1,p):Ce(m[1],h[1],_[1],v[1],p),x=s?Te(m,h,_,v,2,p):Ce(m[2],h[2],_[2],v[2],p),S=r?(b+x)*.5:b,C=r?(b-x)*.5:x,w=s?Te(m,h,_,v,3,p):Ce(m[3],h[3],_[3],v[3],p);for(let r=0;r<a;r++){let i=q*r/a,o=Math.cos(i),s=Math.sin(i),f=S+C*(e.kind===`oto`&&o<0?o*(1-(.38-.29*g.smoothstep(y,.117,.19))*g.smoothstep(-o,.2,1)):o),[p,m]=e.eye,h=Math.hypot(y-p,f-m)/e.eyeRadius,_=1-g.smoothstep(h,.7234,1.2766),v=g.smoothstep(Math.abs(s),.79,.99),b=w*Math.abs(s)-_*v*.0046;if(e.kind===`tetra`){let e=y-(.114+.2*f+4.7*f*f),t=Math.exp(-(((e-.016)/.019)**2));b+=.0033*t*v}if(t){let e=f+.023,t=y-(.119+.079*e+7.4*e**2),n=1-g.smoothstep(Math.abs(e),.04,.081),r=g.smoothstep(Math.abs(s),.3,.81),i=.0039*Math.exp(-(((t-.021)/.034)**2)),a=.0013*Math.exp(-((t/.007)**2)),c=g.smoothstep(-o,.25,.95),l=.0011*Math.exp(-(((y-.245)/.0053)**2+((f-.036)/.0036)**2));b=b*(1-.085*c)+(i-a)*n*r-l*v}let x=e.kind===`tetra`?1-g.smoothstep(y,-.237,-.216):e.kind===`rasbora`?1-g.smoothstep(y,-.241,-.219):0;if(l.push(y-x*.01*s**2,f,b*Math.sign(s)),u.push(o,s),n<c){let e=n*a+r,t=n*a+(r+1)%a;d.push(e,t,e+a,t,t+a,e+a)}}}if(e.kind===`tetra`||e.kind===`rasbora`){let t=l.length/3;e.kind===`rasbora`?l.push(-.254,.004,0):l.push(-.249,.001,0),u.push(0,0);for(let e=0;e<a;e++)d.push(e,t,(e+1)%a)}if(e.kind===`rasbora`){let t=l.length/3;l.push(.242,e.mouth[1],0),u.push(0,0);for(let e=0;e<a;e++)d.push(c*a+e,c*a+(e+1)%a,t)}if(t){let e=l.length/3,t=e+1;l.push(i[0][0]-.004,.004,0,i[i.length-1][0],.021,0),u.push(0,0,0,0);for(let n=0;n<a;n++){let r=(n+1)%a;d.push(n,e,r,c*a+n,c*a+r,t)}}let f=new j;return f.setAttribute(`position`,new P(l,3)),f.setAttribute(`fishProfile`,new P(u,2)),f.setIndex(d),f.computeVertexNormals(),f}function De(e){let t=[],n=[],r=[],i=[],a=e.kind===`honey`,o=a?30:e.kind===`cherry`?32:16,s=a?10:7;function c(e,c,l,u,d,f=0){let p=t.length/3,m=new M(l.map(e=>new T(...e))),h=d&&new M(d.map(e=>new T(...e))),g=new T;for(let l=0;l<=o;l++){let d=l/o,_=m.getPoint(d);h?h.getPoint(d,g):g.set(X(e[0],c[0],d),X(e[1],c[1],d),X(e[2],c[2],d));for(let e=0;e<=s;e++){let c=e/s,m=Math.sin(Math.PI*c)*Math.sin(Math.PI*d);if(t.push(X(g.x,_.x,c),X(g.y,_.y,c),X(g.z,_.z,c)+u*m),n.push(d,c),a&&i.push(f),l<o&&e<s){let t=p+l*(s+1)+e,n=t+s+1;r.push(t,n,t+1,t+1,n,n+1)}}}}if(e.fins)for(let[t,n]of e.fins.entries())c(n.front,n.back,n.outline,n.camber??0,n.root,t);else{c([-.222,.019,0],[-.222,-.017,0],[[-.231,.022,0],[-.268,.037,.003],[-.301,.064,.005],[-.322,.076,.005],[-.329,.058,.004],[-.316,.026,.002],[-.286,.002,0],[-.313,-.022,-.002],[-.326,-.057,-.005],[-.318,-.079,-.006],[-.294,-.069,-.004],[-.267,-.035,-.002],[-.231,-.02,0]],.003),c([.001,.07,0],[-.083,.048,0],[[.001,.074,0],[-.033,.089,.002],[-.076,.12,.003],[-.102,.134,.003],[-.083,.106,.002],[-.076,.082,.001],[-.083,.049,0]],.003),c([-.041,-.061,0],[-.182,-.016,0],[[-.042,-.07,0],[-.083,-.098,.003],[-.102,-.079,.002],[-.128,-.054,.001],[-.182,-.022,0]],-.007,[[-.041,-.061,0],[-.08,-.047,0],[-.119,-.032,0],[-.153,-.022,0],[-.182,-.016,0]]),c([-.14,.033,0],[-.191,.019,0],[[-.14,.034,0],[-.166,.041,.002],[-.19,.034,.001],[-.193,.02,0]],.002);for(let e of[-1,1])c([.109,-.017,e*.048],[.066,-.038,e*.048],[[.106,-.018,e*.05],[.03,-.053,e*.089],[-.004,-.074,e*.087],[.01,-.078,e*.067],[.046,-.057,e*.054],[.067,-.04,e*.049]],e*.008),c([.008,-.066,e*.02],[-.025,-.063,e*.026],[[.006,-.068,e*.02],[-.028,-.094,e*.044],[-.056,-.108,e*.041],[-.046,-.087,e*.031],[-.026,-.065,e*.026]],e*.003)}let l=new j;return l.setAttribute(`position`,new P(t,3)),l.setAttribute(`uv`,new P(n,2)),a&&l.setAttribute(`honeyFinPart`,new P(i,1)),l.setIndex(r),l.computeVertexNormals(),l}var Oe=.953,ke=new T(0,0,1),Ae=[`x`,`z`],Q=24,$=50,je=[-1,1].map(e=>{let t=new M([new T(.139,-.084,e*.021),new T(.134+e*.026,-.135,e*.041),new T(.11+e*.053,-.196+e*.01,e*.056),new T(.069+e*.085,-.255+e*.024,e*.065),new T(.009+e*.124,-.311+e*.046,e*.072)]);return{side:e,curve:t,centers:t.getSpacedPoints(Q)}});function Me(e){let t=[],n=e.kind===`honey`,r=e.eyeRadius,i=new C(n?264200:659728),a=new C(n?7502952:5857880),o=new C(n?0xd8be81:9544336),s=new C(n?6511686:7635821),c=new C(n?5203037:9016711);for(let l of[-1,1]){let u=new O(r,28,18),d=n?Oe:e.kind===`tetra`?.85:1.04;if(u.scale(1,d,n?.245:.25),e.kind===`tetra`||e.kind===`rasbora`||e.kind===`cory`||e.kind===`oto`){let e=u.attributes.normal,t=new T;for(let n=0;n<e.count;n++)t.fromBufferAttribute(e,n),t.z*=.32,t.normalize(),e.setXYZ(n,t.x,t.y,t.z)}let f=u.attributes.position,p=new Float32Array(f.count*3),m=new C,h=new C;for(let e=0;e<f.count;e++){let t=f.getX(e),l=f.getY(e)/d,u=Math.hypot(t,l)/r,_=Math.atan2(l,t),v=.6*Math.cos(3*_-.42)+.28*Math.cos(9*_+1.2)+(n?.17*Math.sin(_*37):0),y=g.smoothstep(Math.sin(_),-.26,.94)*g.smoothstep(v,-.49,.59),b=(n?.651:.62)+.02*Math.cos(_*3+.2)+.012*Math.sin(_*7);h.copy(s).lerp(c,g.smoothstep(-l/r,.03,.89)),m.copy(a).lerp(o,.68*y),m.lerp(h,g.smoothstep(u,.79,.99)),m.lerp(i,1-g.smoothstep(u,b-.042,b+.072)),m.toArray(p,e*3)}e.kind===`oto`&&u.rotateX(-l*.62),u.rotateY(l*e.eyeLay),u.translate(e.eye[0],e.eye[1],l*e.eye[2]),u.setAttribute(`color`,new k(p,3)),n&&u.setAttribute(`honeyFeeler`,new P(new Float32Array(f.count),1)),t.push(u)}if(e.kind===`cory`)for(let e of[-1,1])for(let n of[.047,.029]){let r=new T(.202,-.052,e*(n>.04?.014:.008)),i=r.clone().add(new T(n*(n>.04?.19:.82),-n*.88,e*n*.53)),a=r.clone().lerp(i,.44).add(new T(.009,-.002,e*.007)),o=new M([r,a,i]),s=new w(o,8,.0025,5),c=s.attributes.position,l=new T,u=o.getPoints(8),d=new Float32Array(c.count*3),f=new C(0xacac91);for(let e=0;e<c.count;e++){let t=Math.floor(e/6);l.fromBufferAttribute(c,e).lerp(u[t],t/8*.86),c.setXYZ(e,l.x,l.y,l.z),f.toArray(d,e*3)}s.setAttribute(`color`,new k(d,3)),t.push(s)}if(n){let e=new C(0xd2ded3),n=new C(0xa99e76);for(let r of[-1,1]){let{curve:i,centers:a}=je[r<0?0:1],o=Q,s=new w(i,o,.00315,6),c=s.attributes.position,l=new T,u=new C,d=new Float32Array(c.count*3),f=new Float32Array(c.count);for(let t=0;t<c.count;t++){let r=Math.floor(t/7),i=r/o;l.fromBufferAttribute(c,t).lerp(a[r],i**1.5*.69),c.setXYZ(t,l.x,l.y,l.z),u.copy(n).lerp(e,g.smoothstep(i,.03,.41)).toArray(d,t*3),f[t]=i}s.computeVertexNormals(),s.setAttribute(`color`,new k(d,3)),s.setAttribute(`honeyFeeler`,new P(f,1)),t.push(s)}}let l=ee(t);for(let e of t)e.dispose();return l}function Ne(e){let[t,n]=e.mouth,r=[],i=[],a=[0,.16,.26,.35,.43,.58,.72,.81,.9,.96,1,.95,.84,.73],o=[-.003,-.0018,5e-4,-4e-4,.0013,.0016,.0027,.0024,.003,.0016,-.001,-.005,-.013,-.026];for(let[s,c]of a.entries())for(let a=0;a<40;a++){let l=q*a/40,u=Math.cos(l),d=Math.sin(l),f=Math.max(0,-o[s]-.001)*.46;if(r.push(t+c*(u*.024-.0065*(1-u))-f,n-o[s],c*d*e.mouthSpan*(1.27-.22*u)),s===0)continue;let p=s*40+a,m=s*40+(a+1)%40;i.push(p-40,p,m,m,m-40,p-40)}let s=new j;return s.setAttribute(`position`,new P(r,3)),s.setAttribute(`color`,new P(new Float32Array(r.length).fill(1),3)),s.setIndex(i),s.computeVertexNormals(),s}function Pe(e){let t=[],n=[],r=[],i=e.kind===`rasbora`||e.kind===`cherry`||e.kind===`honey`;if(e.kind===`oto`)return Ne(e);let a=e.kind===`honey`,o=a?32:20,s=-Math.sin(e.mouthAngle),c=Math.cos(e.mouthAngle),l=c,u=-s,[d,f,p]=e.mouth,m=new C(i?2824725:2167567),h=new C(e.kind===`rasbora`?0xd59979:a?0xb88a63:i?7561287:0x9c9f84),g=a?[0,.43,.66,.76,.92,1.24]:[.02,.77,.95,1],_=[.001,.0025,.004,.0055,.005,-.008],v=[0,.01,.09,.78,.94,.32];for(let[y,b]of g.entries())for(let x=0;x<o;x++){let S=q*x/o,C=Math.sin(S),w=Math.cos(S),T=w*b*e.jawTravel*(i?w>0?.38:.48:.45),E=a?_[y]-.009*(C*b)**2:e.kind===`rasbora`?.0022+b*.0012-(C*b)**2*.0062-Math.max(0,-w)*b*.001:i?-.0015+b*.006-(Math.abs(C)*b)**1.7*.016-Math.max(0,-w)*b*.002:.003+b*.004;t.push(d+s*T+l*E,f+c*T+u*E,p+C*b*e.mouthSpan*(a?.89:e.kind===`rasbora`?.83:1));let D=a?v[y]:e.kind===`rasbora`?y===3?.66:y===2?.29:y===1?.04:0:i?y===3?.17+.12*Math.max(0,-w):y===2?.065:0:y===3?.41:y===2?.13:0,O=m.clone().lerp(h,D);if(n.push(O.r,O.g,O.b),y===g.length-1)continue;let k=y*o+x,A=y*o+(x+1)%o;r.push(k,k+o,A,A,k+o,A+o)}let y=new j;return y.setAttribute(`position`,new P(t,3)),y.setAttribute(`color`,new P(n,3)),y.setIndex(r),y.computeVertexNormals(),y}var Fe=(e,t,n)=>`
  attribute vec4 fishMotion;
  attribute vec3 fishJawAndCondition;
  #define fishJaw fishJawAndCondition.x
  varying vec3 fishRest;
  varying float fishTint;
  varying float fishYoung;
  varying float fishMouthOpen;
  ${t||e||n?`attribute vec4 fishAccent;`:``}
  ${e?`attribute vec4 honeyFinAction; uniform float fishAnimTime; varying float honeyMale;`:``}
  ${e||n||t?`
    // Unit tangents preserve length as the body bends. The head and jaws
    // stay rigid ahead of the gill cover; the tail follows a delayed turn.
    ${e?`
    // The supported tail ends at the last body section (x = -.293).
    const float peduncleT = (.15 + .293) / .55;
    float tailFlex(float t) {
      float u = max(0., (t - peduncleT) * (.55 / .098));
      return u * u * (1.65 - .65 * u);
    }
    float honeyWavePhase(float t) {
      return fishMotion.x + 1.04 - (5.07 + .27 * fishMotion.w) * t
           - tailFlex(t) * (.72 + .50 * fishMotion.y + .16 * fishAccent.w);
    }
    `:``}
    vec2 spineTangent(float t) {
      ${t?`
      // The shoulder leads a turn. The caudal web catches up after
      // the peduncle, even when thrust is released mid-stroke.
      float rear = smoothstep(.35,.99,t);
      float web = max(0.0,(t - .68) / .32);
      float lag = mix(fishMotion.z,fishAccent.x,rear);
      float bend = t * (.30 + .35 * t) * lag;
      float phase = fishMotion.x + 1.42 - t * (4.79 + .55 * fishMotion.w)
                  - web * web * (.15 + .23 * fishMotion.y);
      float stroke = t * (.32 * sin(phase) - .84 * t * cos(phase));
      return normalize(vec2(1.0,-bend - stroke * fishMotion.y));
      `:n?`
      // The trunk stabilises the head, with most thrust generated
      // behind the dorsal fin. The fork follows the peduncle.
      float rear = smoothstep(.33,.96,t);
      float turn = mix(fishMotion.z,fishAccent.x,rear);
      float wave = sin(fishMotion.x + 1.13 - t * (4.73 + .29 * fishMotion.w) - .32 * rear);
      float stroke = fishMotion.y * wave * (.13 + 1.16 * t);
      return normalize(vec2(1.0,-t * (.96 * turn + stroke)));
      `:`
      float follow = smoothstep(.18,.94,t);
      // Lead into a turn at the shoulder and let the rear keep the
      // previous heading during the first part of the recovery.
      float lead = (fishMotion.z - fishAccent.x) * (1.0 - follow);
      float turn = mix(fishMotion.z,fishAccent.x,follow) + .46 * lead;
      turn += .44 * tailFlex(t) * clamp(fishAccent.x - fishMotion.z,-.78,.78);
      float wave = sin(honeyWavePhase(t));
      float stroke = fishMotion.y * wave * (.28 + 1.18 * t);
      return normalize(vec2(1.0,-t * (1.19 * turn + stroke)));
      `}
    }
    vec2 trunkOffset(float t) {
      // Four-point Gauss-Legendre integration of the centerline from the
      // shoulder. The same mapping is used for the body and every fin root.
      vec2 mean = .17392742 * (spineTangent(.06943184*t) + spineTangent(.93056816*t))
                + .32607258 * (spineTangent(.33000948*t) + spineTangent(.66999052*t));
      return .55 * t * (vec2(1.0,0.0) - mean);
    }
    vec2 spineOffset(float t) {
      ${e?`
      // Integrate the free web separately so the bend starts at the
      // peduncle and cannot stretch the rays during a stroke reversal.
      if (t > peduncleT) {
        float span = t - peduncleT;
        vec2 mean = .5 * (spineTangent(peduncleT + .21132487 * span)
                        + spineTangent(peduncleT + .78867513 * span));
        return trunkOffset(peduncleT) + .55 * span * (vec2(1.,0.) - mean);
      }
      `:``}
      return trunkOffset(t);
    }
  `:`
    float fishBend(float x) {
      return clamp((.149 - x) / .512, 0.0, 1.0);
    }
    float fishDisplacement(float x) {
      float back = fishBend(x);
      float phase = fishMotion.x + x * (8.7 + fishMotion.w);
      float wave = sin(phase);
      return .082 * fishMotion.y * back * back * wave
           + .105 * fishMotion.z * back * back * (.64 + .36 * back);
    }
    float fishSlope(float x) {
      return (fishDisplacement(x + .001) - fishDisplacement(x - .001)) * 500.0;
    }
  `}
  mat2 fishCrossTurn(float slope) {
    return mat2(1.0, slope, -slope, 1.0) * inversesqrt(1.0 + slope * slope);
  }
`,Ie=e=>`
  float flank = smoothstep(.30, .88, abs(fishFlank.y));
  float belly = 1.0 - smoothstep(-.76, -.10, fishFlank.x);
  float backTint = smoothstep(.22, .94, fishFlank.x);
  float flankNoise = sin(fishRest.x * 129.0 + sin(fishRest.y * 137.0) * 1.44)
                   * sin(fishRest.y * 137.0 - fishRest.x * 22.0);
  float detail = 1.0 - smoothstep(.35, 1.1, fwidth(fishRest.y) * 133.0);
  float gillX = .114 + .34 * fishRest.y + 5.0 * (fishRest.y - .016) * (fishRest.y - .016);
  float gill = (1.0 - smoothstep(.002, .011, abs(fishRest.x - gillX))) * flank;
  vec3 pigment;
  ${e===`rasbora`?`
    // Stagger the plates and fade them before a row becomes subpixel.
    vec2 rows = fishRest.xy * vec2(52.0,58.0);
    rows.y -= .40 * sin(fishRest.x * 13.0) + .13 * sin(rows.x * 1.71);
    rows.x += .17 * sin(rows.y * 1.23 + fishTint * 9.0);
    float footprint = max(fwidth(rows.x),fwidth(rows.y));
    rows.x += .5 * floor(rows.y) - .22 * rows.y;
    float seed = fract(52.982919 * fract(dot(floor(rows),vec2(.06711056,.00583715))));
    vec2 cell = fract(rows) - .5;
    // Taper per-plate variation before the cell boundary, so the hash never
    // prints a rectangular grid across the shoulder in macro views.
    float plateFace = 1.0 - smoothstep(.095,.25,dot(cell,cell));
    seed = mix(.5,seed,plateFace);
    float seam = cell.x + .31 - 1.15 * cell.y * cell.y + .081 * (seed - .5);
    float resolved = flank * (1.0 - smoothstep(.14,.53,footprint)) * (1.0 - smoothstep(.09,.14,fishRest.x));
    float ridge = (1.0 - smoothstep(.024,.13,abs(seam))) * (1.0 - smoothstep(.25,.5,abs(cell.y)));
    float plate = resolved * (.23 * (seed - .5) + .073 * ridge);
    float tapered = clamp((fishRest.x + .24)/.23,0.0,1.0);
    float wedgeAngle = smoothstep(.91,1.09,fishTint)-.5;
    float wedgeTop = .008 + pow(tapered,1.67+.80*wedgeAngle) * .052 - .007 * smoothstep(-.042,-.012,fishRest.x) + plate * .019;
    float wedgeBottom = -.004 - pow(tapered,2.20+1.12*wedgeAngle) * .075 + .014 * smoothstep(-.041,-.009,fishRest.x) + plate * .021;
    float edge = -.012 + .027*wedgeAngle + .009 * smoothstep(-.03,.035,fishRest.y) - .021 * smoothstep(.026,.068,fishRest.y) + fishRest.y * .074 + .004 * sin(fishRest.y * 51.0) + plate * .024;
    float wedge = (1.0 - smoothstep(edge - .006, edge + .005, fishRest.x))
                * smoothstep(wedgeBottom - .005, wedgeBottom + .006, fishRest.y)
                * (1.0 - smoothstep(wedgeTop - .004, wedgeTop + .007, fishRest.y))
                * smoothstep(.12, .70, abs(fishFlank.y));
    float cheek = smoothstep(.091,.138,fishRest.x) * (1.0 - smoothstep(.013,.049,fishRest.y));
    float pearl = flank * (1.0 - smoothstep(.003,.064,abs(fishRest.y + .016)));
    pigment = mix(vec3(.525,.165,.067),vec3(.57,.49,.362),belly * .78);
    pigment = mix(pigment,vec3(.47,.464,.425),.48 * pearl + .31 * cheek);
    pigment = mix(pigment,vec3(.186,.086,.046),backTint * .83);
    pigment = mix(pigment,mix(vec3(.006,.003,.011),vec3(.023,.012,.029),backTint),.998 * wedge);
    // Fine mottling stays in rest space. Filter it out at tank distance.
    ${W(`malar`,`mat2(.89,.46,-.46,.89) * fishRest.xy * vec2(355.,425.) + fishTint * 35.0`)}
    float micro = (malar - .5)
                * (1.0 - smoothstep(.38,1.09,max(fwidth(malarUV.x),fwidth(malarUV.y))));
    // The rose mantle wraps over a reflective silver band, leaving a pale rim above the wedge.
    float mantle = smoothstep(-.015,.060,fishRest.y + .009 * micro) * smoothstep(-.235,-.113,fishRest.x)
                 * mix(.57,.95,smoothstep(.92,1.08,fishTint));
    float copperLine = smoothstep(-.256,-.213,fishRest.x) * (1.0 - smoothstep(-.17,-.11,fishRest.x));
    float caudal = 1.0 - smoothstep(-.212,-.111,fishRest.x);
    pigment = mix(pigment,vec3(.96,.20,.024),caudal * (1.0 - wedge));
    pigment *= 1.0 + .94 * plate - .53 * gill + .29 * micro;
    pigment = mix(pigment,vec3(.37,.037,.051),mantle * .88 * (1.0 - wedge));
    pigment += vec3(.42,.19,.026) * copperLine * (1.0 - wedge);
    // Light collects on the curved overlap, not around a circular spot.
    float rim = (1. - smoothstep(.02,.21,abs(seam - .11))) * (1. - smoothstep(.19,.49,abs(cell.y)));
    float facets = (.23 + .77 * seed) * resolved * rim;
    float chin = smoothstep(.11,.19,fishRest.x);
    pigment = mix(pigment,vec3(.67,.134,.032),chin * smoothstep(-.019,.029,fishRest.y) * .77);
    float hinge = fishRest.x - gillX;
    float operculum = (1. - smoothstep(.008,.029,abs(hinge + .002))) * flank;
    pigment *= 1. - operculum * vec3(.19,.54,.43) * smoothstep(-.024,.018,fishRest.y);
    pigment *= 1. - .36 * mantle * (1. - wedge) * smoothstep(.032,.072,fishRest.y);
    float crescent = smoothstep(.001,.009,hinge) * (1.0 - smoothstep(.017,.030,hinge))
                   * flank * (1.0 - smoothstep(.028,.063,abs(fishRest.y + .008)));
    pigment *= 1.0 - crescent * vec3(.16,.69,.61) * smoothstep(-.029,.02,fishRest.y);
    float lipLine = fishRest.y - .003 + .095 * (fishRest.x - .241);
    float lipMask = smoothstep(.202,.228,fishRest.x);
    pigment *= 1.0 - .75 * lipMask * (1.0 - smoothstep(.001,.004 + .003 * fishMouthOpen,abs(lipLine)));
    pigment += vec3(.29,.126,.062) * lipMask * (1.0 - smoothstep(.001,.005,abs(lipLine + .006)));
    float orbit = length((fishRest.xy - vec2(.177,.009)) * vec2(1.0,.96));
    float socket = 1.0 - smoothstep(.022,.037,orbit);
    float nare = 1.0 - smoothstep(.001,.005,length(fishRest.xy - vec2(.214,.018)));
    pigment *= 1.0 - flank * (.67 * socket + .62 * nare);
    pigment *= 1.0 - .34 * chin * (1.0 - smoothstep(.001,.006,abs(fishRest.y - .004)));
    float facing = max(0.0,dot(normal,normalize(vViewPosition)));
    float flash = facets * smoothstep(.02,.41,cell.x + .28 * cell.y)
                * pow(max(0.0,1.0 - abs(facing - (.67 + .31 * seed))),7.0);
    float coverD = fishRest.x - gillX + .002 * micro;
    float cover = smoothstep(.001,.012,coverD) * (1.0 - smoothstep(.018,.040,coverD))
                * (1.0 - smoothstep(.022,.061,abs(fishRest.y + .015))) * flank;
    float gloss = flank * (.18 + .82 * (1.0 - smoothstep(.37,.97,facing)));
    #if NUM_HEMI_LIGHTS > 0
      vec3 iridescence = mix(vec3(.122,.074,.074),vec3(.003,.002,.007),wedge);
      reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * iridescence
         * (gloss * (1.0 - .85 * chin) + .07 * cheek + .16 * pearl + .24 * resolved * ridge * (.22 + .78 * seed));
      vec3 foil = mix(vec3(.34,.46,.31),vec3(.46,.077,.09),smoothstep(-.064,.061,fishRest.y));
      float foilMask = flank * (1.0 - wedge) * (1.0 - caudal) * (1.0 - .83 * cheek) * (1.0 - .81 * gill);
      reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * foil * foilMask
         * (.135 + .77 * flash + .071 * resolved * sin((rows.x - .5 * floor(rows.y)) * 2.67 + rows.y * .49)
              + .07 * flankNoise * detail);
      vec3 sideAxis = normalize(fishSideView) * sign(fishRest.z);
      vec3 upAxis = normalize(cross(fishSideView,fishForwardView));
      vec3 scaleNormal = normalize(normal + upAxis * (.34 + .19 * micro)
                      + fishForwardView * ((seed - .5) * .56 * resolved + .15 * micro));
      vec3 ray = reflect(-normalize(vViewPosition),scaleNormal);
      float lamp = max(0.0,dot(ray,hemisphereLights[0].direction));
      float sheet = pow(lamp,6.0) * smoothstep(.15,.92,dot(sideAxis,normalize(vViewPosition)));
      // Unresolved scales retain their mean reflection as the shoal recedes.
      float shimmer = (.24 + .53 * ridge + .61 * seed) * resolved
                    + .46 * flank * smoothstep(.14,.53,footprint);
      vec3 rose = mix(vec3(.97,.73,.50),vec3(.78,.55,.96),smoothstep(-.04,.058,fishRest.y));
      float broken = .48 + .73 * micro + .15 * flankNoise * detail;
      reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * (
        rose * foilMask * (sheet * (.024 + .42 * shimmer) + .087 * max(0.0,micro))
        + cover * broken * mix(vec3(.37,.32,.26),vec3(.53,.12,.025),smoothstep(-.024,.025,fishRest.y))
        + vec3(.35,.15,.039) * socket * flank * broken);
      // Narrow reflective columns bend with the scale rows. Average them at tank distance.
      float column = rows.x - .5 * floor(rows.y) + .38 * rows.y + .24 * micro + .13 * flankNoise * detail;
      float facetAngle = dot(ray,fishForwardView);
      float band = .5 + .5 * cos(6.283185 * (column + .24 * facetAngle));
      float metal = smoothstep(.27,.98,band) * (.12 + .88 * seed) * resolved;
      float silver = pearl * (1.0 - wedge) * (1.0 - caudal) * (1.0 - cheek);
      // Rose above the black wedge, cooler silver across the rounded abdomen.
      float shoulderRoll = 1. - smoothstep(.004,.042,abs(fishRest.y - .014 + .013 * fishRest.x));
      float foilAngle = smoothstep(.30,.92,facing);
      reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * foilMask
        * (vec3(.36,.19,.38) * shoulderRoll * (.24 + .52 * foilAngle + .28 * sheet)
          + vec3(.09,.17,.11) * belly * (.35 + .49 * gloss));
      vec3 cool = mix(vec3(.29,.49,.44),vec3(.58,.28,.46),smoothstep(-.043,.021,fishRest.y));
      reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * (
          cool * silver * (.08 + metal * (.31 + .82 * sheet))
        + crescent * mix(vec3(.49,.48,.40),vec3(.45,.085,.016),smoothstep(-.025,.017,fishRest.y))
          * (.39 + .74 * micro + .21 * sheet)
        + vec3(.125,.023,.041) * mantle * (1.0 - wedge) * (.36 + metal));
      // The silver patch behind the operculum breaks into short, slanted
      // columns. Keep its broad reflection visible at school distance.
      float shoulder = smoothstep(-.022,.030,fishRest.x) * (1. - smoothstep(.102,.15,fishRest.x))
                     * (1. - smoothstep(.022,.064,abs(fishRest.y - .006))) * foilMask;
      float folds = sin(fishRest.x * 268. + fishRest.y * 83. + .83 * sin(fishRest.y * 92.) + micro);
      float channels = folds * (1. - smoothstep(.23,.55,footprint));
      pigment *= 1. + shoulder * (.33 * channels + .58 * plate + .38 * micro);
      reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * vec3(.44,.47,.57)
        * shoulder * (.21 + .14 * channels + .38 * resolved * (ridge * seed + rim * max(0.,seed - .37)) + .24 * sheet);
      float silverBelly = belly * (1.0 - wedge) * (1.0 - caudal) * (1.0 - .75 * chin);
      reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * vec3(.053,.086,.049) * silverBelly;
    #endif
    // Pigment from the orange caudal rays continues across the narrow peduncle.
    float tailJoin = 1. - smoothstep(-.252,-.222,fishRest.x + .004 * micro);
    pigment = mix(pigment,vec3(.55,.144,.017) * (.92 + .44 * micro),tailJoin * (.92 - .25 * wedge));
    metalnessFactor += .07 * flank * (1.0 - wedge);
    roughnessFactor *= 1.12 + .13 * wedge - .21 * resolved * ridge;
    float lipDistance = abs(fishRest.y - (.004 + .12 * (fishRest.x - .24)));
    float lipCorners = smoothstep(.200,.229,fishRest.x) * (1.0 - smoothstep(.233,.242,fishRest.x));
    pigment *= 1.0 - .49 * fishMouthOpen * lipCorners * (1.0 - smoothstep(.002,.008,lipDistance));
  `:`
    float snout = smoothstep(.103,.220,fishRest.x);
    float stripeHeight = .003 + .003 * sin(fishRest.x * 24.0) - snout * .025;
    float tailSpot = 1.0 - smoothstep(.005,.032,abs(fishRest.x + .204));
    float scuteMark=smoothstep(.91,1.09,fishTint);
    float stripeWidth = .004 + .003 * scuteMark + .006 * tailSpot - .002 * snout;
    float stripe = (1.0 - smoothstep(stripeWidth - .003, stripeWidth + .006,
                   abs(fishRest.y - stripeHeight + flankNoise * .0017 * detail))) * flank;
    float ventralLine = abs(fishRest.y + .036 - .022 * smoothstep(.038,.165,-fishRest.x));
    float ventral = smoothstep(-.168,-.110,fishRest.x) * (1.0 - smoothstep(-.015,.066,fishRest.x))
                  * (1.0 - smoothstep(.001,.004,ventralLine)) * smoothstep(.08,.55,abs(fishFlank.y));
    stripe = max(stripe,(.66+.32*scuteMark) * ventral);
    float shoulder = exp(-abs(fishRest.x * 28.0 + fishRest.y * 13.0 - 4.3));
    // The bony plates follow two broken rows along the flank. Give their
    // edges relief and vary the sheen independently of the dark stripe.
    float plateRow = fishRest.y - stripeHeight;
    float platePitch = fishRest.x * 58.0 + .21 * sin(fishRest.x * 23.0 + plateRow * 37.0)
                     + .19 * sin(fishRest.x * 65.0 - plateRow * 19.0) + 17.2 * abs(plateRow);
    float plateSample = floor(platePitch);
    float plateNoise = fract(sin(plateSample * 13.12 + step(0.0, plateRow) * 12.23) * 518.7);
    float plateArch = sin(platePitch * 6.283 + plateRow * plateRow * 434.0);
    float plateMask = smoothstep(-.192,-.110,fishRest.x) * (1.0 - smoothstep(.080,.142,fishRest.x));
    plateMask *= smoothstep(.004,.014,abs(plateRow)) * (1.0 - smoothstep(.052,.091,abs(plateRow))) * flank;
    float shellNoise = sin(fishRest.x * 119.0 + sin(fishRest.y * 79.0) * 1.37)
                     * cos(fishRest.y * 125.0 + fishRest.x * 91.0);
    float unevenPlate = .47 + .53 * sin(fishRest.y * 147.0 + fishRest.x * 75.0)
                                * cos(fishRest.y * 81.0 - fishRest.x * 53.0);
    float armor = plateMask * detail * (.21 + .79 * smoothstep(.002,.021,plateRow));
    float ridge = smoothstep(.35,.99,plateArch) * armor;
    float upper = smoothstep(.0,.025,plateRow);
    float brow = 1.0 - smoothstep(.018,.032,length(fishRest.xy - vec2(.164,-.007)));
    // Overlapping chromatophores follow the scutes without hard cell edges.
    ${W(`fleck`,`mat2(.91,.414,-.414,.91) * fishRest.xy * vec2(416.,527.) + vec2(shellNoise,unevenPlate) * .69`)}
    float resolve = 1.0 - smoothstep(.36,1.12,max(fwidth(fleckUV.x),fwidth(fleckUV.y)));
    float speck = resolve * (fleck - .5);
    pigment = mix(vec3(.34,.246,.147),vec3(.55,.42,.26),belly);
    pigment = mix(pigment,vec3(.119,.083,.068),upper * .84);
    pigment *= 1.0 + .32 * plateArch * armor * (.46 + .54 * plateNoise)
              + .12 * shellNoise * detail + .64 * speck - .22 * shoulder;
    pigment = mix(pigment,vec3(.009,.008,.012), .99 * max(stripe,.72 * brow));
    #if NUM_HEMI_LIGHTS > 0
      float silverBand = (1.0 - smoothstep(.002,.011,abs(plateRow - .010))) * flank;
      float faceLight = max(0.0,dot(normal,normalize(vViewPosition)));
      float sheen = pow(max(0.0,1.0 - abs(faceLight - (.68 + .29 * plateNoise))),5.0);
      vec3 mineral = mix(vec3(.37,.29,.165),vec3(.28,.224,.24),upper);
      float shine = .12 + .27 * belly + .025 * upper + .27 * silverBand
                  + ridge * (.11 + .32 * sheen) * (.38 + .62 * unevenPlate);
      reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * mineral
        * shine * (1.0 - stripe) * (1.0 - .76 * brow) * (.85 + .79 * speck + .21 * shellNoise * detail);
    #endif
    float ivory = (1. - smoothstep(.002,.014,abs(plateRow + .012))) * flank * (1. - stripe);
    pigment += vec3(.17,.132,.069) * ivory * (.68 + speck);
    metalnessFactor += .055 * flank;
    roughnessFactor *= .97 + .07 * stripe + detail * (.09 * shellNoise + .085 * plateArch * plateMask * unevenPlate);
    float plateRelief = detail * (.00018 * plateArch * plateMask * (.21 + .79 * upper) * (.45 + .55 * unevenPlate) + .00013 * shellNoise);
    vec3 surfaceX = dFdx(-vViewPosition);
    vec3 surfaceY = dFdy(-vViewPosition);
    vec3 crossX = cross(surfaceY, normal), crossY = cross(normal, surfaceX);
    float determinant = dot(surfaceX, crossX);
    vec3 slope = sign(determinant) * (dFdx(plateRelief) * crossX + dFdy(plateRelief) * crossY);
    normal = normalize(max(abs(determinant), .00000001) * normal - slope);
  `}
  float mouthMark = smoothstep(.184,.224,fishRest.x)
                  * (1.0 - smoothstep(.002,.007,abs(fishRest.y - ${e===`cory`?`-.048`:`.003`})));
  diffuseColor.rgb *= pigment * (1.0 - .21 * gill - .29 * mouthMark + .051 * flankNoise * detail);
`,Le=`
  varying vec2 fishFlank;
  varying vec3 fishForwardView;
  varying vec3 fishSideView;
`,Re=`
  float section = clamp((fishRest.x + .237) / .465, 0.0, 1.0);
  float flank = smoothstep(.25, .86, abs(fishFlank.y));
  float cheek = smoothstep(.62, .84, section);
  float spine = smoothstep(.10, .96, fishFlank.x);
  float underside = 1.0 - smoothstep(-.77, -.02, fishFlank.x);
  // Staggered scale courses follow the arch of the lateral stripe.
  float arch = sin(section * 3.14159);
  // The reflective band rises behind the shoulder and tapers before the tail.
  float crest = 1. - smoothstep(.0,.37,abs(section - .34));
  float stripeMorph = smoothstep(.91,1.09,fishTint);
  float bandHeight = .010 + .006 * arch + crest * (.016 + (stripeMorph - .5) * .012)
                   - .010 * smoothstep(.56,.91,section);
  vec2 tile = vec2(section * 26.0,(fishRest.y - bandHeight) * 72.0 + .5);
  tile.x += .23 * sin(tile.y * .83 + section * 5.0);
  tile.y += .14 * sin(section * 48.0 + .61 * tile.y) + .09 * sin(section * 101.0);
  float detail = 1.0 - smoothstep(.32,1.1,fwidth(tile.x));
  float bandOffset = fishRest.y - bandHeight + detail * .00103 * sin(tile.x * 5.7 + tile.y * 2.1);
  float bandWidth = (1.-.18*fishYoung) * mix(1.34,.91,stripeMorph) * (.0026 + .0047 * arch + .0008 * sin(37.0 * section)) * smoothstep(.065,.29,section);
  float bandAA = clamp(fwidth(bandOffset) * .55, .0013, .007);
  float blue = (1.0 - smoothstep(bandWidth - bandAA, bandWidth + bandAA, abs(bandOffset))) * flank;
  blue *= smoothstep(.12,.24,section) * (1.0 - smoothstep(.88,.955,section));
  float seam = (1.0 - smoothstep(.002,.017,abs(bandOffset - bandWidth - .004))) * flank;
  float redFront = section + mix(.105,-.052,stripeMorph) + .134 * smoothstep(-.040,.019,fishRest.y) + .058 * (1. - smoothstep(-.057,-.032,fishRest.y)) - .013 * sin(tile.y * 3.4) * detail;
  float red = (1.0 - smoothstep(.468,.606,redFront))
            * (1.0 - smoothstep(-.017,.001,bandOffset))
            * smoothstep(-.066,-.038,fishRest.y + .035 * (1.0 - arch) + .006 * sin(section * 15.0))
            * smoothstep(.0,.53,abs(fishFlank.y))
            * smoothstep(-.045,.008,section);
  float redContrast = smoothstep(-.044,.019,fishRest.y);

  // Filter the fine iridophore grain separately from the larger scales.
  vec2 grainUV = fishRest.xy * vec2(294.0,352.0) + fishTint * vec2(37.,91.);
  float grainAA = 1.0 - smoothstep(.32,1.08,max(fwidth(grainUV.x),fwidth(grainUV.y)));
  vec2 grainID = floor(grainUV);
  // Hash both lattice axes independently so adjacent columns have no shared streaks.
  vec4 gx = fract((grainID.x + vec4(0.,1.,0.,1.)) * .1031);
  vec4 gy = fract((grainID.y + vec4(0.,0.,1.,1.)) * .11369);
  vec4 seed = (gx + 31.32) * gy + (gy + 17.71) * gx;
  vec4 samples4 = fract((gx + seed) * (gy + seed));
  vec2 blend = smoothstep(vec2(.12),vec2(.88),fract(grainUV));
  vec2 rows = mix(samples4.xz,samples4.yw,blend.x);
  float grain = mix(rows.x,rows.y,blend.y);
  grain = (grain - .5) * grainAA;
  float tileFootprint = max(fwidth(tile.x), fwidth(tile.y));
  tile.x += floor(tile.y) * .5 - .19 * tile.y + .12 * grain;
  vec2 cellID = floor(tile);
  float cellRandom = fract(52.9829189 * fract(dot(cellID, vec2(.06711056, .00583715))));
  vec2 cell = fract(tile) - vec2(.34 + (cellRandom - .5) * .15, .43 + fract(cellRandom * 3.71) * .14);
  float tileDetail = (1.0 - smoothstep(.35, .98, tileFootprint)) * (1.0 - cheek);
  // Only the exposed trailing arc catches light. Avoid a grid of circular rims.
  float overlap = cell.x - .30 + 1.31 * cell.y * cell.y + .083 * grain;
  float flankArc = 1. - smoothstep(.19,.44,abs(cell.y));
  float scaleRim = (1. - smoothstep(.009,.074 + .14 * tileFootprint,abs(overlap)))
                 * flankArc * tileDetail * smoothstep(-.24,.39,grain + .30 * cellRandom);
  float underlap = smoothstep(-.16,-.08,overlap) * (1. - smoothstep(-.07,.0,overlap))
                 * flankArc * tileDetail;
  float speckle = .5 + .5 * sin(fishRest.x * 796.0 + sin(fishRest.y * 467.0) * 2.3);
  float scalePatch = .51 + .49 * sin(fishRest.x * 91.0 + fishRest.y * 63.0) * cos(fishRest.y * 54.0);
  float glint = pow(max(0.0,1.0 - 3.7 * dot(cell,cell)),3.0) * tileDetail * cellRandom;
  float silverScales = scaleRim * (.24 + .76 * cellRandom) * (.38 + .62 * scalePatch);

  // The upper edge reflects cobalt while the lower rows shift towards cyan.
  float bandDepth = smoothstep(-bandWidth - bandAA,bandWidth + bandAA,bandOffset);
  float crystals = grain * .92 + (cellRandom - .5) * tileDetail
                  * (1. - smoothstep(.08,.23,dot(cell,cell)));
  blue *= 1.0 + .37 * crystals;
  red = clamp(red + 1.12 * crystals * red * (1.0 - red),0.0,1.0);
  float gillCurve = .114 + .20 * fishRest.y + 4.7 * fishRest.y * fishRest.y;
  float gillOffset = fishRest.x - gillCurve;
  // The shadow under the operculum widens as the posterior rim lifts.
  float slit = smoothstep(-.047,-.023,fishRest.y) * (1. - smoothstep(-.016,.005,fishRest.y));
  float aperture = slit * gillOpening;
  float gillAA = clamp(.6 * fwidth(gillOffset),.0008,.006);
  float gill = (1. - smoothstep(.0006,.0035 + gillAA + .003 * aperture,
                abs(gillOffset + .0015 * aperture))) * flank;
  gill *= smoothstep(.075, .095, fishRest.x) * (1.0 - smoothstep(.08, .104, abs(fishRest.y)));
  float gillLip = (1.0 - smoothstep(.003, .012, abs(gillOffset - .007))) * flank;
  float mouth = smoothstep(.188, .223, fishRest.x)
              * (1.0 - smoothstep(.0017, .005, abs(fishRest.y + .010 + (.224 - fishRest.x) * .21)));

  vec3 pigment = mix(vec3(.062,.110,.158), vec3(.125,.31,.42), underside * .90);
  pigment = mix(pigment, vec3(.023,.032,.061), spine);
  pigment = mix(pigment, vec3(.051,.135,.225), cheek * flank * .58);
  float plateFace = 1. - smoothstep(.04,.25,dot(cell,cell));
  pigment *= 1. + .28 * silverScales + (cellRandom - .5) * .15 * tileDetail * plateFace - .21 * underlap;
  float cover = smoothstep(.001,.012,gillOffset) * (1. - smoothstep(.015,.034,gillOffset))
              * (1. - smoothstep(.011,.036,abs(fishRest.y + .011))) * flank;
  pigment = mix(pigment,vec3(.118,.033,.069),cover * (.72 + .42 * grain));
  pigment = mix(pigment,vec3(.062,.009,.037),gill * slit * (.26 + .56 * aperture));
  pigment *= 1.0 - (.27 + .35 * aperture) * gill - .81 * mouth;
  pigment += gillLip * vec3(.025, .024, .014);
  float eyeDistance = length(fishRest.xy - vec2(.179, -.006));
  float socketShade = (1.0 - smoothstep(.015, .029, eyeDistance)) * flank;
  pigment *= 1.0 - socketShade * .34;
  float nostril = length((fishRest.xy - vec2(.208,.001)) * vec2(.81,1.38));
  pigment *= 1. - .69 * flank * (1. - smoothstep(.001,.0037,nostril));
  float snout = smoothstep(.196,.217,fishRest.x) * flank;
  pigment += vec3(.028,.065,.16) * snout * smoothstep(-.005,.007,fishRest.y) * (.82 + grain);
  pigment *= 1. - .64 * snout * (1. - smoothstep(.0009,.003,abs(fishRest.y + .010 + (.224 - fishRest.x) * .21)));
  pigment = mix(pigment, vec3(.012,.021,.054), seam * .72);
  float tailBase = (1. - smoothstep(.006,.057,section)) * flank;
  float scaleShade = flank * (1. - cheek) * (1. - red) * smoothstep(-.043,-.01,bandOffset);
  pigment *= 1. - scaleShade * (.22 + .24 * smoothstep(.005,.041,bandOffset));
  vec3 vermilion = mix(vec3(.65,.039,.008), vec3(.48,.007,.003), redContrast);
  vermilion *= (.90 + .10 * fishTint + .031 * tileDetail * (cellRandom - speckle));
  // A dark dorsal border and warmer, translucent ventral edge on the tail.
  float redCore = fishRest.y - .015 * (1. - smoothstep(.04,.43,section));
  vermilion *= .67 + .32 * flank - .34 * smoothstep(-.006,.017,redCore);
  vermilion += vec3(.035,.022,.005) * (1. - smoothstep(-.041,-.015,redCore));
  pigment = mix(pigment, vermilion, red * .985);
  float tailCore = 1. - smoothstep(.003,.013,abs(fishRest.y));
  pigment = mix(pigment,vec3(.22,.012,.008),tailBase * (.38 + .51 * tailCore));
  pigment = mix(pigment, mix(vec3(.003,.21,.40),vec3(.004,.03,.36),bandDepth), min(1.0,blue));
  float flecks = smoothstep(.16,.42,grain) * (1. - blue) * (1. - .72 * red);
  pigment *= 1. + grain * .42 - .26 * flecks;
  diffuseColor.rgb *= pigment;
  roughnessFactor *= 1.08 + .43 * spine - .08 * silverScales + .14 * blue;
  metalnessFactor += .11 * underside + .034 * silverScales;
  vec2 oval = cell * vec2(2.65, 2.28);
  float crown = max(0.0, 1.0 - dot(oval, oval));
  float scaleRelief = crown * crown * tileDetail * (.00004 + .000085 * cellRandom) * (.53 + .47 * scalePatch);
  vec3 surfaceX = dFdx(-vViewPosition);
  vec3 surfaceY = dFdy(-vViewPosition);
  vec3 crossX = cross(surfaceY, normal);
  vec3 crossY = cross(normal, surfaceX);
  float determinant = dot(surfaceX, crossX);
  vec3 slope = sign(determinant) * (dFdx(scaleRelief) * crossX + dFdy(scaleRelief) * crossY);
  normal = normalize(max(abs(determinant), .00000001) * normal - slope);
`,ze=`
  #if NUM_HEMI_LIGHTS > 0
  {
    float silver = underside * (1.0 - .93 * red) * (.76 + .24 * flank);
    float cheekSilver = cheek * flank * (1.0 - min(1.0,blue));
    float pearl = flank * (1.0 - red) * (1.0 - min(1.0,blue))
                * (1.0 - smoothstep(-.025,.014,bandOffset));
    // Soft reflection from the water column below the lateral band, down to the keel.
    float returnBand = (.21 + .79 * smoothstep(.0,.62,waterLight)) * (1.0 - red) * smoothstep(.28,.58,section) * (1. - smoothstep(.80,.97,section))
                     * smoothstep(-1.,-.71,fishFlank.x) * (1. - smoothstep(-.57,-.16,fishFlank.x));
    float sideAngle = abs(dot(normalize(fishSideView),normalize(vViewPosition)));
    float operculum = slit * flank * smoothstep(.001,.009,gillOffset) * (1. - smoothstep(.012,.036,gillOffset));
    reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * vec3(.001,.165,.34)
      * operculum * (.39 + .61 * sideAngle) * (.64 + .62 * grain + .64 * gillOpening);
    reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * returnBand
      * mix(vec3(.004,.040,.15),vec3(.001,.193,.38),sideAngle)
      * (.53 + .19 * scalePatch + .68 * silverScales + .69 * glint + .42 * grain);
    float rib = sin(section * 143.0 - fishRest.y * 52.0 + scalePatch + .58 * grain) * tileDetail * (.37 + .53 * scalePatch);
    vec3 opal = mix(vec3(.065,.24,.34),vec3(.009,.15,.48),cheek);
    reflectedLight.indirectSpecular += hemisphereLights[0].skyColor
      * (opal * pearl * (.15 + .085 * rib + .23 * grain + .42 * silverScales + .13 * glint)
         * (1.0 - .79 * gill) + vec3(.01,.047,.098) * gillLip * flank * (1.0 - smoothstep(-.008,.019,fishRest.y)));
    reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * vec3(.28, .63, .91)
      * (.083 * silver + .027 * cheekSilver) * (.93 + .16 * silverScales);
  }
  #endif
  #if NUM_DIR_LIGHTS > 0
  {
    // Tilted iridophore platelets return a narrow band of the tank light.
    vec3 sight = normalize(vViewPosition);
    vec3 keyDirection = directionalLights[0].direction;
    vec3 halfDirection = normalize(sight + keyDirection);
    vec3 fishForward = normalize(fishForwardView);
    vec3 fishSide = normalize(fishSideView) * sign(fishRest.z);
    vec3 fishUp = normalize(cross(normalize(fishSideView), fishForward));
    vec3 platelet = normalize(normal + fishUp * (.50 + .021 * cellRandom * tileDetail)
                            + fishForward * (.11 + (cellRandom - .5) * .031 * tileDetail));
    float sideView = max(0.0, dot(fishSide, sight));
    float angle = max(0.0, dot(platelet, halfDirection));
    float reflectance = (pow(angle, 9.0) * .40 + pow(angle, 26.0) * .60)
                      * smoothstep(.05, .78, sideView)
                      * smoothstep(.06, .68, dot(platelet, keyDirection));
    vec3 wavelength = mix(vec3(.001,.024,.65), vec3(.001,.97,.72), smoothstep(.28,.88,dot(platelet,sight) - .33 * bandDepth + .18 * crystals));
    vec3 fill = mix(vec3(.052,.15,.23),vec3(.32,.009,.003),red);
    reflectedLight.directDiffuse += directionalLights[0].color * fishKeyVisibility
      * (fill * flank * (.07 + .18 * red + .18 * silverScales + .074 * glint)
       + mix(vec3(.001,.034,.17),vec3(.001,.091,.153),smoothstep(.39,.84,section) * (1. - bandDepth)) * blue * (.21 + .79 * sideView));
    // Conserve the integrated blue flash once individual crystals are subpixel.
    float crystalReturn = mix(.29,.125,tileDetail) + 1.21 * silverScales + .44 * glint + .34 * crystals;
    reflectedLight.directSpecular += wavelength * directionalLights[0].color
      * (blue * reflectance * (.80 + .20 * fishTint) * fishKeyVisibility * max(.02,crystalReturn));
  }
  #endif
`;function Be(e,t,r,i){let a=r.kind===`honey`,o=r.kind===`cherry`,s=r.kind===`rasbora`||r.kind===`tetra`,c={tetra:`.115,.10`,rasbora:`.19,.12`,cory:`.075,.09`,cherry:`.12,.11`,oto:`.09,.14`,honey:`.13,.08`,guppy:`.07,.05`,danio:`.07,.05`}[r.kind],l=ce(r.kind),u=`vec3(${r.mouth.map(e=>e.toFixed(5)).join(`,`)})`,d=`vec3(${Math.cos(r.mouthAngle).toFixed(5)}, ${Math.sin(r.mouthAngle).toFixed(5)}, 0.0)`,f=`vec3(${(-Math.sin(r.mouthAngle)).toFixed(5)}, ${Math.cos(r.mouthAngle).toFixed(5)}, 0.0)`,p=n({color:0xffffff,metalness:e===`body`&&!a?.16:.05,roughness:e===`body`?r.kind===`cory`?.61:r.kind===`oto`?.67:a?.53:.42:e===`eyes`?a?.16:.19:e===`mouth`&&(r.kind===`rasbora`||r.kind===`honey`||r.kind===`cherry`)?.91:.68,vertexColors:e===`eyes`||e===`mouth`,side:e===`fin`||e===`mouth`?2:0,transparent:e===`fin`,alphaTest:e===`fin`?.035:0,depthWrite:!0,forceSinglePass:e===`fin`},t,.14,!1,!0),m=p.onBeforeCompile;return p.customProgramCacheKey=()=>`${r.kind} ${e}`,p.onBeforeCompile=(n,p)=>{if(m(n,p),a&&(n.uniforms.fishAnimTime=t.time),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>\n${Fe(a,s,o)}`).replace(`#include <beginnormal_vertex>`,`
        #include <beginnormal_vertex>
        ${a||o||s?`
          float spineT = ${a&&e===`eyes`?`0.0`:`clamp((.15 - position.x) / .55, 0.0, 1.0)`};
          vec2 axisXZ = spineTangent(spineT);
          mat2 crossTurn = mat2(axisXZ, vec2(-axisXZ.y,axisXZ.x));
        `:`
          float turnSlope = fishSlope(position.x);
          mat2 crossTurn = fishCrossTurn(turnSlope);
        `}
        // Narrow the flanks and tuck the belly between the tail stock and gills.
        // Apply the same taper to fin roots before turning with the spine.
        float lean = (1.0 - clamp(fishJawAndCondition.y, 0.0, 1.0))
                   * smoothstep(-.19, -.055, position.x) * (1.0 - smoothstep(.015, .085, position.x));
        vec2 girth = vec2(1.0 - lean * mix(.11, .035, smoothstep(-.025, .02, position.y)),
                          1.0 - lean * .15);
        float immature=fishJawAndCondition.z;
        float trunk=smoothstep(-.22,-.08,position.x)*(1.-smoothstep(.03,.12,position.x));
        girth *= 1.-immature*trunk*vec2(${c});
        ${r.kind===`guppy`?`girth.x *= 1.-.51*immature*(1.-smoothstep(-.38,-.205,position.x));`:``}
        objectNormal.yz /= girth;
        objectNormal.xz = crossTurn * objectNormal.xz;
      `).replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        fishRest = position;
        fishTint = fishMotion.w;
        fishYoung = fishJawAndCondition.z;
        fishMouthOpen = fishJaw;
        ${a?`honeyMale = fishAccent.z * (1.0 - fishYoung);`:``}
        transformed.y *= girth.x;
        transformed.xz += crossTurn * vec2(0.0, position.z * girth.y) - vec2(0.0, position.z);
        ${a||o||s?`transformed.xz += spineOffset(spineT);`:`
          transformed.x += .028 * fishBend(position.x) * turnSlope * turnSlope;
          transformed.z += fishDisplacement(position.x);
        `}
      `),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`
      #include <common>
      varying vec3 fishRest;
      varying float fishTint;
  varying float fishYoung;
      varying float fishMouthOpen;
      ${a?`varying float honeyMale;`:``}
    `),r.kind===`cory`&&e===`eyes`&&(n.vertexShader=`attribute float probePhase;
`+n.vertexShader),r.kind===`cory`&&e!==`mouth`&&(n.vertexShader=`attribute vec4 fishAccent;
`+n.vertexShader),r.kind===`oto`&&(e===`body`||e===`fin`)&&(n.vertexShader=`attribute vec3 fishAccent;
`+n.vertexShader),e===`body`){if(r.kind===`tetra`){let e=`varying float gillOpening;
`;n.vertexShader=e+n.vertexShader,n.fragmentShader=e+n.fragmentShader}n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>\nattribute vec2 fishProfile;\n${a?`attribute float swallowAge;`:``}\n${Le}`).replace(`#include <begin_vertex>`,`
          #include <begin_vertex>
          mat3 fishToView = mat3(modelViewMatrix) * mat3(instanceMatrix);
          fishFlank = fishProfile;
          ${a||s?`
            fishForwardView = normalize(fishToView * vec3(crossTurn[0].x,0.0,crossTurn[0].y));
            fishSideView = normalize(fishToView * vec3(crossTurn[1].x,0.0,crossTurn[1].y));
          `:`
            fishForwardView = normalize(fishToView[0]);
            fishSideView = normalize(fishToView[2]);
          `}
          vec3 jawOrigin = ${u};
          float jawRear = smoothstep(jawOrigin.x - .072, jawOrigin.x + .002, position.x);
          float lowerJaw = 1.0 - smoothstep(-.009, .006, dot(position - jawOrigin, ${f}));
          ${r.kind===`oto`?`
            // Move the throat first, then flare the gill covers. The
            // attachment rim and eye sockets stay clear of the pump.
            float operculum = smoothstep(.071,.103,position.x) * (1.0 - smoothstep(.110,.144,position.x));
            float ventral = 1.0 - smoothstep(-.025,.014,position.y);
            float arc = smoothstep(.018,.052,abs(position.z));
            float throat = smoothstep(.090,.12,position.x) * (1.0 - smoothstep(.134,.165,position.x));
            transformed.y -= .0026 * throat * ventral * (1.0 - arc) * fishAccent.y;
            transformed.z += sign(position.z) * .0042 * operculum * arc * fishAccent.z
                          * (1.0 - smoothstep(.006,.033,position.y));
          `:`transformed -= ${f} * (${r.jawTravel.toFixed(4)} * .82 * jawRear * lowerJaw * fishJaw);`}
          ${r.kind===`cory`?`
            // Pump water behind the jaw, then lift the rear edge of the cover.
            float fold = position.x - .114 - .34 * position.y - 5.0 * pow(abs(position.y - .016),2.0);
            float cover = smoothstep(-.014,.004,fold) * (1.0 - smoothstep(.006,.033,fold));
            float throat = smoothstep(.062,.114,position.x) * (1.0 - smoothstep(.125,.169,position.x));
            float inhale = .5 + .5 * sin(fishAccent.w);
            float vent = .5 + .5 * sin(fishAccent.w - 1.72);
            transformed.y -= throat * smoothstep(.52,.96,-fishProfile.x) * (.0026 * inhale + .0037 * fishJaw);
            transformed.z += .0036 * fishProfile.y * cover * vent * vent;
          `:``}
          ${o?`
            float cover = smoothstep(.075,.116,position.x) * (1.0-smoothstep(.13,.172,position.x));
            transformed.z += .006 * fishProfile.y * cover * fishAccent.w;
          `:``}
          ${s?`
            // The branchial chamber fills after the throat expands.
            float gillEdge = .114 + ${r.kind===`tetra`?`.20 * position.y + 4.7 * position.y * position.y`:`.34 * position.y + 5.0 * (position.y - .016) * (position.y - .016)`};
            float fold = position.x - gillEdge;
            float vent = smoothstep(-.011,.006,fold) * (1.0 - smoothstep(.007,.037,fold));
            float arc = 1.0 - smoothstep(.027,.064,abs(position.y + .016));
            float outflow = .5 + .5 * sin(fishAccent.w - 1.54);
            ${r.kind===`tetra`?`gillOpening = outflow * outflow;`:``}
            transformed.z += .0046 * fishProfile.y * arc * vent * outflow * outflow;
            float throat = smoothstep(.070,.109,position.x) * (1.0 - smoothstep(.112,.155,position.x));
            transformed.y -= .0028 * throat * smoothstep(.37,.97,-fishProfile.x)
                            * (.5 + .5 * sin(fishAccent.w)) * (1.0 - fishJaw);
          `:``}
          ${a?`
            float lips = smoothstep(jawOrigin.x - .031, jawOrigin.x - .005, position.x)
                       * (1.0 - smoothstep(.013,.031,abs(position.z)));
            // Fold the skin behind the inner wall as the jaws separate.
            float recess = 1. - smoothstep(.001,.007,abs(dot(position - jawOrigin,${f})));
            transformed += ${d} * (${xe} * lips * fishJaw - .006 * recess * lips * smoothstep(.0,.26,fishJaw));
            // A small displacement travels rearward from the floor of the mouth.
            float ventral = smoothstep(.45,.94,-fishProfile.x);
            float waveX = .226 - .58 * swallowAge;
            float pulse = smoothstep(.016,.079,swallowAge) * (1. - smoothstep(.143,.23,swallowAge));
            float throat = pulse * (1. - smoothstep(.008,.069,abs(position.x - waveX)));
            transformed.y -= .0052 * throat * ventral;
            transformed.z += .0021 * throat * fishProfile.y * ventral;
            float cover = smoothstep(.102, .125, position.x) * (1.0 - smoothstep(.171, .213, position.x));
            float edge = (1.0 - smoothstep(.039, .075, abs(position.y + .023))) * smoothstep(.012, .034, abs(position.z));
            transformed.z += sign(position.z) * cover * edge * .0038 * honeyFinAction.z;
          `:``}
        `),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>\n${Le}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${a?ae:l?ie(r.kind):r.kind===`tetra`?Re:Ie(r.kind)}`),a&&(n.fragmentShader=n.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${oe}`)),(a||r.kind===`cherry`)&&(n.fragmentShader=n.fragmentShader.replace(`#include <lights_physical_fragment>`,`
          vec3 lips = ${u};
          float mouthCrease = abs(fishRest.y - lips.y - .12 * (fishRest.x - lips.x));
          float snout = smoothstep(lips.x - .042,lips.x - .011,fishRest.x);
          ${a?`
            float socketRadius = length((fishRest.xy - vec2(${r.eye[0]},${r.eye[1]})) * vec2(1.08,1.05));
            float socket = 1.0 - smoothstep(.022,.033,socketRadius);
            // The orbit sits under a shaded brow with a thin reflective lower fold.
            float orbit = 1.0 - smoothstep(.0005,.0038 + .6 * fwidth(socketRadius),abs(socketRadius - .027));
            float underEye = 1.0 - smoothstep(.003,.029,fishRest.y);
            diffuseColor.rgb *= 1.0 - (.44 + .24 * underEye) * socket - .21 * orbit;
            cheekColor *= 1. - .72 * socket;
            diffuseColor.rgb += orbit * mix(vec3(.048,.027,.013),vec3(.047,.094,.089),underEye)
                              * (.44 + .82 * cheekVariation);
            float gap = fishRest.y - lips.y - .24 * (fishRest.x - lips.x) + .0024 * smoothstep(.006,.023,abs(fishRest.z));
            float lipEdge = smoothstep(.233,.249,fishRest.x);
            gap += .0021 * sin(104.0 * (fishRest.x - lips.x)) * lipEdge;
            float lipPixel = min(.009,.48 * fwidth(gap));
            float collar = 1.0 - smoothstep(.004,.013,abs(gap));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.46,.245,.136),lipEdge * collar * .82);
            // The lower lip catches a narrow sliver of reflected light.
            float chin = 1.0 - smoothstep(.001,.004 + lipPixel,abs(gap + .006));
            diffuseColor.rgb += vec3(.26,.162,.093) * chin * lipEdge;
            mouthCrease = abs(gap) * (1.0 + 1.35 * fishMouthOpen);
            snout = lipEdge;
          `:``}
          diffuseColor.rgb *= 1.0 - (${a?`.87 + .11 * fishMouthOpen`:`.37 * fishMouthOpen`}) * snout
            * (1.0 - smoothstep(${a?`max(.0,.0009 - lipPixel),.0036 + lipPixel`:`.002,.008`},mouthCrease));
          #include <lights_physical_fragment>
        `)),r.kind===`oto`&&(n.vertexShader=`varying float ventPulse;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
ventPulse = fishAccent.z;`),n.fragmentShader=`varying float ventPulse;
`+n.fragmentShader.replace(`#include <lights_fragment_end>`,`
          #include <lights_fragment_end>
          #if NUM_HEMI_LIGHTS > 0
            reflectedLight.indirectDiffuse += hemisphereLights[0].skyColor * pigment
              * belly * (.073 + .088 * fullness) * (1.0 - .07 * fold);
            // Thin skin beside the gill transmits some of the overhead light.
            float thin = smoothstep(.018,.043,lateral) * (1.0 - smoothstep(.042,.066,lateral));
            float film = belly * thin * (1.0 - smoothstep(.048,.122,abs(ventral.x - .091)));
            reflectedLight.indirectDiffuse += hemisphereLights[0].skyColor
              * mix(vec3(.074,.089,.064),vec3(.123,.056,.048),flush) * film;
            // A short fan of capillaries shows through the two gill folds.
            float filaments = 420. * throat + lateral * 302. + tissue * .81;
            float fine = 1. - smoothstep(1.1,3.7,fwidth(filaments));
            float blush = flush * belly * (.34 + .62 * thin) * (.78 + .22 * ventPulse);
            vec3 tissueFilter = vec3(1.,.72,.77) + fine * .095 * sin(filaments);
            vec3 filterColor = mix(vec3(1.),tissueFilter,blush);
            reflectedLight.directDiffuse *= filterColor;
            reflectedLight.indirectDiffuse *= filterColor;
            reflectedLight.directDiffuse *= 1.0 - .34 * fold * belly * ventPulse;
            reflectedLight.indirectDiffuse *= 1.0 - .21 * fold * belly * ventPulse;
          #endif
        `)),r.kind===`tetra`&&(n.fragmentShader=n.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${ze}`))}if(e===`mouth`&&(n.vertexShader=n.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        ${r.kind===`oto`?`
          vec2 disc = (position.xz - ${u}.xz) / vec2(.0305,.0292);
          float inner = 1.0 - smoothstep(.26,.69,length(disc));
          float freeLip = 1. - smoothstep(.001,.022,position.y - ${u}.y);
          transformed.x -= disc.x * inner * .012 * (1.0 - fishJaw) * freeLip;
          transformed.y -= .0049 * fishJaw * freeLip;
        `:`
        vec3 apertureUp = ${f};
        float rise = dot(position - ${u}, apertureUp);
        ${a?`float extension = 1. - smoothstep(.013,.031,abs(position.z));`:``}
        transformed += ${d} * (${a?`${xe} * extension`:r.kind===`rasbora`?5e-4:.004} * fishJaw)
                    - apertureUp * ((1.0 - fishJaw) * rise
                                  + ${r.jawTravel.toFixed(4)} * .36 * fishJaw);
        `}
      `),n.fragmentShader=n.fragmentShader.replace(`#include <color_fragment>`,`
        ${r.kind===`oto`?``:a||s||o?`if (fishMouthOpen < .012) discard;`:`if (fishMouthOpen < .14) discard;`}
        #include <color_fragment>
        ${r.kind===`oto`?`
          vec2 q = (fishRest.xz - ${u}.xz) / vec2(.0305,.0292);
          // The sealing lip is wider behind the paired jaws. Keep the creases
          // attached to the moving tissue, including during a scrape.
          vec2 disc = q + vec2(.21,0.);
          disc.y /= 1. - .17 * disc.x;
          float lipRadius = length(disc);
          float theta = atan(disc.y,disc.x + .0001);
          float pixels = clamp(fwidth(lipRadius),.015,.22);
          float folds = sin(26. * theta + 4. * lipRadius) * cos(9. * theta - lipRadius);
          float radial = folds * smoothstep(.42,.78,lipRadius) * (1. - smoothstep(.065,.19,pixels));
          float diamond = abs(q.x + .066) + .90 * abs(q.y);
          float crease = 1. - smoothstep(.009,.049 + pixels,abs(diamond - .38));
          float aperture = smoothstep(.12,.30 + pixels,diamond);
          float margin = smoothstep(.57,.95,lipRadius);
          vec3 lip = mix(vec3(.49,.30,.19),vec3(.71,.65,.52),margin);
          lip *= 1. + .18 * radial - .29 * crease + .095 * cos(lipRadius * 21.);
          lip = mix(vec3(.113,.077,.041),lip,aperture);
          lip += vec3(.16,.087,.042) * crease * smoothstep(.03,.30,q.x);
          float throat = smoothstep(-.002,.007,fishRest.y - ${u}.y);
          diffuseColor.rgb = mix(lip,vec3(.128,.123,.072),throat);
        `:``}
      `)),e===`eyes`){if(r.kind===`cory`&&(n.vertexShader=n.vertexShader.replace(`#include <begin_vertex>`,`
          #include <begin_vertex>
          float barbelTip = smoothstep(.052, .085, -position.y)
                         * (1.0 - smoothstep(-.045, -.033, position.y));
          transformed.y -= barbelTip * (.006 * fishJaw + .003 * sin(fishMotion.x * 1.8));
          transformed.z += barbelTip * .002 * sin(fishMotion.x + position.z * 42.0);
          float sweep = sin(3.141593 * probePhase) * barbelTip;
          transformed.y -= sweep * .012;
          transformed.z += sweep * (.011 * sin(6.283185 * probePhase) + .006 * sign(position.z));
          // Slide the free end outwards against the bed plane. The
          // optical surface and the embedded roots stay rigid.
          if (position.x > .195 && position.y < -.052) {
            float side = sign(position.z);
            float bedY = mix(fishAccent.x,fishAccent.y,smoothstep(-.037,.037,position.z));
            vec3 worldUp = vec3(instanceMatrix[0].y,instanceMatrix[1].y,instanceMatrix[2].y);
            float gap = bedY + .003 - instanceMatrix[3].y - dot(transformed,worldUp);
            float touch = smoothstep(.052,.069,-position.y);
            float bend = max(0.0,gap) * touch;
            transformed.z += side * min(.021,bend * .87);
            transformed.y += max(0.0,gap - side * min(.021,bend * .87) * worldUp.z)
                           * touch / max(.25,worldUp.y);
          }
        `)),r.kind===`cory`&&(n.fragmentShader=n.fragmentShader.replace(`#include <color_fragment>`,`
          #include <color_fragment>
          vec3 delta = vec3(fishRest.xy,abs(fishRest.z)) - vec3(${r.eye.join(`,`)});
          vec2 iris = vec2(dot(delta.xz,vec2(.913,-.408)),delta.y) / ${r.eyeRadius};
          float radius = length(iris);
          float aa = clamp(fwidth(radius),.05,.28);
          if (radius < 1.2) {
            float light = smoothstep(-.49,.68,iris.y);
            vec3 ring = mix(vec3(.13,.088,.053),vec3(.29,.23,.19),light);
            ring *= 1.0 - .71 * smoothstep(.76,1.0,radius);
            diffuseColor.rgb = mix(vec3(.003,.002,.004),ring,smoothstep(.69-aa,.69+aa,radius));
          }
        `)),s||a){let e=`varying vec2 irisShift;
`;n.fragmentShader=e+n.fragmentShader,n.vertexShader=e+n.vertexShader.replace(`#include <begin_vertex>`,`
          #include <begin_vertex>
          mat4 eyeToView = modelViewMatrix * instanceMatrix;
          vec3 toCamera = normalize(-(eyeToView * vec4(position,1.)).xyz * mat3(eyeToView));
          vec2 tangent = vec2(${Math.cos(r.eyeLay)}, -sign(position.z) * ${Math.sin(r.eyeLay)});
          irisShift = ${a?`.105`:`.135`} * vec2(dot(tangent,toCamera.xz),toCamera.y);
        `)}if((r.kind===`cherry`||s)&&(n.fragmentShader=n.fragmentShader.replace(`#include <color_fragment>`,`
          #include <color_fragment>
          vec3 eyeDelta = vec3(fishRest.xy,abs(fishRest.z)) - vec3(${r.eye.join(`,`)});
          vec2 iris = vec2(dot(eyeDelta.xz,vec2(${Math.cos(r.eyeLay)},-${Math.sin(r.eyeLay)})),eyeDelta.y)
                    / ${r.eyeRadius};
          ${r.kind===`tetra`?`iris.y /= .85;`:``}
          ${s?`
            ${r.kind===`rasbora`?`iris.y /= 1.04;`:``}
            float limbus = length(iris);
            iris -= irisShift * (1.0 - smoothstep(.48,.99,limbus));
          `:``}
          float radius = length(iris);
          float blur = clamp(fwidth(radius),.045,.27);
          float brass = smoothstep(-.49,.4,iris.y);
          vec3 amber = mix(vec3(.42,.35,.16),vec3(.74,.24,.047),smoothstep(.93,1.07,fishTint));
          ${r.kind===`tetra`?`
            float theta = atan(iris.y,iris.x + .0001);
            float fleck = sin(7. * theta + 9. * fishTint) * cos(3. * theta + .45);
            float fibers = sin(23. * theta + 4. * radius) * cos(8. * theta + fishTint);
            amber = mix(vec3(.019,.45,.25),vec3(.003,.54,.68),brass);
            amber *= (.38 + .62 * smoothstep(.05,.57,abs(iris.y + .16 * iris.x)))
                   * (1. + .49 * fibers * (1. - smoothstep(.07,.19,blur)));
            amber *= 1. - .73 * smoothstep(.78,.98,limbus);
            amber *= .87 + .44 * fleck;
            // Fade the peripheral cornea into the blue cheek around the orbit.
            float socket = smoothstep(.79,.98,limbus + .026 * fleck);
            float lower = smoothstep(.15,.75,-iris.y);
            float crescent = smoothstep(.41,.79,abs(iris.y + .12 * iris.x));
          `:``}
          ${r.kind===`rasbora`?`
            amber = mix(vec3(.34,.19,.045),vec3(.89,.32,.026),brass);
            float phi = atan(iris.y,iris.x + .0001);
            float spokes = .52 * sin(11.0 * phi + fishTint * 9.0) + .48 * cos(6.0 * phi + .4);
            float irisDetail = 1.0 - smoothstep(.068,.21,blur);
            float rays = sin(31.0 * phi + 2.7 * radius + 1.1 * spokes) * cos(13.0 * phi - radius);
            amber *= (1.0 + (.53 * spokes + .51 * rays) * irisDetail);
            amber = mix(amber,vec3(.44,.105,.052),smoothstep(.76,.98,limbus));
            amber += vec3(.45,.26,.045) * (1. - smoothstep(.0,.068 + blur,abs(radius - .65)));
            amber += vec3(.33,.26,.099) * smoothstep(.04,.63,-iris.y) * (.68 + .31 * spokes * irisDetail);
          `:``}
          amber *= (.52 + .48 * brass) * (1.0 - .62 * smoothstep(.76,1.0,radius));
          amber *= .85 + .15 * sin(17.0 * atan(iris.y,iris.x + .0001)) * (1.0 - smoothstep(.06,.17,blur));
          amber += vec3(.26,.21,.10) * (1.0 - smoothstep(.01,.11,abs(radius - .64)));
          ${r.kind===`tetra`?`
            amber = mix(amber, mix(vec3(.026,.048,.11),vec3(.052,.18,.25),lower),socket);
          `:``}
          float pupilSize = ${r.kind===`tetra`?`.61 + .019 * fleck - .024 * iris.y`:`.56`};
          diffuseColor.rgb = mix(vec3(.002,.004,.005),amber,smoothstep(pupilSize-blur,pupilSize+blur,radius));
        `)),a){let e=r.eye.map(e=>e.toFixed(5)).join(`, `);n.fragmentShader=n.fragmentShader.replace(`#include <color_fragment>`,`
          #include <color_fragment>
          vec3 deltaEye = vec3(fishRest.xy, abs(fishRest.z)) - vec3(${e});
          vec2 irisUV = vec2(deltaEye.x * ${Math.cos(r.eyeLay).toFixed(5)}
                           - deltaEye.z * ${Math.sin(r.eyeLay).toFixed(5)},deltaEye.y / ${Oe})
                           / ${r.eyeRadius.toFixed(5)};
          // Keep the outer socket fixed while the pupil recedes under the dome.
          float socketRadius = length(irisUV);
          irisUV -= irisShift * (1.0 - smoothstep(.47,.98,socketRadius));
          float radiusEye = length(irisUV);
          float aaEye = clamp(fwidth(radiusEye),.018,.24);
          vec3 irisReturn = vec3(0.0);
          if (radiusEye < 1.01) {
            float phi = atan(irisUV.y,irisUV.x + .00001);
            float irisLight = smoothstep(-.8,.65,irisUV.y);
            float streak = .5 + .25 * sin(phi * 23.0) + .25 * cos(phi * 13.0 + radiusEye * 3.0);
            vec3 irisColor = mix(vec3(.024,.025,.021),vec3(.115,.068,.024),irisLight);
            irisColor *= 1.0 + .48 * (streak - .5) * (1.0 - smoothstep(.04,.17,aaEye));
            // The upper iris picks up brass tones, the lower arc reflects
            // pale blue-green from the gill cover and substrate.
            float detail = 1.0 - smoothstep(.045,.19,aaEye);
            float spoke = (.55 * sin(7.0 * phi + .8) + .45 * cos(17.0 * phi - 1.2)) * detail;
            float rimRadius = .561 + .011 * spoke;
            float innerRing = 1.0 - smoothstep(.005,.037 + aaEye * .62,abs(radiusEye - rimRadius));
            float irisMask = smoothstep(.514-aaEye,.514+aaEye,radiusEye);
            float crescent = smoothstep(.04,.65,-irisUV.y + .25 * irisUV.x);
            float outer = smoothstep(.79 + .025 * spoke,.96,radiusEye);
            // Brass flecks interrupt the narrow amber ring, including its shaded half.
            vec3 mineral = mix(vec3(.46,.245,.064),vec3(.68,.32,.061),irisLight);
            float glintArc = smoothstep(-.25,.69,.68 * spoke + .6 * (streak - .5) * detail);
            irisColor += vec3(.092,.079,.047) * detail * (.24 + .50 * streak + .26 * sin(phi * 39.0 - 5.0 * radiusEye)) * smoothstep(.55,.71,radiusEye);
            irisColor += mineral * innerRing * (.24 + .23 * streak + .48 * glintArc);
            irisColor *= .68 + .32 * smoothstep(.10,.64,abs(irisUV.y + .14 * irisUV.x));
            // Carry the socket's cheek and brow tints through the limbus.
            vec3 socket = diffuseColor.rgb * mix(vec3(.49,.70,.75),vec3(1.54,1.29,.88),irisLight);
            // Irregular pigment on the outer fold continues the brow and cheek.
            vec2 foldUV = irisUV * vec2(24.,31.);
            float flecks = sin(foldUV.x + 2.1 * sin(foldUV.y)) * cos(foldUV.y + sin(foldUV.x));
            float foldDetail = 1.0 - smoothstep(.04,.12,aaEye);
            socket += mix(vec3(.016,.065,.063),vec3(.086,.052,.024),irisLight)
                    * (.64 + foldDetail * (.29 * spoke + .48 * flecks));
            socket *= 1.0 + foldDetail * (.42 * flecks + .39 * (streak - .5));
            irisColor *= 1.0 - .48 * smoothstep(.72,.82,radiusEye);
            irisColor = mix(irisColor,socket,outer);
            diffuseColor.rgb = mix(vec3(.001,.002,.003),irisColor,irisMask);
            irisReturn = mineral * irisMask * (1.0 - .69 * outer)
                       * (.014 + .025 * crescent + (.16 + .37 * glintArc) * innerRing)
                       * (.80 + .20 * spoke + .29 * streak);
          }
        `),n.uniforms.feelerOffsets={value:i},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute float honeyFeeler; uniform highp sampler2D feelerOffsets;`).replace(`#include <beginnormal_vertex>`,`
            #include <beginnormal_vertex>
            if (position.x > .17) {
              vec3 opticalAxis = vec3(${Math.sin(r.eyeLay).toFixed(5)},0.0,
                                      sign(position.z) * ${Math.cos(r.eyeLay).toFixed(5)});
              objectNormal = normalize(objectNormal - .69 * dot(objectNormal,opticalAxis) * opticalAxis);
            }
          `).replace(`#include <begin_vertex>`,`
            #include <begin_vertex>
            if (honeyFeeler > 0.0) {
              int ring = int(honeyFeeler * ${Q}.0 + .5);
              if (position.z > 0.0) ring += 25;
              transformed += texelFetch(feelerOffsets, ivec2(ring, gl_InstanceID), 0).xyz;
            }
          `)}n.fragmentShader=n.fragmentShader.replace(`#include <lights_fragment_end>`,`
        #include <lights_fragment_end>
        ${s?`
          #if NUM_HEMI_LIGHTS > 0
            float rim = smoothstep(.51-blur,.61+blur,radius) * (1.0 - smoothstep(.78,.99,radius));
            float arc = smoothstep(-.17,.78,iris.y - .25 * iris.x);
            ${r.kind===`rasbora`?`
              rim *= .82 + .33 * spokes * irisDetail;
              // Broken reflection of the long overhead strip across the convex cornea.
              vec3 reflectedEye = reflect(-normalize(vViewPosition),normal);
              float strip = dot(reflectedEye,hemisphereLights[0].direction);
              float arcWidth = .023 + min(.15,fwidth(strip));
              float windowLight = 1. - smoothstep(.0,arcWidth,abs(strip - .81));
              reflectedLight.indirectSpecular += hemisphereLights[0].skyColor * vec3(.14,.22,.25)
                * windowLight * smoothstep(.14,.43,iris.y) * (1. - smoothstep(.46,.73,iris.y))
                * (1. - smoothstep(.31,.71,abs(iris.x)));
              rim *= .38 + .62 * smoothstep(.01,.35,abs(iris.y + .27 * iris.x));
            `:``}
            ${r.kind===`tetra`?`
              rim *= (.32 + .68 * crescent) * (.76 + .34 * fleck);
              // Reflect a small off-axis patch of room light in the cornea.
              vec3 roomRay = reflect(-normalize(vViewPosition),normal);
              float window = max(0., dot(roomRay,normalize(vec3(-.34,.21,1.))));
              float catchlight = pow(window,92.) * (1. - smoothstep(.09,.25,blur));
              reflectedLight.indirectSpecular += hemisphereLights[0].skyColor
                * vec3(.052,.086,.11) * catchlight;
              // The upper iris returns the blue strip, the lower edge reflects the tank floor.
              reflectedLight.indirectSpecular += hemisphereLights[0].skyColor *
                (vec3(.012,.19,.104) * lower * rim + vec3(.012,.045,.12) * socket);
            `:``}
            vec3 dome = normalize(normal + normalize(vViewPosition) * .05);
            float sky = max(0.0,dot(reflect(-normalize(vViewPosition),dome),hemisphereLights[0].direction));
            reflectedLight.indirectSpecular += hemisphereLights[0].skyColor *
              (${r.kind===`tetra`?`vec3(.05,.68,.85)`:`vec3(.81,.32,.064)`} * rim * (.065 + .46 * arc)
               + vec3(.67,.86,1.0) * (.035 * pow(sky,4.0) + ${r.kind===`tetra`?`.17`:`.61`} * pow(sky,38.0)));
          #endif
        `:``}
        ${a?`
          #if NUM_HEMI_LIGHTS > 0
            // Reflection of the overhead light in the rounded cornea.
            vec3 sight = normalize(vViewPosition);
            vec3 dome = normalize(normal + .035 * sight);
            vec3 reflectedEye = reflect(-sight,dome);
            float sky = max(0.0, dot(reflectedEye,hemisphereLights[0].direction));
            // Long tank lamp reflected across a small part of the pupil.
            vec3 lampAxis = mat3(viewMatrix) * vec3(1.,0.,0.);
            float acrossLamp = dot(reflectedEye,lampAxis);
            vec3 lampCross = mat3(viewMatrix) * vec3(0.,-.38,.925);
            float alongDome = dot(reflectedEye,lampCross);
            float strip = exp(-8.0 * acrossLamp * acrossLamp
                            - 74.0 * alongDome * alongDome) * smoothstep(.55,.88,sky);
            float upperWater = smoothstep(.08,.74,sky) * (1.0 - smoothstep(.25,.55,radiusEye));
            irisReturn += vec3(.011,.016,.021) * upperWater;
            reflectedLight.indirectSpecular += hemisphereLights[0].skyColor
              * (irisReturn + (1.0 - smoothstep(.73,.95,radiusEye))
                 * (.022 * pow(sky,6.0) + .26 * strip));
          #endif
        `:``}
        #if NUM_DIR_LIGHTS > 0
          {
            vec3 cornealHalf = normalize(normalize(vViewPosition) + directionalLights[0].direction);
            float highlightAngle = max(0.0, dot(normal, cornealHalf));
            vec2 irisOffset = (fishRest.xy - vec2(${r.eye[0].toFixed(4)}, ${r.eye[1].toFixed(4)}))
                            / ${r.eyeRadius.toFixed(4)};
            float cornea = 1.0 - smoothstep(.60, .94, ${s?`radius`:a?`socketRadius`:`length(irisOffset)`});
            float glint = ${a?`.017 * pow(highlightAngle, 30.0) + .22 * pow(highlightAngle, 196.0)`:`.034 * pow(highlightAngle, 42.0) + .14 * pow(highlightAngle, 135.0)`};
            reflectedLight.directSpecular += directionalLights[0].color * fishKeyVisibility * (cornea * glint);
            ${r.kind===`cherry`?`
              vec3 lampRay = reflect(-normalize(vViewPosition),normal);
              float lamp = pow(max(0.0,dot(lampRay,directionalLights[0].direction)),23.0);
              reflectedLight.directSpecular += directionalLights[0].color * fishKeyVisibility * lamp * .21;
            `:``}
          }
        #endif
      `)}e===`fin`&&(a?(n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute float finOffset; attribute float honeyFinPart; varying float vHoneyFinPart;`).replace(`#include <beginnormal_vertex>`,`
            #include <beginnormal_vertex>
            float side = sign(position.z);
            float caudalFin = 1.0 - step(.5, honeyFinPart);
            float pairedFin = step(2.5, honeyFinPart);
            float finLength = uv.y * uv.y;
            // Opposite sculling strokes converge into a paired flare while braking.
            float stop = fishAccent.w;
            float beat = honeyFinAction.x + pairedFin * (side * finOffset - .51 * uv.x) - uv.y * .84;
            float effort = clamp(honeyFinAction.y * (1. + side * (.13 * cos(honeyFinAction.x + .8)
                         + .29 * fishAccent.x)), .08, 1.);
            float stroke = sin(beat) + .21 * sin(2. * beat - 1.16);
            float opened = smoothstep(-1.,.99,stroke);
            float fold = .31 + .12 * fishAccent.y + .05 * honeyFinAction.w - .34 * effort;
            float steering = side * (.10 * fishMotion.z + .21 * fishAccent.x);
            float sweep = clamp(fold - (.13 + .82 * effort) * opened + steering - .48 * stop,-.91,.38);
            float span = pairedFin * smoothstep(.0,.82,uv.y);
            mat2 pectoralStroke = fishCrossTurn(side * sweep * span);
            // The leading edge presents a broad surface on the push. On recovery
            // the web feathers back edge-on, with a delay along the trailing rays.
            float roll = (.10 + .32 * effort) * cos(beat - .42) - .11 * stop;
            mat2 feather = fishCrossTurn(side * roll * span);

            objectNormal.yz = feather * objectNormal.yz;
            objectNormal.xz = pectoralStroke * objectNormal.xz;
          `).replace(`#include <begin_vertex>`,`
            #include <begin_vertex>
            vHoneyFinPart = honeyFinPart;
            if (pairedFin > .5) {
              vec3 socket = mix(vec3(.120,-.020,side*.047),vec3(.111,-.050,side*.042),uv.x);
              vec3 ray = position - socket;
              // Flex the web between the leading and trailing rays. During
              // recovery the lower rays tuck up against the leading edge.
              float pressure = cos(beat - .34) * effort;
              float cup = sin(3.14159 * uv.x) * uv.y * (1. - uv.y);
              ray.z += side * .026 * cup * pressure;
              ray.y += .019 * finLength * uv.x * max(0.,-pressure) * (1. - stop);
              ray.yz = feather * ray.yz;
              ray.xz = pectoralStroke * ray.xz;
              transformed = socket + ray;
              transformed.y -= finLength * .008 * fishMotion.z * side;
            }
            float web = finLength * sin(uv.x * 3.14159);
            float train = sin(fishMotion.x * 2.0 + position.x * 18.0 - uv.y * 1.40);
            transformed.z += (1.0 - pairedFin - caudalFin) * web * train * (.003 + .021 * fishMotion.y);
            if (honeyFinPart < .5) {
              // The central rays push first. The outer lobes cup under
              // load and reopen as the stroke reverses or the fish brakes.
              float lobe = 2.0 * uv.x - 1.0;
              float turnLag = clamp(fishAccent.x - fishMotion.z,-.78,.78);
              float lag = honeyWavePhase(spineT) - .34 * lobe * lobe * uv.y;
              float load = fishMotion.y * cos(lag);
              float brake = abs(turnLag) + .30 * fishAccent.y + .77 * stop;
              float spread = .10 * brake - .12 * honeyFinAction.w
                           + .12 * fishMotion.y * sin(lag * 2.0) - .055 * fishAccent.y;
              float freeTip = smoothstep(.11,.98,uv.y);
              float dy = position.y * freeTip * spread;
              transformed.y += dy;
              // Spread about each ray's own insertion. Shorten its axial
              // projection by the amount used to lift the distal web.
              float rootY = mix(.041,-.034,uv.x);
              float reach = max(.046,-.249 - position.x);
              transformed.x += dy * (position.y - rootY + .5 * dy) / reach;
              transformed.z += freeTip * (.028 * load * (lobe * lobe - .33)
                             + .006 * turnLag * lobe + .0017 * sin(3.0 * lag + lobe * 5.1));
            } else if (honeyFinPart < 1.5) {
              // Rest the male's leading spines close to the back, opening towards the soft rays.
              float crest = smoothstep(.0,.29,uv.x) * (1.0 - smoothstep(.44,.84,uv.x));
              transformed.y -= fishAccent.z * uv.y * (.009 * (1.0 - smoothstep(.11,.64,uv.x))
                + crest * (.021 - .006 * stop));
            }
            if (honeyFinPart > .5 && honeyFinPart < 2.5) {
              // The forward spines hold position while the soft rays fold
              // downstream during propulsion and open again under braking.
              float trailing = smoothstep(.14,.78,uv.x);
              float fold = web * (.25 + .75 * trailing) * (honeyFinAction.w - .32 * fishAccent.y - .43 * stop);
              transformed.x -= .009 * fold;
              transformed.y += (honeyFinPart < 1.5 ? -.010 : .009) * fold;
              transformed.z += web * trailing * .004 * sin(beat - uv.x * 8.2);
            }
            // Apply the local displacement in the bent spine frame. The
            // shared body transform below transports the rest position.
            transformed.xz = position.xz + crossTurn * (transformed.xz - position.xz);
          `),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHoneyFinPart;`).replace(`#include <lights_fragment_end>`,`
            #include <lights_fragment_end>
            #if NUM_DIR_LIGHTS > 0
              // The curved web catches a soft grazing reflection between
              // ribs. Use the deformed triangle for the low-frequency tilt.
              vec3 webPlane = cross(dFdx(vViewPosition),dFdy(vViewPosition));
              vec3 wetNormal = normalize(normal + .32 * webPlane / max(length(webPlane),1.e-9));
              vec3 viewDir = normalize(vViewPosition);
              float skim = 1. - clamp(dot(wetNormal,viewDir),0.,1.);
              float sheen = pow(max(0.,dot(wetNormal,normalize(viewDir + directionalLights[0].direction))),12.);
              reflectedLight.directSpecular += directionalLights[0].color * fishKeyVisibility * vec3(.066,.079,.074)
                * (.42 + .35 * membraneGrain + .23 * joint) * (.36 + .44 * ribWeb)
                * (1. - .69 * darkAnal * male) * (sheen + skim * skim);
              // Scattered reflective tips on the male's dark leading anal spines.
              float paleTip = male * darkAnal * resolveRay * smoothstep(.76,.96,along)
                            * smoothstep(.18,.55,shaft) * smoothstep(.32,.76,rayVariation);
              reflectedLight.directSpecular += directionalLights[0].color * fishKeyVisibility * vec3(.23,.49,.52)
                * paleTip * (.19 + .44 * skim + .60 * sheen);
              // Thin fin membranes also scatter light arriving on the far side.
              float backLight = max(0.0, -dot(normal,directionalLights[0].direction));
              float scatter = (.026 + .20 * backLight) * (1.0 - .64 * shaft);
              reflectedLight.directDiffuse += directionalLights[0].color * fishKeyVisibility * diffuseColor.rgb
                * scatter * (1.0 - .85 * darkAnal * male);
            #endif
          `).replace(`#include <color_fragment>`,`
            #include <color_fragment>
            ${se}
            float membraneTip = smoothstep(.78,.99,along) * (dorsal * (1. - .83 * male) + .62 * anal);
            float freeRay = smoothstep(.12,.48,shaft) * (1.0 - smoothstep(.30,.72,rayWidth));
            diffuseColor.a *= 1.0 - .48 * membraneTip * (1.0 - freeRay);
          `)):(n.vertexShader=n.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        float side = sign(position.z);
        float pairedFin = smoothstep(.020, .048, abs(position.z));
        float stroke = sin(fishMotion.x * 2.0 + side * .93);
        float finTip = pairedFin * uv.y * uv.y;
        float correction = fishMotion.z * side;
        ${r.kind===`cory`?`
          // Paired fins scull during braking while the tail coasts.
          float chest = max(smoothstep(.016,.067,position.x),smoothstep(.070,.094,abs(position.z)));
          float brace = 1.0 - smoothstep(.055,.25,fishMotion.y);
          float paddle = fishAccent.z + side * (.74 + .53 * fishMotion.z) - .92 * uv.y;
          float effort = (.41 + .55 * brace) * (.22 + .78 * chest);
          stroke = effort * (sin(paddle) - .16 * cos(2.0 * paddle));
          transformed.z += side * finTip * chest * (.016 * effort * cos(paddle) + .008 * brace);
          transformed.y += finTip * chest * .007 * effort * sin(paddle - 1.18);
        `:``}
        ${s?`
          ${r.kind===`tetra`?`
            // The two lobes cup around the moving web. Pin the entire root
            // and apply the extra displacement in the local spine frame.
            float freeWeb = smoothstep(.237,.315,-position.x) * uv.y * uv.y;
            float lobe = position.y / .08;
            float lag = fishMotion.x + 1.42 - spineT * (4.79 + .55 * fishMotion.w) - .31;
            float load = fishMotion.y * sin(lag) + .35 * fishAccent.x;
            float spread = .095 * fishAccent.z - .10 * abs(load);
            float lift = freeWeb * position.y * spread;
            transformed.y += lift;
            transformed.xz += crossTurn * vec2(lift * lobe,
              freeWeb * (.014 * load * (lobe * lobe - .28) + .003 * lobe * (fishAccent.x - fishMotion.z)));
          `:``}
          float outflow = .5 + .5 * sin(fishAccent.w - 1.54);
          transformed.z += side * .002 * outflow * outflow * pairedFin
                         * smoothstep(.055,.108,position.x) * (1.0 - uv.y);
          float chest = max(smoothstep(.003,.049,position.x),smoothstep(.052,.077,abs(position.z)));
          float effort = .23 + .77 * fishAccent.z;
          float paddle = fishAccent.y + side * (.76 + .65 * fishMotion.z) - .94 * uv.y;
          float sweep = sin(paddle) - .17 * cos(2.0 * paddle);
          stroke = effort * mix(.25 * sin(paddle - .9),sweep,chest);
          correction *= .25 + .75 * chest;
          transformed.z += side * finTip * chest * (.019 * effort * cos(paddle) - .014 * (1.0 - effort));
        `:``}
        ${r.kind===`cherry`?`
          float pelvic = 1.0 - smoothstep(.005,.011,position.x);
          float paddle = fishAccent.y + side * (.57 + .56 * fishMotion.z) - .79 * uv.y;
          float effort = .44 + .56 * fishAccent.z;
          stroke = mix(sin(paddle) * effort,.34 * sin(paddle - 1.24),pelvic);
          correction *= 1.0 - .64 * pelvic;
          transformed.y += finTip * (1.0 - pelvic) * .017 * effort * cos(paddle);
        `:``}
        ${r.kind===`oto`?`
          // Sweep pectoral rays back while the sucker is sealed. Lift
          // the web just enough for its free edge to clear the pane.
          float grip = fishAccent.x * pairedFin;
          stroke *= 1.0 - .86 * grip;
          transformed.z -= side * max(0.0,abs(position.z) - .052) * .59 * grip;
          transformed.x -= .018 * grip * uv.y;
          // Carry the chest attachment with the operculum. Fold the
          // lower caudal lobe and the anal fin away from the wet pane.
          float shoulder = smoothstep(.061,.106,position.x) * pairedFin;
          transformed.z += side * .0031 * shoulder * fishAccent.z * (1.0 - uv.y);
          float fold = max(0.0,-.045 - position.y) * fishAccent.x;
          transformed.y += fold;
          transformed.x -= fold * .30;
        `:``}
        transformed.x += finTip * (stroke * .013 + correction * .023);
        transformed.y += finTip * (stroke * .008 - correction * .011);
        transformed.z += finTip * (stroke * .011 + correction * .014) * side;
      `),n.fragmentShader=n.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        float edge = smoothstep(.88,.99,vUv.y);
        float root = 1.0 - smoothstep(.0,.57,vUv.y);
        float tail = 1.0 - smoothstep(-.229,-.182,fishRest.x);
        // Resolve individual rays near the camera, preserving their mean
        // coverage when several fall inside one pixel of the phone display.
        float rays = vUv.x * mix(9.0,16.0,tail) + .23 * vUv.y * sin(vUv.x * 8.4);
        float footprint = fwidth(rays);
        float ridge = abs(fract(rays + .5) - .5);
        float thick = .093 + .046 * root;
        float aa = min(.24,footprint * .5) + .01;
        float ray = 1.0 - smoothstep(max(0.0,thick-aa),thick+aa,ridge);
        ray = mix(ray,2.0 * thick,smoothstep(.33,.89,footprint));
        ${r.kind===`tetra`?``:`
          // Soft rays taper and split at different lengths. Keep the leading
          // spines intact and fade the forks before the phone undersamples them.
          float id = floor(rays + .5);
          float seed = fract(sin(id * 23.17 + fishTint * 5.9) * 413.17);
          float resolved = 1. - smoothstep(.16,.49,footprint);
          float soft = smoothstep(.5,2.5,id) * (1. - smoothstep(14.,16.,id));
          float split = soft * smoothstep(.34 + .24 * seed,.94,vUv.y);
          float axis = rays - id + .052 * sin(5.2 * vUv.y + id * 2.2) * vUv.y;
          float gap = min(abs(axis - split * .21),abs(axis + split * (.13 + .11 * seed)));
          float width = thick * (.78 + .47 * seed) * (1. - .57 * split);
          float rib = 1. - smoothstep(max(0.,width - aa),width + aa,gap);
          float joint = sin(vUv.y * (51. + 12. * seed) + 3.1 * id);
          ray = mix(ray,rib * (.65 + .31 * seed + .11 * joint),resolved);
          diffuseColor.a *= 1. - resolved * smoothstep(.73,.99,vUv.y) * (.42 - .28 * rib);
        `}
        ${r.kind===`cory`?`
          float segment = .5 + .5 * sin(vUv.y * 37.0 + rays * 3.2);
          ray *= .28 + .39 * segment;
          diffuseColor.a *= .61 + .18 * tail - .18 * edge;
        `:``}
        ${r.kind===`oto`?`
          float bars = .5 + .5 * cos(vUv.y * 23.7 + 1.24 * sin(vUv.x * 7.3));
          ray *= .34 + .40 * bars;
          diffuseColor.a *= .83 + .18 * bars;
        `:``}
        diffuseColor.rgb = ${l??(r.kind===`cory`?`mix(vec3(.29,.33,.28), vec3(.16,.18,.14), tail * (.25 + .25 * cos(vUv.y * 23.0)))`:r.kind===`rasbora`?`mix(vec3(.47,.34,.21), vec3(.61,.36,.17), tail * (.36 + .32 * root))`:`mix(vec3(.36,.38,.32),vec3(.37,.20,.13),tail * root * .74)`)};
        float amber = ${r.kind===`rasbora`||r.kind===`cherry`?`1.0`:`0.0`};
        ${r.kind===`cherry`?`
          float peduncle = tail * (1.0 - smoothstep(.06,.49,vUv.y));
          diffuseColor.rgb += vec3(.28,.11,.025) * peduncle;
          diffuseColor.a *= 1.0 + peduncle * .81;
          float segment = .5 + .5 * sin(vUv.y * 31.0 + rays * 2.9);
          ray *= .39 + .26 * segment;
          diffuseColor.rgb *= mix(vec3(1.16,.94,.78),vec3(1.25,.63,.45),smoothstep(.92,1.09,fishTint));
          diffuseColor.a *= (1.44 - .37 * edge) * (.88 + .12 * segment);
        `:``}
        ${r.kind===`rasbora`?`
          float lobes = smoothstep(.044,.65,abs(vUv.x - .5) * 2.0);
          float dorsal = smoothstep(.040,.092,fishRest.y) * (1.0 - tail);
          float copper = max(tail * max(root,lobes),dorsal * (1.0 - smoothstep(.52,.97,vUv.x)));
          ray *= .63 + .12 * sin(31.0 * vUv.y + 2.2 * rays);
          float clearEdge = smoothstep(.55,.95,vUv.y);
          copper *= 1. - .46 * clearEdge;
          float baseGold = tail * (1. - smoothstep(.03,.42,vUv.y));
          diffuseColor.rgb = mix(vec3(.46,.51,.45),vec3(.78,.24,.016),copper);
          diffuseColor.rgb += vec3(.36,.096,.003) * baseGold;
          diffuseColor.a *= 1. + .75 * baseGold;
          diffuseColor.a *= (.82 + .89 * copper) * (1.0 - .48 * edge) * (1.0 - .48 * tail * smoothstep(.36,.99,vUv.y));
        `:``}
        ${r.kind===`tetra`?`
          float fanX = fishRest.x + .18 * abs(fishRest.y) + .004 * sin(5.1 * rays) * (1. - smoothstep(.11,.54,footprint));
          float caudalBase = tail * smoothstep(-.288,-.234,fanX);
          float ember = tail * smoothstep(-.256,-.235,fanX);
          float dorsal = (1. - tail) * smoothstep(.052,.078,fishRest.y);
          float segment = .5 + .5 * sin(vUv.y * 42.0 + rays * 3.1);
          float leading = dorsal * (1. - smoothstep(.45,.59,vUv.x));
          float ventralRay = smoothstep(.008,.031,abs(fishRest.z)) * (1. - smoothstep(-.099,-.075,fishRest.y));
          // Bifurcating rays are visible only where the membrane is resolved.
          float fork = smoothstep(.43,.91,vUv.y) * (.20 + .045 * sin(floor(rays + .5) * 5.3));
          float branches = 1. - smoothstep(.02,.077 + aa,abs(ridge - fork));
          ray = mix(ray,branches,.78 * tail * (1. - smoothstep(.18,.54,footprint)));
          ray *= (.29 + .27 * segment) * (1. + .66 * dorsal - .22 * tail);
          diffuseColor.rgb = mix(vec3(.28,.37,.43),mix(vec3(.74,.25,.034),vec3(.38,.018,.006),ember),caudalBase);
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.012,.022,.042),leading);
          diffuseColor.rgb += leading * vec3(.45,.095,.009) * (1. - smoothstep(.004,.016,abs(fishRest.y-.099)));
          diffuseColor.rgb += vec3(.08,.46,.78) * ventralRay * (.15 + ray);
          diffuseColor.a *= .49 + .14 * tail + 1.73 * caudalBase + .65 * ember - .12 * edge + 1.23 * leading + .56 * ventralRay;
        `:``}
        ${r.kind===`guppy`||r.kind===`danio`?`
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.58,.51),fishYoung*.72);
          diffuseColor.a*=1.-fishYoung*mix(.24,.57,tail);
        `:``}
        diffuseColor.rgb += mix(vec3(.26,.29,.27),vec3(.39,.18,.061),amber) * ray;
        diffuseColor.a *= (.184 + ray * .29 + root * .26 + tail * .062) * (1.0 - edge * .29);
      `).replace(`#include <lights_fragment_end>`,`
        #include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
          float throughWeb = .052 + .18 * max(0.0,-dot(normal,directionalLights[0].direction));
          reflectedLight.directDiffuse += directionalLights[0].color * fishKeyVisibility * diffuseColor.rgb * throughWeb;
        #endif
      `)),n.defines={...n.defines,USE_UV:``})},p}var Ve=class{scene;obstacles;uniforms;syncBranches(e){this.surfaces.syncBranches(e);for(let e of this.fish){if(e.restSite){for(let t of this.obstacles)if(this.fromCapsule(e.restSite,t),!(this.offset.lengthSq()>=(t.radius+.38*e.size+.07)**2)){e.restSite=void 0,e.darkSeconds=0;break}}e.graze&&(e.graze.planned=!1,this.surfaces.sites.includes(e.graze.site)||(e.graze=void 0,e.surfaceGrip=0,e.upperAxis.copy(J),e.nextSpecial=this.time+2.2))}}get woodFilm(){return this.surfaces.woodFilm}filmAt;onGraze;onSurfaceTouch;onMeal;feedingSite;strain;hungerFor;fish=[];events=[];random=l(9553);batches=[];cover;surfaces;nextId=0;time=0;forward=new T;alignment=new T;center=new T;separation=new T;relative=new T;ahead=new T;offset=new T;axis=new T;normal=new T;tangent=new T;translation=new T;pairHeading=new T;pairVelocity=new T;passing=new T;avoidance=new T;basis=new m;transform=new y;surfaceCenter=new T;surfaceForward=new T;mouthAxis=new T;mouthOffset=new T;constructor(e,t,n={pulses:r(),time:{value:0},flow:{value:.5},light:{value:1},quality:{value:.75}}){this.scene=e,this.obstacles=t,this.uniforms=n,this.cover=new re(e),this.surfaces=new me(e);for(let t of L)t.count&&this.batches.push(this.createBatch(e,t,n));for(let e of this.batches)this.setFishCount(e.species.kind,e.species.count)}spawnFish(e,t){let{species:n}=e,r=t%3,i=n.kind,o=i===`cory`||i===`oto`,l=X(...n.depth,this.random()),u=new T,d=new T(r===1?-1:1,this.random()*.21-.105,this.random()*.76-.38).normalize(),f=X(...n.scale,this.random()),p=-1/0,h=new T;for(let e=0;e<12;e++){let e=i===`honey`?(t%2?1.35:-.53)+(this.random()-.5)*1.28:X(-3.72,3.87,this.random()),n=o?X(.43,1.57,this.random()):i===`honey`?X(.49,1.29,this.random()):X(-1.18,1.41,this.random());h.set(e,o?s(e,n)+l:a/c*l,n),this.keepInWater(h,f,d,i);let r=1/0;for(let e of this.fish)r=Math.min(r,h.distanceToSquared(e.position));if(r>p&&(p=r,u.copy(h)),r>.42*.42)break}let g=this.random()*q,_=i===`cherry`?t%2?.8+this.random()*.13:1.07+this.random()*.14:X(.79,1.2,this.random()),v=X(...n.speed,this.random()),y={id:this.nextId++,species:n,batch:e,slot:t,position:u,forward:d,heading:d.clone(),desired:new T,phase:g,wave:.44,bank:0,curve:0,tailCarry:0,surfaceGrip:0,respiration:i===`honey`?0:g,condition:1,vitality:1,hypoxiaCare:!1,stress:0,ventilationHz:0,pectoralPhase:t*1.73,glide:0,glideUntil:0,turnGlideUntil:0,honeyMotion:i===`honey`?{steering:new T,finOffset:1.09+.24*_,finPhase:_*q,finEffort:.44,braking:0,gill:.12,swallowAge:1,peckSettle:0,bedAccess:0,directions:Array.from({length:$},()=>new T),tailDrive:0,turnPeak:0}:void 0,quiet:0,darkSeconds:0,fingerResponse:0,fingerReadyAt:0,fingerHabituation:0,size:f,color:_,maturity:1,speed:v,surfaceAccess:0,pitchLimit:o?.32:.49,brakeBlend:1,collisionBrake:0,closeToWood:!1,bedPinch:!1,blockedFor:0,wipeUntil:-2,wipeAway:new T,escapeUntil:0,escape:new T,schoolSignal:new T,schoolTurn:new T,schoolPace:1,leafTurn:0,swimVelocity:d.clone().multiplyScalar(v),cruisingSpeed:X(...n.speed,this.random()),pace:.9,nextPace:this.time+X(.4,3.2,this.random()),nextTurn:this.time+X(.25,2.8,this.random()),detour:new T,depth:l,pod:r,appetite:this.random(),noticeAt:this.time+this.random()*.6,digestUntil:0,feeding:`scan`,mouth:new T,mouthOpen:0,pose:new m,probe:0,phaseUntil:0,biteReadyAt:0,pursuitUntil:0,strikes:0,ignoreUntil:0,reportedOpen:!1,upperAxis:J.clone(),grazeVisits:0,breaths:0,nextSpecial:this.time+(i===`cory`?2+t*3.2+_*17%1*3:i===`honey`?4.3+t%3*5.4:4.1+t%4*1.37)};if(this.resolvePose(y),i===`oto`&&t<2){let e=this.surfaceSite(y);e&&(y.graze=this.startGrazing(y,e,`graze`,this.time),y.grazeVisits=1,this.moveGrazer(y,this.time,0),y.swimVelocity.set(0,0,0))}this.fish.push(y)}bathing;cupCenter=new T;get bathOrigin(){return this.cupCenter.set(.45,a,1.43)}swimInBath(e,t,n){let r=X(.045,1,e.vitality);n*=r,t=e.bathTime=(e.bathTime??t-n)+n;let i=t*.81+e.id+.26*Math.sin(t*1.32+e.color),a=.42*Math.cos(i),o=.2*Math.sin(i);e.position.copy(this.bathOrigin).add(this.relative.set(a,-.56+.065*Math.sin(i*1.4),o)),e.forward.set(-.42*Math.sin(i),.018*Math.cos(i*1.4),.2*Math.cos(i)).normalize(),e.heading.copy(e.forward),e.upperAxis.copy(J),e.phase=(e.phase+n*q*(1.64+.48*Math.cos(i)))%q,e.pectoralPhase+=n*q*2,e.curve=.19+.26*Math.cos(i)**4,e.tailCarry=e.curve,e.wave=.34+.11*Math.cos(i),e.speed=(.22+.13*Math.sin(i)**2)*r,e.bank=.07,e.swimVelocity.copy(e.forward).multiplyScalar(e.speed),e.mouthOpen=.04+.035*Math.sin(e.respiration),this.resolvePose(e)}netCenter;netVelocity;fingerPoint;fingerSince=0;fingerAnchor=new T;fingerRay=new _;fingerClosest=new T;attentive=[];glance=new T;chosenFinger;invite(e,t){return!this.canNotice(e,this.time)||!this.seesFinger(e.position,t)||e.position.distanceToSquared(t)>4.84?!1:(this.glassFinger=void 0,this.chosenFinger=e,this.glassFinger=t,!0)}get glassFinger(){return this.fingerPoint}suspendFinger(){this.fingerPoint=void 0;for(let{fish:e}of this.attentive)e.fingerResponse=0}set glassFinger(e){e&&(!this.fingerPoint||e.distanceToSquared(this.fingerAnchor)>=.25**2)&&(this.fingerAnchor.copy(e),this.fingerSince=this.time),e?this.fingerPoint=e:(this.suspendFinger(),this.chosenFinger=void 0,this.attentive.length=0)}canNotice(e,t){return!e.hypoxiaCare&&e.vitality>=.5&&e!==this.bathing&&!this.netCenter&&!e.restSite&&e.quiet<.15&&!e.air&&!e.graze&&!e.pellet&&e.feeding===`scan`&&!e.closeToWood&&e.escapeUntil<=t&&e.stress<.58&&this.uniforms.light.value>.055}seesFinger(e,t){let n=this.fingerRay;n.origin.copy(e),n.direction.subVectors(t,e);let r=n.direction.lengthSq();if(r<1e-10)return!0;n.direction.normalize();let i=Math.min(e.x,t.x),a=Math.max(e.x,t.x),o=Math.min(e.y,t.y),s=Math.max(e.y,t.y);for(let c of this.obstacles){let{a:l,b:u,radius:d}=c;if(!(Math.max(l.x,u.x)+d<i||Math.min(l.x,u.x)-d>a||Math.max(l.y,u.y)+d<o||Math.min(l.y,u.y)-d>s)&&!(n.distanceSqToSegment(l,u,this.fingerClosest)>=d*d)&&(this.fingerClosest.distanceToSquared(e)<=r||(this.fromCapsule(t,c),this.offset.lengthSq()<d*d)))return!1}return!0}noticeFinger(e){let t=this.fingerPoint;if(t){for(;e-this.fingerSince<.45&&this.attentive.length<2;){let n,r=2.2**2;for(let i of this.fish){let a=i.position.distanceToSquared(t);this.chosenFinger&&this.chosenFinger!==i||a>=r||i.fingerReadyAt>e||this.attentive[0]?.fish===i||!this.canNotice(i,e)||!this.seesFinger(i.position,t)||(n=i,r=a)}if(!n)break;let i=Math.max(0,e-n.fingerReadyAt);n.fingerHabituation=1+n.fingerHabituation*Math.exp(-i/15),n.fingerReadyAt=e+4+Math.min(5,n.fingerHabituation),this.attentive.push({fish:n,since:this.fingerSince})}for(let{fish:n,since:r}of this.attentive){let i=e-r,a=n.position.distanceTo(t),o=n.appetite-.7*n.stress>.47&&a>.32,s=g.smoothstep(i,.06,.36),c=1-g.smoothstep(i,1.1,2),l=1-g.smoothstep(a,.55,2.2);n.fingerResponse=c&&l&&this.canNotice(n,e)&&this.seesFinger(n.position,t)?(o?.96:-.84)*s*c*l/n.fingerHabituation:0}}}noticeWipe(e){for(let t of this.fish){if(this.time<t.wipeUntil+1.4||t.hypoxiaCare||!this.canNotice(t,this.time))continue;let n=1.32-.32*t.appetite,r=t.position.distanceTo(e);if(r>=n)continue;let i=t.wipeAway.subVectors(t.position,e);i.y*=.32,i.normalize().multiplyScalar((1-r/n)*(1.5-.65*t.appetite)),t.wipeUntil=this.time+.85}}netEscape=new T;netCandidates(){return this.fish}bodyHit(e,t=!1){let n=null;for(let t of this.batches){let r=t.meshes[0];if(!t.count||!r.visible)continue;r.computeBoundingSphere();let i=e.intersectObject(r,!1)[0];i?.instanceId!==void 0&&(!n||i.distance<n.distance)&&(n={kind:t.species.kind,slot:i.instanceId,distance:i.distance})}if(n&&t){let t=[];this.scene.traverseVisible(e=>{e instanceof h&&typeof e.userData.rootedLeaves==`boolean`&&t.push(e)});let r=e.intersectObjects(t,!1)[0];if(r&&r.distance<n.distance)return null}return n}individual(e,t){return this.fish.find(n=>n.species.kind===e&&n.slot===t)}getFishCounts(){return Object.fromEntries(L.map(({kind:e})=>[e,this.batches.find(t=>t.species.kind===e)?.count??0]))}setFishCount(e,t){let n=this.batches.find(t=>t.species.kind===e);if(!n&&Number.isFinite(t)&&t>=1&&this.fish.length<44){let t=L.find(t=>t.kind===e);t&&(n=this.createBatch(this.scene,t,this.uniforms),this.batches.push(n))}if(!n||!Number.isFinite(t))return n?.count??0;let r=Y(Math.floor(t),0,44-this.fish.length+n.count);if(r===n.count)return r;if(r<n.count)for(let e=this.fish.length-1;e>=0;e--){let t=this.fish[e];t.batch===n&&t.slot>=r&&this.fish.splice(e,1)}else for(let e=n.count;e<r;e++)this.spawnFish(n,e);n.count=r;for(let e of n.meshes)e.count=r,e.visible=r>0;if(!r&&!n.species.count){this.batches.splice(this.batches.indexOf(n),1);for(let e of n.meshes){e.removeFromParent(),e.dispose(),e.geometry.dispose();for(let t of[e.material].flat())t.dispose()}}return this.draw(),r}createBatch(e,t,n){let r=new v(new Float32Array(176),4),i=new v(new Float32Array(132),3),a=t.kind===`oto`?3:4,o=new v(new Float32Array(44*a),a).setUsage(N),s=t.kind===`honey`?new v(new Float32Array(44),1).setUsage(N):void 0,c=t.kind===`honey`?new v(new Float32Array(44),1).setUsage(N):void 0,l=t.kind===`cory`?new v(new Float32Array(44),1).setUsage(N):void 0,u=t.kind===`honey`?new v(new Float32Array(176),4).setUsage(N):void 0;return r.setUsage(N),i.setUsage(N),{species:t,count:0,meshes:[[Ee(t),`body`],[Me(t),`eyes`],[De(t),`fin`],[Pe(t),`mouth`]].map(([a,d])=>{let p=new f(a,Be(d,n,t,this.feelers),44);return p.name=`${t.name} ${d}`,p.instanceMatrix.setUsage(N),a.setAttribute(`fishMotion`,r),a.setAttribute(`fishJawAndCondition`,i),o&&a.setAttribute(`fishAccent`,o),c&&d===`fin`&&a.setAttribute(`finOffset`,c),s&&d===`body`&&a.setAttribute(`swallowAge`,s),l&&d===`eyes`&&a.setAttribute(`probePhase`,l),u&&a.setAttribute(`honeyFinAction`,u),p.frustumCulled=!1,p.receiveShadow=!0,p.count=0,p.visible=!1,e.add(p),p}),motion:r,jaw:i,accent:o,barbels:l,finAction:u,swallowAge:s,finOffset:c}}positions(){return this.fish.map(({position:e})=>e.clone())}isPursuing(e){return this.fish.some(t=>t.pellet===e)}isResting(e){return!e.hypoxiaCare&&e!==this.bathing&&!!e.restSite&&e.quiet>.8&&e.speed<.12&&!e.pellet}inspect(){return{fish:this.fish.map(e=>({id:e.id,kind:e.species.kind,position:e.position.toArray(),heading:e.heading.toArray(),mouthWorld:e.mouth.toArray(),mouthOpen:e.mouthOpen,targetPelletId:e.pellet?.id,feeding:e.feeding,activity:e.hypoxiaCare?e.vitality===0?`critical`:`recovering`:this.isResting(e)?`resting`:e.excursion?e.excursion.hold>.6&&e.speed<.2?`hover`:`midwater`:e.graze?e.graze.phase===`graze`?`grazing`:`attaching`:e.air?`surface-breath`:e.species.kind===`honey`&&e.speed<.21?`hover`:`swimming`,attachment:e.graze?.phase===`graze`?{kind:e.graze.site.kind,point:e.graze.point.toArray(),normal:e.graze.normal.toArray(),bellyWorld:new T(.02,-.026,0).applyMatrix4(e.pose).toArray()}:void 0,slot:e.slot,condition:e.condition,vitality:e.vitality,stress:e.stress,ventilationHz:e.ventilationHz,ventilationPhase:e.honeyMotion?(this.time*6.9+e.color*q+e.respiration)%q:e.respiration,speed:e.speed,breaths:e.breaths,lastBreath:e.lastBreath,airPhase:e.air?.phase,lastBreathPoint:e.lastBreathPoint?.toArray(),lastBreathError:e.lastBreathError})),events:this.events.map(e=>({...e,mouthWorld:[...e.mouthWorld],pelletWorld:[...e.pelletWorld]}))}}pursuers=new Map;challengers=new Map;committed(e){return e.feeding===`strike`||e.probe>0||(e.honeyMotion?.peckSettle??0)>0}joinPursuit(e,t,n){let r=this.pursuers.get(e),i=this.challengers.get(e);if(!r)this.pursuers.set(e,t);else if(!i)this.challengers.set(e,t);else{let a=r.mouth.distanceToSquared(e.position)>i.mouth.distanceToSquared(e.position);this.giveWay(e,a?r:i,t,n),(a?this.pursuers:this.challengers).set(e,t)}}resolveContest(e,t,n,r){let i=t.mouth.distanceTo(e.position),a=n.mouth.distanceTo(e.position),o=this.committed(t),s=this.committed(n);if(!o&&!s&&Math.min(i,a)>.2&&(Math.min(i,a)>.48||Math.abs(i-a)<.13))return;let c=o===s?i===a?t.id<n.id?t:n:i<a?t:n:o?t:n;this.giveWay(e,c===t?n:t,c,r)}giveWay(e,t,n,r){this.reportFeeding(`yield`,t,e,r),t.ignoredPellet=e,t.ignoreUntil=r+.95,t.route=void 0,t.pellet=void 0,t.feeding=`scan`,t.probe=0,t.honeyMotion&&(t.honeyMotion.peckSettle=0),t.noticeAt=r+.14+.12*t.appetite;let i=this.passing.crossVectors(t.forward,J).normalize(),a=this.relative.subVectors(t.position,n.position);t.detour.copy(i).multiplyScalar(a.dot(i)<0?-1:1),t.detour.y=e.settled?.38:-.14,t.nextTurn=r+1.24}update(e,t,n,r=!0){this.time=t;let i=n.some(e=>e.age>=0&&!e.consumed),o=0,s=0,c=0;for(let r of this.fish){let i=Y(this.strain?.(r.species.kind,r.slot)??0,0,1);if(r.stress=Z(r.stress,i,i>r.stress?1.6:.64,e),r.honeyMotion){let n=X(.4-6.9/q,.58*r.stress,r.vitality);r.ventilationHz=6.9/q+n,r.respiration=(r.respiration+e*q*n)%q,!r.air&&t<r.nextSpecial&&(r.nextSpecial-=e*1.25*r.stress)}else{let n=g.smoothstep(r.speed,.09,.68);r.ventilationHz=X(.4,(1.32+.23*r.color+.51*n+.1*Math.sin(.94*t+r.id))*(1+.71*r.stress),r.vitality),r.respiration=(r.respiration+e*q*r.ventilationHz)%q}this.restInShade(r,e,t),r!==this.bathing&&(r.bathTime=void 0),r===this.bathing||r.vitality<.5?(r.route=void 0,r.pellet=void 0,r.probe=0,r.excursion=void 0,r.graze=void 0,r.air=void 0,r.feeding=`scan`,r.surfaceGrip=0):(this.changePace(r,t),r.feeding===`recover`&&t>=r.digestUntil&&(r.feeding=`scan`),r.pellet&&(r.pellet.consumed||r.pellet.age>32||!n.includes(r.pellet)||t>=r.pursuitUntil||r.strikes>3||!this.layerCanReach(r,r.pellet)||this.trappedAtFood(r,r.pellet,t)?(r.route=void 0,r.probe=0,r.ignoredPellet=r.pellet,r.ignoreUntil=t+(r.escapeUntil>t?6:2),r.pellet=void 0,r.feeding=`scan`,r.honeyMotion&&(r.honeyMotion.peckSettle=0),r.noticeAt=Math.max(r.escapeUntil,t+X(.3,.75,this.random()))):r.species.kind===`cory`||r.species.kind===`oto`?s++:r.species.kind===`cherry`?c++:o++))}if(this.pursuers.clear(),this.challengers.clear(),i)for(let e of this.fish)e.pellet&&(this.pursuers.has(e.pellet)?this.challengers:this.pursuers).set(e.pellet,e);for(let r of this.fish){if(r===this.bathing||r.vitality<.5)continue;let a=r.species.kind===`cory`||r.species.kind===`oto`,l=r.species.kind===`cherry`;if(i&&(a?s<3:l?c<2:o<6)&&!r.graze&&!r.air&&r.feeding===`scan`&&t>=r.noticeAt){r.noticeAt=t+.18+this.random()*.35;let e=this.findPellet(r,n,t);e&&(this.joinPursuit(e,r,t),r.pellet=e,r.feeding=`notice`,r.phaseUntil=t+(r.honeyMotion?.16:.1)+.14*r.appetite,r.pursuitUntil=t+(a||r.honeyMotion?9:7),r.strikes=0,this.reportFeeding(`notice`,r,e,t),a?s++:l?c++:o++)}r.feeding===`notice`&&t>=r.phaseUntil&&(r.feeding=`approach`),r.species.kind===`cory`&&this.coryIntent(r,t,e),this.specialIntent(r,t)}for(let[e,n]of this.challengers)this.resolveContest(e,this.pursuers.get(e),n,t);this.noticeFinger(t);for(let n of this.fish)n!==this.bathing&&!this.holdsSurface(n)&&this.chooseHeading(n,t,e);for(let n of this.fish)n!==this.bathing&&!this.holdsSurface(n)&&this.advance(n,e*X(.13,1,n.vitality),t);this.shareSwimmingSpace();for(let n of this.fish){if(n===this.bathing){this.swimInBath(n,t,e);continue}if(this.holdsSurface(n)){this.moveGrazer(n,t,e);continue}n.vitality<.5&&n.swimVelocity.clampLength(0,.025+n.vitality*1.8);let r=this.relative.copy(n.position);n.position.addScaledVector(n.swimVelocity,e);let i=n.surfaceAccess>.001?K(n.mouth.x,n.mouth.z,t,this.uniforms.flow.value,this.uniforms.pulses.value):a;if(this.keepInWater(n.position,n.size,n.heading,n.species.kind,!!n.air,n.honeyMotion?.bedAccess,n.surfaceAccess,i),this.bathing){let e=this.bathOrigin,t=n.position;if(Math.abs(t.x-e.x)<1.15&&Math.abs(t.z-e.z)<.78&&t.y>e.y-1.2){let n=1.15-Math.abs(t.x-e.x),r=t.z-e.z+.78,i=t.y-e.y+1.2;n<i&&n<r?t.x=e.x+Math.sign(t.x-e.x)*1.15:r<i?t.z=e.z-.78:t.y=e.y-1.2}}let o=r.subVectors(n.position,r);n.blockedFor=n.feeding===`scan`&&!n.air&&!n.graze&&t>n.escapeUntil&&n.swimVelocity.lengthSq()>.12**2&&o.dot(n.swimVelocity)<.24*e*n.swimVelocity.lengthSq()?n.blockedFor+e:Math.max(0,n.blockedFor-2*e),n.blockedFor>.26&&(n.escape.copy(n.forward).negate().addScaledVector(J,.32),n.escape.addScaledVector(this.tangent.crossVectors(n.forward,J),n.id%2?.47:-.47).normalize(),n.escapeUntil=t+1.68,n.blockedFor=0),this.resolvePose(n),this.updateJaw(n,e,t),this.finishSpecialMotion(n,t,e)}r&&this.draw()}surfaceSite(e){let t=(e.slot+e.grazeVisits)%2?`wood`:`glass`,n,r,i=0;for(let a of this.surfaces.sites){if(this.fish.some(e=>e.graze?.site===a||e.position.distanceToSquared(a.point)<.42**2)||!this.canSettle(e,a)||(n??=a,a.kind!==t))continue;if(!this.filmAt)return a;let o=a.woodKey?this.woodFilm.density(a.woodKey):this.filmAt(a.point);(!r||o>i+.04)&&(r=a,i=o)}return r??n}startGrazing(e,t,n,r){return{site:t,phase:n,travel:0,since:r,start:e.position.clone(),heading:e.heading.clone(),point:t.point.clone(),normal:t.normal.clone()}}holdsSurface(e){return e.graze!==void 0&&e.graze.phase!==`approach`}coryVisible(e,t){for(let n=1;n<=3;n++){let r=this.probePoint.lerpVectors(e,t,n*.25);for(let e of this.obstacles)if(this.fromCapsule(r,e),this.offset.lengthSq()<e.radius**2)return!1}return!0}coryIntent(e,t,n){let r=e.excursion;if(e.feeding!==`scan`||e.pellet||e.stress>.55||r&&t>=r.until){r&&(e.nextSpecial=t+24+14*((e.color*13+t*.17)%1)),e.excursion=void 0;return}if(r){let i=s(e.position.x+e.forward.x*.22,e.position.z+e.forward.z*.22);r.level=Math.max(r.level,i+e.depth);let a=Math.abs(e.position.y-r.level)<.23&&!e.closeToWood&&e.collisionBrake<.25&&t>e.escapeUntil;a&&!r.pause&&(r.pause=t+1.6+.65*e.color);let o=a&&t<r.pause;r.hold=Z(r.hold,+!!o,o?4:7,n);return}let i=e.position,o,c=2.2**2;for(let e of this.fish){if(!e.excursion||e===this.bathing||e.position.y<i.y+.16)continue;let t=i.distanceToSquared(e.position);t<c&&this.coryVisible(i,e.position)&&(o=e,c=t)}if(o&&e.nextSpecial-t<7&&(e.nextSpecial-=n*(1-c/4.84)*3),t<e.nextSpecial||e.closeToWood||e.blockedFor>0)return;let l=(e.color*17+e.slot*.618+t*.07)%1,u=o?.excursion?.level??a*(.38+.14*l);e.excursion={level:Math.min(a-.7,u+.26*(l-.5)),until:t+15+6*l,pause:0,hold:0}}specialIntent(e,t){if(!(e.feeding!==`scan`||e.pellet||e.graze||e.air||t<e.nextSpecial)){if(e.species.kind===`oto`){if((this.hungerFor?.(`oto`,e.slot)??1)<.15){e.nextSpecial=t+12;return}let n=this.surfaceSite(e);n?e.graze=this.startGrazing(e,n,`approach`,t):e.nextSpecial=t+2.6}e.species.kind===`honey`&&(e.air={phase:`rise`,since:t})}}planGrazing(e,t){let n=e.position,r=this.grazerApproach(t,e).clone();if(t.planned=!0,t.waypoint=void 0,n.distanceTo(r)<.5)return;let i=this.probePoint,o=e.size*.238,c=(e,t,n)=>{let r=e.distanceTo(t),c=Math.ceil(r/.12),l=r;for(let r=1;r<=c&&l<n;r++){i.lerpVectors(e,t,r/c);let{x:n,y:u,z:d}=i;if(Math.abs(n)>5.08||Math.abs(d)>2.15-.32||u<s(n,d)+.15||u>a-.24)return 1/0;l+=.32*this.cover.density(n,u,d);for(let e of this.obstacles){let t=e.radius+o+.045;if(n<Math.min(e.a.x,e.b.x)-t||n>Math.max(e.a.x,e.b.x)+t||d<Math.min(e.a.z,e.b.z)-t||d>Math.max(e.a.z,e.b.z)+t)continue;this.fromCapsule(i,e);let r=t-this.offset.length();r>0&&(l+=r*12)}}return l},l=c(n,r,1/0);if(l-n.distanceTo(r)<.12)return;let u=new T(r.z-n.z,0,n.x-r.x).normalize(),d=new T;for(let e of[.5,.72,.28])for(let i of[.53,-.53,.96,-.96,1.4,-1.4,0]){d.lerpVectors(n,r,e).addScaledVector(u,i),d.y+=i===0?1.08:.15;let a=c(n,d,l);if(a>=l)continue;let o=a+c(d,r,l-a);o+.07<l&&(l=o,t.waypoint=d.clone())}}grazingTarget(e,t){if(t.planned||this.planGrazing(e,t),t.waypoint){if(e.position.distanceToSquared(t.waypoint)>.24**2)return this.surfaceCenter.copy(t.waypoint);t.waypoint=void 0}return this.grazerApproach(t,e)}grazerApproach(e,t){return this.surfaceCenter.copy(e.site.point).addScaledVector(e.site.tangent,-.21*t.size).addScaledVector(e.site.normal,.43)}moveGrazer(e,t,n){let r=e.graze,i=t-r.since,a=this.forward.copy(e.position),o=(this.hungerFor?.(`oto`,e.slot)??1)<.15,s=r.phase===`graze`,c=i*(14.8+2.6*e.color)+e.id*2.13,l=o?0:(.5+.5*Math.sin(c))**3,u=g.smoothstep(Math.sin(i*2.7+e.color*13)+.53*Math.sin(i*4.1+e.id),-.83,.08);if(s){let t=i/(8.6+e.color*2.8),n=g.smootherstep;r.travel=.035*n(t,.04,.16)-.066*n(t,.29,.44)+.082*n(t,.58,.76)-.043*n(t,.84,.93)+.002*l*u*n(i,0,.3)}let d=r.travel;this.surfaces.sample(r.site,d,r.point,r.normal);let f=this.surfaceForward.copy(r.site.tangent).addScaledVector(r.normal,-r.site.tangent.dot(r.normal)).normalize();if(r.site.heights){let t=this.surfaces.supportSlope(r.site,d,e.size);f.copy(r.site.tangent).addScaledVector(r.site.normal,-t).normalize(),r.normal.addScaledVector(f,-r.normal.dot(f)).normalize()}e.mouthOpen=s?.2+.39*l*u:.2,s&&!o&&n>0&&u>0&&this.onGraze?.(e.slot,r.point,n*l*u*1.65,r.site.woodKey);let p=this.localMouth(e),m=this.surfaceCenter.copy(r.point).addScaledVector(f,-p.x*e.size).addScaledVector(r.normal,r.site.kind===`glass`?45e-5+(.052+.0049*e.mouthOpen)*e.size:.0027-p.y*e.size);if(s)e.position.copy(m),e.heading.copy(f),e.upperAxis.copy(r.normal),(o||i>8.6+e.color*2.8)&&(r.phase=`leave`,r.since=t,r.start.copy(e.position),r.heading.copy(e.heading));else if(r.phase===`settle`){let n=g.smootherstep(i,0,.78);e.position.copy(r.start).lerp(m,n),e.heading.copy(r.heading).lerp(f,n).normalize(),e.upperAxis.copy(J).lerp(r.normal,n).normalize(),n===1&&(r.phase=`graze`,r.since=t,e.grazeVisits++)}else{let n=g.smootherstep(i,0,.83);e.position.copy(r.start).addScaledVector(r.normal,.39*n),e.heading.copy(r.heading).lerp(r.normal,n*.83).normalize(),e.upperAxis.copy(r.normal).lerp(J,n).normalize(),n===1&&(e.graze=void 0,e.nextSpecial=t+3.9+e.color*3.8)}e.forward.copy(e.heading),e.swimVelocity.subVectors(e.position,a).multiplyScalar(n>0?1/n:0),e.speed=e.swimVelocity.length(),e.phase=(e.phase+n*q*1.46)%q,e.surfaceGrip=s?1:r.phase===`settle`?g.smootherstep(i,.23,.78):1-g.smootherstep(i,0,.46),e.wave=Z(e.wave,s?.028:.24,7.1,n),e.bank=Z(e.bank,0,8.6,n),e.curve=Z(e.curve,0,9,n),this.resolvePose(e)}canSettle(e,t){for(let n of[0,.2,.37])for(let r of[.25,.34,.43]){let i=this.probePoint.copy(t.point).addScaledVector(t.tangent,-n*e.size).addScaledVector(t.normal,r);if(i.y<s(i.x,i.z)+.06||i.y>a-.05)return!1;for(let t of this.obstacles)if(this.fromCapsule(i,t),this.offset.lengthSq()<(t.radius+.038*e.size)**2)return!1}return!0}finishSpecialMotion(t,n,r){let i=t.graze;if(i?.phase===`approach`){let e=this.grazerApproach(i,t),a=!i.waypoint&&t.position.distanceToSquared(e)<.16**2,o=a&&!this.canSettle(t,i.site);!a&&t.position.distanceToSquared(i.start)<.06**2?i.paused=(i.paused??0)+r:(i.start.copy(t.position),i.paused=0),a&&!o&&this.fish.every(e=>e===t||e.position.distanceToSquared(i.site.point)>.37**2)?(i.phase=`settle`,i.since=n,i.start.copy(t.position),i.heading.copy(t.heading)):(o||i.paused>1.4||n-i.since>11)&&(t.graze=void 0,t.nextSpecial=n+2.2,t.grazeVisits++)}let a=t.air;if(!a)return;let o=n-a.since;if(a.phase===`depart`){o>1.16&&(t.air=void 0,t.nextSpecial=n+14.5+8.3*t.color+t.slot*.8);return}let s=K(t.mouth.x,t.mouth.z,n,this.uniforms.flow.value,this.uniforms.pulses.value);if(a.phase===`rise`&&Math.abs(s-t.mouth.y)<.022?(a.phase=`sip`,a.since=n):(a.phase===`sip`&&o>.28||a.phase===`rise`&&o>5)&&(a.phase=`depart`,a.since=n),a.phase===`sip`){t.position.y+=Y(s-t.mouth.y,-.32*r,.32*r),this.resolvePose(t);let i=Math.abs(K(t.mouth.x,t.mouth.z,n,this.uniforms.flow.value,this.uniforms.pulses.value)-t.mouth.y);!a.counted&&t.mouthOpen>.23&&i<.007&&(a.counted=!0,t.breaths++,t.lastBreath=n,t.lastBreathPoint=t.mouth.clone(),e(this.uniforms.pulses.value,t.mouth,n,!0),this.onSurfaceTouch?.(t.mouth.x,t.mouth.z),t.lastBreathError=i)}}trappedAtFood(e,t,n){if(!t.settled||e.species.kind!==`cory`&&e.species.kind!==`oto`)return!1;let r=e.mouth.distanceTo(t.position),i=e.route??={best:r,last:n,tried:!1,until:0};if(i.waypoint){if(e.position.distanceToSquared(i.waypoint)<.15**2)i.entry=i.waypoint,i.waypoint=void 0,i.best=r,i.last=n;else if(n>=i.until)return this.leaveGrain(e,t,n);return!1}if(!e.closeToWood||this.committed(e)||e.waitingFor||e.feeding!==`approach`||r<i.best-.032)return i.best=r,i.last=n,!1;if(n-i.last<.85)return!1;if(i.tried)return this.leaveGrain(e,t,n);i.tried=!0;let a=t.position,o=e.position,c=Math.atan2(o.z-a.z,o.x-a.x),l=new T,u=.238*e.size,d=1/0;for(let t=1;t<=6;t++)for(let n of[-1,1]){let r=c+n*t*Math.PI/6,f=Math.cos(r),p=Math.sin(r),m=a.x+f*.61,h=a.z+p*.61;if(Math.abs(m)>5.04||Math.abs(h)>1.79)continue;let g=s(m,h)+.25,_=.25;for(let t=1;t<=8&&_>=0;t++){let n=t/4;if(t<=4)l.set(X(o.x,m,n),X(o.y,g,n),X(o.z,h,n));else{let t=X(.61,.175*e.size,n-1);l.set(a.x+f*t,X(g,a.y+.12*e.size,n-1),a.z+p*t)}if(l.y<s(l.x,l.z)+.08){_=-1;break}for(let e of this.obstacles)if(this.fromCapsule(l,e),_=Math.min(_,this.offset.length()-e.radius-u),_<0)break}if(_<0)continue;let v=Math.hypot(o.x-m,o.z-h)-_*5;v<d&&(d=v,i.waypoint=l.clone().set(m,g,h))}return i.waypoint?(i.until=n+2.7,this.reportFeeding(`detour`,e,t,n),!1):this.leaveGrain(e,t,n)}leaveGrain(e,t,n){return this.reportFeeding(`leave`,e,t,n),e.escape.subVectors(e.position,t.position).normalize().addScaledVector(J,.25).normalize(),e.escapeUntil=n+1.05,!0}firstAtBottomGrain(e){let t=e.pellet;if(!t||e.species.kind!==`cory`||e.feeding===`strike`)return;let n=e.mouth.distanceToSquared(t.position);if(!(n>.65*.65))for(let r of this.fish){if(r===e||r.species.kind!==`cory`||!r.pellet||r.pellet.position.distanceToSquared(t.position)>.42*.42)continue;let i=r.mouth.distanceToSquared(r.pellet.position);if(!(i>.2304)&&(r.feeding===`strike`||i+r.id*.0015<n+e.id*.0015))return r}}bodyReach(e,t,n=1){let r=e.pose.elements,{x:i,y:a,z:o}=t,s=n*(r[0]*i+r[1]*a+r[2]*o),c=n*(r[4]*i+r[5]*a+r[6]*o),l=r[8]*i+r[9]*a+r[10]*o,u=e.species.sections??Se,d=0;for(let e of u){let t=e[2]*c,n=e[3]*l;d=Math.max(d,e[0]*s+e[1]*c+Math.sqrt(t*t+n*n))}return d}shareSwimmingSpace(){for(let e=0;e<2;e++)for(let t=0;t<this.fish.length;t++){let n=this.fish[t];for(let r=t+1;r<this.fish.length;r++){let t=this.fish[r],i=this.pairHeading.subVectors(t.position,n.position),o=i.lengthSq();if(o>.6084||o<1e-8)continue;let c=Math.sqrt(o);i.multiplyScalar(1/c);let l=n.closeToWood||t.closeToWood||n.blockedFor>0||t.blockedFor>0||n.graze||t.graze||Math.max(Math.abs(n.position.z),Math.abs(t.position.z))>2.15-.6,u=this.bodyReach(n,i)+this.bodyReach(t,i,-1)+(l?.068:.022);if(e===0&&c<.425&&(n.bedPinch||t.bedPinch)&&n.species.kind===`cory`&&t.species.kind===`cory`){let e=n.waitingFor===t||t.feeding===`strike`?n:t.waitingFor===n||n.feeding===`strike`?t:n.position.y>t.position.y?n:t,r=1-g.smoothstep(c,.21,.425);e.swimVelocity.y=X(e.swimVelocity.y,.53,r*.84)}if(e===0&&l&&c<u+.045&&!n.pellet&&!t.pellet&&!n.air&&!t.air&&!n.graze&&!t.graze&&!n.bedPinch&&!t.bedPinch){let e=n.position.y>t.position.y?n:t,r=e===n?t:n,i=1-g.smoothstep(c-u,-.075,.045);e.position.y<a-.46&&(e.swimVelocity.y=X(e.swimVelocity.y,.37,i)),r.position.y>s(r.position.x,r.position.z)+.48&&(r.swimVelocity.y=X(r.swimVelocity.y,-.29,i))}let d=this.pairVelocity.subVectors(n.swimVelocity,t.swimVelocity).dot(i),f=(n.honeyMotion||t.honeyMotion)&&(n.pellet||t.pellet)&&Math.max(n.position.y,t.position.y)>a-.65,p=Math.max(-.32,(c-u)*(f&&c>u?3.6:6.2)),m=Math.min(.44,(d-p)*.5);if(m<=0)continue;let h=!this.holdsSurface(n),_=!this.holdsSurface(t),v=.5;if(h&&_&&f){let e=Math.max(0,n.swimVelocity.dot(i)),r=Math.max(0,-t.swimVelocity.dot(i));v+=.36*(e-r)/(.12+e+r)}h&&n.swimVelocity.addScaledVector(i,-2*m*(_?v:1)),_&&t.swimVelocity.addScaledVector(i,2*m*(h?1-v:1))}}}layerCanReach(e,t){let n=t.position.y-s(t.position.x,t.position.z);return e.species.kind===`cory`||e.species.kind===`oto`?t.settled===!0||n<.44:e.honeyMotion&&(t.settled||n<.53)?e.pellet===t||e.position.y-t.position.y<1.16:t.settled||n<.53?!1:e.species.kind===`cherry`&&t.kind===`sink`&&t.id!==void 0&&t.id%4==0?n>.69&&n<2.15:t.kind!==`sink`||t.id!==void 0&&t.id%3==0}restInShade(e,t,n){let r=e.species.kind;if(r!==`danio`&&r!==`guppy`&&r!==`tetra`&&r!==`rasbora`&&r!==`cherry`)return;let i=e.position,o=e.hypoxiaCare||e===this.bathing||e.feeding!==`scan`||e.pellet||e.stress>.25||e.escapeUntil>n||this.netCenter&&i.distanceToSquared(this.netCenter)<1.44,c=e.restSite,l=c&&(i.distanceToSquared(c)>.64||c.y>a-.28||c.y<s(c.x,c.z)+.18||this.cover.density(c.x,c.y,c.z)>.45);if(o||this.uniforms.light.value>.09||l)e.darkSeconds=0,e.restSite=void 0;else if(this.uniforms.light.value<.055&&!e.restSite){e.darkSeconds+=t;let n=(r===`cherry`?3:r===`rasbora`?4:2)+4*e.appetite;e.darkSeconds>n&&!e.closeToWood&&e.collisionBrake<.3&&!e.blockedFor&&i.y<a-.28&&i.y>s(i.x,i.z)+.18&&this.cover.density(i.x,i.y,i.z)<.18&&(this.cover.density(i.x,i.y-.32,i.z)+this.cover.density(i.x,i.y,i.z-.36)+this.cover.density(i.x+.36,i.y,i.z)+this.cover.density(i.x-.36,i.y,i.z)>.15||e.darkSeconds>n+5)&&(e.restSite=i.clone())}e.quiet=Z(e.quiet,+!!e.restSite,e.restSite?1.5:o?6:1.8,t)}findPellet(e,t,n){let r=this.hungerFor?.(e.species.kind,e.slot)??1,i=e.species.kind===`oto`?.65+.35*r:1,o=g.smoothstep(r,0,.5)*(1-.85*e.stress)*i;if(!o)return;let s,c=1/0,l=e.species.kind===`cory`||e.species.kind===`oto`;for(let r of t){if(r.consumed||r.age<.18+e.appetite*.54||r.age>31||r===e.ignoredPellet&&n<e.ignoreUntil||!this.layerCanReach(e,r))continue;this.relative.subVectors(r.position,e.position);let t=this.relative.length(),i=this.relative.dot(e.forward)/Math.max(.03,t),u=l?1.63+e.appetite*.56:2.08+e.appetite*.56;if(t>o*(1-.72*e.quiet)*(u+Math.min(r.age*.085,l?1.65:.85))||e.species.kind===`cory`&&r.settled&&!this.coryVisible(e.mouth,r.position))continue;let d=this.pursuers.get(r);if(d){let t=this.challengers.get(r);if(this.committed(d)||t&&this.committed(t))continue;let n=d.mouth.distanceTo(r.position),i=t?Math.min(n,t.mouth.distanceTo(r.position)):n,a=e.mouth.distanceTo(r.position);if(i<.21||a>i+(t?-.15:.22))continue}let f=0;if(!l&&r.position.y>a-.55)for(let e of this.fish){if(!e.pellet||e.pellet.consumed)continue;let t=e.pellet.position.distanceToSquared(r.position);f+=1-g.smoothstep(t,.008,.17)}let p=t-i*.39+.23*f+(d?.58:0)+(e.honeyMotion&&r.settled?.22:0);p<c&&(c=p,s=r)}return s}changePace(e,t){let n=e.species.kind===`cory`||e.species.kind===`oto`,r=e.species.kind===`honey`,i=e.species.kind===`cherry`;if(t>=e.nextPace){let a=e.pace,o=this.random();o<(r?.45:n?.32:i?.24:.16)?(e.pace=i?X(.07,.23,this.random()):X(.12,.33,this.random()),e.nextPace=t+X(r?.79:.45,r?2.17:1.45,this.random())):o>.84?(e.pace=X(1.38,r?2.38:1.88,this.random()),e.nextPace=t+X(.41,1.18,this.random())):(e.pace=X(.73,1.16,this.random()),e.nextPace=t+X(1.45,4.7,this.random())),a>1.29&&e.pace<1.15&&(e.glideUntil=t+.34+.18*e.color)}if(t>=e.nextTurn){e.nextTurn=t+X(1.1,4.3,this.random());let r=this.random()>.5?1:-1,i=X(.18,1.15,this.random()),a=X(-.24,.25,this.random())*(n?.39:1);e.detour.set(-e.forward.z*r*i,a,e.forward.x*r*i)}}chooseHeading(e,t,n){let r=e.position,{kind:i}=e.species,o=i===`cory`||i===`oto`,l=i===`rasbora`,d=e.desired.copy(e.forward).multiplyScalar(.79);this.alignment.set(0,0,0),this.center.set(0,0,0),this.separation.set(0,0,0),this.avoidance.set(0,0,0);let f=this.passing.crossVectors(e.forward,J).normalize(),p=0,m=i===`danio`||l||i===`tetra`,h=l?2.35:i===`danio`?3.28:2.12,_=0,v=0,y=0,b=0;for(let t of this.fish){if(e===t)continue;let n=this.relative.subVectors(t.position,r),a=n.length(),o=m&&!e.pellet?.58:.53;if(a<o&&a>1e-4&&this.separation.addScaledVector(n,-(o-a)/a*3.3),a<.84&&a>1e-4){let r=this.pairVelocity.subVectors(t.swimVelocity,e.swimVelocity),i=Y(-r.dot(n)/Math.max(.04,r.lengthSq()),0,.25),o=this.pairHeading.copy(n).addScaledVector(r,i),s=o.length();s>1e-4?o.multiplyScalar(1/s):o.copy(n).multiplyScalar(1/a);let c=this.bodyReach(e,o)+this.bodyReach(t,o,-1),l=(1-g.smoothstep(s,c*.88,c+.15))*g.smoothstep(n.dot(e.forward)/a,-.3,.52),u=n.dot(f),d=Math.abs(u)<.045?1:-Math.sign(u);this.avoidance.addScaledVector(f,d*l*.88),this.avoidance.addScaledVector(o,-.24*l),p=Math.max(p,l)}if(t.species!==e.species)continue;if(e.excursion){if(t.excursion&&a<2.4&&this.coryVisible(r,t.position)){let e=1-g.smoothstep(a,.65,2.4);this.alignment.addScaledVector(t.forward,e),this.center.addScaledVector(n,e),b+=e}continue}if(t.excursion)continue;let s=e.forward.dot(t.forward);if(m&&a<h&&a>1e-4){let r=n.dot(e.forward)/a,o=.26+.74*g.smoothstep(r,-.84,.38),c=1-g.smoothstep(a,.58,h),l=e.pod===t.pod?1:g.smoothstep(s,-.2,.68),u=i===`danio`?.42*g.smoothstep(a,1.2,2.1):0,d=o*c*Math.max(u,l);this.alignment.addScaledVector(t.forward,d),this.center.addScaledVector(n,d*g.smoothstep(a,.45,1.15)),b+=d;let f=d*Math.max(0,r)*Math.max(0,s);v+=f,y+=f*a,_+=f*(t.speed+.56*(a-.71))}else!m&&a<1.69&&(e.pod===t.pod||s>.3)&&(this.alignment.add(t.forward),this.center.add(n),b++)}if(m){let t=1/Math.max(.42,b),r=this.alignment.multiplyScalar(t*(l?.71:.57)).addScaledVector(this.center,t*(l?.69:.56)),i=e.id*.618033989%1,a=g.smoothstep(y/Math.max(.15,v),.55,1.8),o=.052+.047*i+.055*a,s=n/o,c=Math.exp(-s);e.schoolTurn.multiplyScalar(c).addScaledVector(e.schoolSignal,s*c).addScaledVector(r,1-(1+s)*c),e.schoolSignal.lerp(r,1-c),d.add(e.schoolTurn);let u=(_-v*e.cruisingSpeed)/Math.max(.45,v);e.schoolPace=Z(e.schoolPace,1+Y(.62*u,-.26,.32),.52/o,n)}else if(e.excursion){let n=1/Math.max(1,b);d.addScaledVector(this.alignment,.51*n).addScaledVector(this.center,.62*n);let i=u(r,t,this.probeFlow);d.addScaledVector(i,-e.excursion.hold*this.uniforms.flow.value*3)}else b>0&&(d.addScaledVector(this.alignment,(i===`cherry`?.25:.46)/b),d.addScaledVector(this.center,(i===`cherry`?.15:.24)/b));let x=m?t*(l?.94:1.03)+(l?5.6:0)+1.25*(e.id*.618034%1-.5):t,S=Math.sin(x*.113+e.pod*2.57)*(o?2.78:i===`honey`?1.26:2.14)+.25,C=(o?1.04:l?-.34:i===`honey`?.61:.28)+Math.sin(x*.197+e.pod*1.71)*.58;if(e.feeding===`scan`&&!e.air&&!e.graze&&!e.excursion&&e.stress<.45){let n=this.feedingSite?.(i,e.slot);if(n){let a=this.hungerFor?.(i,e.slot)??1,o=t*(.17+.08*e.appetite)+e.color*13+e.appetite*7,s=g.smoothstep(Math.sin(o),-.25,.85)*n.weight*g.smoothstep(a,.38,.88)*(1-e.stress/.45)*g.smoothstep(this.uniforms.light.value,.04,.34),c=n.x-r.x,l=n.z-r.z,u=s*(m?.68:.9)/Math.max(.85,Math.hypot(c,l));d.x+=c*u,d.z+=l*u}}if(d.x+=(S-r.x)*(o?.1:.14),d.z+=(C-r.z)*(o?.49:.23),o){let n=s(r.x+e.forward.x*.22,r.z+e.forward.z*.22),a=Math.max(0,Math.sin(t*.44+e.color*12))**4*.16,o=e.excursion?Math.max(n+e.depth,e.excursion.level):n+e.depth+a;d.y+=i===`cory`?Y((o-r.y)*2.6,-1.4,1.4):(o-r.y)*2.6}else{let n=e.depth*(a/c),i=a-.54-.33*e.color,o=e.pellet||e.air?0:e.stress*(e.honeyMotion?.39:e.species.kind===`cherry`?.68:.87);d.y+=(X(n,Math.max(n,i),o)+Math.sin(t*.26+e.color*10)*.27-r.y)*.58}if(d.addScaledVector(e.detour,Math.min(1,(e.nextTurn-t)*.48)),e.feeding===`recover`&&(d.y+=o?.11:-.34,d.addScaledVector(e.detour,.53)),e.pellet){let t=this.relative.subVectors(e.route?.waypoint??e.pellet.position,r);if(o){let n=-.085*e.size;t.y-=n;let r=Math.hypot(t.x,t.z),a=i===`cory`?g.smoothstep(-t.y,.12,.65):0;t.y=Y(t.y,-Math.max(r,.2*a)*(.46+1.34*a),r*.35)}else if(t.y-=e.species.mouth[1]*e.size,e.honeyMotion&&(e.pellet.settled||e.honeyMotion.bedAccess>.55)&&e.feeding!==`strike`){let n=e.mouth.distanceTo(e.pellet.position),r=X(.37,.972,e.feeding===`notice`?0:1-g.smoothstep(n,.12,.57)),i=Math.max(.22*e.size,Math.hypot(t.x,t.z));t.y=Math.max(t.y,-i*r/Math.sqrt(1-r*r))}let n=t.length();d.multiplyScalar(.08).addScaledVector(t,1.64/Math.max(.045,n))}if(e.waitingFor=this.firstAtBottomGrain(e),e.waitingFor){let t=this.relative.subVectors(e.waitingFor.position,r).dot(f)>0?-1:1;d.addScaledVector(f,t*1.4),d.y+=.32,p=Math.max(p,.7)}if(e.collisionBrake=Z(e.collisionBrake,p,12.8,n),e.restSite&&!e.pellet){let t=this.relative.subVectors(e.restSite,r),n=g.smoothstep(t.length(),.23,.62);t.normalize().multiplyScalar(n).addScaledVector(e.forward,1-n),d.lerp(t,e.quiet)}if(t<e.wipeUntil&&!e.hypoxiaCare&&this.canNotice(e,t)&&d.addScaledVector(e.wipeAway,g.smoothstep(e.wipeUntil-t,0,.65)),e.fingerResponse&&this.fingerPoint){let t=this.glance.subVectors(this.fingerPoint,r);t.y*=o?.16:.52,d.addScaledVector(t.normalize(),e.fingerResponse)}d.addScaledVector(this.avoidance,e.feeding===`strike`?.37:1),d.addScaledVector(this.separation,e.pellet?.2:.77);let w=(e.honeyMotion||m||i===`guppy`)&&e.pellet?g.smoothstep(e.pellet.position.y,a-.26,a-.1):0;if(e.surfaceAccess=Z(e.surfaceAccess,w,w>e.surfaceAccess?14:3.6,n),this.skirtLeaves(e,n),this.avoidBoundaries(e),e.route?.entry&&e.pellet&&!e.waitingFor){let t=this.relative.subVectors(e.pellet.position,e.route.entry).normalize(),n=1-g.smoothstep(r.distanceTo(e.pellet.position),.26,.63);d.normalize().lerp(t,.86*n)}if(e.escapeUntil>t&&e.feeding===`scan`&&!e.air&&!e.graze){let n=g.smoothstep(e.escapeUntil-t,0,.52);d.normalize().lerp(e.escape,.89*n)}if(e.graze?.phase===`approach`){let t=this.grazingTarget(e,e.graze).sub(r).normalize();d.multiplyScalar(.31).addScaledVector(t,2.7)}if(e.air){let n=K(e.mouth.x,e.mouth.z,t,this.uniforms.flow.value,this.uniforms.pulses.value)-e.mouth.y,r=e.air.phase===`depart`,i=r?-.67:.76+.56*g.smoothstep(n,.06,.59);d.multiplyScalar(r?.54:.32).addScaledVector(e.forward,.88),d.y=i*Math.max(.26,Math.hypot(d.x,d.z))}let T=e.honeyMotion;if(T&&e.feeding===`scan`&&!e.air){let n=Math.hypot(d.x,d.z)*Math.hypot(e.forward.x,e.forward.z),r=(d.x*e.forward.x+d.z*e.forward.z)/Math.max(.001,n);d.y*=X(.42,1,g.smoothstep(r,.39,.94));let i=1-g.smoothstep(e.speed,.08,.25),a=i*(.024*Math.sin(t*3.1+e.color*9)+.078*Math.sin(e.phase-3.95)*T.tailDrive);d.addScaledVector(f,a),d.y+=i*(.028*Math.sin(t*2.6+e.color*5)+.032*T.tailDrive)}if(d.lengthSq()<1e-4&&d.copy(e.forward),d.normalize(),e.species.kind===`cory`){if(!e.route?.waypoint&&e.pellet?.settled&&!e.waitingFor&&e.feeding!==`notice`){let t=1-g.smoothstep(e.mouth.distanceTo(e.pellet.position),.065,.22),n=e.feeding===`strike`;d.y=X(d.y,n?-.42:-.24,t),d.normalize()}else if(e.feeding===`recover`){let n=t-e.biteReadyAt+.12;d.lerp(e.forward,1-g.smoothstep(n,.08,.29)).normalize()}}if(T&&e.pellet&&T.bedAccess>.55&&e.feeding!==`notice`){let t=1-g.smoothstep(e.mouth.distanceTo(e.pellet.position),.12,.28),n=X(d.y,-.87,t*.87),r=Math.hypot(d.x,d.z);if(t>0&&r>.001&&n<d.y){let e=Math.sqrt(1-n*n)/r;d.set(d.x*e,n,d.z*e)}}if(T){let n=this.bedWithdrawal(e,t),r=1-g.smoothstep(n,.4,1);r>0&&d.lerp(e.forward,.97*r).normalize()}}bedWithdrawal(e,t){return e.feeding!==`recover`||(e.honeyMotion?.bedAccess??0)<.68?1:Y((t-e.biteReadyAt+.12)/.4,0,1)}skirtLeaves(e,t){let n=e.position,r=e.desired,i=Math.hypot(r.x,r.z);if(i<.01||e.air||e.graze||e.feeding===`strike`||e.feeding===`recover`){e.leafTurn=0;return}let a=r.x/i,o=r.z/i,s=e.pellet?Math.min(.95,n.distanceTo(e.pellet.position)-.2):.58,c=0,l=0,u=0;for(let e=.2;e<s;e+=.16){let t=n.x+a*e,s=n.z+o*e,d=n.y+g.clamp(r.y/i,-.42,.42)*e,f=this.cover.density(t,d,s);if(f<.04)continue;let p=Math.min(.34,e*.75);c+=f,l+=this.cover.density(t+o*p,d,s-a*p),u+=this.cover.density(t-o*p,d,s+a*p)}let d=Math.abs(e.leafTurn)>.12?Math.sign(e.leafTurn):Math.abs(l-u)<.025?e.id%2?1:-1:l<u?1:-1,f=g.smoothstep(c,.1,.95),p=d*f*(e.pellet?1.65:.58);e.leafTurn=Z(e.leafTurn,p,f>0?8:5,t),s<.25||(r.x+=o*e.leafTurn,r.z-=a*e.leafTurn,r.y+=f*.13)}avoidBoundaries(e){let t=e.position,n=e.desired,r=e.species.kind===`cory`||e.species.kind===`oto`,c=this.ahead.copy(t).addScaledVector(e.forward,(r?.22:.33)+e.speed*.5),l=i-.38,u=o-.32;Math.abs(c.x)>l&&(n.x-=Math.sign(c.x)*(.5+(Math.abs(c.x)-l)*5.5)),Math.abs(c.z)>u&&(n.z-=Math.sign(c.z)*(.37+(Math.abs(c.z)-u)*5.5));let d=r?e.pellet?.1:.14:X(.58,.13,e.honeyMotion?.bedAccess??0),f=s(c.x,c.z)+d;c.y<f&&(n.y+=(f-c.y)*(r?4.5:5.4));let p=a-(e.pellet?.16:.43)+.19*e.surfaceAccess;c.y>p&&(n.y-=(c.y-p)*(e.pellet?3.5:5.1)),e.bedPinch=!1,e.closeToWood=!1;let m=r&&t.y-s(t.x,t.z)<.29;for(let i of this.obstacles){if(!e.closeToWood||m&&!e.bedPinch){this.fromCapsule(t,i);let n=this.offset.lengthSq();e.closeToWood||=n<(i.radius+.38*e.size+.07)**2,e.bedPinch||=m&&n<(i.radius+.238*e.size+.06)**2}this.fromCapsule(c,i);let a=this.offset.length(),o=i.radius+(r?.255:.4);a>=o||(a>.001?this.offset.multiplyScalar(1/a):this.offset.copy(J),n.addScaledVector(this.offset,.39+(o-a)*5.3),this.offset.dot(e.forward)<-.76&&(this.tangent.crossVectors(J,this.offset),this.tangent.dot(n)<0&&this.tangent.negate(),n.addScaledVector(this.tangent,.77),n.y+=r?.15:.25))}}fromCapsule(e,t){this.axis.subVectors(t.b,t.a),this.offset.subVectors(e,t.a);let n=this.axis.lengthSq();n>1e-6&&this.offset.addScaledVector(this.axis,-Y(this.offset.dot(this.axis)/n,0,1))}keepInWater(e,t,n,r,c=!1,l=0,u=0,d=a){let f=r===`cory`||r===`oto`,p=(f?.238:ge)*t;for(let t of this.obstacles){this.fromCapsule(e,t);let n=t.radius+p,r=this.offset.length();r<n&&(r<1e-5?this.offset.copy(J):this.offset.multiplyScalar(1/r),e.addScaledVector(this.offset,n-r))}let m=(f?.296:r===`guppy`?.46:r===`rasbora`?.357:.35)*t+.017;e.x=Y(e.x,-i+m,i-m),e.z=Y(e.z,-o+m,o-m);let h=Math.max(0,-n.y),g=r===`guppy`,_=t*((g?.468:.379)*h+(g?.153:.112)*Math.sqrt(1-h*h)),v=Math.max(0,n.y),y=(g?.468:.325)*v+(g?.141:.074)*Math.sqrt(1-v*v),b=X(f?t*Math.max(.091,.213*h+.049,y)+.018:Math.max(p+.035,g?t*y+.018:0),t*Math.max(.27*h+.018,.171*Math.sqrt(1-h*h),y)+.011,l);e.y=Y(e.y,s(e.x,e.z)+b,X(a,d,u)-Math.max(t*(c?.145:X(.205,.145,u)),_))}advance(e,t,n){let r=e.species.kind===`cory`||e.species.kind===`oto`,i=e.honeyMotion,o=e.pellet;if(i){let n=o&&(o.settled||o.position.y-s(o.position.x,o.position.z)<.49)?1:e.feeding===`recover`?i.bedAccess:0;i.bedAccess=Z(i.bedAccess,n,n>i.bedAccess?8:3.4,t)}let c=0;if(this.netCenter&&!e.closeToWood&&e.escapeUntil<=n){let t=this.netEscape.copy(e.position).sub(this.netCenter),n=.78+.28*e.appetite,r=t.length();if(r<n&&r>.001){let i=this.netVelocity;if(i&&!o&&!e.air&&!e.graze&&e.feeding===`scan`&&!e.restSite&&e.quiet<.15&&e.vitality>=.5&&e.collisionBrake<.2){let e=(t.x*i.x+t.z*i.z)/r;c=g.smoothstep(e,.45,4.2)*(1-g.smoothstep(r/n,.34,1))}t.y*=.38;let a=(1-r/n)*(o?.52:1.32)+c*.86;e.desired.addScaledVector(t.normalize(),a).normalize()}}let l=(o?i?4.05:4.65:i?1.83+.87*e.collisionBrake+.48*Math.abs(e.pace-1):2.45+Math.abs(e.pace-1)*.83)+c*(r?.65:1.55),d=e.forward.angleTo(e.desired),f=Math.min(d,l*t,d*t*3.4),p=this.forward.copy(e.forward);if(f>1e-5||i){if(this.axis.crossVectors(e.forward,e.desired),this.axis.lengthSq()<1e-6&&this.axis.copy(J),this.axis.normalize(),i){if(e.pellet||e.air)i.steering.copy(this.axis).multiplyScalar(f/Math.max(.001,t));else{this.axis.multiplyScalar(Math.min(l,d*3.4));let e=i.steering.dot(this.axis)<0?13:7.8;i.steering.lerp(this.axis,1-Math.exp(-t*e)),f=Math.min(i.steering.length()*t,d+.012),this.axis.copy(i.steering).normalize()}}f>1e-5&&e.forward.applyAxisAngle(this.axis,f)}let m=e.air?.84:o?r?.43:.82:r?.32:.49;e.species.kind===`cory`&&o&&(m+=.42*g.smoothstep(e.position.y-o.position.y,.24,.76)),i&&!e.air&&(m=o?X(o.position.y>a-.19?.59:.76,.911,i.bedAccess):X(.33,.88,i.bedAccess));let h=e.pitchLimit=Z(e.pitchLimit,m,m>e.pitchLimit?9.5:6.5,t);if(Math.abs(e.forward.y)>h){let t=Math.hypot(e.forward.x,e.forward.z),n=Math.sqrt(1-h*h)/Math.max(t,1e-5);e.forward.set(e.forward.x*n,Math.sign(e.forward.y)*h,e.forward.z*n)}let _=i&&e.feeding===`scan`&&!e.air,v=e.heading.x,y=e.heading.z;e.heading.lerp(e.forward,1-Math.exp(-t*21)).normalize();let b=(_?v*e.heading.z-y*e.heading.x:p.x*e.forward.z-p.z*e.forward.x)/Math.max(t,.001),x=Y(Math.abs(b)*.39,0,1),S=i?.17:.27;e.bank=Z(e.bank,Y(b*(r?.062:i?.093:.115),-S,S),i?6.9:8.8,t),e.curve=Z(e.curve,Y(b*(i?.51:.32),-.69,.69),i?12.8:10.5,t);let C=e.species.kind===`danio`||e.species.kind===`tetra`||e.species.kind===`rasbora`;if(e.species.kind===`cherry`||C){let n=C?8.4+3.2*e.speed:7.3;e.tailCarry=Z(e.tailCarry,e.curve,n,t);let r=g.smoothstep(e.speed-e.cruisingSpeed*e.pace,.02,.34),i=Math.max(x,r,e.collisionBrake,1-g.smoothstep(e.speed,.12,.53));e.pectoralPhase=(e.pectoralPhase+t*q*(1.82+1.36*i+.63*e.color))%q,e.glide=Z(e.glide,1-i,10,t)}if(i){let r=_?4.6+3.1*Math.min(.9,e.speed):4.7;e.tailCarry=Z(e.tailCarry,e.curve,r,t),!_||e.collisionBrake>.24||e.escapeUntil>n?(i.turnPeak=0,e.turnGlideUntil=0):Math.abs(e.curve)>.36?(i.turnPeak=Math.max(i.turnPeak,Math.abs(e.curve)),e.turnGlideUntil=0):i.turnPeak&&Math.abs(b)<.48&&Math.abs(e.curve)<.29&&(e.speed>.13&&d<.31&&(e.turnGlideUntil=n+.15+.29*i.turnPeak),i.turnPeak=0)}let w=e.cruisingSpeed*e.pace*e.schoolPace;if(e.quiet>0&&!o){let t=e.restSite?.distanceTo(e.position)??0,n=g.smoothstep(t,.32,.65);w=X(w,.008+.12*n,e.quiet)}if(e.excursion){let t=g.smoothstep(Math.abs(e.position.y-e.excursion.level),.18,.7);w=X(Math.max(w,.32+.35*t),.046,e.excursion.hold)}if(e.graze||(w*=1-e.stress*(r?.24:i?.18:.34)),e.brakeBlend=Z(e.brakeBlend,e.feeding===`notice`?i?.34:.53:1,13,t),o){let t=e.route?.waypoint??o.position,n=e.mouth.distanceTo(t),a=this.relative.subVectors(t,e.position).normalize(),s=Math.max(0,a.dot(e.heading));if(w=X(.12,Math.min(r?1:1.46,(r?.23:.31)+n*.91),s)*e.brakeBlend,i&&e.feeding===`approach`){let e=1-g.smoothstep(n,.16,.54);w*=1-.83*e}}else if(e.feeding===`recover`){let t=i?X(.39,1.18,g.smoothstep(n-e.biteReadyAt,-.1,.24)):1.18;w=e.cruisingSpeed*t}if(e.air){let t=K(e.mouth.x,e.mouth.z,n,this.uniforms.flow.value,this.uniforms.pulses.value)-e.mouth.y;w=e.air.phase===`depart`?.62*g.smoothstep(n-e.air.since,.09,.58):e.air.phase===`sip`?.025:Y(t*4.8,.13,1.06)}c>.12&&(e.glideUntil=Math.min(e.glideUntil,n),w*=1+c*(r?.12:.32));let T=i&&!o&&!e.air?.42*g.smoothstep(d,.2,1.12):.22*Math.min(1,d);w*=(1-T)*(1-.59*e.collisionBrake);let E=e.species.kind===`cherry`&&!o&&e.feeding===`scan`;if(E){let t=e.speed-w,r=Math.abs(Math.sin(e.phase-3.35))<.47;x>.32||e.collisionBrake>.14||t<-.15||w<.19?e.glideUntil=Math.min(e.glideUntil,n):n>e.glideUntil+.43&&r&&t>-.026&&e.pace<1.3&&(e.glideUntil=n+.29+.2*(.5+.5*Math.sin(e.pectoralPhase+e.color)))}if(C&&!o&&e.feeding===`scan`){let t=w-e.speed,r=e.species.kind===`tetra`,i=r?.46:e.species.kind===`danio`?.33+.26*e.appetite+.09*(e.maturity-.5):.68;x>.3||e.collisionBrake>.11||t>.14||e.escapeUntil>n?e.glideUntil=Math.min(e.glideUntil,n):n>e.glideUntil+i&&t<.035&&w>.26&&e.schoolPace<1.09&&e.pace<1.26&&Math.abs(Math.sin(e.phase-3.35))<.41&&(e.glideUntil=n+(r?.17:.23)+.11*(.5+.5*Math.cos(e.pectoralPhase)))}e.species.kind===`guppy`&&!o&&e.feeding===`scan`&&(x>.24||e.collisionBrake>.09||w-e.speed>.1||e.escapeUntil>n?e.glideUntil=Math.min(e.glideUntil,n):n>e.glideUntil+.35+.29*e.appetite&&e.speed>.28&&Math.abs(Math.sin(e.phase-3.35))<.38&&(e.glideUntil=n+.14+.05*e.maturity+.14*e.appetite));let D=n<e.glideUntil&&!e.pellet&&x<.38;i&&(w-e.speed>=.14||x>=.24)&&(e.turnGlideUntil=0);let O=i&&n<e.turnGlideUntil&&_,k=D||O;if(i){let n=g.smoothstep(w-e.speed,.01,.21),r=g.smoothstep(Math.min(w,e.speed),.16,.41),a=Math.max(n,k?0:.82*r),o=g.smoothstep(x,.11,.79)*X(.32,1,r),s=_?Math.max(o,O?0:a):0;O&&(w=Math.min(w,e.speed*.78)),i.tailDrive=Z(i.tailDrive,s,s>i.tailDrive?18:7,t);let c=_?1-i.tailDrive:k&&!e.air?1:0;e.glide=Z(e.glide,c,8.4,t)}if(e.species.kind===`guppy`){let n=D&&e.feeding===`scan`&&!e.air;e.glide=Z(e.glide,+!!n,n?12:18,t),n&&(w=Math.min(w,e.speed*.74))}E&&D&&(w*=.53),C&&D&&e.feeding===`scan`&&(w*=.72);let A=Y((w-e.speed)*2.2,0,.75),j=E?D?1.38:w>e.speed?5.1:4.3:w>e.speed?2.9:D||O?1.75:e.pellet?6.1:3.9;e.speed=Z(e.speed,w*X(.035,1,e.vitality),j,t),e.vitality<1&&(e.speed=Math.min(e.speed,.018+e.vitality));let M=(r?1.03:.8)+1.53*e.speed+.57*x+.28*A+.33*(1-e.size),N=_?X(.62,M+.48,i.tailDrive):0;this.resolvePose(e);let P=0,F=this.translation.set(0,0,0);if(o&&!e.route?.waypoint&&e.feeding!==`notice`&&!e.waitingFor){let t=this.relative.subVectors(o.position,e.mouth);if(i)P=this.guideHoneyPeck(e,o,t,F,n);else if(e.species.kind===`cory`&&o.settled){let n=e.feeding===`strike`;P=1-g.smoothstep(t.length(),.13,.38);let r=this.contactThreshold(e,o),i=n?r*.48:r+.019;t.addScaledVector(this.coryAxis(e),-i),t.multiplyScalar(n?16:6.2).clampLength(0,n?.47:.39),F.addScaledVector(t,P)}else P=(1-g.smoothstep(t.length(),.2,.43))*.94,t.multiplyScalar(r?5.2:6.3).clampLength(0,r?.45:.62),F.addScaledVector(t,P)}if(o&&P>0&&!r&&e.feeding===`approach`&&o.position.y>a-.65){let t=F.dot(e.heading),n=X(i?.125:.18,i?.078:.095,e.collisionBrake)+.33*Math.max(0,t);F.addScaledVector(e.heading,-t).clampLength(0,n).addScaledVector(e.heading,Math.max(-.14,t))}if(F.addScaledVector(e.heading,e.speed*(1-P)),e.excursion?.hold){let t=u(e.position,n,this.probeFlow);F.addScaledVector(t,.36*this.uniforms.flow.value*e.excursion.hold),F.y+=Y(e.excursion.level-e.position.y,-.09,.09)*e.excursion.hold}if(e.species.kind===`cory`&&e.feeding===`recover`){let t=n-e.biteReadyAt+.12;F.multiplyScalar(g.smoothstep(t,.13,.35)),F.y+=.12*(1-g.smoothstep(t,.08,.24))}if(_){let t=1-g.smoothstep(e.speed,.08,.24),n=(.015*Math.sin(i.finPhase+.4)+.034*Math.sin(e.phase-3.95)*i.tailDrive)*t;F.addScaledVector(this.relative.crossVectors(J,e.heading),n)}if(i&&o&&i.bedAccess>.55&&e.feeding===`approach`){let t=e.position.y-o.position.y-.35*e.size,n=g.smoothstep(e.mouth.distanceTo(o.position),.22,.51);F.y-=.18*n*g.smoothstep(t,.02,.42)}let I=0;if(i){let t=this.bedWithdrawal(e,n),r=1-g.smoothstep(t,.46,1);I=1-g.smoothstep(t,.17,.58);let i=.14*I;r>0&&F.lerp(this.relative.copy(e.heading).multiplyScalar(-i),r)}if(e.graze?.phase===`approach`){let t=this.grazingTarget(e,e.graze).sub(e.position).multiplyScalar(.94).clampLength(0,.86);F.lerp(t,.91)}if(e.air){let t=K(e.mouth.x,e.mouth.z,n,this.uniforms.flow.value,this.uniforms.pulses.value)-e.mouth.y;if(e.air.phase===`depart`)F.multiplyScalar(1-g.smoothstep(e.heading.y,-.27,.12));else if(e.air.phase===`sip`)F.multiplyScalar(.1),F.y=Y(t*6,-.14,.14);else{let e=1-g.smoothstep(t,.015,.16);F.y=X(F.y,Y(t*3.7,-.14,.42),e)}}if(i){let n=e.swimVelocity.dot(e.heading)-F.dot(e.heading),r=Math.max(.66*I,g.smoothstep(n,.021,.17));i.braking=Z(i.braking,r,r>i.braking?21:5.4,t)}if(e.feeding===`scan`&&!e.air&&!e.graze){if(i){let n=q*N,r=e.phase+.5*t*n-(2.82+.225*e.color),a=.105*(g.smoothstep(e.wave,.045,.32)*i.tailDrive)*Math.cos(2*r);F.addScaledVector(e.heading,e.speed*a),e.swimVelocity.lerp(F,1-Math.exp(-t*9.8))}else e.swimVelocity.copy(F)}else e.swimVelocity.lerp(F,1-Math.exp(-t*(P>.7?22:16)));let L=e.species.kind===`cory`,ee=L?Math.max(0,e.swimVelocity.dot(e.heading)):0,R=L?g.smoothstep(ee,.035,.31):1;if(L){let n=1.48+.97*(1-R)+.63*x+.24*e.color;e.pectoralPhase=(e.pectoralPhase+t*q*n)%q}let z=Y((r?.073:i?.036:.107)+e.speed*.47+x*.15+A*.24,i?.04:.1,1.03),B=L?X(.027+.061*x,k?.075:z,R):_?X(.032,Math.min(.64,z+.16),i.tailDrive):E?k?.043:X(.048,z+.08*A,Math.max(x,A,g.smoothstep(w,.08,.34))):i?X(z,.049,e.glide):k?.075:z;e.wave=Z(e.wave,B*(1-.68*e.quiet),L?14:E?13:k?11.3:7.9,t);let V=L?X(.46,k?.55:M,R):_?N:E?X(.51,M+.64*A,g.smoothstep(e.wave,.05,.29)):i?X(M,.55,e.glide):k?.55:M;if(e.phase=(e.phase+t*q*V*(1-.56*e.quiet))%q,i){let r=1-g.smoothstep(e.swimVelocity.length(),.1,.35),a=Y(.27+.39*r+.21*x+.24*P+.3*e.collisionBrake,.1,.92),o=_?X(.22,.61,r)+(.17+.11*r)*x:.14;i.finEffort=Z(i.finEffort,X(a,o,e.glide),8.6,t);let s=1.65+1.67*i.finEffort+.18*Math.sin(n*1.78+e.color*5.2),c=t*q*s,l=(1.09+.24*e.color)*(1-.69*i.braking);i.finOffset+=Y(l-i.finOffset,-.3*c,.3*c),i.finPhase=(i.finPhase+c)%q;let u=.28+.13*e.stress+(.16+.1*e.stress)*Math.sin(n*6.9+e.color*q+e.respiration),d=n-e.biteReadyAt+.12;i.swallowAge=e.feeding===`recover`?d:1;let f=g.smoothstep(i.swallowAge,.059,.138)*(1-g.smoothstep(i.swallowAge,.164,.252));i.gill=Z(i.gill,u+.68*f,15,t)}}guideHoneyPeck(e,t,n,r,i){let a=n.length(),o=this.contactThreshold(e,t),s=1-g.smoothstep(a,.16,.49),c=e.feeding===`strike`,l=Math.max(0,a-(c?o*.44:o+be)),u=ye-(e.phaseUntil-i),d=c?g.smoothstep(u,0,.027)*(1-g.smoothstep(u,.112,.19)):1,f=c?1:s*.97,p=Math.min(c?.57:.33,l*(c?13.8:4.4));return r.addScaledVector(n,f*p*d/Math.max(.001,a)),f}coryAxis(e){let t=e.species.mouthAngle;return this.mouthAxis.set(Math.cos(t),Math.sin(t),0).transformDirection(e.pose)}coryContact(e,t){let n=this.relative.subVectors(t.position,e.mouth),r=n.dot(this.coryAxis(e)),i=e.species.mouthSpan*e.size;return r>=0&&r<=this.contactThreshold(e,t)&&n.lengthSq()-r*r<=i*i}updateJaw(n,r,i){let a=n.pellet,o=n.honeyMotion,s=n.species.kind===`cory`&&a?.settled;if(a&&!n.route?.waypoint&&!a.consumed&&!n.waitingFor&&n.feeding===`approach`&&i>=n.biteReadyAt){let e=n.mouth.distanceTo(a.position),t=this.relative.subVectors(a.position,n.position).normalize().dot(n.heading),c=this.contactThreshold(n,a)+(o?.05600000000000001:s?.026:.043),l=(n.species.kind!==`cory`||a.settled)&&e<c&&t>(o?.63:.48);o&&(o.peckSettle=l?o.peckSettle+r:0),s&&(l&&!n.probe&&this.reportFeeding(`probe`,n,a,i),n.probe=l?Math.min(_e,n.probe+r):0),l&&(!s||n.probe>=_e)&&(!o||o.peckSettle>=(o.bedAccess>.55?.16:.115))&&(n.probe=0,n.feeding=`strike`,n.phaseUntil=i+(o?ye:s?ve:.28),o&&(o.peckSettle=0),n.strikes++,n.reportedOpen=!1)}(!s||n.waitingFor)&&(n.probe=0),n.feeding===`strike`&&i>=n.phaseUntil&&(n.feeding=a?`approach`:`scan`,n.biteReadyAt=i+.16);let c=n.feeding===`strike`||n.air?.phase===`sip`?1:!o&&n.feeding===`recover`&&i<n.biteReadyAt?.39:0;if(s&&n.feeding===`strike`){let e=ve-(n.phaseUntil-i);c=g.smoothstep(e,.016,.06)*(1-g.smoothstep(e,.137,.223))}if(o&&n.feeding===`strike`){let e=ye-(n.phaseUntil-i);c*=g.smoothstep(e,0,.047)*(1-g.smoothstep(e,.133,.219))}let l=o?.swallowAge??(n.species.kind===`cory`?i-n.biteReadyAt+.12:1/0),u=l<.25&&n.feeding===`recover`;if(u&&(c=.82*(1-g.smoothstep(l,t*.23,t))),n.mouthOpen=Z(n.mouthOpen,c,u?53:o?36:c>n.mouthOpen?27:22,r),n.mouthOpen<.001&&(n.mouthOpen=0),this.resolveMouth(n),!a||a.consumed||n.feeding!==`strike`||n.mouthOpen<.57)return;if(!n.reportedOpen){n.reportedOpen=!0,this.reportFeeding(`open`,n,a,i);return}if(n.mouth.distanceTo(a.position)>this.contactThreshold(n,a)||s&&!this.coryContact(n,a))return;this.reportFeeding(`bite`,n,a,i);let d=K(n.mouth.x,n.mouth.z,i,this.uniforms.flow.value,this.uniforms.pulses.value);Math.abs(d-n.mouth.y)<n.species.mouthSpan*n.size&&(e(this.uniforms.pulses.value,n.mouth,i),this.onSurfaceTouch?.(n.mouth.x,n.mouth.z)),o&&(o.swallowAge=0),(s||o)&&(a.intake={start:i,mouth:n.mouth}),a.consumed=!0,n.route=void 0,n.pellet=void 0,n.feeding=`recover`,n.biteReadyAt=i+.12,n.digestUntil=i+X(.54,1.12,this.random()),n.noticeAt=n.digestUntil+.16;let f=this.random()>.5?1:-1;n.detour.set(-n.forward.z*f,n.species.kind===`cory`?.12:-.33,n.forward.x*f).multiplyScalar(.7),this.onMeal?.(n.species.kind,n.slot,a.position.x,a.position.z,a.id,a.manualSingle)}contactThreshold(e,t){let n=`size`in t&&typeof t.size==`number`?t.size:.026;return e.species.kind===`cory`&&t.settled?n*.84+.005*e.size:e.honeyMotion?n*.84+.007*e.size:e.species.mouthSpan*e.size+n+.008}reportFeeding(e,t,n,r){this.events.push({stage:e,time:r,fishId:t.id,kind:t.species.kind,pelletId:n.id,mouthWorld:t.mouth.toArray(),pelletWorld:n.position.toArray(),mouthOpen:t.mouthOpen,distance:t.mouth.distanceTo(n.position),threshold:this.contactThreshold(t,n)}),this.events.length>160&&this.events.shift()}resolvePose(e){let t=e.heading,n=this.tangent.crossVectors(t,e.upperAxis);n.lengthSq()<1e-6&&n.crossVectors(t,Math.abs(t.z)<.94?this.surfaceForward.set(0,0,1):J),n.normalize();let r=this.normal.crossVectors(n,t).applyAxisAngle(t,e.bank);n.crossVectors(t,r),this.basis.makeBasis(t,r,n),this.transform.quaternion.setFromRotationMatrix(this.basis),this.transform.position.copy(e.position),this.transform.scale.setScalar(e.size),this.transform.updateMatrix(),e.pose.copy(this.transform.matrix),this.resolveMouth(e)}resolveMouth(e){e.mouth.copy(this.localMouth(e)).applyMatrix4(e.pose)}localMouth(e){let{kind:t,mouth:n,mouthAngle:r,jawTravel:i}=e.species,a=t===`rasbora`?.002+5e-4*e.mouthOpen:.003+(t===`honey`?xe:.004)*e.mouthOpen,o=.36*i*e.mouthOpen;return this.mouthOffset.set(n[0]+Math.cos(r)*a+Math.sin(r)*o,n[1]+Math.sin(r)*a-Math.cos(r)*o,n[2])}probeData=new Float32Array($*44*4);feelers=new E(this.probeData,$,44,b,S);probeInverse=new m;probeFlow=new T;probePoint=new T;probeStep=new T;probeLocal=new T;nearby=[];updateFeelers(e,t){let n=this.time-(t.feelerTime??-1);t.feelerTime=this.time;let r=this.probePoint,a=this.probeStep,c=.0033*e.size,l=u(e.position,this.time,this.probeFlow).multiplyScalar(this.uniforms.flow.value).addScaledVector(e.swimVelocity,-.6).clampLength(0,.75);this.probeInverse.copy(e.pose).invert(),this.nearby.length=0;for(let t of this.obstacles)this.fromCapsule(e.position,t),this.offset.lengthSq()<(t.radius+.56*e.size)**2&&this.nearby.push(t);for(let{centers:u,side:d}of je){let f=d<0?0:25,p=this.time*(2.21+d*.38)+d*2.39+e.color*6.1;r.copy(u[0]).applyMatrix4(e.pose);for(let m=1;m<=Q;m++){let h=m/Q,_=f+m,v=p-h*2.25,y=t.directions[_];a.subVectors(u[m],u[m-1]);let b=a.length()*e.size*(.78+.22*e.maturity)*(.94+.12*g.smoothstep(e.color,.91,1.09));a.applyAxisAngle(ke,h*(.32*Math.sin(v)-(.18+.24*t.bedAccess)*t.tailDrive+.28*t.bedAccess)),a.z+=a.length()*h*(.26*Math.cos(v)+d*.24*t.bedAccess),a.transformDirection(e.pose),a.addScaledVector(l,.98*h*h*(1-t.bedAccess)).normalize(),n>=0&&n<.25&&y.lengthSq()>0&&a.lerp(y,Math.exp(-n/(.012+.125*h*h))),a.setLength(b);let x=s(r.x,r.z),S=r.y-x-c;if(S<6*b){let t=Y(s(r.x+a.x,r.z+a.z)-x-S/Math.min(4.2,Q-m+1),-b,b);a.y<t&&(a.y=0,a.lengthSq()<1e-12&&a.set(-1,0,d*.18).transformDirection(e.pose).setY(0),a.setLength(Math.sqrt(Math.max(0,b*b-t*t))),a.y=t)}for(let e of this.nearby){this.fromCapsule(r,e);let t=this.offset.length(),n=t-e.radius-c;if(n>=3*b||!t)continue;let i=n<0?-n:-n/Math.min(3,Q-m+1),o=this.offset.divideScalar(t),s=o.dot(a);if(s<i){let e=Math.min(b,i);a.addScaledVector(o,-s).setLength(Math.sqrt(b*b-e*e)),a.addScaledVector(o,e)}}for(let e of Ae){let t=(e===`x`?i:o)-c-Math.abs(r[e]),n=Math.sign(r[e]),s=Math.min(4,Q-m+1);if(a[e]*n<=t/s)continue;let l=n*Y(t/s,-b,b),u=e===`x`?`z`:`x`,f=Math.sqrt(Math.max(0,b*b-l*l)),p=a.y*f/Math.max(1e-8,Math.hypot(a.y,a[u]));a[e]=l,a.y=S<b*2?Math.max(a.y,p):p,a[u]=(Math.sign(a[u])||d)*Math.sqrt(Math.max(0,f*f-a.y*a.y))}r.add(a),y.copy(a).normalize(),this.probeLocal.copy(r).applyMatrix4(this.probeInverse).sub(u[m]).toArray(this.probeData,(e.slot*$+_)*4)}}}draw(){this.uniforms.bedShadows?.update(this.fish);for(let e of this.fish){let{meshes:t,motion:n,jaw:r,accent:i,barbels:a,finAction:o,swallowAge:c,finOffset:l}=e.batch;for(let n of t)n.setMatrixAt(e.slot,e.pose);n.setXYZW(e.slot,e.phase,e.wave*X(.14,1,e.vitality),e.curve,e.color);let u=e.mouthOpen;if(e.species.kind===`rasbora`){let t=.5+.5*Math.sin(e.respiration+.48);u+=(.157+.092*e.stress)*t*t*(1-u)**2}if(e.species.kind===`cherry`||e.species.kind===`tetra`){let t=.5+.5*Math.sin(e.respiration+.48),n=e.species.kind===`tetra`?.078:.092;u+=X(n,.13,e.stress)*t*t*(1-u)**2}r.setY(e.slot,e.condition),r.setZ(e.slot,1-g.smoothstep(e.maturity,0,.86)),r.setX(e.slot,X(.048+.04*Math.sin(e.respiration+(e.honeyMotion?this.time*6.9+e.color*q:0)),u,e.vitality)),a?.setX(e.slot,e.probe/_e);let d=e.honeyMotion;if(d)i?.setXYZW(e.slot,e.tailCarry,e.glide,+(e.color>=.99),d.braking);else if(e.species.kind===`cory`){let t=e.pose.elements,n=t[12]+.212*t[0]-.091*t[4],r=t[14]+.212*t[2]-.091*t[6];i?.setXYZW(e.slot,s(n-.037*t[8],r-.037*t[10]),s(n+.037*t[8],r+.037*t[10]),e.pectoralPhase,e.respiration)}else if(e.species.kind===`oto`){let t=.5+.5*Math.sin(e.respiration),n=(.5+.5*Math.sin(e.respiration-1.65))**2;i?.setXYZ(e.slot,e.surfaceGrip,t,n)}else if(e.species.kind===`cherry`){let t=(.5+.5*Math.sin(e.respiration-1.54))**2;i?.setXYZW(e.slot,e.tailCarry,e.pectoralPhase,1-e.glide,X(.38,1,e.stress)*t)}else i?.itemSize===4?i.setXYZW(e.slot,e.tailCarry,e.pectoralPhase,1-e.glide,e.respiration):i?.setXYZ(e.slot,e.tailCarry,e.pectoralPhase,1-e.glide);d&&this.updateFeelers(e,d),d&&l?.setX(e.slot,d.finOffset),d&&c?.setX(e.slot,d.swallowAge),d&&o?.setXYZW(e.slot,d.finPhase,d.finEffort,d.gill,d.tailDrive)}this.fish.some(e=>e.honeyMotion)&&(this.feelers.needsUpdate=!0);for(let{meshes:e,motion:t,jaw:n,accent:r,barbels:i,finAction:a,swallowAge:o,finOffset:s}of this.batches){for(let t of e)t.instanceMatrix.needsUpdate=!0;t.needsUpdate=!0,n.needsUpdate=!0,r&&(r.needsUpdate=!0),s&&(s.needsUpdate=!0),o&&(o.needsUpdate=!0),i&&(i.needsUpdate=!0),a&&(a.needsUpdate=!0)}for(let e of this.batches)e.meshes[3].visible=e.count>0&&(e.species.kind===`oto`||e.species.kind===`danio`||e.species.kind===`guppy`||e.species.kind===`rasbora`||e.species.kind===`tetra`||e.species.kind===`cherry`||this.fish.some(t=>t.batch===e&&t.mouthOpen>=(t.honeyMotion?.012:.14)))}};function He(e=`guppy`){let t=L.find(t=>t.kind===e),n={pulses:r(),time:{value:0},flow:{value:.5},light:{value:1},quality:{value:.75}},i=new E;return{water:n,feelers:i,meshes:[[Ee(t),`body`],[Me(t),`eyes`],[De(t),`fin`],[Pe(t),`mouth`]].map(([e,r])=>new f(e,Be(r,n,t,i),1))}}export{z as a,ee as i,He as n,L as o,K as r,F as s,Ve as t};