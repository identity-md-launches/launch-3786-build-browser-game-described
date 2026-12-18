(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Og={exports:{}},cc={},zg={exports:{}},ct={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Va=Symbol.for("react.element"),Zx=Symbol.for("react.portal"),Qx=Symbol.for("react.fragment"),Jx=Symbol.for("react.strict_mode"),jx=Symbol.for("react.profiler"),ey=Symbol.for("react.provider"),ty=Symbol.for("react.context"),ny=Symbol.for("react.forward_ref"),iy=Symbol.for("react.suspense"),ry=Symbol.for("react.memo"),sy=Symbol.for("react.lazy"),um=Symbol.iterator;function oy(t){return t===null||typeof t!="object"?null:(t=um&&t[um]||t["@@iterator"],typeof t=="function"?t:null)}var Bg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},kg=Object.assign,Gg={};function Eo(t,e,n){this.props=t,this.context=e,this.refs=Gg,this.updater=n||Bg}Eo.prototype.isReactComponent={};Eo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Eo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Hg(){}Hg.prototype=Eo.prototype;function Fh(t,e,n){this.props=t,this.context=e,this.refs=Gg,this.updater=n||Bg}var Oh=Fh.prototype=new Hg;Oh.constructor=Fh;kg(Oh,Eo.prototype);Oh.isPureReactComponent=!0;var cm=Array.isArray,Vg=Object.prototype.hasOwnProperty,zh={current:null},Wg={key:!0,ref:!0,__self:!0,__source:!0};function Xg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Vg.call(e,i)&&!Wg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Va,type:t,key:s,ref:o,props:r,_owner:zh.current}}function ay(t,e){return{$$typeof:Va,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Bh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Va}function ly(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var fm=/\/+/g;function Nc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?ly(""+t.key):e.toString(36)}function nu(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Va:case Zx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Nc(o,0):i,cm(r)?(n="",t!=null&&(n=t.replace(fm,"$&/")+"/"),nu(r,e,n,"",function(u){return u})):r!=null&&(Bh(r)&&(r=ay(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(fm,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",cm(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Nc(s,a);o+=nu(s,e,n,l,r)}else if(l=oy(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Nc(s,a++),o+=nu(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function tl(t,e,n){if(t==null)return t;var i=[],r=0;return nu(t,i,"","",function(s){return e.call(n,s,r++)}),i}function uy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var In={current:null},iu={transition:null},cy={ReactCurrentDispatcher:In,ReactCurrentBatchConfig:iu,ReactCurrentOwner:zh};function qg(){throw Error("act(...) is not supported in production builds of React.")}ct.Children={map:tl,forEach:function(t,e,n){tl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return tl(t,function(){e++}),e},toArray:function(t){return tl(t,function(e){return e})||[]},only:function(t){if(!Bh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ct.Component=Eo;ct.Fragment=Qx;ct.Profiler=jx;ct.PureComponent=Fh;ct.StrictMode=Jx;ct.Suspense=iy;ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=cy;ct.act=qg;ct.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=kg({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=zh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Vg.call(e,l)&&!Wg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Va,type:t.type,key:r,ref:s,props:i,_owner:o}};ct.createContext=function(t){return t={$$typeof:ty,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:ey,_context:t},t.Consumer=t};ct.createElement=Xg;ct.createFactory=function(t){var e=Xg.bind(null,t);return e.type=t,e};ct.createRef=function(){return{current:null}};ct.forwardRef=function(t){return{$$typeof:ny,render:t}};ct.isValidElement=Bh;ct.lazy=function(t){return{$$typeof:sy,_payload:{_status:-1,_result:t},_init:uy}};ct.memo=function(t,e){return{$$typeof:ry,type:t,compare:e===void 0?null:e}};ct.startTransition=function(t){var e=iu.transition;iu.transition={};try{t()}finally{iu.transition=e}};ct.unstable_act=qg;ct.useCallback=function(t,e){return In.current.useCallback(t,e)};ct.useContext=function(t){return In.current.useContext(t)};ct.useDebugValue=function(){};ct.useDeferredValue=function(t){return In.current.useDeferredValue(t)};ct.useEffect=function(t,e){return In.current.useEffect(t,e)};ct.useId=function(){return In.current.useId()};ct.useImperativeHandle=function(t,e,n){return In.current.useImperativeHandle(t,e,n)};ct.useInsertionEffect=function(t,e){return In.current.useInsertionEffect(t,e)};ct.useLayoutEffect=function(t,e){return In.current.useLayoutEffect(t,e)};ct.useMemo=function(t,e){return In.current.useMemo(t,e)};ct.useReducer=function(t,e,n){return In.current.useReducer(t,e,n)};ct.useRef=function(t){return In.current.useRef(t)};ct.useState=function(t){return In.current.useState(t)};ct.useSyncExternalStore=function(t,e,n){return In.current.useSyncExternalStore(t,e,n)};ct.useTransition=function(){return In.current.useTransition()};ct.version="18.3.1";zg.exports=ct;var oa=zg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fy=oa,dy=Symbol.for("react.element"),hy=Symbol.for("react.fragment"),py=Object.prototype.hasOwnProperty,my=fy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,gy={key:!0,ref:!0,__self:!0,__source:!0};function Yg(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)py.call(e,i)&&!gy.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:dy,type:t,key:s,ref:o,props:r,_owner:my.current}}cc.Fragment=hy;cc.jsx=Yg;cc.jsxs=Yg;Og.exports=cc;var $g=Og.exports;const vy="arcade-sdk",_y="arcade-host",Kg=2,Xf=/^[a-z][a-z0-9-]{1,23}$/,Zg=4096;let ru={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},dm=!1,qf=new Set,Yf="",$f=null,aa=!1,Kf=null,Zo=!1,su="",Qo=null;function Qr(t){window.parent!==window&&window.parent.postMessage({ns:vy,v:Kg,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==_y||e.v!==Kg||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(qf=new Set(e.owned.filter(n=>typeof n=="string"&&Xf.test(n))),typeof e.saved=="string"&&e.saved.length<=Zg&&(Yf=e.saved),Zo=e.store===!0,su=typeof e.coin=="string"&&Xf.test(e.coin)?e.coin:"",Qo==null||Qo(),Qo=null):e.type==="continue"&&aa&&$f?(aa=!1,$f()):e.type==="pause"&&Kf&&Kf())});function xy(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Qo=()=>{window.clearTimeout(n),e()},Qr({type:"hello"})})}const pn={ready(){dm||(dm=!0,Qr({type:"ready"}))},gameplayStart(){aa=!1,Qr({type:"gameplayStart"})},gameOver(t,e){aa=!e,Qr({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){ru=t},owns(t){return qf.has(t)},setOwnedForPreview(t){qf=new Set(t.filter(e=>Xf.test(e)))},onContinue(t){$f=t},onPause(t){Kf=t},hasStore(){return Zo},hasContinue(){return Zo&&su!==""},openStore(){Zo&&Qr({type:"store"})},offerContinue(){Zo&&su&&aa&&Qr({type:"store",item:su})},loadSaved(){return Yf},save(t){t.length>Zg||(Yf=t,Qr({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...ru,stats:{...ru.stats},camera:[...ru.camera]}),writable:!1,configurable:!1});var Qg={exports:{}},ri={},Jg={exports:{}},jg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(O,P){var B=O.length;O.push(P);e:for(;0<B;){var q=B-1>>>1,re=O[q];if(0<r(re,P))O[q]=P,O[B]=re,B=q;else break e}}function n(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var P=O[0],B=O.pop();if(B!==P){O[0]=B;e:for(var q=0,re=O.length,Te=re>>>1;q<Te;){var Q=2*(q+1)-1,fe=O[Q],de=Q+1,me=O[de];if(0>r(fe,B))de<re&&0>r(me,fe)?(O[q]=me,O[de]=B,q=de):(O[q]=fe,O[Q]=B,q=Q);else if(de<re&&0>r(me,B))O[q]=me,O[de]=B,q=de;else break e}}return P}function r(O,P){var B=O.sortIndex-P.sortIndex;return B!==0?B:O.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],d=1,h=null,c=3,p=!1,_=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(O){for(var P=n(u);P!==null;){if(P.callback===null)i(u);else if(P.startTime<=O)i(u),P.sortIndex=P.expirationTime,e(l,P);else break;P=n(u)}}function M(O){if(S=!1,y(O),!_)if(n(l)!==null)_=!0,Y(b);else{var P=n(u);P!==null&&X(M,P.startTime-O)}}function b(O,P){_=!1,S&&(S=!1,f(E),E=-1),p=!0;var B=c;try{for(y(P),h=n(l);h!==null&&(!(h.expirationTime>P)||O&&!R());){var q=h.callback;if(typeof q=="function"){h.callback=null,c=h.priorityLevel;var re=q(h.expirationTime<=P);P=t.unstable_now(),typeof re=="function"?h.callback=re:h===n(l)&&i(l),y(P)}else i(l);h=n(l)}if(h!==null)var Te=!0;else{var Q=n(u);Q!==null&&X(M,Q.startTime-P),Te=!1}return Te}finally{h=null,c=B,p=!1}}var A=!1,v=null,E=-1,I=5,L=-1;function R(){return!(t.unstable_now()-L<I)}function W(){if(v!==null){var O=t.unstable_now();L=O;var P=!0;try{P=v(!0,O)}finally{P?Z():(A=!1,v=null)}}else A=!1}var Z;if(typeof m=="function")Z=function(){m(W)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,H=F.port2;F.port1.onmessage=W,Z=function(){H.postMessage(null)}}else Z=function(){x(W,0)};function Y(O){v=O,A||(A=!0,Z())}function X(O,P){E=x(function(){O(t.unstable_now())},P)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(O){O.callback=null},t.unstable_continueExecution=function(){_||p||(_=!0,Y(b))},t.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<O?Math.floor(1e3/O):5},t.unstable_getCurrentPriorityLevel=function(){return c},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(O){switch(c){case 1:case 2:case 3:var P=3;break;default:P=c}var B=c;c=P;try{return O()}finally{c=B}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(O,P){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var B=c;c=O;try{return P()}finally{c=B}},t.unstable_scheduleCallback=function(O,P,B){var q=t.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?q+B:q):B=q,O){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=B+re,O={id:d++,callback:P,priorityLevel:O,startTime:B,expirationTime:re,sortIndex:-1},B>q?(O.sortIndex=B,e(u,O),n(l)===null&&O===n(u)&&(S?(f(E),E=-1):S=!0,X(M,B-q))):(O.sortIndex=re,e(l,O),_||p||(_=!0,Y(b))),O},t.unstable_shouldYield=R,t.unstable_wrapCallback=function(O){var P=c;return function(){var B=c;c=P;try{return O.apply(this,arguments)}finally{c=B}}}})(jg);Jg.exports=jg;var yy=Jg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var My=oa,ii=yy;function Me(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ev=new Set,xa={};function vs(t,e){uo(t,e),uo(t+"Capture",e)}function uo(t,e){for(xa[t]=e,t=0;t<e.length;t++)ev.add(e[t])}var or=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zf=Object.prototype.hasOwnProperty,Sy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,hm={},pm={};function Ey(t){return Zf.call(pm,t)?!0:Zf.call(hm,t)?!1:Sy.test(t)?pm[t]=!0:(hm[t]=!0,!1)}function wy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Ty(t,e,n,i){if(e===null||typeof e>"u"||wy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Nn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var dn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){dn[t]=new Nn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];dn[e]=new Nn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){dn[t]=new Nn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){dn[t]=new Nn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){dn[t]=new Nn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){dn[t]=new Nn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){dn[t]=new Nn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){dn[t]=new Nn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){dn[t]=new Nn(t,5,!1,t.toLowerCase(),null,!1,!1)});var kh=/[\-:]([a-z])/g;function Gh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(kh,Gh);dn[e]=new Nn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(kh,Gh);dn[e]=new Nn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(kh,Gh);dn[e]=new Nn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){dn[t]=new Nn(t,1,!1,t.toLowerCase(),null,!1,!1)});dn.xlinkHref=new Nn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){dn[t]=new Nn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Hh(t,e,n,i){var r=dn.hasOwnProperty(e)?dn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Ty(e,n,r,i)&&(n=null),i||r===null?Ey(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var cr=My.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,nl=Symbol.for("react.element"),Vs=Symbol.for("react.portal"),Ws=Symbol.for("react.fragment"),Vh=Symbol.for("react.strict_mode"),Qf=Symbol.for("react.profiler"),tv=Symbol.for("react.provider"),nv=Symbol.for("react.context"),Wh=Symbol.for("react.forward_ref"),Jf=Symbol.for("react.suspense"),jf=Symbol.for("react.suspense_list"),Xh=Symbol.for("react.memo"),_r=Symbol.for("react.lazy"),iv=Symbol.for("react.offscreen"),mm=Symbol.iterator;function Po(t){return t===null||typeof t!="object"?null:(t=mm&&t[mm]||t["@@iterator"],typeof t=="function"?t:null)}var Bt=Object.assign,Uc;function Jo(t){if(Uc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Uc=e&&e[1]||""}return`
`+Uc+t}var Fc=!1;function Oc(t,e){if(!t||Fc)return"";Fc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Fc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Jo(t):""}function Ay(t){switch(t.tag){case 5:return Jo(t.type);case 16:return Jo("Lazy");case 13:return Jo("Suspense");case 19:return Jo("SuspenseList");case 0:case 2:case 15:return t=Oc(t.type,!1),t;case 11:return t=Oc(t.type.render,!1),t;case 1:return t=Oc(t.type,!0),t;default:return""}}function ed(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ws:return"Fragment";case Vs:return"Portal";case Qf:return"Profiler";case Vh:return"StrictMode";case Jf:return"Suspense";case jf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case nv:return(t.displayName||"Context")+".Consumer";case tv:return(t._context.displayName||"Context")+".Provider";case Wh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Xh:return e=t.displayName||null,e!==null?e:ed(t.type)||"Memo";case _r:e=t._payload,t=t._init;try{return ed(t(e))}catch{}}return null}function by(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ed(e);case 8:return e===Vh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Fr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function rv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Ry(t){var e=rv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function il(t){t._valueTracker||(t._valueTracker=Ry(t))}function sv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=rv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function bu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function td(t,e){var n=e.checked;return Bt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function gm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Fr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function ov(t,e){e=e.checked,e!=null&&Hh(t,"checked",e,!1)}function nd(t,e){ov(t,e);var n=Fr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?id(t,e.type,n):e.hasOwnProperty("defaultValue")&&id(t,e.type,Fr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function vm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function id(t,e,n){(e!=="number"||bu(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var jo=Array.isArray;function no(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Fr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function rd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Me(91));return Bt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function _m(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Me(92));if(jo(n)){if(1<n.length)throw Error(Me(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Fr(n)}}function av(t,e){var n=Fr(e.value),i=Fr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function xm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function lv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function sd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?lv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var rl,uv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(rl=rl||document.createElement("div"),rl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=rl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function ya(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var la={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Cy=["Webkit","ms","Moz","O"];Object.keys(la).forEach(function(t){Cy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),la[e]=la[t]})});function cv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||la.hasOwnProperty(t)&&la[t]?(""+e).trim():e+"px"}function fv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=cv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Py=Bt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function od(t,e){if(e){if(Py[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Me(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Me(62))}}function ad(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ld=null;function qh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ud=null,io=null,ro=null;function ym(t){if(t=qa(t)){if(typeof ud!="function")throw Error(Me(280));var e=t.stateNode;e&&(e=mc(e),ud(t.stateNode,t.type,e))}}function dv(t){io?ro?ro.push(t):ro=[t]:io=t}function hv(){if(io){var t=io,e=ro;if(ro=io=null,ym(t),e)for(t=0;t<e.length;t++)ym(e[t])}}function pv(t,e){return t(e)}function mv(){}var zc=!1;function gv(t,e,n){if(zc)return t(e,n);zc=!0;try{return pv(t,e,n)}finally{zc=!1,(io!==null||ro!==null)&&(mv(),hv())}}function Ma(t,e){var n=t.stateNode;if(n===null)return null;var i=mc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Me(231,e,typeof n));return n}var cd=!1;if(or)try{var Lo={};Object.defineProperty(Lo,"passive",{get:function(){cd=!0}}),window.addEventListener("test",Lo,Lo),window.removeEventListener("test",Lo,Lo)}catch{cd=!1}function Ly(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(d){this.onError(d)}}var ua=!1,Ru=null,Cu=!1,fd=null,Dy={onError:function(t){ua=!0,Ru=t}};function Iy(t,e,n,i,r,s,o,a,l){ua=!1,Ru=null,Ly.apply(Dy,arguments)}function Ny(t,e,n,i,r,s,o,a,l){if(Iy.apply(this,arguments),ua){if(ua){var u=Ru;ua=!1,Ru=null}else throw Error(Me(198));Cu||(Cu=!0,fd=u)}}function _s(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function vv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Mm(t){if(_s(t)!==t)throw Error(Me(188))}function Uy(t){var e=t.alternate;if(!e){if(e=_s(t),e===null)throw Error(Me(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Mm(r),t;if(s===i)return Mm(r),e;s=s.sibling}throw Error(Me(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(Me(189))}}if(n.alternate!==i)throw Error(Me(190))}if(n.tag!==3)throw Error(Me(188));return n.stateNode.current===n?t:e}function _v(t){return t=Uy(t),t!==null?xv(t):null}function xv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=xv(t);if(e!==null)return e;t=t.sibling}return null}var yv=ii.unstable_scheduleCallback,Sm=ii.unstable_cancelCallback,Fy=ii.unstable_shouldYield,Oy=ii.unstable_requestPaint,Xt=ii.unstable_now,zy=ii.unstable_getCurrentPriorityLevel,Yh=ii.unstable_ImmediatePriority,Mv=ii.unstable_UserBlockingPriority,Pu=ii.unstable_NormalPriority,By=ii.unstable_LowPriority,Sv=ii.unstable_IdlePriority,fc=null,ki=null;function ky(t){if(ki&&typeof ki.onCommitFiberRoot=="function")try{ki.onCommitFiberRoot(fc,t,void 0,(t.current.flags&128)===128)}catch{}}var Pi=Math.clz32?Math.clz32:Vy,Gy=Math.log,Hy=Math.LN2;function Vy(t){return t>>>=0,t===0?32:31-(Gy(t)/Hy|0)|0}var sl=64,ol=4194304;function ea(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Lu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=ea(a):(s&=o,s!==0&&(i=ea(s)))}else o=n&~r,o!==0?i=ea(o):s!==0&&(i=ea(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Pi(e),r=1<<n,i|=t[n],e&=~r;return i}function Wy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xy(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Pi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=Wy(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function dd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Ev(){var t=sl;return sl<<=1,!(sl&4194240)&&(sl=64),t}function Bc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Wa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Pi(e),t[e]=n}function qy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Pi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function $h(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Pi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var At=0;function wv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Tv,Kh,Av,bv,Rv,hd=!1,al=[],Rr=null,Cr=null,Pr=null,Sa=new Map,Ea=new Map,Mr=[],Yy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Em(t,e){switch(t){case"focusin":case"focusout":Rr=null;break;case"dragenter":case"dragleave":Cr=null;break;case"mouseover":case"mouseout":Pr=null;break;case"pointerover":case"pointerout":Sa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ea.delete(e.pointerId)}}function Do(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=qa(e),e!==null&&Kh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function $y(t,e,n,i,r){switch(e){case"focusin":return Rr=Do(Rr,t,e,n,i,r),!0;case"dragenter":return Cr=Do(Cr,t,e,n,i,r),!0;case"mouseover":return Pr=Do(Pr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Sa.set(s,Do(Sa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ea.set(s,Do(Ea.get(s)||null,t,e,n,i,r)),!0}return!1}function Cv(t){var e=es(t.target);if(e!==null){var n=_s(e);if(n!==null){if(e=n.tag,e===13){if(e=vv(n),e!==null){t.blockedOn=e,Rv(t.priority,function(){Av(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ou(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=pd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);ld=i,n.target.dispatchEvent(i),ld=null}else return e=qa(n),e!==null&&Kh(e),t.blockedOn=n,!1;e.shift()}return!0}function wm(t,e,n){ou(t)&&n.delete(e)}function Ky(){hd=!1,Rr!==null&&ou(Rr)&&(Rr=null),Cr!==null&&ou(Cr)&&(Cr=null),Pr!==null&&ou(Pr)&&(Pr=null),Sa.forEach(wm),Ea.forEach(wm)}function Io(t,e){t.blockedOn===e&&(t.blockedOn=null,hd||(hd=!0,ii.unstable_scheduleCallback(ii.unstable_NormalPriority,Ky)))}function wa(t){function e(r){return Io(r,t)}if(0<al.length){Io(al[0],t);for(var n=1;n<al.length;n++){var i=al[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Rr!==null&&Io(Rr,t),Cr!==null&&Io(Cr,t),Pr!==null&&Io(Pr,t),Sa.forEach(e),Ea.forEach(e),n=0;n<Mr.length;n++)i=Mr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Mr.length&&(n=Mr[0],n.blockedOn===null);)Cv(n),n.blockedOn===null&&Mr.shift()}var so=cr.ReactCurrentBatchConfig,Du=!0;function Zy(t,e,n,i){var r=At,s=so.transition;so.transition=null;try{At=1,Zh(t,e,n,i)}finally{At=r,so.transition=s}}function Qy(t,e,n,i){var r=At,s=so.transition;so.transition=null;try{At=4,Zh(t,e,n,i)}finally{At=r,so.transition=s}}function Zh(t,e,n,i){if(Du){var r=pd(t,e,n,i);if(r===null)Kc(t,e,i,Iu,n),Em(t,i);else if($y(r,t,e,n,i))i.stopPropagation();else if(Em(t,i),e&4&&-1<Yy.indexOf(t)){for(;r!==null;){var s=qa(r);if(s!==null&&Tv(s),s=pd(t,e,n,i),s===null&&Kc(t,e,i,Iu,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Kc(t,e,i,null,n)}}var Iu=null;function pd(t,e,n,i){if(Iu=null,t=qh(i),t=es(t),t!==null)if(e=_s(t),e===null)t=null;else if(n=e.tag,n===13){if(t=vv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Iu=t,null}function Pv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(zy()){case Yh:return 1;case Mv:return 4;case Pu:case By:return 16;case Sv:return 536870912;default:return 16}default:return 16}}var wr=null,Qh=null,au=null;function Lv(){if(au)return au;var t,e=Qh,n=e.length,i,r="value"in wr?wr.value:wr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return au=r.slice(t,1<i?1-i:void 0)}function lu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ll(){return!0}function Tm(){return!1}function si(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ll:Tm,this.isPropagationStopped=Tm,this}return Bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ll)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ll)},persist:function(){},isPersistent:ll}),e}var wo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jh=si(wo),Xa=Bt({},wo,{view:0,detail:0}),Jy=si(Xa),kc,Gc,No,dc=Bt({},Xa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==No&&(No&&t.type==="mousemove"?(kc=t.screenX-No.screenX,Gc=t.screenY-No.screenY):Gc=kc=0,No=t),kc)},movementY:function(t){return"movementY"in t?t.movementY:Gc}}),Am=si(dc),jy=Bt({},dc,{dataTransfer:0}),eM=si(jy),tM=Bt({},Xa,{relatedTarget:0}),Hc=si(tM),nM=Bt({},wo,{animationName:0,elapsedTime:0,pseudoElement:0}),iM=si(nM),rM=Bt({},wo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),sM=si(rM),oM=Bt({},wo,{data:0}),bm=si(oM),aM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},uM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=uM[t])?!!e[t]:!1}function jh(){return cM}var fM=Bt({},Xa,{key:function(t){if(t.key){var e=aM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=lu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?lM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jh,charCode:function(t){return t.type==="keypress"?lu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?lu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),dM=si(fM),hM=Bt({},dc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Rm=si(hM),pM=Bt({},Xa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jh}),mM=si(pM),gM=Bt({},wo,{propertyName:0,elapsedTime:0,pseudoElement:0}),vM=si(gM),_M=Bt({},dc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),xM=si(_M),yM=[9,13,27,32],ep=or&&"CompositionEvent"in window,ca=null;or&&"documentMode"in document&&(ca=document.documentMode);var MM=or&&"TextEvent"in window&&!ca,Dv=or&&(!ep||ca&&8<ca&&11>=ca),Cm=" ",Pm=!1;function Iv(t,e){switch(t){case"keyup":return yM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Xs=!1;function SM(t,e){switch(t){case"compositionend":return Nv(e);case"keypress":return e.which!==32?null:(Pm=!0,Cm);case"textInput":return t=e.data,t===Cm&&Pm?null:t;default:return null}}function EM(t,e){if(Xs)return t==="compositionend"||!ep&&Iv(t,e)?(t=Lv(),au=Qh=wr=null,Xs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Dv&&e.locale!=="ko"?null:e.data;default:return null}}var wM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!wM[t.type]:e==="textarea"}function Uv(t,e,n,i){dv(i),e=Nu(e,"onChange"),0<e.length&&(n=new Jh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var fa=null,Ta=null;function TM(t){qv(t,0)}function hc(t){var e=$s(t);if(sv(e))return t}function AM(t,e){if(t==="change")return e}var Fv=!1;if(or){var Vc;if(or){var Wc="oninput"in document;if(!Wc){var Dm=document.createElement("div");Dm.setAttribute("oninput","return;"),Wc=typeof Dm.oninput=="function"}Vc=Wc}else Vc=!1;Fv=Vc&&(!document.documentMode||9<document.documentMode)}function Im(){fa&&(fa.detachEvent("onpropertychange",Ov),Ta=fa=null)}function Ov(t){if(t.propertyName==="value"&&hc(Ta)){var e=[];Uv(e,Ta,t,qh(t)),gv(TM,e)}}function bM(t,e,n){t==="focusin"?(Im(),fa=e,Ta=n,fa.attachEvent("onpropertychange",Ov)):t==="focusout"&&Im()}function RM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return hc(Ta)}function CM(t,e){if(t==="click")return hc(e)}function PM(t,e){if(t==="input"||t==="change")return hc(e)}function LM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Di=typeof Object.is=="function"?Object.is:LM;function Aa(t,e){if(Di(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Zf.call(e,r)||!Di(t[r],e[r]))return!1}return!0}function Nm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Um(t,e){var n=Nm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Nm(n)}}function zv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?zv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Bv(){for(var t=window,e=bu();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=bu(t.document)}return e}function tp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function DM(t){var e=Bv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&zv(n.ownerDocument.documentElement,n)){if(i!==null&&tp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Um(n,s);var o=Um(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var IM=or&&"documentMode"in document&&11>=document.documentMode,qs=null,md=null,da=null,gd=!1;function Fm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;gd||qs==null||qs!==bu(i)||(i=qs,"selectionStart"in i&&tp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),da&&Aa(da,i)||(da=i,i=Nu(md,"onSelect"),0<i.length&&(e=new Jh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=qs)))}function ul(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ys={animationend:ul("Animation","AnimationEnd"),animationiteration:ul("Animation","AnimationIteration"),animationstart:ul("Animation","AnimationStart"),transitionend:ul("Transition","TransitionEnd")},Xc={},kv={};or&&(kv=document.createElement("div").style,"AnimationEvent"in window||(delete Ys.animationend.animation,delete Ys.animationiteration.animation,delete Ys.animationstart.animation),"TransitionEvent"in window||delete Ys.transitionend.transition);function pc(t){if(Xc[t])return Xc[t];if(!Ys[t])return t;var e=Ys[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in kv)return Xc[t]=e[n];return t}var Gv=pc("animationend"),Hv=pc("animationiteration"),Vv=pc("animationstart"),Wv=pc("transitionend"),Xv=new Map,Om="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function kr(t,e){Xv.set(t,e),vs(e,[t])}for(var qc=0;qc<Om.length;qc++){var Yc=Om[qc],NM=Yc.toLowerCase(),UM=Yc[0].toUpperCase()+Yc.slice(1);kr(NM,"on"+UM)}kr(Gv,"onAnimationEnd");kr(Hv,"onAnimationIteration");kr(Vv,"onAnimationStart");kr("dblclick","onDoubleClick");kr("focusin","onFocus");kr("focusout","onBlur");kr(Wv,"onTransitionEnd");uo("onMouseEnter",["mouseout","mouseover"]);uo("onMouseLeave",["mouseout","mouseover"]);uo("onPointerEnter",["pointerout","pointerover"]);uo("onPointerLeave",["pointerout","pointerover"]);vs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));vs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));vs("onBeforeInput",["compositionend","keypress","textInput","paste"]);vs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));vs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));vs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ta="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),FM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ta));function zm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Ny(i,e,void 0,t),t.currentTarget=null}function qv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;zm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;zm(r,a,u),s=l}}}if(Cu)throw t=fd,Cu=!1,fd=null,t}function Pt(t,e){var n=e[Md];n===void 0&&(n=e[Md]=new Set);var i=t+"__bubble";n.has(i)||(Yv(e,t,2,!1),n.add(i))}function $c(t,e,n){var i=0;e&&(i|=4),Yv(n,t,i,e)}var cl="_reactListening"+Math.random().toString(36).slice(2);function ba(t){if(!t[cl]){t[cl]=!0,ev.forEach(function(n){n!=="selectionchange"&&(FM.has(n)||$c(n,!1,t),$c(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[cl]||(e[cl]=!0,$c("selectionchange",!1,e))}}function Yv(t,e,n,i){switch(Pv(e)){case 1:var r=Zy;break;case 4:r=Qy;break;default:r=Zh}n=r.bind(null,e,n,t),r=void 0,!cd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Kc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=es(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}gv(function(){var u=s,d=qh(n),h=[];e:{var c=Xv.get(t);if(c!==void 0){var p=Jh,_=t;switch(t){case"keypress":if(lu(n)===0)break e;case"keydown":case"keyup":p=dM;break;case"focusin":_="focus",p=Hc;break;case"focusout":_="blur",p=Hc;break;case"beforeblur":case"afterblur":p=Hc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=eM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=mM;break;case Gv:case Hv:case Vv:p=iM;break;case Wv:p=vM;break;case"scroll":p=Jy;break;case"wheel":p=xM;break;case"copy":case"cut":case"paste":p=sM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Rm}var S=(e&4)!==0,x=!S&&t==="scroll",f=S?c!==null?c+"Capture":null:c;S=[];for(var m=u,y;m!==null;){y=m;var M=y.stateNode;if(y.tag===5&&M!==null&&(y=M,f!==null&&(M=Ma(m,f),M!=null&&S.push(Ra(m,M,y)))),x)break;m=m.return}0<S.length&&(c=new p(c,_,null,n,d),h.push({event:c,listeners:S}))}}if(!(e&7)){e:{if(c=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",c&&n!==ld&&(_=n.relatedTarget||n.fromElement)&&(es(_)||_[ar]))break e;if((p||c)&&(c=d.window===d?d:(c=d.ownerDocument)?c.defaultView||c.parentWindow:window,p?(_=n.relatedTarget||n.toElement,p=u,_=_?es(_):null,_!==null&&(x=_s(_),_!==x||_.tag!==5&&_.tag!==6)&&(_=null)):(p=null,_=u),p!==_)){if(S=Am,M="onMouseLeave",f="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(S=Rm,M="onPointerLeave",f="onPointerEnter",m="pointer"),x=p==null?c:$s(p),y=_==null?c:$s(_),c=new S(M,m+"leave",p,n,d),c.target=x,c.relatedTarget=y,M=null,es(d)===u&&(S=new S(f,m+"enter",_,n,d),S.target=y,S.relatedTarget=x,M=S),x=M,p&&_)t:{for(S=p,f=_,m=0,y=S;y;y=Es(y))m++;for(y=0,M=f;M;M=Es(M))y++;for(;0<m-y;)S=Es(S),m--;for(;0<y-m;)f=Es(f),y--;for(;m--;){if(S===f||f!==null&&S===f.alternate)break t;S=Es(S),f=Es(f)}S=null}else S=null;p!==null&&Bm(h,c,p,S,!1),_!==null&&x!==null&&Bm(h,x,_,S,!0)}}e:{if(c=u?$s(u):window,p=c.nodeName&&c.nodeName.toLowerCase(),p==="select"||p==="input"&&c.type==="file")var b=AM;else if(Lm(c))if(Fv)b=PM;else{b=RM;var A=bM}else(p=c.nodeName)&&p.toLowerCase()==="input"&&(c.type==="checkbox"||c.type==="radio")&&(b=CM);if(b&&(b=b(t,u))){Uv(h,b,n,d);break e}A&&A(t,c,u),t==="focusout"&&(A=c._wrapperState)&&A.controlled&&c.type==="number"&&id(c,"number",c.value)}switch(A=u?$s(u):window,t){case"focusin":(Lm(A)||A.contentEditable==="true")&&(qs=A,md=u,da=null);break;case"focusout":da=md=qs=null;break;case"mousedown":gd=!0;break;case"contextmenu":case"mouseup":case"dragend":gd=!1,Fm(h,n,d);break;case"selectionchange":if(IM)break;case"keydown":case"keyup":Fm(h,n,d)}var v;if(ep)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Xs?Iv(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(Dv&&n.locale!=="ko"&&(Xs||E!=="onCompositionStart"?E==="onCompositionEnd"&&Xs&&(v=Lv()):(wr=d,Qh="value"in wr?wr.value:wr.textContent,Xs=!0)),A=Nu(u,E),0<A.length&&(E=new bm(E,t,null,n,d),h.push({event:E,listeners:A}),v?E.data=v:(v=Nv(n),v!==null&&(E.data=v)))),(v=MM?SM(t,n):EM(t,n))&&(u=Nu(u,"onBeforeInput"),0<u.length&&(d=new bm("onBeforeInput","beforeinput",null,n,d),h.push({event:d,listeners:u}),d.data=v))}qv(h,e)})}function Ra(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Nu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ma(t,n),s!=null&&i.unshift(Ra(t,s,r)),s=Ma(t,e),s!=null&&i.push(Ra(t,s,r))),t=t.return}return i}function Es(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Bm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Ma(n,s),l!=null&&o.unshift(Ra(n,l,a))):r||(l=Ma(n,s),l!=null&&o.push(Ra(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var OM=/\r\n?/g,zM=/\u0000|\uFFFD/g;function km(t){return(typeof t=="string"?t:""+t).replace(OM,`
`).replace(zM,"")}function fl(t,e,n){if(e=km(e),km(t)!==e&&n)throw Error(Me(425))}function Uu(){}var vd=null,_d=null;function xd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var yd=typeof setTimeout=="function"?setTimeout:void 0,BM=typeof clearTimeout=="function"?clearTimeout:void 0,Gm=typeof Promise=="function"?Promise:void 0,kM=typeof queueMicrotask=="function"?queueMicrotask:typeof Gm<"u"?function(t){return Gm.resolve(null).then(t).catch(GM)}:yd;function GM(t){setTimeout(function(){throw t})}function Zc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),wa(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);wa(e)}function Lr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Hm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var To=Math.random().toString(36).slice(2),zi="__reactFiber$"+To,Ca="__reactProps$"+To,ar="__reactContainer$"+To,Md="__reactEvents$"+To,HM="__reactListeners$"+To,VM="__reactHandles$"+To;function es(t){var e=t[zi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ar]||n[zi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Hm(t);t!==null;){if(n=t[zi])return n;t=Hm(t)}return e}t=n,n=t.parentNode}return null}function qa(t){return t=t[zi]||t[ar],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function $s(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Me(33))}function mc(t){return t[Ca]||null}var Sd=[],Ks=-1;function Gr(t){return{current:t}}function Dt(t){0>Ks||(t.current=Sd[Ks],Sd[Ks]=null,Ks--)}function Rt(t,e){Ks++,Sd[Ks]=t.current,t.current=e}var Or={},En=Gr(Or),kn=Gr(!1),ls=Or;function co(t,e){var n=t.type.contextTypes;if(!n)return Or;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Gn(t){return t=t.childContextTypes,t!=null}function Fu(){Dt(kn),Dt(En)}function Vm(t,e,n){if(En.current!==Or)throw Error(Me(168));Rt(En,e),Rt(kn,n)}function $v(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Me(108,by(t)||"Unknown",r));return Bt({},n,i)}function Ou(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Or,ls=En.current,Rt(En,t),Rt(kn,kn.current),!0}function Wm(t,e,n){var i=t.stateNode;if(!i)throw Error(Me(169));n?(t=$v(t,e,ls),i.__reactInternalMemoizedMergedChildContext=t,Dt(kn),Dt(En),Rt(En,t)):Dt(kn),Rt(kn,n)}var Ji=null,gc=!1,Qc=!1;function Kv(t){Ji===null?Ji=[t]:Ji.push(t)}function WM(t){gc=!0,Kv(t)}function Hr(){if(!Qc&&Ji!==null){Qc=!0;var t=0,e=At;try{var n=Ji;for(At=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ji=null,gc=!1}catch(r){throw Ji!==null&&(Ji=Ji.slice(t+1)),yv(Yh,Hr),r}finally{At=e,Qc=!1}}return null}var Zs=[],Qs=0,zu=null,Bu=0,fi=[],di=0,us=null,ji=1,er="";function Jr(t,e){Zs[Qs++]=Bu,Zs[Qs++]=zu,zu=t,Bu=e}function Zv(t,e,n){fi[di++]=ji,fi[di++]=er,fi[di++]=us,us=t;var i=ji;t=er;var r=32-Pi(i)-1;i&=~(1<<r),n+=1;var s=32-Pi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,ji=1<<32-Pi(e)+r|n<<r|i,er=s+t}else ji=1<<s|n<<r|i,er=t}function np(t){t.return!==null&&(Jr(t,1),Zv(t,1,0))}function ip(t){for(;t===zu;)zu=Zs[--Qs],Zs[Qs]=null,Bu=Zs[--Qs],Zs[Qs]=null;for(;t===us;)us=fi[--di],fi[di]=null,er=fi[--di],fi[di]=null,ji=fi[--di],fi[di]=null}var ni=null,ti=null,It=!1,bi=null;function Qv(t,e){var n=mi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Xm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ni=t,ti=Lr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ni=t,ti=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=us!==null?{id:ji,overflow:er}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=mi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ni=t,ti=null,!0):!1;default:return!1}}function Ed(t){return(t.mode&1)!==0&&(t.flags&128)===0}function wd(t){if(It){var e=ti;if(e){var n=e;if(!Xm(t,e)){if(Ed(t))throw Error(Me(418));e=Lr(n.nextSibling);var i=ni;e&&Xm(t,e)?Qv(i,n):(t.flags=t.flags&-4097|2,It=!1,ni=t)}}else{if(Ed(t))throw Error(Me(418));t.flags=t.flags&-4097|2,It=!1,ni=t}}}function qm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ni=t}function dl(t){if(t!==ni)return!1;if(!It)return qm(t),It=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!xd(t.type,t.memoizedProps)),e&&(e=ti)){if(Ed(t))throw Jv(),Error(Me(418));for(;e;)Qv(t,e),e=Lr(e.nextSibling)}if(qm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Me(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ti=Lr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ti=null}}else ti=ni?Lr(t.stateNode.nextSibling):null;return!0}function Jv(){for(var t=ti;t;)t=Lr(t.nextSibling)}function fo(){ti=ni=null,It=!1}function rp(t){bi===null?bi=[t]:bi.push(t)}var XM=cr.ReactCurrentBatchConfig;function Uo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Me(309));var i=n.stateNode}if(!i)throw Error(Me(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(Me(284));if(!n._owner)throw Error(Me(290,t))}return t}function hl(t,e){throw t=Object.prototype.toString.call(e),Error(Me(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Ym(t){var e=t._init;return e(t._payload)}function jv(t){function e(f,m){if(t){var y=f.deletions;y===null?(f.deletions=[m],f.flags|=16):y.push(m)}}function n(f,m){if(!t)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=Ur(f,m),f.index=0,f.sibling=null,f}function s(f,m,y){return f.index=y,t?(y=f.alternate,y!==null?(y=y.index,y<m?(f.flags|=2,m):y):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function a(f,m,y,M){return m===null||m.tag!==6?(m=sf(y,f.mode,M),m.return=f,m):(m=r(m,y),m.return=f,m)}function l(f,m,y,M){var b=y.type;return b===Ws?d(f,m,y.props.children,M,y.key):m!==null&&(m.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===_r&&Ym(b)===m.type)?(M=r(m,y.props),M.ref=Uo(f,m,y),M.return=f,M):(M=mu(y.type,y.key,y.props,null,f.mode,M),M.ref=Uo(f,m,y),M.return=f,M)}function u(f,m,y,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=of(y,f.mode,M),m.return=f,m):(m=r(m,y.children||[]),m.return=f,m)}function d(f,m,y,M,b){return m===null||m.tag!==7?(m=rs(y,f.mode,M,b),m.return=f,m):(m=r(m,y),m.return=f,m)}function h(f,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=sf(""+m,f.mode,y),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case nl:return y=mu(m.type,m.key,m.props,null,f.mode,y),y.ref=Uo(f,null,m),y.return=f,y;case Vs:return m=of(m,f.mode,y),m.return=f,m;case _r:var M=m._init;return h(f,M(m._payload),y)}if(jo(m)||Po(m))return m=rs(m,f.mode,y,null),m.return=f,m;hl(f,m)}return null}function c(f,m,y,M){var b=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return b!==null?null:a(f,m,""+y,M);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case nl:return y.key===b?l(f,m,y,M):null;case Vs:return y.key===b?u(f,m,y,M):null;case _r:return b=y._init,c(f,m,b(y._payload),M)}if(jo(y)||Po(y))return b!==null?null:d(f,m,y,M,null);hl(f,y)}return null}function p(f,m,y,M,b){if(typeof M=="string"&&M!==""||typeof M=="number")return f=f.get(y)||null,a(m,f,""+M,b);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case nl:return f=f.get(M.key===null?y:M.key)||null,l(m,f,M,b);case Vs:return f=f.get(M.key===null?y:M.key)||null,u(m,f,M,b);case _r:var A=M._init;return p(f,m,y,A(M._payload),b)}if(jo(M)||Po(M))return f=f.get(y)||null,d(m,f,M,b,null);hl(m,M)}return null}function _(f,m,y,M){for(var b=null,A=null,v=m,E=m=0,I=null;v!==null&&E<y.length;E++){v.index>E?(I=v,v=null):I=v.sibling;var L=c(f,v,y[E],M);if(L===null){v===null&&(v=I);break}t&&v&&L.alternate===null&&e(f,v),m=s(L,m,E),A===null?b=L:A.sibling=L,A=L,v=I}if(E===y.length)return n(f,v),It&&Jr(f,E),b;if(v===null){for(;E<y.length;E++)v=h(f,y[E],M),v!==null&&(m=s(v,m,E),A===null?b=v:A.sibling=v,A=v);return It&&Jr(f,E),b}for(v=i(f,v);E<y.length;E++)I=p(v,f,E,y[E],M),I!==null&&(t&&I.alternate!==null&&v.delete(I.key===null?E:I.key),m=s(I,m,E),A===null?b=I:A.sibling=I,A=I);return t&&v.forEach(function(R){return e(f,R)}),It&&Jr(f,E),b}function S(f,m,y,M){var b=Po(y);if(typeof b!="function")throw Error(Me(150));if(y=b.call(y),y==null)throw Error(Me(151));for(var A=b=null,v=m,E=m=0,I=null,L=y.next();v!==null&&!L.done;E++,L=y.next()){v.index>E?(I=v,v=null):I=v.sibling;var R=c(f,v,L.value,M);if(R===null){v===null&&(v=I);break}t&&v&&R.alternate===null&&e(f,v),m=s(R,m,E),A===null?b=R:A.sibling=R,A=R,v=I}if(L.done)return n(f,v),It&&Jr(f,E),b;if(v===null){for(;!L.done;E++,L=y.next())L=h(f,L.value,M),L!==null&&(m=s(L,m,E),A===null?b=L:A.sibling=L,A=L);return It&&Jr(f,E),b}for(v=i(f,v);!L.done;E++,L=y.next())L=p(v,f,E,L.value,M),L!==null&&(t&&L.alternate!==null&&v.delete(L.key===null?E:L.key),m=s(L,m,E),A===null?b=L:A.sibling=L,A=L);return t&&v.forEach(function(W){return e(f,W)}),It&&Jr(f,E),b}function x(f,m,y,M){if(typeof y=="object"&&y!==null&&y.type===Ws&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case nl:e:{for(var b=y.key,A=m;A!==null;){if(A.key===b){if(b=y.type,b===Ws){if(A.tag===7){n(f,A.sibling),m=r(A,y.props.children),m.return=f,f=m;break e}}else if(A.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===_r&&Ym(b)===A.type){n(f,A.sibling),m=r(A,y.props),m.ref=Uo(f,A,y),m.return=f,f=m;break e}n(f,A);break}else e(f,A);A=A.sibling}y.type===Ws?(m=rs(y.props.children,f.mode,M,y.key),m.return=f,f=m):(M=mu(y.type,y.key,y.props,null,f.mode,M),M.ref=Uo(f,m,y),M.return=f,f=M)}return o(f);case Vs:e:{for(A=y.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){n(f,m.sibling),m=r(m,y.children||[]),m.return=f,f=m;break e}else{n(f,m);break}else e(f,m);m=m.sibling}m=of(y,f.mode,M),m.return=f,f=m}return o(f);case _r:return A=y._init,x(f,m,A(y._payload),M)}if(jo(y))return _(f,m,y,M);if(Po(y))return S(f,m,y,M);hl(f,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(n(f,m.sibling),m=r(m,y),m.return=f,f=m):(n(f,m),m=sf(y,f.mode,M),m.return=f,f=m),o(f)):n(f,m)}return x}var ho=jv(!0),e_=jv(!1),ku=Gr(null),Gu=null,Js=null,sp=null;function op(){sp=Js=Gu=null}function ap(t){var e=ku.current;Dt(ku),t._currentValue=e}function Td(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function oo(t,e){Gu=t,sp=Js=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Fn=!0),t.firstContext=null)}function vi(t){var e=t._currentValue;if(sp!==t)if(t={context:t,memoizedValue:e,next:null},Js===null){if(Gu===null)throw Error(Me(308));Js=t,Gu.dependencies={lanes:0,firstContext:t}}else Js=Js.next=t;return e}var ts=null;function lp(t){ts===null?ts=[t]:ts.push(t)}function t_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,lp(e)):(n.next=r.next,r.next=n),e.interleaved=n,lr(t,i)}function lr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var xr=!1;function up(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function n_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function nr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Dr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,mt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,lr(t,n)}return r=i.interleaved,r===null?(e.next=e,lp(i)):(e.next=r.next,r.next=e),i.interleaved=e,lr(t,n)}function uu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,$h(t,n)}}function $m(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Hu(t,e,n,i){var r=t.updateQueue;xr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var d=t.alternate;d!==null&&(d=d.updateQueue,a=d.lastBaseUpdate,a!==o&&(a===null?d.firstBaseUpdate=u:a.next=u,d.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,d=u=l=null,a=s;do{var c=a.lane,p=a.eventTime;if((i&c)===c){d!==null&&(d=d.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,S=a;switch(c=e,p=n,S.tag){case 1:if(_=S.payload,typeof _=="function"){h=_.call(p,h,c);break e}h=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=S.payload,c=typeof _=="function"?_.call(p,h,c):_,c==null)break e;h=Bt({},h,c);break e;case 2:xr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,c=r.effects,c===null?r.effects=[a]:c.push(a))}else p={eventTime:p,lane:c,tag:a.tag,payload:a.payload,callback:a.callback,next:null},d===null?(u=d=p,l=h):d=d.next=p,o|=c;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;c=a,a=c.next,c.next=null,r.lastBaseUpdate=c,r.shared.pending=null}}while(!0);if(d===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);fs|=o,t.lanes=o,t.memoizedState=h}}function Km(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Me(191,r));r.call(i)}}}var Ya={},Gi=Gr(Ya),Pa=Gr(Ya),La=Gr(Ya);function ns(t){if(t===Ya)throw Error(Me(174));return t}function cp(t,e){switch(Rt(La,e),Rt(Pa,t),Rt(Gi,Ya),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:sd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=sd(e,t)}Dt(Gi),Rt(Gi,e)}function po(){Dt(Gi),Dt(Pa),Dt(La)}function i_(t){ns(La.current);var e=ns(Gi.current),n=sd(e,t.type);e!==n&&(Rt(Pa,t),Rt(Gi,n))}function fp(t){Pa.current===t&&(Dt(Gi),Dt(Pa))}var Ft=Gr(0);function Vu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Jc=[];function dp(){for(var t=0;t<Jc.length;t++)Jc[t]._workInProgressVersionPrimary=null;Jc.length=0}var cu=cr.ReactCurrentDispatcher,jc=cr.ReactCurrentBatchConfig,cs=0,zt=null,Jt=null,sn=null,Wu=!1,ha=!1,Da=0,qM=0;function mn(){throw Error(Me(321))}function hp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Di(t[n],e[n]))return!1;return!0}function pp(t,e,n,i,r,s){if(cs=s,zt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,cu.current=t===null||t.memoizedState===null?ZM:QM,t=n(i,r),ha){s=0;do{if(ha=!1,Da=0,25<=s)throw Error(Me(301));s+=1,sn=Jt=null,e.updateQueue=null,cu.current=JM,t=n(i,r)}while(ha)}if(cu.current=Xu,e=Jt!==null&&Jt.next!==null,cs=0,sn=Jt=zt=null,Wu=!1,e)throw Error(Me(300));return t}function mp(){var t=Da!==0;return Da=0,t}function Fi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?zt.memoizedState=sn=t:sn=sn.next=t,sn}function _i(){if(Jt===null){var t=zt.alternate;t=t!==null?t.memoizedState:null}else t=Jt.next;var e=sn===null?zt.memoizedState:sn.next;if(e!==null)sn=e,Jt=t;else{if(t===null)throw Error(Me(310));Jt=t,t={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},sn===null?zt.memoizedState=sn=t:sn=sn.next=t}return sn}function Ia(t,e){return typeof e=="function"?e(t):e}function ef(t){var e=_i(),n=e.queue;if(n===null)throw Error(Me(311));n.lastRenderedReducer=t;var i=Jt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var d=u.lane;if((cs&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var h={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,zt.lanes|=d,fs|=d}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Di(i,e.memoizedState)||(Fn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,zt.lanes|=s,fs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function tf(t){var e=_i(),n=e.queue;if(n===null)throw Error(Me(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Di(s,e.memoizedState)||(Fn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function r_(){}function s_(t,e){var n=zt,i=_i(),r=e(),s=!Di(i.memoizedState,r);if(s&&(i.memoizedState=r,Fn=!0),i=i.queue,gp(l_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||sn!==null&&sn.memoizedState.tag&1){if(n.flags|=2048,Na(9,a_.bind(null,n,i,r,e),void 0,null),on===null)throw Error(Me(349));cs&30||o_(n,e,r)}return r}function o_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=zt.updateQueue,e===null?(e={lastEffect:null,stores:null},zt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function a_(t,e,n,i){e.value=n,e.getSnapshot=i,u_(e)&&c_(t)}function l_(t,e,n){return n(function(){u_(e)&&c_(t)})}function u_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Di(t,n)}catch{return!0}}function c_(t){var e=lr(t,1);e!==null&&Li(e,t,1,-1)}function Zm(t){var e=Fi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ia,lastRenderedState:t},e.queue=t,t=t.dispatch=KM.bind(null,zt,t),[e.memoizedState,t]}function Na(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=zt.updateQueue,e===null?(e={lastEffect:null,stores:null},zt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function f_(){return _i().memoizedState}function fu(t,e,n,i){var r=Fi();zt.flags|=t,r.memoizedState=Na(1|e,n,void 0,i===void 0?null:i)}function vc(t,e,n,i){var r=_i();i=i===void 0?null:i;var s=void 0;if(Jt!==null){var o=Jt.memoizedState;if(s=o.destroy,i!==null&&hp(i,o.deps)){r.memoizedState=Na(e,n,s,i);return}}zt.flags|=t,r.memoizedState=Na(1|e,n,s,i)}function Qm(t,e){return fu(8390656,8,t,e)}function gp(t,e){return vc(2048,8,t,e)}function d_(t,e){return vc(4,2,t,e)}function h_(t,e){return vc(4,4,t,e)}function p_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function m_(t,e,n){return n=n!=null?n.concat([t]):null,vc(4,4,p_.bind(null,e,t),n)}function vp(){}function g_(t,e){var n=_i();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&hp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function v_(t,e){var n=_i();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&hp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function __(t,e,n){return cs&21?(Di(n,e)||(n=Ev(),zt.lanes|=n,fs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Fn=!0),t.memoizedState=n)}function YM(t,e){var n=At;At=n!==0&&4>n?n:4,t(!0);var i=jc.transition;jc.transition={};try{t(!1),e()}finally{At=n,jc.transition=i}}function x_(){return _i().memoizedState}function $M(t,e,n){var i=Nr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},y_(t))M_(e,n);else if(n=t_(t,e,n,i),n!==null){var r=Cn();Li(n,t,i,r),S_(n,e,i)}}function KM(t,e,n){var i=Nr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(y_(t))M_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Di(a,o)){var l=e.interleaved;l===null?(r.next=r,lp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=t_(t,e,r,i),n!==null&&(r=Cn(),Li(n,t,i,r),S_(n,e,i))}}function y_(t){var e=t.alternate;return t===zt||e!==null&&e===zt}function M_(t,e){ha=Wu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function S_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,$h(t,n)}}var Xu={readContext:vi,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},ZM={readContext:vi,useCallback:function(t,e){return Fi().memoizedState=[t,e===void 0?null:e],t},useContext:vi,useEffect:Qm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,fu(4194308,4,p_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return fu(4194308,4,t,e)},useInsertionEffect:function(t,e){return fu(4,2,t,e)},useMemo:function(t,e){var n=Fi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Fi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=$M.bind(null,zt,t),[i.memoizedState,t]},useRef:function(t){var e=Fi();return t={current:t},e.memoizedState=t},useState:Zm,useDebugValue:vp,useDeferredValue:function(t){return Fi().memoizedState=t},useTransition:function(){var t=Zm(!1),e=t[0];return t=YM.bind(null,t[1]),Fi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=zt,r=Fi();if(It){if(n===void 0)throw Error(Me(407));n=n()}else{if(n=e(),on===null)throw Error(Me(349));cs&30||o_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Qm(l_.bind(null,i,s,t),[t]),i.flags|=2048,Na(9,a_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Fi(),e=on.identifierPrefix;if(It){var n=er,i=ji;n=(i&~(1<<32-Pi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Da++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=qM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},QM={readContext:vi,useCallback:g_,useContext:vi,useEffect:gp,useImperativeHandle:m_,useInsertionEffect:d_,useLayoutEffect:h_,useMemo:v_,useReducer:ef,useRef:f_,useState:function(){return ef(Ia)},useDebugValue:vp,useDeferredValue:function(t){var e=_i();return __(e,Jt.memoizedState,t)},useTransition:function(){var t=ef(Ia)[0],e=_i().memoizedState;return[t,e]},useMutableSource:r_,useSyncExternalStore:s_,useId:x_,unstable_isNewReconciler:!1},JM={readContext:vi,useCallback:g_,useContext:vi,useEffect:gp,useImperativeHandle:m_,useInsertionEffect:d_,useLayoutEffect:h_,useMemo:v_,useReducer:tf,useRef:f_,useState:function(){return tf(Ia)},useDebugValue:vp,useDeferredValue:function(t){var e=_i();return Jt===null?e.memoizedState=t:__(e,Jt.memoizedState,t)},useTransition:function(){var t=tf(Ia)[0],e=_i().memoizedState;return[t,e]},useMutableSource:r_,useSyncExternalStore:s_,useId:x_,unstable_isNewReconciler:!1};function Ti(t,e){if(t&&t.defaultProps){e=Bt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Ad(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Bt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var _c={isMounted:function(t){return(t=t._reactInternals)?_s(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=Nr(t),s=nr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Dr(t,s,r),e!==null&&(Li(e,t,r,i),uu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=Nr(t),s=nr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Dr(t,s,r),e!==null&&(Li(e,t,r,i),uu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Cn(),i=Nr(t),r=nr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Dr(t,r,i),e!==null&&(Li(e,t,i,n),uu(e,t,i))}};function Jm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Aa(n,i)||!Aa(r,s):!0}function E_(t,e,n){var i=!1,r=Or,s=e.contextType;return typeof s=="object"&&s!==null?s=vi(s):(r=Gn(e)?ls:En.current,i=e.contextTypes,s=(i=i!=null)?co(t,r):Or),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=_c,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function jm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&_c.enqueueReplaceState(e,e.state,null)}function bd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},up(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=vi(s):(s=Gn(e)?ls:En.current,r.context=co(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Ad(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&_c.enqueueReplaceState(r,r.state,null),Hu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function mo(t,e){try{var n="",i=e;do n+=Ay(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function nf(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Rd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var jM=typeof WeakMap=="function"?WeakMap:Map;function w_(t,e,n){n=nr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Yu||(Yu=!0,zd=i),Rd(t,e)},n}function T_(t,e,n){n=nr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Rd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Rd(t,e),typeof i!="function"&&(Ir===null?Ir=new Set([this]):Ir.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function e0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new jM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=hS.bind(null,t,e,n),e.then(t,t))}function t0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function n0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=nr(-1,1),e.tag=2,Dr(n,e,1))),n.lanes|=1),t)}var eS=cr.ReactCurrentOwner,Fn=!1;function Rn(t,e,n,i){e.child=t===null?e_(e,null,n,i):ho(e,t.child,n,i)}function i0(t,e,n,i,r){n=n.render;var s=e.ref;return oo(e,r),i=pp(t,e,n,i,s,r),n=mp(),t!==null&&!Fn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ur(t,e,r)):(It&&n&&np(e),e.flags|=1,Rn(t,e,i,r),e.child)}function r0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Tp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,A_(t,e,s,i,r)):(t=mu(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Aa,n(o,i)&&t.ref===e.ref)return ur(t,e,r)}return e.flags|=1,t=Ur(s,i),t.ref=e.ref,t.return=e,e.child=t}function A_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Aa(s,i)&&t.ref===e.ref)if(Fn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Fn=!0);else return e.lanes=t.lanes,ur(t,e,r)}return Cd(t,e,n,i,r)}function b_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Rt(eo,Zn),Zn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Rt(eo,Zn),Zn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Rt(eo,Zn),Zn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Rt(eo,Zn),Zn|=i;return Rn(t,e,r,n),e.child}function R_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Cd(t,e,n,i,r){var s=Gn(n)?ls:En.current;return s=co(e,s),oo(e,r),n=pp(t,e,n,i,s,r),i=mp(),t!==null&&!Fn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ur(t,e,r)):(It&&i&&np(e),e.flags|=1,Rn(t,e,n,r),e.child)}function s0(t,e,n,i,r){if(Gn(n)){var s=!0;Ou(e)}else s=!1;if(oo(e,r),e.stateNode===null)du(t,e),E_(e,n,i),bd(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=vi(u):(u=Gn(n)?ls:En.current,u=co(e,u));var d=n.getDerivedStateFromProps,h=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&jm(e,o,i,u),xr=!1;var c=e.memoizedState;o.state=c,Hu(e,i,o,r),l=e.memoizedState,a!==i||c!==l||kn.current||xr?(typeof d=="function"&&(Ad(e,n,d,i),l=e.memoizedState),(a=xr||Jm(e,n,a,i,c,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,n_(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ti(e.type,a),o.props=u,h=e.pendingProps,c=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=vi(l):(l=Gn(n)?ls:En.current,l=co(e,l));var p=n.getDerivedStateFromProps;(d=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||c!==l)&&jm(e,o,i,l),xr=!1,c=e.memoizedState,o.state=c,Hu(e,i,o,r);var _=e.memoizedState;a!==h||c!==_||kn.current||xr?(typeof p=="function"&&(Ad(e,n,p,i),_=e.memoizedState),(u=xr||Jm(e,n,u,i,c,_,l)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),i=!1)}return Pd(t,e,n,i,s,r)}function Pd(t,e,n,i,r,s){R_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Wm(e,n,!1),ur(t,e,s);i=e.stateNode,eS.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=ho(e,t.child,null,s),e.child=ho(e,null,a,s)):Rn(t,e,a,s),e.memoizedState=i.state,r&&Wm(e,n,!0),e.child}function C_(t){var e=t.stateNode;e.pendingContext?Vm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Vm(t,e.context,!1),cp(t,e.containerInfo)}function o0(t,e,n,i,r){return fo(),rp(r),e.flags|=256,Rn(t,e,n,i),e.child}var Ld={dehydrated:null,treeContext:null,retryLane:0};function Dd(t){return{baseLanes:t,cachePool:null,transitions:null}}function P_(t,e,n){var i=e.pendingProps,r=Ft.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Rt(Ft,r&1),t===null)return wd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Mc(o,i,0,null),t=rs(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Dd(n),e.memoizedState=Ld,t):_p(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return tS(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Ur(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Ur(a,s):(s=rs(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Dd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Ld,i}return s=t.child,t=s.sibling,i=Ur(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function _p(t,e){return e=Mc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function pl(t,e,n,i){return i!==null&&rp(i),ho(e,t.child,null,n),t=_p(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function tS(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=nf(Error(Me(422))),pl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Mc({mode:"visible",children:i.children},r,0,null),s=rs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ho(e,t.child,null,o),e.child.memoizedState=Dd(o),e.memoizedState=Ld,s);if(!(e.mode&1))return pl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Me(419)),i=nf(s,i,void 0),pl(t,e,o,i)}if(a=(o&t.childLanes)!==0,Fn||a){if(i=on,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,lr(t,r),Li(i,t,r,-1))}return wp(),i=nf(Error(Me(421))),pl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=pS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ti=Lr(r.nextSibling),ni=e,It=!0,bi=null,t!==null&&(fi[di++]=ji,fi[di++]=er,fi[di++]=us,ji=t.id,er=t.overflow,us=e),e=_p(e,i.children),e.flags|=4096,e)}function a0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Td(t.return,e,n)}function rf(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function L_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Rn(t,e,i.children,n),i=Ft.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&a0(t,n,e);else if(t.tag===19)a0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Rt(Ft,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Vu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),rf(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Vu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}rf(e,!0,n,null,s);break;case"together":rf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function du(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ur(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),fs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Me(153));if(e.child!==null){for(t=e.child,n=Ur(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ur(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function nS(t,e,n){switch(e.tag){case 3:C_(e),fo();break;case 5:i_(e);break;case 1:Gn(e.type)&&Ou(e);break;case 4:cp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Rt(ku,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Rt(Ft,Ft.current&1),e.flags|=128,null):n&e.child.childLanes?P_(t,e,n):(Rt(Ft,Ft.current&1),t=ur(t,e,n),t!==null?t.sibling:null);Rt(Ft,Ft.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return L_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Rt(Ft,Ft.current),i)break;return null;case 22:case 23:return e.lanes=0,b_(t,e,n)}return ur(t,e,n)}var D_,Id,I_,N_;D_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Id=function(){};I_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,ns(Gi.current);var s=null;switch(n){case"input":r=td(t,r),i=td(t,i),s=[];break;case"select":r=Bt({},r,{value:void 0}),i=Bt({},i,{value:void 0}),s=[];break;case"textarea":r=rd(t,r),i=rd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Uu)}od(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(xa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(xa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Pt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};N_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Fo(t,e){if(!It)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function gn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function iS(t,e,n){var i=e.pendingProps;switch(ip(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(e),null;case 1:return Gn(e.type)&&Fu(),gn(e),null;case 3:return i=e.stateNode,po(),Dt(kn),Dt(En),dp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(dl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,bi!==null&&(Gd(bi),bi=null))),Id(t,e),gn(e),null;case 5:fp(e);var r=ns(La.current);if(n=e.type,t!==null&&e.stateNode!=null)I_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Me(166));return gn(e),null}if(t=ns(Gi.current),dl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[zi]=e,i[Ca]=s,t=(e.mode&1)!==0,n){case"dialog":Pt("cancel",i),Pt("close",i);break;case"iframe":case"object":case"embed":Pt("load",i);break;case"video":case"audio":for(r=0;r<ta.length;r++)Pt(ta[r],i);break;case"source":Pt("error",i);break;case"img":case"image":case"link":Pt("error",i),Pt("load",i);break;case"details":Pt("toggle",i);break;case"input":gm(i,s),Pt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Pt("invalid",i);break;case"textarea":_m(i,s),Pt("invalid",i)}od(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&fl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&fl(i.textContent,a,t),r=["children",""+a]):xa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Pt("scroll",i)}switch(n){case"input":il(i),vm(i,s,!0);break;case"textarea":il(i),xm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Uu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=lv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[zi]=e,t[Ca]=i,D_(t,e,!1,!1),e.stateNode=t;e:{switch(o=ad(n,i),n){case"dialog":Pt("cancel",t),Pt("close",t),r=i;break;case"iframe":case"object":case"embed":Pt("load",t),r=i;break;case"video":case"audio":for(r=0;r<ta.length;r++)Pt(ta[r],t);r=i;break;case"source":Pt("error",t),r=i;break;case"img":case"image":case"link":Pt("error",t),Pt("load",t),r=i;break;case"details":Pt("toggle",t),r=i;break;case"input":gm(t,i),r=td(t,i),Pt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Bt({},i,{value:void 0}),Pt("invalid",t);break;case"textarea":_m(t,i),r=rd(t,i),Pt("invalid",t);break;default:r=i}od(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?fv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&uv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&ya(t,l):typeof l=="number"&&ya(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(xa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Pt("scroll",t):l!=null&&Hh(t,s,l,o))}switch(n){case"input":il(t),vm(t,i,!1);break;case"textarea":il(t),xm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Fr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?no(t,!!i.multiple,s,!1):i.defaultValue!=null&&no(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Uu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return gn(e),null;case 6:if(t&&e.stateNode!=null)N_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Me(166));if(n=ns(La.current),ns(Gi.current),dl(e)){if(i=e.stateNode,n=e.memoizedProps,i[zi]=e,(s=i.nodeValue!==n)&&(t=ni,t!==null))switch(t.tag){case 3:fl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&fl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[zi]=e,e.stateNode=i}return gn(e),null;case 13:if(Dt(Ft),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(It&&ti!==null&&e.mode&1&&!(e.flags&128))Jv(),fo(),e.flags|=98560,s=!1;else if(s=dl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Me(317));s[zi]=e}else fo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;gn(e),s=!1}else bi!==null&&(Gd(bi),bi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ft.current&1?jt===0&&(jt=3):wp())),e.updateQueue!==null&&(e.flags|=4),gn(e),null);case 4:return po(),Id(t,e),t===null&&ba(e.stateNode.containerInfo),gn(e),null;case 10:return ap(e.type._context),gn(e),null;case 17:return Gn(e.type)&&Fu(),gn(e),null;case 19:if(Dt(Ft),s=e.memoizedState,s===null)return gn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Fo(s,!1);else{if(jt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Vu(t),o!==null){for(e.flags|=128,Fo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Rt(Ft,Ft.current&1|2),e.child}t=t.sibling}s.tail!==null&&Xt()>go&&(e.flags|=128,i=!0,Fo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Vu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Fo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!It)return gn(e),null}else 2*Xt()-s.renderingStartTime>go&&n!==1073741824&&(e.flags|=128,i=!0,Fo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Xt(),e.sibling=null,n=Ft.current,Rt(Ft,i?n&1|2:n&1),e):(gn(e),null);case 22:case 23:return Ep(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Zn&1073741824&&(gn(e),e.subtreeFlags&6&&(e.flags|=8192)):gn(e),null;case 24:return null;case 25:return null}throw Error(Me(156,e.tag))}function rS(t,e){switch(ip(e),e.tag){case 1:return Gn(e.type)&&Fu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return po(),Dt(kn),Dt(En),dp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return fp(e),null;case 13:if(Dt(Ft),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));fo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Dt(Ft),null;case 4:return po(),null;case 10:return ap(e.type._context),null;case 22:case 23:return Ep(),null;case 24:return null;default:return null}}var ml=!1,yn=!1,sS=typeof WeakSet=="function"?WeakSet:Set,Ne=null;function js(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Ht(t,e,i)}else n.current=null}function Nd(t,e,n){try{n()}catch(i){Ht(t,e,i)}}var l0=!1;function oS(t,e){if(vd=Du,t=Bv(),tp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,d=0,h=t,c=null;t:for(;;){for(var p;h!==n||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)c=h,h=p;for(;;){if(h===t)break t;if(c===n&&++u===r&&(a=o),c===s&&++d===i&&(l=o),(p=h.nextSibling)!==null)break;h=c,c=h.parentNode}h=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(_d={focusedElem:t,selectionRange:n},Du=!1,Ne=e;Ne!==null;)if(e=Ne,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ne=t;else for(;Ne!==null;){e=Ne;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var S=_.memoizedProps,x=_.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?S:Ti(e.type,S),x);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Me(163))}}catch(M){Ht(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Ne=t;break}Ne=e.return}return _=l0,l0=!1,_}function pa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Nd(e,n,s)}r=r.next}while(r!==i)}}function xc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Ud(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function U_(t){var e=t.alternate;e!==null&&(t.alternate=null,U_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[zi],delete e[Ca],delete e[Md],delete e[HM],delete e[VM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function F_(t){return t.tag===5||t.tag===3||t.tag===4}function u0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||F_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Fd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Uu));else if(i!==4&&(t=t.child,t!==null))for(Fd(t,e,n),t=t.sibling;t!==null;)Fd(t,e,n),t=t.sibling}function Od(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Od(t,e,n),t=t.sibling;t!==null;)Od(t,e,n),t=t.sibling}var un=null,Ai=!1;function fr(t,e,n){for(n=n.child;n!==null;)O_(t,e,n),n=n.sibling}function O_(t,e,n){if(ki&&typeof ki.onCommitFiberUnmount=="function")try{ki.onCommitFiberUnmount(fc,n)}catch{}switch(n.tag){case 5:yn||js(n,e);case 6:var i=un,r=Ai;un=null,fr(t,e,n),un=i,Ai=r,un!==null&&(Ai?(t=un,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):un.removeChild(n.stateNode));break;case 18:un!==null&&(Ai?(t=un,n=n.stateNode,t.nodeType===8?Zc(t.parentNode,n):t.nodeType===1&&Zc(t,n),wa(t)):Zc(un,n.stateNode));break;case 4:i=un,r=Ai,un=n.stateNode.containerInfo,Ai=!0,fr(t,e,n),un=i,Ai=r;break;case 0:case 11:case 14:case 15:if(!yn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Nd(n,e,o),r=r.next}while(r!==i)}fr(t,e,n);break;case 1:if(!yn&&(js(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Ht(n,e,a)}fr(t,e,n);break;case 21:fr(t,e,n);break;case 22:n.mode&1?(yn=(i=yn)||n.memoizedState!==null,fr(t,e,n),yn=i):fr(t,e,n);break;default:fr(t,e,n)}}function c0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new sS),e.forEach(function(i){var r=mS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Mi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:un=a.stateNode,Ai=!1;break e;case 3:un=a.stateNode.containerInfo,Ai=!0;break e;case 4:un=a.stateNode.containerInfo,Ai=!0;break e}a=a.return}if(un===null)throw Error(Me(160));O_(s,o,r),un=null,Ai=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ht(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)z_(e,t),e=e.sibling}function z_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Mi(e,t),Ii(t),i&4){try{pa(3,t,t.return),xc(3,t)}catch(S){Ht(t,t.return,S)}try{pa(5,t,t.return)}catch(S){Ht(t,t.return,S)}}break;case 1:Mi(e,t),Ii(t),i&512&&n!==null&&js(n,n.return);break;case 5:if(Mi(e,t),Ii(t),i&512&&n!==null&&js(n,n.return),t.flags&32){var r=t.stateNode;try{ya(r,"")}catch(S){Ht(t,t.return,S)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&ov(r,s),ad(a,o);var u=ad(a,s);for(o=0;o<l.length;o+=2){var d=l[o],h=l[o+1];d==="style"?fv(r,h):d==="dangerouslySetInnerHTML"?uv(r,h):d==="children"?ya(r,h):Hh(r,d,h,u)}switch(a){case"input":nd(r,s);break;case"textarea":av(r,s);break;case"select":var c=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?no(r,!!s.multiple,p,!1):c!==!!s.multiple&&(s.defaultValue!=null?no(r,!!s.multiple,s.defaultValue,!0):no(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ca]=s}catch(S){Ht(t,t.return,S)}}break;case 6:if(Mi(e,t),Ii(t),i&4){if(t.stateNode===null)throw Error(Me(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(S){Ht(t,t.return,S)}}break;case 3:if(Mi(e,t),Ii(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{wa(e.containerInfo)}catch(S){Ht(t,t.return,S)}break;case 4:Mi(e,t),Ii(t);break;case 13:Mi(e,t),Ii(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Mp=Xt())),i&4&&c0(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?(yn=(u=yn)||d,Mi(e,t),yn=u):Mi(e,t),Ii(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!d&&t.mode&1)for(Ne=t,d=t.child;d!==null;){for(h=Ne=d;Ne!==null;){switch(c=Ne,p=c.child,c.tag){case 0:case 11:case 14:case 15:pa(4,c,c.return);break;case 1:js(c,c.return);var _=c.stateNode;if(typeof _.componentWillUnmount=="function"){i=c,n=c.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(S){Ht(i,n,S)}}break;case 5:js(c,c.return);break;case 22:if(c.memoizedState!==null){d0(h);continue}}p!==null?(p.return=c,Ne=p):d0(h)}d=d.sibling}e:for(d=null,h=t;;){if(h.tag===5){if(d===null){d=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=cv("display",o))}catch(S){Ht(t,t.return,S)}}}else if(h.tag===6){if(d===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(S){Ht(t,t.return,S)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;d===h&&(d=null),h=h.return}d===h&&(d=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Mi(e,t),Ii(t),i&4&&c0(t);break;case 21:break;default:Mi(e,t),Ii(t)}}function Ii(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(F_(n)){var i=n;break e}n=n.return}throw Error(Me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ya(r,""),i.flags&=-33);var s=u0(t);Od(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=u0(t);Fd(t,a,o);break;default:throw Error(Me(161))}}catch(l){Ht(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function aS(t,e,n){Ne=t,B_(t)}function B_(t,e,n){for(var i=(t.mode&1)!==0;Ne!==null;){var r=Ne,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||ml;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||yn;a=ml;var u=yn;if(ml=o,(yn=l)&&!u)for(Ne=r;Ne!==null;)o=Ne,l=o.child,o.tag===22&&o.memoizedState!==null?h0(r):l!==null?(l.return=o,Ne=l):h0(r);for(;s!==null;)Ne=s,B_(s),s=s.sibling;Ne=r,ml=a,yn=u}f0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ne=s):f0(t)}}function f0(t){for(;Ne!==null;){var e=Ne;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:yn||xc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!yn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Ti(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Km(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Km(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var h=d.dehydrated;h!==null&&wa(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Me(163))}yn||e.flags&512&&Ud(e)}catch(c){Ht(e,e.return,c)}}if(e===t){Ne=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ne=n;break}Ne=e.return}}function d0(t){for(;Ne!==null;){var e=Ne;if(e===t){Ne=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ne=n;break}Ne=e.return}}function h0(t){for(;Ne!==null;){var e=Ne;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{xc(4,e)}catch(l){Ht(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ht(e,r,l)}}var s=e.return;try{Ud(e)}catch(l){Ht(e,s,l)}break;case 5:var o=e.return;try{Ud(e)}catch(l){Ht(e,o,l)}}}catch(l){Ht(e,e.return,l)}if(e===t){Ne=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ne=a;break}Ne=e.return}}var lS=Math.ceil,qu=cr.ReactCurrentDispatcher,xp=cr.ReactCurrentOwner,gi=cr.ReactCurrentBatchConfig,mt=0,on=null,$t=null,fn=0,Zn=0,eo=Gr(0),jt=0,Ua=null,fs=0,yc=0,yp=0,ma=null,Un=null,Mp=0,go=1/0,Zi=null,Yu=!1,zd=null,Ir=null,gl=!1,Tr=null,$u=0,ga=0,Bd=null,hu=-1,pu=0;function Cn(){return mt&6?Xt():hu!==-1?hu:hu=Xt()}function Nr(t){return t.mode&1?mt&2&&fn!==0?fn&-fn:XM.transition!==null?(pu===0&&(pu=Ev()),pu):(t=At,t!==0||(t=window.event,t=t===void 0?16:Pv(t.type)),t):1}function Li(t,e,n,i){if(50<ga)throw ga=0,Bd=null,Error(Me(185));Wa(t,n,i),(!(mt&2)||t!==on)&&(t===on&&(!(mt&2)&&(yc|=n),jt===4&&Sr(t,fn)),Hn(t,i),n===1&&mt===0&&!(e.mode&1)&&(go=Xt()+500,gc&&Hr()))}function Hn(t,e){var n=t.callbackNode;Xy(t,e);var i=Lu(t,t===on?fn:0);if(i===0)n!==null&&Sm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Sm(n),e===1)t.tag===0?WM(p0.bind(null,t)):Kv(p0.bind(null,t)),kM(function(){!(mt&6)&&Hr()}),n=null;else{switch(wv(i)){case 1:n=Yh;break;case 4:n=Mv;break;case 16:n=Pu;break;case 536870912:n=Sv;break;default:n=Pu}n=Y_(n,k_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function k_(t,e){if(hu=-1,pu=0,mt&6)throw Error(Me(327));var n=t.callbackNode;if(ao()&&t.callbackNode!==n)return null;var i=Lu(t,t===on?fn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Ku(t,i);else{e=i;var r=mt;mt|=2;var s=H_();(on!==t||fn!==e)&&(Zi=null,go=Xt()+500,is(t,e));do try{fS();break}catch(a){G_(t,a)}while(!0);op(),qu.current=s,mt=r,$t!==null?e=0:(on=null,fn=0,e=jt)}if(e!==0){if(e===2&&(r=dd(t),r!==0&&(i=r,e=kd(t,r))),e===1)throw n=Ua,is(t,0),Sr(t,i),Hn(t,Xt()),n;if(e===6)Sr(t,i);else{if(r=t.current.alternate,!(i&30)&&!uS(r)&&(e=Ku(t,i),e===2&&(s=dd(t),s!==0&&(i=s,e=kd(t,s))),e===1))throw n=Ua,is(t,0),Sr(t,i),Hn(t,Xt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Me(345));case 2:jr(t,Un,Zi);break;case 3:if(Sr(t,i),(i&130023424)===i&&(e=Mp+500-Xt(),10<e)){if(Lu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Cn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=yd(jr.bind(null,t,Un,Zi),e);break}jr(t,Un,Zi);break;case 4:if(Sr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Pi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Xt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*lS(i/1960))-i,10<i){t.timeoutHandle=yd(jr.bind(null,t,Un,Zi),i);break}jr(t,Un,Zi);break;case 5:jr(t,Un,Zi);break;default:throw Error(Me(329))}}}return Hn(t,Xt()),t.callbackNode===n?k_.bind(null,t):null}function kd(t,e){var n=ma;return t.current.memoizedState.isDehydrated&&(is(t,e).flags|=256),t=Ku(t,e),t!==2&&(e=Un,Un=n,e!==null&&Gd(e)),t}function Gd(t){Un===null?Un=t:Un.push.apply(Un,t)}function uS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Di(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Sr(t,e){for(e&=~yp,e&=~yc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Pi(e),i=1<<n;t[n]=-1,e&=~i}}function p0(t){if(mt&6)throw Error(Me(327));ao();var e=Lu(t,0);if(!(e&1))return Hn(t,Xt()),null;var n=Ku(t,e);if(t.tag!==0&&n===2){var i=dd(t);i!==0&&(e=i,n=kd(t,i))}if(n===1)throw n=Ua,is(t,0),Sr(t,e),Hn(t,Xt()),n;if(n===6)throw Error(Me(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,jr(t,Un,Zi),Hn(t,Xt()),null}function Sp(t,e){var n=mt;mt|=1;try{return t(e)}finally{mt=n,mt===0&&(go=Xt()+500,gc&&Hr())}}function ds(t){Tr!==null&&Tr.tag===0&&!(mt&6)&&ao();var e=mt;mt|=1;var n=gi.transition,i=At;try{if(gi.transition=null,At=1,t)return t()}finally{At=i,gi.transition=n,mt=e,!(mt&6)&&Hr()}}function Ep(){Zn=eo.current,Dt(eo)}function is(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,BM(n)),$t!==null)for(n=$t.return;n!==null;){var i=n;switch(ip(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Fu();break;case 3:po(),Dt(kn),Dt(En),dp();break;case 5:fp(i);break;case 4:po();break;case 13:Dt(Ft);break;case 19:Dt(Ft);break;case 10:ap(i.type._context);break;case 22:case 23:Ep()}n=n.return}if(on=t,$t=t=Ur(t.current,null),fn=Zn=e,jt=0,Ua=null,yp=yc=fs=0,Un=ma=null,ts!==null){for(e=0;e<ts.length;e++)if(n=ts[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}ts=null}return t}function G_(t,e){do{var n=$t;try{if(op(),cu.current=Xu,Wu){for(var i=zt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Wu=!1}if(cs=0,sn=Jt=zt=null,ha=!1,Da=0,xp.current=null,n===null||n.return===null){jt=1,Ua=e,$t=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=fn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,d=a,h=d.tag;if(!(d.mode&1)&&(h===0||h===11||h===15)){var c=d.alternate;c?(d.updateQueue=c.updateQueue,d.memoizedState=c.memoizedState,d.lanes=c.lanes):(d.updateQueue=null,d.memoizedState=null)}var p=t0(o);if(p!==null){p.flags&=-257,n0(p,o,a,s,e),p.mode&1&&e0(s,u,e),e=p,l=u;var _=e.updateQueue;if(_===null){var S=new Set;S.add(l),e.updateQueue=S}else _.add(l);break e}else{if(!(e&1)){e0(s,u,e),wp();break e}l=Error(Me(426))}}else if(It&&a.mode&1){var x=t0(o);if(x!==null){!(x.flags&65536)&&(x.flags|=256),n0(x,o,a,s,e),rp(mo(l,a));break e}}s=l=mo(l,a),jt!==4&&(jt=2),ma===null?ma=[s]:ma.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=w_(s,l,e);$m(s,f);break e;case 1:a=l;var m=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Ir===null||!Ir.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=T_(s,a,e);$m(s,M);break e}}s=s.return}while(s!==null)}W_(n)}catch(b){e=b,$t===n&&n!==null&&($t=n=n.return);continue}break}while(!0)}function H_(){var t=qu.current;return qu.current=Xu,t===null?Xu:t}function wp(){(jt===0||jt===3||jt===2)&&(jt=4),on===null||!(fs&268435455)&&!(yc&268435455)||Sr(on,fn)}function Ku(t,e){var n=mt;mt|=2;var i=H_();(on!==t||fn!==e)&&(Zi=null,is(t,e));do try{cS();break}catch(r){G_(t,r)}while(!0);if(op(),mt=n,qu.current=i,$t!==null)throw Error(Me(261));return on=null,fn=0,jt}function cS(){for(;$t!==null;)V_($t)}function fS(){for(;$t!==null&&!Fy();)V_($t)}function V_(t){var e=q_(t.alternate,t,Zn);t.memoizedProps=t.pendingProps,e===null?W_(t):$t=e,xp.current=null}function W_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=rS(n,e),n!==null){n.flags&=32767,$t=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{jt=6,$t=null;return}}else if(n=iS(n,e,Zn),n!==null){$t=n;return}if(e=e.sibling,e!==null){$t=e;return}$t=e=t}while(e!==null);jt===0&&(jt=5)}function jr(t,e,n){var i=At,r=gi.transition;try{gi.transition=null,At=1,dS(t,e,n,i)}finally{gi.transition=r,At=i}return null}function dS(t,e,n,i){do ao();while(Tr!==null);if(mt&6)throw Error(Me(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Me(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(qy(t,s),t===on&&($t=on=null,fn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||gl||(gl=!0,Y_(Pu,function(){return ao(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=gi.transition,gi.transition=null;var o=At;At=1;var a=mt;mt|=4,xp.current=null,oS(t,n),z_(n,t),DM(_d),Du=!!vd,_d=vd=null,t.current=n,aS(n),Oy(),mt=a,At=o,gi.transition=s}else t.current=n;if(gl&&(gl=!1,Tr=t,$u=r),s=t.pendingLanes,s===0&&(Ir=null),ky(n.stateNode),Hn(t,Xt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Yu)throw Yu=!1,t=zd,zd=null,t;return $u&1&&t.tag!==0&&ao(),s=t.pendingLanes,s&1?t===Bd?ga++:(ga=0,Bd=t):ga=0,Hr(),null}function ao(){if(Tr!==null){var t=wv($u),e=gi.transition,n=At;try{if(gi.transition=null,At=16>t?16:t,Tr===null)var i=!1;else{if(t=Tr,Tr=null,$u=0,mt&6)throw Error(Me(331));var r=mt;for(mt|=4,Ne=t.current;Ne!==null;){var s=Ne,o=s.child;if(Ne.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ne=u;Ne!==null;){var d=Ne;switch(d.tag){case 0:case 11:case 15:pa(8,d,s)}var h=d.child;if(h!==null)h.return=d,Ne=h;else for(;Ne!==null;){d=Ne;var c=d.sibling,p=d.return;if(U_(d),d===u){Ne=null;break}if(c!==null){c.return=p,Ne=c;break}Ne=p}}}var _=s.alternate;if(_!==null){var S=_.child;if(S!==null){_.child=null;do{var x=S.sibling;S.sibling=null,S=x}while(S!==null)}}Ne=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ne=o;else e:for(;Ne!==null;){if(s=Ne,s.flags&2048)switch(s.tag){case 0:case 11:case 15:pa(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Ne=f;break e}Ne=s.return}}var m=t.current;for(Ne=m;Ne!==null;){o=Ne;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,Ne=y;else e:for(o=m;Ne!==null;){if(a=Ne,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:xc(9,a)}}catch(b){Ht(a,a.return,b)}if(a===o){Ne=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ne=M;break e}Ne=a.return}}if(mt=r,Hr(),ki&&typeof ki.onPostCommitFiberRoot=="function")try{ki.onPostCommitFiberRoot(fc,t)}catch{}i=!0}return i}finally{At=n,gi.transition=e}}return!1}function m0(t,e,n){e=mo(n,e),e=w_(t,e,1),t=Dr(t,e,1),e=Cn(),t!==null&&(Wa(t,1,e),Hn(t,e))}function Ht(t,e,n){if(t.tag===3)m0(t,t,n);else for(;e!==null;){if(e.tag===3){m0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ir===null||!Ir.has(i))){t=mo(n,t),t=T_(e,t,1),e=Dr(e,t,1),t=Cn(),e!==null&&(Wa(e,1,t),Hn(e,t));break}}e=e.return}}function hS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Cn(),t.pingedLanes|=t.suspendedLanes&n,on===t&&(fn&n)===n&&(jt===4||jt===3&&(fn&130023424)===fn&&500>Xt()-Mp?is(t,0):yp|=n),Hn(t,e)}function X_(t,e){e===0&&(t.mode&1?(e=ol,ol<<=1,!(ol&130023424)&&(ol=4194304)):e=1);var n=Cn();t=lr(t,e),t!==null&&(Wa(t,e,n),Hn(t,n))}function pS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),X_(t,n)}function mS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Me(314))}i!==null&&i.delete(e),X_(t,n)}var q_;q_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||kn.current)Fn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Fn=!1,nS(t,e,n);Fn=!!(t.flags&131072)}else Fn=!1,It&&e.flags&1048576&&Zv(e,Bu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;du(t,e),t=e.pendingProps;var r=co(e,En.current);oo(e,n),r=pp(null,e,i,t,r,n);var s=mp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Gn(i)?(s=!0,Ou(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,up(e),r.updater=_c,e.stateNode=r,r._reactInternals=e,bd(e,i,t,n),e=Pd(null,e,i,!0,s,n)):(e.tag=0,It&&s&&np(e),Rn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(du(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=vS(i),t=Ti(i,t),r){case 0:e=Cd(null,e,i,t,n);break e;case 1:e=s0(null,e,i,t,n);break e;case 11:e=i0(null,e,i,t,n);break e;case 14:e=r0(null,e,i,Ti(i.type,t),n);break e}throw Error(Me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),Cd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),s0(t,e,i,r,n);case 3:e:{if(C_(e),t===null)throw Error(Me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,n_(t,e),Hu(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=mo(Error(Me(423)),e),e=o0(t,e,i,n,r);break e}else if(i!==r){r=mo(Error(Me(424)),e),e=o0(t,e,i,n,r);break e}else for(ti=Lr(e.stateNode.containerInfo.firstChild),ni=e,It=!0,bi=null,n=e_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(fo(),i===r){e=ur(t,e,n);break e}Rn(t,e,i,n)}e=e.child}return e;case 5:return i_(e),t===null&&wd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,xd(i,r)?o=null:s!==null&&xd(i,s)&&(e.flags|=32),R_(t,e),Rn(t,e,o,n),e.child;case 6:return t===null&&wd(e),null;case 13:return P_(t,e,n);case 4:return cp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ho(e,null,i,n):Rn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),i0(t,e,i,r,n);case 7:return Rn(t,e,e.pendingProps,n),e.child;case 8:return Rn(t,e,e.pendingProps.children,n),e.child;case 12:return Rn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Rt(ku,i._currentValue),i._currentValue=o,s!==null)if(Di(s.value,o)){if(s.children===r.children&&!kn.current){e=ur(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=nr(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Td(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Me(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Td(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Rn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,oo(e,n),r=vi(r),i=i(r),e.flags|=1,Rn(t,e,i,n),e.child;case 14:return i=e.type,r=Ti(i,e.pendingProps),r=Ti(i.type,r),r0(t,e,i,r,n);case 15:return A_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),du(t,e),e.tag=1,Gn(i)?(t=!0,Ou(e)):t=!1,oo(e,n),E_(e,i,r),bd(e,i,r,n),Pd(null,e,i,!0,t,n);case 19:return L_(t,e,n);case 22:return b_(t,e,n)}throw Error(Me(156,e.tag))};function Y_(t,e){return yv(t,e)}function gS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(t,e,n,i){return new gS(t,e,n,i)}function Tp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function vS(t){if(typeof t=="function")return Tp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Wh)return 11;if(t===Xh)return 14}return 2}function Ur(t,e){var n=t.alternate;return n===null?(n=mi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function mu(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Tp(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Ws:return rs(n.children,r,s,e);case Vh:o=8,r|=8;break;case Qf:return t=mi(12,n,e,r|2),t.elementType=Qf,t.lanes=s,t;case Jf:return t=mi(13,n,e,r),t.elementType=Jf,t.lanes=s,t;case jf:return t=mi(19,n,e,r),t.elementType=jf,t.lanes=s,t;case iv:return Mc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case tv:o=10;break e;case nv:o=9;break e;case Wh:o=11;break e;case Xh:o=14;break e;case _r:o=16,i=null;break e}throw Error(Me(130,t==null?t:typeof t,""))}return e=mi(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function rs(t,e,n,i){return t=mi(7,t,i,e),t.lanes=n,t}function Mc(t,e,n,i){return t=mi(22,t,i,e),t.elementType=iv,t.lanes=n,t.stateNode={isHidden:!1},t}function sf(t,e,n){return t=mi(6,t,null,e),t.lanes=n,t}function of(t,e,n){return e=mi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function _S(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Bc(0),this.expirationTimes=Bc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Ap(t,e,n,i,r,s,o,a,l){return t=new _S(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=mi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},up(s),t}function xS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Vs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function $_(t){if(!t)return Or;t=t._reactInternals;e:{if(_s(t)!==t||t.tag!==1)throw Error(Me(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Gn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Me(171))}if(t.tag===1){var n=t.type;if(Gn(n))return $v(t,n,e)}return e}function K_(t,e,n,i,r,s,o,a,l){return t=Ap(n,i,!0,t,r,s,o,a,l),t.context=$_(null),n=t.current,i=Cn(),r=Nr(n),s=nr(i,r),s.callback=e??null,Dr(n,s,r),t.current.lanes=r,Wa(t,r,i),Hn(t,i),t}function Sc(t,e,n,i){var r=e.current,s=Cn(),o=Nr(r);return n=$_(n),e.context===null?e.context=n:e.pendingContext=n,e=nr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Dr(r,e,o),t!==null&&(Li(t,r,o,s),uu(t,r,o)),o}function Zu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function g0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function bp(t,e){g0(t,e),(t=t.alternate)&&g0(t,e)}function yS(){return null}var Z_=typeof reportError=="function"?reportError:function(t){console.error(t)};function Rp(t){this._internalRoot=t}Ec.prototype.render=Rp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Me(409));Sc(t,e,null,null)};Ec.prototype.unmount=Rp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ds(function(){Sc(null,t,null,null)}),e[ar]=null}};function Ec(t){this._internalRoot=t}Ec.prototype.unstable_scheduleHydration=function(t){if(t){var e=bv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Mr.length&&e!==0&&e<Mr[n].priority;n++);Mr.splice(n,0,t),n===0&&Cv(t)}};function Cp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function wc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function v0(){}function MS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Zu(o);s.call(u)}}var o=K_(e,i,t,0,null,!1,!1,"",v0);return t._reactRootContainer=o,t[ar]=o.current,ba(t.nodeType===8?t.parentNode:t),ds(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Zu(l);a.call(u)}}var l=Ap(t,0,!1,null,null,!1,!1,"",v0);return t._reactRootContainer=l,t[ar]=l.current,ba(t.nodeType===8?t.parentNode:t),ds(function(){Sc(e,l,n,i)}),l}function Tc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Zu(o);a.call(l)}}Sc(e,o,t,r)}else o=MS(n,e,t,r,i);return Zu(o)}Tv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ea(e.pendingLanes);n!==0&&($h(e,n|1),Hn(e,Xt()),!(mt&6)&&(go=Xt()+500,Hr()))}break;case 13:ds(function(){var i=lr(t,1);if(i!==null){var r=Cn();Li(i,t,1,r)}}),bp(t,1)}};Kh=function(t){if(t.tag===13){var e=lr(t,134217728);if(e!==null){var n=Cn();Li(e,t,134217728,n)}bp(t,134217728)}};Av=function(t){if(t.tag===13){var e=Nr(t),n=lr(t,e);if(n!==null){var i=Cn();Li(n,t,e,i)}bp(t,e)}};bv=function(){return At};Rv=function(t,e){var n=At;try{return At=t,e()}finally{At=n}};ud=function(t,e,n){switch(e){case"input":if(nd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=mc(i);if(!r)throw Error(Me(90));sv(i),nd(i,r)}}}break;case"textarea":av(t,n);break;case"select":e=n.value,e!=null&&no(t,!!n.multiple,e,!1)}};pv=Sp;mv=ds;var SS={usingClientEntryPoint:!1,Events:[qa,$s,mc,dv,hv,Sp]},Oo={findFiberByHostInstance:es,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ES={bundleType:Oo.bundleType,version:Oo.version,rendererPackageName:Oo.rendererPackageName,rendererConfig:Oo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:cr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=_v(t),t===null?null:t.stateNode},findFiberByHostInstance:Oo.findFiberByHostInstance||yS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vl.isDisabled&&vl.supportsFiber)try{fc=vl.inject(ES),ki=vl}catch{}}ri.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=SS;ri.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Cp(e))throw Error(Me(200));return xS(t,e,null,n)};ri.createRoot=function(t,e){if(!Cp(t))throw Error(Me(299));var n=!1,i="",r=Z_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Ap(t,1,!1,null,null,n,!1,i,r),t[ar]=e.current,ba(t.nodeType===8?t.parentNode:t),new Rp(e)};ri.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Me(188)):(t=Object.keys(t).join(","),Error(Me(268,t)));return t=_v(e),t=t===null?null:t.stateNode,t};ri.flushSync=function(t){return ds(t)};ri.hydrate=function(t,e,n){if(!wc(e))throw Error(Me(200));return Tc(null,t,e,!0,n)};ri.hydrateRoot=function(t,e,n){if(!Cp(t))throw Error(Me(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=Z_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=K_(e,null,t,1,n??null,r,!1,s,o),t[ar]=e.current,ba(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Ec(e)};ri.render=function(t,e,n){if(!wc(e))throw Error(Me(200));return Tc(null,t,e,!1,n)};ri.unmountComponentAtNode=function(t){if(!wc(t))throw Error(Me(40));return t._reactRootContainer?(ds(function(){Tc(null,null,t,!1,function(){t._reactRootContainer=null,t[ar]=null})}),!0):!1};ri.unstable_batchedUpdates=Sp;ri.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!wc(n))throw Error(Me(200));if(t==null||t._reactInternals===void 0)throw Error(Me(38));return Tc(t,e,n,!1,i)};ri.version="18.3.1-next-f1338f8080-20240426";function Q_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Q_)}catch(t){console.error(t)}}Q_(),Qg.exports=ri;var wS=Qg.exports,J_,_0=wS;J_=_0.createRoot,_0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pp="187",TS=0,x0=1,AS=2,gu=1,j_=2,na=3,hs=0,Vn=1,hi=2,ss=0,va=1,ir=2,y0=3,M0=4,bS=5,Gs=100,RS=101,CS=102,PS=103,LS=104,DS=200,IS=201,NS=202,US=203,ex=204,tx=205,FS=206,OS=207,zS=208,BS=209,kS=210,GS=211,HS=212,VS=213,WS=214,Hd=0,Vd=1,Wd=2,Fa=3,Xd=4,qd=5,Yd=6,$d=7,nx=0,XS=1,qS=2,rr=0,Lp=1,Dp=2,Ip=3,Ac=4,Np=5,Up=6,Fp=7,ix=300,vo=301,Oa=302,af=303,lf=304,Qu=1e3,tr=1001,Kd=1002,cn=1003,YS=1004,_l=1005,On=1006,uf=1007,Ar=1008,jn=1009,rx=1010,sx=1011,za=1012,Op=1013,Hi=1014,Ri=1015,Pn=1016,zp=1017,Bp=1018,_o=1020,ox=35902,ax=35899,lx=1021,ux=1022,Bi=1023,zr=1026,br=1027,kp=1028,Gp=1029,ps=1030,Hp=1031,Vp=1033,vu=33776,_u=33777,xu=33778,yu=33779,Zd=35840,Qd=35841,Jd=35842,jd=35843,eh=36196,th=37492,nh=37496,ih=37488,rh=37489,Ju=37490,sh=37491,oh=37808,ah=37809,lh=37810,uh=37811,ch=37812,fh=37813,dh=37814,hh=37815,ph=37816,mh=37817,gh=37818,vh=37819,_h=37820,xh=37821,yh=36492,Mh=36494,Sh=36495,Eh=36283,wh=36284,ju=36285,Th=36286,$S=3200,Ah=0,KS=1,Er="",Qn="srgb",ec="srgb-linear",tc="linear",Et="srgb",cf=7680,ZS=519,QS=512,JS=513,jS=514,cx=515,e1=516,t1=517,fx=518,dx=519,hx=35044,os=35048,S0="300 es",Ci=2e3,Ba=2001;function n1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function nc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function i1(){const t=nc("canvas");return t.style.display="block",t}const E0={};function ic(...t){const e="THREE."+t.shift();console.log(e,...t)}function px(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function je(...t){t=px(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function gt(...t){t=px(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Mu(...t){const e=t.join(" ");e in E0||(E0[e]=!0,je(...t))}function r1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const s1={[Hd]:Hd,[Wd]:Yd,[Xd]:Xd,[Fa]:qd,[Vd]:Vd,[Yd]:Wd,[$d]:$d,[qd]:Fa};class xs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ff=Math.PI/180,bh=180/Math.PI;function ys(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[t&255]+vn[t>>8&255]+vn[t>>16&255]+vn[t>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[n&63|128]+vn[n>>8&255]+"-"+vn[n>>16&255]+vn[n>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function ht(t,e,n){return Math.max(e,Math.min(n,t))}function o1(t,e){return(t%e+e)%e}function df(t,e,n){return(1-n)*t+n*e}function a1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function bc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mx(t,e){if(e.constructor===Float32Array)return t;const n=bc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function gx(t,e){if(e.constructor===Float32Array)return t;const n=bc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const sm=class sm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ht(this.x,e.x,n.x),this.y=ht(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ht(this.x,e,n),this.y=ht(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sm.prototype.isVector2=!0;let ke=sm;class Ao{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],d=i[r+2],h=i[r+3],c=s[o+0],p=s[o+1],_=s[o+2],S=s[o+3];if(h!==S||l!==c||u!==p||d!==_){let x=l*c+u*p+d*_+h*S;x<0&&(c=-c,p=-p,_=-_,S=-S,x=-x);let f=1-a;if(x<.9995){const m=Math.acos(x),y=Math.sin(m);f=Math.sin(f*m)/y,a=Math.sin(a*m)/y,l=l*f+c*a,u=u*f+p*a,d=d*f+_*a,h=h*f+S*a}else{l=l*f+c*a,u=u*f+p*a,d=d*f+_*a,h=h*f+S*a;const m=1/Math.sqrt(l*l+u*u+d*d+h*h);l*=m,u*=m,d*=m,h*=m}}e[n]=l,e[n+1]=u,e[n+2]=d,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],d=i[r+3],h=s[o],c=s[o+1],p=s[o+2],_=s[o+3];return e[n]=a*_+d*h+l*p-u*c,e[n+1]=l*_+d*c+u*h-a*p,e[n+2]=u*_+d*p+a*c-l*h,e[n+3]=d*_-a*h-l*c-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),d=a(r/2),h=a(s/2),c=l(i/2),p=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=c*d*h+u*p*_,this._y=u*p*h-c*d*_,this._z=u*d*_+c*p*h,this._w=u*d*h-c*p*_;break;case"YXZ":this._x=c*d*h+u*p*_,this._y=u*p*h-c*d*_,this._z=u*d*_-c*p*h,this._w=u*d*h+c*p*_;break;case"ZXY":this._x=c*d*h-u*p*_,this._y=u*p*h+c*d*_,this._z=u*d*_+c*p*h,this._w=u*d*h-c*p*_;break;case"ZYX":this._x=c*d*h-u*p*_,this._y=u*p*h+c*d*_,this._z=u*d*_-c*p*h,this._w=u*d*h+c*p*_;break;case"YZX":this._x=c*d*h+u*p*_,this._y=u*p*h+c*d*_,this._z=u*d*_-c*p*h,this._w=u*d*h-c*p*_;break;case"XZY":this._x=c*d*h-u*p*_,this._y=u*p*h-c*d*_,this._z=u*d*_+c*p*h,this._w=u*d*h+c*p*_;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],d=n[6],h=n[10],c=i+a+h;if(c>0){const p=.5/Math.sqrt(c+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,d=n._w;return this._x=i*d+o*a+r*u-s*l,this._y=r*d+o*l+s*a-i*u,this._z=s*d+o*u+i*l-r*a,this._w=o*d-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),d=Math.sin(u);l=Math.sin(l*u)/d,n=Math.sin(n*u)/d,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const om=class om{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(w0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(w0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),d=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*u+o*h-a*d,this.y=i+l*d+a*u-s*h,this.z=r+l*h+s*d-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ht(this.x,e.x,n.x),this.y=ht(this.y,e.y,n.y),this.z=ht(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ht(this.x,e,n),this.y=ht(this.y,e,n),this.z=ht(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hf.copy(this).projectOnVector(e),this.sub(hf)}reflect(e){return this.sub(hf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};om.prototype.isVector3=!0;let V=om;const hf=new V,w0=new Ao,am=class am{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],d=i[4],h=i[7],c=i[2],p=i[5],_=i[8],S=r[0],x=r[3],f=r[6],m=r[1],y=r[4],M=r[7],b=r[2],A=r[5],v=r[8];return s[0]=o*S+a*m+l*b,s[3]=o*x+a*y+l*A,s[6]=o*f+a*M+l*v,s[1]=u*S+d*m+h*b,s[4]=u*x+d*y+h*A,s[7]=u*f+d*M+h*v,s[2]=c*S+p*m+_*b,s[5]=c*x+p*y+_*A,s[8]=c*f+p*M+_*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8];return n*o*d-n*a*u-i*s*d+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8],h=d*o-a*u,c=a*l-d*s,p=u*s-o*l,_=n*h+i*c+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return e[0]=h*S,e[1]=(r*u-d*i)*S,e[2]=(a*i-r*o)*S,e[3]=c*S,e[4]=(d*n-r*l)*S,e[5]=(r*s-a*n)*S,e[6]=p*S,e[7]=(i*l-u*n)*S,e[8]=(o*n-i*s)*S,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return Mu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pf.makeScale(e,n)),this}rotate(e){return Mu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pf.makeRotation(-e)),this}translate(e,n){return Mu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};am.prototype.isMatrix3=!0;let it=am;const pf=new it,T0=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),A0=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l1(){const t={enabled:!0,workingColorSpace:ec,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=lo(r.r),r.g=lo(r.g),r.b=lo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Er?tc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[ec]:{primaries:e,whitePoint:i,transfer:tc,toXYZ:T0,fromXYZ:A0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:T0,fromXYZ:A0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),t}const ft=l1();function sr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function lo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let ws;class u1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ws===void 0&&(ws=nc("canvas")),ws.width=e.width,ws.height=e.height;const r=ws.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ws}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=nc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=sr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(sr(n[i]/255)*255):n[i]=sr(n[i]);return{data:n,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let c1=0;class Wp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(mf(r[o].image)):s.push(mf(r[o]))}else s=mf(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function mf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?u1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let f1=0;const gf=new V;class Sn extends xs{constructor(e=Sn.DEFAULT_IMAGE,n=Sn.DEFAULT_MAPPING,i=tr,r=tr,s=On,o=Ar,a=Bi,l=jn,u=Sn.DEFAULT_ANISOTROPY,d=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=ys(),this.name="",this.source=new Wp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gf).x}get height(){return this.source.getSize(gf).y}get depth(){return this.source.getSize(gf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){je(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){je(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ix)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qu:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case Kd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qu:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case Kd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=ix;Sn.DEFAULT_ANISOTROPY=1;const lm=class lm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],d=l[4],h=l[8],c=l[1],p=l[5],_=l[9],S=l[2],x=l[6],f=l[10];if(Math.abs(d-c)<.01&&Math.abs(h-S)<.01&&Math.abs(_-x)<.01){if(Math.abs(d+c)<.1&&Math.abs(h+S)<.1&&Math.abs(_+x)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(u+1)/2,M=(p+1)/2,b=(f+1)/2,A=(d+c)/4,v=(h+S)/4,E=(_+x)/4;return y>M&&y>b?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=A/i,s=v/i):M>b?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=A/r,s=E/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=v/s,r=E/s),this.set(i,r,s,n),this}let m=Math.sqrt((x-_)*(x-_)+(h-S)*(h-S)+(c-d)*(c-d));return Math.abs(m)<.001&&(m=1),this.x=(x-_)/m,this.y=(h-S)/m,this.z=(c-d)/m,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ht(this.x,e.x,n.x),this.y=ht(this.y,e.y,n.y),this.z=ht(this.z,e.z,n.z),this.w=ht(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ht(this.x,e,n),this.y=ht(this.y,e,n),this.z=ht(this.z,e,n),this.w=ht(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lm.prototype.isVector4=!0;let Ot=lm;class d1 extends xs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ot(0,0,e,n),this.scissorTest=!1,this.viewport=new Ot(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Sn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Wp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends d1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class vx extends Sn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class h1 extends Sn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const uc=class uc{constructor(e,n,i,r,s,o,a,l,u,d,h,c,p,_,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,d,h,c,p,_,S,x)}set(e,n,i,r,s,o,a,l,u,d,h,c,p,_,S,x){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=d,f[10]=h,f[14]=c,f[3]=p,f[7]=_,f[11]=S,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ts.setFromMatrixColumn(e,0).length(),s=1/Ts.setFromMatrixColumn(e,1).length(),o=1/Ts.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const c=o*d,p=o*h,_=a*d,S=a*h;n[0]=l*d,n[4]=-l*h,n[8]=u,n[1]=p+_*u,n[5]=c-S*u,n[9]=-a*l,n[2]=S-c*u,n[6]=_+p*u,n[10]=o*l}else if(e.order==="YXZ"){const c=l*d,p=l*h,_=u*d,S=u*h;n[0]=c+S*a,n[4]=_*a-p,n[8]=o*u,n[1]=o*h,n[5]=o*d,n[9]=-a,n[2]=p*a-_,n[6]=S+c*a,n[10]=o*l}else if(e.order==="ZXY"){const c=l*d,p=l*h,_=u*d,S=u*h;n[0]=c-S*a,n[4]=-o*h,n[8]=_+p*a,n[1]=p+_*a,n[5]=o*d,n[9]=S-c*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const c=o*d,p=o*h,_=a*d,S=a*h;n[0]=l*d,n[4]=_*u-p,n[8]=c*u+S,n[1]=l*h,n[5]=S*u+c,n[9]=p*u-_,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const c=o*l,p=o*u,_=a*l,S=a*u;n[0]=l*d,n[4]=S-c*h,n[8]=_*h+p,n[1]=h,n[5]=o*d,n[9]=-a*d,n[2]=-u*d,n[6]=p*h+_,n[10]=c-S*h}else if(e.order==="XZY"){const c=o*l,p=o*u,_=a*l,S=a*u;n[0]=l*d,n[4]=-h,n[8]=u*d,n[1]=c*h+S,n[5]=o*d,n[9]=p*h-_,n[2]=_*h-p,n[6]=a*d,n[10]=S*h+c}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(p1,e,m1)}lookAt(e,n,i){const r=this.elements;return $n.subVectors(e,n),$n.lengthSq()===0&&($n.z=1),$n.normalize(),dr.crossVectors(i,$n),dr.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),dr.crossVectors(i,$n)),dr.normalize(),xl.crossVectors($n,dr),r[0]=dr.x,r[4]=xl.x,r[8]=$n.x,r[1]=dr.y,r[5]=xl.y,r[9]=$n.y,r[2]=dr.z,r[6]=xl.z,r[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],d=i[1],h=i[5],c=i[9],p=i[13],_=i[2],S=i[6],x=i[10],f=i[14],m=i[3],y=i[7],M=i[11],b=i[15],A=r[0],v=r[4],E=r[8],I=r[12],L=r[1],R=r[5],W=r[9],Z=r[13],F=r[2],H=r[6],Y=r[10],X=r[14],O=r[3],P=r[7],B=r[11],q=r[15];return s[0]=o*A+a*L+l*F+u*O,s[4]=o*v+a*R+l*H+u*P,s[8]=o*E+a*W+l*Y+u*B,s[12]=o*I+a*Z+l*X+u*q,s[1]=d*A+h*L+c*F+p*O,s[5]=d*v+h*R+c*H+p*P,s[9]=d*E+h*W+c*Y+p*B,s[13]=d*I+h*Z+c*X+p*q,s[2]=_*A+S*L+x*F+f*O,s[6]=_*v+S*R+x*H+f*P,s[10]=_*E+S*W+x*Y+f*B,s[14]=_*I+S*Z+x*X+f*q,s[3]=m*A+y*L+M*F+b*O,s[7]=m*v+y*R+M*H+b*P,s[11]=m*E+y*W+M*Y+b*B,s[15]=m*I+y*Z+M*X+b*q,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],d=e[2],h=e[6],c=e[10],p=e[14],_=e[3],S=e[7],x=e[11],f=e[15],m=l*p-u*c,y=a*p-u*h,M=a*c-l*h,b=o*p-u*d,A=o*c-l*d,v=o*h-a*d;return n*(S*m-x*y+f*M)-i*(_*m-x*b+f*A)+r*(_*y-S*b+f*v)-s*(_*M-S*A+x*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],d=e[10];return n*(o*d-a*u)-i*(s*d-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8],h=e[9],c=e[10],p=e[11],_=e[12],S=e[13],x=e[14],f=e[15],m=n*a-i*o,y=n*l-r*o,M=n*u-s*o,b=i*l-r*a,A=i*u-s*a,v=r*u-s*l,E=d*S-h*_,I=d*x-c*_,L=d*f-p*_,R=h*x-c*S,W=h*f-p*S,Z=c*f-p*x,F=m*Z-y*W+M*R+b*L-A*I+v*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/F;return e[0]=(a*Z-l*W+u*R)*H,e[1]=(r*W-i*Z-s*R)*H,e[2]=(S*v-x*A+f*b)*H,e[3]=(c*A-h*v-p*b)*H,e[4]=(l*L-o*Z-u*I)*H,e[5]=(n*Z-r*L+s*I)*H,e[6]=(x*M-_*v-f*y)*H,e[7]=(d*v-c*M+p*y)*H,e[8]=(o*W-a*L+u*E)*H,e[9]=(i*L-n*W-s*E)*H,e[10]=(_*A-S*M+f*m)*H,e[11]=(h*M-d*A-p*m)*H,e[12]=(a*I-o*R-l*E)*H,e[13]=(n*R-i*I+r*E)*H,e[14]=(S*y-_*b-x*m)*H,e[15]=(d*b-h*y+c*m)*H,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,d=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,d*a+i,d*l-r*o,0,u*l-r*a,d*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,d=o+o,h=a+a,c=s*u,p=s*d,_=s*h,S=o*d,x=o*h,f=a*h,m=l*u,y=l*d,M=l*h,b=i.x,A=i.y,v=i.z;return r[0]=(1-(S+f))*b,r[1]=(p+M)*b,r[2]=(_-y)*b,r[3]=0,r[4]=(p-M)*A,r[5]=(1-(c+f))*A,r[6]=(x+m)*A,r[7]=0,r[8]=(_+y)*v,r[9]=(x-m)*v,r[10]=(1-(c+S))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Ts.set(r[0],r[1],r[2]).length();const a=Ts.set(r[4],r[5],r[6]).length(),l=Ts.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Si.copy(this);const u=1/o,d=1/a,h=1/l;return Si.elements[0]*=u,Si.elements[1]*=u,Si.elements[2]*=u,Si.elements[4]*=d,Si.elements[5]*=d,Si.elements[6]*=d,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,n.setFromRotationMatrix(Si),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Ci,l=!1){const u=this.elements,d=2*s/(n-e),h=2*s/(i-r),c=(n+e)/(n-e),p=(i+r)/(i-r);let _,S;if(l)_=s/(o-s),S=o*s/(o-s);else if(a===Ci)_=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===Ba)_=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=S,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ci,l=!1){const u=this.elements,d=2/(n-e),h=2/(i-r),c=-(n+e)/(n-e),p=-(i+r)/(i-r);let _,S;if(l)_=1/(o-s),S=o/(o-s);else if(a===Ci)_=-2/(o-s),S=-(o+s)/(o-s);else if(a===Ba)_=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=_,u[14]=S,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};uc.prototype.isMatrix4=!0;let Mt=uc;const Ts=new V,Si=new Mt,p1=new V(0,0,0),m1=new V(1,1,1),dr=new V,xl=new V,$n=new V,b0=new Mt,R0=new Ao;class Br{constructor(e=0,n=0,i=0,r=Br.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],d=r[9],h=r[2],c=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return b0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(b0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return R0.setFromEuler(this),this.setFromQuaternion(R0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Br.DEFAULT_ORDER="XYZ";class _x{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let g1=0;const C0=new V,As=new Ao,Xi=new Mt,yl=new V,zo=new V,v1=new V,_1=new Ao,P0=new V(1,0,0),L0=new V(0,1,0),D0=new V(0,0,1),I0={type:"added"},x1={type:"removed"},bs={type:"childadded",child:null},vf={type:"childremoved",child:null};class Kt extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new V,n=new Br,i=new Ao,r=new V(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new it}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _x,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return As.setFromAxisAngle(e,n),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,n){return As.setFromAxisAngle(e,n),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(P0,e)}rotateY(e){return this.rotateOnAxis(L0,e)}rotateZ(e){return this.rotateOnAxis(D0,e)}translateOnAxis(e,n){return C0.copy(e).applyQuaternion(this.quaternion),this.position.add(C0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(P0,e)}translateY(e){return this.translateOnAxis(L0,e)}translateZ(e){return this.translateOnAxis(D0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?yl.copy(e):yl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(zo,yl,this.up):Xi.lookAt(yl,zo,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),As.setFromRotationMatrix(Xi),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(I0),bs.child=e,this.dispatchEvent(bs),bs.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(x1),vf.child=e,this.dispatchEvent(vf),vf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(I0),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,e,v1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,_1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),d=o(e.images),h=o(e.shapes),c=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),c.length>0&&(i.skeletons=c),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const u in a){const d=a[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Kt.DEFAULT_UP=new V(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class zn extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const y1={type:"move"};class _f{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const S of e.hand.values()){const x=n.getJointPose(S,i),f=this._getHandJoint(u,S);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}const d=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],c=d.position.distanceTo(h.position),p=.02,_=.005;u.inputState.pinching&&c>p+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&c<=p-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(y1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const xx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function xf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ke{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ft.workingColorSpace){return this.r=e,this.g=n,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ft.workingColorSpace){if(e=o1(e,1),n=ht(n,0,1),i=ht(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=xf(o,s,e+1/3),this.g=xf(o,s,e),this.b=xf(o,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,n=Qn){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Qn){const i=xx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qn){return ft.workingToColorSpace(_n.copy(this),e),Math.round(ht(_n.r*255,0,255))*65536+Math.round(ht(_n.g*255,0,255))*256+Math.round(ht(_n.b*255,0,255))}getHexString(e=Qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ft.workingColorSpace){ft.workingToColorSpace(_n.copy(this),n);const i=_n.r,r=_n.g,s=_n.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const d=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=d<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,n=ft.workingColorSpace){return ft.workingToColorSpace(_n.copy(this),n),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Qn){ft.workingToColorSpace(_n.copy(this),e);const n=_n.r,i=_n.g,r=_n.b;return e!==Qn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+n,hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(hr),e.getHSL(Ml);const i=df(hr.h,Ml.h,n),r=df(hr.s,Ml.s,n),s=df(hr.l,Ml.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Ke;Ke.NAMES=xx;class Xp{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=n}clone(){return new Xp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class yx extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Br,this.environmentIntensity=1,this.environmentRotation=new Br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ei=new V,qi=new V,yf=new V,Yi=new V,Rs=new V,Cs=new V,N0=new V,Mf=new V,Sf=new V,Ef=new V,wf=new Ot,Tf=new Ot,Af=new Ot;class pi{constructor(e=new V,n=new V,i=new V){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ei.subVectors(e,n),r.cross(Ei);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ei.subVectors(r,n),qi.subVectors(i,n),yf.subVectors(e,n);const o=Ei.dot(Ei),a=Ei.dot(qi),l=Ei.dot(yf),u=qi.dot(qi),d=qi.dot(yf),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const c=1/h,p=(u*l-a*d)*c,_=(o*d-a*l)*c;return s.set(1-p-_,_,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return wf.setScalar(0),Tf.setScalar(0),Af.setScalar(0),wf.fromBufferAttribute(e,n),Tf.fromBufferAttribute(e,i),Af.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(wf,s.x),o.addScaledVector(Tf,s.y),o.addScaledVector(Af,s.z),o}static isFrontFacing(e,n,i,r){return Ei.subVectors(i,n),qi.subVectors(e,n),Ei.cross(qi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),Ei.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return pi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return pi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Rs.subVectors(r,i),Cs.subVectors(s,i),Mf.subVectors(e,i);const l=Rs.dot(Mf),u=Cs.dot(Mf);if(l<=0&&u<=0)return n.copy(i);Sf.subVectors(e,r);const d=Rs.dot(Sf),h=Cs.dot(Sf);if(d>=0&&h<=d)return n.copy(r);const c=l*h-d*u;if(c<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),n.copy(i).addScaledVector(Rs,o);Ef.subVectors(e,s);const p=Rs.dot(Ef),_=Cs.dot(Ef);if(_>=0&&p<=_)return n.copy(s);const S=p*u-l*_;if(S<=0&&u>=0&&_<=0)return a=u/(u-_),n.copy(i).addScaledVector(Cs,a);const x=d*_-p*h;if(x<=0&&h-d>=0&&p-_>=0)return N0.subVectors(s,r),a=(h-d)/(h-d+(p-_)),n.copy(r).addScaledVector(N0,a);const f=1/(x+S+c);return o=S*f,a=c*f,n.copy(i).addScaledVector(Rs,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Vr{constructor(e=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(wi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(wi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=wi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(s,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sl.copy(i.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),El.subVectors(this.max,Bo),Ps.subVectors(e.a,Bo),Ls.subVectors(e.b,Bo),Ds.subVectors(e.c,Bo),pr.subVectors(Ls,Ps),mr.subVectors(Ds,Ls),Yr.subVectors(Ps,Ds);let n=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Yr.z,Yr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Yr.z,0,-Yr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Yr.y,Yr.x,0];return!bf(n,Ps,Ls,Ds,El)||(n=[1,0,0,0,1,0,0,0,1],!bf(n,Ps,Ls,Ds,El))?!1:(wl.crossVectors(pr,mr),n=[wl.x,wl.y,wl.z],bf(n,Ps,Ls,Ds,El))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $i=[new V,new V,new V,new V,new V,new V,new V,new V],wi=new V,Sl=new Vr,Ps=new V,Ls=new V,Ds=new V,pr=new V,mr=new V,Yr=new V,Bo=new V,El=new V,wl=new V,$r=new V;function bf(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){$r.fromArray(t,s);const a=r.x*Math.abs($r.x)+r.y*Math.abs($r.y)+r.z*Math.abs($r.z),l=e.dot($r),u=n.dot($r),d=i.dot($r);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>a)return!1}return!0}const Yt=new V,Tl=new ke;let M1=0;class Dn extends xs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=hx,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=e!==void 0?bc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Tl.fromBufferAttribute(this,n),Tl.applyMatrix3(e),this.setXY(n,Tl.x,Tl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):mx(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):gx(e,this.array)}}class Mx extends Dn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Sx extends Dn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class vt extends Dn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const S1=new Vr,ko=new V,Rf=new V;class Ms{constructor(e=new V,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):S1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ko.subVectors(e,this.center);const n=ko.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ko,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ko.copy(e.center).add(Rf)),this.expandByPoint(ko.copy(e.center).sub(Rf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let E1=0;const ui=new Mt,Cf=new Kt,Is=new V,Kn=new Vr,Go=new Vr,rn=new V;class Vt extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(n1(e)?Sx:Mx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,n,i){return ui.makeTranslation(e,n,i),this.applyMatrix4(ui),this}scale(e,n,i){return ui.makeScale(e,n,i),this.applyMatrix4(ui),this}lookAt(e){return Cf.lookAt(e),Cf.updateMatrix(),this.applyMatrix4(Cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Kn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Kn.min,Go.min),Kn.expandByPoint(rn),rn.addVectors(Kn.max,Go.max),Kn.expandByPoint(rn)):(Kn.expandByPoint(Go.min),Kn.expandByPoint(Go.max))}Kn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(rn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,d=a.count;u<d;u++)rn.fromBufferAttribute(a,u),l&&(Is.fromBufferAttribute(e,u),rn.add(Is)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new V,l[I]=new V;const d=new V,h=new V,c=new V,p=new ke,_=new ke,S=new ke,x=new V,f=new V;function m(I,L,R){u[I]=u[L]=u[R]=1,d.fromBufferAttribute(i,I),h.fromBufferAttribute(i,L),c.fromBufferAttribute(i,R),p.fromBufferAttribute(s,I),_.fromBufferAttribute(s,L),S.fromBufferAttribute(s,R),h.sub(d),c.sub(d),_.sub(p),S.sub(p);const W=1/(_.x*S.y-S.x*_.y);isFinite(W)&&(x.copy(h).multiplyScalar(S.y).addScaledVector(c,-_.y).multiplyScalar(W),f.copy(c).multiplyScalar(_.x).addScaledVector(h,-S.x).multiplyScalar(W),a[I].add(x),a[L].add(x),a[R].add(x),l[I].add(f),l[L].add(f),l[R].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,L=y.length;I<L;++I){const R=y[I],W=R.start,Z=R.count;for(let F=W,H=W+Z;F<H;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const M=new V,b=new V,A=new V,v=new V;function E(I){A.fromBufferAttribute(r,I),v.copy(A);const L=a[I];M.copy(L),M.sub(A.multiplyScalar(A.dot(L))).normalize(),b.crossVectors(v,L);const W=b.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,W)}for(let I=0,L=i.count;I<L;++I)u[I]&&E(I);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Dn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let c=0,p=i.count;c<p;c++)i.setXYZ(c,0,0,0);const r=new V,s=new V,o=new V,a=new V,l=new V,u=new V,d=new V,h=new V;if(e)for(let c=0,p=e.count;c<p;c+=3){const _=e.getX(c+0),S=e.getX(c+1),x=e.getX(c+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,S),o.fromBufferAttribute(n,x),d.subVectors(o,s),h.subVectors(r,s),d.cross(h),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,x),a.add(d),l.add(d),u.add(d),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let c=0,p=n.count;c<p;c+=3)r.fromBufferAttribute(n,c+0),s.fromBufferAttribute(n,c+1),o.fromBufferAttribute(n,c+2),d.subVectors(o,s),h.subVectors(r,s),d.cross(h),i.setXYZ(c+0,d.x,d.y,d.z),i.setXYZ(c+1,d.x,d.y,d.z),i.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)rn.fromBufferAttribute(e,n),rn.normalize(),e.setXYZ(n,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){const u=a.array,d=a.itemSize,h=a.normalized,c=new u.constructor(l.length*d);let p=0,_=0;for(let S=0,x=l.length;S<x;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*d;for(let f=0;f<d;f++)c[_++]=u[p++]}return new Dn(c,d,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Vt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let d=0,h=u.length;d<h;d++){const c=u[d],p=e(c,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],d=[];for(let h=0,c=u.length;h<c;h++){const p=u[h];d.push(p.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const d=r[u];this.setAttribute(u,d.clone(n))}const s=e.morphAttributes;for(const u in s){const d=[],h=s[u];for(let c=0,p=h.length;c<p;c++)d.push(h[c].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,d=o.length;u<d;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class w1{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=hx,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=U0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=U0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function U0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=ys()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const Tn=new V;class rc{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?bc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Tn.fromBufferAttribute(this,n),Tn.applyMatrix4(e),this.setXYZ(n,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Tn.fromBufferAttribute(this,n),Tn.applyNormalMatrix(e),this.setXYZ(n,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Tn.fromBufferAttribute(this,n),Tn.transformDirection(e),this.setXYZ(n,Tn.x,Tn.y,Tn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){ic("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new Dn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new rc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ic("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):mx(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):gx(e,this.data.array)}}const Pf=new V,T1=new V,A1=new it;class yr{constructor(e=new V(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Pf.subVectors(i,n).cross(T1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Pf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||A1.getNormalMatrix(e),r=this.coplanarPoint(Pf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let b1=0;class Wr extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=va,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ex,this.blendDst=tx,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ZS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cf,this.stencilZFail=cf,this.stencilZPass=cf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){je(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){je(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new yr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ex extends Wr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ns;const Ho=new V,Us=new V,Fs=new V,Os=new ke,Vo=new ke,wx=new Mt,Al=new V,Wo=new V,bl=new V,F0=new ke,Lf=new ke,O0=new ke;class R1 extends Kt{constructor(e=new Ex){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Vt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new w1(n,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new rc(i,3,0,!1)),Ns.setAttribute("uv",new rc(i,2,3,!1))}this.geometry=Ns,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),wx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Fs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Rl(Al.set(-.5,-.5,0),Fs,o,Us,r,s),Rl(Wo.set(.5,-.5,0),Fs,o,Us,r,s),Rl(bl.set(.5,.5,0),Fs,o,Us,r,s),F0.set(0,0),Lf.set(1,0),O0.set(1,1);let a=e.ray.intersectTriangle(Al,Wo,bl,!1,Ho);if(a===null&&(Rl(Wo.set(-.5,.5,0),Fs,o,Us,r,s),Lf.set(0,1),a=e.ray.intersectTriangle(Al,bl,Wo,!1,Ho),a===null))return;const l=e.ray.origin.distanceTo(Ho);l<e.near||l>e.far||n.push({distance:l,point:Ho.clone(),uv:pi.getInterpolation(Ho,Al,Wo,bl,F0,Lf,O0,new ke),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function Rl(t,e,n,i,r,s){Os.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Vo.x=s*Os.x-r*Os.y,Vo.y=r*Os.x+s*Os.y):Vo.copy(Os),t.copy(e),t.x+=Vo.x,t.y+=Vo.y,t.applyMatrix4(wx)}const Ki=new V,Df=new V,Cl=new V,Pl=new V;class qp{constructor(e=new V,n=new V(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ki.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,n),Ki.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Df.copy(e).add(n).multiplyScalar(.5),Cl.copy(n).sub(e).normalize(),Pl.copy(this.origin).sub(Df);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Cl),a=Pl.dot(this.direction),l=-Pl.dot(Cl),u=Pl.lengthSq(),d=Math.abs(1-o*o);let h,c,p,_;if(d>0)if(h=o*l-a,c=o*a-l,_=s*d,h>=0)if(c>=-_)if(c<=_){const S=1/d;h*=S,c*=S,p=h*(h+o*c+2*a)+c*(o*h+c+2*l)+u}else c=s,h=Math.max(0,-(o*c+a)),p=-h*h+c*(c+2*l)+u;else c=-s,h=Math.max(0,-(o*c+a)),p=-h*h+c*(c+2*l)+u;else c<=-_?(h=Math.max(0,-(-o*s+a)),c=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+c*(c+2*l)+u):c<=_?(h=0,c=Math.min(Math.max(-s,-l),s),p=c*(c+2*l)+u):(h=Math.max(0,-(o*s+a)),c=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+c*(c+2*l)+u);else c=o>0?-s:s,h=Math.max(0,-(o*c+a)),p=-h*h+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Df).addScaledVector(Cl,c),p}intersectSphere(e,n){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);const i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,c=this.origin;return u>=0?(i=(e.min.x-c.x)*u,r=(e.max.x-c.x)*u):(i=(e.max.x-c.x)*u,r=(e.min.x-c.x)*u),d>=0?(s=(e.min.y-c.y)*d,o=(e.max.y-c.y)*d):(s=(e.max.y-c.y)*d,o=(e.min.y-c.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-c.z)*h,l=(e.max.z-c.z)*h):(a=(e.max.z-c.z)*h,l=(e.min.z-c.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,d=a.z,h=e.x-o.x,c=e.y-o.y,p=e.z-o.z,_=n.x-o.x,S=n.y-o.y,x=n.z-o.z,f=i.x-o.x,m=i.y-o.y,y=i.z-o.z,M=Math.abs(l),b=Math.abs(u),A=Math.abs(d);let v,E,I,L,R,W,Z,F,H,Y,X,O;if(M>=b&&M>=A?(I=l,W=h,H=_,O=f,l>=0?(v=u,E=d,L=c,R=p,Z=S,F=x,Y=m,X=y):(v=d,E=u,L=p,R=c,Z=x,F=S,Y=y,X=m)):b>=A?(I=u,W=c,H=S,O=m,u>=0?(v=d,E=l,L=p,R=h,Z=x,F=_,Y=y,X=f):(v=l,E=d,L=h,R=p,Z=_,F=x,Y=f,X=y)):(I=d,W=p,H=x,O=y,d>=0?(v=l,E=u,L=h,R=c,Z=_,F=S,Y=f,X=m):(v=u,E=l,L=c,R=h,Z=S,F=_,Y=m,X=f)),I===0)return null;const P=v/I,B=E/I,q=1/I,re=L-P*W,Te=R-B*W,Q=Z-P*H,fe=F-B*H,de=Y-P*O,me=X-B*O,pe=de*fe-me*Q,Ue=re*me-Te*de,tt=Q*Te-fe*re;if(r){if(pe<0||Ue<0||tt<0)return null}else if((pe<0||Ue<0||tt<0)&&(pe>0||Ue>0||tt>0))return null;const Fe=pe+Ue+tt;if(Fe===0)return null;const Oe=q*(pe*W+Ue*H+tt*O);return(Fe>0?Oe<0:Oe>0)?null:this.at(Oe/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rc extends Wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.combine=nx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const z0=new Mt,Kr=new qp,Ll=new Ms,B0=new V,Dl=new V,Il=new V,Nl=new V,If=new V,Ul=new V,k0=new V,Fl=new V;class lt extends Kt{constructor(e=new Vt,n=new Rc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ul.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const d=a[l],h=s[l];d!==0&&(If.fromBufferAttribute(h,e),o?Ul.addScaledVector(If,d):Ul.addScaledVector(If.sub(n),d))}n.add(Ul)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(s),Kr.copy(e.ray).recast(e.near),!(Ll.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(Ll,B0)===null||Kr.origin.distanceToSquared(B0)>(e.far-e.near)**2))&&(z0.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(z0),!(i.boundingBox!==null&&Kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Kr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,c=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,S=c.length;_<S;_++){const x=c[_],f=o[x.materialIndex],m=Math.max(x.start,p.start),y=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let M=m,b=y;M<b;M+=3){const A=a.getX(M),v=a.getX(M+1),E=a.getX(M+2);r=Ol(this,f,e,i,u,d,h,A,v,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let x=_,f=S;x<f;x+=3){const m=a.getX(x),y=a.getX(x+1),M=a.getX(x+2);r=Ol(this,o,e,i,u,d,h,m,y,M),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,S=c.length;_<S;_++){const x=c[_],f=o[x.materialIndex],m=Math.max(x.start,p.start),y=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let M=m,b=y;M<b;M+=3){const A=M,v=M+1,E=M+2;r=Ol(this,f,e,i,u,d,h,A,v,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let x=_,f=S;x<f;x+=3){const m=x,y=x+1,M=x+2;r=Ol(this,o,e,i,u,d,h,m,y,M),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}}}function C1(t,e,n,i,r,s,o,a){let l;if(e.side===Vn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===hs,a),l===null)return null;Fl.copy(a),Fl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Fl);return u<n.near||u>n.far?null:{distance:u,point:Fl.clone(),object:t}}function Ol(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,Dl),t.getVertexPosition(l,Il),t.getVertexPosition(u,Nl);const d=C1(t,e,n,i,Dl,Il,Nl,k0);if(d){const h=new V;pi.getBarycoord(k0,Dl,Il,Nl,h),r&&(d.uv=pi.getInterpolatedAttribute(r,a,l,u,h,new ke)),s&&(d.uv1=pi.getInterpolatedAttribute(s,a,l,u,h,new ke)),o&&(d.normal=pi.getInterpolatedAttribute(o,a,l,u,h,new V),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const c={a,b:l,c:u,normal:new V,materialIndex:0};pi.getNormal(Dl,Il,Nl,c.normal),d.face=c,d.barycoord=h}return d}class Tx extends Sn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=cn,d=cn,h,c){super(null,o,a,l,u,d,r,s,h,c),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class G0 extends Dn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zs=new Mt,H0=new Mt,zl=[],V0=new Vr,P1=new Mt,Xo=new lt,qo=new Ms;class Nf extends lt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new G0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,P1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Vr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,zs),V0.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(V0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,zs),qo.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(qo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qo.copy(this.boundingSphere),qo.applyMatrix4(i),e.ray.intersectsSphere(qo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,zs),H0.multiplyMatrices(i,zs),Xo.matrixWorld=H0,Xo.raycast(e,zl);for(let o=0,a=zl.length;o<a;o++){const l=zl[o];l.instanceId=s,l.object=this,n.push(l)}zl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new G0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tx(new Float32Array(r*this.count),r,this.count,kp,Ri));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zr=new Ms,L1=new ke(.5,.5),Bl=new V;class ka{constructor(e=new yr,n=new yr,i=new yr,r=new yr,s=new yr,o=new yr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ci,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],d=s[4],h=s[5],c=s[6],p=s[7],_=s[8],S=s[9],x=s[10],f=s[11],m=s[12],y=s[13],M=s[14],b=s[15];if(r[0].setComponents(u-o,p-d,f-_,b-m).normalize(),r[1].setComponents(u+o,p+d,f+_,b+m).normalize(),r[2].setComponents(u+a,p+h,f+S,b+y).normalize(),r[3].setComponents(u-a,p-h,f-S,b-y).normalize(),i)r[4].setComponents(l,c,x,M).normalize(),r[5].setComponents(u-l,p-c,f-x,b-M).normalize();else if(r[4].setComponents(u-l,p-c,f-x,b-M).normalize(),n===Ci)r[5].setComponents(u+l,p+c,f+x,b+M).normalize();else if(n===Ba)r[5].setComponents(l,c,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);const n=L1.distanceTo(e.center);return Zr.radius=.7071067811865476+n,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Bl.x=r.normal.x>0?e.max.x:e.min.x,Bl.y=r.normal.y>0?e.max.y:e.min.y,Bl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const W0=new Mt;class Yp{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];W0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ka),i[r].setFromProjectionMatrix(W0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new ka),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Yp().copy(this)}}class $p extends Wr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const sc=new V,oc=new V,X0=new Mt,Yo=new qp,kl=new Ms,Uf=new V,q0=new V;class Ax extends Kt{constructor(e=new Vt,n=new $p){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)sc.fromBufferAttribute(n,r-1),oc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=sc.distanceTo(oc);e.setAttribute("lineDistance",new vt(i,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(r),kl.radius+=s,e.ray.intersectsSphere(kl)===!1)return;X0.copy(r).invert(),Yo.copy(e.ray).applyMatrix4(X0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,d=i.index,c=i.attributes.position;if(d!==null){const p=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let S=p,x=_-1;S<x;S+=u){const f=d.getX(S),m=d.getX(S+1),y=Gl(this,e,Yo,l,f,m,S);y&&n.push(y)}if(this.isLineLoop){const S=d.getX(_-1),x=d.getX(p),f=Gl(this,e,Yo,l,S,x,_-1);f&&n.push(f)}}else{const p=Math.max(0,o.start),_=Math.min(c.count,o.start+o.count);for(let S=p,x=_-1;S<x;S+=u){const f=Gl(this,e,Yo,l,S,S+1,S);f&&n.push(f)}if(this.isLineLoop){const S=Gl(this,e,Yo,l,_-1,p,_-1);S&&n.push(S)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Gl(t,e,n,i,r,s,o){const a=t.geometry.attributes.position;if(sc.fromBufferAttribute(a,r),oc.fromBufferAttribute(a,s),n.distanceSqToSegment(sc,oc,Uf,q0)>i)return;Uf.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(Uf);if(!(u<e.near||u>e.far))return{distance:u,point:q0.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const Y0=new V,$0=new V;class D1 extends Ax{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)Y0.fromBufferAttribute(n,r),$0.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Y0.distanceTo($0);e.setAttribute("lineDistance",new vt(i,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bx extends Wr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const K0=new Mt,Rh=new qp,Hl=new Ms,Vl=new V;class Rx extends Kt{constructor(e=new Vt,n=new bx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(r),Hl.radius+=s,e.ray.intersectsSphere(Hl)===!1)return;K0.copy(r).invert(),Rh.copy(e.ray).applyMatrix4(K0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const c=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=c,S=p;_<S;_++){const x=u.getX(_);Vl.fromBufferAttribute(h,x),Z0(Vl,x,l,r,e,n,this)}}else{const c=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=c,S=p;_<S;_++)Vl.fromBufferAttribute(h,_),Z0(Vl,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Z0(t,e,n,i,r,s,o){const a=Rh.distanceSqToPoint(t);if(a<n){const l=new V;Rh.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Cx extends Sn{constructor(e=[],n=vo,i,r,s,o,a,l,u,d){super(e,n,i,r,s,o,a,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wn extends Sn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xo extends Sn{constructor(e,n,i=Hi,r,s,o,a=cn,l=cn,u,d=zr,h=1){if(d!==zr&&d!==br)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:n,depth:h};super(c,r,s,o,a,l,d,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Px extends xo{constructor(e,n=Hi,i=vo,r,s,o=cn,a=cn,l,u=zr){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,n,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lx extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ms extends Vt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],d=[],h=[];let c=0,p=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(h,2));function _(S,x,f,m,y,M,b,A,v,E,I){const L=M/v,R=b/E,W=M/2,Z=b/2,F=A/2,H=v+1,Y=E+1;let X=0,O=0;const P=new V;for(let B=0;B<Y;B++){const q=B*R-Z;for(let re=0;re<H;re++){const Te=re*L-W;P[S]=Te*m,P[x]=q*y,P[f]=F,u.push(P.x,P.y,P.z),P[S]=0,P[x]=0,P[f]=A>0?1:-1,d.push(P.x,P.y,P.z),h.push(re/v),h.push(1-B/E),X+=1}}for(let B=0;B<E;B++)for(let q=0;q<v;q++){const re=c+q+H*B,Te=c+q+H*(B+1),Q=c+(q+1)+H*(B+1),fe=c+(q+1)+H*B;l.push(re,Te,fe),l.push(Te,Q,fe),O+=6}a.addGroup(p,O,I),p+=O,c+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Kp extends Vt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new V,d=new ke;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,c=3;h<=n;h++,c+=3){const p=i+h/n*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),d.x=(o[c]/e+1)/2,d.y=(o[c+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class gs extends Vt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const d=[],h=[],c=[],p=[];let _=0;const S=[],x=i/2;let f=0;m(),o===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(p,2));function m(){const M=new V,b=new V;let A=0;const v=(n-e)/i;for(let E=0;E<=s;E++){const I=[],L=E/s,R=L*(n-e)+e;for(let W=0;W<=r;W++){const Z=W/r,F=Z*l+a,H=Math.sin(F),Y=Math.cos(F);b.x=R*H,b.y=-L*i+x,b.z=R*Y,h.push(b.x,b.y,b.z),M.set(H,v,Y).normalize(),c.push(M.x,M.y,M.z),p.push(Z,1-L),I.push(_++)}S.push(I)}for(let E=0;E<r;E++)for(let I=0;I<s;I++){const L=S[I][E],R=S[I+1][E],W=S[I+1][E+1],Z=S[I][E+1];(e>0||I!==0)&&(d.push(L,R,Z),A+=3),(n>0||I!==s-1)&&(d.push(R,W,Z),A+=3)}u.addGroup(f,A,0),f+=A}function y(M){const b=_,A=new ke,v=new V;let E=0;const I=M===!0?e:n,L=M===!0?1:-1;for(let W=1;W<=r;W++)h.push(0,x*L,0),c.push(0,L,0),p.push(.5,.5),_++;const R=_;for(let W=0;W<=r;W++){const F=W/r*l+a,H=Math.cos(F),Y=Math.sin(F);v.x=I*Y,v.y=x*L,v.z=I*H,h.push(v.x,v.y,v.z),c.push(0,L,0),A.x=H*.5+.5,A.y=Y*.5*L+.5,p.push(A.x,A.y),_++}for(let W=0;W<r;W++){const Z=b+W,F=R+W;M===!0?d.push(F,F+1,Z):d.push(F+1,F,Z),E+=3}u.addGroup(f,E,M===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yo extends gs{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new yo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zp extends Vt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),d(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const y=new V,M=new V,b=new V;for(let A=0;A<n.length;A+=3)p(n[A+0],y),p(n[A+1],M),p(n[A+2],b),l(y,M,b,m)}function l(m,y,M,b){const A=b+1,v=[];for(let E=0;E<=A;E++){v[E]=[];const I=m.clone().lerp(M,E/A),L=y.clone().lerp(M,E/A),R=A-E;for(let W=0;W<=R;W++)W===0&&E===A?v[E][W]=I:v[E][W]=I.clone().lerp(L,W/R)}for(let E=0;E<A;E++)for(let I=0;I<2*(A-E)-1;I++){const L=Math.floor(I/2);I%2===0?(c(v[E][L+1]),c(v[E+1][L]),c(v[E][L])):(c(v[E][L+1]),c(v[E+1][L+1]),c(v[E+1][L]))}}function u(m){const y=new V;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(m),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function d(){const m=new V;for(let y=0;y<s.length;y+=3){m.x=s[y+0],m.y=s[y+1],m.z=s[y+2];const M=x(m)/2/Math.PI+.5,b=f(m)/Math.PI+.5;o.push(M,1-b)}_(),h()}function h(){for(let m=0;m<o.length;m+=6){const y=o[m+0],M=o[m+2],b=o[m+4],A=Math.max(y,M,b),v=Math.min(y,M,b);A>.9&&v<.1&&(y<.2&&(o[m+0]+=1),M<.2&&(o[m+2]+=1),b<.2&&(o[m+4]+=1))}}function c(m){s.push(m.x,m.y,m.z)}function p(m,y){const M=m*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function _(){const m=new V,y=new V,M=new V,b=new V,A=new ke,v=new ke,E=new ke;for(let I=0,L=0;I<s.length;I+=9,L+=6){m.set(s[I+0],s[I+1],s[I+2]),y.set(s[I+3],s[I+4],s[I+5]),M.set(s[I+6],s[I+7],s[I+8]),A.set(o[L+0],o[L+1]),v.set(o[L+2],o[L+3]),E.set(o[L+4],o[L+5]),b.copy(m).add(y).add(M).divideScalar(3);const R=x(b);S(A,L+0,m,R),S(v,L+2,y,R),S(E,L+4,M,R)}}function S(m,y,M,b){b<0&&m.x===1&&(o[y]=m.x-1),M.x===0&&M.z===0&&(o[y]=b/2/Math.PI+.5)}function x(m){return Math.atan2(m.z,-m.x)}function f(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zp(e.vertices,e.indices,e.radius,e.detail)}}class Qp extends Zp{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Qp(e.radius,e.detail)}}class as extends Vt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,d=l+1,h=e/a,c=n/l,p=[],_=[],S=[],x=[];for(let f=0;f<d;f++){const m=f*c-o;for(let y=0;y<u;y++){const M=y*h-s;_.push(M,-m,0),S.push(0,0,1),x.push(y/a),x.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<a;m++){const y=m+u*f,M=m+u*(f+1),b=m+1+u*(f+1),A=m+1+u*f;p.push(y,M,A),p.push(M,b,A)}this.setIndex(p),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(S,3)),this.setAttribute("uv",new vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.width,e.height,e.widthSegments,e.heightSegments)}}class Jp extends Vt{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],d=[];let h=e;const c=(n-e)/r,p=new V,_=new ke;for(let S=0;S<=r;S++){for(let x=0;x<=i;x++){const f=s+x/i*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),u.push(0,0,1),_.x=(p.x/n+1)/2,_.y=(p.y/n+1)/2,d.push(_.x,_.y)}h+=c}for(let S=0;S<r;S++){const x=S*(i+1);for(let f=0;f<i;f++){const m=f+x,y=m,M=m+i+1,b=m+i+2,A=m+1;a.push(y,M,A),a.push(M,b,A)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Mn extends Vt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const d=[],h=new V,c=new V,p=[],_=[],S=[],x=[];for(let f=0;f<=i;f++){const m=[],y=f/i,M=o+y*a,b=e*Math.cos(M),A=Math.sqrt(e*e-b*b);let v=0;f===0&&o===0?v=.5/n:f===i&&l===Math.PI&&(v=-.5/n);for(let E=0;E<=n;E++){const I=E/n,L=r+I*s;h.x=-A*Math.cos(L),h.y=b,h.z=A*Math.sin(L),_.push(h.x,h.y,h.z),c.copy(h).normalize(),S.push(c.x,c.y,c.z),x.push(I+v,1-y),m.push(u++)}d.push(m)}for(let f=0;f<i;f++)for(let m=0;m<n;m++){const y=d[f][m+1],M=d[f][m],b=d[f+1][m],A=d[f+1][m+1];(f!==0||o>0)&&p.push(y,M,A),(f!==i-1||l<Math.PI)&&p.push(M,b,A)}this.setIndex(p),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(S,3)),this.setAttribute("uv",new vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class jp extends Vt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],d=[],h=[],c=new V,p=new V,_=new V;for(let S=0;S<=i;S++){const x=o+S/i*a;for(let f=0;f<=r;f++){const m=f/r*s;p.x=(e+n*Math.cos(x))*Math.cos(m),p.y=(e+n*Math.cos(x))*Math.sin(m),p.z=n*Math.sin(x),u.push(p.x,p.y,p.z),c.x=e*Math.cos(m),c.y=e*Math.sin(m),_.subVectors(p,c).normalize(),d.push(_.x,_.y,_.z),h.push(f/r),h.push(S/i)}}for(let S=1;S<=i;S++)for(let x=1;x<=r;x++){const f=(r+1)*S+x-1,m=(r+1)*(S-1)+x-1,y=(r+1)*(S-1)+x,M=(r+1)*S+x;l.push(f,m,M),l.push(m,y,M)}this.setIndex(l),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Mo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(Q0(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Q0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function bn(t){const e={};for(let n=0;n<t.length;n++){const i=Mo(t[n]);for(const r in i)e[r]=i[r]}return e}function Q0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function I1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Dx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Ga={clone:Mo,merge:bn};var N1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends Wr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N1,this.fragmentShader=U1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mo(e.uniforms),this.uniformsGroups=I1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(r.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new it().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ix extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xn extends Wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class F1 extends Wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$S,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class O1 extends Wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Cc extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class em extends Cc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Ff=new Mt,J0=new V,j0=new V;class Nx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;J0.setFromMatrixPosition(e.matrixWorld),n.position.copy(J0),j0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(j0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ff,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Ba||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(Ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wl=new V,Xl=new Ao,Ni=new V;class Ux extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wl,Xl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Wl,Xl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gr=new V,eg=new ke,tg=new ke;class Jn extends Ux{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=bh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ff*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bh*2*Math.atan(Math.tan(ff*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,n){return this.getViewBounds(e,eg,tg),n.subVectors(tg,eg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ff*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class z1 extends Nx{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Su extends Cc{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new z1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class tm extends Ux{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class B1 extends Nx{constructor(){super(new tm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ch extends Cc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new B1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class k1 extends Cc{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Bs=-90,ks=1;class Ph extends Kt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jn(Bs,ks,e,n);r.layers=this.layers,this.add(r);const s=new Jn(Bs,ks,e,n);s.layers=this.layers,this.add(s);const o=new Jn(Bs,ks,e,n);o.layers=this.layers,this.add(o);const a=new Jn(Bs,ks,e,n);a.layers=this.layers,this.add(a);const l=new Jn(Bs,ks,e,n);l.layers=this.layers,this.add(l);const u=new Jn(Bs,ks,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,d]=this.children,h=e.getRenderTarget(),c=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(h,c,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class G1 extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class H1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=V1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function V1(){this._document.hidden===!1&&this.reset()}function ng(t,e,n,i){const r=W1(i);switch(n){case lx:return t*e;case kp:return t*e/r.components*r.byteLength;case Gp:return t*e/r.components*r.byteLength;case ps:return t*e*2/r.components*r.byteLength;case Hp:return t*e*2/r.components*r.byteLength;case ux:return t*e*3/r.components*r.byteLength;case Bi:return t*e*4/r.components*r.byteLength;case Vp:return t*e*4/r.components*r.byteLength;case vu:case _u:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case xu:case yu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Qd:case jd:return Math.max(t,16)*Math.max(e,8)/4;case Zd:case Jd:return Math.max(t,8)*Math.max(e,8)/2;case eh:case th:case ih:case rh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case nh:case Ju:case sh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case oh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case lh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case uh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case ch:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case fh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case dh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case hh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case ph:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case mh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case gh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case vh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case _h:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case xh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case yh:case Mh:case Sh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Eh:case wh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ju:case Th:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function W1(t){switch(t){case jn:case rx:return{byteLength:1,components:1};case za:case sx:case Pn:return{byteLength:2,components:1};case zp:case Bp:return{byteLength:2,components:4};case Hi:case Op:case Ri:return{byteLength:4,components:1};case ox:case ax:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pp}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fx(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function X1(t){const e=new WeakMap;function n(a,l){const u=a.array,d=a.usage,h=u.byteLength,c=t.createBuffer();t.bindBuffer(l,c),t.bufferData(l,u,d),a.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const d=l.array,h=l.updateRanges;if(t.bindBuffer(u,a),h.length===0)t.bufferSubData(u,0,d);else{h.sort((p,_)=>p.start-_.start);let c=0;for(let p=1;p<h.length;p++){const _=h[c],S=h[p];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++c,h[c]=S)}h.length=c+1;for(let p=0,_=h.length;p<_;p++){const S=h[p];t.bufferSubData(u,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,j1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,oE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,aE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,mE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,vE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_E=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ME="gl_FragColor = linearToOutputTexel( gl_FragColor );",SE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,EE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,wE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,TE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,AE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,RE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,IE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,OE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,HE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,VE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,WE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,XE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$E=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,KE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,JE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ew=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tw=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sw=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ow=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,lw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cw=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pw=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_w=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Mw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ew=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ww=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Aw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Rw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Cw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Pw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Lw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Iw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Uw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ow=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Gw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ww=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$w=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,eT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,oT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_T=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,MT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ST=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ET=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ot={alphahash_fragment:q1,alphahash_pars_fragment:Y1,alphamap_fragment:$1,alphamap_pars_fragment:K1,alphatest_fragment:Z1,alphatest_pars_fragment:Q1,aomap_fragment:J1,aomap_pars_fragment:j1,batching_pars_vertex:eE,batching_vertex:tE,begin_vertex:nE,beginnormal_vertex:iE,bsdfs:rE,iridescence_fragment:sE,bumpmap_pars_fragment:oE,clipping_planes_fragment:aE,clipping_planes_pars_fragment:lE,clipping_planes_pars_vertex:uE,clipping_planes_vertex:cE,color_fragment:fE,color_pars_fragment:dE,color_pars_vertex:hE,color_vertex:pE,common:mE,defaultnormal_vertex:gE,displacementmap_pars_vertex:vE,displacementmap_vertex:_E,emissivemap_fragment:xE,emissivemap_pars_fragment:yE,colorspace_fragment:ME,colorspace_pars_fragment:SE,envmap_fragment:EE,envmap_common_pars_fragment:wE,envmap_pars_fragment:TE,envmap_pars_vertex:AE,envmap_physical_pars_fragment:OE,envmap_vertex:bE,fog_vertex:RE,fog_pars_vertex:CE,fog_fragment:PE,fog_pars_fragment:LE,gradientmap_pars_fragment:DE,lightmap_pars_fragment:IE,lights_lambert_fragment:NE,lights_lambert_pars_fragment:UE,lights_pars_begin:FE,lights_toon_fragment:zE,lights_toon_pars_fragment:BE,lights_phong_fragment:kE,lights_phong_pars_fragment:GE,lights_physical_fragment:HE,lights_physical_pars_fragment:VE,lights_fragment_begin:WE,lights_fragment_maps:XE,lights_fragment_end:qE,lightprobes_pars_fragment:YE,logdepthbuf_fragment:$E,logdepthbuf_pars_fragment:KE,logdepthbuf_pars_vertex:ZE,logdepthbuf_vertex:QE,map_fragment:JE,map_pars_fragment:jE,map_particle_fragment:ew,map_particle_pars_fragment:tw,metalnessmap_fragment:nw,metalnessmap_pars_fragment:iw,morphinstance_vertex:rw,morphcolor_vertex:sw,morphnormal_vertex:ow,morphtarget_pars_vertex:aw,morphtarget_vertex:lw,normal_fragment_begin:uw,normal_fragment_maps:cw,normal_pars_fragment:fw,normal_pars_vertex:dw,normal_vertex:hw,normalmap_pars_fragment:pw,clearcoat_normal_fragment_begin:mw,clearcoat_normal_fragment_maps:gw,clearcoat_pars_fragment:vw,iridescence_pars_fragment:_w,opaque_fragment:xw,packing:yw,premultiplied_alpha_fragment:Mw,project_vertex:Sw,dithering_fragment:Ew,dithering_pars_fragment:ww,roughnessmap_fragment:Tw,roughnessmap_pars_fragment:Aw,shadowmap_pars_fragment:bw,shadowmap_pars_vertex:Rw,shadowmap_vertex:Cw,shadowmask_pars_fragment:Pw,skinbase_vertex:Lw,skinning_pars_vertex:Dw,skinning_vertex:Iw,skinnormal_vertex:Nw,specularmap_fragment:Uw,specularmap_pars_fragment:Fw,tonemapping_fragment:Ow,tonemapping_pars_fragment:zw,transmission_fragment:Bw,transmission_pars_fragment:kw,uv_pars_fragment:Gw,uv_pars_vertex:Hw,uv_vertex:Vw,worldpos_vertex:Ww,background_vert:Xw,background_frag:qw,backgroundCube_vert:Yw,backgroundCube_frag:$w,cube_vert:Kw,cube_frag:Zw,depth_vert:Qw,depth_frag:Jw,distance_vert:jw,distance_frag:eT,equirect_vert:tT,equirect_frag:nT,linedashed_vert:iT,linedashed_frag:rT,meshbasic_vert:sT,meshbasic_frag:oT,meshlambert_vert:aT,meshlambert_frag:lT,meshmatcap_vert:uT,meshmatcap_frag:cT,meshnormal_vert:fT,meshnormal_frag:dT,meshphong_vert:hT,meshphong_frag:pT,meshphysical_vert:mT,meshphysical_frag:gT,meshtoon_vert:vT,meshtoon_frag:_T,points_vert:xT,points_frag:yT,shadow_vert:MT,shadow_frag:ST,sprite_vert:ET,sprite_frag:wT},Re={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Oi={basic:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:bn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:bn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:bn([Re.points,Re.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:bn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:bn([Re.common,Re.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:bn([Re.sprite,Re.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:bn([Re.common,Re.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:bn([Re.lights,Re.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Oi.physical={uniforms:bn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const ql={r:0,b:0,g:0},TT=new Mt,Ox=new it;Ox.set(-1,0,0,0,1,0,0,0,1);function AT(t,e,n,i,r,s){const o=new Ke(0);let a=r===!0?0:1,l,u,d=null,h=0,c=null;function p(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){const M=m.backgroundBlurriness>0;y=e.get(y,M)}return y}function _(m){let y=!1;const M=p(m);M===null?x(o,a):M&&M.isColor&&(x(M,1),y=!0);const b=t.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function S(m,y){const M=p(y);M&&M.isCubeTexture?(u===void 0&&(u=new lt(new ms(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Mo(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(TT.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Ox),u.material.toneMapped=ft.getTransfer(M.colorSpace)!==Et,(d!==M||h!==M.version||c!==t.toneMapping)&&(u.material.needsUpdate=!0,d=M,h=M.version,c=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new lt(new as(2,2),new Bn({name:"BackgroundMaterial",uniforms:Mo(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ft.getTransfer(M.colorSpace)!==Et,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||h!==M.version||c!==t.toneMapping)&&(l.material.needsUpdate=!0,d=M,h=M.version,c=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,y){m.getRGB(ql,Dx(t)),n.buffers.color.setClear(ql.r,ql.g,ql.b,y,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),a=y,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,x(o,a)},render:_,addToRenderList:S,dispose:f}}function bT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,o=!1;function a(R,W,Z,F,H){let Y=!1;const X=h(R,F,Z,W);s!==X&&(s=X,u(s.object)),Y=p(R,F,Z,H),Y&&_(R,F,Z,H),H!==null&&e.update(H,t.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(R,W,Z,F),H!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return t.createVertexArray()}function u(R){return t.bindVertexArray(R)}function d(R){return t.deleteVertexArray(R)}function h(R,W,Z,F){const H=F.wireframe===!0;let Y=i[W.id];Y===void 0&&(Y={},i[W.id]=Y);const X=R.isInstancedMesh===!0?R.id:0;let O=Y[X];O===void 0&&(O={},Y[X]=O);let P=O[Z.id];P===void 0&&(P={},O[Z.id]=P);let B=P[H];return B===void 0&&(B=c(l()),P[H]=B),B}function c(R){const W=[],Z=[],F=[];for(let H=0;H<n;H++)W[H]=0,Z[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:Z,attributeDivisors:F,object:R,attributes:{},index:null}}function p(R,W,Z,F){const H=s.attributes,Y=W.attributes;let X=0;const O=Z.getAttributes();for(const P in O)if(O[P].location>=0){const q=H[P];let re=Y[P];if(re===void 0&&(P==="instanceMatrix"&&R.instanceMatrix&&(re=R.instanceMatrix),P==="instanceColor"&&R.instanceColor&&(re=R.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;X++}return s.attributesNum!==X||s.index!==F}function _(R,W,Z,F){const H={},Y=W.attributes;let X=0;const O=Z.getAttributes();for(const P in O)if(O[P].location>=0){let q=Y[P];q===void 0&&(P==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),P==="instanceColor"&&R.instanceColor&&(q=R.instanceColor));const re={};re.attribute=q,q&&q.data&&(re.data=q.data),H[P]=re,X++}s.attributes=H,s.attributesNum=X,s.index=F}function S(){const R=s.newAttributes;for(let W=0,Z=R.length;W<Z;W++)R[W]=0}function x(R){f(R,0)}function f(R,W){const Z=s.newAttributes,F=s.enabledAttributes,H=s.attributeDivisors;Z[R]=1,F[R]===0&&(t.enableVertexAttribArray(R),F[R]=1),H[R]!==W&&(t.vertexAttribDivisor(R,W),H[R]=W)}function m(){const R=s.newAttributes,W=s.enabledAttributes;for(let Z=0,F=W.length;Z<F;Z++)W[Z]!==R[Z]&&(t.disableVertexAttribArray(Z),W[Z]=0)}function y(R,W,Z,F,H,Y,X){X===!0?t.vertexAttribIPointer(R,W,Z,H,Y):t.vertexAttribPointer(R,W,Z,F,H,Y)}function M(R,W,Z,F){S();const H=F.attributes,Y=Z.getAttributes(),X=W.defaultAttributeValues;for(const O in Y){const P=Y[O];if(P.location>=0){let B=H[O];if(B===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(B=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(B=R.instanceColor)),B!==void 0){const q=B.normalized,re=B.itemSize,Te=e.get(B);if(Te===void 0)continue;const Q=Te.buffer,fe=Te.type,de=Te.bytesPerElement,me=fe===t.INT||fe===t.UNSIGNED_INT||B.gpuType===Op;if(B.isInterleavedBufferAttribute){const pe=B.data,Ue=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,tt=B.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Fe=0;Fe<P.locationSize;Fe++)f(P.location+Fe,pe.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Fe=0;Fe<P.locationSize;Fe++)x(P.location+Fe);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let Fe=0;Fe<P.locationSize;Fe++)y(P.location+Fe,re/P.locationSize,fe,q,Ue*de,(tt+re/P.locationSize*Fe)*de,me)}else{if(B.isInstancedBufferAttribute){for(let pe=0;pe<P.locationSize;pe++)f(P.location+pe,B.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let pe=0;pe<P.locationSize;pe++)x(P.location+pe);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let pe=0;pe<P.locationSize;pe++)y(P.location+pe,re/P.locationSize,fe,q,re*de,re/P.locationSize*pe*de,me)}}else if(X!==void 0){const q=X[O];if(q!==void 0)switch(q.length){case 2:t.vertexAttrib2fv(P.location,q);break;case 3:t.vertexAttrib3fv(P.location,q);break;case 4:t.vertexAttrib4fv(P.location,q);break;default:t.vertexAttrib1fv(P.location,q)}}}}m()}function b(){I();for(const R in i){const W=i[R];for(const Z in W){const F=W[Z];for(const H in F){const Y=F[H];for(const X in Y)d(Y[X].object),delete Y[X];delete F[H]}}delete i[R]}}function A(R){if(i[R.id]===void 0)return;const W=i[R.id];for(const Z in W){const F=W[Z];for(const H in F){const Y=F[H];for(const X in Y)d(Y[X].object),delete Y[X];delete F[H]}}delete i[R.id]}function v(R){for(const W in i){const Z=i[W];for(const F in Z){const H=Z[F];if(H[R.id]===void 0)continue;const Y=H[R.id];for(const X in Y)d(Y[X].object),delete Y[X];delete H[R.id]}}}function E(R){for(const W in i){const Z=i[W],F=R.isInstancedMesh===!0?R.id:0,H=Z[F];if(H!==void 0){for(const Y in H){const X=H[Y];for(const O in X)d(X[O].object),delete X[O];delete H[Y]}delete Z[F],Object.keys(Z).length===0&&delete i[W]}}}function I(){L(),o=!0,s!==r&&(s=r,u(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:L,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:x,disableUnusedAttributes:m}}function RT(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,d){d!==0&&(t.drawArraysInstanced(i,l,u,d),n.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let c=0;for(let p=0;p<d;p++)c+=u[p];n.update(c,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function CT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==Bi&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const E=v===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==jn&&v!==Ri&&!E&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const d=l(u);d!==u&&(je("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:A}}function PT(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new yr,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,c){const p=h.length!==0||c||i!==0||r;return r=c,i=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,c){n=d(h,c,0)},this.setState=function(h,c,p){const _=h.clippingPlanes,S=h.clipIntersection,x=h.clipShadows,f=t.get(h);if(!r||_===null||_.length===0||s&&!x)s?d(null):u();else{const m=s?0:i,y=m*4;let M=f.clippingState||null;l.value=M,M=d(_,c,y,p);for(let b=0;b!==y;++b)M[b]=n[b];f.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,c,p,_){const S=h!==null?h.length:0;let x=null;if(S!==0){if(x=l.value,_!==!0||x===null){const f=p+S*4,m=c.matrixWorldInverse;a.getNormalMatrix(m),(x===null||x.length<f)&&(x=new Float32Array(f));for(let y=0,M=p;y!==S;++y,M+=4)o.copy(h[y]).applyMatrix4(m,a),o.normal.toArray(x,M),x[M+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,x}}class nm extends Ln{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Cx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ms(5,5,5),s=new Bn({name:"CubemapFromEquirect",uniforms:Mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:ss});s.uniforms.tEquirect.value=n;const o=new lt(r,s),a=n.minFilter;return n.minFilter===Ar&&(n.minFilter=On),new Ph(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const ig=256,LT=3,DT=20,zx=256,Bx=16,IT=3,NT=new V,UT=new Ke;class ac{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ph(1,10,null),this._boxMesh=new lt(new ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=NT}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,c=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(UT));const x=new Ph(i,r,d);return x.position.copy(a),x.update(l,e),l.autoClear=h,l.autoClearColor=c,l.autoClearDepth=p,l.autoClearStencil=_,e.background=S,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=og(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(ig,a1(e))}_fromTexture(e,n){e.mapping===vo||e.mapping===Oa?this._setSize(e.image.length===0?ig:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=rg(e,!1,!1),i=Math.log2(e)-LT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===vo||e.mapping===Oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=og()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=FT(),this._integrationMaterial=OT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Bx);for(let o=0;o<=i;o++){const a=ac.lodToRoughness(o,i);if(o>i-IT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(zx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=zT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function rg(t,e,n){return new nm(t,{minFilter:Ar,generateMipmaps:e,type:Pn,colorSpace:ec,depthBuffer:n})}function $a(t,e,n){return new Bn({name:t,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:n,side:Vn,blending:ss,depthTest:!1,depthWrite:!1})}function FT(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function OT(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zT(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${DT}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function sg(){return $a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function og(){return $a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function BT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(c,p=!1){return c==null?null:p?o(c):s(c)}function s(c){if(c&&c.isTexture){const p=c.mapping;if(p===af||p===lf)if(e.has(c)){const _=e.get(c).texture;return a(_,c.mapping)}else{const _=c.image;if(_&&_.height>0){const S=new nm(_.height);return S.fromEquirectangularTexture(t,c),e.set(c,S),c.addEventListener("dispose",u),a(S.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){const p=c.mapping,_=p===af||p===lf,S=p===vo||p===Oa;if(_||S){let x=n.get(c);const f=x!==void 0?x.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return i===null&&(i=new ac(t)),x=_?i.fromEquirectangular(c,x):i.fromCubemap(c,x),x.texture.pmremVersion=c.pmremVersion,n.set(c,x),x.texture;if(x!==void 0)return x.texture;{const m=c.image;return _&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new ac(t)),x=_?i.fromEquirectangular(c):i.fromCubemap(c),x.texture.pmremVersion=c.pmremVersion,n.set(c,x),c.addEventListener("dispose",d),x.texture):null}}}return c}function a(c,p){return p===af?c.mapping=vo:p===lf&&(c.mapping=Oa),c}function l(c){let p=0;const _=6;for(let S=0;S<_;S++)c[S]!==void 0&&p++;return p===_}function u(c){const p=c.target;p.removeEventListener("dispose",u);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function d(c){const p=c.target;p.removeEventListener("dispose",d);const _=n.get(p);_!==void 0&&(n.delete(p),_.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function kT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Mu("WebGLRenderer: "+i+" extension not supported."),r}}}function GT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);const S=s.get(_);S&&(e.remove(S),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function u(_,S){return r[S.id]!==void 0||(S.addEventListener("dispose",a),r[S.id]=new WeakRef(S),o.register(S,S.id,S),n.memory.geometries++),S}function d(_){const S=_.attributes;for(const x in S)e.update(S[x],t.ARRAY_BUFFER)}function h(_){const S=_.index,x=_.attributes.position;let f=0;if(x===void 0)return;const m=S!==null?S.array.length:x.array.length/3-1,y=x.count>=65535?Sx:Mx,M=new y(Math.ceil(m/3)*6,1),b=M.array;if(S!==null){const v=S.array;f=S.version;for(let E=0,I=0;E<m;E+=3){const L=v[E+0],R=v[E+1],W=v[E+2];b[I++]=L,b[I++]=R,b[I++]=R,b[I++]=W,b[I++]=W,b[I++]=L}}else{f=x.version;for(let v=0,E=0;v<m;v+=3){const I=v+0,L=v+1,R=v+2;b[E++]=I,b[E++]=L,b[E++]=L,b[E++]=R,b[E++]=R,b[E++]=I}}M.version=f;const A=s.get(_);A&&e.remove(A),s.set(_,M)}function c(_){const S=s.get(_);if(S){const x=_.index;x!==null&&S.version<x.version&&h(_)}else h(_);return s.get(_)}function p(){for(const _ in r){const S=r[_].deref();S!==void 0&&l(S)}}return{get:u,update:d,getWireframeAttribute:c,dispose:p}}function HT(t,e,n){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,c){t.drawElements(i,c,s,h*o),n.update(c,i,1)}function u(h,c,p){p!==0&&(t.drawElementsInstanced(i,c,s,h*o,p),n.update(c,i,p))}function d(h,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,h,0,p);let S=0;for(let x=0;x<p;x++)S+=c[x];n.update(S,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function VT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function WT(t,e,n){const i=new WeakMap,r=new Ot;function s(o,a,l){const u=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let c=i.get(a);if(c===void 0||c.count!==h){let L=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",L)};var p=L;c!==void 0&&c.texture.dispose();const _=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),S===!0&&(M=2),x===!0&&(M=3);let b=a.attributes.position.count*M,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const v=new Float32Array(b*A*4*h),E=new vx(v,b,A,h);E.type=Ri,E.needsUpdate=!0;const I=M*4;for(let R=0;R<h;R++){const W=f[R],Z=m[R],F=y[R],H=b*A*4*R;for(let Y=0;Y<W.count;Y++){const X=Y*I;_===!0&&(r.fromBufferAttribute(W,Y),v[H+X+0]=r.x,v[H+X+1]=r.y,v[H+X+2]=r.z,v[H+X+3]=0),S===!0&&(r.fromBufferAttribute(Z,Y),v[H+X+4]=r.x,v[H+X+5]=r.y,v[H+X+6]=r.z,v[H+X+7]=0),x===!0&&(r.fromBufferAttribute(F,Y),v[H+X+8]=r.x,v[H+X+9]=r.y,v[H+X+10]=r.z,v[H+X+11]=F.itemSize===4?r.w:1)}}c={count:h,texture:E,size:new ke(b,A)},i.set(a,c),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let _=0;for(let x=0;x<u.length;x++)_+=u[x];const S=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",S),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",c.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",c.size)}return{update:s}}function XT(t,e,n,i,r){let s=new WeakMap;function o(u){const d=r.render.frame,h=u.geometry,c=e.get(u,h);if(s.get(c)!==d&&(e.update(c),s.set(c,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==d&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,d))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==d&&(p.update(),s.set(p,d))}return c}function a(){s=new WeakMap}function l(u){const d=u.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:o,dispose:a}}const qT={[Lp]:"LINEAR_TONE_MAPPING",[Dp]:"REINHARD_TONE_MAPPING",[Ip]:"CINEON_TONE_MAPPING",[Ac]:"ACES_FILMIC_TONE_MAPPING",[Up]:"AGX_TONE_MAPPING",[Fp]:"NEUTRAL_TONE_MAPPING",[Np]:"CUSTOM_TONE_MAPPING"};function YT(t,e,n,i,r,s){const o=new Ln(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const d=new Vt;d.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new vt([0,2,0,0,2,0],2));const h=new Ix({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new lt(d,h),p=new tm(-1,1,1,-1,0,1);let _=null,S=null,x=!1,f,m=null,y=[],M=!1;this.setSize=function(b,A){o.setSize(b,A),a!==null&&a.setSize(b,A),l!==null&&l.setSize(b,A);for(let v=0;v<y.length;v++){const E=y[v];E.setSize&&E.setSize(b,A)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;const A=o.width,v=o.height;y.length>0&&a===null&&(a=new Ln(A,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(A,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&y.some(I=>I.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&u===null&&(u=new xo(A,v),s===!0&&(u.format=br,u.type=_o)),o.dispose(),o.depthTexture=E?u:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let I=0;I<y.length;I++){const L=y[I];L.setSize&&L.setSize(A,v),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(u)}},this.begin=function(b,A){if(x||b.toneMapping===rr&&y.length===0)return!1;if(m=A,A!==null){const v=A.width,E=A.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return M===!1&&b.setRenderTarget(o),f=b.toneMapping,b.toneMapping=rr,!0},this.hasRenderPass=function(){return M},this.end=function(b,A){b.toneMapping=f,x=!0;let v=o,E=a;for(let I=0;I<y.length;I++){const L=y[I];L.enabled!==!1&&(L.render(b,E,v,A),L.needsSwap!==!1&&(v=E,E=E===a?l:a))}if(_!==b.outputColorSpace||S!==b.toneMapping){_=b.outputColorSpace,S=b.toneMapping,h.defines={},ft.getTransfer(_)===Et&&(h.defines.SRGB_TRANSFER="");const I=qT[S];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(m),b.render(c,p),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),d.dispose(),h.dispose()}}const kx=new Sn,Gx=new xo(1,1),Hx=new Px(1),Vx=new vx,Wx=new h1,Xx=new Cx,ag=[],lg=[],ug=new Float32Array(16),cg=new Float32Array(9),fg=new Float32Array(4);function bo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=ag[r];if(s===void 0&&(s=new Float32Array(r),ag[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function en(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function tn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Pc(t,e){let n=lg[e];n===void 0&&(n=new Int32Array(e),lg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function $T(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function KT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;t.uniform2fv(this.addr,e),tn(n,e)}}function ZT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(en(n,e))return;t.uniform3fv(this.addr,e),tn(n,e)}}function QT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;t.uniform4fv(this.addr,e),tn(n,e)}}function JT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(en(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),tn(n,e)}else{if(en(n,i))return;fg.set(i),t.uniformMatrix2fv(this.addr,!1,fg),tn(n,i)}}function jT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(en(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),tn(n,e)}else{if(en(n,i))return;cg.set(i),t.uniformMatrix3fv(this.addr,!1,cg),tn(n,i)}}function eA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(en(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),tn(n,e)}else{if(en(n,i))return;ug.set(i),t.uniformMatrix4fv(this.addr,!1,ug),tn(n,i)}}function tA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function nA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;t.uniform2iv(this.addr,e),tn(n,e)}}function iA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(en(n,e))return;t.uniform3iv(this.addr,e),tn(n,e)}}function rA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;t.uniform4iv(this.addr,e),tn(n,e)}}function sA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function oA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;t.uniform2uiv(this.addr,e),tn(n,e)}}function aA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(en(n,e))return;t.uniform3uiv(this.addr,e),tn(n,e)}}function lA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;t.uniform4uiv(this.addr,e),tn(n,e)}}function Lc(t){return t.version===0&&(t.compareFunction=dx,t.needsUpdate=!0),t}function uA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Lc(Gx):s=kx,n.setTexture2D(e||s,r)}function cA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Wx,r)}function fA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Lc(Hx):s=Xx,n.setTextureCube(e||s,r)}function dA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Vx,r)}function hA(t){switch(t){case 5126:return $T;case 35664:return KT;case 35665:return ZT;case 35666:return QT;case 35674:return JT;case 35675:return jT;case 35676:return eA;case 5124:case 35670:return tA;case 35667:case 35671:return nA;case 35668:case 35672:return iA;case 35669:case 35673:return rA;case 5125:return sA;case 36294:return oA;case 36295:return aA;case 36296:return lA;case 35678:case 36198:case 36298:case 36306:case 35682:return uA;case 35679:case 36299:case 36307:return cA;case 35680:case 36300:case 36308:case 36293:return fA;case 36289:case 36303:case 36311:case 36292:return dA}}function pA(t,e){t.uniform1fv(this.addr,e)}function mA(t,e){const n=bo(e,this.size,2);t.uniform2fv(this.addr,n)}function gA(t,e){const n=bo(e,this.size,3);t.uniform3fv(this.addr,n)}function vA(t,e){const n=bo(e,this.size,4);t.uniform4fv(this.addr,n)}function _A(t,e){const n=bo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function xA(t,e){const n=bo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function yA(t,e){const n=bo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function MA(t,e){t.uniform1iv(this.addr,e)}function SA(t,e){t.uniform2iv(this.addr,e)}function EA(t,e){t.uniform3iv(this.addr,e)}function wA(t,e){t.uniform4iv(this.addr,e)}function TA(t,e){t.uniform1uiv(this.addr,e)}function AA(t,e){t.uniform2uiv(this.addr,e)}function bA(t,e){t.uniform3uiv(this.addr,e)}function RA(t,e){t.uniform4uiv(this.addr,e)}function CA(t,e,n){const i=this.cache,r=e.length,s=Pc(n,r);en(i,s)||(t.uniform1iv(this.addr,s),tn(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Lc(Gx):o=kx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function PA(t,e,n){const i=this.cache,r=e.length,s=Pc(n,r);en(i,s)||(t.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Wx,s[o])}function LA(t,e,n){const i=this.cache,r=e.length,s=Pc(n,r);en(i,s)||(t.uniform1iv(this.addr,s),tn(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Lc(Hx):o=Xx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function DA(t,e,n){const i=this.cache,r=e.length,s=Pc(n,r);en(i,s)||(t.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Vx,s[o])}function IA(t){switch(t){case 5126:return pA;case 35664:return mA;case 35665:return gA;case 35666:return vA;case 35674:return _A;case 35675:return xA;case 35676:return yA;case 5124:case 35670:return MA;case 35667:case 35671:return SA;case 35668:case 35672:return EA;case 35669:case 35673:return wA;case 5125:return TA;case 36294:return AA;case 36295:return bA;case 36296:return RA;case 35678:case 36198:case 36298:case 36306:case 35682:return CA;case 35679:case 36299:case 36307:return PA;case 35680:case 36300:case 36308:case 36293:return LA;case 36289:case 36303:case 36311:case 36292:return DA}}class NA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=hA(n.type)}}class UA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=IA(n.type)}}class FA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Of=/(\w+)(\])?(\[|\.)?/g;function dg(t,e){t.seq.push(e),t.map[e.id]=e}function OA(t,e,n){const i=t.name,r=i.length;for(Of.lastIndex=0;;){const s=Of.exec(i),o=Of.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){dg(n,u===void 0?new NA(a,t,e):new UA(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new FA(a),dg(n,h)),n=h}}}class Eu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);OA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function hg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const zA=37297;let BA=0;function kA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const pg=new it;function GA(t){ft._getMatrix(pg,ft.workingColorSpace,t);const e=`mat3( ${pg.elements.map(n=>n.toFixed(4))} )`;switch(ft.getTransfer(t)){case tc:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function mg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+kA(t.getShaderSource(e),a)}else return s}function HA(t,e){const n=GA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const VA={[Lp]:"Linear",[Dp]:"Reinhard",[Ip]:"Cineon",[Ac]:"ACESFilmic",[Up]:"AgX",[Fp]:"Neutral",[Np]:"Custom"};function WA(t,e){const n=VA[e];return n===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Yl=new V;function XA(){ft.getLuminanceCoefficients(Yl);const t=Yl.x.toFixed(4),e=Yl.y.toFixed(4),n=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function YA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function $A(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function ia(t){return t!==""}function gg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const KA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(t){return t.replace(KA,ZA)}function ZA(t,e){const n=ot[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lh(n)}const QA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _g(t){return t.replace(QA,JA)}function JA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const jA={[gu]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};function eb(t){return jA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tb={[Oa]:"ENVMAP_MODE_REFRACTION"};function nb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":tb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ib={[nx]:"ENVMAP_BLENDING_MULTIPLY",[XS]:"ENVMAP_BLENDING_MIX",[qS]:"ENVMAP_BLENDING_ADD"};function rb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":ib[t.combine]||"ENVMAP_BLENDING_NONE"}function sb(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=eb(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=nb(n),h=rb(n),c=qA(n),p=YA(s),_=r.createProgram();let S,x,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(ia).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(ia).join(`
`),x.length>0&&(x+=`
`)):(S=[xg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),x=[xg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==rr?"#define TONE_MAPPING":"",n.toneMapping!==rr?ot.tonemapping_pars_fragment:"",n.toneMapping!==rr?WA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,HA("linearToOutputTexel",n.outputColorSpace),XA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ia).join(`
`)),o=Lh(o),o=gg(o,n),o=vg(o,n),a=Lh(a),a=gg(a,n),a=vg(a,n),o=_g(o),a=_g(a),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",n.glslVersion===S0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===S0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const m=f+S+o,y=f+x+a,M=hg(r,r.VERTEX_SHADER,m),b=hg(r,r.FRAGMENT_SHADER,y);r.attachShader(_,M),r.attachShader(_,b),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(L){if(t.debug.checkShaderErrors){const R=r.getProgramInfoLog(_)||"",W=r.getShaderInfoLog(M)||"",Z=r.getShaderInfoLog(b)||"",F=R.trim(),H=W.trim(),Y=Z.trim();let X=!0,O=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(X=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,M,b);else{const P=mg(r,M,"vertex"),B=mg(r,b,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+P+`
`+B)}else F!==""?je("WebGLProgram: Program Info Log:",F):(H===""||Y==="")&&(O=!1);O&&(L.diagnostics={runnable:X,programLog:F,vertexShader:{log:H,prefix:S},fragmentShader:{log:Y,prefix:x}})}r.deleteShader(M),r.deleteShader(b),v=new Eu(r,_),E=$A(r,_)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(_,zA)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=BA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=b,this}let ob=0;class ab{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new lb(e),n.set(e,i)),i}}class lb{constructor(e){this.id=ob++,this.code=e,this.usedTimes=0}}function ub(t){return t===ps||t===Ju||t===ju}function cb(t,e,n,i,r,s){const o=new _x,a=new ab,l=new Set,u=[],d=new Map,h=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,E,I,L,R,W){const Z=L.fog,F=R.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=e.get(v.envMap||H,Y),O=c[v.type];let P=i.precision;v.precision!==null&&(P=i.getMaxPrecision(v.precision),P!==v.precision&&je("WebGLProgram.getParameters:",v.precision,"not supported, using",P,"instead."));const B=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,q=B!==void 0?B.length:0;let re=0;F.morphAttributes.position!==void 0&&(re=1),F.morphAttributes.normal!==void 0&&(re=2),F.morphAttributes.color!==void 0&&(re=3);let Te,Q,fe,de;if(O){const we=Oi[O];Te=we.vertexShader,Q=we.fragmentShader}else{Te=v.vertexShader,Q=v.fragmentShader;const we=a.getVertexShaderStage(v),et=a.getFragmentShaderStage(v);a.update(v,we,et),fe=we.id,de=et.id}const me=t.getRenderTarget(),pe=t.state.buffers.depth.getReversed(),Ue=R.isInstancedMesh===!0,tt=R.isBatchedMesh===!0,Fe=!!v.map,Oe=!!v.matcap,ze=!!X,Ze=ze&&X.isPMREMTexture===!0,wt=!!v.aoMap,_t=!!v.lightMap,Qe=!!v.bumpMap&&v.wireframe===!1,rt=!!v.normalMap,Nt=!!v.displacementMap,St=!!v.emissiveMap,be=!!v.metalnessMap,De=!!v.roughnessMap,He=v.anisotropy>0,N=v.clearcoat>0,qe=v.diffuseRoughness>0,We=v.dispersion>0,Ye=v.retroreflectivity>0,ve=v.iridescence>0,nt=v.sheen>0,Se=v.transmission>0,Le=He&&!!v.anisotropyMap,C=N&&!!v.clearcoatMap,T=N&&!!v.clearcoatNormalMap,K=N&&!!v.clearcoatRoughnessMap,ue=qe&&!!v.diffuseRoughnessMap,te=ve&&!!v.iridescenceMap,ge=ve&&!!v.iridescenceThicknessMap,xe=nt&&!!v.sheenColorMap,ee=nt&&!!v.sheenRoughnessMap,ne=!!v.specularMap,_e=!!v.specularColorMap,U=!!v.specularIntensityMap,ie=Se&&!!v.transmissionMap,j=Se&&!!v.thicknessMap,k=!!v.gradientMap,$=!!v.alphaMap,J=v.alphaTest>0,se=!!v.alphaHash,Ee=!!v.extensions;let oe=rr;v.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(oe=t.toneMapping);const he=Ze?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ve={shaderID:O,shaderType:v.type,shaderName:v.name,vertexShader:Te,fragmentShader:Q,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:de,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:P,batching:tt,batchingColor:tt&&R._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&R.instanceColor!==null,instancingMorph:Ue&&R.morphTexture!==null,outputColorSpace:me===null?t.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Fe,matcap:Oe,envMap:ze,envMapMode:ze&&X.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?he.length-1:null,envMapSize:Ze?he[0].width:null,aoMap:wt,lightMap:_t,bumpMap:Qe,normalMap:rt,displacementMap:Nt,emissiveMap:St,normalMapObjectSpace:rt&&v.normalMapType===KS,normalMapTangentSpace:rt&&v.normalMapType===Ah,packedNormalMap:rt&&v.normalMapType===Ah&&ub(v.normalMap.format),metalnessMap:be,roughnessMap:De,anisotropy:He,anisotropyMap:Le,clearcoat:N,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:qe,diffuseRoughnessMap:ue,dispersion:We,retroreflection:Ye,iridescence:ve,iridescenceMap:te,iridescenceThicknessMap:ge,sheen:nt,sheenColorMap:xe,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:_e,specularIntensityMap:U,transmission:Se,transmissionMap:ie,thicknessMap:j,gradientMap:k,opaque:v.transparent===!1&&v.blending===va&&v.alphaToCoverage===!1,alphaMap:$,alphaTest:J,alphaHash:se,combine:v.combine,mapUv:Fe&&p(v.map.channel),aoMapUv:wt&&p(v.aoMap.channel),lightMapUv:_t&&p(v.lightMap.channel),bumpMapUv:Qe&&p(v.bumpMap.channel),normalMapUv:rt&&p(v.normalMap.channel),displacementMapUv:Nt&&p(v.displacementMap.channel),emissiveMapUv:St&&p(v.emissiveMap.channel),metalnessMapUv:be&&p(v.metalnessMap.channel),roughnessMapUv:De&&p(v.roughnessMap.channel),anisotropyMapUv:Le&&p(v.anisotropyMap.channel),clearcoatMapUv:C&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(v.sheenRoughnessMap.channel),specularMapUv:ne&&p(v.specularMap.channel),specularColorMapUv:_e&&p(v.specularColorMap.channel),specularIntensityMapUv:U&&p(v.specularIntensityMap.channel),transmissionMapUv:ie&&p(v.transmissionMap.channel),thicknessMapUv:j&&p(v.thicknessMap.channel),alphaMapUv:$&&p(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(rt||He),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(Fe||$),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&rt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:re,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:W.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:oe,decodeVideoTexture:Fe&&v.map.isVideoTexture===!0&&ft.getTransfer(v.map.colorSpace)===Et,decodeVideoTextureEmissive:St&&v.emissiveMap.isVideoTexture===!0&&ft.getTransfer(v.emissiveMap.colorSpace)===Et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===hi,flipSided:v.side===Vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ee&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&v.extensions.multiDraw===!0||tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function S(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const I in v.defines)E.push(I),E.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(x(E,v),f(E,v),E.push(t.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function x(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function f(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function m(v){const E=c[v.type];let I;if(E){const L=Oi[E];I=Ga.clone(L.uniforms)}else I=v.uniforms;return I}function y(v,E){let I=d.get(E);return I!==void 0?++I.usedTimes:(I=new sb(t,E,v,r),u.push(I),d.set(E,I)),I}function M(v){if(--v.usedTimes===0){const E=u.indexOf(v);u[E]=u[u.length-1],u.pop(),d.delete(v.cacheKey),v.destroy()}}function b(v){a.remove(v)}function A(){a.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:m,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:u,dispose:A}}function fb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function db(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function yg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Mg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function a(c,p,_,S,x,f){let m=t[e];return m===void 0?(m={id:c.id,object:c,geometry:p,material:_,materialVariant:o(c),groupOrder:S,renderOrder:c.renderOrder,z:x,group:f},t[e]=m):(m.id=c.id,m.object=c,m.geometry=p,m.material=_,m.materialVariant=o(c),m.groupOrder=S,m.renderOrder=c.renderOrder,m.z=x,m.group=f),e++,m}function l(c,p,_,S,x,f,m){m.reversedDepth===!0&&(x=-x);const y=a(c,p,_,S,x,f);_.transmission>0?i.push(y):_.transparent===!0?r.push(y):n.push(y)}function u(c,p,_,S,x,f){const m=a(c,p,_,S,x,f);_.transmission>0?i.unshift(m):_.transparent===!0?r.unshift(m):n.unshift(m)}function d(c,p){n.length>1&&n.sort(c||db),i.length>1&&i.sort(p||yg),r.length>1&&r.sort(p||yg)}function h(){for(let c=e,p=t.length;c<p;c++){const _=t[c];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:d}}function hb(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Mg,t.set(i,[o])):r>=s.length?(o=new Mg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function pb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new Ke};break;case"SpotLight":n={position:new V,direction:new V,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":n={color:new Ke,position:new V,halfWidth:new V,halfHeight:new V};break}return t[e.id]=n,n}}}function mb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let gb=0;function vb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function _b(t){const e=new pb,n=mb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new V);const r=new V,s=new Mt,o=new Mt;function a(u){let d=0,h=0,c=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let p=0,_=0,S=0,x=0,f=0,m=0,y=0,M=0,b=0,A=0,v=0,E=0,I=0,L=0;u.sort(vb);for(let W=0,Z=u.length;W<Z;W++){const F=u[W],H=F.color,Y=F.intensity,X=F.distance;let O=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ps?O=F.shadow.map.texture:O=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)d+=H.r*Y,h+=H.g*Y,c+=H.b*Y;else if(F.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(F.sh.coefficients[P],Y);L++}else if(F.isSunLight){const P=e.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const B=F.shadow,q=n.get(F);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[_]=q,i.sunShadowMap[_]=O;const re=B.getViewportCount();for(let Te=0;Te<re;Te++)i.sunShadowMatrix[S+Te]=B.getMatrix(Te),i.sunShadowCascade[S+Te]=B._cascadeData[Te];S+=re,_++}i.sun[p]=P,p++}else if(F.isDirectionalLight){const P=e.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const B=F.shadow,q=n.get(F);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.directionalShadow[x]=q,i.directionalShadowMap[x]=O,i.directionalShadowMatrix[x]=F.shadow.matrix,b++}i.directional[x]=P,x++}else if(F.isSpotLight){const P=e.get(F);P.position.setFromMatrixPosition(F.matrixWorld),P.color.copy(H).multiplyScalar(Y),P.distance=X,P.coneCos=Math.cos(F.angle),P.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),P.decay=F.decay,i.spot[m]=P;const B=F.shadow;if(F.map&&(i.spotLightMap[E]=F.map,E++,B.updateMatrices(F),F.castShadow&&I++),i.spotLightMatrix[m]=B.matrix,F.castShadow){const q=n.get(F);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.spotShadow[m]=q,i.spotShadowMap[m]=O,v++}m++}else if(F.isRectAreaLight){const P=e.get(F);P.color.copy(H).multiplyScalar(Y),P.halfWidth.set(F.width*.5,0,0),P.halfHeight.set(0,F.height*.5,0),i.rectArea[y]=P,y++}else if(F.isPointLight){const P=e.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),P.distance=F.distance,P.decay=F.decay,F.castShadow){const B=F.shadow,q=n.get(F);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,i.pointShadow[f]=q,i.pointShadowMap[f]=O,i.pointShadowMatrix[f]=F.shadow.matrix,A++}i.point[f]=P,f++}else if(F.isHemisphereLight){const P=e.get(F);P.skyColor.copy(F.color).multiplyScalar(Y),P.groundColor.copy(F.groundColor).multiplyScalar(Y),i.hemi[M]=P,M++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=c;const R=i.hash;(R.sunLength!==p||R.directionalLength!==x||R.pointLength!==f||R.spotLength!==m||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==_||R.numDirectionalShadows!==b||R.numPointShadows!==A||R.numSpotShadows!==v||R.numSpotMaps!==E||R.numLightProbes!==L)&&(i.sun.length=p,i.directional.length=x,i.spot.length=m,i.rectArea.length=y,i.point.length=f,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-I,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=L,R.sunLength=p,R.directionalLength=x,R.pointLength=f,R.spotLength=m,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=_,R.numDirectionalShadows=b,R.numPointShadows=A,R.numSpotShadows=v,R.numSpotMaps=E,R.numLightProbes=L,i.version=gb++)}function l(u,d){let h=0,c=0,p=0,_=0,S=0,x=0;const f=d.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){const M=u[m];if(M.isSunLight){const b=i.sun[h];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(f),h++}else if(M.isDirectionalLight){const b=i.directional[c];b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),c++}else if(M.isSpotLight){const b=i.spot[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),_++}else if(M.isRectAreaLight){const b=i.rectArea[S];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){const b=i.point[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const b=i.hemi[x];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(f),x++}}}return{setup:a,setupView:l,state:i}}function Sg(t){const e=new _b(t),n=[],i=[],r=[];function s(h){d.camera=h,n.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):n.push(h)}function a(h){i.push(h)}function l(){e.setup(n),r.sort((h,c)=>h.priority-c.priority||h.id-c.id)}function u(h){e.setupView(n,h)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function xb(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Sg(t),e.set(r,[a])):s>=o.length?(a=new Sg(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Sb=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Eb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Eg=new Mt,$o=new V,zf=new V;function wb(t,e,n){let i=new ka;const r=new ke,s=new ke,o=new Ot,a=new F1,l=new O1,u={},d=n.maxTextureSize,h={[hs]:Vn,[Vn]:hs,[hi]:hi},c=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:yb,fragmentShader:Mb}),p=c.clone();p.defines.HORIZONTAL_PASS=1;const _=new Vt;_.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new lt(_,c),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gu;let f=this.type;this.render=function(A,v,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===j_&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gu);const I=t.getRenderTarget(),L=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),W=t.state;W.setBlending(ss),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const Z=f!==this.type;Z&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=A.length;F<H;F++){const Y=A[F],X=Y.shadow;if(X===void 0){je("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const O=X.getFrameExtents();r.multiply(O),s.copy(X.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/O.x),r.x=s.x*O.x,X.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/O.y),r.y=s.y*O.y,X.mapSize.y=s.y));const P=t.state.buffers.depth.getReversed();if(X.camera._reversedDepth=P,X.map===null||Z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===na){if(Y.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ln(r.x,r.y,{format:ps,type:Pn,minFilter:On,magFilter:On,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new xo(r.x,r.y,Ri),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=zr,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=cn,X.map.depthTexture.magFilter=cn}else Y.isPointLight?(X.map=new nm(r.x),X.map.depthTexture=new Px(r.x,Hi)):(X.map=new Ln(r.x,r.y),X.map.depthTexture=new xo(r.x,r.y,Hi)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=zr,this.type===gu?(X.map.depthTexture.compareFunction=P?fx:cx,X.map.depthTexture.minFilter=On,X.map.depthTexture.magFilter=On):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=cn,X.map.depthTexture.magFilter=cn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==r.x||X.map.height!==r.y)&&X.map.setSize(r.x,r.y);const B=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Y.isPointLight!==!0&&X.updateMatrices(Y,E);const q=X.camera.layers.mask&4294967294?X.camera.layers:E.layers;for(let re=0;re<B;re++){const Te=X.getCamera(re);if(Y.isPointLight){const Q=X.camera,fe=X.matrix,de=Y.distance||Q.far;de!==Q.far&&(Q.far=de,Q.updateProjectionMatrix()),$o.setFromMatrixPosition(Y.matrixWorld),Q.position.copy($o),zf.copy(Q.position),zf.add(Sb[re]),Q.up.copy(Eb[re]),Q.lookAt(zf),Q.updateMatrixWorld(),fe.makeTranslation(-$o.x,-$o.y,-$o.z),Eg.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Eg,Q.coordinateSystem,Q.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)t.setRenderTarget(X.map,re),t.clear();else{re===0&&(t.setRenderTarget(X.map),t.clear());const Q=X.getViewport(re);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),W.viewport(o)}i=X.getFrustum(re),M(v,E,Te,Y,q,this.type)}X.isPointLightShadow!==!0&&this.type===na&&m(X,E),X.needsUpdate=!1}f=this.type,x.needsUpdate=!1,t.setRenderTarget(I,L,R)};function m(A,v){const E=e.update(S);c.defines.VSM_SAMPLES!==A.blurSamples&&(c.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ln(r.x,r.y,{format:ps,type:Pn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),c.uniforms.shadow_pass.value=A.map.depthTexture,c.uniforms.resolution.value.set(A.map.width,A.map.height),c.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(v,null,E,c,S,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(v,null,E,p,S,null)}function y(A,v,E,I){let L=null;const R=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)L=R;else if(L=E.isPointLight===!0?l:a,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const W=L.uuid,Z=v.uuid;let F=u[W];F===void 0&&(F={},u[W]=F);let H=F[Z];H===void 0&&(H=L.clone(),F[Z]=H,v.addEventListener("dispose",b)),L=H}if(L.visible=v.visible,L.wireframe=v.wireframe,I===na?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:h[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,E.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const W=t.properties.get(L);W.light=E}return L}function M(A,v,E,I,L,R){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&R===na)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const F=e.update(A),H=A.material;if(Array.isArray(H)){const Y=F.groups;for(let X=0,O=Y.length;X<O;X++){const P=Y[X],B=H[P.materialIndex];if(B&&B.visible){const q=y(A,B,I,R);A.onBeforeShadow(t,A,v,E,F,q,P),t.renderBufferDirect(E,null,F,q,A,P),A.onAfterShadow(t,A,v,E,F,q,P)}}}else if(H.visible){const Y=y(A,H,I,R);A.onBeforeShadow(t,A,v,E,F,Y,null),t.renderBufferDirect(E,null,F,Y,A,null),A.onAfterShadow(t,A,v,E,F,Y,null)}}const Z=A.children;for(let F=0,H=Z.length;F<H;F++)M(Z[F],v,E,I,L,R)}function b(A){A.target.removeEventListener("dispose",b);for(const E in u){const I=u[E],L=A.target.uuid;L in I&&(I[L].dispose(),delete I[L])}}}function Tb(t,e){function n(){let U=!1;const ie=new Ot;let j=null;const k=new Ot(0,0,0,0);return{setMask:function($){j!==$&&!U&&(t.colorMask($,$,$,$),j=$)},setLocked:function($){U=$},setClear:function($,J,se,Ee,oe){oe===!0&&($*=Ee,J*=Ee,se*=Ee),ie.set($,J,se,Ee),k.equals(ie)===!1&&(t.clearColor($,J,se,Ee),k.copy(ie))},reset:function(){U=!1,j=null,k.set(-1,0,0,0)}}}function i(){let U=!1,ie=!1,j=null,k=null,$=null;return{setReversed:function(J){if(ie!==J){const se=e.get("EXT_clip_control");J?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),ie=J;const Ee=$;$=null,this.setClear(Ee)}},getReversed:function(){return ie},setTest:function(J){J?pe(t.DEPTH_TEST):Ue(t.DEPTH_TEST)},setMask:function(J){j!==J&&!U&&(t.depthMask(J),j=J)},setFunc:function(J){if(ie&&(J=s1[J]),k!==J){switch(J){case Hd:t.depthFunc(t.NEVER);break;case Vd:t.depthFunc(t.ALWAYS);break;case Wd:t.depthFunc(t.LESS);break;case Fa:t.depthFunc(t.LEQUAL);break;case Xd:t.depthFunc(t.EQUAL);break;case qd:t.depthFunc(t.GEQUAL);break;case Yd:t.depthFunc(t.GREATER);break;case $d:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}k=J}},setLocked:function(J){U=J},setClear:function(J){$!==J&&($=J,ie&&(J=1-J),t.clearDepth(J))},reset:function(){U=!1,j=null,k=null,$=null,ie=!1}}}function r(){let U=!1,ie=null,j=null,k=null,$=null,J=null,se=null,Ee=null,oe=null;return{setTest:function(he){U||(he?pe(t.STENCIL_TEST):Ue(t.STENCIL_TEST))},setMask:function(he){ie!==he&&!U&&(t.stencilMask(he),ie=he)},setFunc:function(he,Ve,we){(j!==he||k!==Ve||$!==we)&&(t.stencilFunc(he,Ve,we),j=he,k=Ve,$=we)},setOp:function(he,Ve,we){(J!==he||se!==Ve||Ee!==we)&&(t.stencilOp(he,Ve,we),J=he,se=Ve,Ee=we)},setLocked:function(he){U=he},setClear:function(he){oe!==he&&(t.clearStencil(he),oe=he)},reset:function(){U=!1,ie=null,j=null,k=null,$=null,J=null,se=null,Ee=null,oe=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let d={},h={},c={},p=new WeakMap,_=[],S=null,x=!1,f=null,m=null,y=null,M=null,b=null,A=null,v=null,E=new Ke(0,0,0),I=0,L=!1,R=null,W=null,Z=null,F=null,H=null;const Y=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,O=0;const P=t.getParameter(t.VERSION);P.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(P)[1]),X=O>=1):P.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),X=O>=2);let B=null,q={};const re=t.getParameter(t.SCISSOR_BOX),Te=t.getParameter(t.VIEWPORT),Q=new Ot().fromArray(re),fe=new Ot().fromArray(Te);function de(U,ie,j,k){const $=new Uint8Array(4),J=t.createTexture();t.bindTexture(U,J),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let se=0;se<j;se++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(ie,0,t.RGBA,1,1,k,0,t.RGBA,t.UNSIGNED_BYTE,$):t.texImage2D(ie+se,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,$);return J}const me={};me[t.TEXTURE_2D]=de(t.TEXTURE_2D,t.TEXTURE_2D,1),me[t.TEXTURE_CUBE_MAP]=de(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[t.TEXTURE_2D_ARRAY]=de(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),me[t.TEXTURE_3D]=de(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(t.DEPTH_TEST),o.setFunc(Fa),Qe(!1),rt(x0),pe(t.CULL_FACE),wt(ss);function pe(U){d[U]!==!0&&(t.enable(U),d[U]=!0)}function Ue(U){d[U]!==!1&&(t.disable(U),d[U]=!1)}function tt(U,ie){return c[U]!==ie?(t.bindFramebuffer(U,ie),c[U]=ie,U===t.DRAW_FRAMEBUFFER&&(c[t.FRAMEBUFFER]=ie),U===t.FRAMEBUFFER&&(c[t.DRAW_FRAMEBUFFER]=ie),!0):!1}function Fe(U,ie){let j=_,k=!1;if(U){j=p.get(ie),j===void 0&&(j=[],p.set(ie,j));const $=U.textures;if(j.length!==$.length||j[0]!==t.COLOR_ATTACHMENT0){for(let J=0,se=$.length;J<se;J++)j[J]=t.COLOR_ATTACHMENT0+J;j.length=$.length,k=!0}}else j[0]!==t.BACK&&(j[0]=t.BACK,k=!0);k&&t.drawBuffers(j)}function Oe(U){return S!==U?(t.useProgram(U),S=U,!0):!1}const ze={[Gs]:t.FUNC_ADD,[RS]:t.FUNC_SUBTRACT,[CS]:t.FUNC_REVERSE_SUBTRACT};ze[PS]=t.MIN,ze[LS]=t.MAX;const Ze={[DS]:t.ZERO,[IS]:t.ONE,[NS]:t.SRC_COLOR,[ex]:t.SRC_ALPHA,[kS]:t.SRC_ALPHA_SATURATE,[zS]:t.DST_COLOR,[FS]:t.DST_ALPHA,[US]:t.ONE_MINUS_SRC_COLOR,[tx]:t.ONE_MINUS_SRC_ALPHA,[BS]:t.ONE_MINUS_DST_COLOR,[OS]:t.ONE_MINUS_DST_ALPHA,[GS]:t.CONSTANT_COLOR,[HS]:t.ONE_MINUS_CONSTANT_COLOR,[VS]:t.CONSTANT_ALPHA,[WS]:t.ONE_MINUS_CONSTANT_ALPHA};function wt(U,ie,j,k,$,J,se,Ee,oe,he){if(U===ss){x===!0&&(Ue(t.BLEND),x=!1);return}if(x===!1&&(pe(t.BLEND),x=!0),U!==bS){if(U!==f||he!==L){if((m!==Gs||b!==Gs)&&(t.blendEquation(t.FUNC_ADD),m=Gs,b=Gs),he)switch(U){case va:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ir:t.blendFunc(t.ONE,t.ONE);break;case y0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case M0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:gt("WebGLState: Invalid blending: ",U);break}else switch(U){case va:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ir:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case y0:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case M0:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",U);break}y=null,M=null,A=null,v=null,E.set(0,0,0),I=0,f=U,L=he}return}$=$||ie,J=J||j,se=se||k,(ie!==m||$!==b)&&(t.blendEquationSeparate(ze[ie],ze[$]),m=ie,b=$),(j!==y||k!==M||J!==A||se!==v)&&(t.blendFuncSeparate(Ze[j],Ze[k],Ze[J],Ze[se]),y=j,M=k,A=J,v=se),(Ee.equals(E)===!1||oe!==I)&&(t.blendColor(Ee.r,Ee.g,Ee.b,oe),E.copy(Ee),I=oe),f=U,L=!1}function _t(U,ie){U.side===hi?Ue(t.CULL_FACE):pe(t.CULL_FACE);let j=U.side===Vn;ie&&(j=!j),Qe(j),U.blending===va&&U.transparent===!1?wt(ss):wt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const k=U.stencilWrite;a.setTest(k),k&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),St(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?pe(t.SAMPLE_ALPHA_TO_COVERAGE):Ue(t.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(U){R!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),R=U)}function rt(U){U!==TS?(pe(t.CULL_FACE),U!==W&&(U===x0?t.cullFace(t.BACK):U===AS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ue(t.CULL_FACE),W=U}function Nt(U){U!==Z&&(X&&t.lineWidth(U),Z=U)}function St(U,ie,j){U?(pe(t.POLYGON_OFFSET_FILL),(F!==ie||H!==j)&&(F=ie,H=j,o.getReversed()&&(ie=-ie,j=-j),t.polygonOffset(ie,j))):Ue(t.POLYGON_OFFSET_FILL)}function be(U){U?pe(t.SCISSOR_TEST):Ue(t.SCISSOR_TEST)}function De(U){U===void 0&&(U=t.TEXTURE0+Y-1),B!==U&&(t.activeTexture(U),B=U)}function He(U,ie,j){j===void 0&&(B===null?j=t.TEXTURE0+Y-1:j=B);let k=q[j];k===void 0&&(k={type:void 0,texture:void 0},q[j]=k),(k.type!==U||k.texture!==ie)&&(B!==j&&(t.activeTexture(j),B=j),t.bindTexture(U,ie||me[U]),k.type=U,k.texture=ie)}function N(){const U=q[B];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function qe(){try{t.compressedTexImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function We(){try{t.compressedTexImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function Ye(){try{t.texSubImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function ve(){try{t.texSubImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function nt(){try{t.compressedTexSubImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function Se(){try{t.compressedTexSubImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function Le(){try{t.texStorage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function C(){try{t.texStorage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function T(){try{t.texImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function K(){try{t.texImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function ue(U){return h[U]!==void 0?h[U]:t.getParameter(U)}function te(U,ie){h[U]!==ie&&(t.pixelStorei(U,ie),h[U]=ie)}function ge(U){Q.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function xe(U){fe.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),fe.copy(U))}function ee(U,ie){let j=u.get(ie);j===void 0&&(j=new WeakMap,u.set(ie,j));let k=j.get(U);k===void 0&&(k=t.getUniformBlockIndex(ie,U.name),t.uniformBlockBinding(ie,k,k),j.set(U,k))}function ne(U,ie,j){const $=u.get(ie).get(U);l[$]!==j&&(t.bindBufferBase(t.UNIFORM_BUFFER,$,j),l[$]=j)}function _e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},h={},B=null,q={},c={},l={},p=new WeakMap,_=[],S=null,x=!1,f=null,m=null,y=null,M=null,b=null,A=null,v=null,E=new Ke(0,0,0),I=0,L=!1,R=null,W=null,Z=null,F=null,H=null,Q.set(0,0,t.canvas.width,t.canvas.height),fe.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pe,disable:Ue,bindFramebuffer:tt,drawBuffers:Fe,useProgram:Oe,setBlending:wt,setMaterial:_t,setFlipSided:Qe,setCullFace:rt,setLineWidth:Nt,setPolygonOffset:St,setScissorTest:be,activeTexture:De,bindTexture:He,unbindTexture:N,compressedTexImage2D:qe,compressedTexImage3D:We,texImage2D:T,texImage3D:K,pixelStorei:te,getParameter:ue,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:Le,texStorage3D:C,texSubImage2D:Ye,texSubImage3D:ve,compressedTexSubImage2D:nt,compressedTexSubImage3D:Se,scissor:ge,viewport:xe,reset:_e}}function Ab(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ke,d=new WeakMap,h=new Set;let c;const p=new WeakMap,_=new Set,S=new FinalizationRegistry(C=>_.delete(C));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,T){return x?new OffscreenCanvas(C,T):nc("canvas")}function m(C,T,K){let ue=1;const te=Le(C);if((te.width>K||te.height>K)&&(ue=K/Math.max(te.width,te.height)),ue<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ge=Math.floor(ue*te.width),xe=Math.floor(ue*te.height);c===void 0&&(c=f(ge,xe));const ee=T?f(ge,xe):c;return ee.width=ge,ee.height=xe,ee.getContext("2d").drawImage(C,0,0,ge,xe),je("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ge+"x"+xe+")."),ee}else return"data"in C&&je("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function y(C){return C.generateMipmaps}function M(C){t.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(C,T,K,ue,te,ge=!1){if(C!==null){if(t[C]!==void 0)return t[C];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xe;ue&&(xe=e.get("EXT_texture_norm16"),xe||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===t.RED&&(K===t.FLOAT&&(ee=t.R32F),K===t.HALF_FLOAT&&(ee=t.R16F),K===t.UNSIGNED_BYTE&&(ee=t.R8),K===t.UNSIGNED_SHORT&&xe&&(ee=xe.R16_EXT),K===t.SHORT&&xe&&(ee=xe.R16_SNORM_EXT)),T===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(ee=t.R8UI),K===t.UNSIGNED_SHORT&&(ee=t.R16UI),K===t.UNSIGNED_INT&&(ee=t.R32UI),K===t.BYTE&&(ee=t.R8I),K===t.SHORT&&(ee=t.R16I),K===t.INT&&(ee=t.R32I)),T===t.RG&&(K===t.FLOAT&&(ee=t.RG32F),K===t.HALF_FLOAT&&(ee=t.RG16F),K===t.UNSIGNED_BYTE&&(ee=t.RG8),K===t.UNSIGNED_SHORT&&xe&&(ee=xe.RG16_EXT),K===t.SHORT&&xe&&(ee=xe.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(ee=t.RG8UI),K===t.UNSIGNED_SHORT&&(ee=t.RG16UI),K===t.UNSIGNED_INT&&(ee=t.RG32UI),K===t.BYTE&&(ee=t.RG8I),K===t.SHORT&&(ee=t.RG16I),K===t.INT&&(ee=t.RG32I)),T===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(ee=t.RGB8UI),K===t.UNSIGNED_SHORT&&(ee=t.RGB16UI),K===t.UNSIGNED_INT&&(ee=t.RGB32UI),K===t.BYTE&&(ee=t.RGB8I),K===t.SHORT&&(ee=t.RGB16I),K===t.INT&&(ee=t.RGB32I)),T===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(ee=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(ee=t.RGBA16UI),K===t.UNSIGNED_INT&&(ee=t.RGBA32UI),K===t.BYTE&&(ee=t.RGBA8I),K===t.SHORT&&(ee=t.RGBA16I),K===t.INT&&(ee=t.RGBA32I)),T===t.RGB&&(K===t.UNSIGNED_SHORT&&xe&&(ee=xe.RGB16_EXT),K===t.SHORT&&xe&&(ee=xe.RGB16_SNORM_EXT),K===t.UNSIGNED_INT_5_9_9_9_REV&&(ee=t.RGB9_E5),K===t.UNSIGNED_INT_10F_11F_11F_REV&&(ee=t.R11F_G11F_B10F)),T===t.RGBA){const ne=ge?tc:ft.getTransfer(te);K===t.FLOAT&&(ee=t.RGBA32F),K===t.HALF_FLOAT&&(ee=t.RGBA16F),K===t.UNSIGNED_BYTE&&(ee=ne===Et?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT&&xe&&(ee=xe.RGBA16_EXT),K===t.SHORT&&xe&&(ee=xe.RGBA16_SNORM_EXT),K===t.UNSIGNED_SHORT_4_4_4_4&&(ee=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(ee=t.RGB5_A1)}return(ee===t.R16F||ee===t.R32F||ee===t.RG16F||ee===t.RG32F||ee===t.RGBA16F||ee===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(C,T){let K;return C?T===null||T===Hi||T===_o?K=t.DEPTH24_STENCIL8:T===Ri?K=t.DEPTH32F_STENCIL8:T===za&&(K=t.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hi||T===_o?K=t.DEPTH_COMPONENT24:T===Ri?K=t.DEPTH_COMPONENT32F:T===za&&(K=t.DEPTH_COMPONENT16),K}function E(C,T){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==On?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function I(C){const T=new WeakRef(C);i.get(C).__ref=T,_.add(T),S.register(C,T,T)}function L(C){const T=i.get(C).__ref;T!==void 0&&(_.delete(T),S.unregister(T))}function R(C){Z(C.target)}function W(C){F(C.target)}function Z(C){C.removeEventListener("dispose",R),L(C),Y(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&h.delete(C)}function F(C){C.removeEventListener("dispose",W),L(C),O(C)}function H(){for(const C of _){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):Z(T))}_.clear(),h.clear()}function Y(C){const T=i.get(C);if(T.__webglInit===void 0)return;const K=C.source,ue=p.get(K);if(ue){const te=ue[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&X(C),Object.keys(ue).length===0&&p.delete(K)}i.remove(C)}function X(C){const T=i.get(C);t.deleteTexture(T.__webglTexture);const K=C.source,ue=p.get(K);delete ue[T.__cacheKey],o.memory.textures--}function O(C){const T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=C.depthTexture;if(K&&K.renderTarget===C&&Z(K),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let ge=0;ge<T.__webglFramebuffer[te].length;ge++)t.deleteFramebuffer(T.__webglFramebuffer[te][ge]);else t.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)t.deleteFramebuffer(T.__webglFramebuffer[te]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ue=C.textures;for(let te=0,ge=ue.length;te<ge;te++){const xe=i.get(ue[te]);xe.__webglTexture&&(t.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(ue[te])}i.remove(C)}let P=0;function B(){P=0}function q(){return P}function re(C){P=C}function Te(){const C=P;return C>=r.maxTextures&&je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function Q(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function fe(C,T){const K=i.get(C);if(C.isVideoTexture&&nt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&K.__version!==C.version){const ue=C.image;if(ue===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(K,C,T);return}}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+T)}function de(C,T){const K=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){_t(K,C,T);return}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+T)}function me(C,T){const K=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){_t(K,C,T);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+T)}function pe(C,T){const K=i.get(C);if(C.version>0&&K.__version!==C.version){Qe(K,C,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+T)}const Ue={[Qu]:t.REPEAT,[tr]:t.CLAMP_TO_EDGE,[Kd]:t.MIRRORED_REPEAT},tt={[cn]:t.NEAREST,[YS]:t.NEAREST_MIPMAP_NEAREST,[_l]:t.NEAREST_MIPMAP_LINEAR,[On]:t.LINEAR,[uf]:t.LINEAR_MIPMAP_NEAREST,[Ar]:t.LINEAR_MIPMAP_LINEAR},Fe={[QS]:t.NEVER,[dx]:t.ALWAYS,[JS]:t.LESS,[cx]:t.LEQUAL,[jS]:t.EQUAL,[fx]:t.GEQUAL,[e1]:t.GREATER,[t1]:t.NOTEQUAL};function Oe(C,T){if(T.type===Ri&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===On||T.magFilter===uf||T.magFilter===_l||T.magFilter===Ar||T.minFilter===On||T.minFilter===uf||T.minFilter===_l||T.minFilter===Ar)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,Ue[T.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,Ue[T.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,Ue[T.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,tt[T.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,tt[T.minFilter]),T.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==_l&&T.minFilter!==Ar||T.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ze(C,T){let K=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",R),I(T));const ue=T.source;let te=p.get(ue);te===void 0&&(te={},p.set(ue,te));const ge=Q(T);if(ge!==C.__cacheKey){te[ge]===void 0&&(te[ge]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,K=!0),te[ge].usedTimes++;const xe=te[C.__cacheKey];xe!==void 0&&(te[C.__cacheKey].usedTimes--,xe.usedTimes===0&&X(T)),C.__cacheKey=ge,C.__webglTexture=te[ge].texture}return K}function Ze(C,T,K){return Math.floor(Math.floor(C/K)/T)}function wt(C,T,K,ue){const ge=C.updateRanges;if(ge.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,K,ue,T.data);else{ge.sort((U,ie)=>U.start-ie.start);let xe=0;for(let U=1;U<ge.length;U++){const ie=ge[xe],j=ge[U],k=ie.start+ie.count,$=Ze(j.start,T.width,4),J=Ze(ie.start,T.width,4);j.start<=k+1&&$===J&&Ze(j.start+j.count-1,T.width,4)===$?ie.count=Math.max(ie.count,j.start+j.count-ie.start):(++xe,ge[xe]=j)}ge.length=xe+1;const ee=n.getParameter(t.UNPACK_ROW_LENGTH),ne=n.getParameter(t.UNPACK_SKIP_PIXELS),_e=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let U=0,ie=ge.length;U<ie;U++){const j=ge[U],k=Math.floor(j.start/4),$=Math.ceil(j.count/4),J=k%T.width,se=Math.floor(k/T.width),Ee=$,oe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,J),n.pixelStorei(t.UNPACK_SKIP_ROWS,se),n.texSubImage2D(t.TEXTURE_2D,0,J,se,Ee,oe,K,ue,T.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ee),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(t.UNPACK_SKIP_ROWS,_e)}}function _t(C,T,K){let ue=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=t.TEXTURE_3D);const te=ze(C,T),ge=T.source;n.bindTexture(ue,C.__webglTexture,t.TEXTURE0+K);const xe=i.get(ge);if(ge.version!==xe.__version||te===!0){if(n.activeTexture(t.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const oe=ft.getPrimaries(ft.workingColorSpace),he=T.colorSpace===Er?null:ft.getPrimaries(T.colorSpace),Ve=T.colorSpace===Er||oe===he?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let ne=m(T.image,!1,r.maxTextureSize);ne=Se(T,ne);const _e=s.convert(T.format,T.colorSpace),U=s.convert(T.type);let ie=A(T.internalFormat,_e,U,T.normalized,T.colorSpace,T.isVideoTexture);Oe(ue,T);let j;const k=T.mipmaps,$=T.isVideoTexture!==!0,J=xe.__version===void 0||te===!0,se=ge.dataReady,Ee=E(T,ne);if(T.isDepthTexture)ie=v(T.format===br,T.type),J&&($?n.texStorage2D(t.TEXTURE_2D,1,ie,ne.width,ne.height):n.texImage2D(t.TEXTURE_2D,0,ie,ne.width,ne.height,0,_e,U,null));else if(T.isDataTexture)if(k.length>0){$&&J&&n.texStorage2D(t.TEXTURE_2D,Ee,ie,k[0].width,k[0].height);for(let oe=0,he=k.length;oe<he;oe++)j=k[oe],$?se&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,j.width,j.height,_e,U,j.data):n.texImage2D(t.TEXTURE_2D,oe,ie,j.width,j.height,0,_e,U,j.data);T.generateMipmaps=!1}else $?(J&&n.texStorage2D(t.TEXTURE_2D,Ee,ie,ne.width,ne.height),se&&wt(T,ne,_e,U)):n.texImage2D(t.TEXTURE_2D,0,ie,ne.width,ne.height,0,_e,U,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$&&J&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ee,ie,k[0].width,k[0].height,ne.depth);for(let oe=0,he=k.length;oe<he;oe++)if(j=k[oe],T.format!==Bi)if(_e!==null)if($){if(se)if(T.layerUpdates.size>0){const Ve=ng(j.width,j.height,T.format,T.type);for(const we of T.layerUpdates){const et=j.data.subarray(we*Ve/j.data.BYTES_PER_ELEMENT,(we+1)*Ve/j.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,we,j.width,j.height,1,_e,et)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,ne.depth,_e,j.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,ie,j.width,j.height,ne.depth,0,j.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?se&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,ne.depth,_e,U,j.data):n.texImage3D(t.TEXTURE_2D_ARRAY,oe,ie,j.width,j.height,ne.depth,0,_e,U,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{$&&J&&n.texStorage2D(t.TEXTURE_2D,Ee,ie,k[0].width,k[0].height);for(let oe=0,he=k.length;oe<he;oe++)j=k[oe],T.format!==Bi?_e!==null?$?se&&n.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,j.width,j.height,_e,j.data):n.compressedTexImage2D(t.TEXTURE_2D,oe,ie,j.width,j.height,0,j.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?se&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,j.width,j.height,_e,U,j.data):n.texImage2D(t.TEXTURE_2D,oe,ie,j.width,j.height,0,_e,U,j.data)}else if(T.isDataArrayTexture)if($){if(J&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ee,ie,ne.width,ne.height,ne.depth),se)if(T.layerUpdates.size>0){const oe=ng(ne.width,ne.height,T.format,T.type);for(const he of T.layerUpdates){const Ve=ne.data.subarray(he*oe/ne.data.BYTES_PER_ELEMENT,(he+1)*oe/ne.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,he,ne.width,ne.height,1,_e,U,Ve)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,U,ne.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ie,ne.width,ne.height,ne.depth,0,_e,U,ne.data);else if(T.isData3DTexture)$?(J&&n.texStorage3D(t.TEXTURE_3D,Ee,ie,ne.width,ne.height,ne.depth),se&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,U,ne.data)):n.texImage3D(t.TEXTURE_3D,0,ie,ne.width,ne.height,ne.depth,0,_e,U,ne.data);else if(T.isFramebufferTexture){if(J)if($)n.texStorage2D(t.TEXTURE_2D,Ee,ie,ne.width,ne.height);else{let oe=ne.width,he=ne.height;for(let Ve=0;Ve<Ee;Ve++)n.texImage2D(t.TEXTURE_2D,Ve,ie,oe,he,0,_e,U,null),oe>>=1,he>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const oe=t.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ne.parentNode!==oe){oe.appendChild(ne),h.add(T),oe.onpaint=he=>{const Ve=he.changedElements;for(const we of h)Ve.includes(we.image)&&(we.needsUpdate=!0)},oe.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ne);else{const Ve=t.RGBA,we=t.RGBA,et=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ve,we,et,ne)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(k.length>0){if($&&J){const oe=Le(k[0]);n.texStorage2D(t.TEXTURE_2D,Ee,ie,oe.width,oe.height)}for(let oe=0,he=k.length;oe<he;oe++)j=k[oe],$?se&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,_e,U,j):n.texImage2D(t.TEXTURE_2D,oe,ie,_e,U,j);T.generateMipmaps=!1}else if($){if(J){const oe=Le(ne);n.texStorage2D(t.TEXTURE_2D,Ee,ie,oe.width,oe.height)}se&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,U,ne)}else n.texImage2D(t.TEXTURE_2D,0,ie,_e,U,ne);y(T)&&T.mipmapsAutoUpdate===!0&&M(ue),xe.__version=ge.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Qe(C,T,K){if(T.image.length!==6)return;const ue=ze(C,T),te=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+K);const ge=i.get(te);if(te.version!==ge.__version||ue===!0){n.activeTexture(t.TEXTURE0+K);const xe=ft.getPrimaries(ft.workingColorSpace),ee=T.colorSpace===Er?null:ft.getPrimaries(T.colorSpace),ne=T.colorSpace===Er||xe===ee?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const _e=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,ie=[];for(let we=0;we<6;we++)!_e&&!U?ie[we]=m(T.image[we],!0,r.maxCubemapSize):ie[we]=U?T.image[we].image:T.image[we],ie[we]=Se(T,ie[we]);const j=ie[0],k=s.convert(T.format,T.colorSpace),$=s.convert(T.type);let J=A(T.internalFormat,k,$,T.normalized,T.colorSpace);const se=T.isVideoTexture!==!0,Ee=ge.__version===void 0||ue===!0,oe=te.dataReady;let he=E(T,j);Oe(t.TEXTURE_CUBE_MAP,T);let Ve;if(T.isDepthTexture){if(J=v(T.format===br,T.type),Ee)if(se)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,J,j.width,j.height);else for(let we=0;we<6;we++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,J,j.width,j.height,0,k,$,null)}else if(_e){se&&Ee&&n.texStorage2D(t.TEXTURE_CUBE_MAP,he,J,j.width,j.height);for(let we=0;we<6;we++){Ve=ie[we].mipmaps;for(let et=0;et<Ve.length;et++){const st=Ve[et];T.format!==Bi?k!==null?se?oe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,et,0,0,st.width,st.height,k,st.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,et,J,st.width,st.height,0,st.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,et,0,0,st.width,st.height,k,$,st.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,et,J,st.width,st.height,0,k,$,st.data)}}}else{if(Ve=T.mipmaps,se&&Ee){Ve.length>0&&he++;const we=Le(ie[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,he,J,we.width,we.height)}for(let we=0;we<6;we++)if(U){se?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ie[we].width,ie[we].height,k,$,ie[we].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,J,ie[we].width,ie[we].height,0,k,$,ie[we].data);for(let et=0;et<Ve.length;et++){const kt=Ve[et].image[we].image;se?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,et+1,0,0,kt.width,kt.height,k,$,kt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,et+1,J,kt.width,kt.height,0,k,$,kt.data)}}else{se?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,k,$,ie[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,J,k,$,ie[we]);for(let et=0;et<Ve.length;et++){const st=Ve[et];se?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,et+1,0,0,k,$,st.image[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,et+1,J,k,$,st.image[we])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),ge.__version=te.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function rt(C,T,K,ue,te,ge){const xe=s.convert(K.format,K.colorSpace),ee=s.convert(K.type),ne=A(K.internalFormat,xe,ee,K.normalized,K.colorSpace),_e=i.get(T),U=i.get(K);if(U.__renderTarget=T,!_e.__hasExternalTextures){const ie=Math.max(1,T.width>>ge),j=Math.max(1,T.height>>ge);te===t.TEXTURE_3D||te===t.TEXTURE_2D_ARRAY?n.texImage3D(te,ge,ne,ie,j,T.depth,0,xe,ee,null):n.texImage2D(te,ge,ne,ie,j,0,xe,ee,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),ve(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,te,U.__webglTexture,0,Ye(T)):(te===t.TEXTURE_2D||te>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ue,te,U.__webglTexture,ge),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Nt(C,T,K){if(t.bindRenderbuffer(t.RENDERBUFFER,C),T.depthBuffer){const ue=T.depthTexture,te=ue&&ue.isDepthTexture?ue.type:null,ge=v(T.stencilBuffer,te),xe=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ve(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ye(T),ge,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ye(T),ge,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ge,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,xe,t.RENDERBUFFER,C)}else{const ue=T.textures;for(let te=0;te<ue.length;te++){const ge=ue[te],xe=s.convert(ge.format,ge.colorSpace),ee=s.convert(ge.type),ne=A(ge.internalFormat,xe,ee,ge.normalized,ge.colorSpace);ve(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ye(T),ne,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ye(T),ne,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ne,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function St(C,T,K){const ue=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(T.depthTexture);te.__renderTarget=T;const ge=ue?T.depthTexture.image[0]:T.depthTexture.image;(!te.__webglTexture||ge.width!==T.width||ge.height!==T.height)&&(ge.width=T.width,ge.height=T.height,T.depthTexture.needsUpdate=!0),ue?pe(T.depthTexture,0):fe(T.depthTexture,0);const xe=te.__webglTexture,ee=Ye(T),ne=ue?t.TEXTURE_CUBE_MAP_POSITIVE_X+K:t.TEXTURE_2D,_e=T.depthTexture.format===br?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===zr)ve(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,ne,xe,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,_e,ne,xe,0);else if(T.depthTexture.format===br)ve(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,ne,xe,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,_e,ne,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function be(C){const T=i.get(C),K=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const ue=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){const te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",te)};ue.addEventListener("dispose",te),T.__depthDisposeCallback=te}T.__boundDepthTexture=ue}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let ue=0;ue<6;ue++)St(T.__webglFramebuffer[ue],C,ue);else C.texture.mipmaps.length>0?St(T.__webglFramebuffer[0],C,0):St(T.__webglFramebuffer,C,0);else if(K){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=t.createRenderbuffer(),Nt(T.__webglDepthbuffer[ue],C,!1);else{const te=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer[ue];t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Nt(T.__webglDepthbuffer,C,!1);else{const te=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,ge)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function De(C,T,K){const ue=i.get(C);T!==void 0&&rt(ue.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&be(C)}function He(C){const T=C.texture,K=i.get(C),ue=i.get(T);C.addEventListener("dispose",W),I(C);const te=C.textures,ge=C.isWebGLCubeRenderTarget===!0,xe=te.length>1;if(xe||(ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture()),ue.__version=T.version,o.memory.textures++),ge){K.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){K.__webglFramebuffer[ee]=[];for(let ne=0;ne<T.mipmaps.length;ne++)K.__webglFramebuffer[ee][ne]=t.createFramebuffer()}else K.__webglFramebuffer[ee]=t.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)K.__webglFramebuffer[ee]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(xe)for(let ee=0,ne=te.length;ee<ne;ee++){const _e=i.get(te[ee]);_e.__webglTexture===void 0&&(_e.__webglTexture=t.createTexture(),o.memory.textures++)}if(C.samples>0&&ve(C)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ee=0;ee<te.length;ee++){const ne=te[ee];K.__webglColorRenderbuffer[ee]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[ee]);const _e=s.convert(ne.format,ne.colorSpace),U=s.convert(ne.type),ie=A(ne.internalFormat,_e,U,ne.normalized,ne.colorSpace,C.isXRRenderTarget===!0),j=Ye(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,j,ie,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ee,t.RENDERBUFFER,K.__webglColorRenderbuffer[ee])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),Nt(K.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ge){n.bindTexture(t.TEXTURE_CUBE_MAP,ue.__webglTexture),Oe(t.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)rt(K.__webglFramebuffer[ee][ne],C,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else rt(K.__webglFramebuffer[ee],C,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);y(T)?M(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(xe){for(let ee=0,ne=te.length;ee<ne;ee++){const _e=te[ee],U=i.get(_e);let ie=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ie,U.__webglTexture),Oe(ie,_e),rt(K.__webglFramebuffer,C,_e,t.COLOR_ATTACHMENT0+ee,ie,0),y(_e)&&M(ie)}n.unbindTexture()}else{let ee=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ee,ue.__webglTexture),Oe(ee,T),T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)rt(K.__webglFramebuffer[ne],C,T,t.COLOR_ATTACHMENT0,ee,ne);else rt(K.__webglFramebuffer,C,T,t.COLOR_ATTACHMENT0,ee,0);y(T)?M(ee):T.mipmaps.length>0&&t.texParameteri(ee,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&be(C)}function N(C){const T=C.textures;for(let K=0,ue=T.length;K<ue;K++){const te=T[K];if(y(te)&&te.mipmapsAutoUpdate===!0){const ge=b(C),xe=i.get(te).__webglTexture;n.bindTexture(ge,xe),M(ge),n.unbindTexture()}}}const qe=[];function We(C){if(C.samples>0){if(ve(C)===!1){const T=C.textures,K=C.width,ue=C.height;let te=t.COLOR_BUFFER_BIT;const ge=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=i.get(C),ee=T.length>1;if(ee)for(let _e=0;_e<T.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=t.STENCIL_BUFFER_BIT)),ee){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);const U=i.get(T[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,U,0)}t.blitFramebuffer(0,0,K,ue,0,0,K,ue,te,t.NEAREST),l===!0&&(qe.length=0,qe.push(t.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&qe.push(ge),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,qe))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ee)for(let _e=0;_e<T.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);const U=i.get(T[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,U,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function Ye(C){return Math.min(r.maxSamples,C.samples)}function ve(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function nt(C){const T=o.render.frame;d.get(C)!==T&&(d.set(C,T),C.update())}function Se(C,T){const K=C.colorSpace,ue=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||K!==ec&&K!==Er&&(ft.getTransfer(K)===Et?(ue!==Bi||te!==jn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",K)),T}function Le(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=Te,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=re,this.setTexture2D=fe,this.setTexture2DArray=de,this.setTexture3D=me,this.setTextureCube=pe,this.rebindTextures=De,this.setupRenderTarget=He,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=ve,this.dispose=H}function bb(t,e){function n(i,r=Er){let s;const o=ft.getTransfer(r);if(i===jn)return t.UNSIGNED_BYTE;if(i===zp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Bp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===ox)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===ax)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===rx)return t.BYTE;if(i===sx)return t.SHORT;if(i===za)return t.UNSIGNED_SHORT;if(i===Op)return t.INT;if(i===Hi)return t.UNSIGNED_INT;if(i===Ri)return t.FLOAT;if(i===Pn)return t.HALF_FLOAT;if(i===lx)return t.ALPHA;if(i===ux)return t.RGB;if(i===Bi)return t.RGBA;if(i===zr)return t.DEPTH_COMPONENT;if(i===br)return t.DEPTH_STENCIL;if(i===kp)return t.RED;if(i===Gp)return t.RED_INTEGER;if(i===ps)return t.RG;if(i===Hp)return t.RG_INTEGER;if(i===Vp)return t.RGBA_INTEGER;if(i===vu||i===_u||i===xu||i===yu)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===vu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_u)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===vu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_u)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zd||i===Qd||i===Jd||i===jd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Zd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eh||i===th||i===nh||i===ih||i===rh||i===Ju||i===sh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===eh||i===th)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===nh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ih)return s.COMPRESSED_R11_EAC;if(i===rh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ju)return s.COMPRESSED_RG11_EAC;if(i===sh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oh||i===ah||i===lh||i===uh||i===ch||i===fh||i===dh||i===hh||i===ph||i===mh||i===gh||i===vh||i===_h||i===xh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===oh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ah)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ch)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ph)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_h)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yh||i===Mh||i===Sh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===yh)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eh||i===wh||i===ju||i===Th)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Eh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===wh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ju)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Th)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_o?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Pb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Lx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Bn({vertexShader:Rb,fragmentShader:Cb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new lt(new as(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lb extends xs{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,d=null,h=null,c=null,p=null,_=null;const S=typeof XRWebGLBinding<"u",x=new Pb,f={},m=n.getContextAttributes();let y=null,M=null;const b=[],A=[],v=new ke;let E=null,I=null;const L=new Jn;L.viewport=new Ot;const R=new Jn;R.viewport=new Ot;const W=[L,R],Z=new G1;let F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let fe=b[Q];return fe===void 0&&(fe=new _f,b[Q]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Q){let fe=b[Q];return fe===void 0&&(fe=new _f,b[Q]=fe),fe.getGripSpace()},this.getHand=function(Q){let fe=b[Q];return fe===void 0&&(fe=new _f,b[Q]=fe),fe.getHandSpace()};function Y(Q){const fe=A.indexOf(Q.inputSource);if(fe===-1)return;const de=b[fe];de!==void 0&&(de.update(Q.inputSource,Q.frame,u||o),de.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",O);for(let Q=0;Q<b.length;Q++){const fe=A[Q];fe!==null&&(A[Q]=null,b[Q].disconnect(fe))}F=null,H=null,x.reset();for(const Q in f)delete f[Q];if(e.setRenderTarget(y),p=null,c=null,h=null,r=null,M=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),I!==null){const Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return c!==null?c:p},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",X),r.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,me=null,pe=null;m.depth&&(pe=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=m.stencil?br:zr,me=m.stencil?_o:Hi);const Ue={colorFormat:n.RGBA8,depthFormat:pe,scaleFactor:s};h=this.getBinding(),c=h.createProjectionLayer(Ue),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),M=new Ln(c.textureWidth,c.textureHeight,{format:Bi,type:jn,depthTexture:new xo(c.textureWidth,c.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{const de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ln(p.framebufferWidth,p.framebufferHeight,{format:Bi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Te.setContext(r),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(Q){for(let fe=0;fe<Q.removed.length;fe++){const de=Q.removed[fe],me=A.indexOf(de);me>=0&&(A[me]=null,b[me].disconnect(de))}for(let fe=0;fe<Q.added.length;fe++){const de=Q.added[fe];let me=A.indexOf(de);if(me===-1){for(let Ue=0;Ue<b.length;Ue++)if(Ue>=A.length){A.push(de),me=Ue;break}else if(A[Ue]===null){A[Ue]=de,me=Ue;break}if(me===-1)break}const pe=b[me];pe&&pe.connect(de)}}function P(Q,fe){fe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(fe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let fe=Q.near,de=Q.far;x.texture!==null&&(x.depthNear>0&&(fe=x.depthNear),x.depthFar>0&&(de=x.depthFar)),Z.near=R.near=L.near=fe,Z.far=R.far=L.far=de,(F!==Z.near||H!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),F=Z.near,H=Z.far),Z.layers.mask=Q.layers.mask|6,L.layers.mask=Z.layers.mask&-5,R.layers.mask=Z.layers.mask&-3;const me=Q.parent,pe=Z.cameras;P(Z,me);for(let Ue=0;Ue<pe.length;Ue++)P(pe[Ue],me);Z.projectionMatrix.copy(L.projectionMatrix),Z.projectionMatrixInverse.copy(L.projectionMatrixInverse),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),B(Q,Z,me)};function B(Q,fe,de){de===null?Q.matrix.copy(fe.matrixWorld):(Q.matrix.copy(de.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(fe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(fe.projectionMatrix),Q.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=bh*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(c===null&&p===null))return l},this.setFoveation=function(Q){l=Q,c!==null&&(c.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function(Q){return f[Q]};let q=null;function re(Q,fe){if(d=fe.getViewerPose(u||o),_=fe,d!==null){const de=d.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let me=!1;de.length!==Z.cameras.length&&(Z.cameras.length=0,me=!0);for(let Fe=0;Fe<de.length;Fe++){const Oe=de[Fe];let ze=null;if(p!==null)ze=p.getViewport(Oe);else{const wt=h.getViewSubImage(c,Oe);ze=wt.viewport,Fe===0&&(e.setRenderTargetTextures(M,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(M))}let Ze=W[Fe];Ze===void 0&&(Ze=new Jn,Ze.layers.enable(Fe),Ze.viewport=new Ot,W[Fe]=Ze),Ze.matrix.fromArray(Oe.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Oe.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ze.x,ze.y,ze.width,ze.height),Fe===0&&(Z.matrix.copy(Ze.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),me===!0&&Z.cameras.push(Ze)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){h=i.getBinding();const Fe=h.getDepthInformation(de[0]);Fe&&Fe.isValid&&Fe.texture&&x.init(Fe,r.renderState)}if(pe&&pe.includes("camera-access")&&S){e.state.unbindTexture(),h=i.getBinding();for(let Fe=0;Fe<de.length;Fe++){const Oe=de[Fe].camera;if(Oe){let ze=f[Oe];ze||(ze=new Lx,f[Oe]=ze);const Ze=h.getCameraImage(Oe);ze.sourceTexture=Ze}}}}for(let de=0;de<b.length;de++){const me=A[de],pe=b[de];me!==null&&pe!==void 0&&pe.update(me,fe,u||o)}q&&q(Q,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),_=null}const Te=new Fx;Te.setAnimationLoop(re),this.setAnimationLoop=function(Q){q=Q},this.dispose=function(){}}}const Db=new Mt,qx=new it;qx.set(-1,0,0,0,1,0,0,0,1);function Ib(t,e){function n(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function i(x,f){f.color.getRGB(x.fogColor.value,Dx(t)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function r(x,f,m,y,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(x,f):f.isMeshLambertMaterial?(s(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(x,f),h(x,f)):f.isMeshPhongMaterial?(s(x,f),d(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(x,f),c(x,f),f.isMeshPhysicalMaterial&&p(x,f,M)):f.isMeshMatcapMaterial?(s(x,f),_(x,f)):f.isMeshDepthMaterial?s(x,f):f.isMeshDistanceMaterial?(s(x,f),S(x,f)):f.isMeshNormalMaterial?s(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&a(x,f)):f.isPointsMaterial?l(x,f,m,y):f.isSpriteMaterial?u(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,n(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,n(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===Vn&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,n(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===Vn&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,n(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,n(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);const m=e.get(f),y=m.envMap,M=m.envMapRotation;y&&(x.envMap.value=y,x.envMapRotation.value.setFromMatrix4(Db.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(qx),x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,n(f.map,x.mapTransform))}function a(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function l(x,f,m,y){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*m,x.scale.value=y*.5,f.map&&(x.map.value=f.map,n(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function u(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,n(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function d(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function h(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function c(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function p(x,f,m){x.ior.value=f.ior,f.diffuseRoughness>0&&(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Vn&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.retroreflectivity>0&&(x.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=m.texture,x.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,f){f.matcap&&(x.matcap.value=f.matcap)}function S(x,f){const m=e.get(f).light;x.referencePosition.value.setFromMatrixPosition(m.matrixWorld),x.nearDistance.value=m.shadow.camera.near,x.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Nb(t,e,n,i){let r={},s={};function o(m,y){const M=y.program;i.uniformBlockBinding(m,M,r[m.id])}function a(m,y){let M=r[m.id];M===void 0&&(_(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",x));const b=y.program;i.updateUBOMapping(m,b);const A=e.render.frame;s[m.id]!==A&&(u(m),s[m.id]=A)}function l(m){const y=t.createBuffer(),M=m.__size,b=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,b),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function u(m){const y=r[m.id],M=m.uniforms,b=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let A=0,v=M.length;A<v;A++){const E=M[A];if(Array.isArray(E))for(let I=0,L=E.length;I<L;I++)d(E[I],A,I,b);else d(E,A,0,b)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(m,y,M,b){if(c(m,y,M,b)===!0){const A=m.__offset,v=m.value;if(Array.isArray(v)){let E=0;for(let I=0;I<v.length;I++){const L=v[I],R=S(L,!0);h(L,m.__data,E),E+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function h(m,y,M){typeof m=="number"||typeof m=="boolean"?y[M]=m:m.isMatrix3?(y[M]=m.elements[0],y[M+1]=m.elements[1],y[M+2]=m.elements[2],y[M+3]=0,y[M+4]=m.elements[3],y[M+5]=m.elements[4],y[M+6]=m.elements[5],y[M+7]=0,y[M+8]=m.elements[6],y[M+9]=m.elements[7],y[M+10]=m.elements[8],y[M+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-M),M):m.toArray(y,M)}function c(m,y,M,b){const A=m.value,v=y+"_"+M;if(Array.isArray(A)){b[v]===void 0&&(b[v]=[]);const E=b[v];let I=!1;for(let L=0;L<A.length;L++)p(A[L],E,L)===!0&&(I=!0);return I}return p(A,b,v)}function p(m,y,M){if(y[M]===void 0)return typeof m=="number"||typeof m=="boolean"?y[M]=m:ArrayBuffer.isView(m)?y[M]=m.slice():y[M]=m.clone(),!0;{const b=y[M];if(typeof m=="number"||typeof m=="boolean"){if(b!==m)return y[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(b.equals(m)===!1)return b.copy(m),!0}}return!1}function _(m){const y=m.uniforms;let M=0;const b=16;for(let v=0,E=y.length;v<E;v++){const I=Array.isArray(y[v])?y[v]:[y[v]];for(let L=0,R=I.length;L<R;L++){const W=I[L],Z=Array.isArray(W.value)?W.value:[W.value],F=Array.isArray(y[v])||Array.isArray(W.value);let H=M;for(let X=0,O=Z.length;X<O;X++){const P=Z[X],B=S(P,F),q=M%b,re=q%B.boundary,Te=q+re;M+=re,Te!==0&&b-Te<B.storage&&(M+=b-Te),X===0&&(H=M),M+=B.storage}const Y=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new Y((M-H)/Float32Array.BYTES_PER_ELEMENT),W.__offset=H}}const A=M%b;return A>0&&(M+=b-A),m.__size=M,m.__cache={},this}function S(m,y){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):je("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(m){const y=m.target;y.removeEventListener("dispose",x),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const m in r)t.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:f}}const Ub=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function Fb(){return Ui===null&&(Ui=new Tx(Ub,16,16,ps,Pn),Ui.name="DFG_LUT",Ui.minFilter=On,Ui.magFilter=On,Ui.wrapS=tr,Ui.wrapT=tr,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class Ob{constructor(e={}){const{canvas:n=i1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:c=!1,outputBufferType:p=jn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const S=p,x=new Set([Vp,Hp,Gp]),f=new Set([jn,Hi,za,_o,zp,Bp]),m=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let b=null,A=null;const v=[],E=[];let I=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let R=!1,W=null,Z=null,F=null,H=null;this._outputColorSpace=Qn;let Y=0,X=0,O=null,P=-1,B=null;const q=new Ot,re=new Ot;let Te=null;const Q=new Ke(0);let fe=0,de=n.width,me=n.height,pe=1,Ue=null,tt=null;const Fe=new Ot(0,0,de,me),Oe=new Ot(0,0,de,me);let ze=!1;const Ze=new ka,wt=new Yp;let _t=!1,Qe=!1;const rt=new Mt,Nt=new V,St=new Ot,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function He(){return O===null?pe:1}let N=i;function qe(g,w){return n.getContext(g,w)}let We,Ye,ve,nt,Se,Le,C,T,K,ue,te,ge,xe,ee,ne,_e,U,ie,j,k,$,J,se;try{const g={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Pp}`),n.addEventListener("webglcontextlost",he,!1),n.addEventListener("webglcontextrestored",Ve,!1),n.addEventListener("webglcontextcreationerror",we,!1),N===null){const w="webgl2";if(N=qe(w,g),N===null)throw qe(w)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(g){throw n.removeEventListener("webglcontextlost",he,!1),n.removeEventListener("webglcontextrestored",Ve,!1),n.removeEventListener("webglcontextcreationerror",we,!1),gt("WebGLRenderer: "+g.message),g}function Ee(){We=new kT(N),We.init(),$=new bb(N,We),Ye=new CT(N,We,e,$),ve=new Tb(N,We),Ye.reversedDepthBuffer&&c&&ve.buffers.depth.setReversed(!0),Z=N.createFramebuffer(),F=N.createFramebuffer(),H=N.createFramebuffer(),nt=new VT(N),Se=new fb,Le=new Ab(N,We,ve,Se,Ye,$,nt),C=new BT(L),T=new X1(N),J=new bT(N,T),K=new GT(N,T,nt,J),ue=new XT(N,K,T,J,nt),ie=new WT(N,Ye,Le),ne=new PT(Se),te=new cb(L,C,We,Ye,J,ne),ge=new Ib(L,Se),xe=new hb,ee=new xb(We),U=new AT(L,C,ve,ue,_,l),_e=new wb(L,ue,Ye),se=new Nb(N,nt,Ye,ve),j=new RT(N,We,nt),k=new HT(N,We,nt),nt.programs=te.programs,L.capabilities=Ye,L.extensions=We,L.properties=Se,L.renderLists=xe,L.shadowMap=_e,L.state=ve,L.info=nt}S!==jn&&(I=new YT(S,n.width,n.height,a,r,s));const oe=new Lb(L,N);this.xr=oe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const g=We.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){const g=We.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(g){g!==void 0&&(pe=g,this.setSize(de,me,!1))},this.getSize=function(g){return g.set(de,me)},this.setSize=function(g,w,D=!0){if(oe.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}de=g,me=w,n.width=Math.floor(g*pe),n.height=Math.floor(w*pe),D===!0&&(n.style.width=g+"px",n.style.height=w+"px"),I!==null&&I.setSize(n.width,n.height),this.setViewport(0,0,g,w)},this.getDrawingBufferSize=function(g){return g.set(de*pe,me*pe).floor()},this.setDrawingBufferSize=function(g,w,D){de=g,me=w,pe=D,n.width=Math.floor(g*D),n.height=Math.floor(w*D),this.setViewport(0,0,g,w)},this.setEffects=function(g){if(S===jn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(g){for(let w=0;w<g.length;w++)if(g[w].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(g||[])},this.getCurrentViewport=function(g){return g.copy(q)},this.getViewport=function(g){return g.copy(Fe)},this.setViewport=function(g,w,D,G){g.isVector4?Fe.set(g.x,g.y,g.z,g.w):Fe.set(g,w,D,G),ve.viewport(q.copy(Fe).multiplyScalar(He()).round())},this.getScissor=function(g){return g.copy(Oe)},this.setScissor=function(g,w,D,G){g.isVector4?Oe.set(g.x,g.y,g.z,g.w):Oe.set(g,w,D,G),ve.scissor(re.copy(Oe).multiplyScalar(He()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(g){ve.setScissorTest(ze=g)},this.setOpaqueSort=function(g){Ue=g},this.setTransparentSort=function(g){tt=g},this.getClearColor=function(g){return g.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(g=!0,w=!0,D=!0){let G=0;if(g){let z=!1;if(O!==null){const le=O.texture.format;z=x.has(le)}if(z){const le=O.texture.type,ae=f.has(le),ce=U.getClearColor(),ye=U.getClearAlpha(),Pe=ce.r,Be=ce.g,ut=ce.b;ae?(m[0]=Pe,m[1]=Be,m[2]=ut,m[3]=ye,N.clearBufferuiv(N.COLOR,0,m)):(y[0]=Pe,y[1]=Be,y[2]=ut,y[3]=ye,N.clearBufferiv(N.COLOR,0,y))}else G|=N.COLOR_BUFFER_BIT}w&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),D&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(g){g.setRenderer(this),W=g},this.dispose=function(){n.removeEventListener("webglcontextlost",he,!1),n.removeEventListener("webglcontextrestored",Ve,!1),n.removeEventListener("webglcontextcreationerror",we,!1),U.dispose(),xe.dispose(),ee.dispose(),Le.dispose(),Se.dispose(),C.dispose(),ue.dispose(),K.dispose(),J.dispose(),se.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",an),oe.removeEventListener("sessionend",wn),Zt.stop()};function he(g){g.preventDefault(),ic("WebGLRenderer: Context Lost."),R=!0}function Ve(){ic("WebGLRenderer: Context Restored."),R=!1;const g=nt.autoReset,w=_e.enabled,D=_e.autoUpdate,G=_e.needsUpdate,z=_e.type;Ee(),nt.autoReset=g,_e.enabled=w,_e.autoUpdate=D,_e.needsUpdate=G,_e.type=z}function we(g){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function et(g){const w=g.target;w.removeEventListener("dispose",et),st(w)}function st(g){kt(g),Se.remove(g)}function kt(g){const w=Se.get(g).programs;w!==void 0&&(w.forEach(function(D){te.releaseProgram(D)}),g.isShaderMaterial&&te.releaseShaderCache(g))}this.renderBufferDirect=function(g,w,D,G,z,le){w===null&&(w=be);const ae=z.isMesh&&z.matrixWorld.determinantAffine()<0,ce=Ja(g,w,D,G,z);ve.setMaterial(G,ae);let ye=D.index,Pe=1;if(G.wireframe===!0){if(ye=K.getWireframeAttribute(D),ye===void 0)return;Pe=2}const Be=D.drawRange,ut=D.attributes.position;let Ie=Be.start*Pe,at=(Be.start+Be.count)*Pe;le!==null&&(Ie=Math.max(Ie,le.start*Pe),at=Math.min(at,(le.start+le.count)*Pe)),ye!==null?(Ie=Math.max(Ie,0),at=Math.min(at,ye.count)):ut!=null&&(Ie=Math.max(Ie,0),at=Math.min(at,ut.count));const Ut=at-Ie;if(Ut<0||Ut===1/0)return;J.setup(z,G,ce,D,ye);let Tt,xt=j;if(ye!==null&&(Tt=T.get(ye),xt=k,xt.setIndex(Tt)),z.isMesh)G.wireframe===!0?(ve.setLineWidth(G.wireframeLinewidth*He()),xt.setMode(N.LINES)):xt.setMode(N.TRIANGLES);else if(z.isLine){let Gt=G.linewidth;Gt===void 0&&(Gt=1),ve.setLineWidth(Gt*He()),z.isLineSegments?xt.setMode(N.LINES):z.isLineLoop?xt.setMode(N.LINE_LOOP):xt.setMode(N.LINE_STRIP)}else z.isPoints?xt.setMode(N.POINTS):z.isSprite&&xt.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(We.get("WEBGL_multi_draw"))xt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Gt=z._multiDrawStarts,Ce=z._multiDrawCounts,qt=z._multiDrawCount,pt=ye?T.get(ye).bytesPerElement:1,Wi=Se.get(G).currentProgram.getUniforms();for(let Ct=0;Ct<qt;Ct++)Wi.setValue(N,"_gl_DrawID",Ct),xt.render(Gt[Ct]/pt,Ce[Ct])}else if(z.isInstancedMesh)xt.renderInstances(Ie,Ut,z.count);else if(D.isInstancedBufferGeometry){const Gt=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Ce=Math.min(D.instanceCount,Gt);xt.renderInstances(Ie,Ut,Ce)}else xt.render(Ie,Ut)};function nn(g,w,D,G){W!==null&&g.isNodeMaterial&&W.setObject(G,g),_t===!0&&ne.setState(g,D,!1),g.transparent===!0&&g.side===hi&&g.forceSinglePass===!1?(g.side=Vn,g.needsUpdate=!0,Xr(g,w,G),g.side=hs,g.needsUpdate=!0,Xr(g,w,G),g.side=hi):Xr(g,w,G)}this.compile=function(g,w,D=null){D===null&&(D=g),W!==null&&W.renderStart(g,w,D),A=ee.get(D),A.init(w),E.push(A),D.traverseVisible(function(z){z.isLight&&z.layers.test(w.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),g!==D&&g.traverseVisible(function(z){z.isLight&&z.layers.test(w.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights(),W!==null&&W.updateLights(A.state.lightsArray),Qe=this.localClippingEnabled,_t=ne.init(this.clippingPlanes,Qe),_t===!0&&ne.setGlobalState(this.clippingPlanes,w),W!==null&&_e.render(A.state.shadowsArray,D,w);const G=new Set;return g.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const le=z.material;if(le)if(Array.isArray(le))for(let ae=0;ae<le.length;ae++){const ce=le[ae];nn(ce,D,w,z),G.add(ce)}else nn(le,D,w,z),G.add(le)}),A=E.pop(),W!==null&&W.renderEnd(),G},this.compileAsync=function(g,w,D=null){const G=this.compile(g,w,D);return new Promise(z=>{function le(){if(G.forEach(function(ae){const ye=Se.get(ae).currentProgram;(ye===void 0||ye.isReady())&&G.delete(ae)}),G.size===0){z(g);return}setTimeout(le,10)}We.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let oi=null;function xi(g){oi&&oi(g)}function an(){Zt.stop()}function wn(){Zt.start()}const Zt=new Fx;Zt.setAnimationLoop(xi),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(g){oi=g,oe.setAnimationLoop(g),g===null?Zt.stop():Zt.start()},oe.addEventListener("sessionstart",an),oe.addEventListener("sessionend",wn),this.render=function(g,w){if(w!==void 0&&w.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;W!==null&&W.renderStart(g,w);const D=oe.enabled===!0&&oe.isPresenting===!0,G=I!==null&&(O===null||D)&&I.begin(L,O);if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(w),w=oe.getCamera()),g.isScene===!0&&g.onBeforeRender(L,g,w,O),A=ee.get(g,E.length),A.init(w),A.state.textureUnits=Le.getTextureUnits(),E.push(A),rt.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),w.isArrayCamera?wt.setFromArrayCamera(w):Ze.setFromProjectionMatrix(rt,Ci,w.reversedDepth),Qe=this.localClippingEnabled,_t=ne.init(this.clippingPlanes,Qe),b=xe.get(g,v.length),b.init(),v.push(b),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const ae=L.xr.getDepthSensingMesh();ae!==null&&ln(ae,w,-1/0,L.sortObjects)}ln(g,w,0,L.sortObjects),b.finish(),W!==null&&W.updateLights(A.state.lightsArray),L.sortObjects===!0&&b.sort(Ue,tt),De=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,De&&U.addToRenderList(b,g),this.info.autoReset===!0&&this.info.reset(),_t===!0&&ne.beginShadows();const z=A.state.shadowsArray;if(_e.render(z,g,w),_t===!0&&ne.endShadows(),(G&&I.hasRenderPass())===!1){const ae=b.opaque,ce=b.transmissive;if(A.setupLights(),w.isArrayCamera){const ye=w.cameras;if(ce.length>0)for(let Pe=0,Be=ye.length;Pe<Be;Pe++){const ut=ye[Pe];Co(ae,ce,g,ut)}De&&U.render(g);for(let Pe=0,Be=ye.length;Pe<Be;Pe++){const ut=ye[Pe];ai(b,g,ut,ut.viewport)}}else ce.length>0&&Co(ae,ce,g,w),De&&U.render(g),ai(b,g,w)}O!==null&&X===0&&(Le.updateMultisampleRenderTarget(O),Le.updateRenderTargetMipmap(O)),G&&I.end(L),g.isScene===!0&&g.onAfterRender(L,g,w),J.resetDefaultState(),P=-1,B=null,E.pop(),E.length>0?(A=E[E.length-1],Le.setTextureUnits(A.state.textureUnits),_t===!0&&ne.setGlobalState(L.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,W!==null&&W.renderEnd()};function ln(g,w,D,G){if(g.visible===!1)return;if(g.layers.test(w.layers)){if(g.isGroup)D=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(w);else if(g.isLight)A.pushLight(g),g.castShadow&&A.pushShadow(g);else if(g.isSprite){const ae=w.isArrayCamera?wt:Ze;if(!g.frustumCulled||g.intersectsFrustum(ae)){G&&St.setFromMatrixPosition(g.matrixWorld).applyMatrix4(rt);const ce=ue.update(g),ye=g.material;ye.visible&&b.push(g,ce,ye,D,St.z,null,w)}}else if(g.isMesh||g.isLine||g.isPoints){const ae=w.isArrayCamera?wt:Ze;if(!g.frustumCulled||g.intersectsFrustum(ae)){const ce=ue.update(g),ye=g.material;if(G&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),St.copy(g.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),St.copy(ce.boundingSphere.center)),St.applyMatrix4(g.matrixWorld).applyMatrix4(rt)),Array.isArray(ye)){const Pe=ce.groups;for(let Be=0,ut=Pe.length;Be<ut;Be++){const Ie=Pe[Be],at=ye[Ie.materialIndex];at&&at.visible&&b.push(g,ce,at,D,St.z,Ie,w)}}else ye.visible&&b.push(g,ce,ye,D,St.z,null,w)}}}const le=g.children;for(let ae=0,ce=le.length;ae<ce;ae++)ln(le[ae],w,D,G)}function ai(g,w,D,G){const{opaque:z,transmissive:le,transparent:ae}=g;A.setupLightsView(D),_t===!0&&ne.setGlobalState(L.clippingPlanes,D),G&&ve.viewport(q.copy(G)),z.length>0&&Vi(z,w,D),le.length>0&&Vi(le,w,D),ae.length>0&&Vi(ae,w,D),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Co(g,w,D,G){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){const Ie=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new Ln(1,1,{generateMipmaps:!0,type:Ie?Pn:jn,minFilter:Ar,samples:Math.max(4,Ye.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const le=A.state.transmissionRenderTarget[G.id],ae=G.viewport||q;le.setSize(ae.z*L.transmissionResolutionScale,ae.w*L.transmissionResolutionScale);const ce=L.getRenderTarget(),ye=L.getActiveCubeFace(),Pe=L.getActiveMipmapLevel();L.setRenderTarget(le),L.getClearColor(Q),fe=L.getClearAlpha(),fe<1&&L.setClearColor(16777215,.5),L.clear(),De&&U.render(D);const Be=L.toneMapping;L.toneMapping=rr;const ut=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),_t===!0&&ne.setGlobalState(L.clippingPlanes,G),Vi(g,D,G),Le.updateMultisampleRenderTarget(le),Le.updateRenderTargetMipmap(le),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let at=0,Ut=w.length;at<Ut;at++){const Tt=w[at],{object:xt,geometry:Gt,material:Ce,group:qt}=Tt;if(Ce.side===hi&&xt.layers.test(G.layers)){const pt=Ce.side;Ce.side=Vn,Ce.needsUpdate=!0,Ka(xt,D,G,Gt,Ce,qt),Ce.side=pt,Ce.needsUpdate=!0,Ie=!0}}Ie===!0&&(Le.updateMultisampleRenderTarget(le),Le.updateRenderTargetMipmap(le))}L.setRenderTarget(ce,ye,Pe),L.setClearColor(Q,fe),ut!==void 0&&(G.viewport=ut),L.toneMapping=Be}function Vi(g,w,D){const G=w.isScene===!0?w.overrideMaterial:null;for(let z=0,le=g.length;z<le;z++){const ae=g[z],{object:ce,geometry:ye,group:Pe}=ae;let Be=ae.material;Be.allowOverride===!0&&G!==null&&(Be=G),ce.layers.test(D.layers)&&Ka(ce,w,D,ye,Be,Pe)}}function Ka(g,w,D,G,z,le){W!==null&&z.isNodeMaterial&&W.setObject(g,z),g.onBeforeRender(L,w,D,G,z,le),g.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),z.onBeforeRender(L,w,D,G,g,le),z.transparent===!0&&z.side===hi&&z.forceSinglePass===!1?(z.side=Vn,z.needsUpdate=!0,L.renderBufferDirect(D,w,G,z,g,le),z.side=hs,z.needsUpdate=!0,L.renderBufferDirect(D,w,G,z,g,le),z.side=hi):L.renderBufferDirect(D,w,G,z,g,le),g.onAfterRender(L,w,D,G,z,le)}function Za(g){let w=0;for(const D of g)D.texture!==null&&w++;return w}function Xr(g,w,D){w.isScene!==!0&&(w=be);const G=Se.get(g),z=A.state.lights,le=A.state.shadowsArray,ae=z.state.version,ce=te.getParameters(g,z.state,le,w,D,A.state.lightProbeGridArray),ye=te.getProgramCacheKey(ce);let Pe=G.programs;G.environment=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,G.fog=w.fog;const Be=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap;G.envMap=C.get(g.envMap||G.environment,Be),G.envMapRotation=G.environment!==null&&g.envMap===null?w.environmentRotation:g.envMapRotation,Pe===void 0&&(g.addEventListener("dispose",et),Pe=new Map,G.programs=Pe,G.programVariants=new Map);let ut=Pe.get(ye);if(ut!==void 0){if(G.currentProgram===ut&&G.lightsStateVersion===ae)return li(g,ce),ut}else ce.uniforms=te.getUniforms(g),W!==null&&g.isNodeMaterial&&W.build(g,D,ce),g.onBeforeCompile(ce,L),ut=te.acquireProgram(ce,ye),Pe.set(ye,ut),G.uniforms=ce.uniforms;const Ie=G.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(Ie.clippingPlanes=ne.uniform),li(g,ce),G.needsLights=ja(g),G.lightsStateVersion=ae,G.needsLights&&(Ie.ambientLightColor.value=z.state.ambient,Ie.lightProbe.value=z.state.probe,Ie.sunLights.value=z.state.sun,Ie.sunLightShadows.value=z.state.sunShadow,Ie.directionalLights.value=z.state.directional,Ie.directionalLightShadows.value=z.state.directionalShadow,Ie.spotLights.value=z.state.spot,Ie.spotLightShadows.value=z.state.spotShadow,Ie.rectAreaLights.value=z.state.rectArea,Ie.ltc_1.value=z.state.rectAreaLTC1,Ie.ltc_2.value=z.state.rectAreaLTC2,Ie.pointLights.value=z.state.point,Ie.pointLightShadows.value=z.state.pointShadow,Ie.hemisphereLights.value=z.state.hemi,Ie.sunShadowMatrix.value=z.state.sunShadowMatrix,Ie.sunShadowCascade.value=z.state.sunShadowCascade,Ie.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ie.spotLightMatrix.value=z.state.spotLightMatrix,Ie.spotLightMap.value=z.state.spotLightMap,Ie.pointShadowMatrix.value=z.state.pointShadowMatrix),G.numLightProbeGrids=Za(A.state.lightProbeGridArray),G.currentProgram=ut,G.uniformsList=null,ut}function Qa(g,w,D,G,z){const le=Se.get(g),ae=le.currentProgram.id+","+G+","+z;let ce=le.programVariants.get(ae);return ce===void 0?(ce=Xr(g,w,D),le.programVariants.set(ae,ce)):(le.currentProgram=ce,le.uniformsList=null,le.outputColorSpace=G,le.toneMapping=z),ce}function yi(g){if(g.uniformsList===null){const w=g.currentProgram.getUniforms();g.uniformsList=Eu.seqWithValue(w.seq,g.uniforms)}return g.uniformsList}function li(g,w){const D=Se.get(g);D.outputColorSpace=w.outputColorSpace,D.batching=w.batching,D.batchingColor=w.batchingColor,D.instancing=w.instancing,D.instancingColor=w.instancingColor,D.instancingMorph=w.instancingMorph,D.skinning=w.skinning,D.morphTargets=w.morphTargets,D.morphNormals=w.morphNormals,D.morphColors=w.morphColors,D.morphTargetsCount=w.morphTargetsCount,D.numClippingPlanes=w.numClippingPlanes,D.numIntersection=w.numClipIntersection,D.vertexAlphas=w.vertexAlphas,D.vertexTangents=w.vertexTangents,D.toneMapping=w.toneMapping}function Ja(g,w,D,G,z){w.isScene!==!0&&(w=be),Le.resetTextureUnits();const le=w.fog,ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?w.environment:null,ce=O===null?L.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ft.workingColorSpace,ye=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pe=C.get(G.envMap||ae,ye),Be=G.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,ut=!!D.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!D.morphAttributes.position,at=!!D.morphAttributes.normal,Ut=!!D.morphAttributes.color;let Tt=rr;G.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Tt=L.toneMapping);const xt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Gt=xt!==void 0?xt.length:0,Ce=Se.get(G),qt=A.state.lights;if(_t===!0&&(Qe===!0||g!==B)){const Xe=g===B&&G.id===P;ne.setState(G,g,Xe)}let pt=!1,Wi=!1;G.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==qt.state.version||z.isBatchedMesh&&Ce.batching===!1||!z.isBatchedMesh&&Ce.batching===!0||z.isBatchedMesh&&Ce.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ce.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ce.instancing===!1||!z.isInstancedMesh&&Ce.instancing===!0||z.isSkinnedMesh&&Ce.skinning===!1||!z.isSkinnedMesh&&Ce.skinning===!0||z.isInstancedMesh&&Ce.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ce.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ce.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ce.instancingMorph===!1&&z.morphTexture!==null||Ce.envMap!==Pe||G.fog===!0&&Ce.fog!==le||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ne.numPlanes||Ce.numIntersection!==ne.numIntersection)||Ce.vertexAlphas!==Be||Ce.vertexTangents!==ut||Ce.morphTargets!==Ie||Ce.morphNormals!==at||Ce.morphColors!==Ut||Ce.morphTargetsCount!==Gt||Ce.numLightProbeGrids!==Za(A.state.lightProbeGridArray)?pt=!0:(Ce.outputColorSpace!==ce||Ce.toneMapping!==Tt)&&(Wi=!0):(pt=!0,Ce.__version=G.version);let Ct=Ce.currentProgram;(pt===!0||Wi===!0)&&(Ct=Wi===!0?Qa(G,w,z,ce,Tt):Xr(G,w,z),W&&G.isNodeMaterial&&W.onUpdateProgram(G,Ct,Ce));let qr=!1,qn=!1,Yn=!1;const dt=Ct.getUniforms(),Qt=Ce.uniforms;if(ve.useProgram(Ct.program)&&(qr=!0,qn=!0,Yn=!0),G.id!==P&&(P=G.id,qn=!0),qr||B!==g){ve.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),dt.setValue(N,"projectionMatrix",g.projectionMatrix),dt.setValue(N,"viewMatrix",g.matrixWorldInverse);const bt=dt.map.cameraPosition;bt!==void 0&&bt.setValue(N,Nt.setFromMatrixPosition(g.matrixWorld)),Ye.logarithmicDepthBuffer&&dt.setValue(N,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&dt.setValue(N,"isOrthographic",g.isOrthographicCamera===!0),B!==g&&(B=g,qn=!0,Yn=!0)}if(Ce.needsLights&&(qt.state.sunShadowMap.length>0&&dt.setValue(N,"sunShadowMap",qt.state.sunShadowMap,Le),qt.state.directionalShadowMap.length>0&&dt.setValue(N,"directionalShadowMap",qt.state.directionalShadowMap,Le),qt.state.spotShadowMap.length>0&&dt.setValue(N,"spotShadowMap",qt.state.spotShadowMap,Le),qt.state.pointShadowMap.length>0&&dt.setValue(N,"pointShadowMap",qt.state.pointShadowMap,Le)),z.isSkinnedMesh){dt.setOptional(N,z,"bindMatrix"),dt.setOptional(N,z,"bindMatrixInverse");const Xe=z.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),dt.setValue(N,"boneTexture",Xe.boneTexture,Le))}z.isBatchedMesh&&(dt.setOptional(N,z,"batchingTexture"),dt.setValue(N,"batchingTexture",z._matricesTexture,Le),dt.setOptional(N,z,"batchingIdTexture"),dt.setValue(N,"batchingIdTexture",z._indirectTexture,Le),dt.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&dt.setValue(N,"batchingColorTexture",z._colorsTexture,Le));const yt=D.morphAttributes;if((yt.position!==void 0||yt.normal!==void 0||yt.color!==void 0)&&ie.update(z,D,Ct),(qn||Ce.receiveShadow!==z.receiveShadow)&&(Ce.receiveShadow=z.receiveShadow,dt.setValue(N,"receiveShadow",z.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&w.environment!==null&&(Qt.envMapIntensity.value=w.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=Fb()),qn){if(dt.setValue(N,"toneMappingExposure",L.toneMappingExposure),Ce.needsLights&&Dc(Qt,Yn),le&&G.fog===!0&&ge.refreshFogUniforms(Qt,le),ge.refreshMaterialUniforms(Qt,G,pe,me,A.state.transmissionRenderTarget[g.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const Xe=M;let bt=0;for(const hn of A.state.lightProbeGridArray)hn.texture!==null&&(Xe.textures[bt]=hn.texture,Xe.min[bt]=hn.boundingBox.min,Xe.max[bt]=hn.boundingBox.max,Xe.resolution[bt]=hn.resolution,bt++);for(const hn in Xe)Xe[hn].length=bt;Qt.probesSH.value=Xe.textures,Qt.probesMin.value=Xe.min,Qt.probesMax.value=Xe.max,Qt.probesResolution.value=Xe.resolution}Eu.upload(N,yi(Ce),Qt,Le)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Eu.upload(N,yi(Ce),Qt,Le),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&dt.setValue(N,"center",z.center),dt.setValue(N,"modelViewMatrix",z.modelViewMatrix),dt.setValue(N,"normalMatrix",z.normalMatrix),dt.setValue(N,"modelMatrix",z.matrixWorld),G.uniformsGroups!==void 0){const Xe=G.uniformsGroups;for(let bt=0,hn=Xe.length;bt<hn;bt++){const Ss=Xe[bt];se.update(Ss,Ct),se.bind(Ss,Ct)}}return Ct}function Dc(g,w){g.ambientLightColor.needsUpdate=w,g.lightProbe.needsUpdate=w,g.sunLights.needsUpdate=w,g.sunLightShadows.needsUpdate=w,g.directionalLights.needsUpdate=w,g.directionalLightShadows.needsUpdate=w,g.pointLights.needsUpdate=w,g.pointLightShadows.needsUpdate=w,g.spotLights.needsUpdate=w,g.spotLightShadows.needsUpdate=w,g.rectAreaLights.needsUpdate=w,g.hemisphereLights.needsUpdate=w}function ja(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(g,w,D){const G=Se.get(g);G.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Se.get(g.texture).__webglTexture=w,Se.get(g.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:D,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,w){const D=Se.get(g);D.__webglFramebuffer=w,D.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(g,w=0,D=0){O=g,Y=w,X=D;let G=null,z=!1,le=!1;if(g){const ce=Se.get(g);if(ce.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(N.FRAMEBUFFER,ce.__webglFramebuffer),q.copy(g.viewport),re.copy(g.scissor),Te=g.scissorTest,ve.viewport(q),ve.scissor(re),ve.setScissorTest(Te),P=-1;return}else if(ce.__webglFramebuffer===void 0)Le.setupRenderTarget(g);else if(ce.__hasExternalTextures)Le.rebindTextures(g,Se.get(g.texture).__webglTexture,Se.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){const Be=g.depthTexture;if(ce.__boundDepthTexture!==Be){if(Be!==null&&Se.has(Be)&&(g.width!==Be.image.width||g.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(g)}}const ye=g.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(le=!0);const Pe=Se.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Pe[w])?G=Pe[w][D]:G=Pe[w],z=!0):g.samples>0&&Le.useMultisampledRTT(g)===!1?G=Se.get(g).__webglMultisampledFramebuffer:Array.isArray(Pe)?G=Pe[D]:G=Pe,q.copy(g.viewport),re.copy(g.scissor),Te=g.scissorTest}else q.copy(Fe).multiplyScalar(pe).floor(),re.copy(Oe).multiplyScalar(pe).floor(),Te=ze;if(D!==0&&(G=Z),ve.bindFramebuffer(N.FRAMEBUFFER,G)&&ve.drawBuffers(g,G),ve.viewport(q),ve.scissor(re),ve.setScissorTest(Te),z){const ce=Se.get(g.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+w,ce.__webglTexture,D)}else if(le){const ce=w;for(let ye=0;ye<g.textures.length;ye++){const Pe=Se.get(g.textures[ye]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ye,Pe.__webglTexture,D,ce)}}else if(g!==null&&D!==0){const ce=Se.get(g.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ce.__webglTexture,D)}P=-1};function el(g){const w=Se.get(g);return(w.__readFormat!==g.format||w.__readType!==g.type)&&(w.__readFormat=g.format,w.__readType=g.type,w.__formatReadable=Ye.textureFormatReadable(g.format),w.__typeReadable=Ye.textureTypeReadable(g.type)),w}this.readRenderTargetPixels=function(g,w,D,G,z,le,ae,ce=0){if(!(g&&g.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Se.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&ae!==void 0&&(ye=ye[ae],Array.isArray(ye)&&(ye=ye[0])),ye){ve.bindFramebuffer(N.FRAMEBUFFER,ye);try{const Pe=g.textures[ce],Be=Pe.format,ut=Pe.type;g.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ce);const Ie=el(Pe);if(Ie.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=g.width-G&&D>=0&&D<=g.height-z&&N.readPixels(w,D,G,z,$.convert(Be),$.convert(ut),le)}finally{const Pe=O!==null?Se.get(O).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(g,w,D,G,z,le,ae,ce=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Se.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&ae!==void 0&&(ye=ye[ae],Array.isArray(ye)&&(ye=ye[0])),ye)if(w>=0&&w<=g.width-G&&D>=0&&D<=g.height-z){ve.bindFramebuffer(N.FRAMEBUFFER,ye);const Pe=g.textures[ce],Be=Pe.format,ut=Pe.type;g.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ce);const Ie=el(Pe);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.bufferData(N.PIXEL_PACK_BUFFER,le.byteLength,N.STREAM_READ),N.readPixels(w,D,G,z,$.convert(Be),$.convert(ut),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const Ut=O!==null?Se.get(O).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,Ut);const Tt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await r1(N,Tt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,le),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(at),N.deleteSync(Tt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,w=null,D=0){const G=Math.pow(2,-D),z=Math.floor(g.image.width*G),le=Math.floor(g.image.height*G),ae=w!==null?w.x:0,ce=w!==null?w.y:0;Le.setTexture2D(g,0),N.copyTexSubImage2D(N.TEXTURE_2D,D,0,0,ae,ce,z,le),ve.unbindTexture()},this.copyTextureToTexture=function(g,w,D=null,G=null,z=0,le=0){let ae,ce,ye,Pe,Be,ut,Ie,at,Ut;const Tt=g.isCompressedTexture?g.mipmaps[le]:g.image;if(D!==null)ae=D.max.x-D.min.x,ce=D.max.y-D.min.y,ye=D.isBox3?D.max.z-D.min.z:1,Pe=D.min.x,Be=D.min.y,ut=D.isBox3?D.min.z:0;else{const dt=Math.pow(2,-z);ae=Math.floor(Tt.width*dt),ce=Math.floor(Tt.height*dt),g.isDataArrayTexture?ye=Tt.depth:g.isData3DTexture?ye=Math.floor(Tt.depth*dt):ye=1,Pe=0,Be=0,ut=0}G!==null?(Ie=G.x,at=G.y,Ut=G.z):(Ie=0,at=0,Ut=0);const xt=$.convert(w.format),Gt=$.convert(w.type);let Ce;w.isData3DTexture?(Le.setTexture3D(w,0),Ce=N.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(Le.setTexture2DArray(w,0),Ce=N.TEXTURE_2D_ARRAY):(Le.setTexture2D(w,0),Ce=N.TEXTURE_2D),ve.activeTexture(N.TEXTURE0),ve.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,w.flipY),ve.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),ve.pixelStorei(N.UNPACK_ALIGNMENT,w.unpackAlignment);const qt=ve.getParameter(N.UNPACK_ROW_LENGTH),pt=ve.getParameter(N.UNPACK_IMAGE_HEIGHT),Wi=ve.getParameter(N.UNPACK_SKIP_PIXELS),Ct=ve.getParameter(N.UNPACK_SKIP_ROWS),qr=ve.getParameter(N.UNPACK_SKIP_IMAGES);ve.pixelStorei(N.UNPACK_ROW_LENGTH,Tt.width),ve.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt.height),ve.pixelStorei(N.UNPACK_SKIP_PIXELS,Pe),ve.pixelStorei(N.UNPACK_SKIP_ROWS,Be),ve.pixelStorei(N.UNPACK_SKIP_IMAGES,ut);const qn=g.isDataArrayTexture||g.isData3DTexture,Yn=w.isDataArrayTexture||w.isData3DTexture;if(g.isDepthTexture){const dt=Se.get(g),Qt=Se.get(w),yt=Se.get(dt.__renderTarget),Xe=Se.get(Qt.__renderTarget);ve.bindFramebuffer(N.READ_FRAMEBUFFER,yt.__webglFramebuffer),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let bt=0;bt<ye;bt++)qn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(g).__webglTexture,z,ut+bt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(w).__webglTexture,le,Ut+bt)),N.blitFramebuffer(Pe,Be,Pe+ae,Be+ce,Ie,at,Ie+ae,at+ce,N.DEPTH_BUFFER_BIT,N.NEAREST);ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||g.isRenderTargetTexture||Se.has(g)){const dt=Se.get(g),Qt=Se.get(w);ve.bindFramebuffer(N.READ_FRAMEBUFFER,F),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,H);for(let yt=0;yt<ye;yt++)qn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,dt.__webglTexture,z,ut+yt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dt.__webglTexture,z),Yn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qt.__webglTexture,le,Ut+yt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Qt.__webglTexture,le),z!==0?N.blitFramebuffer(Pe,Be,Pe+ae,Be+ce,Ie,at,Ie+ae,at+ce,N.COLOR_BUFFER_BIT,N.NEAREST):Yn?N.copyTexSubImage3D(Ce,le,Ie,at,Ut+yt,Pe,Be,ae,ce):N.copyTexSubImage2D(Ce,le,Ie,at,Pe,Be,ae,ce);ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Yn?g.isDataTexture||g.isData3DTexture?N.texSubImage3D(Ce,le,Ie,at,Ut,ae,ce,ye,xt,Gt,Tt.data):w.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,le,Ie,at,Ut,ae,ce,ye,xt,Tt.data):N.texSubImage3D(Ce,le,Ie,at,Ut,ae,ce,ye,xt,Gt,Tt):g.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,le,Ie,at,ae,ce,xt,Gt,Tt.data):g.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,le,Ie,at,Tt.width,Tt.height,xt,Tt.data):N.texSubImage2D(N.TEXTURE_2D,le,Ie,at,ae,ce,xt,Gt,Tt);ve.pixelStorei(N.UNPACK_ROW_LENGTH,qt),ve.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pt),ve.pixelStorei(N.UNPACK_SKIP_PIXELS,Wi),ve.pixelStorei(N.UNPACK_SKIP_ROWS,Ct),ve.pixelStorei(N.UNPACK_SKIP_IMAGES,qr),le===0&&w.generateMipmaps===!0&&w.mipmapsAutoUpdate===!0&&N.generateMipmap(Ce),ve.unbindTexture()},this.initRenderTarget=function(g){Se.get(g).__webglFramebuffer===void 0&&Le.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?Le.setTextureCube(g,0):g.isData3DTexture?Le.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?Le.setTexture2DArray(g,0):Le.setTexture2D(g,0),ve.unbindTexture()},this.resetState=function(){Y=0,X=0,O=null,ve.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),n.unpackColorSpace=ft._getUnpackColorSpace()}}const wu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ro{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const zb=new tm(-1,1,1,-1,0,1);class Bb extends Vt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const kb=new Bb;class im{constructor(e){this._mesh=new lt(kb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Gb extends Ro{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Bn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ga.clone(e.uniforms),this.material=new Bn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new im(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wg extends Ro{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Hb extends Ro{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Vb{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new ke);this._width=i.width,this._height=i.height,n=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gb(wu),this.copyPass.material.blending=ss,this.timer=new H1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wg!==void 0&&(o instanceof wg?i=!0:o instanceof Hb&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Wb extends Ro{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ke}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const Xb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ke(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class So extends Ro{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ke(e.x,e.y):new ke(256,256),this.clearColor=new Ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(s,o,{type:Pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new Ln(s,o,{type:Pn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const c=new Ln(s,o,{type:Pn,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+d,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),s=Math.round(s/2),o=Math.round(o/2)}const a=Xb;this.highPassUniforms=Ga.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Bn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ke(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ga.clone(wu.uniforms),this.blendMaterial=new Bn({uniforms:this.copyUniforms,vertexShader:wu.vertexShader,fragmentShader:wu.fragmentShader,premultipliedAlpha:!0,blending:ir,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ke,this._oldClearAlpha=1,this._basic=new Rc,this._fsQuad=new im(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ke(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=So.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=So.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Bn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ke(.5,.5)},direction:{value:new ke(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Bn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}So.BlurDirectionX=new ke(1,0);So.BlurDirectionY=new ke(0,1);const $l={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class qb extends Ro{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ga.clone($l.uniforms),this.material=new Ix({name:$l.name,uniforms:this.uniforms,vertexShader:$l.vertexShader,fragmentShader:$l.fragmentShader}),this._fsQuad=new im(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ip?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Up?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Np&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const $e=24,Je=18,Ge=16,ci=Ge+3,ei=0,ra=1,Yb=2,$b=3,Tu=4,Kb=5,Qi=6,_a=7,Bf=8,vr=9,Yx=10,Ha=11,lc=[0,.82,.8,1.05,1.9,.55,1/0,1.2,1/0,1/0,3.8,.6],Lt={x:$e-4,z:Je-4},Wt={x:3,y:2,z:3},sa=[{x:9,y:3,z:7},{x:4,y:7,z:Je-5},{x:12,y:9,z:9},{x:$e-4,y:11,z:9}],Zb=["Pip","Bramble","Moss","Tuck"],Hs={x:10,y:12,z:Je-3};function Tg(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}class Qb{constructor(){this.cells=new Uint8Array($e*ci*Je),this.worn=new Float32Array($e*ci*Je),this.version=0,this.changed=[],this.trees=[],this.random=Tg(1)}index(e,n,i){return(n*Je+i)*$e+e}inside(e,n,i){return e>=0&&n>=0&&i>=0&&e<$e&&n<ci&&i<Je}get(e,n,i){return this.inside(e,n,i)?this.cells[this.index(e,n,i)]:n>=ci?vr:Qi}isOpen(e,n,i){return this.get(e,n,i)===ei}set(e,n,i,r){if(!this.inside(e,n,i))return;const s=this.index(e,n,i);this.cells[s]!==r&&(this.cells[s]=r,this.worn[s]=0,this.changed.push(s),this.version+=1)}diggable(e,n,i){return lc[this.get(e,n,i)]<1/0}inHill(e,n){return Math.abs(e-Lt.x)<=1&&Math.abs(n-Lt.z)<=1}generate(e){this.random=Tg(e);const n=this.random;this.changed.length=0,this.worn.fill(0),this.trees.length=0;const i=(a,l,u)=>Math.sin(a*.45+u)*.7+Math.cos(l*.38+u*1.7)*.7;for(let a=0;a<ci;a+=1)for(let l=0;l<Je;l+=1)for(let u=0;u<$e;u+=1){let d=vr;if(a===Ge-1)d=ra;else if(a<Ge-1){const h=i(u,l,a*.3);a+h*.6>12.5?d=Yb:a+h>8.5?d=$b:a+h>3.2?d=Tu:d=n()<.2?Qi:Tu,a===0&&(d=Qi)}this.cells[this.index(u,a,l)]=d}const r=(a,l,u,d,h,c)=>{const p=Math.ceil(d);for(let _=l-p;_<=l+p;_+=1)for(let S=u-p;S<=u+p;S+=1)for(let x=a-p;x<=a+p;x+=1){if(!this.inside(x,_,S)||_>=Ge-1||_<=0)continue;Math.hypot(x-a,(_-l)*1.3,S-u)<=d+n()*.4&&c(this.get(x,_,S))&&(this.cells[this.index(x,_,S)]=h)}};for(let a=0;a<16;a+=1)r(Math.floor(n()*$e),2+Math.floor(n()*11),Math.floor(n()*Je),1+n()*1.6,Kb,l=>l!==vr&&l!==ra);for(let a=0;a<20;a+=1)r(Math.floor(n()*$e),1+Math.floor(n()*12),Math.floor(n()*Je),.8+n()*1.4,Qi,l=>l!==vr&&l!==ra);for(let a=0;a<9;a+=1){const l=1+Math.floor(n()*($e-2)),u=1+Math.floor(n()*(Je-2));if(Math.hypot(l-Lt.x,u-Lt.z)<5)continue;this.trees.push({x:l+.5,z:u+.5,size:.8+n()*.6});let d=l,h=u;const c=4+Math.floor(n()*7);for(let p=Ge-2;p>Ge-2-c&&p>1;p-=1)this.get(d,p,h)!==vr&&(this.cells[this.index(d,p,h)]=_a),n()<.35&&(d=Math.max(0,Math.min($e-1,d+(n()<.5?-1:1)))),n()<.35&&(h=Math.max(0,Math.min(Je-1,h+(n()<.5?-1:1))))}for(let a=0;a<26;a+=1){let l=Math.floor(n()*$e),u=Math.floor(n()*Je),d=6+Math.floor(n()*8);for(let h=0;h<3;h+=1)this.inside(l,d,u)&&d<Ge-1&&this.get(l,d,u)!==Qi&&(this.cells[this.index(l,d,u)]=_a),l=Math.max(0,Math.min($e-1,l+Math.round(n()*2-1))),u=Math.max(0,Math.min(Je-1,u+Math.round(n()*2-1)))}const s=(a,l,u)=>{this.inside(a,l,u)&&l>0&&l<Ge-1&&(this.cells[this.index(a,l,u)]=ei)};for(let a=0;a<4;a+=1){let l=Math.floor(n()*$e),u=Math.floor(n()*Je),d=2+Math.floor(n()*10),h=Math.floor(n()*4);for(let c=0;c<14+n()*14;c+=1)s(l,d,u),n()<.25&&(h=Math.floor(n()*4)),n()<.1&&(d=Math.max(1,Math.min(Ge-3,d+(n()<.5?-1:1)))),l=Math.max(0,Math.min($e-1,l+(h===0?1:h===1?-1:0))),u=Math.max(0,Math.min(Je-1,u+(h===2?1:h===3?-1:0)))}const o=(a,l)=>{for(let u=a.y;u<a.y+2;u+=1)for(let d=a.z-l;d<=a.z+l;d+=1)for(let h=a.x-l;h<=a.x+l;h+=1)s(h,u,d)};for(let a=Wt.x;a<Wt.x+9;a+=1)for(let l=Wt.y;l<Wt.y+2;l+=1)this.get(a,l,Wt.z)===Qi&&(this.cells[this.index(a,l,Wt.z)]=Tu);o(Wt,1),o(sa[0],1),o(Hs,1);for(let a=Wt.x+2;a<Wt.x+5;a+=1)s(a,Wt.y,Wt.z);for(let a=0;a<34;a+=1){const l=Math.floor(n()*$e),u=Math.floor(n()*Je),d=1+Math.floor(Math.pow(n(),1.6)*12),h=this.get(l,d,u);h!==ei&&h!==Qi&&h!==vr&&h!==ra&&d<Ge-2&&(this.cells[this.index(l,d,u)]=Ha)}this.cells[this.index(Wt.x+5,Wt.y,Wt.z)]=_a,this.cells[this.index(Wt.x+8,Wt.y,Wt.z)]=Ha;for(let a=Ge;a<ci;a+=1)for(let l=Lt.z-1;l<=Lt.z+1;l+=1)for(let u=Lt.x-1;u<=Lt.x+1;u+=1)this.cells[this.index(u,a,l)]=a===ci-1?vr:ei;this.version+=1}findWall(e,n,i,r,s){const o=this.random;for(let a=0;a<80;a+=1){const l=Math.floor(e+(o()*2-1)*r),u=Math.floor(n+(o()*2-1)*r*.6),d=Math.floor(i+(o()*2-1)*r);if(!(!this.inside(l,u,d)||u>=Ge-1||u<s||this.get(l,u,d)===ei||!this.diggable(l,u,d))&&(this.isOpen(l+1,u,d)||this.isOpen(l-1,u,d)||this.isOpen(l,u,d+1)||this.isOpen(l,u,d-1)))return{x:l,y:u,z:d}}return null}}function Xn(t,e){return t.colorSpace=Qn,e&&(t.wrapS=t.wrapT=Qu),t.anisotropy=4,t.needsUpdate=!0,t}function Jb(t){const n=t.canvas2d(128,128),i=n.getContext("2d");if(!i)return Xn(new Wn(n),!1);i.fillStyle="#c9c9c9",i.fillRect(0,0,128,128);for(let o=0;o<2600;o+=1){const a=150+Math.floor(Math.random()*100);i.fillStyle=`rgba(${a},${a},${a},0.5)`,i.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*2,1+Math.random()*2)}for(let o=0;o<26;o+=1){const a=120+Math.floor(Math.random()*120);i.fillStyle=`rgba(${a},${a},${a},0.85)`,i.beginPath(),i.ellipse(Math.random()*128,Math.random()*128,2+Math.random()*5,1.5+Math.random()*3,Math.random()*3,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(90,90,90,0.45)";for(let o=0;o<7;o+=1){i.lineWidth=.6+Math.random(),i.beginPath();let a=Math.random()*128,l=Math.random()*128;i.moveTo(a,l);for(let u=0;u<6;u+=1)a+=(Math.random()-.5)*30,l+=Math.random()*18,i.lineTo(a,l);i.stroke()}const r=i.createLinearGradient(0,0,0,128);r.addColorStop(0,"rgba(0,0,0,0.28)"),r.addColorStop(.08,"rgba(0,0,0,0)"),r.addColorStop(.92,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,0.28)"),i.fillStyle=r,i.fillRect(0,0,128,128);const s=i.createLinearGradient(0,0,128,0);return s.addColorStop(0,"rgba(0,0,0,0.22)"),s.addColorStop(.08,"rgba(0,0,0,0)"),s.addColorStop(.92,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.22)"),i.fillStyle=s,i.fillRect(0,0,128,128),Xn(new Wn(n),!1)}function jb(t){const n=t.canvas2d(256,256),i=n.getContext("2d");if(!i)return Xn(new Wn(n),!0);i.fillStyle="#5f8f9a",i.fillRect(0,0,256,256);for(let r=0;r<160;r+=1){const s=Math.random()*256,o=Math.random()*256,a=6+Math.random()*26;i.strokeStyle=`rgba(220,245,255,${.05+Math.random()*.14})`,i.lineWidth=1+Math.random()*2;for(const l of[-256,0,256])for(const u of[-256,0,256])i.beginPath(),i.ellipse(s+l,o+u,a,a*.55,0,0,Math.PI*2),i.stroke()}return Xn(new Wn(n),!0)}function Ag(t){const n=t.canvas2d(128,128),i=n.getContext("2d");if(!i)return Xn(new Wn(n),!0);i.fillStyle="#7d9a5a",i.fillRect(0,0,128,128);for(let r=0;r<900;r+=1){const s=Math.random();i.strokeStyle=s<.5?"rgba(60,90,40,0.6)":"rgba(170,200,120,0.5)",i.lineWidth=1;const o=Math.random()*128,a=Math.random()*128;i.beginPath(),i.moveTo(o,a),i.lineTo(o+(Math.random()-.5)*4,a-3-Math.random()*5),i.stroke()}return Xn(new Wn(n),!0)}function $x(t){const n=t.canvas2d(64,64),i=n.getContext("2d");if(!i)return Xn(new Wn(n),!1);const r=i.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,255,255,0.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,64,64),Xn(new Wn(n),!1)}function eR(t){const n=t.canvas2d(128,128),i=n.getContext("2d");if(!i)return Xn(new Wn(n),!0);i.fillStyle="#b8b8b8",i.fillRect(0,0,128,128);for(let r=0;r<1400;r+=1){const s=120+Math.floor(Math.random()*135);i.strokeStyle=`rgba(${s},${s},${s},0.55)`,i.lineWidth=.6+Math.random()*.9;const o=Math.random()*128,a=Math.random()*128,l=3+Math.random()*7;i.beginPath(),i.moveTo(o,a),i.quadraticCurveTo(o+(Math.random()-.5)*2,a+l/2,o+(Math.random()-.5)*3,a+l),i.stroke()}return Xn(new Wn(n),!0)}function tR(t){const n=t.canvas2d(128,128),i=n.getContext("2d");if(!i)return Xn(new Wn(n),!0);i.fillStyle="#c8bfb4",i.fillRect(0,0,128,128);for(let r=0;r<34;r+=1){i.strokeStyle=`rgba(40,30,24,${.35+Math.random()*.4})`,i.lineWidth=1+Math.random()*3;let s=Math.random()*128;i.beginPath(),i.moveTo(s,-4);for(let o=0;o<=136;o+=12)s+=(Math.random()-.5)*6,i.lineTo(s,o);i.stroke()}for(let r=0;r<40;r+=1)i.fillStyle=`rgba(150,185,120,${.2+Math.random()*.3})`,i.beginPath(),i.arc(Math.random()*128,Math.random()*128,1+Math.random()*3,0,Math.PI*2),i.fill();return Xn(new Wn(n),!0)}function nR(t){const n=t.canvas2d(128,128),i=n.getContext("2d");if(!i)return Xn(new Wn(n),!0);i.fillStyle="#a8a8a8",i.fillRect(0,0,128,128);for(let r=0;r<260;r+=1){const s=90+Math.floor(Math.random()*165);i.fillStyle=`rgba(${s},${s},${s},0.6)`,i.beginPath(),i.ellipse(Math.random()*128,Math.random()*128,3+Math.random()*5,1.5+Math.random()*2.5,Math.random()*Math.PI,0,Math.PI*2),i.fill()}return Xn(new Wn(n),!0)}function iR(t,e){const n=t.reducedMotion,i=t.quality==="low"?120:t.quality==="medium"?260:420,r=7,s=new Float32Array(i*3),o=new Float32Array(i*3);for(let A=0;A<i;A+=1)s[A*3]=(Math.random()-.5)*r,s[A*3+1]=(Math.random()-.5)*r,s[A*3+2]=(Math.random()-.5)*r,o[A*3]=(Math.random()-.5)*.12,o[A*3+1]=-.02-Math.random()*.05,o[A*3+2]=(Math.random()-.5)*.12;const a=new Vt,l=new Float32Array(i*3);a.setAttribute("position",new Dn(l,3).setUsage(os));const u=new bx({map:$x(t),color:16767400,size:.07,sizeAttenuation:!0,transparent:!0,opacity:.55,blending:ir,depthWrite:!1}),d=new Rx(a,u);d.frustumCulled=!1,e.add(d);const h=new Jp(.8,1,28).rotateX(-Math.PI/2),c=[];for(let A=0;A<12;A+=1){const v=new Rc({color:12578815,transparent:!0,opacity:0,blending:ir,depthWrite:!1}),E=new lt(h,v);E.visible=!1,E.renderOrder=4,e.add(E),c.push({mesh:E,material:v,age:1,life:1,size:1})}let p=0,_=0;const S=(A,v,E)=>{const I=c[p];p=(p+1)%c.length,I.age=0,I.life=.9+E*.5,I.size=E,I.mesh.position.x=A,I.mesh.position.z=v,I.mesh.visible=!0},x=18,f=new Float32Array(x*3),m=new Vt;m.setAttribute("position",new Dn(f,3).setUsage(os));const y=new $p({color:15266559,transparent:!0,opacity:0,blending:ir,depthWrite:!1}),M=new Ax(m,y);M.frustumCulled=!1,e.add(M);let b=0;return{ripple:S,strike(A){if(n||A<=0)return;const v=Math.random()<.5?-1:1;let E=Lt.x+v*(14+Math.random()*18),I=-10-Math.random()*20;const L=Ge+34,R=Ge;for(let W=0;W<x;W+=1){const Z=W/(x-1);f[W*3]=E,f[W*3+1]=L+(R-L)*Z,f[W*3+2]=I,E+=(Math.random()-.5)*3.2,I+=(Math.random()-.5)*2}m.attributes.position.needsUpdate=!0,b=Math.min(1,A/2)},update(A,v,E,I,L){const R=n?.4:1,W=Math.floor(E.x),Z=Math.floor(E.y),F=Math.floor(E.z);for(let H=0;H<i;H+=1){const Y=H*3;for(let X=0;X<3;X+=1){let O=s[Y+X]+(o[Y+X]+Math.sin(v*.7+H+X)*.03)*A*R;O>r/2&&(O-=r),O<-r/2&&(O+=r),s[Y+X]=O}l[Y]=W+s[Y],l[Y+1]=Z+s[Y+1],l[Y+2]=F+s[Y+2]}if(a.attributes.position.needsUpdate=!0,u.opacity=E.y>Ge?.15:.5+Math.sin(v*.6)*.1,_-=A,_<=0&&I>.4&&I<Ge){_=(.35+Math.random()*.6)/(1+L*2);const H=Math.min($e-.5,Math.max(.5,E.x+(Math.random()-.5)*8)),Y=Math.min(Je-.5,Math.max(.5,E.z+(Math.random()-.5)*8));S(H,Y,.25+Math.random()*.25)}for(const H of c){if(!H.mesh.visible)continue;H.age+=A;const Y=H.age/H.life;if(Y>=1){H.mesh.visible=!1;continue}H.mesh.position.y=I+.06,H.mesh.scale.setScalar(.1+Y*H.size*1.6),H.material.opacity=(1-Y)*.55}y.opacity=b>.02?b*(.6+Math.random()*.4):0,b*=Math.exp(-A*6)}}}function rR(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9,i.connect(n);const r=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=r.getChannelData(0);for(let O=0;O<s.length;O+=1)s[O]=Math.random()*2-1;const o=()=>{const O=e.createBufferSource();return O.buffer=r,O.loop=!0,O.start(),O},a=(O,P,B,q)=>{const re=e.createBiquadFilter();re.type=O,re.frequency.value=P,re.Q.value=B;const Te=e.createGain();return Te.gain.value=q,o().connect(re).connect(Te).connect(i),{filter:re,gain:Te}},l=a("bandpass",2400,.4,.05),u=a("lowpass",90,.8,.28),d=a("bandpass",380,3,0),h=e.createOscillator();h.frequency.value=3.2;const c=e.createGain();c.gain.value=140,h.connect(c).connect(d.filter.frequency),h.start();const p=e.createBiquadFilter();p.type="lowpass",p.frequency.value=260;const _=e.createGain();_.gain.value=.05,p.connect(_).connect(i);const S=55,x=[1,1.5,2.378,3].map((O,P)=>{const B=e.createOscillator();B.type=P<2?"sawtooth":"triangle",B.frequency.value=S*O,B.detune.value=(P-1.5)*6;const q=e.createGain();return q.gain.value=P<2?.5:0,B.connect(q).connect(p),B.start(),q});let f=0;const m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=2400;const y=e.createGain();y.gain.value=.5;const M=e.createDelay(1);M.delayTime.value=.42;const b=e.createGain();b.gain.value=.38;const A=e.createBiquadFilter();A.type="lowpass",A.frequency.value=1500,m.connect(y).connect(i),m.connect(M),M.connect(A).connect(b).connect(M),b.connect(y);const v=[220,261.63,293.66,329.63,392,440,523.25,587.33,659.25];let E=4,I=1,L=0;const R=(O,P,B,q)=>{for(const[re,Te,Q]of[["triangle",1,1],["sine",2,.35]]){const fe=e.createOscillator();fe.type=re,fe.frequency.value=P*Te;const de=e.createGain();de.gain.setValueAtTime(1e-4,O),de.gain.exponentialRampToValueAtTime(B*Q,O+.012),de.gain.exponentialRampToValueAtTime(1e-4,O+q),fe.connect(de).connect(m),fe.start(O),fe.stop(O+q+.05)}};let W=2;const Z=O=>{const P=e.createOscillator();P.type="sine";const B=900+Math.random()*900;P.frequency.setValueAtTime(B,O),P.frequency.exponentialRampToValueAtTime(B*1.9,O+.06);const q=e.createGain();q.gain.setValueAtTime(1e-4,O),q.gain.exponentialRampToValueAtTime(.05,O+.005),q.gain.exponentialRampToValueAtTime(1e-4,O+.16);const re=e.createStereoPanner();re.pan.value=Math.random()*1.6-.8,P.connect(q).connect(re).connect(i),re.connect(M),P.start(O),P.stop(O+.2)},F=(O,P,B,q,re)=>{const Te=e.createGain();return Te.gain.setValueAtTime(1e-4,P),Te.gain.exponentialRampToValueAtTime(B,P+q),Te.gain.exponentialRampToValueAtTime(1e-4,P+q+re),O.connect(Te).connect(i),Te},H=(O,P,B,q,re,Te=1)=>{const Q=e.createBufferSource();Q.buffer=r;const fe=e.createBiquadFilter();fe.type=P,fe.frequency.setValueAtTime(B,O),fe.frequency.exponentialRampToValueAtTime(Math.max(30,B*Te),O+re),Q.connect(fe),F(fe,O,q,.005,re),Q.start(O,Math.random()*1.5),Q.stop(O+re+.05)},Y=(O,P,B,q,re,Te=1)=>{const Q=e.createOscillator();Q.type=P,Q.frequency.setValueAtTime(B,O),Q.frequency.exponentialRampToValueAtTime(Math.max(20,B*Te),O+re),F(Q,O,q,.01,re),Q.start(O),Q.stop(O+re+.05)};let X=0;return{play(O){const P=e.currentTime;switch(O){case"dig":if(P-X<.07)return;X=P,H(P,"lowpass",700+Math.random()*500,.22,.09,.4);break;case"clay":if(P-X<.07)return;X=P,H(P,"bandpass",260+Math.random()*120,.32,.12,.6);break;case"rock":if(P-X<.25)return;X=P,Y(P,"square",140,.06,.08,.7),H(P,"highpass",3e3,.05,.05);break;case"root":Y(P,"triangle",392,.18,.25,1.01),Y(P+.07,"triangle",587,.14,.3,1),H(P,"bandpass",1500,.1,.06);break;case"shore":Y(P,"sine",160,.4,.22,.6),H(P,"bandpass",900,.25,.08),Y(P+.1,"triangle",330,.12,.3);break;case"leak":H(P,"highpass",4e3,.12,.6,.5),Y(P,"sine",900,.05,.3,.5);break;case"burst":H(P,"lowpass",1600,.6,1.2,.15),Y(P,"sine",70,.5,.8,.5);break;case"find":[523,659,784].forEach((B,q)=>Y(P+q*.09,"triangle",B,.2,.35));break;case"home":[392,494,587,784].forEach((B,q)=>Y(P+q*.1,"sine",B,.22,.6));break;case"hurt":Y(P,"sawtooth",220,.3,.25,.4),H(P,"lowpass",900,.4,.2);break;case"growl":Y(P,"sawtooth",70,.22,.7,.8),Y(P,"sawtooth",73,.18,.7,.75),H(P,"bandpass",300,.12,.6,.7);break;case"splash":H(P,"bandpass",1200,.3,.35,.4);break;case"gasp":H(P,"bandpass",2200,.2,.25,1.6);break;case"scurry":H(P,"bandpass",600,.2,.25,3);break;case"grub":Y(P,"sine",300,.16,.18,1.8),Y(P+.08,"triangle",660,.12,.25,1.2),H(P,"bandpass",1800,.08,.1,.5);break;case"plug":Y(P,"sine",120,.45,.35,.55),H(P,"lowpass",1200,.3,.3,.3),Y(P+.06,"square",220,.05,.2,.7),Y(P+.14,"triangle",262,.1,.35);break;case"thunder":H(P,"lowpass",900,.7,2.6,.08),H(P+.12,"lowpass",400,.5,3.2,.2),Y(P,"sine",42,.5,2.4,.6);break;case"tired":Y(P,"sine",330,.1,.4,.6),H(P,"bandpass",900,.08,.4,.5);break;case"gnaw":H(P,"bandpass",520+Math.random()*200,.16,.12,.5),Y(P,"sawtooth",95,.06,.12,.8);break;case"call":[880,990,880,1175].forEach((B,q)=>Y(P+q*.11,"sine",B,.12,.12,1.15));break;case"win":[392,494,587,784,988].forEach((B,q)=>Y(P+q*.13,"triangle",B,.22,.9));break;case"step":H(P,"lowpass",380+Math.random()*160,.07,.06,.5);break;case"drip":Z(P);break;case"cheer":[659,784,988,1319].forEach((B,q)=>R(P+q*.08,B,.09,.8));break;case"lose":[294,262,220,147].forEach((B,q)=>Y(P+q*.22,"sawtooth",B,.12,.6,.98)),H(P,"lowpass",600,.4,1.5,.3);break}},update(O,P){const B=e.currentTime,q=.25;l.gain.gain.setTargetAtTime((.025+P.surface*.12)*(1+(P.storm??0)*1.6),B,q),l.filter.frequency.setTargetAtTime(P.under?500:1400+P.surface*1600,B,q),u.gain.gain.setTargetAtTime(.18+P.flood*.25,B,q),d.gain.gain.setTargetAtTime(P.under?.35:P.flood*.22,B,q),_.gain.setTargetAtTime(.035+P.flood*.05+P.danger*.03,B,.6),p.frequency.setTargetAtTime(P.under?160:220+P.flood*380+P.danger*300,B,.4),x[2].gain.setTargetAtTime(P.flood*.6,B,1),x[3].gain.setTargetAtTime(P.danger*.4,B,.5);const re=Math.min(1,P.flood*.7+(P.storm??0)*.6+P.danger*.4);if(m.frequency.setTargetAtTime(P.under?380:1800+re*1600,B,.3),y.gain.setTargetAtTime(.42+re*.2,B,1),I-=O,I<=0){L+=1;const Te=.62-re*.3;I=Te*(Math.random()<.2?2:1),E=Math.max(0,Math.min(v.length-1,E+Math.round((Math.random()-.5)*3.2)));const Q=L%8===0;R(B+.02,v[E],Q?.11:.07,Q?2.2:1.3),L%4===0&&R(B+.02,L%16===0?110:L%8===0?82.41:110,.09,2.6),(P.storm??0)>.3&&Math.random()<.5&&R(B+Te/2,v[Math.max(0,E-2)]/2,.06,1)}W-=O,W<=0&&(W=1.2+Math.random()*3,P.surface<.8&&Z(B)),P.danger>.25&&(f-=O,f<=0&&(f=.9-P.danger*.45,Y(B,"sine",58,.15+P.danger*.25,.12,.7),Y(B+.16,"sine",52,.1+P.danger*.18,.12,.7)))}}}let Dh=null;function sR(t){Dh=t}function Au(t,e){return new xn({color:t,roughness:e,map:Dh,bumpMap:Dh,bumpScale:1.4})}function bg(t,e){const n=new zn,i=Au(t,.85),r=new xn({color:15901608,roughness:.5}),s=new xn({color:657932,roughness:.2}),o=new lt(new Mn(.3,20,14),i);o.scale.set(1,.82,1.35),o.castShadow=!0,n.add(o);const a=new lt(new Mn(.2,16,12),i);a.position.set(0,.03,-.36),a.scale.set(1,.9,1.1),o.add(a);const l=new zn;l.position.set(0,-.02,-.5),n.add(l);const u=new lt(new yo(.075,.2,10).rotateX(-Math.PI/2),r);u.position.set(0,0,-.06),l.add(u);const d=new lt(new Mn(.045,10,8),r);d.position.set(0,.01,-.16),l.add(d);for(const p of[-1,1])for(let _=0;_<2;_+=1){const S=new lt(new gs(.003,.003,.16,3).rotateZ(Math.PI/2),r);S.position.set(p*.09,-.005+_*.02,-.08),S.rotation.y=p*(.35+_*.2),l.add(S)}for(const p of[-1,1]){const _=new lt(new Mn(.022,8,6),s);_.position.set(p*.09,.08,-.47),n.add(_)}const h=[];for(const p of[-1,1]){const _=new zn;_.position.set(p*.24,-.12,-.2);const S=new lt(new Mn(.11,10,8),r);S.scale.set(1.1,.4,1),S.position.set(p*.06,-.04,-.08),S.rotation.z=p*.6,_.add(S);for(let f=-1;f<=1;f+=1){const m=new lt(new yo(.018,.08,5).rotateX(-Math.PI/2),new xn({color:15392712}));m.position.set(p*.06+f*.04,-.05,-.2),_.add(m)}n.add(_),h.push(_);const x=new lt(new Mn(.06,8,6),r);x.scale.set(1,.5,1.4),x.position.set(p*.16,-.22,.25),n.add(x),h.push(x)}const c=new lt(new gs(.02,.012,.16,6).rotateX(Math.PI/2-.4),r);return c.position.set(0,0,.45),n.add(c),n.scale.setScalar(e),{group:n,limbs:h,body:o,nose:l,tail:c,head:a}}function oR(){const t=new zn,e=Au(5986904,.9),n=Au(2105376,.8),i=Au(15262940,.7),r=new xn({color:16734762,emissive:16726544,emissiveIntensity:2.5}),s=new lt(new Mn(.42,18,12),e);s.scale.set(1,.72,1.5),s.castShadow=!0,t.add(s);const o=new zn;o.position.set(0,.05,-.62),t.add(o);const a=new lt(new Mn(.22,14,10),i);a.scale.set(1,.85,1.2),o.add(a);for(const c of[-1,1]){const p=new lt(new Mn(.1,10,8),n);p.scale.set(.6,.9,2.2),p.position.set(c*.1,.06,-.02),o.add(p);const _=new lt(new Mn(.03,8,6),r);_.position.set(c*.1,.08,-.2),o.add(_);const S=new lt(new Mn(.05,8,6),n);S.position.set(c*.15,.17,.08),o.add(S)}const l=new lt(new yo(.1,.24,10).rotateX(-Math.PI/2),i);l.position.set(0,-.04,-.3),o.add(l);const u=new lt(new Mn(.045,8,6),n);u.position.set(0,-.03,-.42),o.add(u);const d=[];for(const[c,p]of[[-.24,-.35],[.24,-.35],[-.24,.35],[.24,.35]]){const _=new zn;_.position.set(c,-.15,p);const S=new lt(new gs(.07,.06,.24,8).translate(0,-.12,0),n);_.add(S),t.add(_),d.push(_)}const h=new lt(new yo(.07,.3,8).rotateX(Math.PI/2+.5),e);return h.position.set(0,.08,.66),t.add(h),{group:t,limbs:d,body:s,nose:l,tail:h,head:o}}function Ih(t,e,n,i){t.limbs.forEach((a,l)=>{a.rotation.x=Math.sin(e*i+(l%2===0?0:Math.PI)+(l>1?Math.PI/2:0))*.7*n});const r=1+Math.sin(e*3)*.025;t.body.position.y=(r-1)*.4;const s=1-Math.min(1,n),o=Math.max(0,Math.sin(e*.9))*s+.25;t.nose&&(t.nose.rotation.x=Math.sin(e*26)*.08*o,t.nose.rotation.y=Math.sin(e*1.7)*.12*s),t.tail&&(t.tail.rotation.y=Math.sin(e*(4+n*10))*(.25+n*.2)),t.head&&(t.head.rotation.y=Math.sin(e*.8)*.3*s)}const Rg=[{x:1,y:0,z:0},{x:-1,y:0,z:0},{x:0,y:0,z:1},{x:0,y:0,z:-1},{x:0,y:1,z:0},{x:0,y:-1,z:0}];class aR{constructor(){this.model=oR(),this.position=new V,this.active=!1,this.wait=0,this.speed=1.7,this.cell={x:0,y:0,z:0},this.target=null,this.dig=0,this.digNeed=0,this.stun=0,this.wet=0,this.growlIn=3,this.stride=0,this.time=0,this.heading=0,this.seen=new Int32Array($e*ci*Je),this.stamp=0,this.queue=new Int32Array($e*ci*Je),this.from=new Int32Array($e*ci*Je)}attach(e){this.model.group.visible=!1,e.add(this.model.group)}reset(e){this.active=!1,this.wait=e,this.model.group.visible=!1,this.target=null,this.stun=0,this.wet=0}get stunned(){return this.stun>0}daze(e){this.stun=Math.max(this.stun,e)}occupies(e,n,i){return this.active?(s=>!!s&&s.x===e&&s.y===n&&s.z===i)(this.cell)||Math.floor(this.position.x)===e&&Math.floor(this.position.y)===n&&Math.floor(this.position.z)===i:!1}giveWay(e,n,i){const r=this.target;r&&r.x===e&&r.y===n&&r.z===i&&(this.target=null,this.digNeed=0)}near(e,n,i,r){return this.active&&Math.hypot(this.position.x-e-.5,this.position.y-n-.4,this.position.z-i-.5)<r}appear(e,n){let i={x:Hs.x,y:Hs.y,z:Hs.z};if(Hs.y<n+1.5){for(let r=Ge-2;r>Math.ceil(n)+1;r-=1)for(let s=0;s<40;s+=1){const o=Math.floor(e.random()*$e),a=Math.floor(e.random()*Je);if(e.isOpen(o,r,a)&&!e.inHill(o,a)){i={x:o,y:r,z:a},r=0;break}}Hs.y===i.y&&(i={x:2,y:Ge-2,z:2},e.set(2,Ge-2,2,ei))}this.cell=i,this.position.set(i.x+.5,i.y+.4,i.z+.5),this.active=!0,this.model.group.visible=!0,this.target=null,this.wet=0,this.stun=1}submerged(e,n){return n>e+.55}path(e,n,i){this.stamp+=1;const r=h=>e.index(h.x,h.y,h.z),s=r(this.cell),o=r(n);let a=0,l=0;this.queue[l++]=s,this.seen[s]=this.stamp,this.from[s]=-1;let u=!1;for(;a<l&&l<2600;){const h=this.queue[a++];if(h===o){u=!0;break}const c=h%$e,p=Math.floor(h/$e)%Je,_=Math.floor(h/($e*Je));for(const S of Rg){const x=c+S.x,f=_+S.y,m=p+S.z;if(!e.inside(x,f,m)||f>=Ge||!e.isOpen(x,f,m)||this.submerged(f,i))continue;const y=e.index(x,f,m);this.seen[y]!==this.stamp&&(this.seen[y]=this.stamp,this.from[y]=h,this.queue[l++]=y)}}if(!u)return null;let d=o;for(;this.from[d]!==s&&this.from[d]!==-1;)d=this.from[d];return d===s?null:{x:d%$e,y:Math.floor(d/($e*Je)),z:Math.floor(d/$e)%Je}}straight(e,n,i){const r=n.x-this.cell.x,s=n.y-this.cell.y,o=n.z-this.cell.z,a=Rg.map(l=>({s:l,score:l.x*r+l.y*s*1.2+l.z*o})).filter(l=>l.score>0).sort((l,u)=>u.score-l.score);for(const{s:l}of a){const u={x:this.cell.x+l.x,y:this.cell.y+l.y,z:this.cell.z+l.z};if(!(!e.inside(u.x,u.y,u.z)||u.y>=Ge-1||this.submerged(u.y,i))&&(e.isOpen(u.x,u.y,u.z)||e.diggable(u.x,u.y,u.z)))return u}return null}update(e,n,i,r,s,o){if(this.time+=e,!this.active){this.wait>0&&(this.wait-=e,this.wait<=0&&(this.appear(n,r),o.back()));return}if(this.submerged(this.cell.y,r)){if(this.wet+=e,this.wet>2.5){this.reset(22),o.fled();return}}else this.wet=Math.max(0,this.wet-e);this.stun>0&&(this.stun-=e),this.growlIn-=e;const a={x:Math.floor(i.x),y:Math.floor(i.y),z:Math.floor(i.z)},l=this.position.distanceTo(i);if(this.growlIn<=0&&l<9&&(o.growl(),this.growlIn=4+Math.random()*4),this.stun<=0&&!this.target){let c=s?null:this.path(n,a,r);!c&&!s&&(c=this.straight(n,a,r)),c&&(this.target=c,this.dig=0,this.digNeed=n.isOpen(c.x,c.y,c.z)?0:lc[n.get(c.x,c.y,c.z)]*3+.5)}let u=0;if(this.target&&this.stun<=0){const c=this.target,p=c.x+.5,_=c.y+.4,S=c.z+.5,x=p-this.position.x,f=S-this.position.z;if(Math.abs(x)+Math.abs(f)>.01&&(this.heading=Math.atan2(-x,-f)),this.digNeed>0)this.dig+=e,Math.random()<e*8&&o.dug(c.x,c.y,c.z),n.get(c.x,c.y,c.z)===Yx&&Math.random()<e*3&&o.gnaw(c.x,c.y,c.z),u=.6,this.dig>=this.digNeed&&(n.diggable(c.x,c.y,c.z)&&n.set(c.x,c.y,c.z,ei),this.digNeed=0),!n.isOpen(c.x,c.y,c.z)&&!n.diggable(c.x,c.y,c.z)&&(this.target=null);else{const m=this.speed*e,y=new V(p-this.position.x,_-this.position.y,S-this.position.z),M=y.length();M<=m?(this.position.set(p,_,S),this.cell=c,this.target=null):this.position.addScaledVector(y,m/M),u=1}}this.stun<=0&&l<.75&&!s&&(o.bite(this.position.x,this.position.y,this.position.z),this.stun=2.6),this.stride+=(u-this.stride)*Math.min(1,e*8);const d=this.model.group;d.position.copy(this.position),d.position.y-=.1;let h=this.heading-d.rotation.y;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;d.rotation.y+=h*Math.min(1,e*10),d.rotation.z=this.stun>0?Math.sin(this.time*18)*.08:0,Ih(this.model,this.time,this.stride,11)}}function kf(t,e,n){return t?{l:t.left,t:t.top,r:t.right,b:t.bottom}:{l:e,t:n,r:e,b:n}}let Cg=null,Kl=null;function Kx(t){if(Kl&&t===Cg)return Kl;const{width:e,height:n,inset:i,free:r}=t,s=e-i.right,o=kf(t.objective,i.left,i.top),a=kf(t.pause,s,i.top),l=kf(t.actions,s,n-i.bottom);let u=s;for(const h of[t.pause,t.counters])h&&h.top+h.bottom<n&&h.left>o.r&&(u=Math.min(u,h.left));const d=t.shape==="upright";return Cg=t,Kl={shape:d?"upright":t.shape==="short"?"side":"wide",touch:t.touch,objective:o,pause:a,buttons:l,clear:{l:r.left+(d?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:u-8,b:Math.max(i.top+8,r.top)},tight:!d&&t.shape==="short"&&r.bottom-r.top<150},Kl}function lR(t,e){const n=e.free,i=Kx(e);t.beginPath(),t.rect(n.left,n.top,n.right-n.left,n.bottom-n.top),i.slot.r>i.slot.l&&t.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,n.top-e.inset.top),t.clip()}const uR={family:"#ffcf8a",hill:"#f6e27a",leak:"#7fd8ff",grub:"#d8f59a"},Zl=new V;function cR(t,e,n,i,r){const s=t.hud.canvas,o=s.getContext("2d");if(!o)return;o.clearRect(0,0,s.width,s.height);const a=t.hud.layout(),l=Kx(a),u=s.width/Math.max(1,a.width);if(o.save(),o.scale(u,u),r>0&&(o.fillStyle=`rgba(20,70,95,${.3*r})`,o.fillRect(0,0,a.width,a.height)),i>0&&!t.reducedMotion){const _=o.createRadialGradient(a.width/2,a.height/2,a.height*.3,a.width/2,a.height/2,a.height*.8);_.addColorStop(0,"rgba(160,20,10,0)"),_.addColorStop(1,`rgba(160,20,10,${.45*i})`),o.fillStyle=_,o.fillRect(0,0,a.width,a.height)}lR(o,a);const d=l.clear,h=18,c=l.shape!=="wide";o.font=`600 ${c?12:13}px system-ui, sans-serif`,o.textAlign="center",o.textBaseline="top";const p=[];for(const _ of n){Zl.copy(_.at).project(e);let S=(Zl.x*.5+.5)*a.width,x=(-Zl.y*.5+.5)*a.height;const f=Zl.z>1;f&&(S=a.width-S,x=a.height-x);const m=!f&&S>d.l+h&&S<d.r-h&&x>d.t+h&&x<d.b-h,y=Math.max(d.l+h,Math.min(d.r-h,S));let M=Math.max(d.t+h,Math.min(d.b-h-16,x));for(let v=0;v<6&&p.some(E=>Math.abs(E.x-y)<64&&Math.abs(E.y-M)<36);v+=1)M=M+38>d.b-h-16?M-38:M+38;p.push({x:y,y:M});const b=uR[_.kind];o.lineWidth=2,o.strokeStyle=b,o.fillStyle="rgba(14,10,8,0.55)";const A=_.kind==="leak"||_.kind==="grub"?7:9;if(o.beginPath(),o.arc(y,M,A,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle=b,m)o.beginPath(),o.arc(y,M,3,0,Math.PI*2),o.fill();else{const v=Math.atan2(x-M,S-y);o.beginPath(),o.moveTo(y+Math.cos(v)*(A+8),M+Math.sin(v)*(A+8)),o.lineTo(y+Math.cos(v+.5)*(A+1),M+Math.sin(v+.5)*(A+1)),o.lineTo(y+Math.cos(v-.5)*(A+1),M+Math.sin(v-.5)*(A+1)),o.fill()}if(_.label&&!(l.tight&&(_.kind==="leak"||_.kind==="grub"))){o.fillStyle="rgba(14,10,8,0.6)";const v=o.measureText(_.label).width+10;o.fillRect(y-v/2,M+A+3,v,c?15:18),o.fillStyle=b,o.fillText(_.label,y,M+A+5)}}o.restore()}function Pg(t){const e=t.hud.canvas,n=e.getContext("2d");n&&n.clearRect(0,0,e.width,e.height)}const fR=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00055 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.032);
  gl_Position = projectionMatrix * mv;
}`,dR=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,to=class to{constructor(){this.capacity=0,this.count=0,this.data=new Float32Array(0),this.positions=new Float32Array(0),this.colors=new Float32Array(0),this.sizes=new Float32Array(0),this.geometry=new Vt,this.material=new Bn({vertexShader:fR,fragmentShader:dR,uniforms:{uScale:{value:600}},blending:ir,depthWrite:!1,transparent:!0}),this.points=new Rx(this.geometry,this.material)}reserve(e){return this.capacity=e,this.data=new Float32Array(e*to.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new Dn(this.positions,3).setUsage(os)),this.geometry.setAttribute("aColor",new Dn(this.colors,4).setUsage(os)),this.geometry.setAttribute("aSize",new Dn(this.sizes,1).setUsage(os)),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0),this}emit(e){if(this.count>=this.capacity)return;const n=this.count*to.STRIDE,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,this.count+=1}burst(e,n,i,r,s,o,a,l,u,d,h=0){for(let c=0;c<r;c+=1){const p=Math.random()*Math.PI*2,_=Math.random()*2-1,S=Math.sqrt(1-_*_),x=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(p)*S*x,vy:_*x*.6+s*.2,vz:Math.sin(p)*S*x,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:u,b:d,lift:h,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i){const r=this.data,s=to.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const h=this.count*s;if(h!==a)for(let c=0;c<s;c+=1)r[a+c]=r[h+c];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const u=r[a+6]/r[a+7],d=Math.min(1,u*2.5)*Math.min(1,(1-u)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=d,this.sizes[o]=r[a+8]*(.6+.4*u),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360))}};to.STRIDE=14;let Nh=to;const hR=[0,7313988,6177072,8410938,11035967,10131082,5067356,12619874,15122558,0,11565632,16771496];function Gf(t,e){t.onBeforeCompile=n=>{n.uniforms.uEye=e.uEye,n.uniforms.uFocus=e.uFocus,n.uniforms.uCut=e.uCut,n.vertexShader=`varying vec3 vCutPos;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vec4 cutWorld = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
      cutWorld = instanceMatrix * cutWorld;
      #endif
      vCutPos = (modelMatrix * cutWorld).xyz;`),n.fragmentShader=`varying vec3 vCutPos;
uniform vec3 uEye;
uniform vec3 uFocus;
uniform float uCut;
`+n.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      if (uCut > 0.0) {
        vec3 seg = uFocus - uEye;
        float len2 = max(dot(seg, seg), 0.0001);
        float t = clamp(dot(vCutPos - uEye, seg) / len2, 0.0, 1.0);
        float dist = length(vCutPos - (uEye + seg * t));
        float rad = mix(uCut, 0.5, t * t);
        if (t < 0.985 && dist < rad) discard;
      }`)}}function pR(t,e){const n={uEye:{value:new V},uFocus:{value:new V},uCut:{value:0}},i=$e*ci*Je,r=Jb(t),s=new xn({map:r,bumpMap:r,bumpScale:2.2,roughness:.95,metalness:0});Gf(s,n);const o=new Nf(new ms(1,1,1),s,i);o.instanceMatrix.setUsage(os),o.receiveShadow=!0,o.frustumCulled=!1,e.add(o);const a=new Mt,l=new Ke,u=new Mt().makeScale(0,0,0),d=new Float32Array(i);for(let be=0;be<i;be+=1)d[be]=.86+Math.random()*.24;const h=(be,De,He)=>{const N=be.cells[De];if(N===ei||N===vr){o.setMatrixAt(De,u);return}const qe=De%$e,We=Math.floor(De/$e)%Je,Ye=Math.floor(De/($e*Je)),ve=1-He*.28;a.makeScale(ve,ve,ve).setPosition(qe+.5,Ye+.5,We+.5),o.setMatrixAt(De,a),l.setHex(hR[N]).multiplyScalar(d[De]*(N===ra?1:N===Ha?2.1:.85+Ye/Ge*.25)),He>0&&l.lerp(new Ke(3811356),He*.5),o.setColorAt(De,l)},c=t.quality==="low"?30:70,p=new xn({color:10483680,emissive:4186304,emissiveIntensity:.9,roughness:.6});Gf(p,n);const _=new Nf(new Mn(.09,8,6,0,Math.PI*2,0,Math.PI/2),p,c);_.frustumCulled=!1,e.add(_);const S=new zn;e.add(S);const x=tR(t);x.repeat.set(2,3);const f=new xn({color:5915698,map:x,bumpMap:x,bumpScale:3,roughness:1}),m=nR(t),y=new xn({color:4614202,map:m,bumpMap:m,bumpScale:2,roughness:.9,flatShading:!0}),M=new gs(.18,.32,3.2,7).translate(0,1.6,0),b=new Qp(1.2,1),A=[],v=new xn({map:Ag(t),color:10469240,roughness:1,side:hi,flatShading:!0});Gf(v,n);const E=new Mn(3.4,22,12,0,Math.PI*2,0,Math.PI/2),I=E.attributes.position;for(let be=0;be<I.count;be+=1){const De=I.getX(be),He=I.getZ(be),N=I.getY(be),qe=1+Math.sin(De*2.1+He)*.06+Math.cos(He*1.7)*.05;I.setXYZ(be,De*qe,N*qe*.95,He*qe)}E.computeVertexNormals();const L=new lt(E,v);L.position.set(Lt.x+.5,Ge,Lt.z+.5),L.castShadow=!0,L.receiveShadow=!0,e.add(L);const R=new R1(new Ex({map:$x(t),color:16766346,transparent:!0,blending:ir,depthWrite:!1}));R.position.set(Lt.x+.5,Ge+4.2,Lt.z+.5),R.scale.setScalar(3.2),e.add(R);const W=new Su(16761466,6,9,1.6);W.position.set(Lt.x+.5,Ge+1.2,Lt.z+.5),e.add(W);const Z=jb(t);Z.repeat.set(4,3);const F=new xn({map:Z,color:7320260,emissive:865346,emissiveIntensity:1,roughness:.15,metalness:.1,transparent:!0,opacity:.78,side:hi,depthWrite:!1}),H=t.quality==="low"?1:2,Y=new as($e,Je,$e*H,Je*H).rotateX(-Math.PI/2),X=Y.attributes.position,O=Y.attributes.normal,P=new lt(Y,F);P.position.set($e/2,.2,Je/2),P.renderOrder=3,e.add(P);const B=t.quality==="low"?300:t.quality==="medium"?700:1200,q=new Float32Array(B*6),re=new Float32Array(B*3);for(let be=0;be<B;be+=1)re[be*3]=-8+Math.random()*($e+16),re[be*3+1]=Math.random()*22,re[be*3+2]=-8+Math.random()*(Je+16);const Te=new Vt;Te.setAttribute("position",new Dn(q,3).setUsage(os));const Q=new $p({color:10467532,transparent:!0,opacity:.45}),fe=new D1(Te,Q);fe.frustumCulled=!1,e.add(fe);const de=new Ch(12175592,1.8);de.position.set($e/2-14,Ge+22,Je/2+10),de.target.position.set($e/2,Ge,Je/2),de.castShadow=t.quality!=="low";const me=t.quality==="high"?2048:1024;de.shadow.mapSize.set(me,me),de.shadow.camera.left=-22,de.shadow.camera.right=22,de.shadow.camera.top=22,de.shadow.camera.bottom=-22,de.shadow.camera.far=80,de.shadow.bias=-8e-4,e.add(de,de.target),e.add(new em(9414340,3810326,.9)),e.add(new k1(7032896,.65));const pe=Ag(t);pe.repeat.set(20,20);const Ue=new lt(new as(160,160).rotateX(-Math.PI/2),new xn({map:pe,color:7178834,roughness:1}));Ue.position.set($e/2,Ge-.02,Je/2),Ue.receiveShadow=!0,e.add(Ue),Ue.visible=!1;const tt=new xn({map:s.map,color:6965812,roughness:1}),Fe=[tt,tt,Ue.material,tt,tt,tt],Oe=(be,De,He,N)=>{const qe=new lt(new ms(be,Ge+6,De),Fe);qe.position.set(He,Ge-.02-(Ge+6)/2,N),qe.receiveShadow=!0,e.add(qe)};Oe(160,70,$e/2,-35),Oe(70,Je,-35,Je/2),Oe(70,Je,$e+35,Je/2);const ze=new lt(new as(220,90).rotateX(-Math.PI/2),new xn({map:Z,color:5211284,emissive:730672,roughness:.1,metalness:.2}));ze.position.set($e/2,Ge-6.5,Je+45),e.add(ze);const Ze=t.quality==="low"?500:t.quality==="medium"?1300:2200,wt=new Vt,_t=[];for(let be=0;be<5;be+=1){const De=be/5*Math.PI*2+Math.random()*.6,He=Math.cos(De)*.08,N=Math.sin(De)*.08,qe=.12+Math.random()*.14,We=.35+Math.random()*.35;_t.push(He-Math.sin(De)*.04,0,N+Math.cos(De)*.04,He+Math.sin(De)*.04,0,N-Math.cos(De)*.04,He*(1+qe*6),We,N*(1+qe*6))}wt.setAttribute("position",new vt(_t,3)),wt.computeVertexNormals();const Qe={value:0},rt=new xn({color:7311944,roughness:.9,side:hi});rt.onBeforeCompile=be=>{be.uniforms.uWind=Qe,be.vertexShader=`uniform float uWind;
`+be.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      float sway = sin(uWind * 2.3 + instanceMatrix[3].x * 0.45 + instanceMatrix[3].z * 0.3) + 0.5 * sin(uWind * 4.1 + instanceMatrix[3].z);
      transformed.x += sway * position.y * 0.22;
      transformed.z += sway * position.y * 0.08;
      #endif`)};const Nt=new Nf(wt,rt,Ze);Nt.receiveShadow=!0;for(let be=0;be<Ze;be+=1){let De=0,He=0;for(let qe=0;qe<20&&(De=-22+Math.random()*($e+44),He=-22+Math.random()*(Je+21.8),!(He<-.3||De<-.3||De>$e+.3));qe+=1);const N=.7+Math.random()*.8;a.makeRotationY(Math.random()*Math.PI*2).scale(new V(N,N*(.8+Math.random()*.5),N)).setPosition(De,Ge-.02,He),Nt.setMatrixAt(be,a),l.setHSL(.24+Math.random()*.06,.35+Math.random()*.2,.28+Math.random()*.14),Nt.setColorAt(be,l)}e.add(Nt);let St=!1;return{water:P,beacon:R,rebuild(be){for(let He=0;He<i;He+=1)h(be,He,0);be.changed.length=0,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0);let De=0;for(let He=0;He<4e3&&De<c;He+=1){const N=Math.floor(be.random()*$e),qe=1+Math.floor(be.random()*(Ge-3)),We=Math.floor(be.random()*Je);if(!be.isOpen(N,qe,We)||be.isOpen(N,qe-1,We))continue;const Ye=.7+be.random()*.9;a.makeScale(Ye,Ye*1.3,Ye).setPosition(N+.2+be.random()*.6,qe,We+.2+be.random()*.6),_.setMatrixAt(De,a),De+=1}for(let He=De;He<c;He+=1)_.setMatrixAt(He,u);if(_.instanceMatrix.needsUpdate=!0,!St){St=!0;for(const He of be.trees){const N=new zn,qe=new lt(M,f);qe.castShadow=!0,N.add(qe);for(let We=0;We<3;We+=1){const Ye=new lt(b,y);Ye.position.set((We-1)*.6,3.2+We*.5,We%2*.5-.25),Ye.scale.setScalar(1-We*.18),Ye.castShadow=!0,N.add(Ye),A.push(Ye)}N.position.set(He.x,Ge,He.z),N.scale.setScalar(He.size),S.add(N)}}},sync(be,De,He){let N=!1;for(const qe of be.changed)h(be,qe,0),N=!0;be.changed.length=0,De>=0&&(h(be,De,He),N=!0),N&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0))},update(be,De,He,N,qe,We,Ye){if(n.uEye.value.copy(He),n.uFocus.value.copy(N),n.uCut.value=qe,P.position.y=We,Qe.value=De*(.8+Ye*.35),H>1){const nt=.035+(Ye-1)*.03;for(let Se=0;Se<X.count;Se+=1){const Le=X.getX(Se),C=X.getZ(Se),T=Le*1.3+De*1.7,K=C*1.7-De*1.3,ue=(Le+C)*2.9+De*2.6;X.setY(Se,(Math.sin(T)+Math.sin(K)*.7+Math.sin(ue)*.3)*nt);const te=(1.3*Math.cos(T)+.87*Math.cos(ue))*nt,ge=(1.19*Math.cos(K)+.87*Math.cos(ue))*nt,xe=1/Math.sqrt(te*te+1+ge*ge);O.setXYZ(Se,-te*xe,xe,-ge*xe)}X.needsUpdate=!0,O.needsUpdate=!0}Z.offset.set(De*.03,De*.017),F.emissiveIntensity=.8+Math.sin(De*1.3)*.2,p.emissiveIntensity=.75+Math.sin(De*.9)*.25,R.material.opacity=.65+Math.sin(De*2)*.2,A.forEach((nt,Se)=>{nt.rotation.z=Math.sin(De*1.6+Se)*.06,nt.rotation.x=Math.cos(De*1.3+Se*.7)*.05});const ve=18;for(let nt=0;nt<B;nt+=1){let Se=re[nt*3+1]-be*ve;Se<0&&(Se+=22),re[nt*3+1]=Se;const Le=re[nt*3],C=re[nt*3+2],T=nt*6;q[T]=Le,q[T+1]=Ge+Se,q[T+2]=C,q[T+3]=Le+.08,q[T+4]=Ge+Se+.7,q[T+5]=C}Te.attributes.position.needsUpdate=!0,Q.opacity=.2+Ye*.35}}}const mR=.27,Hf=2.3,Lg=6.5,gR=.32,vR=2.4,Ql=6,_R=6,Dg=30,xR=1.9,yR=8,MR=.4,SR=.12,Ko=.15,ER=35,Jl={drizzle:{flood:.0145,accel:4e-5,leakGap:1.3,badgerSpeed:.85,bite:.25,tire:.75,badgerAt:75,pace:.8},steady:{flood:.018,accel:5e-5,leakGap:1,badgerSpeed:1,bite:.34,tire:1,badgerAt:60,pace:1},storm:{flood:.021,accel:6e-5,leakGap:.8,badgerSpeed:1.1,bite:.38,tire:1.25,badgerAt:45,pace:1.3}},jl=[{x:1,y:0,z:0},{x:0,y:1,z:0},{x:0,y:0,z:1}];function wR(t){const e=new yx,n=new Jn(62,16/9,.04,260);t.renderer.toneMappingExposure=1.1;const i=new Ke(2634310),r=new Ke(1774349),s=new Ke(996418),o=new Xp(1774349,.06);e.fog=o,e.background=new Ke(1774349);const a=e.background;sR(eR(t));const l=new Qb,u=pR(t,e),d=iR(t,e),h=new Nh().reserve(t.quality==="low"?600:1500);e.add(h.points);const c=rR(t),p=new aR;p.attach(e);const _=bg(6969954,1);e.add(_.group);const S=new Su(16769720,7,9,1.4),x=new Su(11065599,2.5,4,1.5);e.add(S,x);const f=sa.map((g,w)=>{const D=bg([5917252,4865096,6311994,3948616][w],.78);return e.add(D.group),{name:Zb[w],body:D,home:{x:g.x,y:g.y,z:g.z},pos:new V,state:"waiting",order:0,wet:0,heading:0,stride:0,cursor:0}}),m=new Rc({color:8378623,transparent:!0,opacity:.8,blending:ir,depthWrite:!1}),y=[],M=new jp(.32,.05,6,20),b=new Su(16761466,0,6,1.5);e.add(b);let A=0;const v=(g,w,D,G,z)=>{w<A*.6||(b.color.setHex(g),b.position.set(D,G,z),A=w)},E=new em(13623551,2240576,0);e.add(E);let I=0,L=0;const R=new V,W=new V,Z=new V,F=new V,H=new V,Y=new ke,X=[];let O=0;const P=1.8,B=[];let q=-Math.PI/2,re=-.1,Te=0,Q=0,fe=1,de=0,me=0,pe=0,Ue=0,tt=1,Fe=1,Oe=.6,ze=0,Ze=0,wt=0,_t=0,Qe=1,rt=-1,Nt=0,St=14,be=0,De=0,He=!1,N=0,qe=!1,We=!1,Ye=0,ve=!1,nt="",Se=0,Le=Jl.steady,C=1,T=0,K=0,ue=!1,te=0,ge=!1,xe=!1,ee=!0,ne=null,_e=0,U=0,ie=0,j=0,k=0;const $=()=>f.filter(g=>g.state==="following"||g.state==="home").length,J=()=>f.filter(g=>g.state==="home").length;let se=0;const Ee=()=>{const g=f.find(z=>z.state==="hidden");if(!g)return;const w=Math.min(Ge-3,Math.max(2,Math.ceil(Oe)+3));let D={x:3,y:w,z:3},G=0;for(let z=0;z<60;z+=1){const le=2+Math.floor(Math.random()*($e-4)),ae=2+Math.floor(Math.random()*(Je-4)),ce=Math.min(Ge-3,w+Math.floor(Math.random()*2)),ye=Math.hypot(le-Lt.x,ae-Lt.z)+Math.random()*4;ye<11||ye<G||l.get(le,ce,ae)===Qi||(D={x:le,y:ce,z:ae},G=ye)}for(let z=D.y;z<D.y+2;z+=1)for(let le=D.z-1;le<=D.z+1;le+=1)for(let ae=D.x-1;ae<=D.x+1;ae+=1)l.set(ae,z,le,ei);g.home=D,g.state="waiting",g.wet=0,g.pos.set(D.x+.5,D.y+.25,D.z+.5),g.body.group.visible=!0,c.play("call"),h.burst(g.pos.x,g.pos.y+.4,g.pos.z,26,1.6,1.1,.14,1.4,1.1,.5,1.5),v(16769162,6,g.pos.x,g.pos.y+.6,g.pos.z),he(`${g.name} is calling from down near the water. Go and get them.`,4)},oe=()=>f.filter(g=>g.state==="home").length+(ve?1:0),he=(g,w)=>{g===nt&&w<4&&de<Se||(nt=g,Se=de+w,t.hud.say(g,w))},Ve=(g,w,D)=>{if(qe)return;qe=!0;const G=g?Math.round(1500*fe+Math.max(0,Ge-Oe)*120):0;pe+=G;const z=fe>1?"bestStorm":fe<1?"bestDrizzle":"best",le=Math.max(Math.floor(pe),Number(t.store.get(z))||0);t.store.set(z,le),c.play(g?"win":"lose"),g?(c.play("cheer"),j=12):h.burst(R.x,R.y+.2,R.z,40,2.5,1,.15,.5,.85,1.2,1),Pg(t);const ae=Math.floor(de/60),ce=Math.floor(de%60);t.end({won:g,title:w,reason:D,results:[{label:"Time underground",value:`${ae}:${ce.toString().padStart(2,"0")}`},{label:"Family on the hill",value:`${f.filter(ye=>ye.state==="home").length+(g?1:0)} of 5`},{label:"Cells dug",value:`${Ze}`},{label:"Roots used",value:`${wt} walls, ${K} plugs`},{label:"Grubs eaten",value:`${T}`},{label:"Water line",value:`${Math.min(Ge,Oe).toFixed(1)} of ${Ge} layers`}]})},we=(g,w,D)=>!l.isOpen(Math.floor(g),Math.floor(w),Math.floor(D)),et=g=>{const w=mR;for(const D of[-w,w])for(const G of[-w,w])for(const z of[-w,w])if(we(g.x+D,g.y+G,g.z+z))return!0;return!1},st=(g,w)=>{if(w===0)return!0;const D=R.clone();return D.setComponent(g,D.getComponent(g)+w),et(D)?!1:(R.copy(D),!0)},kt={bite(g,w,D){if(qe)return;tt=Math.max(0,tt-Le.bite),be=1,v(16724e3,9,R.x,R.y+.4,R.z),c.play("hurt"),t.reducedMotion||(N=.25);const G=new V(R.x-g,0,R.z-D);G.lengthSq()>1e-4&&W.copy(G.normalize().multiplyScalar(6)),h.burst(R.x,R.y,R.z,18,3,.5,.25,1.6,.4,.3),tt>0&&he(ze>0?"The badger bit you. Scurry off and plug the tunnel behind you.":"The badger bit you. Scurry away, or lure it into the water.",3.5)},growl(){c.play("growl")},dug(g,w,D){h.emit({x:g+.5,y:w+.5,z:D+.5,vx:(Math.random()-.5)*2,vy:Math.random()*1.5,vz:(Math.random()-.5)*2,life:.6,size:.12,r:.5,g:.35,b:.2,lift:-6,drag:1}),Math.random()<.3&&p.position.distanceTo(R)<10&&c.play("clay")},gnaw(g,w,D){c.play("gnaw"),h.burst(g+.5,w+.5,D+.5,4,1.4,.4,.1,.9,.7,.4,-5),Math.hypot(g+.5-R.x,w+.5-R.y,D+.5-R.z)<6&&he("The badger is gnawing at your plug.",2)},fled(){h.burst(p.position.x,p.position.y,p.position.z,30,2.6,.8,.15,.5,.85,1.2,-5),d.ripple(p.position.x,p.position.z,1.2),he("The water drove the badger off. It will be back.",4),pe+=Math.round(120*fe)},back(){he("The badger is in the tunnels. Do not let it corner you.",4),c.play("growl")}},nn=()=>{const g=l.findWall(R.x,R.y+1.5,R.z,7,Math.ceil(Oe+.5));!g||B.some(w=>w.x===g.x&&w.y===g.y&&w.z===g.z)||(B.push({x:g.x,y:g.y,z:g.z,age:0,drip:0}),c.play("leak"),h.burst(g.x+.5,g.y+.5,g.z+.5,20,1.6,.8,.12,.45,.85,1.2,-5),v(7330047,4,g.x+.5,g.y+.5,g.z+.5),he(ze>0?"A wall is weeping water. Shore it up with a root.":"A wall is weeping water. Dig a root to shore it up.",4))},oi=()=>{let g=-1,w=xR;if(B.forEach((z,le)=>{if(!l.diggable(z.x,z.y,z.z)||l.isOpen(z.x,z.y,z.z))return;const ae=Math.hypot(z.x+.5-R.x,z.y+.5-R.y,z.z+.5-R.z);ae<w&&(w=ae,g=le)}),g<0){xi();return}if(ze<=0){he("You need a root. Dig through the pale root cells.",3),c.play("rock");return}const D=B[g],G=z=>Math.floor(z.x)===D.x&&Math.floor(z.y)===D.y&&Math.floor(z.z)===D.z;if(G(R)||f.some(z=>z.state==="following"&&G(z.pos))||p.occupies(D.x,D.y,D.z)){he("Something is in the way of that wall.",2),c.play("rock");return}B.splice(g,1),ze-=1,wt+=1,pe+=Math.round(75*fe),l.set(D.x,D.y,D.z,Bf),c.play("shore"),h.burst(D.x+.5,D.y+.5,D.z+.5,26,2.5,.7,.18,1.2,.9,.5,-3),v(16761466,10,D.x+.5,D.y+.5,D.z+.5),t.reducedMotion||(N=Math.max(N,.06)),he(`Wall shored. ${ze} root${ze===1?"":"s"} left.`,2.5)},xi=()=>{const g=Math.abs(H.x),w=Math.abs(H.y)*1.3,D=Math.abs(H.z),G=g>=w&&g>=D?0:w>=D?1:2,z=jl[G],le=Math.sign(H.getComponent(G))||1,ae={x:Math.floor(R.x)+z.x*le,y:Math.round(R.y-.3)+z.y*le,z:Math.floor(R.z)+z.z*le};if(l.get(ae.x,ae.y,ae.z)!==ei||ae.y>=Ge-1||ae.y<1){he(B.length?"Get right up to the weeping wall to shore it, or face open tunnel to plug it.":"Face an open tunnel to plug it with a root.",2.5),c.play("rock");return}if(ze<=0){he("You need a root. Dig through the pale root cells.",3),c.play("rock");return}const ce=new V(ae.x+.5,ae.y+.4,ae.z+.5);if(f.some(Pe=>Pe.state==="following"&&Pe.pos.distanceTo(ce)<.8)){he("Family is in the way.",2);return}let ye=!1;if(p.near(ae.x,ae.y,ae.z,.9)&&(p.daze(3),ye=!0,pe+=Math.round(60*fe),p.occupies(ae.x,ae.y,ae.z))){c.play("plug"),h.burst(ce.x,ce.y,ce.z,20,2.4,.7,.16,1.1,.75,.4,-4),v(16756832,8,ce.x,ce.y+.2,ce.z),he("Root to the snout! The badger reels back. Plug it now.",2.5);return}ze-=1,K+=1,pe+=Math.round(20*fe),p.giveWay(ae.x,ae.y,ae.z),l.set(ae.x,ae.y,ae.z,Yx),c.play("plug"),h.burst(ce.x,ce.y,ce.z,30,2.8,.7,.18,1.1,.75,.4,-4),v(16756832,11,ce.x,ce.y+.2,ce.z),t.reducedMotion||(N=Math.max(N,.08)),ye?he(`Root to the snout! The badger reels back behind your plug. ${ze} root${ze===1?"":"s"} left.`,2.5):ee?he(`Tunnel plugged. The badger must gnaw through or dig around. ${ze} root${ze===1?"":"s"} left.`,4):he(`Tunnel plugged. ${ze} root${ze===1?"":"s"} left.`,2.5),ee=!1},an=(g,w,D,G)=>{if(l.set(g,w,D,ei),Ze+=1,pe+=2,G===_a&&(ze<Ql?(ze+=1,pe+=15,c.play("root"),h.burst(g+.5,w+.5,D+.5,18,1.8,.7,.13,1.2,.8,.4,.5),he(`Root gathered: ${ze} of ${Ql}.`,2)):he("Your arms are full of roots.",2)),G===Ha){const z=C;C=Math.min(1,C+MR),tt=Math.min(1,tt+SR),T+=1,pe+=30,c.play("grub"),h.burst(g+.5,w+.5,D+.5,24,2,.8,.14,1.3,1.25,.6,1),v(14221194,8,g+.5,w+.5,D+.5),he(z<.5?"Grubs! Strength back, digging is easy again.":T===1?"Grubs give back strength. Digging wears you out.":"Grubs. Strength back.",2.5)}else G===_a?v(16761466,5,g+.5,w+.5,D+.5):v(16767136,2.2,g+.5,w+.5,D+.5);h.burst(g+.5,w+.5,D+.5,14,2.2,.6,.16,.55,.38,.22,-6),t.reducedMotion||(N=Math.max(N,.035))},wn=(g,w,D)=>{const G=l.get(w.x,w.y,w.z);if(G===ei)return;if(!l.inside(w.x,w.y,w.z)||lc[G]===1/0){(G===Qi||G===Bf)&&c.play("rock"),Ye<=0&&(he(w.y>=Ge?"Only the hill opens to the sky.":G===Bf?"That wall is braced with roots.":"Bedrock. Dig around it.",2),Ye=2);return}const z=l.index(w.x,w.y,w.z);rt=z;const le=C<Ko;l.worn[z]+=g/lc[G]*(D?1.6:1)*(le?.45:1),C=Math.max(0,C-g*.017*Le.tire*(D?2:1)),ln=!0,Nt-=g,Nt<=0&&(Nt=.1,c.play(G===Tu?"clay":"dig"),h.emit({x:w.x+.5+(Math.random()-.5)*.6,y:w.y+.5,z:w.z+.5+(Math.random()-.5)*.6,vx:(R.x-w.x-.5)*2,vy:1+Math.random(),vz:(R.z-w.z-.5)*2,life:.5,size:.1,r:.6,g:.42,b:.26,lift:-7,drag:1})),l.worn[z]>=1&&(an(w.x,w.y,w.z,G),rt=-1)},Zt=(g,w)=>{H.set(-Math.sin(q)*Math.cos(re),Math.sin(re),-Math.cos(q)*Math.cos(re)),F.set(R.x,R.y+.25,R.z);const D=new V().copy(F).addScaledVector(H,-2.3);D.y+=.3,w?Z.copy(D):Z.lerp(D,1-Math.exp(-g*12)),n.position.copy(Z),N>.001&&(n.position.x+=(Math.random()-.5)*N,n.position.y+=(Math.random()-.5)*N,N*=Math.max(0,1-g*8)),n.lookAt(F.x+H.x,F.y+H.y,F.z+H.z)};let ln=!1;const ai=g=>{const w=n.position.y<Oe,D=Math.max(0,Math.min(1,(Ge-n.position.y)/2));a.copy(i).lerp(r,D),o.color.copy(a),o.density=.018+D*.045,w&&(o.color.copy(s),a.copy(s),o.density=.16),De+=((w?1:0)-De)*Math.min(1,g*6)},Co=(g,w)=>{for(me+=g,u.sync(l,rt,rt>=0?Math.min(1,l.worn[rt]):0),u.update(g,me,n.position,F,w,Oe,1+Math.min(1,te/5)*1.5),S.position.copy(n.position).lerp(F,.3),S.position.y+=.3,x.position.set(R.x+H.x*.8,R.y+.5,R.z+H.z*.8),b.intensity=A,A*=Math.exp(-g*5),E.intensity=I,I*=Math.exp(-g*7);y.length<B.length;){const D=new lt(M,m);e.add(D),y.push(D)}y.forEach((D,G)=>{const z=B[G];if(D.visible=!!z,!z)return;D.position.set(z.x+.5,z.y+.5,z.z+.5),D.rotation.set(me*1.5,me*2+G,0);const le=z.age/Dg;if(D.scale.setScalar(1.6+Math.sin(me*(4+le*10))*.15+le*.5),z.drip-=g,z.drip<=0){z.drip=.12-le*.08;const ae=jl[Math.floor(Math.random()*3)];h.emit({x:z.x+.5+ae.x*.55,y:z.y+.3,z:z.z+.5+ae.z*.55,vx:(Math.random()-.5)*.4,vy:-.5,vz:(Math.random()-.5)*.4,life:.9,size:.09,r:.4,g:.8,b:1.1,lift:-9,drag:.5})}}),m.opacity=.55+Math.sin(me*6)*.25,d.update(g,me,F,Oe,Math.min(1,te/5)),t.renderer.getDrawingBufferSize(Y),h.update(g,Y.y,n.fov)},Vi=(g,w)=>{const D=g.body.group;D.position.copy(g.pos),g.state==="waiting"?D.position.y+=Math.max(0,Math.sin(me*4.5+g.order*2))**3*.14:g.state==="home"&&(D.position.y+=Math.abs(Math.sin(me*(j>0?7:2.5)+f.indexOf(g)*1.3))*(j>0?.3:.06));let G=g.heading-D.rotation.y;for(;G>Math.PI;)G-=Math.PI*2;for(;G<-Math.PI;)G+=Math.PI*2;D.rotation.y+=G*Math.min(1,w*10),Ih(g.body,me+g.order,g.stride,14)},Ka=g=>{for(const w of f)if(w.state!=="hidden"){if(w.state==="waiting"&&(w.stride=0,w.heading+=g*.3,R.distanceTo(w.pos)<1.3&&(w.state="following",w.order=f.filter(D=>D.state==="following").length,w.state="following",w.cursor=O+X.length-1,pe+=Math.round(150*fe),c.play("find"),v(16769162,9,w.pos.x,w.pos.y+.5,w.pos.z),!xe&&!p.active&&(xe=!0,p.wait=Math.min(p.wait,22),ze===0&&he("Something big is sniffing the tunnels. Gather roots: they plug a tunnel shut.",4)),h.burst(w.pos.x,w.pos.y,w.pos.z,30,2.5,.8,.2,1.6,1.3,.6,1),he($()===1?`${w.name} is with you. Lead them up through the soil to the hill.`:`${w.name} is with you. Back up to the hill.`,3.5))),w.state==="following"){const D=ve?0:w.order*3+3,G=O+X.length-1,z=Math.max(O,G-D);w.cursor=Math.max(O,w.cursor);const le=w.pos.clone();let ae=P*g*(w.cursor<z-10?1.5:1);for(let ye=0;ye<8&&ae>0&&X.length;ye+=1){const Pe=X[Math.min(X.length-1,w.cursor-O)],Be=w.pos.distanceTo(Pe);if(Be<=ae)if(w.pos.copy(Pe),ae-=Be,w.cursor<z)w.cursor+=1;else break;else w.pos.lerp(Pe,ae/Be),ae=0}const ce=w.pos.clone().sub(le);if(ce.lengthSq()>1e-5&&(w.heading=Math.atan2(-ce.x,-ce.z)),w.stride=Math.min(1,ce.length()/g/3),w.pos.y>=Ge+.1&&l.inHill(Math.floor(w.pos.x),Math.floor(w.pos.z))){w.state="home",pe+=Math.round(250*fe),c.play("home"),v(16769162,8,w.pos.x,w.pos.y+.5,w.pos.z);const ye=f.indexOf(w);w.pos.set(Lt.x-.5+ye%2*2,Ge+.3,Lt.z-.5+Math.floor(ye/2)*2),f.some(Pe=>Pe.state==="hidden")?(se=4,he(`${w.name} is safe on the hill. Listen: someone else is calling.`,3)):J()<4&&he(`${w.name} is safe on the hill.`,2.5)}}if(w.state==="home"&&(w.stride=0,w.heading=Math.atan2(w.pos.x-Lt.x-.5,w.pos.z-Lt.z-.5)),w.state!=="home"&&Oe>w.pos.y+.12){if(w.wet+=g,w.wet>2&&Math.random()<g*4&&h.emit({x:w.pos.x,y:Oe,z:w.pos.z,vx:0,vy:.8,vz:0,life:.6,size:.08,r:.6,g:.9,b:1.2}),w.wet>yR){Ve(!1,"The water took them",`${w.name} was caught by the flood ${w.state==="waiting"?"before you reached them":"on the way up"}.`);return}}else w.wet=Math.max(0,w.wet-g*2);Vi(w,g)}},Za=()=>{let g=null,w=7;const D=Math.floor(R.x),G=Math.floor(R.y),z=Math.floor(R.z);for(let le=Math.max(1,G-4);le<=Math.min(ci-1,G+4);le+=1)for(let ae=Math.max(0,z-7);ae<=Math.min(Je-1,z+7);ae+=1)for(let ce=Math.max(0,D-7);ce<=Math.min($e-1,D+7);ce+=1){if(l.get(ce,le,ae)!==Ha)continue;const ye=Math.hypot(ce+.5-R.x,le+.5-R.y,ae+.5-R.z);ye<w&&(w=ye,g=new V(ce+.5,le+.5,ae+.5))}return g},Xr=()=>{const g=[];for(const w of f)w.state==="waiting"&&g.push({at:w.pos,kind:"family",label:Oe>w.pos.y-1.5?`${w.name}: water!`:w.name});(f.some(w=>w.state==="following")||R.y>Ge-4)&&g.push({at:new V(Lt.x+.5,Ge+1,Lt.z+.5),kind:"hill",label:"The hill"}),ne&&C<.45&&g.push({at:ne,kind:"grub",label:"Grubs"});for(const w of B)g.push({at:new V(w.x+.5,w.y+.5,w.z+.5),kind:"leak",label:"Leak"});return g},Qa=()=>{const g=oe(),w=f.find(le=>le.state==="waiting"),D=f.filter(le=>le.state==="following").map(le=>le.name),G=D.length?`Lead ${D.join(" and ")} up into the hill: ${g} of 5 safe`:w?`Find ${w.name}${w.home.y<=Wt.y+2?" in the deep tunnels":" before the water does"}: ${g} of 5 safe`:J()<4?`Listen for your family: ${g} of 5 safe`:"Everyone is safe on the hill";t.hud.objective(te>0?`Cloudburst! ${G}`:G),t.hud.meter("health","Health",tt),t.hud.meter("breath","Breath",Fe),t.hud.meter("strength",C<Ko?"Strength: tired":"Strength",C),t.hud.counter("roots","Roots",`${ze}/${Ql}`);const z=R.y-.3-Oe;t.hud.counter("water","Water",z>0?`${z.toFixed(1)} below`:"over you")};let yi=null;const li=new ke;let Ja="";const Dc=g=>{if(t.quality==="low"){g.render(e,n);return}if(g.getDrawingBufferSize(li),!yi){const D=new Ln(li.x,li.y,{type:Pn,samples:t.quality==="high"?4:0});yi=new Vb(g,D),yi.setPixelRatio(1),yi.addPass(new Wb(e,n)),yi.addPass(new So(new ke(li.x/2,li.y/2),.55,.6,.85)),yi.addPass(new qb)}const w=`${li.x}x${li.y}`;w!==Ja&&(Ja=w,yi.setSize(li.x,li.y)),yi.render()},ja=g=>{l.generate(g),u.rebuild(l),R.set(Wt.x+.5,Wt.y+.3,Wt.z+.5),W.set(0,0,0),X.length=0,O=0,B.length=0,f.forEach((w,D)=>{w.state=D===0?"waiting":"hidden",w.wet=0,w.home={x:sa[D].x,y:sa[D].y,z:sa[D].z},w.pos.set(w.home.x+.5,w.home.y+.25,w.home.z+.5),w.body.group.visible=D===0,Vi(w,1)}),se=0},el={scene:e,camera:n,render:Dc,start(g){Le=g.rain==="storm"?Jl.storm:g.rain==="drizzle"?Jl.drizzle:Jl.steady,fe=Le.pace,ja(1e3+Math.floor(Math.random()*1e5)),q=-Math.PI/2,re=-.15,Te=q,de=0,pe=0,Ue=0,tt=1,Fe=1,Oe=.6,ze=0,Ze=0,wt=0,_t=0,Qe=1,rt=-1,C=1,T=0,K=0,ue=!1,te=0,ge=!1,xe=!1,ee=!0,ne=null,_e=0,U=0,ie=0,j=0,A=0,I=0,L=0,St=32*Le.leakGap,be=0,N=0,qe=!1,We=!0,ve=!1,Ye=0,nt="",Se=0,He=!1,De=0,p.reset(Le.badgerAt),p.speed=1.3*Le.badgerSpeed,h.clear(),Zt(0,!0),t.hud.crosshair(!1),Qa(),he("Floodwater is rising from below. Push into the soil to dig. Pip is close by.",5)},update(g,w){if(qe)return;de+=g,Ye-=g,q-=w.look.x,re=Math.max(-1.25,Math.min(1.25,re+w.look.y));const D=-Math.sin(q),G=-Math.cos(q),z=Math.cos(q),le=-Math.sin(q);let ae=(w.held("jump")?1:0)-(w.held("secondary")?1:0),ce=1;ae===0&&Math.abs(re)>.55&&w.move.y!==0&&(ae=Math.sign(re)*w.move.y*Math.min(1,(Math.abs(re)-.45)*2),ce=Math.cos(re));const ye=(D*w.move.y+z*w.move.x)*ce,Pe=(G*w.move.y+le*w.move.x)*ce,Be=new V(ye,ae,Pe);Be.lengthSq()>1&&Be.normalize(),w.pressed("dash")&&Qe>=1&&C<Ko?(he("Too tired to scurry. Find grubs.",2),c.play("tired")):w.pressed("dash")&&Qe>=1&&(Qe=0,C=Math.max(0,C-.05*Le.tire),v(11065599,3,R.x,R.y+.3,R.z),_t=gR,c.play("scurry"),h.burst(R.x,R.y-.1,R.z,10,1.5,.4,.12,.5,.4,.3,-3)),Qe=Math.min(1,Qe+g/vR),_t>0&&(_t-=g);const ut=(_t>0?Lg:Hf)*(R.y<Oe?.6:1);W.multiplyScalar(Math.max(0,1-g*6));const Ie=Be.clone().multiplyScalar(ut).add(W).multiplyScalar(g),at=Math.abs(Be.x),Ut=Math.abs(Be.y)*1.15,Tt=Math.abs(Be.z),xt=at>=Ut&&at>=Tt?0:Ut>=Tt?1:2;rt=-1,ln=!1;const Gt=Be.length()>.3,Ce={x:Math.floor(R.x),y:ae===0?Math.round(R.y-.3):Math.floor(R.y),z:Math.floor(R.z)};for(let yt=0;yt<3;yt+=1){const Xe=Ie.getComponent(yt);if(!st(yt,Xe)&&yt===xt&&Gt){const bt=Math.sign(Be.getComponent(yt)),hn=jl[yt];wn(g,{x:Ce.x+hn.x*bt,y:Ce.y+hn.y*bt,z:Ce.z+hn.z*bt},w.held("primary"))}}if(w.held("primary")&&!Gt){const yt=Math.abs(H.x),Xe=Math.abs(H.y)*1.3,bt=Math.abs(H.z),hn=yt>=Xe&&yt>=bt?0:Xe>=bt?1:2,Ss=Math.sign(H.getComponent(hn)),Ic=jl[hn];wn(g,{x:Ce.x+Ic.x*Ss,y:Ce.y+Ic.y*Ss,z:Ce.z+Ic.z*Ss},!0)}const qt=1-Math.exp(-g*7);if((xt!==0||!Gt)&&st(0,(Ce.x+.5-R.x)*qt),(xt!==2||!Gt)&&st(2,(Ce.z+.5-R.z)*qt),ae===0){const yt=Math.round(R.y-.3);st(1,(yt+.3-R.y)*qt*1.5)||st(1,(Math.floor(R.y)+.3-R.y)*qt)}const pt=Math.hypot(Ie.x,Ie.z)/Math.max(g,1e-4);Q+=(Math.min(1,(pt+Math.abs(Ie.y)/g)/Hf)-Q)*Math.min(1,g*10),Math.hypot(Be.x,Be.z)>.2?Te=Math.atan2(-Be.x,-Be.z):(rt>=0||Gt)&&(Te=q),(!X.length||X[X.length-1].distanceTo(R)>.25)&&(X.push(R.clone()),X.length>400&&(X.shift(),O+=1)),U-=g*Q,U<=0&&Q>.3&&rt<0&&(U=.17,c.play("step")),ie-=g,C<Ko&&ie<=0&&(ie=.5,h.emit({x:R.x+(Math.random()-.5)*.3,y:R.y+.35,z:R.z+(Math.random()-.5)*.3,vx:0,vy:.6,vz:0,life:.7,size:.07,r:.7,g:.85,b:1,lift:-4}));const Wi=Le.flood+Le.accel*de+B.length*.008+(te>0?.03:0);Oe=Math.min(Ge+.2,Oe+Wi*g);const Ct=R.y+.15<Oe;Ct&&!He&&(c.play("splash"),d.ripple(R.x,R.z,1),h.burst(R.x,Oe,R.z,16,1.8,.5,.1,.55,.85,1.2,-6),he("Under water! Get your head above it.",2.5)),!Ct&&He&&(c.play("gasp"),d.ripple(R.x,R.z,.7)),He=Ct,Ct?(Fe=Math.max(0,Fe-g/_R),Fe<=0&&(tt=Math.max(0,tt-g*.5)),Math.random()<g*5&&h.emit({x:R.x,y:R.y+.2,z:R.z,vx:0,vy:1,vz:0,life:.8,size:.07,r:.7,g:.9,b:1.2,lift:1})):(Fe=Math.min(1,Fe+g/2),tt=Math.min(1,tt+g*.012)),ln||(C=Math.min(1,C+g*(Ct?0:.008)));const qr=C<Ko;qr&&!ue&&(c.play("tired"),he("You are worn out. Digging is slow: dig into a glowing grub nest.",4)),ue=qr,_e-=g,_e<=0&&(_e=.5,ne=Za()),!ge&&($()>=3||de>=230)&&(ge=!0,te=ER,c.play("thunder"),I=t.reducedMotion?0:3,d.strike(I),L=4,nn(),nn(),p.active||(p.wait=Math.min(p.wait,3)),he("Cloudburst! The river is over its banks. Hurry everyone up.",4.5)),te>0&&(te-=g,L-=g,L<=0&&(L=5+Math.random()*6,c.play("thunder"),t.reducedMotion||(I=2+Math.random()*1.5,d.strike(I))),te<=0&&he("The cloudburst eases. The water is still rising.",3)),St-=g,St<=0&&(St=Math.max(9,26-de/12)*Le.leakGap*(te>0?.5:1),nn());for(let yt=B.length-1;yt>=0;yt-=1){const Xe=B[yt];if(Xe.age+=g,Xe.y<Oe-.5){B.splice(yt,1);continue}const bt=l.isOpen(Xe.x,Xe.y,Xe.z);if(bt||!l.diggable(Xe.x,Xe.y,Xe.z)){if(B.splice(yt,1),!bt)continue;Oe=Math.min(Ge+.2,Oe+.35),c.play("burst"),v(7330047,10,Xe.x+.5,Xe.y+.5,Xe.z+.5),h.burst(Xe.x+.5,Xe.y+.5,Xe.z+.5,50,4,1,.2,.5,.9,1.3,-6),t.reducedMotion||(N=Math.max(N,.3)),he("The weeping wall gave way. The water is rising faster.",3.5);continue}Xe.age>Dg&&(B.splice(yt,1),l.set(Xe.x,Xe.y,Xe.z,ei),Oe=Math.min(Ge+.2,Oe+.35),c.play("burst"),v(7330047,10,Xe.x+.5,Xe.y+.5,Xe.z+.5),h.burst(Xe.x+.5,Xe.y+.5,Xe.z+.5,50,4,1,.2,.5,.9,1.3,-6),t.reducedMotion||(N=Math.max(N,.3)),he("A wall burst! The water is rising faster.",3.5))}if(w.pressed("use")&&oi(),ve=R.y>=Ge+.05&&l.inHill(Math.floor(R.x),Math.floor(R.z)),p.speed=(1.3+Math.min(.55,de/260)+(te>0?.25:0))*Le.badgerSpeed,p.update(g,l,R,Oe,ve,kt),se>0&&(se-=g,se<=0&&Ee()),Ka(g),qe)return;const qn=_.group;qn.position.copy(R);let Yn=Te-qn.rotation.y;for(;Yn>Math.PI;)Yn-=Math.PI*2;for(;Yn<-Math.PI;)Yn+=Math.PI*2;qn.rotation.y+=Yn*Math.min(1,g*12),qn.rotation.x=ae!==0?-ae*.6:0,Ih(_,me,Math.max(Q,rt>=0?1:0),rt>=0?22:14),be=Math.max(0,be-g*1.8),Zt(g,!1),ai(g),Co(g,1.15);const dt=R.y-Oe,Qt=p.active?p.position.distanceTo(R):99;if(c.update(g,{flood:Math.max(0,Math.min(1,1-dt/4)),danger:Math.max(0,Math.min(1,1-Qt/8)),under:Ct,surface:Math.max(0,Math.min(1,1-(Ge-R.y)/5)),storm:Math.min(1,te/5)}),Ue=Math.max(Ue,Math.min(1,$()*.12+oe()*.104)),Qa(),cR(t,n,Xr(),be,De),ve&&oe()>=5){Ue=1,Ve(!0,"Safe on the hill","All five moles are dry on high ground while the flood fills the tunnels below.");return}if(tt<=0){Ve(!1,Ct?"The water caught you":"The badger caught you",Ct?"You ran out of breath in a flooded tunnel.":"The badger cornered you in the dark.");return}Oe>=Ge-.6&&!ve&&Ve(!1,"The tunnels are full","The flood reached the turf before everyone was on the hill.")},idle(g){const w=Math.sin(me*.09);if(Z.set($e/2+w*16,Ge+6+Math.cos(me*.07)*1.5,Je+17),F.set($e/2+w*3,Ge-5,Je/2),n.position.copy(Z),n.lookAt(F),ai(g),o.density=.012,Pg(t),j>0){if(j-=g,k-=g,k<=0){k=t.reducedMotion?.6:.25;const D=[[1.4,1.1,.5],[1.2,1.3,.6],[.8,1.2,1.4]][Math.floor(Math.random()*3)];h.burst(Lt.x+.5+(Math.random()-.5)*3,Ge+3+Math.random()*2,Lt.z+.5+(Math.random()-.5)*3,24,2.2,1.3,.16,D[0],D[1],D[2],-1.2)}f.forEach(D=>Vi(D,g))}Co(g,0),We||f.forEach(D=>Vi(D,g)),c.update(g,{flood:.2,danger:0,under:!1,surface:1})},snapshot(){return{score:Math.max(0,Math.floor(pe)),progress:Ue,health:tt,stats:{moveSpeed:Hf,scurrySpeed:Lg,scurryReady:Math.round(Qe*100)/100,roots:ze,rootCapacity:Ql,breath:Math.round(Fe*100)/100,familyFound:$(),familyHome:oe(),familySafe:J(),waterLevel:Math.round(Oe*10)/10,leaks:B.length,biteDamage:Le.bite,strength:Math.round(C*100)/100,grubsEaten:T,plugs:K,surge:Math.max(0,Math.round(te)),floodRate:Math.round((Le.flood+Le.accel*de)*1e3)/1e3}}}};return ja(7),R.set($e/2,Ge+2,Je/2),el}const TR={title:"BURROW",tagline:"Dig your family up to the hill before the flood.",briefing:"Floodwater is rising through the tunnels. Dig down to find the four moles of your family, then lead each one up into the hill before the water reaches them. Roots shore up weeping walls or plug a tunnel against the hunting badger; glowing grubs give back the strength digging takes.",theme:{accent:"#f2b766",ink:"#f4ead9",surface:"#17110c"},actions:{use:"Shore or plug",dash:"Scurry",jump:"Dig up",secondary:"Dig down",primary:"Dig hard"},options:[{id:"rain",label:"Difficulty",choices:[{id:"steady",label:"Normal"},{id:"drizzle",label:"Easy"},{id:"storm",label:"Hard"}]}],setup:wR},AR=["primary","secondary","jump","dash","use"],Ig=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Ng={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},eu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},bR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Vf=56,RR=.16;class CR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Vf);this.stickVector={x:s/a*(l/Vf),y:-o/a*(l/Vf)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var c,p;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const _ of n)eu[_]&&a.add(eu[_]);for(const _ of this.tapped)eu[_]&&a.add(eu[_]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const _ of l){if(!_||!_.connected)continue;const S=b=>Math.abs(_.axes[b]??0)>RR?_.axes[b]:0,x=S(0),f=S(1),m=S(2),y=S(3);let M=x!==0||f!==0||m!==0||y!==0;i+=x,r-=f,s+=m*2.6*e,o-=y*1.8*e;for(const[b,A]of Object.entries(bR))(c=_.buttons[Number(b)])!=null&&c.pressed&&(a.add(A),M=!0);(p=_.buttons[9])!=null&&p.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const d=Math.hypot(i,r);d>1&&(i/=d,r/=d);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const PR=[],Wf={items:PR},Ug=Wf==null?void 0:Wf.items,rm=(Array.isArray(Ug)?Ug:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),LR=new Set(rm.map(t=>t.id)),Fg=rm.some(t=>t.kind==="coin"),tu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},DR={low:1,medium:1.5,high:2},IR={low:1e6,medium:16e5,high:16e5},Uh=new Set,An=t=>(t&&Uh.size<4e3&&Uh.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Uh],writable:!1,configurable:!1});function Ae(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function NR(t,e){var j;await xy();let n={...tu},i={},r=0;try{const k=JSON.parse(pn.loadSaved()||"{}");if(k&&typeof k=="object"){const $=k.settings||{};n={volume:typeof $.volume=="number"?Math.min(1,Math.max(0,$.volume)):tu.volume,sensitivity:typeof $.sensitivity=="number"?Math.min(3,Math.max(.2,$.sensitivity)):tu.sensitivity,invertY:$.invertY===!0,quality:["low","medium","high"].includes($.quality)?$.quality:tu.quality,reducedMotion:typeof $.reducedMotion=="boolean"?$.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},k.store&&typeof k.store=="object"&&(i=k.store),typeof k.best=="number"&&Number.isFinite(k.best)&&(r=Math.max(0,Math.floor(k.best)))}}catch{}const s=()=>pn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ae("canvas",{id:"toki-view",tabindex:0}),d=Ae("canvas",{id:"toki-hud-canvas"}),h=Ae("div",{class:"toki-objective"}),c=Ae("div",{class:"toki-meters"}),p=Ae("div",{class:"toki-counters"}),_=Ae("div",{class:"toki-say",role:"status"}),S=Ae("div",{class:"toki-crosshair",hidden:!0}),x=Ae("div",{class:"toki-say-room"},[_]),f=Ae("div",{id:"toki-hud"},[h,c,p,x,S]),m=Ae("div",{class:"toki-safe"}),y=Ae("div",{class:"toki-stick",hidden:!0},[Ae("div",{class:"toki-knob"})]),M=Ae("div",{class:"toki-touch-buttons",hidden:!0}),b=Ae("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>De()}),A=Ae("div",{id:"toki-screen",hidden:!0}),v=Ae("div",{id:"toki-shell"},[u,d,f,y,M,b,A,m]);v.style.setProperty("--accent",t.theme.accent),v.style.setProperty("--ink",t.theme.ink),v.style.setProperty("--surface",t.theme.surface),e.replaceChildren(v),document.title=t.title;const E=new Ob({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});E.shadowMap.enabled=n.quality!=="low",E.shadowMap.type=j_,E.toneMapping=Ac,E.info.autoReset=!1;let I=1,L=0,R=!1;const W=()=>{const k=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),$=Math.sqrt(IR[n.quality]/k),J=Math.min(window.devicePixelRatio||1,DR[n.quality],$)*I;Math.abs(J-E.getPixelRatio())>.01&&E.setPixelRatio(J)};W();const Z=new AudioContext,F=Z.createGain(),H=Z.createAnalyser();H.fftSize=512,F.gain.value=n.volume,F.connect(H),H.connect(Z.destination);const Y=new Float32Array(H.fftSize);let X=0;const O=new Map,P=new Map;let B=0,q=null,re=!1;const Te=[],Q=()=>{const k=v.getBoundingClientRect(),$=e.clientWidth||1,J=e.clientHeight||1,se=ln=>{const ai=ln.getBoundingClientRect();return ai.width<1||ai.height<1?null:Object.freeze({left:Math.floor(ai.left-k.left),top:Math.floor(ai.top-k.top),right:Math.ceil(ai.right-k.left),bottom:Math.ceil(ai.bottom-k.top)})},Ee=window.getComputedStyle(m),oe=ln=>Math.max(0,Math.round(parseFloat(ln)||0)),he=Object.freeze({top:oe(Ee.paddingTop),right:oe(Ee.paddingRight),bottom:oe(Ee.paddingBottom),left:oe(Ee.paddingLeft)}),Ve=window.getComputedStyle(v).getPropertyValue("--toki-shape").trim(),we=se(h),et=se(c),st=se(p),kt=se(x),nn=se(M),oi=se(b);let xi=he.left,an=he.top,wn=$-he.right,Zt=J-he.bottom;for(const ln of[we,oi,st,et,kt])ln&&(ln.top+ln.bottom<J?an=Math.max(an,ln.bottom):Zt=Math.min(Zt,ln.top));return nn&&nn.top<Zt&&nn.bottom>an&&((nn.left-xi)*(Zt-an)>=(wn-xi)*(nn.top-an)?wn=Math.min(wn,nn.left):Zt=nn.top),wn=Math.max(xi,wn),Zt=Math.max(an,Zt),Object.freeze({width:$,height:J,shape:Ve==="upright"||Ve==="short"?Ve:"wide",touch:!b.hidden,inset:he,objective:we,meters:et,counters:st,say:kt,actions:nn,pause:oi,free:Object.freeze({left:xi,top:an,right:wn,bottom:Zt})})},fe={layout(){return q??(q=Q())},onLayout(k){typeof k=="function"&&Te.length<8&&Te.push(k)},objective(k){h.textContent!==k&&(q=null),h.textContent=An(k),h.hidden=!k},meter(k,$,J){let se=O.get(k);if(J===null){se==null||se.row.remove(),O.delete(k),q=null;return}if(!se){q=null;const Ee=Ae("div",{class:"toki-meter-fill"}),oe=Ae("div",{class:"toki-meter"},[Ae("span",{text:An($)}),Ae("div",{class:"toki-meter-track"},[Ee])]);c.append(oe),se={row:oe,fill:Ee},O.set(k,se)}se.fill.style.width=`${Math.round(Math.min(1,Math.max(0,J))*100)}%`},counter(k,$,J){let se=P.get(k);if(J===null){se==null||se.row.remove(),P.delete(k),q=null;return}if(!se){q=null;const Ee=Ae("strong"),oe=Ae("div",{class:"toki-counter"},[Ae("span",{text:An($)}),Ee]);p.append(oe),se={row:oe,value:Ee},P.set(k,se)}se.value.textContent!==J&&((se.value.textContent||"").length!==J.length&&(q=null),se.value.textContent=An(J))},say(k,$=4){_.textContent=An(k),_.hidden=!k,q=null,window.clearTimeout(B),k&&(B=window.setTimeout(()=>{_.hidden=!0,q=null},$*1e3))},crosshair(k){S.hidden=!k},canvas:d},de=()=>{var k;fe.objective("");for(const $ of[...O.keys()])fe.meter($,"",null);for(const $ of[...P.keys()])fe.counter($,"",null);fe.say(""),fe.crosshair(!1),(k=d.getContext("2d"))==null||k.clearRect(0,0,d.width,d.height)};let me=a?"preview":"title",pe=!1,Ue={title:"",reason:"",results:[],newBest:!1};const tt=(k,$)=>typeof k=="string"||typeof k=="number"?String(k).replace(/\s+/g," ").trim().slice(0,$):"",Fe={renderer:E,audio:{ctx:Z,out:F},hud:fe,owns:k=>LR.has(k)&&pn.owns(k),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(k,$){const J=document.createElement("canvas");return J.width=Math.max(1,Math.min(4096,Math.floor(k))),J.height=Math.max(1,Math.min(4096,Math.floor($))),J},end(k){if(me!=="playing")return;me="ended",pe=!!(k!=null&&k.won),ze.releaseAll(),_t();const $=Math.max(0,Math.floor(Qe.snapshot().score||0)),J=(Array.isArray(k==null?void 0:k.results)?k.results:[]).slice(0,6).map(Ee=>({label:tt(Ee==null?void 0:Ee.label,24),value:tt(Ee==null?void 0:Ee.value,24)})).filter(Ee=>Ee.label&&Ee.value),se=$>r;se&&(r=$,s()),Ue={title:tt(k==null?void 0:k.title,40),reason:tt(k==null?void 0:k.reason,160),results:J,newBest:se},pn.gameOver($,pe),ue("ended")},store:{get:k=>i[k],set(k,$){k.length>32||Object.keys(i).length>=16&&!(k in i)||(i[k]=typeof $=="string"?$.slice(0,120):$,s())}}};if(a){const k=(o.get("preview")||"").split(",").filter(Boolean);pn.setOwnedForPreview(k),f.hidden=!0;const $=new yx;$.background=new Ke(1645345),$.add(new em(14673663,2105898,1.1));const J=new Ch(16777215,2.4);J.position.set(3,5,4),J.castShadow=!0,$.add(J);const se=new Ch(10467327,1.2);se.position.set(-4,2,-3),$.add(se);const Ee=new lt(new Kp(1.6,48),new xn({color:2369070,roughness:.9}));Ee.rotation.x=-Math.PI/2,Ee.receiveShadow=!0,$.add(Ee);const oe=t.preview?t.preview(Fe,k):new zn,he=new Vr().setFromObject(oe),Ve=he.getSize(new V),we=he.getCenter(new V),et=1.5/Math.max(Ve.x,Ve.y,Ve.z,.001),st=new zn;oe.position.sub(we),st.add(oe),st.scale.setScalar(et),st.position.y=Ve.y*et/2+.02,$.add(st);const kt=new Jn(38,1,.1,50);kt.position.set(2.1,1.5,2.6),kt.lookAt(0,.7,0);const nn=()=>{const an=e.clientWidth||1,wn=e.clientHeight||1;E.setSize(an,wn,!1),kt.aspect=an/wn,kt.updateProjectionMatrix()};new ResizeObserver(nn).observe(e),nn();let oi=0;const xi=an=>{l||(st.rotation.y=an*6e-4),E.info.reset(),E.render($,kt),oi+=1,pn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:oi,runSeconds:0,fps:0,triangles:E.info.render.triangles,drawCalls:E.info.render.calls,shadows:!0,audioPeak:0,camera:[kt.position.x,kt.position.y,kt.position.z],yaw:0,pitch:0,device:"keyboard"}),oi===3&&pn.ready(),window.requestAnimationFrame(xi)};window.requestAnimationFrame(xi);return}const Oe=AR.filter(k=>typeof t.actions[k]=="string"),ze=new CR({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{me==="playing"?De():me==="paused"&&We==="pause"&&He()},onTouch:()=>{Ye=!0,ve()},onStick:k=>{y.hidden=!k,k&&(y.style.left=`${k.x}px`,y.style.top=`${k.y}px`,y.firstElementChild.style.transform=`translate(${k.dx}px, ${k.dy}px)`)}});for(const k of Oe){const $=Ae("button",{type:"button",class:`toki-touch toki-touch-${k}`,text:An(t.actions[k])}),J=se=>Ee=>{Ee.preventDefault(),ze.setTouchAction(k,se)};$.addEventListener("pointerdown",J(!0));for(const se of["pointerup","pointercancel","pointerleave"])$.addEventListener(se,J(!1));M.append($)}let Ze=!1;const wt=()=>{var k;if(ze.device==="keyboard")try{const $=u.requestPointerLock();(k=$==null?void 0:$.catch)==null||k.call($,()=>{})}catch{}},_t=()=>{document.pointerLockElement&&document.exitPointerLock(),Ze=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Ze=!0:Ze&&me==="playing"&&(Ze=!1,De())}),document.addEventListener("visibilitychange",()=>{document.hidden&&me==="playing"&&De()}),u.addEventListener("pointerdown",k=>{window.focus(),me==="playing"&&k.pointerType==="mouse"&&wt()});const Qe=t.setup(Fe),rt={};for(const k of t.options||[])rt[k.id]=((j=k.choices[0])==null?void 0:j.id)??"";let Nt=0,St=0;const be=()=>{de(),ze.releaseAll(),Qe.start({...rt}),Nt=0,St=0,X=0,me="playing",ue(null),Z.resume(),pn.gameplayStart(),wt(),R=!1,L=0},De=()=>{me==="playing"&&(me="paused",ze.releaseAll(),_t(),Z.suspend(),ue("pause"))},He=()=>{me==="paused"&&(me="playing",ue(null),Z.resume(),wt())},N=()=>{de(),me="title",Z.resume(),ue("title")};pn.onPause(()=>De()),pn.onContinue(()=>{me!=="ended"||pe||!Fg||!Qe.resume||(ze.releaseAll(),Qe.resume(),me="playing",ue(null),Z.resume())}),window.addEventListener("keydown",k=>{k.code!=="Enter"||k.repeat||We!=="title"&&We!=="ended"&&We!=="pause"||(k.preventDefault(),We==="pause"?He():be())});const qe=k=>{var $;k&&(window.parent===window||($=navigator.userActivation)!=null&&$.hasBeenActive)&&k.focus({preventScroll:!0})};let We=null,Ye=!1;function ve(){const k=Ye&&We===null;M.hidden===k&&(q=null,re=!0),M.hidden=!k,b.hidden=!k}let nt="title";const Se=(k,$,J,se=!1)=>Ae("button",{id:k,type:"button",class:se?"toki-button toki-primary":"toki-button",text:$,onclick:J}),Le=(k,$,J,se)=>Ae("div",{class:"toki-field"},[Ae("span",{class:"toki-label",text:k}),Ae("div",{class:"toki-segmented",role:"group","aria-label":k},$.map(Ee=>Ae("button",{type:"button",class:"toki-segment","aria-pressed":String(J()===Ee.id),text:Ee.label,onclick:()=>{se(Ee.id),ue(We)}})))]),C=(k,$,J,se,Ee,oe)=>{const he=Ae("input",{type:"range",min:$,max:J,step:se,value:Ee,"aria-label":k,oninput:()=>{oe(Number(he.value)),s()}});return Ae("label",{class:"toki-field"},[Ae("span",{class:"toki-label",text:k}),he])},T=(k,$,J)=>{const se=Ae("input",{type:"checkbox","aria-label":k,oninput:()=>{J(se.checked),s()}});return se.checked=$,Ae("label",{class:"toki-field toki-toggle"},[Ae("span",{class:"toki-label",text:k}),se])},K=()=>rm.length>0&&pn.hasStore()?Se("toki-store","Store",()=>pn.openStore()):null;function ue(k){if(We=k,ve(),A.hidden=k===null,A.dataset.screen=k??"",f.hidden=me!=="playing"&&me!=="paused",q=null,k===null){A.replaceChildren(),qe(u);return}let $;if(k==="title")$=Ae("div",{class:"toki-panel toki-title"},[Ae("h1",{text:An(t.title)}),Ae("p",{class:"toki-tagline",text:An(t.tagline)}),Ae("p",{class:"toki-briefing",text:An(t.briefing)}),...(t.options||[]).map(J=>Le(An(J.label),J.choices.map(se=>({id:se.id,label:An(se.label)})),()=>rt[J.id],se=>{rt[J.id]=se})),Ae("div",{class:"toki-row"},[Se("toki-play","Play",be,!0),K(),Se("toki-settings","Settings",()=>{nt="title",ue("settings")}),Se("toki-controls","Controls",()=>{nt="title",ue("controls")})])]);else if(k==="pause")$=Ae("div",{class:"toki-panel"},[Ae("h2",{text:"Paused"}),Ae("div",{class:"toki-column"},[Se("toki-resume","Resume",He,!0),K(),Se("toki-settings","Settings",()=>{nt="pause",ue("settings")}),Se("toki-controls","Controls",()=>{nt="pause",ue("controls")}),Se("toki-restart","Restart",be),Se("toki-title","Quit to title",N)])]);else if(k==="ended"){const J=Math.max(0,Math.floor(Qe.snapshot().score||0)),se=Ee=>Ee.toLocaleString("en-US");$=Ae("div",{class:`toki-panel toki-ended ${pe?"toki-won":"toki-lost"}`},[Ae("p",{class:"toki-tagline",text:pe?"Run complete":"Run over"}),Ae("h2",{text:An(Ue.title)||(pe?"You made it":"Not this time")}),Ue.reason?Ae("p",{class:"toki-briefing",text:An(Ue.reason)}):null,Ae("div",{class:"toki-scoreline"},[Ae("div",{class:"toki-score"},[Ae("span",{class:"toki-label",text:"Score"}),Ae("strong",{text:se(J)})]),Ae("div",{class:"toki-score toki-best"},[Ae("span",{class:"toki-label",text:Ue.newBest?"New best":"Best"}),Ae("strong",{text:se(Math.max(r,J))})])]),Ue.results.length?Ae("dl",{class:"toki-results"},Ue.results.flatMap(Ee=>[Ae("dt",{text:An(Ee.label)}),Ae("dd",{text:An(Ee.value)})])):null,Ae("div",{class:"toki-row"},[Se("toki-again","Play again",be,!0),!pe&&Fg&&Qe.resume&&pn.hasContinue()?Se("toki-continue","Continue",()=>pn.offerContinue()):null,K(),Se("toki-title","Title",N)])])}else if(k==="settings")$=Ae("div",{class:"toki-panel"},[Ae("h2",{text:"Settings"}),C("Volume",0,1,.05,n.volume,J=>{n.volume=J,F.gain.value=J}),C("Look sensitivity",.2,3,.1,n.sensitivity,J=>{n.sensitivity=J}),T("Invert look up and down",n.invertY,J=>{n.invertY=J}),Le("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,J=>{n.quality=J,E.shadowMap.enabled=J!=="low",I=1,R=!1,L=0,W(),s()}),T("Reduce motion",n.reducedMotion,J=>{n.reducedMotion=J}),Ae("div",{class:"toki-row"},[Se("toki-back","Back",()=>ue(nt),!0)])]);else{const J=[["Move",Ig[0][1],"Left stick"],["Look",Ig[1][1],"Right stick"],...Oe.map(se=>[t.actions[se],Ng[se].keyboard,Ng[se].controller]),["Pause","Esc or P","Start"]];$=Ae("div",{class:"toki-panel"},[Ae("h2",{text:"Controls"}),Ae("table",{class:"toki-table"},[Ae("thead",{},[Ae("tr",{},[Ae("th",{text:""}),Ae("th",{text:"Keyboard and mouse"}),Ae("th",{text:"Controller"})])]),Ae("tbody",{},J.map(([se,Ee,oe])=>Ae("tr",{},[Ae("th",{text:se}),Ae("td",{text:Ee}),Ae("td",{text:oe})])))]),Ae("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ae("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ae("div",{class:"toki-row"},[Se("toki-back","Back",()=>ue(nt),!0)])])}A.replaceChildren($),A.scrollTop=0,qe($.querySelector(".toki-primary"))}const te=()=>{var J;const k=e.clientWidth||1,$=e.clientHeight||1;W(),E.setSize(k,$,!1),Qe.camera.aspect=k/$,Qe.camera.updateProjectionMatrix(),d.width=k,d.height=$,q=null,re=!0,(J=Qe.resize)==null||J.call(Qe,k,$)};new ResizeObserver(te).observe(e),te();const ge=new V,xe=new V,ee=[];let ne=performance.now(),_e=0,U=0;const ie=k=>{var we;const $=(k-ne)/1e3;ne=k;const J=Math.min(Math.max($,0),1/20);if(U+=1,re){re=!1;const et=fe.layout();for(const st of Te)st(et)}me==="playing"?(ze.beginFrame(J),Qe.update(J,ze),Nt+=1,St+=J):(me==="title"||me==="ended")&&((we=Qe.idle)==null||we.call(Qe,J)),E.info.reset(),Qe.render?Qe.render(E):E.render(Qe.scene,Qe.camera);const se=$>.25;me!=="paused"&&!se&&(ee.push($),ee.length>90&&ee.shift());const Ee=ee.reduce((et,st)=>et+st,0)/Math.max(1,ee.length),oe=Ee>0?1/Ee:0;if(U%6===0&&Z.state==="running"){H.getFloatTimeDomainData(Y);let et=0;for(let st=0;st<Y.length;st+=1)et+=Y[st]*Y[st];X=Math.max(X,Math.sqrt(et/Y.length))}if(se)_e=0;else if(me!=="paused"&&ee.length>=45&&!R){if(L>0)oe<L*1.1&&(R=!0,I=1,W(),ee.length=0),L=0,_e=0;else if(_e=oe<50?_e+$:0,_e>1.5&&I>.5){const et=I===1;et&&(L=oe),I=Math.max(.5,I*(et?.7:.85)),W(),_e=0,ee.length=0}}const he=Qe.snapshot();Qe.camera.getWorldPosition(xe),Qe.camera.getWorldDirection(ge);const Ve={phase:me,score:Math.max(0,Math.floor(he.score||0)),progress:Math.min(1,Math.max(0,he.progress||0)),health:Math.min(1,Math.max(0,he.health??1)),stats:he.stats||{},tick:Nt,runSeconds:St,fps:oe,triangles:E.info.render.triangles,drawCalls:E.info.render.calls,shadows:E.shadowMap.enabled,audioPeak:X,camera:[xe.x,xe.y,xe.z],yaw:Math.atan2(ge.x,ge.z),pitch:Math.asin(Math.max(-1,Math.min(1,ge.y))),device:ze.device};pn.report(Ve),U===2&&pn.ready(),window.requestAnimationFrame(ie)};ue("title"),window.requestAnimationFrame(ie)}function UR(){const t=oa.useRef(null),e=oa.useRef(!1);return oa.useEffect(()=>{e.current||!t.current||(e.current=!0,NR(TR,t.current))},[]),$g.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}J_(document.getElementById("root")).render($g.jsx(UR,{}));
