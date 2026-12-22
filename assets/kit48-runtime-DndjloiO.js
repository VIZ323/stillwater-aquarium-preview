import{$ as e,$n as t,At as n,B as r,Bn as i,Bt as a,Ct as o,Dt as s,Et as c,G as l,Ht as u,J as d,Jn as f,K as p,Lt as m,Mt as h,Nn as g,Nt as _,Ot as v,P as y,Pt as b,Q as x,Qn as S,Rt as C,T as w,Tt as T,Vt as E,W as D,X as O,Y as k,Yn as A,Yt as ee,Z as j,_r as M,_t as te,bt as N,c as P,ct as ne,dt as F,er as I,f as re,g as L,gr as R,gt as z,h as B,hr as V,ht as H,i as ie,it as ae,jt as oe,k as se,kt as ce,l as le,lt as ue,m as de,mt as fe,n as pe,nt as me,o as he,ot as ge,pt as _e,qn as ve,sr as ye,st as be,ut as xe,vr as Se,vt as U,yt as Ce,zt as we}from"./three.core-D47bmXKm.js";import{r as Te}from"./BufferGeometryUtils-Ra1y3Wzz.js";function Ee(e){let t=new Map,n=new Map,r=e.clone();return De(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function De(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)De(e.children[r],t.children[r],n)}var Oe=class extends _e{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ne(e)}),this.register(function(e){return new Pe(e)}),this.register(function(e){return new Fe(e)}),this.register(function(e){return new We(e)}),this.register(function(e){return new Ge(e)}),this.register(function(e){return new Ke(e)}),this.register(function(e){return new Le(e)}),this.register(function(e){return new Re(e)}),this.register(function(e){return new ze(e)}),this.register(function(e){return new Be(e)}),this.register(function(e){return new Me(e)}),this.register(function(e){return new Ve(e)}),this.register(function(e){return new Ie(e)}),this.register(function(e){return new Ue(e)}),this.register(function(e){return new He(e)}),this.register(function(e){return new Ae(e)}),this.register(function(e){return new qe(e,G.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new qe(e,G.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Je(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=fe.extractUrlBase(e);a=fe.resolveURL(t,this.path)}else a=fe.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new y(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Ye){try{a[G.KHR_BINARY_GLTF]=new Qe(e)}catch(e){r&&r(e);return}i=JSON.parse(a[G.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new St(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case G.KHR_MATERIALS_UNLIT:a[t]=new je;break;case G.KHR_DRACO_MESH_COMPRESSION:a[t]=new $e(i,this.dracoLoader);break;case G.KHR_TEXTURE_TRANSFORM:a[t]=new et;break;case G.KHR_MESH_QUANTIZATION:a[t]=new tt;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function ke(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function W(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var G={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Ae=class{constructor(e){this.parser=e,this.name=G.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new B(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],F);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new se(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new m(s),o.distance=c;break;case`spot`:o=new S(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),q(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},je=class{constructor(){this.name=G.KHR_MATERIALS_UNLIT}getMaterialType(){return N}extendParams(e,t,n){let r=[];e.color=new B(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let t=a.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],F),e.opacity=t[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,a.baseColorTexture,i))}return Promise.all(r)}},Me=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ne=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return W(this.parser,e,this.name)===null?null:T}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new V(e,e)}return Promise.all(r)}},Pe=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return W(this.parser,e,this.name)===null?null:T}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Fe=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_DISPERSION}getMaterialType(e){return W(this.parser,e,this.name)===null?null:T}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Ie=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return W(this.parser,e,this.name)===null?null:T}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Le=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_SHEEN}getMaterialType(e){return W(this.parser,e,this.name)===null?null:T}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new B(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],F)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,i)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Re=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return W(this.parser,e,this.name)===null?null:T}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},ze=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_VOLUME}getMaterialType(e){return W(this.parser,e,this.name)===null?null:T}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new B().setRGB(i[0],i[1],i[2],F),Promise.all(r)}},Be=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_IOR}getMaterialType(e){return W(this.parser,e,this.name)===null?null:T}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ve=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_SPECULAR}getMaterialType(e){return W(this.parser,e,this.name)===null?null:T}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new B().setRGB(a[0],a[1],a[2],F),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,i)),Promise.all(r)}},He=class{constructor(e){this.parser=e,this.name=G.EXT_MATERIALS_BUMP}getMaterialType(e){return W(this.parser,e,this.name)===null?null:T}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Ue=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return W(this.parser,e,this.name)===null?null:T}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},We=class{constructor(e){this.parser=e,this.name=G.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Ge=class{constructor(e){this.parser=e,this.name=G.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Ke=class{constructor(e){this.parser=e,this.name=G.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},qe=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Je=class{constructor(e){this.name=G.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==K.TRIANGLES&&e.mode!==K.TRIANGLE_STRIP&&e.mode!==K.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new U,n=new R,a=new E,s=new R(1,1,1),c=new p(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let u=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new l(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(u===null){let e=c.geometry;u=new le,u.name=e.name;for(let t in e.attributes)u.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)u.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&u.setIndex(e.index),u.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)u.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(u.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(u.boundingSphere=e.boundingSphere.clone()),u.drawRange.start=e.drawRange.start,u.drawRange.count=e.drawRange.count,u.userData=Object.assign({},e.userData),c.geometry=u}let t=o[e];u.setAttribute(e,new l(t.array,t.itemSize,t.normalized))}h.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Ye=`glTF`,Xe=12,Ze={JSON:0x4e4f534a,BIN:5130562},Qe=class{constructor(e){this.name=G.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xe),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ye)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Xe,i=new DataView(e,Xe),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Ze.JSON){let r=new Uint8Array(e,Xe+a,t);this.content=n.decode(r)}else if(r===Ze.BIN){let n=Xe+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},$e=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=G.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=lt[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=lt[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=at[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,F,n)})})}},et=class{constructor(){this.name=G.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},tt=class{constructor(){this.name=G.KHR_MESH_QUANTIZATION}},nt=class extends O{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},rt=new E,it=class extends nt{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return rt.fromArray(i).normalize().toArray(i),i}},K={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},at={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ot={9728:v,9729:ne,9984:n,9985:xe,9986:ce,9987:ue},st={33071:de,33648:s,10497:g},ct={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lt={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},ut={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},dt={CUBICSPLINE:void 0,LINEAR:x,STEP:j},ft={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function pt(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new c({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function mt(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function q(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function ht(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function gt(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function _t(e){let t,n=e.extensions&&e.extensions[G.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+vt(n.attributes):e.indices+`:`+vt(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+vt(e.targets[n]);return t}function vt(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function yt(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function bt(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var xt=new U,St=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ke,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new I(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new D(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new y(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return mt(i,a,r),q(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[G.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(fe.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=ct[r.type],t=at[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new P(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=ct[r.type],o=at[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,f=r.normalized===!0,p,m;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(p=new o(i,e*u,r.count*u/s),c=new d(p,u/s),t.cache.add(n,c)),m=new k(c,a,l%u/s,f)}else p=i===null?new o(r.count*a):new o(i,l,r.count*a),m=new P(p,a,f);if(r.sparse!==void 0){let t=ct.SCALAR,n=at[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(m=new P(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(m.setX(t,u[e*a]),a>=2&&m.setY(t,u[e*a+1]),a>=3&&m.setZ(t,u[e*a+2]),a>=4&&m.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=ot[n.magFilter]||1006,t.minFilter=ot[n.minFilter]||1008,t.wrapS=st[n.wrapS]||1e3,t.wrapT=st[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,n){let r=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let o=i.images[e],s=self.URL||self.webkitURL,c=o.uri||``,l=!1,u;if(n.isKTX2Loader===!0&&o.bufferView!==void 0)u=r.getDependency(`bufferView`,o.bufferView).then(function(e){return new Promise(function(t,r){n.parse(e,t,r)})});else{if(o.bufferView!==void 0)c=r.getDependency(`bufferView`,o.bufferView).then(function(e){l=!0;let t=new Blob([e],{type:o.mimeType});return c=s.createObjectURL(t)});else if(o.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);u=Promise.resolve(c).then(function(e){return new Promise(function(r,i){let o=r;n.isImageBitmapLoader===!0&&(o=function(e){let n=new t(e);n.needsUpdate=!0,r(n)}),n.load(fe.resolveURL(e,a.path),o,void 0,i)})})}let d=u.then(function(e){return l===!0&&s.revokeObjectURL(c),q(e,o),e.userData.mimeType=o.mimeType||bt(o.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,c),e});return this.sourceCache[e]=d,d}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[G.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[G.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[G.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new we,H.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ae,H.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return c}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],o,s={},c=a.extensions||{},l=[];if(c[G.KHR_MATERIALS_UNLIT]){let e=r[G.KHR_MATERIALS_UNLIT];o=e.getMaterialType(),l.push(e.extendParams(s,a,t))}else{let n=a.pbrMetallicRoughness||{};if(s.color=new B(1,1,1),s.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;s.color.setRGB(e[0],e[1],e[2],F),s.opacity=e[3]}n.baseColorTexture!==void 0&&l.push(t.assignTexture(s,`map`,n.baseColorTexture,i)),s.metalness=n.metallicFactor===void 0?1:n.metallicFactor,s.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(s,`metalnessMap`,n.metallicRoughnessTexture)),l.push(t.assignTexture(s,`roughnessMap`,n.metallicRoughnessTexture))),o=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,s)})))}a.doubleSided===!0&&(s.side=2);let u=a.alphaMode||ft.OPAQUE;if(u===ft.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,u===ft.MASK&&(s.alphaTest=a.alphaCutoff===void 0?.5:a.alphaCutoff)),a.normalTexture!==void 0&&o!==N&&(l.push(t.assignTexture(s,`normalMap`,a.normalTexture)),s.normalScale=new V(1,1),a.normalTexture.scale!==void 0)){let e=a.normalTexture.scale;s.normalScale.set(e,e)}if(a.occlusionTexture!==void 0&&o!==N&&(l.push(t.assignTexture(s,`aoMap`,a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==N){let e=a.emissiveFactor;s.emissive=new B().setRGB(e[0],e[1],e[2],F)}return a.emissiveTexture!==void 0&&o!==N&&l.push(t.assignTexture(s,`emissiveMap`,a.emissiveTexture,i)),Promise.all(l).then(function(){let n=new o(s);return a.name&&(n.name=a.name),q(n,a),t.associations.set(n,{materials:e}),a.extensions&&mt(r,n,a),n})}createUniqueName(e){let t=a.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[G.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return wt(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=_t(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[G.KHR_DRACO_MESH_COMPRESSION]?i(o):wt(new le,o,t),o.mode===K.TRIANGLE_STRIP?e=e.then(e=>Te(e,1)):o.mode===K.TRIANGLE_FAN&&(e=e.then(e=>Te(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,a=n.meshes[e],o=a.primitives,s=[];for(let e=0,t=o.length;e<t;e++){let t=o[e].material===void 0?pt(this.cache):this.getDependency(`material`,o[e].material);s.push(t)}return s.push(t.loadGeometries(o)),Promise.all(s).then(async function(n){let s=n.slice(0,n.length-1),c=n[n.length-1],l=[];for(let n=0,r=c.length;n<r;n++){let r=c[n],u=o[n],d,p=s[n];if(u.mode===K.TRIANGLES||u.mode===K.TRIANGLE_STRIP||u.mode===K.TRIANGLE_FAN||u.mode===void 0){let e=a.isSkinnedMesh===!0,t=r.hasAttribute(`skinIndex`)&&r.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new f(r,p):new Ce(r,p),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===K.LINES)d=new be(r,p);else if(u.mode===K.LINE_STRIP)d=new me(r,p);else if(u.mode===K.LINE_LOOP)d=new ge(r,p);else if(u.mode===K.POINTS)d=new C(r,p);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&gt(d,a),d.name=t.createUniqueName(a.name||`mesh_`+e),q(d,a),u.extensions&&mt(i,d,u),t.assignFinalMaterial(d),l.push(d)}for(let n=0,r=l.length;n<r;n++)t.associations.set(l[n],{meshes:e,primitives:n});if(l.length===1)return a.extensions&&mt(i,l[0],a),l[0];let u=new r;a.extensions&&mt(i,u,a),t.associations.set(u,{meshes:e});for(let e=0,t=l.length;e<t;e++)u.add(l[e]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new b(z.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new _(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),q(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new U;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ve(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new pe(i,void 0,l);return q(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,xt)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new R().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],o=a.name?i.createUniqueName(a.name):``,s=[],c=i._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return c&&s.push(c),a.camera!==void 0&&s.push(i.getDependency(`camera`,a.camera).then(function(e){return i._getNodeRef(i.cameraCache,a.camera,e)})),i._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){s.push(e)}),this.nodeCache[e]=Promise.all(s).then(function(t){let s;if(s=a.isBone===!0?new ie:t.length>1?new r:t.length===1?t[0]:new h,s!==t[0])for(let e=0,n=t.length;e<n;e++)s.add(t[e]);if(a.name&&(s.userData.name=a.name,s.name=o),q(s,a),a.extensions&&mt(n,s,a),a.matrix!==void 0){let e=new U;e.fromArray(a.matrix),s.applyMatrix4(e)}else a.translation!==void 0&&s.position.fromArray(a.translation),a.rotation!==void 0&&s.quaternion.fromArray(a.rotation),a.scale!==void 0&&s.scale.fromArray(a.scale);if(!i.associations.has(s))i.associations.set(s,{});else if(a.mesh!==void 0&&i.meshCache.refs[a.mesh]>1){let e=i.associations.get(s);i.associations.set(s,{...e})}return i.associations.get(s).nodes=e,s}),this.nodeCache[e]}loadScene(e){let n=this.extensions,i=this.json.scenes[e],a=this,o=new r;i.name&&(o.name=a.createUniqueName(i.name)),q(o,i),i.extensions&&mt(n,o,i);let s=i.nodes||[],c=[];for(let e=0,t=s.length;e<t;e++)c.push(a.getDependency(`node`,s[e]));return Promise.all(c).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?o.add(n):o.add(Ee(n))}return a.associations=(e=>{let n=new Map;for(let[e,r]of a.associations)(e instanceof H||e instanceof t)&&n.set(e,r);return e.traverse(e=>{let t=a.associations.get(e);t!=null&&n.set(e,t)}),n})(o),o})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}ut[i.path]===ut.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(ut[i.path]){case ut.weights:l=oe;break;case ut.rotation:l=u;break;case ut.translation:case ut.scale:l=Se;break;default:l=n.itemSize===1?oe:Se}let d=r.interpolation===void 0?x:dt[r.interpolation],f=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+ut[i.path],t.array,f,d);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=yt(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof u?it:nt)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ct(e,t,n){let r=t.attributes,i=new he;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new R(t[0],t[1],t[2]),new R(a[0],a[1],a[2])),e.normalized){let t=yt(at[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new R,t=new R;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=yt(at[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new A;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function wt(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=lt[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return L.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${L.workingColorSpace}" not supported.`),q(e,t),Ct(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:ht(e,t.targets,n)})}var Tt={taiyaki:{file:`taiyaki`,crust:.003,anko:.008,tex:.03}};function Et(e,t,n){let r=e.getAttribute(`position`),i=e.index;e.computeBoundingBox();let a=e.boundingBox,o=.002,s=a.min.x-o,c=a.min.y-o,l=a.max.x-a.min.x+2*o,u=a.max.y-a.min.y+2*o,d=Math.max(8,Math.round(t*u/l)),f=new Float32Array(t*d),p=i?i.count:r.count,m=[new R,new R,new R];for(let e=0;e<p;e+=3){if(n&&!n(i?i.getX(e):e,i?i.getX(e+1):e+1,i?i.getX(e+2):e+2))continue;for(let t=0;t<3;t++)m[t].fromBufferAttribute(r,i?i.getX(e+t):e+t);if(m[0].z<=0||m[1].z<=0||m[2].z<=0)continue;let a=m.map(e=>(e.x-s)/l*t-.5),o=m.map(e=>(e.y-c)/u*d-.5),p=Math.max(0,Math.floor(Math.min(...a))),h=Math.min(t-1,Math.ceil(Math.max(...a))),g=Math.max(0,Math.floor(Math.min(...o))),_=Math.min(d-1,Math.ceil(Math.max(...o))),v=(o[1]-o[2])*(a[0]-a[2])+(a[2]-a[1])*(o[0]-o[2]);if(!(Math.abs(v)<1e-12))for(let e=g;e<=_;e++)for(let n=p;n<=h;n++){let r=((o[1]-o[2])*(n-a[2])+(a[2]-a[1])*(e-o[2]))/v,i=((o[2]-o[0])*(n-a[2])+(a[0]-a[2])*(e-o[2]))/v,s=1-r-i;if(r<-1e-4||i<-1e-4||s<-1e-4)continue;let c=r*m[0].z+i*m[1].z+s*m[2].z;c>f[e*t+n]&&(f[e*t+n]=c)}}return{z:f,W:t,H:d,x0:s,y0:c,w:l,h:u}}function Dt(e){let{z:t,W:n,H:r,x0:i,y0:a,w:o,h:s}=Et(e,512),c=0;for(let e of t)c=Math.max(c,e);let l=new Uint8Array(n*r*4);for(let e=0;e<n*r;e++)l[e*4]=Math.round(t[e]/c*255);let u=new w(l,n,r,ee,ye);return u.magFilter=u.minFilter=ne,u.wrapS=u.wrapT=de,u.needsUpdate=!0,{tex:u,box:new M(i,a,1/o,1/s),hmax:c}}async function Ot(e,t,n){let r=Tt[e];if(!r)return null;let a=new I,o=async e=>{let t=await a.loadAsync(n(e));return t.colorSpace=i,t.wrapS=t.wrapT=g,t.anisotropy=4,t};try{let[e,n]=await Promise.all([o(`${r.file}_anko.webp`),o(`${r.file}_crumb.webp`)]),{tex:i,box:a,hmax:s}=Dt(t);return{thick:i,box:a,hmax:s,anko:e,crumb:n,crust:r.crust,ankoH:r.anko,tex:r.tex}}catch{return null}}function kt(e){return{uTaiBite:{value:Array.from({length:32},()=>new M)},uTaiBiteN:{value:0},uTaiCam:{value:new R},uTaiMVP:{value:new U},uTaiModel:{value:new U},uTaiThick:{value:e.thick},uTaiAnko:{value:e.anko},uTaiCrumb:{value:e.crumb},uTaiBox:{value:e.box},uTaiFill:{value:new M(e.hmax,e.crust,e.ankoH,1/e.tex)}}}var At=new U;function jt(e,t,n){At.copy(t.matrixWorld).invert(),e.uTaiCam.value.setFromMatrixPosition(n.matrixWorld).applyMatrix4(At),e.uTaiMVP.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(t.matrixWorld),e.uTaiModel.value.copy(t.matrixWorld)}function Mt(e,t,n,r){return e.uTaiBite.value[t.n%32].set(n.x,n.y,n.z,r),t.n++,e.uTaiBiteN.value=Math.min(t.n,32),t.n}function Nt(e,t,n){let r=Math.min(n.length,32);for(let t=0;t<r;t++)e.uTaiBite.value[t].copy(n[t]);t.n=r,e.uTaiBiteN.value=r}var Pt=`
#ifdef TAI_BITE
varying vec3 vTaiP;
varying vec2 vTaiS;
varying vec4 vTaiG0, vTaiG1, vTaiG2;
float taiBend(float s, float cyc, float amp, float bend) {
  float bx = (s - 0.35) * uLen;
  float g = lieH(s, cyc, amp) + 0.5 * bend * bx * bx;
  if (uNeck.x != 0.0) g -= uLen * uNeck.x * neckInt(s, uNeck.y, uNeck.z);
  float tx = max(0.0, s - uBend2.y) * uLen;
  g += 0.5 * uBend2.x * tx * tx;
  float sx = 0.35 * uLen;
  g += 0.5 * uNeck.w * (bx * bx - sx * sx);
  return g;
}
#endif
`,Ft=`
#ifdef TAI_BITE
vTaiP = fishP;
vTaiS = vec2(uSnout, uLen);
vTaiG0 = vec4(taiBend(0.0, cyc, amp, bend), taiBend(1.0 / 11.0, cyc, amp, bend), taiBend(2.0 / 11.0, cyc, amp, bend), taiBend(3.0 / 11.0, cyc, amp, bend));
vTaiG1 = vec4(taiBend(4.0 / 11.0, cyc, amp, bend), taiBend(5.0 / 11.0, cyc, amp, bend), taiBend(6.0 / 11.0, cyc, amp, bend), taiBend(7.0 / 11.0, cyc, amp, bend));
vTaiG2 = vec4(taiBend(8.0 / 11.0, cyc, amp, bend), taiBend(9.0 / 11.0, cyc, amp, bend), taiBend(10.0 / 11.0, cyc, amp, bend), taiBend(1.0, cyc, amp, bend));
#endif
`,It=`
#ifdef TAI_BITE
varying vec3 vTaiP;
varying vec2 vTaiS;
varying vec4 vTaiG0, vTaiG1, vTaiG2;
uniform vec4 uTaiBite[32];
uniform int uTaiBiteN;
uniform vec3 uTaiCam;
uniform mat4 uTaiMVP, uTaiModel;
uniform sampler2D uTaiThick, uTaiAnko, uTaiCrumb;
uniform vec4 uTaiBox, uTaiFill;
float taiCut;
#define TAI_CUT_ON (taiCut > 0.5)
vec3 taiE, taiEb, taiNm;
vec2 taiUv;
float taiH(vec2 p) {
  vec2 uv = (p - uTaiBox.xy) * uTaiBox.zw;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
  return texture2D(uTaiThick, uv).r * uTaiFill.x;
}
float taiR(int i, vec3 p) {
  vec4 b = uTaiBite[i];
  if (b.z > 0.5) {
    float k = 6.2832 / (0.32 * uTaiFill.z);
    float sd = b.x * 311.0;
    float n = 0.55 * sin(p.y * k + sd) + 0.3 * sin(p.y * k * 2.3 + p.z * k * 1.3 + sd * 1.7) + 0.15 * sin(p.z * k * 3.1 - sd);
    return b.w + 0.1 * uTaiFill.z * n;
  }
  float ph = atan(p.y - b.y, p.x - b.x);
  return b.w * (1.0 + 0.07 * abs(sin(ph * 7.0 + float(i) * 1.7)));
}
float taiBendAt(float x) {
  float s = clamp((vTaiS.x - x) / vTaiS.y, 0.0, 1.0) * 11.0;
  float k[12] = float[12](vTaiG0.x, vTaiG0.y, vTaiG0.z, vTaiG0.w, vTaiG1.x, vTaiG1.y, vTaiG1.z, vTaiG1.w, vTaiG2.x, vTaiG2.y, vTaiG2.z, vTaiG2.w);
  int i = int(min(floor(s), 10.0));
  return mix(k[i], k[i + 1], s - float(i));
}
void taiSet(vec3 e, vec3 eb, vec2 c) {
  taiE = e;
  taiEb = eb;
  taiNm = normalize(vec3(c - e.xy, 0.0));
  vec2 ou = length(c) > 1e-5 ? normalize(c) : vec2(1.0, 0.0);
  vec2 rel = e.xy - c;
  taiUv = vec2(atan(ou.x * rel.y - ou.y * rel.x, -dot(ou, rel)) * length(rel), e.z);
}
bool taiIn(vec3 p) {
  for (int i = 0; i < 32; i++) {
    if (i >= uTaiBiteN) break;
    if (length(p.xy - uTaiBite[i].xy) < taiR(i, p)) return true;
  }
  return false;
}
#endif
`,Lt=`
#ifdef TAI_BITE
taiCut = 0.0;
gl_FragDepth = gl_FragCoord.z;
if (uTaiBiteN > 0) {
  bool taiGone = taiIn(vModel);
  if (taiGone && gl_FrontFacing) discard;
#ifdef TAI_FLESH
  if (!taiGone && vPart > 0.5 && vPart < 5.5) {
    for (int i = 0; i < 32; i++) {
      if (i >= uTaiBiteN) break;
      if (length(vModel.xy - uTaiBite[i].xy) < taiR(i, vModel) + 0.05 * uTaiFill.z) discard;
    }
  }
#endif
  if (!gl_FrontFacing) {
    vec3 o = uTaiCam;
    vec3 dv = vTaiP - uTaiCam;
    float tP = length(dv);
    vec3 d = dv / tP;
    float best = 1e9;
    float fbX = 1e9;
    vec3 fbE = vec3(0.0), fbEb = vec3(0.0);
    vec2 fbC = vec2(0.0);
    for (int i = 0; i < 32; i++) {
      if (i >= uTaiBiteN) break;
      vec2 c = uTaiBite[i].xy;
      float a = dot(d.xy, d.xy);
      if (a < 1e-8) continue;
      vec2 oc = o.xy - c;
      float b = dot(oc, d.xy);
      float rm = uTaiBite[i].z > 0.5 ? uTaiBite[i].w + 0.12 * uTaiFill.z : uTaiBite[i].w * 1.07;
      float disc = b * b - a * (dot(oc, oc) - rm * rm);
      if (disc < 0.0) continue;
      float sq = sqrt(disc);
      float tL = 1.5 * max(1.0 / uTaiBox.z, 1.0 / uTaiBox.w);
      float ta = max(max((-b - sq) / a, 0.0), tP - tL), tb = min((-b + sq) / a, tP);
      if (tb <= ta) continue;
      float tIn = -1.0, dt = (tb - ta) / 24.0;
      for (int k = 23; k >= 0; k--) {
        float tk = ta + dt * float(k);
        vec3 pk = o + d * tk;
        if (length(pk.xy - c) < taiR(i, pk)) { tIn = tk; break; }
      }
      if (tIn < 0.0) continue;
      float t = tIn + dt;
      for (int k = 0; k < 9; k++) {
        float tm = 0.5 * (tIn + t);
        vec3 pm = o + d * tm;
        if (length(pm.xy - c) < taiR(i, pm)) tIn = tm; else t = tm;
      }
      if (t <= 0.0 || t >= tP - 1e-5 || t >= best) continue;
      vec3 eb = o + d * t;
      vec3 e = vec3(eb.xy, eb.z - taiBendAt(eb.x));
      bool other = false;
      for (int j = 0; j < 32; j++) {
        if (j >= uTaiBiteN) break;
        if (j != i && length(e.xy - uTaiBite[j].xy) < taiR(j, e) - 0.0001) other = true;
      }
      if (other) continue;
      float hE = taiH(e.xy);
      float ex = abs(e.z) - hE - 0.0008 * smoothstep(0.0015, 0.0025, hE);
      if (ex > 0.0) {
        if (ex < fbX) { fbX = ex; fbE = e; fbEb = eb; fbC = c; }
        continue;
      }
      best = t;
      taiSet(e, eb, c);
    }
    if (best > 1e8 && fbX < 0.0015 && taiH(fbE.xy) > 0.0015) {
      best = 0.0;
      taiSet(fbE, fbEb, fbC);
    }
    if (best < 1e8) {
      taiCut = 1.0;
      vec4 cp = uTaiMVP * vec4(taiEb, 1.0);
      gl_FragDepth = clamp(cp.z / cp.w * 0.5 + 0.5, 0.0, 1.0);
    } else if (taiGone) discard;
  }
}
#endif
`,Rt=`
#ifdef TAI_BITE
#ifdef TAI_FLESH
if (taiCut > 0.5) {
  vec2 q = taiUv * uTaiFill.w;
  vec3 fl = texture2D(uTaiCrumb, q).rgb;
  vec3 gu = texture2D(uTaiAnko, q * 0.7 + 0.31).rgb;
  vec2 tuv = (taiE.xy - uTaiBox.xy) * uTaiBox.zw;
  vec4 tt = texture2D(uTaiThick, clamp(tuv, 0.0, 1.0));
  float h = tt.r * uTaiFill.x;
  float v = tt.g;
  float colH = max(tt.b * uTaiFill.z, 1e-4);
  float m = h - abs(taiE.z);
  float s = clamp((vTaiS.x - taiE.x) / vTaiS.y, 0.0, 1.0);
  float dy = (v - 0.53) * colH;
  float dz = taiE.z;
  float band = 0.5 + 0.5 * sin(6.2832 * (taiE.x + 0.7 * abs(dy)) / (0.3 * colH));
  vec3 col = vec3(0.21, 0.075, 0.065) * (0.75 + 0.5 * fl.r) * (0.88 + 0.18 * band);
  col = mix(col, vec3(0.3, 0.16, 0.14) * (0.85 + 0.3 * fl.g), 0.4 * smoothstep(0.35, 0.9, m / max(h, 1e-5)));
  float lat = (1.0 - smoothstep(0.06, 0.16, abs(dy) / colH + 0.25 * m / max(h, 1e-5))) * (1.0 - smoothstep(0.2 * h, 0.55 * h, m));
  col = mix(col, vec3(0.13, 0.018, 0.016) * (0.8 + 0.4 * fl.r), 0.9 * lat);
  col = mix(col, vec3(0.16, 0.008, 0.008), smoothstep(0.055, 0.035, length(vec2(dy + 0.08 * colH, dz)) / colH));
  float rs = length(vec2(dy, dz)) / colH;
  col = mix(col, vec3(0.62, 0.58, 0.5) * (0.85 + 0.3 * fl.g), smoothstep(0.065, 0.05, rs));
  col = mix(col, vec3(0.35, 0.22, 0.18), smoothstep(0.028, 0.016, rs) * 0.7);
  float along = smoothstep(0.16, 0.24, s) * smoothstep(0.64, 0.54, s);
  float cd = length(vec2((v - 0.27) / 0.18, taiE.z / max(0.62 * h, 1e-5)));
  float cav = along * smoothstep(1.0, 0.86, cd);
  vec3 guts = mix(vec3(0.045, 0.028, 0.022), vec3(0.17, 0.05, 0.035), gu.r * gu.r) * (0.75 + 0.5 * gu.b);
  guts = mix(guts, vec3(0.2, 0.18, 0.15), 0.5 * smoothstep(0.7, 0.9, gu.g));
  col = mix(col, vec3(0.015, 0.014, 0.016), cav);
  col = mix(col, guts, along * smoothstep(0.84, 0.66, cd));
  float gill = smoothstep(0.09, 0.13, s) * smoothstep(0.25, 0.2, s) * smoothstep(0.62, 0.5, v) * smoothstep(0.03, 0.1, v);
  vec3 gillC = vec3(0.38, 0.015, 0.02) * (0.55 + 0.6 * (0.5 + 0.5 * sin(v * 251.0 + fl.b * 2.0)));
  vec3 headC = mix(vec3(0.34, 0.24, 0.22), vec3(0.55, 0.5, 0.44), smoothstep(0.55, 0.75, fl.r)) * (0.75 + 0.4 * fl.g);
  col = mix(col, headC, smoothstep(0.17, 0.11, s) * (1.0 - gill));
  col = mix(col, gillC, gill);
  vec3 skin = vec3(0.4, 0.42, 0.46) * (0.8 + 0.3 * fl.g);
  col = mix(skin, col, smoothstep(0.0, uTaiFill.y, m));
  diffuseColor.rgb = col;
  diffuseColor.a = 1.0;
}
#else
if (taiCut > 0.5) {
  vec2 q = taiUv * uTaiFill.w;
  vec3 anko = texture2D(uTaiAnko, q).rgb;
  vec3 crumb = texture2D(uTaiCrumb, q + 0.37).rgb;
  float h = taiH(taiE.xy);
  float m = h - abs(taiE.z);
  float jag = (dot(crumb, vec3(0.333)) - 0.5) * uTaiFill.y * 0.5;
  float k = smoothstep(uTaiFill.y * 0.95, uTaiFill.y * 1.1, m + jag) * smoothstep(uTaiFill.z - 0.0005, uTaiFill.z + 0.0005, h);
  vec3 col = mix(crumb, anko, k);
  vec3 crust = vec3(0.56, 0.2, 0.035) * (0.55 + 0.9 * dot(crumb, vec3(0.333)));
  col = mix(crust, col, smoothstep(-0.0001, 0.0006, m));
  diffuseColor.rgb = col;
  diffuseColor.a = 1.0;
}
#endif
#endif
`,zt=`
#ifdef TAI_BITE
if (taiCut > 0.5) {
  normal = normalize(mat3(viewMatrix) * normalize(mat3(uTaiModel) * taiNm));
  float hh = taiH(taiE.xy);
#ifdef TAI_FLESH
  roughnessFactor = 0.42;
#else
  roughnessFactor = mix(0.95, 0.88, smoothstep(uTaiFill.y * 0.8, uTaiFill.y * 1.3, hh - abs(taiE.z)) * step(uTaiFill.z, hh));
#endif
}
#endif
`,Bt={frac:.14};function Vt(e,t,n){let r=!0,i=e.update,a=e=>r?e.isPerspectiveCamera?Math.min(n,t*e.projectionMatrix.elements[5]/(2*Bt.frac)):n:0;return e.userData.farOf=a,e.update=function(e){let t=this.levels[1];t&&(t.distance=a(e)),i.call(this,e)},t=>{r=t;let i=e.levels[1];i&&(i.distance=t?n:0)}}var Ht={cardinal:`cardinal`,neonrainbow:`neonrainbow`,swordtail:`swordtail`,platy:`platy`},Ut={},Wt=new Set([]),Gt={tachiuo:1.52},Kt={tachiuo:2};function qt(e){let t=e.getAttribute(`_fin`),n=e.getAttribute(`position`);if(!t||!n)return;let r=new Float32Array(n.count*4);for(let e of[1,-1]){let i=[];for(let r=0;r<n.count;r++)X(t,r)===4&&Math.sign(n.getZ(r))===e&&i.push(r);if(i.length<3)continue;let a=-1/0,o=1/0;for(let e of i)a=Math.max(a,n.getX(e)),o=Math.min(o,n.getX(e));let s=Math.max(1e-6,a-o),c=-1/0,l=1/0;for(let e of i)n.getX(e)>a-s*.03&&(c=Math.max(c,n.getY(e)),l=Math.min(l,n.getY(e)));if(!(c>l))for(let e of i)c=Math.max(c,n.getY(e)),l=Math.min(l,n.getY(e));let u=Math.max(1e-6,c-l);for(let e of i)r[e*4]=(a-n.getX(e))/s,r[e*4+1]=(c-n.getY(e))/u,r[e*4+2]=u}e.setAttribute(`pectUV`,new P(r,4))}function Jt(e){let t=e.getAttribute(`pectUV`),n=e.getAttribute(`_fin`),r=e.getAttribute(`position`);if(!(!t||t.itemSize<4||!n||!r)){for(let e of[1,-1]){let i=[];for(let t=0;t<r.count;t++)X(n,t)===4&&Math.sign(r.getZ(t))===e&&i.push(t);if(i.length<6)continue;let a=[];for(let e=0;e<8;e++){let n=(e+.5)/8,o=0,s=0,c=0,l=0,u=0;for(let e of i){let i=Math.max(0,1-Math.abs(z.clamp(t.getX(e),0,1)-n)*8);if(i<=0)continue;let a=r.getY(e),d=r.getZ(e);o+=i,s+=i*a,c+=i*d,l+=i*a*a,u+=i*a*d}let d=l*o-s*s;if(o<1e-6||d<=1e-12*o*o){a.push({a:0,b:0,ok:!1});continue}let f=(u*o-s*c)/d;a.push({a:(c-f*s)/o,b:f,ok:!0})}for(let e of i){let n=z.clamp(t.getX(e),0,1)*8-.5,i=z.clamp(Math.floor(n),0,7),o=Math.min(7,i+1),s=z.clamp(n-i,0,1),c=r.getY(e),l=r.getZ(e),u=a[i].ok?l-(a[i].a+a[i].b*c):0,d=a[o].ok?l-(a[o].a+a[o].b*c):u;t.setW(e,u+(d-u)*s)}}t.needsUpdate=!0}}var Yt={mebaru:[[4.7,-.6],[4.6,-2.1]],kasago:[[4.5,-.5],[5.2,-2.7]],magochi:[[11.2,-.5],[12.5,-2.3]]};function Xt(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`normal`),a=e.getAttribute(`_fin`),o=e.getAttribute(`_piv`),s=e.getIndex();if(!r||!i||!a||!o||!s)return;let c=new Map;for(let e=0;e<r.count;e++){if(X(a,e)!==0)continue;let t=Math.round(r.getX(e)/(5e-4*n)),i=c.get(t);i||c.set(t,i=[]),i.push([r.getY(e),Math.abs(r.getZ(e))])}let l=[...c.keys()].sort((e,t)=>e-t).filter(e=>c.get(e).length>=6);if(l.length<2)return;for(let e of l)c.get(e).sort((e,t)=>e[0]-t[0]);let u=(e,t)=>{let n=c.get(e);if(t<=n[0][0]||t>=n[n.length-1][0])return 0;let r=1;for(;n[r][0]<t;)r++;let[i,a]=n[r-1],[o,s]=n[r];return o-i<1e-9?Math.max(a,s):a+(s-a)*(t-i)/(o-i)},d=(e,t)=>{let r=e/(5e-4*n),i=l.findIndex(e=>e>=r);i<0&&(i=l.length-1);let a=Math.max(0,i-1);if(a===i)return u(l[a],t);let o=z.clamp((r-l[a])/(l[i]-l[a]),0,1);return u(l[a],t)*(1-o)+u(l[i],t)*o},[f,p]=[t[0][0]/100,t[0][1]/100],[m,h]=[t[1][0]/100,t[1][1]/100],g=(m-f)**2+(h-p)**2,_=.14*n,v=new Set;for(let e=0;e<r.count;e++){if(X(a,e)!==4)continue;let t=r.getX(e),n=r.getY(e),i=r.getZ(e),s=Math.abs(o.getY(e));if(!(s>0))continue;let c=z.clamp(((t-f)*(m-f)+(n-p)*(h-p))/g,0,1),l=f+(m-f)*c,u=p+(h-p)*c,y=d(l,u);if(!(y>0))continue;let b=z.smoothstep(Math.hypot(t-l,n-u),0,_),x=d(t,n),S=Math.max(x,y+(s-y)*b)-Math.max(x,s);Math.abs(S)<1e-7||(r.setZ(e,i+Math.sign(i)*S),v.add(e))}if(!v.size)return;r.needsUpdate=!0;let y=new Map,b=new R,x=new R,S=new R;for(let e=0;e<s.count;e+=3){let t=s.getX(e),n=s.getX(e+1),a=s.getX(e+2);if(!v.has(t)&&!v.has(n)&&!v.has(a))continue;b.fromBufferAttribute(r,t),x.fromBufferAttribute(r,n).sub(b),S.fromBufferAttribute(r,a).sub(b);let o=x.cross(S);for(let e of[t,n,a]){if(!v.has(e))continue;let t=y.get(e);t||y.set(e,t=new R),o.x*i.getX(e)+o.y*i.getY(e)+o.z*i.getZ(e)<0?t.sub(o):t.add(o)}}for(let[e,t]of y)t.lengthSq()<1e-20||(t.normalize(),i.setXYZ(e,t.x,t.y,t.z));i.needsUpdate=!0}function Zt(e,t,n){for(let r=0;r<n;r++){let n=e.getIndex(),r=e.getAttribute(`_fin`);if(!n||!r)return;let i=Object.keys(e.attributes),a=i.map(t=>e.getAttribute(t)),o=(e,t,n)=>n===0?e.getX(t):n===1?e.getY(t):n===2?e.getZ(t):e.getW(t),s=r.count,c=e=>X(r,e)===t,l=a.map(()=>[]),u=new Map,d=(e,t)=>{if(!c(e)||!c(t))return-1;let n=e<t?`${e}_${t}`:`${t}_${e}`,r=u.get(n);return r===void 0&&(r=s+u.size,u.set(n,r),a.forEach((n,r)=>{for(let i=0;i<n.itemSize;i++)l[r].push((o(n,e,i)+o(n,t,i))/2)})),r},f=e.groups.length?e.groups.map(e=>({...e})):[{start:0,count:n.count,materialIndex:0}],p=[],m=[];for(let e of f){let t=p.length;for(let t=e.start;t<e.start+e.count;t+=3){let e=[n.getX(t),n.getX(t+1),n.getX(t+2)],r=[d(e[0],e[1]),d(e[1],e[2]),d(e[2],e[0])],i=r.filter(e=>e>=0).length;if(i===3)p.push(e[0],r[0],r[2],r[0],e[1],r[1],r[2],r[1],e[2],r[0],r[1],r[2]);else if(i===1){let t=r.findIndex(e=>e>=0),n=e[t],i=e[(t+1)%3],a=e[(t+2)%3];p.push(n,r[t],a,r[t],i,a)}else p.push(e[0],e[1],e[2])}m.push({start:t,count:p.length-t,materialIndex:e.materialIndex})}if(!u.size)return;let h=s+u.size;i.forEach((t,n)=>{let r=a[n],i=new Float32Array(h*r.itemSize);for(let e=0;e<s;e++)for(let t=0;t<r.itemSize;t++)i[e*r.itemSize+t]=o(r,e,t);i.set(l[n],s*r.itemSize),e.setAttribute(t,new P(i,r.itemSize))}),e.setIndex(new P(h>65535?new Uint32Array(p):new Uint16Array(p),1));let g=e.groups.length>0;if(e.clearGroups(),g)for(let t of m)e.addGroup(t.start,t.count,t.materialIndex);e.computeBoundingSphere()}}var Qt=40,$t=40,en=8,tn=20,nn={value:1},J={hip:[.08,.38,.62],knee:[-.96,-1.36,-1.38],foldHip:[-1.92,-1.68,-1.74],foldKnee:[-.52,-.45,-.3],foldYaw:[-.15,-.3,-.3],out:.35,duty:.75,swing:.3,liftKnee:.3,liftOut:.04},rn=e=>Number.isInteger(e)?e.toFixed(1):String(e),an=e=>`vec3(${e.map(rn).join(`, `)})`,on=`
uniform float uTime, uSnout, uLen, uLam, uBreath, uSwimAmp, uPectRest, uLookAt, uGill, uMouth, uFloor;
uniform vec2 uEyeBulge;
uniform float uEyeTurn;
uniform vec3 uEyeSlide;
uniform float uGillRimSide;
uniform float uFoldFull;
uniform vec4 uMouthShape, uMouthUpper;
uniform vec4 uMouthUpper2;
uniform float uMouthClose;
attribute vec2 jaw;
#ifdef HUMAN_FACE
attribute vec3 _exa, _exb, _exc, _exd, _exe, _exf;
uniform vec4 uExpr;
uniform vec4 uExpr2;
#endif
varying vec3 vModel;
varying float vNz;
varying float vBlindView;
varying float vPart;
varying float vRim;
varying float vEyeBack;
uniform vec3 uEnv;
uniform vec4 uFin, uFinMove, uFinMove2;
uniform vec4 uFinGain;
uniform float uFinCalm;
uniform vec4 uEyeAim, uPect2, uRibbon, uPectNew, uPectNew2, uPectNew3, uPectNew4, uPectNew5, uPectNew6;
uniform vec2 uBend2;
uniform vec4 uBend3;
uniform vec4 uLeg;
const vec3 LEG_HIP = ${an(J.hip)}, LEG_KNEE = ${an(J.knee)};
const vec3 LEG_FOLD_HIP = ${an(J.foldHip)}, LEG_FOLD_KNEE = ${an(J.foldKnee)}, LEG_FOLD_YAW = ${an(J.foldYaw)};
const float LEG_OUT = ${rn(J.out)};
const float PECT_WING_SRC = -0.471;
const vec3 PECT_WING = vec3(-1.60, 0.0, 0.0);
const float PECT_WING_DROOP = 0.0;
uniform vec4 uRodS;
uniform vec3 uRodK[3];
uniform vec3 uRodO[3];
uniform vec4 uRodQ[3];
uniform vec4 uTwist;
#ifndef FISH_INSTANCED
uniform float uPathOn;
uniform sampler2D uPathTex;
#endif
uniform vec4 uRay;
uniform float uRayEnd;
attribute vec4 pectUV;
uniform float uEyeMix;
uniform vec2 uBreathe;
#ifdef FISH_INSTANCED
attribute vec4 iSwim, iNeck, iFlut;
attribute vec3 iMisc;
vec4 uSwim, uNeck, uFlut;
float uHead, uPower;
#else
uniform vec4 uSwim, uNeck, uFlut;
uniform float uHead, uPower;
#endif
attribute vec3 _fin;
attribute vec3 _piv;
attribute vec3 flutter;
attribute float finH;
float fishH(float s, float cyc, float amp) {
  float A0 = uEnv.x * uHead + uEnv.y * s + uEnv.z * s * s;
  float A1 = (uEnv.x + uEnv.y + uEnv.z) * (0.25 + 0.75 * pow(max(s, 0.0), 1.6));
  float A = mix(A0, A1, clamp(uPower, 0.0, 1.0));
  return uLen * amp * A * sin(6.2831853 * (s / uLam - cyc));
}
float lieH(float s, float cyc, float amp) {
  float h = fishH(s, cyc, amp);
  if (uFloor == 0.0) return h;
  float k = sign(uFloor), e = 0.004 * uLen;
  float up = 0.5 * (h * k + sqrt(h * h + e * e)) - 0.5 * e;
  return mix(h, k * up, abs(uFloor));
}
mat3 rotAxis(vec3 a, float t) {
  float c = cos(t), s = sin(t), k = 1.0 - c;
  return mat3(c + a.x * a.x * k, a.y * a.x * k + a.z * s, a.z * a.x * k - a.y * s,
              a.x * a.y * k - a.z * s, c + a.y * a.y * k, a.z * a.y * k + a.x * s,
              a.x * a.z * k + a.y * s, a.y * a.z * k - a.x * s, c + a.z * a.z * k);
}
float neckInt(float s, float a, float b) {
  if (s <= a) return 0.0;
  float w = b - a;
  if (s >= b) return 0.5 * w + (s - b);
  float u = (s - a) / w;
  return w * (u * u * u - 0.5 * u * u * u * u);
}
float fishHash(float n) { return fract(sin(n * 12.9898 + 4.1414) * 43758.5453); }
float whimValue(float id, float seg) {
  if (fishHash(seg * 3.7 + id * 11.0) < 0.45) return 0.0;
  return mix(-0.6, 1.0, fishHash(seg * 1.3 + id * 23.0 + 5.0));
}
float finWhim(float id, float t) {
  float T = 1.4 + 2.6 * fishHash(id * 17.0 + 0.3);
  float k = t / T + fishHash(id * 5.0 + 1.7) * 9.0;
  float seg = floor(k);
  float move = mix(0.12, 0.3, fishHash(id + seg * 0.37));
  return mix(whimValue(id, seg - 1.0), whimValue(id, seg), smoothstep(0.0, move, fract(k)));
}
vec2 eyeJump(float id, float T) {
  float k = uTime / T + fishHash(id + 1.0) * 7.0, seg = floor(k);
  vec2 g0 = vec2(fishHash(seg * 1.7 + id), fishHash(seg * 2.3 + id + 11.0));
  vec2 g1 = vec2(fishHash(seg * 1.7 - 1.7 + id), fishHash(seg * 2.3 - 2.3 + id + 11.0));
  return mix(g1, g0, smoothstep(0.0, 0.08 / T, fract(k))) - 0.5;
}
vec2 eyeGaze(float id) {
  vec2 g = eyeJump(id, 0.35 + 0.85 * fishHash(id));
  g += 0.3 * eyeJump(id + 5.3, 0.2 + 0.3 * fishHash(id + 2.0));
  g += 0.06 * vec2(sin(uTime * 1.7 + id * 5.0), sin(uTime * 2.3 + id * 3.0));
  return g;
}
`,sn=`
#ifdef FISH_INSTANCED
uSwim = iSwim; uNeck = iNeck; uFlut = iFlut; uHead = iMisc.x; uPower = iMisc.y;
#endif
vec4 sw = uSwim, fs4 = uFin;
float seed = uSnout * 17.0;
float cyc = sw.x, amp = sw.y * uSwimAmp, bend = sw.z;
vec3 fishP = position;
#ifdef HUMAN_FACE
vec3 exd = _exa * uExpr.x + _exb * uExpr.y + _exc * uExpr.z + _exd * uExpr.w + _exe * uExpr2.x + _exf * uExpr2.y;
fishP += vec3(exd.x, exd.z, -exd.y);
#endif
vec3 objectNormal = normal;
float part = floor(_fin.x + 0.5);
float fw = _fin.y;
vModel = position;
vNz = normal.z;
vBlindView = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).z;
vPart = part;
vRim = part > 6.5 && part < 11.5 ? _fin.z : 0.0;
vEyeBack = part == 6.0 ? _fin.z : 0.0;
vec3 piv = vec3(_piv.x, _piv.z, -_piv.y);
bool hasPiv = dot(_piv, _piv) > 1e-10;
mat3 R = mat3(1.0);
if (part == 4.0 && uLeg.w + uLeg.z > 0.0) {
  float sd = sign(piv.z);
  vec2 c = piv.xy;
  vec2 r = fishP.xy - c;
  float da = PECT_WING.x - PECT_WING_SRC, fc = cos(da), fs = sin(da);
  fishP.xy = c + vec2(r.x * fc - r.y * fs, r.x * fs + r.y * fc);
  objectNormal.xy = vec2(objectNormal.x * fc - objectNormal.y * fs, objectNormal.x * fs + objectNormal.y * fc);
  float zc = piv.z;
  float qy = fishP.y - c.y;
  float wa = sd * (1.5707963 + PECT_WING_DROOP), wc = cos(wa), ws = sin(wa);
  fishP.yz = vec2(c.y + qy * wc, zc + qy * ws);
  objectNormal.yz = vec2(objectNormal.y * wc - objectNormal.z * ws, objectNormal.y * ws + objectNormal.z * wc);
} else if (part == 4.0 && uPectNew.x > 0.0) {
  float sd = sign(piv.z);
  bool shp = uPectNew6.w > 0.5;
  float pu = clamp(pectUV.x, 0.0, 1.0), pv = clamp(pectUV.y, 0.0, 1.0), ph = pectUV.z;
  if (shp) {
    float pr = pectUV.y;
    pv = pr < 0.0 ? -0.3 * (1.0 - exp(pr / 0.3)) : (pr > 1.0 ? 1.0 + 0.3 * (1.0 - exp((1.0 - pr) / 0.3)) : pr);
  }
  float psi = 6.2831853 * (fs4.x + (sd > 0.0 ? 0.0 : uPect2.z) - uPectNew2.y * pv - uPectNew2.z * mix(pu, pu * pu, uPectNew6.x) - uPectNew3.x * sin(3.1415927 * pv));
  float pa = 0.5 - 0.5 * cos(psi - uPect2.w * sin(psi));
  float pdn = 0.5 - 0.5 * cos(psi - 0.55 - uPect2.w * sin(psi - 0.55));
  float pk = fs4.y / 0.3 * (1.0 - uPectNew2.w * pv);
  float phz = mix(0.2, 0.5, fishHash(sd * 3.1 + uFlut.w * 7.0));
  float open = uPectRest + sw.w + uFinMove2.y + (sd > 0.0 ? uPect2.x : uPect2.y);
  open += uFinCalm * uFinMove2.x * 0.36 * sin(6.2831853 * (phz * uFinMove.x + (sd > 0.0 ? 0.2 : 0.7)));
  open -= uFinCalm * uFinMove2.z * 0.45 * finWhim((sd > 0.0 ? 0.13 : 0.57) + uFlut.w * 3.1, uFinMove.x);
  float wide = sd > 0.0 ? uPectNew4.x : uPectNew4.y;
  float abd0 = max(0.0, uPectNew.x * open + uPectNew.y * pk * pa + wide * (0.9 + 0.35 * pa));
  abd0 += uPectNew3.y * (0.35 + 0.65 * pu) * sin(6.2831853 * fs4.x - pv * 4.62 - pu * 1.2);
  float abd = shp ? (abd0 >= 0.15 ? abd0 : (abd0 <= -0.15 ? 0.0 : (abd0 + 0.15) * (abd0 + 0.15) / 0.6)) : max(0.0, abd0) * fw;
  float dep = uPectNew.z * pk * pdn * (shp ? 1.0 : fw);
  float fea = uPectNew.w * pk * max(0.0, sin(psi)) * pa * pu;
  float rl = sd > 0.0 ? uPectNew3.z : uPectNew3.w;
  fea += (min(rl, 1.0) + max(0.0, rl - 1.0) * mix(0.6, 1.15, pv) * pu) * smoothstep(0.12, 0.8, abd0) * smoothstep(0.0, shp ? 0.5 : 0.3, pu);
  vec3 q = fishP - piv;
  if (uPectNew4.z > 0.0) q.z -= uPectNew4.z * smoothstep(0.05, 0.5, abd0) * smoothstep(0.0, 0.3, pu) * pectUV.w;
  vec3 qb = shp ? vec3(0.0, q.y, 0.0) : vec3(0.0);
  float y0 = q.y + (shp ? pectUV.y : pv) * ph;
  if (uPectNew5.z > 0.0) {
    float fe = clamp(uPectNew5.x * (1.0 - uPectNew5.y * (1.0 - pa)), 0.0, 1.0);
    q.y += uPectNew5.z * (1.0 - fe) * pu * pv * ph;
  }
  q.y -= uPectNew2.x * pk * pa * pu * pv * ph;
  mat3 Rfe = rotAxis(vec3(1.0, 0.0, 0.0), sd * fea);
  vec3 qa = vec3(q.x, y0, q.z);
  q = qa + Rfe * (q - qa);
  mat3 Rdn = rotAxis(vec3(0.0, 0.0, 1.0), dep);
  vec3 pax = uPectNew6.w > 0.5 ? normalize(vec3(uPectNew6.y, 1.0, sd * uPectNew6.z)) : normalize(vec3(0.2, 1.0, 0.0));
  mat3 Rab = rotAxis(pax, sd * abd);
  mat3 Rall = Rab * Rdn;
  fishP = piv + qb + Rall * (q - qb);
  objectNormal = Rall * (Rfe * objectNormal);
  if (uPectNew5.w > 0.5) {
    float dz = sd * (fishP.z - position.z), kz = max(0.06 * ph, 1e-5);
    if (dz < 0.0) fishP.z = position.z + sd * kz * (exp(dz / kz) - 1.0);
  }
} else if (part == 4.0) {
  float sd = sign(piv.z);
  float psi = 6.2831853 * (fs4.x + (sd > 0.0 ? 0.0 : uPect2.z)) - fw * 0.9 - 1.5707963;
  float ang = uPectRest + sw.w + fs4.y * (0.5 + 0.5 * sin(psi - uPect2.w * sin(psi)));
  ang += sd > 0.0 ? uPect2.x : uPect2.y;
  float phz = mix(0.2, 0.5, fishHash(sd * 3.1 + uFlut.w * 7.0));
  ang += uFinMove2.y + uFinCalm * uFinMove2.x * 0.36 * sin(6.2831853 * (phz * uFinMove.x + (sd > 0.0 ? 0.2 : 0.7)));
  ang -= uFinCalm * uFinMove2.z * 0.45 * finWhim((sd > 0.0 ? 0.13 : 0.57) + uFlut.w * 3.1, uFinMove.x);
  ang = max(ang, 0.0);
  R = rotAxis(normalize(vec3(0.2, 1.0, 0.0)), sd * fw * ang);
} else if (part == 5.0) {
  float sd = sign(piv.z);
  float ang = mix(-0.12, 0.55, fs4.w) + 0.04 * sin(4.4 * uTime + seed);
  R = rotAxis(vec3(1.0, 0.0, 0.0), -sd * fw * ang);
} else if ((part == 1.0 || part == 2.0) && hasPiv) {
  R = rotAxis(vec3(0.0, 0.0, 1.0), _fin.z * (1.0 - fs4.z));
} else if (part == 3.0 && hasPiv) {
  R = rotAxis(vec3(0.0, 0.0, 1.0), _fin.z * 0.22 * (1.0 - clamp(amp * 1.5, 0.0, 1.0)));
} else if (part == 6.0 && hasPiv) {
#ifdef HUMAN_FACE
  vec2 hg = eyeGaze(seed * 7.13 + uExpr2.z);
  float hside = hg.x * 0.55, hup = hg.y * 0.28, hlw = 0.0;
  if (uLookAt > 0.0) {
    vec3 d = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz - piv;
    hlw = uLookAt * smoothstep(-0.1, 0.45, d.x / max(length(d), 1e-4));
    hside = mix(hside, clamp(atan(d.z, d.x), -0.6, 0.6) + hg.x * 0.1, hlw);
    hup = mix(hup, clamp(atan(d.y, length(d.xz)), -0.35, 0.35) + hg.y * 0.05, hlw);
  }
  hside += clamp((bend + uBend3.x) * uLen, -1.0, 1.0) * 0.35 * (1.0 - hlw);
  R = rotAxis(vec3(0.0, 1.0, 0.0), -hside * uEyeTurn) * rotAxis(vec3(0.0, 0.0, 1.0), hup * uEyeTurn);
#else
  float sd = sign(piv.z);
  vec2 g = eyeGaze(seed * 7.13 + (sd > 0.0 ? 0.0 : 3.7)) * (1.0 - uEyeMix);
  vec2 aim = sd > 0.0 ? uEyeAim.xy : uEyeAim.zw;
  float fwd = g.x * 0.9 + aim.x, up = g.y * 0.5 + aim.y, lw = 0.0;
  if (uLookAt > 0.0) {
    vec3 d = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz - piv;
    float side = d.z * sd, hz = length(vec2(d.x, side));
    lw = uLookAt * smoothstep(0.0, 0.35, side / max(length(d), 1e-4));
    fwd = mix(fwd, clamp(atan(d.x, side), -0.65, 0.65) + g.x * 0.2, lw);
    up = mix(up, clamp(atan(d.y, hz), -0.45, 0.45) + g.y * 0.1, lw);
  }
  float yaw = (sd * fwd + clamp((bend + uBend3.x) * uLen, -1.0, 1.0) * 0.3 * (1.0 - lw) * (1.0 - uEyeMix)) * uEyeTurn;
  R = rotAxis(vec3(0.0, 1.0, 0.0), yaw) * rotAxis(vec3(1.0, 0.0, 0.0), -sd * up * uEyeTurn);
  if (uEyeSlide.x > 0.0) {
#ifdef USE_MAP
    vec2 sp = (fishP - piv).xy / uEyeSlide.x;
    float rr = dot(sp, sp);
    if (rr < 1.0) {
      vec3 m = vec3(sp, sd * sqrt(1.0 - rr));
      vec3 m2 = transpose(R) * m;
      float w = 1.0 - smoothstep(0.3, 0.46, acos(clamp(m.z * sd, -1.0, 1.0)) / 3.1415927);
      vMapUv += w * vec2(-0.5 * (m2.x - m.x) * uEyeSlide.y, -0.5 * (m2.y - m.y) * uEyeSlide.z);
    }
#endif
    if (uEyeSlide.y <= 0.0) {
      vec2 sq = (position - piv).xy / uEyeSlide.x;
      float qq = dot(sq, sq);
      if (qq < 1.0) {
        vec3 q = vec3(sq, sd * sqrt(1.0 - qq));
        vec3 q2 = transpose(R) * q;
        float wq = 1.0 - smoothstep(0.3, 0.46, acos(clamp(q.z * sd, -1.0, 1.0)) / 3.1415927);
        vModel.xy += wq * (q2.xy - q.xy) * uEyeSlide.x;
        vec2 np2 = sq + wq * (q2.xy - q.xy);
        float ln2 = length(np2);
        float lim2 = max(sqrt(qq), 0.85);
        if (ln2 > lim2) vModel.xy -= np2 * (1.0 - lim2 / ln2) * uEyeSlide.x;
      }
    }
    R = mat3(1.0);
  }
#endif
} else if (part == 7.0) {
  float sd = sign(fishP.z);
  if (uGillRimSide > 0.5 && _fin.z > 0.5) objectNormal = vec3(0.0, 0.0, sd);
  fishP.z += sd * fw * sin(uGill);
  fishP.x += fw * (1.0 - cos(uGill));
  float ga = sd * uGill * clamp(fw / (0.05 * uLen), 0.0, 1.0);
  float gc = cos(ga), gs = sin(ga);
  objectNormal = vec3(objectNormal.x * gc + objectNormal.z * gs, objectNormal.y, -objectNormal.x * gs + objectNormal.z * gc);
}
if (part == 6.0 && hasPiv) fishP = piv + (fishP - piv) * uEyeBulge.x + vec3(0.0, 0.0, sign(piv.z) * uEyeBulge.y);
if (part >= 1.0 && part <= 6.0) { fishP = piv + R * (fishP - piv); objectNormal = R * objectNormal; }
if (part == 12.0 && hasPiv) {
  float li = _fin.y, ls = clamp(_fin.z, 0.0, 1.0), sd = sign(piv.z);
  float st = uLeg.w, fo = uLeg.z;
  float hip = (li < 0.5 ? LEG_HIP.x : (li < 1.5 ? LEG_HIP.y : LEG_HIP.z)) * st + (li < 0.5 ? LEG_FOLD_HIP.x : (li < 1.5 ? LEG_FOLD_HIP.y : LEG_FOLD_HIP.z)) * fo;
  float knee = (li < 0.5 ? LEG_KNEE.x : (li < 1.5 ? LEG_KNEE.y : LEG_KNEE.z)) * st + (li < 0.5 ? LEG_FOLD_KNEE.x : (li < 1.5 ? LEG_FOLD_KNEE.y : LEG_FOLD_KNEE.z)) * fo;
  float lout = LEG_OUT * st;
  float yaw = sd * (li < 0.5 ? LEG_FOLD_YAW.x : (li < 1.5 ? LEG_FOLD_YAW.y : LEG_FOLD_YAW.z)) * fo;
  float W = clamp(uLeg.y, 0.0, 1.0);
  if (W > 0.0) {
    float p = fract(uLeg.x - 0.2 * li + (sd > 0.0 ? 0.0 : 0.5));
    const float DUTY = ${rn(J.duty)};
    float A = ${rn(J.swing)} * W, lift = 0.0;
    if (p < DUTY) hip += A * (1.0 - 2.0 * p / DUTY);
    else {
      float u = (p - DUTY) / (1.0 - DUTY);
      hip += A * (-1.0 + 2.0 * u * u * (3.0 - 2.0 * u));
      lift = sin(3.1415927 * u);
    }
    lout += ${rn(J.liftOut)} * W * lift;
    knee -= ${rn(J.liftKnee)} * W * lift;
  }
  vec3 d = fishP - piv;
  vec3 n = objectNormal;
  float kb = smoothstep(0.3, 0.55, ls);
  if (kb > 0.0) {
    float ka = knee * kb, kc = cos(ka), ks = sin(ka);
    vec3 kp = d * (0.42 / max(ls, 0.42));
    vec3 e = d - kp;
    d = kp + vec3(e.x * kc - e.y * ks, e.x * ks + e.y * kc, e.z);
    n.xy = vec2(n.x * kc - n.y * ks, n.x * ks + n.y * kc);
  }
  float a = hip;
  float ac = cos(a), as_ = sin(a);
  float oa = -sd * lout, oc = cos(oa), os = sin(oa);
  d.xy = vec2(d.x * ac - d.y * as_, d.x * as_ + d.y * ac);
  d.yz = vec2(d.y * oc - d.z * os, d.y * os + d.z * oc);
  float yc = cos(yaw), ys = sin(yaw);
  d.xz = vec2(d.x * yc + d.z * ys, -d.x * ys + d.z * yc);
  fishP = piv + d;
  n.xy = vec2(n.x * ac - n.y * as_, n.x * as_ + n.y * ac);
  n.yz = vec2(n.y * oc - n.z * os, n.y * os + n.z * oc);
  n.xz = vec2(n.x * yc + n.z * ys, -n.x * ys + n.z * yc);
  objectNormal = n;
}
if (finH != 0.0 && part != 4.0 && flutter.z >= 0.0) {
  float mid = flutter.z;
  float mhz = mix(0.35, 0.8, fishHash(mid * 5.0 + uFlut.w * 11.0));
  float mph = 6.2831853 * (mhz * uFinMove.x + fishHash(mid * 3.0 + uFlut.w * 5.0));
  float side = finH > 0.0 ? 1.0 : -1.0;
  float mg = finH > 0.0 ? uFinGain.x : uFinGain.y;
  float tilt = side * (mg * uFinMove.y * (sin(mph) + 0.5 * sin(2.3 * mph + 1.1)) + uFinMove.w);
  float fhz = mix(0.2, 0.6, fishHash(mid * 9.0 + uFlut.w * 13.0));
  float fph = 6.2831853 * (fhz * uFinMove.x + fishHash(mid * 4.0 + uFlut.w * 3.0));
  float calm = finH > 0.0 ? 1.0 : uFinCalm;
  float fold = uFinMove.z + calm * mg * uFinMove2.x * (0.7 * sin(fph) + 0.3 * sin(2.6 * fph + 0.8));
  fold += calm * mg * uFinMove2.z * finWhim(mid + uFlut.w * 3.1, uFinMove.x);
  fold = clamp(fold, 0.0, 1.0);
  fold = fold * uFinMove2.w + (uFoldFull > 0.5 ? max(0.0, 1.52 - uFinMove2.w) * pow(fold, 6.0) : 0.0);
  float h = abs(finH);
  vec3 base = vec3(fishP.x, fishP.y - finH, fishP.z);
  vec2 ray = vec2(-h * sin(fold), finH * cos(fold));
  fishP = base + vec3(ray.x, ray.y * cos(tilt), ray.y * sin(tilt));
  float tc = cos(tilt), ts = sin(tilt);
  objectNormal = vec3(objectNormal.x, objectNormal.y * tc - objectNormal.z * ts, objectNormal.y * ts + objectNormal.z * tc);
}
if (flutter.x > 0.0 && (uFlut.y > 0.0 || uFlut.z > 0.0)) {
  float fsF = (uSnout - fishP.x) / uLen;
  float arg = 6.2831853 * (2.5 * uFlut.x - fsF * 2.5 - fishP.y / uLen * 1.5);
  float fa = uLen * uFlut.y * pow(flutter.x, 1.5) * (part == 4.0 ? 0.1 : 1.0);
  float fz = fa * (sin(arg) + 0.35 * sin(1.7 * arg + 1.3));
  float dz = fa * (cos(arg) + 0.6 * cos(1.7 * arg + 1.3)) * 6.2831853 * 2.5 / uLen;
  float fid = part == 4.0 ? (piv.z > 0.0 ? 0.31 : 0.77) : flutter.z;
  if (fid >= 0.0 && uFlut.z > 0.0) {
    float hz = mix(1.1, 2.3, fishHash(fid * 13.0 + uFlut.w * 31.0));
    float ph = 6.2831853 * (hz * uFlut.x + fishHash(fid * 7.0 + uFlut.w * 17.0 + 3.0) - flutter.y * 0.8 - flutter.x * 0.3);
    float W = flutter.x * (0.35 + 0.65 * flutter.y);
    float fl = uLen * uFlut.z * W * W * (part == 4.0 ? 0.6 : part == 1.0 ? uFinGain.z : part == 2.0 || part == 5.0 ? uFinGain.w : 1.0);
    fz += fl * (sin(ph) + 0.45 * sin(1.73 * ph + 2.1 + 6.2831853 * 0.37 * uFlut.x));
  }
  if (part == 4.0) fishP += objectNormal * fz;
  else {
    fishP.z += fz;
    objectNormal = normalize(vec3(objectNormal.x - dz * objectNormal.z, objectNormal.y, objectNormal.z));
  }
}
if (uRibbon.x != 0.0 && part == 1.0 && finH > 0.0 && flutter.z >= 0.0) {
  float ry = flutter.y;
  float rth = 6.2831853 * (uRibbon.y - uRibbon.z * ry);
  float ra = uLen * uRibbon.x * pow(clamp(flutter.x, 0.0, 1.0), 1.2) * smoothstep(0.0, 0.08, ry) * (1.0 - 0.5 * smoothstep(0.7, 1.0, ry));
  fishP.z += ra * sin(rth);
  float rdz = ra * cos(rth) * 6.2831853 * uRibbon.z / (0.79 * uLen);
  objectNormal = normalize(vec3(objectNormal.x - rdz * objectNormal.z, objectNormal.y, objectNormal.z));
}
float jw = part == 8.0 || part == 11.0 ? 1.0 : part == 0.0 ? jaw.x : 0.0;
if (jw > 0.0) {
  float ja = (uMouthClose - min(uMouth, uMouthClose + 0.35)) * jw;
  if (ja != 0.0) {
    vec2 hp = fishP.xy - uMouthShape.xy;
    float jc = cos(ja), js = sin(ja);
    fishP.xy = uMouthShape.xy + vec2(hp.x * jc - hp.y * js, hp.x * js + hp.y * jc);
    objectNormal.xy = vec2(objectNormal.x * jc - objectNormal.y * js, objectNormal.x * js + objectNormal.y * jc);
  }
}
if (part == 9.0) {
  float uo = clamp(uMouth / uMouthUpper2.y, 0.0, 1.0);
  float ua = uMouthUpper2.x * uo * uo - uMouthUpper.z;
  fishP.xy += vec2(0.94, -0.34) * uMouthUpper2.w * uo * uo;
  vec2 hp = fishP.xy - uMouthUpper.xy;
  float uc = cos(ua), us = sin(ua);
  fishP.xy = uMouthUpper.xy + vec2(hp.x * uc - hp.y * us, hp.x * us + hp.y * uc);
  objectNormal.xy = vec2(objectNormal.x * uc - objectNormal.y * us, objectNormal.x * us + objectNormal.y * uc);
}
if (uBreathe.x != 0.0 && uMouthShape.x != 0.0) {
  float bs = (uSnout - position.x) / uLen;
  float bw = smoothstep(0.02, 0.11, bs) * (1.0 - smoothstep(0.16, 0.27, bs));
  float bl = smoothstep(uMouthShape.y + 0.05 * uLen, uMouthShape.y - 0.03 * uLen, position.y);
  float bb = uBreathe.x * uLen * bw;
  fishP.z += sign(position.z) * smoothstep(0.0, 0.004 * uLen, abs(position.z)) * bb * (0.45 + 0.55 * bl);
  fishP.y -= 0.7 * bb * bl;
}
float fs = (uSnout - fishP.x) / uLen;
if (uNeck.x != 0.0) {
  float psi = -uNeck.x * smoothstep(uNeck.y, uNeck.z, fs);
  float S = neckInt(fs, uNeck.y, uNeck.z);
  float nc = cos(psi), ns = sin(psi);
  fishP.x += uLen * 0.5 * uNeck.x * uNeck.x * S + fishP.z * ns;
  fishP.z = -uLen * uNeck.x * S + fishP.z * nc;
  objectNormal = vec3(objectNormal.x * nc + objectNormal.z * ns, objectNormal.y, -objectNormal.x * ns + objectNormal.z * nc);
}
float fd = (lieH(fs + 0.002, cyc, amp) - lieH(fs - 0.002, cyc, amp)) / 0.004 * (-1.0 / uLen);
float bx = (fs - 0.35) * uLen;
if (part > 9.5 && part < 11.5) {
  float bs = _fin.z;
  float bc = cyc - 0.3 * bs * bs;
  float f0 = max(fs, 0.0);
  float bh = lieH(f0, bc, amp) + (lieH(f0 + 0.004, bc, amp) - lieH(f0, bc, amp)) / 0.004 * (fs - f0);
  float bx0 = (f0 - 0.35) * uLen;
  fishP.z += bh + 0.5 * bend * bx0 * bx0 + bend * bx0 * (fs - f0) * uLen * (1.0 - 0.25 * bs * bs);
  float bd = smoothstep(0.0, 0.08, amp) * bs * bs;
  fishP.y += 0.04 * uLen * bd;
  fishP.x -= 0.03 * uLen * bd;
} else
fishP.z += lieH(fs, cyc, amp) + 0.5 * bend * bx * bx;
if (uRay.x != 0.0) {
  float ry = abs(position.y) / uRay.y;
  float rw = smoothstep(0.18, 1.0, ry) * min(ry, 1.3);
  float rk = 1.0 - smoothstep(uRayEnd - 0.1, uRayEnd, fs);
  float rth = 6.2831853 * (uRay.w - uRay.z * fs);
  float rz = uLen * uRay.x * rw * rk * sin(rth);
  fishP.z += rz;
  float e = 0.02;
  float ry2 = ry + e;
  float rw2 = smoothstep(0.18, 1.0, ry2) * min(ry2, 1.3);
  float dzdy = uLen * uRay.x * (rw2 - rw) / (e * uRay.y) * rk * sin(rth) * sign(position.y);
  float dzdx = uLen * uRay.x * rw * rk * cos(rth) * 6.2831853 * uRay.z / uLen;
  objectNormal = normalize(vec3(objectNormal.x - dzdx * objectNormal.z, objectNormal.y - dzdy * objectNormal.z, objectNormal.z));
}
if (uBend2.x != 0.0) {
  float tx = max(0.0, fs - uBend2.y) * uLen;
  fishP.z += 0.5 * uBend2.x * tx * tx;
}
if (part == 3.0 && uBreathe.y != 0.0) {
  float tw = clamp(flutter.x, 0.0, 1.0);
  fishP.z += uBreathe.y * uLen * amp * (uEnv.x + uEnv.y + uEnv.z) * tw * tw * cos(6.2831853 * (fs / uLam - cyc));
}
fd += bend * bx * (-1.0);
if (uBend2.x != 0.0) fd -= uBend2.x * max(0.0, fs - uBend2.y) * uLen;
float sx = 0.35 * uLen;
fishP.z += 0.5 * uNeck.w * (bx * bx - sx * sx);
fd -= uNeck.w * bx;
objectNormal = normalize(vec3(objectNormal.x - fd * objectNormal.z, objectNormal.y, objectNormal.z));
if (uBend3 != vec4(0.0)) {
  float ds3 = (fs - 0.35) / 8.0;
  float th3 = 0.0;
  vec2 c3 = vec2(0.0);
  for (int i = 0; i < 8; i++) {
    float t3 = clamp((0.35 + (float(i) + 0.5) * ds3 - 0.15) / 0.25, 0.0, 3.0);
    float k3 = t3 < 1.0 ? mix(uBend3.x, uBend3.y, t3) : t3 < 2.0 ? mix(uBend3.y, uBend3.z, t3 - 1.0) : mix(uBend3.z, uBend3.w, t3 - 2.0);
    float dth = k3 * ds3 * uLen;
    float thm = th3 + 0.5 * dth;
    c3 += vec2(-cos(thm), sin(thm)) * ds3 * uLen;
    th3 += dth;
  }
  float a3 = fishP.x - (uSnout - fs * uLen);
  float b3 = fishP.z;
  float cth = cos(th3), sth = sin(th3);
  fishP.x = uSnout - 0.35 * uLen + c3.x + a3 * cth + b3 * sth;
  fishP.z = c3.y - a3 * sth + b3 * cth;
  objectNormal = vec3(objectNormal.x * cth + objectNormal.z * sth, objectNormal.y, -objectNormal.x * sth + objectNormal.z * cth);
}
if (uRodS.x > 0.0 && fs < uRodS.x) {
  vec2 yz = fishP.yz;
  vec2 nyz = objectNormal.yz;
  if (uTwist.x != 0.0) {
    float tw = uTwist.x * (1.0 - smoothstep(uTwist.y, uTwist.z, fs));
    float tc = cos(tw), tsn = sin(tw);
    yz = vec2(yz.x * tc - yz.y * tsn, yz.x * tsn + yz.y * tc);
    nyz = vec2(nyz.x * tc - nyz.y * tsn, nyz.x * tsn + nyz.y * tc);
  }
  int j = fs >= uRodS.y ? 0 : fs >= uRodS.z ? 1 : fs >= uRodS.w ? 2 : 3;
  float sj = j == 0 ? uRodS.x : j == 1 ? uRodS.y : j == 2 ? uRodS.z : uRodS.w;
  float u = (sj - fs) * uLen;
  vec3 lp = vec3(u, yz);
  vec3 ln = vec3(objectNormal.x, nyz);
  vec3 K = j < 3 ? uRodK[j] : vec3(0.0);
  float k = length(K.yz);
  if (k * u > 1e-5) {
    vec2 dr = K.yz / k;
    float th = k * u;
    float ac = cos(th), asn = sin(th);
    float aa = dot(yz, dr), aq = -yz.x * dr.y + yz.y * dr.x;
    float a2 = (1.0 - ac) / k + aa * ac;
    lp = vec3(asn / k - aa * asn, a2 * dr.x - aq * dr.y, a2 * dr.y + aq * dr.x);
    float na = dot(nyz, dr), nq = -nyz.x * dr.y + nyz.y * dr.x;
    float na2 = objectNormal.x * asn + na * ac;
    ln = vec3(objectNormal.x * ac - na * asn, na2 * dr.x - nq * dr.y, na2 * dr.y + nq * dr.x);
  }
  if (j > 0) {
    vec4 q = uRodQ[j - 1];
    lp = lp + 2.0 * cross(q.xyz, cross(q.xyz, lp) + q.w * lp) + uRodO[j - 1];
    ln = ln + 2.0 * cross(q.xyz, cross(q.xyz, ln) + q.w * ln);
  }
  fishP = vec3(uSnout - uRodS.x * uLen, 0.0, 0.0) + lp;
  objectNormal = ln;
}
#ifndef FISH_INSTANCED
if (uPathOn > 0.5) {
  float ps = (uSnout - fishP.x) / uLen * 31.0;
  float pc = clamp(ps, 0.0, 30.999);
  int pi = int(floor(pc));
  float pt = pc - float(pi);
  vec3 P0 = texelFetch(uPathTex, ivec2(max(pi - 1, 0), 0), 0).xyz;
  vec3 P1 = texelFetch(uPathTex, ivec2(pi, 0), 0).xyz;
  vec3 P2 = texelFetch(uPathTex, ivec2(pi + 1, 0), 0).xyz;
  vec3 P3 = texelFetch(uPathTex, ivec2(min(pi + 2, 31), 0), 0).xyz;
  if (pi == 0) P0 = 2.0 * P1 - P2;
  if (pi + 2 > 31) P3 = 2.0 * P2 - P1;
  vec3 ca = -P0 + P2, cb = 2.0 * P0 - 5.0 * P1 + 4.0 * P2 - P3, cc = -P0 + 3.0 * P1 - 3.0 * P2 + P3;
  vec3 C = P1 + 0.5 * pt * (ca + pt * (cb + pt * cc));
  vec3 T = -normalize(ca + pt * (2.0 * cb + 3.0 * pt * cc));
  C += T * (pc - ps) * (uLen / 31.0);
  vec3 S0 = mix(texelFetch(uPathTex, ivec2(pi, 1), 0).xyz, texelFetch(uPathTex, ivec2(pi + 1, 1), 0).xyz, pt);
  vec3 Sd = normalize(S0 - T * dot(S0, T));
  vec3 U = cross(Sd, T);
  fishP = C + fishP.y * U + fishP.z * Sd;
  objectNormal = objectNormal.x * T + objectNormal.y * U + objectNormal.z * Sd;
}
#endif
`,cn={day:{rough:.6,spec:1,env:0},night:{rough:.6,spec:1,env:0}},ln={uRough:{value:cn.day.rough},uSpecK:{value:cn.day.spec},uEnvK:{value:cn.day.env},uMouthIn:{value:.4},uAirLook:{value:new R}},un={day:{max:.8,min:0,k:.9},night:{max:.8,min:0,k:.9}},dn=!1;function fn(e=dn){dn=e;let t=e?cn.night:cn.day;ln.uRough.value=t.rough,ln.uSpecK.value=t.spec,ln.uEnvK.value=t.env;let n=e?un.night:un.day;ln.uAirLook.value.set(n.max,n.min,n.k)}fn(!1);var pn=new WeakMap;function mn(e){if(!e)return!1;let t=pn.get(e);if(t===void 0){let n=e.getAttribute(`_fin`);if(t=!1,n){for(let e=0;e<n.count;e++)if(Math.floor(n.getX(e)+.5)===12){t=!0;break}}pn.set(e,t)}return t}function hn(e,t=!1){let{map:n,swim:r,gill:i,mouth:a,eye:o,photos:s,headMap:l}=e,u=r.env??[.02,-.08,.16],d={uTime:{value:0},uSnout:{value:r.snout},uLen:{value:r.length},uLam:{value:r.lambda},uSwimAmp:{value:r.amp},uEnv:{value:new R(...u)},uBreath:{value:.004*r.length},uPectRest:{value:r.pect_rest??0},uLookAt:{value:0},uAir:{value:0},uFloor:{value:0},uHead:{value:1},uPower:{value:0},uNeck:{value:new M(0,.23,.43,0)},uFlut:{value:new M(0,0,0,0)},uFinMove:{value:new M(0,0,0,0)},uFinMove2:{value:new M(0,0,0,e.foldMax)},uFinGain:{value:new M(1,1,1,1)},uFinCalm:nn,uEyeAim:{value:new M(0,0,0,0)},uEyeMix:{value:0},uPect2:{value:new M(0,0,0,0)},uBreathe:{value:new V(0,0)},uRibbon:{value:new M(0,0,0,0)},uPectNew:{value:new M(0,0,0,0)},uPectNew2:{value:new M(0,0,0,0)},uPectNew3:{value:new M(0,0,0,0)},uPectNew4:{value:new M(0,0,0,0)},uPectNew5:{value:new M(0,0,0,0)},uPectNew6:{value:new M(0,0,0,0)},uBend2:{value:new V(0,.55)},uBend3:{value:new M(0,0,0,0)},uLeg:{value:new M(0,0,+!!mn(e.hi),0)},uGaming:{value:new M(+!!r.gaming,0,r.length,0)},uRodS:{value:new M(0,0,0,0)},uRodK:{value:[new R,new R,new R]},uRodO:{value:[new R,new R,new R]},uRodQ:{value:[new M(0,0,0,1),new M(0,0,0,1),new M(0,0,0,1)]},uTwist:{value:new M(0,.06,.28,0)},uPathOn:{value:0},uPathTex:{value:In()},uSwim:{value:new M(0,1,0,.1)},uFin:{value:new M(0,0,.3,.2)},uGill:{value:0},uGillEdge:{value:Rn(i?.edge,Qt)},uGillHinge:{value:Rn(i?.hinge,$t)},uGillShape2:{value:i?new M(i.top,i.bottom,r.crafted?0:r.gillRimSkin?2:1,.01*r.length):new M},uGillBox:{value:i?new V(Math.min(...i.edge.map(e=>e[1]))-.006,Math.max(...i.hinge.map(e=>e[1]))):new V},uMouth:{value:0},uMouthShape:{value:a?new M(a.joint[0],a.joint[1],...r.crafted?[1,0]:Vn(a)):new M},uMouthEdge:{value:Ln(a&&a.close===0?a.lowerLip:a?.jawEdge,en)},uMouthUpper:{value:a?new M(a.upperPivot[0],a.upperPivot[1],a.upperClose,a.photoClose):new M},uMouthUpper2:{value:a?a.close>0?new M(0,a.close,1,0):new M(0,.4,0,0):new M(0,1,0,0)},uMouthUpperPoly:{value:Ln(a?.upper,tn)},uMouthLip:{value:Ln(a?.lowerLip,en)},uMouthOn:{value:a?r.mouthNoCut?r.mouthTipKeep||r.jawSingle?3:2:1:0},uMouthClose:{value:a?.close??0},uHideFar:{value:+!!r.hideFar},uEye:{value:o?new M(o.x,o.y,o.z,1):new M},uEyeBulge:{value:o&&!r.crafted&&!r.eyeSlide&&!r.humanHead?new V(1.1,.0012):new V(1,0)},uExpr:{value:new M},uExpr2:{value:new M},uEyeGlow:{value:new B(0,0,0)},uEyeTurn:{value:r.crafted?.4:1},uEyeSlide:{value:new R(...r.eyeSlide??[0,0,0])},uGillRimSide:{value:+!!r.gillRimSkin},uFoldFull:{value:+!!r.foldFull},uHeadOn:{value:s&&!s.headless?1:0},uRay:{value:new M(0,r.rayHalf??1,1,0)},uRayEnd:{value:r.rayEnd??.7},uBlind:{value:r.blindSide&&s?.blind?1:0},uBlindTex:{value:s?.blind??In()},uBlindBox:{value:new M(0,0,s?.blind?1672:1,s?.blind?941:1)},uHeadTex:{value:s?.head??In()},uCoverTex:{value:s?.cover??In()},uHeadMap:{value:new M(l.x0,l.z0,l.k,+!!r.photo)},uHeadBox:{value:new M(...l.box)}};if(t)return{material:_n(n,d),uniforms:d};let f=e.bite?kt(e.bite):null;f&&Object.assign(d,f);let p=new c({map:n,roughness:.4,metalness:0,side:2,alphaTest:.5}),m=!!r.glass&&!f;m&&(p.transparent=!0,p.alphaTest=.02,p.depthWrite=!0,p.forceSinglePass=!0),p.onBeforeCompile=e=>{Object.assign(e.uniforms,d,ln),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+on+Pt).replace(`#include <beginnormal_vertex>`,sn).replace(`#include <begin_vertex>`,`vec3 transformed = fishP;`+Ft),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+yn+It+`
#ifndef TAI_CUT_ON
#define TAI_CUT_ON false
#endif
uniform float uRough, uSpecK, uEnvK, uMouthIn, uAir;
uniform vec3 uAirLook;
#ifdef HUMAN_FACE
uniform vec3 uEyeGlow;
#endif`).replace(`#include <clipping_planes_fragment>`,Lt+`#include <clipping_planes_fragment>`).replace(`#include <map_fragment>`,`#include <map_fragment>
`+bn+Tn+wn+Cn+Sn+Rt).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += gameGlow;`+xn+zt).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
if (vEyeBack > 0.52 || (vEyeBack > 0.25 && (vModel.z > 0.0) == gl_FrontFacing)) discard;
#ifdef FISH_GLASS
if (!gl_FrontFacing && (vPart < 0.5 || (vPart > 6.5 && vPart < 8.5) || vPart > 9.5)) discard;
#endif
roughnessFactor = uRough;
if (vPart > 5.5 && vPart < 6.5) roughnessFactor = 0.07;
if (vRim > 0.5 || (!gl_FrontFacing && (vPart < 0.5 || vPart > 7.5))) roughnessFactor = 0.9;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
if (vPart < 0.5) roughnessFactor = mix(1.0, roughnessFactor, smoothstep(0.1, 0.6, abs(dot(normal, normalize(vViewPosition)))));`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
if (vPart < 0.5) { float graze = smoothstep(0.05, 0.45, abs(dot(normal, normalize(vViewPosition)))); reflectedLight.indirectSpecular *= graze; reflectedLight.directSpecular *= graze; }
reflectedLight.directSpecular *= uSpecK; reflectedLight.indirectSpecular *= uEnvK;
if (uAir > 0.0) {
  float airEx = 1.0;
  #ifdef TONE_MAPPING
  airEx = toneMappingExposure;
  #endif
  vec3 airW = vec3(0.2126, 0.7152, 0.0722);
  float airE = max(dot(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse, airW) / max(dot(material.diffuseColor, airW), 0.02), 1e-4) * airEx;
  float airS = airE > uAirLook.x ? pow(uAirLook.x / airE, uAirLook.z) : airE < uAirLook.y ? min(pow(uAirLook.y / airE, uAirLook.z), 4.0) : 1.0;
  airS = mix(1.0, airS, uAir);
  reflectedLight.directDiffuse *= airS; reflectedLight.indirectDiffuse *= airS;
}`).replace(`#include <opaque_fragment>`,`if ((!TAI_CUT_ON && uMouthOn > 0.5 && !gl_FrontFacing && vRim < 0.5 && (vPart < 0.5 || vPart > 7.5)) || (uHideFar > 0.5 && vRim > 0.5 && vPart > 6.5 && vPart < 7.5 && vModel.z * vBlindView < 0.0)) outgoingLight = (uHideFar > 0.5 ? vec3(dot(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse, vec3(1.0)) / max(dot(diffuseColor.rgb, vec3(1.0)), 0.004)) : (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) / max(diffuseColor.rgb, vec3(0.03))) * vec3(0.36, 0.25, 0.23) * uMouthIn;
#include <opaque_fragment>`)},t&&(p.defines={FISH_INSTANCED:``}),m&&(p.defines={...p.defines??{},FISH_GLASS:``});let h=!!r.humanHead&&!t&&!f;return h&&(p.defines={...p.defines??{},HUMAN_FACE:``}),f&&(p.defines=e.bite?.flesh?{TAI_BITE:``,TAI_FLESH:``}:{TAI_BITE:``}),p.customProgramCacheKey=()=>(t?`photo-fish-instanced`:f?e.bite?.flesh?`photo-fish-flesh`:`photo-fish-bite`:`photo-fish`)+(m?`-glass`:``)+(h?`-face`:``),{material:p,uniforms:d}}var gn={ambient:.97};function _n(e,t){let n={...t,uAmbL:{value:gn.ambient}},r=new o({map:e,side:2,alphaTest:.5});return r.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+on).replace(`#include <beginnormal_vertex>`,sn).replace(`#include <begin_vertex>`,`vec3 transformed = fishP;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+yn+`
uniform float uAmbL;`).replace(`#include <map_fragment>`,`#include <map_fragment>
`+bn+Tn+wn+Cn+Sn).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.indirectDiffuse *= uAmbL;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += gameGlow;`)},r.defines={FISH_INSTANCED:``},r.customProgramCacheKey=()=>`photo-fish-instanced-light`,r}function vn(e,t,n=!1){let r=new N({map:e,side:2,alphaTest:.5,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});return r.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+on+`
varying float vShadeI;`).replace(`#include <begin_vertex>`,sn+`
vec3 transformed = fishP;
#ifdef FISH_INSTANCED
vShadeI = iMisc.z;
#else
vShadeI = 1.0;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uShade;
uniform vec3 uShadeColor;
varying float vShadeI;`).replace(`#include <opaque_fragment>`,`if (vShadeI < 0.005) discard;
gl_FragColor = vec4(uShadeColor, uShade * vShadeI);`)},n&&(r.defines={FISH_INSTANCED:``}),r.customProgramCacheKey=()=>n?`photo-fish-shadow-instanced`:`photo-fish-shadow`,r}var yn=`
uniform vec4 uGaming;
uniform float uBlind;
uniform sampler2D uBlindTex;
uniform vec4 uBlindBox;
uniform vec4 uGillShape2, uEye;
uniform vec2 uGillBox;
uniform vec2 uGillEdge[${Qt}];
uniform vec2 uGillHinge[${$t}];
float gillEdgeX(float y) {
  float x = uGillEdge[0].y;
  for (int i = 0; i < 39; i++) {
    vec2 a = uGillEdge[i], b = uGillEdge[i + 1];
    if (y >= a.x && y <= b.x && b.x > a.x) x = mix(a.y, b.y, (y - a.x) / (b.x - a.x));
  }
  return y > uGillEdge[39].x ? uGillEdge[39].y : x;
}
float gillHingeX(float y) {
  float x = uGillHinge[0].y;
  for (int i = 0; i < 39; i++) {
    vec2 a = uGillHinge[i], b = uGillHinge[i + 1];
    if (y >= a.x && y <= b.x && b.x > a.x) x = mix(a.y, b.y, (y - a.x) / (b.x - a.x));
  }
  return y > uGillHinge[39].x ? uGillHinge[39].y : x;
}
uniform float uGill, uMouth, uMouthOn, uMouthClose, uHeadOn;
uniform vec4 uMouthShape, uMouthUpper, uHeadMap, uHeadBox;
uniform vec4 uMouthUpper2;
uniform sampler2D uHeadTex, uCoverTex;
vec2 headUv(vec2 p) { return (vec2(uHeadMap.x - p.x * uHeadMap.z, uHeadMap.y - p.y * uHeadMap.z) - uHeadBox.xy) / uHeadBox.zw; }
float headIn(vec2 uv) { return step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0); }
uniform vec2 uMouthEdge[${en}];
uniform vec2 uMouthLip[${en}];
uniform vec2 uMouthUpperPoly[${tn}];
bool inUpperJaw(vec2 p) {
  bool inside = false;
  for (int i = 0; i < ${tn}; i++) {
    vec2 a = uMouthUpperPoly[i], b = uMouthUpperPoly[i == 0 ? 19 : i - 1];
    if ((a.y > p.y) != (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}
float mouthLineY(vec2 l[${en}], float x) {
  float y = l[0].y;
  for (int i = 0; i < 7; i++) if (x >= l[i].x && x <= l[i + 1].x && l[i + 1].x > l[i].x) y = mix(l[i].y, l[i + 1].y, (x - l[i].x) / (l[i + 1].x - l[i].x));
  return x > l[7].x ? l[7].y : y;
}
varying vec3 vModel;
varying float vNz;
varying float vBlindView;
varying float vPart;
varying float vRim;
varying float vEyeBack;
uniform float uHideFar;
`,bn=`
if (vPart > 11.5 && vPart < 12.5) diffuseColor.a = 1.0;
if (uHeadOn > 0.5) {
  if (vPart < 0.5 && gl_FrontFacing) {
    vec2 hp = headUv(vModel.xy);
    vec4 hd = texture2D(uHeadTex, hp);
    float under = step(0.5, texture2D(uCoverTex, hp).a) * step(vModel.x, uGillBox.y);
    if (uGillShape2.z > 0.5 && under > 0.0) {
      float gy = vModel.y;
      under *= step(0.0, min(min(vModel.x - gillEdgeX(gy), gillHingeX(gy) - vModel.x), min(uGillShape2.x - gy, gy - uGillShape2.y))) * step(0.3, abs(vNz));
      under *= step(uGillShape2.w, gillHingeX(gy) - vModel.x) * step(0.6 * uGillShape2.w, uGillShape2.x - gy);
    }
    diffuseColor.rgb = mix(diffuseColor.rgb, hd.rgb, under * hd.a * headIn(hp));
  }
  if (uHeadMap.w > 0.5 && vPart > 5.5 && vPart < 6.5) {
    vec2 hp = headUv(vModel.xy);
    vec4 hd = texture2D(uHeadTex, hp);
    diffuseColor.rgb = mix(diffuseColor.rgb, hd.rgb, hd.a * headIn(hp));
  }
  if (vPart > 6.5 && vPart < 7.5 && gl_FrontFacing && vRim < 0.5) {
    vec2 hp = headUv(vModel.xy);
    vec4 cv = texture2D(uCoverTex, hp);
    diffuseColor.rgb = mix(diffuseColor.rgb, cv.rgb, cv.a * headIn(hp));
  }
  if (vPart > 7.5 && vPart < 8.5 && gl_FrontFacing && vRim < 0.5) {
    vec2 d = vModel.xy - uMouthShape.xy;
    float c = cos(uMouthUpper.w), s = sin(uMouthUpper.w);
    vec2 hp = headUv(uMouthShape.xy + vec2(d.x * c - d.y * s, d.x * s + d.y * c));
    vec4 hd = texture2D(uHeadTex, hp);
    diffuseColor.rgb = mix(diffuseColor.rgb, hd.rgb, hd.a * headIn(hp) * smoothstep(uMouthShape.x, uMouthShape.x + 0.008, vModel.x));
  }
  if (vPart > 7.5 && vPart < 8.5 && vRim > 0.5) {
    vec2 d = vModel.xy + vec2(-0.001, -0.002) - uMouthShape.xy;
    float c = cos(uMouthUpper.w), s = sin(uMouthUpper.w);
    vec2 hp = headUv(uMouthShape.xy + vec2(d.x * c - d.y * s, d.x * s + d.y * c));
    vec4 hd = texture2D(uHeadTex, hp);
    diffuseColor.rgb = mix(diffuseColor.rgb, hd.rgb, hd.a * headIn(hp));
  }
}
`,xn=`
#ifdef HUMAN_FACE
if (vPart > 5.5 && vPart < 6.5) totalEmissiveRadiance += uEyeGlow * (0.35 + 0.9 * (1.0 - smoothstep(0.05, 0.6, dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)))));
#endif
`,Sn=`
vec3 gameGlow = vec3(0.0);
if (uGaming.x > 0.5 && (vPart < 5.5 || vPart > 6.5)) {
  float gT = uGaming.y;
  float gs = vModel.x / max(uGaming.z, 1e-4);
  vec3 gc = diffuseColor.rgb;
  float gl = dot(gc, vec3(0.2126, 0.7152, 0.0722));
  float gk = smoothstep(0.06, 0.25, gl);
  float ga = 6.2831853 * (gT * 0.22 - gs * 1.3);
  vec3 yiq = mat3(0.299, 0.596, 0.211, 0.587, -0.274, -0.523, 0.114, -0.322, 0.312) * gc;
  float gcs = cos(ga), gsn = sin(ga);
  yiq.yz = mat2(gcs, gsn, -gsn, gcs) * yiq.yz;
  vec3 grot = mat3(1.0, 1.0, 1.0, 0.956, -0.272, -1.106, 0.621, -0.647, 1.703) * yiq;
  float gh = fract(gT * 0.22 - gs * 1.3);
  vec3 grb = clamp(abs(mod(gh * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  vec3 gcol = mix(max(grot, 0.0), gl * (0.35 + 1.0 * grb), 0.35);
  diffuseColor.rgb = mix(gc, gcol, gk);
  float gwave = pow(0.5 + 0.5 * sin(6.2831853 * (gT * 0.8 + gs * 2.2)), 8.0);
  float gbreath = 0.5 + 0.5 * sin(gT * 2.3);
  gameGlow = gk * mix(grb, gcol, 0.4) * (0.06 + 0.12 * gbreath + 0.6 * gwave);
}
`,Cn=`
if (uBlind > 0.5) {
  vec2 bp = (vec2(uHeadMap.x - vModel.x * uHeadMap.z, uHeadMap.y - vModel.y * uHeadMap.z) - uBlindBox.xy) / uBlindBox.zw;
  vec3 bc = texture2D(uBlindTex, clamp(bp, 0.0, 1.0)).rgb;
  if (vPart < 0.5 || (vPart > 6.5 && vPart < 8.5)) {
    diffuseColor.rgb = mix(diffuseColor.rgb, bc, smoothstep(-0.02, 0.3, vNz));
  } else if (vBlindView > 0.0) {
    diffuseColor.rgb = bc;
  }
}
`,wn=`
if (uMouthOn > 0.5) {
  float mx = vModel.x;
  if (vPart < 0.5 && mx > uMouthShape.z && mx < uMouthShape.w) {
    if (uMouthOn < 1.5 && vModel.y > mouthLineY(uMouthLip, mx) - 0.003 && ((uMouthUpper2.z > 0.5 && inUpperJaw(vModel.xy)) ||
        (mx > uMouthEdge[0].x && mx < uMouthLip[7].x + 0.002 && vModel.y < mouthLineY(uMouthEdge, mx)))) {
      discard;
    }
    if (uMouthUpper2.z < 0.5 && vModel.y > mouthLineY(uMouthLip, mx) && !inUpperJaw(vModel.xy)) {
      float uFront = uMouthUpperPoly[0].x;
      for (int i = 1; i < ${tn}; i++) uFront = max(uFront, uMouthUpperPoly[i].x);
      vec2 peak = uMouthLip[0];
      for (int i = 1; i < ${en}; i++) if (uMouthLip[i].y > peak.y) peak = uMouthLip[i];
      bool under = false;
      for (int i = 0; i < ${tn}; i++) {
        vec2 a = uMouthUpperPoly[i], b = uMouthUpperPoly[i == 0 ? 19 : i - 1];
        if ((a.x > mx) != (b.x > mx)) {
          float yc = a.y + (b.y - a.y) * (mx - a.x) / (b.x - a.x);
          if (yc > vModel.y && yc < vModel.y + uGillShape2.w * 1.5) under = true;
        }
      }
      float uBack = uMouthUpperPoly[0].x;
      for (int i = 1; i < ${tn}; i++) uBack = min(uBack, uMouthUpperPoly[i].x);
      if (uMouthOn < 2.5 && (mx > uFront || (mx > peak.x && under) || (uMouthOn > 1.5 && under && mx > uFront - 0.15 * (uFront - uBack)))) discard;
    }
  }
  if (!gl_FrontFacing && (vPart > 7.5 || (vPart < 0.5 && mx > uMouthEdge[0].x - 0.01))) diffuseColor.rgb = vec3(0.75, 0.77, 0.81);
  if (vPart > 8.5 && vPart < 9.5 && gl_FrontFacing && vRim > 0.5) diffuseColor.rgb *= 0.8;
  if (vPart > 7.5 && vPart < 8.5 && gl_FrontFacing) {
    if (vRim > 0.5) diffuseColor.rgb = uMouthUpper2.z > 0.5 ? vec3(0.62, 0.57, 0.57) : diffuseColor.rgb * 0.75;
    else diffuseColor.rgb *= 1.0 - 0.2 * (1.0 - smoothstep(0.0002, 0.0005, abs(mouthLineY(uMouthLip, mx) - vModel.y)));
  }
}
#ifndef FISH_INSTANCED
if (uEye.w > 0.5 && vPart < 0.5) {
  float ed = length(vModel.xy - uEye.xy) / uEye.z;
  diffuseColor.rgb *= 1.0 - 0.28 * exp(-pow((ed - 1.08) / 0.14, 2.0));
}
#endif
`,Tn=`
if (uGillShape2.z > 0.5) {
  float gy = vModel.y, gx = vModel.x;
  if (vPart < 0.5 && abs(vModel.z) > 0.004 && gx > uGillBox.x && gx < uGillBox.y && gy < uGillShape2.x && gy > uGillShape2.y) {
    float ex = gillEdgeX(gy);
    float hx = gillHingeX(gy);
    float inX = gx - ex;
    float inside = min(min(inX, hx - gx), min(uGillShape2.x - gy, gy - uGillShape2.y));
    if (inside <= 0.0 && inX > -0.006 && gx < hx && uGillShape2.z < 1.5) {
      diffuseColor.rgb *= 1.0 - min(0.6, 0.3 * (1.0 + uGill * 2.0)) * (1.0 + inX / 0.006);
    }
  }
  if (vPart > 6.5 && vPart < 7.5) {
    if (vRim > 0.5 && uGillShape2.z > 1.5) {
      vec2 hp = headUv(vModel.xy + vec2(0.005, 0.0));
      vec4 cv = texture2D(uCoverTex, hp);
      diffuseColor.rgb = mix(diffuseColor.rgb, cv.rgb, uHeadOn * cv.a * headIn(hp));
    } else if (vRim > 0.5) diffuseColor.rgb = vec3(0.07, 0.065, 0.07);
    else if (!gl_FrontFacing) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.12, 0.13), 0.75);
  }
}
`,En=new Map,Dn=e=>e.map(([e,t])=>[t/100,e/100]),On={discus_blue:.35,discus_red:.35,discus_turq:.35,discus_pigeon:.35,kakurekumanomi:.35},kn={utsubo:[.2,2.6,.004]},An=.6,jn={cardinal:{edge:Dn([[1.42,-.28],[1.4,-.27],[1.38,-.26],[1.36,-.24],[1.35,-.23],[1.34,-.22],[1.33,-.21],[1.32,-.19],[1.31,-.18],[1.3,-.17],[1.3,-.16],[1.29,-.14],[1.29,-.13],[1.28,-.12],[1.28,-.11],[1.28,-.09],[1.28,-.08],[1.28,-.07],[1.28,-.06],[1.28,-.04],[1.28,-.03],[1.28,-.02],[1.29,-.01],[1.29,0],[1.29,.02],[1.3,.03],[1.3,.04],[1.31,.05],[1.31,.07],[1.32,.08],[1.32,.09],[1.33,.1],[1.33,.12],[1.34,.13],[1.34,.14],[1.35,.15],[1.36,.17],[1.37,.18],[1.38,.19]]),hinge:Dn([[1.63,-.28],[1.63,-.27],[1.63,-.26],[1.63,-.24],[1.63,-.23],[1.56,-.22],[1.55,-.21],[1.54,-.19],[1.53,-.18],[1.52,-.17],[1.51,-.16],[1.51,-.14],[1.5,-.13],[1.5,-.12],[1.5,-.11],[1.49,-.09],[1.49,-.08],[1.49,-.07],[1.49,-.06],[1.48,-.04],[1.48,-.03],[1.48,-.02],[1.48,-.01],[1.48,0],[1.48,.02],[1.48,.03],[1.49,.04],[1.49,.05],[1.49,.07],[1.49,.08],[1.49,.09],[1.5,.1],[1.5,.12],[1.5,.13],[1.51,.14],[1.51,.15],[1.52,.17],[1.52,.18],[1.5,.19]]),top:.0021,bottom:-.003,pivotMax:.0153},neonrainbow:{edge:Dn([[1.95,-.45],[1.9,-.43],[1.87,-.42],[1.84,-.4],[1.83,-.38],[1.81,-.37],[1.8,-.35],[1.79,-.34],[1.78,-.32],[1.77,-.3],[1.77,-.29],[1.76,-.27],[1.76,-.25],[1.76,-.24],[1.75,-.22],[1.74,-.21],[1.74,-.19],[1.73,-.17],[1.73,-.16],[1.73,-.14],[1.72,-.12],[1.71,-.11],[1.71,-.09],[1.7,-.07],[1.7,-.06],[1.7,-.04],[1.69,-.03],[1.69,-.01],[1.7,.01],[1.7,.02],[1.71,.04],[1.72,.06],[1.73,.07],[1.74,.09],[1.75,.1],[1.76,.12],[1.77,.14],[1.78,.15],[1.81,.17]]),hinge:Dn([[2.14,-.45],[2.19,-.43],[2.22,-.42],[2.24,-.4],[2.26,-.38],[2.26,-.37],[2.26,-.35],[2.26,-.34],[2.26,-.32],[2.26,-.3],[2.08,-.29],[2.07,-.27],[2.06,-.25],[2.06,-.24],[2.05,-.22],[2.05,-.21],[2.04,-.19],[2.04,-.17],[2.04,-.16],[2.04,-.14],[2.04,-.12],[2.04,-.11],[2.04,-.09],[2.05,-.07],[2.05,-.06],[2.05,-.04],[2.05,-.03],[2.06,-.01],[2.06,.01],[2.07,.02],[2.07,.04],[2.08,.06],[2.08,.07],[2.09,.09],[2.1,.1],[2.1,.12],[2.11,.14],[2.11,.15],[2.12,.17]]),top:.0019,bottom:-.0047,pivotMax:.0212},swordtail:{edge:Dn([[3.73,-.6],[3.66,-.58],[3.61,-.55],[3.57,-.53],[3.55,-.51],[3.52,-.48],[3.5,-.46],[3.49,-.43],[3.47,-.41],[3.46,-.39],[3.45,-.36],[3.44,-.34],[3.43,-.32],[3.42,-.29],[3.41,-.27],[3.4,-.24],[3.38,-.22],[3.36,-.2],[3.34,-.17],[3.32,-.15],[3.29,-.13],[3.25,-.1],[3.23,-.08],[3.24,-.06],[3.24,-.03],[3.25,-.01],[3.26,.02],[3.27,.04],[3.28,.06],[3.3,.09],[3.31,.11],[3.33,.13],[3.34,.16],[3.35,.18],[3.37,.21],[3.39,.23],[3.43,.25],[3.47,.28],[3.53,.3]]),hinge:Dn([[3.96,-.6],[4.02,-.58],[4.08,-.55],[4.15,-.53],[4.21,-.51],[4.21,-.48],[4.21,-.46],[4.21,-.43],[4.21,-.41],[4.21,-.39],[4.21,-.36],[4.21,-.34],[3.92,-.32],[3.92,-.29],[3.91,-.27],[3.9,-.24],[3.9,-.22],[3.89,-.2],[3.89,-.17],[3.88,-.15],[3.88,-.13],[3.87,-.1],[3.87,-.08],[3.87,-.06],[3.86,-.03],[3.86,-.01],[3.85,.02],[3.85,.04],[3.84,.06],[3.84,.09],[3.83,.11],[3.83,.13],[3.82,.16],[3.82,.18],[3.81,.21],[3.8,.23],[3.8,.25],[3.75,.28],[3.71,.3]]),top:.0032,bottom:-.0062,pivotMax:.0396},platy:{edge:Dn([[1.76,-.37],[1.73,-.35],[1.71,-.33],[1.69,-.3],[1.68,-.28],[1.66,-.26],[1.65,-.24],[1.63,-.22],[1.62,-.2],[1.61,-.17],[1.6,-.15],[1.58,-.13],[1.57,-.11],[1.56,-.09],[1.55,-.06],[1.55,-.04],[1.54,-.02],[1.54,0],[1.53,.02],[1.53,.05],[1.53,.07],[1.54,.09],[1.54,.11],[1.54,.13],[1.55,.15],[1.55,.18],[1.56,.2],[1.56,.22],[1.57,.24],[1.57,.26],[1.58,.29],[1.59,.31],[1.61,.33],[1.62,.35],[1.64,.37],[1.66,.39],[1.69,.42],[1.72,.44],[1.76,.46]]),hinge:Dn([[1.97,-.37],[1.97,-.35],[1.97,-.33],[1.92,-.3],[1.9,-.28],[1.88,-.26],[1.87,-.24],[1.87,-.22],[1.86,-.2],[1.86,-.17],[1.85,-.15],[1.85,-.13],[1.84,-.11],[1.83,-.09],[1.83,-.06],[1.82,-.04],[1.82,-.02],[1.81,0],[1.81,.02],[1.8,.05],[1.8,.07],[1.8,.09],[1.79,.11],[1.78,.13],[1.78,.15],[1.78,.18],[1.78,.2],[1.78,.22],[1.78,.24],[1.78,.26],[1.78,.29],[1.78,.31],[1.78,.33],[1.79,.35],[1.79,.37],[1.79,.39],[1.79,.42],[1.8,.44],[1.8,.46]]),top:.0048,bottom:-.0039,pivotMax:.0185}};function Mn(e,t){if(t<=e[0][0])return e[0][1];for(let n=0;n+1<e.length;n++){let[r,i]=e[n],[a,o]=e[n+1];if(t<=a)return i+(o-i)*(t-r)/Math.max(a-r,1e-9)}return e[e.length-1][1]}var Nn={x0:832,z0:451.5,k:2720},Pn={cardinal:{file:`cardinal`,box:[0,321,394,321]},neonrainbow:{file:`neonrainbow`,box:[0,326,414,308]},swordtail:{file:`swordtail`,box:[0,361,384,270]},platy:{file:`platy`,box:[0,275,420,391]}},Fn=null;function In(){return Fn||(Fn=new w(new Uint8Array([0,0,0,0]),1,1),Fn.needsUpdate=!0),Fn}function Ln(e,t){let n=(e??[[0,0]]).map(([e,t])=>new V(e,t));for(;n.length<t;)n.push(n[n.length-1].clone());return n.slice(0,t)}function Rn(e,t){let n=(e??[[0,0]]).map(([e,t])=>new V(e,t));for(;n.length<t;)n.push(n[n.length-1].clone());return n.slice(0,t)}var Y=e=>e.map(([e,t])=>[e/100,t/100]),zn={cardinal:{joint:[.0185,-.0015],close:0,lowerLip:Y([[1.89,-.12],[1.9,-.1],[1.92,-.08],[1.94,-.05],[1.96,-.03],[1.99,-.03]]),under:Y([[1.84,-.21],[1.88,-.18],[1.91,-.15],[1.94,-.12],[1.97,-.09],[1.99,-.05],[2,-.05]]),jawEdge:Y([[1.89,-.11],[1.9,-.09],[1.92,-.07],[1.94,-.04],[1.96,-.02],[1.99,-.02]]),upper:Y([[1.95,.06],[1.94,.04],[1.93,.01],[1.92,-.01],[1.91,-.03],[1.9,-.05],[1.89,-.07],[1.87,-.09],[1.86,-.11],[1.87,-.13],[1.89,-.11],[1.91,-.09],[1.92,-.08],[1.94,-.06],[1.95,-.04],[1.98,-.03],[1.99,-.02],[1.99,0],[1.99,.03],[1.97,.05]]),upperPivot:[.0195,6e-4],upperClose:0,upperOpen:.044,photoClose:0},neonrainbow:{joint:[.0255,-.001],close:0,lowerLip:Y([[2.58,-.07],[2.61,-.05],[2.64,-.02],[2.68,-.01],[2.71,.01],[2.75,0]]),under:Y([[2.48,-.24],[2.53,-.2],[2.58,-.17],[2.63,-.13],[2.67,-.09],[2.71,-.04],[2.75,0]]),jawEdge:Y([[2.58,-.06],[2.61,-.03],[2.64,-.01],[2.68,.01],[2.71,.02],[2.75,.01]]),upper:Y([[2.74,.06],[2.73,.08],[2.71,.09],[2.69,.1],[2.68,.07],[2.66,.05],[2.65,.04],[2.63,.02],[2.62,-0],[2.61,-.02],[2.59,-.04],[2.58,-.06],[2.59,-.06],[2.61,-.05],[2.63,-.03],[2.65,-.01],[2.67,-0],[2.69,.01],[2.71,.03],[2.73,.04]]),upperPivot:[.0269,.001],upperClose:0,upperOpen:.044,photoClose:0},swordtail:{joint:[.0463,-.0016],close:0,lowerLip:Y([[4.63,-.16],[4.7,-.08],[4.77,-.01],[4.85,.05],[4.92,.09],[4.99,.12]]),under:Y([[4.53,-.35],[4.62,-.29],[4.71,-.22],[4.8,-.15],[4.88,-.07],[4.94,.02],[4.99,.12]]),jawEdge:Y([[4.63,-.14],[4.7,-.05],[4.77,.02],[4.85,.07],[4.92,.12],[4.99,.15]]),upper:Y([[4.94,.19],[4.92,.22],[4.88,.24],[4.85,.24],[4.82,.22],[4.81,.18],[4.8,.14],[4.78,.11],[4.76,.07],[4.75,.03],[4.74,-0],[4.74,-.04],[4.76,-.06],[4.78,-.04],[4.81,-0],[4.83,.03],[4.85,.06],[4.88,.09],[4.9,.12],[4.93,.15]]),upperPivot:[.0483,.0023],upperClose:0,upperOpen:.131,photoClose:0},platy:{joint:[.0231,3e-4],close:0,lowerLip:Y([[2.31,.03],[2.34,.06],[2.37,.1],[2.4,.13],[2.43,.17],[2.46,.21]]),under:Y([[2.22,-.2],[2.32,-.13],[2.4,-.05],[2.45,.05],[2.46,.17],[2.47,.13],[2.5,.16]]),jawEdge:Y([[2.31,.04],[2.34,.08],[2.37,.11],[2.4,.15],[2.43,.18],[2.46,.22]]),upper:Y([[2.44,.2],[2.45,.22],[2.44,.25],[2.42,.26],[2.4,.27],[2.37,.28],[2.35,.27],[2.35,.25],[2.35,.22],[2.34,.19],[2.33,.17],[2.33,.14],[2.33,.11],[2.34,.09],[2.36,.07],[2.37,.09],[2.38,.11],[2.4,.13],[2.41,.16],[2.42,.18]]),upperPivot:[.0235,.0028],upperClose:0,upperOpen:.087,photoClose:0}};function Bn(e,t){if(t<=e[0][0])return e[0][1];for(let n=0;n+1<e.length;n++){let[r,i]=e[n],[a,o]=e[n+1];if(t<=a)return i+(o-i)*(t-r)/Math.max(a-r,1e-9)}return e[e.length-1][1]}function Vn(e){let t=e.upper.map(e=>e[0]);return[Math.min(e.jawEdge[0][0],...t),Math.max(e.lowerLip[e.lowerLip.length-1][0]+.002,...t)]}function Hn(e,t,n){let r=!1,i=1/0;for(let a=0,o=e.length-1;a<e.length;o=a++){let[s,c]=e[a],[l,u]=e[o];c>n!=u>n&&t<(l-s)*(n-c)/(u-c)+s&&(r=!r);let d=l-s,f=u-c,p=z.clamp(((t-s)*d+(n-c)*f)/Math.max(d*d+f*f,1e-12),0,1);i=Math.min(i,Math.hypot(t-s-d*p,n-c-f*p))}return r?i:-i}function Un(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`_fin`);if(t.close>0||!r||!i)return;let a=Gn(t),o=t.lowerLip.reduce((e,t)=>t[1]>e[1]?t:e)[0],s=.015*n,c=(e,n)=>t.upper.some((r,i)=>{let a=t.upper[(i+t.upper.length-1)%t.upper.length];if(r[0]>e==a[0]>e)return!1;let o=r[1]+(a[1]-r[1])*(e-r[0])/(a[0]-r[0]);return o>n&&o<n+s});for(let e=0;e<r.count;e++){if(X(i,e)!==0)continue;let n=r.getX(e),s=r.getY(e),l=Bn(t.lowerLip,n);s<=l||Hn(t.upper,n,s)>0||n<=a&&(n<=o||!c(n,s))||r.setY(e,l-6e-4+.03*(s-l))}r.needsUpdate=!0}function Wn(e,t){let n=e.lowerLip[e.lowerLip.length-1][0];return Bn(e.lowerLip,t)+(e.close>0&&t>n?.004:0)}function Gn(e){return Math.max(...e.upper.map(e=>e[0]))}function Kn(e,t){let n=e.getIndex(),r=e.getAttribute(`position`),i=e.getAttribute(`_fin`);if(!n||!r||!i)return;let a=Object.keys(e.attributes),o=a.map(t=>e.getAttribute(t)),s=[],c=0;for(let e of o)s.push(c),c+=e.itemSize;let l=s[a.indexOf(`position`)],u=e=>{let t=[];return o.forEach(n=>{for(let r=0;r<n.itemSize;r++)t.push(Xn(n,e,r))}),t},d=Math.min(t.lowerLip[0][0],t.joint[0]-.008),f=Math.max(...t.under.map(e=>e[0]))+.015,p=e=>e[l+1]-Wn(t,e[l]),m=[],h=[],g=new Map,_=(e,t)=>{let n=`${t},${e[l].toFixed(6)},${e[l+1].toFixed(6)},${e[l+2].toFixed(6)}`,i=g.get(n);if(i!==void 0)return i;let a=r.count+m.length;return m.push(e.slice()),h.push(t),g.set(n,a),a},v=[],y=[];for(let e=0;e<n.count;e+=3){let t=[n.getX(e),n.getX(e+1),n.getX(e+2)],r=t.map(u),a=r.map(e=>e[l]),o=r.map(p);if(t.some(e=>X(i,e)!==0)||Math.max(...a)<d||Math.min(...a)>f||o.every(e=>e>=0)||o.every(e=>e<0))v.push(...t);else for(let e of[1,-1]){let n=[],i=[];for(let t=0;t<3;t++){let a=r[t],s=r[(t+1)%3],c=o[t],l=o[(t+1)%3];if(c>=0==e>0&&(n.push(a),i.push(!0)),c>=0!=l>=0){let e=c/(c-l);n.push(a.map((t,n)=>t+(s[n]-t)*e)),i.push(!1)}}if(n.length<3)continue;let a=n.map((n,a)=>i[a]?t[r.indexOf(n)]:_(n,e));for(let e=1;e+1<a.length;e++)y.push(a[0],a[e],a[e+1])}}if(!y.length)return;let b=r.count+m.length;o.forEach((t,n)=>{let i=new Float32Array(b*t.itemSize);for(let e=0;e<r.count;e++)for(let n=0;n<t.itemSize;n++)i[e*t.itemSize+n]=Xn(t,e,n);m.forEach((e,a)=>{for(let o=0;o<t.itemSize;o++)i[(r.count+a)*t.itemSize+o]=e[s[n]+o]}),e.setAttribute(a[n],new P(i,t.itemSize))});let x=new Uint32Array(v.length+y.length);x.set(v),x.set(y,v.length),e.setIndex(new P(x,1)),e.computeBoundingSphere();let S=new Int8Array(b);S.set(h,r.count),e.userData.lipSide=S}function qn(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`_fin`);if(!r||!i)return;let a=e.userData.lipSide,o=.015*n,s=Gn(t)-o,c=Bn(t.lowerLip,s)+o;for(let e=0;e<r.count;e++){if(X(i,e)!==0)continue;let n=r.getX(e),l=r.getY(e);if((a?.[e]||(l-Wn(t,n)>=0?1:-1))<0||n<=s||l>=c)continue;let u=n-s,d=l-c,f=Math.hypot(u,d);f<=o||r.setXY(e,s+u*o/f,c+d*o/f)}r.needsUpdate=!0,e.computeBoundingSphere()}function Jn(e,t){let n=e.getAttribute(`_fin`),r=e.getAttribute(`position`);if(!n||!r)return;let i=new Float32Array(r.count*2);if(t){let a=Math.max(...t.under.map(e=>e[0])),o=Math.min(.008,.5*(a-t.joint[0]));for(let s=0;s<r.count;s++){if(X(n,s)!==0)continue;let c=r.getX(s),l=r.getY(s);if(c>a+.015)continue;let u=Wn(t,c),d=e.userData.lipSide?.[s]??0;if(d>0)continue;let f;if(d<0||l<=u){if(f=1-z.smoothstep(Bn(t.under,c)-l,0,o),t.close===0){let e=a-t.joint[0];f=Math.max(f,z.smoothstep(c,a-.6*e,a-.3*e))}}else continue;i[s*2]=f*z.smoothstep(c,t.joint[0]-o,t.joint[0])}}e.setAttribute(`jaw`,new P(i,2))}function Yn(e){let t=e.getAttribute(`_fin`),n=e.getAttribute(`_piv`),r=e.getAttribute(`position`);if(!t||!n||!r)return null;let i=[];for(let e=0;e<r.count;e++)X(t,e)===6&&i.push(e);if(!i.length||i.some(e=>n.getX(e)!==0||n.getY(e)!==0||n.getZ(e)!==0))return null;let a=null;for(let e of[1,-1]){let t=i.filter(t=>Math.sign(r.getZ(t))===e);if(!t.length)continue;let o=new R;for(let e of t)o.add(new R(r.getX(e),r.getY(e),r.getZ(e)));o.divideScalar(t.length);for(let e of t)n.setXYZ(e,o.x,-o.z,o.y);if(!a){let e=0;for(let n of t)e=Math.max(e,Math.hypot(r.getX(n)-o.x,r.getY(n)-o.y));a=new R(o.x,o.y,e)}}return n.needsUpdate=!0,a}var Xn=(e,t,n)=>n===0?e.getX(t):n===1?e.getY(t):n===2?e.getZ(t):e.getW(t);function Zn(e,t){let n=e.getIndex(),r=e.getAttribute(`position`),i=e.getAttribute(`_fin`);if(!n||!r||!e.getAttribute(`normal`)||!i)return;let a=Object.keys(e.attributes),o=a.map(t=>e.getAttribute(t)),s=[],c=0;for(let e of o)s.push(c),c+=e.itemSize;let l=e=>s[a.indexOf(e)],u=l(`position`),d=l(`normal`),f=l(`_fin`),p=e=>{let t=[];return o.forEach(n=>{for(let r=0;r<n.itemSize;r++)t.push(Xn(n,e,r))}),t},m=t.limits.map(e=>t=>e(t[u],t[u+1])),h=(e,t)=>{let n=[];for(let r=0;r<e.length;r++){let i=e[r],a=e[(r+1)%e.length],o=t(i),s=t(a);if(o>=0&&n.push(i),o>=0!=s>=0){let e=o/(o-s);n.push(i.map((t,n)=>t+(a[n]-t)*e))}}return n},g=(e,t)=>e.map((e,n)=>(e+t[n])/2),_=e=>{let n=t.subdiv;if(!n)return[e];let[r,i,a,o]=n.box,s=e.map(e=>e[u]),c=e.map(e=>e[u+1]);if(Math.max(...s)<r||Math.min(...s)>i||Math.max(...c)<a||Math.min(...c)>o)return[e];let l=[e];for(let e=0;e<n.n;e++)l=l.flatMap(([e,t,n])=>{let r=g(e,t),i=g(t,n),a=g(n,e);return[[e,r,a],[r,t,i],[a,i,n],[r,i,a]]});return l},v=t.lift,y=t.thick,b=[],x=new Map,S=[],C=e=>{let t=`${e[u].toFixed(6)},${e[u+1].toFixed(6)},${e[u+2].toFixed(6)}`,n=x.get(t);if(n!==void 0)return n;let i=r.count+b.length;return b.push(e),x.set(t,i),i};for(let e=0;e<n.count;e+=3){let r=[n.getX(e),n.getX(e+1),n.getX(e+2)];if(r.some(e=>X(i,e)!==0))continue;let a=r.map(p),o=a.reduce((e,t)=>e+t[d+2],0)/3;if(!(t.sidesOnly&&Math.abs(o)<.3))for(let e of _(a)){for(let t of m)e=h(e,t);if(e.length<3)continue;let n=e.map(e=>{let n=e.slice(),r=new R(n[d],n[d+1],n[d+2]).normalize();return n[u]+=r.x*v,n[u+1]+=r.y*v,n[u+2]+=r.z*v,n[d]=r.x,n[d+1]=r.y,n[d+2]=r.z,n[f]=t.part,n[f+1]=t.weight(n[u],n[u+1]),n[f+2]=0,C(n)});for(let e=1;e+1<n.length;e++)S.push(n[0],n[e],n[e+1])}}if(!S.length)return;let w=new Map,T=(e,t)=>e<t?`${e}_${t}`:`${t}_${e}`;for(let e=0;e<S.length;e+=3)for(let t=0;t<3;t++){let n=T(S[e+t],S[e+(t+1)%3]);w.set(n,(w.get(n)??0)+1)}let E=e=>b[e-r.count],D=[0,0,0];for(let e of b)for(let t=0;t<3;t++)D[t]+=e[u+t]/b.length;let O=S.length;for(let e=0;e<O;e+=3)for(let n=0;n<3;n++){let i=S[e+n],a=S[e+(n+1)%3];if(w.get(T(i,a))!==1||!t.rim(E(i)[u],E(i)[u+1])||!t.rim(E(a)[u],E(a)[u+1]))continue;let o=(e,t)=>{let n=E(e).slice(),i=new R(n[d],n[d+1],n[d+2]);n[u]-=i.x*t,n[u+1]-=i.y*t,n[u+2]-=i.z*t;let a=new R(n[u]-D[0],n[u+1]-D[1],0).normalize();return n[d]=a.x,n[d+1]=a.y,n[d+2]=0,n[f+2]=1,r.count+b.push(n)-1},[s,c,l,p]=[o(i,0),o(a,0),o(i,y),o(a,y)];S.push(s,c,p,s,p,l)}let k=r.count+b.length;o.forEach((t,n)=>{let i=new Float32Array(k*t.itemSize);for(let e=0;e<r.count;e++)for(let n=0;n<t.itemSize;n++)i[e*t.itemSize+n]=Xn(t,e,n);b.forEach((e,a)=>{for(let o=0;o<t.itemSize;o++)i[(r.count+a)*t.itemSize+o]=e[s[n]+o]}),e.setAttribute(a[n],new P(i,t.itemSize))});let A=new Uint32Array(n.count+S.length);for(let e=0;e<n.count;e++)A[e]=n.getX(e);A.set(S,n.count),e.setIndex(new P(A,1)),e.computeBoundingSphere()}function Qn(e,t,n){let r=e=>Mn(t.edge,e),i=e=>Mn(t.hinge,e);Zn(e,{limits:[(e,t)=>e-r(t),(e,t)=>i(t)-e,(e,n)=>t.top-n,(e,n)=>n-t.bottom],part:7,lift:.002*n,thick:.004*n,sidesOnly:!0,weight:(e,r)=>Math.max(0,Math.min(i(r),t.pivotMax)-e)*z.smoothstep(t.top-r,0,.02*n),rim:(e,r)=>Math.min(i(r),t.pivotMax)-e>.006*n&&t.top-r>.004*n,subdiv:{box:[Math.min(...t.edge.map(e=>e[1])),Math.max(...t.hinge.map(e=>e[1])),t.bottom,t.top],n:2}})}function $n(e,t,n){let r=t.lowerLip,i=Math.max(...t.under.map(e=>e[0])),a=t.lowerLip[0][0],o=e=>.003*(1-z.smoothstep(e,a,a+.025));Zn(e,{limits:[(e,t)=>Bn(r,e)+o(e)-t,(e,n)=>n-Bn(t.under,e),e=>e-t.joint[0],e=>i-e],part:8,lift:.0015*n,thick:.003*n,sidesOnly:!1,weight:()=>1,rim:(e,n)=>Bn(r,e)+o(e)-n<.0015&&e>t.joint[0]+.004})}function er(e,t,n){Zn(e,{limits:t.close>0?[(e,n)=>Hn(t.upper,e,n)]:[(e,n)=>Hn(t.upper,e,n),(e,n)=>n-Wn(t,e)],part:9,lift:(t.close>0?.0025:.001)*n,thick:(t.close>0?.003:.0012)*n,sidesOnly:!1,weight:()=>1,rim:(e,n)=>Math.hypot(e-t.upperPivot[0],n-t.upperPivot[1])>.004,subdiv:{box:[Math.min(...t.upper.map(e=>e[0])),Math.max(...t.upper.map(e=>e[0])),Math.min(...t.upper.map(e=>e[1])),Math.max(...t.upper.map(e=>e[1]))],n:t.close>0?3:2}})}var X=(e,t)=>Math.round(e.getX(t)),tr=(e,t)=>e.getZ(t)<-.5;function nr(e,t){let n=new Float32Array(e.count*t);for(let r=0;r<e.count;r++)for(let i=0;i<Math.min(t,e.itemSize);i++)n[r*t+i]=e.getComponent(r,i);return new P(n,t)}function rr(e,t){let n=e.getAttribute(`_fin`),r=e.getAttribute(`uv`);if(!n||!r)return;let i=0;for(let e=0;e<r.count;e++)X(n,e)===0&&!tr(n,e)&&(i=Math.max(i,r.getY(e)));let a=i+4/t,o=i-1/t;for(let e=0;e<r.count;e++){let t=X(n,e);t!==0&&t!==6&&t!==7&&r.getY(e)<a&&r.setY(e,a),t===0&&r.getY(e)>o&&!tr(n,e)&&r.setY(e,o)}r.needsUpdate=!0}function ir(e){let t=e.getAttribute(`_fin`),n=e.getAttribute(`position`),r=e.getIndex();if(!t||!n||!r)return null;let i=1/0,a=-1/0;for(let e=0;e<n.count;e++)X(t,e)===0&&(i=Math.min(i,n.getX(e)),a=Math.max(a,n.getX(e)));let o=new Float32Array(100).fill(-1/0),s=new Float32Array(100).fill(1/0),c=e=>z.clamp(Math.floor((e-i)/(a-i)*100),0,99);for(let e=0;e<n.count;e++){if(X(t,e)!==0)continue;let r=c(n.getX(e));o[r]=Math.max(o[r],n.getY(e)),s[r]=Math.min(s[r],n.getY(e))}for(let e of[o,s]){let t=[...e.keys()].filter(t=>Number.isFinite(e[t]));if(t.length)for(let n=0;n<100;n++){if(Number.isFinite(e[n]))continue;let r=t.filter(e=>e<n).pop(),i=t.find(e=>e>n);e[n]=r===void 0?e[i]:i===void 0?e[r]:e[r]+(e[i]-e[r])*(n-r)/(i-r)}}let l=(e,t)=>{let n=c(e),r=t?1/0:-1/0;for(let e=Math.max(0,n-1);e<=Math.min(99,n+1);e++)t&&Number.isFinite(o[e])&&(r=Math.min(r,o[e])),!t&&Number.isFinite(s[e])&&(r=Math.max(r,s[e]));return r},u=-1/0,d=1/0;for(let e=0;e<100;e++)Number.isFinite(o[e])&&(u=Math.max(u,o[e])),Number.isFinite(s[e])&&(d=Math.min(d,s[e]));let f=(u+d)/2,p=new Int32Array(n.count).map((e,t)=>t),m=e=>p[e]===e?e:p[e]=m(p[e]);for(let e=0;e<r.count;e+=3){let n=r.getX(e);X(t,n)!==0&&(p[m(r.getX(e+1))]=m(n),p[m(r.getX(e+2))]=m(n))}let h=new Map;for(let e=0;e<n.count;e++){let n=X(t,e);if(n!==1&&n!==2)continue;let r=m(e);h.has(r)||h.set(r,[]),h.get(r).push(e)}return{x0:i,x1:a,bodyAt:l,bodyMid:f,plates:[...h.values()]}}var ar=new Set([`kawahagi`,`umazurahagi`].filter(()=>!0));function or(e){let t=e.getAttribute(`_fin`),n=e.getAttribute(`position`),r=ir(e);if(!t||!r)return;let i=null,a=-1/0;for(let e of r.plates){let t=1/0,o=-1/0;for(let r of e)t=Math.min(t,n.getY(r)),o=Math.max(o,n.getX(r));t>r.bodyMid&&o>a&&(a=o,i=e)}if(i){for(let e of i)t.setY(e,-1);t.needsUpdate=!0}}var sr=new Set([`gamingchinanago`]),cr=new Set([`jinmengyo`,`tatsunootoshigo`,`hakofugu`,`pandacory`,`sterbai`,`fueyakko`,`otocinclus`,`kamatsuka`,`shimadojou`,`tsunodashi`,`bristlenose`,`sayori`,`akaei`,`chibidai`]),lr=new Set([`discus_blue`,`discus_red`,`discus_turq`,`plush_turq`,`plush_blue`,`discus_pigeon`,`angelfish`,`tsubameuo`,`fueyakko`,`tatejima`,`kiirohagi`,`togecho`,`tsunodashi`]),ur=.012;function dr(e){let t=e.getAttribute(`_fin`),n=e.getAttribute(`position`);if(!t||!n)return null;let r=1/0,i=-1/0,a=1/0,o=-1/0;for(let e=0;e<n.count;e++)X(t,e)===0&&(r=Math.min(r,n.getX(e)),i=Math.max(i,n.getX(e)),a=Math.min(a,n.getY(e)),o=Math.max(o,n.getY(e)));if(!(i>r))return null;let s=(r+i)/2,c=(a+o)/2,l=Array(720).fill(null);for(let e=0;e<n.count;e++){if(X(t,e)!==0)continue;let r=n.getX(e),i=n.getY(e),a=Math.floor((Math.atan2(i-c,r-s)+Math.PI)/(2*Math.PI)*720)%720,o=Math.hypot(r-s,i-c);(!l[a]||l[a][2]<o)&&(l[a]=[r,i,o])}let u=l.filter(e=>!!e);return u.length<3?null:(e,t)=>{let n=!1,r=1/0;for(let i=0,a=u.length-1;i<u.length;a=i++){let[o,s]=u[a],[c,l]=u[i];l>t!=s>t&&e<(o-c)*(t-l)/(s-l)+c&&(n=!n);let d=c-o,f=l-s,p=z.clamp(((e-o)*d+(t-s)*f)/(d*d+f*f||1),0,1);r=Math.min(r,Math.hypot(e-o-p*d,t-s-p*f))}return n?-r:r}}function fr(e,t,n){let r=e.getIndex(),i=e.getAttribute(`_fin`),a=e.getAttribute(`position`);if(!r||!i||!a)return;let o=e=>{let t=X(i,e);return t===1||t===2},s=5e-4*n,c=new Float32Array(a.count);for(let e=0;e<a.count;e++)o(e)&&(c[e]=t(a.getX(e),a.getY(e)));let l=e=>Math.abs(c[e])<s?0:Math.sign(c[e]),u=Object.keys(e.attributes),d=u.map(t=>e.getAttribute(t)),f=a.count,p=d.map(()=>[]),m=new Map,h=(e,n)=>{let r=e<n?`${e}_${n}`:`${n}_${e}`,i=m.get(r);if(i!==void 0)return i;let o=a.getX(e),s=a.getY(e),l=a.getX(n),u=a.getY(n),h=0,g=1,_=Math.sign(c[e]);for(let e=0;e<24;e++){let e=(h+g)/2;Math.sign(t(o+(l-o)*e,s+(u-s)*e))===_?h=e:g=e}let v=(h+g)/2;return i=f+m.size,m.set(r,i),d.forEach((t,r)=>{for(let i=0;i<t.itemSize;i++){let a=t.getComponent(e,i);p[r].push(a+(t.getComponent(n,i)-a)*v)}}),i},g=e.groups.length?e.groups.map(e=>({...e})):[{start:0,count:r.count,materialIndex:0}],_=[],v=[];for(let e of g){let t=_.length;for(let t=e.start;t<e.start+e.count;t+=3){let e=[r.getX(t),r.getX(t+1),r.getX(t+2)],n=e.map(l);if(!e.every(o)||!n.includes(1)||!n.includes(-1)){_.push(e[0],e[1],e[2]);continue}let i=[],a=[];for(let t=0;t<3;t++){let r=e[t],o=e[(t+1)%3];n[t]===0&&a.push(i.length),i.push(r),n[t]*n[(t+1)%3]<0&&(a.push(i.length),i.push(h(r,o)))}if(a.length!==2){_.push(e[0],e[1],e[2]);continue}let[s,c]=a;for(let[e,t]of[[s,c],[c,s+i.length]]){let n=[];for(let r=e;r<=t;r++)n.push(i[r%i.length]);for(let e=1;e+1<n.length;e++)_.push(n[0],n[e],n[e+1])}}v.push({start:t,count:_.length-t,materialIndex:e.materialIndex})}if(!m.size)return;let y=f+m.size;u.forEach((t,n)=>{let r=d[n],i=new Float32Array(y*r.itemSize);for(let e=0;e<f;e++)for(let t=0;t<r.itemSize;t++)i[e*r.itemSize+t]=r.getComponent(e,t);i.set(p[n],f*r.itemSize),e.setAttribute(t,new P(i,r.itemSize))}),e.setIndex(new P(y>65535?new Uint32Array(_):new Uint16Array(_),1));let b=e.groups.length>0;if(e.clearGroups(),b)for(let t of v)e.addGroup(t.start,t.count,t.materialIndex);e.computeBoundingSphere()}function pr(e){let t=e.getAttribute(`_fin`),n=e.getAttribute(`flutter`);if(t&&n){for(let e=0;e<n.count;e++)X(t,e)!==3&&n.setX(e,0);n.needsUpdate=!0}}function mr(e,t=-1){let n=e.getAttribute(`_fin`),r=e.getAttribute(`position`);if(!n||!r)return;let i=e.getAttribute(`_flutter`);if(i){let t=new Float32Array(r.count);for(let e=0;e<r.count;e++)X(n,e)!==0&&(t[e]=i.getX(e)*.01+1e-4);e.setAttribute(`flutter`,i),e.setAttribute(`finH`,new P(t,1));return}let a=new Float32Array(r.count*3),o=new Float32Array(r.count);for(let e=0;e<r.count;e++)X(n,e)===4&&(a[e*3]=n.getY(e));let s=ir(e);if(s){let{x0:i,bodyAt:c,bodyMid:l,plates:u}=s,d=t>=0?dr(e):null,f=u.map(e=>e.reduce((e,t)=>e+r.getX(t),0)/e.length),p=f.map(e=>f.filter(t=>t>e).length);u.forEach((e,u)=>{let f=1/0,m=-1/0,h=1/0,g=-1/0;for(let t of e)f=Math.min(f,r.getY(t)),m=Math.max(m,r.getY(t)),h=Math.min(h,r.getX(t)),g=Math.max(g,r.getX(t));let _=f>l,v=m<l;!_&&!v&&(h+g)/2>i+.15*(s.x1-i)&&(_=e.reduce((e,t)=>e+r.getY(t),0)/e.length>l,v=!_);let y=e.map(e=>{let n=r.getX(e),a=r.getY(e);if(d&&(_||v))return Math.max(0,d(n,a)-t);let o=_?a-c(n,!0):v?c(n,!1)-a:i-n;return Number.isFinite(o)?Math.max(0,o):0}),b=Math.max(...y);if(b<=0||e.some(e=>n.getY(e)<-.5))return;let x=_||v?(p[u]+1)*.618034%1:-1;e.forEach((e,t)=>{a[e*3]=y[t]/b,a[e*3+1]=g>h?(g-r.getX(e))/(g-h):0,a[e*3+2]=x,(_||v)&&(o[e]=_?y[t]:-y[t])})})}e.setAttribute(`flutter`,new P(a,3)),e.setAttribute(`finH`,new P(o,1))}function hr(e,t,n,r,i){let a=e.getAttribute(`position`),o=e.getAttribute(`normal`),s=e.getAttribute(`_fin`);if(!a||!o||!s)return;let c=-1/0;for(let e=0;e<a.count;e++)X(s,e)===0&&(c=Math.max(c,t*a.getX(e)));let l=e=>c-t*a.getX(e),u=e=>Math.round(e/n*2e3),d=new Map;for(let e=0;e<a.count;e++){if(X(s,e)!==0)continue;let t=l(e);if(t>2*n)continue;let r=u(t);d.set(r,Math.max(d.get(r)??0,Math.abs(a.getZ(e))))}let f=[...d.keys()].sort((e,t)=>e-t),p=u(n),m=f.filter(e=>e<=p).pop(),h=f.find(e=>e>=p);if(m===void 0||h===void 0)return;let g=m===h?d.get(m):d.get(m)+(d.get(h)-d.get(m))*(p-m)/(h-m);if(!(g<=0)){for(let e=0;e<a.count;e++){if(X(s,e)!==0)continue;let t=l(e);if(t>=n)continue;let c=d.get(u(t))??0;if(c<=0)continue;let f=r?Math.max(1,i(t,g)/c):Math.min(1,i(t,g)/c);if(f===1)continue;a.setZ(e,a.getZ(e)*f);let p=new R(o.getX(e),o.getY(e),o.getZ(e)/f).normalize();o.setXYZ(e,p.x,p.y,p.z)}a.needsUpdate=!0,o.needsUpdate=!0}}function gr(e,t){let n=.04*t;hr(e,1,n,!0,(e,t)=>t*Math.sqrt(e/n))}function _r(e,t){let n=.09*t;hr(e,-1,n,!1,(e,t)=>t*(.1+.9*z.smoothstep(e,0,n)))}function vr(e,t){let n=ir(e),r=e.getAttribute(`position`);if(!n||!r)return;let i=n.x0+.01*t;for(let e of n.plates){let a=1/0,o=-1/0;for(let t of e)a=Math.min(a,r.getX(t)),o=Math.max(o,r.getX(t));if(!(a>=n.x0-.01*t||o>=i)){for(let n of e)r.getX(n)>o-.002*t&&r.setX(n,r.getX(n)+i-o);r.needsUpdate=!0}}}function yr(e,t,n,r,i){let a=new Uint8Array(t*n),o=new Uint8Array(t*n),s=+!!i;for(let o=0;o<n;o++)for(let n=0;n<t;n++){let c=!i&&(n<r||n>=t-r)?0:1-s;for(let i=Math.max(0,n-r);i<=Math.min(t-1,n+r)&&c!==s;i++)e[o*t+i]===s&&(c=s);a[o*t+n]=c}for(let e=0;e<n;e++)for(let c=0;c<t;c++){let l=!i&&(e<r||e>=n-r)?0:1-s;for(let i=Math.max(0,e-r);i<=Math.min(n-1,e+r)&&l!==s;i++)a[i*t+c]===s&&(l=s);o[e*t+c]=l}return o}function br(e,t,n,r,i,a,o,s=0,c=!1,l=!1){let{u0:u,u1:d,v0:f,v1:p}=n;if(l&&c)return;let m=d-u+1,h=p-f+1;if(m<4||h<4)return;let g=(e,n)=>((f+n)*t+u+e)*4,_=new Uint8Array(m*h);for(let t=0;t<h;t++)for(let n=0;n<m;n++)_[t*m+n]=+(e[g(n,t)+3]>=128);let v=Math.hypot(i.x,i.y),y=z.clamp(Math.round(.004*o*v),2,6),b=yr(yr(_,m,h,y,!0),m,h,y,!1),x=new Uint8Array(m*h),S=[],C=e=>{x[e]||b[e]||_[e]||(x[e]=1,S.push(e))};for(let e=0;e<m;e++)C(e),C((h-1)*m+e);for(let e=0;e<h;e++)C(e*m),C(e*m+m-1);for(;S.length;){let e=S.pop(),t=e%m,n=(e-t)/m;t>0&&C(e-1),t<m-1&&C(e+1),n>0&&C(e-m),n<h-1&&C(e+m)}let w=new Float64Array((m+1)*(h+1)*4);for(let t=0;t<h;t++)for(let n=0;n<m;n++){let r=((t+1)*(m+1)+n+1)*4,i=((t+1)*(m+1)+n)*4,a=(t*(m+1)+n+1)*4,o=(t*(m+1)+n)*4,s=g(n,t),c=_[t*m+n];for(let t=0;t<4;t++)w[r+t]=(t<3?e[s+t]*c:c)+w[i+t]+w[a+t]-w[o+t]}let T=(e,t,n,r)=>{let i=Math.max(0,e-n),a=Math.min(m,e+n+1),o=Math.max(0,t-n),s=Math.min(h,t+n+1),c=(e,t)=>w[(t*(m+1)+e)*4+r];return c(a,s)-c(i,s)-c(a,o)+c(i,o)};for(let t=0;t<h;t++)for(let n=0;n<m;n++){let r=t*m+n;if(_[r]||!b[r]&&x[r])continue;let i=y+2,a=T(n,t,i,3);for(;a<1&&i<64;)a=T(n,t,i*=2,3);if(a<1)continue;let o=g(n,t);for(let r=0;r<3;r++)e[o+r]=T(n,t,i,r)/a*.88;e[o+3]=255,_[r]=1}if(c)return;let{x0:E,bodyAt:D}=a,O=E+.01*o,k=D(O,!0),A=D(O,!1);if(!Number.isFinite(k)||!Number.isFinite(A))return;let ee=.015*o,j=new R,M=i.x>0?1:-1;for(let t=0;t<h;t++){j.set(u+m/2,f+t,1).applyMatrix3(r);let n=j.y;if(n>k+ee||n<A-ee)continue;let i=n>k||n<A,a=i?E:O,s=(i?.012:.03)*o,c=-1,l=-1/0;for(let n=0;n<m;n++){let i=M>0?n:m-1-n;if(j.set(u+i,f+t,1).applyMatrix3(r),j.x>a)break;if(_[t*m+i]){let e=i-3*M;c=e>=0&&e<m&&_[t*m+e]?e:i,l=j.x;continue}if(c<0||j.x<E-.03*o||a-l>s)continue;let d=g(i,t),p=g(c,t);e[d]=e[p],e[d+1]=e[p+1],e[d+2]=e[p+2],e[d+3]=255,_[t*m+i]=1}}let te=.004*o,N=new Float64Array(h);for(let t=0;t<m;t++){j.set(u+t,f+h/2,1).applyMatrix3(r);let n=j.x;if(!(n<E)){for(let e=0;e<h;e++)N[e]=j.set(u+t,f+e,1).applyMatrix3(r).y;for(let r of[!0,!1]){let i=D(n,r);if(!Number.isFinite(i))continue;let a=-1;for(let e=0;e<h;e++)!_[e*m+t]||(r?N[e]<=i:N[e]>=i)||(a<0||(r?N[e]<N[a]:N[e]>N[a]))&&(a=e);if(a<0||Math.abs(N[a]-i)>.015*o)continue;let s=r===N[Math.min(h-1,a+1)]>N[a]?1:-1,c=z.clamp(a+3*s,0,h-1),l=g(t,_[c*m+t]?c:a),u=r?i-te:i+te;for(let n=0;n<h;n++){if(_[n*m+t])continue;let i=N[n];if(r?i>=N[a]||i<u:i<=N[a]||i>u)continue;let o=g(t,n);e[o]=e[l],e[o+1]=e[l+1],e[o+2]=e[l+2],e[o+3]=255}}}}if(s>0){let t=D(E+.005*o,!0),n=D(E+.005*o,!1);for(let i=0;i<h;i++)for(let a=0;a<m;a++){let o=g(a,i);if(e[o+3]===0)continue;j.set(u+a,f+i,1).applyMatrix3(r);let c=s*Math.max(0,E-j.x);(j.y-t>c||n-j.y>c)&&(e[o+3]=0)}}}function xr(e,t,n,r,i=0,a=!1,o=!1){let s=e.getAttribute(`_fin`),c=e.getAttribute(`uv`),l=e.getAttribute(`position`),u=e.getIndex(),d=t.image;if(!s||!c||!l||!u||!d?.width)return t;let f=d.width,p=d.height,m=document.createElement(`canvas`);m.width=f,m.height=p;let h=m.getContext(`2d`,{willReadFrequently:!0});if(!h)return t;h.drawImage(d,0,0);let g=h.getImageData(0,0,f,p),_=g.data,v=ir(e);if(!v)return t;let{x0:y,x1:b,bodyAt:x,bodyMid:S,plates:C}=v,w=.006*n,T=.01*n;for(let e of C){let t=0,s=0,u=0,d=0,m=0,h=0,g=0,C=0,E=0,D=0,O=0,k=1/0,A=1/0,ee=-1/0,j=1/0,M=-1/0,N=1/0,P=-1/0;for(let n of e){let e=l.getX(n),r=l.getY(n),i=c.getX(n)*f,a=c.getY(n)*p;t+=e,s+=r,u+=e*e,d+=e*r,m+=r*r,h+=i,g+=e*i,C+=r*i,E+=a,D+=e*a,O+=r*a,k=Math.min(k,e),A=Math.min(A,r),ee=Math.max(ee,r),j=Math.min(j,i),M=Math.max(M,i),N=Math.min(N,a),P=Math.max(P,a)}let ne=new te().set(u,d,t,d,m,s,t,s,e.length);if(Math.abs(ne.determinant())<1e-12)continue;ne.invert();let F=new R(g,C,h).applyMatrix3(ne),I=new R(D,O,E).applyMatrix3(ne),re=new te().set(F.x,F.y,F.z,I.x,I.y,I.z,0,0,1);if(Math.abs(re.determinant())<1e-12)continue;re.invert();let L=new R,B=Math.max(Math.ceil(N),Math.ceil(r*p)),V=Math.min(Math.floor(P),p-1);if(k<y-.01*n){br(_,f,{u0:Math.max(0,Math.ceil(j)),u1:Math.min(f-1,Math.floor(M)),v0:B,v1:V},re,F,v,n,i,a,o);continue}let H=A>S;if(!(!H&&ee>S))for(let e=Math.max(0,Math.ceil(j));e<=Math.min(f-1,Math.floor(M));e++){let t=-1;if(H)for(let n=V;n>=B&&t<0;n--)_[(n*f+e)*4+3]>=128&&(t=n);else for(let n=B;n<=V&&t<0;n++)_[(n*f+e)*4+3]>=128&&(t=n);if(t<0||(L.set(e,t,1).applyMatrix3(re),L.x<y||L.x>b))continue;let n=H?x(L.x,!0)-w:x(L.x,!1)+w;if(!Number.isFinite(n)||(H?L.y-n:n-L.y)>w+T)continue;let r=Math.round(I.x*L.x+I.y*n+I.z),i=(z.clamp(H?t-3:t+3,B,V)*f+e)*4,a=_[i],o=_[i+1],s=_[i+2],c=H?t+1:Math.max(r,B),l=H?Math.min(r,V):t-1;for(let t=c;t<=l;t++){let n=(t*f+e)*4;_[n]=a,_[n+1]=o,_[n+2]=s,_[n+3]=255}}}h.putImageData(g,0,0);let E=new re(m);return E.colorSpace=t.colorSpace,E.flipY=t.flipY,E.wrapS=t.wrapS,E.wrapT=t.wrapT,E.anisotropy=t.anisotropy,t.dispose(),E}async function Sr(e=`/fish/`,t={}){let n=new Oe,r=Object.entries(Ht).filter(([e])=>(!t.only||t.only.includes(e))&&!t.skip?.includes(e)),i=t.lo===!1?null:`_lo`;await Promise.all(r.map(async([r,a])=>{await kr(n,e,r,a,i),t.fixed!==!1&&await kr(n,e,r,a,Dr,r+Dr+`_fixed`,!0,!0)}))}var Cr=(e,t)=>typeof e==`string`?e+t:e(t),wr=new Set([`aji`,`katakuchi`,`suzuki`]),Tr={taiyaki:.45};[...wr];function Er(){return{...Ht}}var Dr=`_lo3`,Or=new Set([`seabass`]);async function kr(e,t,n,r,a=`_lo`,o=n,s=!1,c=!1){try{let l=c?null:Ar(await e.loadAsync(Cr(t,`${r}.glb`)));if(!c&&!l)return;let u=a===null?null:await e.loadAsync(Cr(t,`${r}${a}.glb`)).then(Ar,()=>null);if((s||c)&&!u)return;let d=c?u:l,f=c?null:u,p={hi:jr(d.geometry),lo:f?jr(f.geometry):0},m=d.userData.swim;sr.has(n)&&(m.gaming=!0);let h=wr.has(r)&&Cr(t,`${r}.glb`).includes(`/v2/`)?n+`@v2`:n,g=c&&!Or.has(h)?En.get(n)?.map??null:null,_=g??d.material.map;if(!_)return;let v=_.image?.height??640,y=0,b=d.geometry.getAttribute(`_fin`),x=d.geometry.getAttribute(`uv`);if(b&&x)for(let e=0;e<x.count;e++)X(b,e)===0&&!tr(b,e)&&(y=Math.max(y,x.getY(e)));let S=!!m.crafted,C=g??(S?_:xr(d.geometry,_,m.length,y+4/v,Ut[h]??0,!!m.tailJoin,!!m.finSmooth)),w=c||cr.has(h)?null:m.mouth??zn[h]??null;for(let e of f?[d.geometry,f.geometry]:[d.geometry]){S||(rr(e,v),c&&e===d.geometry||m.humanHead||gr(e,m.length),_r(e,m.length),vr(e,m.length));let t=lr.has(h)?ur*m.length:-1;if(t>=0){let n=dr(e);n&&fr(e,(e,r)=>n(e,r)-t,m.length)}ar.has(h.replace(/@v2$/,``))&&or(e),mr(e,t)}c&&pr(d.geometry);let T=c?null:m.gill??jn[h]??null;if(T&&!S&&(Qn(d.geometry,T,m.length),f&&Qn(f.geometry,T,m.length)),S)for(let e of f?[d.geometry,f.geometry]:[d.geometry]){let t=e.getAttribute(`_jaw`);t?e.setAttribute(`jaw`,t):Jn(e,null);let n=e.getAttribute(`_puv`);n&&e.setAttribute(`pectUV`,n.itemSize===4?n:nr(n,4))}if(w&&!S&&(w.close===0&&(m.snoutKeep||Un(d.geometry,w,m.length),f&&!m.snoutKeep&&Un(f.geometry,w,m.length),Kn(d.geometry,w),f&&Kn(f.geometry,w)),m.jawSingle||$n(d.geometry,w,m.length),w.close>0&&er(d.geometry,w,m.length),f&&(m.jawSingle||$n(f.geometry,w,m.length),w.close>0&&er(f.geometry,w,m.length)),m.mouthTipKeep&&w.close===0))for(let e of f?[d.geometry,f.geometry]:[d.geometry])qn(e,w,m.length);S||(Jn(d.geometry,w),f&&Jn(f.geometry,w));let E=c||Wt.has(h)||!!m.rigid;m.rigid&&(m.rigidBend=Tr[n]??0);let D=E?null:Yn(d.geometry);D&&f&&Yn(f.geometry),C.anisotropy=4,C.wrapS=C.wrapT=de;let O=null,k=Pn[h];if(k){let e=new I,n=async n=>{let r=await e.loadAsync(Cr(t,n));return r.colorSpace=i,r.flipY=!1,r.anisotropy=4,r.needsUpdate=!0,r};O=await Promise.all([n(`${k.file}_head.webp`),n(`${k.file}_cover.webp`)]).then(([e,t])=>({head:e,cover:t}),()=>null)}if(m.blindSide){let e=await new I().loadAsync(Cr(t,`${k?.file??Ht[h]??h}_blind.webp`)).then(e=>(e.colorSpace=i,e.flipY=!1,e.anisotropy=4,e.needsUpdate=!0,e),()=>void 0);e&&(O={...O??{head:In(),cover:In(),headless:!0},blind:e})}let[A,ee,j]=m.photo??[Nn.x0,Nn.z0,Nn.k],M={x0:A,z0:ee,k:j,box:k?.box??[0,0,1,1]},te=Kt[h]??0;if(te)for(let e of f?[d.geometry,f.geometry]:[d.geometry])Zt(e,1,te);if(!S)for(let e of f?[d.geometry,f.geometry]:[d.geometry]){qt(e),Zt(e,4,e===d.geometry&&!c?2:1);let t=Yt[h];t&&Xt(e,t,m.length),Jt(e)}let N=Gt[h]??1.1,P=Cr(t,`${r}.glb`),ne=m.rigid&&!c?await Ot(n,d.geometry,e=>P.slice(0,P.lastIndexOf(`/`)+1)+e):null;En.set(o,{hi:d.geometry,lo:f?.geometry??null,map:C,swim:m,gill:T,mouth:w,eye:D,photos:O,headMap:M,still:E,foldMax:N,fileTris:p,tailFlutter:c,bite:ne})}catch{}}function Ar(e){let t=null;return e.scene.traverse(e=>{!t&&e.isMesh&&(t=e)}),t}var jr=e=>e?(e.index?e.index.count:e.attributes.position.count)/3:0;function Mr(e){let t=En.get(e);if(!t)return null;let n=t.map.image;return{hi:jr(t.hi),lo:jr(t.lo),file:t.fileTris,texture:`${n?.width??`?`}×${n?.height??`?`}`,swim:t.swim}}new U,new U;function Nr(e,t,n,i){let a=new r,o=new h,s=n/t.swim.length;o.scale.setScalar(s),o.rotation.y=-Math.PI/2,o.position.z=s*(.47*t.swim.length-t.swim.snout),a.add(o);let c={anchor:o,swim:new M(0,1,0,0),neck:new M(0,.23,.43,0),flut:new M(0,0,0,0),head:1,power:0,shade:0},l=i.get(e,t);l.add(c);let u=t.swim.env??[.02,-.08,.16],d=u[0]+u[1]+u[2];return{root:a,shadows:[l.shadow],dispose(){l.remove(c)},detail(e){},shade(e){c.shade=e},swim(e,n,r=0){let i=t.swim.rigid?t.swim.rigidBend??0:1;c.swim.set(e/(Math.PI*2),i*n/(t.swim.amp*d),i*z.clamp(r,-4,4)*s,0)},lieOnFloor(e){},lookAtViewer(e){},finMove(e,t,n,r,i=0,a=0,o=0){},mouth(e){},mouthMax:0,gill(e){},flutter(e,t,n=0,r=0){c.flut.set(e,t,n,r)},flex(e,n,r,i,a,o=0){let l=t.swim.rigid?t.swim.rigidBend??0:1;c.neck.set(l*e,n,r,l*z.clamp(i,-6,6)*s),c.head=a,c.power=o}}}var Pr=[{w:4,e:[0,0,.8,0,.15,0]},{w:3,e:[0,0,.6,0,.85,0]},{w:1.5,e:[0,0,.9,.3,0,0]},{w:1.2,e:[0,0,0,0,.95,.45]},{w:.8,e:[.1,0,0,0,1,.1]},{w:.5,e:[0,0,0,.25,.8,.9]},{w:.5,e:[.35,0,0,0,1,0]},{w:.3,e:[0,.35,0,0,0,.65]}],Fr=[[.85,0,0],[.25,0,.55],[.18,.8,0],[.45,0,.3],[.55,.5,0],[0,.1,0]],Ir=()=>{let e=Math.random()*Pr.reduce((e,t)=>e+t.w,0);for(let t=0;t<Pr.length;t++)if((e-=Pr[t].w)<0)return t;return 0};function Lr(e){let t=[0,0,0,0,0,0],n=[0,0,0],r=Math.random(),i=100*Math.random(),a=-1,o=0,s=!1,c=0,l=0,u=1,d=0,f=0,p=1,m=-1e9,h=[0,0,0],g={over:null,drive:null,asked(e){m=e},update(_,v){let y=e.uExpr.value,b=e.uExpr2.value;if(g.over){let e=g.over;y.set(e[0]??0,e[1]??0,e[2]??0,e[3]??0),b.set(e[4]??0,e[5]??0,i,b.w);return}let x=a<0?0:z.clamp(_-a,0,.1);a=_;let S=g.drive;if(S?(S.talk&&!s&&(l=_),s=S.talk,u=S.loud??.85,c=_+1):c===0||_<c-20?(s=!1,c=_+.5+2.5*Math.random()):_>=c&&(s=!s,s?(Math.random()<.7&&(o=Ir()),u=.65+.35*Math.random(),c=_+1.5+3.5*Math.random(),l=_):c=_+.6+2.4*Math.random()),s){if(_>=l){if(Math.random()<.14)h[0]=.05,h[1]=.1,h[2]=0,l=_+.15+.3*Math.random(),d=0;else{let e=Fr[Math.floor(Math.random()*Fr.length)],t=u*(.7+.45*Math.random());h[0]=Math.min(1,e[0]*t),h[1]=e[1],h[2]=e[2],l=_+.1+.16*Math.random(),d=+(e[0]>.5&&Math.random()<.3)}}}else h[0]=h[1]=h[2]=0,d=0;let C=1-Math.exp(-x/.05);for(let e=0;e<3;e++)n[e]+=(h[e]-n[e])*C;let w=S?S.mood:Pr[o].e,T=1-Math.exp(-x/.3);for(let e=0;e<6;e++)t[e]+=(w[e]-t[e])*T;let E=_-m<1.5?z.clamp(v,0,1):.35*(.5-.5*Math.cos(2*Math.PI*(_/1.6+r))),D=s?.15:1,O=Math.min(1,t[0]+n[0]+D*.35*E),k=Math.min(1,Math.max(t[1],n[1])+D*.5*E*(1-n[0])),A=Math.min(1,t[2]+.6*n[2]),ee=Math.min(1,t[4]+.35*d);(_>f+.2||_<f-10)&&(p>1?(p--,f=_+.12):(p=Math.random()<.2?2:1,f=_+2+4*Math.random()));let j=_>=f&&!S?.stare?Math.sin(Math.PI*(_-f)/.2):0;y.set(O,k,A,Math.max(t[3],j)),b.set(ee,t[5]*(1-.6*n[2]),i,b.w)}};return g}function Rr(t,n,i,a){let o=a??En.get(t);if(!o)return null;if(i)return Nr(t,o,n,i);let{material:s,uniforms:c}=hn(o),l=new r,u=new e,d=n/o.swim.length,f=o.mouth?kn[t]:void 0,p=Math.random()*97,m=0,h=()=>{if(!o.mouth){c.uMouth.value=0;return}if(!f){c.uMouth.value=m;return}let e=o.mouth.close+.35,t=An*e,n=Math.max(0,(m-t)/(e-t))*e,r=c.uTime.value/f[1]+p,i=.8+.2*(.5+.5*Math.sin(Math.floor(r)*2.39+p)),a=f[0]*i*(.5-.5*Math.cos(2*Math.PI*r));c.uMouth.value=Math.max(n,a),c.uBreathe.value.x=f[2]*i*(.5-.5*Math.cos(2*Math.PI*r-.9))},g=o.swim.humanHead?Lr(c):null;u.scale.setScalar(d),u.rotation.y=-Math.PI/2,u.position.z=d*(.47*o.swim.length-o.swim.snout);let _={...c,uShade:{value:0},uShadeColor:{value:new B(397332)}},v=vn(o.map,_),y=[],b=o.bite?c:null,x={n:0},S=e=>{let t=new Ce(e,s);b&&(t.onBeforeRender=(e,n,r)=>{jt(b,t,r)});let n=new Ce(e,v);return n.renderOrder=3,n.visible=!1,n.userData.surfShadow=!0,t.add(n),y.push(n),t};u.addLevel(S(o.hi),0);let C=2.5+n*8;o.lo&&u.addLevel(S(o.lo),C,.1);let w=Vt(u,n,C);l.add(u);let T=o.swim.env??[.02,-.08,.16],E=T[0]+T[1]+T[2],D=0,O=Math.random();return{root:l,shadows:y,canBite:!!b,bite(e,t,n,r){return b?Mt(b,x,new R(e,t,n),r):0},setBites(e){b&&Nt(b,x,e)},frame:{snout:o.swim.snout,length:o.swim.length},clearBites(){b&&(x.n=0,b.uTaiBiteN.value=0)},detail(e){w(e)},uniforms:c,skin(e){let t=e?En.get(e):o;return t?(s.map=t.map,c.uHeadTex.value=t.photos?.head??In(),c.uCoverTex.value=t.photos?.cover??In(),c.uGaming.value.x=+!!t.swim.gaming,!0):!1},shade(e){_.uShade.value=e;for(let t of y)t.visible=e>.005},swim(e,t,n=0,r=performance.now()/1e3){let i=e/(Math.PI*2),a=z.clamp(1-(t-.04)/.06,0,1);O+=Math.max(0,i-D)*.8,D=i,c.uTime.value=r,c.uGaming.value.y=r,f&&h(),g?.update(r,m);let s=o.swim.rigid?o.swim.rigidBend??0:1;c.uSwim.value.set(i,s*t/(o.swim.amp*E),s*z.clamp(n,-4,4)*d,o.still?0:.03+a*.08),o.still?c.uFin.value.set(0,0,1,0):c.uFin.value.set(O,a*.3,.15+a*.6,a*.5)},lieOnFloor(e){c.uFloor.value=e},lookAtViewer(e){c.uLookAt.value=e},air(e){c.uAir.value=e},finMove(e,t,n,r,i=0,a=0,s=0){o.still||(c.uFinMove.value.set(e,t,n,r),c.uFinMove2.value.set(i,a,s,o.foldMax))},finGain(e,t,n,r){c.uFinGain.value.set(e,t,n,r)},mouth(e){m=e,g?.asked(c.uTime.value),h()},mouthMax:o.mouth?o.mouth.close+.35:+!!g,voice(e){g&&(g.drive=e)},eyeGlow(e,t,n){c.uEyeGlow.value.setRGB(e,t,n)},expression(e){g&&(g.over=e),g?.update(c.uTime.value,m)},gill(e){c.uGill.value=o.gill?e*(On[t]??1):0},flutter(e,t,n=0,r=0){(!o.still||o.tailFlutter)&&c.uFlut.value.set(e,t,n,r)},flex(e,t,n,r,i,a=0){let s=o.swim.rigid?o.swim.rigidBend??0:1;c.uNeck.value.set(s*e,t,n,s*z.clamp(r,-6,6)*d),c.uHead.value=i,c.uPower.value=a}}}var zr=[{name:`カージナルテトラ`,id:`cardinal`,en:`Cardinal Tetra`,lengthCm:[3,5],bodyHeight:.22,cruise:.06,burst:.5,glide:.2,hoverPitch:0,finFlutter:.008,finFlag:.03,finMove:1},{name:`ソードテール`,id:`swordtail`,en:`Red swordtail`,lengthCm:[8,12],bodyHeight:.27,cruise:.5,burst:2.5,glide:.3,hoverPitch:0,finFlutter:.008,finFlag:.035,finMove:1},{name:`ネオンドワーフレインボー`,id:`neonrainbow`,en:`Neon dwarf rainbowfish`,lengthCm:[5,6],bodyHeight:.35,cruise:.5,burst:2.5,glide:.3,hoverPitch:0,finFlutter:.008,finFlag:.035,finMove:1},{name:`プラティ`,id:`platy`,en:`Southern platyfish`,lengthCm:[4,6],bodyHeight:.35,cruise:.35,burst:2,glide:.4,hoverPitch:0,finFlutter:.008,finFlag:.035,finMove:1}],Br=[],Vr=(e,t)=>e.name,Hr=.35,Ur=.8,Wr={neckFlex:.65,neckAt:.4,bodyBend:1.5,tailLock:0,tailOffset:0,recoil:.2,flutter:1,flag:1,finMove:1,finWhim:.55,gill:1,mouth:1,burst:1,airAmp:.35,airFreq:.5,airGill:1.5,airMouth:1.5},Gr={maxPixels:37e5,maxRatio:1.5,msaa:4,bloom:!0,motionBlur:!0,dof:!0,dofTaps:64,shaftSteps:20,shaftDiv:2,shadowMap:2048,particles:1,meshRes:1,mirrorEvery:2,fishDetail:!0,shafts:!0,liveShade:!0,fishShadows:!0,blurFar:!1,softFins:!0},Kr={tFfDepth:{value:null},uFfRes:{value:new V(1,1)},uFfNear:{value:.02},uFfFar:{value:20},uFfFocus:{value:1},uFfAperture:{value:0},uFfMaxR:{value:0}};function qr(e,t){Object.assign(e.uniforms,Kr),e.fragmentShader=`uniform sampler2D tFfDepth;
uniform vec2 uFfRes;
uniform float uFfNear, uFfFar, uFfFocus, uFfAperture, uFfMaxR;
float ffVis = 1.0;
float ffZ(float d) { return uFfNear * uFfFar / (uFfFar - d * (uFfFar - uFfNear)); }
`+e.fragmentShader.replace(`void main() {`,`void main() {
  vec2 ffUv = gl_FragCoord.xy / uFfRes;
  float ffZf = ffZ(gl_FragCoord.z);
  if (ffZf > ffZ(texture2D(tFfDepth, ffUv).x) + ${t}) discard;
  {
    float R = uFfMaxR * uFfRes.y;
    if (R > 0.5) {
      float rf = abs(ffZf - uFfFocus) / ffZf * uFfAperture * uFfRes.y;
      float cover = 0.0;
      const int FN = 16;
      for (int i = 1; i < FN; i++) {
        float fi = float(i);
        float rr = sqrt((fi - 0.5) / float(FN)) * R;
        vec2 uv = ffUv + vec2(cos(fi * 2.39996323), sin(fi * 2.39996323)) * rr / uFfRes;
        float z = ffZ(texture2D(tFfDepth, uv).x);
        float r = min(R, abs(z - uFfFocus) / z * uFfAperture * uFfRes.y);
        if (z < ffZf - 0.01 && r > rf + 1.5) cover += smoothstep(rr - 1.0, rr + 1.0, r);
      }
      ffVis = 1.0 - clamp(cover / float(FN - 1) * 1.5, 0.0, 1.0);
    }
  }`).replace(/\}\s*$/,`  gl_FragColor.a *= ffVis;
}
`)}var Jr={uFhAbsorb:{value:new R},uFhScatter:{value:new R},uFhBoxMin:{value:new R},uFhBoxMax:{value:new R},tFhShaft:{value:null},uFhShaftTexel:{value:new V},uFhShaftBlur:{value:0},uFhShaft:{value:new R},uFhRes:{value:new V(1,1)},tFhDepth:{value:null},uFhNear:{value:.02},uFhFar:{value:20}};function Yr(e){[`physical`,`lambert`,`phong`,`toon`].includes(e.shaderID)&&(Object.assign(e.uniforms,Jr),e.fragmentShader=`uniform vec3 uFhAbsorb, uFhScatter, uFhBoxMin, uFhBoxMax, uFhShaft;
uniform sampler2D tFhShaft, tFhDepth;
uniform vec2 uFhShaftTexel, uFhRes;
uniform float uFhShaftBlur, uFhNear, uFhFar;
`+e.fragmentShader.replace(/\}\s*$/,`  {
    vec3 fhRd = transpose(mat3(viewMatrix)) * (-vViewPosition);
    float fhT = length(fhRd);
    fhRd /= fhT;
    vec3 fhInv = 1.0 / fhRd;
    vec3 fhT0 = (uFhBoxMin - cameraPosition) * fhInv, fhT1 = (uFhBoxMax - cameraPosition) * fhInv;
    vec3 fhMn = min(fhT0, fhT1), fhMx = max(fhT0, fhT1);
    float fhIn = max(max(fhMn.x, fhMn.y), max(fhMn.z, 0.0));
    float fhOut = min(min(fhMx.x, fhMx.y), min(fhMx.z, fhT));
    vec3 fhTr = exp(-uFhAbsorb * max(0.0, fhOut - fhIn));
    gl_FragColor.rgb = gl_FragColor.rgb * fhTr + uFhScatter * (1.0 - fhTr.b);
    vec2 fhUv = gl_FragCoord.xy / uFhRes;
    vec2 fhO = uFhShaftTexel * uFhShaftBlur;
    float fhS = texture2D(tFhShaft, fhUv).r * 0.4
      + (texture2D(tFhShaft, fhUv + vec2(fhO.x, fhO.y)).r + texture2D(tFhShaft, fhUv + vec2(-fhO.x, fhO.y)).r
       + texture2D(tFhShaft, fhUv + vec2(fhO.x, -fhO.y)).r + texture2D(tFhShaft, fhUv + vec2(-fhO.x, -fhO.y)).r) * 0.15;
    float fhD = texture2D(tFhDepth, fhUv).x;
    float fhZ = uFhNear * uFhFar / (uFhFar - fhD * (uFhFar - uFhNear));
    float fhTs = fhD >= 0.9999 ? 30.0 : fhZ * fhT / max(1e-4, vViewPosition.z);
    float fhLs = max(0.0, min(min(fhMx.x, fhMx.y), min(fhMx.z, fhTs)) - fhIn);
    float fhL = max(0.0, fhOut - fhIn);
    gl_FragColor.rgb += uFhShaft * fhS * (fhLs > 1e-4 ? clamp(fhL / fhLs, 0.0, 1.0) : 0.0);
  }
}
`))}var Xr={before:new Set,after:new Set},Zr={on:typeof location>`u`||new URLSearchParams(location.search).get(`shmerge`)!==`0`},Z={k:{value:.95},kPect:{value:.75},root:{value:.3},rootTail:{value:.8},cut:{value:.03},near:.18,far:.14,blur:[.01,.0125],force:null,lowToo:!1,singlePass:typeof location>`u`||new URLSearchParams(location.search).get(`sfpass`)!==`2`,parts:[1,2,3,4,5],post:!1},Qr=new WeakMap,$r=new Set,ei=new WeakMap,ti=()=>Z.parts.map(e=>`abs(vPart - ${e.toFixed(1)}) < 0.5`).join(` || `),ni=`vPart = part;
vSfW = flutter.x;
vSfTail = abs(part - 1.0) < 0.5 && flutter.z < -0.5 ? 1.0 : 0.0;`,ri=`varying float vSfW;
varying float vSfTail;
`,ii={uSfK:Z.k,uSfKPect:Z.kPect,uSfCut:Z.cut,uSfRoot:Z.root,uSfRootTail:Z.rootTail},ai=`float sfK = abs(vPart - 4.0) < 0.5 ? uSfKPect : uSfK;
float sfA = mix(1.0, sfK, smoothstep(0.0, mix(uSfRoot, uSfRootTail, vSfTail), vSfW)) * clamp(diffuseColor.a, 0.0, 1.0);
`,oi={value:.97},si=new WeakMap;function ci(e){let t=si.get(e);if(t===void 0){let n=e.getAttribute(`_fin`);if(t=!1,n){for(let e=0;e<n.count;e++)if(Math.floor(n.getX(e)+.5)===12){t=!0;break}}si.set(e,t)}return t}function li(e){let t=ei.get(e);if(t)return t;let n=e.getAttribute(`_fin`),r=e.getIndex();if(!n||!r)return e;let i=new Set(Z.parts),a=e=>Math.floor(n.getX(e)+.5),o=[];for(let e=0;e<r.count;e+=3){let t=r.getX(e),n=r.getX(e+1),s=r.getX(e+2);(i.has(a(t))||i.has(a(n))||i.has(a(s)))&&o.push(t,n,s)}t=new le;for(let[n,r]of Object.entries(e.attributes))t.setAttribute(n,r);return t.setIndex(o),t.boundingSphere=e.boundingSphere,t.boundingBox=e.boundingBox,ei.set(e,t),t}function ui(e){let t=e.material;return!e.isMesh||Array.isArray(e.material)||!t||e.userData.softFin||e.isInstancedMesh||!(t.isMeshStandardMaterial||t.isMeshLambertMaterial)||t.defines&&`TAI_BITE`in t.defines||!e.geometry.getAttribute(`_fin`)||!e.geometry.getAttribute(`flutter`)?!1:t.alphaTest>0&&!t.customProgramCacheKey().includes(`shadow`)}function di(e,t=!0){if(!Gr.softFins&&!Z.lowToo||Z.force===!1)return[];let n=ti(),r=[],i=e=>{if(e.userData.noSoftFins)return;let t=e;ui(t)&&!t.children.some(e=>e.userData.softFin)&&r.push(t);for(let t of e.children)i(t)};i(e);let a=new Set;for(let e of r){let r=e.material,i=Qr.get(r);if(!i){let a=e.parent&&e.parent.isLOD?e.parent:null;i={on:{value:+!!t},fins:[],body:e,main:{value:1},pw:{value:0},post:null,slack:{value:.004},lod:a};let o=i.on,s=i.main,c=i.pw,l=i.slack,u=r.onBeforeCompile,d=r.customProgramCacheKey.bind(r),f=ci(e.geometry)?{uSfKPect:oi}:{},p=e=>{let t=r.clone();t.clippingPlanes=r.clippingPlanes,t.transparent=!0,t.depthWrite=e,t.alphaTest=0,t.forceSinglePass=Z.singlePass;let i={value:+!!e};return t.onBeforeCompile=(t,a)=>{u.call(r,t,a),Object.assign(t.uniforms,ii,{uSfMain:s,uSfDense:i},f),t.vertexShader=ri+t.vertexShader.replace(`vPart = part;`,ni);let o=`sfA < 0.5 || uSfMain < 0.999`,c=`sfA >= 0.5 && uSfMain > 0.999`,l=Zr.on?`(uSfDense > 0.5 ? (${o}) : (${c}))`:e?o:c;t.fragmentShader=`uniform float uSfK, uSfKPect, uSfCut, uSfRoot, uSfRootTail, uSfMain${Zr.on?`, uSfDense`:``};\nvarying float vSfW;
varying float vSfTail;
`+t.fragmentShader.replace(`void main() {`,`void main() {\n  if (!(${n})) discard;`).replace(`#include <opaque_fragment>`,`${ai}if (sfA < uSfCut || ${l}) discard;\ndiffuseColor.a = sfA * uSfMain;\n#include <opaque_fragment>`)},t.customProgramCacheKey=()=>d()+(Zr.on?`-softfin`:e?`-softfin-dense`:`-softfin`),t.userData.softFinMat=t,t},m=p(!0),h=p(!1);if(Z.post){let t=r.clone();t.clippingPlanes=r.clippingPlanes,t.transparent=!0,t.depthWrite=!1,t.alphaTest=0,t.forceSinglePass=Z.singlePass,t.onBeforeCompile=(e,t)=>{u.call(r,e,t),Object.assign(e.uniforms,ii,{uSfPost:c,uSfSlack:l},f),e.vertexShader=ri+e.vertexShader.replace(`vPart = part;`,ni),e.fragmentShader=`uniform float uSfK, uSfKPect, uSfCut, uSfRoot, uSfRootTail, uSfPost, uSfSlack;
`+ri+e.fragmentShader.replace(`void main() {`,`void main() {\n  if (!(${n})) discard;`).replace(`#include <opaque_fragment>`,`${ai}if (sfA < uSfCut) discard;\ndiffuseColor.a = sfA * uSfPost;\n#include <opaque_fragment>`),qr(e,`uSfSlack`),Yr(e)},t.customProgramCacheKey=()=>d()+`-softfin-post`;let o=new Ce(li(e.geometry),t);o.frustumCulled=e.frustumCulled,o.renderOrder=e.renderOrder+2,o.userData.softFin=!0;let s=e.onBeforeRender;o.onBeforeRender=function(...e){t.map!==r.map&&(t.map=r.map),s.apply(this,e)},o.layers.set(1),o.visible=!1,a?(o.position.copy(e.position),o.quaternion.copy(e.quaternion),o.scale.copy(e.scale),a.add(o)):e.add(o),i.post=o}r.onBeforeCompile=(e,t)=>{u.call(r,e,t),e.uniforms.uSfOn=o,e.fragmentShader=`uniform float uSfOn;
`+e.fragmentShader.replace(`void main() {`,`void main() {\n  if (uSfOn > 0.5 && (${n})) discard;`)},r.customProgramCacheKey=()=>d()+`-nofins`,r.needsUpdate=!0,r.userData.softFinClone=[m,h],Qr.set(r,i),$r.add(i)}let o=r,s=e.onBeforeRender;for(let t of r.userData.softFinClone){let n=new Ce(li(e.geometry),t);n.frustumCulled=e.frustumCulled,n.renderOrder=e.renderOrder+(t.depthWrite?1:2),n.userData.softFin=!0,n.onBeforeRender=function(...e){let n=t;n.map!==o.map&&(n.map=o.map),s.apply(this,e)},n.layers.mask=e.layers.mask,n.visible=i.on.value>.5,e.add(n),i.fins.push(n)}a.add(i)}return[...a]}function fi(e){let t=e.on.value>.5,n=t&&e.post?e.pw.value:0;e.main.value=1-n;for(let r of e.fins)r.visible=t&&n<1;e.post&&(e.post.visible=n>0&&!e.batched)}var pi=[];Xr.before.add(()=>{for(let e of $r)if(!(e.on.value<.5)){e.on.value=0;for(let t of e.fins)t.visible=!1;pi.push(e)}}),Xr.after.add(()=>{for(let e of pi)e.on.value=1,fi(e);pi.length=0}),new A,new R;function mi(e,t,n){let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)}var Q=z.lerp;function hi(){return{ph:0,amp:.85,rest:.06,reach:0,dvAmp:.6,dvLag:.3,cup:.7,duty:.5,pause:0,sweep:.22,sweepLag:.5,spread:.85,area:.5,spanLag:1,flow:0,upOff:0,lowOff:0,jet:0,flut:.004,ripple:.17,roll:0}}new E,new E,new R,new R,new R,new R,new R;var gi=hi();function _i(e,t,n,r,i){e.forEach((e,a)=>{Object.assign(e,gi),e.amp=.85-.15*t,e.dvAmp=.6-.3*t,e.dvLag=.3*(1-mi(t,.3,.9)),e.cup=.7-.3*t,e.pause=.25*mi(t,.6,1),e.flow=.35*Math.max(0,n),e.sweep=.22+.1*t,e.spread=.85-.15*t,e.roll=i[a]*(1-mi(t,.2,.5));let o=r.spread;e.spread=Q(e.spread,1,o),e.reach+=.3*o,e.roll+=.35*o;let s=r.brake;e.reach+=1.35*s,e.amp=Q(e.amp,.25,s),e.spread=Q(e.spread,1,s),e.area=Q(e.area,0,s),e.lowOff+=.45*s,e.dvLag=Q(e.dvLag,-.3,s),e.sweep=Q(e.sweep,.05,s),e.roll=Q(e.roll,.8,s);let c=r.back;e.reach+=.9*c,e.amp=Q(e.amp,.7,c),e.duty=Q(e.duty,.38,c),e.dvLag=Q(e.dvLag,-.45,c),e.dvAmp=Q(e.dvAmp,.85,c),e.spread=Q(e.spread,1,c),e.area=Q(e.area,.25,c),e.sweep=Q(e.sweep,.1,c),e.roll=Q(e.roll,.6,c)});let a=Math.abs(r.turn);if(a>0){let t=r.turn>0?e[0]:e[1],n=r.turn>0?e[1]:e[0];t.amp=Q(t.amp,1.15,a),t.reach+=.35*a,t.dvAmp=Q(t.dvAmp,.3,a),t.lowOff-=.1*a,t.ripple=Q(t.ripple,.2,a),t.roll=Q(t.roll,.3,a),n.amp=Q(n.amp,.45,a),n.reach+=.75*a,n.upOff+=.45*a,n.lowOff+=.05*a,n.spread=Q(n.spread,1,a),n.cup=Q(n.cup,.2,a),n.ripple=Q(n.ripple,.22,a),n.roll=Q(n.roll,.95,a)}let o=r.fold;if(o>0)for(let t of e)t.amp*=1-o,t.rest*=1-o,t.reach*=1-o,t.spread=Q(t.spread,.08,o),t.area*=1-o,t.flow=Q(t.flow,.6,o),t.sweep*=1-o,t.roll*=1-o,t.ripple*=1-.7*o}var vi=Math.PI*2,yi={amp:.9,hold:.22,areaK:.3,strokeK:.75/.9,phase:0,close:.1,narrow:1,stiff:1,axisFwd:.35,axisOut:-.15,roll:.5,cup:.3,tipLag:.4,sweep:1.4,feather:0,spread:0,ripple:.3};function bi(e,t,n){if(!e.uPectNew)return;let r=yi,i=e=>(t[e]+n[e])/2,a=Math.max(t.amp,n.amp,.001);e.uFin.value.x=t.ph/vi+r.phase,e.uFin.value.y=.3,e.uPectNew.value.set(1,r.amp*r.strokeK*a,r.sweep*i(`sweep`),r.feather),e.uPectNew2.value.set(r.spread*i(`spread`),i(`dvLag`)/vi,r.tipLag*i(`spanLag`)/vi,$(1-i(`dvAmp`),0,1)),e.uPectNew3.value.set(r.cup*i(`cup`)/vi,r.ripple*i(`ripple`),r.roll*t.roll,r.roll*n.roll),e.uPectNew5?.value.set(i(`spread`),r.areaK*i(`area`),r.narrow,1),e.uPectNew6?.value.set(r.stiff,r.axisFwd,r.axisOut,1),e.uPectNew4.value.set($((t.amp-n.amp)/a,0,1)*.5,$((n.amp-t.amp)/a,0,1)*.5,0,0);let o=(e.uSwim?.value.w??0)+(e.uPectRest?.value??0),s=e=>e.rest+e.reach+.5*(e.upOff+e.lowOff)-e.flow*.5-o-r.close+r.hold*$(e.amp/.5,0,1);e.uPect2.value.set(s(t),s(n),(n.ph-t.ph)/vi,0)}var xi=[{id:`swim`,ja:`ゆったり泳ぐ`,en:`Cruise`,noteJa:`ふだんの速さ。ゆっくりの魚は尾を数回振っては体をまっすぐにして滑るのをくり返す`,noteEn:`Everyday cruising speed. Slow species beat the tail a few times, then glide with a straight body.`,onLine:!1},{id:`power`,ja:`全速で泳ぐ`,en:`Full speed`,noteJa:`その魚のいちばん速い泳ぎ。頭から尾まで体全体を大きくうねらせ、ひれを畳む`,noteEn:`Top speed. The whole body undulates from head to tail and the fins fold back.`,onLine:!1},{id:`turn`,ja:`曲がる`,en:`Turning`,noteJa:`左右へゆっくり向きを変えながら泳ぐ。体が曲がる側へ弧になり、ひれを舵のように傾ける`,noteEn:`Swims while slowly turning left and right. The body arcs into the turn and the fins steer.`,onLine:!1},{id:`hover`,ja:`止まる`,en:`Hover`,noteJa:`その場に止まって呼吸する。胸びれで漕ぎ、目がきょろきょろ動く（メバルは頭を上げ、タチウオは立ち泳ぎ）`,noteEn:`Holds still and breathes, sculling with the pectoral fins while the eyes dart around (some species tilt up or stand vertical).`,onLine:!1},{id:`range`,ja:`口・えら・ひれを開く`,en:`Full range`,noteJa:`4 秒に 1 回、口とえらぶたをいっぱいに開け、ひれを大きく広げてから体にぴったり畳む（動かせる範囲の見本）`,noteEn:`Every 4 s the mouth and gill covers open fully and the fins spread wide, then everything closes and folds flat (range-of-motion demo).`,onLine:!1},{id:`bite`,ja:`くわえて首を振る`,en:`Bite & shake`,noteJa:`ルアーをくわえて小さく首を振る。首で曲げ、体も C 字にしなる`,noteEn:`Holds a lure and shakes its head gently, bending at the neck with a C-shaped body.`,onLine:!0},{id:`hooked`,ja:`掛かって暴れる`,en:`Hooked fight`,noteJa:`針に掛かり、大きく首を振って粘る。ひれをいっぱいに広げる`,noteEn:`Hooked and fighting with big head shakes, fins spread wide.`,onLine:!0},{id:`tired`,ja:`弱って横倒し`,en:`Exhausted`,noteJa:`力が抜けて横に倒れ、尾をゆっくり小さく振る`,noteEn:`Worn out, rolls onto its side and beats the tail slowly.`,onLine:!0},{id:`air`,ja:`空中で暴れる`,en:`Out of water`,noteJa:`抜き上げられて糸にぶら下がり、尾を振ってねじれる。えらと口を大きくあえがせ、目がこちらを見る`,noteEn:`Lifted out on the line: hangs head-up, twists and kicks, gasps with mouth and gills, and looks at you.`,onLine:!0},{id:`landed`,ja:`床で跳ねる`,en:`Flopping`,noteJa:`床に横たわってピチピチ跳ねる。はじめは強く、だんだん弱く（2.4 秒ごとにくり返す）`,noteEn:`Lies on its side on the deck and flops, strong at first then weaker (repeats every 2.4 s).`,onLine:!1}],Si=new Set([`bite`,`hooked`,`tired`,`air`]),Ci={isaki_young:{of:`isaki`,ja:`イサキ（幼魚）`,en:`Grunt (juvenile)`,lengthCm:[15,28]},plush_tetra:{of:`cardinal`,ja:`ぬいぐるみのカージナルテトラ`,en:`Plush cardinal tetra`,lengthCm:[8,10]},plush_turq:{of:`discus_turq`,ja:`ぬいぐるみのディスカス・赤`,en:`Plush discus, red turquoise`,lengthCm:[18,22]},plush_blue:{of:`discus_blue`,ja:`ぬいぐるみのディスカス・青`,en:`Plush discus, blue diamond`,lengthCm:[18,22]}},wi=e=>[...zr,...Br].find(t=>t.id===e);function Ti(e){let t=wi(Ci[e]?.of??e);return{cruise:t.cruise,burst:t.burst,glide:t.glide,hoverPitch:t.hoverPitch,upright:t.upright??0,maxBend:t.maxBend??.15,finFlutter:t.finFlutter??(ji(t.id)?.008:0),finFlag:t.finFlag??(ji(t.id)?.035:0),finMove:t.finMove??+!!ji(t.id),bodyHeight:t.bodyHeight}}var Ei=Oi();function Di(){Ei.splice(0,Ei.length,...Oi())}function Oi(){return Object.entries(Er()).flatMap(([e,t])=>{let n=Ci[e];if(n)return[{id:e,file:t,ja:n.ja,en:n.en,lengthCm:n.lengthCm,typicalCm:(n.lengthCm[0]+n.lengthCm[1])/2}];let r=wi(e);if(!r)return[];let i=[r.lengthCm[0],r.lengthCm[1]];return[{id:e,file:t,ja:Vr(r,!1),en:r.en,lengthCm:i,typicalCm:Math.round((i[0]+i[1])/2*10)/10}]})}async function ki(e,t){await Sr(e,{only:t,fixed:!1})}function Ai(e){let t=Mr(e);return t?{hiTris:t.file.hi,loTris:t.file.lo,texture:t.texture}:null}var ji=e=>wr.has(e)&&!0,Mi=(e,t)=>e+(t-e)*Math.random(),$=z.clamp,Ni=z.smoothstep,Pi=new R(1,0,0),Fi=new R(0,1,0),Ii=new R(0,0,1),Li=.47,Ri={swim:{knee:1.5,top:2},power:{knee:7,top:10}},zi=[.35,.1,.6,.35],Bi=[1,1,1,1],Vi=1;function Hi(e,t){if(e<=t.knee)return e;let n=t.top-t.knee;return t.knee+n*(1-Math.exp(-(e-t.knee)/n))}var Ui=class{on=!0;left=1+Math.random()*2;amount=0;update(e){return this.left-=e,this.left<=0&&(this.on=!this.on,this.left=this.on?2+Math.random()*2:.8+Math.random()*1.2),this.amount+=(+!!this.on-this.amount)*Math.min(1,e*6),this.amount}},Wi={bite:z.degToRad(9),hooked:z.degToRad(25),tired:.04},Gi=new Set([`swim`,`power`,`turn`,`hover`,`range`,`bite`]),Ki=class e{object=new r;info;length;floorY;motion=`swim`;style={...Wr};drive=null;pectAuto=!0;static softFins=!0;body=new r;plush;pectSt={ph:Math.random(),P:[hi(),hi()],flat:null};mesh;p;gaze=new Ui;seed=Math.random()*100;base=new E;time=Math.random()*100;phase=Math.random()*10;finClock=Math.random()*100;finFold=0;finPect=.12;finGain=null;gillPhase=Math.random()*10;mouthOpen=0;shakePhase=Math.random()*10;shakeAmp=0;shakeAngle=0;shakeShown=0;roll=0;pitch=0;yaw=0;exert=0;speed=0;prevSpeed=0;decel=0;intent=0;turn=0;thrust=1;bursting=!0;gaitT=Math.random();flop=2.4;constructor(t,n){let r=Ei.find(e=>e.id===t);if(!r)throw Error(`unknown fish: ${t}`);this.info=r,this.length=(n??r.typicalCm)/100;let i=Rr(t,this.length);if(!i)throw Error(`fish not loaded: ${t} (call loadFish first)`);this.mesh=i,this.p=Ti(t),this.floorY=-this.length*this.p.bodyHeight*.2,this.plush=t.startsWith(`plush_`),this.body.add(i.root),this.object.add(this.body),e.softFins&&!this.plush&&di(this.object,!0)}setMotion(e){e!==this.motion&&(this.motion=e,this.flop=2.4)}setDetail(e){let t=this.mesh.root.children[0];t.autoUpdate=e===`auto`,e===`auto`?this.mesh.detail(!0):t.levels.forEach((n,r)=>n.object.visible=e===`low`?r===t.levels.length-1:r===0)}get currentSpeed(){return this.speed}getMouth(e=new R){return e.set(0,0,this.length*Li).applyQuaternion(this.body.quaternion)}update(e){let t=this.length,n=this.motion,r=this.p,i=this.style,a=Si.has(n)||n===`landed`;this.time+=e;let o=this.drive;if(a)this.speed+=(0-this.speed)*Math.min(1,e*3),this.intent=0,this.yaw*=1-Math.min(1,e*2),this.turn-=this.turn*Math.min(1,e*5);else{let i=Math.max(t,.05),a=o?Math.max(0,o.speed):n===`swim`||n===`turn`?Hi(r.cruise/i,Ri.swim)*i:n===`power`?Hi(r.burst/i,Ri.power)*i:0,s=a/i,c=o?0:r.glide*(1-Ni(s,1,2.5)),l=a,u=1.5;c<.05?(this.thrust+=(1-this.thrust)*Math.min(1,e*4),this.intent=a):(this.gaitT-=e,this.gaitT<=0&&(this.bursting=!this.bursting,this.gaitT=this.bursting?Mi(.3,.7):Mi(.3,1.4)*c*2.5),this.bursting?(this.thrust+=(1-this.thrust)*Math.min(1,e*8),l=a*(1+c*1.5),u=3,this.intent=l):(this.thrust+=(.12-this.thrust)*Math.min(1,e*5),l=0,u=.8,this.intent=a)),this.speed+=(l-this.speed)*Math.min(1,e*u);let d=0;if(o)d=o.turnRate;else if(n===`turn`){let e=this.bursting||c<.05?1:.15;d=.9*Math.cos(this.time*.45)*e-.3*this.yaw}this.yaw=n===`turn`&&!o?this.yaw+d*e:this.yaw*(1-Math.min(1,e*2)),this.turn+=(d-this.turn)*Math.min(1,e*5)}this.shakeShown=this.shakeAngle,this.shakeAmp+=((Wi[n]??0)-this.shakeAmp)*Math.min(1,e*4);let s=1.3/Math.sqrt(Math.max(t,.1));this.shakePhase+=e*Math.PI*2*s,this.shakeAngle=this.shakeAmp*Math.sin(this.shakePhase);let c,l,u=$(-this.turn*.35,-.6,.6),d=0;if(n===`landed`){this.flop-=e,this.flop<=0&&(this.flop=2.4);let t=Math.max(.25,this.flop/2.4);c=4+4*t,l=.12+.25*t,u=-Math.PI/2}else if(n===`air`)c=7*i.airFreq,l=.3*i.airAmp,u=Math.sin(this.time*9)*.7;else if(n===`tired`)c=1.8,l=.05,u=-1.3;else if(n===`hooked`)c=4.5,l=.18;else if(n===`bite`)c=4,l=.11;else{let e=this.speed/Math.max(t,.05);c=(4*e+4)/3*(.35+.65*this.thrust),l=(.035+Math.min(e/6,1)*.09)*(.2+.8*this.thrust),d=Ni(e,3,6)}d*=i.burst,this.exert+=(d-this.exert)*Math.min(1,e*3),c/=1+.8*this.exert,l*=1+.5*this.exert;let f=n===`bite`||n===`hooked`?i.tailLock:0;if(f>0&&(c=z.lerp(c,s,f),l*=1+.6*f),this.phase+=e*Math.PI*2*c,f>0){let t=this.shakePhase+i.tailOffset-this.phase;this.phase+=Math.atan2(Math.sin(t),Math.cos(t))*f*Math.min(1,e*6)}let p=Si.has(n),m=p?this.shakeShown*i.neckFlex:0,h=p?-i.bodyBend*this.shakeShown/Math.max(t,.05):0;this.mesh.flex(m,i.neckAt-.1,i.neckAt+.1,h,i.recoil,this.exert);let g=a?1:Math.min(1,this.speed/Math.max(t,.05)/3);this.finClock+=e*(1+.6*g);let _=r.finFlag*i.flag*(.6+.7*g);this.mesh.flutter(this.finClock,r.finFlutter*i.flutter*(1+.4*g),_,this.seed%1);let v=r.finMove*i.finMove;if(e>0){let n=a?0:Math.max(0,(this.prevSpeed-this.speed)/e)/Math.max(t,.05);this.decel+=(n-this.decel)*Math.min(1,e*6),this.prevSpeed=this.speed}let y=this.finPlan(n);this.finFold+=(y.fold-this.finFold)*Math.min(1,e*3);let b=a?0:$(this.turn*.3,-.35,.35),x=.6*(.25-.15*this.finFold+Math.min(.3,this.decel*.1)),S=i.finWhim,C=Math.min(1,v),w=n===`swim`?zi:Bi,T=this.finGain??=[...w];for(let t=0;t<4;t++)T[t]+=(w[t]-T[t])*Math.min(1,e*2);if(this.mesh.finGain?.(T[0],T[1],T[2],T[3]),n===`range`){let e=.5-.5*Math.cos(this.time*Math.PI*.5);this.mesh.finMove(this.finClock,.4*e,1-e,0,0,-.6+1.02*e,0),this.mesh.gill(Hr*e),this.mesh.mouth(this.mesh.mouthMax*e)}else{this.mesh.finMove(this.finClock,y.sway*v,this.finFold*C,b*v,y.wobble*C,x*v,S*C),this.gillPhase+=e*Math.PI*2*Ur;let t=Hr*(.5-.5*Math.cos(this.gillPhase)),r=.6*(this.mesh.mouthMax||.35)*(.5-.5*Math.cos(this.gillPhase+1.4));this.mouthOpen+=(r-this.mouthOpen)*Math.min(1,e*12);let a=n===`air`;this.mesh.gill(t*i.gill*(a?i.airGill:1)),this.mesh.mouth(this.mouthOpen*i.mouth*(a?i.airMouth:1))}this.mesh.lookAtViewer(n===`air`||n===`landed`?this.gaze.update(e):0);let D=-this.turn/Math.max(this.speed,.15,.5*t),O=r.maxBend/(.325*.65*t);D=$(D,-O,O),this.mesh.swim(this.phase,l,D,this.time),this.roll+=(u-this.roll)*Math.min(1,e*4),this.mesh.lieOnFloor(n===`landed`?-Math.sin(this.roll):0);let k=Math.max(this.speed,this.intent)/Math.max(t,.05),A=a?0:r.hoverPitch*(1-Ni(k,.5,2));!a&&r.upright&&(A=Math.max(A,r.upright*(1-Ni(k,.1,.35)))),this.pitch+=(A-this.pitch)*Math.min(1,e*1.5);let ee=n===`air`?-Math.PI/2:0;this.base.slerp(new E().setFromAxisAngle(Pi,ee),Math.min(1,e*6));let j=this.body.quaternion;j.setFromAxisAngle(Fi,this.yaw+(p?this.shakeShown:0)).multiply(this.base),j.multiply(new E().setFromAxisAngle(Pi,-this.pitch)),j.multiply(new E().setFromAxisAngle(Ii,this.roll)),this.plush&&this.plushPose(),this.pectAuto&&this.sharedPect(e)}plushPose(){let e=this.mesh;e.flex(0,.3,.5,0,0,0),e.flutter(0,0,0,0),e.finMove(0,0,.4,0,0,0,0),e.mouth(0),e.gill(0),e.swim(this.phase,0,0,this.time)}sharedPect(e){let t=this.mesh.uniforms;if(!t?.uPectNew)return;if(!Gi.has(this.motion)){t.uPectNew4.value.z=this.pectSt.flat=0,t.uPectNew5.value.z=yi.narrow;return}let n=this.pectSt,r=Math.abs(this.speed/this.length);n.ph+=e*(1.1+1*Math.min(1,r));let i=$(this.turn*.5,-1,1),a=this.motion;_i(n.P,Math.min(r,1),r,{brake:$(this.decel*.25,0,1),back:0,spread:a===`bite`?.6:0,fold:a===`power`?.5:0,turn:i,hz:0},[0,0]),n.P[0].ph=n.P[1].ph=n.ph*Math.PI*2,bi(t,n.P[0],n.P[1]);let o=+(a===`swim`);n.flat??=o,n.flat+=(o-n.flat)*Math.min(1,e*2),t.uPectNew4.value.z=Vi*n.flat,t.uPectNew5.value.z*=1+-.7*n.flat}finPlan(e){let t;if(e===`landed`||e===`air`)t=[.3,.4,.6];else if(e===`tired`)t=[.55,.08,.5];else if(e===`hooked`)t=[.3,.35,.6];else if(e===`bite`)t=[.35,.25,.6];else{let e=Ni(this.speed/Math.max(this.length,.05),1.5,4);t=[.4+.35*e,.2-.14*e,.6-.2*e],t[0]-=Math.min(.4,this.decel*.12)+Math.min(.2,Math.abs(this.turn)*.1)}return{fold:$(t[0],0,1),sway:t[1],wobble:t[2]}}dispose(){this.object.removeFromParent(),this.object.traverse(e=>{let t=e;t.isMesh&&t.material.dispose()})}};function qi(e,t){return new Ki(e,t)}export{Ei as FISH,Ki as FishActor,xi as MOTIONS,Z as SOFT_FINS,qi as createFish,Ai as fishStats,En as kitAssets,ki as loadFish,Di as refreshFish};