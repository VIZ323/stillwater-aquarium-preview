import{H as e,P as t,gt as n,t as r}from"./three.module-B38qMXrK.js";var i={ridge:.85,basin:.68,pebblebar:1.07,wrinkle:.68,petrified:.52,canyon:.86,archrock:.96,tube_wood:1.05,crescent:1.18,riverbend:1.23,starwood:1.24,hollow:1.13,vine:1.16,shoulder:1.08,almond:.66,boatpod:.63,bamboo:.82,lotuspod:.48,alder:.39,mulberry:.61,coconut:.68,tiles:.94,pot:.73,tube:.82,bark:.94,boxcave:.89,bridge:1.18,lantern:.54,wreck:1.19,mill:1.05,gate:1,ruin:1,terrace:1.06,jar:.78};function a(e,t){if(!t)return!1;let n=e.sku?i[e.sku]:0;if(!n)return t.y<.48&&Math.hypot(t.x-e.x,t.z-e.z)<.23;let r=e.scale??1,a=Math.cos(e.angle),o=Math.sin(e.angle),s=((t.x-e.x)*a-(t.z-e.z)*o)/r,c=((t.x-e.x)*o+(t.z-e.z)*a)/r,l=e.sku===`tube_wood`||e.sku===`hollow`||e.sku===`tube`,u=l?c:s,d=l?s:c,f=e.sku===`tiles`?.77:e.sku===`bridge`?.98:n;return Math.abs(u)<f+.07&&Math.abs(d)<n+.14&&t.y<1.16+.93*r}var o={FISH_PRICE:{tetra:30,guppy:40,danio:35},FISH_RESALE:{tetra:15,guppy:20,danio:17},DECOR_PRICE:{grass:10,broad:15,stem:18,red:22,moss:16,rock:20,slate:26,lava:24,root:42,log:36,stump:38},DECOR_RESALE:{grass:5,broad:7,stem:9,red:11,moss:8,rock:10,slate:13,lava:12,root:21,log:18,stump:19},BED_PRICE:{sand:45,gravel:50}},s=[o,{...o,DECOR_PRICE:{...o.DECOR_PRICE,nana:23,carpet:16,trident:26,ribbon:20,flame:25,penny:17,madlace:39,sword:28,bolbitis:27,weep:24,star:18,lotus:36,mossfan:22,needle:21,plume:25,ridge:34,basin:32,pebblebar:23,wrinkle:29,petrified:30,canyon:37,archrock:43,tube_wood:41,crescent:52,riverbend:35,starwood:46,hollow:49,vine:40,shoulder:37,almond:8,boatpod:12,bamboo:7,lotuspod:15,alder:11,mulberry:9,coconut:28,tiles:36,pot:31,tube:23,bark:33,boxcave:34,bridge:46,lantern:32,wreck:48,mill:58,gate:37,ruin:40,terrace:51,jar:29},DECOR_RESALE:{...o.DECOR_RESALE,nana:11,carpet:8,trident:13,ribbon:10,flame:12,penny:8,madlace:19,sword:14,bolbitis:13,weep:12,star:9,lotus:18,mossfan:11,needle:10,plume:12,ridge:17,basin:16,pebblebar:11,wrinkle:14,petrified:15,canyon:18,archrock:21,tube_wood:20,crescent:26,riverbend:17,starwood:23,hollow:24,vine:20,shoulder:18,almond:4,boatpod:6,bamboo:3,lotuspod:7,alder:5,mulberry:4,coconut:14,tiles:18,pot:15,tube:11,bark:16,boxcave:17,bridge:23,lantern:16,wreck:24,mill:29,gate:18,ruin:20,terrace:25,jar:14},BED_PRICE:{...o.BED_PRICE,soil:55,mixbed:52,lavachip:56,shard:54,ovalbed:49,humus:58}}],c=s.length,l=s[c-1],u={...l.FISH_PRICE},d={...l.FISH_RESALE},f={...l.DECOR_PRICE},p={...l.DECOR_RESALE},m={...l.BED_PRICE},h=e=>({grass:`grass`,broad:`grass`,stem:`grass`,red:`grass`,moss:`fern`,nana:`fern`,carpet:`grass`,trident:`fern`,ribbon:`grass`,flame:`fern`,penny:`grass`,madlace:`grass`,sword:`grass`,bolbitis:`fern`,weep:`fern`,star:`grass`,lotus:`grass`,mossfan:`fern`,needle:`grass`,plume:`grass`,rock:`rock`,slate:`rock`,lava:`rock`,ridge:`rock`,basin:`rock`,pebblebar:`rock`,wrinkle:`rock`,petrified:`rock`,canyon:`rock`,archrock:`rock`,root:`wood`,log:`wood`,stump:`wood`,tube_wood:`wood`,crescent:`wood`,riverbend:`wood`,starwood:`wood`,hollow:`wood`,vine:`wood`,shoulder:`wood`,almond:`rock`,boatpod:`rock`,bamboo:`rock`,lotuspod:`rock`,alder:`rock`,mulberry:`rock`,coconut:`rock`,tiles:`rock`,pot:`rock`,tube:`rock`,bark:`rock`,boxcave:`rock`,bridge:`rock`,lantern:`rock`,wreck:`rock`,mill:`rock`,gate:`rock`,ruin:`rock`,terrace:`rock`,jar:`rock`})[e],g={grass:`迷你牛毛毡`,broad:`宽叶椒草`,stem:`绿宫廷`,red:`红丁香`,moss:`附木莫丝`,nana:`小水榕`,carpet:`蒙特卡洛`,trident:`三叉铁皇冠`,ribbon:`巨型苦草`,flame:`火焰莫丝`,penny:`日本天胡荽`,madlace:`马达加斯加网草`,sword:`亚马孙皇冠`,bolbitis:`非洲水蕨`,weep:`垂泪莫丝`,star:`小喷泉`,lotus:`红虎莲`,mossfan:`凤尾莫丝`,needle:`谷精草`,plume:`绿羽毛`,rock:`岩石`,slate:`层理石`,lava:`粗孔岩`,ridge:`黑脊石`,basin:`盆口石`,pebblebar:`卵石浅滩`,wrinkle:`象皮石`,petrified:`木化立石`,canyon:`龙纹沟石`,archrock:`穿洞岩`,root:`分枝根`,log:`横卧木`,stump:`树桩`,tube_wood:`多孔筒木`,crescent:`月牙树架`,riverbend:`河漂弯木`,starwood:`星芒木`,hollow:`空心裂木`,vine:`扭藤木`,shoulder:`侧肩沉木`,almond:`榄仁枯叶`,boatpod:`舟形荚壳`,bamboo:`竹叶落片`,lotuspod:`莲蓬壳`,alder:`桤木小果序`,mulberry:`桑叶`,coconut:`椰壳半窝`,tiles:`三联叠瓦`,pot:`侧卧陶罐`,tube:`陶制虾管`,bark:`层皮躲避屋`,boxcave:`方顶石屋`,bridge:`石拱小桥`,lantern:`岸边石灯`,wreck:`搁浅小舟`,mill:`水车小屋`,gate:`林间木门`,ruin:`半截遗墙`,terrace:`悬挑观景台`,jar:`漂流瓶景`},_={natural:`原色底砂`,sand:`浅色细砂`,gravel:`深色砾砂`,soil:`圆粒底泥`,mixbed:`混粒河砾`,lavachip:`熔岩碎砾`,shard:`青龙石屑`,ovalbed:`圆卵细砾`,humus:`片屑林床`},v={grass:`水草`,broad:`水草`,stem:`水草`,red:`水草`,moss:`水草`,nana:`水草`,carpet:`水草`,trident:`水草`,ribbon:`水草`,flame:`水草`,penny:`水草`,madlace:`水草`,sword:`水草`,bolbitis:`水草`,weep:`水草`,star:`水草`,lotus:`水草`,mossfan:`水草`,needle:`水草`,plume:`水草`,rock:`岩石`,slate:`岩石`,lava:`岩石`,ridge:`岩石`,basin:`岩石`,pebblebar:`岩石`,wrinkle:`岩石`,petrified:`岩石`,canyon:`岩石`,archrock:`岩石`,root:`沉木`,log:`沉木`,stump:`沉木`,tube_wood:`沉木`,crescent:`沉木`,riverbend:`沉木`,starwood:`沉木`,hollow:`沉木`,vine:`沉木`,shoulder:`沉木`,almond:`枯叶果壳`,boatpod:`枯叶果壳`,bamboo:`枯叶果壳`,lotuspod:`枯叶果壳`,alder:`枯叶果壳`,mulberry:`枯叶果壳`,coconut:`躲避屋陶罐`,tiles:`躲避屋陶罐`,pot:`躲避屋陶罐`,tube:`躲避屋陶罐`,bark:`躲避屋陶罐`,boxcave:`躲避屋陶罐`,bridge:`人工景观`,lantern:`人工景观`,wreck:`人工景观`,mill:`人工景观`,gate:`人工景观`,ruin:`人工景观`,terrace:`人工景观`,jar:`人工景观`},y={natural:`通用`,grass:`自然草缸`,broad:`自然草缸`,stem:`自然草缸`,red:`自然草缸`,moss:`沉木森林`,nana:`虾蟹生态`,carpet:`自然草缸`,trident:`沉木森林`,ribbon:`溪流原生`,flame:`山水造景`,penny:`溪流原生`,madlace:`自然草缸`,sword:`自然草缸`,bolbitis:`沉木森林`,weep:`沉木森林`,star:`山水造景`,lotus:`趣味主题`,mossfan:`虾蟹生态`,needle:`山水造景`,plume:`自然草缸`,rock:`溪流原生`,slate:`山水造景`,lava:`虾蟹生态`,ridge:`山水造景`,basin:`自然草缸`,pebblebar:`溪流原生`,wrinkle:`山水造景`,petrified:`沉木森林`,canyon:`山水造景`,archrock:`虾蟹生态`,root:`沉木森林`,log:`溪流原生`,stump:`沉木森林`,tube_wood:`虾蟹生态`,crescent:`沉木森林`,riverbend:`溪流原生`,starwood:`山水造景`,hollow:`沉木森林`,vine:`沉木森林`,shoulder:`虾蟹生态`,sand:`溪流原生`,gravel:`山水造景`,soil:`自然草缸`,mixbed:`溪流原生`,lavachip:`虾蟹生态`,shard:`山水造景`,ovalbed:`溪流原生`,humus:`沉木森林`,almond:`沉木森林`,boatpod:`虾蟹生态`,bamboo:`溪流原生`,lotuspod:`趣味主题`,alder:`沉木森林`,mulberry:`虾蟹生态`,coconut:`虾蟹生态`,tiles:`虾蟹生态`,pot:`趣味主题`,tube:`虾蟹生态`,bark:`沉木森林`,boxcave:`山水造景`,bridge:`趣味主题`,lantern:`山水造景`,wreck:`趣味主题`,mill:`趣味主题`,gate:`沉木森林`,ruin:`趣味主题`,terrace:`山水造景`,jar:`趣味主题`},b=e=>e===`natural`||Object.hasOwn(m,e)||Object.hasOwn(f,e),ee=e=>e!==void 0&&v[e]===`枯叶果壳`,x={rock:.55,wood:1.25,fern:.22,grass:.2};function S(){return{sand:Array(1265).fill(0),pieces:[]}}var C=e=>e.kind===`wood`||e.kind===`rock`&&(!e.sku||v[e.sku]===`岩石`),w=e=>e.sku===`boxcave`||e.sku===`terrace`,T=e=>C(e)||w(e);function E(e){return e.every(t=>{let n=t.stackSeed??t.groupSeed;if(n===void 0)return!0;if(!Number.isSafeInteger(n)||!T(t)||!Number.isSafeInteger(t.seed)||n===t.seed||e.filter(e=>e.seed===n).length!==1||e.filter(e=>e.seed===t.seed).length!==1)return!1;let r=e.find(e=>e.seed===n);return!T(r)||r.groupSeed!==void 0||r.stackSeed!==void 0?!1:t.stackSeed===void 0||(t.groupSeed??n)===n&&w(r)&&t.kind===`rock`&&C(t)&&t.x===r.x&&t.z===r.z&&j(t)<=.62*(r.scale??1)&&e.filter(e=>e.stackSeed===n).length===1})}function D(e){let t=e=>typeof e==`string`&&(e===`natural`||Object.hasOwn(m,e));return e&&(e.bed===void 0||t(e.bed))&&(e.zones===void 0||Array.isArray(e.zones)&&e.zones.length===1265&&e.zones.every(t))&&Array.isArray(e.sand)&&e.sand.length===1265&&e.sand.every(e=>Number.isInteger(e)&&e>=0&&e<=110)&&Array.isArray(e.pieces)&&e.pieces.length<=48&&e.pieces.every(e=>e&&(e.sku===void 0||typeof e.sku==`string`&&Object.hasOwn(f,e.sku)&&e.kind===h(e.sku)&&e.seed!==void 0)&&typeof e.kind==`string`&&Object.hasOwn(x,e.kind)&&(e.seed===void 0||Number.isSafeInteger(e.seed))&&(e.woodId===void 0||Number.isSafeInteger(e.woodId))&&[e.x,e.z,e.angle].every(Number.isFinite)&&(e.scale===void 0||(e.kind===`wood`||e.kind===`rock`)&&Number.isFinite(e.scale)&&e.scale>=.65&&e.scale<=1.35)&&(e.patch===void 0||(e.kind===`grass`||e.kind===`fern`)&&typeof e.patch==`boolean`)&&Math.abs(e.x)<=5.4-j(e)&&Math.abs(e.z)<=2.15-j(e))&&E(e.pieces)&&e.pieces.every(t=>{if(t.hostSeed===void 0)return!t.sku||t.kind!==`fern`;if(t.kind!==`fern`||!Number.isSafeInteger(t.hostSeed)||t.seed===void 0)return!1;let n=e.pieces.filter(e=>e.seed===t.hostSeed&&C(e));return n.length===1&&(t.sku!==`moss`||n[0].kind===`wood`)&&n[0].x===t.x&&n[0].z===t.z&&e.pieces.filter(e=>e.hostSeed===t.hostSeed).length===1})}function O(e,t,n){let r=Math.min(54,Math.max(0,(t+5.4)*5)),i=Math.min(22,Math.max(0,(n+2.15)*22/4.3)),a=Math.min(53,Math.floor(r)),o=Math.min(21,Math.floor(i)),s=r-a,c=i-o,l=a+o*55;return(s+c<=1?e[l]*(1-s-c)+e[l+1]*s+e[l+55]*c:e[l+56]*(s+c-1)+e[l+1]*(1-c)+e[l+55]*(1-s))/100}function k(e,t,n,r,i=!1){let a=!1;for(let o=0;o<e.length;o++){let s=o%55/5-5.4,c=Math.floor(o/55)*4.3/22-2.15,l=((t-s)**2+(n-c)**2)/.86**2;if(!i&&l>=1)continue;let u=Math.round(15*(1-l)**2)*(r?-1:1),d=i?Math.max(24,e[o]):Math.max(0,Math.min(110,e[o]+u));d!==e[o]&&(a=!0),e[o]=d}if(!a)return!1;function o(t,n){let r=e[t]-e[n];if(Math.abs(r)<=12)return;let i=Math.sign(r)*Math.ceil((Math.abs(r)-12)/2);e[t]-=i,e[n]+=i}for(let t=0;t<14;t++)for(let t=0;t<e.length;t++)t%55&&o(t,t-1),t>=55&&o(t,t-55);return!0}function A(e,t,n){let r=!1;for(let i=0;i<3;i++){let i=e.slice();for(let a=0;a<e.length;a++){let o=a%55/5-5.4-t,s=Math.floor(a/55)*4.3/22-2.15-n,c=Math.min(1,2*(1-(o*o+s*s)/1.1));if(!(c<=0))for(let t of[a-1,a-55]){if(t<0||t===a-1&&!(a%55))continue;let n=Math.trunc((i[a]-i[t])*c*.24);n&&(e[a]-=n,e[t]+=n,r=!0)}}}return r}function j(e){return(e.sku&&Object.hasOwn(i,e.sku)?i[e.sku]:x[e.kind])*(e.scale??1)}function M(e){let t=e.scale??1,n=Math.cos(e.angle)*t,r=Math.sin(e.angle)*t,a=(i,a,o)=>({x:e.x+i*n+a*r,z:e.z-i*r+a*n,r:o*t});return e.sku&&Object.hasOwn(i,e.sku)?[a(0,0,i[e.sku]*.86)]:e.kind===`wood`?e.sku===`log`?[-.78,-.4,0,.4,.8].map(e=>a(e,-.03,.21)):e.sku===`stump`?[a(-.03,0,.38)]:[a(-.48,-.03,.29),a(-.17,.02,.26),a(.15,0,.19),a(.45,-.1,.12)]:e.kind===`rock`&&e.sku===`slate`?[a(-.18,0,.26),a(.15,0,.28)]:[a(0,0,e.kind===`rock`?.33:e.kind===`grass`?.14:.18)]}function N(e,t){let{x:n,z:r}=e,i=j(e);if(Math.abs(n)>5.4-i||Math.abs(r)>2.15-i)return`离玻璃太近，请往缸内移或缩小物件`;if(Math.hypot(n-1.25,r+1.68)<i+.16||n>4.45-i&&r<-1.55+i)return`请避开设备`;let a=M(e);for(let o of t)if(!(e.stackSeed!==void 0&&o.seed===e.stackSeed||o.stackSeed!==void 0&&o.stackSeed===e.seed)&&!(o.hostSeed!==void 0||Math.hypot(n-o.x,r-o.z)>i+j(o))&&M(o).some(e=>a.some(t=>Math.hypot(e.x-t.x,e.z-t.z)<e.r+t.r)))return o.kind===`wood`?`与沉木主干重叠，请稍移或转向`:o.kind===`rock`?`与石心重叠，请稍移或缩小`:`这里已有草根，请稍移`;return t.length>=48?`已达到本缸的造景数量上限`:``}function P(){let e=S();k(e.sand,0,0,!1,!0);for(let t of[-3,3])k(e.sand,t,-1,!1);for(let[t,n,r,i]of[[`wood`,-2.2,-.4],[`rock`,-3.6,.45,.85],[`rock`,2.2,-.35,1.15],[`rock`,3.35,.35,.75],[`fern`,-3.6,-1.05],[`fern`,2.95,-1.2],[`grass`,-3,.85],[`grass`,-2.4,1.05],[`grass`,-1.8,.9],[`grass`,2.2,.85],[`grass`,2.8,1.1]]){let a=crypto.getRandomValues(new Uint32Array(1))[0];for(;e.pieces.some(e=>e.seed===a);)a=a+1>>>0;let o={kind:t,x:n,z:r,angle:0,seed:a,...i?{scale:i}:{},...t===`wood`?{woodId:a}:{}},s=N(o,e.pieces);if(s)throw Error(s);if((t===`grass`||t===`fern`)&&O(e.sand,n,r)<.114)throw Error(`这里缺砂`);e.pieces.push(o)}if(!D(e))throw Error(`请核对浅沙布局`);return e}var F=5.4,I=2.15,L=4.55,R=L,z={value:L};function B(e){R=L-e/(4*F*I),z.value=R}var V=4.82,H=.091,U=5;function W(){return{value:Array.from({length:U},()=>new n(0,0,-2))}}function G(e,t,n,r=!1){let i=r?0:2,a=e[i];for(let o=i;o<(r?2:e.length);o++){let i=e[o];if(!r&&n-i.z<.28&&(i.x-t.x)**2+(i.y-t.z)**2<.31**2)return;i.z<a.z&&(a=i)}(r||n-a.z>=.78)&&a.set(t.x,t.z,n)}function K(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var q=!1,J;function Y(e){J=e}function X(){return q}function Z(e){q=e,J=void 0}function Q(e,t){if(q){if(!J)return .034;let n=Math.min(1,Math.max(0,(Math.hypot(e-1.25,t+1.68)-.2)/.48));return .034+O(J,e,t)*n}let n=Math.exp(-((e+2.5)**2/6+(t+.88)**2/1.7)),r=Math.exp(-((e-3.9)**2/2.7+(t+1.35)**2/1.4));return .23+.081*(1-t/I)+.43*n+.24*r+.032*Math.sin(2.2*e+.9*t)*Math.cos(1.7*t-.38*e)}function te(e,n,r){let i=Math.max(0,R-e.y),a=Math.exp(-Math.hypot((e.x-4.75)*.52,(e.z+1.6)*.78)-i*.37),o=t.smoothstep(i,.8,3.8),s=Math.sin(e.x*.79+e.z*.56-n*.31);return r.set(t.lerp(-.115,-.04,o)-a*.69+s*.017,0,t.lerp(.025,-.029,o)+a*.19+s*.023)}var ne=`
  vec2 waterCurrent(vec3 point, float time, float flow) {
    vec2 fromOutlet = point.xz - vec2(4.75, -1.60);
    float below = max(0.0, waterLevel - point.y);
    float jet = exp(-length(fromOutlet * vec2(.52, .78)) - below * .37);
    float returnFlow = smoothstep(.8, 3.8, below);
    float wander = sin(dot(point.xz, vec2(.79, .56)) - time * .31);
    vec2 current = mix(vec2(-.115, .025), vec2(-.04, -.029), returnFlow);
    return flow * (current + jet * vec2(-.69, .19) + vec2(.017, .023) * wander);
  }
`,$=`
  struct WaterWave {
    float height;
    vec2 slope;
    vec3 curvature;
  };

  void accumulateWave(inout WaterWave wave, vec2 direction, float phase, float amplitude) {
    float crest = amplitude * sin(phase);
    wave.height += crest;
    wave.slope += amplitude * cos(phase) * direction;
    wave.curvature -= crest * vec3(direction.x * direction.x,
                                   direction.x * direction.y, direction.y * direction.y);
  }

  WaterWave waterWave(vec2 xz, float time, float flow) {
    WaterWave wave = WaterWave(0.0, vec2(0.0), vec3(0.0));
    float travel = .55 + .45 * flow;
    accumulateWave(wave, vec2(2.2, 1.05), dot(xz, vec2(2.2, 1.05)) + time * .77 * travel, .020);
    accumulateWave(wave, vec2(1.29, -3.25), dot(xz, vec2(1.29, -3.25)) - time * 1.12 * travel + .9, .011);
    accumulateWave(wave, vec2(3.65, 1.87), dot(xz, vec2(3.65, 1.87)) + time * .61 * travel - .43, .009);
    accumulateWave(wave, vec2(-2.65, 4.79), dot(xz, vec2(-2.65, 4.79)) - time * .98 * travel + 1.7, .006);

    vec2 offset = xz - vec2(4.75, -1.60);
    vec2 squeeze = vec2(.73, 1.34);
    float radius = length(offset * squeeze);
    float local = flow * exp(-radius * 1.7) * smoothstep(.01, .17, radius);
    vec2 outward = offset * (squeeze * squeeze) / max(radius, .03);
    accumulateWave(wave, 15.4 * outward, radius * 15.4 - time * (2.2 + flow * 2.2), .019 * local);
    return wave;
  }

  // Back-project towards the long LED strip. Its angular width grows
  // across the bed, so the foreground also receives refracted light.
  vec2 waterEntry(vec2 xz, float depth) {
    return xz + depth * vec2(-.22,clamp((-.76 - xz.y) / (depth + 1.65),-.37,.27));
  }

  // The shaft seen through the glass and the fill on a swimming fish
  // share the lamp axis, footprint and falloff with depth.
  float lampColumn(vec2 xz, float depth, out float radius2) {
    vec2 r = (xz - vec2(-.64,-.76) + depth * vec2(-.22,.078)) * vec2(.22,.66);
    radius2 = dot(r,r);
    return exp(-radius2 - .23 * depth);
  }

  float causticPattern(vec2 xz, float depth, float time, float flow, float quality) {
    vec2 entry = waterEntry(xz, depth);
    WaterWave wave = waterWave(entry, time, flow);
    // Approximate the area change of a narrow ray bundle after refraction.
    float spread = depth * .48;
    if (quality > .64) {
      wave = waterWave(entry - wave.slope * spread * .72, time, flow);
    }
    vec3 curved = wave.curvature * spread;
    float area = abs((1.0 + curved.x) * (1.0 + curved.z) - curved.y * curved.y);
    float energy = 1.0 / max(.43, area);
    return clamp((energy - 1.0) * .79, -.23, 1.05);
  }
`,re=`
  uniform vec3 surfacePulses[${U}];
  WaterWave interfaceWave(vec2 p, float time, float flow) {
    WaterWave wave = waterWave(p,time,flow);
    for (int i=0; i<${U}; ++i) {
      vec3 eventPoint = surfacePulses[i];
      float age = time - eventPoint.z;
      if (age < 0. || age >= 1.) continue;
      vec2 delta = p - eventPoint.xy;
      float r = sqrt(dot(delta,delta) + .0004);
      float d = r - .91 * age;
      if (abs(d) > .56) continue;
      vec2 edge = vec2(${F},${I}) - abs(p);
      float fade = smoothstep(.0,.075,age) * (1. - smoothstep(.17,1.,age))
                 * smoothstep(.025,.24,min(edge.x,edge.y));
      float amplitude = .0019 * fade * exp(-18. * d*d);
      float crest = cos(11. * d);
      wave.height += amplitude * crest;
      wave.slope -= delta / r * amplitude * (11. * sin(11. * d) + 36. * d * crest);
    }
    return wave;
  }
`,ie=`
  vec3 rearRadiance(vec3 point, float time, float flow, float light) {
    float depth = max(0.0,waterLevel-point.y);
    vec2 entry = waterEntry(point.xz, depth);
    WaterWave wave = waterWave(entry,time,flow);
    // Diffuse spill from the overhead strip on the matte rear glass.
    float lateral = (entry.x + .64 + wave.slope.x * depth * .32) * .245;
    // The floating rosettes interrupt the strip, casting soft,
    // widening bands through the upper water column.
    float rayX = entry.x - depth * wave.slope.x * .42;
    vec4 offset = vec4(rayX) - vec4(-3.66,-1.77,-.56,1.61);
    vec4 width = vec4(.48,.37,.20,.54) + depth * .19;
    vec4 penumbra = offset / width;
    float occlusion = dot(exp(-penumbra * penumbra),vec4(.43,.48,.21,.47) / (1.0 + depth * .49));
    float pool = exp(-lateral*lateral - depth * .64) * (1.0 - occlusion);
    float falloff = exp(-depth * .53);
    float ripple = dot(wave.curvature,vec3(-.46,.12,-.29));
    float scatter = clamp(.78 + ripple * .76 + wave.slope.x * .52,.45,1.22);
    float shade = smoothstep(.15,2.4,point.y) * sin(3.14159*(.5 + point.x / ${F*2}));
    vec3 color = vec3(.006,.010,.011) * (.23 + .77 * light);
    color += light * (vec3(.056,.132,.147) * pool * scatter
                    + vec3(.015,.038,.037) * shade * falloff);
    return color;
  }
`,ae=r.lights_fragment_begin.replace(/(directLight\.color \*= )(.+getShadow\( directionalShadowMap\[ i \].+);/,`#if UNROLLED_LOOP_INDEX == 0
      fishKeyVisibility = $2;
      $1fishKeyVisibility;
    #else
      $1$2;
    #endif`);function oe(t,n,r=1,i=!1,a=!1){let o=i?n.bedShadows:void 0,s=new e(t);return s.customProgramCacheKey=()=>`aquarium:${r}:${!!o}:${a}`,s.onBeforeCompile=e=>{a&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_begin>`,`float fishKeyVisibility = 1.0;\n${ae}`)),o&&(e.uniforms.swimmerShade={value:o.volume}),e.uniforms.waterLevel=z,e.uniforms.waterTime=n.time,e.uniforms.waterFlow=n.flow,e.uniforms.waterQuality=n.quality,e.uniforms.waterLight=n.light,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 habitatWorld;`),e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`
      vec4 habitatPosition = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        habitatPosition = instanceMatrix * habitatPosition;
      #endif
      habitatWorld = (modelMatrix * habitatPosition).xyz;
      #include <project_vertex>
    `),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`
      #include <common>
      varying vec3 habitatWorld;
      ${o?`uniform highp sampler3D swimmerShade;`:``}
      uniform float waterLevel, waterTime, waterFlow, waterQuality, waterLight;
      ${$}

      float distanceThroughWater(vec3 point) {
        vec3 towardsAir = normalize(cameraPosition - point);
        vec3 pane = vec3(towardsAir.x < 0.0 ? -5.4 : 5.4,
                         towardsAir.y < 0.0 ? 0.0 : waterLevel,
                         towardsAir.z < 0.0 ? -2.15 : 2.15);
        vec3 travel = abs(pane - point) / max(abs(towardsAir), vec3(.0001));
        return min(travel.x, min(travel.y, travel.z));
      }
    `),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      {
        float depthFromSurface = max(0.0, waterLevel - habitatWorld.y);
        float submerged = 1.0 - smoothstep(waterLevel-.02, waterLevel+.02, habitatWorld.y);
        vec2 towardLamp = waterEntry(habitatWorld.xz, depthFromSurface);
        vec2 litArea = (towardLamp - vec2(-.64, -.76)) * vec2(.179, .61);
        float lamp = exp(-dot(litArea, litArea));
        vec3 normalWorld = inverseTransformDirection(normal, viewMatrix);
        float facing = .16 + .84 * max(0.0, dot(normalWorld, vec3(-.214, .974, .077)));
        float focus = causticPattern(habitatWorld.xz, depthFromSurface, waterTime, waterFlow, waterQuality);
        ${a?`
          float lampRadius2;
          float pool = lampColumn(habitatWorld.xz,depthFromSurface,lampRadius2);
          float cover = 1. - fishKeyVisibility;
          // Retain diffuse bounce from the bed under branches. The upper
          // hemisphere and mirrored sky fade faster than that warm return.
          float sky = smoothstep(-.85,.6,normalWorld.y);
          float shade = submerged * waterLight * (1. - pool);
          outgoingLight -= reflectedLight.indirectDiffuse * (.14 * shade + cover * (.08 + .15 * sky));
          outgoingLight -= reflectedLight.indirectSpecular * (.30 * shade + cover * (.34 + .19 * sky));
        `:``}
        float exposed = smoothstep(.018, .21, dot(outgoingLight, vec3(.28, .56, .16)));
        // Allow the surface light field to dim the edges of the aquascape.
        float spill = mix(.66,1.24,lamp);
        outgoingLight *= mix(1.0,spill,submerged * (.35 + .65 * waterLight) * (.48 + .52 * facing));
        outgoingLight += (diffuseColor.rgb * vec3(1.0, .98, .94))
          * (focus * lamp * facing * exposed * ${a?`fishKeyVisibility * `:``}waterLight * submerged * ${(r*1.12).toFixed(4)});

        ${o?`
          vec3 shadeUV = habitatWorld.xzy / vec3(${2*F}, ${2*I}, ${L}) + vec3(.5,.5,0.);
          float passingShade = texture(swimmerShade,shadeUV).r;
          outgoingLight *= 1.0 - passingShade * waterLight * exposed * (.40 + .60 * facing);
        `:``}
        float pathInWater = distanceThroughWater(habitatWorld);
        vec3 transmission = exp(-(pathInWater * vec3(.088, .044, .036)
          + depthFromSurface * vec3(.016, .009, .007)) * submerged);
        // Veiling light is integrated along the view ray in AquariumLens.
        outgoingLight *= transmission;
      }
      #include <opaque_fragment>
    `)},s}export{x as A,s as B,T as C,j as D,w as E,c as F,g as G,h as H,f as I,a as J,ee as K,p as L,A as M,D as N,N as O,m as P,u as R,k as S,S as T,_ as U,b as V,v as W,i as Y,G as _,H as a,z as b,oe as c,ie as d,Z as f,W as g,re as h,F as i,P as j,C as k,X as l,Y as m,V as n,R as o,B as p,y as q,I as r,Q as s,L as t,K as u,te as v,O as w,$ as x,ne as y,d as z};