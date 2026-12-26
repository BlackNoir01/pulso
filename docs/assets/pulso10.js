function _1(c,l){for(var s=0;s<l.length;s++){const u=l[s];if(typeof u!="string"&&!Array.isArray(u)){for(const o in u)if(o!=="default"&&!(o in c)){const d=Object.getOwnPropertyDescriptor(u,o);d&&Object.defineProperty(c,o,d.get?d:{enumerable:!0,get:()=>u[o]})}}}return Object.freeze(Object.defineProperty(c,Symbol.toStringTag,{value:"Module"}))}(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))u(o);new MutationObserver(o=>{for(const d of o)if(d.type==="childList")for(const p of d.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&u(p)}).observe(document,{childList:!0,subtree:!0});function s(o){const d={};return o.integrity&&(d.integrity=o.integrity),o.referrerPolicy&&(d.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?d.credentials="include":o.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function u(o){if(o.ep)return;o.ep=!0;const d=s(o);fetch(o.href,d)}})();function s0(c){return c&&c.__esModule&&Object.prototype.hasOwnProperty.call(c,"default")?c.default:c}var Co={exports:{}},zl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jm;function T1(){if(jm)return zl;jm=1;var c=Symbol.for("react.transitional.element"),l=Symbol.for("react.fragment");function s(u,o,d){var p=null;if(d!==void 0&&(p=""+d),o.key!==void 0&&(p=""+o.key),"key"in o){d={};for(var v in o)v!=="key"&&(d[v]=o[v])}else d=o;return o=d.ref,{$$typeof:c,type:u,key:p,ref:o!==void 0?o:null,props:d}}return zl.Fragment=l,zl.jsx=s,zl.jsxs=s,zl}var zm;function E1(){return zm||(zm=1,Co.exports=T1()),Co.exports}var m=E1();const zo="stun:stun.l.google.com:19302",Rt=8,x1="stun:stun.cloudflare.com:3478";function Dm(c){return typeof c=="number"&&Number.isInteger(c)&&c>0&&c<1e4?c:void 0}function R1(c,l){var s,u;return c.peer===l.peer&&((s=l.metadata)==null?void 0:s.pulsoIce)==="inverso"&&!!c.connectionId&&((u=l.metadata)==null?void 0:u.replyTo)===c.connectionId}function M1(c){return c?c%2?"agrupado":"alternativo":"normal"}function wo(c){var s;if(((s=c==null?void 0:c.iceServers)==null?void 0:s.length)!==1)return c;const l=c.iceServers[0].urls;return(Array.isArray(l)?l.length!==1||l[0]!==zo:l!==zo)?c:{...c,iceServers:[...c.iceServers,{urls:x1}]}}function O1(c){var u;const l=(u=c.metadata)==null?void 0:u.pulsoIce;if(l==="LAN"){r0(c.peerConnection);return}if(l!=="agrupado"&&l!=="alternativo")return;const s=c.peerConnection;try{const o=s.getConfiguration(),d=wo(o);d&&d!==o&&s.setConfiguration(d)}catch{}}function r0(c){var l,s;try{const u=c.getConfiguration();return u.iceTransportPolicy==="relay"?!1:(l=u.iceServers)!=null&&l.length?wo(u)===u?!1:(c.setConfiguration({...u,iceServers:[]}),((s=c.getConfiguration().iceServers)==null?void 0:s.length)===0):!0}catch{return!1}}function N1(c){const l=c.socket,s=l.send.bind(l),u=new WeakMap,o=new WeakSet;l.send=d=>{var C,E,R;if(!["OFFER","ANSWER","CANDIDATE"].includes(d.type)||!((C=d.payload)!=null&&C.connectionId))return s(d);d.type==="ANSWER"&&(d={...d,payload:{...d.payload,pulsoBuild:Rt}});const p=c.getConnection(d.dst,d.payload.connectionId),v=p==null?void 0:p.peerConnection;if(!v||!["agrupado","LAN","inverso"].includes((E=p==null?void 0:p.metadata)==null?void 0:E.pulsoIce)||o.has(v))return s(d);let h=u.get(v);if(h||(h=[],u.set(v,h)),d.type==="CANDIDATE"){h.push(d);return}const g=()=>{var ee,P,se;if(o.has(v)||(o.add(v),u.delete(v),clearTimeout(y),(ee=v.removeEventListener)==null||ee.call(v,"icegatheringstatechange",S),c.destroyed||c.disconnected||p.peerConnection!==v||v.signalingState==="closed"))return;const D=v.localDescription,L=D!=null&&D.sdp&&D.type===((P=d.payload.sdp)==null?void 0:P.type)?{type:D.type,sdp:D.sdp}:null;s(L?{...d,payload:{...d.payload,sdp:L}}:d);const W=new Set(L==null?void 0:L.sdp.split(/\r?\n/));for(const Ce of h)W.has("a="+((se=Ce.payload.candidate)==null?void 0:se.candidate))||s(Ce);h.length=0},S=()=>{v.iceGatheringState==="complete"&&g()},y=setTimeout(g,1800);(R=v.addEventListener)==null||R.call(v,"icegatheringstatechange",S),S()}}function Um(c){if(!(c!=null&&c.startsWith("v=")))return;let l=0,s=0,u=0,o=0;for(const d of c.split(/\r?\n/))d.startsWith("a=candidate:")&&(/ typ host\b/.test(d)?(l++,/\.local\.?\s/i.test(d)&&s++):/ typ srflx\b/.test(d)?u++:o++);return{total:l+u+o,local:l,mdns:s,stun:u,other:o}}function zi(c){return c?"local "+c.local+" (mDNS "+c.mdns+") · STUN "+c.stun+" · otras "+c.other:"sin datos"}function A1(c){let l=0,s=0,u=0;const o={requestsSent:0,requestsReceived:0,responsesReceived:0};c.forEach(p=>{var v,h;if(p.type==="candidate-pair"){l++,p.state==="succeeded"&&s++,((v=c.get(p.localCandidateId))==null?void 0:v.candidateType)==="host"&&((h=c.get(p.remoteCandidateId))==null?void 0:h.candidateType)==="host"&&u++;for(const g of Object.keys(o))o[g]+=Number.isFinite(p[g])?p[g]:NaN}});const d=p=>l&&Number.isFinite(p)?p:void 0;return{pairs:l,success:s,local:u,sent:d(o.requestsSent),incoming:d(o.requestsReceived),received:d(o.responsesReceived)}}var _o={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qm;function j1(){if(qm)return ne;qm=1;var c=Symbol.for("react.transitional.element"),l=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),p=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),y=Symbol.for("react.activity"),C=Symbol.for("react.view_transition"),E=Symbol.iterator;function R(x){return x===null||typeof x!="object"?null:(x=E&&x[E]||x["@@iterator"],typeof x=="function"?x:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,W={};function ee(x,B,K){this.props=x,this.context=B,this.refs=W,this.updater=K||D}ee.prototype.isReactComponent={},ee.prototype.setState=function(x,B){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,B,"setState")},ee.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function P(){}P.prototype=ee.prototype;function se(x,B,K){this.props=x,this.context=B,this.refs=W,this.updater=K||D}var Ce=se.prototype=new P;Ce.constructor=se,L(Ce,ee.prototype),Ce.isPureReactComponent=!0;var Le=Array.isArray;function w(){}var ae={H:null,A:null,T:null,S:null},$e=Object.prototype.hasOwnProperty;function Ve(x,B,K){var J=K.ref;return{$$typeof:c,type:x,key:B,ref:J!==void 0?J:null,props:K}}function Ee(x,B){return Ve(x.type,B,x.props)}function pe(x){return typeof x=="object"&&x!==null&&x.$$typeof===c}function je(x){var B={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(K){return B[K]})}var Be=/\/+/g;function me(x,B){return typeof x=="object"&&x!==null&&x.key!=null?je(""+x.key):B.toString(36)}function H(x){switch(x.status){case"fulfilled":return x.value;case"rejected":throw x.reason;default:switch(typeof x.status=="string"?x.then(w,w):(x.status="pending",x.then(function(B){x.status==="pending"&&(x.status="fulfilled",x.value=B)},function(B){x.status==="pending"&&(x.status="rejected",x.reason=B)})),x.status){case"fulfilled":return x.value;case"rejected":throw x.reason}}throw x}function V(x,B,K,J,ye){var ve=typeof x;(ve==="undefined"||ve==="boolean")&&(x=null);var _e=!1;if(x===null)_e=!0;else switch(ve){case"bigint":case"string":case"number":_e=!0;break;case"object":switch(x.$$typeof){case c:case l:_e=!0;break;case S:return _e=x._init,V(_e(x._payload),B,K,J,ye)}}if(_e)return ye=ye(x),_e=J===""?"."+me(x,0):J,Le(ye)?(K="",_e!=null&&(K=_e.replace(Be,"$&/")+"/"),V(ye,B,K,"",function(yn){return yn})):ye!=null&&(pe(ye)&&(ye=Ee(ye,K+(ye.key==null||x&&x.key===ye.key?"":(""+ye.key).replace(Be,"$&/")+"/")+_e)),B.push(ye)),1;_e=0;var X=J===""?".":J+":";if(Le(x))for(var te=0;te<x.length;te++)J=x[te],ve=X+me(J,te),_e+=V(J,B,K,ve,ye);else if(te=R(x),typeof te=="function")for(x=te.call(x),te=0;!(J=x.next()).done;)J=J.value,ve=X+me(J,te++),_e+=V(J,B,K,ve,ye);else if(ve==="object"){if(typeof x.then=="function")return V(H(x),B,K,J,ye);throw B=String(x),Error("Objects are not valid as a React child (found: "+(B==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":B)+"). If you meant to render a collection of children, use an array instead.")}return _e}function $(x,B,K){if(x==null)return x;var J=[],ye=0;return V(x,J,"","",function(ve){return B.call(K,ve,ye++)}),J}function xe(x){if(x._status===-1){var B=x._result,K=B();K.then(function(J){(x._status===0||x._status===-1)&&(x._status=1,x._result=J,K.status===void 0&&(K.status="fulfilled",K.value=J))},function(J){(x._status===0||x._status===-1)&&(x._status=2,x._result=J,K.status===void 0&&(K.status="rejected",K.reason=J))}),x._status===-1&&(x._status=0,x._result=K)}if(x._status===1)return x._result.default;throw x._result}var ge=typeof reportError=="function"?reportError:function(x){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var B=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x});if(!window.dispatchEvent(B))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",x);return}console.error(x)};function Mt(x){var B=ae.T,K={};K.types=B!==null?B.types:null,ae.T=K;try{var J=x(),ye=ae.S;ye!==null&&ye(K,J),typeof J=="object"&&J!==null&&typeof J.then=="function"&&J.then(w,ge)}catch(ve){ge(ve)}finally{B!==null&&K.types!==null&&(B.types=K.types),ae.T=B}}function Kt(x){var B=ae.T;if(B!==null){var K=B.types;K===null?B.types=[x]:K.indexOf(x)===-1&&K.push(x)}else Mt(Kt.bind(null,x))}var gn={map:$,forEach:function(x,B,K){$(x,function(){B.apply(this,arguments)},K)},count:function(x){var B=0;return $(x,function(){B++}),B},toArray:function(x){return $(x,function(B){return B})||[]},only:function(x){if(!pe(x))throw Error("React.Children.only expected to receive a single React element child.");return x}};return ne.Activity=y,ne.Children=gn,ne.Component=ee,ne.Fragment=s,ne.Profiler=o,ne.PureComponent=se,ne.StrictMode=u,ne.Suspense=h,ne.ViewTransition=C,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ae,ne.__COMPILER_RUNTIME={__proto__:null,c:function(x){return ae.H.useMemoCache(x)}},ne.addTransitionType=Kt,ne.cache=function(x){return function(){return x.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(x,B,K){if(x==null)throw Error("The argument must be a React element, but you passed "+x+".");var J=L({},x.props),ye=x.key;if(B!=null)for(ve in B.key!==void 0&&(ye=""+B.key),B)!$e.call(B,ve)||ve==="key"||ve==="__self"||ve==="__source"||ve==="ref"&&B.ref===void 0||(J[ve]=B[ve]);var ve=arguments.length-2;if(ve===1)J.children=K;else if(1<ve){for(var _e=Array(ve),X=0;X<ve;X++)_e[X]=arguments[X+2];J.children=_e}return Ve(x.type,ye,J)},ne.createContext=function(x){return x={$$typeof:p,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null},x.Provider=x,x.Consumer={$$typeof:d,_context:x},x},ne.createElement=function(x,B,K){var J,ye={},ve=null;if(B!=null)for(J in B.key!==void 0&&(ve=""+B.key),B)$e.call(B,J)&&J!=="key"&&J!=="__self"&&J!=="__source"&&(ye[J]=B[J]);var _e=arguments.length-2;if(_e===1)ye.children=K;else if(1<_e){for(var X=Array(_e),te=0;te<_e;te++)X[te]=arguments[te+2];ye.children=X}if(x&&x.defaultProps)for(J in _e=x.defaultProps,_e)ye[J]===void 0&&(ye[J]=_e[J]);return Ve(x,ve,ye)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(x){return{$$typeof:v,render:x}},ne.isValidElement=pe,ne.lazy=function(x){return{$$typeof:S,_payload:{_status:-1,_result:x},_init:xe}},ne.memo=function(x,B){return{$$typeof:g,type:x,compare:B===void 0?null:B}},ne.startTransition=Mt,ne.unstable_useCacheRefresh=function(){return ae.H.useCacheRefresh()},ne.use=function(x){return ae.H.use(x)},ne.useActionState=function(x,B,K){return ae.H.useActionState(x,B,K)},ne.useCallback=function(x,B){return ae.H.useCallback(x,B)},ne.useContext=function(x){return ae.H.useContext(x)},ne.useDebugValue=function(){},ne.useDeferredValue=function(x,B){return ae.H.useDeferredValue(x,B)},ne.useEffect=function(x,B){return ae.H.useEffect(x,B)},ne.useEffectEvent=function(x){return ae.H.useEffectEvent(x)},ne.useId=function(){return ae.H.useId()},ne.useImperativeHandle=function(x,B,K){return ae.H.useImperativeHandle(x,B,K)},ne.useInsertionEffect=function(x,B){return ae.H.useInsertionEffect(x,B)},ne.useLayoutEffect=function(x,B){return ae.H.useLayoutEffect(x,B)},ne.useMemo=function(x,B){return ae.H.useMemo(x,B)},ne.useOptimistic=function(x,B){return ae.H.useOptimistic(x,B)},ne.useReducer=function(x,B,K){return ae.H.useReducer(x,B,K)},ne.useRef=function(x){return ae.H.useRef(x)},ne.useState=function(x){return ae.H.useState(x)},ne.useSyncExternalStore=function(x,B,K){return ae.H.useSyncExternalStore(x,B,K)},ne.useTransition=function(){return ae.H.useTransition()},ne.version="19.3.1",ne}var Lm;function Po(){return Lm||(Lm=1,_o.exports=j1()),_o.exports}var F=Po();const Fe=s0(F);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z1=c=>c.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),D1=c=>c.replace(/^([A-Z])|[\s-_]+(\w)/g,(l,s,u)=>u?u.toUpperCase():s.toLowerCase()),Bm=c=>{const l=D1(c);return l.charAt(0).toUpperCase()+l.slice(1)},u0=(...c)=>c.filter((l,s,u)=>!!l&&l.trim()!==""&&u.indexOf(l)===s).join(" ").trim(),U1=c=>{for(const l in c)if(l.startsWith("aria-")||l==="role"||l==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var q1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=F.forwardRef(({color:c="currentColor",size:l=24,strokeWidth:s=2,absoluteStrokeWidth:u,className:o="",children:d,iconNode:p,...v},h)=>F.createElement("svg",{ref:h,...q1,width:l,height:l,stroke:c,strokeWidth:u?Number(s)*24/Number(l):s,className:u0("lucide",o),...!d&&!U1(v)&&{"aria-hidden":"true"},...v},[...p.map(([g,S])=>F.createElement(g,S)),...Array.isArray(d)?d:[d]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Se=(c,l)=>{const s=F.forwardRef(({className:u,...o},d)=>F.createElement(L1,{ref:d,iconNode:l,className:u0(`lucide-${z1(Bm(c))}`,`lucide-${c}`,u),...o}));return s.displayName=Bm(c),s};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B1=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],c0=Se("activity",B1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Gl=Se("check",k1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H1=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Q1=Se("chevron-down",H1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],G1=Se("circle-help",Y1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V1=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Ur=Se("copy",V1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X1=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]],o0=Se("crown",X1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z1=[["path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z",key:"i9b6wo"}],["line",{x1:"4",x2:"4",y1:"22",y2:"15",key:"1cm3nv"}]],f0=Se("flag",Z1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],kl=Se("gamepad-2",w1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",key:"1fvzgz"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",key:"1kc0my"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",key:"10h0bg"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",key:"1s1gnw"}]],K1=Se("hand",P1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J1=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],$1=Se("layers",J1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I1=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],d0=Se("loader-circle",I1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F1=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],W1=Se("log-out",F1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e2=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],t2=Se("pencil",e2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n2=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],a2=Se("play",n2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i2=[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]],l2=Se("radio",i2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s2=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Ko=Se("rotate-ccw",s2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r2=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],u2=Se("share-2",r2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c2=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],o2=Se("shuffle",c2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f2=[["path",{d:"M2 20h.01",key:"4haj6o"}],["path",{d:"M7 20v-4",key:"j294jx"}],["path",{d:"M12 20v-8",key:"i3yub9"}],["path",{d:"M17 20V8",key:"1tkaf5"}],["path",{d:"M22 4v16",key:"sih9yq"}]],Do=Se("signal",f2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d2=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],h2=Se("sliders-horizontal",d2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p2=[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]],m2=Se("timer",p2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g2=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],y2=Se("triangle-alert",g2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v2=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],Jo=Se("trophy",v2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b2=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]],S2=Se("user-minus",b2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C2=[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]],_2=Se("user-round",C2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T2=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],h0=Se("users",T2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],x2=Se("volume-2",E2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],M2=Se("volume-x",R2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O2=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69",key:"1dl1wf"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523",key:"4k23kn"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643",key:"1grhjp"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764",key:"z3jwby"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],N2=Se("wifi-off",O2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A2=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]],$o=Se("wifi",A2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j2=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],z2=Se("x",j2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D2=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Io=Se("zap",D2),U2=["Señalización","Anfitrión","Enlace directo","Entrada a la sala"],km="Compara la conexión con Wi-Fi y datos móviles. Revisa si una VPN, un filtro de red o una extensión de Safari interfiere.",Hm="Pide al anfitrión que mantenga la sala abierta en primer plano y confirma el código con su QR actual.",Qm="Usen la misma red Wi-Fi normal, sin aislamiento de clientes. Si persiste, prueben ambos con el punto de acceso de un tercer celular.";function q2(c,l){var u,o,d,p,v,h,g,S,y,C,E;const s=(R,D,L,W)=>({code:R,title:D,help:L,phase:W});if(c==="browser-incompatible"||c==="no-rtc")return s("WEB-01","WebRTC no está disponible","Abre el enlace directamente en Safari o Chrome actualizado. Evita el navegador interno de otra aplicación.",0);if(c==="no-ws")return s("WEB-02","El navegador no ofrece WebSocket","Abre el enlace en Safari o Chrome actualizado.",0);if(c==="invalid-key"||c==="invalid-id"||c==="ssl-unavailable")return s("SIG-04","El servicio rechazó la configuración","Copia el informe para revisar la configuración de Pulso.",0);if(c==="unavailable-id")return s("SIG-05","Identificador ocupado","El servicio ya está usando ese identificador. Espera unos segundos y reintenta.",0);if(c==="peer-unavailable")return s("SALA-01","No se encontró la sala",Hm,1);if(c==="signal-lost"||c==="network"||c.startsWith("socket-")||c==="server-error"||l.phase===0)return l.online?l.registered?s("SIG-03","Se interrumpió la señalización",km,0):l.wsOpen||c==="server-error"?s("SIG-02","El servicio no confirmó el registro","El servidor respondió, pero no completó el registro. Espera unos segundos y compara la prueba de servicio en otra red.",0):s("SIG-01","No se pudo contactar con el servicio","La web abrió, pero falta conectar con PeerServer. "+km,0):s("RED-01","El navegador indica que no hay red","Comprueba que puedas abrir otras páginas y vuelve a intentarlo.",0);if(c==="heartbeat"||l.joined)return s("P2P-04","Se perdió el contacto con el anfitrión","Vuelve a la pestaña del juego en ambos equipos. Pulso intentará recuperar tu lugar y tus puntos.",3);if(l.channel)return s("SALA-03","La sala no confirmó tu entrada","El canal directo llegó a abrirse. Pide al anfitrión que vuelva a la pestaña de Pulso y reintenta.",3);if(l.answer&&l.ice!=="connected"&&l.ice!=="completed"){if(l.gathering==="complete"&&((u=l.local)==null?void 0:u.total)===0)return s("ICE-03","Este navegador no mostró rutas de conexión","Abre el enlace directamente en Safari o Chrome. Prueba otra red con el anfitrión y revisa si usas una VPN o un filtro de red.",2);if(((o=l.remote)==null?void 0:o.total)===0&&l.ice==="new")return s("ICE-04","No se ven rutas del anfitrión","Asegúrense de que ambos hayan recargado Pulso antes de crear la sala. Si persiste, intercambien los roles para comparar.",2)}return l.ice==="failed"||c==="negotiation-failed"?s("ICE-01","Falló el enlace entre dispositivos",Qm,2):l.ice==="connected"||l.ice==="completed"?s("P2P-03","El canal de datos no se abrió","Hubo conexión de red, pero el canal de juego no quedó listo. Abre el enlace en el navegador y reintenta.",2):c==="webrtc"||!l.offer&&!l.answer?s("P2P-01","No se completó la negociación WebRTC","Abre Pulso en Safari o Chrome actualizado y mantén los dos navegadores activos. Copia el informe si vuelve a pasar.",l.answer?2:1):l.answer?(d=l.stats)!=null&&d.sent&&l.stats.received===0&&!l.stats.success&&!((v=(p=l.lan)==null?void 0:p.stats)!=null&&v.received)&&!((g=(h=l.lan)==null?void 0:h.stats)!=null&&g.success)&&!((y=(S=l.reverse)==null?void 0:S.stats)!=null&&y.received)&&!((E=(C=l.reverse)==null?void 0:C.stats)!=null&&E.success)?s("ICE-05","Las pruebas de conexión quedaron sin respuesta","El anfitrión respondió al buscar la sala. Prueben los dos en el punto de acceso de un tercer celular para comparar la conexión directa.",2):s("ICE-02","El anfitrión respondió, pero falta la conexión directa",Qm,2):s("SALA-02","El anfitrión no respondió a tiempo",Hm,1)}function L2(c){var u,o,d;const l=/iPhone|iPad|iPod/.test(c)?"iOS "+(((o=(u=/OS ([\d_]+)/.exec(c))==null?void 0:u[1])==null?void 0:o.replaceAll("_","."))||""):/Android/.test(c)?"Android "+(((d=/Android ([\d.]+)/.exec(c))==null?void 0:d[1])||""):"Otro sistema";if(l.startsWith("iOS")&&/\bBrave\b/i.test(c))return"Brave · iOS (consultar versión en Ajustes)";const s=/(CriOS|FxiOS|EdgiOS|Edg|Firefox|Chrome|Version)\/([\d.]+)/.exec(c);return l.startsWith("iOS")&&(s==null?void 0:s[1])==="Version"&&Number.parseInt(s[2])>=26?"Safari "+s[2]+" · iOS sin confirmar (consultar Ajustes)":l+" · "+(s?(s[1]==="Version"&&c.includes("Safari/")?"Safari":s[1])+" "+s[2]:"Navegador sin identificar")}class ji{mode="normal";local;remote;stunErrors=new Set;stats;hostBuild;route;reverse;lan;sampling=!1;async sample(l,s=!1){if(!((this.sampling||this.channel)&&!s||!l.getStats)){this.sampling=!0;try{const u=await l.getStats();this.stats=A1(u),s&&(this.route=k2(u))}catch{}finally{this.sampling=!1}}}start=performance.now();phase=0;wsError=!1;wsOpen=!1;wsClose;registered=!1;offer=!1;answer=!1;ice="—";gathering="—";channel=!1;joined=!1;rtcWarning=!1;online=typeof navigator>"u"||navigator.onLine!==!1;clock(){return Math.round(performance.now()-this.start)}watch(l){var u,o,d,p;const s=(u=l.socket)==null?void 0:u._socket;(o=s==null?void 0:s.addEventListener)==null||o.call(s,"error",()=>{this.wsError=!0}),(d=s==null?void 0:s.addEventListener)==null||d.call(s,"open",()=>{this.wsOpen=!0}),(p=s==null?void 0:s.addEventListener)==null||p.call(s,"close",v=>{this.wsClose=v.code})}read(l){var s,u,o,d,p,v;if(l){if(this.local=Um((s=l.localDescription)==null?void 0:s.sdp)??this.local,this.remote=Um((u=l.remoteDescription)==null?void 0:u.sdp)??this.remote,l.iceConnectionState&&l.iceConnectionState!=="closed"&&(this.ice=l.iceConnectionState),l.iceGatheringState&&(this.gathering=l.iceGatheringState),this.mode==="inverso"){this.offer=((o=l.remoteDescription)==null?void 0:o.type)==="offer"||this.offer,this.answer=((d=l.localDescription)==null?void 0:d.type)==="answer"||this.answer;return}((p=l.localDescription)==null?void 0:p.type)==="offer"&&(this.offer=!0),(((v=l.remoteDescription)==null?void 0:v.type)==="answer"||["checking","connected","completed"].includes(this.ice))&&(this.answer=!0,this.phase===1&&(this.phase=2))}}entry(l){this.online=typeof navigator>"u"||navigator.onLine!==!1;const s=q2(l,this),u=this.clock(),o=this.answer?{...this,lan:this.lan?{...this.lan}:void 0,reverse:this.reverse?{...this.reverse}:void 0}:this;return{error:s,type:l,duration:u,trace:o}}}const Ua=c=>c?"sí":"no";function _r(c){return c?"Pares "+c.pairs+" · locales "+c.local+" · exitosos "+c.success+`
Pruebas enviadas `+(c.sent??"—")+" · recibidas "+(c.incoming??"—")+" · respuestas "+(c.received??"—"):"Sin estadísticas de pares"}function B2(c){const{trace:l,error:s,type:u,duration:o}=c;return[s.code+" · "+u+" · "+o+" ms","Red según navegador "+Ua(l.online)+" · WS "+(l.wsOpen?"abierto":"sin confirmar")+(l.wsError?" · error WS":"")+(l.wsClose?" · cierre "+l.wsClose:""),"Registro "+Ua(l.registered)+" · Oferta "+Ua(l.offer)+" · Respuesta "+Ua(l.answer),"ICE "+l.ice+" · Recolección "+l.gathering+" · Canal "+Ua(l.channel)+(l.rtcWarning?" · aviso WebRTC":""),...l.offer||l.answer?[qr(l.hostBuild),"Modo "+l.mode+(l.stunErrors.size?" · Error STUN "+[...l.stunErrors].join(", "):""),"Aquí · "+zi(l.local),"Anfitrión · "+zi(l.remote),_r(l.stats)]:[],...l.lan?["Prueba LAN · ICE "+l.lan.ice+" · Respuesta "+Ua(l.lan.answer),"Aquí · "+zi(l.lan.local),"Anfitrión · "+zi(l.lan.remote),_r(l.lan.stats)]:[],...l.reverse?["Enlace de vuelta · ICE "+l.reverse.ice+" · Respuesta "+Ua(l.reverse.answer),_r(l.reverse.stats)]:[]].join(`
`)}function p0(c,l,s){return["Pulso · Conexión v"+Rt+" · "+l,L2(navigator.userAgent),"Servicio "+s+" · "+new Date().toISOString(),...c.map(B2)].join(`
`)}function qr(c){return c?"Anfitrión v"+c+(c===Rt?" · Misma versión":" · Versiones distintas"):"Versión del anfitrión sin confirmar"}function k2(c){let l,s;c.forEach(d=>{d.type==="transport"&&d.selectedCandidatePairId&&(l=d.selectedCandidatePairId),d.type==="candidate-pair"&&d.state==="succeeded"&&(d.nominated||d.selected)&&(s=d.id)});const u=c.get(l||s||"");if(!u)return;const o=d=>{var v;const p=(v=c.get(d))==null?void 0:v.candidateType;return["host","srflx","prflx","relay"].includes(p)?p:"—"};return o(u.localCandidateId)+" ↔ "+o(u.remoteCandidateId)}function H2(c,l){return[p0([],"Jugador conectado",l),qr(c.hostBuild),"Modo "+c.mode+" · Ruta "+(c.route||"sin datos"),"Aquí · "+zi(c.local),"Anfitrión · "+zi(c.remote),_r(c.stats)].join(`
`)}class Q2{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(l){this.flush(),this._parts.push(l)}append(l){this._pieces.push(l)}flush(){if(this._pieces.length>0){const l=new Uint8Array(this._pieces);this._parts.push(l),this._pieces=[]}}toArrayBuffer(){const l=[];for(const s of this._parts)l.push(s);return Y2(l).buffer}}function Y2(c){let l=0;for(const o of c)l+=o.byteLength;const s=new Uint8Array(l);let u=0;for(const o of c){const d=new Uint8Array(o.buffer,o.byteOffset,o.byteLength);s.set(d,u),u+=o.byteLength}return s}function m0(c){return new G2(c).unpack()}function g0(c){const l=new V2,s=l.pack(c);return s instanceof Promise?s.then(()=>l.getBuffer()):l.getBuffer()}class G2{constructor(l){this.index=0,this.dataBuffer=l,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const l=this.unpack_uint8();if(l<128)return l;if((l^224)<32)return(l^224)-32;let s;if((s=l^160)<=15)return this.unpack_raw(s);if((s=l^176)<=15)return this.unpack_string(s);if((s=l^144)<=15)return this.unpack_array(s);if((s=l^128)<=15)return this.unpack_map(s);switch(l){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return s=this.unpack_uint16(),this.unpack_string(s);case 217:return s=this.unpack_uint32(),this.unpack_string(s);case 218:return s=this.unpack_uint16(),this.unpack_raw(s);case 219:return s=this.unpack_uint32(),this.unpack_raw(s);case 220:return s=this.unpack_uint16(),this.unpack_array(s);case 221:return s=this.unpack_uint32(),this.unpack_array(s);case 222:return s=this.unpack_uint16(),this.unpack_map(s);case 223:return s=this.unpack_uint32(),this.unpack_map(s)}}unpack_uint8(){const l=this.dataView[this.index]&255;return this.index++,l}unpack_uint16(){const l=this.read(2),s=(l[0]&255)*256+(l[1]&255);return this.index+=2,s}unpack_uint32(){const l=this.read(4),s=((l[0]*256+l[1])*256+l[2])*256+l[3];return this.index+=4,s}unpack_uint64(){const l=this.read(8),s=((((((l[0]*256+l[1])*256+l[2])*256+l[3])*256+l[4])*256+l[5])*256+l[6])*256+l[7];return this.index+=8,s}unpack_int8(){const l=this.unpack_uint8();return l<128?l:l-256}unpack_int16(){const l=this.unpack_uint16();return l<32768?l:l-65536}unpack_int32(){const l=this.unpack_uint32();return l<2**31?l:l-2**32}unpack_int64(){const l=this.unpack_uint64();return l<2**63?l:l-2**64}unpack_raw(l){if(this.length<this.index+l)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${l} ${this.length}`);const s=this.dataBuffer.slice(this.index,this.index+l);return this.index+=l,s}unpack_string(l){const s=this.read(l);let u=0,o="",d,p;for(;u<l;)d=s[u],d<160?(p=d,u++):(d^192)<32?(p=(d&31)<<6|s[u+1]&63,u+=2):(d^224)<16?(p=(d&15)<<12|(s[u+1]&63)<<6|s[u+2]&63,u+=3):(p=(d&7)<<18|(s[u+1]&63)<<12|(s[u+2]&63)<<6|s[u+3]&63,u+=4),o+=String.fromCodePoint(p);return this.index+=l,o}unpack_array(l){const s=new Array(l);for(let u=0;u<l;u++)s[u]=this.unpack();return s}unpack_map(l){const s={};for(let u=0;u<l;u++){const o=this.unpack();s[o]=this.unpack()}return s}unpack_float(){const l=this.unpack_uint32(),s=l>>31,u=(l>>23&255)-127,o=l&8388607|8388608;return(s===0?1:-1)*o*2**(u-23)}unpack_double(){const l=this.unpack_uint32(),s=this.unpack_uint32(),u=l>>31,o=(l>>20&2047)-1023,p=(l&1048575|1048576)*2**(o-20)+s*2**(o-52);return(u===0?1:-1)*p}read(l){const s=this.index;if(s+l<=this.length)return this.dataView.subarray(s,s+l);throw new Error("BinaryPackFailure: read index out of range")}}class V2{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(l){if(typeof l=="string")this.pack_string(l);else if(typeof l=="number")Math.floor(l)===l?this.pack_integer(l):this.pack_double(l);else if(typeof l=="boolean")l===!0?this._bufferBuilder.append(195):l===!1&&this._bufferBuilder.append(194);else if(l===void 0)this._bufferBuilder.append(192);else if(typeof l=="object")if(l===null)this._bufferBuilder.append(192);else{const s=l.constructor;if(l instanceof Array){const u=this.pack_array(l);if(u instanceof Promise)return u.then(()=>this._bufferBuilder.flush())}else if(l instanceof ArrayBuffer)this.pack_bin(new Uint8Array(l));else if("BYTES_PER_ELEMENT"in l){const u=l;this.pack_bin(new Uint8Array(u.buffer,u.byteOffset,u.byteLength))}else if(l instanceof Date)this.pack_string(l.toString());else{if(l instanceof Blob)return l.arrayBuffer().then(u=>{this.pack_bin(new Uint8Array(u)),this._bufferBuilder.flush()});if(s==Object||s.toString().startsWith("class")){const u=this.pack_object(l);if(u instanceof Promise)return u.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${s.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof l}" not yet supported`);this._bufferBuilder.flush()}pack_bin(l){const s=l.length;if(s<=15)this.pack_uint8(160+s);else if(s<=65535)this._bufferBuilder.append(218),this.pack_uint16(s);else if(s<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(s);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(l)}pack_string(l){const s=this._textEncoder.encode(l),u=s.length;if(u<=15)this.pack_uint8(176+u);else if(u<=65535)this._bufferBuilder.append(216),this.pack_uint16(u);else if(u<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(u);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(s)}pack_array(l){const s=l.length;if(s<=15)this.pack_uint8(144+s);else if(s<=65535)this._bufferBuilder.append(220),this.pack_uint16(s);else if(s<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(s);else throw new Error("Invalid length");const u=o=>{if(o<s){const d=this.pack(l[o]);return d instanceof Promise?d.then(()=>u(o+1)):u(o+1)}};return u(0)}pack_integer(l){if(l>=-32&&l<=127)this._bufferBuilder.append(l&255);else if(l>=0&&l<=255)this._bufferBuilder.append(204),this.pack_uint8(l);else if(l>=-128&&l<=127)this._bufferBuilder.append(208),this.pack_int8(l);else if(l>=0&&l<=65535)this._bufferBuilder.append(205),this.pack_uint16(l);else if(l>=-32768&&l<=32767)this._bufferBuilder.append(209),this.pack_int16(l);else if(l>=0&&l<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(l);else if(l>=-2147483648&&l<=2147483647)this._bufferBuilder.append(210),this.pack_int32(l);else if(l>=-9223372036854776e3&&l<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(l);else if(l>=0&&l<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(l);else throw new Error("Invalid integer")}pack_double(l){let s=0;l<0&&(s=1,l=-l);const u=Math.floor(Math.log(l)/Math.LN2),o=l/2**u-1,d=Math.floor(o*2**52),p=2**32,v=s<<31|u+1023<<20|d/p&1048575,h=d%p;this._bufferBuilder.append(203),this.pack_int32(v),this.pack_int32(h)}pack_object(l){const s=Object.keys(l),u=s.length;if(u<=15)this.pack_uint8(128+u);else if(u<=65535)this._bufferBuilder.append(222),this.pack_uint16(u);else if(u<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(u);else throw new Error("Invalid length");const o=d=>{if(d<s.length){const p=s[d];if(l.hasOwnProperty(p)){this.pack(p);const v=this.pack(l[p]);if(v instanceof Promise)return v.then(()=>o(d+1))}return o(d+1)}};return o(0)}pack_uint8(l){this._bufferBuilder.append(l)}pack_uint16(l){this._bufferBuilder.append(l>>8),this._bufferBuilder.append(l&255)}pack_uint32(l){const s=l&4294967295;this._bufferBuilder.append((s&4278190080)>>>24),this._bufferBuilder.append((s&16711680)>>>16),this._bufferBuilder.append((s&65280)>>>8),this._bufferBuilder.append(s&255)}pack_uint64(l){const s=l/4294967296,u=l%2**32;this._bufferBuilder.append((s&4278190080)>>>24),this._bufferBuilder.append((s&16711680)>>>16),this._bufferBuilder.append((s&65280)>>>8),this._bufferBuilder.append(s&255),this._bufferBuilder.append((u&4278190080)>>>24),this._bufferBuilder.append((u&16711680)>>>16),this._bufferBuilder.append((u&65280)>>>8),this._bufferBuilder.append(u&255)}pack_int8(l){this._bufferBuilder.append(l&255)}pack_int16(l){this._bufferBuilder.append((l&65280)>>8),this._bufferBuilder.append(l&255)}pack_int32(l){this._bufferBuilder.append(l>>>24&255),this._bufferBuilder.append((l&16711680)>>>16),this._bufferBuilder.append((l&65280)>>>8),this._bufferBuilder.append(l&255)}pack_int64(l){const s=Math.floor(l/4294967296),u=l%2**32;this._bufferBuilder.append((s&4278190080)>>>24),this._bufferBuilder.append((s&16711680)>>>16),this._bufferBuilder.append((s&65280)>>>8),this._bufferBuilder.append(s&255),this._bufferBuilder.append((u&4278190080)>>>24),this._bufferBuilder.append((u&16711680)>>>16),this._bufferBuilder.append((u&65280)>>>8),this._bufferBuilder.append(u&255)}constructor(){this._bufferBuilder=new Q2,this._textEncoder=new TextEncoder}}let y0=!0,v0=!0;function Bl(c,l,s){const u=c.match(l);return u&&u.length>=s&&parseFloat(u[s],10)}function La(c,l,s){if(!c.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Fo("Unable to polyfill events");return}const o=c.RTCPeerConnection.prototype,d=o.addEventListener;o.addEventListener=function(v,h){if(v!==l)return d.apply(this,arguments);const g=S=>{const y=s(S);y&&(h.handleEvent?h.handleEvent(y):h(y))};return this._eventMap=this._eventMap||{},this._eventMap[l]||(this._eventMap[l]=new Map),this._eventMap[l].set(h,g),d.apply(this,[v,g])};const p=o.removeEventListener;o.removeEventListener=function(v,h){if(v!==l||!this._eventMap||!this._eventMap[l])return p.apply(this,arguments);if(!this._eventMap[l].has(h))return p.apply(this,arguments);const g=this._eventMap[l].get(h);return this._eventMap[l].delete(h),this._eventMap[l].size===0&&delete this._eventMap[l],Object.keys(this._eventMap).length===0&&delete this._eventMap,p.apply(this,[v,g])},Object.defineProperty(o,"on"+l,{get(){return this["_on"+l]},set(v){this["_on"+l]&&(this.removeEventListener(l,this["_on"+l]),delete this["_on"+l]),v&&this.addEventListener(l,this["_on"+l]=v)},enumerable:!0,configurable:!0})}function X2(c){return typeof c!="boolean"?new Error("Argument type: "+typeof c+". Please use a boolean."):(y0=c,c?"adapter.js logging disabled":"adapter.js logging enabled")}function Z2(c){return typeof c!="boolean"?new Error("Argument type: "+typeof c+". Please use a boolean."):(v0=!c,"adapter.js deprecation warnings "+(c?"disabled":"enabled"))}function Fo(){if(typeof window=="object"){if(y0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Wo(c,l){v0&&console.warn(c+" is deprecated, please use "+l+" instead.")}function w2(c){const l={browser:null,version:null};if(typeof c>"u"||!c.navigator||!c.navigator.userAgent)return l.browser="Not a browser.",l;const{navigator:s}=c;if(s.userAgentData&&s.userAgentData.brands){const u=s.userAgentData.brands.find(o=>o.brand==="Chromium");if(u){const o=parseInt(u.version,10);if(o>=90)return{browser:"chrome",version:o}}}if(s.mozGetUserMedia)l.browser="firefox",l.version=parseInt(Bl(s.userAgent,/Firefox\/(\d+)\./,1));else if(s.webkitGetUserMedia||c.isSecureContext===!1&&c.webkitRTCPeerConnection)l.browser="chrome",l.version=parseInt(Bl(s.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(c.RTCPeerConnection&&s.userAgent.match(/AppleWebKit\/(\d+)\./))l.browser="safari",l.version=parseInt(Bl(s.userAgent,/AppleWebKit\/(\d+)\./,1)),l.supportsUnifiedPlan=c.RTCRtpTransceiver&&"currentDirection"in c.RTCRtpTransceiver.prototype,l._safariVersion=Bl(s.userAgent,/Version\/(\d+(\.?\d+))/,1);else return l.browser="Not a supported browser.",l;return l}function Ym(c){return Object.prototype.toString.call(c)==="[object Object]"}function b0(c){return Ym(c)?Object.keys(c).reduce(function(l,s){const u=Ym(c[s]),o=u?b0(c[s]):c[s],d=u&&!Object.keys(o).length;return o===void 0||d?l:Object.assign(l,{[s]:o})},{}):c}function Uo(c,l,s){!l||s.has(l.id)||(s.set(l.id,l),Object.keys(l).forEach(u=>{u.endsWith("Id")?Uo(c,c.get(l[u]),s):u.endsWith("Ids")&&l[u].forEach(o=>{Uo(c,c.get(o),s)})}))}function Gm(c,l,s){const u=s?"outbound-rtp":"inbound-rtp",o=new Map;if(l===null)return o;const d=[];return c.forEach(p=>{p.type==="track"&&p.trackIdentifier===l.id&&d.push(p)}),d.forEach(p=>{c.forEach(v=>{v.type===u&&v.trackId===p.id&&Uo(c,v,o)})}),o}const Vm=Fo;function S0(c,l){if(l.version>=64)return;const s=c&&c.navigator;if(!s.mediaDevices)return;const u=function(v){if(typeof v!="object"||v.mandatory||v.optional)return v;const h={};return Object.keys(v).forEach(g=>{if(g==="require"||g==="advanced"||g==="mediaSource")return;const S=typeof v[g]=="object"?v[g]:{ideal:v[g]};S.exact!==void 0&&typeof S.exact=="number"&&(S.min=S.max=S.exact);const y=function(C,E){return C?C+E.charAt(0).toUpperCase()+E.slice(1):E==="deviceId"?"sourceId":E};if(S.ideal!==void 0){h.optional=h.optional||[];let C={};typeof S.ideal=="number"?(C[y("min",g)]=S.ideal,h.optional.push(C),C={},C[y("max",g)]=S.ideal,h.optional.push(C)):(C[y("",g)]=S.ideal,h.optional.push(C))}S.exact!==void 0&&typeof S.exact!="number"?(h.mandatory=h.mandatory||{},h.mandatory[y("",g)]=S.exact):["min","max"].forEach(C=>{S[C]!==void 0&&(h.mandatory=h.mandatory||{},h.mandatory[y(C,g)]=S[C])})}),v.advanced&&(h.optional=(h.optional||[]).concat(v.advanced)),h},o=function(v,h){if(l.version>=61)return h(v);if(v=JSON.parse(JSON.stringify(v)),v&&typeof v.audio=="object"){const g=function(S,y,C){y in S&&!(C in S)&&(S[C]=S[y],delete S[y])};v=JSON.parse(JSON.stringify(v)),g(v.audio,"autoGainControl","googAutoGainControl"),g(v.audio,"noiseSuppression","googNoiseSuppression"),v.audio=u(v.audio)}if(v&&typeof v.video=="object"){let g=v.video.facingMode;g=g&&(typeof g=="object"?g:{ideal:g});const S=l.version<66;if(g&&(g.exact==="user"||g.exact==="environment"||g.ideal==="user"||g.ideal==="environment")&&!(s.mediaDevices.getSupportedConstraints&&s.mediaDevices.getSupportedConstraints().facingMode&&!S)){delete v.video.facingMode;let y;if(g.exact==="environment"||g.ideal==="environment"?y=["back","rear"]:(g.exact==="user"||g.ideal==="user")&&(y=["front"]),y)return s.mediaDevices.enumerateDevices().then(C=>{C=C.filter(R=>R.kind==="videoinput");let E=C.find(R=>y.some(D=>R.label.toLowerCase().includes(D)));return!E&&C.length&&y.includes("back")&&(E=C[C.length-1]),E&&(v.video.deviceId=g.exact?{exact:E.deviceId}:{ideal:E.deviceId}),v.video=u(v.video),Vm("chrome: "+JSON.stringify(v)),h(v)})}v.video=u(v.video)}return Vm("chrome: "+JSON.stringify(v)),h(v)},d=function(v){return l.version>=64?v:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[v.name]||v.name,message:v.message,constraint:v.constraint||v.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},p=function(v,h,g){o(v,S=>{s.webkitGetUserMedia(S,h,y=>{g&&g(d(y))})})};if(s.getUserMedia=p.bind(s),s.mediaDevices.getUserMedia){const v=s.mediaDevices.getUserMedia.bind(s.mediaDevices);s.mediaDevices.getUserMedia=function(h){return o(h,g=>v(g).then(S=>{if(g.audio&&!S.getAudioTracks().length||g.video&&!S.getVideoTracks().length)throw S.getTracks().forEach(y=>{y.stop()}),new DOMException("","NotFoundError");return S},S=>Promise.reject(d(S))))}}}function C0(c){c.MediaStream=c.MediaStream||c.webkitMediaStream}function _0(c,l){if(!(l.version>102))if(typeof c=="object"&&c.RTCPeerConnection&&!("ontrack"in c.RTCPeerConnection.prototype)){Object.defineProperty(c.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(u){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=u)},enumerable:!0,configurable:!0});const s=c.RTCPeerConnection.prototype.setRemoteDescription;c.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=o=>{o.stream.addEventListener("addtrack",d=>{let p;c.RTCPeerConnection.prototype.getReceivers?p=this.getReceivers().find(h=>h.track&&h.track.id===d.track.id):p={track:d.track};const v=new Event("track");v.track=d.track,v.receiver=p,v.transceiver={receiver:p},v.streams=[o.stream],this.dispatchEvent(v)}),o.stream.getTracks().forEach(d=>{let p;c.RTCPeerConnection.prototype.getReceivers?p=this.getReceivers().find(h=>h.track&&h.track.id===d.id):p={track:d};const v=new Event("track");v.track=d,v.receiver=p,v.transceiver={receiver:p},v.streams=[o.stream],this.dispatchEvent(v)})},this.addEventListener("addstream",this._ontrackpoly)),s.apply(this,arguments)}}else La(c,"track",s=>(s.transceiver||Object.defineProperty(s,"transceiver",{value:{receiver:s.receiver}}),s))}function T0(c){if(typeof c=="object"&&c.RTCPeerConnection&&!("getSenders"in c.RTCPeerConnection.prototype)&&"createDTMFSender"in c.RTCPeerConnection.prototype){const l=function(o,d){return{track:d,get dtmf(){return this._dtmf===void 0&&(d.kind==="audio"?this._dtmf=o.createDTMFSender(d):this._dtmf=null),this._dtmf},_pc:o}};if(!c.RTCPeerConnection.prototype.getSenders){c.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const o=c.RTCPeerConnection.prototype.addTrack;c.RTCPeerConnection.prototype.addTrack=function(v,h){let g=o.apply(this,arguments);return g||(g=l(this,v),this._senders.push(g)),g};const d=c.RTCPeerConnection.prototype.removeTrack;c.RTCPeerConnection.prototype.removeTrack=function(v){d.apply(this,arguments);const h=this._senders.indexOf(v);h!==-1&&this._senders.splice(h,1)}}const s=c.RTCPeerConnection.prototype.addStream;c.RTCPeerConnection.prototype.addStream=function(d){this._senders=this._senders||[],s.apply(this,[d]),d.getTracks().forEach(p=>{this._senders.push(l(this,p))})};const u=c.RTCPeerConnection.prototype.removeStream;c.RTCPeerConnection.prototype.removeStream=function(d){this._senders=this._senders||[],u.apply(this,[d]),d.getTracks().forEach(p=>{const v=this._senders.find(h=>h.track===p);v&&this._senders.splice(this._senders.indexOf(v),1)})}}else if(typeof c=="object"&&c.RTCPeerConnection&&"getSenders"in c.RTCPeerConnection.prototype&&"createDTMFSender"in c.RTCPeerConnection.prototype&&c.RTCRtpSender&&!("dtmf"in c.RTCRtpSender.prototype)){const l=c.RTCPeerConnection.prototype.getSenders;c.RTCPeerConnection.prototype.getSenders=function(){const u=l.apply(this,[]);return u.forEach(o=>o._pc=this),u},Object.defineProperty(c.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function E0(c,l){if(l.version>=67||!(typeof c=="object"&&c.RTCPeerConnection&&c.RTCRtpSender&&c.RTCRtpReceiver))return;if(!("getStats"in c.RTCRtpSender.prototype)){const u=c.RTCPeerConnection.prototype.getSenders;u&&(c.RTCPeerConnection.prototype.getSenders=function(){const p=u.apply(this,[]);return p.forEach(v=>v._pc=this),p});const o=c.RTCPeerConnection.prototype.addTrack;o&&(c.RTCPeerConnection.prototype.addTrack=function(){const p=o.apply(this,arguments);return p._pc=this,p}),c.RTCRtpSender.prototype.getStats=function(){const p=this;return this._pc.getStats().then(v=>Gm(v,p.track,!0))}}if(!("getStats"in c.RTCRtpReceiver.prototype)){const u=c.RTCPeerConnection.prototype.getReceivers;u&&(c.RTCPeerConnection.prototype.getReceivers=function(){const d=u.apply(this,[]);return d.forEach(p=>p._pc=this),d}),La(c,"track",o=>(o.receiver._pc=o.srcElement,o)),c.RTCRtpReceiver.prototype.getStats=function(){const d=this;return this._pc.getStats().then(p=>Gm(p,d.track,!1))}}if(!("getStats"in c.RTCRtpSender.prototype&&"getStats"in c.RTCRtpReceiver.prototype))return;const s=c.RTCPeerConnection.prototype.getStats;c.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof c.MediaStreamTrack){const o=arguments[0];let d,p,v;return this.getSenders().forEach(h=>{h.track===o&&(d?v=!0:d=h)}),this.getReceivers().forEach(h=>(h.track===o&&(p?v=!0:p=h),h.track===o)),v||d&&p?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):d?d.getStats():p?p.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return s.apply(this,arguments)}}function x0(c){c.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(p=>this._shimmedLocalStreams[p][0])};const l=c.RTCPeerConnection.prototype.addTrack;c.RTCPeerConnection.prototype.addTrack=function(p,v){if(!v)return l.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const h=l.apply(this,arguments);return this._shimmedLocalStreams[v.id]?this._shimmedLocalStreams[v.id].indexOf(h)===-1&&this._shimmedLocalStreams[v.id].push(h):this._shimmedLocalStreams[v.id]=[v,h],h};const s=c.RTCPeerConnection.prototype.addStream;c.RTCPeerConnection.prototype.addStream=function(p){this._shimmedLocalStreams=this._shimmedLocalStreams||{},p.getTracks().forEach(g=>{if(this.getSenders().find(y=>y.track===g))throw new DOMException("Track already exists.","InvalidAccessError")});const v=this.getSenders();s.apply(this,arguments);const h=this.getSenders().filter(g=>v.indexOf(g)===-1);this._shimmedLocalStreams[p.id]=[p].concat(h)};const u=c.RTCPeerConnection.prototype.removeStream;c.RTCPeerConnection.prototype.removeStream=function(p){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[p.id],u.apply(this,arguments)};const o=c.RTCPeerConnection.prototype.removeTrack;c.RTCPeerConnection.prototype.removeTrack=function(p){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},p&&Object.keys(this._shimmedLocalStreams).forEach(v=>{const h=this._shimmedLocalStreams[v].indexOf(p);h!==-1&&this._shimmedLocalStreams[v].splice(h,1),this._shimmedLocalStreams[v].length===1&&delete this._shimmedLocalStreams[v]}),o.apply(this,arguments)}}function R0(c,l){if(!c.RTCPeerConnection)return;if(c.RTCPeerConnection.prototype.addTrack&&l.version>=65)return x0(c);const s=c.RTCPeerConnection.prototype.getLocalStreams;c.RTCPeerConnection.prototype.getLocalStreams=function(){const S=s.apply(this);return this._reverseStreams=this._reverseStreams||{},S.map(y=>this._reverseStreams[y.id])};const u=c.RTCPeerConnection.prototype.addStream;c.RTCPeerConnection.prototype.addStream=function(S){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},S.getTracks().forEach(y=>{if(this.getSenders().find(E=>E.track===y))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[S.id]){const y=new c.MediaStream(S.getTracks());this._streams[S.id]=y,this._reverseStreams[y.id]=S,S=y}u.apply(this,[S])};const o=c.RTCPeerConnection.prototype.removeStream;c.RTCPeerConnection.prototype.removeStream=function(S){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},o.apply(this,[this._streams[S.id]||S]),delete this._reverseStreams[this._streams[S.id]?this._streams[S.id].id:S.id],delete this._streams[S.id]},c.RTCPeerConnection.prototype.addTrack=function(S,y){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const C=[].slice.call(arguments,1);if(C.length!==1||!C[0].getTracks().find(D=>D===S))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(D=>D.track===S))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const R=this._streams[y.id];if(R)R.addTrack(S),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const D=new c.MediaStream([S]);this._streams[y.id]=D,this._reverseStreams[D.id]=y,this.addStream(D)}return this.getSenders().find(D=>D.track===S)};function d(g,S){let y=S.sdp;return Object.keys(g._reverseStreams||[]).forEach(C=>{const E=g._reverseStreams[C],R=g._streams[E.id];y=y.replace(new RegExp(R.id,"g"),E.id)}),new RTCSessionDescription({type:S.type,sdp:y})}function p(g,S){let y=S.sdp;return Object.keys(g._reverseStreams||[]).forEach(C=>{const E=g._reverseStreams[C],R=g._streams[E.id];y=y.replace(new RegExp(E.id,"g"),R.id)}),new RTCSessionDescription({type:S.type,sdp:y})}["createOffer","createAnswer"].forEach(function(g){const S=c.RTCPeerConnection.prototype[g],y={[g](){const C=arguments;return arguments.length&&typeof arguments[0]=="function"?S.apply(this,[R=>{const D=d(this,R);C[0].apply(null,[D])},R=>{C[1]&&C[1].apply(null,R)},arguments[2]]):S.apply(this,arguments).then(R=>d(this,R))}};c.RTCPeerConnection.prototype[g]=y[g]});const v=c.RTCPeerConnection.prototype.setLocalDescription;c.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?v.apply(this,arguments):(arguments[0]=p(this,arguments[0]),v.apply(this,arguments))};const h=Object.getOwnPropertyDescriptor(c.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(c.RTCPeerConnection.prototype,"localDescription",{get(){const g=h.get.apply(this);return g.type===""?g:d(this,g)}}),c.RTCPeerConnection.prototype.removeTrack=function(S){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!S._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(S._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let C;Object.keys(this._streams).forEach(E=>{this._streams[E].getTracks().find(D=>S.track===D)&&(C=this._streams[E])}),C&&(C.getTracks().length===1?this.removeStream(this._reverseStreams[C.id]):C.removeTrack(S.track),this.dispatchEvent(new Event("negotiationneeded")))}}function qo(c,l){!c.RTCPeerConnection&&c.webkitRTCPeerConnection&&(c.RTCPeerConnection=c.webkitRTCPeerConnection),c.RTCPeerConnection&&l.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(s){const u=c.RTCPeerConnection.prototype[s],o={[s](){return arguments[0]=new(s==="addIceCandidate"?c.RTCIceCandidate:c.RTCSessionDescription)(arguments[0]),u.apply(this,arguments)}};c.RTCPeerConnection.prototype[s]=o[s]})}function M0(c,l){l.version>102||La(c,"negotiationneeded",s=>{const u=s.target;if(!((l.version<72||u.getConfiguration&&u.getConfiguration().sdpSemantics==="plan-b")&&u.signalingState!=="stable"))return s})}const Xm=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:M0,shimAddTrackRemoveTrack:R0,shimAddTrackRemoveTrackWithNative:x0,shimGetSendersWithDtmf:T0,shimGetUserMedia:S0,shimMediaStream:C0,shimOnTrack:_0,shimPeerConnection:qo,shimSenderReceiverGetStats:E0},Symbol.toStringTag,{value:"Module"}));function O0(c,l){const s=c&&c.navigator;if(!s.mediaDevices)return;const u=c&&c.MediaStreamTrack;if(s.getUserMedia=function(o,d,p){Wo("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),s.mediaDevices.getUserMedia(o).then(d,p)},!(l.version>55&&"autoGainControl"in s.mediaDevices.getSupportedConstraints())){const o=function(p,v,h){v in p&&!(h in p)&&(p[h]=p[v],delete p[v])},d=s.mediaDevices.getUserMedia.bind(s.mediaDevices);if(s.mediaDevices.getUserMedia=function(p){return typeof p=="object"&&typeof p.audio=="object"&&(p=JSON.parse(JSON.stringify(p)),o(p.audio,"autoGainControl","mozAutoGainControl"),o(p.audio,"noiseSuppression","mozNoiseSuppression")),d(p)},u&&u.prototype.getSettings){const p=u.prototype.getSettings;u.prototype.getSettings=function(){const v=p.apply(this,arguments);return o(v,"mozAutoGainControl","autoGainControl"),o(v,"mozNoiseSuppression","noiseSuppression"),v}}if(u&&u.prototype.applyConstraints){const p=u.prototype.applyConstraints;u.prototype.applyConstraints=function(v){return this.kind==="audio"&&typeof v=="object"&&(v=JSON.parse(JSON.stringify(v)),o(v,"autoGainControl","mozAutoGainControl"),o(v,"noiseSuppression","mozNoiseSuppression")),p.apply(this,[v])}}}}function P2(c,l){c.navigator.mediaDevices&&(c.navigator.mediaDevices&&"getDisplayMedia"in c.navigator.mediaDevices||(c.navigator.mediaDevices.getDisplayMedia=function(u){if(!(u&&u.video)){const o=new DOMException("getDisplayMedia without video constraints is undefined");return o.name="NotFoundError",o.code=8,Promise.reject(o)}return u.video===!0?u.video={mediaSource:l}:u.video.mediaSource=l,c.navigator.mediaDevices.getUserMedia(u)}))}function N0(c){typeof c=="object"&&c.RTCTrackEvent&&"receiver"in c.RTCTrackEvent.prototype&&!("transceiver"in c.RTCTrackEvent.prototype)&&Object.defineProperty(c.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Lo(c,l){typeof c!="object"||!(c.RTCPeerConnection||c.mozRTCPeerConnection)||(!c.RTCPeerConnection&&c.mozRTCPeerConnection&&(c.RTCPeerConnection=c.mozRTCPeerConnection),l.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(s){const u=c.RTCPeerConnection.prototype[s],o={[s](){return arguments[0]=new(s==="addIceCandidate"?c.RTCIceCandidate:c.RTCSessionDescription)(arguments[0]),u.apply(this,arguments)}};c.RTCPeerConnection.prototype[s]=o[s]}))}function A0(c,l){if(typeof c!="object"||!(c.RTCPeerConnection||c.mozRTCPeerConnection)||l.version>=151)return;const s={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},u=c.RTCPeerConnection.prototype.getStats;c.RTCPeerConnection.prototype.getStats=function(){const[d,p,v]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):u.apply(this,[d||null]).then(h=>{if(l.version<53&&!p)try{h.forEach(g=>{g.type=s[g.type]||g.type})}catch(g){if(g.name!=="TypeError")throw g;h.forEach((S,y)=>{h.set(y,Object.assign({},S,{type:s[S.type]||S.type}))})}return h}).then(p,v)}}function j0(c){if(!(typeof c=="object"&&c.RTCPeerConnection&&c.RTCRtpSender)||c.RTCRtpSender&&"getStats"in c.RTCRtpSender.prototype)return;const l=c.RTCPeerConnection.prototype.getSenders;l&&(c.RTCPeerConnection.prototype.getSenders=function(){const o=l.apply(this,[]);return o.forEach(d=>d._pc=this),o});const s=c.RTCPeerConnection.prototype.addTrack;s&&(c.RTCPeerConnection.prototype.addTrack=function(){const o=s.apply(this,arguments);return o._pc=this,o}),c.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function z0(c){if(!(typeof c=="object"&&c.RTCPeerConnection&&c.RTCRtpSender)||c.RTCRtpSender&&"getStats"in c.RTCRtpReceiver.prototype)return;const l=c.RTCPeerConnection.prototype.getReceivers;l&&(c.RTCPeerConnection.prototype.getReceivers=function(){const u=l.apply(this,[]);return u.forEach(o=>o._pc=this),u}),La(c,"track",s=>(s.receiver._pc=s.srcElement,s)),c.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function D0(c){!c.RTCPeerConnection||"removeStream"in c.RTCPeerConnection.prototype||(c.RTCPeerConnection.prototype.removeStream=function(s){Wo("removeStream","removeTrack"),this.getSenders().forEach(u=>{u.track&&s.getTracks().includes(u.track)&&this.removeTrack(u)})})}function U0(c){c.DataChannel&&!c.RTCDataChannel&&(c.RTCDataChannel=c.DataChannel)}function q0(c,l){if(!(typeof c=="object"&&c.RTCPeerConnection)||l.version>=110)return;const s=c.RTCPeerConnection.prototype.addTransceiver;s&&(c.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let o=arguments[1]&&arguments[1].sendEncodings;o===void 0&&(o=[]),o=[...o];const d=o.length>0;d&&o.forEach(v=>{if("rid"in v&&!/^[a-z0-9]{0,16}$/i.test(v.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in v&&!(parseFloat(v.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in v&&!(parseFloat(v.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const p=s.apply(this,arguments);if(d){const{sender:v}=p,h=v.getParameters();(!("encodings"in h)||h.encodings.length===1&&Object.keys(h.encodings[0]).length===0)&&(h.encodings=o,v.sendEncodings=o,this.setParametersPromises.push(v.setParameters(h).then(()=>{delete v.sendEncodings}).catch(()=>{delete v.sendEncodings})))}return p})}function L0(c,l){if(!(typeof c=="object"&&c.RTCRtpSender)||l.version>=110)return;const s=c.RTCRtpSender.prototype.getParameters;s&&(c.RTCRtpSender.prototype.getParameters=function(){const o=s.apply(this,arguments);return"encodings"in o||(o.encodings=[].concat(this.sendEncodings||[{}])),o})}function B0(c,l){if(!(typeof c=="object"&&c.RTCPeerConnection)||l.version>=110)return;const s=c.RTCPeerConnection.prototype.createOffer;c.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>s.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):s.apply(this,arguments)}}function k0(c,l){if(!(typeof c=="object"&&c.RTCPeerConnection)||l.version>=110)return;const s=c.RTCPeerConnection.prototype.createAnswer;c.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>s.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):s.apply(this,arguments)}}const Zm=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:q0,shimCreateAnswer:k0,shimCreateOffer:B0,shimGetDisplayMedia:P2,shimGetParameters:L0,shimGetStats:A0,shimGetUserMedia:O0,shimOnTrack:N0,shimPeerConnection:Lo,shimRTCDataChannel:U0,shimReceiverGetStats:z0,shimRemoveStream:D0,shimSenderGetStats:j0},Symbol.toStringTag,{value:"Module"}));function H0(c){if(!(typeof c!="object"||!c.RTCPeerConnection)){if("getLocalStreams"in c.RTCPeerConnection.prototype||(c.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in c.RTCPeerConnection.prototype)){const l=c.RTCPeerConnection.prototype.addTrack;c.RTCPeerConnection.prototype.addStream=function(u){this._localStreams||(this._localStreams=[]),this._localStreams.includes(u)||this._localStreams.push(u),u.getAudioTracks().forEach(o=>l.call(this,o,u)),u.getVideoTracks().forEach(o=>l.call(this,o,u))},c.RTCPeerConnection.prototype.addTrack=function(u,...o){return o&&o.forEach(d=>{this._localStreams?this._localStreams.includes(d)||this._localStreams.push(d):this._localStreams=[d]}),l.apply(this,arguments)}}"removeStream"in c.RTCPeerConnection.prototype||(c.RTCPeerConnection.prototype.removeStream=function(s){this._localStreams||(this._localStreams=[]);const u=this._localStreams.indexOf(s);if(u===-1)return;this._localStreams.splice(u,1);const o=s.getTracks();this.getSenders().forEach(d=>{o.includes(d.track)&&this.removeTrack(d)})})}}function Q0(c){if(!(typeof c!="object"||!c.RTCPeerConnection)&&("getRemoteStreams"in c.RTCPeerConnection.prototype||(c.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in c.RTCPeerConnection.prototype))){Object.defineProperty(c.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(s){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=s),this.addEventListener("track",this._onaddstreampoly=u=>{u.streams.forEach(o=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(o))return;this._remoteStreams.push(o);const d=new Event("addstream");d.stream=o,this.dispatchEvent(d)})})}});const l=c.RTCPeerConnection.prototype.setRemoteDescription;c.RTCPeerConnection.prototype.setRemoteDescription=function(){const u=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(o){o.streams.forEach(d=>{if(u._remoteStreams||(u._remoteStreams=[]),u._remoteStreams.indexOf(d)>=0)return;u._remoteStreams.push(d);const p=new Event("addstream");p.stream=d,u.dispatchEvent(p)})}),l.apply(u,arguments)}}}function Y0(c){if(typeof c!="object"||!c.RTCPeerConnection)return;const l=c.RTCPeerConnection.prototype,s=l.createOffer,u=l.createAnswer,o=l.setLocalDescription,d=l.setRemoteDescription,p=l.addIceCandidate;l.createOffer=function(g,S){const y=arguments.length>=2?arguments[2]:arguments[0],C=s.apply(this,[y]);return S?(C.then(g,S),Promise.resolve()):C},l.createAnswer=function(g,S){const y=arguments.length>=2?arguments[2]:arguments[0],C=u.apply(this,[y]);return S?(C.then(g,S),Promise.resolve()):C};let v=function(h,g,S){const y=o.apply(this,[h]);return S?(y.then(g,S),Promise.resolve()):y};l.setLocalDescription=v,v=function(h,g,S){const y=d.apply(this,[h]);return S?(y.then(g,S),Promise.resolve()):y},l.setRemoteDescription=v,v=function(h,g,S){const y=p.apply(this,[h]);return S?(y.then(g,S),Promise.resolve()):y},l.addIceCandidate=v}function G0(c){const l=c&&c.navigator;if(l.mediaDevices&&l.mediaDevices.getUserMedia){const s=l.mediaDevices,u=s.getUserMedia.bind(s);l.mediaDevices.getUserMedia=o=>u(V0(o))}!l.getUserMedia&&l.mediaDevices&&l.mediaDevices.getUserMedia&&(l.getUserMedia=(function(u,o,d){l.mediaDevices.getUserMedia(u).then(o,d)}).bind(l))}function V0(c){return c&&c.video!==void 0?Object.assign({},c,{video:b0(c.video)}):c}function X0(c){if(!c.RTCPeerConnection)return;const l=c.RTCPeerConnection;c.RTCPeerConnection=function(u,o){if(u&&u.iceServers){const d=[];for(let p=0;p<u.iceServers.length;p++){let v=u.iceServers[p];v.urls===void 0&&v.url?(Wo("RTCIceServer.url","RTCIceServer.urls"),v=JSON.parse(JSON.stringify(v)),v.urls=v.url,delete v.url,d.push(v)):d.push(u.iceServers[p])}u.iceServers=d}return new l(u,o)},c.RTCPeerConnection.prototype=l.prototype,"generateCertificate"in l&&Object.defineProperty(c.RTCPeerConnection,"generateCertificate",{get(){return l.generateCertificate}})}function Z0(c){typeof c=="object"&&c.RTCTrackEvent&&"receiver"in c.RTCTrackEvent.prototype&&!("transceiver"in c.RTCTrackEvent.prototype)&&Object.defineProperty(c.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function w0(c){const l=c.RTCPeerConnection.prototype.createOffer;c.RTCPeerConnection.prototype.createOffer=function(u){if(u){typeof u.offerToReceiveAudio<"u"&&(u.offerToReceiveAudio=!!u.offerToReceiveAudio);const o=this.getTransceivers().find(p=>p.receiver.track.kind==="audio");u.offerToReceiveAudio===!1&&o?o.direction==="sendrecv"?o.setDirection?o.setDirection("sendonly"):o.direction="sendonly":o.direction==="recvonly"&&(o.setDirection?o.setDirection("inactive"):o.direction="inactive"):u.offerToReceiveAudio===!0&&!o&&this.addTransceiver("audio",{direction:"recvonly"}),typeof u.offerToReceiveVideo<"u"&&(u.offerToReceiveVideo=!!u.offerToReceiveVideo);const d=this.getTransceivers().find(p=>p.receiver.track.kind==="video");u.offerToReceiveVideo===!1&&d?d.direction==="sendrecv"?d.setDirection?d.setDirection("sendonly"):d.direction="sendonly":d.direction==="recvonly"&&(d.setDirection?d.setDirection("inactive"):d.direction="inactive"):u.offerToReceiveVideo===!0&&!d&&this.addTransceiver("video",{direction:"recvonly"})}return l.apply(this,arguments)}}function P0(c){typeof c!="object"||c.AudioContext||(c.AudioContext=c.webkitAudioContext)}const wm=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:P0,shimCallbacksAPI:Y0,shimConstraints:V0,shimCreateOfferLegacy:w0,shimGetUserMedia:G0,shimLocalStreamsAPI:H0,shimRTCIceServerUrls:X0,shimRemoteStreamsAPI:Q0,shimTrackEventTransceiver:Z0},Symbol.toStringTag,{value:"Module"}));var To={exports:{}},Pm;function K2(){return Pm||(Pm=1,(function(c){const l={};l.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},l.localCName=l.generateIdentifier(),l.splitLines=function(s){return s.trim().split(`
`).map(u=>u.trim())},l.splitSections=function(s){return s.split(`
m=`).map((o,d)=>(d>0?"m="+o:o).trim()+`\r
`)},l.getDescription=function(s){const u=l.splitSections(s);return u&&u[0]},l.getMediaSections=function(s){const u=l.splitSections(s);return u.shift(),u},l.matchPrefix=function(s,u){return l.splitLines(s).filter(o=>o.indexOf(u)===0)},l.parseCandidate=function(s){let u;s.indexOf("a=candidate:")===0?u=s.substring(12).split(" "):u=s.substring(10).split(" ");const o={foundation:u[0],component:{1:"rtp",2:"rtcp"}[u[1]]||u[1],protocol:u[2].toLowerCase(),priority:parseInt(u[3],10),ip:u[4],address:u[4],port:parseInt(u[5],10),type:u[7]};for(let d=8;d<u.length;d+=2)switch(u[d]){case"raddr":o.relatedAddress=u[d+1];break;case"rport":o.relatedPort=parseInt(u[d+1],10);break;case"tcptype":o.tcpType=u[d+1];break;case"ufrag":o.ufrag=u[d+1],o.usernameFragment=u[d+1];break;default:o[u[d]]===void 0&&(o[u[d]]=u[d+1]);break}return o},l.writeCandidate=function(s){const u=[];u.push(s.foundation);const o=s.component;o==="rtp"?u.push(1):o==="rtcp"?u.push(2):u.push(o),u.push(s.protocol.toUpperCase()),u.push(s.priority),u.push(s.address||s.ip),u.push(s.port);const d=s.type;return u.push("typ"),u.push(d),d!=="host"&&s.relatedAddress&&s.relatedPort!==void 0&&(u.push("raddr"),u.push(s.relatedAddress),u.push("rport"),u.push(s.relatedPort)),s.tcpType&&s.protocol.toLowerCase()==="tcp"&&(u.push("tcptype"),u.push(s.tcpType)),(s.usernameFragment||s.ufrag)&&(u.push("ufrag"),u.push(s.usernameFragment||s.ufrag)),"candidate:"+u.join(" ")},l.parseIceOptions=function(s){return s.substring(14).split(" ")},l.parseRtpMap=function(s){let u=s.substring(9).split(" ");const o={payloadType:parseInt(u.shift(),10)};return u=u[0].split("/"),o.name=u[0],o.clockRate=parseInt(u[1],10),o.channels=u.length===3?parseInt(u[2],10):1,o.numChannels=o.channels,o},l.writeRtpMap=function(s){let u=s.payloadType;s.preferredPayloadType!==void 0&&(u=s.preferredPayloadType);const o=s.channels||s.numChannels||1;return"a=rtpmap:"+u+" "+s.name+"/"+s.clockRate+(o!==1?"/"+o:"")+`\r
`},l.parseExtmap=function(s){const u=s.substring(9).split(" ");return{id:parseInt(u[0],10),direction:u[0].indexOf("/")>0?u[0].split("/")[1]:"sendrecv",uri:u[1],attributes:u.slice(2).join(" ")}},l.writeExtmap=function(s){return"a=extmap:"+(s.id||s.preferredId)+(s.direction&&s.direction!=="sendrecv"?"/"+s.direction:"")+" "+s.uri+(s.attributes?" "+s.attributes:"")+`\r
`},l.parseFmtp=function(s){const u={},o=s.substring(s.indexOf(" ")+1).split(";");for(let d=0;d<o.length;d++){const[p,...v]=o[d].trim().split("=");u[p.trim()]=v.length?v.join("="):void 0}return u},l.writeFmtp=function(s){let u="",o=s.payloadType;if(s.preferredPayloadType!==void 0&&(o=s.preferredPayloadType),s.parameters&&Object.keys(s.parameters).length){const d=[];Object.keys(s.parameters).forEach(p=>{s.parameters[p]!==void 0?d.push(p+"="+s.parameters[p]):d.push(p)}),u+="a=fmtp:"+o+" "+d.join(";")+`\r
`}return u},l.parseRtcpFb=function(s){const u=s.substring(s.indexOf(" ")+1).split(" ");return{type:u.shift(),parameter:u.join(" ")}},l.writeRtcpFb=function(s){let u="",o=s.payloadType;return s.preferredPayloadType!==void 0&&(o=s.preferredPayloadType),s.rtcpFeedback&&s.rtcpFeedback.length&&s.rtcpFeedback.forEach(d=>{u+="a=rtcp-fb:"+o+" "+d.type+(d.parameter&&d.parameter.length?" "+d.parameter:"")+`\r
`}),u},l.parseSsrcMedia=function(s){const u=s.indexOf(" "),o={ssrc:parseInt(s.substring(7,u),10)},d=s.indexOf(":",u);return d>-1?(o.attribute=s.substring(u+1,d),o.value=s.substring(d+1)):o.attribute=s.substring(u+1),o},l.parseSsrcGroup=function(s){const u=s.substring(13).split(" ");return{semantics:u.shift(),ssrcs:u.map(o=>parseInt(o,10))}},l.getMid=function(s){const u=l.matchPrefix(s,"a=mid:")[0];if(u)return u.substring(6)},l.parseFingerprint=function(s){const u=s.substring(14).split(" ");return{algorithm:u[0].toLowerCase(),value:u[1].toUpperCase()}},l.getDtlsParameters=function(s,u){return{role:"auto",fingerprints:l.matchPrefix(s+u,"a=fingerprint:").map(l.parseFingerprint)}},l.writeDtlsParameters=function(s,u){let o="a=setup:"+u+`\r
`;return s.fingerprints.forEach(d=>{o+="a=fingerprint:"+d.algorithm+" "+d.value+`\r
`}),o},l.parseCryptoLine=function(s){const u=s.substring(9).split(" ");return{tag:parseInt(u[0],10),cryptoSuite:u[1],keyParams:u[2],sessionParams:u.slice(3)}},l.writeCryptoLine=function(s){return"a=crypto:"+s.tag+" "+s.cryptoSuite+" "+(typeof s.keyParams=="object"?l.writeCryptoKeyParams(s.keyParams):s.keyParams)+(s.sessionParams?" "+s.sessionParams.join(" "):"")+`\r
`},l.parseCryptoKeyParams=function(s){if(s.indexOf("inline:")!==0)return null;const u=s.substring(7).split("|");return{keyMethod:"inline",keySalt:u[0],lifeTime:u[1],mkiValue:u[2]?u[2].split(":")[0]:void 0,mkiLength:u[2]?u[2].split(":")[1]:void 0}},l.writeCryptoKeyParams=function(s){return s.keyMethod+":"+s.keySalt+(s.lifeTime?"|"+s.lifeTime:"")+(s.mkiValue&&s.mkiLength?"|"+s.mkiValue+":"+s.mkiLength:"")},l.getCryptoParameters=function(s,u){return l.matchPrefix(s+u,"a=crypto:").map(l.parseCryptoLine)},l.getIceParameters=function(s,u){const o=l.matchPrefix(s+u,"a=ice-ufrag:")[0],d=l.matchPrefix(s+u,"a=ice-pwd:")[0];return o&&d?{usernameFragment:o.substring(12),password:d.substring(10)}:null},l.writeIceParameters=function(s){let u="a=ice-ufrag:"+s.usernameFragment+`\r
a=ice-pwd:`+s.password+`\r
`;return s.iceLite&&(u+=`a=ice-lite\r
`),u},l.parseRtpParameters=function(s){const u={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},d=l.splitLines(s)[0].split(" ");u.profile=d[2];for(let v=3;v<d.length;v++){const h=d[v],g=l.matchPrefix(s,"a=rtpmap:"+h+" ")[0];if(g){const S=l.parseRtpMap(g),y=l.matchPrefix(s,"a=fmtp:"+h+" ");switch(S.parameters=y.length?l.parseFmtp(y[0]):{},S.rtcpFeedback=l.matchPrefix(s,"a=rtcp-fb:"+h+" ").map(l.parseRtcpFb),u.codecs.push(S),S.name.toUpperCase()){case"RED":case"ULPFEC":u.fecMechanisms.push(S.name.toUpperCase());break}}}l.matchPrefix(s,"a=extmap:").forEach(v=>{u.headerExtensions.push(l.parseExtmap(v))});const p=l.matchPrefix(s,"a=rtcp-fb:* ").map(l.parseRtcpFb);return u.codecs.forEach(v=>{p.forEach(h=>{v.rtcpFeedback.find(S=>S.type===h.type&&S.parameter===h.parameter)||v.rtcpFeedback.push(h)})}),u},l.writeRtpDescription=function(s,u){let o="";o+="m="+s+" ",o+=u.codecs.length>0?"9":"0",o+=" "+(u.profile||"UDP/TLS/RTP/SAVPF")+" ",o+=u.codecs.map(p=>p.preferredPayloadType!==void 0?p.preferredPayloadType:p.payloadType).join(" ")+`\r
`,o+=`c=IN IP4 0.0.0.0\r
`,o+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,u.codecs.forEach(p=>{o+=l.writeRtpMap(p),o+=l.writeFmtp(p),o+=l.writeRtcpFb(p)});let d=0;return u.codecs.forEach(p=>{p.maxptime>d&&(d=p.maxptime)}),d>0&&(o+="a=maxptime:"+d+`\r
`),u.headerExtensions&&u.headerExtensions.forEach(p=>{o+=l.writeExtmap(p)}),o},l.parseRtpEncodingParameters=function(s){const u=[],o=l.parseRtpParameters(s),d=o.fecMechanisms.indexOf("RED")!==-1,p=o.fecMechanisms.indexOf("ULPFEC")!==-1,v=l.matchPrefix(s,"a=ssrc:").map(C=>l.parseSsrcMedia(C)).filter(C=>C.attribute==="cname"),h=v.length>0&&v[0].ssrc;let g;const S=l.matchPrefix(s,"a=ssrc-group:FID").map(C=>C.substring(17).split(" ").map(R=>parseInt(R,10)));S.length>0&&S[0].length>1&&S[0][0]===h&&(g=S[0][1]),o.codecs.forEach(C=>{if(C.name.toUpperCase()==="RTX"&&C.parameters.apt){let E={ssrc:h,codecPayloadType:parseInt(C.parameters.apt,10)};h&&g&&(E.rtx={ssrc:g}),u.push(E),d&&(E=JSON.parse(JSON.stringify(E)),E.fec={ssrc:h,mechanism:p?"red+ulpfec":"red"},u.push(E))}}),u.length===0&&h&&u.push({ssrc:h});let y=l.matchPrefix(s,"b=");return y.length&&(y[0].indexOf("b=TIAS:")===0?y=parseInt(y[0].substring(7),10):y[0].indexOf("b=AS:")===0?y=parseInt(y[0].substring(5),10)*1e3*.95-2e3*8:y=void 0,u.forEach(C=>{C.maxBitrate=y})),u},l.parseRtcpParameters=function(s){const u={},o=l.matchPrefix(s,"a=ssrc:").map(v=>l.parseSsrcMedia(v)).filter(v=>v.attribute==="cname")[0];o&&(u.cname=o.value,u.ssrc=o.ssrc);const d=l.matchPrefix(s,"a=rtcp-rsize");u.reducedSize=d.length>0,u.compound=d.length===0;const p=l.matchPrefix(s,"a=rtcp-mux");return u.mux=p.length>0,u},l.writeRtcpParameters=function(s){let u="";return s.reducedSize&&(u+=`a=rtcp-rsize\r
`),s.mux&&(u+=`a=rtcp-mux\r
`),s.ssrc!==void 0&&s.cname&&(u+="a=ssrc:"+s.ssrc+" cname:"+s.cname+`\r
`),u},l.parseMsid=function(s){let u;const o=l.matchPrefix(s,"a=msid:");if(o.length===1)return u=o[0].substring(7).split(" "),{stream:u[0],track:u[1]};const d=l.matchPrefix(s,"a=ssrc:").map(p=>l.parseSsrcMedia(p)).filter(p=>p.attribute==="msid");if(d.length>0)return u=d[0].value.split(" "),{stream:u[0],track:u[1]}},l.parseSctpDescription=function(s){const u=l.parseMLine(s),o=l.matchPrefix(s,"a=max-message-size:");let d;o.length>0&&(d=parseInt(o[0].substring(19),10)),isNaN(d)&&(d=65536);const p=l.matchPrefix(s,"a=sctp-port:");if(p.length>0)return{port:parseInt(p[0].substring(12),10),protocol:u.fmt,maxMessageSize:d};const v=l.matchPrefix(s,"a=sctpmap:");if(v.length>0){const h=v[0].substring(10).split(" ");return{port:parseInt(h[0],10),protocol:h[1],maxMessageSize:d}}},l.writeSctpDescription=function(s,u){let o=[];return s.protocol!=="DTLS/SCTP"?o=["m="+s.kind+" 9 "+s.protocol+" "+u.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+u.port+`\r
`]:o=["m="+s.kind+" 9 "+s.protocol+" "+u.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+u.port+" "+u.protocol+` 65535\r
`],u.maxMessageSize!==void 0&&o.push("a=max-message-size:"+u.maxMessageSize+`\r
`),o.join("")},l.generateSessionId=function(){return Math.random().toString().substr(2,22)},l.writeSessionBoilerplate=function(s,u,o){let d;const p=u!==void 0?u:2;return s?d=s:d=l.generateSessionId(),`v=0\r
o=`+(o||"thisisadapterortc")+" "+d+" "+p+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},l.getDirection=function(s,u){const o=l.splitLines(s);for(let d=0;d<o.length;d++)switch(o[d]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return o[d].substring(2)}return u?l.getDirection(u):"sendrecv"},l.getKind=function(s){return l.splitLines(s)[0].split(" ")[0].substring(2)},l.isRejected=function(s){return s.split(" ",2)[1]==="0"},l.parseMLine=function(s){const o=l.splitLines(s)[0].substring(2).split(" ");return{kind:o[0],port:parseInt(o[1],10),protocol:o[2],fmt:o.slice(3).join(" ")}},l.parseOLine=function(s){const o=l.matchPrefix(s,"o=")[0].substring(2).split(" ");return{username:o[0],sessionId:o[1],sessionVersion:parseInt(o[2],10),netType:o[3],addressType:o[4],address:o[5]}},l.isValidSDP=function(s){if(typeof s!="string"||s.length===0)return!1;const u=l.splitLines(s);for(let o=0;o<u.length;o++)if(u[o].length<2||u[o].charAt(1)!=="=")return!1;return!0},c.exports=l})(To)),To.exports}var K0=K2();const qi=s0(K0),J2=_1({__proto__:null,default:qi},[K0]);function Tr(c){if(!c.RTCIceCandidate||c.RTCIceCandidate&&"foundation"in c.RTCIceCandidate.prototype)return;const l=c.RTCIceCandidate;c.RTCIceCandidate=function(u){if(typeof u=="object"&&u.candidate&&u.candidate.indexOf("a=")===0&&(u=JSON.parse(JSON.stringify(u)),u.candidate=u.candidate.substring(2)),u.candidate&&u.candidate.length){const o=new l(u),d=qi.parseCandidate(u.candidate);for(const p in d)p in o||Object.defineProperty(o,p,{value:d[p]});return o.toJSON=function(){return{candidate:o.candidate,sdpMid:o.sdpMid,sdpMLineIndex:o.sdpMLineIndex,usernameFragment:o.usernameFragment}},o}return new l(u)},c.RTCIceCandidate.prototype=l.prototype,La(c,"icecandidate",s=>(s.candidate&&Object.defineProperty(s,"candidate",{value:new c.RTCIceCandidate(s.candidate),writable:"false"}),s))}function Bo(c){!c.RTCIceCandidate||c.RTCIceCandidate&&"relayProtocol"in c.RTCIceCandidate.prototype||La(c,"icecandidate",l=>{if(l.candidate){const s=qi.parseCandidate(l.candidate.candidate);s.type==="relay"&&(l.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[s.priority>>24])}return l})}function Er(c,l){if(!c.RTCPeerConnection||l.browser==="chrome"&&l.version>102||l.browser==="firefox"&&l.version>=113)return;"sctp"in c.RTCPeerConnection.prototype||Object.defineProperty(c.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const s=function(v){if(!v||!v.sdp)return!1;const h=qi.splitSections(v.sdp);return h.shift(),h.some(g=>{const S=qi.parseMLine(g);return S&&S.kind==="application"&&S.protocol.indexOf("SCTP")!==-1})},u=function(v){const h=v.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(h===null||h.length<2)return-1;const g=parseInt(h[1],10);return g!==g?-1:g},o=function(v){let h=65536;return l.browser==="firefox"&&(l.version<57?v===-1?h=16384:h=2147483637:l.version<60?h=l.version===57?65535:65536:h=2147483637),h},d=function(v,h){let g=65536;l.browser==="firefox"&&l.version===57&&(g=65535);const S=qi.matchPrefix(v.sdp,"a=max-message-size:");return S.length>0?g=parseInt(S[0].substring(19),10):l.browser==="firefox"&&h!==-1&&(g=2147483637),g},p=c.RTCPeerConnection.prototype.setRemoteDescription;c.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,l.browser==="chrome"&&l.version>=76){const{sdpSemantics:h}=this.getConfiguration();h==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(s(arguments[0])){const h=u(arguments[0]),g=o(h),S=d(arguments[0],h);let y;g===0&&S===0?y=Number.POSITIVE_INFINITY:g===0||S===0?y=Math.max(g,S):y=Math.min(g,S);const C={};Object.defineProperty(C,"maxMessageSize",{get(){return y}}),this._sctp=C}return p.apply(this,arguments)}}function xr(c,l){if(!(c.RTCPeerConnection&&"createDataChannel"in c.RTCPeerConnection.prototype)||l.browser==="chrome"&&l.version>=149||l.browser==="firefox"&&l.version>60)return;function s(o,d){const p=o.send;o.send=function(){const h=arguments[0],g=h.length||h.size||h.byteLength;if(o.readyState==="open"&&d.sctp&&g>d.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+d.sctp.maxMessageSize+" bytes)");return p.apply(o,arguments)}}const u=c.RTCPeerConnection.prototype.createDataChannel;c.RTCPeerConnection.prototype.createDataChannel=function(){const d=u.apply(this,arguments);return s(d,this),d},La(c,"datachannel",o=>(s(o.channel,o.target),o))}function ko(c){if(!c.RTCPeerConnection||"connectionState"in c.RTCPeerConnection.prototype)return;const l=c.RTCPeerConnection.prototype;Object.defineProperty(l,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(l,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(s){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),s&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=s)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(s=>{const u=l[s];l[s]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=o=>{const d=o.target;if(d._lastConnectionState!==d.connectionState){d._lastConnectionState=d.connectionState;const p=new Event("connectionstatechange",o);d.dispatchEvent(p)}return o},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),u.apply(this,arguments)}})}function Ho(c,l){if(!c.RTCPeerConnection||l.browser==="chrome"&&l.version>=71||l.browser==="safari"&&l._safariVersion>=13.1)return;const s=c.RTCPeerConnection.prototype.setRemoteDescription;c.RTCPeerConnection.prototype.setRemoteDescription=function(o){if(o&&o.sdp&&o.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const d=o.sdp.split(`
`).filter(p=>p.trim()!=="a=extmap-allow-mixed").join(`
`);c.RTCSessionDescription&&o instanceof c.RTCSessionDescription?arguments[0]=new c.RTCSessionDescription({type:o.type,sdp:d}):o.sdp=d}return s.apply(this,arguments)}}function Rr(c,l){if(!(c.RTCPeerConnection&&c.RTCPeerConnection.prototype))return;const s=c.RTCPeerConnection.prototype.addIceCandidate;!s||s.length===0||(c.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(l.browser==="chrome"&&l.version<78||l.browser==="firefox"&&l.version<68||l.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():s.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Mr(c,l){if(!(c.RTCPeerConnection&&c.RTCPeerConnection.prototype))return;const s=c.RTCPeerConnection.prototype.setLocalDescription;!s||s.length===0||(c.RTCPeerConnection.prototype.setLocalDescription=function(){let o=arguments[0]||{};if(typeof o!="object"||o.type&&o.sdp)return s.apply(this,arguments);if(o={type:o.type,sdp:o.sdp},!o.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":o.type="offer";break;default:o.type="answer";break}return o.sdp||o.type!=="offer"&&o.type!=="answer"?s.apply(this,[o]):(o.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(p=>s.apply(this,[p]))})}const $2=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Ho,shimAddIceCandidateNullOrEmpty:Rr,shimConnectionState:ko,shimMaxMessageSize:Er,shimParameterlessSetLocalDescription:Mr,shimRTCIceCandidate:Tr,shimRTCIceCandidateRelayProtocol:Bo,shimSendThrowTypeError:xr},Symbol.toStringTag,{value:"Module"}));function I2({window:c}={},l={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const s=Fo,u=w2(c),o={browserDetails:u,commonShim:$2,extractVersion:Bl,disableLog:X2,disableWarnings:Z2,sdp:J2};switch(u.browser){case"chrome":if(!Xm||!qo||!l.shimChrome)return s("Chrome shim is not included in this adapter release."),o;if(u.version===null)return s("Chrome shim can not determine version, not shimming."),o;s("adapter.js shimming chrome."),o.browserShim=Xm,Rr(c,u),Mr(c),S0(c,u),C0(c),qo(c,u),_0(c,u),R0(c,u),T0(c),E0(c,u),M0(c,u),Tr(c),Bo(c),ko(c),Er(c,u),xr(c,u),Ho(c,u);break;case"firefox":if(!Zm||!Lo||!l.shimFirefox)return s("Firefox shim is not included in this adapter release."),o;s("adapter.js shimming firefox."),o.browserShim=Zm,Rr(c,u),Mr(c),O0(c,u),Lo(c,u),A0(c,u),N0(c),D0(c),j0(c),z0(c),U0(c),q0(c,u),L0(c,u),B0(c,u),k0(c,u),Tr(c),ko(c),Er(c,u),xr(c,u);break;case"safari":if(!wm||!l.shimSafari)return s("Safari shim is not included in this adapter release."),o;s("adapter.js shimming safari."),o.browserShim=wm,Rr(c,u),Mr(c),X0(c),w0(c),Y0(c),H0(c),Q0(c),Z0(c),G0(c),P0(c),Tr(c),Bo(c),Er(c,u),xr(c,u),Ho(c,u);break;default:s("Unsupported browser!");break}return o}const Km=I2({window:typeof window>"u"?void 0:window});function Ba(c,l,s,u){Object.defineProperty(c,l,{get:s,set:u,enumerable:!0,configurable:!0})}class J0{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=l=>{const s=[],u=l.byteLength,o=Math.ceil(u/this.chunkedMTU);let d=0,p=0;for(;p<u;){const v=Math.min(u,p+this.chunkedMTU),h=l.slice(p,v),g={__peerData:this._dataCount,n:d,data:h,total:o};s.push(g),p=v,d++}return this._dataCount++,s}}}function F2(c){let l=0;for(const o of c)l+=o.byteLength;const s=new Uint8Array(l);let u=0;for(const o of c)s.set(o,u),u+=o.byteLength;return s}const Eo=Km.default||Km,Dl=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const c=this.getBrowser(),l=this.getVersion();return this.supportedBrowsers.includes(c)?c==="chrome"?l>=this.minChromeVersion:c==="firefox"?l>=this.minFirefoxVersion:c==="safari"?!this.isIOS&&l>=this.minSafariVersion:!1:!1}getBrowser(){return Eo.browserDetails.browser}getVersion(){return Eo.browserDetails.version||0}isUnifiedPlanSupported(){const c=this.getBrowser(),l=Eo.browserDetails.version||0;if(c==="chrome"&&l<this.minChromeVersion)return!1;if(c==="firefox"&&l>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let s,u=!1;try{s=new RTCPeerConnection,s.addTransceiver("audio"),u=!0}catch{}finally{s&&s.close()}return u}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},W2=c=>!c||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(c),$0=()=>Math.random().toString(36).slice(2),Jm={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class eb extends J0{noop(){}blobToArrayBuffer(l,s){const u=new FileReader;return u.onload=function(o){o.target&&s(o.target.result)},u.readAsArrayBuffer(l),u}binaryStringToArrayBuffer(l){const s=new Uint8Array(l.length);for(let u=0;u<l.length;u++)s[u]=l.charCodeAt(u)&255;return s.buffer}isSecure(){return location.protocol==="https:"}constructor(...l){super(...l),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Jm,this.browser=Dl.getBrowser(),this.browserVersion=Dl.getVersion(),this.pack=g0,this.unpack=m0,this.supports=(function(){const s={browser:Dl.isBrowserSupported(),webRTC:Dl.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!s.webRTC)return s;let u;try{u=new RTCPeerConnection(Jm),s.audioVideo=!0;let o;try{o=u.createDataChannel("_PEERJSTEST",{ordered:!0}),s.data=!0,s.reliable=!!o.ordered;try{o.binaryType="blob",s.binaryBlob=!Dl.isIOS}catch{}}catch{}finally{o&&o.close()}}catch{}finally{u&&u.close()}return s})(),this.validateId=W2,this.randomToken=$0}}const xt=new eb,tb="PeerJS: ";class nb{get logLevel(){return this._logLevel}set logLevel(l){this._logLevel=l}log(...l){this._logLevel>=3&&this._print(3,...l)}warn(...l){this._logLevel>=2&&this._print(2,...l)}error(...l){this._logLevel>=1&&this._print(1,...l)}setLogFunction(l){this._print=l}_print(l,...s){const u=[tb,...s];for(const o in u)u[o]instanceof Error&&(u[o]="("+u[o].name+") "+u[o].message);l>=3?console.log(...u):l>=2?console.warn("WARNING",...u):l>=1&&console.error("ERROR",...u)}constructor(){this._logLevel=0}}var G=new nb,ef={},ab=Object.prototype.hasOwnProperty,vt="~";function Ql(){}Object.create&&(Ql.prototype=Object.create(null),new Ql().__proto__||(vt=!1));function ib(c,l,s){this.fn=c,this.context=l,this.once=s||!1}function I0(c,l,s,u,o){if(typeof s!="function")throw new TypeError("The listener must be a function");var d=new ib(s,u||c,o),p=vt?vt+l:l;return c._events[p]?c._events[p].fn?c._events[p]=[c._events[p],d]:c._events[p].push(d):(c._events[p]=d,c._eventsCount++),c}function Or(c,l){--c._eventsCount===0?c._events=new Ql:delete c._events[l]}function ht(){this._events=new Ql,this._eventsCount=0}ht.prototype.eventNames=function(){var l=[],s,u;if(this._eventsCount===0)return l;for(u in s=this._events)ab.call(s,u)&&l.push(vt?u.slice(1):u);return Object.getOwnPropertySymbols?l.concat(Object.getOwnPropertySymbols(s)):l};ht.prototype.listeners=function(l){var s=vt?vt+l:l,u=this._events[s];if(!u)return[];if(u.fn)return[u.fn];for(var o=0,d=u.length,p=new Array(d);o<d;o++)p[o]=u[o].fn;return p};ht.prototype.listenerCount=function(l){var s=vt?vt+l:l,u=this._events[s];return u?u.fn?1:u.length:0};ht.prototype.emit=function(l,s,u,o,d,p){var v=vt?vt+l:l;if(!this._events[v])return!1;var h=this._events[v],g=arguments.length,S,y;if(h.fn){switch(h.once&&this.removeListener(l,h.fn,void 0,!0),g){case 1:return h.fn.call(h.context),!0;case 2:return h.fn.call(h.context,s),!0;case 3:return h.fn.call(h.context,s,u),!0;case 4:return h.fn.call(h.context,s,u,o),!0;case 5:return h.fn.call(h.context,s,u,o,d),!0;case 6:return h.fn.call(h.context,s,u,o,d,p),!0}for(y=1,S=new Array(g-1);y<g;y++)S[y-1]=arguments[y];h.fn.apply(h.context,S)}else{var C=h.length,E;for(y=0;y<C;y++)switch(h[y].once&&this.removeListener(l,h[y].fn,void 0,!0),g){case 1:h[y].fn.call(h[y].context);break;case 2:h[y].fn.call(h[y].context,s);break;case 3:h[y].fn.call(h[y].context,s,u);break;case 4:h[y].fn.call(h[y].context,s,u,o);break;default:if(!S)for(E=1,S=new Array(g-1);E<g;E++)S[E-1]=arguments[E];h[y].fn.apply(h[y].context,S)}}return!0};ht.prototype.on=function(l,s,u){return I0(this,l,s,u,!1)};ht.prototype.once=function(l,s,u){return I0(this,l,s,u,!0)};ht.prototype.removeListener=function(l,s,u,o){var d=vt?vt+l:l;if(!this._events[d])return this;if(!s)return Or(this,d),this;var p=this._events[d];if(p.fn)p.fn===s&&(!o||p.once)&&(!u||p.context===u)&&Or(this,d);else{for(var v=0,h=[],g=p.length;v<g;v++)(p[v].fn!==s||o&&!p[v].once||u&&p[v].context!==u)&&h.push(p[v]);h.length?this._events[d]=h.length===1?h[0]:h:Or(this,d)}return this};ht.prototype.removeAllListeners=function(l){var s;return l?(s=vt?vt+l:l,this._events[s]&&Or(this,s)):(this._events=new Ql,this._eventsCount=0),this};ht.prototype.off=ht.prototype.removeListener;ht.prototype.addListener=ht.prototype.on;ht.prefixed=vt;ht.EventEmitter=ht;ef=ht;var ka={};Ba(ka,"ConnectionType",()=>oa);Ba(ka,"PeerErrorType",()=>Je);Ba(ka,"BaseConnectionErrorType",()=>Qo);Ba(ka,"DataConnectionErrorType",()=>tf);Ba(ka,"SerializationType",()=>Lr);Ba(ka,"SocketEventType",()=>ca);Ba(ka,"ServerMessageType",()=>dt);var oa=(function(c){return c.Data="data",c.Media="media",c})({}),Je=(function(c){return c.BrowserIncompatible="browser-incompatible",c.Disconnected="disconnected",c.InvalidID="invalid-id",c.InvalidKey="invalid-key",c.Network="network",c.PeerUnavailable="peer-unavailable",c.SslUnavailable="ssl-unavailable",c.ServerError="server-error",c.SocketError="socket-error",c.SocketClosed="socket-closed",c.UnavailableID="unavailable-id",c.WebRTC="webrtc",c})({}),Qo=(function(c){return c.NegotiationFailed="negotiation-failed",c.ConnectionClosed="connection-closed",c})({}),tf=(function(c){return c.NotOpenYet="not-open-yet",c.MessageToBig="message-too-big",c})({}),Lr=(function(c){return c.Binary="binary",c.BinaryUTF8="binary-utf8",c.JSON="json",c.None="raw",c})({}),ca=(function(c){return c.Message="message",c.Disconnected="disconnected",c.Error="error",c.Close="close",c})({}),dt=(function(c){return c.Heartbeat="HEARTBEAT",c.Candidate="CANDIDATE",c.Offer="OFFER",c.Answer="ANSWER",c.Open="OPEN",c.Error="ERROR",c.IdTaken="ID-TAKEN",c.InvalidKey="INVALID-KEY",c.Leave="LEAVE",c.Expire="EXPIRE",c})({});const F0="1.5.5";class lb extends ef.EventEmitter{constructor(l,s,u,o,d,p=5e3){super(),this.pingInterval=p,this._disconnected=!0,this._messagesQueue=[];const v=l?"wss://":"ws://";this._baseUrl=v+s+":"+u+o+"peerjs?key="+d}start(l,s){this._id=l;const u=`${this._baseUrl}&id=${l}&token=${s}`;this._socket||!this._disconnected||(this._socket=new WebSocket(u+"&version="+F0),this._disconnected=!1,this._socket.onmessage=o=>{let d;try{d=JSON.parse(o.data),G.log("Server message received:",d)}catch{G.log("Invalid server message",o.data);return}this.emit(ca.Message,d)},this._socket.onclose=o=>{this._disconnected||(G.log("Socket closed.",o),this._cleanup(),this._disconnected=!0,this.emit(ca.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),G.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){G.log("Cannot send heartbeat, because socket closed");return}const l=JSON.stringify({type:dt.Heartbeat});this._socket.send(l),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const l=[...this._messagesQueue];this._messagesQueue=[];for(const s of l)this.send(s)}send(l){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(l);return}if(!l.type){this.emit(ca.Error,"Invalid message");return}if(!this._wsOpen())return;const s=JSON.stringify(l);this._socket.send(s)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class W0{constructor(l){this.connection=l}startConnection(l){const s=this._startPeerConnection();if(this.connection.peerConnection=s,this.connection.type===oa.Media&&l._stream&&this._addTracksToConnection(l._stream,s),l.originator){const u=this.connection,o={ordered:!!l.reliable},d=s.createDataChannel(u.label,o);u._initializeDataChannel(d),this._makeOffer()}else this.handleSDP("OFFER",l.sdp)}_startPeerConnection(){G.log("Creating RTCPeerConnection.");const l=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(l),l}_setupListeners(l){const s=this.connection.peer,u=this.connection.connectionId,o=this.connection.type,d=this.connection.provider;G.log("Listening for ICE candidates."),l.onicecandidate=p=>{!p.candidate||!p.candidate.candidate||(G.log(`Received ICE candidates for ${s}:`,p.candidate),d.socket.send({type:dt.Candidate,payload:{candidate:p.candidate,type:o,connectionId:u},dst:s}))},l.oniceconnectionstatechange=()=>{switch(l.iceConnectionState){case"failed":G.log("iceConnectionState is failed, closing connections to "+s),this.connection.emitError(Qo.NegotiationFailed,"Negotiation of connection to "+s+" failed."),this.connection.close();break;case"closed":G.log("iceConnectionState is closed, closing connections to "+s),this.connection.emitError(Qo.ConnectionClosed,"Connection to "+s+" closed."),this.connection.close();break;case"disconnected":G.log("iceConnectionState changed to disconnected on the connection with "+s);break;case"completed":l.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",l.iceConnectionState)},G.log("Listening for data channel"),l.ondatachannel=p=>{G.log("Received data channel");const v=p.channel;d.getConnection(s,u)._initializeDataChannel(v)},G.log("Listening for remote stream"),l.ontrack=p=>{G.log("Received remote stream");const v=p.streams[0],h=d.getConnection(s,u);if(h.type===oa.Media){const g=h;this._addStreamToMediaConnection(v,g)}}}cleanup(){G.log("Cleaning up PeerConnection to "+this.connection.peer);const l=this.connection.peerConnection;if(!l)return;this.connection.peerConnection=null,l.onicecandidate=l.oniceconnectionstatechange=l.ondatachannel=l.ontrack=()=>{};const s=l.signalingState!=="closed";let u=!1;const o=this.connection.dataChannel;o&&(u=!!o.readyState&&o.readyState!=="closed"),(s||u)&&l.close()}async _makeOffer(){const l=this.connection.peerConnection,s=this.connection.provider;try{const u=await l.createOffer(this.connection.options.constraints);G.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(u.sdp=this.connection.options.sdpTransform(u.sdp)||u.sdp);try{await l.setLocalDescription(u),G.log("Set localDescription:",u,`for:${this.connection.peer}`);let o={sdp:u,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===oa.Data){const d=this.connection;o={...o,label:d.label,reliable:d.reliable,serialization:d.serialization}}s.socket.send({type:dt.Offer,payload:o,dst:this.connection.peer})}catch(o){o!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(s.emitError(Je.WebRTC,o),G.log("Failed to setLocalDescription, ",o))}}catch(u){s.emitError(Je.WebRTC,u),G.log("Failed to createOffer, ",u)}}async _makeAnswer(){const l=this.connection.peerConnection,s=this.connection.provider;try{const u=await l.createAnswer();G.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(u.sdp=this.connection.options.sdpTransform(u.sdp)||u.sdp);try{await l.setLocalDescription(u),G.log("Set localDescription:",u,`for:${this.connection.peer}`),s.socket.send({type:dt.Answer,payload:{sdp:u,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(o){s.emitError(Je.WebRTC,o),G.log("Failed to setLocalDescription, ",o)}}catch(u){s.emitError(Je.WebRTC,u),G.log("Failed to create answer, ",u)}}async handleSDP(l,s){s=new RTCSessionDescription(s);const u=this.connection.peerConnection,o=this.connection.provider;G.log("Setting remote description",s);const d=this;try{await u.setRemoteDescription(s),G.log(`Set remoteDescription:${l} for:${this.connection.peer}`),l==="OFFER"&&await d._makeAnswer()}catch(p){o.emitError(Je.WebRTC,p),G.log("Failed to setRemoteDescription, ",p)}}async handleCandidate(l){G.log("handleCandidate:",l);try{await this.connection.peerConnection.addIceCandidate(l),G.log(`Added ICE candidate for:${this.connection.peer}`)}catch(s){this.connection.provider.emitError(Je.WebRTC,s),G.log("Failed to handleCandidate, ",s)}}_addTracksToConnection(l,s){if(G.log(`add tracks from stream ${l.id} to peer connection`),!s.addTrack)return G.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");l.getTracks().forEach(u=>{s.addTrack(u,l)})}_addStreamToMediaConnection(l,s){G.log(`add stream ${l.id} to media connection ${s.connectionId}`),s.addStream(l)}}class eg extends ef.EventEmitter{emitError(l,s){G.error("Error:",s),this.emit("error",new sb(`${l}`,s))}}class sb extends Error{constructor(l,s){typeof s=="string"?super(s):(super(),Object.assign(this,s)),this.type=l}}class tg extends eg{get open(){return this._open}constructor(l,s,u){super(),this.peer=l,this.provider=s,this.options=u,this._open=!1,this.metadata=u.metadata}}class Ar extends tg{static#e=this.ID_PREFIX="mc_";get type(){return oa.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(l,s,u){super(l,s,u),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Ar.ID_PREFIX+xt.randomToken(),this._negotiator=new W0(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(l){this.dataChannel=l,this.dataChannel.onopen=()=>{G.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{G.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(l){G.log("Receiving stream",l),this._remoteStream=l,super.emit("stream",l)}handleMessage(l){const s=l.type,u=l.payload;switch(l.type){case dt.Answer:this._negotiator.handleSDP(s,u.sdp),this._open=!0;break;case dt.Candidate:this._negotiator.handleCandidate(u.candidate);break;default:G.warn(`Unrecognized message type:${s} from peer:${this.peer}`);break}}answer(l,s={}){if(this._localStream){G.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=l,s&&s.sdpTransform&&(this.options.sdpTransform=s.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:l});const u=this.provider._getMessages(this.connectionId);for(const o of u)this.handleMessage(o);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class rb{constructor(l){this._options=l}_buildRequest(l){const s=this._options.secure?"https":"http",{host:u,port:o,path:d,key:p}=this._options,v=new URL(`${s}://${u}:${o}${d}${p}/${l}`);return v.searchParams.set("ts",`${Date.now()}${Math.random()}`),v.searchParams.set("version",F0),fetch(v.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const l=await this._buildRequest("id");if(l.status!==200)throw new Error(`Error. Status:${l.status}`);return l.text()}catch(l){G.error("Error retrieving ID",l);let s="";throw this._options.path==="/"&&this._options.host!==xt.CLOUD_HOST&&(s=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+s)}}async listAllPeers(){try{const l=await this._buildRequest("peers");if(l.status!==200){if(l.status===401){let s="";throw this._options.host===xt.CLOUD_HOST?s="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":s="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+s)}throw new Error(`Error. Status:${l.status}`)}return l.json()}catch(l){throw G.error("Error retrieving list peers",l),new Error("Could not get list peers from the server."+l)}}}class jr extends tg{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return oa.Data}constructor(l,s,u){super(l,s,u),this.connectionId=this.options.connectionId||jr.ID_PREFIX+$0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new W0(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(l){this.dataChannel=l,this.dataChannel.onopen=()=>{G.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=s=>{G.log(`DC#${this.connectionId} dc onmessage:`,s.data)},this.dataChannel.onclose=()=>{G.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(l){if(l!=null&&l.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(l,s=!1){if(!this.open){this.emitError(tf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(l,s)}async handleMessage(l){const s=l.payload;switch(l.type){case dt.Answer:await this._negotiator.handleSDP(l.type,s.sdp);break;case dt.Candidate:await this._negotiator.handleCandidate(s.candidate);break;default:G.warn("Unrecognized message type:",l.type,"from peer:",this.peer);break}}}class nf extends jr{get bufferSize(){return this._bufferSize}_initializeDataChannel(l){super._initializeDataChannel(l),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",s=>this._handleDataMessage(s))}_bufferedSend(l){(this._buffering||!this._trySend(l))&&(this._buffer.push(l),this._bufferSize=this._buffer.length)}_trySend(l){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>jr.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(l)}catch(s){return G.error(`DC#:${this.connectionId} Error when sending:`,s),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const l=this._buffer[0];this._trySend(l)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(l){if(l!=null&&l.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...l){super(...l),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class xo extends nf{close(l){super.close(l),this._chunkedData={}}constructor(l,s,u){super(l,s,u),this.chunker=new J0,this.serialization=Lr.Binary,this._chunkedData={}}_handleDataMessage({data:l}){const s=m0(l),u=s.__peerData;if(u){if(u.type==="close"){this.close();return}this._handleChunk(s);return}this.emit("data",s)}_handleChunk(l){const s=l.__peerData,u=this._chunkedData[s]||{data:[],count:0,total:l.total};if(u.data[l.n]=new Uint8Array(l.data),u.count++,this._chunkedData[s]=u,u.total===u.count){delete this._chunkedData[s];const o=F2(u.data);this._handleDataMessage({data:o})}}_send(l,s){const u=g0(l);if(u instanceof Promise)return this._send_blob(u);if(!s&&u.byteLength>this.chunker.chunkedMTU){this._sendChunks(u);return}this._bufferedSend(u)}async _send_blob(l){const s=await l;if(s.byteLength>this.chunker.chunkedMTU){this._sendChunks(s);return}this._bufferedSend(s)}_sendChunks(l){const s=this.chunker.chunk(l);G.log(`DC#${this.connectionId} Try to send ${s.length} chunks...`);for(const u of s)this.send(u,!0)}}class ub extends nf{_handleDataMessage({data:l}){super.emit("data",l)}_send(l,s){this._bufferedSend(l)}constructor(...l){super(...l),this.serialization=Lr.None}}class cb extends nf{_handleDataMessage({data:l}){const s=this.parse(this.decoder.decode(l)),u=s.__peerData;if(u&&u.type==="close"){this.close();return}this.emit("data",s)}_send(l,s){const u=this.encoder.encode(this.stringify(l));if(u.byteLength>=xt.chunkedMTU){this.emitError(tf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(u)}constructor(...l){super(...l),this.serialization=Lr.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class Br extends eg{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const l=Object.create(null);for(const[s,u]of this._connections)l[s]=u;return l}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(l,s){super(),this._serializers={raw:ub,json:cb,binary:xo,"binary-utf8":xo,default:xo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let u;if(l&&l.constructor==Object?s=l:l&&(u=l.toString()),s={debug:0,host:xt.CLOUD_HOST,port:xt.CLOUD_PORT,path:"/",key:Br.DEFAULT_KEY,token:xt.randomToken(),config:xt.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...s},this._options=s,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==xt.CLOUD_HOST?this._options.secure=xt.isSecure():this._options.host==xt.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&G.setLogFunction(this._options.logFunction),G.logLevel=this._options.debug||0,this._api=new rb(s),this._socket=this._createServerConnection(),!xt.supports.audioVideo&&!xt.supports.data){this._delayedAbort(Je.BrowserIncompatible,"The current browser does not support WebRTC");return}if(u&&!xt.validateId(u)){this._delayedAbort(Je.InvalidID,`ID "${u}" is invalid`);return}u?this._initialize(u):this._api.retrieveId().then(o=>this._initialize(o)).catch(o=>this._abort(Je.ServerError,o))}_createServerConnection(){const l=new lb(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return l.on(ca.Message,s=>{this._handleMessage(s)}),l.on(ca.Error,s=>{this._abort(Je.SocketError,s)}),l.on(ca.Disconnected,()=>{this.disconnected||(this.emitError(Je.Network,"Lost connection to server."),this.disconnect())}),l.on(ca.Close,()=>{this.disconnected||this._abort(Je.SocketClosed,"Underlying socket is already closed.")}),l}_initialize(l){this._id=l,this.socket.start(l,this._options.token)}_handleMessage(l){const s=l.type,u=l.payload,o=l.src;switch(s){case dt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case dt.Error:this._abort(Je.ServerError,u.msg);break;case dt.IdTaken:this._abort(Je.UnavailableID,`ID "${this.id}" is taken`);break;case dt.InvalidKey:this._abort(Je.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case dt.Leave:G.log(`Received leave message from ${o}`),this._cleanupPeer(o),this._connections.delete(o);break;case dt.Expire:this.emitError(Je.PeerUnavailable,`Could not connect to peer ${o}`);break;case dt.Offer:{const d=u.connectionId;let p=this.getConnection(o,d);if(p&&(p.close(),G.warn(`Offer received for existing Connection ID:${d}`)),u.type===oa.Media){const h=new Ar(o,this,{connectionId:d,_payload:u,metadata:u.metadata});p=h,this._addConnection(o,p),this.emit("call",h)}else if(u.type===oa.Data){const h=new this._serializers[u.serialization](o,this,{connectionId:d,_payload:u,metadata:u.metadata,label:u.label,serialization:u.serialization,reliable:u.reliable});p=h,this._addConnection(o,p),this.emit("connection",h)}else{G.warn(`Received malformed connection type:${u.type}`);return}const v=this._getMessages(d);for(const h of v)p.handleMessage(h);break}default:{if(!u){G.warn(`You received a malformed message from ${o} of type ${s}`);return}const d=u.connectionId,p=this.getConnection(o,d);p&&p.peerConnection?p.handleMessage(l):d?this._storeMessage(d,l):G.warn("You received an unrecognized message:",l);break}}}_storeMessage(l,s){this._lostMessages.has(l)||this._lostMessages.set(l,[]),this._lostMessages.get(l).push(s)}_getMessages(l){const s=this._lostMessages.get(l);return s?(this._lostMessages.delete(l),s):[]}connect(l,s={}){if(s={serialization:"default",...s},this.disconnected){G.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Je.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const u=new this._serializers[s.serialization](l,this,s);return this._addConnection(l,u),u}call(l,s,u={}){if(this.disconnected){G.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Je.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!s){G.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const o=new Ar(l,this,{...u,_stream:s});return this._addConnection(l,o),o}_addConnection(l,s){G.log(`add connection ${s.type}:${s.connectionId} to peerId:${l}`),this._connections.has(l)||this._connections.set(l,[]),this._connections.get(l).push(s)}_removeConnection(l){const s=this._connections.get(l.peer);if(s){const u=s.indexOf(l);u!==-1&&s.splice(u,1)}this._lostMessages.delete(l.connectionId)}getConnection(l,s){const u=this._connections.get(l);if(!u)return null;for(const o of u)if(o.connectionId===s)return o;return null}_delayedAbort(l,s){setTimeout(()=>{this._abort(l,s)},0)}_abort(l,s){G.error("Aborting!"),this.emitError(l,s),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(G.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const l of this._connections.keys())this._cleanupPeer(l),this._connections.delete(l);this.socket.removeAllListeners()}_cleanupPeer(l){const s=this._connections.get(l);if(s)for(const u of s)u.close()}disconnect(){if(this.disconnected)return;const l=this.id;G.log(`Disconnect peer with ID:${l}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=l,this._id=null,this.emit("disconnected",l)}reconnect(){if(this.disconnected&&!this.destroyed)G.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)G.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(l=s=>{}){this._api.listAllPeers().then(s=>l(s)).catch(s=>this._abort(Je.ServerError,s))}}const kr={category:"Todas las categorías",rounds:10,seconds:30,tie:30,penalty:1},Dn=(c=16,l="0123456789abcdef")=>Array.from(crypto.getRandomValues(new Uint8Array(c)),s=>l[s%l.length]).join(""),Yo="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function ob(c,l){const s=c.filter(u=>l.category===kr.category||u.category===l.category);for(let u=s.length-1;u>0;u--){const o=Math.floor(Math.random()*(u+1));[s[u],s[o]]=[s[o],s[u]]}return s.slice(0,l.rounds)}const ng=c=>[...c.players].sort((l,s)=>s.score-l.score);function Go(c){const l=c.players.filter(u=>u.online&&!c.early.includes(u.id)&&!c.done.includes(u.id)&&(!c.tied.length||c.tied.includes(u.id))),s=new Set(c.queue.map(u=>u.id));return{count:l.filter(u=>s.has(u.id)).length,total:l.length}}function Ro(c){return{stage:"lobby",players:[],rules:c,round:0,turn:"",gate:"",deadline:0,started:0,category:"",question:"",answer:"",early:[],queue:[],done:[],tied:[],active:"",note:"",winner:""}}class fb{b;cards=[];group=0;tail=[];constructor(l){this.b=Ro(l)}publicView(l){const s=this.b,u=s.stage==="open";return{...s,question:s.stage==="read"?"":s.question,answer:["result","final"].includes(s.stage)?s.answer:"",queue:u?[]:s.queue,progress:u?Go(s):void 0,registered:u&&s.queue.some(o=>o.id===l)}}player(l){return this.b.players.find(s=>s.id===l)}restart(){this.b={...Ro(this.b.rules),players:this.b.players.filter(l=>l.online).map(l=>({...l,score:0}))},this.cards=[]}next(){const l=this.b;if(!["lobby","result"].includes(l.stage))return;if(l.round>=this.cards.length){this.end();return}const s=this.cards[l.round];this.b={...Ro(l.rules),round:l.round+1,players:l.players,stage:"read",turn:Dn(),question:s.q,answer:s.a,category:s.category},this.group=0,this.tail=[]}end(){this.b.stage="final",this.b.deadline=0,this.b.active="",this.b.gate=""}open(l){const s=this.b;s.stage!=="read"&&s.stage!=="tie"||(s.stage==="tie"&&(this.group++,this.tail=s.queue.filter(u=>!s.tied.includes(u.id)),s.queue=[],s.turn=Dn()),s.stage="open",s.gate=Dn(),s.started=l,s.deadline=l+s.rules.seconds*1e3,s.note="")}hit(l,s,u,o){const d=this.b,p=this.player(l);return!(p!=null&&p.online)||s!==d.turn||d.early.includes(l)||d.done.includes(l)||d.queue.some(v=>v.id===l)?!1:(d.stage==="read"||d.stage==="open"&&!d.tied.length)&&u===""?(d.early.push(l),p.score-=d.rules.penalty,!0):d.stage!=="open"||!d.gate||u!==d.gate||o>=d.deadline||d.tied.length&&!d.tied.includes(l)?!1:(d.queue.push({id:l,ms:Math.max(0,o-d.started),group:this.group}),!0)}tick(l){const s=this.b;if(s.stage==="open"){const{count:u,total:o}=Go(s);return l<s.deadline&&u<o?!1:(s.queue.push(...this.tail),this.tail=[],s.tied=[],s.gate="",this.assign(l,o?"Tiempo agotado":"Sin jugadores habilitados"),!0)}return s.stage==="judge"&&l>=s.deadline?(this.pass(l),!0):!1}assign(l,s){const u=this.b;u.active="",u.deadline=0,u.tied=[];const o=u.queue.filter(v=>{var h;return!u.done.includes(v.id)&&((h=this.player(v.id))==null?void 0:h.online)});if(!o.length){this.finish(s);return}const d=o[0],p=o.filter(v=>v.group===d.group&&v.ms-d.ms<=u.rules.tie);p.length>1&&u.rules.tie>0?(u.stage="tie",u.tied=p.map(v=>v.id)):(u.stage="judge",u.active=d.id,u.deadline=l+u.rules.seconds*1e3)}pass(l){this.b.stage==="judge"&&(this.b.done.push(this.b.active),this.assign(l,"Sin aciertos"))}correct(l){const s=this.b,u=this.player(s.active);!u||s.stage!=="judge"||this.tick(l)||(u.score++,s.winner=u.id,this.finish("¡Respuesta correcta!"))}finish(l="Pregunta omitida"){const s=this.b;s.stage="result",s.gate="",s.note=l,s.deadline=0,s.active="",s.tied=[]}}function db(c,l,s,u){return!c.players.some(o=>o.id===l&&o.online)||c.early.includes(l)||c.done.includes(l)||c.registered||s===c.turn||c.queue.some(o=>o.id===l)||c.tied.length&&!c.tied.includes(l)?"blocked":c.stage==="read"?"waiting":c.stage==="open"&&c.gate&&u<c.deadline?"ready":"blocked"}const hb={};function Li(c){try{return localStorage.getItem("pulso:"+c)||""}catch{return""}}function Yl(c,l){try{localStorage.setItem("pulso:"+c,l)}catch{}}const Ai=()=>performance.now();function tn(c,l){if(c!=null&&c.open)try{return c.send(l),!0}catch{c.close()}return!1}function Ul(c){return typeof c=="string"?c.replace(/[\u0000-\u001f\u202A-\u202E]/g,"").trim().slice(0,18):""}const ql=hb||{};function af(){const c=ql.VITE_PEER_HOST,l=ql.VITE_LOCAL_SIGNAL==="1",s=location.protocol==="https:",u={iceServers:ql.VITE_LAN_ONLY==="1"?[]:[{urls:zo}]};return l?{host:location.hostname,port:Number(location.port)||(s?443:80),path:"/pulso-signal",secure:s,config:u}:c?{host:c,port:Number(ql.VITE_PEER_PORT)||443,path:ql.VITE_PEER_PATH||"/",secure:!0,config:u}:{secure:!0,config:u}}class ag{host;code;game;board=null;id="";status="";terminal=!1;connected=!1;offset=0;synced=!1;peer;stopped=!1;links=new Map;identities=new Map;blocked=new Set;conn;last=0;retry;watchdog;inspect;ticker;progressPending=!1;token="";name="";notify;attempts=0;directFailures=0;collisions=0;peerOptions;constructor(l,s,u="",o="",d=af()){this.host=!u,this.game=new fb(l),this.notify=s,this.code=u||Dn(6,Yo),this.peerOptions=d,this.name=Ul(o),this.host||(this.token=Li("token:"+u)||Dn(32),Yl("token:"+u,this.token)),this.ticker=setInterval(()=>this.tick(),40),this.init()}get b(){return this.host?this.game.b:this.board}get time(){return Ai()+this.offset}trace=new ji;failures=[];paused=!1;busy=!0;get service(){return this.peerOptions.host?"Personalizado":"0.peerjs.com"}get attempt(){return this.attempts+Number(this.busy)}show(l){this.status=l,this.notify()}arm(l){clearTimeout(this.watchdog),this.watchdog=setTimeout(()=>this.again("timeout"),l)}init(){if(this.stopped)return;this.trace=new ji,this.busy=!0,this.paused=!1,this.show("Contactando con el servicio…");const l=this.peer;if(this.peer=void 0,l==null||l.destroy(),typeof WebSocket>"u"){this.again("no-ws");return}if(typeof RTCPeerConnection>"u"){this.again("no-rtc");return}let s;try{const p=(this.trace.mode=this.host?"normal":M1(this.directFailures))==="normal"?this.peerOptions:{...this.peerOptions,config:wo(this.peerOptions.config)};s=this.peer=new Br(this.host?"pulso-v1-"+this.code:"pulsoplayer-"+Dn(24),p),N1(s),this.trace.watch(s)}catch{this.again("startup");return}const u=()=>!this.stopped&&this.peer===s;let o;this.arm(12e3),s.on("open",()=>{if(u()&&!(!this.host&&!this.busy)){if(this.trace.registered=!0,this.host)clearTimeout(this.watchdog),clearTimeout(this.retry),this.retry=void 0,this.connected=!0,this.attempts=0,this.failures=[],this.busy=!1,this.show("");else if(!this.conn){const d=this.trace;d.phase=1,this.show("Buscando al anfitrión…"),this.arm(15e3);let p;try{p=this.conn=s.connect("pulso-v1-"+this.code,{serialization:"json",reliable:!0,metadata:{pulsoIce:d.mode,pulsoBuild:Rt,allowReturn:d.mode==="normal"}})}catch{this.again("webrtc");return}if(!p){this.again("webrtc");return}s.socket.on("message",E=>{var R;u()&&E.type==="ANSWER"&&E.src===p.peer&&((R=E.payload)==null?void 0:R.connectionId)===p.connectionId&&(d.hostBuild=Dm(E.payload.pulsoBuild))});const v=new Map;let h=0,g=!1;const S=()=>u()&&this.busy&&this.conn===p&&!d.channel,y=(E,R)=>{var P,se,Ce,Le;v.set(E,R);const D=E.peerConnection,L=()=>u()&&v.has(E)&&!!this.conn;(P=D==null?void 0:D.addEventListener)==null||P.call(D,"icecandidateerror",w=>{L()&&Number.isInteger(w.errorCode)&&R.stunErrors.add(w.errorCode)});const W=()=>{L()&&(R.read(D),E===p&&R.phase===2&&!h&&(h=Ai(),this.show(d.mode==="normal"?"Abriendo la conexión directa…":"Probando otra ruta directa…"),this.arm(15e3),this.inspect=setInterval(C,2e3)))};(se=D==null?void 0:D.addEventListener)==null||se.call(D,"signalingstatechange",W),(Ce=D==null?void 0:D.addEventListener)==null||Ce.call(D,"iceconnectionstatechange",W),(Le=D==null?void 0:D.addEventListener)==null||Le.call(D,"icegatheringstatechange",W),W(),E.on("open",()=>{if(!(!L()||!S())){clearInterval(this.inspect),this.conn=E;for(const w of v.keys())w!==E&&(v.delete(w),w.close());R.read(D),R.phase=3,R.channel=!0,R.hostBuild??=d.hostBuild,this.trace=R,R.sample(D,!0).then(()=>{L()&&this.notify()}),this.arm(8e3),this.show("Confirmando tu entrada…"),tn(E,{type:"hello",token:this.token,name:this.name})||this.again("hello")}}),E.on("data",w=>{L()&&this.conn===E&&R.channel&&this.receive(E,w)});const ee=w=>{L()&&(R.read(D),v.delete(E),v.size||this.again(w))};E.on("close",()=>ee("channel-closed")),E.on("error",w=>ee(w.type))},C=()=>{var R,D;if(!S()){clearInterval(this.inspect);return}for(const[L,W]of v){const ee=L.peerConnection;ee&&(W.read(ee),W.sample(ee))}const E=Ai()-h;if(d.mode==="normal"&&!d.lan&&d.ice==="checking"&&E>=3800&&((R=d.local)!=null&&R.local)&&((D=d.remote)!=null&&D.local)&&v.has(p)&&s.open){d.lan=new ji;const L=d.lan;L.mode="LAN",L.phase=1,L.registered=!0,L.wsOpen=d.wsOpen;try{const W=s.connect(p.peer,{serialization:"json",reliable:!0,metadata:{pulsoIce:"LAN"}});W&&r0(W.peerConnection)?(y(W,L),this.show("Probando también por Wi-Fi local…")):(W==null||W.close(),d.lan.ice="no disponible")}catch{d.lan.ice="no disponible"}}!g&&E>=12e3&&E<15e3&&d.mode==="normal"&&[...v.values()].some(L=>L.ice==="checking"&&L.gathering==="gathering")&&(g=!0,this.arm(Math.max(1,26e3-E)),this.show("El navegador sigue comprobando rutas…"))};o=E=>{if(!S()||d.mode!=="normal"||d.reverse||!R1(p,E))return!1;const R=d.reverse=new ji;return R.mode="inverso",R.phase=2,R.registered=!0,R.wsOpen=d.wsOpen,R.hostBuild=Dm(E.metadata.pulsoBuild),y(E,R),this.show("El anfitrión está probando el enlace de vuelta…"),!0},y(p,d)}}}),s.on("connection",d=>{var p;if(!u())return d.close();if(!this.host){o!=null&&o(d)||d.close();return}if(this.accept(d),((p=d.metadata)==null?void 0:p.allowReturn)===!0&&d.metadata.pulsoIce==="normal"&&/^pulsoplayer-[a-f0-9]{24}$/.test(d.peer)){const v=setTimeout(()=>{if(!(!u()||!s.open||!d.peerConnection||d.open||this.links.size>=32)&&![...this.links.values()].some(g=>g.c.peer===d.peer))try{const g=s.connect(d.peer,{serialization:"json",reliable:!0,metadata:{pulsoIce:"inverso",replyTo:d.connectionId,pulsoBuild:Rt}});g&&this.accept(g)}catch{}},6200),h=()=>clearTimeout(v);d.on("open",h),d.on("error",h),d.on("close",h)}}),s.on("error",d=>{var p,v;if(u()){if(this.host&&d.type==="unavailable-id"&&!this.connected&&this.collisions++<4){this.code=Dn(6,Yo),this.init();return}this.host&&this.connected&&s.open||!this.host&&this.connected&&((p=this.conn)!=null&&p.open)||d.type==="webrtc"&&((v=this.conn)!=null&&v.peerConnection)&&(this.trace.rtcWarning=!0,this.trace.read(this.conn.peerConnection),this.trace.offer||this.trace.answer)||this.again(d.type)}}),s.on("disconnected",()=>{u()&&(this.host||!this.connected)&&this.again("signal-lost")})}retryNow(){var l,s,u;if(!(this.stopped||this.busy)){if(clearTimeout(this.retry),this.retry=void 0,this.host&&this.connected){if((l=this.peer)!=null&&l.open){this.show("");return}if(!((s=this.peer)!=null&&s.destroyed)&&((u=this.peer)!=null&&u.disconnected)){this.trace=new ji,this.busy=!0,this.show("Recuperando el acceso de nuevos jugadores…"),this.arm(12e3);try{this.peer.reconnect(),this.trace.watch(this.peer)}catch{this.again("signal-lost")}return}}this.paused&&(this.attempts=0),this.init()}}again(l){var d;if(this.stopped||this.retry||this.paused||!this.busy&&!this.connected)return;clearTimeout(this.watchdog),clearInterval(this.inspect),this.trace.read((d=this.conn)==null?void 0:d.peerConnection);const s=this.trace.entry(l);!this.host&&s.error.phase===2&&this.directFailures++,this.failures=[...this.failures.slice(-2),s];const u=this.host?this.connected:!!this.board;if(this.host||(this.connected=!1,this.synced=!1,this.conn=void 0),this.attempts++,this.busy=!1,!u&&(this.attempts>=3||/^(WEB-|SIG-04)/.test(s.error.code))){this.paused=!0;const p=this.peer;this.peer=void 0,queueMicrotask(()=>p==null?void 0:p.destroy()),this.show(s.error.title);return}const o=Math.min(6e3,1400*this.attempts);this.retry=setTimeout(()=>{this.retry=void 0,this.retryNow()},o),this.show(s.error.title+". Reintentando…"+(this.host&&this.connected?" Los jugadores conectados pueden seguir jugando.":""))}fail(l){this.terminal=!0,this.connected=!1,this.failures=[],this.stop(),this.show(l)}receive(l,s){if(s){if(this.last=Ai(),s.type==="ping"){tn(l,{type:"pong",sent:s.sent,at:this.last});return}if(s.type==="sync"){if(this.offset=s.delta,this.synced=!0,this.board){const u=this.board.players.find(o=>o.id===this.id);u&&(u.rtt=s.rtt)}this.notify();return}if(s.type==="bye"){this.fail(s.reason);return}s.type==="state"&&(clearTimeout(this.watchdog),clearTimeout(this.retry),this.retry=void 0,this.busy=!1,this.trace.joined=!0,this.failures=[],this.directFailures=0,this.board=s.board,this.id=s.id,this.connected=!0,this.attempts=0,this.show(""))}}accept(l){O1(l);let s;const u=()=>{s||l.close()};let o=setTimeout(u,41e3);l.on("open",()=>{clearTimeout(o),s||(o=setTimeout(u,9e3))});const d=()=>{if(clearTimeout(o),!s||this.links.get(s.id)!==s||this.stopped)return;this.links.delete(s.id);const v=this.game.player(s.id);v&&(v.online=!1,v.rtt=null,this.broadcast())};l.on("error",d),l.on("close",d);const p=v=>{tn(l,{type:"bye",reason:v}),setTimeout(()=>l.close(),250)};l.on("data",v=>{const h=Ai(),g=v;if(!g||this.stopped)return;if(!s){if(g.type!=="hello"||typeof g.token!="string"||!/^[a-f0-9]{32}$/.test(g.token))return l.close();if(this.blocked.has(g.token))return p("El anfitrión te retiró de la sala.");const y=this.identities.get(g.token)||Dn();let C=this.game.player(y);if(!C){if(this.game.b.stage!=="lobby")return p("Esta partida ya empezó. Vuelve a entrar en la próxima.");if(this.game.b.players.length>=32)return p("Sala llena. El máximo es de 32 jugadores.");const R=this.unique(Ul(g.name)||"Jugador "+(this.game.b.players.length+1),y);C={id:y,name:R,score:0,online:!0,rtt:null},this.game.b.players.push(C),this.identities.set(g.token,y)}clearTimeout(o);const E=this.links.get(y);s={c:l,id:y,last:h,sent:-1/0,samples:[]},this.links.set(y,s),E&&(tn(E.c,{type:"bye",reason:"Continuaste la partida en otra pestaña."}),setTimeout(()=>E.c.close(),200)),C.online=!0,this.broadcast(),this.ping(s,h);return}if(this.links.get(s.id)!==s)return;const S=this.game.player(s.id);if(S)if(g.type==="pong"&&g.sent===s.sent&&Number.isFinite(g.at)){s.last=h;const y={rtt:h-g.sent,delta:(h+g.sent)/2-g.at};s.samples=[...s.samples.slice(-5),y];const C=s.samples.reduce((E,R)=>E.rtt<R.rtt?E:R);S.rtt=Math.round(y.rtt),tn(l,{type:"sync",delta:C.delta,rtt:S.rtt}),this.notify()}else if(g.type==="tap"){const y=this.game.tick(h),C=this.game.hit(S.id,g.turn,g.gate,h);y||C&&(this.game.tick(h)||!g.gate)?this.broadcast():C&&(this.progressPending=!0)}else g.type==="name"&&this.game.b.stage==="lobby"&&Ul(g.name)&&(S.name=this.unique(Ul(g.name),S.id),this.broadcast())})}unique(l,s){let u=l,o=1;for(;this.game.b.players.some(d=>d.id!==s&&d.name.toLowerCase()===u.toLowerCase());)u=l.slice(0,14)+" "+ ++o;return u}ping(l,s){l.sent=s,tn(l.c,{type:"ping",sent:s})}tick(){const l=Ai();if(this.host){(this.game.tick(l)||this.progressPending)&&this.broadcast();for(const s of this.links.values())l-s.last>9500?s.c.close():l-s.sent>(s.samples.length<3?450:2200)&&this.ping(s,l)}else this.connected&&l-this.last>1e4&&this.again("heartbeat")}broadcast(){this.progressPending=!1;for(const{id:l,c:s}of this.links.values())tn(s,{type:"state",board:this.game.publicView(l),id:l});this.notify()}kick(l){const s=this.links.get(l);this.links.delete(l);for(const[u,o]of this.identities)o===l&&this.blocked.add(u);s&&(tn(s.c,{type:"bye",reason:"El anfitrión te retiró de la sala."}),setTimeout(()=>s.c.close(),200)),this.game.b.players=this.game.b.players.filter(u=>u.id!==l),this.broadcast()}rename(l){Yl("name",Ul(l)),tn(this.conn,{type:"name",name:l})}tap(l=this.board){return!!(this.connected&&l&&tn(this.conn,{type:"tap",turn:l.turn,gate:l.gate}))}stop(l="El anfitrión cerró la sala."){if(this.stopped)return;this.stopped=!0,clearInterval(this.ticker),clearInterval(this.inspect),clearTimeout(this.retry),clearTimeout(this.watchdog);for(const{c:u}of this.links.values())tn(u,{type:"bye",reason:l});const s=this.peer;this.host&&this.links.size?setTimeout(()=>s==null?void 0:s.destroy(),200):s==null||s.destroy()}}function pb(c,l=af()){let s,u=!1;const o=new ji,d=setTimeout(()=>v("timeout"),1e4);function p(){u=!0,clearTimeout(d),queueMicrotask(()=>s==null?void 0:s.destroy())}function v(h){u||(p(),c(h?{ok:!1,entry:o.entry(h)}:{ok:!0,ms:o.clock()}))}try{typeof WebSocket>"u"?v("no-ws"):typeof RTCPeerConnection>"u"?v("no-rtc"):(s=new Br("pulsoplayer-"+Dn(24),l),o.watch(s),s.on("error",h=>v(h.type)),s.on("open",()=>v()),s.on("connection",h=>h.close()),s.on("disconnected",()=>v("signal-lost")))}catch{v("startup")}return p}function ig({value:c}){const[l,s]=F.useState(!1),[u,o]=F.useState(!1);F.useEffect(()=>{s(!1)},[c]);async function d(){try{await navigator.clipboard.writeText(c),s(!0)}catch{o(!0)}}return m.jsxs("div",{className:"copyReport",children:[m.jsxs("button",{onClick:d,children:[l?m.jsx(Gl,{}):m.jsx(Ur,{}),l?"Informe copiado":"Copiar informe"]}),u?m.jsxs(m.Fragment,{children:[m.jsx("small",{children:"Selecciona el texto y toca Copiar."}),m.jsx("textarea",{"aria-label":"Informe de conexión",readOnly:!0,value:c,onFocus:p=>p.currentTarget.select(),rows:8})]}):m.jsxs("details",{children:[m.jsx("summary",{children:"Ver datos técnicos"}),m.jsx("pre",{children:c})]}),m.jsx("small",{children:"Sin nombres, direcciones IP ni códigos de sala."})]})}function mb({r:c}){const[l,s]=F.useState(""),u=c.trace;return m.jsxs("details",{className:"linkDetails",onToggle:o=>{o.currentTarget.open&&s(H2(u,c.service))},children:[m.jsxs("summary",{children:["Detalles de conexión · v",Rt]}),m.jsx("p",{children:qr(u.hostBuild)}),m.jsx("p",{children:u.mode==="inverso"?"Enlace iniciado por el anfitrión":u.mode==="LAN"?"Enlace local":"Enlace iniciado por el jugador"}),l&&m.jsx(ig,{value:l})]})}function lf({room:c,auto:l=!1}){const[s,u]=F.useState([]),[o,d]=F.useState(!1),p=F.useRef(void 0),v=s[0];function h(){var R;(R=p.current)==null||R.call(p),d(!0),p.current=pb(D=>{u(L=>[D,...L.slice(0,1)]),d(!1)})}F.useEffect(()=>(l&&h(),()=>{var R;return(R=p.current)==null?void 0:R.call(p)}),[]);const g=(c==null?void 0:c.failures)||[],S=(c==null?void 0:c.service)||(af().host?"Personalizado":"0.peerjs.com"),y=s.map((R,D)=>(D?"Prueba anterior":"Última prueba")+" · "+(R.ok?"Registro correcto en "+R.ms+" ms":R.entry.error.code+" · "+R.entry.type)).join(`
`),C=[...g,...s.flatMap(R=>R.ok?[]:[R.entry])],E=p0(C,c?c.host?"Anfitrión":"Jugador":"Prueba sin sala",S)+(y?`
`+y:"");return m.jsxs("div",{className:"serviceCheck",children:[m.jsxs("button",{disabled:o,onClick:h,children:[o?m.jsx(d0,{className:"spin"}):m.jsx(c0,{}),o?"Comprobando…":v?"Repetir prueba":"Comprobar servicio"]}),v&&!o&&m.jsxs("div",{className:"serviceResult "+(v.ok?"pass":""),role:"status",children:[v.ok?m.jsxs(m.Fragment,{children:[m.jsxs("strong",{children:["Servicio accesible · ",v.ms," ms"]}),m.jsx("p",{children:"El registro funcionó. Falta comprobar el enlace con el anfitrión al entrar a la sala."})]}):m.jsxs(m.Fragment,{children:[m.jsxs("strong",{children:[v.entry.error.code," · ",v.entry.error.title]}),m.jsx("p",{children:v.entry.error.phase===0&&v.entry.error.code.startsWith("SIG-")?"Repite con datos móviles. Si solo falla en Wi-Fi, revisa los filtros de esa red. Si falla en ambos, compara con otro dispositivo.":v.entry.error.help})]}),s.length>1&&m.jsx("small",{children:y.split(`
`)[1]})]}),(v||g.length>0)&&m.jsx(ig,{value:E})]})}function gb(){return m.jsxs("div",{className:"app diag",children:[m.jsxs("header",{children:[m.jsxs("div",{className:"brand",children:[m.jsx("img",{src:"./bolt.svg",alt:""}),"Pulso"]}),m.jsxs("a",{className:"help",href:location.pathname,children:[m.jsx(kl,{}),"Volver al juego"]})]}),m.jsx("main",{className:"room narrow",children:m.jsxs("section",{className:"card stack center connection",children:[m.jsxs("div",{className:"eyebrow tools",children:[m.jsx($o,{})," Prueba sin sala"]}),m.jsx("h2",{children:"Conexión con Pulso"}),m.jsx("p",{children:"Comprueba si este navegador puede registrarse en el servicio que presenta a los jugadores. No necesitas otro celular."}),m.jsx(lf,{auto:!0}),m.jsx("p",{className:"muted",children:"Para comparar, prueba primero con Wi-Fi y luego con datos móviles sin cerrar esta página. El tiempo de registro es distinto del ping del juego."})]})})]})}function yb({room:c}){const[l,s]=F.useState(!1),[u,o]=F.useState(!1),d=new URL(location.pathname,location.origin);d.searchParams.set("sala",c.code),d.searchParams.set("v",String(Rt));async function p(){try{await navigator.clipboard.writeText(d.href),s(!0)}catch{o(!0)}}return m.jsxs("div",{className:"serviceCheck",children:[m.jsxs("button",{onClick:p,children:[l?m.jsx(Gl,{}):m.jsx(Ur,{}),l?"Enlace copiado":"Copiar enlace de la sala"]}),u&&m.jsx("input",{"aria-label":"Enlace de la sala",value:d.href,readOnly:!0,onFocus:v=>v.currentTarget.select()}),m.jsx("small",{children:"Si Safari falla, pega el enlace en Brave antes de empezar la partida. El otro navegador tendrá una identidad nueva."})]})}function vb({r:c,leave:l}){const s=c.failures.at(-1);if(c.terminal)return m.jsx("main",{className:"room narrow",children:m.jsxs("section",{className:"card stack center",children:[m.jsx(y2,{className:"trophy"}),m.jsx("h2",{children:"Sala cerrada"}),m.jsx("p",{children:c.status}),m.jsx("button",{onClick:l,children:"Volver al inicio"})]})});const u=c.busy?void 0:s,o=(u==null?void 0:u.error.phase)??c.trace.phase,d=c.host?1:4,p=c.paused?"Reintentar conexión":"Reintentar ahora";return m.jsx("main",{className:"room narrow",children:m.jsxs("section",{className:"card stack center connection",children:[m.jsxs("div",{className:"eyebrow tools",children:[u?m.jsx(N2,{}):m.jsx(d0,{className:"spin"}),c.host?"Crear sala":c.board?"Recuperar partida":"Entrar a la sala"]}),m.jsx("h2",{"aria-live":"polite",children:(u==null?void 0:u.error.title)??c.status}),u&&m.jsxs("div",{className:"errorBadge",children:[u.error.code," · ",u.type]}),m.jsx("div",{className:"stages","aria-label":u?"Último intento fallido":"Progreso de conexión",children:U2.slice(0,d).map((v,h)=>m.jsxs("div",{className:h<o?"passed":h===o&&u?"failed":"",children:[m.jsx("span",{children:v}),m.jsx("b",{children:h<o?"Listo":h>o?"Pendiente":u?"Falló":"En curso"})]},v))}),!c.host&&m.jsxs("small",{children:["Pulso v",Rt,c.trace.answer?" · "+qr(c.trace.hostBuild):""]}),!c.host&&c.trace.answer&&c.trace.hostBuild!==Rt&&m.jsx("small",{children:"Antes de una nueva partida, abran la misma versión de Pulso en ambos equipos y usen el nuevo QR."}),c.busy&&m.jsxs("small",{role:"status",children:["Intento ",c.attempt," · Mantén abierta esta pantalla."]}),u&&m.jsxs(m.Fragment,{children:[m.jsx("p",{children:u.error.help}),m.jsx("small",{role:"status",children:c.paused?"Pausa tras "+c.attempt+" intento"+(c.attempt===1?"":"s"):"Intento "+c.attempt+" · Reintento automático en breve"}),o===2&&m.jsx("small",{children:c.paused?"Copia el informe para comparar las rutas de ambos equipos.":"Pulso probará otra ruta. Mantén abierta esta pantalla."}),m.jsxs("button",{className:"primary",onClick:()=>c.retryNow(),children:[m.jsx(Ko,{}),p]})]}),(s==null?void 0:s.error.phase)===2&&!c.host&&!c.board&&/iPhone|iPad|iPod/.test(navigator.userAgent)&&m.jsx(yb,{room:c}),s&&m.jsx(lf,{room:c}),m.jsx("button",{className:"plain",onClick:l,children:s&&!c.host?"Volver y revisar el código":"Cancelar"})]})})}function bb({r:c}){return m.jsxs("div",{className:"warning signalBanner",role:"status",children:[c.status,c.failures.length>0&&m.jsxs("details",{children:[m.jsx("summary",{children:"Diagnóstico de conexión"}),m.jsx(lf,{room:c})]})]})}var Sb=Object.defineProperty,zr=Object.getOwnPropertySymbols,lg=Object.prototype.hasOwnProperty,sg=Object.prototype.propertyIsEnumerable,$m=(c,l,s)=>l in c?Sb(c,l,{enumerable:!0,configurable:!0,writable:!0,value:s}):c[l]=s,Vo=(c,l)=>{for(var s in l||(l={}))lg.call(l,s)&&$m(c,s,l[s]);if(zr)for(var s of zr(l))sg.call(l,s)&&$m(c,s,l[s]);return c},Xo=(c,l)=>{var s={};for(var u in c)lg.call(c,u)&&l.indexOf(u)<0&&(s[u]=c[u]);if(c!=null&&zr)for(var u of zr(c))l.indexOf(u)<0&&sg.call(c,u)&&(s[u]=c[u]);return s};/**
 * @license QR Code generator library (TypeScript)
 * Copyright (c) Project Nayuki.
 * SPDX-License-Identifier: MIT
 */var qa;(c=>{const l=class oe{constructor(h,g,S,y){if(this.version=h,this.errorCorrectionLevel=g,this.modules=[],this.isFunction=[],h<oe.MIN_VERSION||h>oe.MAX_VERSION)throw new RangeError("Version value out of range");if(y<-1||y>7)throw new RangeError("Mask value out of range");this.size=h*4+17;let C=[];for(let R=0;R<this.size;R++)C.push(!1);for(let R=0;R<this.size;R++)this.modules.push(C.slice()),this.isFunction.push(C.slice());this.drawFunctionPatterns();const E=this.addEccAndInterleave(S);if(this.drawCodewords(E),y==-1){let R=1e9;for(let D=0;D<8;D++){this.applyMask(D),this.drawFormatBits(D);const L=this.getPenaltyScore();L<R&&(y=D,R=L),this.applyMask(D)}}o(0<=y&&y<=7),this.mask=y,this.applyMask(y),this.drawFormatBits(y),this.isFunction=[]}static encodeText(h,g){const S=c.QrSegment.makeSegments(h);return oe.encodeSegments(S,g)}static encodeBinary(h,g){const S=c.QrSegment.makeBytes(h);return oe.encodeSegments([S],g)}static encodeSegments(h,g,S=1,y=40,C=-1,E=!0){if(!(oe.MIN_VERSION<=S&&S<=y&&y<=oe.MAX_VERSION)||C<-1||C>7)throw new RangeError("Invalid value");let R,D;for(R=S;;R++){const P=oe.getNumDataCodewords(R,g)*8,se=p.getTotalBits(h,R);if(se<=P){D=se;break}if(R>=y)throw new RangeError("Data too long")}for(const P of[oe.Ecc.MEDIUM,oe.Ecc.QUARTILE,oe.Ecc.HIGH])E&&D<=oe.getNumDataCodewords(R,P)*8&&(g=P);let L=[];for(const P of h){s(P.mode.modeBits,4,L),s(P.numChars,P.mode.numCharCountBits(R),L);for(const se of P.getData())L.push(se)}o(L.length==D);const W=oe.getNumDataCodewords(R,g)*8;o(L.length<=W),s(0,Math.min(4,W-L.length),L),s(0,(8-L.length%8)%8,L),o(L.length%8==0);for(let P=236;L.length<W;P^=253)s(P,8,L);let ee=[];for(;ee.length*8<L.length;)ee.push(0);return L.forEach((P,se)=>ee[se>>>3]|=P<<7-(se&7)),new oe(R,g,ee,C)}getModule(h,g){return 0<=h&&h<this.size&&0<=g&&g<this.size&&this.modules[g][h]}getModules(){return this.modules}drawFunctionPatterns(){for(let S=0;S<this.size;S++)this.setFunctionModule(6,S,S%2==0),this.setFunctionModule(S,6,S%2==0);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);const h=this.getAlignmentPatternPositions(),g=h.length;for(let S=0;S<g;S++)for(let y=0;y<g;y++)S==0&&y==0||S==0&&y==g-1||S==g-1&&y==0||this.drawAlignmentPattern(h[S],h[y]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(h){const g=this.errorCorrectionLevel.formatBits<<3|h;let S=g;for(let C=0;C<10;C++)S=S<<1^(S>>>9)*1335;const y=(g<<10|S)^21522;o(y>>>15==0);for(let C=0;C<=5;C++)this.setFunctionModule(8,C,u(y,C));this.setFunctionModule(8,7,u(y,6)),this.setFunctionModule(8,8,u(y,7)),this.setFunctionModule(7,8,u(y,8));for(let C=9;C<15;C++)this.setFunctionModule(14-C,8,u(y,C));for(let C=0;C<8;C++)this.setFunctionModule(this.size-1-C,8,u(y,C));for(let C=8;C<15;C++)this.setFunctionModule(8,this.size-15+C,u(y,C));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let h=this.version;for(let S=0;S<12;S++)h=h<<1^(h>>>11)*7973;const g=this.version<<12|h;o(g>>>18==0);for(let S=0;S<18;S++){const y=u(g,S),C=this.size-11+S%3,E=Math.floor(S/3);this.setFunctionModule(C,E,y),this.setFunctionModule(E,C,y)}}drawFinderPattern(h,g){for(let S=-4;S<=4;S++)for(let y=-4;y<=4;y++){const C=Math.max(Math.abs(y),Math.abs(S)),E=h+y,R=g+S;0<=E&&E<this.size&&0<=R&&R<this.size&&this.setFunctionModule(E,R,C!=2&&C!=4)}}drawAlignmentPattern(h,g){for(let S=-2;S<=2;S++)for(let y=-2;y<=2;y++)this.setFunctionModule(h+y,g+S,Math.max(Math.abs(y),Math.abs(S))!=1)}setFunctionModule(h,g,S){this.modules[g][h]=S,this.isFunction[g][h]=!0}addEccAndInterleave(h){const g=this.version,S=this.errorCorrectionLevel;if(h.length!=oe.getNumDataCodewords(g,S))throw new RangeError("Invalid argument");const y=oe.NUM_ERROR_CORRECTION_BLOCKS[S.ordinal][g],C=oe.ECC_CODEWORDS_PER_BLOCK[S.ordinal][g],E=Math.floor(oe.getNumRawDataModules(g)/8),R=y-E%y,D=Math.floor(E/y);let L=[];const W=oe.reedSolomonComputeDivisor(C);for(let P=0,se=0;P<y;P++){let Ce=h.slice(se,se+D-C+(P<R?0:1));se+=Ce.length;const Le=oe.reedSolomonComputeRemainder(Ce,W);P<R&&Ce.push(0),L.push(Ce.concat(Le))}let ee=[];for(let P=0;P<L[0].length;P++)L.forEach((se,Ce)=>{(P!=D-C||Ce>=R)&&ee.push(se[P])});return o(ee.length==E),ee}drawCodewords(h){if(h.length!=Math.floor(oe.getNumRawDataModules(this.version)/8))throw new RangeError("Invalid argument");let g=0;for(let S=this.size-1;S>=1;S-=2){S==6&&(S=5);for(let y=0;y<this.size;y++)for(let C=0;C<2;C++){const E=S-C,D=(S+1&2)==0?this.size-1-y:y;!this.isFunction[D][E]&&g<h.length*8&&(this.modules[D][E]=u(h[g>>>3],7-(g&7)),g++)}}o(g==h.length*8)}applyMask(h){if(h<0||h>7)throw new RangeError("Mask value out of range");for(let g=0;g<this.size;g++)for(let S=0;S<this.size;S++){let y;switch(h){case 0:y=(S+g)%2==0;break;case 1:y=g%2==0;break;case 2:y=S%3==0;break;case 3:y=(S+g)%3==0;break;case 4:y=(Math.floor(S/3)+Math.floor(g/2))%2==0;break;case 5:y=S*g%2+S*g%3==0;break;case 6:y=(S*g%2+S*g%3)%2==0;break;case 7:y=((S+g)%2+S*g%3)%2==0;break;default:throw new Error("Unreachable")}!this.isFunction[g][S]&&y&&(this.modules[g][S]=!this.modules[g][S])}}getPenaltyScore(){let h=0;for(let C=0;C<this.size;C++){let E=!1,R=0,D=[0,0,0,0,0,0,0];for(let L=0;L<this.size;L++)this.modules[C][L]==E?(R++,R==5?h+=oe.PENALTY_N1:R>5&&h++):(this.finderPenaltyAddHistory(R,D),E||(h+=this.finderPenaltyCountPatterns(D)*oe.PENALTY_N3),E=this.modules[C][L],R=1);h+=this.finderPenaltyTerminateAndCount(E,R,D)*oe.PENALTY_N3}for(let C=0;C<this.size;C++){let E=!1,R=0,D=[0,0,0,0,0,0,0];for(let L=0;L<this.size;L++)this.modules[L][C]==E?(R++,R==5?h+=oe.PENALTY_N1:R>5&&h++):(this.finderPenaltyAddHistory(R,D),E||(h+=this.finderPenaltyCountPatterns(D)*oe.PENALTY_N3),E=this.modules[L][C],R=1);h+=this.finderPenaltyTerminateAndCount(E,R,D)*oe.PENALTY_N3}for(let C=0;C<this.size-1;C++)for(let E=0;E<this.size-1;E++){const R=this.modules[C][E];R==this.modules[C][E+1]&&R==this.modules[C+1][E]&&R==this.modules[C+1][E+1]&&(h+=oe.PENALTY_N2)}let g=0;for(const C of this.modules)g=C.reduce((E,R)=>E+(R?1:0),g);const S=this.size*this.size,y=Math.ceil(Math.abs(g*20-S*10)/S)-1;return o(0<=y&&y<=9),h+=y*oe.PENALTY_N4,o(0<=h&&h<=2568888),h}getAlignmentPatternPositions(){if(this.version==1)return[];{const h=Math.floor(this.version/7)+2,g=this.version==32?26:Math.ceil((this.version*4+4)/(h*2-2))*2;let S=[6];for(let y=this.size-7;S.length<h;y-=g)S.splice(1,0,y);return S}}static getNumRawDataModules(h){if(h<oe.MIN_VERSION||h>oe.MAX_VERSION)throw new RangeError("Version number out of range");let g=(16*h+128)*h+64;if(h>=2){const S=Math.floor(h/7)+2;g-=(25*S-10)*S-55,h>=7&&(g-=36)}return o(208<=g&&g<=29648),g}static getNumDataCodewords(h,g){return Math.floor(oe.getNumRawDataModules(h)/8)-oe.ECC_CODEWORDS_PER_BLOCK[g.ordinal][h]*oe.NUM_ERROR_CORRECTION_BLOCKS[g.ordinal][h]}static reedSolomonComputeDivisor(h){if(h<1||h>255)throw new RangeError("Degree out of range");let g=[];for(let y=0;y<h-1;y++)g.push(0);g.push(1);let S=1;for(let y=0;y<h;y++){for(let C=0;C<g.length;C++)g[C]=oe.reedSolomonMultiply(g[C],S),C+1<g.length&&(g[C]^=g[C+1]);S=oe.reedSolomonMultiply(S,2)}return g}static reedSolomonComputeRemainder(h,g){let S=g.map(y=>0);for(const y of h){const C=y^S.shift();S.push(0),g.forEach((E,R)=>S[R]^=oe.reedSolomonMultiply(E,C))}return S}static reedSolomonMultiply(h,g){if(h>>>8||g>>>8)throw new RangeError("Byte out of range");let S=0;for(let y=7;y>=0;y--)S=S<<1^(S>>>7)*285,S^=(g>>>y&1)*h;return o(S>>>8==0),S}finderPenaltyCountPatterns(h){const g=h[1];o(g<=this.size*3);const S=g>0&&h[2]==g&&h[3]==g*3&&h[4]==g&&h[5]==g;return(S&&h[0]>=g*4&&h[6]>=g?1:0)+(S&&h[6]>=g*4&&h[0]>=g?1:0)}finderPenaltyTerminateAndCount(h,g,S){return h&&(this.finderPenaltyAddHistory(g,S),g=0),g+=this.size,this.finderPenaltyAddHistory(g,S),this.finderPenaltyCountPatterns(S)}finderPenaltyAddHistory(h,g){g[0]==0&&(h+=this.size),g.pop(),g.unshift(h)}};l.MIN_VERSION=1,l.MAX_VERSION=40,l.PENALTY_N1=3,l.PENALTY_N2=3,l.PENALTY_N3=40,l.PENALTY_N4=10,l.ECC_CODEWORDS_PER_BLOCK=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],l.NUM_ERROR_CORRECTION_BLOCKS=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],c.QrCode=l;function s(v,h,g){if(h<0||h>31||v>>>h)throw new RangeError("Value out of range");for(let S=h-1;S>=0;S--)g.push(v>>>S&1)}function u(v,h){return(v>>>h&1)!=0}function o(v){if(!v)throw new Error("Assertion error")}const d=class Ge{constructor(h,g,S){if(this.mode=h,this.numChars=g,this.bitData=S,g<0)throw new RangeError("Invalid argument");this.bitData=S.slice()}static makeBytes(h){let g=[];for(const S of h)s(S,8,g);return new Ge(Ge.Mode.BYTE,h.length,g)}static makeNumeric(h){if(!Ge.isNumeric(h))throw new RangeError("String contains non-numeric characters");let g=[];for(let S=0;S<h.length;){const y=Math.min(h.length-S,3);s(parseInt(h.substring(S,S+y),10),y*3+1,g),S+=y}return new Ge(Ge.Mode.NUMERIC,h.length,g)}static makeAlphanumeric(h){if(!Ge.isAlphanumeric(h))throw new RangeError("String contains unencodable characters in alphanumeric mode");let g=[],S;for(S=0;S+2<=h.length;S+=2){let y=Ge.ALPHANUMERIC_CHARSET.indexOf(h.charAt(S))*45;y+=Ge.ALPHANUMERIC_CHARSET.indexOf(h.charAt(S+1)),s(y,11,g)}return S<h.length&&s(Ge.ALPHANUMERIC_CHARSET.indexOf(h.charAt(S)),6,g),new Ge(Ge.Mode.ALPHANUMERIC,h.length,g)}static makeSegments(h){return h==""?[]:Ge.isNumeric(h)?[Ge.makeNumeric(h)]:Ge.isAlphanumeric(h)?[Ge.makeAlphanumeric(h)]:[Ge.makeBytes(Ge.toUtf8ByteArray(h))]}static makeEci(h){let g=[];if(h<0)throw new RangeError("ECI assignment value out of range");if(h<128)s(h,8,g);else if(h<16384)s(2,2,g),s(h,14,g);else if(h<1e6)s(6,3,g),s(h,21,g);else throw new RangeError("ECI assignment value out of range");return new Ge(Ge.Mode.ECI,0,g)}static isNumeric(h){return Ge.NUMERIC_REGEX.test(h)}static isAlphanumeric(h){return Ge.ALPHANUMERIC_REGEX.test(h)}getData(){return this.bitData.slice()}static getTotalBits(h,g){let S=0;for(const y of h){const C=y.mode.numCharCountBits(g);if(y.numChars>=1<<C)return 1/0;S+=4+C+y.bitData.length}return S}static toUtf8ByteArray(h){h=encodeURI(h);let g=[];for(let S=0;S<h.length;S++)h.charAt(S)!="%"?g.push(h.charCodeAt(S)):(g.push(parseInt(h.substring(S+1,S+3),16)),S+=2);return g}};d.NUMERIC_REGEX=/^[0-9]*$/,d.ALPHANUMERIC_REGEX=/^[A-Z0-9 $%*+.\/:-]*$/,d.ALPHANUMERIC_CHARSET="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";let p=d;c.QrSegment=d})(qa||(qa={}));(c=>{(l=>{const s=class{constructor(o,d){this.ordinal=o,this.formatBits=d}};s.LOW=new s(0,1),s.MEDIUM=new s(1,0),s.QUARTILE=new s(2,3),s.HIGH=new s(3,2),l.Ecc=s})(c.QrCode||(c.QrCode={}))})(qa||(qa={}));(c=>{(l=>{const s=class{constructor(o,d){this.modeBits=o,this.numBitsCharCount=d}numCharCountBits(o){return this.numBitsCharCount[Math.floor((o+7)/17)]}};s.NUMERIC=new s(1,[10,12,14]),s.ALPHANUMERIC=new s(2,[9,11,13]),s.BYTE=new s(4,[8,16,16]),s.KANJI=new s(8,[8,10,12]),s.ECI=new s(7,[0,0,0]),l.Mode=s})(c.QrSegment||(c.QrSegment={}))})(qa||(qa={}));var Di=qa;/**
 * @license qrcode.react
 * Copyright (c) Paul O'Shannessy
 * SPDX-License-Identifier: ISC
 */var Cb={L:Di.QrCode.Ecc.LOW,M:Di.QrCode.Ecc.MEDIUM,Q:Di.QrCode.Ecc.QUARTILE,H:Di.QrCode.Ecc.HIGH},rg=128,ug="L",cg="#FFFFFF",og="#000000",fg=!1,dg=1,_b=4,Tb=0,Eb=.1;function hg(c,l=0){const s=[];return c.forEach(function(u,o){let d=null;u.forEach(function(p,v){if(!p&&d!==null){s.push(`M${d+l} ${o+l}h${v-d}v1H${d+l}z`),d=null;return}if(v===u.length-1){if(!p)return;d===null?s.push(`M${v+l},${o+l} h1v1H${v+l}z`):s.push(`M${d+l},${o+l} h${v+1-d}v1H${d+l}z`);return}p&&d===null&&(d=v)})}),s.join("")}function pg(c,l){return c.slice().map((s,u)=>u<l.y||u>=l.y+l.h?s:s.map((o,d)=>d<l.x||d>=l.x+l.w?o:!1))}function xb(c,l,s,u){if(u==null)return null;const o=c.length+s*2,d=Math.floor(l*Eb),p=o/l,v=(u.width||d)*p,h=(u.height||d)*p,g=u.x==null?c.length/2-v/2:u.x*p,S=u.y==null?c.length/2-h/2:u.y*p,y=u.opacity==null?1:u.opacity;let C=null;if(u.excavate){let R=Math.floor(g),D=Math.floor(S),L=Math.ceil(v+g-R),W=Math.ceil(h+S-D);C={x:R,y:D,w:L,h:W}}const E=u.crossOrigin;return{x:g,y:S,h,w:v,excavation:C,opacity:y,crossOrigin:E}}function Rb(c,l){return l!=null?Math.max(Math.floor(l),0):c?_b:Tb}function mg({value:c,level:l,minVersion:s,includeMargin:u,marginSize:o,imageSettings:d,size:p,boostLevel:v}){let h=Fe.useMemo(()=>{const R=(Array.isArray(c)?c:[c]).reduce((D,L)=>(D.push(...Di.QrSegment.makeSegments(L)),D),[]);return Di.QrCode.encodeSegments(R,Cb[l],s,void 0,void 0,v)},[c,l,s,v]);const{cells:g,margin:S,numCells:y,calculatedImageSettings:C}=Fe.useMemo(()=>{let E=h.getModules();const R=Rb(u,o),D=E.length+R*2,L=xb(E,p,R,d);return{cells:E,margin:R,numCells:D,calculatedImageSettings:L}},[h,p,d,u,o]);return{qrcode:h,margin:S,cells:g,numCells:y,calculatedImageSettings:C}}var Mb=(function(){try{new Path2D().addPath(new Path2D)}catch{return!1}return!0})(),Ob=Fe.forwardRef(function(l,s){const u=l,{value:o,size:d=rg,level:p=ug,bgColor:v=cg,fgColor:h=og,includeMargin:g=fg,minVersion:S=dg,boostLevel:y,marginSize:C,imageSettings:E}=u,D=Xo(u,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","marginSize","imageSettings"]),{style:L}=D,W=Xo(D,["style"]),ee=E==null?void 0:E.src,P=Fe.useRef(null),se=Fe.useRef(null),Ce=Fe.useCallback(Be=>{P.current=Be,typeof s=="function"?s(Be):s&&(s.current=Be)},[s]),[Le,w]=Fe.useState(!1),{margin:ae,cells:$e,numCells:Ve,calculatedImageSettings:Ee}=mg({value:o,level:p,minVersion:S,boostLevel:y,includeMargin:g,marginSize:C,imageSettings:E,size:d});Fe.useEffect(()=>{if(P.current!=null){const Be=P.current,me=Be.getContext("2d");if(!me)return;let H=$e;const V=se.current,$=Ee!=null&&V!==null&&V.complete&&V.naturalHeight!==0&&V.naturalWidth!==0;$&&Ee.excavation!=null&&(H=pg($e,Ee.excavation));const xe=window.devicePixelRatio||1;Be.height=Be.width=d*xe;const ge=d/Ve*xe;me.scale(ge,ge),me.fillStyle=v,me.fillRect(0,0,Ve,Ve),me.fillStyle=h,Mb?me.fill(new Path2D(hg(H,ae))):$e.forEach(function(Mt,Kt){Mt.forEach(function(gn,x){gn&&me.fillRect(x+ae,Kt+ae,1,1)})}),Ee&&(me.globalAlpha=Ee.opacity),$&&me.drawImage(V,Ee.x+ae,Ee.y+ae,Ee.w,Ee.h)}}),Fe.useEffect(()=>{w(!1)},[ee]);const pe=Vo({height:d,width:d},L);let je=null;return ee!=null&&(je=Fe.createElement("img",{src:ee,key:ee,style:{display:"none"},onLoad:()=>{w(!0)},ref:se,crossOrigin:Ee==null?void 0:Ee.crossOrigin})),Fe.createElement(Fe.Fragment,null,Fe.createElement("canvas",Vo({style:pe,height:d,width:d,ref:Ce,role:"img"},W)),je)});Ob.displayName="QRCodeCanvas";var sf=Fe.forwardRef(function(l,s){const u=l,{value:o,size:d=rg,level:p=ug,bgColor:v=cg,fgColor:h=og,includeMargin:g=fg,minVersion:S=dg,boostLevel:y,title:C,marginSize:E,imageSettings:R}=u,D=Xo(u,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","title","marginSize","imageSettings"]),{margin:L,cells:W,numCells:ee,calculatedImageSettings:P}=mg({value:o,level:p,minVersion:S,boostLevel:y,includeMargin:g,marginSize:E,imageSettings:R,size:d});let se=W,Ce=null;R!=null&&P!=null&&(P.excavation!=null&&(se=pg(W,P.excavation)),Ce=Fe.createElement("image",{href:R.src,height:P.h,width:P.w,x:P.x+L,y:P.y+L,preserveAspectRatio:"none",opacity:P.opacity,crossOrigin:P.crossOrigin}));const Le=hg(se,L);return Fe.createElement("svg",Vo({height:d,width:d,viewBox:`0 0 ${ee} ${ee}`,ref:s,role:"img"},D),!!C&&Fe.createElement("title",null,C),Fe.createElement("path",{fill:v,d:`M0,0 h${ee}v${ee}H0z`,shapeRendering:"crispEdges"}),Fe.createElement("path",{fill:h,d:Le,shapeRendering:"crispEdges"}),Ce)});sf.displayName="QRCodeSVG";const Mo=()=>performance.now(),Im=c=>new Promise(l=>setTimeout(l,c)),br=(c,l)=>c.length?[...c].sort((s,u)=>s-u)[Math.ceil(l*c.length)-1]:null;async function Nb(c){try{const l=await c.getStats(),s=[];l.forEach(h=>s.push(h));const u=s.find(h=>h.type==="transport"&&h.selectedCandidatePairId),o=l.get((u==null?void 0:u.selectedCandidatePairId)??"")||s.find(h=>h.type==="candidate-pair"&&h.state==="succeeded"&&(h.nominated||h.selected));if(!o)return{};const d=l.get(o.localCandidateId),p=l.get(o.remoteCandidateId);return{route:[d==null?void 0:d.candidateType,p==null?void 0:p.candidateType].filter(Boolean).join(" ↔ "),ice:Number.isFinite(o.currentRoundTripTime)?Math.round(o.currentRoundTripTime*1e3):null}}catch{return{}}}const gg="Diagnóstico Wi-Fi";class Ab extends ag{get participant(){return this.links.values().next().value}ping(){}}function jb(c,l,s=()=>document.hidden){let u=!1,o=!1,d,p,v=!1;const h={stage:"Creando sala de diagnóstico…",code:"",groups:[],done:!1},g=R=>{u||(Object.assign(h,R),c({...h}))};function S(){u=!0,clearTimeout(p),d==null||d.stop("Prueba finalizada. Revisa el informe en el dispositivo anfitrión.")}function y(R){g({stage:"Prueba interrumpida",error:R,done:!0}),S()}function C(){var D;if(!d||u)return;if(!d.connected){if(d.paused||d.terminal){const L=(D=d.failures.at(-1))==null?void 0:D.error;y(L?L.code+" · "+L.title+". "+L.help:d.status)}return}if(o||g({stage:"Esperando al segundo dispositivo",code:d.code}),d.game.b.players.length>1){y("Conecta solo un jugador por prueba.");return}const R=d.participant;if(o&&!R)return y("Se perdió el canal. Mantén ambos dispositivos activos y repite.");!o&&R&&(o=!0,clearTimeout(p),E(R).catch(()=>y("No se pudo completar la medición. Vuelve a intentarlo.")))}async function E(R){const D=R.c,L=new Map,W=[],ee=[[],[],[]],P=[];let se=0,Ce=0;D.on("data",pe=>{const je=pe;if((je==null?void 0:je.type)!=="pong"||!L.has(je.sent))return;const Be=Mo(),me=L.get(je.sent);L.delete(je.sent),R.last=Be,Ce++,me>=0&&ee[me].push(Be-je.sent)});const Le=()=>g({groups:ee.map(pe=>({n:pe.length,med:br(pe,.5),p95:br(pe,.95)})),sent:se,received:Ce,ice:br(W,.5),late:br(P,.95)}),w=async(pe,je)=>{if(u)return;s()&&(v=!0);const Be=Mo();if(!D.open)throw Error();L.set(Be,pe),se++,D.send({type:"ping",sent:Be}),await Im(je),P.push(Mo()-Be-je),Le()};g({stage:"Preparando el canal directo…",active:!0});for(let pe=0;pe<3&&!u;pe++)await w(-1,350);for(const[pe,je,Be,me]of[[0,5,2200,"1 de 3 · Ritmo del juego"],[1,60,100,"2 de 3 · Tráfico continuo"],[2,5,2200,"3 de 3 · Segunda prueba con pausas"]]){if(u)return;g({stage:me}),pe!==1&&await Im(1850);for(let H=0;H<je&&!u;H++)if(await w(pe,Be),H===je-1){const V=await Nb(D.peerConnection);V.route&&g({route:V.route}),V.ice!=null&&W.push(V.ice)}}if(u)return;if(v)return y("Se ocultó la pestaña durante la prueba. Repítela sin cambiar de aplicación.");Le();const[ae,$e,Ve]=h.groups.map(pe=>pe.med??0);let Ee="No hay un patrón claro. Compara con otra red o intercambia los teléfonos.";ee.some((pe,je)=>pe.length<(je===1?45:4))?Ee="Faltaron respuestas. Repite con ambas pantallas activas.":Math.min(ae,Ve)>2*$e&&Math.min(ae,Ve)-$e>35?Ee="El retardo sube tras las pausas. Es compatible con ahorro de energía del Wi-Fi o del teléfono. No identifica por sí solo qué dispositivo lo causa.":Math.min(ae,$e,Ve)>80?Ee="El retardo se mantiene incluso con tráfico continuo. Repite en otra red y compara el RTT de WebRTC con el de la aplicación.":Math.max(ae,$e,Ve)<40&&(Ee="Aquí no se reproduce una demora sostenida de 100 ms. Revisa los picos y compara con la pantalla del anfitrión en tu partida habitual."),g({stage:"Prueba terminada",done:!0,result:Ee}),S()}return g({}),d=new Ab({...kr,category:gg},C,"","",l),C(),p=setTimeout(()=>{o||y("No se conectó un jugador. Verifica la red y vuelve a crear la sala.")},12e4),S}const Sr=c=>c==null?"—":Math.round(c)+" ms";function zb(){const[c,l]=F.useState(),[s,u]=F.useState(!1),[o,d]=F.useState(!1),p=F.useRef(void 0),v=c&&!c.done,h=new URL(location.pathname,location.origin);c!=null&&c.code&&(h.searchParams.set("sala",c.code),h.searchParams.set("v",String(Rt)));function g(){var C;(C=p.current)==null||C.call(p),u(!1),d(!1),l(void 0)}function S(){g(),p.current=jb(l)}F.useEffect(()=>()=>{var C;return(C=p.current)==null?void 0:C.call(p)},[]),F.useEffect(()=>{if(!v||!navigator.wakeLock)return;let C,E=!1;return navigator.wakeLock.request("screen").then(R=>{E?R.release():C=R}).catch(()=>{}),()=>{E=!0,C==null||C.release()}},[v]);async function y(){try{await navigator.clipboard.writeText(h.href),u(!0)}catch{d(!0)}}return m.jsxs("div",{className:"app diag",children:[m.jsxs("header",{children:[m.jsxs("div",{className:"brand",children:[m.jsx("img",{src:"./bolt.svg",alt:""}),"Pulso"]}),m.jsxs("a",{className:"help",href:location.pathname,children:[m.jsx(kl,{}),"Volver al juego"]})]}),m.jsx("main",{className:"room narrow",children:m.jsxs("section",{className:"card stack center",children:[m.jsxs("div",{className:"eyebrow tools",children:[m.jsx(c0,{})," Diagnóstico Wi-Fi"]}),m.jsx("h2",{"aria-live":"polite",children:(c==null?void 0:c.stage)||"¿Cuánto tarda tu señal?"}),!c&&m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"gauge",children:m.jsx(Do,{})}),m.jsx("p",{children:"Crea una sala de prueba y escanea el QR con otro celular conectado a la misma red Wi-Fi."}),m.jsx("p",{className:"muted",children:"En unos 33 segundos verás si el ping cambia cuando los celulares envían mensajes más seguido."})]}),v&&c.code&&!c.active&&m.jsxs(m.Fragment,{children:[m.jsx(sf,{value:h.href,size:192,marginSize:4,fgColor:"#100d24",title:"Escanea para medir la latencia"}),m.jsx("div",{className:"bigcode",children:c.code}),m.jsx("p",{children:"Escanea el QR con el segundo celular o abre Pulso y escribe el código en «Jugador». La prueba comenzará automáticamente."}),m.jsxs("button",{onClick:y,children:[s?m.jsx(Gl,{}):m.jsx(Ur,{}),s?"Copiado":"Copiar invitación"]}),o&&m.jsx("input",{"aria-label":"Invitación",value:h.href,readOnly:!0,onFocus:C=>C.currentTarget.select()})]}),(c==null?void 0:c.active)&&m.jsxs(m.Fragment,{children:[m.jsx("progress",{max:73,value:c.sent||0,"aria-label":"Avance de la prueba"}),m.jsxs("table",{children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"Frecuencia"}),m.jsx("th",{children:"Mediana"}),m.jsx("th",{children:"P95"})]})}),m.jsx("tbody",{children:c.groups.map((C,E)=>m.jsxs("tr",{children:[m.jsx("td",{children:["Cada 2,2 s","Cada 100 ms","Cada 2,2 s"][E]}),m.jsx("td",{children:Sr(C.med)}),m.jsx("td",{children:Sr(C.p95)})]},E))})]}),m.jsxs("div",{className:"diagstats",children:[m.jsxs("div",{className:"row",children:[m.jsx("span",{children:"Respuestas"}),m.jsxs("b",{children:[c.received||0," de ",c.sent||0]})]}),m.jsxs("div",{className:"row",children:[m.jsx("span",{children:"Ruta ICE"}),m.jsx("b",{children:c.route||"Sin datos"})]}),m.jsxs("div",{className:"row",children:[m.jsx("span",{children:"RTT de WebRTC"}),m.jsx("b",{children:Sr(c.ice)})]}),m.jsxs("div",{className:"row",children:[m.jsx("span",{children:"Demora local P95"}),m.jsx("b",{children:Sr(c.late)})]})]}),!c.done&&m.jsx("p",{children:"Mantén ambas pantallas encendidas y las pestañas visibles."})]}),(c==null?void 0:c.error)&&m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"warning",children:c.error}),m.jsx("a",{className:"diagnoseLink",href:"?conexion=1",children:"Comprobar servicio"})]}),(c==null?void 0:c.result)&&m.jsxs(m.Fragment,{children:[m.jsx("p",{className:"answer",children:c.result}),m.jsx("p",{className:"muted",children:"La mediana es el valor central. El 95 % de las mediciones está en el P95 o por debajo. El informe queda en esta pantalla."})]}),v?m.jsx("button",{className:"plain",onClick:g,children:"Cancelar prueba"}):m.jsxs("button",{className:"primary",onClick:S,children:[c?m.jsx(Ko,{}):m.jsx($o,{}),c?"Repetir prueba":"Crear sala de prueba"]})]})})]})}var Oo={exports:{}},Ll={},No={exports:{}},Ao={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fm;function Db(){return Fm||(Fm=1,(function(c){function l(H,V){var $=H.length;H.push(V);e:for(;0<$;){var xe=$-1>>>1,ge=H[xe];if(0<o(ge,V))H[xe]=V,H[$]=ge,$=xe;else break e}}function s(H){return H.length===0?null:H[0]}function u(H){if(H.length===0)return null;var V=H[0],$=H.pop();if($!==V){H[0]=$;e:for(var xe=0,ge=H.length,Mt=ge>>>1;xe<Mt;){var Kt=2*(xe+1)-1,gn=H[Kt],x=Kt+1,B=H[x];if(0>o(gn,$))x<ge&&0>o(B,gn)?(H[xe]=B,H[x]=$,xe=x):(H[xe]=gn,H[Kt]=$,xe=Kt);else if(x<ge&&0>o(B,$))H[xe]=B,H[x]=$,xe=x;else break e}}return V}function o(H,V){var $=H.sortIndex-V.sortIndex;return $!==0?$:H.id-V.id}if(c.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;c.unstable_now=function(){return d.now()}}else{var p=Date,v=p.now();c.unstable_now=function(){return p.now()-v}}var h=[],g=[],S=1,y=null,C=3,E=!1,R=!1,D=!1,L=!1,W=typeof setTimeout=="function"?setTimeout:null,ee=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function se(H){for(var V=s(g);V!==null;){if(V.callback===null)u(g);else if(V.startTime<=H)u(g),V.sortIndex=V.expirationTime,l(h,V);else break;V=s(g)}}function Ce(H){if(D=!1,se(H),!R)if(s(h)!==null)R=!0,Le||(Le=!0,pe());else{var V=s(g);V!==null&&me(Ce,V.startTime-H)}}var Le=!1,w=-1,ae=5,$e=-1;function Ve(){return L?!0:!(c.unstable_now()-$e<ae)}function Ee(){if(L=!1,Le){var H=c.unstable_now();$e=H;var V=!0;try{e:{R=!1,D&&(D=!1,ee(w),w=-1),E=!0;var $=C;try{t:{for(se(H),y=s(h);y!==null&&!(y.expirationTime>H&&Ve());){var xe=y.callback;if(typeof xe=="function"){y.callback=null,C=y.priorityLevel;var ge=xe(y.expirationTime<=H);if(H=c.unstable_now(),typeof ge=="function"){y.callback=ge,se(H),V=!0;break t}y===s(h)&&u(h),se(H)}else u(h);y=s(h)}if(y!==null)V=!0;else{var Mt=s(g);Mt!==null&&me(Ce,Mt.startTime-H),V=!1}}break e}finally{y=null,C=$,E=!1}V=void 0}}finally{V?pe():Le=!1}}}var pe;if(typeof P=="function")pe=function(){P(Ee)};else if(typeof MessageChannel<"u"){var je=new MessageChannel,Be=je.port2;je.port1.onmessage=Ee,pe=function(){Be.postMessage(null)}}else pe=function(){W(Ee,0)};function me(H,V){w=W(function(){H(c.unstable_now())},V)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(H){H.callback=null},c.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ae=0<H?Math.floor(1e3/H):5},c.unstable_getCurrentPriorityLevel=function(){return C},c.unstable_next=function(H){switch(C){case 1:case 2:case 3:var V=3;break;default:V=C}var $=C;C=V;try{return H()}finally{C=$}},c.unstable_requestPaint=function(){L=!0},c.unstable_runWithPriority=function(H,V){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var $=C;C=H;try{return V()}finally{C=$}},c.unstable_scheduleCallback=function(H,V,$){var xe=c.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?xe+$:xe):$=xe,H){case 1:var ge=-1;break;case 2:ge=250;break;case 5:ge=1073741823;break;case 4:ge=1e4;break;default:ge=5e3}return ge=$+ge,H={id:S++,callback:V,priorityLevel:H,startTime:$,expirationTime:ge,sortIndex:-1},$>xe?(H.sortIndex=$,l(g,H),s(h)===null&&H===s(g)&&(D?(ee(w),w=-1):D=!0,me(Ce,$-xe))):(H.sortIndex=ge,l(h,H),R||E||(R=!0,Le||(Le=!0,pe()))),H},c.unstable_shouldYield=Ve,c.unstable_wrapCallback=function(H){var V=C;return function(){var $=C;C=V;try{return H.apply(this,arguments)}finally{C=$}}}})(Ao)),Ao}var Wm;function Ub(){return Wm||(Wm=1,No.exports=Db()),No.exports}var jo={exports:{}},ot={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e0;function qb(){if(e0)return ot;e0=1;var c=Po();function l(S){var y="https://react.dev/errors/"+S;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var C=2;C<arguments.length;C++)y+="&args[]="+encodeURIComponent(arguments[C])}return"Minified React error #"+S+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var u={d:{f:s,r:function(){throw Error(l(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},o=Symbol.for("react.portal"),d=Symbol.for("react.recoverable"),p=Symbol.for("react.optimistic_key");function v(S,y,C){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:E==null?null:E===p?p:""+E,children:S,containerInfo:y,implementation:C}}var h=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(S,y){if(S==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return ot.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,ot.browser=function(S){return{$$typeof:d,_reason:S}},ot.createPortal=function(S,y){var C=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(l(299));return v(S,y,null,C)},ot.flushSync=function(S){var y=h.T,C=u.p;try{if(h.T=null,u.p=2,S)return S()}finally{h.T=y,u.p=C,u.d.f()}},ot.preconnect=function(S,y){typeof S=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,u.d.C(S,y))},ot.prefetchDNS=function(S){typeof S=="string"&&u.d.D(S)},ot.preinit=function(S,y){if(typeof S=="string"&&y&&typeof y.as=="string"){var C=y.as,E=g(C,y.crossOrigin),R=typeof y.integrity=="string"?y.integrity:void 0,D=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;C==="style"?u.d.S(S,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:E,integrity:R,fetchPriority:D}):C==="script"&&u.d.X(S,{crossOrigin:E,integrity:R,fetchPriority:D,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},ot.preinitModule=function(S,y){if(typeof S=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var C=g(y.as,y.crossOrigin);u.d.M(S,{crossOrigin:C,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0})}}else y==null&&u.d.M(S)},ot.preload=function(S,y){if(typeof S=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var C=y.as,E=g(C,y.crossOrigin);u.d.L(S,C,{crossOrigin:E,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},ot.preloadModule=function(S,y){if(typeof S=="string")if(y){var C=g(y.as,y.crossOrigin);u.d.m(S,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:C,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0})}else u.d.m(S)},ot.requestFormReset=function(S){u.d.r(S)},ot.unstable_batchedUpdates=function(S,y){return S(y)},ot.useFormState=function(S,y,C){return h.H.useFormState(S,y,C)},ot.useFormStatus=function(){return h.H.useHostTransitionStatus()},ot.version="19.3.1",ot}var t0;function Lb(){if(t0)return jo.exports;t0=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(l){console.error(l)}}return c(),jo.exports=qb(),jo.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n0;function Bb(){if(n0)return Ll;n0=1;var c=Ub(),l=Po(),s=Lb();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function d(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function p(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function v(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function h(e){if(d(e)!==e)throw Error(u(188))}function g(e){var t=e.alternate;if(!t){if(t=d(e),t===null)throw Error(u(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var r=i.alternate;if(r===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===n)return h(i),e;if(r===a)return h(i),t;r=r.sibling}throw Error(u(188))}if(n.return!==a.return)n=i,a=r;else{for(var f=!1,b=i.child;b;){if(b===n){f=!0,n=i,a=r;break}if(b===a){f=!0,a=i,n=r;break}b=b.sibling}if(!f){for(b=r.child;b;){if(b===n){f=!0,n=r,a=i;break}if(b===a){f=!0,a=r,n=i;break}b=b.sibling}if(!f)throw Error(u(189))}}if(n.alternate!==a)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:t}function S(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=S(e),t!==null)return t;e=e.sibling}return null}function y(e,t,n,a,i,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,i,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&y(e.child,t,n,a,i,r))return!0;e=e.sibling}return!1}function C(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function E(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function R(e){var t=[null,null],n=C(e);return n===null||D(t,e,n.child,{foundSelf:!1}),t}function D(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&D(e,t,n.child,a))return!0;n=n.sibling}return!1}function L(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(u(559))}}var W=null,ee=null;function P(e,t,n){return e===n?!0:e===t?(W=e,!0):!1}function se(e,t,n){return e===n?(ee=e,!1):e===t?(ee!==null&&(W=e),!0):!1}function Ce(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Le(e,t,n){for(var a=0,i=e;i;i=n(i))a++;i=0;for(var r=t;r;r=n(r))i++;for(;0<a-i;)e=n(e),a--;for(;0<i-a;)t=n(t),i--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var w=Object.assign,ae=Symbol.for("react.element"),$e=Symbol.for("react.transitional.element"),Ve=Symbol.for("react.portal"),Ee=Symbol.for("react.fragment"),pe=Symbol.for("react.strict_mode"),je=Symbol.for("react.profiler"),Be=Symbol.for("react.consumer"),me=Symbol.for("react.context"),H=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),xe=Symbol.for("react.memo"),ge=Symbol.for("react.lazy"),Mt=Symbol.for("react.activity"),Kt=Symbol.for("react.legacy_hidden"),gn=Symbol.for("react.memo_cache_sentinel"),x=Symbol.for("react.view_transition"),B=Symbol.for("react.recoverable"),K=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=K&&e[K]||e["@@iterator"],typeof e=="function"?e:null)}var ye=Symbol.for("react.client.reference");function ve(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ye?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ee:return"Fragment";case je:return"Profiler";case pe:return"StrictMode";case V:return"Suspense";case $:return"SuspenseList";case Mt:return"Activity";case x:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Ve:return"Portal";case me:return e.displayName||"Context";case Be:return(e._context.displayName||"Context")+".Consumer";case H:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xe:return t=e.displayName||null,t!==null?t:ve(e.type)||"Memo";case ge:t=e._payload,e=e._init;try{return ve(e(t))}catch{}}return null}var _e=Array.isArray,X=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,te=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,yn={pending:!1,data:null,method:null,action:null},Hr=[],Ha=-1;function nn(e){return{current:e}}function at(e){0>Ha||(e.current=Hr[Ha],Hr[Ha]=null,Ha--)}function De(e,t){Ha++,Hr[Ha]=e.current,e.current=t}var an=nn(null),ki=nn(null),Un=nn(null),Vl=nn(null);function Xl(e,t){switch(De(Un,t),De(ki,e),De(an,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Qp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Qp(t),e=Yp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}at(an),De(an,e)}function Qa(){at(an),at(ki),at(Un)}function Qr(e){var t=e.memoizedState;t!==null&&(Mi._currentValue=t.memoizedState,De(Vl,e)),t=an.current;var n=Yp(t,e.type);t!==n&&(De(ki,e),De(an,n))}function Zl(e){ki.current===e&&(at(an),at(ki)),Vl.current===e&&(at(Vl),Mi._currentValue=yn)}var Yr,rf;function qn(e){if(Yr===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Yr=t&&t[1]||"",rf=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yr+e+rf}var Gr=!1;function Vr(e,t){if(!e||Gr)return"";Gr=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var q=function(){throw Error()};if(Object.defineProperty(q.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(q,[])}catch(k){var M=k}Reflect.construct(e,[],q)}else{try{q.call()}catch(k){M=k}q=!1;try{var j=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),q=!0,new e}finally{q&&(j!==void 0?Object.defineProperty(e.prototype,"props",j):delete e.prototype.props)}}}else{try{throw Error()}catch(k){M=k}(q=e())&&typeof q.catch=="function"&&q.catch(function(){})}}catch(k){if(k&&M&&typeof k.stack=="string")return[k.stack,M.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),f=r[0],b=r[1];if(f&&b){var _=f.split(`
`),N=b.split(`
`);for(i=a=0;a<_.length&&!_[a].includes("DetermineComponentFrameRoot");)a++;for(;i<N.length&&!N[i].includes("DetermineComponentFrameRoot");)i++;if(a===_.length||i===N.length)for(a=_.length-1,i=N.length-1;1<=a&&0<=i&&_[a]!==N[i];)i--;for(;1<=a&&0<=i;a--,i--)if(_[a]!==N[i]){if(a!==1||i!==1)do if(a--,i--,0>i||_[a]!==N[i]){var z=`
`+_[a].replace(" at new "," at ");return e.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",e.displayName)),z}while(1<=a&&0<=i);break}}}finally{Gr=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?qn(n):""}function Rg(e,t){switch(e.tag){case 26:case 27:case 5:return qn(e.type);case 16:return qn("Lazy");case 13:return e.child!==t&&t!==null?qn("Suspense Fallback"):qn("Suspense");case 19:return qn("SuspenseList");case 0:case 15:return Vr(e.type,!1);case 11:return Vr(e.type.render,!1);case 1:return Vr(e.type,!0);case 31:return qn("Activity");case 30:return qn("ViewTransition");default:return""}}function uf(e){try{var t="",n=null;do t+=Rg(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Xr=Object.prototype.hasOwnProperty,Zr=c.unstable_scheduleCallback,wr=c.unstable_cancelCallback,Mg=c.unstable_shouldYield,Og=c.unstable_requestPaint,Ot=c.unstable_now,Ng=c.unstable_getCurrentPriorityLevel,cf=c.unstable_ImmediatePriority,of=c.unstable_UserBlockingPriority,wl=c.unstable_NormalPriority,Ag=c.unstable_LowPriority,ff=c.unstable_IdlePriority,jg=c.log,zg=c.unstable_setDisableYieldValue,Hi=null,Nt=null;function Ln(e){if(typeof jg=="function"&&zg(e),Nt&&typeof Nt.setStrictMode=="function")try{Nt.setStrictMode(Hi,e)}catch{}}var At=Math.clz32?Math.clz32:qg,Dg=Math.log,Ug=Math.LN2;function qg(e){return e>>>=0,e===0?32:31-(Dg(e)/Ug|0)|0}var Pl=256,Kl=262144,Jl=4194304;function fa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function $l(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,r=e.suspendedLanes,f=e.pingedLanes;e=e.warmLanes;var b=a&134217727;return b!==0?(a=b&~r,a!==0?i=fa(a):(f&=b,f!==0?i=fa(f):n||(n=b&~e,n!==0&&(i=fa(n))))):(b=a&~r,b!==0?i=fa(b):f!==0?i=fa(f):n||(n=a&~e,n!==0&&(i=fa(n)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:i}function Qi(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function df(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-At(n),i=1<<a;t|=e[a],n&=~i}return t}function Lg(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function hf(){var e=Jl;return Jl<<=1,(Jl&62914560)===0&&(Jl=4194304),e}function Pr(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Yi(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Bg(e,t,n,a,i,r){var f=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var b=e.entanglements,_=e.expirationTimes,N=e.hiddenUpdates;for(n=f&~n;0<n;){var z=31-At(n),q=1<<z;b[z]=0,_[z]=-1;var M=N[z];if(M!==null)for(N[z]=null,z=0;z<M.length;z++){var j=M[z];j!==null&&(j.lane&=-536870913)}n&=~q}a!==0&&pf(e,a,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(f&~t))}function pf(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-At(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function mf(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-At(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function gf(e,t){var n=t&-t;return n=(n&42)!==0?1:Kr(n),(n&(e.suspendedLanes|t))!==0?0:n}function Kr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Jr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function yf(){var e=te.p;return e!==0?e:(e=window.event,e===void 0?32:Em(e.type))}function vf(e,t){var n=te.p;try{return te.p=e,t()}finally{te.p=n}}var vn=Math.random().toString(36).slice(2),it="__reactFiber$"+vn,bt="__reactProps$"+vn,Ya="__reactContainer$"+vn,bf="__reactEvents$"+vn,kg="__reactListeners$"+vn,Hg="__reactHandles$"+vn,Sf="__reactResources$"+vn,Gi="__reactMarker$"+vn,Il="__reactLoad$"+vn;function Fl(e){delete e[it],delete e[bt],delete e[kg],delete e[Hg]}function da(e){var t;if(t=e[it])return t;for(var n=e.parentNode;n;){if(t=n[Ya]||n[it]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=im(e);e!==null;){if(n=e[it])return n;e=im(e)}return t}e=n,n=e.parentNode}return null}function Ga(e){if(e=e[it]||e[Ya]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Vi(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Va(e){var t=e[Sf];return t||(t=e[Sf]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function We(e){e[Gi]=!0}function Cf(e){e[Il]=void 0}var _f=new Set,Tf={};function ha(e,t){Xa(e,t),Xa(e+"Capture",t)}function Xa(e,t){for(Tf[e]=t,e=0;e<t.length;e++)_f.add(t[e])}var Qg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ef={},xf={};function Yg(e){return Xr.call(xf,e)?!0:Xr.call(Ef,e)?!1:Qg.test(e)?xf[e]=!0:(Ef[e]=!0,!1)}var be=!1;function Rf(){var e=be;return be=!1,e}function Wl(e,t,n){if(Yg(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function es(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function bn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function jt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Mf(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Gg(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(f){n=""+f,r.call(this,f)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(f){n=""+f},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function $r(e){if(!e._valueTracker){var t=Mf(e)?"checked":"value";e._valueTracker=Gg(e,t,""+e[t])}}function Of(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Mf(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var Vg=/[\n"\\]/g;function Ht(e){return e.replace(Vg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ir(e,t,n,a,i,r,f,b){e.name="",f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.type=f:e.removeAttribute("type"),t!=null?f==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+jt(t)):e.value!==""+jt(t)&&(e.value=""+jt(t)):f!=="submit"&&f!=="reset"||e.removeAttribute("value"),t!=null?f==="number"&&e.value==t?Fr(e,jt(e.value)):Fr(e,jt(t)):n!=null?Fr(e,jt(n)):a!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?e.name=""+jt(b):e.removeAttribute("name")}function Nf(e,t,n,a,i,r,f,b){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){$r(e);return}n=n!=null?""+jt(n):"",t=t!=null?""+jt(t):n,b||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=b?e.checked:!!a,e.defaultChecked=!!a,f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.name=f),$r(e)}function Fr(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Za(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+jt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Af(e,t,n){if(t!=null&&(t=""+jt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+jt(n):""}function jf(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(u(92));if(_e(a)){if(1<a.length)throw Error(u(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=jt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),$r(e)}function wa(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Xg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function zf(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||Xg.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Df(e,t,n){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",be=!0);for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&(zf(e,i,a),be=!0)}else for(var r in t)t.hasOwnProperty(r)&&zf(e,r,t[r])}function Wr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Zg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),wg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ts(e){return wg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ln(){}var eu=null;function tu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Pa=null,Ka=null;function Uf(e){var t=Ga(e);if(t&&(e=t.stateNode)){var n=e[bt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ir(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ht(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[bt]||null;if(!i)throw Error(u(90));Ir(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Of(a)}break e;case"textarea":Af(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Za(e,!!n.multiple,t,!1)}}}var nu=!1;function qf(e,t,n){if(nu)return e(t,n);nu=!0;try{var a=e(t);return a}finally{if(nu=!1,(Pa!==null||Ka!==null)&&(tr(),Pa&&(t=Pa,e=Ka,Ka=Pa=null,Uf(t),e)))for(t=0;t<e.length;t++)Uf(e[t])}}function Xi(e,t){var n=e.stateNode;if(n===null)return null;var a=n[bt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,t,typeof n));return n}var Sn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),au=!1;if(Sn)try{var Zi={};Object.defineProperty(Zi,"passive",{get:function(){au=!0}}),window.addEventListener("test",Zi,Zi),window.removeEventListener("test",Zi,Zi)}catch{au=!1}var Bn=null,iu=null,ns=null;function Lf(){if(ns)return ns;var e,t=iu,n=t.length,a,i="value"in Bn?Bn.value:Bn.textContent,r=i.length;for(e=0;e<n&&t[e]===i[e];e++);var f=n-e;for(a=1;a<=f&&t[n-a]===i[r-a];a++);return ns=i.slice(e,1<a?1-a:void 0)}function as(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function is(){return!0}function Bf(){return!1}function pt(e){function t(n,a,i,r,f){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=r,this.target=f,this.currentTarget=null;for(var b in e)e.hasOwnProperty(b)&&(n=e[b],this[b]=n?n(r):r[b]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?is:Bf,this.isPropagationStopped=Bf,this}return w(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=is)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=is)},persist:function(){},isPersistent:is}),t}var kn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ls=pt(kn),wi=w({},kn,{view:0,detail:0}),Pg=pt(wi),lu,su,Pi,ss=w({},wi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:uu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Pi&&(Pi&&e.type==="mousemove"?(lu=e.screenX-Pi.screenX,su=e.screenY-Pi.screenY):su=lu=0,Pi=e),lu)},movementY:function(e){return"movementY"in e?e.movementY:su}}),kf=pt(ss),Kg=w({},ss,{dataTransfer:0}),Jg=pt(Kg),$g=w({},wi,{relatedTarget:0}),ru=pt($g),Ig=w({},kn,{animationName:0,elapsedTime:0,pseudoElement:0}),Fg=pt(Ig),Wg=w({},kn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ey=pt(Wg),ty=w({},kn,{data:0}),Hf=pt(ty),ny={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ay={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ly(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=iy[e])?!!t[e]:!1}function uu(){return ly}var sy=w({},wi,{key:function(e){if(e.key){var t=ny[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=as(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ay[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:uu,charCode:function(e){return e.type==="keypress"?as(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?as(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ry=pt(sy),uy=w({},ss,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qf=pt(uy),cy=w({},kn,{submitter:0}),oy=pt(cy),fy=w({},wi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:uu}),dy=pt(fy),hy=w({},kn,{propertyName:0,elapsedTime:0,pseudoElement:0}),py=pt(hy),my=w({},ss,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gy=pt(my),yy=w({},kn,{newState:0,oldState:0,source:0}),vy=pt(yy),by=[9,13,27,32],cu=Sn&&"CompositionEvent"in window,Ki=null;Sn&&"documentMode"in document&&(Ki=document.documentMode);var Sy=Sn&&"TextEvent"in window&&!Ki,Yf=Sn&&(!cu||Ki&&8<Ki&&11>=Ki),Gf=" ",Vf=!1;function Xf(e,t){switch(e){case"keyup":return by.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ja=!1;function Cy(e,t){switch(e){case"compositionend":return Zf(t);case"keypress":return t.which!==32?null:(Vf=!0,Gf);case"textInput":return e=t.data,e===Gf&&Vf?null:e;default:return null}}function _y(e,t){if(Ja)return e==="compositionend"||!cu&&Xf(e,t)?(e=Lf(),ns=iu=Bn=null,Ja=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Yf&&t.locale!=="ko"?null:t.data;default:return null}}var Ty={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ty[e.type]:t==="textarea"}function Pf(e,t,n,a){Pa?Ka?Ka.push(a):Ka=[a]:Pa=a,t=rr(t,"onChange"),0<t.length&&(n=new ls("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Ji=null,$i=null;function Ey(e){Up(e,0)}function rs(e){var t=Vi(e);if(Of(t))return e}function Kf(e,t){if(e==="change")return t}var Jf=!1;if(Sn){var ou;if(Sn){var fu="oninput"in document;if(!fu){var $f=document.createElement("div");$f.setAttribute("oninput","return;"),fu=typeof $f.oninput=="function"}ou=fu}else ou=!1;Jf=ou&&(!document.documentMode||9<document.documentMode)}function If(){Ji&&(Ji.detachEvent("onpropertychange",Ff),$i=Ji=null)}function Ff(e){if(e.propertyName==="value"&&rs($i)){var t=[];Pf(t,$i,e,tu(e)),qf(Ey,t)}}function xy(e,t,n){e==="focusin"?(If(),Ji=t,$i=n,Ji.attachEvent("onpropertychange",Ff)):e==="focusout"&&If()}function Ry(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return rs($i)}function My(e,t){if(e==="click")return rs(t)}function Oy(e,t){if(e==="input"||e==="change")return rs(t)}function Ny(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var zt=typeof Object.is=="function"?Object.is:Ny;function Ii(e,t){if(zt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!Xr.call(t,i)||!zt(e[i],t[i]))return!1}return!0}function du(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Wf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ed(e,t){var n=Wf(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Wf(n)}}function td(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?td(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function nd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=du(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=du(e.document)}return t}function hu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Ay=Sn&&"documentMode"in document&&11>=document.documentMode,$a=null,pu=null,Fi=null,mu=!1;function ad(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;mu||$a==null||$a!==du(a)||(a=$a,"selectionStart"in a&&hu(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Fi&&Ii(Fi,a)||(Fi=a,a=rr(pu,"onSelect"),0<a.length&&(t=new ls("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=$a)))}function pa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ia={animationend:pa("Animation","AnimationEnd"),animationiteration:pa("Animation","AnimationIteration"),animationstart:pa("Animation","AnimationStart"),transitionrun:pa("Transition","TransitionRun"),transitionstart:pa("Transition","TransitionStart"),transitioncancel:pa("Transition","TransitionCancel"),transitionend:pa("Transition","TransitionEnd")},gu={},id={};Sn&&(id=document.createElement("div").style,"AnimationEvent"in window||(delete Ia.animationend.animation,delete Ia.animationiteration.animation,delete Ia.animationstart.animation),"TransitionEvent"in window||delete Ia.transitionend.transition);function ma(e){if(gu[e])return gu[e];if(!Ia[e])return e;var t=Ia[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in id)return gu[e]=t[n];return e}var ld=ma("animationend"),sd=ma("animationiteration"),rd=ma("animationstart"),jy=ma("transitionrun"),zy=ma("transitionstart"),Dy=ma("transitioncancel"),ud=ma("transitionend"),cd=new Map,yu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");yu.push("scrollEnd");function Jt(e,t){cd.set(e,t),ha(t,[e])}var Uy=0;function Cn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Wt.identifierPrefix;var n=Uy++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function od(e){if(e==null||typeof e=="string")return e;var t=null,n=yi;if(n!==null)for(var a=0;a<n.length;a++){var i=e[n[a]];if(i!=null){if(i==="none")return"none";t=t==null?i:t+(" "+i)}}return t??e.default}function _n(e,t){return e=od(e),t=od(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var us=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Qt=[],Fa=0,vu=0;function cs(){for(var e=Fa,t=vu=Fa=0;t<e;){var n=Qt[t];Qt[t++]=null;var a=Qt[t];Qt[t++]=null;var i=Qt[t];Qt[t++]=null;var r=Qt[t];if(Qt[t++]=null,a!==null&&i!==null){var f=a.pending;f===null?i.next=i:(i.next=f.next,f.next=i),a.pending=i}r!==0&&fd(n,i,r)}}function os(e,t,n,a){Qt[Fa++]=e,Qt[Fa++]=t,Qt[Fa++]=n,Qt[Fa++]=a,vu|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function bu(e,t,n,a){return os(e,t,n,a),fs(e)}function ga(e,t){return os(e,null,null,t),fs(e)}function fd(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,r=e.return;r!==null;)r.childLanes|=n,a=r.alternate,a!==null&&(a.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&t!==null&&(i=31-At(n),e=r.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),r):null}function fs(e){if(50<Sl)throw Sl=0,er=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Wa={};function qy(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function St(e,t,n,a){return new qy(e,t,n,a)}function Su(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Tn(e,t){var n=e.alternate;return n===null?(n=St(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function dd(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ds(e,t,n,a,i,r){var f=0;if(a=e,typeof a=="function")Su(a)&&(f=1);else if(typeof a=="string")f=c1(e,n,an.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Mt:return e=St(31,n,t,i),e.elementType=Mt,e.lanes=r,e;case Ee:return ya(n.children,i,r,t);case pe:f=8,i|=24;break;case je:return e=St(12,n,t,i|2),e.elementType=je,e.lanes=r,e;case V:return e=St(13,n,t,i),e.elementType=V,e.lanes=r,e;case $:return e=St(19,n,t,i),e.elementType=$,e.lanes=r,e;case Kt:case x:return e=i|32,e=St(30,n,t,e),e.elementType=x,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case me:f=10;break e;case Be:f=9;break e;case H:f=11;break e;case xe:f=14;break e;case ge:f=16,a=null;break e}f=29,n=Error(u(130,e===null?"null":typeof e,"")),a=null}return t=St(f,n,t,i),t.elementType=e,t.type=a,t.lanes=r,t}function ya(e,t,n,a){return e=St(7,e,a,t),e.lanes=n,e}function Cu(e,t,n){return e=St(6,e,null,t),e.lanes=n,e}function hd(e){var t=St(18,null,null,0);return t.stateNode=e,t}function _u(e,t,n){return t=St(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var pd=new WeakMap;function Yt(e,t){if(typeof e=="object"&&e!==null){var n=pd.get(e);return n!==void 0?n:(t={value:e,source:t,stack:uf(t)},pd.set(e,t),t)}return{value:e,source:t,stack:uf(t)}}var ei=[],ti=0,hs=null,Wi=0,Gt=[],Vt=0,Hn=null,sn=1,rn="";function En(e,t){ei[ti++]=Wi,ei[ti++]=hs,hs=e,Wi=t}function md(e,t,n){Gt[Vt++]=sn,Gt[Vt++]=rn,Gt[Vt++]=Hn,Hn=e;var a=sn;e=rn;var i=32-At(a)-1;a&=~(1<<i),n+=1;var r=32-At(t)+i;if(30<r){var f=i-i%5;r=(a&(1<<f)-1).toString(32),a>>=f,i-=f,sn=1<<32-At(t)+i|n<<i|a,rn=r+e}else sn=1<<r|n<<i|a,rn=e}function ps(e){e.return!==null&&(En(e,1),md(e,1,0))}function Tu(e){for(;e===hs;)hs=ei[--ti],ei[ti]=null,Wi=ei[--ti],ei[ti]=null;for(;e===Hn;)Hn=Gt[--Vt],Gt[Vt]=null,rn=Gt[--Vt],Gt[Vt]=null,sn=Gt[--Vt],Gt[Vt]=null}function gd(e,t){Gt[Vt++]=sn,Gt[Vt++]=rn,Gt[Vt++]=Hn,sn=t.id,rn=t.overflow,Hn=e}var et=null,Ue=null,re=!1,Qn=null,Xt=!1,Eu=Error(u(519));function Yn(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw el(Yt(t,e)),Eu}function yd(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[it]=e,t[bt]=a,n){case"dialog":ce("cancel",t),ce("close",t);break;case"iframe":case"object":case"embed":ce("load",t);break;case"video":case"audio":for(n=0;n<_l.length;n++)ce(_l[n],t);break;case"source":ce("error",t);break;case"img":case"image":case"link":ce("error",t),ce("load",t);break;case"details":ce("toggle",t);break;case"input":ce("invalid",t),Nf(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":ce("invalid",t);break;case"textarea":ce("invalid",t),jf(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||kp(t.textContent,n)?(a.popover!=null&&(ce("beforetoggle",t),ce("toggle",t)),a.onScroll!=null&&ce("scroll",t),a.onScrollEnd!=null&&ce("scrollend",t),a.onClick!=null&&(t.onclick=ln),t=!0):t=!1,t||Yn(e,!0)}function ms(e){for(et=e.return;et;)switch(et.tag){case 5:case 31:case 13:Xt=!1;return;case 27:case 3:Xt=!0;return;default:et=et.return}}function ni(e){if(e!==et)return!1;if(!re)return ms(e),re=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||eo(e.type,e.memoizedProps)),n=!n),n&&Ue&&Yn(e),ms(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Ue=am(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Ue=am(e)}else t===27?(t=Ue,aa(e.type)?(e=co,co=null,Ue=e):Ue=t):Ue=et?wt(e.stateNode.nextSibling):null;return!0}function va(){Ue=et=null,re=!1}function xu(){var e=Qn;return e!==null&&(Tt===null?Tt=e:Tt.push.apply(Tt,e),Qn=null),e}function el(e){Qn===null?Qn=[e]:Qn.push(e)}var Ru=nn(null),ba=null,xn=null;function Gn(e,t,n){De(Ru,t._currentValue),t._currentValue=n}function Rn(e){e._currentValue=Ru.current,at(Ru)}function gs(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Mu(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var f=i.child;r=r.firstContext;e:for(;r!==null;){var b=r;r=i;for(var _=0;_<t.length;_++)if(b.context===t[_]){r.lanes|=n,b=r.alternate,b!==null&&(b.lanes|=n),gs(r.return,n,e),a||(f=null);break e}r=b.next}}else if(i.tag===18){if(f=i.return,f===null)throw Error(u(341));f.lanes|=n,r=f.alternate,r!==null&&(r.lanes|=n),gs(f,n,e),f=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,f=i.alternate,f!==null&&(f.lanes|=n),gs(i.return,n,e),f=i.child,f=f!==null?f.sibling:null):f=i.child;if(f!==null)f.return=i;else for(f=i;f!==null;){if(f===e){f=null;break}if(i=f.sibling,i!==null){i.return=f.return,f=i;break}f=f.return}i=f}}function Sa(e,t,n,a){e=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var f=i.alternate;if(f===null)throw Error(u(387));if(f=f.memoizedProps,f!==null){var b=i.type;zt(i.pendingProps.value,f.value)||(e!==null?e.push(b):e=[b])}}else if(i===Vl.current){if(f=i.alternate,f===null)throw Error(u(387));f.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Mi):e=[Mi])}i=i.return}return e!==null&&Mu(t,e,n,a),t.flags|=262144,e!==null}function ys(e){for(e=e.firstContext;e!==null;){if(!zt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ca(e){ba=e,xn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function lt(e){return vd(ba,e)}function vs(e,t){return ba===null&&Ca(e),vd(e,t)}function vd(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},xn===null){if(e===null)throw Error(u(308));xn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else xn=xn.next=t;return n}var Ly=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},By=c.unstable_scheduleCallback,ky=c.unstable_NormalPriority,Ze={$$typeof:me,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ou(){return{controller:new Ly,data:new Map,refCount:0}}function tl(e){e.refCount--,e.refCount===0&&By(ky,function(){e.controller.abort()})}function bd(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var nl=null;function Hy(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var al=null,Nu=0,_a=0,ai=null;function Qy(e,t){if(al===null){var n=al=[];Nu=0,_a=Zc(),ai={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Nu++,t.then(Sd,Sd),t}function Sd(){if(--Nu===0&&(nl=null,al!==null)){ai!==null&&(ai.status="fulfilled");var e=al;al=null,_a=0,ai=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Yy(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var Cd=X.S;X.S=function(e,t){if(hp=Ot(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Qy(e,t),nl!==null)for(var n=Ci;n!==null;)bd(n,nl),n=n.next;if(n=e.types,n!==null){for(var a=Ci;a!==null;)bd(a,n),a=a.next;if(_a!==0){a=nl,a===null&&(a=nl=[]);for(var i=0;i<n.length;i++){var r=n[i];a.indexOf(r)===-1&&a.push(r)}}}Cd!==null&&Cd(e,t)};var Ta=nn(null);function Au(){var e=Ta.current;return e!==null?e:ze.pooledCache}function bs(e,t){t===null?De(Ta,Ta.current):De(Ta,t.pool)}function _d(){var e=Au();return e===null?null:{parent:Ze._currentValue,pool:e}}var ii=Error(u(460)),ju=Error(u(474)),Ss=Error(u(542)),Cs={then:function(){}};function Td(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ed(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ln,ln),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Rd(e),e===void 0&&!("reason"in t)?Error(u(600)):e;default:if(typeof t.status=="string")t.then(ln,ln);else{if(e=ze,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Rd(e),e}throw xa=t,ii}}function Ea(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(xa=n,ii):n}}var xa=null;function xd(){if(xa===null)throw Error(u(459));var e=xa;return xa=null,e}function Rd(e){if(e===ii||e===Ss)throw Error(u(483))}var li=null,il=0;function _s(e){var t=il;return il+=1,li===null&&(li=[]),Ed(li,e,t)}function Vn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ts(e,t){throw t.$$typeof===ae?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Md(e){function t(O,T){if(e){var A=O.deletions;A===null?(O.deletions=[T],O.flags|=16):A.push(T)}}function n(O,T){if(!e)return null;for(;T!==null;)t(O,T),T=T.sibling;return null}function a(O){for(var T=new Map;O!==null;)O.key===null?T.set(O.index,O):T.set(O.key,O),O=O.sibling;return T}function i(O,T){return O=Tn(O,T),O.index=0,O.sibling=null,O}function r(O,T,A){return O.index=A,e?(A=O.alternate,A!==null?(A=A.index,A<T?(O.flags|=2,T):A):(O.flags|=134217730,T)):(O.flags|=1048576,T)}function f(O){return e&&O.alternate===null&&(O.flags|=134217730),O}function b(O,T,A,U){return T===null||T.tag!==6?(T=Cu(A,O.mode,U),T.return=O,T):(T=i(T,A),T.return=O,T)}function _(O,T,A,U){var Q=A.type;return Q===Ee?(O=z(O,T,A.props.children,U,A.key),Vn(O,A),O):T!==null&&(T.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===ge&&Ea(Q)===T.type)?(T=i(T,A.props),Vn(T,A),T.return=O,T):(T=ds(A.type,A.key,A.props,null,O.mode,U),Vn(T,A),T.return=O,T)}function N(O,T,A,U){return T===null||T.tag!==4||T.stateNode.containerInfo!==A.containerInfo||T.stateNode.implementation!==A.implementation?(T=_u(A,O.mode,U),T.return=O,T):(T=i(T,A.children||[]),T.return=O,T)}function z(O,T,A,U,Q){return T===null||T.tag!==7?(T=ya(A,O.mode,U,Q),T.return=O,T):(T=i(T,A),T.return=O,T)}function q(O,T,A){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return T=Cu(""+T,O.mode,A),T.return=O,T;if(typeof T=="object"&&T!==null){switch(T.$$typeof){case $e:return A=ds(T.type,T.key,T.props,null,O.mode,A),Vn(A,T),A.return=O,A;case Ve:return T=_u(T,O.mode,A),T.return=O,T;case ge:return T=Ea(T),q(O,T,A)}if(_e(T)||J(T))return T=ya(T,O.mode,A,null),T.return=O,T;if(typeof T.then=="function")return q(O,_s(T),A);if(T.$$typeof===me)return q(O,vs(O,T),A);Ts(O,T)}return null}function M(O,T,A,U){var Q=T!==null?T.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return Q!==null?null:b(O,T,""+A,U);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case $e:return A.key===Q?_(O,T,A,U):null;case Ve:return A.key===Q?N(O,T,A,U):null;case ge:return A=Ea(A),M(O,T,A,U)}if(_e(A)||J(A))return Q!==null?null:z(O,T,A,U,null);if(typeof A.then=="function")return M(O,T,_s(A),U);if(A.$$typeof===me)return M(O,T,vs(O,A),U);Ts(O,A)}return null}function j(O,T,A,U,Q){if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return O=O.get(A)||null,b(T,O,""+U,Q);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case $e:return O=O.get(U.key===null?A:U.key)||null,_(T,O,U,Q);case Ve:return O=O.get(U.key===null?A:U.key)||null,N(T,O,U,Q);case ge:return U=Ea(U),j(O,T,A,U,Q)}if(_e(U)||J(U))return O=O.get(A)||null,z(T,O,U,Q,null);if(typeof U.then=="function")return j(O,T,A,_s(U),Q);if(U.$$typeof===me)return j(O,T,A,vs(T,U),Q);Ts(T,U)}return null}function k(O,T,A,U){for(var Q=null,de=null,Z=T,I=T=0,Ke=null;Z!==null&&I<A.length;I++){Z.index>I?(Ke=Z,Z=null):Ke=Z.sibling;var he=M(O,Z,A[I],U);if(he===null){Z===null&&(Z=Ke);break}e&&Z&&he.alternate===null&&t(O,Z),T=r(he,T,I),de===null?Q=he:de.sibling=he,de=he,Z=Ke}if(I===A.length)return n(O,Z),re&&En(O,I),Q;if(Z===null){for(;I<A.length;I++)Z=q(O,A[I],U),Z!==null&&(T=r(Z,T,I),de===null?Q=Z:de.sibling=Z,de=Z);return re&&En(O,I),Q}for(Z=a(Z);I<A.length;I++)Ke=j(Z,O,I,A[I],U),Ke!==null&&(e&&(he=Ke.alternate,he!==null&&Z.delete(he.key===null?I:he.key)),T=r(Ke,T,I),de===null?Q=Ke:de.sibling=Ke,de=Ke);return e&&Z.forEach(function(ua){return t(O,ua)}),re&&En(O,I),Q}function Y(O,T,A,U){if(A==null)throw Error(u(151));for(var Q=null,de=null,Z=T,I=T=0,Ke=null,he=A.next();Z!==null&&!he.done;I++,he=A.next()){Z.index>I?(Ke=Z,Z=null):Ke=Z.sibling;var ua=M(O,Z,he.value,U);if(ua===null){Z===null&&(Z=Ke);break}e&&Z&&ua.alternate===null&&t(O,Z),T=r(ua,T,I),de===null?Q=ua:de.sibling=ua,de=ua,Z=Ke}if(he.done)return n(O,Z),re&&En(O,I),Q;if(Z===null){for(;!he.done;I++,he=A.next())he=q(O,he.value,U),he!==null&&(T=r(he,T,I),de===null?Q=he:de.sibling=he,de=he);return re&&En(O,I),Q}for(Z=a(Z);!he.done;I++,he=A.next())he=j(Z,O,I,he.value,U),he!==null&&(e&&(Ke=he.alternate,Ke!==null&&Z.delete(Ke.key===null?I:Ke.key)),T=r(he,T,I),de===null?Q=he:de.sibling=he,de=he);return e&&Z.forEach(function(C1){return t(O,C1)}),re&&En(O,I),Q}function le(O,T,A,U){if(typeof A=="object"&&A!==null&&A.type===Ee&&A.key===null&&A.props.ref===void 0&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case $e:e:{for(var Q=A.key;T!==null;){if(T.key===Q){if(Q=A.type,Q===Ee){if(T.tag===7){n(O,T.sibling),U=i(T,A.props.children),Vn(U,A),U.return=O,O=U;break e}}else if(T.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===ge&&Ea(Q)===T.type){n(O,T.sibling),U=i(T,A.props),Vn(U,A),U.return=O,O=U;break e}n(O,T);break}else t(O,T);T=T.sibling}A.type===Ee?(U=ya(A.props.children,O.mode,U,A.key),Vn(U,A),U.return=O,O=U):(U=ds(A.type,A.key,A.props,null,O.mode,U),Vn(U,A),U.return=O,O=U)}return f(O);case Ve:e:{for(Q=A.key;T!==null;){if(T.key===Q)if(T.tag===4&&T.stateNode.containerInfo===A.containerInfo&&T.stateNode.implementation===A.implementation){n(O,T.sibling),U=i(T,A.children||[]),U.return=O,O=U;break e}else{n(O,T);break}else t(O,T);T=T.sibling}U=_u(A,O.mode,U),U.return=O,O=U}return f(O);case ge:return A=Ea(A),le(O,T,A,U)}if(_e(A))return k(O,T,A,U);if(J(A)){if(Q=J(A),typeof Q!="function")throw Error(u(150));return A=Q.call(A),Y(O,T,A,U)}if(typeof A.then=="function")return le(O,T,_s(A),U);if(A.$$typeof===me)return le(O,T,vs(O,A),U);Ts(O,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,T!==null&&T.tag===6?(n(O,T.sibling),U=i(T,A),U.return=O,O=U):(n(O,T),U=Cu(A,O.mode,U),U.return=O,O=U),f(O)):n(O,T)}return function(O,T,A,U){try{il=0;var Q=le(O,T,A,U);return li=null,Q}catch(Z){if(Z===ii||Z===Ss)throw Z;var de=St(29,Z,null,O.mode);return de.lanes=U,de.return=O,de}finally{}}}var Ra=Md(!0),Od=Md(!1),Xn=!1;function zu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Du(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Zn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wn(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Te&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=fs(e),fd(e,null,n),t}return os(e,a,t,n),fs(e)}function ll(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,mf(e,n)}}function Uu(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var f={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?i=r=f:r=r.next=f,n=n.next}while(n!==null);r===null?i=r=t:r=r.next=t}else i=r=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var qu=!1;function sl(){if(qu){var e=ai;if(e!==null)throw e}}function rl(e,t,n,a){qu=!1;var i=e.updateQueue;Xn=!1;var r=i.firstBaseUpdate,f=i.lastBaseUpdate,b=i.shared.pending;if(b!==null){i.shared.pending=null;var _=b,N=_.next;_.next=null,f===null?r=N:f.next=N,f=_;var z=e.alternate;z!==null&&(z=z.updateQueue,b=z.lastBaseUpdate,b!==f&&(b===null?z.firstBaseUpdate=N:b.next=N,z.lastBaseUpdate=_))}if(r!==null){var q=i.baseState;f=0,z=N=_=null,b=r;do{var M=b.lane&-536870913,j=M!==b.lane;if(j?(fe&M)===M:(a&M)===M){M!==0&&M===_a&&(qu=!0),z!==null&&(z=z.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});e:{var k=e,Y=b;M=t;var le=n;switch(Y.tag){case 1:if(k=Y.payload,typeof k=="function"){q=k.call(le,q,M);break e}q=k;break e;case 3:k.flags=k.flags&-65537|128;case 0:if(k=Y.payload,M=typeof k=="function"?k.call(le,q,M):k,M==null)break e;q=w({},q,M);break e;case 2:Xn=!0}}M=b.callback,M!==null&&(e.flags|=64,j&&(e.flags|=8192),j=i.callbacks,j===null?i.callbacks=[M]:j.push(M))}else j={lane:M,tag:b.tag,payload:b.payload,callback:b.callback,next:null},z===null?(N=z=j,_=q):z=z.next=j,f|=M;if(b=b.next,b===null){if(b=i.shared.pending,b===null)break;j=b,b=j.next,j.next=null,i.lastBaseUpdate=j,i.shared.pending=null}}while(!0);z===null&&(_=q),i.baseState=_,i.firstBaseUpdate=N,i.lastBaseUpdate=z,r===null&&(i.shared.lanes=0),Wn|=f,e.lanes=f,e.memoizedState=q}}function Nd(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function Ad(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Nd(n[e],t)}var Pn=nn(null),Es=nn(0);function jd(e,t){e=jn,De(Es,e),De(Pn,t),jn=e|t.baseLanes}function Lu(){De(Es,jn),De(Pn,Pn.current)}function Bu(){jn=Es.current,at(Pn),at(Es)}var st=nn(null),ft=null;function Kn(e){var t=e.alternate;De(rt,rt.current&1),De(st,e),ft===null&&(t===null||Pn.current!==null||t.memoizedState!==null)&&(ft=e)}function ku(e){De(rt,rt.current),De(st,e),ft===null&&(ft=e)}function zd(e){e.tag===22?(De(rt,rt.current),De(st,e),ft===null&&(ft=e)):Jn()}function Jn(){De(rt,rt.current),De(st,st.current)}function Dt(e){at(st),ft===e&&(ft=null),at(rt)}var rt=nn(0);function ul(e,t){De(st,st.current),De(rt,t)}function Hu(e){at(rt),at(st),ft===e&&(ft=null)}function xs(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||ro(n)||uo(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Mn=0,ie=null,Ae=null,we=null,Rs=!1,si=!1,Ma=!1,Ms=0,cl=0,ri=null,Gy=0;function Qe(){throw Error(u(321))}function Qu(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!zt(e[n],t[n]))return!1;return!0}function Yu(e,t,n,a,i,r){return Mn=r,ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,X.H=e===null||e.memoizedState===null?mh:gh,Ma=!1,r=n(a,i),Ma=!1,si&&(r=Ud(t,n,a,i)),Dd(e),r}function Dd(e){X.H=Us;var t=Ae!==null&&Ae.next!==null;if(Mn=0,we=Ae=ie=null,Rs=!1,cl=0,ri=null,t)throw Error(u(300));e===null||Pe||(e=e.dependencies,e!==null&&ys(e)&&(Pe=!0))}function Ud(e,t,n,a){ie=e;var i=0;do{if(si&&(ri=null),cl=0,si=!1,25<=i)throw Error(u(301));if(i+=1,we=Ae=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}X.H=$y,r=t(n,a)}while(si);return r}function Vy(){var e=X.H,t=e.useState()[0];return t=typeof t.then=="function"?ol(t):t,e=e.useState()[0],(Ae!==null?Ae.memoizedState:null)!==e&&(ie.flags|=1024),t}function Gu(){var e=Ms!==0;return Ms=0,e}function Vu(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Xu(e){if(Rs){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Rs=!1}Mn=0,we=Ae=ie=null,si=!1,cl=Ms=0,ri=null}function mt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return we===null?ie.memoizedState=we=e:we=we.next=e,we}function Xe(){if(Ae===null){var e=ie.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var t=we===null?ie.memoizedState:we.next;if(t!==null)we=t,Ae=e;else{if(e===null)throw ie.alternate===null?Error(u(467)):Error(u(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},we===null?ie.memoizedState=we=e:we=we.next=e}return we}function Os(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ol(e){var t=cl;return cl+=1,ri===null&&(ri=[]),e=Ed(ri,e,t),t=ie,(we===null?t.memoizedState:we.next)===null&&(t=t.alternate,X.H=t===null||t.memoizedState===null?mh:gh),e}function Ns(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ol(e);if(e.$$typeof===B)return;if(e.$$typeof===me)return lt(e)}throw Error(u(438,String(e)))}function Zu(e){var t=null,n=ie.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=ie.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Os(),ie.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=gn;return t.index++,n}function On(e,t){return typeof t=="function"?t(e):t}function As(e){var t=Xe();return wu(t,Ae,e)}function wu(e,t,n){var a=e.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=n;var i=e.baseQueue,r=a.pending;if(r!==null){if(i!==null){var f=i.next;i.next=r.next,r.next=f}t.baseQueue=i=r,a.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{t=i.next;var b=f=null,_=null,N=t,z=!1;do{var q=N.lane&-536870913;if(q!==N.lane?(fe&q)===q:(Mn&q)===q){var M=N.revertLane;if(M===0)_!==null&&(_=_.next={lane:0,revertLane:0,gesture:null,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null}),q===_a&&(z=!0);else if((Mn&M)===M){N=N.next,M===_a&&(z=!0);continue}else q={lane:0,revertLane:N.revertLane,gesture:null,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null},_===null?(b=_=q,f=r):_=_.next=q,ie.lanes|=M,Wn|=M;q=N.action,Ma&&n(r,q),r=N.hasEagerState?N.eagerState:n(r,q)}else M={lane:q,revertLane:N.revertLane,gesture:N.gesture,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null},_===null?(b=_=M,f=r):_=_.next=M,ie.lanes|=q,Wn|=q;N=N.next}while(N!==null&&N!==t);if(_===null?f=r:_.next=b,!zt(r,e.memoizedState)&&(Pe=!0,z&&(n=ai,n!==null)))throw n;e.memoizedState=r,e.baseState=f,e.baseQueue=_,a.lastRenderedState=r}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Pu(e){var t=Xe(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,r=t.memoizedState;if(i!==null){n.pending=null;var f=i=i.next;do r=e(r,f.action),f=f.next;while(f!==i);zt(r,t.memoizedState)||(Pe=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,a]}function qd(e,t,n){var a=ie,i=Xe(),r=re;if(r){if(n===void 0)throw Error(u(407));n=n()}else n=t();var f=!zt((Ae||i).memoizedState,n);if(f&&(i.memoizedState=n,Pe=!0),i=i.queue,$u(kd.bind(null,a,i,e),[e]),e=i.getSnapshot!==t||f||we!==null&&(we.memoizedState.tag&1)!==0,ui(e?9:8,{destroy:void 0},Bd.bind(null,a,i,n,t),null),e){if(a.flags|=2048,ze===null)throw Error(u(349));r||(Mn&127)!==0||Ld(a,t,n)}return n}function Ld(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ie.updateQueue,t===null?(t=Os(),ie.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Bd(e,t,n,a){t.value=n,t.getSnapshot=a,Hd(t)&&Qd(e)}function kd(e,t,n){return n(function(){Hd(t)&&Qd(e)})}function Hd(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!zt(e,n)}catch{return!0}}function Qd(e){var t=ga(e,2);t!==null&&Et(t,e,2)}function Ku(e){var t=mt();if(typeof e=="function"){var n=e;if(e=n(),Ma){Ln(!0);try{n()}finally{Ln(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:On,lastRenderedState:e},t}function Yd(e,t,n,a){return e.baseState=n,wu(e,Ae,typeof a=="function"?a:On)}function Xy(e,t,n,a,i){if(Ds(e))throw Error(u(485));if(e=t.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(f){r.listeners.push(f)}};X.T!==null?n(!0):r.isTransition=!1,a(r),n=t.pending,n===null?(r.next=t.pending=r,Gd(t,r)):(r.next=n.next,t.pending=n.next=r)}}function Gd(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var r=X.T,f={};f.types=r!==null?r.types:null,X.T=f;try{var b=n(i,a),_=X.S;_!==null&&_(f,b),Vd(e,t,b)}catch(N){Ju(e,t,N)}finally{r!==null&&f.types!==null&&(r.types=f.types),X.T=r}}else try{r=n(i,a),Vd(e,t,r)}catch(N){Ju(e,t,N)}}function Vd(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Xd(e,t,a)},function(a){return Ju(e,t,a)}):Xd(e,t,n)}function Xd(e,t,n){t.status="fulfilled",t.value=n,Zd(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Gd(e,n)))}function Ju(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Zd(t),t=t.next;while(t!==a)}e.action=null}function Zd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function wd(e,t){return t}function Pd(e,t){if(re){var n=ze.formState;if(n!==null){e:{var a=ie;if(re){if(Ue){t:{for(var i=Ue,r=Xt;i.nodeType!==8;){if(!r){i=null;break t}if(i=wt(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Ue=wt(i.nextSibling),a=i.data==="F!";break e}}Yn(a)}a=!1}a&&(t=n[0])}}return n=mt(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wd,lastRenderedState:t},n.queue=a,n=dh.bind(null,ie,a),a.dispatch=n,a=Ku(!1),r=tc.bind(null,ie,!1,a.queue),a=mt(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=Xy.bind(null,ie,i,r,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function Kd(e){var t=Xe();return Jd(t,Ae,e)}function Jd(e,t,n){if(t=wu(e,t,wd)[0],e=As(On)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=ol(t)}catch(f){throw f===ii?Ss:f}else a=t;t=Xe();var i=t.queue,r=i.dispatch;return n!==t.memoizedState&&(ie.flags|=2048,ui(9,{destroy:void 0},Zy.bind(null,i,n),null)),[a,r,e]}function Zy(e,t){e.action=t}function $d(e){var t=Xe(),n=Ae;if(n!==null)return Jd(t,n,e);Xe(),t=t.memoizedState,n=Xe();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ui(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=ie.updateQueue,t===null&&(t=Os(),ie.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Id(){return Xe().memoizedState}function js(e,t,n,a){var i=mt();ie.flags|=e,i.memoizedState=ui(1|t,{destroy:void 0},n,a===void 0?null:a)}function zs(e,t,n,a){var i=Xe();a=a===void 0?null:a;var r=i.memoizedState.inst;Ae!==null&&a!==null&&Qu(a,Ae.memoizedState.deps)?i.memoizedState=ui(t,r,n,a):(ie.flags|=e,i.memoizedState=ui(1|t,r,n,a))}function Fd(e,t){js(8390656,8,e,t)}function $u(e,t){zs(2048,8,e,t)}function wy(e){ie.flags|=4;var t=ie.updateQueue;if(t===null)t=Os(),ie.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Wd(e){var t=Xe().memoizedState;return wy({ref:t,nextImpl:e}),function(){if((Te&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function eh(e,t){return zs(4,2,e,t)}function th(e,t){return zs(4,4,e,t)}function nh(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ah(e,t,n){n=n!=null?n.concat([e]):null,zs(4,4,nh.bind(null,t,e),n)}function Iu(){}function ih(e,t){var n=Xe();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&Qu(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function lh(e,t){var n=Xe();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&Qu(t,a[1]))return a[0];if(a=e(),Ma){Ln(!0);try{e()}finally{Ln(!1)}}return n.memoizedState=[a,t],a}function Fu(e,t,n){return n===void 0||(Mn&1073741824)!==0&&(fe&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=mp(),ie.lanes|=e,Wn|=e,n)}function sh(e,t,n,a){return zt(n,t)?n:Pn.current!==null?(e=Fu(e,n,a),zt(e,t)||(Pe=!0),e):(Mn&106)===0||(Mn&1073741824)!==0&&(fe&261930)===0?(Pe=!0,e.memoizedState=n):(e=mp(),ie.lanes|=e,Wn|=e,t)}function rh(e,t,n,a,i){var r=te.p;te.p=r!==0&&8>r?r:8;var f=X.T,b={};b.types=f!==null?f.types:null,X.T=b,tc(e,!1,t,n);try{var _=i(),N=X.S;if(N!==null&&N(b,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var z=Yy(_,a);fl(e,t,z,Bt(e))}else fl(e,t,a,Bt(e))}catch(q){fl(e,t,{then:function(){},status:"rejected",reason:q},Bt())}finally{te.p=r,f!==null&&b.types!==null&&(f.types=b.types),X.T=f}}function Py(){}function Wu(e,t,n,a){if(e.tag!==5)throw Error(u(476));var i=uh(e).queue;rh(e,i,t,yn,n===null?Py:function(){return ch(e),n(a)})}function uh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:yn,baseState:yn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:On,lastRenderedState:yn},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:On,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ch(e){var t=uh(e);t.next===null&&(t=e.alternate.memoizedState),fl(e,t.next.queue,{},Bt())}function ec(){return lt(Mi)}function oh(){return Xe().memoizedState}function fh(){return Xe().memoizedState}function Ky(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Bt();e=Zn(n);var a=wn(t,e,n);a!==null&&(Et(a,t,n),ll(a,t,n)),t={cache:Ou()},e.payload=t;return}t=t.return}}function Jy(e,t,n){var a=Bt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ds(e)?hh(t,n):(n=bu(e,t,n,a),n!==null&&(Et(n,e,a),ph(n,t,a)))}function dh(e,t,n){var a=Bt();fl(e,t,n,a)}function fl(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ds(e))hh(t,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var f=t.lastRenderedState,b=r(f,n);if(i.hasEagerState=!0,i.eagerState=b,zt(b,f))return os(e,t,i,0),ze===null&&cs(),!1}catch{}finally{}if(n=bu(e,t,i,a),n!==null)return Et(n,e,a),ph(n,t,a),!0}return!1}function tc(e,t,n,a){if(a={lane:2,revertLane:Zc(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ds(e)){if(t)throw Error(u(479))}else t=bu(e,n,a,2),t!==null&&Et(t,e,2)}function Ds(e){var t=e.alternate;return e===ie||t!==null&&t===ie}function hh(e,t){si=Rs=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ph(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,mf(e,n)}}var Us={readContext:lt,use:Ns,useCallback:Qe,useContext:Qe,useEffect:Qe,useImperativeHandle:Qe,useLayoutEffect:Qe,useInsertionEffect:Qe,useMemo:Qe,useReducer:Qe,useRef:Qe,useState:Qe,useDebugValue:Qe,useDeferredValue:Qe,useTransition:Qe,useSyncExternalStore:Qe,useId:Qe,useHostTransitionStatus:Qe,useFormState:Qe,useActionState:Qe,useOptimistic:Qe,useMemoCache:Qe,useCacheRefresh:Qe,useEffectEvent:Qe},mh={readContext:lt,use:Ns,useCallback:function(e,t){return mt().memoizedState=[e,t===void 0?null:t],e},useContext:lt,useEffect:Fd,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,js(4194308,4,nh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return js(4194308,4,e,t)},useInsertionEffect:function(e,t){js(4,2,e,t)},useMemo:function(e,t){var n=mt();t=t===void 0?null:t;var a=e();if(Ma){Ln(!0);try{e()}finally{Ln(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=mt();if(n!==void 0){var i=n(t);if(Ma){Ln(!0);try{n(t)}finally{Ln(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=Jy.bind(null,ie,e),[a.memoizedState,e]},useRef:function(e){var t=mt();return e={current:e},t.memoizedState=e},useState:function(e){e=Ku(e);var t=e.queue,n=dh.bind(null,ie,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Iu,useDeferredValue:function(e,t){var n=mt();return Fu(n,e,t)},useTransition:function(){var e=Ku(!1);return e=rh.bind(null,ie,e.queue,!0,!1),mt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=ie,i=mt();if(re){if(n===void 0)throw Error(u(407));n=n()}else{if(n=t(),ze===null)throw Error(u(349));(fe&127)!==0||Ld(a,t,n)}i.memoizedState=n;var r={value:n,getSnapshot:t};return i.queue=r,Fd(kd.bind(null,a,r,e),[e]),a.flags|=2048,ui(9,{destroy:void 0},Bd.bind(null,a,r,n,t),null),n},useId:function(){var e=mt(),t=ze.identifierPrefix;if(re){var n=rn,a=sn;n=(a&~(1<<32-At(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Ms++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Gy++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:ec,useFormState:Pd,useActionState:Pd,useOptimistic:function(e){var t=mt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=tc.bind(null,ie,!0,n),n.dispatch=t,[e,t]},useMemoCache:Zu,useCacheRefresh:function(){return mt().memoizedState=Ky.bind(null,ie)},useEffectEvent:function(e){var t=mt(),n={impl:e};return t.memoizedState=n,function(){if((Te&2)!==0)throw Error(u(440));return n.impl.apply(void 0,arguments)}}},gh={readContext:lt,use:Ns,useCallback:ih,useContext:lt,useEffect:$u,useImperativeHandle:ah,useInsertionEffect:eh,useLayoutEffect:th,useMemo:lh,useReducer:As,useRef:Id,useState:function(){return As(On)},useDebugValue:Iu,useDeferredValue:function(e,t){var n=Xe();return sh(n,Ae.memoizedState,e,t)},useTransition:function(){var e=As(On)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:ol(e),t]},useSyncExternalStore:qd,useId:oh,useHostTransitionStatus:ec,useFormState:Kd,useActionState:Kd,useOptimistic:function(e,t){var n=Xe();return Yd(n,Ae,e,t)},useMemoCache:Zu,useCacheRefresh:fh,useEffectEvent:Wd},$y={readContext:lt,use:Ns,useCallback:ih,useContext:lt,useEffect:$u,useImperativeHandle:ah,useInsertionEffect:eh,useLayoutEffect:th,useMemo:lh,useReducer:Pu,useRef:Id,useState:function(){return Pu(On)},useDebugValue:Iu,useDeferredValue:function(e,t){var n=Xe();return Ae===null?Fu(n,e,t):sh(n,Ae.memoizedState,e,t)},useTransition:function(){var e=Pu(On)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:ol(e),t]},useSyncExternalStore:qd,useId:oh,useHostTransitionStatus:ec,useFormState:$d,useActionState:$d,useOptimistic:function(e,t){var n=Xe();return Ae!==null?Yd(n,Ae,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Zu,useCacheRefresh:fh,useEffectEvent:Wd};function nc(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:w({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ac={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Bt(),i=Zn(a);i.payload=t,n!=null&&(i.callback=n),t=wn(e,i,a),t!==null&&(Et(t,e,a),ll(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Bt(),i=Zn(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=wn(e,i,a),t!==null&&(Et(t,e,a),ll(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Bt(),a=Zn(n);a.tag=2,t!=null&&(a.callback=t),t=wn(e,a,n),t!==null&&(Et(t,e,n),ll(t,e,n))}};function yh(e,t,n,a,i,r,f){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,f):t.prototype&&t.prototype.isPureReactComponent?!Ii(n,a)||!Ii(i,r):!0}function vh(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&ac.enqueueReplaceState(t,t.state,null)}function Oa(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=w({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function bh(e){us(e)}function Sh(e){console.error(e)}function Ch(e){us(e)}function qs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function _h(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function ic(e,t,n){return n=Zn(n),n.tag=3,n.payload={element:null},n.callback=function(){qs(e,t)},n}function Th(e){return e=Zn(e),e.tag=3,e}function Eh(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=a.value;e.payload=function(){return i(r)},e.callback=function(){_h(t,n,a)}}var f=n.stateNode;f!==null&&typeof f.componentDidCatch=="function"&&(e.callback=function(){_h(t,n,a),typeof i!="function"&&(ea===null?ea=new Set([this]):ea.add(this));var b=a.stack;this.componentDidCatch(a.value,{componentStack:b!==null?b:""})})}function Iy(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Sa(t,n,i,!0),n=st.current,n!==null){switch(n.tag){case 31:case 13:case 19:return ft===null?nr():n.alternate===null&&Ye===0&&(Ye=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===Cs?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Gc(e,a,i)),!1;case 22:return n.flags|=65536,a===Cs?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Gc(e,a,i)),!1}throw Error(u(435,n.tag))}return Gc(e,a,i),nr(),!1}if(re)return t=st.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==Eu&&(e=Error(u(422),{cause:a}),el(Yt(e,n)))):(a!==Eu&&(t=Error(u(423),{cause:a}),el(Yt(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=Yt(a,n),i=ic(e.stateNode,a,i),Uu(e,i),Ye!==4&&(Ye=2)),!1;var r=Error(u(520),{cause:a});if(r=Yt(r,n),bl===null?bl=[r]:bl.push(r),Ye!==4&&(Ye=2),t===null)return!0;a=Yt(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=ic(n.stateNode,a,e),Uu(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(ea===null||!ea.has(r))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Th(i),Eh(i,e,n,a),Uu(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var lc=Error(u(461)),Pe=!1;function Ie(e,t,n,a){t.child=e===null?Od(t,null,n,a):Ra(t,e.child,n,a)}function xh(e,t,n,a,i){n=n.render;var r=t.ref;if("ref"in a){var f={};for(var b in a)b!=="ref"&&(f[b]=a[b])}else f=a;return Ca(t),a=Yu(e,t,n,f,r,i),b=Gu(),e!==null&&!Pe?(Vu(e,t,i),Nn(e,t,i)):(re&&b&&ps(t),t.flags|=1,Ie(e,t,a,i),t.child)}function Rh(e,t,n,a,i){if(e===null){var r=n.type;return typeof r=="function"&&!Su(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,Mh(e,t,r,a,i)):(e=ds(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!hc(e,i)){var f=r.memoizedProps;if(n=n.compare,n=n!==null?n:Ii,n(f,a)&&e.ref===t.ref)return Nn(e,t,i)}return t.flags|=1,e=Tn(r,a),e.ref=t.ref,e.return=t,t.child=e}function Mh(e,t,n,a,i){if(e!==null){var r=e.memoizedProps;if(Ii(r,a)&&e.ref===t.ref)if(Pe=!1,t.pendingProps=a=r,hc(e,i))(e.flags&131072)!==0&&(Pe=!0);else return t.lanes=e.lanes,Nn(e,t,i)}return sc(e,t,n,a,i)}function Oh(e,t,n,a){var i=a.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(a=t.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~r}else a=0,t.child=null;return Nh(e,t,r,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&bs(t,r!==null?r.cachePool:null),r!==null?jd(t,r):Lu(),zd(t);else return a=t.lanes=536870912,Nh(e,t,r!==null?r.baseLanes|n:n,n,a)}else r!==null?(bs(t,r.cachePool),jd(t,r),Jn(),t.memoizedState=null):(e!==null&&bs(t,null),Lu(),Jn());return Ie(e,t,i,n),t.child}function dl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Nh(e,t,n,a,i){var r=Au();return r=r===null?null:{parent:Ze._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&bs(t,null),Lu(),zd(t),e!==null&&Sa(e,t,a,!0),t.childLanes=i,null}function Ls(e,t){return t=Bs({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Ah(e,t,n){return Ra(t,e.child,null,n),e=Ls(t,t.pendingProps),e.flags|=2,Dt(t),t.memoizedState=null,e}function Fy(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(re){if(a.mode==="hidden")return e=Ls(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},dl(null,e);if(ku(t),(e=Ue)?(e=nm(e,Xt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Hn!==null?{id:sn,overflow:rn}:null,retryLane:536870912,hydrationErrors:null},n=hd(e),n.return=t,t.child=n,et=t,Ue=null)):e=null,e===null)throw Yn(t);return t.lanes=536870912,null}return Ls(t,a)}var r=e.memoizedState;if(r!==null){var f=r.dehydrated;if(ku(t),i)if(t.flags&256)t.flags&=-257,t=Ah(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(Pe||Sa(e,t,n,!1),i=(n&e.childLanes)!==0,Pe||i){if(Pn.current===null){if(a=ze,a!==null&&(f=gf(a,n),f!==0&&f!==r.retryLane))throw r.retryLane=f,ga(e,f),Et(a,e,f),lc;nr()}t=Ah(e,t,n)}else e=r.treeContext,Ue=wt(f.nextSibling),et=t,re=!0,Qn=null,Xt=!1,e!==null&&gd(t,e),t=Ls(t,a),t.flags|=134221824;return t}return e=Tn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ci(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(u(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function sc(e,t,n,a,i){return Ca(t),n=Yu(e,t,n,a,void 0,i),a=Gu(),e!==null&&!Pe?(Vu(e,t,i),Nn(e,t,i)):(re&&a&&ps(t),t.flags|=1,Ie(e,t,n,i),t.child)}function jh(e,t,n,a,i,r){return Ca(t),t.updateQueue=null,n=Ud(t,a,n,i),Dd(e),a=Gu(),e!==null&&!Pe?(Vu(e,t,r),Nn(e,t,r)):(re&&a&&ps(t),t.flags|=1,Ie(e,t,n,r),t.child)}function zh(e,t,n,a,i){if(Ca(t),t.stateNode===null){var r=Wa,f=n.contextType;typeof f=="object"&&f!==null&&(r=lt(f)),r=new n(a,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=ac,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=a,r.state=t.memoizedState,r.refs={},zu(t),f=n.contextType,r.context=typeof f=="object"&&f!==null?lt(f):Wa,r.state=t.memoizedState,f=n.getDerivedStateFromProps,typeof f=="function"&&(nc(t,n,f,a),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(f=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),f!==r.state&&ac.enqueueReplaceState(r,r.state,null),rl(t,a,r,i),sl(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){r=t.stateNode;var b=t.memoizedProps,_=Oa(n,b);r.props=_;var N=r.context,z=n.contextType;f=Wa,typeof z=="object"&&z!==null&&(f=lt(z));var q=n.getDerivedStateFromProps;z=typeof q=="function"||typeof r.getSnapshotBeforeUpdate=="function",b=t.pendingProps!==b,z||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(b||N!==f)&&vh(t,r,a,f),Xn=!1;var M=t.memoizedState;r.state=M,rl(t,a,r,i),sl(),N=t.memoizedState,b||M!==N||Xn?(typeof q=="function"&&(nc(t,n,q,a),N=t.memoizedState),(_=Xn||yh(t,n,_,a,M,N,f))?(z||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=N),r.props=a,r.state=N,r.context=f,a=_):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{r=t.stateNode,Du(e,t),f=t.memoizedProps,z=Oa(n,f),r.props=z,q=t.pendingProps,M=r.context,N=n.contextType,_=Wa,typeof N=="object"&&N!==null&&(_=lt(N)),b=n.getDerivedStateFromProps,(N=typeof b=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(f!==q||M!==_)&&vh(t,r,a,_),Xn=!1,M=t.memoizedState,r.state=M,rl(t,a,r,i),sl();var j=t.memoizedState;f!==q||M!==j||Xn||e!==null&&e.dependencies!==null&&ys(e.dependencies)?(typeof b=="function"&&(nc(t,n,b,a),j=t.memoizedState),(z=Xn||yh(t,n,z,a,M,j,_)||e!==null&&e.dependencies!==null&&ys(e.dependencies))?(N||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,j,_),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,j,_)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||f===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=j),r.props=a,r.state=j,r.context=_,a=z):(typeof r.componentDidUpdate!="function"||f===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),a=!1)}return r=a,ci(e,t),a=(t.flags&128)!==0,r||a?(r=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&a?(t.child=Ra(t,e.child,null,i),t.child=Ra(t,null,n,i)):Ie(e,t,n,i),t.memoizedState=r.state,e=t.child):e=Nn(e,t,i),e}function Dh(e,t,n,a){return va(),t.flags|=256,Ie(e,t,n,a),t.child}var rc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function uc(e){return{baseLanes:e,cachePool:_d()}}function cc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Lt),e}function Uh(e,t,n){var a=t.pendingProps,i=!1,r=(t.flags&128)!==0,f;if((f=r)||(f=e!==null&&e.memoizedState===null?!1:(rt.current&2)!==0),f&&(i=!0,t.flags&=-129),f=(t.flags&32)!==0,t.flags&=-33,e===null){if(re){if(i?Kn(t):Jn(),(e=Ue)?(e=nm(e,Xt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Hn!==null?{id:sn,overflow:rn}:null,retryLane:536870912,hydrationErrors:null},n=hd(e),n.return=t,t.child=n,et=t,Ue=null)):e=null,e===null)throw Yn(t);return uo(e)?t.lanes=32:t.lanes=536870912,null}return r=a.children,a=a.fallback,i?(Jn(),i=t.mode,r=Bs({mode:"hidden",children:r},i),a=ya(a,i,n,null),r.return=t,a.return=t,r.sibling=a,t.child=r,a=t.child,a.memoizedState=uc(n),a.childLanes=cc(e,f,n),t.memoizedState=rc,dl(null,a)):(Kn(t),oc(t,r))}var b=e.memoizedState;if(b!==null){var _=b.dehydrated;if(_!==null)return Wy(e,t,r,f,a,_,b,n)}return i?(Jn(),i=a.fallback,r=t.mode,b=e.child,_=b.sibling,a=Tn(b,{mode:"hidden",children:a.children}),a.subtreeFlags=b.subtreeFlags&1206910976,_!==null?i=Tn(_,i):(i=ya(i,r,n,null),i.flags|=2),i.return=t,a.return=t,a.sibling=i,t.child=a,dl(null,a),a=t.child,i=e.child.memoizedState,i===null?i=uc(n):(r=i.cachePool,r!==null?(b=Ze._currentValue,r=r.parent!==b?{parent:b,pool:b}:r):r=_d(),i={baseLanes:i.baseLanes|n,cachePool:r}),a.memoizedState=i,a.childLanes=cc(e,f,n),t.memoizedState=rc,dl(e.child,a)):(Kn(t),n=e.child,e=n.sibling,n=Tn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(f=t.deletions,f===null?(t.deletions=[e],t.flags|=16):f.push(e)),t.child=n,t.memoizedState=null,n)}function oc(e,t){return t=Bs({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Bs(e,t){return e=St(22,e,null,t),e.lanes=0,e}function ks(e,t,n){return Ra(t,e.child,null,n),e=oc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Wy(e,t,n,a,i,r,f,b){if(n)return t.flags&256?(Kn(t),t.flags&=-257,ks(e,t,b)):t.memoizedState!==null?(Jn(),t.child=e.child,t.flags|=128,null):(Jn(),r=i.fallback,f=t.mode,i=Bs({mode:"visible",children:i.children},f),r=ya(r,f,b,null),r.flags|=2,i.return=t,r.return=t,i.sibling=r,t.child=i,Ra(t,e.child,null,b),i=t.child,i.memoizedState=uc(b),i.childLanes=cc(e,a,b),t.memoizedState=rc,dl(null,i));if(Kn(t),uo(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var _=a.dgst;return a=_,a!==""&&(i=Error(u(419)),i.stack="",i.digest=a,el({value:i,source:null,stack:null})),ks(e,t,b)}if(Pe||Sa(e,t,b,!1),a=(b&e.childLanes)!==0,Pe||a){if(Pn.current!==null)return ks(e,t,b);if(a=ze,a!==null&&(i=gf(a,b),i!==0&&i!==f.retryLane))throw f.retryLane=i,ga(e,i),Et(a,e,i),lc;return ro(r)||nr(),ks(e,t,b)}return ro(r)?(t.flags|=192,t.child=e.child,null):(e=f.treeContext,Ue=wt(r.nextSibling),et=t,re=!0,Qn=null,Xt=!1,e!==null&&gd(t,e),t=oc(t,i.children),t.flags|=134221824,t)}function qh(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),gs(e.return,t,n)}function Lh(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&xs(n)===null&&(t=e),e=e.sibling}return t}function Hs(e,t,n,a,i,r){var f=e.memoizedState;f===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:r}:(f.isBackwards=t,f.rendering=null,f.renderingStartTime=0,f.last=a,f.tail=n,f.tailMode=i,f.treeForkCount=r)}function fc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function dc(e,t,n){var a=t.pendingProps,i=a.revealOrder,r=a.tail;a=a.children;var f=rt.current;if(t.flags&128)return ul(t,f),null;var b=(f&2)!==0;if(b?(f=f&1|2,t.flags|=128):f&=1,ul(t,f),i==="backwards"&&e!==null?(fc(e),Ie(e,t,a,n),fc(e)):Ie(e,t,a,n),a=re?Wi:0,!b&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&qh(e,n,t);else if(e.tag===19)qh(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":n=Lh(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,fc(t)),Hs(t,!0,i,null,r,a);break;case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&xs(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Hs(t,!0,n,null,r,a);break;case"together":Hs(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=Lh(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Hs(t,!1,i,n,r,a)}return t.child}function Bh(e,t,n){var a=t.pendingProps;return Gn(t,t.type,a.value),Ie(e,t,a.children,n),t.child}function Nn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Wn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Sa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,n=Tn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Tn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function hc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ys(e)))}function ev(e,t,n){switch(t.tag){case 3:Xl(t,t.stateNode.containerInfo),Gn(t,Ze,e.memoizedState.cache),va();break;case 27:case 5:Qr(t);break;case 4:Xl(t,t.stateNode.containerInfo);break;case 10:Gn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ku(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return Kn(t),t.flags|=128,null;a=Sa(e,t,n,!1);var i=t.child.childLanes;return a||(n&i)!==0?Uh(e,t,n):(Kn(t),e=Nn(e,t,n),e!==null?e.sibling:null)}Kn(t);break;case 19:if(t.flags&128)return dc(e,t,n);if(i=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(Sa(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return dc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ul(t,rt.current),a)break;return null;case 22:return t.lanes=0,Oh(e,t,n,t.pendingProps);case 24:Gn(t,Ze,e.memoizedState.cache)}return Nn(e,t,n)}function kh(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Pe=!0;else{if(!hc(e,n)&&(t.flags&128)===0)return Pe=!1,ev(e,t,n);Pe=(e.flags&131072)!==0}else Pe=!1,re&&(t.flags&1048576)!==0&&md(t,Wi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Ea(t.elementType),t.type=e,typeof e=="function")Su(e)?(a=Oa(e,a),t.tag=1,t=zh(null,t,e,a,n)):(t.tag=0,t=sc(null,t,e,a,n));else{if(e!=null){var i=e.$$typeof;if(i===H){t.tag=11,t=xh(null,t,e,a,n);break e}else if(i===xe){t.tag=14,t=Rh(null,t,e,a,n);break e}else if(i===me){t.tag=10,t.type=e,t=Bh(null,t,n);break e}}throw t=ve(e)||e,Error(u(306,t,""))}}return t;case 0:return sc(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=Oa(a,t.pendingProps),zh(e,t,a,i,n);case 3:e:{if(Xl(t,t.stateNode.containerInfo),e===null)throw Error(u(387));a=t.pendingProps;var r=t.memoizedState;i=r.element,Du(e,t),rl(t,a,null,n);var f=t.memoizedState;if(a=f.cache,Gn(t,Ze,a),a!==r.cache&&Mu(t,[Ze],n,!0),sl(),a=f.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:f.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=Dh(e,t,a,n);break e}else if(a!==i){i=Yt(Error(u(424)),t),el(i),t=Dh(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ue=wt(e.firstChild),et=t,re=!0,Qn=null,Xt=!0,n=Od(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(va(),a===i){t=Nn(e,t,n);break e}Ie(e,t,a,n)}t=t.child}return t;case 26:return ci(e,t),e===null?(n=cm(t.type,null,t.pendingProps,null))?t.memoizedState=n:re||(t.stateNode=Gp(t.type,t.pendingProps,Un.current,t)):t.memoizedState=cm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Qr(t),e===null&&re&&(a=t.stateNode=lm(t.type,t.pendingProps,Un.current),et=t,Xt=!0,i=Ue,aa(t.type)?(co=i,Ue=wt(a.firstChild)):Ue=i),Ie(e,t,t.pendingProps.children,n),ci(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&re&&((i=a=Ue)&&(a=Kv(a,t.type,t.pendingProps,Xt),a!==null?(t.stateNode=a,et=t,Ue=wt(a.firstChild),Xt=!1,i=!0):i=!1),i||Yn(t)),Qr(t),i=t.type,r=t.pendingProps,f=e!==null?e.memoizedProps:null,a=r.children,eo(i,r)?a=null:f!==null&&eo(i,f)&&(t.flags|=32),t.memoizedState!==null&&(i=Yu(e,t,Vy,null,null,n),Mi._currentValue=i),ci(e,t),Ie(e,t,a,n),t.child;case 6:return e===null&&re&&((e=n=Ue)&&(n=Jv(n,t.pendingProps,Xt),n!==null?(t.stateNode=n,et=t,Ue=null,e=!0):e=!1),e||Yn(t)),null;case 13:return Uh(e,t,n);case 4:return Xl(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Ra(t,null,a,n):Ie(e,t,a,n),t.child;case 11:return xh(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,ci(e,t),Ie(e,t,a,n),t.child;case 8:return Ie(e,t,t.pendingProps.children,n),t.child;case 12:return Ie(e,t,t.pendingProps.children,n),t.child;case 10:return Bh(e,t,n);case 9:return i=t.type._context,a=t.pendingProps.children,Ca(t),i=lt(i),a=a(i),t.flags|=1,Ie(e,t,a,n),t.child;case 14:return Rh(e,t,t.type,t.pendingProps,n);case 15:return Mh(e,t,t.type,t.pendingProps,n);case 19:return dc(e,t,n);case 31:return Fy(e,t,n);case 22:return Oh(e,t,n,t.pendingProps);case 24:return Ca(t),a=lt(Ze),e===null?(i=Au(),i===null&&(i=ze,r=Ou(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=n),i=r),t.memoizedState={parent:a,cache:i},zu(t),Gn(t,Ze,i)):((e.lanes&n)!==0&&(Du(e,t),rl(t,null,null,n),sl()),i=e.memoizedState,r=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Gn(t,Ze,a)):(a=r.cache,Gn(t,Ze,a),a!==i.cache&&Mu(t,[Ze],n,!0))),Ie(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:re&&ps(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:ci(e,t),Ie(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function An(e){e.flags|=4}function pc(e,t,n,a,i){var r;if((r=(e.mode&32)!==0)&&(r=n===null?hm(t,a):hm(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(bp())e.flags|=8192;else throw xa=Cs,ju}else e.flags&=-16777217}function Hh(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!pm(t))if(bp())e.flags|=8192;else throw xa=Cs,ju}function Qs(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?hf():536870912,e.lanes|=t,pi|=t)}function hl(e,t){if(!re)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function qe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function tv(e,t,n){var a=t.pendingProps;switch(Tu(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(t),null;case 1:return qe(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Rn(Ze),Qa(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ni(t)?An(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,xu())),qe(t),null;case 26:var i=t.type,r=t.memoizedState;return e===null?(An(t),r!==null?(qe(t),Hh(t,r)):(qe(t),pc(t,i,null,a,n))):r?r!==e.memoizedState?(An(t),qe(t),Hh(t,r)):(qe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&An(t),qe(t),pc(t,i,e,a,n)),null;case 27:if(Zl(t),n=Un.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&An(t);else{if(!a){if(t.stateNode===null)throw Error(u(166));return qe(t),t.subtreeFlags&=-33554433,null}e=an.current,ni(t)?yd(t):(e=lm(i,a,n),t.stateNode=e,An(t))}return qe(t),t.subtreeFlags&=-33554433,null;case 5:if(Zl(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&An(t);else{if(!a){if(t.stateNode===null)throw Error(u(166));return qe(t),t.subtreeFlags&=-33554433,null}if(r=an.current,ni(t))yd(t);else{var f=El(Un.current);switch(r){case 1:r=f.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=f.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=f.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=f.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=f.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?f.createElement("select",{is:a.is}):f.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?f.createElement(i,{is:a.is}):f.createElement(i)}}r[it]=t,r[bt]=a;e:for(f=t.child;f!==null;){if(f.tag===5||f.tag===6)r.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;f=f.return}f.sibling.return=f.return,f=f.sibling}t.stateNode=r;e:switch(ct(r,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&An(t)}}return qe(t),t.subtreeFlags&=-33554433,pc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&An(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(u(166));if(e=Un.current,ni(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=et,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[it]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||kp(e.nodeValue,n)),e||Yn(t,!0)}else e=El(e).createTextNode(a),e[it]=t,t.stateNode=e}return qe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=ni(t),n!==null){if(e===null){if(!a)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[it]=t}else va(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;qe(t),e=!1}else n=xu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Dt(t),t):(Dt(t),null);if((t.flags&128)!==0)throw Error(u(558))}return qe(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ni(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(u(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(u(317));i[it]=t}else va(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;qe(t),i=!1}else i=xu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Dt(t),t):(Dt(t),null)}return Dt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Qs(t,t.updateQueue),qe(t),null);case 4:return Qa(),e===null&&Jc(t.stateNode.containerInfo),t.flags|=67108864,qe(t),null;case 10:return Rn(t.type),qe(t),null;case 19:if(Hu(t),a=t.memoizedState,a===null)return qe(t),null;if(i=(t.flags&128)!==0,r=a.rendering,r===null)if(i)hl(a,!1);else{if(Ye!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=xs(e),r!==null){for(t.flags|=128,hl(a,!1),e=r.updateQueue,t.updateQueue=e,Qs(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)dd(n,e),n=n.sibling;return ul(t,rt.current&1|2),re&&En(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Ot()>Fs&&(t.flags|=128,i=!0,hl(a,!1),t.lanes=4194304)}else{if(!i)if(e=xs(r),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Qs(t,e),hl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!re)return qe(t),null}else 2*Ot()-a.renderingStartTime>Fs&&n!==536870912&&(t.flags|=128,i=!0,hl(a,!1),t.lanes=4194304);a.isBackwards?(r.sibling=t.child,t.child=r):(e=a.last,e!==null?e.sibling=r:t.child=r,a.last=r)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Ot(),e.sibling=null,r=rt.current,r=i?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||re?ul(t,r):(n=r,De(st,t),De(rt,n),ft===null&&(ft=t)),re&&En(t,a.treeForkCount),e}return qe(t),null;case 22:case 23:return Dt(t),Bu(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(qe(t),t.subtreeFlags&6&&(t.flags|=8192)):qe(t),n=t.updateQueue,n!==null&&Qs(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&at(Ta),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Rn(Ze),qe(t),null;case 25:return null;case 30:return t.flags|=33554432,qe(t),null}throw Error(u(156,t.tag))}function nv(e,t){switch(Tu(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Rn(Ze),Qa(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Zl(t),null;case 31:if(t.memoizedState!==null){if(Dt(t),t.alternate===null)throw Error(u(340));va()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Dt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));va()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Hu(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Qa(),null;case 10:return Rn(t.type),null;case 22:case 23:return Dt(t),Bu(),e!==null&&at(Ta),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Rn(Ze),null;case 25:return null;default:return null}}function Qh(e,t){switch(Tu(t),t.tag){case 3:Rn(Ze),Qa();break;case 26:case 27:case 5:Zl(t);break;case 4:Qa();break;case 31:t.memoizedState!==null&&Dt(t);break;case 13:Dt(t);break;case 19:Hu(t);break;case 10:Rn(t.type);break;case 22:case 23:Dt(t),Bu(),e!==null&&at(Ta);break;case 24:Rn(Ze)}}function pl(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var r=n.create,f=n.inst;a=r(),f.destroy=a}n=n.next}while(n!==i)}}catch(b){Oe(t,t.return,b)}}function $n(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var r=i.next;a=r;do{if((a.tag&e)===e){var f=a.inst,b=f.destroy;if(b!==void 0){f.destroy=void 0,i=t;var _=n,N=b;try{N()}catch(z){Oe(i,_,z)}}}a=a.next}while(a!==r)}}catch(z){Oe(t,t.return,z)}}function Yh(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ad(t,n)}catch(a){Oe(e,e.return,a)}}}function Gh(e,t,n){n.props=Oa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Oe(e,t,a)}}function un(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var i=e.stateNode,r=Cn(e.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=Jp(r)),a=i.ref;break;case 7:if(e.stateNode===null){var f=new kt(e);y(e.child,!1,wv,f,void 0,void 0),e.stateNode=f}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(b){Oe(e,t,b)}}function ut(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){Oe(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){Oe(e,t,i)}else n.current=null}function Ys(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)tm(e.stateNode,t[n])}function Vh(e){for(var t=e.return;t!==null&&(gc(t)&&tm(e.stateNode,t.stateNode),!mc(t));)t=t.return}function ml(e){for(var t=e.return;t!==null&&(gc(t)&&Pv(e.stateNode,t.stateNode),!mc(t));)t=t.return}function mc(e){return e.tag===5||e.tag===3||e.tag===27}function gc(e){return e&&e.tag===7&&e.stateNode!==null}function yc(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){Oe(e,e.return,i)}}function vc(e,t,n){try{var a=e.stateNode;Ov(a,e.type,n,t),a[bt]=t}catch(i){Oe(e,e.return,i)}}function Xh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&aa(e.type)||e.tag===4}function bc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Xh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&aa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Sc(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ln)),Ys(e,a),be=!0;else if(i!==4&&(i===27&&(Ys(e,a),a=null,aa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Sc(e,t,n,a),e=e.sibling;e!==null;)Sc(e,t,n,a),e=e.sibling}function Gs(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Ys(e,a),be=!0;else if(i!==4&&(i===27&&(Ys(e,a),a=null,aa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Gs(e,t,n,a),e=e.sibling;e!==null;)Gs(e,t,n,a),e=e.sibling}function Zh(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);ct(t,a,n),t[it]=e,t[bt]=n}catch(r){Oe(e,e.return,r)}}var Vs=!1,Ut=null;function wh(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Vs=!0)}var cn=null;function Ph(){var e=cn;return cn=null,e}var Ct=0;function oi(e,t,n,a,i){return Ct=0,Kh(e.child,t,n,a,i)}function Kh(e,t,n,a,i){for(var r=!1;e!==null;){if(e.tag===5){var f=e.stateNode;if(a!==null){var b=ao(f);a.push(b),b.view&&(r=!0)}else r||ao(f).view&&(r=!0);Vs=!0,Pp(f,Ct===0?t:t+"_"+Ct,n),Ct++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Kh(e.child,t,n,a,i)&&(r=!0));e=e.sibling}return r}function on(e,t){for(;e!==null;)e.tag===5?Kp(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||on(e.child,t)),e=e.sibling}function Xs(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xs(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(u(544));var n=t.name;t=_n(t.default,t.share),t!=="none"&&(oi(e,n,t,null,!1)||on(e.child,!1))}e=e.sibling}}function Cc(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,i=Cn(a,n),r=_n(a.default,n.paired?a.share:a.enter);r!=="none"?oi(e,i,r,null,!1)?(Xs(e),n.paired||t||vi(e,a.onEnter)):on(e.child,!1):Xs(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Cc(e,t),e=e.sibling;else Xs(e)}function _c(e){if(Ut!==null&&Ut.size!==0){var t=Ut;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var i=t.get(a);if(i!==void 0){var r=_n(n.default,n.share);if(r!=="none"&&(oi(e,a,r,null,!1)?(r=e.stateNode,i.paired=r,r.paired=i,vi(e,n.onShare)):on(e.child,!1)),t.delete(a),t.size===0)break}}}_c(e)}e=e.sibling}}}function Tc(e){if(e.tag===30){var t=e.memoizedProps,n=Cn(t,e.stateNode),a=Ut!==null?Ut.get(n):void 0,i=_n(t.default,a!==void 0?t.share:t.exit);i!=="none"&&(oi(e,n,i,null,!1)?a!==void 0?(i=e.stateNode,a.paired=i,i.paired=a,Ut.delete(n),vi(e,t.onShare)):vi(e,t.onExit):on(e.child,!1)),Ut!==null&&_c(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Tc(e),e=e.sibling;else Ut!==null&&_c(e)}function Jh(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Cn(t,e.stateNode);t=_n(t.default,t.update),e.flags&=-5,t!=="none"&&oi(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Jh(e);e=e.sibling}}function Ec(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,on(e.child,!1))}Ec(e)}e=e.sibling}}function Zs(e){if(e.tag===30)e.stateNode.paired=null,on(e.child,!1),Ec(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Zs(e),e=e.sibling;else Ec(e)}function $h(e){for(e=e.child;e!==null;)e.tag===30?on(e.child,!1):(e.subtreeFlags&33554432)!==0&&$h(e),e=e.sibling}function xc(e,t,n,a,i,r,f){for(var b=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null&&Ct<r.length){var N=r[Ct],z=ao(_);(N.view||z.view)&&(b=!0);var q;if(q=(e.flags&4)===0)if(z.clip)q=!0;else{q=N.rect;var M=z.rect;q=q.y!==M.y||q.x!==M.x||q.height!==M.height||q.width!==M.width}q&&(e.flags|=4),z.abs?z=!N.abs:(N=N.rect,z=z.rect,z=N.height!==z.height||N.width!==z.width),z&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Pp(_,Ct===0?n:n+"_"+Ct,i),b&&(e.flags&4)!==0||(cn===null&&(cn=[]),cn.push(_,Ct===0?a:a+"_"+Ct,t.memoizedProps)),Ct++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&f?e.flags|=t.flags&32:xc(e,t.child,n,a,i,r,f)&&(b=!0));t=t.sibling}return b}function Ih(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,i=Cn(n,a),r=_n(n.default,n.update),f;f=e.memoizedState,e.memoizedState=null,a=e;var b=e.child;Ct=0,i=xc(a,b,i,i,r,f,!1),(e.flags&4)!==0&&i&&vi(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Ih(e);e=e.sibling}}var tt=!1,Re=!1,fn=!1,Rc=!1,Fh=typeof WeakSet=="function"?WeakSet:Set,nt=null,dn=!1,gl=!1,ws=!1,Mc=!1;function av(e,t,n){if(e=e.containerInfo,Fc=Oi,e=nd(e),hu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var r=i.anchorOffset,f=i.focusNode;i=i.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var b=0,_=-1,N=-1,z=0,q=0,M=e,j=null;t:for(;;){for(var k;M!==a||r!==0&&M.nodeType!==3||(_=b+r),M!==f||i!==0&&M.nodeType!==3||(N=b+i),M.nodeType===3&&(b+=M.nodeValue.length),(k=M.firstChild)!==null;)j=M,M=k;for(;;){if(M===e)break t;if(j===a&&++z===r&&(_=b),j===f&&++q===i&&(N=b),(k=M.nextSibling)!==null)break;M=j,j=M.parentNode}M=k}a=_===-1||N===-1?null:{start:_,end:N}}else a=null}a=a||{start:0,end:0}}else a=null;for(Wc={focusedElem:e,selectionRange:a},Oi=!1,n=(n&335544064)===n,nt=t,t=n?9270:1024;nt!==null;){if(e=nt,n&&(a=e.deletions,a!==null))for(r=0;r<a.length;r++)n&&Tc(a[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&wh(e),Ps(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&Tc(a),Ps(n);continue}else if(a!==null&&a.memoizedState!==null){n&&wh(e),Ps(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,nt=a):(n&&Jh(e),Ps(n))}}Ut=null}function Ps(e){for(;nt!==null;){var t=nt,n=e,a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){n=void 0,i=a.memoizedProps,a=a.memoizedState;var r=t.stateNode;try{var f=Oa(t.type,i);n=r.getSnapshotBeforeUpdate(f,a),r.__reactInternalSnapshotBeforeUpdate=n}catch(b){Oe(t,t.return,b)}}break;case 3:if((i&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)so(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":so(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Cn(a.memoizedProps,a.stateNode),i=t.memoizedProps,i=_n(i.default,i.update),i!=="none"&&oi(a,n,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(u(163))}if(a=t.sibling,a!==null){a.return=t.return,nt=a;break}nt=t.return}}function Wh(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:hn(e,n),a&4&&pl(5,n);break;case 1:if(hn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(f){Oe(n,n.return,f)}else{var i=Oa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(f){Oe(n,n.return,f)}}a&64&&Yh(n),a&512&&un(n,n.return);break;case 3:if(hn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ad(e,t)}catch(f){Oe(n,n.return,f)}}break;case 27:t===null&&a&4&&Zh(n);case 26:case 5:hn(e,n),t===null&&a&4&&yc(n),a&512&&un(n,n.return);break;case 12:hn(e,n);break;case 31:hn(e,n),a&4&&ap(e,n);break;case 13:hn(e,n),a&4&&ip(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=mv.bind(null,n),$v(e,n))));break;case 22:if(a=n.memoizedState!==null||tt,!a){var r=t!==null&&t.memoizedState!==null||Re;t=tt,i=Re,tt=a,(Re=r)&&!i?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Ft(e,n,a)):hn(e,n),tt=t,Re=i}break;case 30:hn(e,n),a&512&&un(n,n.return);break;case 7:a&512&&un(n,n.return);default:hn(e,n)}}function Oc(e,t){for(e=e.child;e!==null;)ep(e,t),e=e.sibling}function ep(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=e.stateNode,r=e.memoizedProps.style,f=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(_){Oe(e,e.return,_)}Nc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,be=!0}catch(_){Oe(e,e.return,_)}break;case 18:try{var b=e.stateNode;t?wp(b,!0):wp(e.stateNode,!1)}catch(_){Oe(e,e.return,_)}break;case 22:case 23:e.memoizedState===null&&Oc(e,t);break;default:Oc(e,t)}}function Nc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:ep(n,a);break e;case 22:n.memoizedState===null&&Nc(n,a);break e;default:Nc(n,a)}}e=e.sibling}}function tp(e){var t=e.alternate;t!==null&&(e.alternate=null,tp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Fl(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ke=null,_t=!1;function $t(e,t,n){for(n=n.child;n!==null;)np(e,t,n),n=n.sibling}function np(e,t,n){if(Nt&&typeof Nt.onCommitFiberUnmount=="function")try{Nt.onCommitFiberUnmount(Hi,n)}catch{}switch(n.tag){case 26:Re||ut(n,t),$t(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Re&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Re||ut(n,t),ml(n);var a=ke,i=_t;aa(n.type)&&(ke=n.stateNode,_t=!1),$t(e,t,n),sm(n.stateNode,n.type,n.memoizedProps),ke=a,_t=i;break;case 5:Re||ut(n,t),ml(n);case 6:if(n.tag===6&&ml(n),a=ke,i=_t,ke=null,$t(e,t,n),ke=a,_t=i,ke!==null)if(_t)try{(ke.nodeType===9?ke.body:ke.nodeName==="HTML"?ke.ownerDocument.body:ke).removeChild(n.stateNode),be=!0}catch(r){Oe(n,t,r)}else try{ke.removeChild(n.stateNode),be=!0}catch(r){Oe(n,t,r)}break;case 18:ke!==null&&(_t?(e=ke,Zp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Ni(e)):Zp(ke,n.stateNode));break;case 4:a=ke,i=_t,ke=n.stateNode.containerInfo,_t=!0,$t(e,t,n),ke=a,_t=i;break;case 0:case 11:case 14:case 15:$n(2,n,t),Re||$n(4,n,t),$t(e,t,n);break;case 1:Re||(ut(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Gh(n,t,a)),$t(e,t,n);break;case 21:$t(e,t,n);break;case 22:Re=(a=Re)||n.memoizedState!==null,$t(e,t,n),Re=a;break;case 30:ut(n,t),$t(e,t,n);break;case 7:Re||ut(n,t),$t(e,t,n);break;default:$t(e,t,n)}}function ap(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ni(e)}catch(n){Oe(t,t.return,n)}}}function ip(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ni(e)}catch(n){Oe(t,t.return,n)}}function iv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Fh),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Fh),t;default:throw Error(u(435,e.tag))}}function Ks(e,t){var n=iv(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=gv.bind(null,e,a);a.then(i,i)}})}function gt(e,t,n){var a=t.deletions;if(a!==null)for(var i=0;i<a.length;i++){var r=a[i],f=e,b=t,_=b;e:for(;_!==null;){switch(_.tag){case 27:if(aa(_.type)){ke=_.stateNode,_t=!1;break e}break;case 5:ke=_.stateNode,_t=!1;break e;case 3:case 4:ke=_.stateNode.containerInfo,_t=!0;break e}_=_.return}if(ke===null)throw Error(u(160));np(f,b,r),ke=null,_t=!1,f=r.alternate,f!==null&&(f.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)lp(t,e,n),t=t.sibling}var It=null;function lp(e,t,n){var a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var f=a[r];f.ref.impl=f.nextImpl}gt(t,e,n),yt(e),i&4&&($n(3,e,e.return),pl(3,e),$n(5,e,e.return));break;case 1:gt(t,e,n),yt(e),i&512&&(Re||a===null||ut(a,a.return)),i&64&&tt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(r=It,gt(t,e,n),yt(e),i&512&&(Re||a===null||ut(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(tt)e.stateNode=Gp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=r.ownerDocument||r;t:switch(t){case"title":a=i.getElementsByTagName("title")[0],(!a||a[Gi]||a[it]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(t),i.head.insertBefore(a,i.querySelector("head > title"))),ct(a,t,n),a[it]=e,We(a),t=a;break e;case"link":if(r=dm("link","href",i).get(t+(n.href||""))){for(f=0;f<r.length;f++)if(a=r[f],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(f,1);break t}}a=i.createElement(t),ct(a,t,n),i.head.appendChild(a);break;case"meta":if(r=dm("meta","content",i).get(t+(n.content||""))){for(f=0;f<r.length;f++)if(a=r[f],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(f,1);break t}}a=i.createElement(t),ct(a,t,n),i.head.appendChild(a);break;default:throw Error(u(468,t))}a[it]=e,We(a),t=a}e.stateNode=t}else tt||po(r,e.type,e.stateNode);else e.stateNode=fm(r,n,e.memoizedProps);else i!==n?(i===null?(t=a.stateNode,t===null||Re||t.parentNode.removeChild(t)):i.count--,n===null?tt||po(r,e.type,e.stateNode):fm(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&vc(e,e.memoizedProps,a.memoizedProps);break;case 27:gt(t,e,n),yt(e),i&512&&(Re||a===null||ut(a,a.return)),a!==null&&i&4&&vc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(r=fn,fn=!1,gt(t,e,n),fn=r,yt(e),i&512&&(Re||a===null||ut(a,a.return)),e.flags&32){t=e.stateNode;try{wa(t,""),be=!0}catch(z){Oe(e,e.return,z)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,vc(e,t,a!==null?a.memoizedProps:t)),i&1024&&(Rc=!0);break;case 6:if(gt(t,e,n),yt(e),i&4){if(e.stateNode===null)throw Error(u(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,be=!0}catch(z){Oe(e,e.return,z)}}break;case 3:if(be=!1,cr=null,r=It,It=xl(t.containerInfo),gt(t,e,n),It=r,yt(e),i&4&&a!==null&&a.memoizedState.isDehydrated)try{Ni(t.containerInfo)}catch(z){Oe(e,e.return,z)}Rc&&(Rc=!1,sp(e)),be=!1;break;case 4:i=fn,fn=tt,a=Rf(),r=It,It=xl(e.stateNode.containerInfo),gt(t,e,n),yt(e),It=r,be&&gl&&(ws=!0),be=a,fn=i;break;case 12:gt(t,e,n),yt(e);break;case 31:gt(t,e,n),yt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ks(e,t)));break;case 13:gt(t,e,n),yt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Is=Ot()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ks(e,t)));break;case 22:r=e.memoizedState!==null,f=a!==null&&a.memoizedState!==null;var b=tt,_=Re,N=fn;tt=b||r,fn=N||r,Re=_||f,gt(t,e,n),Re=_,fn=N,tt=b,yt(e),i&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||a===null||f||tt||Re||(t=f||Re,n=tt,a=Re,tt=r||tt,Re=t,In(e,2),tt=n,Re=a),!r&&fn||Oc(e,r)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ks(e,n))));break;case 19:gt(t,e,n),yt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ks(e,t)));break;case 30:i&512&&(Re||a===null||ut(a,a.return)),i=Rf(),r=gl,f=(n&335544064)===n,b=e.memoizedProps,gl=f&&_n(b.default,b.update)!=="none",gt(t,e,n),yt(e),f&&a!==null&&be&&(e.flags|=4),gl=r,be=i;break;case 21:break;case 7:i&512&&(Re||a===null||ut(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:gt(t,e,n),yt(e)}}function yt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Xh(a)){n=a;break}a=a.return}a=null;for(var i=e.return;i!==null;){if(gc(i)){var r=i.stateNode;a===null?a=[r]:a.push(r)}if(mc(i))break;i=i.return}var f=a;if(n==null)throw Error(u(160));switch(n.tag){case 27:var b=n.stateNode,_=bc(e);Gs(e,_,b,f);break;case 5:var N=n.stateNode;n.flags&32&&(wa(N,""),n.flags&=-33);var z=bc(e);Gs(e,z,N,f);break;case 3:case 4:var q=n.stateNode.containerInfo,M=bc(e);Sc(e,M,q,f);break;default:throw Error(u(161))}}catch(j){Oe(e,e.return,j)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function sp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;sp(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Oi=!0,t.reset(),Oi=!1),e=e.sibling}}function fi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)rp(t,e),t=t.sibling;else Ih(t)}function rp(e,t){var n=e.alternate;if(n===null)Cc(e,!1);else switch(e.tag){case 3:if(Mc=dn=!1,Ph(),fi(t,e),!dn&&!ws){if(e=cn,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var i=e[a+1];Kp(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Mc=!0}cn=null;break;case 5:fi(t,e);break;case 4:a=dn,dn=!1,fi(t,e),dn&&(ws=!0),dn=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Cc(e,!1):fi(t,e));break;case 30:a=dn,i=Ph(),dn=!1,fi(t,e),dn&&(e.flags|=4);var r=e.memoizedProps,f=e.stateNode;t=Cn(r,f),f=Cn(n.memoizedProps,f);var b=_n(r.default,r.update);b==="none"?t=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,Ct=0,t=xc(e,n,t,f,b,r,!0),Ct!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(vi(e,e.memoizedProps.onUpdate),cn=i):i!==null&&(i.push.apply(i,cn),cn=i),dn=(e.flags&32)!==0?!0:a;break;default:fi(t,e)}}function hn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Wh(e,t.alternate,t),t=t.sibling}function In(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:$n(4,n,n.return),In(n,a);break;case 1:ut(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&Gh(n,n.return,i),In(n,a);break;case 27:(a&2)!==0&&sm(n.stateNode,n.type,n.memoizedProps);case 5:ut(n,n.return),n.tag!==5&&n.tag!==27||ml(n),In(n,a);break;case 6:ml(n);break;case 26:ut(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Re||i.parentNode.removeChild(i),In(n,a);break;case 22:n.memoizedState===null&&In(n,a);break;case 30:ut(n,n.return),In(n,a);break;case 7:ut(n,n.return);default:In(n,a)}e=e.sibling}}function Ft(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,i=e,r=t,f=r.flags,b=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:Ft(i,r,n),pl(4,r);break;case 1:if(Ft(i,r,n),a=r,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(z){Oe(a,a.return,z)}if(a=r,i=a.updateQueue,i!==null){var _=a.stateNode;try{var N=i.shared.hiddenCallbacks;if(N!==null)for(i.shared.hiddenCallbacks=null,i=0;i<N.length;i++)Nd(N[i],_)}catch(z){Oe(a,a.return,z)}}b&&f&64&&Yh(r),un(r,r.return);break;case 27:(n&2)!==0&&Zh(r);case 5:r.tag!==5&&r.tag!==27||Vh(r),Ft(i,r,n),b&&a===null&&f&4&&yc(r),un(r,r.return);break;case 6:Vh(r);break;case 26:_=r.stateNode,r.memoizedState!==null||_===null||tt||po(xl(_.ownerDocument),r.type,_),Ft(i,r,n),b&&a===null&&f&4&&yc(r),un(r,r.return);break;case 12:Ft(i,r,n);break;case 31:Ft(i,r,n),b&&f&4&&ap(i,r);break;case 13:Ft(i,r,n),b&&f&4&&ip(i,r);break;case 22:r.memoizedState===null&&Ft(i,r,n),un(r,r.return);break;case 30:Ft(i,r,n),un(r,r.return);break;case 7:un(r,r.return);default:Ft(i,r,n)}t=t.sibling}}function Ac(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&tl(n))}function jc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&tl(e))}function Zt(e,t,n,a){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)up(e,t,n,a),t=t.sibling;else i&&$h(t)}function up(e,t,n,a){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Zs(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:Zt(e,t,n,a),r&2048&&pl(9,t);break;case 1:Zt(e,t,n,a);break;case 3:Zt(e,t,n,a),i&&Mc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&tl(r)));break;case 12:if(r&2048){Zt(e,t,n,a),r=t.stateNode;try{var f=t.memoizedProps,b=f.id,_=f.onPostCommit;typeof _=="function"&&_(b,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(N){Oe(t,t.return,N)}}else Zt(e,t,n,a);break;case 31:Zt(e,t,n,a);break;case 13:Zt(e,t,n,a);break;case 23:break;case 22:f=t.stateNode,b=t.alternate,t.memoizedState!==null?(i&&b!==null&&b.memoizedState===null&&Zs(b),f._visibility&2?Zt(e,t,n,a):yl(e,t)):(i&&b!==null&&b.memoizedState!==null&&Zs(t),f._visibility&2?Zt(e,t,n,a):(f._visibility|=2,di(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),r&2048&&Ac(b,t);break;case 24:Zt(e,t,n,a),r&2048&&jc(t.alternate,t);break;case 30:i&&(r=t.alternate,r!==null&&(on(r.child,!0),on(t.child,!0))),Zt(e,t,n,a);break;default:Zt(e,t,n,a)}}function di(e,t,n,a,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,f=t,b=n,_=a,N=f.flags;switch(f.tag){case 0:case 11:case 15:di(r,f,b,_,i),pl(8,f);break;case 23:break;case 22:var z=f.stateNode;f.memoizedState!==null?z._visibility&2?di(r,f,b,_,i):yl(r,f):(z._visibility|=2,di(r,f,b,_,i)),i&&N&2048&&Ac(f.alternate,f);break;case 24:di(r,f,b,_,i),i&&N&2048&&jc(f.alternate,f);break;default:di(r,f,b,_,i)}t=t.sibling}}function yl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:yl(n,a),i&2048&&Ac(a.alternate,a);break;case 24:yl(n,a),i&2048&&jc(a.alternate,a);break;default:yl(n,a)}t=t.sibling}}var Na=8192;function Aa(e,t,n){if(e.subtreeFlags&Na)for(e=e.child;e!==null;)cp(e,t,n),e=e.sibling}function cp(e,t,n){switch(e.tag){case 26:Aa(e,t,n),e.flags&Na&&(e.memoizedState!==null?o1(n,It,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&gm(n,e)));break;case 5:Aa(e,t,n),e.flags&Na&&(e=e.stateNode,(t&335544128)===t&&gm(n,e));break;case 3:case 4:var a=It;It=xl(e.stateNode.containerInfo),Aa(e,t,n),It=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Na,Na=16777216,Aa(e,t,n),Na=a):Aa(e,t,n));break;case 30:if((e.flags&Na)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var i=e.stateNode;i.paired=null,Ut===null&&(Ut=new Map),Ut.set(a,i)}Aa(e,t,n);break;default:Aa(e,t,n)}}function op(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function vl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];nt=a,dp(a,e)}op(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)fp(e),e=e.sibling}function fp(e){switch(e.tag){case 0:case 11:case 15:vl(e),e.flags&2048&&$n(9,e,e.return);break;case 3:vl(e);break;case 12:vl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Js(e)):vl(e);break;default:vl(e)}}function Js(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];nt=a,dp(a,e)}op(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:$n(8,t,t.return),Js(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Js(t));break;default:Js(t)}e=e.sibling}}function dp(e,t){for(;nt!==null;){var n=nt;switch(n.tag){case 0:case 11:case 15:$n(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:tl(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,nt=a;else e:for(n=e;nt!==null;){a=nt;var i=a.sibling,r=a.return;if(tp(a),a===n){nt=null;break e}if(i!==null){i.return=r,nt=i;break e}nt=r}}}var lv={getCacheForType:function(e){var t=lt(Ze),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return lt(Ze).controller.signal}},sv=typeof WeakMap=="function"?WeakMap:Map,Te=0,ze=null,ue=null,fe=0,Me=0,qt=null,Fn=!1,hi=!1,zc=!1,jn=0,Ye=0,Wn=0,ja=0,$s=0,Lt=0,pi=0,bl=null,Tt=null,Dc=!1,Is=0,hp=0,Fs=1/0,Ws=null,ea=null,He=0,Wt=null,za=null,pn=0,Uc=0,qc=null,pp=null,mi=null,gi=null,yi=null,Sl=0,er=null;function Bt(){return(Te&2)!==0&&fe!==0?fe&-fe:X.T!==null?Zc():yf()}function mp(){if(Lt===0)if((fe&536870912)===0||re){var e=Kl;Kl<<=1,(Kl&3932160)===0&&(Kl=262144),Lt=e}else Lt=536870912;return e=st.current,e!==null&&(e.flags|=32),Lt}function vi(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=Jp(Cn(e.memoizedProps,n))),gi===null&&(gi=[]),gi.push(t.bind(null,a))}}function Et(e,t,n){(e===ze&&(Me===2||Me===9)||e.cancelPendingCommit!==null)&&(bi(e,0),ta(e,fe,Lt,!1)),Yi(e,n),((Te&2)===0||e!==ze)&&(e===ze&&((Te&2)===0&&(ja|=n),Ye===4&&ta(e,fe,Lt,!1)),mn(e))}function gp(e,t,n){if((Te&6)!==0)throw Error(u(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Qi(e,t),i=a?cv(e,t):Bc(e,t,!0),r=a;do{if(i===0){hi&&!a&&ta(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!rv(n)){i=Bc(e,t,!1),r=!1;continue}if(i===2){if(r=t,e.errorRecoveryDisabledLanes&r)var f=0;else f=e.pendingLanes&-536870913,f=f!==0?f:f&536870912?536870912:0;if(f!==0){t=f;e:{var b=e;i=bl;var _=b.current.memoizedState.isDehydrated;if(_&&(bi(b,f).flags|=256),f=Bc(b,f,!1),f!==2&&f!==6){if(zc&&!_){b.errorRecoveryDisabledLanes|=r,ja|=r,i=4;break e}r=Tt,Tt=i,r!==null&&(Tt===null?Tt=r:Tt.push.apply(Tt,r))}i=f}if(r=!1,i!==2)continue}}if(i===1){bi(e,0),ta(e,t,0,!0);break}e:{switch(a=e,r=i,r){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ta(a,t,Lt,!Fn);break e;case 2:Tt=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(i=Is+300-Ot(),10<i)){if(ta(a,t,Lt,!Fn),$l(a,0,!0)!==0)break e;pn=t,a.timeoutHandle=no(yp.bind(null,a,n,Tt,Ws,Dc,t,Lt,ja,pi,Fn,r,"Throttled",-0,0),i);break e}yp(a,n,Tt,Ws,Dc,t,Lt,ja,pi,Fn,r,null,-0,0)}}break}while(!0);mn(e)}function yp(e,t,n,a,i,r,f,b,_,N,z,q,M,j){e.timeoutHandle=-1;var k=t.subtreeFlags,Y=(r&335544064)===r;if(q=null,(Y||k&8192||(k&16785408)===16785408)&&(q={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ln},Ut=null,cp(t,r,q),Y&&(k=q,Y=e.containerInfo,Y=(Y.nodeType===9?Y:Y.ownerDocument).__reactViewTransition,Y!=null&&(k.count++,k.waitingForViewTransition=!0,k=Ol.bind(k),Y.finished.then(k,k))),k=(r&62914560)===r?Is-Ot():(r&4194048)===r?hp-Ot():0,k=f1(q,k),k!==null)){pn=r,e.cancelPendingCommit=k(xp.bind(null,e,t,r,n,a,i,f,b,_,N,z,q,null,M,j)),ta(e,r,f,!N);return}xp(e,t,r,n,a,i,f,b,_,N,z,q)}function rv(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],r=i.getSnapshot;i=i.value;try{if(!zt(r(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ta(e,t,n,a){t=df(e,t),t&=~$s,t&=~ja,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var r=31-At(i),f=1<<r;a[r]=-1,i&=~f}n!==0&&pf(e,n,t)}function tr(){return(Te&6)===0?(Cl(0),!1):!0}function Lc(){if(ue!==null){if(Me===0)var e=ue.return;else e=ue,xn=ba=null,Xu(e),li=null,il=0,e=ue;for(;e!==null;)Qh(e.alternate,e),e=e.return;ue=null}}function bi(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,jv(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),pn=0,Lc(),ze=e,ue=n=Tn(e.current,null),fe=t,Me=0,qt=null,Fn=!1,hi=Qi(e,t),zc=!1,pi=Lt=$s=ja=Wn=Ye=0,Tt=bl=null,Dc=!1,jn=df(e,t),cs(),n}function vp(e,t){ie=null,X.H=Us,t===ii||t===Ss?(t=xd(),Me=3):t===ju?(t=xd(),Me=4):Me=t===lc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,qt=t,ue===null&&(Ye=1,qs(e,Yt(t,e.current)))}function bp(){var e=st.current;return e===null?!0:(fe&4194048)===fe?ft===null:(fe&62914560)===fe||(fe&536870912)!==0?e===ft:!1}function Sp(){var e=X.H;return X.H=Us,e===null?Us:e}function Cp(){var e=X.A;return X.A=lv,e}function nr(){Ye=4,Fn||(fe&4194048)!==fe&&st.current!==null||(hi=!0),(Wn&134217727)===0&&(ja&134217727)===0||ze===null||ta(ze,fe,Lt,!1)}function Bc(e,t,n){var a=Te;Te|=2;var i=Sp(),r=Cp();(ze!==e||fe!==t)&&(Ws=null,bi(e,t)),t=!1;var f=Ye;e:do try{if(Me!==0&&ue!==null){var b=ue,_=qt;switch(Me){case 8:Lc(),f=6;break e;case 3:case 2:case 9:case 6:st.current===null&&(t=!0);var N=Me;if(Me=0,qt=null,Si(e,b,_,N),n&&hi){f=0;break e}break;default:N=Me,Me=0,qt=null,Si(e,b,_,N)}}uv(),f=Ye;break}catch(z){vp(e,z)}while(!0);return t&&e.shellSuspendCounter++,xn=ba=null,Te=a,X.H=i,X.A=r,ue===null&&(ze=null,fe=0,cs()),f}function uv(){for(;ue!==null;)_p(ue)}function cv(e,t){var n=Te;Te|=2;var a=Sp(),i=Cp();ze!==e||fe!==t?(Ws=null,Fs=Ot()+500,bi(e,t)):hi=Qi(e,t);e:do try{if(Me!==0&&ue!==null){t=ue;var r=qt;t:switch(Me){case 1:Me=0,qt=null,Si(e,t,r,1);break;case 2:case 9:if(Td(r)){Me=0,qt=null,Tp(t);break}t=function(){Me!==2&&Me!==9||ze!==e||(Me=7),mn(e)},r.then(t,t);break e;case 3:Me=7;break e;case 4:Me=5;break e;case 7:Td(r)?(Me=0,qt=null,Tp(t)):(Me=0,qt=null,Si(e,t,r,7));break;case 5:var f=null;switch(ue.tag){case 26:f=ue.memoizedState;case 5:case 27:var b=ue;if(f?pm(f):b.stateNode.complete){Me=0,qt=null;var _=b.sibling;if(_!==null)ue=_;else{var N=b.return;N!==null?(ue=N,ar(N)):ue=null}break t}}Me=0,qt=null,Si(e,t,r,5);break;case 6:Me=0,qt=null,Si(e,t,r,6);break;case 8:Lc(),Ye=6;break e;default:throw Error(u(462))}}ov();break}catch(z){vp(e,z)}while(!0);return xn=ba=null,X.H=a,X.A=i,Te=n,ue!==null?0:(ze=null,fe=0,cs(),Ye)}function ov(){for(;ue!==null&&!Mg();)_p(ue)}function _p(e){var t=kh(e.alternate,e,jn);e.memoizedProps=e.pendingProps,t===null?ar(e):ue=t}function Tp(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=jh(n,t,t.pendingProps,t.type,void 0,fe);break;case 11:t=jh(n,t,t.pendingProps,t.type.render,t.ref,fe);break;case 5:Xu(t);var a=t;a===et&&(re?(ms(a),a.tag===5&&a.stateNode!=null&&(Ue=a.stateNode)):(ms(a),re=!0));default:Qh(n,t),t=ue=dd(t,jn),t=kh(n,t,jn)}e.memoizedProps=e.pendingProps,t===null?ar(e):ue=t}function Si(e,t,n,a){xn=ba=null,Xu(t),li=null,il=0;var i=t.return;try{if(Iy(e,i,t,n,fe)){Ye=1,qs(e,Yt(n,e.current)),ue=null;return}}catch(r){if(i!==null)throw ue=i,r;Ye=1,qs(e,Yt(n,e.current)),ue=null;return}t.flags&32768?(re||a===1?e=!0:hi||(fe&536870912)!==0?e=!1:(Fn=e=!0,(a===2||a===9||a===3||a===6)&&(a=st.current,a!==null&&a.tag===13&&(a.flags|=16384))),Ep(t,e)):ar(t)}function ar(e){var t=e;do{if((t.flags&32768)!==0){Ep(t,Fn);return}e=t.return;var n=tv(t.alternate,t,jn);if(n!==null){ue=n;return}if(t=t.sibling,t!==null){ue=t;return}ue=t=e}while(t!==null);Ye===0&&(Ye=5)}function Ep(e,t){do{var n=nv(e.alternate,e);if(n!==null){n.flags&=32767,ue=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ue=e;return}ue=e=n}while(e!==null);Ye=6,ue=null}function xp(e,t,n,a,i,r,f,b,_,N,z,q){e.cancelPendingCommit=null;do ir();while(He!==0);if((Te&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));e===ze&&(ue=ze=null,fe=0),za=t,Wt=e,pn=n,qc=i,pp=a,fv(e,t,n,f,b,_,q)}}function fv(e,t,n,a,i,r,f){var b=t.lanes|t.childLanes;if(Uc=b,b|=vu,Bg(e,n,b,a,i,r),gi=null,(n&335544064)===n?(yi=Hy(e),a=10262):(yi=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,yv(wl,function(){return Yc(),null})):(e.callbackNode=null,e.callbackPriority=0),Vs=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=X.T,X.T=null,i=te.p,te.p=2,r=Te,Te|=4;try{av(e,t,n)}finally{Te=r,te.p=i,X.T=a}}He=1,Vs?mi=Bv(f,e.containerInfo,yi,kc,Hc,hv,Qc,Yc,dv):(kc(),Hc(),Qc())}function dv(e){if(He!==0){var t=Wt.onRecoverableError;t(e,{componentStack:null})}}function hv(){He===3&&(He=0,rp(za,Wt),He=4)}function kc(){if(He===1){He=0;var e=Wt,t=za,n=pn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=X.T,X.T=null;var i=te.p;te.p=2;var r=Te;Te|=4;try{gl=ws=!1,lp(t,e,n),n=Wc;var f=nd(e.containerInfo),b=n.focusedElem,_=n.selectionRange;if(f!==b&&b&&b.ownerDocument&&td(b.ownerDocument.documentElement,b)){if(_!==null&&hu(b)){var N=_.start,z=_.end;if(z===void 0&&(z=N),"selectionStart"in b)b.selectionStart=N,b.selectionEnd=Math.min(z,b.value.length);else{var q=b.ownerDocument||document,M=q&&q.defaultView||window;if(M.getSelection){var j=M.getSelection(),k=b.textContent.length,Y=Math.min(_.start,k),le=_.end===void 0?Y:Math.min(_.end,k);!j.extend&&Y>le&&(f=le,le=Y,Y=f);var O=ed(b,Y),T=ed(b,le);if(O&&T&&(j.rangeCount!==1||j.anchorNode!==O.node||j.anchorOffset!==O.offset||j.focusNode!==T.node||j.focusOffset!==T.offset)){var A=q.createRange();A.setStart(O.node,O.offset),j.removeAllRanges(),Y>le?(j.addRange(A),j.extend(T.node,T.offset)):(A.setEnd(T.node,T.offset),j.addRange(A))}}}}for(q=[],j=b;j=j.parentNode;)j.nodeType===1&&q.push({element:j,left:j.scrollLeft,top:j.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<q.length;b++){var U=q[b];U.element.scrollLeft=U.left,U.element.scrollTop=U.top}}Oi=!!Fc,Wc=Fc=null}finally{Te=r,te.p=i,X.T=a}}e.current=t,He=2}}function Hc(){if(He===2){He=0;var e=Wt,t=za,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=X.T,X.T=null;var a=te.p;te.p=2;var i=Te;Te|=4;try{Wh(e,t.alternate,t)}finally{Te=i,te.p=a,X.T=n}}He=3}}function Qc(){if(He===4||He===3){He=0;var e=mi;mi=null,Og();var t=Wt,n=za,a=pn,i=pp,r=(a&335544064)===a?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?He=5:(He=0,za=Wt=null,Rp(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(ea=null),Jr(a),n=n.stateNode,Nt&&typeof Nt.onCommitFiberRoot=="function")try{Nt.onCommitFiberRoot(Hi,n,void 0,(n.current.flags&128)===128)}catch{}if(i!==null){n=X.T,r=te.p,te.p=2,X.T=null;try{for(var f=t.onRecoverableError,b=0;b<i.length;b++){var _=i[b];f(_.value,{componentStack:_.stack})}}finally{X.T=n,te.p=r}}if(i=gi,f=yi,yi=null,i!==null&&(gi=null,f===null&&(f=[]),e!==null))for(_=0;_<i.length;_++)n=(0,i[_])(f),n!==void 0&&e.finished.finally(n);(pn&3)!==0&&ir(),mn(t),r=t.pendingLanes,(a&261930)!==0&&(r&42)!==0?t===er?Sl++:(Sl=0,er=t):(Sl=0,er=null),Cl(0)}}function Rp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,tl(t)))}function ir(){return mi!==null&&(mi.skipTransition(),mi=null),kc(),Hc(),Qc(),Yc()}function Yc(){if(He!==5)return!1;var e=Wt,t=Uc;Uc=0;var n=Jr(pn),a=X.T,i=te.p;try{te.p=32>n?32:n,X.T=null,n=qc,qc=null;var r=Wt,f=pn;if(He=0,za=Wt=null,pn=0,(Te&6)!==0)throw Error(u(331));var b=Te;if(Te|=4,fp(r.current),up(r,r.current,f,n),Te=b,Cl(0,!1),Nt&&typeof Nt.onPostCommitFiberRoot=="function")try{Nt.onPostCommitFiberRoot(Hi,r)}catch{}return!0}finally{te.p=i,X.T=a,Rp(e,t)}}function Mp(e,t,n){t=Yt(n,t),t=ic(e.stateNode,t,2),e=wn(e,t,2),e!==null&&(Yi(e,2),mn(e))}function Oe(e,t,n){if(e.tag===3)Mp(e,e,n);else for(;t!==null;){if(t.tag===3){Mp(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ea===null||!ea.has(a))){e=Yt(n,e),n=Th(2),a=wn(t,n,2),a!==null&&(Eh(n,a,t,e),Yi(a,2),mn(a));break}}t=t.return}}function Gc(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new sv;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(zc=!0,i.add(n),e=pv.bind(null,e,t,n),t.then(e,e))}function pv(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ze===e&&(fe&n)===n&&((Ye===4||Ye===3&&(fe&62914560)===fe&&300>Ot()-Is)&&(Te&2)===0?bi(e,0):$s|=n,pi===fe&&(pi=0)),mn(e)}function Op(e,t){t===0&&(t=hf()),e=ga(e,t),e!==null&&(Yi(e,t),mn(e))}function mv(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Op(e,n)}function gv(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(u(314))}a!==null&&a.delete(t),Op(e,n)}function yv(e,t){return Zr(e,t)}var Ci=null,_i=null,Vc=!1,lr=!1,Xc=!1,na=0;function mn(e){e!==_i&&e.next===null&&(_i===null?Ci=_i=e:_i=_i.next=e),lr=!0,Vc||(Vc=!0,bv())}function Cl(e,t){if(!Xc&&lr){Xc=!0;do for(var n=!1,a=Ci;a!==null;){if(e!==0){var i=a.pendingLanes;if(i===0)var r=0;else{var f=a.suspendedLanes,b=a.pingedLanes;r=(1<<31-At(42|e)+1)-1,r&=i&~(f&~b),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,zp(a,r))}else r=fe,r=$l(a,a===ze?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||Qi(a,r)||(n=!0,zp(a,r));a=a.next}while(n);Xc=!1}}function vv(){Np()}function Np(){lr=Vc=!1;var e=0;na!==0&&Av()&&(e=na);for(var t=Ot(),n=null,a=Ci;a!==null;){var i=a.next,r=Ap(a,t);r===0?(a.next=null,n===null?Ci=i:n.next=i,i===null&&(_i=n)):(n=a,(e!==0||(r&3)!==0)&&(lr=!0)),a=i}He!==0&&He!==5||Cl(e),na!==0&&(na=0)}function Ap(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var f=31-At(r),b=1<<f,_=i[f];_===-1?((b&n)===0||(b&a)!==0)&&(i[f]=Lg(b,t)):_<=t&&(e.expiredLanes|=b),r&=~b}if(t=ze,n=fe,n=$l(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Me===2||Me===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&wr(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Qi(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&wr(a),Jr(n)){case 2:case 8:n=of;break;case 32:n=wl;break;case 268435456:n=ff;break;default:n=wl}return a=jp.bind(null,e),n=Zr(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&wr(a),e.callbackPriority=2,e.callbackNode=null,2}function jp(e,t){if(He!==0&&He!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(ir()&&e.callbackNode!==n)return null;var a=fe;return a=$l(e,e===ze?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(gp(e,a,t),Ap(e,Ot()),e.callbackNode!=null&&e.callbackNode===n?jp.bind(null,e):null)}function zp(e,t){if(ir())return null;gp(e,t,!0)}function bv(){zv(function(){(Te&6)!==0?Zr(cf,vv):Np()})}function Zc(){if(na===0){var e=_a;e===0&&(e=Pl,Pl<<=1,(Pl&261888)===0&&(Pl=256)),na=e}return na}function Dp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ts(e)}function Sv(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var r=Dp((i[bt]||null).action),f=a.submitter;f&&(t=(t=f[bt]||null)?Dp(t.formAction):f.getAttribute("formAction"),t!==null&&(r=t,f=null));var b=new ls("action","action",null,a,i);e.push({event:b,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(na!==0){var _=new FormData(i,f);Wu(n,{pending:!0,data:_,method:i.method,action:r},null,_)}}else typeof r=="function"&&(b.preventDefault(),_=new FormData(i,f),Wu(n,{pending:!0,data:_,method:i.method,action:r},r,_))},currentTarget:i}]})}}for(var wc=0;wc<yu.length;wc++){var Pc=yu[wc],Cv=Pc.toLowerCase(),_v=Pc[0].toUpperCase()+Pc.slice(1);Jt(Cv,"on"+_v)}Jt(ld,"onAnimationEnd"),Jt(sd,"onAnimationIteration"),Jt(rd,"onAnimationStart"),Jt("dblclick","onDoubleClick"),Jt("focusin","onFocus"),Jt("focusout","onBlur"),Jt(jy,"onTransitionRun"),Jt(zy,"onTransitionStart"),Jt(Dy,"onTransitionCancel"),Jt(ud,"onTransitionEnd"),Xa("onMouseEnter",["mouseout","mouseover"]),Xa("onMouseLeave",["mouseout","mouseover"]),Xa("onPointerEnter",["pointerout","pointerover"]),Xa("onPointerLeave",["pointerout","pointerover"]),ha("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ha("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ha("onBeforeInput",["compositionend","keypress","textInput","paste"]),ha("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ha("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ha("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _l="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Tv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_l));function Up(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var r=void 0;if(t)for(var f=a.length-1;0<=f;f--){var b=a[f],_=b.instance,N=b.currentTarget;if(b=b.listener,_!==r&&i.isPropagationStopped())break e;r=b,i.currentTarget=N;try{r(i)}catch(z){us(z)}i.currentTarget=null,r=_}else for(f=0;f<a.length;f++){if(b=a[f],_=b.instance,N=b.currentTarget,b=b.listener,_!==r&&i.isPropagationStopped())break e;r=b,i.currentTarget=N;try{r(i)}catch(z){us(z)}i.currentTarget=null,r=_}}}}function ce(e,t){var n=t[bf];n===void 0&&(n=t[bf]=new Set);var a=e+"__bubble";n.has(a)||(qp(t,e,2,!1),n.add(a))}function Kc(e,t,n){var a=0;t&&(a|=4),qp(n,e,a,t)}var sr="_reactListening"+Math.random().toString(36).slice(2);function Jc(e){if(!e[sr]){e[sr]=!0,_f.forEach(function(n){n!=="selectionchange"&&(Tv.has(n)||Kc(n,!1,e),Kc(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[sr]||(t[sr]=!0,Kc("selectionchange",!1,t))}}function qp(e,t,n,a){switch(Em(t)){case 2:var i=m1;break;case 8:i=g1;break;default:i=go}n=i.bind(null,t,n,e),i=void 0,!au||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function $c(e,t,n,a,i){var r=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var b=a.stateNode.containerInfo;if(b===i)break;if(f===4)for(f=a.return;f!==null;){var _=f.tag;if((_===3||_===4)&&f.stateNode.containerInfo===i)return;f=f.return}for(;b!==null;){if(f=da(b),f===null)return;if(_=f.tag,_===5||_===6||_===26||_===27){a=r=f;continue e}b=b.parentNode}}a=a.return}qf(function(){var N=r,z=tu(n),q=[];e:{var M=cd.get(e);if(M!==void 0){var j=ls,k=e;switch(e){case"keypress":if(as(n)===0)break e;case"keydown":case"keyup":j=ry;break;case"focusin":k="focus",j=ru;break;case"focusout":k="blur",j=ru;break;case"beforeblur":case"afterblur":j=ru;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":j=kf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":j=Jg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":j=dy;break;case ld:case sd:case rd:j=Fg;break;case ud:j=py;break;case"scroll":case"scrollend":j=Pg;break;case"wheel":j=gy;break;case"copy":case"cut":case"paste":j=ey;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":j=Qf;break;case"submit":j=oy;break;case"toggle":case"beforetoggle":j=vy}var Y=(t&4)!==0,le=!Y&&(e==="scroll"||e==="scrollend"),O=Y?M!==null?M+"Capture":null:M;Y=[];for(var T=N,A;T!==null;){var U=T;if(A=U.stateNode,U=U.tag,U!==5&&U!==26&&U!==27||A===null||O===null||(U=Xi(T,O),U!=null&&Y.push(Tl(T,U,A))),le)break;T=T.return}0<Y.length&&(M=new j(M,k,null,n,z),q.push({event:M,listeners:Y}))}}if((t&7)===0){e:{if(j=e==="mouseover"||e==="pointerover",M=e==="mouseout"||e==="pointerout",j&&n!==eu&&(k=n.relatedTarget||n.fromElement)&&(da(k)||k[Ya]))break e;(M||j)&&(k=z.window===z?z:(j=z.ownerDocument)?j.defaultView||j.parentWindow:window,M?(j=n.relatedTarget||n.toElement,M=N,j=j?da(j):null,j!==null&&(le=d(j),Y=j.tag,j!==le||Y!==5&&Y!==27&&Y!==6)&&(j=null)):(M=null,j=N),M!==j&&(Y=kf,U="onMouseLeave",O="onMouseEnter",T="mouse",(e==="pointerout"||e==="pointerover")&&(Y=Qf,U="onPointerLeave",O="onPointerEnter",T="pointer"),le=M==null?k:Vi(M),A=j==null?k:Vi(j),k=new Y(U,T+"leave",M,n,z),k.target=le,k.relatedTarget=A,U=null,da(z)===N&&(Y=new Y(O,T+"enter",j,n,z),Y.target=A,Y.relatedTarget=le,U=Y),le=U,Y=M&&j?Le(M,j,Ev):null,M!==null&&Lp(q,k,M,Y,!1),j!==null&&le!==null&&Lp(q,le,j,Y,!0)))}e:{if(M=N?Vi(N):window,j=M.nodeName&&M.nodeName.toLowerCase(),j==="select"||j==="input"&&M.type==="file")var Q=Kf;else if(wf(M))if(Jf)Q=Oy;else{Q=Ry;var de=xy}else j=M.nodeName,!j||j.toLowerCase()!=="input"||M.type!=="checkbox"&&M.type!=="radio"?N&&Wr(N.elementType)&&(Q=Kf):Q=My;if(Q&&(Q=Q(e,N))){Pf(q,Q,n,z);break e}de&&de(e,M,N)}switch(de=N?Vi(N):window,e){case"focusin":(wf(de)||de.contentEditable==="true")&&($a=de,pu=N,Fi=null);break;case"focusout":Fi=pu=$a=null;break;case"mousedown":mu=!0;break;case"contextmenu":case"mouseup":case"dragend":mu=!1,ad(q,n,z);break;case"selectionchange":if(Ay)break;case"keydown":case"keyup":ad(q,n,z)}var Z;if(cu)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else Ja?Xf(e,n)&&(I="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(I="onCompositionStart");I&&(Yf&&n.locale!=="ko"&&(Ja||I!=="onCompositionStart"?I==="onCompositionEnd"&&Ja&&(Z=Lf()):(Bn=z,iu="value"in Bn?Bn.value:Bn.textContent,Ja=!0)),de=rr(N,I),0<de.length&&(I=new Hf(I,e,null,n,z),q.push({event:I,listeners:de}),Z?I.data=Z:(Z=Zf(n),Z!==null&&(I.data=Z)))),(Z=Sy?Cy(e,n):_y(e,n))&&(I=rr(N,"onBeforeInput"),0<I.length&&(de=new Hf("onBeforeInput","beforeinput",null,n,z),q.push({event:de,listeners:I}),de.data=Z)),Sv(q,e,N,n,z)}Up(q,t)})}function Tl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function rr(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=Xi(e,n),i!=null&&a.unshift(Tl(e,i,r)),i=Xi(e,t),i!=null&&a.push(Tl(e,i,r))),e.tag===3)return a;e=e.return}return[]}function Ev(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Lp(e,t,n,a,i){for(var r=t._reactName,f=[];n!==null&&n!==a;){var b=n,_=b.alternate,N=b.stateNode;if(b=b.tag,_!==null&&_===a)break;b!==5&&b!==26&&b!==27||N===null||(_=N,i?(N=Xi(n,r),N!=null&&f.unshift(Tl(n,N,_))):i||(N=Xi(n,r),N!=null&&f.push(Tl(n,N,_)))),n=n.return}f.length!==0&&e.push({event:t,listeners:f})}var xv=/\r\n?/g,Rv=/\u0000|\uFFFD/g;function Bp(e){return(typeof e=="string"?e:""+e).replace(xv,`
`).replace(Rv,"")}function kp(e,t){return t=Bp(t),Bp(e)===t}function Ne(e,t,n,a,i,r){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||wa(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&wa(e,""+a);else return;break;case"className":es(e,"class",a);break;case"tabIndex":es(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":es(e,n,a);break;case"style":Df(e,a,r);return;case"data":if(t!=="object"){es(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ts(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&Ne(e,t,"name",i.name,i,null),Ne(e,t,"formEncType",i.formEncType,i,null),Ne(e,t,"formMethod",i.formMethod,i,null),Ne(e,t,"formTarget",i.formTarget,i,null)):(Ne(e,t,"encType",i.encType,i,null),Ne(e,t,"method",i.method,i,null),Ne(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ts(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=ln);return;case"onScroll":a!=null&&ce("scroll",e);return;case"onScrollEnd":a!=null&&ce("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(u(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(u(60));(r!=null?r.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=ts(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":ce("beforetoggle",e),ce("toggle",e),Wl(e,"popover",a);break;case"xlinkActuate":bn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":bn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":bn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":bn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":bn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":bn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":bn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":bn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":bn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Wl(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Zg.get(n)||n,Wl(e,n,a);else return}be=!0}function Ic(e,t,n,a,i,r){switch(n){case"style":Df(e,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(u(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(u(60));(r!=null?r.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")wa(e,a);else if(typeof a=="number"||typeof a=="bigint")wa(e,""+a);else return;break;case"onScroll":a!=null&&ce("scroll",e);return;case"onScrollEnd":a!=null&&ce("scrollend",e);return;case"onClick":a!=null&&(e.onclick=ln);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Tf.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),r=n.slice(2,i?n.length-7:void 0),t=e[bt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(r,t,i),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,a,i);break e}be=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):Wl(e,n,a)}return}be=!0}function ct(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ce("error",e),ce("load",e);var a=!1,i=!1,r;for(r in n)if(n.hasOwnProperty(r)){var f=n[r];if(f!=null)switch(r){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Ne(e,t,r,f,n,null)}}i&&Ne(e,t,"srcSet",n.srcSet,n,null),a&&Ne(e,t,"src",n.src,n,null);return;case"input":ce("invalid",e);var b=r=f=i=null,_=null,N=null;for(a in n)if(n.hasOwnProperty(a)){var z=n[a];if(z!=null)switch(a){case"name":i=z;break;case"type":f=z;break;case"checked":_=z;break;case"defaultChecked":N=z;break;case"value":r=z;break;case"defaultValue":b=z;break;case"children":case"dangerouslySetInnerHTML":if(z!=null)throw Error(u(137,t));break;default:Ne(e,t,a,z,n,null)}}Nf(e,r,b,_,N,f,i,!1);return;case"select":ce("invalid",e),a=f=r=null;for(i in n)if(n.hasOwnProperty(i)&&(b=n[i],b!=null))switch(i){case"value":r=b;break;case"defaultValue":f=b;break;case"multiple":a=b;default:Ne(e,t,i,b,n,null)}t=r,n=f,e.multiple=!!a,t!=null?Za(e,!!a,t,!1):n!=null&&Za(e,!!a,n,!0);return;case"textarea":ce("invalid",e),r=i=a=null;for(f in n)if(n.hasOwnProperty(f)&&(b=n[f],b!=null))switch(f){case"value":a=b;break;case"defaultValue":i=b;break;case"children":r=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(u(91));break;default:Ne(e,t,f,b,n,null)}jf(e,a,i,r);return;case"option":for(_ in n)if(n.hasOwnProperty(_)&&(a=n[_],a!=null))switch(_){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Ne(e,t,_,a,n,null)}return;case"dialog":ce("beforetoggle",e),ce("toggle",e),ce("cancel",e),ce("close",e);break;case"iframe":case"object":ce("load",e);break;case"video":case"audio":for(a=0;a<_l.length;a++)ce(_l[a],e);break;case"image":ce("error",e),ce("load",e);break;case"details":ce("toggle",e);break;case"embed":case"source":case"link":ce("error",e),ce("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(N in n)if(n.hasOwnProperty(N)&&(a=n[N],a!=null))switch(N){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Ne(e,t,N,a,n,null)}return;default:if(Wr(t)){for(z in n)n.hasOwnProperty(z)&&(a=n[z],a!==void 0&&Ic(e,t,z,a,n,void 0));return}}for(b in n)n.hasOwnProperty(b)&&(a=n[b],a!=null&&Ne(e,t,b,a,n,null))}var Mv={};function Ov(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,f=null,b=null,_=null,N=null,z=null;for(j in n){var q=n[j];if(n.hasOwnProperty(j)&&q!=null)switch(j){case"checked":break;case"value":break;case"defaultValue":_=q;default:a.hasOwnProperty(j)||Ne(e,t,j,null,a,q)}}for(var M in a){var j=a[M];if(q=n[M],a.hasOwnProperty(M)&&(j!=null||q!=null))switch(M){case"type":j!==q&&(be=!0),r=j;break;case"name":j!==q&&(be=!0),i=j;break;case"checked":j!==q&&(be=!0),N=j;break;case"defaultChecked":j!==q&&(be=!0),z=j;break;case"value":j!==q&&(be=!0),f=j;break;case"defaultValue":j!==q&&(be=!0),b=j;break;case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(u(137,t));break;default:j!==q&&Ne(e,t,M,j,a,q)}}Ir(e,f,b,_,N,z,r,i);return;case"select":j=f=b=M=null;for(r in n)if(_=n[r],n.hasOwnProperty(r)&&_!=null)switch(r){case"value":break;case"multiple":j=_;default:a.hasOwnProperty(r)||Ne(e,t,r,null,a,_)}for(i in a)if(r=a[i],_=n[i],a.hasOwnProperty(i)&&(r!=null||_!=null))switch(i){case"value":r!==_&&(be=!0),M=r;break;case"defaultValue":r!==_&&(be=!0),b=r;break;case"multiple":r!==_&&(be=!0),f=r;default:r!==_&&Ne(e,t,i,r,a,_)}t=b,n=f,a=j,M!=null?Za(e,!!n,M,!1):!!a!=!!n&&(t!=null?Za(e,!!n,t,!0):Za(e,!!n,n?[]:"",!1));return;case"textarea":j=M=null;for(b in n)if(i=n[b],n.hasOwnProperty(b)&&i!=null&&!a.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ne(e,t,b,null,a,i)}for(f in a)if(i=a[f],r=n[f],a.hasOwnProperty(f)&&(i!=null||r!=null))switch(f){case"value":i!==r&&(be=!0),M=i;break;case"defaultValue":i!==r&&(be=!0),j=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(u(91));break;default:i!==r&&Ne(e,t,f,i,a,r)}Af(e,M,j);return;case"option":for(var k in n)if(M=n[k],n.hasOwnProperty(k)&&M!=null&&!a.hasOwnProperty(k))switch(k){case"selected":e.selected=!1;break;default:Ne(e,t,k,null,a,M)}for(_ in a)if(M=a[_],j=n[_],a.hasOwnProperty(_)&&M!==j&&(M!=null||j!=null))switch(_){case"selected":M!==j&&(be=!0),e.selected=M&&typeof M!="function"&&typeof M!="symbol";break;default:Ne(e,t,_,M,a,j)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Y in n)M=n[Y],n.hasOwnProperty(Y)&&M!=null&&!a.hasOwnProperty(Y)&&Ne(e,t,Y,null,a,M);for(N in a)if(M=a[N],j=n[N],a.hasOwnProperty(N)&&M!==j&&(M!=null||j!=null))switch(N){case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(u(137,t));break;default:Ne(e,t,N,M,a,j)}return;default:if(Wr(t)){for(var le in n)M=n[le],n.hasOwnProperty(le)&&M!==void 0&&!a.hasOwnProperty(le)&&Ic(e,t,le,void 0,a,M);for(z in a)M=a[z],j=n[z],!a.hasOwnProperty(z)||M===j||M===void 0&&j===void 0||Ic(e,t,z,M,a,j);return}}for(var O in n)M=n[O],n.hasOwnProperty(O)&&M!=null&&!a.hasOwnProperty(O)&&Ne(e,t,O,null,a,M);for(q in a)M=a[q],j=n[q],!a.hasOwnProperty(q)||M===j||M==null&&j==null||Ne(e,t,q,M,a,j)}function Hp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Nv(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],r=i.transferSize,f=i.initiatorType,b=i.duration;if(r&&b&&Hp(f)){for(f=0,b=i.responseEnd,a+=1;a<n.length;a++){var _=n[a],N=_.startTime;if(N>b)break;var z=_.transferSize,q=_.initiatorType;z&&Hp(q)&&(_=_.responseEnd,f+=z*(_<b?1:(b-N)/(_-N)))}if(--a,t+=8*(r+f)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Fc=null,Wc=null;function El(e){return e.nodeType===9?e:e.ownerDocument}function Qp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Yp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Gp(e,t,n,a){return n=El(n).createElement(e),n[it]=a,n[bt]=t,ct(n,e,t),We(n),n}function eo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var to=null;function Av(){var e=window.event;return e&&e.type==="popstate"?e===to?!1:(to=e,!0):(to=null,!1)}var no=typeof setTimeout=="function"?setTimeout:void 0,jv=typeof clearTimeout=="function"?clearTimeout:void 0,Vp=typeof Promise=="function"?Promise:void 0,Xp=typeof requestAnimationFrame=="function"?requestAnimationFrame:no,zv=typeof queueMicrotask=="function"?queueMicrotask:typeof Vp<"u"?function(e){return Vp.resolve(null).then(e).catch(Dv)}:no;function Dv(e){setTimeout(function(){throw e})}function aa(e){return e==="head"}function Zp(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),Ni(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")oo(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,oo(n);for(var r=n.firstChild;r;){var f=r.nextSibling,b=r.nodeName;r[Gi]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=f}}else n==="body"&&oo(e.ownerDocument.body);n=i}while(n);Ni(t)}function wp(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function Pp(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var i=a=0;i<t.length;i++){var r=t[i];0<r.width&&0<r.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Kp(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Uv(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function ao(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Uv(t,n,e)}function qv(e){return e.documentElement.clientHeight}function Lv(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Bv(e,t,n,a,i,r,f,b,_){var N=t.nodeType===9?t:t.ownerDocument;try{var z=N.startViewTransition({update:function(){var M=N.defaultView,j=M.navigation&&M.navigation.transition,k=N.fonts.status;a();var Y=[];if(k==="loaded"&&(qv(N),N.fonts.status==="loading"&&Y.push(N.fonts.ready)),k=Y.length,e!==null)for(var le=e.suspenseyImages,O=0,T=0;T<le.length;T++){var A=le[T];if(!A.complete){var U=A.getBoundingClientRect();if(0<U.bottom&&0<U.right&&U.top<M.innerHeight&&U.left<M.innerWidth){if(O+=mm(A),O>or){Y.length=k;break}A=new Promise(Lv.bind(A)),Y.push(A)}}}if(0<Y.length)return M=Promise.race([Promise.all(Y),new Promise(function(Q){return setTimeout(Q,500)})]).then(i,i),(j?Promise.allSettled([j.finished,M]):M).then(r,r);if(i(),j)return j.finished.then(r,r);r()},types:n});N.__reactViewTransition=z;var q=[];return z.ready.then(function(){for(var M=N.documentElement.getAnimations({subtree:!0}),j=0;j<M.length;j++){var k=M[j],Y=k.effect,le=Y.pseudoElement;if(le!=null&&le.startsWith("::view-transition")){q.push(k),k=Y.getKeyframes();for(var O=le=void 0,T=!0,A=0;A<k.length;A++){var U=k[A],Q=U.width;if(le===void 0)le=Q;else if(le!==Q){T=!1;break}if(Q=U.height,O===void 0)O=Q;else if(O!==Q){T=!1;break}delete U.width,delete U.height,U.transform==="none"&&delete U.transform}T&&le!==void 0&&O!==void 0&&(Y.setKeyframes(k),T=getComputedStyle(Y.target,Y.pseudoElement),T.width!==le||T.height!==O)&&(T=k[0],T.width=le,T.height=O,T=k[k.length-1],T.width=le,T.height=O,Y.setKeyframes(k))}}f()},function(M){N.__reactViewTransition===z&&(N.__reactViewTransition=null);try{if(typeof M=="object"&&M!==null)switch(M.name){case"InvalidStateError":(M.message==="View transition was skipped because document visibility state is hidden."||M.message==="Skipping view transition because document visibility state has become hidden."||M.message==="Skipping view transition because viewport size changed."||M.message==="Transition was aborted because of invalid state")&&(M=null)}M!==null&&_(M)}finally{a(),i(),f()}}),z.finished.finally(function(){for(var M=0;M<q.length;M++)q[M].cancel();N.__reactViewTransition===z&&(N.__reactViewTransition=null),b()}),z}catch{return a(),i(),f(),null}}function Da(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Da.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:w({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Da.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],i=0;i<n.length;i++){var r=n[i].effect;r!==null&&r.target===e&&r.pseudoElement===t&&a.push(n[i])}return a},Da.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Jp(e){return{name:e,group:new Da("group",e),imagePair:new Da("image-pair",e),old:new Da("old",e),new:new Da("new",e)}}function kt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}kt.prototype.addEventListener=function(e,t,n){var a=null,i=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(Ip(r,e,t,n)===-1){var f=this,b=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(b=function(_){f.removeEventListener(e,t,n),typeof t=="function"?t.call(this,_):t.handleEvent(_)}),a!==null&&(i=f.removeEventListener.bind(f,e,t,n),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=Ti(n),r.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:b,cleanup:i}),y(this._fragmentFiber.child,!1,kv,e,b,a)}this._eventListeners=r}};function kv(e,t,n,a){return L(e).addEventListener(t,n,a),!1}kt.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=Ip(a,e,t,n),t!==-1)){var i=a[t];n=i.attachedListener;var r=i.cleanup;i=Ti(i.optionsOrUseCapture),y(this._fragmentFiber.child,!1,Hv,e,n,i),a.splice(t,1),r!==null&&r()}};function Hv(e,t,n,a){return L(e).removeEventListener(t,n,a),!1}function Ti(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function $p(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Ip(e,t,n,a){if(e.length===0)return-1;a=$p(a);for(var i=0;i<e.length;i++){var r=e[i];if(r.type===t&&r.listener===n&&$p(r.optionsOrUseCapture)===a)return i}return-1}kt.prototype.dispatchEvent=function(e){var t=C(this._fragmentFiber);if(t===null)return!0;t=L(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var i=0;i<n.length;i++){var r=n[i];a.addEventListener(r.type,r.attachedListener,Ti(r.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(i=0;i<n.length;i++)r=n[i],a.removeEventListener(r.type,r.attachedListener,Ti(r.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)},kt.prototype.focus=function(e){y(this._fragmentFiber.child,!0,Fp,e,void 0,void 0)};function Fp(e,t){return e.tag===6?!1:(e=L(e),Iv(e,t))}kt.prototype.focusLast=function(e){var t=[];y(this._fragmentFiber.child,!0,io,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Fp(t[n],e);n--);};function io(e,t){return t.push(e),!1}kt.prototype.blur=function(){var e=C(this._fragmentFiber);e!==null&&(e=L(e),e=El(e).activeElement,e!==null&&y(this._fragmentFiber.child,!1,Qv,e,void 0,void 0))};function Qv(e,t){return e.tag===6?!1:(e=L(e),e===t||e.contains(t)?(t.blur(),!0):!1)}kt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),y(this._fragmentFiber.child,!1,Yv,e,void 0,void 0)};function Yv(e,t){return e.tag===6||(e=L(e),t.observe(e)),!1}kt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),y(this._fragmentFiber.child,!1,Gv,e,void 0,void 0);for(var n=t=0;n<en.length;n++){var a=en[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):en[t++]=a}en.length=t}};function Gv(e,t){return e.tag===6||(e=L(e),t.unobserve(e)),!1}var en=[],lo=!1;function Vv(e,t,n){en.push({fragmentInstance:e,observer:t,instance:n}),lo||(lo=!0,Fv(function(){lo=!1;var a=en;en=[];for(var i=0;i<a.length;i++){var r=a[i];r.observer.unobserve(r.instance)}}))}kt.prototype.getClientRects=function(){var e=[];return y(this._fragmentFiber.child,!1,Xv,e,void 0,void 0),e};function Xv(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=L(e),t.push.apply(t,e.getClientRects());return!1}kt.prototype.getRootNode=function(e){var t=C(this._fragmentFiber);return t===null?this:L(t).getRootNode(e)},kt.prototype.compareDocumentPosition=function(e){var t=C(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];y(this._fragmentFiber.child,!1,io,n,void 0,void 0);var a=L(t);if(n.length===0){if(n=a,E(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=a=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=R(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=L(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=L(n[0]),i=L(n[n.length-1]);var r=E(this._fragmentFiber)?t.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var f=t.compareDocumentPosition(e),b=i.compareDocumentPosition(e),_=f&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=a&&r&&f&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||r&&i===e||_||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!r&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:f,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Zv(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Zv(e,t,n,a,i){var r=da(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){n=!0;break e}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;e:{for(r=t,t=C(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===n)&&(t=Le(n,r,Ce),t===null?t=!1:(y(t,!0,P,r,n),r=W,W=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===a)&&(t=Le(a,r,Ce),t===null?t=!1:(y(t,!0,se,r,a),r=W,ee=W=null,t=r!==null)),t):!1}function Wp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}kt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(u(566));var t=[];y(this._fragmentFiber.child,!1,io,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=R(this._fragmentFiber);if(a=n?a[1]||a[0]||C(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=L(a),Wp(e,n);return}if(a=L(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var i=t[a];i.tag===6?(i=L(i),Wp(i,n)):L(i).scrollIntoView(e),a+=n?-1:1}};function wv(e,t){return e=L(e),em(e,t),!1}function em(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.addEventListener(i.type,i.attachedListener,Ti(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){for(var f=0,b=0;b<en.length;b++){var _=en[b];(_.fragmentInstance!==t||_.observer!==r||_.instance!==e)&&(en[f++]=_)}en.length=f,r.observe(e)}),em(e,t))}function Pv(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.removeEventListener(i.type,i.attachedListener,Ti(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?Vv(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function so(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":so(n),Fl(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Kv(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Gi])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=wt(e.nextSibling),e===null)break}return null}function Jv(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=wt(e.nextSibling),e===null))return null;return e}function nm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=wt(e.nextSibling),e===null))return null;return e}function ro(e){return e.data==="$?"||e.data==="$~"}function uo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function $v(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function wt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var co=null;function am(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return wt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function im(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Iv(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function Fv(e){Xp(function(){Xp(function(t){return e(t)})})}function lm(e,t,n){switch(t=El(n),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function sm(e,t,n){for(var a in n){var i=n[a];n.hasOwnProperty(a)&&i!=null&&Ne(e,t,a,null,Mv,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ln&&(e.onclick=null),Fl(e)}function oo(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Fl(e)}var Pt=new Map,rm=new Set;function xl(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var zn=te.d;te.d={f:Wv,r:e1,D:t1,C:n1,L:a1,m:i1,X:s1,S:l1,M:r1};function Wv(){var e=zn.f(),t=tr();return e||t}function e1(e){var t=Ga(e);t!==null&&t.tag===5&&t.type==="form"?ch(t):zn.r(e)}var Ei=typeof document>"u"?null:document;function um(e,t,n){var a=Ei;if(a&&typeof t=="string"&&t){var i=Ht(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),rm.has(i)||(rm.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),ct(t,"link",e),We(t),a.head.appendChild(t)))}}function t1(e){zn.D(e),um("dns-prefetch",e,null)}function n1(e,t){zn.C(e,t),um("preconnect",e,t)}function a1(e,t,n){zn.L(e,t,n);var a=Ei;if(a&&e&&t){var i='link[rel="preload"][as="'+Ht(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+Ht(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+Ht(n.imageSizes)+'"]')):i+='[href="'+Ht(e)+'"]';var r=i;switch(t){case"style":r=xi(e);break;case"script":r=Ri(e)}if(!(Pt.has(r)||(e=w({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Pt.set(r,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(Rl(r))||t==="script"&&a.querySelector(Ml(r))))){var f=a.createElement("link");ct(f,"link",e),t==="style"&&(f[Il]=!0,f.onload=f.onerror=function(){Cf(f)}),We(f),a.head.appendChild(f)}}}function i1(e,t){zn.m(e,t);var n=Ei;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+Ht(a)+'"][href="'+Ht(e)+'"]',r=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Ri(e)}if(!Pt.has(r)&&(e=w({rel:"modulepreload",href:e},t),Pt.set(r,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ml(r)))return}a=n.createElement("link"),ct(a,"link",e),We(a),n.head.appendChild(a)}}}function l1(e,t,n){zn.S(e,t,n);var a=Ei;if(a&&e){var i=Va(a).hoistableStyles,r=xi(e);t=t||"default";var f=i.get(r);if(!f){var b={loading:0,preload:null};if(f=a.querySelector(Rl(r)))b.loading=5;else{e=w({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Pt.get(r))&&fo(e,n);var _=f=a.createElement("link");We(_),ct(_,"link",e),_._p=new Promise(function(N,z){_.onload=N,_.onerror=z}),_.addEventListener("load",function(){b.loading|=1}),_.addEventListener("error",function(){b.loading|=2}),b.loading|=4,ur(f,t,a)}f={type:"stylesheet",instance:f,count:1,state:b},i.set(r,f)}}}function s1(e,t){zn.X(e,t);var n=Ei;if(n&&e){var a=Va(n).hoistableScripts,i=Ri(e),r=a.get(i);r||(r=n.querySelector(Ml(i)),r||(e=w({src:e,async:!0},t),(t=Pt.get(i))&&ho(e,t),r=n.createElement("script"),We(r),ct(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function r1(e,t){zn.M(e,t);var n=Ei;if(n&&e){var a=Va(n).hoistableScripts,i=Ri(e),r=a.get(i);r||(r=n.querySelector(Ml(i)),r||(e=w({src:e,async:!0,type:"module"},t),(t=Pt.get(i))&&ho(e,t),r=n.createElement("script"),We(r),ct(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function cm(e,t,n,a){var i=(i=Un.current)?xl(i):null;if(!i)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=xi(n.href),t=Va(i).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=xi(n.href);var r=Va(i).hoistableStyles,f=r.get(e);if(f||(i=i.ownerDocument||i,f={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,f),(r=i.querySelector(Rl(e)))?r._p||(f.instance=r,f.state.loading=5):(r=Pt.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Pt.set(e,r)),u1(i,e,r,f.state))),t&&a===null)throw Error(u(528,""));return f}if(t&&a!==null)throw Error(u(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ri(n),t=Va(i).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function xi(e){return'href="'+Ht(e)+'"'}function Rl(e){return'link[rel="stylesheet"]['+e+"]"}function om(e){return w({},e,{"data-precedence":e.precedence,precedence:null})}function u1(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Il]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Il]=!0,t.onload=t.onerror=Cf.bind(null,t),ct(t,"link",n),We(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function Ri(e){return'[src="'+Ht(e)+'"]'}function Ml(e){return"script[async]"+e}function fm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Ht(n.href)+'"]');if(a)return t.instance=a,We(a),a;var i=w({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),We(a),ct(a,"style",i),ur(a,n.precedence,e),t.instance=a;case"stylesheet":i=xi(n.href);var r=e.querySelector(Rl(i));if(r)return t.state.loading|=4,t.instance=r,We(r),r;a=om(n),(i=Pt.get(i))&&fo(a,i),r=(e.ownerDocument||e).createElement("link"),We(r);var f=r;return f._p=new Promise(function(b,_){f.onload=b,f.onerror=_}),ct(r,"link",a),t.state.loading|=4,ur(r,n.precedence,e),t.instance=r;case"script":return r=Ri(n.src),(i=e.querySelector(Ml(r)))?(t.instance=i,We(i),i):(a=n,(i=Pt.get(r))&&(a=w({},n),ho(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),We(i),ct(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,ur(a,n.precedence,e));return t.instance}function ur(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,r=i,f=0;f<a.length;f++){var b=a[f];if(b.dataset.precedence===t)r=b;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function fo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function ho(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var cr=null;function dm(e,t,n){if(cr===null){var a=new Map,i=cr=new Map;i.set(n,a)}else i=cr,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var r=n[i];if(!(r[Gi]||r[it]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var f=r.getAttribute(t)||"";f=e+f;var b=a.get(f);b?b.push(r):a.set(f,[r])}}return a}function po(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function c1(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function hm(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function pm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function mm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function gm(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=mm(t),e.suspenseyImages.push(t)),e=d1.bind(e),t.decode().then(e,e))}function o1(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=xi(a.href),r=t.querySelector(Rl(i));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ol.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,We(r);return}r=t.ownerDocument||t,a=om(a),(i=Pt.get(i))&&fo(a,i),r=r.createElement("link"),We(r);var f=r;f._p=new Promise(function(b,_){f.onload=b,f.onerror=_}),ct(r,"link",a),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Ol.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var or=0;function f1(e,t){return e.stylesheets&&e.count===0&&dr(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&dr(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&or===0&&(or=62500*Nv());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&dr(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>or?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function ym(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)dr(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Ol(){this.count--,ym(this)}function d1(){this.imgCount--,ym(this)}var fr=null;function dr(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,fr=new Map,t.forEach(h1,e),fr=null,Ol.call(e))}function h1(e,t){if(!(t.state.loading&4)){var n=fr.get(e);if(n)var a=n.get(null);else{n=new Map,fr.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var f=i[r];(f.nodeName==="LINK"||f.getAttribute("media")!=="not all")&&(n.set(f.dataset.precedence,f),a=f)}a&&n.set(null,a)}i=t.instance,f=i.getAttribute("data-precedence"),r=n.get(f)||a,r===a&&n.set(null,i),n.set(f,i),this.count++,a=Ol.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Mi={$$typeof:me,Provider:null,Consumer:null,_currentValue:yn,_currentValue2:yn,_threadCount:0};function p1(e,t,n,a,i,r,f,b,_){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Pr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pr(0),this.hiddenUpdates=Pr(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=f,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=_,this.transitionTypes=null,this.incompleteTransitions=new Map}function vm(e,t,n,a,i,r,f,b,_,N,z,q){return e=new p1(e,t,n,f,_,N,z,q,b),t=1,r===!0&&(t|=24),r=St(3,null,null,t),e.current=r,r.stateNode=e,t=Ou(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:a,isDehydrated:n,cache:t},zu(r),e}function bm(e){return e?(e=Wa,e):Wa}function Sm(e,t,n,a,i,r){i=bm(i),a.context===null?a.context=i:a.pendingContext=i,a=Zn(t),a.payload={element:n},r=r===void 0?null:r,r!==null&&(a.callback=r),n=wn(e,a,t),n!==null&&(Et(n,e,t),ll(n,e,t))}function Cm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function mo(e,t){Cm(e,t),(e=e.alternate)&&Cm(e,t)}function _m(e){if(e.tag===13||e.tag===31){var t=ga(e,67108864);t!==null&&Et(t,e,67108864),mo(e,67108864)}}function Tm(e){if(e.tag===13||e.tag===31){var t=Bt();t=Kr(t);var n=ga(e,t);n!==null&&Et(n,e,t),mo(e,t)}}var Oi=!0;function m1(e,t,n,a){var i=X.T;X.T=null;var r=te.p;try{te.p=2,go(e,t,n,a)}finally{te.p=r,X.T=i}}function g1(e,t,n,a){var i=X.T;X.T=null;var r=te.p;try{te.p=8,go(e,t,n,a)}finally{te.p=r,X.T=i}}function go(e,t,n,a){if(Oi){var i=yo(a);if(i===null)$c(e,t,a,hr,n),xm(e,a);else if(v1(i,e,t,n,a))a.stopPropagation();else if(xm(e,a),t&4&&-1<y1.indexOf(e)){for(;i!==null;){var r=Ga(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var f=fa(r.pendingLanes);if(f!==0){var b=r;for(b.pendingLanes|=2,b.entangledLanes|=2;f;){var _=1<<31-At(f);b.entanglements[1]|=_,f&=~_}mn(r),(Te&6)===0&&(Fs=Ot()+500,Cl(0))}}break;case 31:case 13:b=ga(r,2),b!==null&&Et(b,r,2),tr(),mo(r,2)}if(r=yo(a),r===null&&$c(e,t,a,hr,n),r===i)break;i=r}i!==null&&a.stopPropagation()}else $c(e,t,a,null,n)}}function yo(e){return e=tu(e),vo(e)}var hr=null;function vo(e){if(hr=null,e=da(e),e!==null){var t=d(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=p(t),e!==null)return e;e=null}else if(n===31){if(e=v(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return hr=e,null}function Em(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ng()){case cf:return 2;case of:return 8;case wl:case Ag:return 32;case ff:return 268435456;default:return 32}default:return 32}}var bo=!1,ia=null,la=null,sa=null,Nl=new Map,Al=new Map,ra=[],y1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function xm(e,t){switch(e){case"focusin":case"focusout":ia=null;break;case"dragenter":case"dragleave":la=null;break;case"mouseover":case"mouseout":sa=null;break;case"pointerover":case"pointerout":Nl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Al.delete(t.pointerId)}}function jl(e,t,n,a,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:r,targetContainers:[i]},t!==null&&(t=Ga(t),t!==null&&_m(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function v1(e,t,n,a,i){switch(t){case"focusin":return ia=jl(ia,e,t,n,a,i),!0;case"dragenter":return la=jl(la,e,t,n,a,i),!0;case"mouseover":return sa=jl(sa,e,t,n,a,i),!0;case"pointerover":var r=i.pointerId;return Nl.set(r,jl(Nl.get(r)||null,e,t,n,a,i)),!0;case"gotpointercapture":return r=i.pointerId,Al.set(r,jl(Al.get(r)||null,e,t,n,a,i)),!0}return!1}function Rm(e){var t=da(e.target);if(t!==null){var n=d(t);if(n!==null){if(t=n.tag,t===13){if(t=p(n),t!==null){e.blockedOn=t,vf(e.priority,function(){Tm(n)});return}}else if(t===31){if(t=v(n),t!==null){e.blockedOn=t,vf(e.priority,function(){Tm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function pr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=yo(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);eu=a,n.target.dispatchEvent(a),eu=null}else return t=Ga(n),t!==null&&_m(t),e.blockedOn=n,!1;t.shift()}return!0}function Mm(e,t,n){pr(e)&&n.delete(t)}function b1(){bo=!1,ia!==null&&pr(ia)&&(ia=null),la!==null&&pr(la)&&(la=null),sa!==null&&pr(sa)&&(sa=null),Nl.forEach(Mm),Al.forEach(Mm)}function mr(e,t){e.blockedOn===t&&(e.blockedOn=null,bo||(bo=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,b1)))}var gr=null;function Om(e){gr!==e&&(gr=e,c.unstable_scheduleCallback(c.unstable_NormalPriority,function(){gr===e&&(gr=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(vo(a||n)===null)continue;break}var r=Ga(n);r!==null&&(e.splice(t,3),t-=3,Wu(r,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function Ni(e){function t(_){return mr(_,e)}ia!==null&&mr(ia,e),la!==null&&mr(la,e),sa!==null&&mr(sa,e),Nl.forEach(t),Al.forEach(t);for(var n=0;n<ra.length;n++){var a=ra[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ra.length&&(n=ra[0],n.blockedOn===null);)Rm(n),n.blockedOn===null&&ra.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],r=n[a+1],f=i[bt]||null;if(typeof r=="function")f||Om(n);else if(f){var b=null;if(r&&r.hasAttribute("formAction")){if(i=r,f=r[bt]||null)b=f.formAction;else if(vo(i)!==null)continue}else b=f.action;typeof b=="function"?n[a+1]=b:(n.splice(a,3),a-=3),Om(n)}}}function Nm(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(f){return i=f})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function So(e){this._internalRoot=e}yr.prototype.render=So.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var n=t.current,a=Bt();Sm(n,a,e,t,null,null)},yr.prototype.unmount=So.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Sm(e.current,2,null,e,null,null),tr(),t[Ya]=null}};function yr(e){this._internalRoot=e}yr.prototype.unstable_scheduleHydration=function(e){if(e){var t=yf();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ra.length&&t!==0&&t<ra[n].priority;n++);ra.splice(n,0,e),n===0&&Rm(e)}};var Am=l.version;if(Am!=="19.3.1")throw Error(u(527,Am,"19.3.1"));te.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=g(t),e=e!==null?S(e):null,e=e===null?null:e.stateNode,e};var S1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:X,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vr.isDisabled&&vr.supportsFiber)try{Hi=vr.inject(S1),Nt=vr}catch{}}return Ll.createRoot=function(e,t){if(!o(e))throw Error(u(299));var n=!1,a="",i=bh,r=Sh,f=Ch;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError)),t=vm(e,1,!1,null,null,n,a,null,i,r,f,Nm),e[Ya]=t.current,Jc(e),new So(t)},Ll.hydrateRoot=function(e,t,n){if(!o(e))throw Error(u(299));var a=!1,i="",r=bh,f=Sh,b=Ch,_=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(b=n.onRecoverableError),n.formState!==void 0&&(_=n.formState)),t=vm(e,1,!0,t,n??null,a,i,_,r,f,b,Nm),t.context=bm(null),n=t.current,a=Bt(),a=Kr(a),i=Zn(a),i.callback=null,wn(n,i,a),n=a,t.current.lanes=n,Yi(t,n),mn(t),e[Ya]=t.current,Jc(e),new yr(t)},Ll.version="19.3.1",Ll}var a0;function kb(){if(a0)return Oo.exports;a0=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(l){console.error(l)}}return c(),Oo.exports=Bb(),Oo.exports}var Hb=kb();;
(function(vendor){const modules={},loaded={};function require(k){if(k in vendor)return vendor[k];if(k in loaded)return loaded[k];if(k.endsWith(".css")||k.startsWith("@fontsource"))return {};const exports=loaded[k]={};modules[k](exports,require);return exports}
modules["./connection.ts"]=(exports,require)=>{
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Trace = exports.stages = void 0;
exports.explain = explain;
exports.browserLabel = browserLabel;
exports.summary = summary;
exports.report = report;
exports.hostVersion = hostVersion;
exports.selectedRoute = selectedRoute;
exports.connectedReport = connectedReport;
const ice_ts_1 = require("./ice.ts");
exports.stages = ['Señalización', 'Anfitrión', 'Enlace directo', 'Entrada a la sala'];
const serviceHelp = 'Compara la conexión con Wi-Fi y datos móviles. Revisa si una VPN, un filtro de red o una extensión de Safari interfiere.';
const roomHelp = 'Pide al anfitrión que vuelva a Pulso, mantenga la pantalla encendida y espere a que aparezca «Sala disponible». Confirma el código con su QR actual.';
const directHelp = 'Usen la misma red Wi-Fi normal, sin aislamiento de clientes. Si persiste, prueben ambos con el punto de acceso de un tercer celular.';
function explain(type, t) {
    const issue = (code, title, help, phase) => ({ code, title, help, phase });
    if (type === 'browser-incompatible' || type === 'no-rtc')
        return issue('WEB-01', 'WebRTC no está disponible', 'Abre el enlace directamente en Safari o Chrome actualizado. Evita el navegador interno de otra aplicación.', 0);
    if (type === 'no-ws')
        return issue('WEB-02', 'El navegador no ofrece WebSocket', 'Abre el enlace en Safari o Chrome actualizado.', 0);
    if (type === 'invalid-key' || type === 'invalid-id' || type === 'ssl-unavailable')
        return issue('SIG-04', 'El servicio rechazó la configuración', 'Copia el informe para revisar la configuración de Pulso.', 0);
    if (type === 'unavailable-id')
        return issue('SIG-05', 'Identificador ocupado', 'El servicio ya está usando ese identificador. Espera unos segundos y reintenta.', 0);
    if (type === 'peer-unavailable')
        return issue('SALA-01', 'No se encontró la sala', roomHelp, 1);
    if (type === 'signal-lost' || type === 'network' || type.startsWith('socket-') || type === 'server-error' || t.phase === 0) {
        if (!t.online)
            return issue('RED-01', 'El navegador indica que no hay red', 'Comprueba que puedas abrir otras páginas y vuelve a intentarlo.', 0);
        if (t.registered)
            return issue('SIG-03', 'Se interrumpió la señalización', serviceHelp, 0);
        if (t.wsOpen || type === 'server-error')
            return issue('SIG-02', 'El servicio no confirmó el registro', 'El servidor respondió, pero no completó el registro. Espera unos segundos y compara la prueba de servicio en otra red.', 0);
        return issue('SIG-01', 'No se pudo contactar con el servicio', 'La web abrió, pero falta conectar con PeerServer. ' + serviceHelp, 0);
    }
    if (type === 'heartbeat' || t.joined)
        return issue('P2P-04', 'Se perdió el contacto con el anfitrión', 'Vuelve a la pestaña del juego en ambos equipos. Pulso intentará recuperar tu lugar y tus puntos.', 3);
    if (t.channel)
        return issue('SALA-03', 'La sala no confirmó tu entrada', 'El canal directo llegó a abrirse. Pide al anfitrión que vuelva a la pestaña de Pulso y reintenta.', 3);
    if (t.answer && t.ice !== 'connected' && t.ice !== 'completed') {
        if (t.gathering === 'complete' && t.local?.total === 0)
            return issue('ICE-03', 'Este navegador no mostró rutas de conexión', 'Abre el enlace directamente en Safari o Chrome. Prueba otra red con el anfitrión y revisa si usas una VPN o un filtro de red.', 2);
        if (t.remote?.total === 0 && t.ice === 'new')
            return issue('ICE-04', 'No se ven rutas del anfitrión', 'Asegúrense de que ambos hayan recargado Pulso antes de crear la sala. Si persiste, intercambien los roles para comparar.', 2);
    }
    if (t.ice === 'failed' || type === 'negotiation-failed')
        return issue('ICE-01', 'Falló el enlace entre dispositivos', directHelp, 2);
    if (t.ice === 'connected' || t.ice === 'completed')
        return issue('P2P-03', 'El canal de datos no se abrió', 'Hubo conexión de red, pero el canal de juego no quedó listo. Abre el enlace en el navegador y reintenta.', 2);
    if (type === 'webrtc' || (!t.offer && !t.answer))
        return issue('P2P-01', 'No se completó la negociación WebRTC', 'Abre Pulso en Safari o Chrome actualizado y mantén los dos navegadores activos. Copia el informe si vuelve a pasar.', t.answer ? 2 : 1);
    if (!t.answer)
        return issue('SALA-02', 'El anfitrión no respondió a tiempo', roomHelp, 1);
    if (t.stats?.sent && t.stats.received === 0 && !t.stats.success && !t.lan?.stats?.received && !t.lan?.stats?.success && !t.reverse?.stats?.received && !t.reverse?.stats?.success)
        return issue('ICE-05', 'Las pruebas de conexión quedaron sin respuesta', 'El anfitrión respondió al buscar la sala. Prueben los dos en el punto de acceso de un tercer celular para comparar la conexión directa.', 2);
    return issue('ICE-02', 'El anfitrión respondió, pero falta la conexión directa', directHelp, 2);
}
function browserLabel(ua) {
    const system = /iPhone|iPad|iPod/.test(ua) ? 'iOS ' + (/OS ([\d_]+)/.exec(ua)?.[1]?.replaceAll('_', '.') || '') :
        /Android/.test(ua) ? 'Android ' + (/Android ([\d.]+)/.exec(ua)?.[1] || '') : 'Otro sistema';
    if (system.startsWith('iOS') && /\bBrave\b/i.test(ua))
        return 'Brave · iOS (consultar versión en Ajustes)';
    const agent = /(CriOS|FxiOS|EdgiOS|Edg|Firefox|Chrome|Version)\/([\d.]+)/.exec(ua);
    if (system.startsWith('iOS') && agent?.[1] === 'Version' && Number.parseInt(agent[2]) >= 26)
        return 'Safari ' + agent[2] + ' · iOS sin confirmar (consultar Ajustes)';
    return system + ' · ' + (agent ? (agent[1] === 'Version' && ua.includes('Safari/') ? 'Safari' : agent[1]) + ' ' + agent[2] : 'Navegador sin identificar');
}
class Trace {
    mode = 'normal';
    local;
    remote;
    stunErrors = new Set();
    stats;
    hostBuild;
    route;
    reverse;
    lan;
    sampling = false;
    async sample(pc, onOpen = false) {
        if ((this.sampling || this.channel) && !onOpen || !pc.getStats)
            return;
        this.sampling = true;
        try {
            const stats = await pc.getStats();
            this.stats = (0, ice_ts_1.summarizePairs)(stats);
            if (onOpen)
                this.route = selectedRoute(stats);
        }
        catch { /* Stats are optional. */ }
        finally {
            this.sampling = false;
        }
    }
    start = performance.now();
    phase = 0;
    wsError = false;
    wsOpen = false;
    wsClose;
    registered = false;
    offer = false;
    answer = false;
    ice = '—';
    gathering = '—';
    channel = false;
    joined = false;
    rtcWarning = false;
    online = typeof navigator === 'undefined' || navigator.onLine !== false;
    clock() { return Math.round(performance.now() - this.start); }
    watch(peer) {
        // PeerJS v1.5 doesn't expose the WebSocket close code in its public error event.
        // Observe it when available, without changing handlers or collecting its URL or payload.
        const socket = peer.socket?._socket;
        socket?.addEventListener?.('error', () => { this.wsError = true; });
        socket?.addEventListener?.('open', () => { this.wsOpen = true; });
        socket?.addEventListener?.('close', e => { this.wsClose = e.code; });
    }
    read(pc) {
        if (!pc)
            return;
        this.local = (0, ice_ts_1.routes)(pc.localDescription?.sdp) ?? this.local;
        this.remote = (0, ice_ts_1.routes)(pc.remoteDescription?.sdp) ?? this.remote;
        if (pc.iceConnectionState && pc.iceConnectionState !== 'closed')
            this.ice = pc.iceConnectionState;
        if (pc.iceGatheringState)
            this.gathering = pc.iceGatheringState;
        if (this.mode === 'inverso') {
            this.offer = pc.remoteDescription?.type === 'offer' || this.offer;
            this.answer = pc.localDescription?.type === 'answer' || this.answer;
            return;
        }
        if (pc.localDescription?.type === 'offer')
            this.offer = true;
        if (pc.remoteDescription?.type === 'answer' || ['checking', 'connected', 'completed'].includes(this.ice)) {
            this.answer = true;
            if (this.phase === 1)
                this.phase = 2;
        }
    }
    entry(type) {
        this.online = typeof navigator === 'undefined' || navigator.onLine !== false;
        const error = explain(type, this);
        const duration = this.clock();
        // Closing the old peer during retry must not rewrite an earlier ICE failure.
        const trace = this.answer ? { ...this, lan: this.lan ? { ...this.lan } : undefined, reverse: this.reverse ? { ...this.reverse } : undefined } : this;
        return { error, type, duration, trace };
    }
}
exports.Trace = Trace;
const yes = (b) => b ? 'sí' : 'no';
function pairSummary(s) {
    return s ? 'Pares ' + s.pairs + ' · locales ' + s.local + ' · exitosos ' + s.success +
        '\nPruebas enviadas ' + (s.sent ?? '—') + ' · recibidas ' + (s.incoming ?? '—') + ' · respuestas ' + (s.received ?? '—') : 'Sin estadísticas de pares';
}
function summary(entry) {
    const { trace: t, error, type, duration } = entry;
    return [error.code + ' · ' + type + ' · ' + duration + ' ms',
        'Red según navegador ' + yes(t.online) + ' · WS ' + (t.wsOpen ? 'abierto' : 'sin confirmar') + (t.wsError ? ' · error WS' : '') + (t.wsClose ? ' · cierre ' + t.wsClose : ''),
        'Registro ' + yes(t.registered) + ' · Oferta ' + yes(t.offer) + ' · Respuesta ' + yes(t.answer),
        'ICE ' + t.ice + ' · Recolección ' + t.gathering + ' · Canal ' + yes(t.channel) + (t.rtcWarning ? ' · aviso WebRTC' : ''),
        ...(t.offer || t.answer ? [hostVersion(t.hostBuild), 'Modo ' + t.mode + (t.stunErrors.size ? ' · Error STUN ' + [...t.stunErrors].join(', ') : ''),
            'Aquí · ' + (0, ice_ts_1.describe)(t.local), 'Anfitrión · ' + (0, ice_ts_1.describe)(t.remote), pairSummary(t.stats)] : []),
        ...(t.lan ? ['Prueba LAN · ICE ' + t.lan.ice + ' · Respuesta ' + yes(t.lan.answer),
            'Aquí · ' + (0, ice_ts_1.describe)(t.lan.local), 'Anfitrión · ' + (0, ice_ts_1.describe)(t.lan.remote), pairSummary(t.lan.stats)] : []),
        ...(t.reverse ? ['Enlace de vuelta · ICE ' + t.reverse.ice + ' · Respuesta ' + yes(t.reverse.answer), pairSummary(t.reverse.stats)] : [])
    ].join('\n');
}
function report(entries, role, service) {
    return ['Pulso · Conexión v2.6' + ' · ' + role, browserLabel(navigator.userAgent),
        'Servicio ' + service + ' · ' + new Date().toISOString(), ...entries.map(summary)].join('\n');
}
function hostVersion(remote) {
    return remote ? 'Anfitrión v' + (remote===260?'2.6':remote===252?'2.52':remote===251?'2.51':remote===250?'2.5':remote===243?'2.43':remote===242?'2.42':remote===241?'2.41':remote===231?'2.31':remote===24?'2.4':remote===23?'2.3':remote===22?'2.2':remote===21?'2.1':remote===17?'1.17':remote===16?'1.16':remote===15?'1.15':remote===14?'1.14':remote===13?'1.13':remote===12?'1.12':remote===11?'1.11':remote===10?'1.10':remote) + (remote === ice_ts_1.build ? ' · Misma versión' : ' · Versiones distintas') : 'Versión del anfitrión sin confirmar';
}
function selectedRoute(stats) {
    let id, chosen;
    stats.forEach(s => {
        if (s.type === 'transport' && s.selectedCandidatePairId)
            id = s.selectedCandidatePairId;
        if (s.type === 'candidate-pair' && s.state === 'succeeded' && (s.nominated || s.selected))
            chosen = s.id;
    });
    const pair = stats.get(id || chosen || '');
    if (!pair)
        return;
    const label = (id) => {
        const type = stats.get(id)?.candidateType;
        return ['host', 'srflx', 'prflx', 'relay'].includes(type) ? type : '—';
    };
    return label(pair.localCandidateId) + ' ↔ ' + label(pair.remoteCandidateId);
}
function connectedReport(t, service) {
    return [report([], 'Jugador conectado', service), hostVersion(t.hostBuild),
        'Modo ' + t.mode + ' · Ruta ' + (t.route || 'sin datos'),
        'Aquí · ' + (0, ice_ts_1.describe)(t.local), 'Anfitrión · ' + (0, ice_ts_1.describe)(t.remote), pairSummary(t.stats)].join('\n');
}

};
modules["./ConnectionView.tsx"]=(exports,require)=>{
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinkDetails = LinkDetails;
exports.ServicePage = ServicePage;
exports.ConnectionView = ConnectionView;
exports.SignalWarning = SignalWarning;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const lucide_react_1 = require("lucide-react");
const net_ts_1 = require("./net.ts");
const ice_ts_1 = require("./ice.ts");
const connection_ts_1 = require("./connection.ts");
function CopyReport({ value }) {
    const [copied, set] = (0, react_1.useState)(false), [manual, setManual] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => { set(false); }, [value]);
    async function copy() {
        try {
            await navigator.clipboard.writeText(value);
            set(true);
        }
        catch {
            setManual(true);
        }
    }
    return (0, jsx_runtime_1.jsxs)("div", { className: "copyReport", children: [(0, jsx_runtime_1.jsxs)("button", { onClick: copy, children: [copied ? (0, jsx_runtime_1.jsx)(lucide_react_1.Check, {}) : (0, jsx_runtime_1.jsx)(lucide_react_1.Copy, {}), copied ? 'Informe copiado' : 'Copiar informe'] }), manual ? (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("small", { children: "Selecciona el texto y toca Copiar." }), (0, jsx_runtime_1.jsx)("textarea", { "aria-label": "Informe de conexi\u00F3n", readOnly: true, value: value, onFocus: e => e.currentTarget.select(), rows: 8 })] }) : (0, jsx_runtime_1.jsxs)("details", { children: [(0, jsx_runtime_1.jsx)("summary", { children: "Ver datos t\u00E9cnicos" }), (0, jsx_runtime_1.jsx)("pre", { children: value })] }), (0, jsx_runtime_1.jsx)("small", { children: "Sin nombres, direcciones IP ni c\u00F3digos de sala." })] });
}
function LinkDetails({ r }) {
    const [text, setText] = (0, react_1.useState)('');
    const t = r.trace;
    return (0, jsx_runtime_1.jsxs)("details", { className: "linkDetails", onToggle: e => { if (e.currentTarget.open)
            setText((0, connection_ts_1.connectedReport)(t, r.service)); }, children: [(0, jsx_runtime_1.jsxs)("summary", { children: ["Detalles de conexi\u00F3n \u00B7 v2.6"] }), (0, jsx_runtime_1.jsx)("p", { children: (0, connection_ts_1.hostVersion)(t.hostBuild) }), (0, jsx_runtime_1.jsx)("p", { children: t.mode === 'inverso' ? 'Enlace iniciado por el anfitrión' : t.mode === 'LAN' ? 'Enlace local' : 'Enlace iniciado por el jugador' }), text && (0, jsx_runtime_1.jsx)(CopyReport, { value: text })] });
}
function ServiceCheck({ room, auto = false }) {
    const [results, save] = (0, react_1.useState)([]);
    const [busy, loading] = (0, react_1.useState)(false);
    const cancel = (0, react_1.useRef)(undefined);
    const current = results[0];
    function test() {
        cancel.current?.();
        loading(true);
        cancel.current = (0, net_ts_1.checkService)(result => { save(old => [result, ...old.slice(0, 1)]); loading(false); });
    }
    (0, react_1.useEffect)(() => { if (auto)
        test(); return () => cancel.current?.(); }, []);
    const failures = room?.failures || [];
    const service = room?.service || ((0, net_ts_1.options)().host ? 'Personalizado' : '0.peerjs.com');
    const extra = results.map((r, i) => (i ? 'Prueba anterior' : 'Última prueba') + ' · ' + (r.ok ? 'Registro correcto en ' + r.ms + ' ms' : r.entry.error.code + ' · ' + r.entry.type)).join('\n');
    const entries = [...failures, ...results.flatMap(r => r.ok ? [] : [r.entry])];
    const text = (0, connection_ts_1.report)(entries, room ? (room.host ? 'Anfitrión' : 'Jugador') : 'Prueba sin sala', service) + (extra ? '\n' + extra : '');
    return (0, jsx_runtime_1.jsxs)("div", { className: "serviceCheck", children: [!room && (0, jsx_runtime_1.jsxs)("button", { disabled: busy, onClick: test, children: [busy ? (0, jsx_runtime_1.jsx)(lucide_react_1.LoaderCircle, { className: "spin" }) : (0, jsx_runtime_1.jsx)(lucide_react_1.Activity, {}), busy ? 'Comprobando…' : current ? 'Repetir prueba' : 'Comprobar servicio'] }), current && !busy && (0, jsx_runtime_1.jsxs)("div", { className: 'serviceResult ' + (current.ok ? 'pass' : ''), role: "status", children: [current.ok ? (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("strong", { children: ["Servicio accesible \u00B7 ", current.ms, " ms"] }), (0, jsx_runtime_1.jsx)("p", { children: "El registro funcion\u00F3. Falta comprobar el enlace con el anfitri\u00F3n al entrar a la sala." })] }) : (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("strong", { children: [current.entry.error.code, " \u00B7 ", current.entry.error.title] }), (0, jsx_runtime_1.jsx)("p", { children: current.entry.error.phase === 0 && current.entry.error.code.startsWith('SIG-') ? 'Repite con datos móviles. Si solo falla en Wi-Fi, revisa los filtros de esa red. Si falla en ambos, compara con otro dispositivo.' : current.entry.error.help })] }), results.length > 1 && (0, jsx_runtime_1.jsx)("small", { children: extra.split('\n')[1] })] }), (current || failures.length > 0) && (0, jsx_runtime_1.jsx)(CopyReport, { value: text })] });
}
function ServicePage() {
    return (0, jsx_runtime_1.jsxs)("div", { className: "app diag", children: [(0, jsx_runtime_1.jsxs)("header", { children: [(0, jsx_runtime_1.jsxs)("div", { className: "brand", children: [(0, jsx_runtime_1.jsx)("img", { src: "./bolt.svg", alt: "" }), "Pulso"] }), (0, jsx_runtime_1.jsxs)("a", { className: "help", href: location.pathname, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Gamepad2, {}), "Volver al juego"] })] }), (0, jsx_runtime_1.jsx)("main", { className: "room narrow", children: (0, jsx_runtime_1.jsxs)("section", { className: "card stack center connection", children: [(0, jsx_runtime_1.jsxs)("div", { className: "eyebrow tools", children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Wifi, {}), " Prueba sin sala"] }), (0, jsx_runtime_1.jsx)("h2", { children: "Conexi\u00F3n con Pulso" }), (0, jsx_runtime_1.jsx)("p", { children: "Comprueba si este navegador puede registrarse en el servicio que presenta a los jugadores. No necesitas otro celular." }), (0, jsx_runtime_1.jsx)(ServiceCheck, { auto: true }), (0, jsx_runtime_1.jsx)("p", { className: "muted", children: "Para comparar, prueba primero con Wi-Fi y luego con datos m\u00F3viles sin cerrar esta p\u00E1gina. El tiempo de registro es distinto del ping del juego." })] }) })] });
}
function needsBrowserHelp(entry) {
    return entry.error.phase === 2 || entry.error.code === 'WEB-01' || entry.error.code === 'P2P-01';
}
function browserStore(nav) {
    const ua = nav.userAgent || '';
    const ios = /iPhone|iPad|iPod/i.test(ua) || (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1);
    const android = /Android/i.test(ua) || nav.userAgentData?.platform === 'Android';
    if (!ios && !android) return null;
    // Chromium browsers may also advertise Chrome. Prefer explicit brand identifiers.
    const chrome = /CriOS\//.test(ua) || (android && /Chrome\//.test(ua) &&
        !/EdgA|OPR|Opera|SamsungBrowser|;\s*wv\b|Brave/i.test(ua) && !nav.brave);
    const name = chrome ? 'Firefox' : 'Chrome';
    if (ios) return {name, store:'App Store', href:'https://apps.apple.com/app/id' + (chrome ? '989804926' : '535886823')};
    return {name, store:'Google Play', href:'https://play.google.com/store/apps/details?id=' +
        (chrome ? 'org.mozilla.firefox' : 'com.android.chrome')};
}
function SwitchBrowser({ room }) {
    const app = browserStore(navigator);
    const jsx = jsx_runtime_1.jsx;
    const [copied, setCopied] = (0, react_1.useState)(false), [manual, setManual] = (0, react_1.useState)(false);
    const url = new URL(location.href);
    url.searchParams.set('sala', room.code);
    url.searchParams.set('v', String(ice_ts_1.build));
    async function copy() {
        try {
            await navigator.clipboard.writeText(url.href);
            setCopied(true);
        }
        catch {
            setManual(true);
        }
    }
    return (0, jsx_runtime_1.jsxs)("div", {className:'serviceCheck browserHelp',children:[
        jsx('strong',{children:'Prueba otro navegador'}),
        jsx('small',{children:'Una VPN, un proxy o una red de invitados pueden impedir el enlace. Si puedes, prueba la red principal en ambos equipos.'}),
        jsx('small',{children:app ? 'Copia el enlace y pégalo en ' + app.name + '. Si ya lo tienes, ábrelo directamente.' :
            'Copia el enlace y pégalo en otro navegador actualizado, como Chrome o Firefox.'}),
        jsx('button',{onClick:copy,children:copied?'Enlace copiado':'Copiar enlace de la sala'}),
        manual && jsx('input',{'aria-label':'Enlace de la sala',value:url.href,readOnly:true,onFocus:e=>e.currentTarget.select()}),
        app && jsx('a',{className:'storeLink',href:app.href,target:'_blank',rel:'noopener noreferrer',
            children:'Descargar ' + app.name + ' en ' + app.store}),
        jsx('small',{children:'Al cambiar de navegador entrarás como un jugador nuevo.'})
    ]});
}
function ConnectionView({ r, leave }) {
    const h = jsx_runtime_1.jsx;
    const last = r.failures.at(-1);
    const failed = r.paused && last;
    const [slow, setSlow] = react_1.useState(false);
    react_1.useEffect(() => {
        if (r.terminal || r.paused) return;
        setSlow(false);
        const timer = setTimeout(() => setSlow(true), 6500);
        return () => clearTimeout(timer);
    }, [r.terminal, r.paused]);
    const frame = children => h('main', {className:'room narrow',
        children:h('section',{className:'card stack center connection',children})});
    if (r.terminal) return frame([
        h('h2',{children:'Sala cerrada'}), h('p',{children:r.status}),
        h('button',{onClick:leave,children:'Volver al inicio'})
    ]);
    const title = r.board ? 'Recuperando partida…' : r.host ? 'Creando sala…' : 'Entrando a la sala…';
    const phase = last?.error.phase;
    const mismatch = !r.host && r.trace.answer && r.trace.hostBuild !== ice_ts_1.build;
    const technical = /^(SIG-|ICE-|TURN-|WEB-)/.test(last?.error.code || '');
    const problem = technical ? 'No pudimos conectar' : last?.error.title;
    const advice = !technical ? last?.error.help :
        phase === 2 ? 'Prueba con otra red o abre el enlace en otro navegador.' :
        last.error.code.startsWith('WEB-') ? 'Abre Pulso en un navegador actualizado.' :
        'Comprueba tu conexión a internet y vuelve a intentarlo.';
    const help = failed ? advice : slow || last ?
        phase === 1 && !r.host ? 'Pide al anfitrión que mantenga Pulso abierto. Seguimos intentando conectar.'
        : 'Está tardando un poco más. Seguimos intentando conectar.' : '';
    return frame([
        failed ? h(lucide_react_1.WifiOff,{'aria-hidden':true}) :
            h('img',{src:'./bolt.svg',alt:'',width:40,height:44}),
        h('h2',{'aria-live':'polite',children:failed ? problem : title}),
        !failed && h('div',{className:'connectingTrack','aria-hidden':true}),
        h('p',{role:'status',children:help}),
        mismatch && h('p',{children:'Antes de otra partida, usen la misma versión de Pulso y el nuevo QR.'}),
        last && !r.busy && h('button',{className:failed?'primary':'plain',onClick:()=>r.retryNow(),
            children:failed?'Reintentar conexión':'Reintentar ahora'}),
        h('button',{className:'plain',onClick:leave,children:failed && !r.host?'Volver y revisar el código':'Cancelar'}),
        failed && needsBrowserHelp(last) && !r.host && !r.board && !r.tv && !location.hash.startsWith('#tv=') &&
            h(SwitchBrowser,{room:r}),
        last && h('details',{className:'linkDetails',children:[
            h('summary',{children:'Detalles técnicos'}),
            technical && h('p',{children:last.error.title+'. '+last.error.help}),
            h('small',{children:'Intento '+r.attempt+' · '+last.error.code+' · Pulso v2.6'+
                (r.trace.answer?' · '+connection_ts_1.hostVersion(r.trace.hostBuild):'')}),
            h('div',{className:'stages','aria-label':'Último intento fallido',
                children:connection_ts_1.stages.slice(0,r.host?1:r.probe?3:4).map((label,i)=>
                    h('div',{className:i<phase?'passed':i===phase?'failed':'',children:[
                        h('span',{children:label}),h('b',{children:i<phase?'Listo':i===phase?'Falló':'Pendiente'})
                    ]},label))}),
            h(ServiceCheck,{room:r})
        ]})
    ]);
}

function SignalWarning({ r }) {
    return (0, jsx_runtime_1.jsxs)("div", { className: "warning signalBanner", role: "status", children: [r.status, r.failures.length > 0 && (0, jsx_runtime_1.jsxs)("details", { children: [(0, jsx_runtime_1.jsx)("summary", { children: "Diagn\u00F3stico de conexi\u00F3n" }), (0, jsx_runtime_1.jsx)(ServiceCheck, { room: r })] })] });
}

};
modules["./Diagnostic.tsx"]=(exports,require)=>{
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Diagnostic;
const jsx_runtime_1 = require("react/jsx-runtime");
const ice_ts_1 = require("./ice.ts");
const react_1 = require("react");
const qrcode_react_1 = require("qrcode.react");
const lucide_react_1 = require("lucide-react");
const probe_ts_1 = require("./probe.ts");
const fmt = (n) => n == null ? '—' : Math.round(n) + ' ms';
function Diagnostic() {
    const [d, update] = (0, react_1.useState)();
    const [copied, setCopied] = (0, react_1.useState)(false);
    const [manual, showLink] = (0, react_1.useState)(false);
    const cancel = (0, react_1.useRef)(undefined);
    const running = d && !d.done;
    const url = new URL(location.href);
    if (d?.code) {
        url.searchParams.set('sala', d.code);
        url.searchParams.set('v', String(ice_ts_1.build));
    }
    function reset() { cancel.current?.(); setCopied(false); showLink(false); update(undefined); }
    function start() { reset(); cancel.current = (0, probe_ts_1.runProbe)(update); }
    (0, react_1.useEffect)(() => () => cancel.current?.(), []);
    (0, react_1.useEffect)(() => {
        if (!running || !navigator.wakeLock)
            return;
        let lock, closed = false;
        navigator.wakeLock.request('screen').then(l => { if (closed)
            void l.release();
        else
            lock = l; }).catch(() => { });
        return () => { closed = true; void lock?.release(); };
    }, [running]);
    async function copy() {
        try {
            await navigator.clipboard.writeText(url.href);
            setCopied(true);
        }
        catch {
            showLink(true);
        }
    }
    return (0, jsx_runtime_1.jsxs)("div", { className: "app diag", children: [(0, jsx_runtime_1.jsxs)("header", { children: [(0, jsx_runtime_1.jsxs)("div", { className: "brand", children: [(0, jsx_runtime_1.jsx)("img", { src: "./bolt.svg", alt: "" }), "Pulso"] }), (0, jsx_runtime_1.jsxs)("a", { className: "help", href: location.pathname, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Gamepad2, {}), "Volver al juego"] })] }), (0, jsx_runtime_1.jsx)("main", { className: "room narrow", children: (0, jsx_runtime_1.jsxs)("section", { className: "card stack center", children: [(0, jsx_runtime_1.jsxs)("div", { className: "eyebrow tools", children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Activity, {}), " Diagn\u00F3stico Wi-Fi"] }), (0, jsx_runtime_1.jsx)("h2", { "aria-live": "polite", children: d?.stage || '¿Cuánto tarda tu señal?' }), !d && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "gauge", children: (0, jsx_runtime_1.jsx)(lucide_react_1.Signal, {}) }), (0, jsx_runtime_1.jsx)("p", { children: "Crea una sala de prueba y escanea el QR con otro celular conectado a la misma red Wi-Fi." }), (0, jsx_runtime_1.jsx)("p", { className: "muted", children: "En unos 33 segundos ver\u00E1s si el ping cambia cuando los celulares env\u00EDan mensajes m\u00E1s seguido." })] }), running && d.code && !d.active && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(qrcode_react_1.QRCodeSVG, { value: url.href, size: 192, marginSize: 4, fgColor: "#100d24", title: "Escanea para medir la latencia" }), (0, jsx_runtime_1.jsx)("div", { className: "bigcode", children: d.code }), (0, jsx_runtime_1.jsx)("p", { children: "Escanea el QR con el segundo celular o abre Pulso y escribe el c\u00F3digo en \u00ABJugador\u00BB. La prueba comenzar\u00E1 autom\u00E1ticamente." }), (0, jsx_runtime_1.jsxs)("button", { onClick: copy, children: [copied ? (0, jsx_runtime_1.jsx)(lucide_react_1.Check, {}) : (0, jsx_runtime_1.jsx)(lucide_react_1.Copy, {}), copied ? 'Copiado' : 'Copiar invitación'] }), manual && (0, jsx_runtime_1.jsx)("input", { "aria-label": "Invitaci\u00F3n", value: url.href, readOnly: true, onFocus: e => e.currentTarget.select() })] }), d?.active && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("progress", { max: 73, value: d.sent || 0, "aria-label": "Avance de la prueba" }), (0, jsx_runtime_1.jsxs)("table", { children: [(0, jsx_runtime_1.jsx)("thead", { children: (0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("th", { children: "Frecuencia" }), (0, jsx_runtime_1.jsx)("th", { children: "Mediana" }), (0, jsx_runtime_1.jsx)("th", { children: "P95" })] }) }), (0, jsx_runtime_1.jsx)("tbody", { children: d.groups.map((g, i) => (0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("td", { children: ['Cada 2,2 s', 'Cada 100 ms', 'Cada 2,2 s'][i] }), (0, jsx_runtime_1.jsx)("td", { children: fmt(g.med) }), (0, jsx_runtime_1.jsx)("td", { children: fmt(g.p95) })] }, i)) })] }), (0, jsx_runtime_1.jsxs)("div", { className: "diagstats", children: [(0, jsx_runtime_1.jsxs)("div", { className: "row", children: [(0, jsx_runtime_1.jsx)("span", { children: "Respuestas" }), (0, jsx_runtime_1.jsxs)("b", { children: [d.received || 0, " de ", d.sent || 0] })] }), (0, jsx_runtime_1.jsxs)("div", { className: "row", children: [(0, jsx_runtime_1.jsx)("span", { children: "Ruta ICE" }), (0, jsx_runtime_1.jsx)("b", { children: d.route || 'Sin datos' })] }), (0, jsx_runtime_1.jsxs)("div", { className: "row", children: [(0, jsx_runtime_1.jsx)("span", { children: "RTT de WebRTC" }), (0, jsx_runtime_1.jsx)("b", { children: fmt(d.ice) })] }), (0, jsx_runtime_1.jsxs)("div", { className: "row", children: [(0, jsx_runtime_1.jsx)("span", { children: "Demora local P95" }), (0, jsx_runtime_1.jsx)("b", { children: fmt(d.late) })] })] }), !d.done && (0, jsx_runtime_1.jsx)("p", { children: "Mant\u00E9n ambas pantallas encendidas y las pesta\u00F1as visibles." })] }), d?.error && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "warning", children: d.error }), (0, jsx_runtime_1.jsx)("a", { className: "diagnoseLink", href: "?conexion=1", children: "Comprobar servicio" })] }), d?.result && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("p", { className: "answer", children: d.result }), (0, jsx_runtime_1.jsx)("p", { className: "muted", children: "La mediana es el valor central. El 95 % de las mediciones est\u00E1 en el P95 o por debajo. El informe queda en esta pantalla." })] }), running ? (0, jsx_runtime_1.jsx)("button", { className: "plain", onClick: reset, children: "Cancelar prueba" }) : (0, jsx_runtime_1.jsxs)("button", { className: "primary", onClick: start, children: [d ? (0, jsx_runtime_1.jsx)(lucide_react_1.RotateCcw, {}) : (0, jsx_runtime_1.jsx)(lucide_react_1.Wifi, {}), d ? 'Repetir prueba' : 'Crear sala de prueba'] })] }) })] });
}

};
modules["./game.ts"]=(exports,require)=>{
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Game = exports.rank = exports.codeChars = exports.random = exports.defaults = exports.allAids = exports.aids = void 0;
exports.deck = deck;
exports.participation = participation;
exports.empty = empty;
exports.buzzerState = buzzerState;
exports.aids = { choices: '4 alternativas', time: 'Llamada a un amigo', hint: 'Pista', letter: 'Primera letra' };
exports.allAids = Object.keys(exports.aids);
exports.defaults = { category: 'Todas las categorías', rounds: 10, buzzSeconds: 5, seconds: 30, tie: 10, penalty: 1 };
const random = (len = 16, alphabet = '0123456789abcdef') => Array.from(crypto.getRandomValues(new Uint8Array(len)), v => alphabet[v % alphabet.length]).join('');
exports.random = random;
exports.codeChars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function deck(bank, rules) {
    const list = bank.filter(item => rules.category === exports.defaults.category || item.category === rules.category);
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }
    return list.slice(0, rules.rounds);
}
const rank = (b) => [...b.players].sort((a, c) => c.score - a.score);
exports.rank = rank;
exports.finalRows = scores => scores.map(({id,name,score})=>({
    p:{id,name,score}, place:1+scores.findIndex(q=>q.score===score)
})).filter(row=>row.place<=3);
// Count only players able to press in this opening, including a tie-break.
function participation(b) {
    const eligible = b.players.filter(p => p.online && !p.out && !p.bench && !b.early.includes(p.id) && !b.done.includes(p.id) &&
        (!b.tied.length || b.tied.includes(p.id)));
    const pressed = new Set(b.queue.map(h => h.id));
    return { count: eligible.filter(p => pressed.has(p.id)).length, total: eligible.length };
}
function empty(rules) {
    return { stage: 'lobby', players: [], rules, round: 0, turn: '', gate: '', deadline: 0, started: 0, category: '', question: '', answer: '', early: [], queue: [], done: [], tied: [], active: '', note: '', winner: '' };
}
class Game {
    b;
    cards = [];
    seen = new Set();
    used = new Map();
    start(bank) {
        if (this.b.stage !== 'lobby')
            return;
        const rules = this.b.rules;
        const pool = deck(bank, { ...rules, rounds: bank.length });
        const fresh = pool.filter(c => !this.seen.has(c.q));
        this.cards = [...fresh, ...pool.filter(c => this.seen.has(c.q))].slice(0, rules.rounds);
        this.pool = pool;
        this.resetAt = fresh.length;
        this.next();
    }
    pool = [];
    resetAt = -1;
    stats(p) { return p.stats ??= { hits: 0, miss: 0, early: 0, sum: 0, count: 0 }; }
    pause(now) {
        const b = this.b;
        if (b.paused !== undefined) {
            const elapsed = now - b.paused;
            if (b.deadline)
                b.deadline += elapsed;
            if (b.stage === 'open')
                b.started += elapsed;
            delete b.paused;
        }
        else if (!['lobby', 'final'].includes(b.stage) && !this.tick(now))
            b.paused = now;
    }
    chooseAid(id, now) {
        const b=this.b;
        if(b.paused!==undefined || !this.options(id).length || !this.player(id)?.online) return;
        this.pause(now);
        if(b.paused!==undefined) b.selecting=true;
    }
    resolveAid(kind,now) {
        const b=this.b;
        if(!b.selecting || b.paused===undefined) return;
        delete b.selecting;
        this.pause(now);
        if(kind && !this.use(b.active,b.turn,kind,now)) this.chooseAid(b.active,now);
    }
    options(id) {
        const b = this.b, used = this.used.get(id) || [];
        if (b.stage !== 'judge' || b.active !== id || b.help || used.length >= (b.rules.limit ?? 4))
            return [];
        return exports.allAids.filter(k => (b.rules.enabled ?? exports.allAids).includes(k) && !used.includes(k));
    }
    use(id, turn, kind, now) {
        const b = this.b, c = this.cards[b.round - 1];
        if (!c || turn !== b.turn || b.paused !== undefined || now >= b.deadline || !this.options(id).includes(kind) || !this.player(id)?.online)
            return false;
        const answer = c.a.split(' o ')[0];
        let values = [];
        if (kind === 'choices') {
            if (c.wrong?.length !== 3)
                return false;
            values = [...c.wrong];
            values.splice(Math.floor(Math.random() * 4), 0, answer);
        }
        else if (kind === 'hint')
            values = [c.hint || ''];
        else if (kind === 'letter') {
            const word = answer.replace(/^(la|el|un|una) /i, '').replace(/[^0-9a-záéíóúüñ]/gi, '');
            values = [word[0].toUpperCase() + ' · ' + word.length + (/^[0-9]+$/.test(word) ? ' cifras' : ' letras') + ' (sin artículos ni espacios)'];
        }
        else {
            b.answerLeft = b.deadline - now;
            b.deadline = now + 45000;
        }
        this.used.set(id, [...(this.used.get(id) || []), kind]);
        b.help = { kind, values };
        return true;
    }
    group = 0;
    tail = [];
    constructor(rules) { this.b = empty(rules); }
    feedback = new Map();
    updatePositions() {
        const {players,round} = this.b;
        if (!round) return;
        for (const p of players) {
            const place = 1 + players.filter(x => x.score > p.score).length;
            const shared = players.some(x => x.id !== p.id && x.score === p.score);
            const last = this.feedback.get(p.id);
            const before = last?.round === round ? last.before : last?.place;
            const delta = before === undefined ? 0 : before - place;
            const pick = (...list) => list[(round - 1) % list.length];
            const steps = Math.abs(delta) === 1 ? 'un puesto' : Math.abs(delta) + ' puestos';
            const movement = delta > 0 ? pick('¡Subiste ' + steps + '!', '¡Avanzaste ' + steps + '!', '¡Ganaste ' + steps + '!') :
                delta < 0 ? pick('Bajaste ' + steps, 'Retrocediste ' + steps, 'Perdiste ' + steps) :
                pick('Mantienes tu posición', 'Sigues en el mismo puesto', 'Conservas tu lugar');
            let title, detail = before === undefined ? '' : movement;
            if (place === 1 && shared && players.every(x=>x.score===p.score))
                title = pick('¡Todos empatados!', '¡Empate total!', '¡Van a la par!');
            else if (place === 1)
                title = shared ? pick('¡Compartes la cima!', '¡Empate en la punta!', '¡Comparten el primer lugar!') :
                    pick('¡Estás en la cima!', '¡Vas en cabeza!', '¡Lideras la partida!', '¡El primer lugar es tuyo!');
            else if (place === 2)
                title = pick('¡Estás en el podio!', '¡Vas en segundo lugar!', '¡Solo un puesto te separa de la cima!', '¡La plata es tuya!');
            else if (place === 3)
                title = pick('¡Estás en el podio!', '¡Vas en tercer lugar!', '¡Tienes el bronce!', '¡Cierras el podio!');
            else if (place === 4)
                title = pick('¡A un puesto del podio!', '¡El podio está cerca!', '¡Vas en cuarto lugar!');
            else {
                title = before === undefined ? '¡Ya estás en carrera!' : movement;
                detail = pick('Vas en el puesto ' + place, 'Tu posición es la ' + place + '.ª', 'Puesto ' + place + ' de ' + players.length);
            }
            this.feedback.set(p.id, {round, before, place, title, detail});
        }
    }
    publicView(id) {
        const b = this.b;
        const open = b.stage === 'open';
        const personal = ['result','final'].includes(b.stage) && this.feedback.get(id);
        return { ...b, players: b.players.map(({id,name,online,rtt}) => ({id,name,online,rtt})),
            podium: b.stage==='final' ? exports.finalRows(rank(b)) : undefined,
            myPlace: b.stage==='final' ? personal?.place : undefined,
            personal: personal && {title:personal.title, detail:personal.detail, streak:this.player(id)?.stats?.streak},
            help: b.active === id ? (b.help?.kind==='choices'?{kind:'choices',values:[]}:b.help) : undefined, available: [], question: b.stage === 'read' ? '' : b.question, answer: ['result', 'final'].includes(b.stage) ? b.answer : '',
            queue: open ? [] : b.queue, progress: open ? participation(b) : undefined,
            registered: open && b.queue.some(h => h.id === id) };
    }
    player(id) { return this.b.players.find(p => p.id === id); }
    restart() {
        this.b = { ...empty(this.b.rules), players: this.b.players.filter(p => p.online).map(p => ({ ...p, score: 0, stats: undefined })) };
        this.cards = [];
        this.used.clear();
        this.feedback.clear();
    }
    next() {
        const b = this.b;
        if (!['lobby', 'result'].includes(b.stage))
            return;
        if (b.round >= this.cards.length) {
            this.end();
            return;
        }
        const card = this.cards[b.round];
        if (b.round === this.resetAt)
            this.pool.forEach(c => this.seen.delete(c.q));
        this.seen.add(card.q);
        this.b = { ...empty(b.rules), round: b.round + 1, players: b.players, stage: 'read', turn: (0, exports.random)(), question: card.q, answer: card.a, category: card.category };
        this.group = 0;
        this.tail = [];
    }
    end() { this.updatePositions(); this.b.stage = 'final'; this.b.deadline = 0; this.b.active = ''; this.b.gate = ''; }
    open(now) {
        const b = this.b;
        if (b.stage !== 'read' && b.stage !== 'tie')
            return;
        if (b.stage === 'tie') {
            this.group++;
            this.tail = b.queue.filter(h => !b.tied.includes(h.id));
            b.queue = [];
            b.turn = (0, exports.random)();
        }
        b.stage = 'open';
        b.gate = (0, exports.random)();
        b.started = now;
        b.deadline = now + exports.defaults.buzzSeconds * 1000;
        b.note = '';
    }
    hit(id, turn, gate, now, credit = 0) {
        const b = this.b, p = this.player(id);
        if (b.paused !== undefined || !p?.online || turn !== b.turn || b.early.includes(id) || b.done.includes(id) || b.queue.some(h => h.id === id))
            return false;
        if ((b.stage === 'read' || (b.stage === 'open' && !b.tied.length)) && gate === '') {
            this.stats(p).early++;
            b.early.push(id);
            p.score -= b.rules.penalty;
            return true;
        }
        if (b.stage !== 'open' || !b.gate || gate !== b.gate || now < b.started || now >= b.deadline || (b.tied.length && !b.tied.includes(id)))
            return false;
        now -= credit;
        this.stats(p).count++;
        this.stats(p).sum += Math.max(0, now - b.started);
        b.queue.push({ id, ms: Math.max(0, now - b.started), group: this.group });b.queue.sort((a,c)=>a.ms-c.ms);
        return true;
    }
    tick(now) {
        const b = this.b;
        if (b.paused !== undefined)
            return false;
        if (b.stage === 'open') {
            if(now < b.started)return false;
            const { count, total } = participation(b);
            if (now < b.deadline && count < total)
                return false;
            b.queue.push(...this.tail);
            this.tail = [];
            b.tied = [];
            b.gate = '';
            this.assign(now, total ? 'Tiempo agotado' : 'Sin jugadores habilitados');
            return true;
        }
        if (b.stage === 'judge' && now >= b.deadline) {
            if(b.answerLeft!==undefined){
                b.deadline+=b.answerLeft;
                delete b.answerLeft;
                if(now<b.deadline)return true;
            }
            this.pass(now);
            return true;
        }
        return false;
    }
    assign(now, reason) {
        const b = this.b;
        b.help = undefined;
        delete b.answerLeft;
        b.active = '';
        b.deadline = 0;
        b.tied = [];
        const available = b.queue.filter(h => !b.done.includes(h.id) && this.player(h.id)?.online && !this.player(h.id).out && !this.player(h.id).bench);
        if (!available.length) {
            this.finish(reason);
            return;
        }
        const first = available[0];
        const same = available.filter(h => h.group === first.group && h.ms - first.ms <= b.rules.tie);
        if (same.length > 1 && b.rules.tie > 0) {
            b.stage = 'tie';
            b.tied = same.map(h => h.id);
        }
        else {
            b.stage = 'judge';
            b.active = first.id;
            b.deadline = now + b.rules.seconds * 1000;
        }
    }
    pass(now) {
        if(this.b.answerLeft!==undefined)return;
        if (this.b.stage !== 'judge')
            return;
        if (this.b.paused !== undefined)
            return;
        const p = this.player(this.b.active);
        if (p)
            this.stats(p).miss++;
        this.b.done.push(this.b.active);
        this.assign(now, 'Sin aciertos');
    }
    correct(now) {
        const b = this.b, p = this.player(b.active);
        if (!p || b.stage !== 'judge' || this.tick(now) || b.answerLeft!==undefined)
            return;
        if (b.paused !== undefined)
            return;
        this.stats(p).hits++;
        b.points = b.help ? 1 : 2; p.score += b.points;
        b.winner = p.id;
        this.finish('¡Respuesta correcta!');
    }
    finish(note = 'Pregunta omitida') {
        const b = this.b;
        if (b.stage === 'result' || b.stage === 'final') return;
        for (const player of b.players) {
            const stats = this.stats(player);
            stats.streak = b.winner === player.id ? (stats.streak || 0) + 1 : 0;
        }
        b.stage = 'result';
        this.updatePositions();
        b.gate = '';
        b.note = note;
        b.deadline = 0;
        b.active = '';
        b.tied = [];
    }
}
exports.Game = Game;
// A red button accepts a false start. Only an authorized open turn is green.
function buzzerState(b, id, sent, now) {
    if (b.paused !== undefined || !b.players.some(p => p.id === id && p.online && !p.out && !p.bench) || b.early.includes(id) || b.done.includes(id)
        || b.registered || sent === b.turn || b.queue.some(h => h.id === id) || (b.tied.length && !b.tied.includes(id)))
        return 'blocked';
    if (b.stage === 'read')
        return 'waiting';
    if (b.stage === 'open' && b.gate && now >= b.started && now < b.deadline)
        return 'ready';
    return 'blocked';
}

const extra=[
['Anime','¿Cómo se llama el cómic japonés?','Manga','Manhwa','Cómic franco-belga','Webtoon'],
['Anime','¿Qué país es la cuna del anime?','Japón','Corea del Sur','China','India'],
['Anime','¿Qué es un seiyū?','Actor de voz','Guionista','Dibujante','Productor'],
['Anime','¿Qué término designa la canción de apertura de un anime?','Opening','Ending','OVA','Omake'],
['Anime','¿Qué estudio produjo El viaje de Chihiro?','Studio Ghibli','Madhouse','Bones','Trigger'],
['Anime','¿Qué significa el género mecha?','Robots y máquinas','Deportes','Cocina','Misterio'],
['Anime','¿Qué significa isekai en español?','Otro mundo','Vida cotidiana','Futuro','Héroe'],
['Anime','¿Qué director creó la película Your Name?','Makoto Shinkai','Mamoru Hosoda','Satoshi Kon','Isao Takahata'],
['Anime','¿Qué es un episodio de relleno en una adaptación?','Contenido añadido a la historia original','El capítulo final','Un avance','Un doblaje'],
['Anime','¿Qué término japonés describe la animación de movimiento muy elaborado?','Sakuga','Shōjo','Josei','Omake'],
['Fútbol','¿Cuántos jugadores tiene cada equipo en cancha al comenzar un partido reglamentario completo?','11','9','10','12'],
['Fútbol','¿Cuántos minutos dura el tiempo reglamentario de un partido adulto sin añadidos?','90','60','80','100'],
['Fútbol','¿Qué tarjeta indica expulsión?','Roja','Verde','Amarilla','Azul'],
['Fútbol','¿A cuántos metros del arco está el punto penal?','11','10','12','9'],
['Fútbol','¿Qué país ganó el Mundial masculino de 2022?','Argentina','Francia','Brasil','Alemania'],
['Fútbol','¿Qué selección ganó el primer Mundial masculino en 1930?','Uruguay','Brasil','Argentina','Italia'],
['Fútbol','¿Qué jugador peruano es apodado el Depredador?','Paolo Guerrero','Claudio Pizarro','Jefferson Farfán','Teófilo Cubillas'],
['Fútbol','¿Qué selección ganó la Eurocopa masculina de 2016?','Portugal','España','Italia','Alemania'],
['Fútbol','¿Qué club ganó la primera Copa Libertadores en 1960?','Peñarol','Boca Juniors','Santos','Olimpia'],
['Fútbol','¿Quién marcó el gol de la final del Mundial masculino de 2010?','Andrés Iniesta','David Villa','Xavi','Fernando Torres'],
['Internet','¿Qué significa el emoji de un corazón en muchas redes sociales?','Me gusta','Bloquear','Silenciar','Descargar'],
['Internet','¿Qué símbolo se usa para iniciar un hashtag?','#','@','&','%'],
['Internet','¿Qué es un meme de internet?','Una idea que se comparte y transforma','Un antivirus','Una conexión','Un dominio'],
['Internet','¿Cómo se llama una emisión de video en directo?','Streaming en vivo','Pódcast grabado','Blog','Foro'],
['Internet','¿Qué significan las siglas DM en redes sociales?','Mensaje directo','Dato móvil','Descarga manual','Dominio mayor'],
['Internet','¿Qué formato de imagen animada tiene tres letras y comienza por G?','GIF','PNG','JPG','SVG'],
['Internet','¿En qué año se publicó el primer video de YouTube?','2005','2003','2007','2009'],
['Internet','¿Cómo se tituló el primer video de YouTube?','Me at the zoo','Hello world','My first video','Welcome'],
['Internet','¿Qué significa AMA en una entrevista abierta en Reddit?','Ask Me Anything','All My Answers','A Media App','Another Music Album'],
['Internet','¿Qué término describe una broma que redirige a un videoclip de Rick Astley?','Rickroll','Clickwrap','Baitcast','Doomscrolling']
].map(([category,q,a,...wrong],i)=>({category,q,a,wrong,hint:'Empieza por '+a[0]+' y tiene '+a.length+' caracteres.',level:Math.floor(i%10/4)}))
const visuals=[
['🇵🇪','Perú'],['🇯🇵','Japón'],['🇧🇷','Brasil'],['🇨🇦','Canadá'],['🇺🇾','Uruguay'],['🇰🇷','Corea del Sur'],['🇬🇷','Grecia'],['🇿🇦','Sudáfrica'],['🇳🇵','Nepal'],['🇧🇹','Bután'],
['♞','Caballo'],['♜','Torre'],['♝','Alfil'],['♛','Reina'],['♚','Rey'],['♟','Peón'],
['⚡ PULSO','Pulso'],['♻','Reciclaje'],['☮','Paz'],['☢','Radiactividad'],['☣','Riesgo biológico']]
visuals.forEach(([image,a],i)=>{
 const group=i<10?0:i<16?1:2;
 const wrong=visuals.filter((v,k)=>k!==i&&(k<10?0:k<16?1:2)===group).slice(0,3).map(v=>v[1])
 extra.push({category:'Visuales',image:i===16?'logo':image,q:['¿A qué país pertenece esta bandera?','¿Qué pieza de ajedrez muestra esta silueta?','¿Qué representa este símbolo?'][group],a,wrong,hint:'Tiene '+a.length+' letras.',level:i%3})
})
const modes={classic:'Clásico',life:'Muerte súbita',team:'Equipos',clock:'Contrarreloj',bet:'Apuesta',cut:'Eliminación'}
const descriptions={classic:'Gana quien sume más puntos.',life:'Tres vidas. Un error o una salida en falso cuesta una vida. Gana el último en pie.',team:'Dos equipos equilibrados por orden de entrada. Se suman los puntos de sus integrantes.',clock:'Consigue más puntos antes de que acabe el tiempo o se agoten las rondas.',bet:'Arriesga hasta 3 de tus puntos antes de cada pregunta. Si aciertas sumas la apuesta. Si no, la pierdes.',cut:'Cada cinco rondas sale quien tenga menos puntos. Si hay empate, sale quien tenga menos aciertos o peor tiempo medio.'}
const avatars=['🦊','🐼','🐸','🐯','🐙','🦁','🐱','🦉','🐨','🐧','🐵','🦄']
const colors=['#ffd452','#71e8bd','#ff8eaf','#91c5ff','#d7a6ff','#ffa776']
const levels=['Fácil','Media','Difícil']
function matches(card,r){return (!r.cats?.length||r.cats.includes(card.category))&&(r.level==null||r.level<0||r.level===card.level)}
const badges2=[
 ['Olas','M5 22 Q15 9 25 22 T45 22 T65 22 M5 36 Q15 23 25 36 T45 36 T65 36 M5 50 Q15 37 25 50 T45 50 T65 50'],
 ['Montaña','M5 53 L27 13 L40 34 L48 23 L65 53 Z M19 29 L27 33 L34 26'],
 ['Cometa','M15 27 L35 5 L55 27 L35 49 Z M35 5 V49 Q48 54 35 65 M15 27 H55'],
 ['Ancla','M35 20 V59 M21 30 H49 M9 40 Q35 77 61 40 M9 40 V51 M61 40 V51 M27 13 A8 8 0 1 0 43 13 A8 8 0 1 0 27 13']
]
badges2.forEach(([a],i)=>extra.push({category:'Visuales',q:'¿Qué representa este logotipo?',a,wrong:badges2.map(x=>x[0]).filter(x=>x!==a),image:'badge'+i,level:0,hint:'Empieza por '+a[0]}))

const bank=require("./questions.json")
// El módulo de juego y la interfaz comparten el mismo array de preguntas.
bank.push(...extra)
function expandCatalog(){
 // Cada fila contiene una referencia y datos independientes. Las opciones
 // proceden de la misma columna. El orden final se mezcla al usar el comodín.
 function group(category,templates,data){
  const rows=data.trim().split('\n').map(line=>line.trim().split('|'))
  templates.forEach((pattern,index)=>{
   if(!pattern)return
   // Un patrón simple sigue el orden fácil, media y difícil. Los patrones
   // explícitos permiten invertir la pregunta o saltar una columna vacía.
   const [level,text,col=index+1,required]=Array.isArray(pattern)?pattern:[index,pattern]
   const choices=[...new Set(rows.map(row=>row[col]).filter(Boolean))]
   rows.forEach((row,i)=>{
    const a=row[col]
    if(!a||(required!=null&&!row[required]))return
    const q=text.replace(/#(inicial|\d?)/g,(_,n)=>n==='inicial'?a[0]:row[+n])
    const alternatives=choices.filter(v=>v!==a&&!q.includes('«'+v+'»'))
    const similar=text.includes('#inicial')?alternatives.filter(v=>v[0]===a[0]):[]
    const others=similar.length>=3?similar:alternatives
    const wrong=[0,1,2].map(j=>others[(i*7+j)%others.length])
    const clue=row.slice(1).find((v,k)=>v&&v!==a&&!q.includes(v)&&!v.includes(a)&&!a.includes(v)&&templates[k])
    const hint=clue&&isNaN(+clue)&&isNaN(+a)?'Otro dato relacionado: '+clue+'.':
      /^\d+$/.test(a)?'Está entre '+Math.max(0,+a-2-i%6)+' y '+(+a+7-i%6)+'.':
      'Empieza por '+a[0]+' y tiene '+Array.from(a.replace(/ /g,'')).length+' caracteres sin espacios.'
    bank.push({category,level,q,a,wrong,hint})
   })
  })
 }
 const football=(t,d)=>group('Fútbol',t,d)
 football(['¿Qué selección ganó el Mundial masculino de #?','¿Qué selección fue subcampeona del Mundial masculino de #?','¿Quién dirigió a la selección campeona del Mundial masculino de #?'],`
1930||Argentina|Alberto Suppici
1934|Italia|Checoslovaquia|Vittorio Pozzo
1938|Italia|Hungría|Vittorio Pozzo
1950|Uruguay|Brasil|Juan López Fontana
1954|Alemania Federal|Hungría|Sepp Herberger
1958|Brasil|Suecia|Vicente Feola
1962|Brasil|Checoslovaquia|Aymoré Moreira
1966|Inglaterra|Alemania Federal|Alf Ramsey
1970|Brasil|Italia|Mário Zagallo
1974|Alemania Federal|Países Bajos|Helmut Schön
1978|Argentina|Países Bajos|César Luis Menotti
1982|Italia|Alemania Federal|Enzo Bearzot
1986|Argentina|Alemania Federal|Carlos Bilardo
1990|Alemania Federal|Argentina|Franz Beckenbauer
1994|Brasil|Italia|Carlos Alberto Parreira
1998|Francia|Brasil|Aimé Jacquet
2002|Brasil|Alemania|Luiz Felipe Scolari
2006|Italia|Francia|Marcello Lippi
2010|España|Países Bajos|Vicente del Bosque
2014|Alemania|Argentina|Joachim Löw
2018|Francia|Croacia|Didier Deschamps
2022||Francia|Lionel Scaloni`)
 football(['¿Qué país representó # en el fútbol internacional absoluto?','¿Con qué club debutó # en la máxima categoría de la liga de su país natal?','¿En qué ciudad nació el futbolista #?'],`
Lionel Messi|Argentina||Rosario
Cristiano Ronaldo|Portugal|Sporting de Portugal|Funchal
Diego Maradona|Argentina|Argentinos Juniors|Lanús
Pelé|Brasil||Três Corações
Neymar|Brasil|Santos|Mogi das Cruzes
Luis Suárez (nacido en 1987)|Uruguay|Nacional|Salto
Edinson Cavani|Uruguay|Danubio|Salto
Zinedine Zidane|Francia|Cannes|Marsella
Kylian Mbappé|Francia|Mónaco|París
Thierry Henry|Francia|Mónaco|Les Ulis
Ronaldinho|Brasil|Grêmio|Porto Alegre
Ronaldo Nazário|Brasil|Cruzeiro|Río de Janeiro
Kaká|Brasil|São Paulo|Brasilia
Luka Modrić|Croacia|Dinamo Zagreb|Zadar
Paolo Guerrero|Perú||Lima
Claudio Pizarro|Perú|Deportivo Pesquero|Callao
Jefferson Farfán|Perú|Alianza Lima|Lima
Teófilo Cubillas|Perú|Alianza Lima|Lima
Roberto Baggio|Italia|Fiorentina|Caldogno
Gianluigi Buffon|Italia|Parma|Carrara
Francesco Totti|Italia|Roma|Roma
Andrés Iniesta|España|Barcelona|Fuentealbilla
Xavi Hernández|España|Barcelona|Terrassa
Iker Casillas|España|Real Madrid|Móstoles
Sergio Ramos|España|Sevilla|Camas
Fernando Torres|España|Atlético de Madrid|Fuenlabrada
David Beckham|Inglaterra|Manchester United|Londres
Wayne Rooney|Inglaterra|Everton|Liverpool
Steven Gerrard|Inglaterra|Liverpool|Whiston
Erling Haaland|Noruega||Leeds
Johan Cruyff|Países Bajos|Ajax|Ámsterdam
Marco van Basten|Países Bajos|Ajax|Utrecht
Robert Lewandowski|Polonia|Lech Poznań|Varsovia
Mohamed Salah|Egipto|Al Mokawloon|Nagrig
Didier Drogba|Costa de Marfil||Abiyán
Samuel Eto’o|Camerún||Duala`)
 football(['¿De qué país es el club de fútbol #?','¿En qué ciudad tiene su sede el club #?','¿En qué año se fundó el club #?'],`
Boca Juniors|Argentina|Buenos Aires|1905
River Plate|Argentina|Buenos Aires|1901
Newell’s Old Boys|Argentina|Rosario|1903
Estudiantes de La Plata|Argentina||1905
Alianza Lima|Perú||1901
Universitario de Deportes|Perú|Lima|1924
Sporting Cristal|Perú|Lima|1955
Melgar|Perú|Arequipa|1915
Cienciano|Perú|Cusco|1901
Flamengo|Brasil|Río de Janeiro|1895
Palmeiras|Brasil|São Paulo|1914
Corinthians|Brasil|São Paulo|1910
Grêmio|Brasil|Porto Alegre|1903
Cruzeiro|Brasil|Belo Horizonte|1921
Colo-Colo|Chile|Santiago|1925
Atlético Nacional|Colombia|Medellín|1947
Millonarios|Colombia|Bogotá|1946
Olimpia de Paraguay||Asunción|1902
Emelec|Ecuador|Guayaquil|1929
Pumas UNAM|México|Ciudad de México|1954
Juventus|Italia|Turín|1897
Inter de Milán|Italia||1908
Lazio|Italia|Roma|1900
Fiorentina|Italia|Florencia|1926
Ajax|Países Bajos|Ámsterdam|1900
Feyenoord|Países Bajos|Róterdam|1908
Benfica|Portugal|Lisboa|1904
Sporting de Portugal||Lisboa|1906
Celtic|Escocia|Glasgow|1887
Arsenal FC|Inglaterra|Londres|1886
Chelsea FC|Inglaterra|Londres|1905
Everton FC|Inglaterra|Liverpool|1878
Aston Villa|Inglaterra|Birmingham|1874
Real Betis|España|Sevilla|1907
Real Sociedad|España|San Sebastián|1909
Athletic Club|España|Bilbao|1898
Villarreal CF|España||1923
Bayern de Múnich|Alemania||1900
Borussia Dortmund|Alemania||1909
Paris Saint-Germain|Francia||1970
Olympique de Lyon|Francia||1950
Galatasaray|Turquía|Estambul|1905`)
 football(['¿Quién ganó la final de la Champions masculina de #?','¿Qué equipo perdió la final de la Champions masculina de #?','¿Qué ciudad recibió la final de la Champions masculina de #?'],`
1999|Manchester United|Bayern de Múnich|Barcelona
2003|AC Milan|Juventus|Mánchester
2004|Porto|Mónaco|Gelsenkirchen
2005|Liverpool|AC Milan|Estambul
2006|Barcelona|Arsenal|París (Saint-Denis)
2007|AC Milan|Liverpool|Atenas
2008|Manchester United|Chelsea|Moscú
2009|Barcelona|Manchester United|Roma
2010|Inter de Milán|Bayern de Múnich|Madrid
2011|Barcelona|Manchester United|Londres
2012|Chelsea|Bayern de Múnich|Múnich
2013|Bayern de Múnich|Borussia Dortmund|Londres
2014|Real Madrid|Atlético de Madrid|Lisboa
2015|Barcelona|Juventus|Berlín
2016|Real Madrid|Atlético de Madrid|Milán
2017|Real Madrid|Juventus|Cardiff
2018|Real Madrid|Liverpool|Kiev
2019|Liverpool|Tottenham|Madrid
2020|Bayern de Múnich|Paris Saint-Germain|Lisboa
2021|Chelsea|Manchester City|Oporto
2022|Real Madrid|Liverpool|París (Saint-Denis)
2023|Manchester City|Inter de Milán|Estambul
2024|Real Madrid|Borussia Dortmund|Londres`)
 // País, continente, capital y moneda. Los nombres en español son los de uso habitual.
 const world=`Argentina|América|Buenos Aires|Peso argentino|ar
Bolivia|América|Sucre|Boliviano|bo
Brasil|América|Brasilia|Real|br
Canadá|América|Ottawa|Dólar canadiense|ca
Chile|América|Santiago|Peso chileno|cl
Colombia|América|Bogotá|Peso colombiano|co
Costa Rica|América|San José|Colón costarricense|cr
Cuba|América|La Habana|Peso cubano|cu
Ecuador|América|Quito|Dólar estadounidense|ec
Guatemala|América|Ciudad de Guatemala|Quetzal|gt
Honduras|América|Tegucigalpa|Lempira|hn
Jamaica|América|Kingston|Dólar jamaicano|jm
México|América|Ciudad de México|Peso mexicano|mx
Nicaragua|América|Managua|Córdoba|ni
Paraguay|América|Asunción|Guaraní|py
Perú|América|Lima|Sol|pe
Uruguay|América|Montevideo|Peso uruguayo|uy
Venezuela|América|Caracas|Bolívar|ve
Estados Unidos|América|Washington D. C.|Dólar estadounidense|us
Haití|América|Puerto Príncipe|Gourde|ht
Surinam|América|Paramaribo|Dólar surinamés|sr
Guyana|América|Georgetown|Dólar guyanés|gy
Belice|América|Belmopán|Dólar beliceño|bz
República Dominicana|América|Santo Domingo|Peso dominicano|do
Alemania|Europa|Berlín|Euro|de
Austria|Europa|Viena|Euro|at
Bélgica|Europa|Bruselas|Euro|be
España|Europa|Madrid|Euro|es
Francia|Europa|París|Euro|fr
Italia|Europa|Roma|Euro|it
Portugal|Europa|Lisboa|Euro|pt
Irlanda|Europa|Dublín|Euro|ie
Islandia|Europa|Reikiavik|Corona islandesa|is
Reino Unido|Europa|Londres|Libra esterlina|uk
Noruega|Europa|Oslo|Corona noruega|no
Suecia|Europa|Estocolmo|Corona sueca|se
Dinamarca|Europa|Copenhague|Corona danesa|dk
Finlandia|Europa|Helsinki|Euro|fi
Grecia|Europa|Atenas|Euro|gr
Polonia|Europa|Varsovia|Zloty|pl
Hungría|Europa|Budapest|Florín húngaro|hu
Rumanía|Europa|Bucarest|Leu rumano|ro
Eslovaquia|Europa|Bratislava|Euro|sk
Eslovenia|Europa|Liubliana|Euro|si
Croacia|Europa|Zagreb|Euro|hr
Serbia|Europa|Belgrado|Dinar serbio|rs
Albania|Europa|Tirana|Lek|al
Estonia|Europa|Tallin|Euro|ee
Letonia|Europa|Riga|Euro|lv
Lituania|Europa|Vilna|Euro|lt
Ucrania|Europa|Kiev|Grivna|ua
Chequia|Europa|Praga|Corona checa|cz
Malta|Europa|La Valeta|Euro|mt
Australia|Oceanía|Canberra|Dólar australiano|au
Nueva Zelanda|Oceanía|Wellington|Dólar neozelandés|nz
Fiyi|Oceanía|Suva|Dólar fiyiano|fj
Samoa|Oceanía|Apia|Tala|ws
Tonga|Oceanía|Nukualofa|Paanga|to
Papúa Nueva Guinea|Oceanía|Puerto Moresby|Kina|pg
Vanuatu|Oceanía|Port Vila|Vatu|vu
Japón|Asia|Tokio|Yen|jp
China|Asia|Pekín|Yuan|cn
India|Asia|Nueva Delhi|Rupia india|in
Corea del Sur|Asia|Seúl|Won surcoreano|kr
Corea del Norte|Asia|Pionyang|Won norcoreano|kp
Tailandia|Asia|Bangkok|Baht|th
Vietnam|Asia|Hanói|Dong|vn
Filipinas|Asia|Manila|Peso filipino|ph
Camboya|Asia|Nom Pen|Riel|kh
Laos|Asia|Vientián|Kip|la
Nepal|Asia|Katmandú|Rupia nepalesa|np
Bután|Asia|Timbu|Ngultrum|bt
Mongolia|Asia|Ulán Bator|Tugrik|mn
Pakistán|Asia|Islamabad|Rupia pakistaní|pk
Bangladés|Asia|Daca|Taka|bd
Irak|Asia|Bagdad|Dinar iraquí|iq
Irán|Asia|Teherán|Rial iraní|ir
Arabia Saudita|Asia|Riad|Riyal saudí|sa
Emiratos Árabes Unidos|Asia|Abu Dabi|Dírham emiratí|ae
Catar|Asia|Doha|Riyal catarí|qa
Omán|Asia|Mascate|Rial omaní|om
Líbano|Asia|Beirut|Libra libanesa|lb
Jordania|Asia|Amán|Dinar jordano|jo
Uzbekistán|Asia|Taskent|Som uzbeko|uz
Kirguistán|Asia|Biskek|Som kirguís|kg
Maldivas|Asia|Malé|Rufiyaa|mv
Marruecos|África|Rabat|Dírham marroquí|ma
Argelia|África|Argel|Dinar argelino|dz
Túnez|África|Túnez|Dinar tunecino|tn
Libia|África|Trípoli|Dinar libio|ly
Etiopía|África|Adís Abeba|Birr|et
Kenia|África|Nairobi|Chelín keniano|ke
Nigeria|África|Abuya|Naira|ng
Ghana|África|Acra|Cedi|gh
Senegal|África|Dakar|Franco CFA de África Occidental|sn
Angola|África|Luanda|Kwanza|ao
Mozambique|África|Maputo|Metical|mz
Madagascar|África|Antananarivo|Ariary|mg
Uganda|África|Kampala|Chelín ugandés|ug
Ruanda|África|Kigali|Franco ruandés|rw
Zambia|África|Lusaka|Kwacha zambiano|zm
Botsuana|África|Gaborone|Pula|bw
Namibia|África|Windhoek|Dólar namibio|na
Camerún|África|Yaundé|Franco CFA de África Central|cm
Sudán del Sur|África|Yuba|Libra sursudanesa|ss
Tanzania|África|Dodoma|Chelín tanzano|tz`
 const countries=world.split('\n').map(row=>row.split('|'))
 group('Geografía',['¿En qué continente se encuentra la capital de #?','¿Qué ciudad es la capital de #?',null],world)
 group('Internet',[null, [1,'¿A qué país corresponde el dominio .#?'],[2,'¿Qué capital corresponde al país del dominio .#?']],countries.slice(0,40).map(([name,,capital,,code])=>[code,'',name,capital].join('|')).join('\n'))
 group('Cultura general',[null,[1,'¿Qué moneda se utiliza oficialmente en #?']],countries.filter(r=>r[3]!=='Euro').slice(0,40).map(r=>[r[0],'',r[3]].join('|')).join('\n'))
 group("Anime",["¿Qué personaje o dúo de «#» tiene la inicial #inicial?", "¿Qué estudio animó el inicio de «#» en televisión?", "¿En qué año comenzó a emitirse «#» en Japón?"],`Attack on Titan|Eren Jaeger|Wit Studio|2013
Death Note|Light Yagami|Madhouse|2006
Fullmetal Alchemist: Brotherhood|Edward Elric|Bones|2009
One-Punch Man|Saitama|Madhouse|2015
Demon Slayer: Kimetsu no Yaiba|Tanjiro Kamado|ufotable|2019
My Hero Academia|Izuku Midoriya|Bones|2016
Sword Art Online|Kirito|A-1 Pictures|2012
Hunter × Hunter (segunda serie de TV)|Gon Freecss|Madhouse|2011
Naruto|Sasuke Uchiha|Studio Pierrot|2002
Jujutsu Kaisen|Yuji Itadori|MAPPA|2020
Tokyo Ghoul|Ken Kaneki|Studio Pierrot|2014
Steins;Gate|Rintaro Okabe|White Fox|2011
One Piece|Monkey D. Luffy|Toei Animation|1999
No Game, No Life|Shiro y Sora|Madhouse|2014
Re:ZERO -Starting Life in Another World-|Subaru Natsuki|White Fox|2016
Code Geass: Lelouch of the Rebellion|Lelouch Lamperouge|Sunrise|2006
Your Lie in April|Kosei Arima|A-1 Pictures|2014
Toradora!|Taiga Aisaka|J.C.Staff|2008
Mob Psycho 100|Shigeo Kageyama|Bones|2016
Noragami|Yato|Bones|2014
Erased|Satoru Fujinuma|A-1 Pictures|2016
Akame ga Kill!|Tatsumi y Esdeath|White Fox|2014
Bleach|Ichigo Kurosaki|Studio Pierrot|2004
Assassination Classroom|Koro-sensei|Lerche|2015
The Seven Deadly Sins|Meliodas|A-1 Pictures|2014
Angel Beats!|Yuzuru Otonashi|P.A. Works|2010
Haikyu!!|Shoyo Hinata|Production I.G|2014
KonoSuba: God's Blessing on This Wonderful World!|Kazuma y Aqua|Studio Deen|2016
The Promised Neverland|Emma y Norman|CloverWorks|2019
The Future Diary|Yuno Gasai|asread.|2011
Cowboy Bebop|Spike Spiegel|Sunrise|1998
Blue Exorcist|Rin Okumura|A-1 Pictures|2011
Parasyte: The Maxim|Shinichi Izumi|Madhouse|2014
Chainsaw Man|Denji y Power|MAPPA|2022
Violet Evergarden|Gilbert Bougainvillea|Kyoto Animation|2018
Rascal Does Not Dream of Bunny Girl Senpai|Sakuta Azusagawa|CloverWorks|2018
Dr. Stone|Senku Ishigami|TMS Entertainment|2019
Kaguya-sama: Love is War|Miyuki Shirogane|A-1 Pictures|2019
Black Clover|Asta y Yuno|Studio Pierrot|2017
Death Parade|Decim|Madhouse|2015
JoJo’s Bizarre Adventure (primera serie de TV)|Jonathan Joestar|David Production|2012
Vinland Saga|Thorfinn|Wit Studio|2019
Kill la Kill|Ryuko Matoi|Trigger|2013
Another|Mei Misaki|P.A. Works|2012
Gurren Lagann|Simon y Kamina|Gainax|2007
Soul Eater|Maka Albarn|Bones|2008
The Rising of the Shield Hero|Naofumi Iwatani|Kinema Citrus|2019
Charlotte|Yu Otosaka|P.A. Works|2015
Overlord|Ainz Ooal Gown|Madhouse|2015
Psycho-Pass|Akane Tsunemori|Production I.G|2012
Food Wars! Shokugeki no Soma|Soma Yukihira|J.C.Staff|2015
Anohana: The Flower We Saw That Day|Menma y Jintan|A-1 Pictures|2011
Horimiya|Kyoko Hori|CloverWorks|2021
That Time I Got Reincarnated as a Slime|Rimuru Tempest|8bit|2018
Is It Wrong to Try to Pick Up Girls in a Dungeon?|Bell Cranel|J.C.Staff|2015
The Devil is a Part-Timer!|Sadao Maou|White Fox|2013
Kakegurui|Yumeko Jabami|MAPPA|2017
Mushoku Tensei: Jobless Reincarnation|Rudeus Greyrat|Studio Bind|2021
Elfen Lied|Lucy y Kouta|Arms|2004
High School of the Dead|Takashi Komuro|Madhouse|2010
Fate/Zero|Kiritsugu Emiya|ufotable|2011
My Teen Romantic Comedy SNAFU|Hachiman Hikigaya|Brain's Base|2013
Made in Abyss|Riko y Reg|Kinema Citrus|2017
Bungo Stray Dogs|Atsushi Nakajima|Bones|2016
Fire Force|Shinra Kusakabe|David Production|2019
High School DxD|Issei Hyodo|TNK|2012
Frieren: Beyond Journey's End|Fern y Stark|Madhouse|2023
Clannad|Tomoya Okazaki|Kyoto Animation|2007
Bakemonogatari|Koyomi Araragi|Shaft|2009
Classroom of the Elite|Kiyotaka Ayanokoji|Lerche|2017
Durarara!!|Celty Sturluson|Brain's Base|2010
Hyouka|Houtarou Oreki|Kyoto Animation|2012
Love, Chunibyo & Other Delusions!|Rikka Takanashi|Kyoto Animation|2012
Seraph of the End: Vampire Reign|Yuichiro Hyakuya|Wit Studio|2015
Puella Magi Madoka Magica|Homura Akemi|Shaft|2011
Tokyo Revengers|Takemichi Hanagaki|LIDENFILMS|2021
My Dress-Up Darling|Marin Kitagawa|CloverWorks|2022
Monster|Kenzo Tenma|Madhouse|2004
Samurai Champloo|Mugen y Jin|Manglobe|2004
Maid Sama!|Misaki Ayuzawa|J.C.Staff|2010
Miss Kobayashi's Dragon Maid|Tohru y Kanna|Kyoto Animation|2017
Dragon Ball Z|Goku y Vegeta|Toei Animation|1989
The Pet Girl of Sakurasou|Sorata Kanda|J.C.Staff|2012
Kuroko's Basketball|Taiga Kagami|Production I.G|2012
Deadman Wonderland|Ganta Igarashi|Manglobe|2011
Terror in Resonance|Nine y Twelve|MAPPA|2014
Black Butler|Ciel Phantomhive|A-1 Pictures|2008
Guilty Crown|Shu Ouma|Production I.G|2011
Nisekoi: False Love|Raku Ichijo|Shaft|2014
Beyond the Boundary|Mirai Kuriyama|Kyoto Animation|2013
Goblin Slayer|la Sacerdotisa y el Asesino de Goblins|White Fox|2018
Ouran High School Host Club|Haruhi Fujioka|Bones|2006
Solo Leveling|Sung Jinwoo|A-1 Pictures|2024
Log Horizon|Shiroe y Akatsuki|Satelight|2013
My Little Monster|Shizuku Mizutani|Brain's Base|2012
Gintama|Gintoki Sakata|Sunrise|2006
The Irregular at Magic High School|Tatsuya Shiba|Madhouse|2014
ReLIFE|Arata Kaizaki|TMS Entertainment|2016`)
 group("Geografía",[[2, "¿Qué país tiene el código internacional de tres letras # (ISO 3166)?"]],`HUN|Hungría
ROU|Rumanía
SVK|Eslovaquia
SVN|Eslovenia
HRV|Croacia
SRB|Serbia
ALB|Albania
EST|Estonia
LVA|Letonia
LTU|Lituania
UKR|Ucrania
CZE|Chequia
MLT|Malta
AUS|Australia
NZL|Nueva Zelanda
FJI|Fiyi
WSM|Samoa
TON|Tonga
PNG|Papúa Nueva Guinea
VUT|Vanuatu
JPN|Japón
CHN|China
IND|India
KOR|Corea del Sur
PRK|Corea del Norte
THA|Tailandia
VNM|Vietnam
PHL|Filipinas
KHM|Camboya
LAO|Laos
NPL|Nepal
BTN|Bután
MNG|Mongolia
PAK|Pakistán
BGD|Bangladés
IRQ|Irak
IRN|Irán
SAU|Arabia Saudita
ARE|Emiratos Árabes Unidos
QAT|Catar
OMN|Omán`)
 group("Ciencia",["¿Qué elemento químico se representa con el símbolo #?", [1, "¿A qué elemento corresponde el símbolo químico #?"], [2, "¿Cuántos protones tiene un átomo de #4?"], null],`H|Hidrógeno||1|hidrógeno
He|Helio||2|helio
Li|Litio||3|litio
Be||Berilio|4|berilio
B||Boro|5|boro
C|Carbono||6|carbono
N|Nitrógeno||7|nitrógeno
O|Oxígeno||8|oxígeno
F|Flúor||9|flúor
Ne||Neón|10|neón
Na|Sodio||11|sodio
Mg|Magnesio||12|magnesio
Al|Aluminio||13|aluminio
Si|Silicio||14|silicio
P|Fósforo||15|fósforo
S|Azufre||16|azufre
Cl|Cloro||17|cloro
Ar||Argón|18|argón
K|Potasio||19|potasio
Ca|Calcio||20|calcio
Sc||Escandio|21|escandio
Ti||Titanio|22|titanio
V||Vanadio|23|vanadio
Cr||Cromo|24|cromo
Mn||Manganeso|25|manganeso
Fe|Hierro||26|hierro
Co||Cobalto|27|cobalto
Ni|Níquel||28|níquel
Cu|Cobre||29|cobre
Zn|Zinc||30|zinc
Ga||Galio|31|galio
Ge||Germanio|32|germanio
As||Arsénico|33|arsénico
Se||Selenio|34|selenio
Br||Bromo|35|bromo
Kr||Criptón|36|criptón
Rb||Rubidio|37|rubidio
Sr||Estroncio|38|estroncio
Y||Itrio|39|itrio
Zr||Circonio|40|circonio
Nb||Niobio|41|niobio
Mo||Molibdeno|42|molibdeno
Tc||Tecnecio|43|tecnecio
Ru||Rutenio|44|rutenio
Rh||Rodio|45|rodio
Pd||Paladio|46|paladio
Ag|Plata||47|plata
Cd||Cadmio|48|cadmio
In||Indio|49|indio
Sn|Estaño||50|estaño
Sb||Antimonio|51|antimonio
Te||Telurio|52|telurio
I|Yodo||53|yodo
Xe||Xenón|54|xenón
Cs||Cesio|55|cesio
Ba||Bario|56|bario
La||Lantano|57|lantano
Ce||Cerio|58|cerio
Pr||Praseodimio|59|praseodimio
Nd||Neodimio|60|neodimio
Pm||Prometio|61|prometio
Sm||Samario|62|samario
Eu||Europio|63|europio
Gd||Gadolinio|64|gadolinio
Tb||Terbio|65|terbio
Dy||Disprosio|66|disprosio
Ho||Holmio|67|holmio
Er||Erbio|68|erbio
Tm||Tulio|69|tulio
Yb||Iterbio|70|iterbio
Lu||Lutecio|71|lutecio
Hf||Hafnio|72|hafnio
Ta||Tantalio|73|tantalio
W||Wolframio|74|wolframio
Re||Renio|75|renio
Os||Osmio|76|osmio
Ir||Iridio|77|iridio
Pt||Platino|78|platino
Au|Oro||79|oro
Hg|Mercurio||80|mercurio
Tl||Talio|81|talio
Pb|Plomo||82|plomo
Bi||Bismuto|83|bismuto
Po||Polonio|84|polonio
At||Astato|85|astato
Rn||Radón|86|radón
Fr||Francio|87|francio
Ra||Radio|88|radio
Ac||Actinio|89|actinio
Th||Torio|90|torio
Pa||Protactinio|91|protactinio
U|Uranio||92|uranio
Np||Neptunio|93|neptunio
Pu||Plutonio|94|plutonio`)
 group("Deportes",["¿En qué deporte ganó oro olímpico #3 en #?", "¿A qué delegación representó #3 al ganar oro en los Juegos de #?", "Juegos de # · #1. ¿Quién ganó el oro en #4?", null],`2020|Atletismo|Suecia|Armand Duplantis|salto con pértiga (hombres)
2020|Atletismo|Kenia|Peres Jepchirchir|maratón (mujeres)
2020|Atletismo|Kenia|Eliud Kipchoge|maratón (hombres)
2020|Atletismo|Jamaica|Elaine Thompson-Herah|200 m (mujeres)
2020|Atletismo|Italia|Lamont Marcell Jacobs|100 m (hombres)
2020|Atletismo|Grecia|Miltiadis Tentoglou|salto de longitud (hombres)
2020|Atletismo|Estados Unidos|Katie Nageotte|salto con pértiga (mujeres)
2020|Atletismo|Canadá|Andre De Grasse|200 m (hombres)
2020|Atletismo|Alemania|Malaika Mihambo|salto de longitud (mujeres)
2016|Atletismo|Sudáfrica|Wayde van Niekerk|400 m (hombres)
2016|Atletismo|Kenia|Jemima Sumgong|maratón (mujeres)
2016|Atletismo|Jamaica|Usain Bolt|200 m (hombres)
2016|Atletismo|Jamaica|Elaine Thompson|200 m (mujeres)
2016|Atletismo|Grecia|Aikaterini Stefanidi|salto con pértiga (mujeres)
2016|Atletismo|Estados Unidos|Tianna Bartoletta|salto de longitud (mujeres)
2016|Atletismo|Estados Unidos|Jeff Henderson|salto de longitud (hombres)
2016|Atletismo|España|Ruth Beitía|salto de altura (mujeres)
2016|Atletismo|Canadá|Derek Drouin|salto de altura (hombres)
2020|Tenis|Suiza|Belinda Bencic|individual (mujeres)
2020|Tenis|Alemania|Alexander Zverev|individual (hombres)
2016|Tenis|Gran Bretaña|Andy Murray|individual (hombres)
2012|Tenis|Estados Unidos|Serena Williams|individual (mujeres)
2008|Tenis|Rusia|Yelena Dementyeva|individual (mujeres)
2008|Tenis|España|Rafael Nadal|individual (hombres)
2004|Tenis|Bélgica|Justine Henin-Hardenne|individual (mujeres)
2000|Tenis|Rusia|Yevgeny Kafelnikov|individual (hombres)
2000|Tenis|Estados Unidos|Venus Williams|individual (mujeres)
1996|Tenis|Estados Unidos|Lindsay Davenport|individual (mujeres)
1996|Tenis|Estados Unidos|Andre Agassi|individual (hombres)
1992|Tenis|Suiza|Marc Rosset|individual (hombres)
1992|Tenis|Estados Unidos|Jennifer Capriati|individual (mujeres)
2020|Natación|Gran Bretaña|Adam Peaty|100 m pecho (hombres)
2020|Natación|Estados Unidos|Lydia Jacoby|100 m pecho (mujeres)
2020|Natación|Estados Unidos|Caeleb Dressel|50 m libres (hombres)
2020|Natación|China|Zhang Yufei|200 m mariposa (mujeres)
2020|Natación|Australia|Emma McKeon|50 m libres (mujeres)
2016|Natación|Hungría|Katinka Hosszú|100 m espalda (mujeres)
2016|Natación|Estados Unidos|Ryan Murphy|100 m espalda (hombres)
2016|Natación|Estados Unidos|Michael Phelps|200 m mariposa (hombres)
2016|Natación|Estados Unidos|Lilly King|100 m pecho (mujeres)
2016|Natación|Estados Unidos|Anthony Ervin|50 m libres (hombres)
2016|Natación|España|Mireia Belmonte|200 m mariposa (mujeres)
2016|Natación|Dinamarca|Pernille Blume|50 m libres (mujeres)
2016|Natación|Australia|Kyle Chalmers|100 m libres (hombres)
2012|Natación|Sudáfrica|Chad le Clos|200 m mariposa (hombres)
2012|Natación|Sudáfrica|Cameron van der Burgh|100 m pecho (hombres)
2012|Natación|Países Bajos|Ranomi Kromowidjojo|50 m libres (mujeres)
2012|Natación|Francia|Florent Manaudou|50 m libres (hombres)
2012|Natación|Estados Unidos|Nathan Adrian|100 m libres (hombres)
2020|Gimnasia artística|Japón|Daiki Hashimoto|concurso completo individual (hombres)
2020|Gimnasia artística|Estados Unidos|Suni Lee|concurso completo individual (mujeres)
2020|Gimnasia artística|Estados Unidos|Jade Carey|suelo (mujeres)
2020|Gimnasia artística|China|Liu Yang|anillas (hombres)
2020|Gimnasia artística|China|Guan Chenchen|barra de equilibrio (mujeres)
2016|Gimnasia artística|Países Bajos|Sanne Wevers|barra de equilibrio (mujeres)
2016|Gimnasia artística|Japón|Kohei Uchimura|concurso completo individual (hombres)
2016|Gimnasia artística|Grecia|Lefteris Petrounias|anillas (hombres)
2016|Gimnasia artística|Gran Bretaña|Max Whitlock|suelo (hombres)
2016|Gimnasia artística|Estados Unidos|Simone Biles|suelo (mujeres)
2012|Gimnasia artística|Estados Unidos|Gabby Douglas|concurso completo individual (mujeres)
2012|Gimnasia artística|Estados Unidos|Aly Raisman|suelo (mujeres)
2012|Gimnasia artística|China|Zou Kai|suelo (hombres)
2012|Gimnasia artística|China|Deng Linlin|barra de equilibrio (mujeres)
2008|Gimnasia artística|Rumanía|Sandra Izbașa|suelo (mujeres)
2008|Gimnasia artística|Estados Unidos|Shawn Johnson|barra de equilibrio (mujeres)
2008|Gimnasia artística|Estados Unidos|Nastia Liukin|concurso completo individual (mujeres)
2008|Gimnasia artística|China|Yang Wei|concurso completo individual (hombres)
2020|Bádminton|Dinamarca|Viktor Axelsen|individual (hombres)
2020|Bádminton|China|Chen Yufei|individual (mujeres)
2016|Bádminton|España|Carolina Marín|individual (mujeres)
2016|Bádminton|China|Chen Long|individual (hombres)
2012|Bádminton|China|Lin Dan|individual (hombres)
2012|Bádminton|China|Li Xuerui|individual (mujeres)
2008|Bádminton|China|Zhang Ning|individual (mujeres)
2004|Bádminton|Indonesia|Taufik Hidayat|individual (hombres)
2000|Bádminton|China|Ji Xinpeng|individual (hombres)
2000|Bádminton|China|Gong Zhichao|individual (mujeres)
1996|Bádminton|Dinamarca|Poul-Erik Høyer Larsen|individual (hombres)
1996|Bádminton|Corea del Sur|Bang Su-Hyeon|individual (mujeres)
1992|Bádminton|Indonesia|Susy Susanti|individual (mujeres)
1992|Bádminton|Indonesia|Alan Budikusuma|individual (hombres)
2020|Tenis de mesa|China|Ma Long|individual (hombres)
2020|Tenis de mesa|China|Chen Meng|individual (mujeres)
2016|Tenis de mesa|China|Ding Ning|individual (mujeres)
2012|Tenis de mesa|China|Zhang Jike|individual (hombres)
2012|Tenis de mesa|China|Li Xiaoxia|individual (mujeres)
2008|Tenis de mesa|China|Zhang Yining|individual (mujeres)
2008|Tenis de mesa|China|Ma Lin|individual (hombres)
2004|Tenis de mesa|Corea del Sur|Yu Seung-Min|individual (hombres)
2000|Tenis de mesa|China|Wang Nan|individual (mujeres)
2000|Tenis de mesa|China|Kong Linghui|individual (hombres)
1996|Tenis de mesa|China|Liu Guoliang|individual (hombres)
1996|Tenis de mesa|China|Deng Yaping|individual (mujeres)
1992|Tenis de mesa|Suecia|Jan-Ove Waldner|individual (hombres)
2022|Patinaje artístico sobre hielo|Estados Unidos|Nathan Chen|individual (hombres)
2018|Patinaje artístico sobre hielo|Japón|Yuzuru Hanyu|individual (hombres)
2014|Patinaje artístico sobre hielo|Rusia|Adelina Sotnikova|individual (mujeres)
2010|Patinaje artístico sobre hielo|Estados Unidos|Evan Lysacek|individual (hombres)
2010|Patinaje artístico sobre hielo|Corea del Sur|Yu-Na Kim|individual (mujeres)
2006|Patinaje artístico sobre hielo|Rusia|Yevgeny Plyushchenko|individual (hombres)
2006|Patinaje artístico sobre hielo|Japón|Shizuka Arakawa|individual (mujeres)
2002|Patinaje artístico sobre hielo|Rusia|Aleksey Yagudin|individual (hombres)
2002|Patinaje artístico sobre hielo|Estados Unidos|Sarah Hughes|individual (mujeres)
1998|Patinaje artístico sobre hielo|Rusia|Ilya Kulik|individual (hombres)
1998|Patinaje artístico sobre hielo|Estados Unidos|Tara Lipinski|individual (mujeres)
1994|Patinaje artístico sobre hielo|Ucrania|Oksana Baiul|individual (mujeres)
1994|Patinaje artístico sobre hielo|Rusia|Aleksey Urmanov|individual (hombres)
1992|Patinaje artístico sobre hielo|Estados Unidos|Kristi Yamaguchi|individual (mujeres)
2022|Esquí alpino|Suiza|Marco Odermatt|eslalon gigante (hombres)
2022|Esquí alpino|Suiza|Corinne Suter|descenso (mujeres)
2022|Esquí alpino|Suiza|Beat Feuz|descenso (hombres)
2022|Esquí alpino|Suecia|Sara Hector|eslalon gigante (mujeres)
2018|Esquí alpino|Noruega|Aksel Lund Svindal|descenso (hombres)
2018|Esquí alpino|Italia|Sofia Goggia|descenso (mujeres)
2018|Esquí alpino|Estados Unidos|Mikaela Shiffrin|eslalon gigante (mujeres)
2018|Esquí alpino|Austria|Marcel Hirscher|eslalon gigante (hombres)
2014|Esquí alpino|Estados Unidos|Ted Ligety|eslalon gigante (hombres)
2014|Esquí alpino|Austria|Matthias Mayer|descenso (hombres)
2010|Esquí alpino|Suiza|Didier Défago|descenso (hombres)
2010|Esquí alpino|Suiza|Carlo Janka|eslalon gigante (hombres)
2010|Esquí alpino|Estados Unidos|Lindsey Vonn|descenso (mujeres)
2010|Esquí alpino|Alemania|Viktoria Rebensburg|eslalon gigante (mujeres)
2006|Esquí alpino|Francia|Antoine Dénériaz|descenso (hombres)
2006|Esquí alpino|Estados Unidos|Julia Mancuso|eslalon gigante (mujeres)
2006|Esquí alpino|Austria|Michaela Dorfmeister|descenso (mujeres)
2006|Esquí alpino|Austria|Benjamin Raich|eslalon gigante (hombres)
2020|Clavados|China|Xie Siyi|trampolín (hombres)
2020|Clavados|China|Shi Tingmao|trampolín (mujeres)
2020|Clavados|China|Quan Hongchan|plataforma (mujeres)
2020|Clavados|China|Cao Yuan|plataforma (hombres)
2016|Clavados|China|Ren Qian|plataforma (mujeres)
2016|Clavados|China|Chen Aisen|plataforma (hombres)
2012|Clavados|Rusia|Ilya Zakharov|trampolín (hombres)
2012|Clavados|Estados Unidos|David Boudia|plataforma (hombres)
2012|Clavados|China|Wu Minxia|trampolín (mujeres)
2012|Clavados|China|Chen Ruolin|plataforma (mujeres)
2008|Clavados|China|He Chong|trampolín (hombres)
2008|Clavados|China|Guo Jingjing|trampolín (mujeres)
2008|Clavados|Australia|Matt Mitcham|plataforma (hombres)
2004|Clavados|China|Peng Bo|trampolín (hombres)
2004|Clavados|China|Hu Jia|plataforma (hombres)
2004|Clavados|Australia|Chantelle Newbery|plataforma (mujeres)
2000|Clavados|Estados Unidos|Laura Wilkinson|plataforma (mujeres)
2000|Clavados|China|Xiong Ni|trampolín (hombres)`)
 group("Perú",[[1, "¿A qué departamento peruano pertenece la provincia de #?"], null, [2, "¿En qué provincia de #1 está el distrito de #2?"]],`Chachapoyas|Amazonas|Soloco|Chachapoyas
Bagua|Amazonas|Copallín|Bagua
Bongará|Amazonas|Jazán|Bongará
Condorcanqui|Amazonas|Nieva|Condorcanqui
Luya|Amazonas|Trita|Luya
Rodríguez de Mendoza|Amazonas|Totora|Rodríguez de Mendoza
Utcubamba|Amazonas|Yamón|Utcubamba
Huaraz|Áncash|Jangas|Huaraz
Aija|Áncash|Huacllán|Aija
Asunción|Áncash|Acochaca|Asunción
Bolognesi|Áncash|Chiquián|Bolognesi
Carhuaz|Áncash|Tinco|Carhuaz
Carlos Fermín Fitzcarrald|Áncash|Yauya|Carlos Fermín Fitzcarrald
Casma|Áncash|Yaután|Casma
Corongo|Áncash|Yanac|Corongo
Huari|Áncash|Rahuapampa|Huari
Huarmey|Áncash|Huayán|Huarmey
Mariscal Luzuriaga|Áncash|Piscobamba|Mariscal Luzuriaga
Ocros|Áncash|Congas|Ocros
Pallasca|Áncash|Llapo|Pallasca
Pomabamba|Áncash|Huayllán|Pomabamba
Recuay|Áncash|Ticapampa|Recuay
Santa|Áncash|Coishco|Santa
Sihuas|Áncash|Cashapampa|Sihuas
Yungay|Áncash|Ranrahirca|Yungay
Abancay|Apurímac|Tamburco|Abancay
Andahuaylas|Apurímac|Talavera|Andahuaylas
Aymaraes|Apurímac|Tintay|Aymaraes
Cotabambas|Apurímac|Mara|Cotabambas
Chincheros|Apurímac|Ranracancha|Chincheros
Grau|Apurímac|Huayllati|Grau
Camaná|Arequipa|Ocoña|Camaná
Caravelí|Arequipa|Chala|Caravelí
Castilla|Arequipa|Aplao|Castilla
Caylloma|Arequipa|Majes|Caylloma
Condesuyos|Arequipa|Yanaquihua|Condesuyos
La Union|Arequipa|Cotahuasi|La Union
Cangallo|Ayacucho|Totos|Cangallo
Huanca Sancos|Ayacucho|Carapo|Huanca Sancos
Huanta|Ayacucho|Iguaín|Huanta
La Mar|Ayacucho|Ayna|La Mar
Lucanas|Ayacucho|Puquio|Lucanas
Parinacochas|Ayacucho|Coracora|Parinacochas
Paucar del Sara Sara|Ayacucho|Pausa|Paucar del Sara Sara
Sucre|Ayacucho|Chilcayoc|Sucre
Victor Fajardo|Ayacucho|Cayara|Victor Fajardo
Cajabamba|Cajamarca|Condebamba|Cajabamba
Celendín|Cajamarca|Sorochuco|Celendín
Chota|Cajamarca|Lajas|Chota
Contumazá|Cajamarca|Guzmango|Contumazá
Cutervo|Cajamarca|Sócota|Cutervo
Hualgayoc|Cajamarca|Chugur|Hualgayoc
San Ignacio|Cajamarca|Chirinos|San Ignacio
San Marcos|Cajamarca|Ichocán|San Marcos
San Miguel|Cajamarca|Llapa|San Miguel
Acomayo|Cusco|Sangarará|Acomayo
Anta|Cusco|Pucyura|Anta
Calca|Cusco|Taray|Calca
Canas|Cusco|Yanaoca|Canas
Canchis|Cusco|Sicuani|Canchis
Chumbivilcas|Cusco|Colquemarca|Chumbivilcas
Espinar|Cusco|Pichigua|Espinar
La Convención|Cusco|Maranura|La Convención
Paruro|Cusco|Yaurisque|Paruro
Paucartambo|Cusco|Huancarani|Paucartambo
Quispicanchi|Cusco|Urcos|Quispicanchi
Urubamba|Cusco|Chinchero|Urubamba
Acobamba|Huancavelica|Rosario|Acobamba
Angaraes|Huancavelica|Anchonga|Angaraes
Castrovirreyna|Huancavelica|Cocas|Castrovirreyna
Churcampa|Huancavelica|Paucarbamba|Churcampa
Huaytará|Huancavelica|Córdova|Huaytará
Tayacaja|Huancavelica|Ahuaycha|Tayacaja
Ambo|Huánuco|Conchamarca|Ambo
Dos de Mayo|Huánuco|Ripán|Dos de Mayo
Huacaybamba|Huánuco|Pinra|Huacaybamba
Huamalíes|Huánuco|Punchao|Huamalíes
Leoncio Prado|Huánuco|Luyando|Leoncio Prado
Marañon|Huánuco|Huacrachuco|Marañon
Pachitea|Huánuco|Umari|Pachitea
Puerto Inca|Huánuco|Honoria|Puerto Inca
Lauricocha|Huánuco|Rondos|Lauricocha
Yarowilca|Huánuco|Chacabamba|Yarowilca
Chincha|Ica|Sunampe|Chincha
Nazca|Ica|Marcona|Nazca
Palpa|Ica|Llipata|Palpa
Pisco|Ica|Humay|Pisco
Huancayo|Junín|Huancán|Huancayo
Concepción|Junín|Matahuasi|Concepción
Chanchamayo|Junín|Perené|Chanchamayo
Jauja|Junín|Sausa|Jauja
Satipo|Junín|Coviriali|Satipo
Tarma|Junín|Tapo|Tarma
Yauli|Junín|Morococha|Yauli
Chupaca|Junín|Huáchac|Chupaca
Trujillo|La Libertad|Moche|Trujillo
Ascope|La Libertad|Paiján|Ascope
Chepén|La Libertad|Pacanga|Chepén
Julcán|La Libertad|Calamarca|Julcán
Otuzco|La Libertad|Mache|Otuzco
Pacasmayo|La Libertad|Guadalupe|Pacasmayo
Pataz|La Libertad|Parcoy|Pataz
Sánchez Carrión|La Libertad|Huamachuco|Sánchez Carrión
Santiago de Chuco|La Libertad|Angasmarca|Santiago de Chuco
Gran Chimú|La Libertad|Cascas|Gran Chimú
Virú|La Libertad|Chao|Virú
Chiclayo|Lambayeque|Monsefú|Chiclayo
Ferreñafe|Lambayeque|Cañaris|Ferreñafe
Barranca|Lima|Pativilca|Barranca
Cajatambo|Lima|Huancapón|Cajatambo
Canta|Lima|Lachaqui|Canta
Cañete|Lima|Imperial|Cañete
Huaral|Lima|Aucallama|Huaral
Huarochirí|Lima|Matucana|Huarochirí
Huaura|Lima|Hualmay|Huaura
Oyón|Lima|Pachangara|Oyón
Yauyos|Lima|Huángascar|Yauyos
Alto Amazonas|Loreto|Yurimaguas|Alto Amazonas
Mariscal Ramón Castilla|Loreto|Pebas|Mariscal Ramón Castilla
Requena|Loreto|Capelo|Requena
Datem del Marañon|Loreto|Manseriche|Datem del Marañon
Tambopata|Madre de Dios|Inambari|Tambopata
Manu|Madre de Dios|Huepetuhe|Manu
Tahuamanu|Madre de Dios|Iberia|Tahuamanu
Mariscal Nieto|Moquegua|Samegua|Mariscal Nieto
General Sánchez Cerro|Moquegua|Omate|General Sánchez Cerro
Ilo|Moquegua|Pacocha|Ilo
Daniel Alcides Carrión|Pasco|Tapuc|Daniel Alcides Carrión
Oxapampa|Pasco|Chontabamba|Oxapampa
Huancabamba|Piura|Sondorillo|Huancabamba
Morropón|Piura|Chulucanas|Morropón
Paita|Piura|Arenal|Paita
Sullana|Piura|Querecotillo|Sullana
Sechura|Piura|Bernal|Sechura
Azángaro|Puno|Samán|Azángaro
Carabaya|Puno|Macusani|Carabaya
Chucuito|Puno|Desaguadero|Chucuito
El Collao|Puno|Pilcuyo|El Collao
Huancané|Puno|Taraco|Huancané
Lampa|Puno|Nicasio|Lampa
Melgar|Puno|Orurillo|Melgar
San Antonio de Putina|Puno|Putina|San Antonio de Putina
Sandia|Puno|Cuyocuyo|Sandia
Yunguyo|Puno|Anapia|Yunguyo
Moyobamba|San Martín|Soritor|Moyobamba
El Dorado|San Martín|Shatoja|El Dorado
Huallaga|San Martín|Saposoa|Huallaga
Lamas|San Martín|Shanao|Lamas
Mariscal Cáceres|San Martín|Juanjuí|Mariscal Cáceres
Picota|San Martín|Caspisapa|Picota
Rioja|San Martín|Yuracyacu|Rioja
Tocache|San Martín|Uchiza|Tocache
Candarave|Tacna|Quilahuani|Candarave
Jorge Basadre|Tacna|Ilabaya|Jorge Basadre
Tarata|Tacna|Tarucachi|Tarata
Contralmirante Villar|Tumbes|Zorritos|Contralmirante Villar
Zarumilla|Tumbes|Papayal|Zarumilla
Coronel Portillo|Ucayali|Yarinacocha|Coronel Portillo
Atalaya|Ucayali|Raymondi|Atalaya
Padre Abad|Ucayali|Irazola|Padre Abad`)
 function facts(category,level,prompt,items){
  group(category,[[level,prompt]],items)
 }
 facts('Perú',0,'¿En qué departamento peruano se encuentra #?',`Machu Picchu|Cusco
Sacsayhuamán|Cusco
el valle del Colca|Arequipa
el volcán Misti|Arequipa
el monasterio de Santa Catalina de la Ciudad Blanca|Arequipa
la ciudad de Chan Chan|La Libertad
la Huaca de la Luna|La Libertad
el balneario de Huanchaco|La Libertad
el complejo de Kuélap|Amazonas
la catarata de Gocta|Amazonas
la ciudad de Iquitos|Loreto
el puerto de Yurimaguas|Loreto
el lago Sandoval|Madre de Dios
la ciudad de Puerto Maldonado|Madre de Dios
el oasis de Huacachina|Ica
la bahía de Paracas|Ica
la ciudad de Pisco|Ica
el sitio arqueológico de Caral|Lima
el santuario de Pachacámac|Lima
la playa de Máncora|Piura
el puerto de Paita|Piura
el balneario de Zorritos|Tumbes
el nevado Huascarán|Áncash
el templo de Chavín de Huántar|Áncash
la laguna de Llanganuco|Áncash
el sitio de Kotosh|Huánuco
la ciudad de Tingo María|Huánuco
el santuario de Wari cerca de Quinua|Ayacucho
el pueblo de Quinua|Ayacucho
el cañón de los Perdidos|Ica
el puerto de Ilo|Moquegua
la ciudad de Tarapoto|San Martín
el bosque de piedras de Huayllay|Pasco
la ciudad de Oxapampa|Pasco
la ciudad de Pucallpa|Ucayali
la laguna de Yarinacocha|Ucayali
la ciudad de Huancayo|Junín
el convento de Santa Rosa de Ocopa|Junín
la ciudad de Jauja|Junín
la ciudad de Abancay|Apurímac
la ciudad de Andahuaylas|Apurímac
la ciudad de Juliaca|Puno
la isla de Taquile|Puno
el complejo de Sillustani|Puno
la ciudad de Chiclayo|Lambayeque
el museo Tumbas Reales de Sipán|Lambayeque
el complejo de Túcume|Lambayeque
el Cuarto del Rescate de Atahualpa|Cajamarca
el complejo de Cumbemayo|Cajamarca
la ciudad de Chachapoyas|Amazonas
la ciudad de Trujillo|La Libertad
la ciudad de Huaraz|Áncash`)
 facts('Perú',0,'¿Con qué actividad se hizo célebre en el Perú #?',`César Vallejo|Poesía
Blanca Varela|Poesía
José Santos Chocano|Poesía
Chabuca Granda|Música
Eva Ayllón|Música
Susana Baca|Música
Arturo Zambo Cavero|Música
Gian Marco Zignago|Música
Yma Súmac|Música
Juan Diego Flórez|Canto lírico
Gastón Acurio|Cocina
Pía León|Cocina
Virgilio Martínez|Cocina
Sofía Mulanovich|Surf
Lucca Mesinas|Surf
Paolo Guerrero|Fútbol
Teófilo Cubillas|Fútbol
Héctor Chumpitaz|Fútbol
Claudio Pizarro|Fútbol
Alejandro Villanueva|Fútbol
César Cueto|Fútbol
Nolberto Solano|Fútbol
Cecilia Tait|Voleibol
Gabriela Pérez del Solar|Voleibol
Natalia Málaga|Voleibol
Ángela Leyva|Voleibol
Kina Malpartida|Boxeo
Mauro Mina|Boxeo
Inés Melchor|Atletismo
Gladys Tejeda|Atletismo
Kimberly García|Marcha atlética
Luis Horna|Tenis
Jaime Yzaga|Tenis
Deysi Cori|Ajedrez
Julio Granda|Ajedrez
Jorge Cori|Ajedrez
Martín Chambi|Fotografía
Mario Testino|Fotografía
Fernando de Szyszlo|Pintura
Tilsa Tsuchiya|Pintura
José Sabogal|Pintura
Pancho Fierro|Pintura
Claudia Llosa|Dirección de cine
Francisco Lombardi|Dirección de cine
Ricardo Palma|Literatura
José María Arguedas|Literatura
Alfredo Bryce Echenique|Literatura
Julio Ramón Ribeyro|Literatura
Clorinda Matto de Turner|Literatura
Ciro Alegría|Literatura
María Reiche|Investigación de las líneas de Nazca
Pedro Paulet|Ingeniería aeroespacial`)
 facts('Geografía',2,'¿En qué país se encuentra #?',`el volcán Cotopaxi|Ecuador
el volcán Chimborazo|Ecuador
el monte Elbrús|Rusia
el volcán Etna|Italia
el monte Vesubio|Italia
el lago Nakuru|Kenia
el volcán Mauna Loa|Estados Unidos
el monte Kosciuszko|Australia
el pico Aconcagua|Argentina
el monte Cook o Aoraki|Nueva Zelanda
el volcán Popocatépetl|México
el monte Ararat|Turquía
el pico Bolívar de la sierra de Mérida|Venezuela
el monte Toubkal|Marruecos
el macizo de Rila|Bulgaria
el monte Triglav|Eslovenia
el monte Kinabalu|Malasia
el volcán Mayón|Filipinas
el monte Rinjani|Indonesia
el monte Ruapehu|Nueva Zelanda
el monte Damavand|Irán
el pico Duarte|República Dominicana
el volcán Tajumulco|Guatemala
el volcán Hekla|Islandia
el monte Logan|Canadá
la montaña más alta de Tasmania|Australia
el volcán Villarrica|Chile
el volcán Nevado del Ruiz|Colombia
el pico de Orizaba|México
la montaña de la Mesa junto a Ciudad del Cabo|Sudáfrica
el pico Aneto|España
el Ben Nevis|Reino Unido
el volcán Arenal|Costa Rica`)
 facts('Geografía',2,'¿Qué río pasa por #?',`Budapest|Danubio
Bratislava|Danubio
Belgrado y Viena|Danubio
Bagdad|Tigris
Praga|Moldava
Varsovia|Vístula
Cracovia|Vístula
Dresde|Elba
Hamburgo|Elba
Florencia|Arno
Roma|Tíber
Turín|Po
Verona|Adigio
Lisboa antes de llegar al Atlántico|Tajo
Zaragoza|Ebro
Sevilla|Guadalquivir
Londres|Támesis
Dublín|Liffey
París|Sena
Nantes|Loira
Burdeos|Garona
Colonia en Alemania|Rin
Ámsterdam y le da su nombre|Amstel
Berlín y pasa junto al Reichstag|Spree
Moscú y le da nombre|Moscova
El Cairo|Nilo
Bangkok junto al Gran Palacio|Chao Phraya
Seúl|Han
Melbourne|Yarra
Caracas de oeste a este|Guaire
Santiago de Chile por el centro|Mapocho
Rosario en Argentina por su costa oriental|Paraná`)
 group('Animales',['¿A qué grupo pertenece este animal: #?','¿En qué región del mundo vive de forma nativa este animal: #?','¿Cuál es el nombre científico de este animal: #?'],`
león|Mamíferos||Panthera leo
tigre|Mamíferos|Asia|Panthera tigris
jaguar|Mamíferos|América|Panthera onca
leopardo|Mamíferos||Panthera pardus
leopardo de las nieves|Mamíferos|Asia|Panthera uncia
puma|Mamíferos|América|Puma concolor
ocelote|Mamíferos|América|Leopardus pardalis
guepardo|Mamíferos||Acinonyx jubatus
lince ibérico|Mamíferos|Europa|Lynx pardinus
gato andino|Mamíferos|América|Leopardus jacobita
lobo gris|Mamíferos||Canis lupus
zorro fénec|Mamíferos||Vulpes zerda
aguará guazú|Mamíferos|América|Chrysocyon brachyurus
licaón|Mamíferos|África|Lycaon pictus
oso de anteojos|Mamíferos|América|Tremarctos ornatus
panda gigante|Mamíferos|Asia|Ailuropoda melanoleuca
oso polar|Mamíferos||Ursus maritimus
oso malayo|Mamíferos|Asia|Helarctos malayanus
panda rojo|Mamíferos|Asia|Ailurus fulgens
nutria gigante|Mamíferos|América|Pteronura brasiliensis
suricata|Mamíferos|África|Suricata suricatta
mapache boreal|Mamíferos|América|Procyon lotor
wombat común|Mamíferos|Oceanía|Vombatus ursinus
koala|Mamíferos|Oceanía|Phascolarctos cinereus
ornitorrinco|Mamíferos|Oceanía|Ornithorhynchus anatinus
demonio de Tasmania|Mamíferos|Oceanía|Sarcophilus harrisii
quokka|Mamíferos|Oceanía|Setonix brachyurus
equidna de hocico corto|Mamíferos|Oceanía|Tachyglossus aculeatus
okapi|Mamíferos|África|Okapia johnstoni
jirafa|Mamíferos|África|Giraffa camelopardalis
hipopótamo común|Mamíferos|África|Hippopotamus amphibius
rinoceronte blanco|Mamíferos|África|Ceratotherium simum
rinoceronte negro|Mamíferos|África|Diceros bicornis
rinoceronte indio|Mamíferos|Asia|Rhinoceros unicornis
cebra de llanura|Mamíferos|África|Equus quagga
cebra de Grévy|Mamíferos|África|Equus grevyi
elefante de sabana|Mamíferos|África|Loxodonta africana
tapir amazónico|Mamíferos|América|Tapirus terrestris
tapir malayo|Mamíferos|Asia|Tapirus indicus
vicuña|Mamíferos|América|Vicugna vicugna
guanaco|Mamíferos|América|Lama guanicoe
capibara|Mamíferos|América|Hydrochoerus hydrochaeris
chinchilla de cola larga|Mamíferos|América|Chinchilla lanigera
castor canadiense|Mamíferos|América|Castor canadensis
oso hormiguero gigante|Mamíferos|América|Myrmecophaga tridactyla
gorila occidental|Mamíferos|África|Gorilla gorilla
chimpancé común|Mamíferos|África|Pan troglodytes
bonobo|Mamíferos|África|Pan paniscus
orangután de Borneo|Mamíferos|Asia|Pongo pygmaeus
mono narigudo|Mamíferos|Asia|Nasalis larvatus
lémur de cola anillada|Mamíferos|África|Lemur catta
aye-aye|Mamíferos|África|Daubentonia madagascariensis
tití león dorado|Mamíferos|América|Leontopithecus rosalia
mandril|Mamíferos|África|Mandrillus sphinx
gibón de manos blancas|Mamíferos|Asia|Hylobates lar
delfín rosado del Amazonas|Mamíferos|América|Inia geoffrensis
ballena azul|Mamíferos||Balaenoptera musculus
orca|Mamíferos||Orcinus orca
cachalote|Mamíferos||Physeter macrocephalus
narval|Mamíferos||Monodon monoceros
avestruz común|Aves|África|Struthio camelus
emú|Aves|Oceanía|Dromaius novaehollandiae
kiwi marrón de la isla Norte|Aves|Oceanía|Apteryx mantelli
ñandú común|Aves|América|Rhea americana
casuario del sur|Aves|Oceanía|Casuarius casuarius
kakapo|Aves|Oceanía|Strigops habroptilus
kea|Aves|Oceanía|Nestor notabilis
cacatúa galah|Aves|Oceanía|Eolophus roseicapilla
periquito australiano|Aves|Oceanía|Melopsittacus undulatus
guacamayo escarlata|Aves|América|Ara macao
guacamayo azul y amarillo|Aves|América|Ara ararauna
loro gris|Aves|África|Psittacus erithacus
tucán toco|Aves|América|Ramphastos toco
quetzal resplandeciente|Aves|América|Pharomachrus mocinno
gallito de las rocas andino|Aves|América|Rupicola peruvianus
cóndor andino|Aves|América|Vultur gryphus
águila harpía|Aves|América|Harpia harpyja
águila calva|Aves|América|Haliaeetus leucocephalus
secretario o serpentario|Aves|África|Sagittarius serpentarius
picozapato|Aves|África|Balaeniceps rex
pavo real común|Aves|Asia|Pavo cristatus
pingüino emperador|Aves|Antártida|Aptenodytes forsteri
pingüino de Humboldt|Aves|América|Spheniscus humboldti
pingüino de Galápagos|Aves|América|Spheniscus mendiculus
flamenco chileno|Aves|América|Phoenicopterus chilensis
dragón de Komodo|Reptiles|Asia|Varanus komodoensis
iguana marina|Reptiles|América|Amblyrhynchus cristatus
iguana verde|Reptiles|América|Iguana iguana
monstruo de Gila|Reptiles|América|Heloderma suspectum
dragón barbudo central|Reptiles|Oceanía|Pogona vitticeps
camaleón pantera|Reptiles|África|Furcifer pardalis
anaconda verde|Reptiles|América|Eunectes murinus
mamba negra|Reptiles|África|Dendroaspis polylepis
pitón real|Reptiles|África|Python regius
cobra india|Reptiles|Asia|Naja naja
taipán del interior|Reptiles|Oceanía|Oxyuranus microlepidotus
gavial del Ganges|Reptiles|Asia|Gavialis gangeticus
aligátor americano|Reptiles|América|Alligator mississippiensis
cocodrilo del Nilo|Reptiles|África|Crocodylus niloticus
caimán negro|Reptiles|América|Melanosuchus niger
ajolote de Xochimilco|Anfibios|América|Ambystoma mexicanum
rana dorada venenosa|Anfibios|América|Phyllobates terribilis
rana gigante del Titicaca|Anfibios|América|Telmatobius culeus
salamandra gigante japonesa|Anfibios|Asia|Andrias japonicus
rana goliat|Anfibios|África|Conraua goliath
rana de ojos rojos|Anfibios|América|Agalychnis callidryas
sapo de caña|Anfibios|América|Rhinella marina
paiche|Peces|América|Arapaima gigas
piraña de vientre rojo|Peces|América|Pygocentrus nattereri
pez luchador de Siam|Peces|Asia|Betta splendens
pez cebra|Peces|Asia|Danio rerio
hormiga bala|Insectos|América|Paraponera clavata
escarabajo Hércules|Insectos|América|Dynastes hercules
mariposa alas de pájaro de la reina Alejandra|Insectos|Oceanía|Ornithoptera alexandrae
tarántula Goliat|Arácnidos|América|Theraphosa blondi
escorpión emperador|Arácnidos|África|Pandinus imperator`)
 const food=`ceviche clásico de pescado|Limón|Perú|trocitos de pescado marinados con ají y cebolla
lomo saltado de res|Papas fritas|Perú|carne salteada al wok con tomate y cebolla
ají de gallina|Pan|Perú|ave deshilachada en crema de ají amarillo
causa limeña|Papa amarilla|Perú|capas frías de puré aliñado con limón y ají
papa a la huancaína|Queso fresco|Perú|papas cocidas con salsa de ají amarillo y queso
anticucho limeño clásico|Corazón de res|Perú|brochetas de vísceras marinadas en ají panca
picarones|Zapallo|Perú|aros fritos de camote y zapallo con miel
mazamorra morada|Maíz morado|Perú|postre espeso con fruta seca, canela y maíz oscuro
suspiro a la limeña|Leche condensada|Perú|manjar cubierto con merengue al oporto
carapulcra chinchana|Papa seca|Perú|guiso de tubérculo deshidratado, maní y cerdo
tacu tacu clásico|Frijoles|Perú|arroz con menestras dorado en sartén
rocoto relleno arequipeño|Carne picada|Perú|ají grande horneado con carne y queso
ocopa arequipeña|Huacatay|Perú|papas con salsa de hierba andina y maní
juane de gallina|Arroz|Perú|paquete de arroz con ave y huevo en hojas de bijao
pachamanca|Carnes|Perú|cocción de carnes y tubérculos bajo tierra
tacacho|Plátano verde|Perú|bolas de plátano machacado con manteca
humita dulce|Choclo|Andes|masa de maíz tierno envuelta en su propia hoja
chicha morada|Maíz morado|Perú|bebida oscura de maíz hervido con piña y especias
aguadito de pollo|Culantro|Perú|sopa verde de ave con arroz
arroz con pato a la chiclayana|Culantro|Perú|arroz verde con ave y chicha de jora
guacamole|Palta|México|salsa de aguacate machacado con chile y limón
pozole|Maíz cacahuazintle|México|caldo con granos grandes de maíz nixtamalizado
chilaquiles|Tortillas de maíz|México|totopos bañados en salsa verde o roja
cochinita pibil|Cerdo|México|carne con achiote y naranja agria en hoja de plátano
tacos al pastor|Cerdo|México|tortillas con carne adobada cortada de un trompo
chiles en nogada|Nuez|México|poblanos rellenos cubiertos de salsa blanca y granada
mole poblano tradicional|Chocolate|México|salsa oscura de chiles secos, especias y cacao
feijoada brasileña|Frijoles negros|Brasil|guiso de legumbres negras con carnes de cerdo
pão de queijo|Almidón de yuca|Brasil|panecillos de mandioca y queso
brigadeiro clásico|Leche condensada|Brasil|bolitas de cacao cubiertas de granillo de chocolate
acarajé|Frijol de ojo negro|Brasil|buñuelo de frijol frito en aceite de dendé
bandeja paisa|Frijoles|Colombia|plato abundante con chicharrón, arroz, frijoles y huevo
ajiaco santafereño|Papa|Colombia|sopa de tres papas, pollo y guascas
pabellón criollo|Caraotas negras|Venezuela|carne mechada con arroz, frijoles negros y tajadas
ropa vieja cubana|Carne de res|Cuba|carne deshebrada guisada con tomate y pimientos
mofongo|Plátano verde|Puerto Rico|plátano frito majado con ajo y chicharrón
pupusa de queso|Maíz|El Salvador|disco grueso de masa rellena servido con curtido
pastel de choclo chileno|Maíz tierno|Chile|carne y cebolla bajo una capa de maíz horneado
curanto chilote|Mariscos|Chile|cocción de mariscos y carnes con piedras calientes
locro de papa|Papa|Ecuador|sopa cremosa de tubérculos con queso y aguacate
sopa paraguaya|Harina de maíz|Paraguay|pastel salado sólido de maíz, cebolla y queso
paella valenciana|Arroz|España|arroz seco con conejo, pollo y garrofón
gazpacho andaluz|Tomate|España|sopa fría de tomate, pepino y pimiento
salmorejo cordobés|Pan|España|crema fría de tomate y pan con huevo y jamón
tortilla española|Papa|España|huevos cuajados con rodajas de patata
fabada asturiana|Fabes|España|judías blancas guisadas con chorizo y morcilla
pulpo a feira|Pulpo|España|molusco en rodajas con pimentón y aceite
bacalao al pilpil|Aceite de oliva|España|pescado salado con emulsión de su gelatina y aceite
pastel de nata|Yema de huevo|Portugal|tartaleta de hojaldre con crema tostada
caldo verde|Col|Portugal|sopa de patata con hojas verdes en tiras muy finas
pizza margarita|Mozzarella|Italia|masa horneada con tomate, queso blanco y albahaca
carbonara romana|Guanciale|Italia|pasta con yema, queso de oveja y papada curada
pesto genovés|Albahaca|Italia|salsa verde de hierbas con piñones y queso
risotto alla milanese|Azafrán|Italia|arroz cremoso teñido de amarillo con una especia
tiramisú|Mascarpone|Italia|capas de bizcochos al café y crema de queso
panna cotta|Crema de leche|Italia|postre de nata cocida cuajada con gelatina
polenta de maíz|Harina de maíz|Italia|sémola amarilla cocida que puede servirse firme
ossobuco|Jarrete de ternera|Italia|rodaja de carne estofada con hueso y tuétano
caprese|Mozzarella|Italia|ensalada de tomate, queso fresco y albahaca
cacio e pepe|Pecorino|Italia|pasta romana con queso de oveja y pimienta negra
ratatouille|Berenjena|Francia|guiso provenzal de calabacín, tomate y berenjena
quiche lorraine|Tocino|Francia|tarta salada de huevo, crema y panceta
crème brûlée|Yema de huevo|Francia|crema con una capa crujiente de azúcar quemado
bouillabaisse|Pescado|Francia|sopa marinera marsellesa con azafrán
coq au vin|Vino|Francia|ave estofada en vino con champiñones
tarte Tatin|Manzana|Francia|tarta invertida de fruta caramelizada
sopa de cebolla gratinada|Cebolla|Francia|caldo de bulbos caramelizados con pan y queso fundido
fondue moitié-moitié|Queso|Suiza|mezcla caliente de gruyer y vacherin para mojar pan
rösti|Papa|Suiza|torta dorada en sartén de patata rallada
Wiener Schnitzel tradicional|Ternera|Austria|filete fino de ternera empanado y frito
tarta Sacher|Chocolate|Austria|bizcocho de cacao con mermelada de albaricoque
gulash húngaro|Pimentón|Hungría|sopa de carne y paprika de tradición magiar
chucrut|Col|Alemania|repollo cortado fino y fermentado en sal
tzatziki|Yogur|Grecia|salsa fría de pepino, ajo y yogur
musaca griega|Berenjena|Grecia|capas de berenjena y carne bajo bechamel
ensalada griega tradicional|Queso feta|Grecia|tomate, pepino, aceitunas y queso en salmuera
fish and chips|Pescado|Reino Unido|filete rebozado con papas fritas y vinagre de malta
shepherd’s pie tradicional|Cordero|Reino Unido|pastel de carne de cordero bajo puré de patata
sushi|Arroz avinagrado|Japón|bocados de arroz sazonado que pueden llevar pescado
sashimi clásico de atún|Atún crudo|Japón|láminas de pescado rojo sin arroz
ramen|Fideos de trigo|Japón|sopa de fideos alcalinos con caldo y tare
takoyaki|Pulpo|Japón|bolitas de masa con un trozo de molusco y bonito seco
okonomiyaki de Osaka|Col|Japón|tortita salada con repollo y salsa oscura
onigiri|Arroz|Japón|triángulo de arroz relleno envuelto parcialmente en alga
mochi|Arroz glutinoso|Japón|masa elástica de arroz machacado
sopa de miso|Pasta de soja fermentada|Japón|caldo dashi con pasta fermentada y tofu
kimchi de napa|Col china|Corea|hojas de col fermentadas con chile y ajo
bibimbap|Arroz|Corea|arroz mezclado con verduras, huevo y gochujang
bulgogi de res|Carne de res|Corea|láminas de vacuno marinadas en soja y pera
tteokbokki|Pasteles de arroz|Corea|cilindros de arroz en salsa roja picante
pato laqueado de Pekín|Pato|China|ave de piel crujiente servida con crepes y cebolleta
mapo tofu|Tofu|China|cuajada de soja con pasta picante y pimienta de Sichuan
arroz frito de Yangzhou|Arroz|China|arroz salteado con huevo, jamón y gambas
pho bo|Carne de res|Vietnam|sopa de fideos de arroz y vacuno con anís estrellado
bánh mì|Pan tipo baguette|Vietnam|bocadillo de pan crujiente con encurtidos y cilantro
pad thai|Fideos de arroz|Tailandia|tallarines salteados con tamarindo, huevo y maní
tom yum goong|Camarones|Tailandia|sopa agripicante de crustáceos con hierba limón
nasi goreng|Arroz|Indonesia|arroz frito con salsa de soja dulce llamada kecap manis
gado-gado|Maní|Indonesia|ensalada de verduras y tofu con salsa de cacahuate
pollo tandoori|Yogur|India|ave marinada con especias y cocida en horno de barro
palak paneer|Espinaca|India|queso fresco en una crema verde de hojas
chana masala|Garbanzos|India|legumbres redondas guisadas con tomate y especias
masala dosa|Arroz|India|crepe fermentada de arroz y lenteja rellena de papa
injera tradicional|Teff|Etiopía|pan plano esponjoso y ácido elaborado con teff
shiro etíope|Harina de garbanzo|Etiopía|estofado espeso de harina de legumbres con berbere
koshari|Lentejas|Egipto|mezcla de arroz, pasta y legumbres con cebolla frita
pastela marroquí de pollo|Almendras|Marruecos|hojaldre de ave con canela, frutos secos y azúcar
harira marroquí|Garbanzos|Marruecos|sopa de tomate, garbanzos y lentejas típica del Ramadán`
 group('Gastronomía',['En la receta de #, ¿qué ingrediente empieza por #inicial?','¿Con qué país o región se asocia esta preparación: #?'],food)
 group('Gastronomía',[[2,'Cocina de #2. ¿Qué plato se describe así: #?']],food.split('\n').map(line=>{
  const [dish,,country,description]=line.split('|')
  return [description,dish,country].join('|')
 }).join('\n'))
 group("Cine y series",["¿Qué personaje aparece en «#» y empieza por #inicial?", "¿Quién figura en la dirección de «#»?", "¿En qué año se estrenó originalmente «#»?"],`Sueño de fuga|Andy Dufresne|Frank Darabont|1994
Batman: el caballero de la noche|Harvey Dent|Christopher Nolan|2008
El origen|Dom Cobb|Christopher Nolan|2010
El club de la pelea|Tyler Durden|David Fincher|1999
Tiempos violentos|Vincent Vega|Quentin Tarantino|1994
Forrest Gump|Jenny Curran|Robert Zemeckis|1994
Matrix|Neo|Lana Wachowski|1999
El señor de los anillos: La comunidad del anillo|Frodo|Peter Jackson|2001
El señor de los anillos: El retorno del rey|Aragorn|Peter Jackson|2003
El padrino|Vito Corleone|Francis Ford Coppola|1972
Batman: el caballero de la noche asciende|Bane|Christopher Nolan|2012
Interestelar|Cooper|Christopher Nolan|2014
El señor de los anillos: Las dos torres|Gollum|Peter Jackson|2002
Seven|David Mills|David Fincher|1995
Django sin cadenas|Calvin Candie|Quentin Tarantino|2012
Gladiador|Máximo Décimo Meridio|Ridley Scott|2000
Batman inicia|Ra’s al Ghul|Christopher Nolan|2005
El silencio de los inocentes|Hannibal Lecter|Jonathan Demme|1991
Bastardos sin gloria|Hans Landa|Quentin Tarantino|2009
Los Vengadores|Loki|Joss Whedon|2012
Rescatando al soldado Ryan|John Miller|Steven Spielberg|1998
Star Wars: Una nueva esperanza|Luke Skywalker|George Lucas|1977
La lista de Schindler|Oskar Schindler|Steven Spielberg|1993
El gran truco|Alfred Borden|Christopher Nolan|2006
Los infiltrados|Billy Costigan|Martin Scorsese|2006
El lobo de Wall Street|Jordan Belfort|Martin Scorsese|2013
Star Wars: El imperio contraataca|Yoda|Irvin Kershner|1980
Milagros inesperados|John Coffey|Frank Darabont|1999
El padrino II|Michael Corleone|Francis Ford Coppola|1974
La isla siniestra|Teddy Daniels|Martin Scorsese|2010
Memento|Leonard Shelby|Christopher Nolan|2000
Avatar|Jake Sully|James Cameron|2009
Belleza americana|Lester Burnham|Sam Mendes|1999
Volver al futuro|Marty McFly|Robert Zemeckis|1985
Titanic|Jack Dawson|James Cameron|1997
Guardianes de la galaxia|Groot|James Gunn|2014
Léon: el profesional|Mathilda|Luc Besson|1994
American History X|Derek Vinyard|Tony Kaye|1998
V de venganza|Evey Hammond|James McTeigue|2005
Buenos muchachos|Henry Hill|Martin Scorsese|1990
Piratas del Caribe: La maldición del Perla Negra|Jack Sparrow|Gore Verbinski|2003
Kill Bill: Vol. 1|Beatrix Kiddo|Quentin Tarantino|2003
WALL·E|EVA|Andrew Stanton|2008
Terminator 2: El juicio final|Sarah Connor|James Cameron|1991
Los sospechosos de siempre|Keyser Söze|Bryan Singer|1995
Corazón valiente|William Wallace|Mel Gibson|1995
Star Wars: El regreso del Jedi|Jabba el Hutt|Richard Marquand|1983
Buscando a Nemo|Dory|Andrew Stanton|2003
El rey león (animación tradicional)|Simba|Roger Allers|1994
Iron Man|Tony Stark|Jon Favreau|2008
The Truman Show|Truman Burbank|Peter Weir|1998
Guasón|Arthur Fleck|Todd Phillips|2019
Up: Una aventura de altura|Carl Fredricksen|Pete Docter|2009
Reservoir Dogs|Sr. Rosa|Quentin Tarantino|1992
Atrapado sin salida|Randle McMurphy|Milos Forman|1975
Eterno resplandor de una mente sin recuerdos|Clementine Kruczynski|Michel Gondry|2004
Sexto sentido|Cole Sear|M. Night Shyamalan|1999
Deadpool|Wade Wilson|Tim Miller|2016
El resplandor|Jack Torrance|Stanley Kubrick|1980
Toy Story|Buzz Lightyear|John Lasseter|1995
Indiana Jones y los cazadores del arca perdida|Marion Ravenwood|Steven Spielberg|1981
Mad Max: Furia en el camino|Furiosa|George Miller|2015
Parque Jurásico|Alan Grant|Steven Spielberg|1993
Mente indomable|Will Hunting|Gus Van Sant|1997
Star Wars: El despertar de la Fuerza|Rey|J.J. Abrams|2015
Perdida (Gone Girl)|Amy Dunne|David Fincher|2014
Sin lugar para los débiles|Anton Chigurh|Ethan Coen|2007
Una mente brillante|John Nash|Ron Howard|2001
Avengers: Infinity War|Thanos|Anthony Russo|2018
Atrápame si puedes|Frank Abagnale Jr.|Steven Spielberg|2002
Monsters, Inc.|Mike Wazowski|Pete Docter|2001
Avengers: Endgame|Steve Rogers|Anthony Russo|2019
Terminator|Kyle Reese|James Cameron|1984
Slumdog Millionaire|Jamal Malik|Danny Boyle|2008
Duro de matar|John McClane|John McTiernan|1988
Alien: el octavo pasajero|Ellen Ripley|Ridley Scott|1979
Snatch|Mickey O’Neil|Guy Ritchie|2000
Gravedad|Ryan Stone|Alfonso Cuarón|2013
Réquiem por un sueño|Harry Goldfarb|Darren Aronofsky|2000
Harry Potter y las reliquias de la muerte: parte 2|Hermione Granger|David Yates|2011
Intouchables|Driss|Olivier Nakache|2011
Misión rescate (The Martian)|Mark Watney|Ridley Scott|2015
La naranja mecánica|Alex DeLarge|Stanley Kubrick|1971
El hobbit: Un viaje inesperado|Bilbo Bolsón|Peter Jackson|2012
Toy Story 3|Lotso|Lee Unkrich|2010
Caracortada (con Al Pacino)|Tony Montana|Brian De Palma|1983
Donnie Darko|Frank, el conejo|Richard Kelly|2001
Sin City|Marv|Frank Miller|2005
Capitán América: El soldado del invierno|Bucky Barnes|Anthony Russo|2014
300|Leónidas|Zack Snyder|2006
El gran Lebowski|El Nota|Joel Coen|1998
El pianista|Władysław Szpilman|Roman Polanski|2002
Taxi Driver|Travis Bickle|Martin Scorsese|1976
Gran Torino|Walt Kowalski|Clint Eastwood|2008
Whiplash|Terence Fletcher|Damien Chazelle|2014
¿Qué pasó ayer?|Alan Garner|Todd Phillips|2009
El gran hotel Budapest|Gustave H.|Wes Anderson|2014
El renacido|Hugh Glass|Alejandro G. Iñárritu|2015
Amélie|Amélie Poulain|Jean-Pierre Jeunet|2001
El cisne negro|Nina Sayers|Darren Aronofsky|2010
Ciudad de Dios|Buscapé|Fernando Meirelles|2002
Blade Runner|Rick Deckard|Ridley Scott|1982
Indiana Jones y la última cruzada|Henry Jones Sr.|Steven Spielberg|1989
12 hombres en pugna (con Henry Fonda)|El jurado número 8|Sidney Lumet|1957
El bueno, el malo y el feo|Tuco|Sergio Leone|1966`)
 group('Videojuegos',['¿Qué personaje aparece en el videojuego «#» y empieza por #inicial?','¿Qué estudio o creador desarrolló originalmente «#»?','¿En qué año se lanzó por primera vez «#»?'],`
Super Mario Bros.|Luigi|Nintendo|1985
Super Mario World|Yoshi|Nintendo|1990
Super Mario 64|Peach|Nintendo|1996
Super Mario Sunshine|Bowser Jr.|Nintendo|2002
Super Mario Galaxy|Rosalina|Nintendo|2007
Super Mario Odyssey|Cappy|Nintendo|2017
Donkey Kong Country|Diddy Kong|Rare|1994
Donkey Kong 64|Tiny Kong|Rare|1999
Banjo-Kazooie|Gruntilda|Rare|1998
Conker’s Bad Fur Day|Berri|Rare|2001
The Legend of Zelda: Ocarina of Time|Link|Nintendo|1998
The Legend of Zelda: Majora’s Mask|Skull Kid|Nintendo|2000
The Legend of Zelda: The Wind Waker|Tetra|Nintendo|2002
The Legend of Zelda: Twilight Princess|Midna|Nintendo|2006
The Legend of Zelda: Breath of the Wild|Mipha|Nintendo|2017
The Legend of Zelda: Tears of the Kingdom|Rauru|Nintendo|2023
Metroid Prime|Samus Aran|Retro Studios|2002
Metroid Dread|Pico de Cuervo|MercurySteam|2021
Pokémon Rojo y Verde (Japón)|Pikachu|Game Freak|1996
Pokémon Oro y Plata|Chikorita|Game Freak|1999
Pokémon Rubí y Zafiro|Mudkip|Game Freak|2002
Pokémon Diamante y Perla|Piplup|Game Freak|2006
Pokémon Negro y Blanco|Snivy|Game Freak|2010
Pokémon X e Y|Froakie|Game Freak|2013
Pokémon Sol y Luna|Rowlet|Game Freak|2016
Pokémon Espada y Escudo|Scorbunny|Game Freak|2019
Pokémon Escarlata y Púrpura|Sprigatito|Game Freak|2022
Sonic the Hedgehog (Mega Drive)|Dr. Robotnik|Sonic Team|1991
Sonic Adventure|Big the Cat|Sonic Team|1998
Sonic Adventure 2|Shadow|Sonic Team|2001
Sonic Frontiers|Sage|Sonic Team|2022
Persona 3|Aigis|Atlus|2006
Persona 4|Chie Satonaka|Atlus|2008
Persona 5|Morgana|Atlus|2016
Final Fantasy VI|Terra Branford|Square|1994
Final Fantasy VII|Cloud Strife|Square|1997
Final Fantasy VIII|Squall Leonhart|Square|1999
Final Fantasy IX|Vivi|Square|2000
Final Fantasy X|Tidus|Square|2001
Chrono Trigger|Crono|Square|1995
Kingdom Hearts|Sora|Square|2002
Resident Evil (PlayStation)|Jill Valentine|Capcom|1996
Resident Evil 2 (PlayStation)|Claire Redfield|Capcom|1998
Resident Evil 4 (GameCube)|Leon S. Kennedy|Capcom|2005
Resident Evil Village|Lady Dimitrescu|Capcom|2021
Devil May Cry|Dante|Capcom|2001
Street Fighter II: The World Warrior|Chun-Li|Capcom|1991
Mega Man X|Zero|Capcom|1993
Ace Attorney: Phoenix Wright (GBA japonés)|Miles Edgeworth|Capcom|2001
Metal Gear Solid|Solid Snake|Konami|1998
Metal Gear Solid 3: Snake Eater|The Boss|Konami|2004
Silent Hill 2 (PS2)|James Sunderland|Konami|2001
Castlevania: Symphony of the Night|Alucard|Konami|1997
Dark Souls|Solaire de Astora|FromSoftware|2011
Bloodborne|Gehrman|FromSoftware|2015
Sekiro: Shadows Die Twice|Lobo|FromSoftware|2019
Elden Ring|Malenia|FromSoftware|2022
Crash Bandicoot (PlayStation)|Neo Cortex|Naughty Dog|1996
Jak and Daxter: The Precursor Legacy|Samos|Naughty Dog|2001
Uncharted: Drake’s Fortune|Nathan Drake|Naughty Dog|2007
The Last of Us|Ellie|Naughty Dog|2013
The Last of Us Part II|Abby Anderson|Naughty Dog|2020
God of War (PS2)|Kratos|Santa Monica Studio|2005
God of War Ragnarök|Atreus|Santa Monica Studio|2022
Horizon Zero Dawn|Aloy|Guerrilla Games|2017
Ghost of Tsushima|Jin Sakai|Sucker Punch|2020
Marvel’s Spider-Man (PS4)|Peter Parker|Insomniac Games|2018
Ratchet & Clank: Rift Apart|Rivet|Insomniac Games|2021
Spyro the Dragon|Sparx|Insomniac Games|1998
Halo: Combat Evolved|Jefe Maestro|Bungie|2001
Halo 2|Cortana|Bungie|2004
Gears of War|Marcus Fenix|Epic Games|2006
Half-Life|Gordon Freeman|Valve|1998
Half-Life 2|Alyx Vance|Valve|2004
Portal|GLaDOS|Valve|2007
Portal 2|Wheatley|Valve|2011
Left 4 Dead 2|Ellis|Valve|2009
Team Fortress 2|Spy|Valve|2007
Grand Theft Auto III|Claude|Rockstar North|2001
Grand Theft Auto: Vice City|Tommy Vercetti|Rockstar North|2002
Grand Theft Auto: San Andreas|Carl Johnson|Rockstar North|2004
Grand Theft Auto IV|Niko Bellic|Rockstar North|2008
Grand Theft Auto V|Trevor Philips|Rockstar North|2013
Red Dead Redemption|John Marston|Rockstar San Diego|2010
The Witcher 3: Wild Hunt|Geralt de Rivia|CD Projekt Red|2015
Cyberpunk 2077|Johnny Silverhand|CD Projekt Red|2020
Mass Effect|Comandante Shepard|BioWare|2007
Dragon Age: Origins|Morrigan|BioWare|2009
Baldur’s Gate 3 (versión completa)|Astarion|Larian Studios|2023
The Elder Scrolls V: Skyrim|Alduin|Bethesda Game Studios|2011
Fallout 3|Moira Brown|Bethesda Game Studios|2008
Fallout: New Vegas|Benny|Obsidian Entertainment|2010
Assassin’s Creed II|Ezio Auditore|Ubisoft Montreal|2009
Far Cry 3|Vaas Montenegro|Ubisoft Montreal|2012
Watch Dogs|Aiden Pearce|Ubisoft Montreal|2014
Batman: Arkham Asylum|Joker|Rocksteady Studios|2009
BioShock Infinite|Elizabeth|Irrational Games|2013
Tomb Raider (primer juego de la saga)|Lara Croft|Core Design|1996
Hollow Knight|Hornet|Team Cherry|2017
Hades (versión 1.0)|Zagreo|Supergiant Games|2020
Cuphead|Mugman|Studio MDHR|2017
Undertale|Sans|Toby Fox|2015
Stardew Valley|Abigail|ConcernedApe|2016
League of Legends|Ashe|Riot Games|2009
Valorant|Jett|Riot Games|2020
Overwatch|Tracer|Blizzard Entertainment|2016
Warcraft III: Reign of Chaos|Arthas|Blizzard Entertainment|2002
StarCraft|Sarah Kerrigan|Blizzard Entertainment|1998
Diablo II|Deckard Cain|Blizzard Entertainment|2000`)
 group("Música",[[1, "¿Qué artista o grupo publicó el álbum «#» en #2?"], [2, "¿En qué año salió el álbum «#» de #1?"]],`Pet Sounds|The Beach Boys|1966
Blue|Joni Mitchell|1971
Songs in the Key of Life|Stevie Wonder|1976
Abbey Road|The Beatles|1969
Nevermind|Nirvana|1991
Rumours|Fleetwood Mac|1977
Purple Rain|Prince|1984
Blood on the Tracks|Bob Dylan|1975
Revolver|The Beatles|1966
Thriller|Michael Jackson|1982
I Never Loved a Man the Way I Love You|Aretha Franklin|1967
Exile on Main St.|Rolling Stones|1972
London Calling|The Clash|1979
My Beautiful Dark Twisted Fantasy|Kanye West|2010
Highway 61 Revisited|Bob Dylan|1965
To Pimp a Butterfly|Kendrick Lamar|2015
Kid A|Radiohead|2000
Born to Run|Bruce Springsteen|1975
Sgt. Pepper's Lonely Hearts Club Band|The Beatles|1967
Tapestry|Carole King|1971
Lemonade|Beyoncé|2016
Back to Black|Amy Winehouse|2006
Innervisions|Stevie Wonder|1973
Rubber Soul|The Beatles|1965
Off the Wall|Michael Jackson|1979
The Chronic|Dr. Dre|1992
Blonde on Blonde|Bob Dylan|1966
The Rise and Fall of Ziggy Stardust and the Spiders From Mars|David Bowie|1972
Let It Bleed|Rolling Stones|1969
OK Computer|Radiohead|1997
Sign O' The Times|Prince|1987
Graceland|Paul Simon|1986
The Blueprint|Jay-Z|2001
Station to Station|David Bowie|1976
The Dark Side of the Moon|Pink Floyd|1973
Talking Book|Stevie Wonder|1972
Appetite for Destruction|Guns N' Roses|1987
Reasonable Doubt|Jay-Z|1996
The College Dropout|Kanye West|2004
Lady Soul|Aretha Franklin|1968
Who's Next|The Who|1971
Back in Black|AC/DC|1980
Plastic Ono Band|John Lennon|1970
Hunky Dory|David Bowie|1971
Darkness on the Edge of Town|Bruce Springsteen|1978
Take Care|Drake|2011
Master of Puppets|Metallica|1986
Red|Taylor Swift|2012
Sticky Fingers|Rolling Stones|1971
Court and Spark|Joni Mitchell|1974
Control|Janet Jackson|1986
Goodbye Yellow Brick Road|Elton John|1973
The Queen Is Dead|The Smiths|1986
Is This It|The Strokes|2001
good kid, m.A.A.d city|Kendrick Lamar|2012
Disintegration|The Cure|1989
Late Registration|Kanye West|2005
Hotel California|Eagles|1976
Achtung Baby|U2|1991
Modern Sounds in Country and Western Music|Ray Charles|1962
A Night at the Opera|Queen|1975
The Wall|Pink Floyd|1979
1999|Prince|1982
Hejira|Joni Mitchell|1976
The Joshua Tree|U2|1987
Born in the U.S.A.|Bruce Springsteen|1984
Physical Graffiti|Led Zeppelin|1975
Nebraska|Bruce Springsteen|1982
The Black Album|Jay-Z|2003
In Utero|Nirvana|1993
DAMN|Kendrick Lamar|2017
Bringing It All Back Home|Bob Dylan|1965`)
 group('Música',['¿En qué país o territorio nació #?',[1,'¿Qué artista grabó el álbum «#2»?',0,2], '¿Cuál es el año de nacimiento de #?'],`
Shakira|Colombia|Pies descalzos|1977
Juanes|Colombia|Un día normal|1972
Carlos Vives|Colombia|Clásicos de la provincia|1961
Karol G|Colombia|Mañana será bonito|1991
J Balvin|Colombia|Colores|1985
Maluma|Colombia|F.A.M.E.|1994
Feid|Colombia|Feliz cumpleaños Ferxxo|1992
Camilo Echeverry|Colombia|Por primera vez|1994
Fonseca|Colombia|Corazón|1979
Sebastián Yatra|Colombia|Dharma|1994
Luis Miguel|Puerto Rico|Romance|1970
Juan Gabriel|México|Recuerdos II|1950
José José|México|Secretos|1948
Vicente Fernández|México|Para siempre|1940
Alejandro Fernández|México|Me estoy enamorando|1971
Natalia Lafourcade|México|Hasta la raíz|1984
Julieta Venegas|Estados Unidos|Limón y sal|1970
Thalía|México|Amor a la mexicana|1971
Paulina Rubio|México|La chica dorada|1971
Marco Antonio Solís|México|Trozos de mi alma|1959
Charly García|Argentina|Clics modernos|1951
Gustavo Cerati|Argentina|Bocanada|1959
Fito Páez|Argentina|El amor después del amor|1963
Andrés Calamaro|Argentina|Honestidad brutal|1961
Mercedes Sosa|Argentina|Cantora, un viaje íntimo|1935
Diego Torres|Argentina|Un mundo diferente|1971
Nathy Peluso|Argentina|Calambre|1995
Trueno|Argentina|Bien o mal|2002
Duki|Argentina|Desde el fin del mundo|1996
Nicki Nicole|Argentina|Alma|2000
Mon Laferte|Chile|La trenza|1983
Violeta Parra|Chile|Las últimas composiciones|1917
Víctor Jara|Chile|Pongo en tus manos abiertas|1932
Jorge Drexler|Uruguay|Salvavidas de hielo|1964
Juan Luis Guerra|República Dominicana|Bachata rosa|1957
Romeo Santos|Estados Unidos|Fórmula, vol. 1|1981
Marc Anthony|Estados Unidos|3.0|1968
Celia Cruz|Cuba|Regalo del alma|1925
Gloria Estefan|Cuba|Mi tierra|1957
Rubén Blades|Panamá|Buscando América|1948
Ricardo Arjona|Guatemala|Historias|1964
Gian Marco Zignago|Perú|Resucitar|1970
Susana Baca|Perú|Espíritu vivo|1944
Chabuca Granda|Perú||1920
Pedro Suárez-Vértiz|Perú|Póntelo en la lengua|1969
Daniela Darcourt|Perú||1996
Eva Ayllón|Perú||1956
Bad Bunny|Puerto Rico|Un verano sin ti|1994
Daddy Yankee|Puerto Rico|Barrio fino|1977
Ricky Martin|Puerto Rico|Vuelve|1971
Luis Fonsi|Puerto Rico|Vida|1978
Rosalía|España|El mal querer|1992
Alejandro Sanz|España|Más|1968
Enrique Iglesias|España|Escape|1975
Joaquín Sabina|España|19 días y 500 noches|1949
Pablo Alborán|España|Terral|1989
David Bisbal|España|Corazón latino|1979
Laura Pausini|Italia|Las cosas que vives|1974
Eros Ramazzotti|Italia||1963
Andrea Bocelli|Italia||1958
Adele|Reino Unido|25|1988
Ed Sheeran|Reino Unido||1991
Dua Lipa|Reino Unido|Future Nostalgia|1995
Harry Styles|Reino Unido|Fine Line|1994
Elton John|Reino Unido||1947
Paul McCartney|Reino Unido||1942
John Lennon|Reino Unido||1940
David Bowie|Reino Unido||1947
Amy Winehouse|Reino Unido||1983
Mick Jagger|Reino Unido||1943
Rihanna|Barbados|Anti|1988
Beyoncé|Estados Unidos||1981
Taylor Swift|Estados Unidos||1989
Katy Perry|Estados Unidos|Teenage Dream|1984
Ariana Grande|Estados Unidos|Sweetener|1993
Lady Gaga|Estados Unidos|The Fame|1986
Selena Gomez|Estados Unidos|Rare|1992
Miley Cyrus|Estados Unidos|Bangerz|1992
Bruno Mars|Estados Unidos|24K Magic|1985
Elvis Presley|Estados Unidos||1935
Madonna|Estados Unidos||1958
Whitney Houston|Estados Unidos||1963
Michael Jackson|Estados Unidos||1958
Prince|Estados Unidos||1958
Bob Dylan|Estados Unidos||1941
Eminem|Estados Unidos|Recovery|1972
Billie Eilish|Estados Unidos|Happier Than Ever|2001
Olivia Rodrigo|Estados Unidos|Sour|2003
Justin Bieber|Canadá|Purpose|1994
The Weeknd|Canadá|After Hours|1990
Céline Dion|Canadá||1968
Drake|Canadá||1986
Avril Lavigne|Canadá|Let Go|1984
Shawn Mendes|Canadá|Illuminate|1998
Bob Marley|Jamaica||1945
Kylie Minogue|Australia|Fever|1968
Sia|Australia|This Is Acting|1975
Lorde|Nueva Zelanda|Melodrama|1996
Anitta|Brasil|Versions of Me|1993
Caetano Veloso|Brasil||1942
Gilberto Gil|Brasil||1942
João Gilberto|Brasil||1931
Björk|Islandia|Homogenic|1965
Stromae|Bélgica|Racine carrée|1985`)
 group('Historia',['¿En qué continente ocurrió #?','¿Qué figura histórica de inicial #inicial se relaciona con #?','¿En qué año tuvo lugar #?'],`
la coronación imperial de Carlomagno|Europa||800
la batalla de Hastings|Europa|Guillermo el Conquistador|1066
la toma de Jerusalén por los cruzados en la primera cruzada|Asia|Godofredo de Bouillón|1099
la reconquista musulmana de Jerusalén tras la batalla de Hattin|Asia|Saladino|1187
la proclamación del fundador del Imperio mongol como gran kan|Asia|Gengis Kan|1206
la concesión de la Carta Magna en Runnymede|Europa|Juan sin Tierra|1215
la fundación tradicional de México-Tenochtitlan|América||1325
la batalla de Azincourt|Europa|Enrique V de Inglaterra|1415
el levantamiento del sitio de Orleans durante la guerra de los Cien Años|Europa|Juana de Arco|1429
la caída de Constantinopla en manos otomanas|Europa|Mehmed II|1453
la toma de Granada por los Reyes Católicos|Europa|Isabel de Castilla|1492
la llegada de la primera expedición colombina a Guanahaní|América|Cristóbal Colón|1492
la firma del Tratado de Tordesillas|Europa||1494
la llegada de la expedición portuguesa a Calicut por el cabo de Buena Esperanza|Asia|Vasco da Gama|1498
la llegada de la flota portuguesa a la costa de Brasil|América|Pedro Álvares Cabral|1500
la llegada europea al mar del Sur tras cruzar el istmo de Panamá|América|Vasco Núñez de Balboa|1513
la difusión de las 95 tesis de Wittenberg|Europa|Martín Lutero|1517
la batalla de Mactán|Asia|Fernando de Magallanes|1521
la caída de Tenochtitlan ante las fuerzas hispano-indígenas|América|Hernán Cortés|1521
la llegada de la nave Victoria a Sanlúcar al completar la primera circunnavegación|Europa|Juan Sebastián Elcano|1522
la captura del inca en Cajamarca por los españoles|América|Atahualpa|1532
la fundación española de Lima|América|Francisco Pizarro|1535
la fundación española de Santiago de Chile|América|Pedro de Valdivia|1541
el inicio del Concilio de Trento|Europa|Pablo III|1545
la coronación de la última monarca Tudor|Europa|Isabel I de Inglaterra|1559
la ejecución del último inca de Vilcabamba|América|Túpac Amaru I|1572
la derrota de la Armada Invencible enviada contra Inglaterra|Europa|Felipe II de España|1588
la promulgación del Edicto de Nantes|Europa|Enrique IV de Francia|1598
el establecimiento del shogunato de Edo|Asia|Tokugawa Ieyasu|1603
el juicio de la Inquisición romana al defensor del heliocentrismo que abjuró en Roma|Europa|Galileo Galilei|1633
la firma de la Paz de Westfalia|Europa||1648
la ejecución del rey inglés tras las guerras civiles inglesas|Europa|Carlos I de Inglaterra|1649
la fundación de San Petersburgo|Europa|Pedro el Grande|1703
el acceso al trono de España del primer Borbón|Europa|Felipe V|1700
el inicio del movimiento rebelde de Tinta contra el poder virreinal|América|Túpac Amaru II|1780
la declaración de independencia de las Trece Colonias|América|Thomas Jefferson|1776
el motín del té de Boston|América|Samuel Adams|1773
la toma de la Bastilla|Europa|Luis XVI|1789
el juramento del primer presidente de Estados Unidos en Nueva York|América|George Washington|1789
el comienzo de la rebelión de esclavos de Saint-Domingue que llevó a la independencia haitiana|América|Toussaint Louverture|1791
la ejecución en París de la última reina consorte del Antiguo Régimen francés|Europa|María Antonieta|1793
la proclamación de la independencia de Haití|América|Jean-Jacques Dessalines|1804
la coronación del primer emperador de los franceses en Notre Dame|Europa|Napoleón Bonaparte|1804
el grito de Dolores|América|Miguel Hidalgo|1810
la Revolución de Mayo en Buenos Aires|América|Cornelio Saavedra|1810
la declaración de independencia venezolana de julio en Caracas|América|Francisco de Miranda|1811
la batalla de Waterloo|Europa|Duque de Wellington|1815
la declaración de independencia en el Congreso de Tucumán|América|Francisco Narciso de Laprida|1816
la batalla de Chacabuco|América|Bernardo O’Higgins|1817
la batalla de Maipú|América|José de San Martín|1818
la batalla de Boyacá|América|Simón Bolívar|1819
la entrada del Ejército Trigarante en Ciudad de México|América|Agustín de Iturbide|1821
la proclamación de la independencia del Perú en Lima|América|José de San Martín|1821
la declaración de independencia brasileña a orillas del Ipiranga|América|Pedro I de Brasil|1822
la batalla de Pichincha|América|Antonio José de Sucre|1822
la entrevista de Guayaquil entre los libertadores|América||1822
la batalla de Junín durante la independencia peruana|América|Simón Bolívar|1824
la batalla de Ayacucho|América|Antonio José de Sucre|1824
la declaración de independencia de Bolivia|América||1825
la abolición de la esclavitud decretada en Huancayo|América|Ramón Castilla|1854
la batalla de Gettysburg|América|Robert E. Lee|1863
la rendición confederada de Appomattox|América|Ulysses S. Grant|1865
el asesinato del presidente de Estados Unidos en el teatro Ford|América|Abraham Lincoln|1865
la restauración Meiji|Asia|Mutsuhito|1868
la proclamación del Imperio alemán en Versalles|Europa|Otto von Bismarck|1871
el combate naval de Angamos|América|Miguel Grau|1879
la batalla de Arica de la guerra del Pacífico|América|Francisco Bolognesi|1880
la firma del Tratado de Ancón|América|Miguel Iglesias|1883
la inauguración de la torre Eiffel|Europa|Gustave Eiffel|1889
la proclamación de la república en Brasil|América|Deodoro da Fonseca|1889
la apertura de los primeros Juegos Olímpicos modernos en Atenas|Europa|Pierre de Coubertin|1896
la batalla de Adua en la primera guerra ítalo-etíope|África|Menelik II|1896
el primer vuelo motorizado de los hermanos Wright en Carolina del Norte|América|Orville Wright|1903
la fundación de la Mancomunidad de Australia|Oceanía|Edmund Barton|1901
el inicio de la Revolución mexicana con el llamado del Plan de San Luis|América|Francisco I. Madero|1910
la llegada de la primera expedición al Polo Sur|Antártida|Roald Amundsen|1911
la inauguración del canal de Panamá|América||1914
el atentado de Sarajevo que desencadenó la Primera Guerra Mundial|Europa|Francisco Fernando de Austria|1914
la Revolución de Octubre en Petrogrado|Europa|Lenin|1917
la firma del armisticio de Compiègne que puso fin a los combates de la Primera Guerra Mundial|Europa||1918
la firma del Tratado de Versalles tras la Primera Guerra Mundial|Europa|Woodrow Wilson|1919
el descubrimiento de la tumba de Tutankamón en el Valle de los Reyes|África|Howard Carter|1922
la marcha sobre Roma de los fascistas italianos|Europa|Benito Mussolini|1922
la proclamación de la República de Turquía en Ankara|Asia|Mustafá Kemal Atatürk|1923
la marcha de la sal hasta Dandi|Asia|Mahatma Gandhi|1930
la proclamación de la Segunda República española|Europa|Niceto Alcalá-Zamora|1931
el inicio de la invasión alemana de Polonia en la Segunda Guerra Mundial|Europa|Adolf Hitler|1939
el desembarco aliado de Normandía|Europa|Dwight Eisenhower|1944
la conferencia de Yalta|Europa|Winston Churchill|1945
la firma de la Carta de las Naciones Unidas en San Francisco|América||1945
la rendición de Japón a bordo del USS Missouri en la bahía de Tokio|Asia|Douglas MacArthur|1945
la independencia de India y el inicio de su primer gobierno independiente|Asia|Jawaharlal Nehru|1947
la proclamación de la República Popular China|Asia|Mao Zedong|1949
la victoria del Viet Minh en Dien Bien Phu|Asia|Vo Nguyen Giap|1954
el boicot de autobuses de Montgomery iniciado tras una detención|América|Rosa Parks|1955
la independencia de Ghana del Reino Unido|África|Kwame Nkrumah|1957
el triunfo de la Revolución cubana y la huida de Batista|América|Fidel Castro|1959
la fundación de Brasilia como capital federal|América|Juscelino Kubitschek|1960
la construcción inicial del muro de Berlín|Europa|Walter Ulbricht|1961
la marcha sobre Washington por el trabajo y la libertad|América|Martin Luther King Jr.|1963
el asesinato del presidente estadounidense en Dallas|América|John F. Kennedy|1963
la Primavera de Praga|Europa|Alexander Dubček|1968
el golpe de Estado contra el gobierno de Salvador Allende|América|Augusto Pinochet|1973
la Revolución de los Claveles|Europa|Otelo Saraiva de Carvalho|1974
la revolución iraní que derrocó al sah|Asia|Ruhollah Jomeini|1979
la firma del acuerdo para devolver Hong Kong a China|Asia|Margaret Thatcher|1984
la caída del muro de Berlín|Europa||1989
la reunificación alemana formal|Europa|Helmut Kohl|1990
la liberación del futuro primer presidente negro de Sudáfrica tras 27 años preso|África|Nelson Mandela|1990
la disolución formal de la Unión Soviética en Moscú|Europa|Mijaíl Gorbachov|1991
la firma del Tratado de Maastricht|Europa||1992
el traspaso de Hong Kong a China|Asia||1997
la devolución del canal de Panamá a la administración panameña|América|Mireya Moscoso|1999
la elección del primer presidente afroamericano de Estados Unidos|América|Barack Obama|2008
el inicio del pontificado del primer papa latinoamericano en Roma|Europa|Francisco|2013`)
 group('Cultura general',['¿En qué idioma se escribió originalmente «#»?','¿Quién escribió «#»?','¿En qué año se publicó por primera vez «#»?'],`
Don Quijote de la Mancha (primera parte)|Español|Miguel de Cervantes|1605
Cien años de soledad|Español|Gabriel García Márquez|1967
El amor en los tiempos del cólera|Español|Gabriel García Márquez|1985
La ciudad y los perros|Español|Mario Vargas Llosa|1963
La casa verde|Español|Mario Vargas Llosa|1966
Rayuela|Español|Julio Cortázar|1963
Ficciones|Español|Jorge Luis Borges|1944
El Aleph (libro de relatos)|Español|Jorge Luis Borges|1949
La casa de los espíritus|Español|Isabel Allende|1982
Pedro Páramo|Español|Juan Rulfo|1955
Como agua para chocolate|Español|Laura Esquivel|1989
La sombra del viento|Español|Carlos Ruiz Zafón|2001
El túnel|Español|Ernesto Sabato|1948
La tregua (novela uruguaya)|Español|Mario Benedetti|1960
Veinte poemas de amor y una canción desesperada|Español|Pablo Neruda|1924
Trilce|Español|César Vallejo|1922
Los ríos profundos|Español|José María Arguedas|1958
El mundo es ancho y ajeno|Español|Ciro Alegría|1941
Aves sin nido|Español|Clorinda Matto de Turner|1889
Doña Bárbara|Español|Rómulo Gallegos|1929
Orgullo y prejuicio|Inglés|Jane Austen|1813
Frankenstein|Inglés|Mary Shelley|1818
Jane Eyre|Inglés|Charlotte Brontë|1847
Cumbres borrascosas|Inglés|Emily Brontë|1847
Moby Dick|Inglés|Herman Melville|1851
Alicia en el país de las maravillas|Inglés|Lewis Carroll|1865
La isla del tesoro (edición en libro)|Inglés|Robert Louis Stevenson|1883
El retrato de Dorian Gray (versión en revista)|Inglés|Oscar Wilde|1890
Drácula|Inglés|Bram Stoker|1897
El maravilloso mago de Oz|Inglés|L. Frank Baum|1900
El gran Gatsby|Inglés|F. Scott Fitzgerald|1925
Un mundo feliz|Inglés|Aldous Huxley|1932
El hobbit|Inglés|J. R. R. Tolkien|1937
Rebelión en la granja|Inglés|George Orwell|1945
1984|Inglés|George Orwell|1949
El guardián entre el centeno|Inglés|J. D. Salinger|1951
El viejo y el mar|Inglés|Ernest Hemingway|1952
Fahrenheit 451|Inglés|Ray Bradbury|1953
El señor de las moscas|Inglés|William Golding|1954
Matar a un ruiseñor|Inglés|Harper Lee|1960
Dune (primera edición en libro)|Inglés|Frank Herbert|1965
Carrie|Inglés|Stephen King|1974
El cuento de la criada|Inglés|Margaret Atwood|1985
Harry Potter y la piedra filosofal|Inglés|J. K. Rowling|1997
Los juegos del hambre|Inglés|Suzanne Collins|2008
Los miserables|Francés|Victor Hugo|1862
Los tres mosqueteros|Francés|Alexandre Dumas|1844
Madame Bovary (edición en libro)|Francés|Gustave Flaubert|1857
Viaje al centro de la Tierra|Francés|Julio Verne|1864
El principito|Francés|Antoine de Saint-Exupéry|1943
El extranjero|Francés|Albert Camus|1942
El segundo sexo|Francés|Simone de Beauvoir|1949
Crimen y castigo|Ruso|Fiódor Dostoyevski|1866
Anna Karénina|Ruso|León Tolstói|
La metamorfosis de Gregor Samsa|Alemán|Franz Kafka|1915
Siddhartha|Alemán|Hermann Hesse|1922
La montaña mágica|Alemán|Thomas Mann|1924
El nombre de la rosa|Italiano|Umberto Eco|1980
Si esto es un hombre|Italiano|Primo Levi|1947
Ensayo sobre la ceguera|Portugués|José Saramago|1995
El alquimista (novela sobre el pastor Santiago)|Portugués|Paulo Coelho|1988
Tokio blues|Japonés|Haruki Murakami|1987
El arte de la guerra|Chino|Sun Tzu|
La Odisea|Griego|Homero|
La Eneida|Latín|Virgilio|
La divina comedia|Italiano|Dante Alighieri|`)
 facts('Cultura general',0,'¿Qué oficio o profesión se dedica principalmente a #?',`elaborar pan|Panadero
trabajar la madera y fabricar muebles|Carpintero
reparar tuberías de agua|Fontanero
instalar circuitos eléctricos|Electricista
tratar la salud de los dientes|Dentista
atender a animales enfermos|Veterinario
cultivar la tierra|Agricultor
apagar incendios|Bombero
preparar y dispensar medicamentos|Farmacéutico
diseñar edificios|Arquitecto
estudiar los astros|Astrónomo
estudiar fósiles|Paleontólogo
investigar restos materiales de civilizaciones|Arqueólogo
elaborar mapas|Cartógrafo
traducir conversaciones en tiempo real|Intérprete
dirigir una orquesta|Director de orquesta
reparar calzado|Zapatero
confeccionar trajes a medida|Sastre
pilotear aviones|Piloto
mediar en un partido aplicando el reglamento|Árbitro
trabajar metales preciosos y joyas|Orfebre
atender y organizar una biblioteca|Bibliotecario
estudiar los fenómenos atmosféricos|Meteorólogo
cultivar y cuidar colmenas de abejas|Apicultor
elaborar objetos de barro al torno|Alfarero
reparar relojes|Relojero
tratar enfermedades de la piel|Dermatólogo
tratar enfermedades del corazón|Cardiólogo
atender la salud infantil|Pediatra
estudiar a las aves|Ornitólogo
estudiar las plantas|Botánico
estudiar los insectos|Entomólogo
guiar a los visitantes de un destino turístico|Guía turístico
preparar cafés en una cafetería especializada|Barista
aconsejar sobre vinos en un restaurante|Sumiller
representar a un acusado ante el juez|Abogado
escribir guiones de cine|Guionista
crear pasos y secuencias de danza|Coreógrafo
componer obras musicales|Compositor
reparar motores de automóviles|Mecánico
interpretar personajes sobre un escenario|Actor
extraer minerales en una mina|Minero`)
 group("Cultura general",[[2, "¿En qué año recibió # el Nobel de Literatura?"]],`Harry Martinson|1974
Eugenio Montale|1975
Saul Bellow|1976
Vicente Aleixandre|1977
Isaac Bashevis Singer|1978
Odysseus Elytis|1979
Czesław Miłosz|1980
Elias Canetti|1981
Gabriel García Márquez|1982
William Golding|1983
Jaroslav Seifert|1984
Claude Simon|1985
Wole Soyinka|1986
Joseph Brodsky|1987
Naguib Mahfouz|1988
Camilo José Cela|1989
Octavio Paz|1990
Nadine Gordimer|1991
Derek Walcott|1992
Toni Morrison|1993
Kenzaburo Oe|1994
Seamus Heaney|1995
Wisława Szymborska|1996
Dario Fo|1997
José Saramago|1998
Günter Grass|1999
Gao Xingjian|2000
V. S. Naipaul|2001
Imre Kertész|2002
J. M. Coetzee|2003
Elfriede Jelinek|2004
Harold Pinter|2005
Orhan Pamuk|2006
Doris Lessing|2007
Jean-Marie Gustave Le Clézio|2008
Herta Müller|2009
Mario Vargas Llosa|2010
Tomas Tranströmer|2011
Mo Yan|2012
Alice Munro|2013
Patrick Modiano|2014
Svetlana Alexievich|2015
Bob Dylan|2016
Kazuo Ishiguro|2017
Olga Tokarczuk|2018
Peter Handke|2019
Louise Glück|2020
Abdulrazak Gurnah|2021
Annie Ernaux|2022
Jon Fosse|2023`)
 facts('Ciencia',0,'¿Qué parte del cuerpo humano #?',`bombea la sangre|Corazón
filtra la sangre y forma la orina|Riñón
produce la bilis|Hígado
almacena la bilis|Vesícula biliar
produce insulina|Páncreas
almacena la orina antes de expulsarla|Vejiga
conecta la garganta con el estómago|Esófago
contiene los alvéolos respiratorios|Pulmón
se contrae bajo los pulmones al inspirar|Diafragma
tiene papilas gustativas en su superficie|Lengua
detecta la luz dentro del ojo|Retina
regula el diámetro de la pupila|Iris
vibra al recibir las ondas sonoras en el oído medio|Tímpano
protege el cerebro con una caja ósea|Cráneo
es el hueso del muslo|Fémur
es el hueso situado delante de la rodilla|Rótula
es el hueso largo del brazo entre hombro y codo|Húmero
forma el puente óseo entre el esternón y el hombro|Clavícula
es el hueso móvil de la parte inferior de la boca|Mandíbula
cubre el cuerpo y contiene glándulas sudoríparas|Piel
es la sede principal del pensamiento consciente|Cerebro
coordina el equilibrio y la precisión del movimiento|Cerebelo
transporta el oxígeno mediante glóbulos rojos|Sangre
produce ácido clorhídrico para la digestión|Estómago
absorbe la mayor parte de los nutrientes de los alimentos|Intestino delgado
contiene las cuerdas vocales|Laringe
se divide en los dos bronquios principales|Tráquea
es la arteria más grande que sale del corazón|Aorta
es el conducto que lleva orina de un riñón a la vejiga|Uréter
secreta lágrimas para lubricar los ojos|Glándula lagrimal`)
 facts('Ciencia',0,'¿Cómo se llama el fenómeno por el que #?',`el agua líquida se convierte en hielo|Congelación
el hielo se vuelve líquido|Fusión
el vapor se transforma en gotas|Condensación
el agua se transforma lentamente en vapor desde la superficie|Evaporación
un sólido pasa directamente al estado gaseoso|Sublimación
la luz rebota en un espejo|Reflexión
un lápiz parece doblarse al entrar en agua|Refracción
las plantas verdes usan la luz para fabricar azúcares|Fotosíntesis
una semilla empieza a desarrollarse|Germinación
el polen llega al estigma de una flor|Polinización
el agua y el viento desgastan el relieve|Erosión
la Tierra gira sobre su propio eje|Rotación
la Tierra recorre su órbita alrededor del Sol|Traslación
la Luna tapa al Sol desde la Tierra|Eclipse solar
la Tierra proyecta su sombra sobre la Luna|Eclipse lunar
un sonido reflejado se escucha de nuevo|Eco
el hierro forma herrumbre|Oxidación
un metal aumenta su longitud al calentarse|Dilatación térmica
el agua sube por un tubo muy fino por tensión superficial|Capilaridad
ciertos animales pasan el invierno reduciendo su metabolismo|Hibernación
una oruga se convierte en mariposa|Metamorfosis
un objeto flota por la fuerza ascendente del agua|Empuje hidrostático
la levadura convierte azúcar en alcohol y gas|Fermentación alcohólica
un imán atrae un clavo de hierro|Magnetismo
dos masas se atraen por tener masa|Gravitación
las especies cambian a lo largo de generaciones|Evolución
las gotas de lluvia separan la luz blanca en colores|Dispersión de la luz
la superficie de un líquido funciona como una película elástica|Tensión superficial`)
 facts('Ciencia',0,'¿Qué instrumento sirve para medir #?',`la temperatura|Termómetro
la presión atmosférica|Barómetro
la velocidad del viento|Anemómetro
la humedad del aire|Higrómetro
la cantidad de lluvia caída|Pluviómetro
la masa comparando pesos|Balanza
el tiempo en una carrera|Cronómetro
la velocidad de un automóvil|Velocímetro
la distancia recorrida por un vehículo|Odómetro
la altura de un avión sobre una referencia|Altímetro
el voltaje|Voltímetro
la intensidad de corriente eléctrica|Amperímetro
la fuerza en newtons|Dinamómetro
la presión de un neumático|Manómetro
el ángulo entre dos líneas dibujadas|Transportador
el volumen de un líquido en un cilindro graduado|Probeta
el nivel sonoro en decibelios|Sonómetro
la concentración de azúcar por refracción|Refractómetro
la acidez mediante un electrodo|Medidor de pH
las revoluciones por minuto de un motor|Tacómetro`)
 facts('Ciencia',1,'¿Qué unidad del Sistema Internacional corresponde a #?',`fuerza|Newton
energía|Julio
potencia|Vatio
presión|Pascal
frecuencia|Hercio
carga eléctrica|Culombio
diferencia de potencial eléctrico|Voltio
resistencia eléctrica|Ohmio
capacidad eléctrica|Faradio
flujo magnético|Weber
inductancia|Henrio
conductancia eléctrica|Siemens
flujo luminoso|Lumen
iluminancia|Lux
actividad radiactiva|Becquerel
dosis absorbida de radiación|Gray
dosis equivalente de radiación|Sievert
intensidad luminosa|Candela
temperatura termodinámica|Kelvin
cantidad de sustancia|Mol`)
 facts('Ciencia',1,'¿Qué rama científica estudia específicamente #?',`los hongos|Micología
los reptiles y anfibios|Herpetología
la conducta animal|Etología
las aguas continentales|Limnología
la distribución de los seres vivos en el planeta|Biogeografía
los suelos en relación con la vida vegetal|Edafología
las células|Citología
los tejidos biológicos|Histología
el desarrollo de los embriones|Embriología
los terremotos|Sismología
los glaciares|Glaciología
los moluscos|Malacología
los peces|Ictiología
los parásitos|Parasitología
la herencia biológica|Genética
las hormonas y las glándulas que las producen|Endocrinología
el sistema inmunitario|Inmunología
los efectos de los tóxicos|Toxicología
los fósiles vegetales|Paleobotánica
las algas|Ficología`)
 facts('Ciencia',2,'¿Qué estructura celular #?',`modifica y clasifica proteínas en cisternas apiladas|Aparato de Golgi
sintetiza polipéptidos a partir del ARN mensajero|Ribosoma
contiene el ADN nuclear de una célula eucariota|Núcleo
presenta crestas internas donde ocurre la fosforilación oxidativa|Mitocondria
contiene tilacoides en las células vegetales|Cloroplasto
se especializa en la digestión intracelular con hidrolasas ácidas|Lisosoma
contiene catalasa para degradar peróxido de hidrógeno|Peroxisoma
organiza los microtúbulos en células animales mediante un par de centriolos|Centrosoma
se especializa en la producción de ARN ribosómico dentro del núcleo|Nucléolo
almacena savia y mantiene la turgencia vegetal|Vacuola central`)
 facts('Internet',0,'¿Qué servicio o aplicación se conoce por #?',`sus videos largos y su botón de suscripción a canales|YouTube
los mensajes que desaparecen llamados snaps|Snapchat
los servidores de chat con canales de voz y texto para comunidades|Discord
sus tableros de ideas guardadas como pines|Pinterest
su enciclopedia colaborativa en muchos idiomas|Wikipedia
sus comunidades llamadas subreddits|Reddit
sus perfiles laborales y contactos profesionales|LinkedIn
los videos cortos en la sección Para ti de ByteDance|TikTok
las fotos y los reels en la red de la cámara multicolor|Instagram
los grupos y mensajes con el icono verde del teléfono|WhatsApp
los mensajes con un avión de papel y chats secretos|Telegram
las transmisiones en vivo con emotes y bits|Twitch
el correo de Google|Gmail
las videollamadas de Google que sustituyeron a Hangouts en este ámbito|Google Meet
el almacenamiento de archivos de Google|Google Drive
el almacenamiento en la nube de Microsoft integrado en Windows|OneDrive
el almacenamiento en la nube de Apple|iCloud
el mapa de Google que muestra rutas y negocios cercanos|Google Maps
las rutas de tráfico colaborativas con alertas de conductores|Waze
los viajes en auto solicitados por su aplicación de nombre alemán|Uber
los alojamientos ofrecidos por anfitriones particulares|Airbnb
la venta de artesanías y productos hechos a mano|Etsy
la biblioteca de series originales como Stranger Things|Netflix
el catálogo de Pixar en el servicio de Disney|Disney+
el catálogo de música y el resumen anual Wrapped|Spotify
identificar una canción al escuchar unos segundos de audio|Shazam
enseñar idiomas con un búho verde|Duolingo
los repositorios de código y la mascota Octocat|GitHub
los diseños en línea con plantillas y un logotipo turquesa|Canva
las tarjetas de tareas de Atlassian organizadas en tableros|Trello
las conversaciones de trabajo en canales con un logotipo de almohadilla multicolor|Slack
las videollamadas con el icono de cámara blanca sobre azul y nombre de acercamiento|Zoom
las reseñas y puntuaciones de películas de Amazon|IMDb
la compra y descarga de juegos de Valve|Steam
las reuniones de Microsoft integradas con canales de trabajo|Microsoft Teams
la búsqueda de información con el logotipo de una G de cuatro colores|Google
el correo de Microsoft sucesor de Hotmail|Outlook
la plataforma de video incluida con Amazon Prime|Prime Video
las charlas breves llamadas TED Talks|TED
los tuits antes de cambiar su nombre a X|Twitter`)
 facts('Internet',0,'¿Qué acción permite #?',`guardar una copia de un archivo de internet en tu equipo|Descargar
mandar un archivo de tu dispositivo a la nube|Subir
mostrar de nuevo la página actual con los datos más recientes|Recargar
enviar a otro destinatario un correo recibido|Reenviar
incluir un documento dentro de un correo|Adjuntar
conservar una dirección web entre tus favoritos|Añadir a marcadores
poner una dirección en el portapapeles|Copiar enlace
introducir el contenido del portapapeles en un mensaje|Pegar
contestar a todos los destinatarios visibles de un correo|Responder a todos
salir de tu cuenta solo en este navegador|Cerrar sesión local
evitar los avisos sonoros de un chat sin abandonarlo|Silenciar
avisar a la plataforma de una publicación abusiva|Reportar
quitar a una persona de tus contactos seguidos|Dejar de seguir
impedir que determinada cuenta te envíe mensajes directos|Bloquear
hacer que un chat permanezca arriba de la lista|Fijar
ocultar un correo de la bandeja de entrada sin borrarlo|Archivar
cambiar la clave de acceso olvidada|Restablecer contraseña
crear un perfil por primera vez en una web|Registrarse
entrar con una cuenta que ya existe|Iniciar sesión
hacer llegar una publicación a otros usuarios|Compartir
enviar tu imagen durante una videollamada|Activar cámara
mostrar tu escritorio en una reunión virtual|Compartir pantalla
interrumpir un video sin volver al comienzo|Pausar
reproducir otra vez el mismo contenido en bucle|Activar repetición
ver texto sincronizado con los diálogos de un video|Activar subtítulos
ocupar todo el monitor con un reproductor|Activar pantalla completa
hacer más grande el texto de una página con el navegador|Aumentar zoom
volver a la página visitada inmediatamente antes|Retroceder
agregar una nueva pestaña sin perder la actual|Abrir pestaña
ordenar el correo por el momento de recepción|Ordenar por fecha
recuperar un elemento de la papelera|Restaurar
recibir una copia de los datos por si pierdes el original|Crear copia de seguridad
buscar una palabra dentro de la página abierta|Buscar en página`)
 facts('Internet',0,'¿Qué término corresponde a #?',`los mensajes publicitarios no solicitados|Spam
la imagen que representa tu perfil|Avatar
un diario de publicaciones periódicas en la web|Blog
un programa de audio por episodios disponible en línea|Pódcast
el texto o imagen que lleva a otra página al pulsarlo|Enlace
la página principal de un sitio|Inicio
un programa que sirve para abrir páginas web|Navegador
un sitio para conversar mediante temas e hilos|Foro
el icono pequeño que expresa una emoción en un mensaje|Emoji
la lista de páginas que ya visitaste|Historial
el nombre que identifica una cuenta dentro de una plataforma|Nombre de usuario
la ventana adicional que aparece sobre una página|Ventana emergente
los usuarios suscritos a tus publicaciones en una red social|Seguidores
una insignia de cuenta verificada|Marca de verificación
la comunicación con audio e imagen en directo entre personas|Videollamada
el conjunto de reglas de convivencia en la red|Netiqueta
el retraso de la comunicación en una partida en línea|Latencia
el lugar donde aparecen los correos que te envían|Bandeja de entrada
los correos escritos que todavía no enviaste|Borradores
el espacio donde quedan temporalmente los mensajes borrados|Papelera
la copia temporal de recursos web que acelera su carga|Caché
la transmisión de video sin esperar a descargarlo entero|Streaming
un video emitido mientras se graba|Directo
una publicación que se difunde masivamente en poco tiempo|Contenido viral
el aviso que aparece al recibir un mensaje|Notificación
la conversación por mensajes en tiempo real|Chat
un apodo para jugar en línea|Nickname
un programa que responde automáticamente en una conversación|Bot
la red local inalámbrica utilizada en casa|Wi-Fi
el símbolo que separa el usuario del dominio en un correo|Arroba
una lista de videos o canciones para reproducir en orden|Playlist
una crítica escrita por un comprador sobre un producto|Reseña
la retransmisión de la pantalla de un videojuego por internet|Streaming de juegos`)
 facts('Internet',1,'¿Qué extensión se asocia a #?',`documentos portátiles de Adobe|.pdf
imágenes con compresión fotográfica JPEG|.jpg
gráficos vectoriales escalables basados en XML|.svg
imágenes Portable Network Graphics|.png
imágenes animadas Graphics Interchange Format|.gif
imágenes WebP de Google|.webp
archivos de audio MPEG Layer III|.mp3
audio sin pérdida Free Lossless Audio Codec|.flac
contenedores de video Matroska|.mkv
subtítulos SubRip|.srt
hojas de estilo en cascada|.css
páginas escritas en lenguaje de marcado de hipertexto|.html
archivos de código JavaScript sin módulos explícitos|.js
archivos de TypeScript sin JSX|.ts
documentos de texto sin formato|.txt
documentos modernos de Word sin macros|.docx
libros de Excel modernos sin macros|.xlsx
presentaciones modernas de PowerPoint sin macros|.pptx
archivos comprimidos de 7-Zip en su formato nativo|.7z
paquetes de aplicaciones Android para instalación directa|.apk
libros electrónicos en el formato abierto EPUB|.epub
archivos de calendario iCalendar|.ics
tarjetas de contacto vCard|.vcf
datos separados por comas|.csv
archivos JavaScript Object Notation|.json
fuentes web comprimidas de segunda generación|.woff2
archivos de audio Waveform|.wav
documentos de OpenDocument Text|.odt
hojas de cálculo de OpenDocument|.ods
archivos de imágenes de disco óptico ISO|.iso`)
 facts('Internet',1,'¿Qué sigla se usa en la web para #?',`un localizador uniforme de recursos|URL
el sistema de nombres de dominio|DNS
un proveedor de servicios de internet|ISP
las hojas de estilo en cascada|CSS
el lenguaje de marcado de hipertexto|HTML
el protocolo de transferencia de hipertexto sin la capa segura|HTTP
el protocolo de transferencia de hipertexto seguro|HTTPS
una interfaz de programación de aplicaciones|API
la experiencia del usuario|UX
la interfaz de usuario|UI
la optimización para motores de búsqueda|SEO
un sistema de gestión de contenidos|CMS
una red de distribución de contenidos|CDN
una red de área local|LAN
una red de área amplia|WAN
una red privada virtual|VPN
una aplicación web progresiva|PWA
el modelo de objetos del documento|DOM
la sindicación de contenidos Really Simple Syndication|RSS
las preguntas frecuentes en inglés|FAQ
un mensaje directo en inglés|DM
la reproducción de video bajo demanda|VOD
el protocolo de transferencia de archivos clásico|FTP
el protocolo simple de transferencia de correo|SMTP
el protocolo de internet|IP
la transferencia de voz por protocolo de internet|VoIP
un identificador uniforme de recursos|URI
el tiempo de ida y vuelta de una señal|RTT
el software como servicio|SaaS
un sistema de posicionamiento global por satélite estadounidense|GPS
el acceso a internet por línea digital asimétrica de abonado|ADSL
un nombre de dominio internacionalizado|IDN
la comunicación entre pares en inglés|P2P
el comercio entre empresas en inglés|B2B`)
 facts('Internet',2,'¿Qué código de estado HTTP significa «#»?',`Continue|100
Switching Protocols|101
Early Hints|103
OK|200
Created|201
Accepted|202
No Content|204
Reset Content|205
Partial Content|206
Multi-Status|207
Multiple Choices|300
Moved Permanently|301
Found|302
See Other|303
Not Modified|304
Temporary Redirect|307
Permanent Redirect|308
Bad Request|400
Unauthorized|401
Payment Required|402
Forbidden|403
Not Found|404
Method Not Allowed|405
Not Acceptable|406
Proxy Authentication Required|407
Request Timeout|408
Conflict|409
Gone|410
Length Required|411
Precondition Failed|412
Content Too Large|413
URI Too Long|414
Unsupported Media Type|415
Range Not Satisfiable|416
Expectation Failed|417
Misdirected Request|421
Unprocessable Content|422
Too Many Requests|429
Unavailable For Legal Reasons|451
Internal Server Error|500
Not Implemented|501
Bad Gateway|502
Service Unavailable|503
Gateway Timeout|504
HTTP Version Not Supported|505
Insufficient Storage|507
Network Authentication Required|511`)
 facts('Internet',2,'En HTML, ¿qué elemento se usa específicamente para #?',`indicar el título de la pestaña|title
agrupar los metadatos del documento|head
marcar un párrafo|p
crear una lista de descripción|dl
marcar un término dentro de una lista de descripción|dt
indicar la descripción de un término en una lista|dd
agrupar las opciones de un selector bajo una etiqueta|optgroup
agrupar controles relacionados en un formulario|fieldset
poner un título a un fieldset|legend
definir una fila de tabla|tr
identificar una celda de encabezado|th
describir una tabla con un título propio|caption
definir el pie de una tabla|tfoot
representar la leyenda de una figura|figcaption
dar un encabezado al desplegable nativo details|summary
marcar una cita extensa independiente|blockquote
marcar una abreviatura|abbr
indicar la representación de una tecla pulsada|kbd
marcar el resultado de un cálculo del formulario|output
indicar un valor escalar dentro de un rango conocido|meter
representar el avance de una tarea|progress
añadir subtítulos mediante pistas a un video|track
proponer sugerencias para un campo de entrada|datalist
ofrecer fuentes alternativas a una imagen según el dispositivo|picture
marcar una oportunidad opcional de salto de línea|wbr
aislar la dirección de escritura de un fragmento de texto|bdi
indicar texto en subíndice|sub
indicar texto en superíndice|sup
establecer la URL base de los enlaces relativos|base`)
 // Preguntas individuales agrupadas por tipo de respuesta para los comodines.
 const individual=(cat,level,data)=>group(cat,[[level,'¿#?']],data)
 individual('Fútbol',2,`Quién anotó el gol que selló el Maracanazo de 1950|Alcides Ghiggia
Quién adelantó a Brasil en el partido decisivo del Mundial de 1950|Friaça
Qué húngaro marcó el primer gol de la final mundialista de 1954|Ferenc Puskás
Quién anotó el gol alemán que decidió el Milagro de Berna|Helmut Rahn
Qué brasileño abrió el marcador de la final mundialista de 1970|Pelé
Quién anotó el cuarto gol de Brasil en la final de México 1970|Carlos Alberto Torres
Quién convirtió el penal neerlandés en la final mundialista de 1974|Johan Neeskens
Quién hizo el 2-1 definitivo para Alemania Federal en la final de 1974|Gerd Müller
Qué argentino firmó un doblete en la final del Mundial de 1978|Mario Kempes
Quién anotó el tercer gol argentino en la final de 1978|Daniel Bertoni
Qué italiano falló un penal en la final mundialista de España 1982|Antonio Cabrini
Quién abrió el marcador en la final del Mundial de 1982|Paolo Rossi
Quién marcó el gol del 3-2 argentino en la final de México 1986|Jorge Burruchaga
Qué alemán convirtió el penal decisivo de la final de Italia 1990|Andreas Brehme
Qué italiano lanzó por encima del arco el último penal de la final de 1994|Roberto Baggio
Qué brasileño convirtió el último penal de su equipo en la final de 1994|Dunga
Quién anotó el tercer gol francés en la final de 1998|Emmanuel Petit
Quién dio el pase a Iniesta en la jugada del gol de la final de 2010|Cesc Fàbregas
Quién asistió a Mario Götze en el gol de la final de 2014|André Schürrle
Qué jugador croata marcó en ambas porterías en la final de 2018|Mario Mandžukić
Quién anotó el segundo gol de Argentina en la final de Catar 2022|Ángel Di María
Qué argentino convirtió el penal que cerró la tanda de la final de 2022|Gonzalo Montiel
Qué peruano anotó el gol de tiro libre ante Colombia que dio el pase al repechaje para Rusia 2018|Paolo Guerrero
Quién marcó el segundo gol peruano ante Nueva Zelanda en Lima en el repechaje de 2017|Christian Ramos
Qué peruano abrió el marcador ante Australia en el Mundial de 2018|André Carrillo
Qué peruano anotó un triplete ante Irán en el Mundial de 1978|Teófilo Cubillas
Quién anotó el gol peruano ante Brasil en el partido decisivo de la fase de grupos de la Copa América Centenario|Raúl Ruidíaz
Quién marcó el gol peruano de la final de la Copa América 2019|Paolo Guerrero
Qué futbolista peruano ganó la Champions de 2013 con el Bayern|Claudio Pizarro
Qué jugador marcó el 2-1 del Manchester United en la final de Champions de 1999|Ole Gunnar Solskjær
Quién anotó de volea el gol decisivo del Real Madrid en Glasgow en 2002|Zinedine Zidane
Qué portero del Liverpool le atajó el último penal a Shevchenko en Estambul en 2005|Jerzy Dudek
Qué brasileño anotó el gol de la victoria del Barcelona en la final de Champions de 2006|Juliano Belletti
Qué delantero del Milan hizo los dos goles de la final de Champions de 2007|Filippo Inzaghi
Qué futbolista del Chelsea resbaló al lanzar su penal en la final de 2008|John Terry
Quién anotó ambos goles del Inter en la final de la Champions de 2010|Diego Milito
Quién empató de cabeza para el Chelsea en la final de Múnich de 2012|Didier Drogba
Quién marcó en el minuto 89 el gol del título del Bayern en Wembley en 2013|Arjen Robben
Quién empató para el Real Madrid en el descuento de la final de Lisboa de 2014|Sergio Ramos
Qué croata abrió el marcador en la final de Champions de 2015 para el Barcelona|Ivan Rakitić
Qué galés anotó de chilena ante el Liverpool en la final de 2018|Gareth Bale
Quién marcó el segundo gol del Liverpool en la final de 2019|Divock Origi
Quién marcó de cabeza el único gol de la final europea entre Bayern y PSG en 2020|Kingsley Coman
Quién marcó para el Chelsea en la final de Champions de 2021|Kai Havertz
Qué español hizo el único gol de la final de Champions de 2023|Rodri
Quién abrió el marcador de la final de Champions de 2024 con un cabezazo|Dani Carvajal`)
 facts('Fútbol',2,'¿Qué club ganó la Copa Libertadores en #?',`1962|Santos
1964|Independiente
1966|Peñarol
1967|Racing Club
1968|Estudiantes de La Plata
1971|Nacional de Montevideo
1975|Independiente
1976|Cruzeiro
1977|Boca Juniors
1979|Olimpia
1981|Flamengo
1983|Grêmio
1985|Argentinos Juniors
1986|River Plate
1988|Nacional de Montevideo
1989|Atlético Nacional
1990|Olimpia
1991|Colo-Colo
1992|São Paulo
1994|Vélez Sarsfield
1998|Vasco da Gama
1999|Palmeiras
2002|Olimpia
2004|Once Caldas
2006|Internacional
2008|Liga de Quito
2009|Estudiantes de La Plata
2011|Santos
2012|Corinthians
2013|Atlético Mineiro
2014|San Lorenzo
2016|Atlético Nacional
2017|Grêmio
2019|Flamengo
2022|Flamengo
2023|Fluminense
2024|Botafogo`)
 individual('Anime',2,`Cómo se llama la espada espiritual de Ichigo en Bleach|Zangetsu
Cómo se llama la nave de los cazarrecompensas de Spike Spiegel|Bebop
Cuál es el apellido de la familia que cría a Killua en Hunter × Hunter|Zoldyck
Qué nombre recibe el sistema de evaluación social en Psycho-Pass|Sibyl
Cómo se llama la organización que dirige Gendo Ikari en Evangelion|NERV
Cuál es el nombre del cuaderno que deja caer Ryuk al mundo humano|Death Note
Qué nombre tiene la isla natal de Usopp en One Piece|Isla Gecko
Qué título de alquimista estatal tiene Roy Mustang|Alquimista de Fuego
Cómo se llama la técnica de Minato para teletransportarse con marcas|Hiraishin
Cuál es el nombre del primer opening de Neon Genesis Evangelion en inglés|A Cruel Angel’s Thesis
Cómo se llama la escuela a la que asiste Hinata en Haikyuu al comenzar la secundaria superior|Karasuno
Qué nombre recibe la ciudad amurallada del distrito donde crece Eren Jaeger|Shiganshina
Cuál es el nombre del café donde trabaja Kaneki al principio de Tokyo Ghoul|Anteiku
Qué sobrenombre recibe el laboratorio de Okabe en Steins;Gate|Laboratorio de Artefactos del Futuro
Cómo se llama el castillo flotante donde transcurre el primer arco de Sword Art Online|Aincrad`)
 // En los retos visuales el dato que se debe leer está en la imagen.
 function visual(level,q,image,a,options,hint){
  const wrong=[...new Set(options.map(String))].filter(v=>v!==String(a)).slice(0,3)
  bank.push({category:'Visuales',level,q,image:'grid:'+image,a:String(a),wrong,hint})
 }
 const shapes=['●','▲','■','◆','★','♥','☀','☂','♫','✿','☾','✚']
 const names=['Círculo','Triángulo','Cuadrado','Rombo','Estrella','Corazón','Sol','Paraguas','Notas musicales','Flor','Luna','Cruz']

 for(let i=0;i<36;i++){
  const x=i%12,y=(x+1+Math.floor(i/12))%12,z=(x+7)%12
  const cells=[x,y,z], target=Math.floor(i/12)
  const pos=['a la izquierda','en el centro','a la derecha'][target]
  const opts=[...cells,(x+5)%12].map(k=>names[k])
  visual(0,'En la fila con '+names[cells[(target+1)%3]].toLowerCase()+' y '+names[cells[(target+2)%3]].toLowerCase()+', ¿qué figura está '+pos+'?',cells.map(k=>shapes[k]).join(' '),names[cells[target]],opts,'Mira solo el símbolo situado '+pos+'.')
  const n=i+12
  const val=(n*7)%13+2
  visual(1,'Si cada '+names[x].toLowerCase()+' vale '+n+', ¿cuánto vale la otra figura?',shapes[x]+' + '+shapes[y]+' = '+(n+val),val,[val+2,val-1,val+1],'Resta el valor de la primera figura al total.')
  const start=i+2,step=2+i%7
  const seq=[start,start+step,start+step*3,start+step*6]
  visual(2,'Completa la serie de saltos crecientes que parte de '+start+'.',seq.join(' · ')+' · ?',start+step*10,[start+step*9,start+step*11,start+step*8],'Cada salto aumenta en la misma cantidad.')
 }
 const arrows=['↑','→','↓','←']
 const directions=['Arriba','Derecha','Abajo','Izquierda']
 for(let i=0;i<36;i++){
  const k=i%4,p=Math.floor(i/4),r=Math.floor(p/3),c=p%3
  const matrix=Array.from({length:9},(_,j)=>(j*3+i+Math.floor(j/3)*2+Math.floor(i/4))%4)
  const point='fila '+(r+1)+', columna '+(c+1)
  const render=values=>[0,3,6].map(j=>values.slice(j,j+3).join('  ')).join('\n')
  const arrowsImage=render(matrix.map(v=>arrows[v]))
  const ordinal=['primera','segunda','tercera'][c]
  const mark=['●','▲','■','★'][k]

  visual(0,'Tablero '+mark+': ¿hacia dónde apunta la flecha de la '+ordinal+' columna en la fila '+(r+1)+'?',arrowsImage,directions[matrix[p]],directions,'Cuenta desde arriba y desde la izquierda.')
  const turns=[1,2,3,5][k]
  visual(1,'Gira la flecha de '+point+' en sentido horario '+(90*turns)+'°. ¿Adónde apunta?',arrowsImage,directions[(matrix[p]+turns)%4],directions,'Cuenta un cuarto de vuelta por cada 90°.')
  const v=i+2,w=3+i%7
  visual(2,'Si la primera suma vale '+(2*v+w)+' y la segunda '+(v+w)+', ¿cuánto vale el triángulo?', '● + ● + ▲ = '+(2*v+w)+'\n● + ▲ = '+(v+w),w,[w+2,w-1,w+1],'Resta la segunda ecuación a la primera para hallar el círculo.')
 }
 for(let i=0;i<36;i++){
  const a=i+2,b=(i*7)%17+1,c=a+b
  visual(0,'¿Qué número falta para llegar a '+c+' desde '+a+'?',a+' + ? = '+c,b,[b+1,b+2,b-1],'Busca la diferencia entre los números.')
  visual(1,'¿Qué número sigue al duplicar cada término desde '+a+'?',a+' · '+a*2+' · '+a*4+' · ?',a*8,[a*6,a*7,a*9],'Suma el último número consigo mismo.')

  visual(2,'Completa el patrón de productos de la tabla que empieza por '+a+'.',a+'   '+b+'   '+a*b+'\n'+(a+1)+'   '+(b+2)+'   '+((a+1)*(b+2))+'\n'+(a+2)+'   '+(b+4)+'   ?', (a+2)*(b+4),[a*(b+4),(a+2)*(b+3),(a+1)*(b+4),(a+2)*(b+4)+1],'Multiplica las dos primeras columnas de cada fila.')
 }
}
expandCatalog()

const fail=error=>{throw Error(error)}
const clean=(s,n=22)=>typeof s==='string'?s.trim().slice(0,n):''
function rules(input={}){
 const r={...exports.defaults,...input}
 if(![5,10,15,30,60].includes(r.seconds)||![0,10,15,30,50].includes(r.tie)||![0,1,2].includes(r.penalty))fail('Revisa las reglas')
 r.network=['auto','direct','relay'].includes(r.network)?r.network:'auto'
 r.syncMode=['off','auto','precise'].includes(r.syncMode)?r.syncMode:'auto'
 r.credit=[0,15,25,30,50,100].includes(r.credit)?r.credit:50
 r.buzzSeconds=5
 r.mode=Object.hasOwn(modes,r.mode)?r.mode:'classic'
 r.minutes=[1,2,3,5,10].includes(r.minutes)?r.minutes:3
 r.cats=Array.isArray(r.cats)?r.cats.filter(v=>typeof v==='string').slice(0,30):[]
 if(!Array.isArray(r.enabled))r.enabled=exports.allAids;else r.enabled=r.enabled.filter(k=>exports.allAids.includes(k))
 r.category=r.cats.join(' · ')||exports.defaults.category
 r.rounds=Math.max(1,Math.min(400,parseInt(r.rounds)||10))
 r.custom=(r.custom||[]).slice(0,60).map(x=>({q:clean(x.q,200),a:clean(x.a,90),hint:clean(x.hint,120),category:'Mis preguntas',level:+x.level||0,wrong:(x.wrong||[]).map(w=>clean(w,90)).filter(Boolean).slice(0,3)})).filter(x=>x.q&&x.a)
 if(JSON.stringify(r).length>48000)fail('Reduce las preguntas personalizadas')
 return r
}
const teamName=['Coral','Turquesa']
const live=p=>!p.out&&!p.bench
const online=p=>live(p)&&p.online
const mean=p=>p.stats?.count?p.stats.sum/p.stats.count:Infinity
function awardList(players){
 const badges=[]
 function give(title,score,unit='',min=1,low=false){
 const eligible=players.map(p=>({p,v:score(p)})).filter(x=>Number.isFinite(x.v)&&x.v>=min).sort((a,b)=>low?a.v-b.v:b.v-a.v)
 const top=eligible[0];if(!top)return
 badges.push({title,names:eligible.filter(x=>x.v===top.v).map(x=>x.p.name).join(' · '),value:top.v+unit})
 }
 give('⚡ El Relámpago',p=>p.stats?.fast,' ms',0,true)
 give('🧠 El Cerebrito',p=>p.stats?.hits)
 give('🔥 Imparable',p=>p.stats?.best)
 give('🐢 La Tortuga',p=>Math.round(mean(p)),' ms',0)
 give('🚨 El Impaciente',p=>p.stats?.early)
 give('🍀 El Suertudo',p=>p.stats?.helped)
 give('📈 La Remontada',p=>p.stats?.climb,' puestos')
 give('🎯 El Preciso',p=>{const t=p.stats,n=t?.hits+t?.miss;return n>=3?Math.round(100*t.hits/n):NaN},' %',0)
 return badges
}
function table(b){
 const team=b.rules.mode==='team'
 if(team)return teamName.map((name,i)=>({id:'team'+i,name,score:b.players.filter(p=>p.team===i).reduce((s,p)=>s+p.score,0)})).sort((a,b)=>b.score-a.score)
 return [...b.players].sort((a,c)=>(c.out||1e6)-(a.out||1e6)||c.score-a.score)
}
function placement(list,p){return 1+list.findIndex(x=>x.score===p.score&&x.out===p.out)}
function finalTable(b){
 const list=table(b)
 return list.map(p=>({p:{id:p.id,name:p.name,score:p.score},place:placement(list,p)})).filter(x=>x.place<=3)
}
class Party extends Game {
 constructor(state){
 super(state.b.rules);Object.assign(this,state)
 this.feedback=new Map(state.feedback||[]);this.used=new Map(state.used||[]);this.seen=new Set(state.seen||[])
 }
 pack(){return {...this,feedback:[...this.feedback],used:[...this.used],seen:[...this.seen],pool:[],undo:null}}
 get card(){return this.cards[this.b.round-1]}
 list(){return [...bank,...this.b.rules.custom].filter(c=>matches(c,this.b.rules)&&!this.blockedQ?.includes(c.q))}
 begin(now){
 const b=this.b,r=b.rules
 if(!b.players.some(p=>p.online))fail('Espera a tus amigos')
 if(['team','cut','life'].includes(r.mode)&&b.players.filter(p=>p.online).length<2)fail('Se necesitan dos jugadores conectados')
 const all=this.list()
 if(!all.length)fail('Selecciona otra categoría o dificultad')
 this.cards=deck(all,{category:exports.defaults.category,rounds:all.length}).sort((a,b)=>Number(this.seen.has(a.q))-Number(this.seen.has(b.q))).slice(0,r.rounds)
 if(this.cards.some(c=>this.seen.has(c.q)))all.forEach(c=>this.seen.delete(c.q))
 r.rounds=this.cards.length
 this.gold=r.golden?1+Math.floor(Math.random()*Math.max(1,r.rounds-(r.doubleLast?1:0))):0
 this.b.players=b.players.filter(p=>p.online).map((p,i)=>({id:p.id,name:p.name,face:p.face,color:p.color,online:true,rtt:p.rtt,team:i%2,score:0,lives:3}))
 this.used.clear();this.feedback.clear();this.undo=null;this.duel=null;this.group=0;this.tail=[];this.limit=0
 this.b={...empty(r),players:b.players,stage:'count',deadline:now+3000}
 }
 advance(now){
 const b=this.b,r=b.rules
 if(b.round>=this.cards.length||(['life','cut'].includes(r.mode)&&b.players.filter(live).length<=1)||this.duel)return this.resolve(now)
 if(!b.round&&r.mode==='clock')this.limit=now+r.minutes*60000
 this.deal(now)
 }
 deal(now){
 const old=this.b;old.stage='result';super.next()
 const b=this.b,r=b.rules
 this.undo=null
 b.picture=this.card.image;b.mult=!this.duel&&((r.doubleLast&&b.round===r.rounds)||b.round===this.gold)?2:1
 b.duel=!!this.duel
 b.banner=this.duel?'Desempate final':b.mult===2?(b.round===r.rounds&&r.doubleLast?'Última ronda · ×2':'Pregunta dorada · ×2'):''
 b.bets={}
 if(r.mode==='bet'&&!b.duel&&b.players.some(p=>p.online&&p.score>0)){b.stage='bet';b.deadline=now+10000}
 }
 resolve(now){
 const b=this.b, list=table(b),top=list.filter(p=>placement(list,p)===1)
 if(top.length>1&&b.rules.decider!==false){
 const ids=top.map(p=>p.id)
 const tied=b.players.filter(p=>!p.out&&ids.includes(b.rules.mode==='team'?'team'+p.team:p.id))
 if(tied.filter(p=>p.online).length>=2&&(!b.rules.mode||b.rules.mode!=='team'||new Set(tied.filter(p=>p.online).map(p=>p.team)).size===2)){
 this.duel=ids;this.limit=0
 for(const p of b.players)p.bench=!tied.includes(p)
 const pool=this.list(),fresh=pool.filter(x=>!this.seen.has(x.q)),source=fresh.length?fresh:pool
 if(source.length){this.cards=this.cards.slice(0,b.round);this.cards.push(source[Math.floor(Math.random()*source.length)]);this.deal(now);return}
 }}
 this.end()
 }
 end(){this.limit=0;this.undo=null;for(const p of this.b.players)p.bench=false;super.end();this.b.awards=awardList(this.b.players);this.b.podium=finalTable(this.b)}
 options(id){return super.options(id).filter(k=>k!=='choices'||this.card.wrong?.length===3).filter(k=>k!=='hint'||this.card.hint)}
 hit(id,turn,gate,now,credit=0){
 let p=this.player(id);if(!p||!live(p))return false
 const ok=super.hit(id,turn,gate,now,credit)
 if(ok&&!gate)this.life(p)
 if(ok&&gate){const s=this.stats(p);s.fast=Math.min(s.fast??Infinity,Math.max(0,Math.round(now-this.b.started-credit)))}
 return ok
 }
 life(p){if(this.b.rules.mode==='life'&&!this.duel&&--p.lives<=0)p.out=this.b.round}
 pass(now){
 const b=this.b,p=this.player(b.active)
 if(!p||b.stage!=='judge'||b.paused!==undefined||b.answerLeft!==undefined)return
 this.life(p)
 if(b.rules.steal&&!b.duel&&b.players.some(x=>online(x)&&!x.stolen&&x.id!==p.id&&!b.early.includes(x.id)&&!b.done.includes(x.id))){
 this.stats(p).miss++;b.done.push(p.id);b.active='';b.help=undefined;b.stage='steal';b.deadline=now+3000;return
 }
 super.pass(now)
 }
 steal(id,now){
 const b=this.b,p=this.player(id)
 if(b.stage!=='steal'||!p||!online(p)||p.stolen||b.done.includes(id)||b.early.includes(id))return
 p.stolen=true;b.active=id;b.stage='judge';b.deadline=now+b.rules.seconds*1000
 b.queue=b.queue.filter(x=>x.id!==id);b.queue.unshift({id,ms:0,rob:true,group:-1})
 }
 finish(note){
 const b=this.b
 if(['result','final'].includes(b.stage))return
 const winner=this.player(b.winner)
 if(winner){
 const s=this.stats(winner)
 if(b.help)s.helped=(s.helped||0)+1
 const extra=(b.mult-1)*b.points+(b.rules.bonus&&!b.duel&&((s.streak||0)+1)%3===0?1:0)
 winner.score+=extra;b.points+=extra
 }
 for(const p of b.players){
 const stake=b.bets?.[p.id]||0;p.score+=stake*(p===winner?1:-1)
 if(p===winner)b.points+=stake
 }
 if(b.rules.mode==='cut'&&!b.duel&&b.round%5===0){
 const alive=b.players.filter(live).sort((a,b)=>a.score-b.score||(a.stats?.hits||0)-(b.stats?.hits||0)||mean(b)-mean(a))
 if(alive.length>1){alive[0].out=b.round;b.removed=alive[0].name}
 }
 super.finish(note)
 const list=table(b)
 for(const p of b.players){
 const stats=this.stats(p);stats.best=Math.max(stats.best||0,stats.streak||0)
 const pos=b.rules.mode==='team'?placement(list,list.find(x=>x.id==='team'+p.team)):placement(list,p)
 stats.worst=Math.max(stats.worst||0,pos);stats.climb=Math.max(stats.climb||0,stats.worst-pos)
 if(p.out)this.feedback.set(p.id,{place:pos,title:'Has quedado fuera',detail:'Puedes seguir viendo la partida.'})
 }
 }
 tick(t){
 const b=this.b
 if(b.paused!==undefined||b.stage==='final')return false
 if(this.limit&&t>=this.limit){
 this.limit=0;if(!['result','count'].includes(b.stage))this.finish('¡Tiempo agotado!')
 this.resolve(t);return true}
 if(b.stage==='count'&&t>=b.deadline){this.advance(t);return true}
 if(b.stage==='bet'&&t>=b.deadline){b.stage='read';b.deadline=0;return true}
 if(b.stage==='steal'&&t>=b.deadline){this.assign(t,'Sin aciertos');return true}
 return super.tick(t)
 }
 pause(t){if(this.b.paused!==undefined&&this.limit)this.limit+=t-this.b.paused;super.pause(t)}
}

function pickAvatar(room,b,id,face,color,automatic=false){
 const taken=[room.hostProfile,...b.players].filter(p=>p&&p!==(id==='host'?room.hostProfile:b.players.find(x=>x.id===id)))
 const free=(a,c)=>!taken.some(x=>x.face===a&&x.color===c)
 if(avatars.includes(face)&&colors.includes(color)&&free(face,color))return {face,color}
 if(!automatic)return null
 for(const a of [...new Set([face,...avatars])])if(avatars.includes(a)){
 const c=colors.find(v=>free(a,v))
 if(c)return {face:a,color:c}
 }
 throw Error('No quedan avatares libres')
}
function stateFor(g,user,host,tv,room){
 const b=g.b,p=g.player(user.id),spectator=!host&&!p
 const view=host?{...b}:g.publicView(user.id)
 view.hostProfile=room.hostProfile;view.spectator=spectator;view.tv=tv;view.limit=g.limit;view.mode=modes[b.rules.mode]
 if(!host){
 const {custom,...rest}=b.rules;view.rules=rest
 view.players=b.players.map(x=>({id:x.id,name:x.name,rtt:x.rtt,online:x.online,team:x.team,face:x.face,color:x.color,out:x.out,bench:x.bench,lives:x.lives,...(tv?{score:x.score}:{})}))
 view.bets=undefined
 view.balance=b.stage==='bet'?p?.score:undefined;view.stake=b.bets?.[user.id]||0;view.stolen=p?.stolen
 if(b.stage==='read'&&tv)view.question=b.question
 if(b.stage==='read'&&!tv&&b.picture){view.visualPending=true;view.picture=null}
 if(b.stage==='final'){
 view.podium=b.podium
 const list=table(b)
 if(p)view.myPlace=placement(list,b.rules.mode==='team'?list.find(x=>x.id==='team'+p.team):p)
 }
 }else{
 const standings=table(b);view.leadTie=standings.length>1&&placement(standings,standings[1])===1;view.canUndo=!!g.undo;view.tvKey=room.tv;view.options=g.options(b.active)
 view.reports=room.reports;view.seen=[...g.seen]
 view.watchers=Object.values(room.users).filter(u=>!g.player(u.id)&&u.at>Date.now()-18000).length
 }
 if(b.stage==='bet'){view.answer='';view.question='';view.picture=null;view.category='Apuesta'}
 if(b.rules.mode==='team'&&b.stage!=='lobby'){
 view.teams=table(b)
 if(p&&view.personal)view.personal={...view.personal,title:'Equipo '+teamName[p.team],detail:table(b).find(x=>x.id==='team'+p.team).score+' puntos en equipo'}
 }
 return view
}
function modify(room,g,user,m,host,t){
 let b=g.b,p=g.player(user.id),a=m.action,turn=m.turn===b.turn
 if(a==='leave'){if(p)p.online=false;user.at=0;return}
 if(a==='profile'&&(host||p)&&b.stage==='lobby'){
 const selected=pickAvatar(room,b,host?'host':p.id,m.face,m.color)
 if(!selected)return false
 if(host)room.hostProfile=selected
 else Object.assign(p,selected)
 return true}
 if(a==='name'&&p&&b.stage==='lobby'){const name=clean(m.name,18);if(name&&!b.players.some(x=>x.id!==p.id&&x.name===name))p.name=name;return}
 if(a==='report'&&['result','judge','read','open'].includes(b.stage)&&b.round&&turn&&(host||b.stage==='result')){
 const q=g.card.q;if(!room.reports.some(x=>x.q===q))room.reports.unshift({q,reason:clean(m.reason,90),by:p?.name||'Anfitrión'})
 room.reports=room.reports.slice(0,35);return}
 if(!host){
 if(!p||!turn||b.paused!==undefined)return
 if(a==='tap'){g.hit(p.id,m.turn,m.gate,t);g.tick(t)}
 if(a==='steal')g.steal(p.id,t)
 if(a==='bet'&&b.stage==='bet'&&Number.isInteger(m.value)&&m.value>=0&&m.value<=Math.min(p.score,3))b.bets[p.id]=m.value
 return
 }
 if(a==='dismiss'){room.reports=room.reports.filter(x=>x.q!==m.q);return}
 if(a==='config'&&b.stage==='lobby'){b.rules=rules(m.rules);return}
 if(a==='kick'&&b.stage==='lobby'){
 for(const u of Object.values(room.users))if(u.id===m.id)u.kicked=true
 b.players=b.players.filter(x=>x.id!==m.id);return}
 if(a==='restart'&&b.stage==='final'){
 g.restart();g.duel=null
 for(const u of Object.values(room.users))if(!u.tv&&!u.kicked&&u.name&&Date.now()-u.at<18000&&!g.player(u.id)&&g.b.players.length<32){
 g.b.players.push({id:u.id,name:u.name,score:0,online:true,rtt:null,...pickAvatar(room,g.b,u.id,u.face,u.color,true)})
 }
 return}
 if(a==='start'&&b.stage==='lobby'||a==='rematch'&&b.stage==='final'){g.begin(t);return}
 if(!turn||b.stage!==m.stage||['lobby','final','count'].includes(b.stage))return
 if(a==='undo'&&g.undo){
 const old=g.undo,saved=old.b
 for(const x of saved.players){const current=g.player(x.id);x.online=current.online;x.rtt=current.rtt}
 if(saved.deadline)saved.deadline+=t-old.at
 Object.assign(g,new Party({...old,cards:g.cards,seen:[...g.seen]}));g.undo=null;return}
 if(a==='end'){g.end();return}
 if(a==='pause'&&!b.selecting){g.pause(t);return}
 if(a==='aid'&&b.selecting){g.resolveAid(exports.allAids.includes(m.kind)?m.kind:null,t);return}
 if(b.paused!==undefined)return
 if(a==='open')g.open(t+(m.lead||0))
 if(a==='next'&&b.stage==='result')g.advance(t)
 if(a==='choose'&&b.stage==='judge')g.chooseAid(b.active,t)
 if(['correct','pass','skip'].includes(a)&&!['result','bet'].includes(b.stage)&&b.active===m.active){
 g.undo=structuredClone({...g.pack(),cards:[],seen:[],at:t});delete g.undo.cards;delete g.undo.seen
 if(a==='skip')g.finish();else g[a](t)
 }
}

Object.assign(exports,{Party,rules,stateFor,modify,pickAvatar,avatars,colors})
};
modules["./ice.ts"]=(exports,require)=>{
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.build = exports.google = void 0;
exports.readBuild = readBuild;
exports.acceptsReturn = acceptsReturn;
exports.retryMode = retryMode;
exports.backupConfig = backupConfig;
exports.prepareAnswer = prepareAnswer;
exports.localOnly = localOnly;
exports.enableGroupedIce = enableGroupedIce;
exports.routes = routes;
exports.describe = describe;
exports.summarizePairs = summarizePairs;
exports.google = 'stun:stun.l.google.com:19302';
exports.build = 260;
const alternate = 'stun:stun.cloudflare.com:3478';
function readBuild(version) {
    return typeof version === 'number' && Number.isInteger(version) && version > 0 && version < 10000 ? version : undefined;
}
function acceptsReturn(origin, incoming) {
    return origin.peer === incoming.peer && incoming.metadata?.pulsoIce === 'inverso' &&
        !!origin.connectionId && incoming.metadata?.replyTo === origin.connectionId;
}
function retryMode(directFailures) {
    if (!directFailures)
        return 'normal';
    return directFailures % 2 ? 'agrupado' : 'alternativo';
}
// Only extend the default public STUN setup. Respect LAN-only and custom servers.
function backupConfig(config) {
    if (config?.iceServers?.length !== 1)
        return config;
    const urls = config.iceServers[0].urls;
    if (Array.isArray(urls) ? urls.length !== 1 || urls[0] !== exports.google : urls !== exports.google)
        return config;
    return { ...config, iceServers: [...config.iceServers, { urls: alternate }] };
}
function prepareAnswer(c) {
    const mode = c.metadata?.pulsoIce;
    if (mode === 'LAN') {
        localOnly(c.peerConnection);
        return;
    }
    if (mode !== 'agrupado' && mode !== 'alternativo')
        return;
    const pc = c.peerConnection;
    try {
        const config = pc.getConfiguration();
        const next = backupConfig(config);
        if (next && next !== config)
            pc.setConfiguration(next);
    }
    catch { /* A browser may not allow configuration changes. Keep the original ICE setup. */ }
}
// Configure only the new connection, before setLocalDescription starts gathering.
// Never override an operator's custom ICE configuration or relay-only policy.
function localOnly(pc) {
    try {
        const original = pc.getConfiguration();
        if (original.iceTransportPolicy === 'relay')
            return false;
        if (!original.iceServers?.length)
            return true;
        if (backupConfig(original) === original)
            return false;
        pc.setConfiguration({ ...original, iceServers: [] });
        return pc.getConfiguration().iceServers?.length === 0;
    }
    catch {
        return false;
    }
}
// PeerJS 1.5 sends the original offer and answer, then each candidate separately.
// On a compatibility retry only, forward the browser's updated SDP after gathering.
// Keep late candidates and any that the browser did not add to its description.
function enableGroupedIce(peer) {
    const socket = peer.socket, send = socket.send.bind(socket);
    const pending = new WeakMap();
    const sent = new WeakSet();
    socket.send = (msg) => {
        if (!['OFFER', 'ANSWER', 'CANDIDATE'].includes(msg.type) || !msg.payload?.connectionId)
            return send(msg);
        if (msg.type === 'ANSWER')
            msg = { ...msg, payload: { ...msg.payload, pulsoBuild: exports.build, pulsoPolicy: peer.pulsoPolicy?.() } };
        const c = peer.getConnection(msg.dst, msg.payload.connectionId);
        const pc = c?.peerConnection;
        if (!pc || !['agrupado', 'LAN', 'inverso'].includes(c?.metadata?.pulsoIce) || sent.has(pc))
            return send(msg);
        let queue = pending.get(pc);
        if (!queue) {
            queue = [];
            pending.set(pc, queue);
        }
        if (msg.type === 'CANDIDATE') {
            queue.push(msg);
            return;
        }
        const flush = () => {
            if (sent.has(pc))
                return;
            sent.add(pc);
            pending.delete(pc);
            clearTimeout(limit);
            pc.removeEventListener?.('icegatheringstatechange', changed);
            if (peer.destroyed || peer.disconnected || c.peerConnection !== pc || pc.signalingState === 'closed')
                return;
            const local = pc.localDescription;
            const updated = local?.sdp && local.type === msg.payload.sdp?.type ? { type: local.type, sdp: local.sdp } : null;
            send(updated ? { ...msg, payload: { ...msg.payload, sdp: updated } } : msg);
            const lines = new Set(updated?.sdp.split(/\r?\n/));
            for (const item of queue) {
                if (!lines.has('a=' + item.payload.candidate?.candidate))
                    send(item);
            }
            queue.length = 0;
        };
        const changed = () => { if (pc.iceGatheringState === 'complete')
            flush(); };
        const limit = setTimeout(flush, 1800);
        pc.addEventListener?.('icegatheringstatechange', changed);
        changed();
    };
}
// Store only route counts and types. Raw descriptions and addresses stay in WebRTC.
function routes(sdp) {
    if (!sdp?.startsWith('v='))
        return undefined;
    let local = 0, mdns = 0, stun = 0, other = 0;
    for (const line of sdp.split(/\r?\n/)) {
        if (!line.startsWith('a=candidate:'))
            continue;
        if (/ typ host\b/.test(line)) {
            local++;
            if (/\.local\.?\s/i.test(line))
                mdns++;
        }
        else if (/ typ srflx\b/.test(line))
            stun++;
        else
            other++;
    }
    return { total: local + stun + other, local, mdns, stun, other };
}
function describe(r) {
    return r ? ('local ' + r.local + ' (mDNS ' + r.mdns + ') · STUN ' + r.stun + ' · otras ' + r.other) : 'sin datos';
}
// Some browsers omit individual counters. Missing values are not zeroes.
function summarizePairs(stats) {
    let pairs = 0, success = 0, local = 0;
    const totals = { requestsSent: 0, requestsReceived: 0, responsesReceived: 0 };
    stats.forEach(s => {
        if (s.type !== 'candidate-pair')
            return;
        pairs++;
        if (s.state === 'succeeded')
            success++;
        if (stats.get(s.localCandidateId)?.candidateType === 'host' && stats.get(s.remoteCandidateId)?.candidateType === 'host')
            local++;
        for (const key of Object.keys(totals)) {
            totals[key] += Number.isFinite(s[key]) ? s[key] : NaN;
        }
    });
    const count = (n) => pairs && Number.isFinite(n) ? n : undefined;
    return { pairs, success, local, sent: count(totals.requestsSent), incoming: count(totals.requestsReceived), received: count(totals.responsesReceived) };
}

};
modules["./main.tsx"]=(exports,require)=>{
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const ice_ts_1 = require("./ice.ts");
const ConnectionView_tsx_1 = require("./ConnectionView.tsx");
const Diagnostic_tsx_1 = __importDefault(require("./Diagnostic.tsx"));
const probe_ts_1 = require("./probe.ts");
const react_1 = require("react");
const client_1 = require("react-dom/client");
const qrcode_react_1 = require("qrcode.react");
const lucide_react_1 = require("lucide-react");
const game_ts_1 = require("./game.ts");
const net_ts_1 = require("./net.ts");
const questions_json_1 = __importDefault(require("./questions.json"));
require("@fontsource/barlow-condensed/latin-900-italic.css");
require("@fontsource-variable/nunito-sans");
require("./style.css");
const extra=[
['Anime','¿Cómo se llama el cómic japonés?','Manga','Manhwa','Cómic franco-belga','Webtoon'],
['Anime','¿Qué país es la cuna del anime?','Japón','Corea del Sur','China','India'],
['Anime','¿Qué es un seiyū?','Actor de voz','Guionista','Dibujante','Productor'],
['Anime','¿Qué término designa la canción de apertura de un anime?','Opening','Ending','OVA','Omake'],
['Anime','¿Qué estudio produjo El viaje de Chihiro?','Studio Ghibli','Madhouse','Bones','Trigger'],
['Anime','¿Qué significa el género mecha?','Robots y máquinas','Deportes','Cocina','Misterio'],
['Anime','¿Qué significa isekai en español?','Otro mundo','Vida cotidiana','Futuro','Héroe'],
['Anime','¿Qué director creó la película Your Name?','Makoto Shinkai','Mamoru Hosoda','Satoshi Kon','Isao Takahata'],
['Anime','¿Qué es un episodio de relleno en una adaptación?','Contenido añadido a la historia original','El capítulo final','Un avance','Un doblaje'],
['Anime','¿Qué término japonés describe la animación de movimiento muy elaborado?','Sakuga','Shōjo','Josei','Omake'],
['Fútbol','¿Cuántos jugadores tiene cada equipo en cancha al comenzar un partido reglamentario completo?','11','9','10','12'],
['Fútbol','¿Cuántos minutos dura el tiempo reglamentario de un partido adulto sin añadidos?','90','60','80','100'],
['Fútbol','¿Qué tarjeta indica expulsión?','Roja','Verde','Amarilla','Azul'],
['Fútbol','¿A cuántos metros del arco está el punto penal?','11','10','12','9'],
['Fútbol','¿Qué país ganó el Mundial masculino de 2022?','Argentina','Francia','Brasil','Alemania'],
['Fútbol','¿Qué selección ganó el primer Mundial masculino en 1930?','Uruguay','Brasil','Argentina','Italia'],
['Fútbol','¿Qué jugador peruano es apodado el Depredador?','Paolo Guerrero','Claudio Pizarro','Jefferson Farfán','Teófilo Cubillas'],
['Fútbol','¿Qué selección ganó la Eurocopa masculina de 2016?','Portugal','España','Italia','Alemania'],
['Fútbol','¿Qué club ganó la primera Copa Libertadores en 1960?','Peñarol','Boca Juniors','Santos','Olimpia'],
['Fútbol','¿Quién marcó el gol de la final del Mundial masculino de 2010?','Andrés Iniesta','David Villa','Xavi','Fernando Torres'],
['Internet','¿Qué significa el emoji de un corazón en muchas redes sociales?','Me gusta','Bloquear','Silenciar','Descargar'],
['Internet','¿Qué símbolo se usa para iniciar un hashtag?','#','@','&','%'],
['Internet','¿Qué es un meme de internet?','Una idea que se comparte y transforma','Un antivirus','Una conexión','Un dominio'],
['Internet','¿Cómo se llama una emisión de video en directo?','Streaming en vivo','Pódcast grabado','Blog','Foro'],
['Internet','¿Qué significan las siglas DM en redes sociales?','Mensaje directo','Dato móvil','Descarga manual','Dominio mayor'],
['Internet','¿Qué formato de imagen animada tiene tres letras y comienza por G?','GIF','PNG','JPG','SVG'],
['Internet','¿En qué año se publicó el primer video de YouTube?','2005','2003','2007','2009'],
['Internet','¿Cómo se tituló el primer video de YouTube?','Me at the zoo','Hello world','My first video','Welcome'],
['Internet','¿Qué significa AMA en una entrevista abierta en Reddit?','Ask Me Anything','All My Answers','A Media App','Another Music Album'],
['Internet','¿Qué término describe una broma que redirige a un videoclip de Rick Astley?','Rickroll','Clickwrap','Baitcast','Doomscrolling']
].map(([category,q,a,...wrong],i)=>({category,q,a,wrong,hint:'Empieza por '+a[0]+' y tiene '+a.length+' caracteres.',level:Math.floor(i%10/4)}))
const visuals=[
['🇵🇪','Perú'],['🇯🇵','Japón'],['🇧🇷','Brasil'],['🇨🇦','Canadá'],['🇺🇾','Uruguay'],['🇰🇷','Corea del Sur'],['🇬🇷','Grecia'],['🇿🇦','Sudáfrica'],['🇳🇵','Nepal'],['🇧🇹','Bután'],
['♞','Caballo'],['♜','Torre'],['♝','Alfil'],['♛','Reina'],['♚','Rey'],['♟','Peón'],
['⚡ PULSO','Pulso'],['♻','Reciclaje'],['☮','Paz'],['☢','Radiactividad'],['☣','Riesgo biológico']]
visuals.forEach(([image,a],i)=>{
 const group=i<10?0:i<16?1:2;
 const wrong=visuals.filter((v,k)=>k!==i&&(k<10?0:k<16?1:2)===group).slice(0,3).map(v=>v[1])
 extra.push({category:'Visuales',image:i===16?'logo':image,q:['¿A qué país pertenece esta bandera?','¿Qué pieza de ajedrez muestra esta silueta?','¿Qué representa este símbolo?'][group],a,wrong,hint:'Tiene '+a.length+' letras.',level:i%3})
})
const modes={classic:'Clásico',life:'Muerte súbita',team:'Equipos',clock:'Contrarreloj',bet:'Apuesta',cut:'Eliminación'}
const descriptions={classic:'Gana quien sume más puntos.',life:'Tres vidas. Un error o una salida en falso cuesta una vida. Gana el último en pie.',team:'Dos equipos equilibrados por orden de entrada. Se suman los puntos de sus integrantes.',clock:'Consigue más puntos antes de que acabe el tiempo o se agoten las rondas.',bet:'Arriesga hasta 3 de tus puntos antes de cada pregunta. Si aciertas sumas la apuesta. Si no, la pierdes.',cut:'Cada cinco rondas sale quien tenga menos puntos. Si hay empate, sale quien tenga menos aciertos o peor tiempo medio.'}
const avatars=['🦊','🐼','🐸','🐯','🐙','🦁','🐱','🦉','🐨','🐧','🐵','🦄']
const colors=['#ffd452','#71e8bd','#ff8eaf','#91c5ff','#d7a6ff','#ffa776']
const levels=['Fácil','Media','Difícil']
function matches(card,r){return (!r.cats?.length||r.cats.includes(card.category))&&(r.level==null||r.level<0||r.level===card.level)}
const badges2=[
 ['Olas','M5 22 Q15 9 25 22 T45 22 T65 22 M5 36 Q15 23 25 36 T45 36 T65 36 M5 50 Q15 37 25 50 T45 50 T65 50'],
 ['Montaña','M5 53 L27 13 L40 34 L48 23 L65 53 Z M19 29 L27 33 L34 26'],
 ['Cometa','M15 27 L35 5 L55 27 L35 49 Z M35 5 V49 Q48 54 35 65 M15 27 H55'],
 ['Ancla','M35 20 V59 M21 30 H49 M9 40 Q35 77 61 40 M9 40 V51 M61 40 V51 M27 13 A8 8 0 1 0 43 13 A8 8 0 1 0 27 13']
]
badges2.forEach(([a],i)=>extra.push({category:'Visuales',q:'¿Qué representa este logotipo?',a,wrong:badges2.map(x=>x[0]).filter(x=>x!==a),image:'badge'+i,level:0,hint:'Empieza por '+a[0]}))

const teamName=['Coral','Turquesa']

const H=jsx_runtime_1.jsx,R=react_1,readLocal=net_ts_1.read,saveLocal=net_ts_1.save
function stored(k,d){try{return JSON.parse(readLocal(k))??d}catch{return d}}
const watchTV=location.hash.startsWith('#tv=')?location.hash.slice(4):''
function buzzFeedback(seq){try{navigator.vibrate?.(seq)}catch{}}
class Direct {
 constructor(rules,notify,code,name,restore){
 this.host=!code;this.notify=notify
 this.game={options:()=>this.b.options||[],player:id=>this.b.players.find(p=>p.id===id),
 start:()=>this.call('start'),resolveAid:kind=>this.call('aid',{kind}),chooseAid:()=>this.call('choose')}
 for(const k of ['correct','pass','next','open','pause','end','restart','finish'])this.game[k]=()=>this.call(k==='finish'?'skip':k)
 this.net=new net_ts_1.Room(rules,()=>this.refresh(),code,name,undefined,restore)
 this.refresh(false)
 }
 get time(){return this.net.time}
 get code(){return this.net.code}
 get connected(){return this.net.connected}
 get synced(){return this.host||this.net.synced}
 get id(){return this.host?'host':this.net.id}
 get error(){return this.connected?this.issue:this.net.status}
 refresh(redraw=true){
 const n=this.net
 if(!n||n.stopped)return
 this.b=this.game.b=this.host?game_ts_1.stateFor(n.game,{id:'host'},true,false,n.room):n.b
 clearTimeout(this.openTimer)
 const view=this.b
 if(view?.stage==='open'&&view.gate&&view.paused===undefined){
  const remaining=view.started-n.time
  if((!this.synced||remaining>0)&&this.shownGate!==view.gate){
   // Keep the previous signal on screen until the common host timestamp.
   const pending={...view,preparing:true,deadline:0}
   if(!this.host){
    pending.stage=view.tied.length?'tie':'read'
    pending.gate=''
    if(!view.tv&&!view.tied.length){
     pending.question=''
     if(view.picture){pending.picture=null;pending.visualPending=true}
    }
   }
   this.b=this.game.b=pending
   if(this.synced)this.openTimer=setTimeout(()=>this.refresh(),Math.max(1,Math.ceil(remaining)))
  }else this.shownGate=view.gate
 }
 if(this.host&&n.connected){
 const b=this.b,stamp=[b.stage,b.turn,b.round,b.gate,b.active,b.paused,b.queue.length,b.early.length,b.players.map(p=>p.id+p.name+p.online+p.face+p.color).join(),b.reports.length]
 if(this.stamp!==stamp.join()||this.dirty){
 this.stamp=stamp.join();this.dirty=false
 clearTimeout(this.timer)
 this.timer=setTimeout(()=>{
 saveLocal('history',JSON.stringify([...n.game.seen]))
 try{sessionStorage.setItem('hostRoom',JSON.stringify({code:n.code,time:n.time,room:n.room,ids:[...n.identities],blocked:[...n.blocked],state:{...n.game.pack(),undo:n.game.undo}}))}catch{}
 },60)
 }
 }
 if(redraw)this.notify()
 }
 call(action,props={}){
 const n=this.net,b=this.b,m={action,stage:b.stage,turn:b.turn,active:b.active,...props}
 if(!this.host)return n.command(m)
 try{
 this.issue=''
 if(action==='profile'){
 const ok=game_ts_1.modify(n.room,n.game,{id:'host'},m,true,n.time)
 n.avatarError=ok?'':'Esa combinación ya está en uso. Elige otra.'
 if(ok){saveLocal('face',props.face);saveLocal('color',props.color)}
 }
 else {
  const t=n.time
  if(action==='open'&&['read','tie'].includes(b.stage))m.lead=n.prepareOpening(t)
  game_ts_1.modify(n.room,n.game,{id:'host'},m,true,t)
 }
 this.dirty=true;n.broadcast();return true
 }catch(e){this.issue=e.message;this.notify();return false}
 }
 tap(b){return this.net.tap(b)}
 kick(id){this.net.kick(id)}
 rename(name){this.net.rename(name)}
 broadcast(){}
 stop(){clearTimeout(this.openTimer);clearTimeout(this.timer);this.net.stop();if(this.host)sessionStorage.removeItem('hostRoom')}
}
function label(text){return H('div',{className:'label',children:text})}
function button(text,onClick,cls='',props={}){return H('button',{type:'button',className:cls,onClick,children:text,...props})}
function fold(title,children){return H('details',{className:'fold',children:[H('summary',{children:title}),H('div',{className:'stack inset',children})]})}
function select(value,items,onChange){return H('select',{value,onChange:e=>onChange(e.target.value),children:Object.entries(items).map(([k,v])=>H('option',{value:k,children:v},k))})}
function Settings({rules:r,set}){
 const [draft,edit]=R.useState({q:'',a:'',hint:'',level:1}),custom=r.custom||[],cats=r.cats||[]
 const fields=[['q','Pregunta'],['a','Respuesta'],['hint','Pista opcional'],['wrong','3 alternativas falsas separadas por |']]
 return H('div',{className:'stack settings2',children:[
 ...[
 H('small',{children:'Guarda los cambios para usarlas en este navegador. Para jugar solo con ellas, selecciona Mis preguntas en categorías.'}),
 ...fields.map(([k,placeholder])=>H('input',{placeholder,'aria-label':placeholder,maxLength:k==='q'?200:k==='wrong'?270:90,value:draft[k]||'',onChange:e=>edit({...draft,[k]:e.target.value})},k)),
 tiles22(levels.map((v,i)=>[i,v]),i=>i===draft.level,level=>edit({...draft,level})),
 button('Añadir pregunta',()=>{set({custom:[...custom,{...draft,q:draft.q.trim(),a:draft.a.trim(),wrong:(draft.wrong||'').split('|').map(x=>x.trim()).filter(Boolean).slice(0,3)}]});edit({q:'',a:'',level:1})},'good',{disabled:!draft.q.trim()||!draft.a.trim()||custom.length>=60}),
 ...custom.map((x,i)=>button(x.q+' · Quitar',()=>set({custom:custom.filter((_,j)=>j!==i)}),'plain'))]]})}
function available(r){const excluded=stored('blocked',[]);return [...questions_json_1.default,...(r.custom||[])].filter(c=>matches(c,r)&&!excluded.includes(c.q)).length}
function Profile({r,me}){
 const free=(a,c)=>![r.b.hostProfile,...r.b.players].some(p=>p!==me&&p.face===a&&p.color===c)
 const choose=(face,color)=>r.call('profile',{face,color})
 const names=['Amarillo','Verde','Rosa','Azul','Lila','Naranja']
 const option=a=>free(a,me.color)?me.color:colors.find(c=>free(a,c))
 return popupBody('Tu avatar y color',[
 H('div',{className:'avatar22',children:H(Face,{p:me})}),
 H('div',{className:'palette',children:avatars.map(a=>button(a,()=>choose(a,option(a)),'',{disabled:!option(a),'aria-pressed':a===me.face}))}),
 H('div',{className:'palette',children:colors.map((c,i)=>button(!free(me.face,c)?'×':c===me.color?'✓':'',()=>choose(me.face,c),'',{disabled:!free(me.face,c),'aria-pressed':c===me.color,'aria-label':names[i]+(!free(me.face,c)?' ocupado':''),style:{background:c,color:'#211530'}}))}),
 H('small',{role:'status',children:r.net.avatarError||'Los colores con × ya están en uso con este animal.'})])
}
function Face({p}){return p?H('span',{className:'face2',style:{background:p.color},children:p.face||'⚡'}):null}
function TVLink({r,b}){
 const url=location.origin+location.pathname+'?sala='+r.code+'#tv='+b.tvKey
 return popupBody('Pantalla de TV · '+b.watchers+' espectadores',[
 H('small',{children:b.watchers+' espectadores'}),
 H('a',{href:url,target:'_blank',rel:'noopener',children:'Abrir pantalla de TV'}),
 H(qrcode_react_1.QRCodeSVG,{value:url,size:150,marginSize:4}),
 button('Copiar enlace de TV',async e=>{const t=e.currentTarget;try{await navigator.clipboard.writeText(url);t.textContent='Copiado'}catch{prompt('Enlace',url)}})])
}
function Reports({r,b}){
 return popupBody('Preguntas reportadas · '+b.reports.length,[
 !b.reports.length&&H('p',{children:'No hay preguntas reportadas.'}),
 ...b.reports.map(x=>H('div',{children:[H('b',{children:x.q}),H('p',{children:x.by+' · '+x.reason}),button('Excluir en próximas salas',()=>{saveLocal('blocked',JSON.stringify([...new Set([...stored('blocked',[]),x.q])]));r.call('dismiss',{q:x.q})}),button('Descartar',()=>r.call('dismiss',{q:x.q}),'plain')]},x.q)),
 button('Restablecer preguntas excluidas',e=>{saveLocal('blocked','[]');e.currentTarget.textContent='Restablecidas'},'plain')])
}
function Report({r}){
 const [sent,set]=R.useState(false)
 return button(sent?'Reporte enviado':'Reportar pregunta',async()=>{const reason=prompt('¿Qué está mal o resulta ambiguo?');if(reason?.trim())set(await r.call('report',{reason}))},'plain',{disabled:sent})
}
function Clock2({r,until}){
 const [,paint]=R.useState(0);R.useEffect(()=>{const id=setInterval(()=>paint(n=>n+1),150);return()=>clearInterval(id)},[])
 const s=Math.max(0,Math.ceil((until-r.time)/1000))
 return H('strong',{className:'clock2',children:s>59?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):s+' s'})
}
function Scene({r,b}){
 const me=b.players.find(p=>p.id===r.id)
 const bet=b.stage==='bet',count=b.stage==='count',steal=b.stage==='steal',tv=b.tv
 const blocked=!me||me.out||me.bench
 return H('main',{className:'room narrow '+(tv?'tv2':''),children:H('section',{className:'card center stack',children:[
 label(tv?'Pulso · TV':b.spectator?'Espectador':me?.out?'Eliminado':b.mode),
 H('h2',{children:count?'¡Prepárate!':bet?'Apuesta tus puntos':steal?'¡Oportunidad de robo!':b.stage==='lobby'?'Sala de espera':b.question||'Escucha la pregunta'}),
 b.picture&&H(Picture,{pic:b.picture}),b.deadline>0&&H(Clock2,{r,until:b.deadline}),
 bet&&!blocked&&H('div',{className:'choices',children:Array.from({length:Math.min(3,Math.max(0,b.balance))+1},(_,i)=>button(i+' pts',()=>r.call('bet',{value:i}),'',{'aria-pressed':b.stake===i}))}),
 bet&&H('p',{children:'Si aciertas, ganas lo apostado. Si no, lo pierdes. Si no eliges, apuestas cero.'}),
 steal&&!blocked&&!b.stolen&&!b.done.includes(r.id)&&!b.early.includes(r.id)&&button('¡Robar turno!',()=>r.call('steal'),'primary'),
 b.active&&H('h2',{children:'Responde '+b.players.find(p=>p.id===b.active)?.name}),
 b.stage==='result'&&H('p',{children:b.note+' · '+b.answer}),
 b.stage==='open'&&H('strong',{children:'¡Pulsadores abiertos!'}),
 tv&&b.teams&&H('strong',{children:b.teams.map(x=>x.name+' '+x.score).join(' · ')}),tv&&H(Players,{r,b}),r.host&&b.canUndo&&button('Deshacer decisión',()=>r.call('undo')),
 b.spectator&&!tv&&H('small',{children:'Estás viendo la partida. Podrás jugar cuando el anfitrión vuelva a la sala de espera.'})
 ]})})
}
function Picture({pic}){if(pic.startsWith('grid:'))return H('div',{className:'puzzleGrid',children:pic.slice(5)});if(pic.startsWith('badge'))return H('svg',{className:'visual2',viewBox:'0 0 70 70',children:H('path',{d:badges2[+pic.slice(5)][1],fill:'none',stroke:'currentColor',strokeWidth:5,strokeLinecap:'round',strokeLinejoin:'round'})});return pic==='logo'?H('img',{className:'visual2',src:'./bolt.svg',alt:'Logotipo'}):H('div',{className:'visual2',children:pic})}
function Info2({r,b}){
 const me=b.players.find(p=>p.id===r.id)
 return H('div',{className:'info2',children:[b.banner&&H('strong',{children:b.banner}),b.limit>0&&H(Clock2,{r,until:b.limit}),
 b.rules.mode==='life'&&me&&'❤️ '+me.lives,b.teams&&(me?'Equipo '+teamName[me.team]:b.teams.map(t=>t.name+' '+t.score).join(' · ')),
 b.visualPending&&H('div',{className:'visual2',children:'?'}),b.picture&&H(Picture,{pic:b.picture}),b.removed&&'Sale de la partida: '+b.removed]})
}
function Awards({b}){
 return b.awards?.length?fold('🏅 Reconocimientos',b.awards.map(a=>H('div',{className:'award2',children:[H('strong',{children:a.title}),H('span',{children:a.names+' · '+a.value})]},a.title))):null
}
function Theme(){
 const [theme,set]=R.useState(readLocal('theme')||'Clásico')
 const wins=+readLocal('games')||0
 return H('div',{children:[label('Tema · '+wins+' partidas terminadas'),select(theme,{Clásico:'Clásico',...(wins>=1?{Mar:'Mar'}:{}),...(wins>=3?{Fuego:'Fuego'}:{})},v=>{document.documentElement.dataset.theme=v;saveLocal('theme',v);set(v)}),H('small',{children:'Mar se desbloquea con 1 partida y Fuego con 3.'})]})
}
document.documentElement.dataset.theme=readLocal('theme')

const paths22={
 'Crear preguntas':'M12 3v18M3 12h18',
 life:'M12 21 3 12C-3 4 8 0 12 7 16 0 27 4 21 12Z',
 bet:'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0M3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0',
 cut:'M3 4h18L14 13v6l-4 2v-8z',
 golden:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 doubleLast:'M4 4v17M4 4h15l-3 5 3 5H4M8 7l4 4m0-4-4 4',
 bonus:'M12 2c2 6-5 6-3 12 2-1 4-3 5-6 9 8 3 14-2 14S1 16 7 8c0 3 1 3 1 3C8 6 12 6 12 2Z',
 steal:'M3 11h12c4 0 6 3 6 9-3-4-5-4-10-4H9v5L2 13l7-9v7',
 choices:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 time:'M4 3h4l2 5-3 2c1 3 4 6 7 7l2-3 5 2v4C10 25-2 8 4 3Z',
 hint:'M9 17h6c0-4 4-4 4-9a7 7 0 0 0-14 0c0 5 4 5 4 9M10 21h4',
 letter:'M3 20 10 4l7 16M6 14h8M17 4h4m-2 0v7',
 'Cultura general':'M12 6Q6 2 2 4v15q6-2 10 2 4-4 10-2V4Q16 2 12 6v15',
 'Perú':'M4 22V3h17v12H4M10 3v12M15 3v12',
 'Gastronomía':'M3 3v7q3 4 6 0V3M6 3v18M18 21V3q-6 5-5 11h5',
 'Música':'M9 17V6l12-3v12M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 Animales:'M4 11 3 3l6 4h6l6-4-1 8c5 14-21 14-16 0ZM8 12v1m8-1v1m-5 3h2',
 Deportes:'M12 2a10 10 0 1 0 .1 0M12 8l4 3-2 5h-4l-2-5zM12 8V2M8 11 3 9m13 2 5-2M10 16l-3 4m7-4 3 4',
 Geografía:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zm7-3v15m6-12v15',
 Historia:'M2 8 12 2l10 6zM5 11v7m7-7v7m7-7v7M2 21h20',
 'Cine y series':'M3 9h18v12H3zM3 9 2 5l18-3 1 4zM9 13l5 2-5 3z',
 Ciencia:'M8 3h8M10 3v7l-7 10q0 1 2 1h14q2 0 2-1l-7-10V3M7 15h10',
 Internet:'M12 2a10 10 0 1 0 .1 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 Anime:'M2 6q10 1 20 0v6q-2 12-10 4-8 8-10-4zM6 10l3 2m9-2-3 2',
 'Fútbol':'M2 18V5h20v13M6 5v10m6-10v6m6-6v6M2 10h20m-5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 Visuales:'M3 3h18v18H3zM3 18l6-6 3 3 4-5 5 6M7 8h1'
}
const logos22={classic:'Gamepad2',team:'Users',clock:'Timer',decider:'Trophy',Todas:'Layers3',Videojuegos:'Gamepad2','Mis preguntas':'Pencil',Mixta:'Shuffle','Fácil':'Check',Media:'Activity','Difícil':'TriangleAlert'}
function symbol22(k,v){
 const d=paths22[k]
 if(d)return H('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,children:H('path',{d})})
 return H(lucide_react_1[logos22[k]||logos22[v]||'Zap'],{})
}
function tiles22(list,chosen,fn){
 return H('div',{className:'options21',children:list.map(([k,v],i)=>{
 const numeric=typeof k==='number'&&!levels.includes(v)&&v!=='Mixta'
 return H('div',{className:'tile21 t'+i%8,children:button([
 numeric?H('strong',{className:'number22',children:v}):symbol22(k,v),
 !numeric&&H('span',{children:v}),
 chosen(k)&&H('b',{className:'tick22','aria-hidden':true,children:'✓'})
 ],()=>fn(k),'tileFace',{'aria-pressed':chosen(k)})},k)
 })})
}
function popupBody(title,children){return H('div',{className:'stack toolBody',children})}
function Tool({title,icon,children,help}){
 const [open,set]=R.useState(false),[info,hint]=R.useState(false)
 const close=()=>{set(false);hint(false)}
 return H('div',{className:'tool21',children:[button([icon,title],()=>set(true),'toolBtn'),open&&H(Modal,{title,close,children:[
 H('div',{className:'helper21',children:[button('?',()=>hint(!info),'ask21',{'aria-label':'Ayuda de '+title,'aria-expanded':info}),info&&H('p',{children:help})]}),children,button('Listo',close,'primary')]})]})
}
function Rules({r,close,local,saveOffline}){
 const solo=local==='quick'
 const options=solo?{free:'Libre',classic:'Clásico',clock:'Contrarreloj'}:modes
 const explain=solo?{free:'Avanza sin límite de rondas. Al agotar el banco empieza un nuevo bloque.',classic:'Lee las preguntas y respuestas durante las rondas elegidas.',clock:'Juega hasta que termine el tiempo total o se agoten las rondas.'}:
 local?{...descriptions,life:'Cada participante empieza con tres vidas. Fallar o agotar el tiempo cuesta una vida.',cut:'Cada cinco rondas se elimina a quien tenga menos puntos. En igualdad cuentan los aciertos y después el orden de registro.',team:'Los nombres se reparten por turnos entre Coral y Turquesa. Gana el equipo con más puntos.'}:descriptions
 const [s,change]=R.useState(r.b.rules),[page,go]=R.useState(-1),[tip,show]=R.useState(-1),[err,error]=R.useState('')
 const set=x=>{change({...s,...x,...(s.mode==='free'&&'rounds' in x?{mode:'classic'}:{}),...(x.mode==='free'?{rounds:10}:{})});error('')}
 const [relayStatus,relayResult]=R.useState(null)
 const requiresRelay=!local&&s.network==='relay'
 R.useEffect(()=>{
  if(!requiresRelay){relayResult(null);return}
  let current=true
  net_ts_1.checkRelay().then(message=>{if(current)relayResult(message)})
  return ()=>{current=false}
 },[requiresRelay])
 const changePage=i=>{go(i);show(-1)}
 const flags={golden:'Pregunta dorada ×2',doubleLast:'Última ronda ×2',bonus:'Tres aciertos seguidos +1',steal:'Robo tras un fallo',decider:'Desempate por el primer lugar'}
 if(local)delete flags.steal
 const active=k=>s[k]??(k==='decider'),n=Object.keys(flags).filter(active).length
 const a=s.enabled,c=s.cats,count=available(s),valid=Number.isInteger(s.rounds)&&s.rounds>0&&s.rounds<=400
 const data=[
 ['Modo',modes[s.mode],'Gamepad2','Elige cómo ganar. Cada modo incluye una explicación.'],
 ['Dificultad',levels[s.level]||'Mixta','Signal','Mixta combina los tres niveles de preguntas.'],
 ['Categoría',c.length>1?c.length+' elegidas':c[0]||'Todas','Layers3','Puedes elegir varias categorías o jugar con tus propias preguntas.'],
 ['Reglas especiales',n?n===1?'1 activa':n+' activas':'Ninguna','Zap','Activa premios, robo o desempate. Los puntos dobles no se acumulan.'],
 ['Rondas',s.rounds||'—',null,'Elige de 1 a 400 rondas. Las preguntas no se repiten en la misma partida.'],
 ['Tiempo para responder',s.seconds===60?'1 min':s.seconds+' s',null,'Cada jugador tiene este tiempo cuando le toca responder. Todos tienen 5 segundos para pulsar.'],
 ['Comodines',a.length+' de '+game_ts_1.allAids.length,'Hand','Cada ayuda se usa una vez por jugador y solo una por pregunta. Con ayuda, acertar vale 1 punto.'],
 ['Reglas avanzadas',s.penalty===1&&s.tie===10?'Estándar':'A medida','SlidersHorizontal','Ajusta salidas en falso, empates técnicos y tus preguntas.'],
 ['Mis preguntas','','Pencil','Crea preguntas y guárdalas en este navegador.']]
 if(local){
  data[0][1]=options[s.mode]
  data[0][3]='Elige cómo avanza la partida.'
  data[3][3]='Elige premios y una pregunta de desempate para los líderes.'
  data[5][3]=solo?'El reloj comienza al mostrar la pregunta.':'El reloj comienza al elegir quién responde.'
  if(solo&&s.mode==='free')data[4][1]='Sin límite'
  if(solo)data[6][3]='Selecciona las ayudas que puedes leer en voz alta. Una por pregunta.'
  data[7]=data[8]
  data[7][1]=s.custom.length+' guardadas'
 }
 const choices=tiles22
 const one=(k,list,suffix='')=>choices(list.map(x=>[x,x+suffix]),v=>s[k]===v&&s.mode!=='free',v=>set({[k]:v}))
 const toggle=(list,v)=>list.includes(v)?list.filter(x=>x!==v):[...list,v]
 const ask=i=>button('?',()=>show(tip===i?-1:i),'ask21',{'aria-label':'Ayuda de '+data[i][0],'aria-expanded':tip===i})
 const help=tip>=0&&H('p',{className:'tip21',role:'status',children:data[tip][3]})
 const details=()=>{
 switch(page){
 case 0:return [choices(Object.entries(options).filter(([k])=>!local||k!=='bet'),k=>s.mode===k,mode=>set({mode})),H('p',{children:explain[s.mode]}),s.mode==='clock'&&label('Duración de partida'),s.mode==='clock'&&one('minutes',[1,2,3,5,10],' min')]
 case 1:return choices([[-1,'Mixta'],...levels.map((v,i)=>[i,v])],k=>(s.level??-1)===k,level=>set({level}))
 case 2:return [choices(['Todas',...categories.slice(1),'Mis preguntas','Crear preguntas'].map(k=>[k,k]),k=>k==='Todas'?!c.length:c.includes(k),k=>k==='Crear preguntas'?changePage(8):set({cats:k==='Todas'?[]:toggle(c,k)}))]
 case 3:return choices(Object.entries(flags),active,k=>set({[k]:!active(k)}))
 case 4:return [solo&&s.mode==='free'&&label('Elegir rondas activa el modo Clásico.'),one('rounds',[5,10,15,20]),label('Otra cantidad (1 a 400)'),H('input',{type:'number','aria-label':'Rondas',inputMode:'numeric',min:1,max:400,value:s.mode==='free'?'':s.rounds,onFocus:e=>e.target.select(),onChange:e=>set({rounds:e.target.value===''?'':+e.target.value})})]
 case 5:return [choices(seconds.map(k=>[k,k===60?'1 min':k+' s']),k=>s.seconds===k,seconds=>set({seconds})),!local&&H('p',{children:'El pulsador se abre durante 5 s.'})]
 case 6:return [choices(Object.entries(game_ts_1.aids),k=>a.includes(k),k=>set({enabled:toggle(a,k)})),a.length?label(solo?'Una ayuda por pregunta':'Máximo por jugador'):label('Sin comodines'),!solo&&!!a.length&&choices(a.map((_,i)=>[i+1,i+1]),v=>v===Math.min(a.length,s.limit??4),limit=>set({limit}))]
 case 7:if(local)return H(Settings,{rules:s,set})
 return [label('Conexión de nuevos jugadores'),
 choices([['auto','Automático'],['direct','Competitivo'],['relay','Compatibilidad']],v=>v===(s.network||'auto'),network=>set({network})),
 H('small',{children:s.network==='direct'?'Solo conexión directa.':s.network==='relay'?'Requiere TURN para entrar.':'Primero directa. Si falla, intenta TURN para ese jugador.'}),
 requiresRelay&&H('small',{role:'status',children:relayStatus===null?'Comprobando TURN…':relayStatus||'TURN disponible.'}),
 label('Sincronización del pulsador'),
 choices([['off','Desactivada'],['auto','Automática'],['precise','Precisa']],v=>v===(s.syncMode||'auto'),syncMode=>set({syncMode})),
 H('small',{children:s.syncMode==='off'?'Cada teléfono abre al recibir la señal.':s.syncMode==='precise'?'Reserva hasta 450 ms para redes variables.':'Todos apuntan al mismo instante. Preparación de hasta 250 ms.'}),
 label('Compensación máxima de latencia'),
 choices([['0','Sin ajuste'],['25','25 ms'],['50','50 ms'],['100','100 ms'],...([15,30].includes(s.credit)?[[String(s.credit),s.credit+' ms']]:[])],v=>+v===(s.credit??50),credit=>set({credit:+credit})),
 H('small',{children:'Descuenta hasta medio ping estable. No cambia el plazo para pulsar.'}),
 label('Penalización por adelantarse'),choices(penalties.map(v=>[v,(v?'−':'')+v+(v===1?' pt':' pts')]),v=>s.penalty===v,penalty=>set({penalty})),H('small',{children:'Adelantarse siempre deja al jugador fuera de la ronda.'}),label('Margen de empate técnico'),one('tie',ties,' ms'),H('small',{children:'Con 0 ms gana la pulsación con menor tiempo ajustado.'}),choices([['Mis preguntas','Mis preguntas · '+s.custom.length]],()=>false,()=>changePage(8))]
 case 8:return H(Settings,{rules:s,set})
 }}
 const main=page===-1
 return H(Modal,{title:main?'Configurar partida':data[page][0],close:main?close:()=>changePage(-1),children:[
 main?H('div',{className:'tiles21',children:data.slice(0,8).flatMap(([title,value,icon],i)=>solo&&i===3?[]:[H('div',{className:'tile21 t'+i,children:[
 button([icon&&H(lucide_react_1[icon],{}),H('strong',{children:value}),H('span',{children:title})],()=>changePage(i),'tileFace'),
 ask(i)]},title),local?tip===i&&help:i%2===1&&tip>=i-1&&tip<=i&&help])}):H('div',{className:'stack edit21',children:[ask(page),help,details()]},page),
 H('small',{className:'count21',role:'status',children:err||(requiresRelay&&(relayStatus===null?'Comprobando TURN…':relayStatus&&relayStatus+' Elige Automático.'))||(!valid?'Elige de 1 a 400 rondas':!count?'Sin preguntas. Revisa los filtros.':count+' preguntas disponibles'+(s.mode!=='free'&&count<s.rounds?' · '+count+' rondas':''))}),
 main?button('Guardar cambios',()=>{const rules={...s,tieConfigured:true,phaseTimeConfigured:true}
 if(local){
  try{saveOffline(rules);close()}catch(e){error(e.message)}
  return
 }
 if(requiresRelay&&relayStatus!=='')return
 if(!r.call('config',{rules}))return error(r.error)
 saveLocal('rules',JSON.stringify(r.b.rules));close()},'primary',{disabled:!count||!valid||(requiresRelay&&relayStatus!=='')}):button('Volver a la configuración',()=>changePage(-1),'primary')
 ]},page)
}

// Manual turns have no network gate or reaction-time ranking.
class LocalParty extends game_ts_1.Party {
    eligible(p) {
        return p&&!p.out&&!p.bench&&!this.b.done.includes(p.id)
    }
    assign(now, reason) {
        const b=this.b
        if (b.players.some(p=>this.eligible(p))) {
            b.stage='read'
            b.active=''
            b.deadline=0
            b.help=undefined
            b.note=reason
        } else this.finish('Tiempo o turnos agotados')
    }
    select(id,now) {
        const b=this.b
        if (b.stage!=='read'||!this.eligible(this.player(id))) return
        b.queue.push({id,ms:0,group:b.queue.length})
        super.assign(now)
    }
}
if ('serviceWorker' in navigator && location.protocol!=='file:')
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
        const check=()=>{
            if(reg.waiting&&navigator.serviceWorker.controller){
                updateReady=true
                window.dispatchEvent(new Event('pulso-install'))
            }
        }
        check()
        reg.addEventListener('updatefound',()=>reg.installing?.addEventListener('statechange',check))
        document.addEventListener('visibilitychange',()=>{
            if(!document.hidden)reg.update().catch(()=>{})
        })
    }).catch(()=>{})

let installEvent,updateReady=false,installed=navigator.standalone||matchMedia('(display-mode: standalone)').matches
window.addEventListener('beforeinstallprompt',e=>{
    e.preventDefault()
    installEvent=e
    window.dispatchEvent(new Event('pulso-install'))
})
window.addEventListener('appinstalled',()=>{
    installed=true
    window.dispatchEvent(new Event('pulso-install'))
})
function InstallPulso(){
    const [,refresh]=R.useReducer(n=>n+1,0)
    const [help,setHelp]=R.useState(false)
    R.useEffect(()=>{
        window.addEventListener('pulso-install',refresh)
        return ()=>window.removeEventListener('pulso-install',refresh)
    },[])
    const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
    return H('div',{className:'installPulso',children:[
        updateReady&&H('small',{role:'status',children:'Nueva versión disponible. Al terminar, cierra todas las ventanas de Pulso y vuelve a abrirlo.'}),
        !installed&&H('button',{type:'button',className:'plain',onClick:async()=>{
            if(!installEvent)return setHelp(!help)
            const prompt=installEvent
            installEvent=null
            try{await prompt.prompt()}catch{setHelp(true)}
        },children:'Instalar Pulso'}),
        !installed&&help&&H('small',{children:apple?'En Safari, toca Compartir → Añadir a pantalla de inicio → Añadir.':'En el menú del navegador busca Instalar aplicación o Añadir a pantalla de inicio. También puedes jugar aquí.'})
    ]})
}

function LocalAnswer({answer,quick=false}) {
    const [visible,toggle]=R.useState(quick)
    const label=visible?'Ocultar respuesta':'Mostrar respuesta'
    const icon=H('svg',{viewBox:'0 0 24 24',width:24,height:24,fill:'none',stroke:'currentColor',
        strokeWidth:2,strokeLinecap:'round','aria-hidden':true,children:[
            H('path',{d:'M2 12Q12 -4 22 12Q12 28 2 12Z'}),
            H('circle',{cx:12,cy:12,r:3}),
            visible&&H('path',{d:'M3 3L21 21'})
        ]})
    return H('div',{className:'localAnswer',children:[
        H('div',{children:[H('small',{children:'Respuesta'}),
            H('h2',{'aria-live':'polite',children:visible?answer:'••••••'})]}),
        H('button',{type:'button','aria-label':label,title:label,onClick:()=>toggle(!visible),children:icon})
    ]})
}

function Offline({exit}) {
    const [mode,setMode]=R.useState('menu'), [names,roster]=R.useState([])
    const [draft,edit]=R.useState(''), [dialog,configure]=R.useState('')
    const [settings,update]=R.useState(()=>({
        quick:{...game_ts_1.rules(),mode:'free',...stored('quick241',{})},
        players:{...game_ts_1.rules({decider:false}),...stored('players241',{})},
        custom:stored('localQuestions',preferences().custom||[])
    }))
    function save(input){
        const rules=game_ts_1.rules(input)
        if(input.mode==='free')rules.mode='free'
        const {custom,...rest}=rules
        saveLocal(dialog+'241',JSON.stringify(rest))
        saveLocal('localQuestions',JSON.stringify(custom))
        update({...settings,[dialog]:rest,custom})
        warn('')
    }
    const config=key=>({...settings[key],custom:settings.custom})
    const editor=dialog&&H(Rules,{local:dialog,r:{b:{rules:config(dialog)}},saveOffline:save,close:()=>configure('')})
    const [game,play]=R.useState(null), [now,refresh]=R.useState(Date.now)
    const [ready,cache]=R.useState(false), [error,warn]=R.useState('')
    const quick=mode==='quick', b=game?.b
    R.useEffect(()=>{
        navigator.serviceWorker?.ready.then(()=>cache(true))
    },[])
    R.useEffect(()=>{
        if(!game)return undefined
        const timer=setInterval(()=>{
            const t=Date.now()
            if(game.tick(t)) tone(240)
            refresh(t)
        },200)
        return ()=>clearInterval(timer)
    },[game])
    R.useEffect(()=>{window.scrollTo(0,0)},[b?.round,b?.stage,b?.active])
    function start(single) {
        unlock()
        const input=config(single?'quick':'players')
        const free=input.mode==='free'
        if(!available(input))return warn('Sin preguntas. Revisa las categorías y la dificultad.')
        const rules=game_ts_1.rules({...input,rounds:free?400:input.rounds,tie:0,penalty:0,steal:false,
            decider:!single&&input.decider!==false})
        const players=(single?['Anfitrión']:names).map((name,i)=>({name,id:'p'+i,online:true}))
        const g=new LocalParty({b:{rules,players},blockedQ:stored('blocked',[])})
        const t=Date.now()
        g.begin(t)
        g.advance(t)
        if(single)g.select('p0',t)
        setMode(single?'quick':'players')
        play(g)
        refresh(t)
    }
    const el=(tag,children,props={})=>H(tag,{...props,children})
    const btn=(label,onClick,className='',disabled=false)=>el('button',label,{type:'button',onClick,className,disabled})
    const primary=(label,fn)=>btn(label,fn,'primary')
    const row=(...items)=>el('div',items,{className:'localRow'})
    const note=s=>el('p',s,{className:'muted'})
    const title=s=>el('h2',s)
    const panel=(...items)=>el('section',items,{className:'card stack'})

    const page=(...items)=>el('main',[...items,editor],{className:'localGame stack'})
    function summary(key){
        const x=settings[key]
        return [x.mode==='free'?'Libre':modes[x.mode],x.mode==='clock'&&x.minutes+' min',x.mode!=='free'&&x.rounds+' rondas',x.seconds+' s',levels[x.level]||'Mixta'].filter(Boolean).join(' · ')
    }
    const back=()=>{play(null);setMode('menu');warn('')}
    if(mode==='menu')return page(panel(
        title('Jugar sin conexión'),note('Un teléfono para toda la partida.'),
        el('section',[
            el('div',[
                primary('Pregunta rápida',()=>start(true)),
                button(H(lucide_react_1.SlidersHorizontal,{'aria-hidden':true}),()=>configure('quick'),'quickSettings',
                    {'aria-label':'Configurar pregunta rápida',title:'Configurar pregunta rápida'})
            ],{className:'quickActions'}),
            note('Toca el ojo para ocultar la respuesta. Sin marcador.'),
            note(summary('quick')),error&&note(error)
        ],{className:'quickMode','aria-label':'Pregunta rápida'}),
        btn('Con participantes',()=>setMode('players'),'participants'),
        note('Elige quién pulsó primero y califica cada respuesta.'),
        
        el('p',ready?'Disponible sin internet en este navegador.':'Espera a que termine la descarga antes de desconectarte.',{className:'cacheNote',role:'status'}),
        btn('Volver al inicio',exit,'plain')))

    function add(e){
        e.preventDefault()
        const name=draft.trim()
        if(!name||names.some(n=>n.toLowerCase()===name.toLowerCase()))return warn('Usa un nombre diferente.')
        roster([...names,name]);edit('');warn('')
        e.currentTarget.elements[0].focus()
    }
    if(!game)return page(panel(title('Participantes · '+names.length+'/32'),
        el('form',[H('input',{placeholder:'Nombre',maxLength:18,value:draft,onChange:e=>edit(e.target.value)}),
            el('button','Añadir',{disabled:!draft.trim()||names.length>=32})],{onSubmit:add,className:'localRow'}),
        error&&note(error),row(...names.map(n=>btn(n+' ×',()=>roster(names.filter(x=>x!==n))))),
        note(summary('players')),
        settings.players.mode==='team'&&teamName.map((n,i)=>note(n+' · '+names.filter((_,j)=>j%2===i).join(', '))),
        btn('Configurar partida',()=>configure('players'),'join'),
        btn('Empezar partida',()=>start(false),'primary',names.length<2),
        names.length<2&&note('Añade al menos dos participantes.'),btn('Volver',back,'plain')))
    const action=fn=>()=>{
        const t=Date.now()
        if(!game.tick(t))fn(t)
        refresh(t)
    }
    const final=b.stage==='final', result=b.stage==='result', paused=b.paused!==undefined
    const free=quick&&settings.quick.mode==='free'
    const team=b.rules.mode==='team', life=b.rules.mode==='life'
    const standings=team?teamName.map((name,i)=>{
        const members=b.players.filter(p=>p.team===i)
        return {name:name+' · '+members.map(p=>p.name).join(', '),score:members.reduce((v,p)=>v+p.score,0)}
    }):[...b.players]
    const scores=!quick&&panel(title(final?'Resultado final':'Posiciones'),
        ...standings.sort((a,c)=>(c.out||1e6)-(a.out||1e6)||c.score-a.score).map(p=>
            el('div',[p.name+(p.out?' · Fuera':life?' · ♥ '+p.lives:''),el('strong',p.score+' pts')],{className:'row'})))
    const answer=H(LocalAnswer,{answer:b.answer,quick},b.turn)
    if(final)return page(quick?panel(title('Fin de partida'),note(b.round+' preguntas'),el('h2',b.question,{className:'question'}),answer):scores,
        primary(quick?'Jugar otra vez':'Revancha',()=>start(quick)),btn(quick?'Volver': 'Editar participantes',quick?back:()=>play(null)),btn('Volver al inicio',exit))
    const next=action(t=>{
        if(quick)game.used.clear()
        game.advance(t)
        if(quick){
            if(free&&game.b.stage==='final')return start(true)
            game.select('p0',t)
        }
    })
    const nextLabel=quick&&!free&&b.round===b.rules.rounds?'Terminar':'Siguiente pregunta'
    const total=game.limit?Math.max(0,Math.ceil((game.limit-(b.paused??now))/1000)):0
    const left=Math.max(0,Math.ceil((b.deadline-(b.paused??now))/1000))
    const calling=b.answerLeft!==undefined
    const active=game.player(b.active)
    const controls=b.stage==='read'?
        [title(b.done.length?'¿Quién sigue?':'¿Quién pulsó primero?'),
         row(...b.players.filter(p=>game.eligible(p)).map(p=>primary(p.name+(team?' · '+teamName[p.team]:''),action(t=>game.select(p.id,t)))))]:result?
        quick?[note('Tiempo agotado'),primary(nextLabel,next)]:[note(b.winner?game.player(b.winner).name+' · +'+b.points+' pts':b.note),
         primary(b.duel?'Finalizar':b.round===b.rules.rounds?'Ver resultados':'Siguiente pregunta',next)]:
        [!quick&&title(active.name),
         el('strong',(calling?'Llamada · ':'')+left+' s',{className:'localClock'}),
         b.help&&note([game_ts_1.aids[b.help.kind],...b.help.values].join(' · ')),
         b.selecting?row(...game.options(b.active).map(k=>btn(game_ts_1.aids[k],action(t=>game.resolveAid(k,t)))),btn('Cancelar',action(t=>game.resolveAid(null,t)))):
         [btn(paused?'Continuar':'Pausar',action(t=>game.pause(t))),
          !paused&&!calling&&(quick?
            [primary(nextLabel,next),!!game.options(b.active).length&&btn('Comodín',action(t=>game.chooseAid(b.active,t)),'join')]:
            [row(primary('Correcto',action(t=>game.correct(t))),btn('Incorrecto',action(t=>game.pass(t)))),
             !!game.options(b.active).length&&btn('Comodín',action(t=>game.chooseAid(b.active,t)),'join')])]]
    return page(panel(el('p',(b.duel?'Desempate':'Pregunta '+b.round+(free?'':' de '+b.rules.rounds))+' · '+b.category,{className:'roundLabel'}),
        b.banner&&!b.duel&&title(b.banner),
        !!game.limit&&note('Partida · '+Math.floor(total/60)+':'+String(total%60).padStart(2,'0')),
        b.picture&&H(Picture,{pic:b.picture}),
        el('h2',b.question,{className:'question'}),
        answer,
        ...controls,
        !quick&&!paused&&!result&&btn('Cerrar pregunta',action(()=>game.finish('Sin aciertos')),'plain')),
        scores,btn('Salir',()=>{if(quick||confirm('¿Salir y borrar los puntos?'))back()},'plain'))
}

const categories = [game_ts_1.defaults.category, ...new Set(questions_json_1.default.map(q => q.category))];
const lengths = [5, 10, 15], seconds = [5, 10, 15, 30, 60], ties = [0, 10, 15, 30, 50], penalties = [0, 1, 2];
const invite = new URLSearchParams(location.search).get('sala')?.toUpperCase() || '';
const valid = (s) => s.length === 6 && [...s].every(c => game_ts_1.codeChars.includes(c));
function preferences() {
    try {
        const s = JSON.parse((0, net_ts_1.read)('rules')); if(s && !s.tieConfigured && s.tie===30)s.tie=10;
        if(s){s.buzzSeconds=5;if(!s.cats)s.cats=s.category===categories[0]?[]:[s.category]}
        if(s && !s.phaseTimeConfigured && s.seconds===10)s.seconds=30;
        if ((Array.isArray(s.cats)||categories.includes(s.category)) && Number.isInteger(s.rounds) && s.rounds>0 && s.rounds<=400 && seconds.includes(s.seconds) && ties.includes(s.tie) && penalties.includes(s.penalty))
            return s;
    }
    catch { }
    return game_ts_1.defaults;
}
let audio;
function unlock() {
    try {
        audio ??= new AudioContext();
        if (audio.state === 'suspended')
            void audio.resume();
    }
    catch { }
}
function tone(freq, duration = .12) {
    if (!audio || (0, net_ts_1.read)('sound') === 'off')
        return;
    const a = audio, o = a.createOscillator(), g = a.createGain();
    o.frequency.value = freq;
    o.type = 'sine';
    g.gain.setValueAtTime(.13, a.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, a.currentTime + duration);
    o.connect(g);
    g.connect(a.destination);
    o.start();
    o.stop(a.currentTime + duration);
}
function Modal({ title, close, children }) {
    const ref = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => { const d = ref.current; if (d.showModal)
        d.showModal();
    else
        d.setAttribute('open', ''); }, []);
    return (0, jsx_runtime_1.jsx)("dialog", { ref: ref, onCancel: close, "aria-label": title, onClick: e => { if (e.target === ref.current)
            close(); }, children: (0, jsx_runtime_1.jsxs)("div", { className: "stack", children: [(0, jsx_runtime_1.jsxs)("div", { className: "row", children: [(0, jsx_runtime_1.jsx)("h2", { children: title }), (0, jsx_runtime_1.jsx)("button", { className: "icon", "aria-label": "Cerrar", onClick: close, children: (0, jsx_runtime_1.jsx)(lucide_react_1.X, {}) })] }), children] }) });
}
function Choices({ values, value, set, suffix = '', prefix = '' }) {
    return (0, jsx_runtime_1.jsx)("div", { className: "choices", children: values.map(v => (0, jsx_runtime_1.jsxs)("button", { type: "button", "aria-pressed": v === value, onClick: () => set(v), children: values===seconds && v===60 ? '1 min' : [v ? prefix : '', v, suffix] }, v)) });
}
function HostAccess({net, lobby}) {
    const offline = net.offline || navigator.onLine === false;
    const down = offline || net.retry || net.peer?.destroyed;
    const pending = net.check || net.busy || !net.peer?.open;
    const label = offline ? 'Sin red' : down ? 'Acceso interrumpido' :
        pending ? 'Verificando acceso…' : 'Sala disponible';
    return H('aside',{className:'roomAccess',children:[
        H('strong',{role:'status',className:down?'down':pending?'pending':'ready',children:label}),
        lobby && H('span',{children:'Mantén Pulso visible y la pantalla encendida para recibir jugadores.'}),
        down && H('span',{children:offline?'Vuelve a conectarte a Internet.':'Reintentando con el mismo código…'}),
        down && !offline && H('button',{type:'button',className:'plain',disabled:!!net.check || net.busy,
            onClick:()=>net.resume(),children:'Recuperar acceso'})
    ]});
}
function Home({ start }) {
    const [offline,local]=R.useState(false)
    const [join, switchTo] = (0, react_1.useState)(!!location.search&&!!invite);
    const [rules] = (0, react_1.useState)(preferences);
    const [code, setCode] = (0, react_1.useState)(invite.slice(0, 6)), [name, setName] = (0, react_1.useState)((0, net_ts_1.read)('name'));
    if(offline)return H(Offline,{exit:()=>local(false)})
    return (0, jsx_runtime_1.jsxs)("main", { className: "home", children: [(0, jsx_runtime_1.jsxs)("section", { className: "hero", children: [(0, jsx_runtime_1.jsxs)("h1", { children: ["\u00A1Pulsa ", (0, jsx_runtime_1.jsx)("em", { children: "primero!" })] }), (0, jsx_runtime_1.jsx)("img", { src: "./buzzer.svg", alt: "", draggable: "false" })] }), (0, jsx_runtime_1.jsxs)("section", { className: "setup", children: [(0, jsx_runtime_1.jsx)("div", { className: "card stack", children: !join ? (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("h2", { children: "\u00BFC\u00F3mo quieres jugar?" }), (0, jsx_runtime_1.jsxs)("button", { className: "primary", onClick: () => start(rules), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Crown, {}), "Crear sala"] }), (0, jsx_runtime_1.jsxs)("button", { className: "join", onClick: () => switchTo(true), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Users, {}), "Unirme a una sala"] }),H("button",{className:"localEntry",onClick:()=>local(true),children:[H(lucide_react_1.Gamepad2,{}),"Jugar sin conexión"]}),H(InstallPulso,{})] }) : (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "row", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Unirme a la sala" }), (0, jsx_runtime_1.jsx)("button", { className: "plain", onClick: () => switchTo(false), children: "Volver" })] }), (0, jsx_runtime_1.jsxs)("form", { className: "stack", onSubmit: e => { e.preventDefault(); if (valid(code) && name.trim()) {
                                        (0, net_ts_1.save)('name', name.trim());
                                        start(rules, code, name.trim());
                                    } }, children: [(0, jsx_runtime_1.jsxs)("label", { children: [(0, jsx_runtime_1.jsxs)("span", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.UserRound, {}), "Tu nombre"] }), (0, jsx_runtime_1.jsx)("input", { required: true, maxLength: 18, placeholder: "Escribe tu nombre", value: name, onChange: e => setName(e.target.value), autoComplete: "nickname" })] }), (0, jsx_runtime_1.jsxs)("label", { children: [(0, jsx_runtime_1.jsxs)("span", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Gamepad2, {}), "C\u00F3digo de sala"] }), (0, jsx_runtime_1.jsx)("input", { className: "code", "aria-describedby":"codeHelp", required: true, maxLength: 6, placeholder: "ABC123", autoCapitalize: "characters", autoComplete: "off", spellCheck: "false", value: code, onChange: e => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6)) })] }), (0, jsx_runtime_1.jsx)("p", { id:"codeHelp", className: "muted", children: code && !valid(code) ? 'Usa 6 letras o números, sin I, O, 0 ni 1.' : 'Pide el código de 6 caracteres al anfitrión.' }), (0, jsx_runtime_1.jsxs)("button", { className: "primary", disabled: !valid(code) || !name.trim(), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Gamepad2, {}), "Unirme a la sala"] })] })] }) })] })] });
}
function capacity(c){return questions_json_1.default.filter(x=>c===categories[0]||x.category===c).length}
function Bars({ ms }) {
    const n = ms === null ? 0 : ms < 100 ? 4 : ms < 200 ? 3 : ms < 400 ? 2 : 1;
    const label = ['Conectando', 'Señal débil', 'Señal regular', 'Señal buena', 'Señal excelente'][n];
    return (0, jsx_runtime_1.jsx)("span", { className: "bars", role: "img", title: label, "aria-label": label, style: { color: n >= 3 ? '#5ef4b3' : n === 2 ? '#ffdc41' : '#ff879b' }, children: [1, 2, 3, 4].map(i => (0, jsx_runtime_1.jsx)("i", { style: { height: 4 + i * 4, background: i <= n ? 'currentColor' : '#948ab25e' } }, i)) });
}
function Players({ r, b, final = false }) {
    const players = (0, game_ts_1.rank)(b).sort((a,c)=>(c.out||9999)-(a.out||9999)), best = players[0]?.score;
    return (0, jsx_runtime_1.jsxs)("div", { className: "roster", children: [(0, jsx_runtime_1.jsxs)("div", { className: "row", children: [(0, jsx_runtime_1.jsx)("h3", { children: b.stage === 'lobby' ? 'Jugadores' : 'Puntuaciones' }), (0, jsx_runtime_1.jsxs)("span", { className: "meta", children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Users, {}), players.filter(p => p.online).length, " en l\u00EDnea"] })] }), !players.length && (0, jsx_runtime_1.jsxs)("div", { className: "waiting", children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Radio, {}), "Esperando jugadores\u2026"] }), players.map((p, i) => (0, jsx_runtime_1.jsxs)("div", { className: 'player ' + (p.id === b.active || final && best === p.score ? 'leading' : ''), children: [(0, jsx_runtime_1.jsx)("span", { className: 'avatar',style:{background:p.color,color:'#201533'}, children: final && p.score === best ? (0, jsx_runtime_1.jsx)(lucide_react_1.Trophy, {}) : b.stage === 'lobby' ? p.face||p.name[0].toUpperCase() : 1 + players.findIndex(x => x.score === p.score&&x.out===p.out) }), (0, jsx_runtime_1.jsxs)("div", { className: "grow", children: [(0, jsx_runtime_1.jsxs)("strong", { title: p.name, children: [b.stage!=='lobby'?p.face+' ':'',p.name, p.id === r.id ? ' (tú)' : ''] }), (0, jsx_runtime_1.jsx)("small", { children: p.out?'Eliminado':!p.online ? 'Desconectado' : b.stage!=='lobby'&&b.rules.mode==='team'?teamName[p.team]:b.stage!=='lobby'&&b.rules.mode==='life'?'❤️ '+p.lives : !final && b.early.includes(p.id) ? 'Salida en falso' : b.tied.includes(p.id) ? 'Desempate' : null })] }), p.stats?.streak>=3 && (0, jsx_runtime_1.jsx)('span',{className:'streak',title:p.stats.streak+' aciertos seguidos',children:'🔥'+p.stats.streak}), p.online && !final && (r.host?H('button',{className:'signalInfo','aria-label':'Conexión de '+p.name,onClick:()=>alert(r.net.connectionDetails(p)),children:H(Bars,{ms:p.rtt})}):H(Bars,{ms:p.rtt})), b.stage !== 'lobby' ? (0, jsx_runtime_1.jsxs)("b", { children: [p.score, " pt", p.score === 1 ? '' : 's'] }) : r.host ? (0, jsx_runtime_1.jsx)("button", { className: "icon", "aria-label": 'Retirar a ' + p.name, onClick: () => r.kick(p.id), children: (0, jsx_runtime_1.jsx)(lucide_react_1.UserMinus, {}) }) : null] }, p.id))] });
}
function Lobby({ r, b }) {
    const url = new URL(location.href);
    url.searchParams.set('sala', r.code);
    url.searchParams.set('v', String(ice_ts_1.build));
    url.hash='';const link = url.href;
    const [copied, copy] = (0, react_1.useState)(false), [manual, show] = (0, react_1.useState)(false);
    const me = b.players.find(p => p.id === r.id);
    const [name, setName] = (0, react_1.useState)(me?.name || '');
    const [editing, edit] = (0, react_1.useState)(false);
    async function share(native = false) {
        try {
            if (native && navigator.share) {
                await navigator.share({ title: 'Pulso', text: '¡Únete a mi sala de Pulso!', url: link });
                return;
            }
            await navigator.clipboard.writeText(link);
            copy(true);
            setTimeout(() => copy(false), 2200);
        }
        catch (e) {
            if (e.name !== 'AbortError')
                show(true);
        }
    }
    const [config, configure] = (0, react_1.useState)(false);
    const s = b.rules;
    if (!r.host && s.category === probe_ts_1.diagnosticCategory)
        return (0, jsx_runtime_1.jsx)("main", { className: "room narrow", children: (0, jsx_runtime_1.jsxs)("section", { className: "card stack center", children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Signal, { className: "trophy" }), (0, jsx_runtime_1.jsx)("h2", { children: "Midiendo la latencia" }), (0, jsx_runtime_1.jsx)("p", { children: "Mant\u00E9n esta pantalla abierta durante unos 33 segundos. El resultado aparecer\u00E1 en el celular del anfitri\u00F3n." })] }) });
    return (0, jsx_runtime_1.jsxs)("main", { className: "room grid", children: [(0, jsx_runtime_1.jsx)("section", { className: "card stack center", children: r.host ? (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("div", { className: "eyebrow", children: "C\u00F3digo de sala" }), (0, jsx_runtime_1.jsx)("h2", { className: "bigcode", children: r.code })] }), location.protocol === "file:" ? (0, jsx_runtime_1.jsx)("p", { children: "Abre Pulso en cada dispositivo e ingresa este c\u00F3digo." }) : (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(qrcode_react_1.QRCodeSVG, { value: link, level: "M", size: 160, marginSize: 4, fgColor: "#100d24", title: 'Invitación a la sala ' + r.code }), (0, jsx_runtime_1.jsxs)("div", { className: "actions", children: [(0, jsx_runtime_1.jsxs)("button", { onClick: () => share(), children: [copied ? (0, jsx_runtime_1.jsx)(lucide_react_1.Check, {}) : (0, jsx_runtime_1.jsx)(lucide_react_1.Copy, {}), copied ? 'Copiado' : 'Copiar enlace'] }), !!navigator.share && (0, jsx_runtime_1.jsxs)("button", { onClick: () => share(true), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Share2, {}), "Compartir"] })] }), manual && (0, jsx_runtime_1.jsx)("input", { "aria-label": "Enlace de invitaci\u00F3n", readOnly: true, onFocus: e => e.currentTarget.select(), value: link }), (0, jsx_runtime_1.jsx)("p", { children: "Escanea el QR para unirte." })] })] }) : (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("h2", { children: "\u00A1Ya est\u00E1s dentro!" }), editing ? (0, jsx_runtime_1.jsxs)("form", { className: "actions", onSubmit: e => { e.preventDefault(); if (name.trim()) {
                                r.rename(name);
                                edit(false);
                            } }, children: [(0, jsx_runtime_1.jsx)("input", { "aria-label": "Nombre", autoFocus: true, maxLength: 18, value: name, onChange: e => setName(e.target.value) }), (0, jsx_runtime_1.jsx)("button", { disabled: !name.trim(), children: "Guardar" })] }) : (0, jsx_runtime_1.jsxs)("button", { onClick: () => edit(true), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Pencil, {}), me?.name] }), (0, jsx_runtime_1.jsx)("p", { children: "Espera a que el anfitri\u00F3n inicie la partida." })] }) }), (0, jsx_runtime_1.jsxs)("section", { className: "card stack", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Sala de espera" }), (0, jsx_runtime_1.jsxs)("div", { className: "summary", children: [(0, jsx_runtime_1.jsx)("strong", { children: s.category }), H('small',{children:b.mode+' · '+(levels[s.level]||'Mixta')}), H('dl',{className:'ruleStats',children:[
    ['Rondas',s.rounds],['Pulsar',game_ts_1.defaults.buzzSeconds+' s'],['Responder',s.seconds===60?'1 min':s.seconds+' s']
].map(([label,value])=>H('div',{children:[H('dt',{children:label}),H('dd',{children:value})]},label))}), (0, jsx_runtime_1.jsxs)("details", { children: [(0, jsx_runtime_1.jsx)("summary", { children: "Ver reglas" }), (0, jsx_runtime_1.jsxs)("p", { children: ["Acierto +2 · Con comodín +1 \u00B7 Salida en falso \u2212", s.penalty, " \u00B7 Empate ", s.tie, " ms"] }), (0, jsx_runtime_1.jsx)("p", { children: (s.enabled ?? game_ts_1.allAids).length ? 'Hasta ' + Math.min(s.limit ?? 4, (s.enabled ?? game_ts_1.allAids).length) + ' ayudas por jugador · ' + (s.enabled ?? game_ts_1.allAids).map(k => game_ts_1.aids[k]).join(', ') : 'Sin comodines' })] })] }), r.host && (0, jsx_runtime_1.jsxs)("button", { onClick: () => configure(true), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.SlidersHorizontal, {}), "Configurar partida"] }), !r.host&&H('div',{className:'host21',children:[H(Face,{p:b.hostProfile}),'Anfitrión']}), (r.host||me)&&H(Tool,{title:'Mi avatar',icon:H(Face,{p:r.host?b.hostProfile:me}),help:'Cada combinación es única. Si el color está ocupado se propone otro libre.',children:H(Profile,{r,me:r.host?b.hostProfile:me})}),config && (0, jsx_runtime_1.jsx)(Rules, { r: r, close: () => configure(false) }), (0, jsx_runtime_1.jsx)(Players, { r: r, b: b }), r.host && (0, jsx_runtime_1.jsxs)("button", { disabled: !b.players.some(p => p.online), className: "primary", onClick: () => { r.game.start(questions_json_1.default); r.broadcast(); }, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Play, {}), "Iniciar partida"] }),r.host&&H('div',{className:'tools21',children:[H(Tool,{title:'Pantalla de TV',icon:H(lucide_react_1.Radio,{}),help:'Escanea este QR desde otra pantalla para mostrar la partida y el marcador. Comparte el enlace solo con espectadores.',children:H(TVLink,{r,b})}),H(ReportTool,{r,b})]})] })] });
}
function Time({ r, b }) {
    const [, frame] = (0, react_1.useState)(0);
    (0, react_1.useEffect)(() => { const t = setInterval(() => frame(n => n + 1), 90); return () => clearInterval(t); }, []);
    const left = Math.max(0, b.deadline - r.time);
    const duration = b.answerLeft!==undefined ? 45 : b.stage==='open' ? game_ts_1.defaults.buzzSeconds : b.rules.seconds;
    const phase = b.answerLeft!==undefined ? 'Llamada' : b.stage==='open' ? 'Pulsar' : 'Responder';
    const urgency = left <= 3000 ? 'urgent' : left <= Math.min(10000,Math.max(4000,duration*600)) ? 'warningTime' : '';
    if (!r.host && !r.synced)
        return (0, jsx_runtime_1.jsx)("div", { className: "muted", children: "Sincronizando\u2026" });
    return (0, jsx_runtime_1.jsxs)("div", { className: "timer "+urgency, children: [(0, jsx_runtime_1.jsx)("span",{children:phase}), (0, jsx_runtime_1.jsx)("progress", { "aria-label":phase, max: duration * 1000, value: left }), (0, jsx_runtime_1.jsxs)("b", { children: [Math.ceil(left / 1000), " s"] })] });
}
function Buzz({ r, b }) {
    const [sent, mark] = (0, react_1.useState)(''), lock = (0, react_1.useRef)('');
    const early = b.early.includes(r.id), waiting = b.stage === 'read';
    const [, refresh] = (0, react_1.useState)(0);
    const pressed = b.registered || sent === b.turn || b.queue.some(h => h.id === r.id);
    const state = () => r.connected && r.b === b ? (0, game_ts_1.buzzerState)(b, r.id, sent, r.synced ? r.time : b.started) : 'blocked';
    const signal = state(), can = signal !== 'blocked';
    (0, react_1.useEffect)(() => {
        if (signal !== 'ready' || !r.synced)
            return;
        const timeout = setTimeout(() => refresh(v => v + 1), Math.max(0, Math.ceil(b.deadline - r.time)));
        return () => clearTimeout(timeout);
    });
    (0, react_1.useLayoutEffect)(() => {
        if (signal !== 'ready')
            return;
        const root = document.documentElement;
        const theme = document.querySelector('meta[name="theme-color"]');
        const original = theme?.content;
        root.classList.add('readyToBuzz');
        tone(945, .24);
        buzzFeedback(25);
        if (theme)
            theme.content = '#23ea83';
        return () => {
            root.classList.remove('readyToBuzz');
            if (theme && original)
                theme.content = original;
        };
    }, [signal,b.gate]);
    function buzz() {
        if (!can || state() !== signal || lock.current === b.turn)
            return;
        lock.current = b.turn;
        if (r.tap(b)) {
            mark(b.turn);
            tone(waiting ? 145 : 650);
            navigator.vibrate?.(30);
        }
        else
            lock.current = '';
    }
    return (0, jsx_runtime_1.jsxs)("div", { className: "buzzbox", children: [(0, jsx_runtime_1.jsxs)("button", { className: 'buzz ' + (waiting ? 'red' : ''), disabled: !can, onPointerDown: e => { if (e.button === 0 && e.isPrimary) {
                    e.preventDefault();
                    buzz();
                } }, onClick: e => { if (e.detail === 0)
                    buzz(); }, onContextMenu: e => e.preventDefault(), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Zap, { fill: "currentColor" }), early ? '¡Falso!' : !can ? (pressed ? '¡Listo!' : 'Espera') : waiting ? 'Espera' : '¡Ya!'] }), (0, jsx_runtime_1.jsx)("p", { role: "status", children: early ? 'Te adelantaste. Quedas fuera de esta ronda.' : b.registered ? 'Pulsación registrada. Espera el orden.' : pressed ? 'Pulsación enviada.' : waiting ? 'Espera a que la pantalla se ponga verde.' : can ? '¡Toca el pulsador ahora!' : b.tied.length && !b.tied.includes(r.id) ? 'Solo juegan quienes empataron.' : 'Espera el resultado.' }),
        (0, jsx_runtime_1.jsx)('small',{className:'tapCount',children:b.progress ? 'Pulsaciones: ' + b.progress.count + ' de ' + b.progress.total : ''})] });
}
function FinalPodium({b, restart, host, viewer,r}) {
    const h=jsx_runtime_1.jsx, scores=game_ts_1.rank(b);
    const rows=b.podium||[];
    const order=[...new Set(rows.map(row=>row.place))].reverse();
    const [step,advance]=react_1.useState(()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 3 : 0);
    const complete=step>=order.length;
    react_1.useEffect(()=>{
        if(complete)return;
        const timer=setTimeout(()=>advance(n=>n+1),step ? 1350 : 400);
        return ()=>clearTimeout(timer);
    },[step,complete]);
    const winners=rows.filter(row=>row.place===1).map(row=>row.p);
    return h('main',{className:'room narrow',children:h('section',{className:'card stack center',children:[
        h(lucide_react_1.Trophy,{className:'trophy'}),
        h('div',{className:'eyebrow',children:'Resultados finales'}),
        h('h2',{'aria-live':'polite',children:!complete?'El podio':winners.length>1?'¡Empate en la cima!':winners.length?'¡Ganó '+winners[0].name+'!':'Fin de partida'}),
        h('div',{className:'podium revealPodium','aria-live':'polite',children:rows.map(({p,place})=>{
            const shown=order.indexOf(place)<step;
            return h('div',{'data-place':place,className:shown?'revealed':'concealed',children:[
                h('strong',{children:place+'º'}),h('b',{children:shown?p.name+(!host && p.id===viewer?' (tú)':''):'…'}),
                h('span',{children:shown?p.score+' pts':''})
            ]},p.id);
        })}),
        !complete && h('button',{className:'plain',onClick:()=>advance(3),children:'Mostrar resultados'}),
        complete && !host && b.myPlace>3 && h('div',{className:'ownFinish',role:'status',children:[
            h('span',{children:'Tu puesto'}),h('strong',{children:b.myPlace+'º de '+b.players.length})
        ]}),
        complete && !host && b.personal?.streak>=3 && h('span',{className:'streak',children:'🔥 '+b.personal.streak+' aciertos seguidos'}),
        complete && !host && h('p',{children:'Espera a que el anfitrión proponga otra partida.'}),
        complete&&h('div',{className:'confetti2','aria-hidden':true,children:Array.from({length:34},(_,i)=>h('i',{style:{left:(i*37%100)+'%',background:colors[i%6],animationDelay:(i%11)*.11+'s'}},i))}),
        complete&&h(Awards,{b}),complete&&host&&h(ReportTool,{r,b}),
        complete && host && h('details',{className:'stats',children:[
            h('summary',{children:'Resultados de todos'}),
            scores.map(p=>{const t=p.stats;return h('div',{children:[
                h('strong',{children:p.name+' · '+p.score+' pts'+(t?.streak>=3?' 🔥'+t.streak:'')}),
                h('p',{children:'Aciertos '+(t?.hits||0)+' · Fallos '+(t?.miss||0)+' · Salidas en falso '+(t?.early||0)}),
                h('small',{children:'Pulsación media '+(t?.count?(t.sum/t.count/1000).toFixed(3)+' s':'—')})
            ]},p.id)})
        ]}),
        complete&&host&&button('Revancha',()=>r.call('rematch'),'primary'),complete && host && h('button',{onClick:restart,children:[h(lucide_react_1.RotateCcw,{}),'Volver a la sala']})
    ]})});
}
function Round({ r, b }) {
    const g = r.game, stage = b.stage, host = r.host;
    const progress = stage === 'open' ? (host ? (0, game_ts_1.participation)(b) : b.progress) : undefined;
    const name = (id) => b.players.find(p => p.id === id)?.name;
    const action = (doIt) => () => { doIt(); r.broadcast(); };
    const last = b.round >= b.rules.rounds;
    const [end, confirm] = (0, react_1.useState)(false);
    R.useEffect(()=>{confirm(false)},[b.turn,stage==='final']);
    const h=jsx_runtime_1.jsx, activeId=b.active;
    const usable=host && stage==='judge'?g.options(activeId):[];
    if(b.selecting){
        const select=kind=>action(()=>g.resolveAid(kind,r.time));
        return h('main',{className:'room narrow',children:h('section',{className:'card stack center',children:[
            h('div',{className:'eyebrow',children:'Tiempo en pausa · '+Math.ceil((b.deadline-b.paused)/1000)+' s'}),
            h('h2',{children:host?'Comodín para '+name(activeId):'El anfitrión está eligiendo el comodín'}),
            host && h('p',{children:'Con ayuda, el acierto vale 1 punto.'}),
            host && h('div',{className:'aidgrid picker',children:game_ts_1.allAids.map(k=>h('button',{disabled:!usable.includes(k)||!g.player(activeId)?.online,onClick:select(k),children:k==='time'?'Llamada a un amigo · 45 s':game_ts_1.aids[k]},k))}),
            host && h('button',{className:'plain',onClick:select(null),children:'Cancelar y continuar'})
        ]})});
    }
    if (b.paused !== undefined)
        return (0, jsx_runtime_1.jsx)("main", { className: "room narrow", children: (0, jsx_runtime_1.jsxs)("section", { className: "card stack center", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Partida en pausa" }), host ? (0, jsx_runtime_1.jsxs)("button", { className: "primary", onClick: action(() => g.pause(r.time)), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Play, {}), "Continuar partida"] }) : (0, jsx_runtime_1.jsx)("p", { children: "Espera a que el anfitri\u00F3n contin\u00FAe." })] }) });
    const self=b.players.find(p=>p.id===r.id);
    if(stage!=='final'&&(b.spectator||self?.out||self?.bench||['bet','count','steal'].includes(stage)))return h(Scene,{r,b});
    const focus = !host && (stage === 'read' || stage === 'open');
    const personal = !host && stage==='result' && h('div',{className:'myPosition',role:'status',children:[
        h('strong',{children:b.personal?.title || 'Fin de la ronda'}),
        b.personal?.detail && h('span',{children:b.personal.detail}),
        b.personal?.streak>=3 && h('span',{className:'streak',children:'🔥 '+b.personal.streak+' aciertos seguidos'})
    ]});
    if (stage === 'final') return h(FinalPodium,{r,b,host,viewer:b.rules.mode==='team'?'team'+b.players.find(p=>p.id===r.id)?.team:r.id,restart:host?action(()=>g.restart()):undefined});
    return (0, jsx_runtime_1.jsxs)("main", { className: "room grid" + (focus ? " guestFocus" : !host ? " guestRound" : ""), children: [(0, jsx_runtime_1.jsxs)("section", { className: "card stack center play " + (!host && (stage === 'read' || stage === 'open') ? 'buzzerView' : ''), children: [(0, jsx_runtime_1.jsxs)("div", { className: "row meta", children: [(0, jsx_runtime_1.jsxs)("span", { children:b.duel?"Desempate":["Ronda ", b.round, " de ", b.rules.rounds] }), (0, jsx_runtime_1.jsx)("span", { children: b.category })] }), b.deadline > 0 ? (0, jsx_runtime_1.jsx)(Time, { b: b, r: r }) : !host && stage === 'read' ? (0, jsx_runtime_1.jsx)("div", { className: "timer muted", children: "Esperando la se\u00F1al" }) : null, h(Info2,{r,b}),b.question ? (0, jsx_runtime_1.jsx)("h2", { className: host ? "question" : "question guestQ", children: b.question }) : (0, jsx_runtime_1.jsx)("h2", { className: "guestQ", children: "Escucha la pregunta" }), b.answer && (0, jsx_runtime_1.jsxs)("div", { className: "answer", children: ["Respuesta \u00B7 ", (0, jsx_runtime_1.jsx)("strong", { children: b.answer })] }), stage === 'read' && host && (0, jsx_runtime_1.jsx)("p", { children: "Lee la pregunta en voz alta y abre los pulsadores." }), stage === 'open' && host && !b.preparing && (0, jsx_runtime_1.jsx)("h2", { className: "green", children: b.tied.length ? 'Desempate en curso' : '¡Pulsadores abiertos!' }), (stage === 'read' || stage === 'open') && !host && (0, jsx_runtime_1.jsx)(Buzz, { r: r, b: b }), stage === 'tie' && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("h2", { children: "\u00A1Empate t\u00E9cnico!" }), (0, jsx_runtime_1.jsx)("strong", { children: b.tied.map(name).join(' · ') }), (0, jsx_runtime_1.jsx)("p", { children: "Solo los empatados vuelven a pulsar cuando se active el bot\u00F3n." })] }), stage === 'judge' && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "eyebrow", children: b.answerLeft!==undefined?"Llamada en curso":"Turno de responder" }), (0, jsx_runtime_1.jsx)("h2", { children: [h(Face,{p:b.players.find(p=>p.id===b.active)}),b.active === r.id ? '¡Responde tú!' : name(b.active)] }), host && !b.help && h('button',{className:'wildcard',disabled:!usable.length||!g.player(activeId)?.online,onClick:action(()=>g.chooseAid(activeId,r.time)),children:!usable.length?'Ya no tiene más comodines':!g.player(activeId)?.online?'Jugador desconectado':'Comodín'}), (host || b.active===r.id) && h(jsx_runtime_1.Fragment,{children: b.help ? (0, jsx_runtime_1.jsxs)("div", { className: "summary", role: "status", children: [(0, jsx_runtime_1.jsx)("strong", { children: game_ts_1.aids[b.help.kind] }), b.help.kind === 'choices' ? host && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "aidgrid", children: b.help.values.map((v, i) => (0, jsx_runtime_1.jsxs)("div", { children: ['ABCD'[i], ". ", v] }, i)) }), (0, jsx_runtime_1.jsx)("small", { children: "Lee las cuatro alternativas en voz alta." })] }) : (0, jsx_runtime_1.jsx)("p", { children: b.help.kind==='time'?(b.answerLeft!==undefined?'45 s para consultar a alguien. Después quedan '+Math.ceil(b.answerLeft/1000)+' s para responder.':'Consulta terminada. Es hora de responder.'):b.help.values[0] })] }) :
                                    null }), host && b.answerLeft===undefined && (0, jsx_runtime_1.jsxs)("div", { className: "actions", children: [(0, jsx_runtime_1.jsx)("button", { onClick: action(() => g.pass(r.time)), children: "Siguiente" }), (0, jsx_runtime_1.jsxs)("button", { className: "good", onClick: action(() => g.correct(r.time)), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Check, {}), 'Correcto +'+((b.help?1:2)*b.mult+(b.bets?.[activeId]||0)+(b.rules.bonus&&!b.duel&&((g.player(activeId)?.stats?.streak||0)+1)%3===0?1:0))] })] })] }), stage === 'result' && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("h2", { children: b.note }), (host || b.winner === r.id) && b.winner && (0, jsx_runtime_1.jsxs)("strong", { className: "green", children: [name(b.winner), ' +'+b.points+(b.points===1?' punto':' puntos')] })] }), host && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(stage === 'read' || stage === 'tie') && (0, jsx_runtime_1.jsxs)("button", { className: "primary", onClick: action(() => g.open(r.time)), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Zap, {}), stage === 'tie' ? 'Iniciar desempate' : 'Abrir pulsadores'] }), stage === 'result' ? (0, jsx_runtime_1.jsx)("button", { className: "primary", onClick: action(() => g.next()), children: last ? (b.rules.decider!==false&&b.leadTie?'Jugar desempate':'Ver resultados') : 'Siguiente ronda' }) : (0, jsx_runtime_1.jsx)("button", { className: "plain", onClick: action(() => g.finish()), children: "Omitir pregunta" })] }), host&&b.canUndo&&button('Deshacer decisión',()=>r.call('undo')),(stage==='result'||host&&stage==='read')&&h(Report,{r},b.turn),host && stage !== 'result' && (0, jsx_runtime_1.jsx)("button", { onClick: action(() => g.pause(r.time)), children: "\u2161 Pausar partida" }), b.early.length > 0 && (0, jsx_runtime_1.jsxs)("div", { className: "warning", children: ["Salida en falso \u00B7 ", b.early.map(name).join(', '), " ", b.rules.penalty ? '(−' + b.rules.penalty + ')' : ''] })] }), !focus && (host || personal || b.queue.length > 0) && (0, jsx_runtime_1.jsxs)("section", { className: "card stack", children: [progress && (0, jsx_runtime_1.jsxs)("div", { className: "pressProgress", role: "status", children: [(0, jsx_runtime_1.jsxs)("div", { className: "row", children: [(0, jsx_runtime_1.jsx)("h3", { children: "Pulsaciones" }), (0, jsx_runtime_1.jsxs)("strong", { children: [progress.count, " de ", progress.total] })] }), (0, jsx_runtime_1.jsx)("progress", { "aria-label": "Pulsaciones recibidas", max: progress.total || 1, value: progress.count }), (0, jsx_runtime_1.jsx)("small", { children: "El orden se revela cuando todos pulsen o se agote el tiempo." })] }), stage !== 'open' && b.queue.length > 0 && (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h3", { children: "Orden de pulsaci\u00F3n" }), b.queue.map((h, i) => (0, jsx_runtime_1.jsxs)("div", { className: 'row hit ' + (b.active === h.id ? 'green' : ''), children: [(0, jsx_runtime_1.jsxs)("b", { children: [i + 1, ". ", name(h.id), " ", b.done.includes(h.id) ? '· pasó' : ''] }), (0, jsx_runtime_1.jsxs)("span", { children: h.rob?'Robo':[(h.ms / 1000).toFixed(3), " s"] })] }, h.id))] }), host ? (0, jsx_runtime_1.jsx)("section", { className: "standings", "aria-label": "Tabla de posiciones", children: (0, jsx_runtime_1.jsx)(Players, { r: r, b: b }) }) : personal, host && (0, jsx_runtime_1.jsxs)("button", { className: "plain", onClick: () => confirm(true), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Flag, {}), "Finalizar partida"] })] }), end && (0, jsx_runtime_1.jsxs)(Modal, { title: "\u00BFFinalizar partida?", close: () => confirm(false), children: [(0, jsx_runtime_1.jsx)("p", { children: "Se mostrar\u00E1n los resultados con los puntos actuales." }), (0, jsx_runtime_1.jsx)("button", { className: "primary", onClick: action(() => {confirm(false);g.end()}), children: "Ver resultados" })] })] });
}
function Fullscreen(){
    const h=jsx_runtime_1.jsx;
    const current=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
    const [full,setFull]=react_1.useState(current);
    const [error,showError]=react_1.useState(false);
    react_1.useEffect(()=>{
        const sync=()=>setFull(current());
        const events=['fullscreenchange','webkitfullscreenchange'];
        events.forEach(e=>document.addEventListener(e,sync));
        return ()=>events.forEach(e=>document.removeEventListener(e,sync));
    },[]);
    async function toggle(){
        try{
            const el=current()?document:document.documentElement;
            const fn=current()?(document.exitFullscreen||document.webkitExitFullscreen):(el.requestFullscreen||el.webkitRequestFullscreen);
            await fn.call(el);setFull(current());
        }catch{showError(true)}
    }
    const label=full?'Salir de pantalla completa':'Pantalla completa';
    return h(jsx_runtime_1.Fragment,{children:[
        h('button',{className:'icon','aria-label':label,title:label,onClick:toggle,children:h('svg',{viewBox:'0 0 24 24',width:21,height:21,fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',children:h('path',{d:full?'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6':'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6'})})}),
        error && h(Modal,{title:'Pantalla completa',close:()=>showError(false),children:h('p',{children:'El navegador no permitió cambiar a pantalla completa. Prueba a abrir el enlace en otro navegador.'})})
    ]});
}
function App() {
    const [r, enter] = (0, react_1.useState)(null), [, paint] = (0, react_1.useState)(0);
    const [sound, mute] = (0, react_1.useState)((0, net_ts_1.read)('sound') !== 'off');
    const [modal, show] = (0, react_1.useState)('');
    const start = (rules, code = '', name = '') => {
        if (code && location.protocol !== "file:")
            history.replaceState({}, '', location.pathname + '?sala=' + code + '&v=' + ice_ts_1.build+(watchTV?'#tv='+watchTV:''));
        enter(new Direct(rules, () => paint(i => i + 1), code, name));
    };
    (0, react_1.useEffect)(() => { window.scrollTo(0, 0); }, [r?.b?.stage, r?.b?.round]);
    const leave = () => { r?.stop(); enter(null); show(''); if (location.protocol !== 'file:')
        history.replaceState({}, '', location.pathname); };
    (0, react_1.useLayoutEffect)(() => {
        const restored=invite?null:JSON.parse(sessionStorage.getItem('hostRoom')||'null')
        if (valid(invite)) start(preferences(),invite,readLocal('name'))
        else if(!invite&&restored?.state)enter(new Direct(preferences(),()=>paint(i=>i+1),'','',restored))
        document.addEventListener('pointerdown', unlock, { once: true });
    }, []);
    (0, react_1.useEffect)(() => {
        if (!r)
            return;
        let lock, stale = false;
        async function wake() {
            if (document.visibilityState !== 'visible' || !navigator.wakeLock)
                return;
            try {
                const w = await navigator.wakeLock.request('screen');
                if (stale)
                    void w.release();
                else
                    lock = w;
            }
            catch { }
        }
        const protect = (e) => { if (r.host && r.game.b.players.length) {
            e.preventDefault();
            e.returnValue = true;
        } };
        wake();
        const resume = () => {
            if (document.visibilityState !== 'visible') return;
            if (!lock || lock.released) wake();
            if (navigator.onLine !== false) r.net.resume();
        };
        const offline = () => {
            if (!r.host) return;
            r.net.cancelCheck();
            r.net.offline = true;
            r.net.notify();
        };
        const restored = e => { if (e.persisted) resume(); };
        document.addEventListener('visibilitychange', resume);
        window.addEventListener('pageshow', restored);
        window.addEventListener('online', resume);
        window.addEventListener('offline', offline);
        window.addEventListener('beforeunload', protect);
        return () => { stale = true; void lock?.release(); document.removeEventListener('visibilitychange', resume);
            window.removeEventListener('pageshow', restored);
            window.removeEventListener('online', resume);
            window.removeEventListener('offline', offline);
            window.removeEventListener('beforeunload', protect); };
    }, [r]);
    const b = r?.b;
    const sounded=R.useRef('');
    R.useEffect(()=>{
      if(b?.stage==='judge'&&b.active===r.id)buzzFeedback([100,80,100])
      if(b?.stage==='result'&&b.winner===r.id)buzzFeedback([60,40,60,40,160])
      if(b?.stage==='result'&&(b.early.includes(r.id)||b.done.includes(r.id)))buzzFeedback(350)
      if(b?.stage==='final'&&!b.spectator&&readLocal('lastFinal')!==b.turn){saveLocal('lastFinal',b.turn);saveLocal('games',String(1+(+readLocal('games')||0)))}
    },[b?.stage,b?.active,b?.turn]);
    (0, react_1.useEffect)(() => {
        if (b?.stage === 'open' && !b.preparing && b.paused===undefined && r?.host && sounded.current!==b.gate) {
            sounded.current=b.gate;
            tone(945, .24);
        }
        if (b?.stage === 'judge')
            tone(540);
        if (b?.stage === 'result')
            tone(b.winner ? 1120 : 240, .28);
    }, [b?.stage, b?.active,b?.preparing,b?.gate]);
    return (0, jsx_runtime_1.jsxs)("div", { className: "app", children: [(0, jsx_runtime_1.jsxs)("header", { children: [(0, jsx_runtime_1.jsxs)("div", { className: "brand", children: [(0, jsx_runtime_1.jsx)("img", { src: "./bolt.svg", alt: "" }), "Pulso",jsx_runtime_1.jsx("span",{className:"versionTag",children:"v2.6"})] }), (0, jsx_runtime_1.jsxs)("div", { className: "tools", children: [jsx_runtime_1.jsx(Fullscreen,{}), r && (0, jsx_runtime_1.jsx)("strong", { className: "roomcode", children: r.code }), (0, jsx_runtime_1.jsx)("button", { className: "icon", "aria-label": sound ? 'Silenciar' : 'Activar sonido', onClick: () => { unlock(); (0, net_ts_1.save)('sound', sound ? 'off' : 'on'); mute(!sound); if (!sound)
                                    tone(700); }, children: sound ? (0, jsx_runtime_1.jsx)(lucide_react_1.Volume2, {}) : (0, jsx_runtime_1.jsx)(lucide_react_1.VolumeX, {}) }), (0, jsx_runtime_1.jsxs)("button", { className: "help", "aria-label": "C\u00F3mo jugar", onClick: () => show('help'), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.CircleHelp, {}), (0, jsx_runtime_1.jsx)("span", { children: "C\u00F3mo jugar" })] }), r && (0, jsx_runtime_1.jsx)("button", { className: "icon", "aria-label": "Salir de la sala", onClick: () => r.connected ? show('leave') : leave(), children: (0, jsx_runtime_1.jsx)(lucide_react_1.LogOut, {}) })] })] }), !r ? (0, jsx_runtime_1.jsx)(Home, { start: start }) : !b || !r.connected ? H(ConnectionView_tsx_1.ConnectionView,{r:r.net,leave}) : (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [r.host && H(HostAccess,{net:r.net,lobby:b.stage==='lobby'}),r.error&&H('div',{className:'warning',children:r.error}),b.spectator&&b.stage==='lobby'?H(Scene,{r,b}):b.stage === 'lobby' ? (0, jsx_runtime_1.jsx)(Lobby, { r: r, b: b }) : (0, jsx_runtime_1.jsx)(Round, { r: r, b: b })] }), modal === 'help' && (0, jsx_runtime_1.jsxs)(Modal, { title: "C\u00F3mo jugar", close: () => show(''), children: [(0, jsx_runtime_1.jsxs)("p", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Crown, {}), " ", (0, jsx_runtime_1.jsx)("strong", { children: "Crea una sala." }), " Comparte el QR o el c\u00F3digo y ajusta las reglas. Para reducir el retraso, usen la misma red Wi-Fi."] }), (0, jsx_runtime_1.jsxs)("p", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Hand, {}), " ", (0, jsx_runtime_1.jsx)("strong", { children: "Espera la se\u00F1al." }), " El anfitri\u00F3n lee la pregunta. Toca el pulsador cuando la pantalla se ponga verde. Si te adelantas, pierdes el turno y se aplica la penalizaci\u00F3n."] }), (0, jsx_runtime_1.jsxs)("p", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Zap, {}), " ", (0, jsx_runtime_1.jsx)("strong", { children: "Responde en voz alta." }), " Quien pulsa primero responde primero. Pide el comodín en voz alta. El anfitrión lo selecciona y el reloj se pausa mientras elige. El anfitrión lee las alternativas. La llamada da 45 segundos para consultar a alguien y luego sigue el tiempo restante."] }), (0, jsx_runtime_1.jsxs)("p", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Trophy, {}), " ", (0, jsx_runtime_1.jsx)("strong", { children: "Suma puntos." }), " El anfitri\u00F3n marca \u00ABCorrecto\u00BB para sumar 2 puntos (1 con comodín) o \u00ABSiguiente\u00BB para pasar al siguiente. Si se acaba el tiempo, el turno pasa solo."] }), (0, jsx_runtime_1.jsx)("p", { className: "muted", children: 'Pulso prioriza la conexión directa con el anfitrión. Mantén su pantalla encendida y Pulso en primer plano. Necesitan internet para conectar.' }), H(Theme,{}), H('p',{children:'Los tiempos de pulsación dependen de la conexión. El robo se activa durante tres segundos tras un fallo. Si hay empate al final, solo juegan los líderes.'}), (0, jsx_runtime_1.jsx)("button", { className: "primary", onClick: () => show(''), children: "Entendido" })] }), modal === 'leave' && (0, jsx_runtime_1.jsxs)(Modal, { title: r?.host ? '¿Cerrar la sala?' : '¿Salir de la sala?', close: () => show(''), children: [(0, jsx_runtime_1.jsx)("p", { children: r?.host ? 'Todos se desconectarán y se perderá el marcador.' : 'Puedes volver con el mismo navegador y código mientras la sala siga abierta.' }), (0, jsx_runtime_1.jsx)("button", { className: "primary", onClick: leave, children: r?.host ? 'Cerrar sala' : 'Salir' }), (0, jsx_runtime_1.jsx)("button", { onClick: () => show(''), children: "Cancelar" })] })] });
}

function ReportTool({r,b}){return H(Tool,{title:'Reportadas · '+b.reports.length,icon:H(lucide_react_1.Flag,{}),help:'Revisa las preguntas reportadas. Puedes excluirlas de próximas salas en este dispositivo.',children:H(Reports,{r,b})})}

const diagnostic = new URLSearchParams(location.search).has('diagnostico') && !invite;
const serviceTest = new URLSearchParams(location.search).has('conexion') && !invite;
if (diagnostic)
    document.title = 'Pulso · Medir latencia';
if (serviceTest)
    document.title = 'Pulso · Comprobar servicio';
(0, client_1.createRoot)(document.getElementById('root')).render(serviceTest ? (0, jsx_runtime_1.jsx)(ConnectionView_tsx_1.ServicePage, {}) : diagnostic ? (0, jsx_runtime_1.jsx)(Diagnostic_tsx_1.default, {}) : (0, jsx_runtime_1.jsx)(App, {}));

};
modules["./net.ts"]=(exports,require)=>{// Public HTTPS endpoint only. Never embed a TURN key or bearer token.
const turnEndpoint = 'https://pulso-turn.blacknoir01-pulso.workers.dev/turn'
exports.turnEnabled = !!turnEndpoint
const turnMessages = {
 'TURN-01':'El servicio de retransmisión no está disponible.',
 'TURN-02':'Las credenciales de retransmisión caducaron o no son válidas.',
 'TURN-03':'El servicio rechazó la autorización.',
 'TURN-04':'Se alcanzó el límite mensual de retransmisión.',
 'TURN-05':'No se pudo establecer la conexión retransmitida.',
 'TURN-06':'Demasiados intentos. Espera un minuto.'
}
// No permanent credentials or storage. Every new negotiation gets a fresh TTL.
async function requestRelay(){
 if(!turnEndpoint) throw 'TURN-01'
 const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),6000)
 try{
  const res=await fetch(turnEndpoint,{method:'POST',cache:'no-store',credentials:'omit',redirect:'error',signal:controller.signal})
  const data=await res.json()
  if(!res.ok)throw Object.hasOwn(turnMessages,data.code)?data.code:'TURN-01'
  const servers=data.iceServers?.filter(s=>s.username&&s.credential&&Array.isArray(s.urls)&&s.urls.every(u=>/^turns?:turn\.cloudflare\.com:/.test(u))&&s.urls.length)
  if(!servers?.length||!Number.isFinite(data.ttl)||data.ttl<60||data.ttl>1800)throw 'TURN-02'
  return {iceServers:servers,iceTransportPolicy:'relay'}
 }finally{clearTimeout(timer)}
}
exports.checkRelay=async()=>{
 try{await requestRelay();return ''}
 catch(code){return turnMessages[code]||turnMessages['TURN-01']}
}
function unansweredIce(trace,age){
 const stats=trace.stats
 return age>=8000 && trace.answer && trace.mode==='normal' && trace.ice==='checking' &&
  stats?.sent>0 && stats.received===0 &&
  [trace,trace.lan,trace.reverse].every(t=>!t?.channel && !t?.stats?.success &&
   !t?.stats?.incoming && !t?.stats?.received && !['connected','completed'].includes(t?.ice))
}
function latency(samples,t){
 const recent=samples.filter(x=>t>=x.time&&t-x.time<=10000&&x.rtt>=0&&Number.isFinite(x.rtt))
 const values=recent.map(x=>x.rtt).sort((a,b)=>a-b)
 const count=values.length
 if(!count)return {count,rtt:null,jitter:null}
 const rtt=values[Math.floor(count/2)]
 // Keep isolated spikes out of the opening time, but reduce credit on unstable links.
 const jitter=values[count-1]-values[0]
 const best=recent.reduce((a,b)=>a.rtt<b.rtt?a:b)
 return {count,rtt,jitter,delta:best.delta}
}
function creditFor(samples,t,cap){
 const {count,rtt,jitter}=latency(samples,t)
 if(!cap||count<3)return 0
 return Math.max(0,Math.min(cap,100,Math.floor((rtt-jitter)/2)))
}
function openingLead(board,links,t){
 const mode=board.rules.syncMode
 if(mode==='off')return 0
 const precise=mode==='precise'
 let lead=0
 for(const p of board.players){
  if(!p.online||p.out||p.bench||board.early.includes(p.id)||board.done.includes(p.id)||
    (board.tied.length&&!board.tied.includes(p.id)))continue
  const link=links.get(p.id)
  if(!link)continue
  const {count,rtt,jitter}=latency(link.samples,t)
  const margin=precise?75:32
  const variation=Math.min(precise?90:40,(jitter||0)*(precise?1:0.5))
  lead=Math.max(lead,(count?rtt/2:100)+margin+variation)
 }
 return Math.min(precise?450:250,Math.ceil(lead))
}
async function updateRoute(link){
 try{
  const route=connection_ts_1.selectedRoute(await link.c.peerConnection.getStats())
  if(route)link.route=route.includes('relay')?'TURN':route.includes('—')?'Ruta sin confirmar':'Directa'
 }catch{}
}

// PeerJS constructs the answering RTCPeerConnection synchronously inside OFFER.
// Apply this configuration only to that offer. Other players keep their own ICE.
function enableRelayAnswers(peer){
 if(!turnEndpoint||typeof peer._handleMessage!=='function')return
 const handle=peer._handleMessage.bind(peer)
 peer._handleMessage=function(message){
  if(message.type!=='OFFER'||message.payload?.metadata?.pulsoIce!=='TURN'||
     peer.pulsoPolicy()==='direct'||!/^pulsoplayer-[a-f0-9]{24}$/.test(message.src))
   return handle(message)
  // A restrictive host may also need a relay. Client-only TURN still works
  // when the host cannot obtain credentials but can send UDP.
  requestRelay().catch(()=>null).then(config=>{
   if(peer.destroyed)return
   const previous=peer.options.config
   try{
    if(config&&peer.pulsoPolicy()!=='direct')
     peer.options.config={iceServers:[...previous.iceServers,...config.iceServers]}
    handle(message)
   }finally{peer.options.config=previous}
  })
 }
}


"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Room = void 0;
exports.read = read;
exports.save = save;
exports.options = options;
exports.checkService = checkService;
const connection_ts_1 = require("./connection.ts");
const ice_ts_1 = require("./ice.ts");
const peerjs_1 = require("peerjs");
const game_ts_1 = require("./game.ts");
function read(key) {
    try {
        return localStorage.getItem('pulso:' + key) || '';
    }
    catch {
        return '';
    }
}
function save(key, value) {
    try {
        localStorage.setItem('pulso:' + key, value);
    }
    catch { }
}
const now = () => performance.now();
function send(c, message) {
    if (c?.open)
        try {
            c.send(message);
            return true;
        }
        catch {
            c.close();
        }
    return false;
}
function clean(s) { return typeof s === 'string' ? s.replace(/[\u0000-\u001f\u202A-\u202E]/g, '').trim().slice(0, 18) : ''; }
const env = {} || {};
function options() {
    const server = env.VITE_PEER_HOST;
    const local = env.VITE_LOCAL_SIGNAL === '1';
    const secure = location.protocol === 'https:';
    const config = { iceServers: env.VITE_LAN_ONLY === '1' ? [] : [{ urls: ice_ts_1.google }] };
    if (local)
        return { host: location.hostname, port: Number(location.port) || (secure ? 443 : 80), path: '/pulso-signal', secure, config };
    if (server)
        return { host: server, port: Number(env.VITE_PEER_PORT) || 443, path: env.VITE_PEER_PATH || '/', secure: true, config };
    return { secure: true, config };
}
class Room {
    host;
    code;
    game;
    board = null;
    id = '';
    status = '';
    terminal = false;
    connected = false;
    offset = 0;
    synced = false;
    peer;
    stopped = false;
    links = new Map();
    identities = new Map();
    blocked = new Set();
    conn;
    last = 0;
    retry;
    watchdog;
    inspect;
    ticker;
    progressPending = false;
    token = '';
    name = '';
    notify;
    attempts = 0;
    directFailures = 0;
    collisions = 0;
    peerOptions;
    constructor(rules, notify, code = '', name = '', opts = options(), restore=null) {
        this.host = !code;
        this.restored = !!restore;
        this.game = new game_ts_1.Game(rules);
        this.notify = notify;
        this.code = restore?.code || code || (0, game_ts_1.random)(6, game_ts_1.codeChars);
        this.peerOptions = opts;
        this.name = clean(name);
        if (!this.host) {
            this.tv=location.hash.startsWith('#tv=')?location.hash.slice(4):''
            this.token = this.tv ? game_ts_1.random(32) : read('token:' + code) || (0, game_ts_1.random)(32);
            if(!this.tv)save('token:' + code, this.token);
        }
        if(this.host){
            const {avatars,colors,Party,empty,random}=game_ts_1
            const get=(k)=>{try{return JSON.parse(read(k))||[]}catch{return []}}
            this.room=restore?.room||{users:{},reports:[],tv:random(32),hostProfile:{face:read('face')||avatars[0],color:read('color')||colors[0]}}
            this.game=new Party(restore?.state||{b:empty(game_ts_1.rules(rules)),seen:get('history'),blockedQ:get('blocked')})
            if(!exports.turnEnabled && this.game.b.rules.network==='relay')this.game.b.rules.network='auto'
            if(restore){
                this.identities=new Map(restore.ids);this.blocked=new Set(restore.blocked)
                const d=now()-restore.time,g=this.game
                for(const k of ['started','deadline','paused'])if(g.b[k])g.b[k]+=d
                if(g.limit)g.limit+=d
                if(g.undo)g.undo.at+=d
                for(const p of g.b.players){p.online=false;p.rtt=null}
                this.room.users={}
            }
        }
        this.ticker = setInterval(() => this.tick(), 40);
        this.init();
    }
    get b() { return this.host ? this.game.b : this.board; }
    get time() { return now() + this.offset; }
    trace = new connection_ts_1.Trace();
    failures = [];
    paused = false;
    busy = true;
    get service() { return this.peerOptions.host ? 'Personalizado' : '0.peerjs.com'; }
    get attempt() { return this.attempts + Number(this.busy); }
    show(msg) { this.status = msg; this.notify(); }
    arm(ms) {
        clearTimeout(this.watchdog);
        this.watchdog = setTimeout(() => this.again('timeout'), ms);
    }
    policy = 'auto';
    async init() {
        if (this.stopped)
            return;
        this.trace = new connection_ts_1.Trace();
        this.busy = true;
        this.paused = false;
        this.show('Contactando con el servicio…');
        const old = this.peer;
        this.peer = undefined;
        old?.destroy();
        if (typeof WebSocket === 'undefined') {
            this.again('no-ws');
            return;
        }
        if (typeof RTCPeerConnection === 'undefined') {
            this.again('no-rtc');
            return;
        }
        const relay = !this.host && (this.policy==='relay' ||
            (this.policy==='auto' && exports.turnEnabled && this.directFailures%2===1));
        let config;
        this.relay = relay;
        if(relay){
            this.show('Preparando la conexión por TURN…');
            try { config=await requestRelay(); }
            catch(error){
                if(this.stopped)return;
                this.again(typeof error==='string'?error:'TURN-01');
                return;
            }
            if(this.stopped)return;
        }
        let p;
        try {
            const mode = this.trace.mode = relay ? 'TURN' : this.host ? 'normal' : (0, ice_ts_1.retryMode)(this.directFailures);
            const opts = relay ? {...this.peerOptions,config} : mode === 'normal' ? this.peerOptions : { ...this.peerOptions, config: (0, ice_ts_1.backupConfig)(this.peerOptions.config) };
            p = this.peer = new peerjs_1.Peer(this.host ? 'pulso-v9-' + this.code : 'pulsoplayer-' + (0, game_ts_1.random)(24), opts);
            if(this.host){
                p.pulsoPolicy=()=>this.game.b.rules.network||'auto';
                enableRelayAnswers(p);
            }
            (0, ice_ts_1.enableGroupedIce)(p);
            this.trace.watch(p);
        }
        catch {
            this.again('startup');
            return;
        }
        const valid = () => !this.stopped && this.peer === p;
        let receiveReturn;
        this.arm(12000);
        p.on('open', () => {
            if (!valid())
                return;
            if (!this.host && !this.busy)
                return;
            this.trace.registered = true;
            if (this.host) {
                this.offline = false;
                clearTimeout(this.watchdog);
                clearTimeout(this.retry);
                this.retry = undefined;
                this.connected = true;
                this.attempts = 0;
                this.failures = [];
                this.busy = false;
                this.show('');
            }
            else if (!this.conn) {
                const trace = this.trace;
                trace.phase = 1;
                this.show('Buscando al anfitrión…');
                this.arm(15000);
                let c;
                try {
                    c = this.conn = p.connect('pulso-v9-' + this.code, { serialization: 'json', reliable: true, metadata: { pulsoIce: trace.mode, pulsoBuild: ice_ts_1.build, allowReturn: trace.mode === 'normal' } });
                }
                catch {
                    this.again('webrtc');
                    return;
                }
                if (!c) {
                    this.again('webrtc');
                    return;
                }
                // The ANSWER is delivered before ICE completes, even if admission fails.
                p.socket.on('message', (msg) => {
                    if (valid() && msg.type === 'ANSWER' && msg.src === c.peer && msg.payload?.connectionId === c.connectionId) {
                        trace.hostBuild = (0, ice_ts_1.readBuild)(msg.payload.pulsoBuild);
                        const policy=msg.payload.pulsoPolicy;
                        if(['direct','relay','auto'].includes(policy)){
                            this.policy=policy;
                            if(this.busy&&((policy==='relay'&&!relay)||(policy==='direct'&&relay))){
                                clearTimeout(this.watchdog);
                                clearInterval(this.inspect);
                                this.busy=false;
                                this.conn=undefined;
                                this.init();
                            }
                        }
                    }
                });
                const active = new Map();
                let started = 0, extended = false;
                const waiting = () => valid() && this.busy && this.conn === c && !trace.channel;
                const watch = (link, log) => {
                    active.set(link, log);
                    const pc = link.peerConnection;
                    const current = () => valid() && active.has(link) && !!this.conn;
                    pc?.addEventListener?.('icecandidateerror', e => { if (current() && Number.isInteger(e.errorCode))
                        log.stunErrors.add(e.errorCode); });
                    const observe = () => {
                        if (!current())
                            return;
                        log.read(pc);
                        if (link === c && log.phase === 2 && !started) {
                            started = now();
                            this.show(relay?'Abriendo la conexión por TURN…':trace.mode === 'normal' ? 'Abriendo la conexión directa…' : 'Probando otra ruta directa…');
                            this.arm(15000);
                            this.inspect = setInterval(inspect, 2000);
                        }
                    };
                    pc?.addEventListener?.('signalingstatechange', observe);
                    pc?.addEventListener?.('iceconnectionstatechange', observe);
                    pc?.addEventListener?.('icegatheringstatechange', observe);
                    observe();
                    link.on('open', () => {
                        if (!current() || !waiting())
                            return;
                        clearInterval(this.inspect);
                        // Select exactly one data channel before identifying the player.
                        this.conn = link;
                        for (const other of active.keys())
                            if (other !== link) {
                                active.delete(other);
                                other.close();
                            }
                        log.read(pc);
                        log.phase = 3;
                        log.channel = true;
                        log.hostBuild ??= trace.hostBuild;
                        this.trace = log;
                        void log.sample(pc, true).then(() => { if (current())
                            this.notify(); });
                        this.arm(8000);
                        this.show('Confirmando tu entrada…');
                        if (!send(link, { type: 'hello', scheduled:true, tv:this.tv, face:read('face'),color:read('color'), token: this.token, name: this.name }))
                            this.again('hello');
                    });
                    link.on('data', m => { if (current() && this.conn === link && log.channel)
                        this.receive(link, m); });
                    const lost = (type) => {
                        if (!current())
                            return;
                        log.read(pc);
                        active.delete(link);
                        if (!active.size)
                            this.again(type);
                    };
                    link.on('close', () => lost('channel-closed'));
                    link.on('error', e => lost(e.type));
                };
                const inspect = () => {
                    if (!waiting()) {
                        clearInterval(this.inspect);
                        return;
                    }
                    for (const [link, log] of active) {
                        const pc = link.peerConnection;
                        if (pc) {
                            log.read(pc);
                            void log.sample(pc);
                        }
                    }
                    const age = now() - started;
                    if(this.policy==='auto' && exports.turnEnabled && unansweredIce(trace,age)){
                        this.again('timeout');
                        return;
                    }
                    // Race one local-only offer while the original candidate pairs keep checking.
                    if (trace.mode === 'normal' && !trace.lan && trace.ice === 'checking' && age >= 3800 &&
                        trace.local?.local && trace.remote?.local && active.has(c) && p.open) {
                        trace.lan = new connection_ts_1.Trace();
                        const lan = trace.lan;
                        lan.mode = 'LAN';
                        lan.phase = 1;
                        lan.registered = true;
                        lan.wsOpen = trace.wsOpen;
                        try {
                            const extra = p.connect(c.peer, { serialization: 'json', reliable: true, metadata: { pulsoIce: 'LAN' } });
                            if (extra && (0, ice_ts_1.localOnly)(extra.peerConnection)) {
                                watch(extra, lan);
                                this.show('Probando también por Wi-Fi local…');
                            }
                            else {
                                extra?.close();
                                trace.lan.ice = 'no disponible';
                            }
                        }
                        catch {
                            trace.lan.ice = 'no disponible';
                        }
                    }
                    if (!extended && age >= 12000 && age < 15000 && trace.mode === 'normal' &&
                        [...active.values()].some(t => t.ice === 'checking' && t.gathering === 'gathering')) {
                        extended = true;
                        this.arm(Math.max(1, 26000 - age));
                        this.show('El navegador sigue comprobando rutas…');
                    }
                };
                receiveReturn = link => {
                    if (!waiting() || trace.mode !== 'normal' || trace.reverse || !(0, ice_ts_1.acceptsReturn)(c, link))
                        return false;
                    const back = trace.reverse = new connection_ts_1.Trace();
                    back.mode = 'inverso';
                    back.phase = 2;
                    back.registered = true;
                    back.wsOpen = trace.wsOpen;
                    back.hostBuild = (0, ice_ts_1.readBuild)(link.metadata.pulsoBuild);
                    watch(link, back);
                    this.show('El anfitrión está probando el enlace de vuelta…');
                    return true;
                };
                watch(c, trace);
            }
        });
        p.on('connection', c => {
            if (!valid())
                return c.close();
            if (!this.host) {
                if (!receiveReturn?.(c))
                    c.close();
                return;
            }
            // A receipt proves the signaling service can deliver offers to this room.
            // It does not require ICE to work or create a player.
            if (this.check && c.peer === this.check.id) {
                this.cancelCheck();
                this.show('');
                return c.close();
            }
            const policy=p.pulsoPolicy(), relayed=c.metadata?.pulsoIce==='TURN';
            // The first ANSWER advertises policy even before a data channel can open.
            if((policy==='relay'&&!relayed)||(policy==='direct'&&relayed)){
                c.on('open',()=>c.close());
                setTimeout(()=>c.close(),16000);
                return;
            }
            this.accept(c);
            // Only reply to the requesting player, never to a target supplied in metadata.
            if (c.metadata?.allowReturn === true && c.metadata.pulsoIce === 'normal' && /^pulsoplayer-[a-f0-9]{24}$/.test(c.peer)) {
                const timer = setTimeout(() => {
                    if (!valid() || !p.open || !c.peerConnection || c.open || this.links.size >= 32)
                        return;
                    if ([...this.links.values()].some(l => l.c.peer === c.peer))
                        return;
                    try {
                        const reply = p.connect(c.peer, { serialization: 'json', reliable: true,
                            metadata: { pulsoIce: 'inverso', replyTo: c.connectionId, pulsoBuild: ice_ts_1.build } });
                        if (reply)
                            this.accept(reply);
                    }
                    catch { /* Leave the original offer and its retries intact. */ }
                }, 6200);
                const cancel = () => clearTimeout(timer);
                c.on('open', cancel);
                c.on('error', cancel);
                c.on('close', cancel);
            }
        });
        p.on('error', e => {
            if (!valid())
                return;
            if (this.host && e.type === 'unavailable-id' && !this.connected && !this.restored && this.collisions++ < 4) {
                this.code = (0, game_ts_1.random)(6, game_ts_1.codeChars);
                this.init();
                return;
            }
            if (this.host && this.connected && p.open)
                return;
            if (!this.host && this.connected && this.conn?.open)
                return;
            // A rejected candidate is not a failed call. Other ICE routes may still connect.
            if (e.type === 'webrtc' && this.conn?.peerConnection) {
                this.trace.rtcWarning = true;
                this.trace.read(this.conn.peerConnection);
                if (this.trace.offer || this.trace.answer)
                    return;
            }
            this.again(e.type);
        });
        p.on('disconnected', () => {
            if (valid() && (this.host || !this.connected))
                this.again('signal-lost');
        });
    }
    cancelCheck() {
        const check = this.check;
        this.check = undefined;
        if (!check) return;
        clearTimeout(check.timer);
        check.peer?.destroy();
    }
    resume() {
        if (this.stopped || this.paused) return;
        this.offline = false;
        if (!this.host || !this.connected) {
            if (this.retry) this.retryNow();
            return;
        }
        if (this.busy || this.check) return;
        if (!this.peer?.open || this.peer.disconnected || this.peer.destroyed)
            return this.retryNow();
        clearTimeout(this.retry);
        this.retry = undefined;
        const check = this.check = { id: 'pulsocheck-' + game_ts_1.random(24) };
        const failed = () => {
            if (this.check !== check) return;
            this.cancelCheck();
            // Keep existing data channels alive while renewing registration.
            if (this.peer?.open) this.peer.disconnect();
            this.retryNow();
        };
        this.show('Comprobando el acceso a la sala…');
        check.timer = setTimeout(failed, 8000);
        try {
            const tester = check.peer = new peerjs_1.Peer(check.id, this.peerOptions);
            tester.on('error', failed);
            tester.on('open', () => {
                if (this.check !== check) return;
                try {
                    const channel = tester.connect('pulso-v9-' + this.code, {serialization:'json'});
                    if (!channel) return failed();
                    channel.on('error', failed);
                } catch { failed(); }
            });
        } catch { failed(); }
    }
    retryNow() {
        if (this.stopped || this.busy)
            return;
        clearTimeout(this.retry);
        this.retry = undefined;
        if (this.host && this.connected) {
            if (this.peer?.open && !this.peer.destroyed && !this.peer.disconnected) {
                this.show('');
                return;
            }
            if (!this.peer?.destroyed && this.peer?.disconnected) {
                this.trace = new connection_ts_1.Trace();
                this.busy = true;
                this.show('Recuperando el acceso de nuevos jugadores…');
                this.arm(12000);
                try {
                    this.peer.reconnect();
                    this.trace.watch(this.peer);
                }
                catch {
                    this.again('signal-lost');
                }
                return;
            }
        }
        if (this.paused) { this.attempts=0; this.policy='auto'; this.directFailures=0; }
        this.init();
    }
    again(type) {
        if (this.stopped || this.retry || this.paused || (!this.busy && !this.connected))
            return;
        this.cancelCheck();
        clearTimeout(this.watchdog);
        clearInterval(this.inspect);
        this.trace.read(this.conn?.peerConnection);
        const entry = this.trace.entry(type);
        const iceFailure=entry.error.phase===2||type==='webrtc'||entry.error.code==='P2P-01';
        if(!this.host && (iceFailure||this.relay))this.directFailures++;
        if(this.relay && (iceFailure || Object.hasOwn(turnMessages,type) || type==='startup')){
            const code=Object.hasOwn(turnMessages,type)?type:
                this.trace.stunErrors?.has(401)?'TURN-03':this.trace.stunErrors?.has(438)?'TURN-02':'TURN-05';
            entry.error={code,title:turnMessages[code],phase:2,help:'Prueba otra red o pide al anfitrión que elija Automático.'};
        }else if(!this.host&&iceFailure&&this.policy==='direct'){
            entry.error.title='Esta red no admite el enlace directo en modo Competitivo';
        }else if(!this.host&&iceFailure&&!exports.turnEnabled){
            entry.error.help+=' TURN no está habilitado.';
        }
        this.failures = [...this.failures.slice(-2), entry];
        const ongoing = this.host ? this.connected : !!this.board;
        if (!this.host) {
            this.connected = false;
            this.synced = false;
            this.nextOffset=undefined;
            this.conn = undefined;
        }
        this.attempts++;
        this.busy = false;
        const waitingForHost = !this.host && /^SALA-0[12]$/.test(entry.error.code);
        const limit = (waitingForHost && !this.directFailures) || (this.restored && type === 'unavailable-id') ? 7 : 3;
        const mustRelay=this.policy==='relay'&&/^TURN-0[1346]$/.test(entry.error.code);
        const pendingRelay=!this.host&&iceFailure&&!this.relay&&exports.turnEnabled&&this.policy==='auto'&&!this.failures.some(f=>f.error.code.startsWith('TURN-'));
        if (mustRelay || (!ongoing && ((!pendingRelay&&this.attempts >= limit) || /^(WEB-|SIG-04)/.test(entry.error.code)))) {
            this.paused = true;
            const peer = this.peer;
            this.peer = undefined;
            queueMicrotask(() => peer?.destroy());
            this.show(entry.error.title);
            return;
        }
        const switching=!this.host && iceFailure && !this.relay && this.policy==='auto' && exports.turnEnabled;
        const delay = switching ? 150 : Math.min(6000, 1400 * this.attempts);
        this.retry = setTimeout(() => { this.retry = undefined; this.retryNow(); }, delay);
        this.show(switching?'Sin respuesta directa. Probando TURN…':waitingForHost ? 'Pide al anfitrión que vuelva a Pulso y mantenga la pantalla encendida. Reintentando…' :
            entry.error.title + '. Reintentando…' + (this.host && this.connected ? ' Los jugadores conectados pueden seguir jugando.' : ''));
    }
    fail(reason) {
        this.terminal = true;
        this.connected = false;
        this.failures = [];
        this.stop();
        this.show(reason);
    }
    receive(c, m) {
        if (!m)
            return;
        this.last = now();
        if (m.type === 'ping') {
            send(c, { type: 'pong', sent: m.sent, at: this.last });
            return;
        }
        if (m.type === 'sync') {
            // Keep a single local target while a gate is open.
            if(!this.synced||this.board?.stage!=='open')this.offset=m.delta;
            else this.nextOffset=m.delta;
            this.synced = true;
            if (this.board) {
                const me = this.board.players.find(p => p.id === this.id);
                if (me)
                    me.rtt = m.rtt;
            }
            this.notify();
            return;
        }
        if(m.type==='avatarResult'){
            this.avatarError=m.ok?'':'Esa combinación ya está en uso. Elige otra.'
            if(m.ok){save('face',m.face);save('color',m.color)}
            this.notify();return
        }
        if (m.type === 'bye') {
            this.fail(m.reason);
            return;
        }
        if (m.type !== 'state')
            return;
        clearTimeout(this.watchdog);
        clearTimeout(this.retry);
        this.retry = undefined;
        this.busy = false;
        this.trace.joined = true;
        this.failures = [];
        this.directFailures = 0;
        if(m.board.stage!=='open'&&this.nextOffset!==undefined){
            this.offset=this.nextOffset;
            this.nextOffset=undefined;
        }
        this.board = m.board;
        this.id = m.id;
        this.connected = true;
        this.attempts = 0;
        this.show('');
    }
    accept(c) {
        (0, ice_ts_1.prepareAnswer)(c);
        let link;
        // Allow the client's ICE check to finish before timing out its greeting.
        const expire = () => { if (!link)
            c.close(); };
        let limit = setTimeout(expire, 41000);
        c.on('open', () => {
            clearTimeout(limit);
            if (!link)
                limit = setTimeout(expire, 9000);
        });
        const disconnect = () => {
            clearTimeout(limit);
            if (!link || this.links.get(link.id) !== link || this.stopped)
                return;
            this.links.delete(link.id);delete this.room.users[link.id];
            const p = this.game.player(link.id);
            if (p) {
                p.online = false;
                p.rtt = null;
            }
            this.broadcast();
        };
        c.on('error', disconnect);
        c.on('close', disconnect);
        const reject = (reason) => { send(c, { type: 'bye', reason }); setTimeout(() => c.close(), 250); };
        c.on('data', raw => {
            const t = now(), m = raw;
            if (!m || this.stopped)
                return;
            if (!link) {
                if (m.type !== 'hello' || typeof m.token !== 'string' || !/^[a-f0-9]{32}$/.test(m.token))
                    return c.close();
                if (this.blocked.has(m.token))
                    return reject('El anfitrión te retiró de la sala.');
                const id = this.identities.get(m.token) || (0, game_ts_1.random)();
                let p = this.game.player(id);
                const tv=!!m.tv&&m.tv===this.room.tv
                if(m.tv&&!tv)return reject('Enlace de TV incorrecto.')
                if(this.links.size>=40&&!this.links.has(id))return reject('Sala llena.')
                const name=p?.name||this.unique(clean(m.name)||'Jugador '+(this.game.b.players.length+1),id)
                const {avatars,colors}=game_ts_1,n=this.game.b.players.length
                const face=avatars.includes(m.face)?m.face:avatars[n%avatars.length],color=colors.includes(m.color)?m.color:colors[n%colors.length]
                this.room.users[id]={id,name,tv,at:Date.now(),face,color}
                if(!p&&!tv&&this.game.b.stage==='lobby'){
                    if(n>=32){delete this.room.users[id];return reject('Sala llena.')}
                    p={id,name,...game_ts_1.pickAvatar(this.room,this.game.b,id,face,color,true),score:0,online:true,rtt:null}
                    this.game.b.players.push(p)
                }
                this.identities.set(m.token,id)
                clearTimeout(limit);
                const old = this.links.get(id);
                link = { c, id, tv, scheduled:m.scheduled===true, last: t, sent: -Infinity, samples: [] };
                link.route=c.metadata?.pulsoIce==='TURN'?'TURN':'Directa';
                this.links.set(id, link);
                if (old) {
                    send(old.c, { type: 'bye', reason: 'Continuaste la partida en otra pestaña.' });
                    setTimeout(() => old.c.close(), 200);
                }
                if(p){p.online=true;p.rtt=null;}
                this.broadcast();
                this.ping(link, t);
                return;
            }
            if (this.links.get(link.id) !== link)
                return;
            const p = this.game.player(link.id);
            if (m.type === 'pong' && m.sent === link.sent && link.answered!==link.sent && Number.isFinite(m.at)) {
                link.last = t;this.room.users[link.id].at=Date.now();
                link.answered=link.sent;
                const sample = { time:t, rtt: t - link.sent, delta: (t + m.sent) / 2 - m.at };
                link.samples = [...link.samples.slice(-5), sample];
                const best=latency(link.samples,t);
                const rtt=Math.round(best.rtt);
                if(p)p.rtt=rtt;send(c, { type: 'sync', delta: best.delta, rtt });
                this.notify();
            }
            else if (!p) return;
            else if(m.type==='command'&&['steal','bet','profile','report'].includes(m.action)){
                const ok=game_ts_1.modify(this.room,this.game,{id:p.id},m,false,t)
                if(m.action==='profile')send(c,{type:'avatarResult',ok:!!ok,face:p.face,color:p.color})
                this.broadcast()
            }
            else if (m.type === 'tap') {
                const advanced = this.game.tick(t);
                const credit=link.credit||0;
                const counted = this.game.hit(p.id, m.turn, m.gate, t,credit);
                // Broadcast the final order immediately. Coalesce interim counts on the next tick.
                if (advanced || (counted && (this.game.tick(t) || !m.gate)))
                    this.broadcast();
                else if (counted)
                    this.progressPending = true;
            }
            else if (m.type === 'name' && this.game.b.stage === 'lobby' && clean(m.name)) {
                p.name = this.unique(clean(m.name), p.id);
                this.broadcast();
            }
        });
    }
    unique(name, id) {
        let n = name, i = 1;
        while (this.game.b.players.some(p => p.id !== id && p.name.toLowerCase() === n.toLowerCase()))
            n = name.slice(0, 14) + ' ' + (++i);
        return n;
    }
    prepareOpening(t){
        const b=this.game.b
        for(const link of this.links.values()){
            link.credit=creditFor(link.samples,t,b.rules.credit)
        }
        return openingLead(b,this.links,t)
    }
    connectionDetails(p){
        const link=this.links.get(p.id)
        if(!link)return 'Sin conexión'
        const t=now(), b=this.game.b
        const {rtt,jitter,count}=latency(link.samples,t)
        const credit=b.stage==='open'?link.credit||0:creditFor(link.samples,t,b.rules.credit)
        const stable=jitter<=15?'Estable':jitter<=45?'Variable':'Inestable'
        const sync={off:'Desactivada',auto:'Automática',precise:'Precisa'}
        return [p.name+' · '+link.route,
            count?'Ping: '+Math.round(rtt)+' ms':'Midiendo ping…',
            count>=3?'Variación: '+Math.round(jitter)+' ms · '+stable:'Calculando estabilidad…',
            'Compensación: '+credit+' ms',
            'Sincronización: '+(sync[b.rules.syncMode]||sync.auto)].join('\n')
    }
    ping(l, t) {
        if(l.c.peerConnection && (!l.checked || t-l.checked>12000)){
            l.checked=t;
            void updateRoute(l);
        }
        l.sent = t; send(l.c, { type: 'ping', sent: t }); }
    tick() {
        const t = now();
        const resumed = t - this.lastTick > 5000;
        this.lastTick = t;
        if (this.host) {
            if (this.game.tick(t) || this.progressPending)
                this.broadcast();
            for (const l of this.links.values()) {
                if (resumed) {
                    l.samples=[];
                    l.last = t;
                    this.ping(l, t);
                } else if (t - l.last > 9500)
                    l.c.close();
                else {
                    // Don't overwrite an outstanding ping on slow connections.
                    const measuring=['read','tie'].includes(this.game.b.stage)
                    const interval=l.samples.length<3?450:measuring?900:2200
                    if(t-l.sent>(l.answered===l.sent?interval:3000))this.ping(l,t)
                }
            }
        }
        else if (this.connected && resumed)
            this.last = t;
        else if (this.connected && t - this.last > 10000)
            this.again('heartbeat');
    }
    broadcast() {
        this.progressPending = false;
        for (const link of this.links.values())this.sendBoard(link);
        this.notify();
    }
    sendBoard(link){
        clearTimeout(link.delayed)
        const {id,c,tv}=link,b=this.game.b
        if(this.stopped||this.links.get(id)!==link)return
        // Older clients light up as soon as they receive an open board.
        const remaining=b.started-now()
        if(!link.scheduled&&b.stage==='open'&&b.paused===undefined&&remaining>0){
            link.delayed=setTimeout(()=>this.sendBoard(link),Math.ceil(remaining))
            return
        }
        send(c,{type:'state',board:game_ts_1.stateFor(this.game,{id},false,tv,this.room),id})
    }
    command(m){return send(this.conn,{...m,type:'command'})}
    kick(id) {
        delete this.room.users[id]
        const link = this.links.get(id);
        this.links.delete(id);
        for (const [token, pid] of this.identities)
            if (pid === id)
                this.blocked.add(token);
        if (link) {
            send(link.c, { type: 'bye', reason: 'El anfitrión te retiró de la sala.' });
            setTimeout(() => link.c.close(), 200);
        }
        this.game.b.players = this.game.b.players.filter(p => p.id !== id);
        this.broadcast();
    }
    rename(name) { save('name', clean(name)); send(this.conn, { type: 'name', name }); }
    aid(kind, turn) { send(this.conn, { type: 'aid', kind, turn }); }
    tap(view = this.board) { return !!(this.connected && view && send(this.conn, { type: 'tap', turn: view.turn, gate: view.gate })); }
    stop(reason = 'El anfitrión cerró la sala.') {
        if (this.stopped)
            return;
        this.stopped = true;
        this.cancelCheck();
        clearInterval(this.ticker);
        clearInterval(this.inspect);
        clearTimeout(this.retry);
        clearTimeout(this.watchdog);
        for (const { c } of this.links.values())
            send(c, { type: 'bye', reason });
        const p = this.peer;
        if (this.host && this.links.size)
            setTimeout(() => p?.destroy(), 200);
        else
            p?.destroy();
    }
}
exports.Room = Room;
// A brief registration only. Never joins a room or sends a player name.
function checkService(done, opts = options(), restore=null) {
    let peer, closed = false;
    const trace = new connection_ts_1.Trace();
    const timeout = setTimeout(() => finish('timeout'), 10000);
    function dispose() {
        closed = true;
        clearTimeout(timeout);
        queueMicrotask(() => peer?.destroy());
    }
    function finish(type) {
        if (closed)
            return;
        dispose();
        done(type ? { ok: false, entry: trace.entry(type) } : { ok: true, ms: trace.clock() });
    }
    try {
        if (typeof WebSocket === 'undefined')
            finish('no-ws');
        else if (typeof RTCPeerConnection === 'undefined')
            finish('no-rtc');
        else {
            peer = new peerjs_1.Peer('pulsoplayer-' + (0, game_ts_1.random)(24), opts);
            trace.watch(peer);
            peer.on('error', e => finish(e.type));
            peer.on('open', () => finish());
            peer.on('connection', c => c.close());
            peer.on('disconnected', () => finish('signal-lost'));
        }
    }
    catch {
        finish('startup');
    }
    return dispose;
}

};
modules["./probe.ts"]=(exports,require)=>{
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.diagnosticCategory = void 0;
exports.runProbe = runProbe;
const net_ts_1 = require("./net.ts");
const game_ts_1 = require("./game.ts");
const ms = () => performance.now();
const sleep = (n) => new Promise(resolve => setTimeout(resolve, n));
const quant = (arr, q) => arr.length ? [...arr].sort((a, b) => a - b)[Math.ceil(q * arr.length) - 1] : null;
async function telemetry(pc) {
    try {
        const reports = await pc.getStats(), all = [];
        reports.forEach(s => all.push(s));
        const transport = all.find(a => a.type === 'transport' && a.selectedCandidatePairId);
        const pair = reports.get(transport?.selectedCandidatePairId ?? '') || all.find(a => a.type === 'candidate-pair' && a.state === 'succeeded' && (a.nominated || a.selected));
        if (!pair)
            return {};
        const l = reports.get(pair.localCandidateId), r = reports.get(pair.remoteCandidateId);
        const route = [l?.candidateType, r?.candidateType].filter(Boolean).join(' ↔ ');
        return { route, ice: Number.isFinite(pair.currentRoundTripTime) ? Math.round(pair.currentRoundTripTime * 1000) : null };
    }
    catch {
        return {};
    }
}
exports.diagnosticCategory = 'Diagnóstico Wi-Fi';
class ProbeRoom extends net_ts_1.Room {
    get participant() { return this.links.values().next().value; }
    // This test schedules its own probes without regular game heartbeats.
    ping() { }
}
function runProbe(report, opts, hidden = () => document.hidden) {
    let stopped = false, started = false, h, watch, aborted = false;
    const data = { stage: 'Creando sala de diagnóstico…', code: '', groups: [], done: false };
    const emit = (patch) => { if (stopped)
        return; Object.assign(data, patch); report({ ...data }); };
    function stop() { stopped = true; clearTimeout(watch); h?.stop('Prueba finalizada. Revisa el informe en el dispositivo anfitrión.'); }
    function fail(error) { emit({ stage: 'Prueba interrumpida', error, done: true }); stop(); }
    function changes() {
        if (!h || stopped)
            return;
        if (!h.connected) {
            if (h.paused || h.terminal) {
                const err = h.failures.at(-1)?.error;
                fail(err ? err.code + ' · ' + err.title + '. ' + err.help : h.status);
            }
            ;
            return;
        }
        if (!started)
            emit({ stage: 'Esperando al segundo dispositivo', code: h.code });
        if (h.game.b.players.length > 1) {
            fail('Conecta solo un jugador por prueba.');
            return;
        }
        const l = h.participant;
        if (started && !l)
            return fail('Se perdió el canal. Mantén ambos dispositivos activos y repite.');
        if (!started && l) {
            started = true;
            clearTimeout(watch);
            measure(l).catch(() => fail('No se pudo completar la medición. Vuelve a intentarlo.'));
        }
    }
    async function measure(link) {
        const c = link.c, samples = new Map(), ice = [], groups = [[], [], []], late = [];
        let sent = 0, received = 0;
        c.on('data', raw => {
            const m = raw;
            if (m?.type !== 'pong' || !samples.has(m.sent))
                return;
            const t = ms(), index = samples.get(m.sent);
            samples.delete(m.sent);
            link.last = t;
            received++;
            if (index >= 0)
                groups[index].push(t - m.sent);
        });
        const show = () => emit({ groups: groups.map(g => ({ n: g.length, med: quant(g, .5), p95: quant(g, .95) })), sent, received, ice: quant(ice, .5), late: quant(late, .95) });
        const one = async (idx, period) => {
            if (stopped)
                return;
            if (hidden())
                aborted = true;
            const begin = ms();
            if (!c.open)
                throw Error();
            samples.set(begin, idx);
            sent++;
            c.send({ type: 'ping', sent: begin });
            await sleep(period);
            late.push(ms() - begin - period);
            show();
        };
        emit({ stage: 'Preparando el canal directo…', active: true });
        for (let i = 0; i < 3 && !stopped; i++)
            await one(-1, 350);
        for (const [idx, count, period, label] of [[0, 5, 2200, '1 de 3 · Ritmo del juego'], [1, 60, 100, '2 de 3 · Tráfico continuo'], [2, 5, 2200, '3 de 3 · Segunda prueba con pausas']]) {
            if (stopped)
                return;
            emit({ stage: label });
            if (idx !== 1)
                await sleep(1850);
            for (let i = 0; i < count && !stopped; i++) {
                await one(idx, period);
                if (i === count - 1) {
                    const t = await telemetry(c.peerConnection);
                    if (t.route)
                        emit({ route: t.route });
                    if (t.ice != null)
                        ice.push(t.ice);
                }
            }
        }
        if (stopped)
            return;
        if (aborted)
            return fail('Se ocultó la pestaña durante la prueba. Repítela sin cambiar de aplicación.');
        show();
        const [a, b, d] = data.groups.map(g => g.med ?? 0);
        let result = 'No hay un patrón claro. Compara con otra red o intercambia los teléfonos.';
        if (groups.some((g, i) => g.length < (i === 1 ? 45 : 4)))
            result = 'Faltaron respuestas. Repite con ambas pantallas activas.';
        else if (Math.min(a, d) > 2 * b && Math.min(a, d) - b > 35)
            result = 'El retardo sube tras las pausas. Es compatible con ahorro de energía del Wi-Fi o del teléfono. No identifica por sí solo qué dispositivo lo causa.';
        else if (Math.min(a, b, d) > 80)
            result = 'El retardo se mantiene incluso con tráfico continuo. Repite en otra red y compara el RTT de WebRTC con el de la aplicación.';
        else if (Math.max(a, b, d) < 40)
            result = 'Aquí no se reproduce una demora sostenida de 100 ms. Revisa los picos y compara con la pantalla del anfitrión en tu partida habitual.';
        emit({ stage: 'Prueba terminada', done: true, result });
        stop();
    }
    emit({});
    h = new ProbeRoom({ ...game_ts_1.defaults, category: exports.diagnosticCategory }, changes, '', '', opts);
    changes();
    watch = setTimeout(() => { if (!started)
        fail('No se conectó un jugador. Verifica la red y vuelve a crear la sala.'); }, 120000);
    return stop;
}

};
require("./main.tsx")})({"react":F,"react/jsx-runtime":m,"react-dom/client":Hb,"qrcode.react":{QRCodeSVG:sf},"peerjs":{Peer:Br},"lucide-react":{Activity:c0,Check:Gl,ChevronDown:Q1,CircleHelp:G1,Copy:Ur,Crown:o0,Flag:f0,Gamepad2:kl,Hand:K1,Layers3:$1,LoaderCircle:d0,LogOut:W1,Pencil:t2,Play:a2,Radio:l2,RotateCcw:Ko,Share2:u2,Shuffle:o2,Signal:Do,SlidersHorizontal:h2,Timer:m2,TriangleAlert:y2,Trophy:Jo,UserMinus:S2,UserRound:_2,Users:h0,Volume2:x2,VolumeX:M2,WifiOff:N2,Wifi:$o,X:z2,Zap:Io},"./questions.json":[{"category": "Perú", "q": "¿Cuál es la capital de la región de Loreto?", "a": "Iquitos", "wrong": ["Pucallpa", "Tarapoto", "Moyobamba"], "hint": "Se llega por río o por avión desde Lima.", "level": 2}, {"category": "Perú", "q": "¿Qué civilización construyó Machu Picchu?", "a": "La inca", "wrong": ["La moche", "La nazca", "La chimú"], "hint": "Su imperio se llamó Tahuantinsuyo.", "level": 0}, {"category": "Perú", "q": "¿En qué región está la ciudadela de Chan Chan?", "a": "La Libertad", "wrong": ["Lambayeque", "Piura", "Áncash"], "hint": "Su capital es Trujillo.", "level": 2}, {"category": "Perú", "q": "¿Qué moneda se usa actualmente en el Perú?", "a": "El sol", "wrong": ["El peso", "El real", "El sucre"], "hint": "También da nombre a una estrella.", "level": 0}, {"category": "Perú", "q": "¿Qué escritor peruano ganó el Nobel de Literatura en 2010?", "a": "Mario Vargas Llosa", "wrong": ["César Vallejo", "Julio Ramón Ribeyro", "Alfredo Bryce Echenique"], "hint": "Escribió La ciudad y los perros.", "level": 1}, {"category": "Perú", "q": "¿Qué país comparte el lago Titicaca con el Perú?", "a": "Bolivia", "wrong": ["Chile", "Brasil", "Ecuador"], "hint": "Su sede de gobierno es La Paz.", "level": 0}, {"category": "Perú", "q": "¿Qué animal aparece en la parte superior izquierda del escudo peruano, visto de frente?", "a": "La vicuña", "wrong": ["La llama", "La alpaca", "La taruca"], "hint": "Es un camélido silvestre de lana muy fina.", "level": 0}, {"category": "Perú", "q": "¿A qué ciudad peruana se le llama la Ciudad Blanca?", "a": "Arequipa", "wrong": ["Cusco", "Trujillo", "Ayacucho"], "hint": "Está al pie del Misti.", "level": 0}, {"category": "Perú", "q": "¿En qué mes se celebra el Inti Raymi en Cusco?", "a": "Junio", "wrong": ["Julio", "Mayo", "Agosto"], "hint": "Coincide con el inicio del invierno austral.", "level": 2}, {"category": "Perú", "q": "¿Qué dos colores tiene la bandera peruana?", "a": "Rojo y blanco", "wrong": ["Rojo y amarillo", "Blanco y azul", "Verde y blanco"], "hint": "Un color se repite en los extremos y el otro ocupa el centro.", "level": 0}, {"category": "Perú", "q": "¿Qué río cruza el centro histórico de Lima?", "a": "El Rímac", "wrong": ["El Chillón", "El Mantaro", "El Santa"], "hint": "Su nombre significa hablador.", "level": 1}, {"category": "Perú", "q": "¿Qué tubérculo es la base de la causa limeña?", "a": "La papa", "wrong": ["La yuca", "El camote", "El olluco"], "hint": "Se suele usar la variedad amarilla.", "level": 0}, {"category": "Perú", "q": "¿Qué océano baña las costas del Perú?", "a": "El Pacífico", "wrong": ["El Atlántico", "El Índico", "El Ártico"], "hint": "Su nombre alude a la calma.", "level": 0}, {"category": "Perú", "q": "¿Cuál es la montaña más alta del Perú?", "a": "El Huascarán", "wrong": ["El Misti", "El Ausangate", "El Alpamayo"], "hint": "Está en la Cordillera Blanca, en Áncash.", "level": 2}, {"category": "Perú", "q": "¿Qué instrumento de percusión peruano se toca sentado sobre él?", "a": "El cajón", "wrong": ["El bombo", "El bongó", "El güiro"], "hint": "Tiene forma de caja de madera.", "level": 0}, {"category": "Cultura general", "q": "¿Cuántos lados tiene un hexágono?", "a": "Seis", "wrong": ["Cinco", "Siete", "Ocho"], "hint": "Son dos triángulos si sumas todos sus lados.", "level": 0}, {"category": "Cultura general", "q": "¿En qué país se encuentra la Torre de Pisa?", "a": "Italia", "wrong": ["Grecia", "Francia", "España"], "hint": "Su península tiene forma de bota.", "level": 0}, {"category": "Cultura general", "q": "¿Quién pintó la Mona Lisa?", "a": "Leonardo da Vinci", "wrong": ["Miguel Ángel", "Rafael", "Botticelli"], "hint": "También pintó La última cena.", "level": 0}, {"category": "Cultura general", "q": "¿Cuál es el océano más grande del planeta?", "a": "El Pacífico", "wrong": ["El Índico", "El Atlántico", "El Ártico"], "hint": "Separa América de Asia.", "level": 0}, {"category": "Cultura general", "q": "¿Qué idioma se habla oficialmente en Brasil?", "a": "Portugués", "wrong": ["Español", "Italiano", "Francés"], "hint": "También lo hablan en Lisboa.", "level": 0}, {"category": "Cultura general", "q": "¿Cuál es la capital de Canadá?", "a": "Ottawa", "wrong": ["Toronto", "Montreal", "Vancouver"], "hint": "Está en Ontario, en la frontera con Quebec.", "level": 2}, {"category": "Cultura general", "q": "¿Cuántos minutos hay en tres horas y media?", "a": "210", "wrong": ["180", "230", "240"], "hint": "Suma media hora a 180 minutos.", "level": 1}, {"category": "Cultura general", "q": "¿Qué metal precioso tiene el símbolo Au?", "a": "Oro", "wrong": ["Plata", "Platino", "Cobre"], "hint": "Su nombre en latín era aurum.", "level": 0}, {"category": "Cultura general", "q": "¿Quién escribió Don Quijote de la Mancha?", "a": "Miguel de Cervantes", "wrong": ["Lope de Vega", "Francisco de Quevedo", "Tirso de Molina"], "hint": "Lo apodaban el manco de Lepanto.", "level": 1}, {"category": "Cultura general", "q": "¿De qué país es capital Tokio?", "a": "Japón", "wrong": ["China", "Corea del Sur", "Tailandia"], "hint": "Su bandera tiene un círculo rojo.", "level": 0}, {"category": "Cultura general", "q": "¿Qué pieza de ajedrez se mueve en forma de L?", "a": "El caballo", "wrong": ["El alfil", "La torre", "La reina"], "hint": "Puede saltar sobre otras piezas.", "level": 0}, {"category": "Cultura general", "q": "¿Cuántos días tiene un año bisiesto?", "a": "366", "wrong": ["364", "365", "367"], "hint": "Febrero tiene un día más.", "level": 0}, {"category": "Cultura general", "q": "¿Qué número representa la letra X en números romanos?", "a": "Diez", "wrong": ["Cinco", "Cincuenta", "Cien"], "hint": "Equivale a dos veces V.", "level": 0}, {"category": "Cultura general", "q": "¿En qué continente se encuentra Kenia?", "a": "África", "wrong": ["Asia", "Oceanía", "Europa"], "hint": "También alberga el Sahara.", "level": 0}, {"category": "Cultura general", "q": "¿Cuál es la raíz cuadrada de 144?", "a": "12", "wrong": ["11", "13", "14"], "hint": "Es la cantidad de meses de un año.", "level": 0}, {"category": "Cine y series", "q": "¿Cómo se llama el vaquero de Toy Story?", "a": "Woody", "wrong": ["Jessie", "Buzz", "Andy"], "hint": "Es el sheriff del grupo.", "level": 0}, {"category": "Cine y series", "q": "¿En qué ciudad ficticia viven Los Simpson?", "a": "Springfield", "wrong": ["Shelbyville", "Quahog", "South Park"], "hint": "El pueblo vecino es Shelbyville.", "level": 0}, {"category": "Cine y series", "q": "¿Cómo se llama el ogro verde que vive en un pantano y tiene un amigo burro?", "a": "Shrek", "wrong": ["Fiona", "Farquaad", "Burro"], "hint": "Su nombre también es el título de la película.", "level": 0}, {"category": "Cine y series", "q": "¿Qué superhéroe protege Ciudad Gótica?", "a": "Batman", "wrong": ["Superman", "Flash", "Aquaman"], "hint": "Su símbolo es un murciélago.", "level": 0}, {"category": "Cine y series", "q": "¿En qué película de Pixar los sentimientos de Riley son protagonistas?", "a": "Intensamente o Del revés", "wrong": ["Elementos", "Soul", "Red"], "hint": "Alegría está al mando de la consola.", "level": 0}, {"category": "Cine y series", "q": "¿Quién es el hermano de Luigi en la película de los hermanos fontaneros?", "a": "Mario", "wrong": ["Toad", "Wario", "Yoshi"], "hint": "Lleva una gorra roja.", "level": 0}, {"category": "Cine y series", "q": "¿Qué personaje de Star Wars es el padre de Luke Skywalker?", "a": "Darth Vader o Anakin Skywalker", "wrong": ["Obi-Wan Kenobi", "Han Solo", "Palpatine"], "hint": "Lleva una máscara negra y respira de forma muy particular.", "level": 1}, {"category": "Cine y series", "q": "¿En qué colegio de magia estudia Harry Potter?", "a": "Hogwarts", "wrong": ["Beauxbatons", "Durmstrang", "Ilvermorny"], "hint": "Una de sus casas es Gryffindor.", "level": 0}, {"category": "Cine y series", "q": "¿Qué animal es Simba en El rey león?", "a": "Un león", "wrong": ["Un tigre", "Un leopardo", "Un guepardo"], "hint": "Los machos suelen tener melena.", "level": 0}, {"category": "Cine y series", "q": "¿Qué director dirigió Titanic y Avatar?", "a": "James Cameron", "wrong": ["Steven Spielberg", "Ridley Scott", "Christopher Nolan"], "hint": "También dirigió Terminator 2.", "level": 2}, {"category": "Cine y series", "q": "¿Cómo se llama el muñeco de nieve de Frozen?", "a": "Olaf", "wrong": ["Sven", "Kristoff", "Hans"], "hint": "Le encantan los abrazos cálidos.", "level": 0}, {"category": "Cine y series", "q": "¿En qué serie aparece el personaje de Walter White?", "a": "Breaking Bad", "wrong": ["The Wire", "Ozark", "Los Soprano"], "hint": "Su título usa símbolos de la tabla periódica.", "level": 1}, {"category": "Cine y series", "q": "¿En qué país se desarrolla la película Coco?", "a": "México", "wrong": ["España", "Perú", "Colombia"], "hint": "Se inspira en el Día de Muertos.", "level": 0}, {"category": "Cine y series", "q": "¿Qué tipo de pez es Nemo?", "a": "Pez payaso", "wrong": ["Pez ángel", "Pez globo", "Pez cirujano"], "hint": "Vive entre anémonas y tiene franjas naranjas y blancas.", "level": 0}, {"category": "Cine y series", "q": "¿Qué actor interpreta a Iron Man en la película de 2008?", "a": "Robert Downey Jr.", "wrong": ["Chris Evans", "Mark Ruffalo", "Chris Hemsworth"], "hint": "También interpretó a Sherlock Holmes junto a Jude Law.", "level": 1}, {"category": "Deportes", "q": "¿Cuántos jugadores por equipo empiezan un partido de fútbol en cancha reglamentaria?", "a": "Once", "wrong": ["Nueve", "Diez", "Doce"], "hint": "Cuenta diez jugadores de campo y un arquero.", "level": 0}, {"category": "Deportes", "q": "¿En qué deporte se compite en Wimbledon?", "a": "Tenis", "wrong": ["Golf", "Críquet", "Rugby"], "hint": "Se juega con raqueta sobre césped.", "level": 0}, {"category": "Deportes", "q": "¿Cuántos aros hay en el símbolo olímpico?", "a": "Cinco", "wrong": ["Cuatro", "Seis", "Siete"], "hint": "Tres arriba y dos abajo.", "level": 1}, {"category": "Deportes", "q": "¿Qué país ganó el Mundial de fútbol masculino de 2022?", "a": "Argentina", "wrong": ["Francia", "Brasil", "Croacia"], "hint": "La selección vestía de celeste y blanco.", "level": 0}, {"category": "Deportes", "q": "¿Cuántos puntos vale un tiro libre convertido en básquet?", "a": "Uno", "wrong": ["Dos", "Tres", "Cuatro"], "hint": "Es la anotación de menor valor.", "level": 0}, {"category": "Deportes", "q": "¿En qué deporte se utiliza un volante en lugar de una pelota?", "a": "Bádminton", "wrong": ["Tenis", "Squash", "Pádel"], "hint": "El proyectil suele tener plumas.", "level": 2}, {"category": "Deportes", "q": "¿Cuántos jugadores de un equipo de vóley de sala están en la cancha?", "a": "Seis", "wrong": ["Cinco", "Siete", "Ocho"], "hint": "Tres delanteros y tres zagueros.", "level": 1}, {"category": "Deportes", "q": "¿En qué deporte se usa un bate y se recorren cuatro bases?", "a": "Béisbol", "wrong": ["Críquet", "Hockey", "Golf"], "hint": "Un jonrón permite completar la vuelta.", "level": 1}, {"category": "Deportes", "q": "¿En qué país nació Lionel Messi?", "a": "Argentina", "wrong": ["Uruguay", "España", "Paraguay"], "hint": "Nació en Rosario, Santa Fe.", "level": 0}, {"category": "Deportes", "q": "¿Qué color tiene la tarjeta de expulsión en fútbol?", "a": "Rojo", "wrong": ["Amarillo", "Verde", "Azul"], "hint": "Es el color de la luz que indica detenerse.", "level": 0}, {"category": "Deportes", "q": "¿Qué distancia en metros tiene una vuelta a una pista olímpica por el carril interior?", "a": "400 metros", "wrong": ["200 metros", "300 metros", "500 metros"], "hint": "Dos vueltas suman 800 metros.", "level": 2}, {"category": "Deportes", "q": "¿Qué deporte practicó profesionalmente Michael Jordan en los Chicago Bulls?", "a": "Básquetbol", "wrong": ["Béisbol", "Fútbol americano", "Hockey"], "hint": "Se juega con dos aros elevados.", "level": 1}, {"category": "Deportes", "q": "¿Qué nadador estadounidense ganó ocho oros en Pekín 2008?", "a": "Michael Phelps", "wrong": ["Ryan Lochte", "Mark Spitz", "Caeleb Dressel"], "hint": "Lo apodaron el tiburón de Baltimore.", "level": 2}, {"category": "Deportes", "q": "¿Cuántos minutos dura un partido de fútbol sin añadir descuentos ni prórroga?", "a": "90 minutos", "wrong": ["60 minutos", "80 minutos", "100 minutos"], "hint": "Se juegan dos tiempos de 45.", "level": 0}, {"category": "Deportes", "q": "¿Cuántas ruedas tiene una bicicleta de competición convencional?", "a": "Dos", "wrong": ["Una", "Tres", "Cuatro"], "hint": "El prefijo bi indica la cantidad.", "level": 1}, {"category": "Música", "q": "¿Cuántas cuerdas tiene una guitarra clásica estándar?", "a": "Seis", "wrong": ["Cuatro", "Cinco", "Siete"], "hint": "Hay tres pares de clavijas.", "level": 0}, {"category": "Música", "q": "¿Qué banda británica cantó Bohemian Rhapsody?", "a": "Queen", "wrong": ["The Beatles", "Pink Floyd", "The Who"], "hint": "Su vocalista fue Freddie Mercury.", "level": 1}, {"category": "Música", "q": "¿De qué país es Shakira?", "a": "Colombia", "wrong": ["Ecuador", "Venezuela", "México"], "hint": "Nació en Barranquilla.", "level": 0}, {"category": "Música", "q": "¿Qué instrumento tiene teclas blancas, negras y pedales y puede ser de cola?", "a": "El piano", "wrong": ["El órgano", "El acordeón", "El clavecín"], "hint": "Sus martillos golpean cuerdas.", "level": 0}, {"category": "Música", "q": "¿Cuál es la primera nota de la escala de do mayor?", "a": "Do", "wrong": ["Re", "Mi", "Sol"], "hint": "En la notación anglosajona es C.", "level": 0}, {"category": "Música", "q": "¿Qué cantante era conocido como el Rey del Pop?", "a": "Michael Jackson", "wrong": ["Prince", "Elvis Presley", "George Michael"], "hint": "Popularizó el paso moonwalk.", "level": 0}, {"category": "Música", "q": "¿De qué ciudad inglesa surgieron los Beatles?", "a": "Liverpool", "wrong": ["Londres", "Mánchester", "Birmingham"], "hint": "Es una ciudad portuaria junto al río Mersey.", "level": 2}, {"category": "Música", "q": "¿Qué cantante puertorriqueño lanzó el álbum Un verano sin ti?", "a": "Bad Bunny", "wrong": ["Ozuna", "Rauw Alejandro", "Daddy Yankee"], "hint": "Su nombre artístico hace referencia a un conejo.", "level": 1}, {"category": "Música", "q": "¿Qué cantante española publicó el álbum Motomami?", "a": "Rosalía", "wrong": ["Aitana", "Lola Índigo", "Ana Mena"], "hint": "También publicó El mal querer.", "level": 2}, {"category": "Música", "q": "¿Cuántos integrantes tuvo el grupo original de los hermanos Jonas como banda principal?", "a": "Tres", "wrong": ["Dos", "Cuatro", "Cinco"], "hint": "Se llaman Nick, Joe y Kevin.", "level": 1}, {"category": "Música", "q": "¿Qué instrumento de cuerda se apoya bajo la barbilla y se toca con arco, más pequeño que la viola?", "a": "El violín", "wrong": ["El violonchelo", "El contrabajo", "El arpa"], "hint": "Es el más agudo de su familia en la orquesta.", "level": 0}, {"category": "Música", "q": "¿Qué cantante británica lanzó el álbum 21?", "a": "Adele", "wrong": ["Dua Lipa", "Amy Winehouse", "Jessie J"], "hint": "También lanzó los álbumes 19 y 25.", "level": 1}, {"category": "Música", "q": "¿Qué grupo surcoreano lanzó el sencillo Dynamite en 2020?", "a": "BTS", "wrong": ["EXO", "BLACKPINK", "Stray Kids"], "hint": "Tiene siete miembros y su nombre se abrevia en tres letras.", "level": 0}, {"category": "Música", "q": "¿Quién compuso la Novena Sinfonía que incluye el Himno a la alegría?", "a": "Beethoven", "wrong": ["Mozart", "Bach", "Haydn"], "hint": "Compuso Para Elisa.", "level": 2}, {"category": "Música", "q": "¿Qué género musical se asocia con Bob Marley?", "a": "Reggae", "wrong": ["Ska", "Calipso", "Salsa"], "hint": "Es un ritmo jamaicano con acentos a contratiempo.", "level": 1}, {"category": "Ciencia", "q": "¿Qué planeta es conocido como el planeta rojo?", "a": "Marte", "wrong": ["Venus", "Mercurio", "Júpiter"], "hint": "Es el cuarto planeta desde el Sol.", "level": 0}, {"category": "Ciencia", "q": "¿Qué órgano bombea la sangre en el cuerpo humano?", "a": "El corazón", "wrong": ["El hígado", "El pulmón", "El riñón"], "hint": "Tiene dos aurículas y dos ventrículos.", "level": 0}, {"category": "Ciencia", "q": "¿Cuántos huesos tiene normalmente un ser humano adulto?", "a": "206", "wrong": ["196", "216", "226"], "hint": "Son seis más que dos centenas.", "level": 2}, {"category": "Ciencia", "q": "¿Cuál es el satélite natural de la Tierra?", "a": "La Luna", "wrong": ["Europa", "Titán", "Fobos"], "hint": "Su aspecto cambia en fases cada mes.", "level": 0}, {"category": "Ciencia", "q": "¿Cómo se llama el proceso por el que las plantas usan luz para producir azúcares?", "a": "Fotosíntesis", "wrong": ["Respiración", "Germinación", "Transpiración"], "hint": "La clorofila capta la energía necesaria.", "level": 0}, {"category": "Ciencia", "q": "¿Cuál es el planeta más grande del sistema solar?", "a": "Júpiter", "wrong": ["Saturno", "Neptuno", "Urano"], "hint": "Tiene una gran mancha roja.", "level": 0}, {"category": "Ciencia", "q": "¿Qué gas es el más abundante en la atmósfera terrestre?", "a": "Nitrógeno", "wrong": ["Oxígeno", "Argón", "Dióxido de carbono"], "hint": "Representa cerca del 78 % del aire seco.", "level": 2}, {"category": "Ciencia", "q": "¿Qué parte del átomo tiene carga negativa?", "a": "El electrón", "wrong": ["El protón", "El neutrón", "El núcleo"], "hint": "Se encuentra alrededor del núcleo.", "level": 2}, {"category": "Ciencia", "q": "¿A qué temperatura en grados Celsius se congela el agua pura a presión normal?", "a": "Cero grados", "wrong": ["Diez grados", "Cien grados", "Menos diez grados"], "hint": "Es el punto que separa valores positivos y negativos en esta escala.", "level": 0}, {"category": "Ciencia", "q": "¿Cuál es el animal más grande del planeta?", "a": "La ballena azul", "wrong": ["El tiburón ballena", "La orca", "El elefante africano"], "hint": "Es un cetáceo del color del océano.", "level": 0}, {"category": "Ciencia", "q": "¿Cuántas patas tiene una araña?", "a": "Ocho", "wrong": ["Seis", "Diez", "Doce"], "hint": "Tiene cuatro pares.", "level": 0}, {"category": "Ciencia", "q": "¿Qué fuerza mantiene a los planetas en órbita alrededor del Sol?", "a": "La gravedad", "wrong": ["El magnetismo", "La fricción", "La tensión"], "hint": "También hace caer objetos al suelo.", "level": 0}, {"category": "Ciencia", "q": "¿Qué elemento tiene como símbolo químico la letra O?", "a": "Oxígeno", "wrong": ["Osmio", "Oro", "Ozono"], "hint": "Es el gas que usamos para respirar.", "level": 0}, {"category": "Ciencia", "q": "¿Cuál es la estrella más cercana a la Tierra?", "a": "El Sol", "wrong": ["Sirio", "Próxima Centauri", "Vega"], "hint": "Ilumina el día.", "level": 0}, {"category": "Ciencia", "q": "¿Qué instrumento se usa para medir la presión atmosférica?", "a": "El barómetro", "wrong": ["El termómetro", "El higrómetro", "El anemómetro"], "hint": "Su nombre comparte raíz con una unidad de presión.", "level": 2}, {"category": "Videojuegos", "q": "¿Qué mineral de Minecraft necesitas para fabricar una mesa de encantamientos, además de obsidiana y un libro?", "a": "Diamante", "wrong": ["Esmeralda", "Hierro", "Lapislázuli"], "hint": "Necesitas dos gemas de color celeste.", "level": 0}, {"category": "Videojuegos", "q": "¿Qué compañía creó la consola PlayStation?", "a": "Sony", "wrong": ["Nintendo", "Sega", "Microsoft"], "hint": "También creó el Walkman.", "level": 0}, {"category": "Videojuegos", "q": "¿Qué personaje amarillo de los videojuegos come puntos y evita fantasmas en un laberinto?", "a": "Pac-Man", "wrong": ["Kirby", "Q*bert", "Bomberman"], "hint": "Su boca se abre y se cierra al avanzar.", "level": 0}, {"category": "Videojuegos", "q": "¿Qué estudio desarrolló Elden Ring?", "a": "FromSoftware", "wrong": ["Capcom", "Square Enix", "Bethesda"], "hint": "También desarrolló Dark Souls.", "level": 2}, {"category": "Videojuegos", "q": "¿De qué color es el erizo Sonic?", "a": "Azul", "wrong": ["Rojo", "Verde", "Morado"], "hint": "Comparte color con el cielo despejado.", "level": 0}, {"category": "Videojuegos", "q": "¿Qué juego de bloques tiene enemigos llamados creepers?", "a": "Minecraft", "wrong": ["Terraria", "Roblox", "Fortnite"], "hint": "Su protagonista clásico se llama Steve.", "level": 0}, {"category": "Videojuegos", "q": "¿Cómo se llama el protagonista que suele rescatar a Zelda?", "a": "Link", "wrong": ["Zelda", "Ganondorf", "Epona"], "hint": "Empuña la Espada Maestra.", "level": 1}, {"category": "Videojuegos", "q": "¿Qué tipo de Pokémon es Pikachu?", "a": "Eléctrico", "wrong": ["Fuego", "Normal", "Planta"], "hint": "Su cola tiene forma de rayo.", "level": 1}, {"category": "Videojuegos", "q": "¿En qué videojuego los jugadores saltan de un autobús de batalla?", "a": "Fortnite", "wrong": ["Apex Legends", "PUBG", "Free Fire"], "hint": "El vehículo vuela gracias a un globo.", "level": 0}, {"category": "Videojuegos", "q": "¿Qué compañía creó la consola Xbox?", "a": "Microsoft", "wrong": ["Sony", "Nintendo", "Sega"], "hint": "También desarrolla Windows.", "level": 1}, {"category": "Videojuegos", "q": "¿Qué juego de deducción social enfrenta a tripulantes e impostores en una nave?", "a": "Among Us", "wrong": ["Fall Guys", "Overcooked", "Human Fall Flat"], "hint": "Hay reuniones de emergencia y tareas.", "level": 0}, {"category": "Videojuegos", "q": "¿Cuántos jugadores tiene cada equipo en una partida competitiva estándar de Valorant?", "a": "Cinco", "wrong": ["Cuatro", "Seis", "Siete"], "hint": "Diez personas se dividen en dos equipos iguales.", "level": 2}, {"category": "Videojuegos", "q": "¿En qué saga aparece el dios de la guerra Kratos?", "a": "God of War", "wrong": ["Devil May Cry", "Darksiders", "Prince of Persia"], "hint": "El título en inglés se traduce como Dios de la guerra.", "level": 1}, {"category": "Videojuegos", "q": "¿En qué videojuego se marcan goles con autos impulsados por cohetes?", "a": "Rocket League", "wrong": ["Trackmania", "Mario Kart", "Forza Horizon"], "hint": "Mezcla fútbol con vehículos que pueden volar.", "level": 1}, {"category": "Videojuegos", "q": "¿Cómo se llama el reino en el que vive la princesa Peach?", "a": "Reino Champiñón", "wrong": ["Reino Flor", "Reino de Hyrule", "Reino de Sarasaland"], "hint": "Los Toad son sus habitantes más conocidos.", "level": 1}, {"category": "Perú", "q": "¿En qué ciudad está el barrio de San Blas conocido por sus artesanos incas y coloniales?", "a": "Cusco", "hint": "Fue capital del Tahuantinsuyo.", "wrong": ["Tacna", "Chiclayo", "Piura"], "level": 0}, {"category": "Perú", "q": "¿Qué cultura construyó Chan Chan?", "a": "Chimú", "hint": "Su capital estaba cerca de Trujillo.", "wrong": ["Nazca", "Chavín", "Paracas"], "level": 2}, {"category": "Perú", "q": "¿Qué río atraviesa el cañón del Colca?", "a": "Colca", "hint": "Comparte nombre con el cañón.", "wrong": ["Mantaro", "Urubamba", "Marañón"], "level": 2}, {"category": "Perú", "q": "¿Qué ciudad es conocida como la Capital de la Amistad del Perú?", "a": "Chiclayo", "hint": "Es capital de Lambayeque.", "wrong": ["Lima", "Huancayo", "Ica"], "level": 2}, {"category": "Perú", "q": "¿Qué poeta peruano escribió Trilce?", "a": "César Vallejo", "hint": "Nació en Santiago de Chuco.", "wrong": ["José María Eguren", "Javier Heraud", "Martín Adán"], "level": 2}, {"category": "Perú", "q": "¿Qué departamento tiene como capital a Huaraz?", "a": "Áncash", "hint": "Alberga la Cordillera Blanca.", "wrong": ["Junín", "Pasco", "Puno"], "level": 2}, {"category": "Perú", "q": "¿Qué ave aparece junto a la llama en muchas imágenes del cañón del Colca y planea con alas de hasta tres metros?", "a": "Cóndor andino", "hint": "Tiene un collar de plumas blancas.", "wrong": ["Gallito de las rocas", "Pelícano", "Colibrí"], "level": 0}, {"category": "Perú", "q": "¿Qué instrumento andino reúne tubos de caña de distintas longitudes?", "a": "Zampoña", "hint": "Es una flauta de Pan.", "wrong": ["Quena", "Charango", "Arpa"], "level": 1}, {"category": "Perú", "q": "¿Qué sitio arqueológico de Amazonas es famoso por sus construcciones circulares de los chachapoyas?", "a": "Kuélap", "hint": "Está en la provincia de Luya.", "wrong": ["Caral", "Pachacámac", "Sacsayhuamán"], "level": 2}, {"category": "Perú", "q": "¿Qué escritor peruano creó a Paco Yunque?", "a": "César Vallejo", "hint": "También escribió Los heraldos negros.", "wrong": ["Julio Ramón Ribeyro", "Ricardo Palma", "José María Arguedas"], "level": 2}, {"category": "Cultura general", "q": "¿Qué número representa la letra L en números romanos?", "a": "50", "hint": "Es la mitad de C.", "wrong": ["10", "100", "500"], "level": 0}, {"category": "Cultura general", "q": "¿Qué pieza de ajedrez se mueve únicamente en diagonal tantas casillas libres como quiera?", "a": "Alfil", "hint": "Nunca cambia de color de casilla.", "wrong": ["Caballo", "Torre", "Reina"], "level": 1}, {"category": "Cultura general", "q": "¿Qué idioma se habla mayoritariamente en Austria?", "a": "Alemán", "hint": "También se habla en Berlín.", "wrong": ["Francés", "Italiano", "Húngaro"], "level": 1}, {"category": "Cultura general", "q": "¿Qué artista pintó La noche estrellada?", "a": "Vincent van Gogh", "hint": "También pintó girasoles.", "wrong": ["Pablo Picasso", "Claude Monet", "Salvador Dalí"], "level": 1}, {"category": "Cultura general", "q": "¿Cuántos lados tiene un dodecágono?", "a": "12", "hint": "Son tantos como meses del año.", "wrong": ["10", "14", "20"], "level": 0}, {"category": "Cultura general", "q": "¿Quién escribió Frankenstein?", "a": "Mary Shelley", "hint": "Era hija de Mary Wollstonecraft.", "wrong": ["Jane Austen", "Virginia Woolf", "Agatha Christie"], "level": 2}, {"category": "Cultura general", "q": "¿Qué metal da nombre a las bodas de 25 años?", "a": "Plata", "hint": "Su símbolo es Ag.", "wrong": ["Oro", "Cobre", "Platino"], "level": 1}, {"category": "Cultura general", "q": "¿Qué letra griega sigue a alfa?", "a": "Beta", "hint": "También nombra una versión de prueba.", "wrong": ["Gamma", "Delta", "Omega"], "level": 1}, {"category": "Cultura general", "q": "¿Qué disciplina estudia las monedas y medallas?", "a": "Numismática", "hint": "Su nombre empieza por N.", "wrong": ["Filatelia", "Heráldica", "Paleografía"], "level": 2}, {"category": "Cultura general", "q": "¿Qué instrumento permite orientarse con una aguja imantada?", "a": "Brújula", "hint": "Indica el norte magnético.", "wrong": ["Sextante", "Astrolabio", "Telescopio"], "level": 0}, {"category": "Cine y series", "q": "¿En qué ciudad transcurre principalmente Friends?", "a": "Nueva York", "hint": "Los protagonistas viven en Manhattan.", "wrong": ["Chicago", "Boston", "Seattle"], "level": 1}, {"category": "Cine y series", "q": "¿Qué director hizo El viaje de Chihiro?", "a": "Hayao Miyazaki", "hint": "Cofundó Studio Ghibli.", "wrong": ["Akira Kurosawa", "Makoto Shinkai", "Satoshi Kon"], "level": 2}, {"category": "Cine y series", "q": "¿Cómo se llama el robot que compacta basura en una película de Pixar?", "a": "WALL-E", "hint": "Su compañera se llama EVA.", "wrong": ["R2-D2", "Baymax", "Optimus Prime"], "level": 0}, {"category": "Cine y series", "q": "¿Qué actor interpretó a Jack en Titanic?", "a": "Leonardo DiCaprio", "hint": "También protagonizó El renacido.", "wrong": ["Brad Pitt", "Matt Damon", "Tom Hanks"], "level": 0}, {"category": "Cine y series", "q": "¿Qué color tiene el ogro protagonista de Shrek?", "a": "Verde", "hint": "Es el color de una esmeralda.", "wrong": ["Azul", "Rojo", "Amarillo"], "level": 0}, {"category": "Cine y series", "q": "¿Qué serie tiene un pueblo llamado Hawkins?", "a": "Stranger Things", "hint": "Tiene un mundo paralelo llamado el Otro Lado.", "wrong": ["Dark", "Lost", "The Office"], "level": 0}, {"category": "Cine y series", "q": "¿Qué película de Pixar transcurre en una fábrica de sustos?", "a": "Monsters, Inc.", "hint": "Sus protagonistas son Mike y Sulley.", "wrong": ["Cars", "Ratatouille", "Up"], "level": 0}, {"category": "Cine y series", "q": "¿Qué actor interpretó a Neo en Matrix?", "a": "Keanu Reeves", "hint": "También interpretó a John Wick.", "wrong": ["Tom Cruise", "Will Smith", "Hugh Jackman"], "level": 1}, {"category": "Cine y series", "q": "¿De qué país es la película Parásitos de Bong Joon-ho?", "a": "Corea del Sur", "hint": "Su capital es Seúl.", "wrong": ["China", "Japón", "Tailandia"], "level": 2}, {"category": "Cine y series", "q": "¿Qué animal es Remy en Ratatouille?", "a": "Rata", "hint": "Es un roedor de cola larga.", "wrong": ["Conejo", "Gato", "Ardilla"], "level": 0}, {"category": "Deportes", "q": "¿Cuántos aros tiene el símbolo olímpico?", "a": "5", "hint": "Son tantos como dedos en una mano.", "wrong": ["4", "6", "7"], "level": 1}, {"category": "Deportes", "q": "¿En qué deporte se utiliza un florete?", "a": "Esgrima", "hint": "Se practica en una pista con máscara.", "wrong": ["Hockey", "Polo", "Lacrosse"], "level": 2}, {"category": "Deportes", "q": "¿Cuántos puntos vale un triple en baloncesto?", "a": "3", "hint": "Uno más que una canasta normal.", "wrong": ["1", "2", "4"], "level": 0}, {"category": "Deportes", "q": "¿Sobre qué superficie se juega Wimbledon?", "a": "Césped", "hint": "Es una superficie vegetal.", "wrong": ["Arcilla", "Cemento", "Arena"], "level": 1}, {"category": "Deportes", "q": "¿Qué país ganó el Mundial masculino de fútbol de 2010?", "a": "España", "hint": "Iniesta marcó en la final.", "wrong": ["Países Bajos", "Alemania", "Brasil"], "level": 2}, {"category": "Deportes", "q": "¿Cuántas pruebas componen el decatlón?", "a": "10", "hint": "El prefijo es el mismo que en década.", "wrong": ["7", "8", "12"], "level": 1}, {"category": "Deportes", "q": "¿Qué deporte tiene un estilo llamado mariposa?", "a": "Natación", "hint": "También incluye el estilo espalda.", "wrong": ["Gimnasia", "Patinaje", "Remo"], "level": 0}, {"category": "Deportes", "q": "¿En qué deporte se disputa el Tour de Francia?", "a": "Ciclismo", "hint": "El líder viste de amarillo.", "wrong": ["Atletismo", "Automovilismo", "Esquí"], "level": 0}, {"category": "Deportes", "q": "¿Qué país representa la selección de rugby conocida como All Blacks?", "a": "Nueva Zelanda", "hint": "Sus jugadores hacen una haka.", "wrong": ["Australia", "Sudáfrica", "Irlanda"], "level": 2}, {"category": "Deportes", "q": "¿Cuántos metros mide una maratón oficial?", "a": "42195", "hint": "Supera por poco los 42 km.", "wrong": ["40000", "42000", "42500"], "level": 2}, {"category": "Música", "q": "¿Cuántas líneas tiene un pentagrama?", "a": "5", "hint": "El prefijo también aparece en pentágono.", "wrong": ["4", "6", "8"], "level": 0}, {"category": "Música", "q": "¿Qué instrumento tiene teclas y un fuelle que se abre y se cierra?", "a": "Acordeón", "hint": "Es habitual en el vallenato.", "wrong": ["Órgano", "Clavecín", "Xilófono"], "level": 1}, {"category": "Música", "q": "¿De qué país es la banda Soda Stereo?", "a": "Argentina", "hint": "Se formó en Buenos Aires.", "wrong": ["Chile", "México", "Uruguay"], "level": 0}, {"category": "Música", "q": "¿Qué compositor escribió Las cuatro estaciones?", "a": "Antonio Vivaldi", "hint": "Era un violinista veneciano.", "wrong": ["Mozart", "Bach", "Chopin"], "level": 2}, {"category": "Música", "q": "¿Cómo se llama la voz femenina más aguda de la clasificación coral habitual?", "a": "Soprano", "hint": "Suele cantar la línea superior.", "wrong": ["Contralto", "Mezzosoprano", "Tenor"], "level": 1}, {"category": "Música", "q": "¿Qué instrumento de cuerda se toca normalmente de pie y es más grande que el violonchelo?", "a": "Contrabajo", "hint": "Tiene el registro más grave de la sección de cuerdas habitual.", "wrong": ["Viola", "Violín", "Mandolina"], "level": 2}, {"category": "Música", "q": "¿En qué país nació el grupo ABBA?", "a": "Suecia", "hint": "Su capital es Estocolmo.", "wrong": ["Noruega", "Dinamarca", "Finlandia"], "level": 2}, {"category": "Música", "q": "¿Qué aparato marca pulsos regulares para practicar el ritmo?", "a": "Metrónomo", "hint": "Puede tener un péndulo.", "wrong": ["Afinador", "Amplificador", "Micrófono"], "level": 2}, {"category": "Música", "q": "¿Qué cantante fue apodada la Reina de la Salsa?", "a": "Celia Cruz", "hint": "Nació en La Habana.", "wrong": ["Selena", "Gloria Estefan", "Chavela Vargas"], "level": 1}, {"category": "Música", "q": "¿Qué instrumento de viento tiene una vara deslizante en su versión más conocida?", "a": "Trombón", "hint": "La vara cambia la longitud del tubo.", "wrong": ["Trompeta", "Clarinete", "Oboe"], "level": 2}, {"category": "Ciencia", "q": "¿Qué elemento tiene el símbolo Fe?", "a": "Hierro", "hint": "Es el principal componente del acero.", "wrong": ["Flúor", "Francio", "Fósforo"], "level": 0}, {"category": "Ciencia", "q": "¿Qué planeta tiene el día sideral más largo del sistema solar?", "a": "Venus", "hint": "Es el segundo desde el Sol.", "wrong": ["Marte", "Mercurio", "Urano"], "level": 1}, {"category": "Ciencia", "q": "¿Qué parte de la célula eucariota alberga la mayor parte del ADN?", "a": "Núcleo", "hint": "Está rodeado por una envoltura doble.", "wrong": ["Ribosoma", "Lisosoma", "Vacuola"], "level": 1}, {"category": "Ciencia", "q": "¿Qué unidad mide la resistencia eléctrica?", "a": "Ohmio", "hint": "Se representa con omega mayúscula.", "wrong": ["Voltio", "Amperio", "Vatio"], "level": 2}, {"category": "Ciencia", "q": "¿Cómo se llama el paso directo de sólido a gas?", "a": "Sublimación", "hint": "Ocurre con el hielo seco.", "wrong": ["Fusión", "Condensación", "Solidificación"], "level": 2}, {"category": "Ciencia", "q": "¿Qué órgano produce la bilis?", "a": "Hígado", "hint": "La vesícula la almacena.", "wrong": ["Estómago", "Riñón", "Bazo"], "level": 1}, {"category": "Ciencia", "q": "¿Qué partícula del núcleo tiene carga positiva?", "a": "Protón", "hint": "Su cantidad determina el número atómico.", "wrong": ["Neutrón", "Electrón", "Fotón"], "level": 1}, {"category": "Ciencia", "q": "¿Cuál es la unidad básica de longitud del Sistema Internacional?", "a": "Metro", "hint": "Equivale a cien centímetros.", "wrong": ["Litro", "Gramo", "Segundo"], "level": 0}, {"category": "Ciencia", "q": "¿Qué galaxia contiene nuestro sistema solar?", "a": "Vía Láctea", "hint": "Su nombre alude a la leche.", "wrong": ["Andrómeda", "Triángulo", "Sombrero"], "level": 0}, {"category": "Ciencia", "q": "¿Qué mineral ocupa el nivel 1 de la escala de Mohs?", "a": "Talco", "hint": "Se puede rayar con la uña.", "wrong": ["Cuarzo", "Yeso", "Calcita"], "level": 2}, {"category": "Videojuegos", "q": "¿Qué empresa creó la consola Dreamcast?", "a": "Sega", "hint": "También creó la Mega Drive.", "wrong": ["Nintendo", "Sony", "Atari"], "level": 2}, {"category": "Videojuegos", "q": "¿Qué juego de bloques tiene piezas llamadas tetrominós?", "a": "Tetris", "hint": "Se eliminan líneas completas.", "wrong": ["Portal", "Pong", "Terraria"], "level": 0}, {"category": "Videojuegos", "q": "¿Cómo se llama el hermano de Mario?", "a": "Luigi", "hint": "Suele vestir de verde.", "wrong": ["Yoshi", "Toad", "Bowser"], "level": 0}, {"category": "Videojuegos", "q": "¿Qué género de videojuegos se abrevia RPG?", "a": "Rol", "hint": "Los personajes suelen ganar experiencia y niveles.", "wrong": ["Carreras", "Estrategia en tiempo real", "Plataformas"], "level": 1}, {"category": "Videojuegos", "q": "¿Qué objeto se usa para capturar Pokémon en los juegos clásicos?", "a": "Poké Ball", "hint": "Su modelo básico es rojo y blanco.", "wrong": ["Poción", "Caramelo raro", "Piedra lunar"], "level": 0}, {"category": "Videojuegos", "q": "¿Qué juego de Valve usa un dispositivo que conecta dos superficies mediante portales?", "a": "Portal", "hint": "Lo supervisa GLaDOS.", "wrong": ["Half-Life", "Left 4 Dead", "Dota 2"], "level": 2}, {"category": "Videojuegos", "q": "¿Qué estudio desarrolló League of Legends?", "a": "Riot Games", "hint": "También desarrolló Valorant.", "wrong": ["Valve", "Blizzard", "Epic Games"], "level": 2}, {"category": "Videojuegos", "q": "¿En qué saga se coleccionan fósiles para el museo de Sócrates y se pagan deudas a Tom Nook?", "a": "Animal Crossing", "hint": "Sus vecinos son animales.", "wrong": ["Los Sims", "Stardew Valley", "Pikmin"], "level": 1}, {"category": "Videojuegos", "q": "¿Cómo se llama el protagonista de la saga de videojuegos de The Witcher en sus tres primeras entregas?", "a": "Geralt de Rivia", "hint": "Lo apodan el Lobo Blanco.", "wrong": ["Ezio Auditore", "Arthur Morgan", "Nathan Drake"], "level": 2}, {"category": "Videojuegos", "q": "¿Qué consola portátil de Nintendo usaba dos pantallas y salió en 2004?", "a": "Nintendo DS", "hint": "Sus iniciales aluden a dos pantallas.", "wrong": ["Game Boy Color", "Game Gear", "PSP"], "level": 2}, {"category": "Geografía", "q": "¿Cuál es la capital de Australia?", "a": "Canberra", "hint": "Está entre Sídney y Melbourne.", "wrong": ["Budapest", "Rabat", "Lisboa"], "level": 2}, {"category": "Geografía", "q": "¿Qué ciudad portuguesa está junto a la desembocadura del Tajo?", "a": "Lisboa", "hint": "Tiene una torre llamada Belém.", "wrong": ["Rabat", "Quito", "Budapest"], "level": 0}, {"category": "Geografía", "q": "¿Qué capital europea está dividida en Buda y Pest por el Danubio?", "a": "Budapest", "hint": "Las dos mitades forman su nombre.", "wrong": ["Canberra", "Rabat", "Quito"], "level": 2}, {"category": "Geografía", "q": "¿Cuál es la capital de Marruecos?", "a": "Rabat", "hint": "Empieza por R y está junto al Atlántico.", "wrong": ["Quito", "Lisboa", "Canberra"], "level": 2}, {"category": "Geografía", "q": "¿Qué capital sudamericana se alza a los pies del volcán Pichincha?", "a": "Quito", "hint": "Está en Ecuador.", "wrong": ["Lisboa", "Budapest", "Rabat"], "level": 0}, {"category": "Geografía", "q": "¿Qué país alberga la ciudad de Petra?", "a": "Jordania", "hint": "Su capital es Amán.", "wrong": ["Marruecos", "Italia", "Japón"], "level": 2}, {"category": "Geografía", "q": "¿En qué país se encuentra el monte Fuji?", "a": "Japón", "hint": "Es un archipiélago de Asia oriental.", "wrong": ["Italia", "Bolivia", "Jordania"], "level": 0}, {"category": "Geografía", "q": "¿Qué país tiene forma de bota en el mapa de Europa?", "a": "Italia", "hint": "Incluye Sicilia.", "wrong": ["Marruecos", "Bolivia", "Jordania"], "level": 0}, {"category": "Geografía", "q": "¿En qué país se encuentra el salar de Uyuni?", "a": "Bolivia", "hint": "Comparte el Titicaca con Perú.", "wrong": ["Jordania", "Marruecos", "Italia"], "level": 0}, {"category": "Geografía", "q": "¿En qué país está la ciudad de Marrakech?", "a": "Marruecos", "hint": "Está en el noroeste africano.", "wrong": ["Italia", "Jordania", "Japón"], "level": 1}, {"category": "Geografía", "q": "¿Qué río atraviesa París?", "a": "Sena", "hint": "Pasa junto a Notre Dame.", "wrong": ["Danubio", "Tíber", "Nilo"], "level": 1}, {"category": "Geografía", "q": "¿Qué río atraviesa Londres?", "a": "Támesis", "hint": "Pasa por debajo del Tower Bridge.", "wrong": ["Danubio", "Nilo", "Tíber"], "level": 1}, {"category": "Geografía", "q": "¿Qué río atraviesa El Cairo?", "a": "Nilo", "hint": "Desemboca en el Mediterráneo.", "wrong": ["Támesis", "Danubio", "Sena"], "level": 0}, {"category": "Geografía", "q": "¿Qué río atraviesa Roma?", "a": "Tíber", "hint": "Según la leyenda, allí encontraron a Rómulo y Remo.", "wrong": ["Sena", "Danubio", "Támesis"], "level": 2}, {"category": "Geografía", "q": "¿Qué río desemboca en el mar Negro tras pasar por Viena?", "a": "Danubio", "hint": "Un vals lo describe como azul.", "wrong": ["Támesis", "Tíber", "Nilo"], "level": 2}, {"category": "Geografía", "q": "¿Qué cordillera recorre el oeste de Sudamérica?", "a": "Andes", "hint": "Incluye el Aconcagua.", "wrong": ["Alpes", "Pirineos", "Urales"], "level": 0}, {"category": "Geografía", "q": "¿Qué cordillera contiene el Everest?", "a": "Himalaya", "hint": "Se extiende por Nepal.", "wrong": ["Alpes", "Urales", "Pirineos"], "level": 0}, {"category": "Geografía", "q": "¿Qué montañas separan España y Francia?", "a": "Pirineos", "hint": "Andorra está entre ellas.", "wrong": ["Himalaya", "Urales", "Andes"], "level": 1}, {"category": "Geografía", "q": "¿Qué cordillera europea incluye el monte Cervino?", "a": "Alpes", "hint": "Es famosa por el esquí en Suiza.", "wrong": ["Pirineos", "Urales", "Andes"], "level": 1}, {"category": "Geografía", "q": "¿Qué montes se usan como frontera convencional entre Europa y Asia en Rusia?", "a": "Urales", "hint": "Su nombre empieza con U.", "wrong": ["Pirineos", "Alpes", "Andes"], "level": 2}, {"category": "Geografía", "q": "¿Qué isla al sur de la India tiene como ciudad principal a Colombo?", "a": "Sri Lanka", "hint": "Antes se llamaba Ceilán.", "wrong": ["Groenlandia", "Islandia", "Sicilia"], "level": 2}, {"category": "Geografía", "q": "¿Qué isla africana es famosa por sus lémures?", "a": "Madagascar", "hint": "Está frente a Mozambique.", "wrong": ["Islandia", "Sri Lanka", "Sicilia"], "level": 1}, {"category": "Geografía", "q": "¿Cuál es la isla más grande del mundo, excluyendo continentes?", "a": "Groenlandia", "hint": "Gran parte está cubierta de hielo.", "wrong": ["Sicilia", "Islandia", "Madagascar"], "level": 1}, {"category": "Geografía", "q": "¿Qué isla europea tiene como capital Reikiavik?", "a": "Islandia", "hint": "Es conocida por sus géiseres.", "wrong": ["Sri Lanka", "Madagascar", "Sicilia"], "level": 2}, {"category": "Geografía", "q": "¿Qué isla italiana está justo frente a la punta de la bota?", "a": "Sicilia", "hint": "Allí está el Etna.", "wrong": ["Islandia", "Sri Lanka", "Groenlandia"], "level": 2}, {"category": "Historia", "q": "¿En qué año cayó el Muro de Berlín?", "a": "1989", "hint": "Fue el último año de los ochenta.", "wrong": ["1821", "1789", "1896"], "level": 2}, {"category": "Historia", "q": "¿En qué año llegó el ser humano a la Luna por primera vez?", "a": "1969", "hint": "Fue durante la misión Apolo 11, a finales de los sesenta.", "wrong": ["1989", "1896", "1821"], "level": 1}, {"category": "Historia", "q": "¿En qué año comenzó la Revolución francesa?", "a": "1789", "hint": "Un siglo antes de inaugurarse la torre Eiffel.", "wrong": ["1896", "1821", "1969"], "level": 2}, {"category": "Historia", "q": "¿En qué año se proclamó la independencia del Perú en Lima?", "a": "1821", "hint": "El bicentenario fue en 2021.", "wrong": ["1789", "1896", "1989"], "level": 0}, {"category": "Historia", "q": "¿En qué año se celebraron los primeros Juegos Olímpicos modernos?", "a": "1896", "hint": "Fue cuatro años antes de 1900.", "wrong": ["1989", "1969", "1821"], "level": 2}, {"category": "Historia", "q": "¿Quién fue el primer emperador romano?", "a": "Augusto", "hint": "Antes fue conocido como Octavio.", "wrong": ["Alejandro Magno", "Luis XIV", "Napoleón Bonaparte"], "level": 2}, {"category": "Historia", "q": "¿Qué líder macedonio fue alumno de Aristóteles?", "a": "Alejandro Magno", "hint": "Fundó Alejandría en Egipto.", "wrong": ["Aníbal", "Luis XIV", "Napoleón Bonaparte"], "level": 1}, {"category": "Historia", "q": "¿Qué general cartaginés cruzó los Alpes con elefantes?", "a": "Aníbal", "hint": "Su apellido era Barca.", "wrong": ["Napoleón Bonaparte", "Augusto", "Luis XIV"], "level": 2}, {"category": "Historia", "q": "¿Qué gobernante francés fue exiliado a Santa Elena?", "a": "Napoleón Bonaparte", "hint": "Fue derrotado en Waterloo.", "wrong": ["Aníbal", "Alejandro Magno", "Luis XIV"], "level": 0}, {"category": "Historia", "q": "¿Qué rey de Francia fue conocido como el Rey Sol?", "a": "Luis XIV", "hint": "Hizo de Versalles su corte.", "wrong": ["Alejandro Magno", "Napoleón Bonaparte", "Aníbal"], "level": 2}, {"category": "Historia", "q": "¿Qué civilización construyó Chichén Itzá?", "a": "Maya", "hint": "Se desarrolló en la península de Yucatán.", "wrong": ["Sumeria", "Romana", "Egipcia"], "level": 1}, {"category": "Historia", "q": "¿Qué pueblo fundó Tenochtitlan?", "a": "Mexica", "hint": "También se conoce como azteca.", "wrong": ["Maya", "Romana", "Egipcia"], "level": 2}, {"category": "Historia", "q": "¿Qué civilización levantó las pirámides de Guiza?", "a": "Egipcia", "hint": "Sus reyes eran faraones.", "wrong": ["Sumeria", "Romana", "Maya"], "level": 0}, {"category": "Historia", "q": "¿Qué civilización construyó el Coliseo?", "a": "Romana", "hint": "Usaba el latín.", "wrong": ["Egipcia", "Mexica", "Sumeria"], "level": 0}, {"category": "Historia", "q": "¿Qué cultura mesopotámica desarrolló la escritura cuneiforme más antigua?", "a": "Sumeria", "hint": "Entre sus ciudades estaba Uruk.", "wrong": ["Egipcia", "Romana", "Mexica"], "level": 2}, {"category": "Historia", "q": "¿Quién fue la primera mujer en recibir un Nobel?", "a": "Marie Curie", "hint": "Investigó el radio y el polonio.", "wrong": ["Valentina Tereshkova", "Amelia Earhart", "Victoria"], "level": 1}, {"category": "Historia", "q": "¿Quién fue la primera mujer en viajar al espacio?", "a": "Valentina Tereshkova", "hint": "Viajó en la Vostok 6.", "wrong": ["Marie Curie", "Amelia Earhart", "Cleopatra"], "level": 2}, {"category": "Historia", "q": "¿Qué aviadora cruzó sola el Atlántico en 1932?", "a": "Amelia Earhart", "hint": "Su nombre de pila empieza por A.", "wrong": ["Marie Curie", "Victoria", "Valentina Tereshkova"], "level": 2}, {"category": "Historia", "q": "¿Qué reina británica dio nombre a una época del siglo XIX?", "a": "Victoria", "hint": "Su nombre también significa triunfo.", "wrong": ["Cleopatra", "Valentina Tereshkova", "Amelia Earhart"], "level": 2}, {"category": "Historia", "q": "¿Qué reina de Egipto se alió con Marco Antonio?", "a": "Cleopatra", "hint": "Fue la séptima soberana de su nombre.", "wrong": ["Amelia Earhart", "Victoria", "Valentina Tereshkova"], "level": 0}, {"category": "Historia", "q": "¿Qué ciudad quedó sepultada por el Vesubio junto con Herculano?", "a": "Pompeya", "hint": "Su nombre comienza con P.", "wrong": ["Filadelfia", "París", "Cusco"], "level": 1}, {"category": "Historia", "q": "¿En qué ciudad se firmó la Declaración de Independencia de Estados Unidos en 1776?", "a": "Filadelfia", "hint": "Allí se conserva la Campana de la Libertad.", "wrong": ["Pompeya", "Constantinopla", "París"], "level": 2}, {"category": "Historia", "q": "¿Qué ciudad fue la capital del Imperio bizantino durante la mayor parte de su historia?", "a": "Constantinopla", "hint": "Hoy es Estambul.", "wrong": ["Cusco", "Filadelfia", "París"], "level": 2}, {"category": "Historia", "q": "¿En qué ciudad se construyó la torre Eiffel para la exposición de 1889?", "a": "París", "hint": "La atraviesa el Sena.", "wrong": ["Filadelfia", "Cusco", "Pompeya"], "level": 0}, {"category": "Historia", "q": "¿Qué ciudad fue la capital del Imperio inca?", "a": "Cusco", "hint": "Allí se encuentra el Coricancha.", "wrong": ["Constantinopla", "Filadelfia", "París"], "level": 0}, {"category": "Animales", "q": "¿Qué mamífero es capaz de volar activamente con alas propias?", "a": "Murciélago", "hint": "Muchas especies usan ecolocalización.", "wrong": ["Guepardo", "Jirafa", "Ornitorrinco"], "level": 0}, {"category": "Animales", "q": "¿Qué mamífero australiano tiene pico de pato y pone huevos?", "a": "Ornitorrinco", "hint": "Sus patas son palmeadas.", "wrong": ["Murciélago", "Guepardo", "Koala"], "level": 2}, {"category": "Animales", "q": "¿Cuál es el animal terrestre más alto?", "a": "Jirafa", "hint": "Tiene el cuello muy largo.", "wrong": ["Guepardo", "Koala", "Murciélago"], "level": 0}, {"category": "Animales", "q": "¿Qué felino terrestre alcanza la mayor velocidad en carreras cortas?", "a": "Guepardo", "hint": "Tiene dos líneas oscuras bajo los ojos.", "wrong": ["Jirafa", "Murciélago", "Ornitorrinco"], "level": 0}, {"category": "Animales", "q": "¿Qué marsupial se alimenta principalmente de hojas de eucalipto?", "a": "Koala", "hint": "Vive en árboles australianos.", "wrong": ["Ornitorrinco", "Jirafa", "Guepardo"], "level": 0}, {"category": "Animales", "q": "¿Qué ave puede volar hacia atrás de manera sostenida?", "a": "Colibrí", "hint": "Se alimenta de néctar.", "wrong": ["Avestruz", "Búho", "Pingüino"], "level": 1}, {"category": "Animales", "q": "¿Cuál es el ave viva de mayor tamaño?", "a": "Avestruz", "hint": "Corre por las llanuras africanas.", "wrong": ["Flamenco", "Búho", "Colibrí"], "level": 0}, {"category": "Animales", "q": "¿Qué ave antártica tiene una especie llamada emperador?", "a": "Pingüino", "hint": "Usa sus alas para nadar.", "wrong": ["Búho", "Colibrí", "Flamenco"], "level": 0}, {"category": "Animales", "q": "¿Qué ave rosa filtra su alimento con un pico curvado?", "a": "Flamenco", "hint": "A menudo descansa sobre una pata.", "wrong": ["Pingüino", "Búho", "Colibrí"], "level": 0}, {"category": "Animales", "q": "¿Qué ave nocturna con discos faciales tiene una especie llamada real con penachos en la cabeza?", "a": "Búho", "hint": "Se asocia con la sabiduría.", "wrong": ["Flamenco", "Avestruz", "Colibrí"], "level": 0}, {"category": "Animales", "q": "¿Qué animal marino tiene ocho brazos y tres corazones?", "a": "Pulpo", "hint": "Puede expulsar tinta.", "wrong": ["Caballito de mar", "Tiburón ballena", "Narval"], "level": 0}, {"category": "Animales", "q": "¿Qué pez con cabeza de perfil equino tiene machos que incuban los huevos en una bolsa?", "a": "Caballito de mar", "hint": "Su cabeza recuerda a un equino.", "wrong": ["Narval", "Tiburón ballena", "Pulpo"], "level": 2}, {"category": "Animales", "q": "¿Qué roedor semiacuático es conocido por construir diques en ríos?", "a": "Castor", "hint": "Tiene una cola plana.", "wrong": ["Narval", "Caballito de mar", "Pulpo"], "level": 1}, {"category": "Animales", "q": "¿Qué cetáceo ártico tiene un largo colmillo en espiral?", "a": "Narval", "hint": "Lo apodan unicornio del mar.", "wrong": ["Castor", "Tiburón ballena", "Pulpo"], "level": 2}, {"category": "Animales", "q": "¿Qué pez enorme se alimenta por filtración y tiene manchas blancas?", "a": "Tiburón ballena", "hint": "Es el pez más grande del mundo.", "wrong": ["Narval", "Caballito de mar", "Castor"], "level": 2}, {"category": "Animales", "q": "¿Qué insecto fabrica miel en colmenas?", "a": "Abeja", "hint": "Transporta polen entre flores.", "wrong": ["Luciérnaga", "Hormiga", "Mantis religiosa"], "level": 0}, {"category": "Animales", "q": "¿Qué insecto empieza su vida de larva como oruga y suele tener alas coloridas cubiertas de escamas?", "a": "Mariposa", "hint": "Pasa por una crisálida.", "wrong": ["Mantis religiosa", "Hormiga", "Luciérnaga"], "level": 0}, {"category": "Animales", "q": "¿Qué insecto puede levantar muchas veces su peso y vive en un hormiguero?", "a": "Hormiga", "hint": "Forma largas filas para transportar comida.", "wrong": ["Abeja", "Mariposa", "Luciérnaga"], "level": 0}, {"category": "Animales", "q": "¿Qué insecto tiene patas delanteras plegadas como si rezara?", "a": "Mantis religiosa", "hint": "Su nombre alude a esa postura.", "wrong": ["Mariposa", "Abeja", "Luciérnaga"], "level": 1}, {"category": "Animales", "q": "¿Qué insecto produce destellos de luz en el abdomen?", "a": "Luciérnaga", "hint": "Su brillo se aprecia de noche.", "wrong": ["Mantis religiosa", "Hormiga", "Abeja"], "level": 0}, {"category": "Animales", "q": "¿Qué reptil tiene ojos que pueden moverse de forma independiente y lengua proyectable?", "a": "Camaleón", "hint": "Puede cambiar de color.", "wrong": ["Ajolote", "Dragón de Komodo", "Tortuga"], "level": 0}, {"category": "Animales", "q": "¿Qué anfibio mexicano conserva branquias externas de adulto?", "a": "Ajolote", "hint": "Es originario de Xochimilco.", "wrong": ["Dragón de Komodo", "Rana", "Tortuga"], "level": 2}, {"category": "Animales", "q": "¿Qué reptil tiene un caparazón unido a su columna vertebral?", "a": "Tortuga", "hint": "La de Galápagos puede ser gigante.", "wrong": ["Ajolote", "Camaleón", "Rana"], "level": 0}, {"category": "Animales", "q": "¿Cuál es el lagarto vivo de mayor tamaño?", "a": "Dragón de Komodo", "hint": "Habita en islas de Indonesia.", "wrong": ["Camaleón", "Rana", "Tortuga"], "level": 2}, {"category": "Animales", "q": "¿Qué anfibio suele saltar y comienza su vida acuática como renacuajo, con piel lisa y patas largas?", "a": "Rana", "hint": "Croa junto a los estanques.", "wrong": ["Camaleón", "Tortuga", "Dragón de Komodo"], "level": 0}, {"category": "Gastronomía", "q": "¿Qué legumbre es la base del hummus tradicional?", "a": "Garbanzo", "hint": "También se utiliza para preparar falafel.", "wrong": ["Maíz", "Papa", "Palta"], "level": 1}, {"category": "Gastronomía", "q": "¿Qué fruto es la base del guacamole?", "a": "Palta", "hint": "También se llama aguacate.", "wrong": ["Garbanzo", "Arroz", "Maíz"], "level": 0}, {"category": "Gastronomía", "q": "¿Qué cereal se utiliza en un risotto clásico?", "a": "Arroz", "hint": "Arborio es una de sus variedades.", "wrong": ["Palta", "Papa", "Maíz"], "level": 0}, {"category": "Gastronomía", "q": "¿Qué tubérculo es la base de los ñoquis italianos más comunes?", "a": "Papa", "hint": "Es originario de los Andes.", "wrong": ["Palta", "Arroz", "Garbanzo"], "level": 0}, {"category": "Gastronomía", "q": "¿Qué grano se muele para elaborar tortillas mexicanas tradicionales nixtamalizadas?", "a": "Maíz", "hint": "Crece en mazorcas.", "wrong": ["Papa", "Garbanzo", "Arroz"], "level": 0}, {"category": "Gastronomía", "q": "¿De qué país procede la paella valenciana?", "a": "España", "hint": "Valencia está en su costa mediterránea.", "wrong": ["Tailandia", "Italia", "Corea del Sur"], "level": 0}, {"category": "Gastronomía", "q": "¿En qué país se originó la pizza napolitana?", "a": "Italia", "hint": "Nápoles está en el sur de este país.", "wrong": ["Perú", "España", "Corea del Sur"], "level": 0}, {"category": "Gastronomía", "q": "¿Qué país es conocido por el kimchi de col fermentada y el bibimbap?", "a": "Corea del Sur", "hint": "Su capital es Seúl.", "wrong": ["Italia", "España", "Tailandia"], "level": 2}, {"category": "Gastronomía", "q": "¿De qué país es típico el pad thai?", "a": "Tailandia", "hint": "Su capital es Bangkok.", "wrong": ["España", "Perú", "Corea del Sur"], "level": 2}, {"category": "Gastronomía", "q": "¿En qué país nació el ceviche al estilo limeño?", "a": "Perú", "hint": "Su capital es Lima.", "wrong": ["Corea del Sur", "España", "Tailandia"], "level": 0}, {"category": "Gastronomía", "q": "¿Qué especia obtenida de estigmas de flores da color a la paella tradicional?", "a": "Azafrán", "hint": "También se llama oro rojo.", "wrong": ["Cúrcuma", "Anís estrellado", "Canela"], "level": 2}, {"category": "Gastronomía", "q": "¿Qué hierba aromática da su color al pesto genovés clásico?", "a": "Albahaca", "hint": "También acompaña al tomate y la mozzarella.", "wrong": ["Azafrán", "Canela", "Cúrcuma"], "level": 1}, {"category": "Gastronomía", "q": "¿Qué especia se obtiene de la corteza de un árbol y se vende en ramas enrolladas?", "a": "Canela", "hint": "Aromatiza el arroz con leche.", "wrong": ["Anís estrellado", "Cúrcuma", "Albahaca"], "level": 0}, {"category": "Gastronomía", "q": "¿Qué especia tiene forma de pequeña estrella de ocho puntas y sabor anisado?", "a": "Anís estrellado", "hint": "Su nombre describe su forma.", "wrong": ["Azafrán", "Albahaca", "Canela"], "level": 2}, {"category": "Gastronomía", "q": "¿Qué rizoma de pulpa naranja aporta color amarillo al curry?", "a": "Cúrcuma", "hint": "Su pigmento se llama curcumina.", "wrong": ["Azafrán", "Anís estrellado", "Canela"], "level": 2}, {"category": "Gastronomía", "q": "¿Qué postre italiano lleva mascarpone y bizcochos empapados en café?", "a": "Tiramisú", "hint": "Suele cubrirse con cacao en polvo.", "wrong": ["Suspiro a la limeña", "Mazamorra morada", "Picarones"], "level": 1}, {"category": "Gastronomía", "q": "¿Qué postre peruano lleva una base de manjar de yemas coronada con merengue?", "a": "Suspiro a la limeña", "hint": "Su nombre evoca una exhalación.", "wrong": ["Tiramisú", "Crème brûlée", "Mazamorra morada"], "level": 1}, {"category": "Gastronomía", "q": "¿Qué postre francés consiste en una crema con una capa crujiente de azúcar quemada?", "a": "Crème brûlée", "hint": "Su nombre significa crema quemada en francés.", "wrong": ["Tiramisú", "Picarones", "Suspiro a la limeña"], "level": 2}, {"category": "Gastronomía", "q": "¿Qué dulce peruano consiste en aros fritos de zapallo y camote con miel de chancaca?", "a": "Picarones", "hint": "Su forma recuerda a una dona.", "wrong": ["Crème brûlée", "Tiramisú", "Suspiro a la limeña"], "level": 0}, {"category": "Gastronomía", "q": "¿Qué postre peruano se prepara con maíz morado y se sirve junto al arroz con leche en un combinado?", "a": "Mazamorra morada", "hint": "Tiene el mismo color que la chicha morada.", "wrong": ["Tiramisú", "Suspiro a la limeña", "Crème brûlée"], "level": 0}, {"category": "Gastronomía", "q": "¿Qué técnica consiste en cocinar un alimento con el vapor del agua sin sumergirlo?", "a": "Cocción al vapor", "hint": "Puede hacerse en una cesta de bambú.", "wrong": ["Fermentación", "Baño María", "Gratinado"], "level": 1}, {"category": "Gastronomía", "q": "¿Cómo se llama cocinar alimentos sumergidos en aceite caliente?", "a": "Fritura", "hint": "Se usa para hacer papas crujientes.", "wrong": ["Baño María", "Gratinado", "Cocción al vapor"], "level": 0}, {"category": "Gastronomía", "q": "¿Qué técnica consiste en dorar la superficie de un plato con calor superior?", "a": "Gratinado", "hint": "Se usa para crear una costra de queso.", "wrong": ["Baño María", "Fritura", "Cocción al vapor"], "level": 2}, {"category": "Gastronomía", "q": "¿Cómo se llama la técnica de cocinar un recipiente dentro de otro con agua caliente?", "a": "Baño María", "hint": "Es habitual al preparar flan.", "wrong": ["Fritura", "Gratinado", "Cocción al vapor"], "level": 2}, {"category": "Gastronomía", "q": "¿Qué proceso permite que la levadura haga crecer la masa de pan?", "a": "Fermentación", "hint": "Se produce dióxido de carbono.", "wrong": ["Baño María", "Cocción al vapor", "Gratinado"], "level": 1}]});