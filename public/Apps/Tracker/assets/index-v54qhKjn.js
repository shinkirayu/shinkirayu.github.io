const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./eldorado-S4Za4ZZJ.js","./rolldown-runtime-BCiCTKAo.js","./pocketbase-R5TZo4Ob.js","./LoginPage-5OcmzkCG.js","./react-D2YmWxFb.js","./jsx-runtime-BB9-612F.js","./OfflinePage-ClrJXR_v.js","./AccountTableHead-BWMvsGFp.js","./columnPrefs-CO8aDlO-.js","./itemImages-CJj6rf1q.js","./assetIcon-B8Z2TeZX.js","./AccountTableHead-5SL9v2Os.js","./AssetImage-ijw80MOO.js","./format-DfqpRPVg.js","./useQuery-CZhjFCXL.js","./KeyItemsCell-DHe_jr-5.js","./HomePage-UtYsefSb.js","./UnifiedAccountsPage-dW4cDMIr.js","./usePersistentState-COLY4NN1.js","./CloseButton-CB1ilPXb.js","./devices-UmLtkYGJ.js","./Switch-Co4EPGP6.js","./RelaunchPage-BeE0P7Pp.js","./held-CvM2o_kL.js","./ConfigsPage-C0tRRABo.js","./ZephyrionForm-Gj9eOVGK.js","./DevicesPage-Bv9swua3.js","./DevicePage-b0kcSLMu.js","./CaptchaPage-CLcRg5Ba.js","./SubscriptionsPage-D9PBTO3r.js","./MarketplacePage-rObfayET.js","./MarketplaceChannelPage-vau_pAxu.js","./AutoLoop-B81EfxSI.js","./useWikiIcon-BxTq7Rlr.js","./InventoryItemTile-BEKQ8UqM.js","./useAggregatedInventory-B8izC1lc.js","./ZeusxAutoPanel-bFwYesnu.js","./zeusxPhoto-BOepT6cS.js","./EldoradoMarketplacePage-DcID_Es-.js","./BulkAutoListModal-DrmKWt2O.js","./icons-CqCkqFRk.js","./Dropdown-ST0H3s3j.js","./photo-B54pdDrs.js","./ZeusXMarketplacePage-CAq95Qia.js","./useZeusxListingStatus-BUsiR0DI.js","./AeHome-CEvPdJGW.js","./Mm2Home-DJIZKad3.js","./GtdHome-BeysPQsF.js","./GpoHome--W4UMmWR.js","./BlHome-BFwQ9bEA.js"])))=>i.map(i=>d[i]);
import{o as e,r as t,t as n}from"./rolldown-runtime-BCiCTKAo.js";import{t as r}from"./react-D2YmWxFb.js";import{t as i}from"./jsx-runtime-BB9-612F.js";import{A as a,C as o,D as s,E as c,F as l,I as u,L as d,M as f,N as p,O as m,P as h,R as g,S as _,T as v,_ as y,b,d as x,f as ee,g as te,h as ne,j as re,m as ie,n as ae,p as oe,t as se,w as ce,x as le,z as ue}from"./useQuery-CZhjFCXL.js";import{n as de,t as S}from"./mutation-u1De95bP.js";import{a as C,r as w,s as fe,t as pe}from"./pocketbase-R5TZo4Ob.js";import{a as me,c as he,i as T,n as ge,r as _e,s as ve}from"./format-DfqpRPVg.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var ye=n((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,ee||(ee=!0,oe());else{var t=n(l);t!==null&&le(x,t.startTime-e)}}}var ee=!1,te=-1,ne=5,re=-1;function ie(){return g?!0:!(e.unstable_now()-re<ne)}function ae(){if(g=!1,ee){var t=e.unstable_now();re=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(te),te=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ie());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&le(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?oe():ee=!1}}}var oe;if(typeof y==`function`)oe=function(){y(ae)};else if(typeof MessageChannel<`u`){var se=new MessageChannel,ce=se.port2;se.port1.onmessage=ae,oe=function(){ce.postMessage(null)}}else oe=function(){_(ae,0)};function le(t,n){te=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ne=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(te),te=-1):h=!0,le(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,oe()))),r},e.unstable_shouldYield=ie,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),be=n(((e,t)=>{t.exports=ye()})),xe=n((e=>{var t=r();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(n(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`);function s(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return s(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=a.p;try{if(c.T=null,a.p=2,e)return e()}finally{c.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.2.8`})),Se=n(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=xe()})),Ce=n((e=>{var t=be(),n=r(),i=Se();function a(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function s(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function c(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function u(e){if(s(e)!==e)throw Error(a(188))}function d(e){var t=e.alternate;if(!t){if(t=s(e),t===null)throw Error(a(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return u(i),e;if(o===r)return u(i),t;o=o.sibling}throw Error(a(188))}if(n.return!==r.return)n=i,r=o;else{for(var c=!1,l=i.child;l;){if(l===n){c=!0,n=i,r=o;break}if(l===r){c=!0,r=i,n=o;break}l=l.sibling}if(!c){for(l=o.child;l;){if(l===n){c=!0,n=o,r=i;break}if(l===r){c=!0,r=o,n=i;break}l=l.sibling}if(!c)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(n.tag!==3)throw Error(a(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}var p=Object.assign,m=Symbol.for(`react.element`),h=Symbol.for(`react.transitional.element`),g=Symbol.for(`react.portal`),_=Symbol.for(`react.fragment`),v=Symbol.for(`react.strict_mode`),y=Symbol.for(`react.profiler`),b=Symbol.for(`react.consumer`),x=Symbol.for(`react.context`),ee=Symbol.for(`react.forward_ref`),te=Symbol.for(`react.suspense`),ne=Symbol.for(`react.suspense_list`),re=Symbol.for(`react.memo`),ie=Symbol.for(`react.lazy`),ae=Symbol.for(`react.activity`),oe=Symbol.for(`react.memo_cache_sentinel`),se=Symbol.iterator;function ce(e){return typeof e!=`object`||!e?null:(e=se&&e[se]||e[`@@iterator`],typeof e==`function`?e:null)}var le=Symbol.for(`react.client.reference`);function ue(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===le?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case _:return`Fragment`;case y:return`Profiler`;case v:return`StrictMode`;case te:return`Suspense`;case ne:return`SuspenseList`;case ae:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case g:return`Portal`;case x:return e.displayName||`Context`;case b:return(e._context.displayName||`Context`)+`.Consumer`;case ee:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||``,e=e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case re:return t=e.displayName||null,t===null?ue(e.type)||`Memo`:t;case ie:t=e._payload,e=e._init;try{return ue(e(t))}catch{}}return null}var de=Array.isArray,S=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,C=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,w={pending:!1,data:null,method:null,action:null},fe=[],pe=-1;function me(e){return{current:e}}function he(e){0>pe||(e.current=fe[pe],fe[pe]=null,pe--)}function T(e,t){pe++,fe[pe]=e.current,e.current=t}var ge=me(null),_e=me(null),ve=me(null),ye=me(null);function xe(e,t){switch(T(ve,t),T(_e,e),T(ge,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}he(ge),T(ge,e)}function Ce(){he(ge),he(_e),he(ve)}function we(e){e.memoizedState!==null&&T(ye,e);var t=ge.current,n=Hd(t,e.type);t!==n&&(T(_e,e),T(ge,n))}function E(e){_e.current===e&&(he(ge),he(_e)),ye.current===e&&(he(ye),Qf._currentValue=w)}var Te,Ee;function De(e){if(Te===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Te=t&&t[1]||``,Ee=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Te+e+Ee}var Oe=!1;function ke(e,t){if(!e||Oe)return``;Oe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Oe=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?De(n):``}function Ae(e,t){switch(e.tag){case 26:case 27:case 5:return De(e.type);case 16:return De(`Lazy`);case 13:return e.child!==t&&t!==null?De(`Suspense Fallback`):De(`Suspense`);case 19:return De(`SuspenseList`);case 0:case 15:return ke(e.type,!1);case 11:return ke(e.type.render,!1);case 1:return ke(e.type,!0);case 31:return De(`Activity`);default:return``}}function je(e){try{var t=``,n=null;do t+=Ae(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Me=Object.prototype.hasOwnProperty,Ne=t.unstable_scheduleCallback,D=t.unstable_cancelCallback,Pe=t.unstable_shouldYield,Fe=t.unstable_requestPaint,Ie=t.unstable_now,Le=t.unstable_getCurrentPriorityLevel,Re=t.unstable_ImmediatePriority,ze=t.unstable_UserBlockingPriority,Be=t.unstable_NormalPriority,Ve=t.unstable_LowPriority,He=t.unstable_IdlePriority,Ue=t.log,We=t.unstable_setDisableYieldValue,Ge=null,Ke=null;function qe(e){if(typeof Ue==`function`&&We(e),Ke&&typeof Ke.setStrictMode==`function`)try{Ke.setStrictMode(Ge,e)}catch{}}var Je=Math.clz32?Math.clz32:Ze,Ye=Math.log,Xe=Math.LN2;function Ze(e){return e>>>=0,e===0?32:31-(Ye(e)/Xe|0)|0}var Qe=256,$e=262144,et=4194304;function tt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function nt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=tt(n))):i=tt(o):i=tt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=tt(n))):i=tt(o)):i=tt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function rt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function it(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function at(){var e=et;return et<<=1,!(et&62914560)&&(et=4194304),e}function ot(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function st(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function O(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Je(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Je(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function lt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Je(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ut(e,t){var n=t&-t;return n=n&42?1:dt(n),(n&(e.suspendedLanes|t))===0?n:0}function dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ft(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function pt(){var e=C.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function mt(e,t){var n=C.p;try{return C.p=e,t()}finally{C.p=n}}var ht=Math.random().toString(36).slice(2),k=`__reactFiber$`+ht,A=`__reactProps$`+ht,gt=`__reactContainer$`+ht,_t=`__reactEvents$`+ht,vt=`__reactListeners$`+ht,yt=`__reactHandles$`+ht,bt=`__reactResources$`+ht,xt=`__reactMarker$`+ht;function St(e){delete e[k],delete e[A],delete e[_t],delete e[vt],delete e[yt]}function Ct(e){var t=e[k];if(t)return t;for(var n=e.parentNode;n;){if(t=n[gt]||n[k]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[k])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function wt(e){if(e=e[k]||e[gt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Tt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(a(33))}function Et(e){var t=e[bt];return t||(t=e[bt]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Dt(e){e[xt]=!0}var Ot=new Set,kt={};function At(e,t){jt(e,t),jt(e+`Capture`,t)}function jt(e,t){for(kt[e]=t,e=0;e<t.length;e++)Ot.add(t[e])}var Mt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Nt={},Pt={};function Ft(e){return Me.call(Pt,e)?!0:Me.call(Nt,e)?!1:Mt.test(e)?Pt[e]=!0:(Nt[e]=!0,!1)}function It(e,t,n){if(Ft(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}}function Lt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Rt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function zt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Bt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Vt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ht(e){if(!e._valueTracker){var t=Bt(e)?`checked`:`value`;e._valueTracker=Vt(e,t,``+e[t])}}function Ut(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Bt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}function Wt(e){if(e=e||(typeof document<`u`?document:void 0),e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Gt=/[\n"\\]/g;function Kt(e){return e.replace(Gt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function qt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+zt(t)):e.value!==``+zt(t)&&(e.value=``+zt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Yt(e,o,zt(n)):Yt(e,o,zt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+zt(s):e.removeAttribute(`name`)}function Jt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Ht(e);return}n=n==null?``:``+zt(n),t=t==null?n:``+zt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r=r??i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Ht(e)}function Yt(e,t,n){t===`number`&&Wt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Xt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+zt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Zt(e,t,n){t!=null&&(t=``+zt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+zt(n)}function Qt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(a(92));if(de(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}n??(n=``),t=n}n=zt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Ht(e)}function $t(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var en=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function tn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||en.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function nn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(a(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&tn(e,i,r)}else for(var o in t)t.hasOwnProperty(o)&&tn(e,o,t[o])}function rn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var an=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),on=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function sn(e){return on.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function cn(){}var ln=null;function un(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dn=null,fn=null;function pn(e){var t=wt(e);if(t&&(e=t.stateNode)){var n=e[A]||null;a:switch(e=t.stateNode,t.type){case`input`:if(qt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Kt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[A]||null;if(!i)throw Error(a(90));qt(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Ut(r)}break a;case`textarea`:Zt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Xt(e,!!n.multiple,t,!1)}}}var mn=!1;function hn(e,t,n){if(mn)return e(t,n);mn=!0;try{return e(t)}finally{if(mn=!1,(dn!==null||fn!==null)&&(bu(),dn&&(t=dn,e=fn,fn=dn=null,pn(t),e)))for(t=0;t<e.length;t++)pn(e[t])}}function gn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[A]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(a(231,t,typeof n));return n}var _n=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,vn=!1;if(_n)try{var yn={};Object.defineProperty(yn,"passive",{get:function(){vn=!0}}),window.addEventListener(`test`,yn,yn),window.removeEventListener(`test`,yn,yn)}catch{vn=!1}var bn=null,xn=null,Sn=null;function Cn(){if(Sn)return Sn;var e,t=xn,n=t.length,r,i=`value`in bn?bn.value:bn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Sn=i.slice(e,1<r?1-r:void 0)}function wn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Tn(){return!0}function En(){return!1}function Dn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Tn:En,this.isPropagationStopped=En,this}return p(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Tn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Tn)},persist:function(){},isPersistent:Tn}),t}var On={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kn=Dn(On),An=p({},On,{view:0,detail:0}),jn=Dn(An),Mn,Nn,Pn,j=p({},An,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Pn&&(Pn&&e.type===`mousemove`?(Mn=e.screenX-Pn.screenX,Nn=e.screenY-Pn.screenY):Nn=Mn=0,Pn=e),Mn)},movementY:function(e){return`movementY`in e?e.movementY:Nn}}),Fn=Dn(j),In=Dn(p({},j,{dataTransfer:0})),Ln=Dn(p({},An,{relatedTarget:0})),Rn=Dn(p({},On,{animationName:0,elapsedTime:0,pseudoElement:0})),zn=Dn(p({},On,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Bn=Dn(p({},On,{data:0})),Vn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Hn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Un={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Wn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Un[e])?!!t[e]:!1}function Gn(){return Wn}var Kn=Dn(p({},An,{key:function(e){if(e.key){var t=Vn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=wn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Hn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gn,charCode:function(e){return e.type===`keypress`?wn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?wn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),qn=Dn(p({},j,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Jn=Dn(p({},An,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gn})),Yn=Dn(p({},On,{propertyName:0,elapsedTime:0,pseudoElement:0})),Xn=Dn(p({},j,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Zn=Dn(p({},On,{newState:0,oldState:0})),Qn=[9,13,27,32],$n=_n&&`CompositionEvent`in window,er=null;_n&&`documentMode`in document&&(er=document.documentMode);var tr=_n&&`TextEvent`in window&&!er,nr=_n&&(!$n||er&&8<er&&11>=er),rr=` `,ir=!1;function ar(e,t){switch(e){case`keyup`:return Qn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function or(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var sr=!1;function M(e,t){switch(e){case`compositionend`:return or(t);case`keypress`:return t.which===32?(ir=!0,rr):null;case`textInput`:return e=t.data,e===rr&&ir?null:e;default:return null}}function cr(e,t){if(sr)return e===`compositionend`||!$n&&ar(e,t)?(e=Cn(),Sn=xn=bn=null,sr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return nr&&t.locale!==`ko`?null:t.data;default:return null}}var lr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ur(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!lr[e.type]:t===`textarea`}function dr(e,t,n,r){dn?fn?fn.push(r):fn=[r]:dn=r,t=Ed(t,`onChange`),0<t.length&&(n=new kn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var fr=null,pr=null;function mr(e){yd(e,0)}function hr(e){if(Ut(Tt(e)))return e}function gr(e,t){if(e===`change`)return t}var _r=!1;if(_n){var vr;if(_n){var yr=`oninput`in document;if(!yr){var br=document.createElement(`div`);br.setAttribute(`oninput`,`return;`),yr=typeof br.oninput==`function`}vr=yr}else vr=!1;_r=vr&&(!document.documentMode||9<document.documentMode)}function xr(){fr&&(fr.detachEvent(`onpropertychange`,Sr),pr=fr=null)}function Sr(e){if(e.propertyName===`value`&&hr(pr)){var t=[];dr(t,pr,e,un(e)),hn(mr,t)}}function Cr(e,t,n){e===`focusin`?(xr(),fr=t,pr=n,fr.attachEvent(`onpropertychange`,Sr)):e===`focusout`&&xr()}function wr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return hr(pr)}function Tr(e,t){if(e===`click`)return hr(t)}function Er(e,t){if(e===`input`||e===`change`)return hr(t)}function Dr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Or=typeof Object.is==`function`?Object.is:Dr;function kr(e,t){if(Or(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Me.call(t,i)||!Or(e[i],t[i]))return!1}return!0}function Ar(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function jr(e,t){var n=Ar(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Ar(n)}}function Mr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Mr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Nr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Wt(e.document)}return t}function Pr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Fr=_n&&`documentMode`in document&&11>=document.documentMode,Ir=null,Lr=null,Rr=null,zr=!1;function Br(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;zr||Ir==null||Ir!==Wt(r)||(r=Ir,`selectionStart`in r&&Pr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Rr&&kr(Rr,r)||(Rr=r,r=Ed(Lr,`onSelect`),0<r.length&&(t=new kn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Ir)))}function Vr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Hr={animationend:Vr(`Animation`,`AnimationEnd`),animationiteration:Vr(`Animation`,`AnimationIteration`),animationstart:Vr(`Animation`,`AnimationStart`),transitionrun:Vr(`Transition`,`TransitionRun`),transitionstart:Vr(`Transition`,`TransitionStart`),transitioncancel:Vr(`Transition`,`TransitionCancel`),transitionend:Vr(`Transition`,`TransitionEnd`)},Ur={},Wr={};_n&&(Wr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Hr.animationend.animation,delete Hr.animationiteration.animation,delete Hr.animationstart.animation),`TransitionEvent`in window||delete Hr.transitionend.transition);function Gr(e){if(Ur[e])return Ur[e];if(!Hr[e])return e;var t=Hr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Wr)return Ur[e]=t[n];return e}var Kr=Gr(`animationend`),qr=Gr(`animationiteration`),Jr=Gr(`animationstart`),Yr=Gr(`transitionrun`),Xr=Gr(`transitionstart`),Zr=Gr(`transitioncancel`),Qr=Gr(`transitionend`),$r=new Map,ei=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ei.push(`scrollEnd`);function ti(e,t){$r.set(e,t),At(t,[e])}var ni=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ri=[],ii=0,ai=0;function oi(){for(var e=ii,t=ai=ii=0;t<e;){var n=ri[t];ri[t++]=null;var r=ri[t];ri[t++]=null;var i=ri[t];ri[t++]=null;var a=ri[t];if(ri[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ui(n,i,a)}}function si(e,t,n,r){ri[ii++]=e,ri[ii++]=t,ri[ii++]=n,ri[ii++]=r,ai|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ci(e,t,n,r){return si(e,t,n,r),di(e)}function li(e,t){return si(e,null,null,t),di(e)}function ui(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Je(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function di(e){if(50<du)throw du=0,fu=null,Error(a(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var fi={};function pi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(e,t,n,r){return new pi(e,t,n,r)}function hi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function gi(e,t){var n=e.alternate;return n===null?(n=mi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function _i(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function vi(e,t,n,r,i,o){var s=0;if(r=e,typeof e==`function`)hi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,ge.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case ae:return e=mi(31,n,t,i),e.elementType=ae,e.lanes=o,e;case _:return yi(n.children,i,o,t);case v:s=8,i|=24;break;case y:return e=mi(12,n,t,i|2),e.elementType=y,e.lanes=o,e;case te:return e=mi(13,n,t,i),e.elementType=te,e.lanes=o,e;case ne:return e=mi(19,n,t,i),e.elementType=ne,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case x:s=10;break a;case b:s=9;break a;case ee:s=11;break a;case re:s=14;break a;case ie:s=16,r=null;break a}s=29,n=Error(a(130,e===null?`null`:typeof e,``)),r=null}return t=mi(s,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function yi(e,t,n,r){return e=mi(7,e,r,t),e.lanes=n,e}function bi(e,t,n){return e=mi(6,e,null,t),e.lanes=n,e}function xi(e){var t=mi(18,null,null,0);return t.stateNode=e,t}function Si(e,t,n){return t=mi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ci=new WeakMap;function N(e,t){if(typeof e==`object`&&e){var n=Ci.get(e);return n===void 0?(t={value:e,source:t,stack:je(t)},Ci.set(e,t),t):n}return{value:e,source:t,stack:je(t)}}var wi=[],Ti=0,Ei=null,Di=0,Oi=[],ki=0,Ai=null,ji=1,Mi=``;function Ni(e,t){wi[Ti++]=Di,wi[Ti++]=Ei,Ei=e,Di=t}function Pi(e,t,n){Oi[ki++]=ji,Oi[ki++]=Mi,Oi[ki++]=Ai,Ai=e;var r=ji;e=Mi;var i=32-Je(r)-1;r&=~(1<<i),n+=1;var a=32-Je(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ji=1<<32-Je(t)+i|n<<i|r,Mi=a+e}else ji=1<<a|n<<i|r,Mi=e}function Fi(e){e.return!==null&&(Ni(e,1),Pi(e,1,0))}function Ii(e){for(;e===Ei;)Ei=wi[--Ti],wi[Ti]=null,Di=wi[--Ti],wi[Ti]=null;for(;e===Ai;)Ai=Oi[--ki],Oi[ki]=null,Mi=Oi[--ki],Oi[ki]=null,ji=Oi[--ki],Oi[ki]=null}function Li(e,t){Oi[ki++]=ji,Oi[ki++]=Mi,Oi[ki++]=Ai,ji=t.id,Mi=t.overflow,Ai=e}var Ri=null,P=null,F=!1,zi=null,Bi=!1,Vi=Error(a(519));function Hi(e){throw Ji(N(Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Vi}function Ui(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[k]=e,t[A]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Jt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Qt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=cn),t=!0):t=!1,t||Hi(e,!0)}function Wi(e){for(Ri=e.return;Ri;)switch(Ri.tag){case 5:case 31:case 13:Bi=!1;return;case 27:case 3:Bi=!0;return;default:Ri=Ri.return}}function Gi(e){if(e!==Ri)return!1;if(!F)return Wi(e),F=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||Ud(e.type,e.memoizedProps)),n=!n),n&&P&&Hi(e),Wi(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(317));P=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(317));P=uf(e)}else t===27?(t=P,Zd(e.type)?(e=lf,lf=null,P=e):P=t):P=Ri?cf(e.stateNode.nextSibling):null;return!0}function Ki(){P=Ri=null,F=!1}function qi(){var e=zi;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),zi=null),e}function Ji(e){zi===null?zi=[e]:zi.push(e)}var Yi=me(null),Xi=null,Zi=null;function Qi(e,t,n){T(Yi,t._currentValue),t._currentValue=n}function $i(e){e._currentValue=Yi.current,he(Yi)}function ea(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ta(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var s=i.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),ea(o.return,n,e),r||(s=null);break a}o=c.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(a(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ea(s,n,e),s=null}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function na(e,t,n,r){e=null;for(var i=t,o=!1;i!==null;){if(!o){if(i.flags&524288)o=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(a(387));if(s=s.memoizedProps,s!==null){var c=i.type;Or(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===ye.current){if(s=i.alternate,s===null)throw Error(a(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}i=i.return}e!==null&&ta(t,e,n,r),t.flags|=262144}function I(e){for(e=e.firstContext;e!==null;){if(!Or(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ra(e){Xi=e,Zi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ia(e){return oa(Xi,e)}function aa(e,t){return Xi===null&&ra(e),oa(e,t)}function oa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Zi===null){if(e===null)throw Error(a(308));Zi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Zi=Zi.next=t;return n}var sa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ca=t.unstable_scheduleCallback,la=t.unstable_NormalPriority,ua={$$typeof:x,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function da(){return{controller:new sa,data:new Map,refCount:0}}function fa(e){e.refCount--,e.refCount===0&&ca(la,function(){e.controller.abort()})}var pa=null,ma=0,ha=0,ga=null;function _a(e,t){if(pa===null){var n=pa=[];ma=0,ha=dd(),ga={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ma++,t.then(va,va),t}function va(){if(--ma===0&&pa!==null){ga!==null&&(ga.status=`fulfilled`);var e=pa;pa=null,ha=0,ga=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ya(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ba=S.S;S.S=function(e,t){eu=Ie(),typeof t==`object`&&t&&typeof t.then==`function`&&_a(e,t),ba!==null&&ba(e,t)};var xa=me(null);function Sa(){var e=xa.current;return e===null?K.pooledCache:e}function Ca(e,t){t===null?T(xa,xa.current):T(xa,t.pool)}function wa(){var e=Sa();return e===null?null:{parent:ua._currentValue,pool:e}}var Ta=Error(a(460)),Ea=Error(a(474)),Da=Error(a(542)),Oa={then:function(){}};function ka(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Aa(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(cn,cn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Pa(e),e;default:if(typeof t.status==`string`)t.then(cn,cn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Pa(e),e}throw Ma=t,Ta}}function ja(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ma=e,Ta):e}}var Ma=null;function Na(){if(Ma===null)throw Error(a(459));var e=Ma;return Ma=null,e}function Pa(e){if(e===Ta||e===Da)throw Error(a(483))}var Fa=null,Ia=0;function La(e){var t=Ia;return Ia+=1,Fa===null&&(Fa=[]),Aa(Fa,e,t)}function Ra(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function za(e,t){throw t.$$typeof===m?Error(a(525)):(e=Object.prototype.toString.call(t),Error(a(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Ba(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=gi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=bi(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===_?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===ie&&ja(a)===t.type)?(t=i(t,n.props),Ra(t,n),t.return=e,t):(t=vi(n.type,n.key,n.props,null,e.mode,r),Ra(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Si(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=yi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=bi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case h:return n=vi(t.type,t.key,t.props,null,e.mode,n),Ra(n,t),n.return=e,n;case g:return t=Si(t,e.mode,n),t.return=e,t;case ie:return t=ja(t),f(e,t,n)}if(de(t)||ce(t))return t=yi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,La(t),n);if(t.$$typeof===x)return f(e,aa(e,t),n);za(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case h:return n.key===i?l(e,t,n,r):null;case g:return n.key===i?u(e,t,n,r):null;case ie:return n=ja(n),p(e,t,n,r)}if(de(n)||ce(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,La(n),r);if(n.$$typeof===x)return p(e,t,aa(e,n),r);za(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case h:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case g:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ie:return r=ja(r),m(e,t,n,r,i)}if(de(r)||ce(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,La(r),i);if(r.$$typeof===x)return m(e,t,n,aa(t,r),i);za(t,r)}return null}function v(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),F&&Ni(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return F&&Ni(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),F&&Ni(i,h),l}function y(i,s,c,l){if(c==null)throw Error(a(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),F&&Ni(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return F&&Ni(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),F&&Ni(i,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===_&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case h:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===_){if(r.tag===7){n(e,r.sibling),c=i(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ie&&ja(l)===r.type){n(e,r.sibling),c=i(r,o.props),Ra(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===_?(c=yi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=vi(o.type,o.key,o.props,null,e.mode,c),Ra(c,o),c.return=e,e=c)}return s(e);case g:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=i(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Si(o,e.mode,c),c.return=e,e=c}return s(e);case ie:return o=ja(o),b(e,r,o,c)}if(de(o))return v(e,r,o,c);if(ce(o)){if(l=ce(o),typeof l!=`function`)throw Error(a(150));return o=l.call(o),y(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,La(o),c);if(o.$$typeof===x)return b(e,r,aa(e,o),c);za(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,o),c.return=e,e=c):(n(e,r),c=bi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Ia=0;var i=b(e,t,n,r);return Fa=null,i}catch(t){if(t===Ta||t===Da)throw t;var a=mi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Va=Ba(!0),Ha=Ba(!1),Ua=!1;function Wa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ga(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ka(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function qa(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=di(e),ui(e,null,n),t}return si(e,r,t,n),di(e)}function Ja(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}function Ya(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Xa=!1;function Za(){if(Xa){var e=ga;if(e!==null)throw e}}function Qa(e,t,n,r){Xa=!1;var i=e.updateQueue;Ua=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,m=f!==s.lane;if(m?(J&f)===f:(r&f)===f){f!==0&&f===ha&&(Xa=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var h=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(h=g.payload,typeof h==`function`){d=h.call(_,d,f);break a}d=h;break a;case 3:h.flags=h.flags&-65537|128;case 0:if(h=g.payload,f=typeof h==`function`?h.call(_,d,f):h,f==null)break a;d=p({},d,f);break a;case 2:Ua=!0}}f=s.callback,f!==null&&(e.flags|=64,m&&(e.flags|=8192),m=i.callbacks,m===null?i.callbacks=[f]:m.push(f))}else m={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=m,c=d):u=u.next=m,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;m=s,s=m.next,m.next=null,i.lastBaseUpdate=m,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function $a(e,t){if(typeof e!=`function`)throw Error(a(191,e));e.call(t)}function eo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)$a(n[e],t)}var to=me(null),no=me(0);function ro(e,t){e=Wl,T(no,e),T(to,t),Wl=e|t.baseLanes}function io(){T(no,Wl),T(to,to.current)}function ao(){Wl=no.current,he(to),he(no)}var oo=me(null),so=null;function co(e){var t=e.alternate;T(L,L.current&1),T(oo,e),so===null&&(t===null||to.current!==null||t.memoizedState!==null)&&(so=e)}function lo(e){T(L,L.current),T(oo,e),so===null&&(so=e)}function uo(e){e.tag===22?(T(L,L.current),T(oo,e),so===null&&(so=e)):fo(e)}function fo(){T(L,L.current),T(oo,oo.current)}function po(e){he(oo),so===e&&(so=null),he(L)}var L=me(0);function mo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ho=0,R=null,z=null,B=null,go=!1,_o=!1,vo=!1,yo=0,bo=0,xo=null,So=0;function V(){throw Error(a(321))}function Co(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Or(e[n],t[n]))return!1;return!0}function wo(e,t,n,r,i,a){return ho=a,R=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,S.H=e===null||e.memoizedState===null?Bs:Vs,vo=!1,a=n(r,i),vo=!1,_o&&(a=Eo(t,n,r,i)),To(e),a}function To(e){S.H=zs;var t=z!==null&&z.next!==null;if(ho=0,B=z=R=null,go=!1,bo=0,xo=null,t)throw Error(a(300));e===null||ic||(e=e.dependencies,e!==null&&I(e)&&(ic=!0))}function Eo(e,t,n,r){R=e;var i=0;do{if(_o&&(xo=null),bo=0,_o=!1,25<=i)throw Error(a(301));if(i+=1,B=z=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}S.H=Hs,o=t(n,r)}while(_o);return o}function Do(){var e=S.H,t=e.useState()[0];return t=typeof t.then==`function`?No(t):t,e=e.useState()[0],(z===null?null:z.memoizedState)!==e&&(R.flags|=1024),t}function Oo(){var e=yo!==0;return yo=0,e}function ko(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Ao(e){if(go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}go=!1}ho=0,B=z=R=null,_o=!1,bo=yo=0,xo=null}function jo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return B===null?R.memoizedState=B=e:B=B.next=e,B}function H(){if(z===null){var e=R.alternate;e=e===null?null:e.memoizedState}else e=z.next;var t=B===null?R.memoizedState:B.next;if(t!==null)B=t,z=e;else{if(e===null)throw R.alternate===null?Error(a(467)):Error(a(310));z=e,e={memoizedState:z.memoizedState,baseState:z.baseState,baseQueue:z.baseQueue,queue:z.queue,next:null},B===null?R.memoizedState=B=e:B=B.next=e}return B}function Mo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function No(e){var t=bo;return bo+=1,xo===null&&(xo=[]),e=Aa(xo,e,t),t=R,(B===null?t.memoizedState:B.next)===null&&(t=t.alternate,S.H=t===null||t.memoizedState===null?Bs:Vs),e}function Po(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return No(e);if(e.$$typeof===x)return ia(e)}throw Error(a(438,String(e)))}function Fo(e){var t=null,n=R.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=R.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??(t={data:[],index:0}),n===null&&(n=Mo(),R.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=oe;return t.index++,n}function Io(e,t){return typeof t==`function`?t(e):t}function Lo(e){return Ro(H(),z,e)}function Ro(e,t,n){var r=e.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=n;var i=e.baseQueue,o=r.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}t.baseQueue=i=o,r.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(ho&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ha&&(d=!0);else if((ho&p)===p){u=u.next,p===ha&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,R.lanes|=p,Gl|=p;f=u.action,vo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,R.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Or(o,e.memoizedState)&&(ic=!0,d&&(n=ga,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function zo(e){var t=H(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=e(o,s.action),s=s.next;while(s!==i);Or(o,t.memoizedState)||(ic=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Bo(e,t,n){var r=R,i=H(),o=F;if(o){if(n===void 0)throw Error(a(407));n=n()}else n=t();var s=!Or((z||i).memoizedState,n);if(s&&(i.memoizedState=n,ic=!0),i=i.queue,ds(Uo.bind(null,r,i,e),[e]),i.getSnapshot!==t||s||B!==null&&B.memoizedState.tag&1){if(r.flags|=2048,os(9,{destroy:void 0},Ho.bind(null,r,i,n,t),null),K===null)throw Error(a(349));o||ho&127||Vo(r,t,n)}return n}function Vo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=R.updateQueue,t===null?(t=Mo(),R.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ho(e,t,n,r){t.value=n,t.getSnapshot=r,Wo(t)&&Go(e)}function Uo(e,t,n){return n(function(){Wo(t)&&Go(e)})}function Wo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Or(e,n)}catch{return!0}}function Go(e){var t=li(e,2);t!==null&&hu(t,e,2)}function Ko(e){var t=jo();if(typeof e==`function`){var n=e;if(e=n(),vo){qe(!0);try{n()}finally{qe(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:e},t}function qo(e,t,n,r){return e.baseState=n,Ro(e,z,typeof r==`function`?r:Io)}function Jo(e,t,n,r,i){if(Is(e))throw Error(a(485));if(e=t.action,e!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};S.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Yo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Yo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=S.T,o={};S.T=o;try{var s=n(i,r),c=S.S;c!==null&&c(o,s),Xo(e,t,s)}catch(n){Qo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),S.T=a}}else try{a=n(i,r),Xo(e,t,a)}catch(n){Qo(e,t,n)}}function Xo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Zo(e,t,n)},function(n){return Qo(e,t,n)}):Zo(e,t,n)}function Zo(e,t,n){t.status=`fulfilled`,t.value=n,$o(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Yo(e,n)))}function Qo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,$o(t),t=t.next;while(t!==r)}e.action=null}function $o(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function es(e,t){return t}function ts(e,t){if(F){var n=K.formState;if(n!==null){a:{var r=R;if(F){if(P){b:{for(var i=P,a=Bi;i.nodeType!==8;)if(!a||(i=cf(i.nextSibling),i===null)){i=null;break b}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){P=cf(i.nextSibling),r=i.data===`F!`;break a}}Hi(r)}r=!1}r&&(t=n[0])}}return n=jo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:t},n.queue=r,n=Ns.bind(null,R,r),r.dispatch=n,r=Ko(!1),a=Fs.bind(null,R,!1,r.queue),r=jo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Jo.bind(null,R,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ns(e){return rs(H(),z,e)}function rs(e,t,n){if(t=Ro(e,t,es)[0],e=Lo(Io)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=No(t)}catch(e){throw e===Ta?Da:e}else r=t;t=H();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(R.flags|=2048,os(9,{destroy:void 0},is.bind(null,i,n),null)),[r,a,e]}function is(e,t){e.action=t}function as(e){var t=H(),n=z;if(n!==null)return rs(t,n,e);H(),t=t.memoizedState,n=H();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function os(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=R.updateQueue,t===null&&(t=Mo(),R.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ss(){return H().memoizedState}function cs(e,t,n,r){var i=jo();R.flags|=e,i.memoizedState=os(1|t,{destroy:void 0},n,r===void 0?null:r)}function ls(e,t,n,r){var i=H();r=r===void 0?null:r;var a=i.memoizedState.inst;z!==null&&r!==null&&Co(r,z.memoizedState.deps)?i.memoizedState=os(t,a,n,r):(R.flags|=e,i.memoizedState=os(1|t,a,n,r))}function us(e,t){cs(8390656,8,e,t)}function ds(e,t){ls(2048,8,e,t)}function fs(e){R.flags|=4;var t=R.updateQueue;if(t===null)t=Mo(),R.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ps(e){var t=H().memoizedState;return fs({ref:t,nextImpl:e}),function(){if(G&2)throw Error(a(440));return t.impl.apply(void 0,arguments)}}function ms(e,t){return ls(4,2,e,t)}function hs(e,t){return ls(4,4,e,t)}function gs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function _s(e,t,n){n=n==null?null:n.concat([e]),ls(4,4,gs.bind(null,t,e),n)}function vs(){}function ys(e,t){var n=H();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Co(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function bs(e,t){var n=H();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Co(t,r[1]))return r[0];if(r=e(),vo){qe(!0);try{e()}finally{qe(!1)}}return n.memoizedState=[r,t],r}function xs(e,t,n){return n===void 0||ho&1073741824&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),R.lanes|=e,Gl|=e,n)}function Ss(e,t,n,r){return Or(n,t)?n:to.current===null?!(ho&42)||ho&1073741824&&!(J&261930)?(ic=!0,e.memoizedState=n):(e=mu(),R.lanes|=e,Gl|=e,t):(e=xs(e,n,r),Or(e,t)||(ic=!0),e)}function Cs(e,t,n,r,i){var a=C.p;C.p=a!==0&&8>a?a:8;var o=S.T,s={};S.T=s,Fs(e,!1,t,n);try{var c=i(),l=S.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ps(e,t,ya(c,r),pu(e)):Ps(e,t,r,pu(e))}catch(n){Ps(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{C.p=a,o!==null&&s.types!==null&&(o.types=s.types),S.T=o}}function ws(){}function Ts(e,t,n,r){if(e.tag!==5)throw Error(a(476));var i=Es(e).queue;Cs(e,i,t,w,n===null?ws:function(){return Ds(e),n(r)})}function Es(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:w,baseState:w,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:w},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ds(e){var t=Es(e);t.next===null&&(t=e.alternate.memoizedState),Ps(e,t.next.queue,{},pu())}function Os(){return ia(Qf)}function ks(){return H().memoizedState}function As(){return H().memoizedState}function js(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ka(n);var r=qa(t,e,n);r!==null&&(hu(r,t,n),Ja(r,t,n)),t={cache:da()},e.payload=t;return}t=t.return}}function Ms(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Is(e)?Ls(t,n):(n=ci(e,t,n,r),n!==null&&(hu(n,e,r),Rs(n,t,r)))}function Ns(e,t,n){Ps(e,t,n,pu())}function Ps(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Is(e))Ls(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Or(s,o))return si(e,t,i,0),K===null&&oi(),!1}catch{}if(n=ci(e,t,i,r),n!==null)return hu(n,e,r),Rs(n,t,r),!0}return!1}function Fs(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Is(e)){if(t)throw Error(a(479))}else t=ci(e,n,r,2),t!==null&&hu(t,e,2)}function Is(e){var t=e.alternate;return e===R||t!==null&&t===R}function Ls(e,t){_o=go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Rs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}var zs={readContext:ia,use:Po,useCallback:V,useContext:V,useEffect:V,useImperativeHandle:V,useLayoutEffect:V,useInsertionEffect:V,useMemo:V,useReducer:V,useRef:V,useState:V,useDebugValue:V,useDeferredValue:V,useTransition:V,useSyncExternalStore:V,useId:V,useHostTransitionStatus:V,useFormState:V,useActionState:V,useOptimistic:V,useMemoCache:V,useCacheRefresh:V};zs.useEffectEvent=V;var Bs={readContext:ia,use:Po,useCallback:function(e,t){return jo().memoizedState=[e,t===void 0?null:t],e},useContext:ia,useEffect:us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),cs(4194308,4,gs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return cs(4194308,4,e,t)},useInsertionEffect:function(e,t){cs(4,2,e,t)},useMemo:function(e,t){var n=jo();t=t===void 0?null:t;var r=e();if(vo){qe(!0);try{e()}finally{qe(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=jo();if(n!==void 0){var i=n(t);if(vo){qe(!0);try{n(t)}finally{qe(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ms.bind(null,R,e),[r.memoizedState,e]},useRef:function(e){var t=jo();return e={current:e},t.memoizedState=e},useState:function(e){e=Ko(e);var t=e.queue,n=Ns.bind(null,R,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:vs,useDeferredValue:function(e,t){return xs(jo(),e,t)},useTransition:function(){var e=Ko(!1);return e=Cs.bind(null,R,e.queue,!0,!1),jo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=R,i=jo();if(F){if(n===void 0)throw Error(a(407));n=n()}else{if(n=t(),K===null)throw Error(a(349));J&127||Vo(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,us(Uo.bind(null,r,o,e),[e]),r.flags|=2048,os(9,{destroy:void 0},Ho.bind(null,r,o,n,t),null),n},useId:function(){var e=jo(),t=K.identifierPrefix;if(F){var n=Mi,r=ji;n=(r&~(1<<32-Je(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=yo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=So++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Os,useFormState:ts,useActionState:ts,useOptimistic:function(e){var t=jo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Fs.bind(null,R,!0,n),n.dispatch=t,[e,t]},useMemoCache:Fo,useCacheRefresh:function(){return jo().memoizedState=js.bind(null,R)},useEffectEvent:function(e){var t=jo(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(a(440));return n.impl.apply(void 0,arguments)}}},Vs={readContext:ia,use:Po,useCallback:ys,useContext:ia,useEffect:ds,useImperativeHandle:_s,useInsertionEffect:ms,useLayoutEffect:hs,useMemo:bs,useReducer:Lo,useRef:ss,useState:function(){return Lo(Io)},useDebugValue:vs,useDeferredValue:function(e,t){return Ss(H(),z.memoizedState,e,t)},useTransition:function(){var e=Lo(Io)[0],t=H().memoizedState;return[typeof e==`boolean`?e:No(e),t]},useSyncExternalStore:Bo,useId:ks,useHostTransitionStatus:Os,useFormState:ns,useActionState:ns,useOptimistic:function(e,t){return qo(H(),z,e,t)},useMemoCache:Fo,useCacheRefresh:As};Vs.useEffectEvent=ps;var Hs={readContext:ia,use:Po,useCallback:ys,useContext:ia,useEffect:ds,useImperativeHandle:_s,useInsertionEffect:ms,useLayoutEffect:hs,useMemo:bs,useReducer:zo,useRef:ss,useState:function(){return zo(Io)},useDebugValue:vs,useDeferredValue:function(e,t){var n=H();return z===null?xs(n,e,t):Ss(n,z.memoizedState,e,t)},useTransition:function(){var e=zo(Io)[0],t=H().memoizedState;return[typeof e==`boolean`?e:No(e),t]},useSyncExternalStore:Bo,useId:ks,useHostTransitionStatus:Os,useFormState:as,useActionState:as,useOptimistic:function(e,t){var n=H();return z===null?(n.baseState=e,[e,n.queue.dispatch]):qo(n,z,e,t)},useMemoCache:Fo,useCacheRefresh:As};Hs.useEffectEvent=ps;function Us(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:p({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ws={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ka(r);i.payload=t,n!=null&&(i.callback=n),t=qa(e,i,r),t!==null&&(hu(t,e,r),Ja(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ka(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=qa(e,i,r),t!==null&&(hu(t,e,r),Ja(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ka(n);r.tag=2,t!=null&&(r.callback=t),t=qa(e,r,n),t!==null&&(hu(t,e,n),Ja(t,e,n))}};function Gs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!kr(n,r)||!kr(i,a):!0}function Ks(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ws.enqueueReplaceState(t,t.state,null)}function qs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=p({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Js(e){ni(e)}function Ys(e){console.error(e)}function Xs(e){ni(e)}function Zs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Qs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function $s(e,t,n){return n=Ka(n),n.tag=3,n.payload={element:null},n.callback=function(){Zs(e,t)},n}function ec(e){return e=Ka(e),e.tag=3,e}function tc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Qs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Qs(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function nc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&na(t,n,i,!0),n=oo.current,n!==null){switch(n.tag){case 31:case 13:return so===null?Du():n.alternate===null&&X===0&&(X=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===Oa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,i)),!1;case 22:return n.flags|=65536,r===Oa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,i)),!1}throw Error(a(435,n.tag))}return Gu(e,r,i),Du(),!1}if(F)return t=oo.current,t===null?(r!==Vi&&(t=Error(a(423),{cause:r}),Ji(N(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=N(r,n),i=$s(e.stateNode,r,i),Ya(e,i),X!==4&&(X=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==Vi&&(e=Error(a(422),{cause:r}),Ji(N(e,n)))),!1;var o=Error(a(520),{cause:r});if(o=N(o,n),Xl===null?Xl=[o]:Xl.push(o),X!==4&&(X=2),t===null)return!0;r=N(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=$s(n.stateNode,r,e),Ya(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=ec(i),tc(i,e,n,r),Ya(n,i),!1}n=n.return}while(n!==null);return!1}var rc=Error(a(461)),ic=!1;function ac(e,t,n,r){t.child=e===null?Ha(t,null,n,r):Va(t,e.child,n,r)}function oc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ra(t),r=wo(e,t,n,o,a,i),s=Oo(),e!==null&&!ic?(ko(e,t,i),Ac(e,t,i)):(F&&s&&Fi(t),t.flags|=1,ac(e,t,r,i),t.child)}function sc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!hi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,cc(e,t,a,r,i)):(e=vi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!jc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?kr:n,n(o,r)&&e.ref===t.ref)return Ac(e,t,i)}return t.flags|=1,e=gi(a,r),e.ref=t.ref,e.return=t,t.child=e}function cc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(kr(a,r)&&e.ref===t.ref){if(ic=!1,t.pendingProps=r=a,jc(e,i))e.flags&131072&&(ic=!0);else return t.lanes=e.lanes,Ac(e,t,i)}}return gc(e,t,n,r,i)}function lc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return dc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ca(t,a===null?null:a.cachePool),a===null?io():ro(t,a),uo(t);else return r=t.lanes=536870912,dc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ca(t,null),io(),fo(t)):(Ca(t,a.cachePool),ro(t,a),fo(t),t.memoizedState=null);return ac(e,t,i,n),t.child}function uc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function dc(e,t,n,r,i){var a=Sa();return a=a===null?null:{parent:ua._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ca(t,null),io(),uo(t),e!==null&&na(e,t,r,!0),t.childLanes=i,null}function fc(e,t){return t=Tc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function pc(e,t,n){return Va(t,e.child,null,n),e=fc(t,t.pendingProps),e.flags|=2,po(t),t.memoizedState=null,e}function mc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(F){if(r.mode===`hidden`)return e=fc(t,r),t.lanes=536870912,uc(null,e);if(lo(t),(e=P)?(e=rf(e,Bi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ai===null?null:{id:ji,overflow:Mi},retryLane:536870912,hydrationErrors:null},n=xi(e),n.return=t,t.child=n,Ri=t,P=null)):e=null,e===null)throw Hi(t);return t.lanes=536870912,null}return fc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(lo(t),i){if(t.flags&256)t.flags&=-257,t=pc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(a(558))}else if(ic||na(e,t,n,!1),i=(n&e.childLanes)!==0,ic||i){if(r=K,r!==null&&(s=ut(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,li(e,s),hu(r,e,s),rc;Du(),t=pc(e,t,n)}else e=o.treeContext,P=cf(s.nextSibling),Ri=t,F=!0,zi=null,Bi=!1,e!==null&&Li(t,e),t=fc(t,r),t.flags|=4096;return t}return e=gi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function hc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(a(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function gc(e,t,n,r,i){return ra(t),n=wo(e,t,n,r,void 0,i),r=Oo(),e!==null&&!ic?(ko(e,t,i),Ac(e,t,i)):(F&&r&&Fi(t),t.flags|=1,ac(e,t,n,i),t.child)}function _c(e,t,n,r,i,a){return ra(t),t.updateQueue=null,n=Eo(t,r,n,i),To(e),r=Oo(),e!==null&&!ic?(ko(e,t,a),Ac(e,t,a)):(F&&r&&Fi(t),t.flags|=1,ac(e,t,n,a),t.child)}function vc(e,t,n,r,i){if(ra(t),t.stateNode===null){var a=fi,o=n.contextType;typeof o==`object`&&o&&(a=ia(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ws,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Wa(t),o=n.contextType,a.context=typeof o==`object`&&o?ia(o):fi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Us(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Ws.enqueueReplaceState(a,a.state,null),Qa(t,r,a,i),Za(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=qs(n,s);a.props=c;var l=a.context,u=n.contextType;o=fi,typeof u==`object`&&u&&(o=ia(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Ks(t,a,r,o),Ua=!1;var f=t.memoizedState;a.state=f,Qa(t,r,a,i),Za(),l=t.memoizedState,s||f!==l||Ua?(typeof d==`function`&&(Us(t,n,d,r),l=t.memoizedState),(c=Ua||Gs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ga(e,t),o=t.memoizedProps,u=qs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=fi,typeof l==`object`&&l&&(c=ia(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Ks(t,a,r,c),Ua=!1,f=t.memoizedState,a.state=f,Qa(t,r,a,i),Za();var p=t.memoizedState;o!==d||f!==p||Ua||e!==null&&e.dependencies!==null&&I(e.dependencies)?(typeof s==`function`&&(Us(t,n,s,r),p=t.memoizedState),(u=Ua||Gs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&I(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,hc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Va(t,e.child,null,i),t.child=Va(t,null,n,i)):ac(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Ac(e,t,i),e}function yc(e,t,n,r){return Ki(),t.flags|=256,ac(e,t,n,r),t.child}var bc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xc(e){return{baseLanes:e,cachePool:wa()}}function Sc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function Cc(e,t,n){var r=t.pendingProps,i=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(L.current&2)),s&&(i=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(F){if(i?co(t):fo(t),(e=P)?(e=rf(e,Bi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ai===null?null:{id:ji,overflow:Mi},retryLane:536870912,hydrationErrors:null},n=xi(e),n.return=t,t.child=n,Ri=t,P=null)):e=null,e===null)throw Hi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,i?(fo(t),i=t.mode,c=Tc({mode:`hidden`,children:c},i),r=yi(r,i,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=xc(n),r.childLanes=Sc(e,s,n),t.memoizedState=bc,uc(null,r)):(co(t),wc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(co(t),t.flags&=-257,t=Ec(e,t,n)):t.memoizedState===null?(fo(t),c=r.fallback,i=t.mode,r=Tc({mode:`visible`,children:r.children},i),c=yi(c,i,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Va(t,e.child,null,n),r=t.child,r.memoizedState=xc(n),r.childLanes=Sc(e,s,n),t.memoizedState=bc,t=uc(null,r)):(fo(t),t.child=e.child,t.flags|=128,t=null);else if(co(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(a(419)),r.stack=``,r.digest=s,Ji({value:r,source:null,stack:null}),t=Ec(e,t,n)}else if(ic||na(e,t,n,!1),s=(n&e.childLanes)!==0,ic||s){if(s=K,s!==null&&(r=ut(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,li(e,r),hu(s,e,r),rc;af(c)||Du(),t=Ec(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,P=cf(c.nextSibling),Ri=t,F=!0,zi=null,Bi=!1,e!==null&&Li(t,e),t=wc(t,r.children),t.flags|=4096);return t}return i?(fo(t),c=r.fallback,i=t.mode,l=e.child,u=l.sibling,r=gi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=yi(c,i,n,null),c.flags|=2):c=gi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,uc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=xc(n):(i=c.cachePool,i===null?i=wa():(l=ua._currentValue,i=i.parent===l?i:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:i}),r.memoizedState=c,r.childLanes=Sc(e,s,n),t.memoizedState=bc,uc(e.child,r)):(co(t),n=e.child,e=n.sibling,n=gi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function wc(e,t){return t=Tc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Tc(e,t){return e=mi(22,e,null,t),e.lanes=0,e}function Ec(e,t,n){return Va(t,e.child,null,n),e=wc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Dc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ea(e.return,t,n)}function Oc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function kc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=L.current,s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,T(L,o),ac(e,t,r,n),r=F?Di:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Dc(e,n,t);else if(e.tag===19)Dc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&mo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Oc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&mo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Oc(t,!0,n,null,a,r);break;case`together`:Oc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Ac(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(na(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(a(153));if(t.child!==null){for(e=t.child,n=gi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=gi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function jc(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&I(e)))}function Mc(e,t,n){switch(t.tag){case 3:xe(t,t.stateNode.containerInfo),Qi(t,ua,e.memoizedState.cache),Ki();break;case 27:case 5:we(t);break;case 4:xe(t,t.stateNode.containerInfo);break;case 10:Qi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,lo(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(co(t),e=Ac(e,t,n),e===null?null:e.sibling):Cc(e,t,n):(co(t),t.flags|=128,null);co(t);break;case 19:var i=!!(e.flags&128);if(r=(n&t.childLanes)!==0,r||(na(e,t,n,!1),r=(n&t.childLanes)!==0),i){if(r)return kc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),T(L,L.current),r)break;return null;case 22:return t.lanes=0,lc(e,t,n,t.pendingProps);case 24:Qi(t,ua,e.memoizedState.cache)}return Ac(e,t,n)}function Nc(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)ic=!0;else{if(!jc(e,n)&&!(t.flags&128))return ic=!1,Mc(e,t,n);ic=!!(e.flags&131072)}}else ic=!1,F&&t.flags&1048576&&Pi(t,Di,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=ja(t.elementType),t.type=e,typeof e==`function`)hi(e)?(r=qs(e,r),t.tag=1,t=vc(null,t,e,r,n)):(t.tag=0,t=gc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===ee){t.tag=11,t=oc(null,t,e,r,n);break a}if(i===re){t.tag=14,t=sc(null,t,e,r,n);break a}}throw t=ue(e)||e,Error(a(306,t,``))}}return t;case 0:return gc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=qs(r,t.pendingProps),vc(e,t,r,i,n);case 3:a:{if(xe(t,t.stateNode.containerInfo),e===null)throw Error(a(387));r=t.pendingProps;var o=t.memoizedState;i=o.element,Ga(e,t),Qa(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Qi(t,ua,r),r!==o.cache&&ta(t,[ua],n,!0),Za(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=yc(e,t,r,n);break a}if(r!==i){i=N(Error(a(424)),t),Ji(i),t=yc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(P=cf(e.firstChild),Ri=t,F=!0,zi=null,Bi=!0,n=Ha(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ki(),r===i){t=Ac(e,t,n);break a}ac(e,t,r,n)}t=t.child}return t;case 26:return hc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:F||(n=t.type,e=t.pendingProps,r=Bd(ve.current).createElement(n),r[k]=t,r[A]=e,Pd(r,n,e),Dt(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return we(t),e===null&&F&&(r=t.stateNode=ff(t.type,t.pendingProps,ve.current),Ri=t,Bi=!0,i=P,Zd(t.type)?(lf=i,P=cf(r.firstChild)):P=i),ac(e,t,t.pendingProps.children,n),hc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&F&&((i=r=P)&&(r=tf(r,t.type,t.pendingProps,Bi),r===null?i=!1:(t.stateNode=r,Ri=t,P=cf(r.firstChild),Bi=!1,i=!0)),i||Hi(t)),we(t),i=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(i,o)?r=null:s!==null&&Ud(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=wo(e,t,Do,null,null,n),Qf._currentValue=i),hc(e,t),ac(e,t,r,n),t.child;case 6:return e===null&&F&&((e=n=P)&&(n=nf(n,t.pendingProps,Bi),n===null?e=!1:(t.stateNode=n,Ri=t,P=null,e=!0)),e||Hi(t)),null;case 13:return Cc(e,t,n);case 4:return xe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Va(t,null,r,n):ac(e,t,r,n),t.child;case 11:return oc(e,t,t.type,t.pendingProps,n);case 7:return ac(e,t,t.pendingProps,n),t.child;case 8:return ac(e,t,t.pendingProps.children,n),t.child;case 12:return ac(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Qi(t,t.type,r.value),ac(e,t,r.children,n),t.child;case 9:return i=t.type._context,r=t.pendingProps.children,ra(t),i=ia(i),r=r(i),t.flags|=1,ac(e,t,r,n),t.child;case 14:return sc(e,t,t.type,t.pendingProps,n);case 15:return cc(e,t,t.type,t.pendingProps,n);case 19:return kc(e,t,n);case 31:return mc(e,t,n);case 22:return lc(e,t,n,t.pendingProps);case 24:return ra(t),r=ia(ua),e===null?(i=Sa(),i===null&&(i=K,o=da(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:r,cache:i},Wa(t),Qi(t,ua,i)):((e.lanes&n)!==0&&(Ga(e,t),Qa(t,null,null,n),Za()),i=e.memoizedState,o=t.memoizedState,i.parent===r?(r=o.cache,Qi(t,ua,r),r!==i.cache&&ta(t,[ua],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Qi(t,ua,r))),ac(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(a(156,t.tag))}function Pc(e){e.flags|=4}function Fc(e,t,n,r,i){if((t=!!(e.mode&32))&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Ma=Oa,Ea}}else e.flags&=-16777217}function Ic(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t)){if(wu())e.flags|=8192;else throw Ma=Oa,Ea}}function Lc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:at(),e.lanes|=t,Yl|=t)}function Rc(e,t){if(!F)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function U(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function zc(e,t,n){var r=t.pendingProps;switch(Ii(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return U(t),null;case 1:return U(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),$i(ua),Ce(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Gi(t)?Pc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,qi())),U(t),null;case 26:var i=t.type,o=t.memoizedState;return e===null?(Pc(t),o===null?(U(t),Fc(t,i,null,r,n)):(U(t),Ic(t,o))):o?o===e.memoizedState?(U(t),t.flags&=-16777217):(Pc(t),U(t),Ic(t,o)):(e=e.memoizedProps,e!==r&&Pc(t),U(t),Fc(t,i,e,r,n)),null;case 27:if(E(t),n=ve.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return U(t),null}e=ge.current,Gi(t)?Ui(t,e):(e=ff(i,r,n),t.stateNode=e,Pc(t))}return U(t),null;case 5:if(E(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return U(t),null}if(o=ge.current,Gi(t))Ui(t,o);else{var s=Bd(ve.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}o[k]=t,o[A]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Pc(t)}}return U(t),Fc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(a(166));if(e=ve.current,Gi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=Ri,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[k]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Hi(t,!0)}else e=Bd(e).createTextNode(r),e[k]=t,t.stateNode=e}return U(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Gi(t),n!==null){if(e===null){if(!r)throw Error(a(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(557));e[k]=t}else Ki(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),e=!1}else n=qi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(po(t),t):(po(t),null);if(t.flags&128)throw Error(a(558))}return U(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Gi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(a(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(a(317));i[k]=t}else Ki(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),i=!1}else i=qi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(po(t),t):(po(t),null)}return po(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Lc(t,t.updateQueue),U(t),null);case 4:return Ce(),e===null&&Sd(t.stateNode.containerInfo),U(t),null;case 10:return $i(t.type),U(t),null;case 19:if(he(L),r=t.memoizedState,r===null)return U(t),null;if(i=!!(t.flags&128),o=r.rendering,o===null){if(i)Rc(r,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=mo(e),o!==null){for(t.flags|=128,Rc(r,!1),e=o.updateQueue,t.updateQueue=e,Lc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)_i(n,e),n=n.sibling;return T(L,L.current&1|2),F&&Ni(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ie()>tu&&(t.flags|=128,i=!0,Rc(r,!1),t.lanes=4194304)}}else{if(!i){if(e=mo(o),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Lc(t,e),Rc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!F)return U(t),null}else 2*Ie()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,i=!0,Rc(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(U(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ie(),e.sibling=null,n=L.current,T(L,i?n&1|2:n&1),F&&Ni(t,r.treeForkCount),e);case 22:case 23:return po(t),ao(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(U(t),t.subtreeFlags&6&&(t.flags|=8192)):U(t),n=t.updateQueue,n!==null&&Lc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&he(xa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),$i(ua),U(t),null;case 25:return null;case 30:return null}throw Error(a(156,t.tag))}function Bc(e,t){switch(Ii(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return $i(ua),Ce(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return E(t),null;case 31:if(t.memoizedState!==null){if(po(t),t.alternate===null)throw Error(a(340));Ki()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(po(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(a(340));Ki()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return he(L),null;case 4:return Ce(),null;case 10:return $i(t.type),null;case 22:case 23:return po(t),ao(),e!==null&&he(xa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return $i(ua),null;case 25:return null;default:return null}}function Vc(e,t){switch(Ii(t),t.tag){case 3:$i(ua),Ce();break;case 26:case 27:case 5:E(t);break;case 4:Ce();break;case 31:t.memoizedState!==null&&po(t);break;case 13:po(t);break;case 19:he(L);break;case 10:$i(t.type);break;case 22:case 23:po(t),ao(),e!==null&&he(xa);break;case 24:$i(ua)}}function Hc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Uc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Wc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{eo(t,n)}catch(t){Z(e,e.return,t)}}}function Gc(e,t,n){n.props=qs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Kc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function qc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Jc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Yc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[A]=t}catch(t){Z(e,e.return,t)}}function Xc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Zc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Xc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=cn));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Qc(e,t,n),e=e.sibling;e!==null;)Qc(e,t,n),e=e.sibling}function $c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for($c(e,t,n),e=e.sibling;e!==null;)$c(e,t,n),e=e.sibling}function el(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[k]=e,t[A]=n}catch(t){Z(e,e.return,t)}}var tl=!1,nl=!1,rl=!1,il=typeof WeakSet==`function`?WeakSet:Set,al=null;function ol(e,t){if(e=e.containerInfo,Rd=sp,e=Nr(e),Pr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||i!==0&&f.nodeType!==3||(c=s+i),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===i&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,al=t;al!==null;)if(t=al,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,al=e;else for(;al!==null;){switch(t=al,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)i=e[n],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,i=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=qs(n.type,i);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(a(163))}if(e=t.sibling,e!==null){e.return=t.return,al=e;break}al=t.return}}function sl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xl(e,n),r&4&&Hc(5,n);break;case 1:if(xl(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=qs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Wc(n),r&512&&Kc(n,n.return);break;case 3:if(xl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{eo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&el(n);case 26:case 5:xl(e,n),t===null&&r&4&&Jc(n),r&512&&Kc(n,n.return);break;case 12:xl(e,n);break;case 31:xl(e,n),r&4&&fl(e,n);break;case 13:xl(e,n),r&4&&pl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||tl,!r){t=t!==null&&t.memoizedState!==null||nl,i=tl;var a=nl;tl=r,(nl=t)&&!a?Cl(e,n,!!(n.subtreeFlags&8772)):xl(e,n),tl=i,nl=a}break;case 30:break;default:xl(e,n)}}function cl(e){var t=e.alternate;t!==null&&(e.alternate=null,cl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&St(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,ll=!1;function ul(e,t,n){for(n=n.child;n!==null;)dl(e,t,n),n=n.sibling}function dl(e,t,n){if(Ke&&typeof Ke.onCommitFiberUnmount==`function`)try{Ke.onCommitFiberUnmount(Ge,n)}catch{}switch(n.tag){case 26:nl||qc(n,t),ul(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:nl||qc(n,t);var r=W,i=ll;Zd(n.type)&&(W=n.stateNode,ll=!1),ul(e,t,n),pf(n.stateNode),W=r,ll=i;break;case 5:nl||qc(n,t);case 6:if(r=W,i=ll,W=null,ul(e,t,n),W=r,ll=i,W!==null){if(ll)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode)}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(ll?(e=W,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(W,n.stateNode));break;case 4:r=W,i=ll,W=n.stateNode.containerInfo,ll=!0,ul(e,t,n),W=r,ll=i;break;case 0:case 11:case 14:case 15:Uc(2,n,t),nl||Uc(4,n,t),ul(e,t,n);break;case 1:nl||(qc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Gc(n,t,r)),ul(e,t,n);break;case 21:ul(e,t,n);break;case 22:nl=(r=nl)||n.memoizedState!==null,ul(e,t,n),nl=r;break;default:ul(e,t,n)}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function ml(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new il),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new il),t;default:throw Error(a(435,e.tag))}}function hl(e,t){var n=ml(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function gl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){W=c.stateNode,ll=!1;break a}break;case 5:W=c.stateNode,ll=!1;break a;case 3:case 4:W=c.stateNode.containerInfo,ll=!0;break a}c=c.return}if(W===null)throw Error(a(160));dl(o,s,i),W=null,ll=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vl(t,e),t=t.sibling}var _l=null;function vl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gl(t,e),yl(e),r&4&&(Uc(3,e,e.return),Hc(3,e),Uc(5,e,e.return));break;case 1:gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),r&64&&tl&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var i=_l;if(gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null){if(r===null){if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,i=i.ownerDocument||i;b:switch(r){case`title`:o=i.getElementsByTagName(`title`)[0],(!o||o[xt]||o[k]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=i.createElement(r),i.head.insertBefore(o,i.querySelector(`head > title`))),Pd(o,r,n),o[k]=e,Dt(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,i).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=i.createElement(r),Pd(o,r,n),i.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,i).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=i.createElement(r),Pd(o,r,n),i.head.appendChild(o);break;default:throw Error(a(468,r))}o[k]=e,Dt(o),r=o}e.stateNode=r}else Hf(i,e.type,e.stateNode)}else e.stateNode=If(i,r,e.memoizedProps)}else o===r?r===null&&e.stateNode!==null&&Yc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(i,e.type,e.stateNode):If(i,r,e.memoizedProps))}break;case 27:gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),n!==null&&r&4&&Yc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),e.flags&32){i=e.stateNode;try{$t(i,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(i=e.memoizedProps,Yc(e,i,n===null?i:n.memoizedProps)),r&1024&&(rl=!0);break;case 6:if(gl(t,e),yl(e),r&4){if(e.stateNode===null)throw Error(a(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,i=_l,_l=gf(t.containerInfo),gl(t,e),_l=i,yl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}rl&&(rl=!1,bl(e));break;case 4:r=_l,_l=gf(e.stateNode.containerInfo),gl(t,e),yl(e),_l=r;break;case 12:gl(t,e),yl(e);break;case 31:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 13:gl(t,e),yl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Ie()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 22:i=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=tl,d=nl;if(tl=u||i,nl=d||l,gl(t,e),nl=d,tl=u,yl(e),r&8192)a:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(n===null||l||tl||nl||Sl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,i)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=i?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;i?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,hl(e,n))));break;case 19:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 30:break;case 21:break;default:gl(t,e),yl(e)}}function yl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Xc(r)){n=r;break}r=r.return}if(n==null)throw Error(a(160));switch(n.tag){case 27:var i=n.stateNode;$c(e,Zc(e),i);break;case 5:var o=n.stateNode;n.flags&32&&($t(o,``),n.flags&=-33),$c(e,Zc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Qc(e,Zc(e),s);break;default:throw Error(a(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)sl(e,t.alternate,t),t=t.sibling}function Sl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Uc(4,t,t.return),Sl(t);break;case 1:qc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Gc(t,t.return,n),Sl(t);break;case 27:pf(t.stateNode);case 26:case 5:qc(t,t.return),Sl(t);break;case 22:t.memoizedState===null&&Sl(t);break;case 30:Sl(t);break;default:Sl(t)}e=e.sibling}}function Cl(e,t,n){for(n=n&&!!(t.subtreeFlags&8772),t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Cl(i,a,n),Hc(4,a);break;case 1:if(Cl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)$a(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Wc(a),Kc(a,a.return);break;case 27:el(a);case 26:case 5:Cl(i,a,n),n&&r===null&&o&4&&Jc(a),Kc(a,a.return);break;case 12:Cl(i,a,n);break;case 31:Cl(i,a,n),n&&o&4&&fl(i,a);break;case 13:Cl(i,a,n),n&&o&4&&pl(i,a);break;case 22:a.memoizedState===null&&Cl(i,a,n),Kc(a,a.return);break;case 30:break;default:Cl(i,a,n)}t=t.sibling}}function wl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&fa(n))}function Tl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&fa(e))}function El(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dl(e,t,n,r),t=t.sibling}function Dl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:El(e,t,n,r),i&2048&&Hc(9,t);break;case 1:El(e,t,n,r);break;case 3:El(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&fa(e)));break;case 12:if(i&2048){El(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else El(e,t,n,r);break;case 31:El(e,t,n,r);break;case 13:El(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?El(e,t,n,r):(a._visibility|=2,Ol(e,t,n,r,!!(t.subtreeFlags&10256)||!1)):a._visibility&2?El(e,t,n,r):kl(e,t),i&2048&&wl(o,t);break;case 24:El(e,t,n,r),i&2048&&Tl(t.alternate,t);break;default:El(e,t,n,r)}}function Ol(e,t,n,r,i){for(i=i&&(!!(t.subtreeFlags&10256)||!1),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ol(a,o,s,c,i),Hc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ol(a,o,s,c,i)):u._visibility&2?Ol(a,o,s,c,i):kl(a,o),i&&l&2048&&wl(o.alternate,o);break;case 24:Ol(a,o,s,c,i),i&&l&2048&&Tl(o.alternate,o);break;default:Ol(a,o,s,c,i)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:kl(n,r),i&2048&&wl(r.alternate,r);break;case 24:kl(n,r),i&2048&&Tl(r.alternate,r);break;default:kl(n,r)}t=t.sibling}}var Al=8192;function jl(e,t,n){if(e.subtreeFlags&Al)for(e=e.child;e!==null;)Ml(e,t,n),e=e.sibling}function Ml(e,t,n){switch(e.tag){case 26:jl(e,t,n),e.flags&Al&&e.memoizedState!==null&&Gf(n,_l,e.memoizedState,e.memoizedProps);break;case 5:jl(e,t,n);break;case 3:case 4:var r=_l;_l=gf(e.stateNode.containerInfo),jl(e,t,n),_l=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Al,Al=16777216,jl(e,t,n),Al=r):jl(e,t,n));break;default:jl(e,t,n)}}function Nl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fl(e),e=e.sibling}function Fl(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&Uc(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Il(e)):Pl(e);break;default:Pl(e)}}function Il(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Uc(8,t,t.return),Il(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Il(t));break;default:Il(t)}e=e.sibling}}function Ll(e,t){for(;al!==null;){var n=al;switch(n.tag){case 0:case 11:case 15:Uc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:fa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,al=r;else a:for(n=e;al!==null;){r=al;var i=r.sibling,a=r.return;if(cl(r),r===n){al=null;break a}if(i!==null){i.return=a,al=i;break a}al=a}}}var Rl={getCacheForType:function(e){var t=ia(ua),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ia(ua).controller.signal}},zl=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,Bl=null,Vl=!1,Hl=!1,Ul=!1,Wl=0,X=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return G&2&&J!==0?J&-J:S.T===null?pt():dd()}function mu(){if(Jl===0){if(!(J&536870912)||F){var e=$e;$e<<=1,!($e&3932160)&&($e=262144),Jl=e}else Jl=536870912}return e=oo.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,J,Jl,!1)),st(e,n),G&2&&e===K||(e===K&&(!(G&2)&&(Kl|=n),X===4&&yu(e,J,Jl,!1)),rd(e))}function gu(e,t,n){if(G&6)throw Error(a(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||rt(e,t),i=r?Au(e,t):Ou(e,t,!0),o=r;do{if(i===0){Hl&&!r&&yu(e,t,0,!1);break}if(n=e.current.alternate,o&&!vu(n))i=Ou(e,t,!1),o=!1;else{if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;i=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Ul&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,i=4;break a}o=Zl,Zl=i,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}i=s}if(o=!1,i!==2)continue}}if(i===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=i,o){case 0:case 1:throw Error(a(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Vl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(a(329))}if((t&62914560)===t&&(i=$l+300-Ie(),10<i)){if(yu(r,t,Jl,!Vl),nt(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,`Throttled`,-0,0),i);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,null,-0,0)}break}}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:cn},Ml(t,a,d);var m=(a&62914560)===a?$l-Ie():(a&4194048)===a?eu-Ie():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Or(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Je(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ct(e,n,t)}function bu(){return G&6?!0:(id(0,!1),!1)}function xu(){if(q!==null){if(Y===0)var e=q.return;else e=q,Zi=Xi=null,Ao(e),Fa=null,Ia=0,e=q;for(;e!==null;)Vc(e.alternate,e),e=e.return;q=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),K=e,q=n=gi(e.current,null),J=t,Y=0,Bl=null,Vl=!1,Hl=rt(e,t),Ul=!1,Yl=Jl=ql=Kl=Gl=X=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Je(r),a=1<<i;t|=e[i],r&=~a}return Wl=t,oi(),n}function Cu(e,t){R=null,S.H=zs,t===Ta||t===Da?(t=Na(),Y=3):t===Ea?(t=Na(),Y=4):Y=t===rc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Bl=t,q===null&&(X=1,Zs(e,N(t,e.current)))}function wu(){var e=oo.current;return e===null?!0:(J&4194048)===J?so===null:(J&62914560)===J||J&536870912?e===so:!1}function Tu(){var e=S.H;return S.H=zs,e===null?zs:e}function Eu(){var e=S.A;return S.A=Rl,e}function Du(){X=4,Vl||(J&4194048)!==J&&oo.current!==null||(Hl=!0),!(Gl&134217727)&&!(Kl&134217727)||K===null||yu(K,J,Jl,!1)}function Ou(e,t,n){var r=G;G|=2;var i=Tu(),a=Eu();(K!==e||J!==t)&&(nu=null,Su(e,t)),t=!1;var o=X;a:do try{if(Y!==0&&q!==null){var s=q,c=Bl;switch(Y){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:oo.current===null&&(t=!0);var l=Y;if(Y=0,Bl=null,Pu(e,s,c,l),n&&Hl){o=0;break a}break;default:l=Y,Y=0,Bl=null,Pu(e,s,c,l)}}ku(),o=X;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Zi=Xi=null,G=r,S.H=i,S.A=a,q===null&&(K=null,J=0,oi()),o}function ku(){for(;q!==null;)Mu(q)}function Au(e,t){var n=G;G|=2;var r=Tu(),i=Eu();K!==e||J!==t?(nu=null,tu=Ie()+500,Su(e,t)):Hl=rt(e,t);a:do try{if(Y!==0&&q!==null){t=q;var o=Bl;b:switch(Y){case 1:Y=0,Bl=null,Pu(e,t,o,1);break;case 2:case 9:if(ka(o)){Y=0,Bl=null,Nu(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),rd(e)},o.then(t,t);break a;case 3:Y=7;break a;case 4:Y=5;break a;case 7:ka(o)?(Y=0,Bl=null,Nu(t)):(Y=0,Bl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Wf(s):c.stateNode.complete){Y=0,Bl=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,Fu(u))}break b}}Y=0,Bl=null,Pu(e,t,o,5);break;case 6:Y=0,Bl=null,Pu(e,t,o,6);break;case 8:xu(),X=6;break a;default:throw Error(a(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Zi=Xi=null,S.H=r,S.A=i,G=n,q===null?(K=null,J=0,oi(),X):0}function ju(){for(;q!==null&&!Pe();)Mu(q)}function Mu(e){var t=Nc(e.alternate,e,Wl);e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=_c(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=_c(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:Ao(t);default:Vc(n,t),t=q=_i(t,Wl),t=Nc(n,t,Wl)}e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Pu(e,t,n,r){Zi=Xi=null,Ao(t),Fa=null,Ia=0;var i=t.return;try{if(nc(e,i,t,n,J)){X=1,Zs(e,N(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;X=1,Zs(e,N(n,e.current)),q=null;return}t.flags&32768?(F||r===1?e=!0:Hl||J&536870912?e=!1:(Vl=e=!0,(r===2||r===9||r===3||r===6)&&(r=oo.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Vl);return}e=t.return;var n=zc(t.alternate,t,Wl);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);X===0&&(X=5)}function Iu(e,t){do{var n=Bc(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);X=6,q=null}function Lu(e,t,n,r,i,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(G&6)throw Error(a(327));if(t!==null){if(t===e.current)throw Error(a(177));if(o=t.lanes|t.childLanes,o|=ai,O(e,n,o,s,c,l),e===K&&(q=K=null,J=0),ou=t,au=e,su=n,cu=o,lu=i,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Be,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=S.T,S.T=null,i=C.p,C.p=2,s=G,G|=4;try{ol(e,t,n)}finally{G=s,C.p=i,S.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=!!(t.flags&13878);if(t.subtreeFlags&13878||n){n=S.T,S.T=null;var r=C.p;C.p=2;var i=G;G|=4;try{vl(t,e);var a=zd,o=Nr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Mr(s.ownerDocument.documentElement,s)){if(c!==null&&Pr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=jr(s,h),v=jr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{G=i,C.p=r,S.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=S.T,S.T=null;var r=C.p;C.p=2;var i=G;G|=4;try{sl(e,t.alternate,t)}finally{G=i,C.p=r,S.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Fe();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),ft(n),t=t.stateNode,Ke&&typeof Ke.onCommitFiberRoot==`function`)try{Ke.onCommitFiberRoot(Ge,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=S.T,i=C.p,C.p=2,S.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{S.T=t,C.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,fa(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=ft(su),r=S.T,i=C.p;try{C.p=32>n?32:n,S.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,G&6)throw Error(a(331));var c=G;if(G|=4,Fl(o.current),Dl(o,o.current,s,n),G=c,id(0,!1),Ke&&typeof Ke.onPostCommitFiberRoot==`function`)try{Ke.onPostCommitFiberRoot(Ge,o)}catch{}return!0}finally{C.p=i,S.T=r,Vu(e,t)}}function Wu(e,t,n){t=N(n,t),t=$s(e.stateNode,t,2),e=qa(e,t,2),e!==null&&(st(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=N(n,e),n=ec(2),r=qa(t,n,2),r!==null&&(tc(n,r,t,e),st(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ul=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(X===4||X===3&&(J&62914560)===J&&300>Ie()-$l?!(G&2)&&Su(e,0):ql|=n,Yl===J&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=at()),e=li(e,t),e!==null&&(st(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(a(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return Ne(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Je(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=J,a=nt(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||rt(r,a)||(n=!0,ld(r,a))}r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Ie(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Je(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=it(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=nt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&D(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||rt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&D(r),ft(n)){case 2:case 8:n=ze;break;case 32:n=Be;break;case 268435456:n=He;break;default:n=Be}return r=cd.bind(null,e),n=Ne(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&D(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=J;return r=nt(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Ie()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){G&6?Ne(Re,ad):od()})}function dd(){if(nd===0){var e=ha;e===0&&(e=Qe,Qe<<=1,!(Qe&261888)&&(Qe=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:sn(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[A]||null).action),o=r.submitter;o&&(t=(t=o[A]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new kn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Ts(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Ts(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<ei.length;hd++){var gd=ei[hd];ti(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}ti(Kr,`onAnimationEnd`),ti(qr,`onAnimationIteration`),ti(Jr,`onAnimationStart`),ti(`dblclick`,`onDoubleClick`),ti(`focusin`,`onFocus`),ti(`focusout`,`onBlur`),ti(Yr,`onTransitionRun`),ti(Xr,`onTransitionStart`),ti(Zr,`onTransitionCancel`),ti(Qr,`onTransitionEnd`),jt(`onMouseEnter`,[`mouseout`,`mouseover`]),jt(`onMouseLeave`,[`mouseout`,`mouseover`]),jt(`onPointerEnter`,[`pointerout`,`pointerover`]),jt(`onPointerLeave`,[`pointerout`,`pointerover`]),At(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),At(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),At(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),At(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),At(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),At(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ni(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ni(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[_t];n===void 0&&(n=t[_t]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,Ot.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!vn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var c=r.stateNode.containerInfo;if(c===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;c!==null;){if(o=Ct(c),o===null)return;if(l=o.tag,l===5||l===6||l===26||l===27){r=a=o;continue a}c=c.parentNode}}r=r.return}hn(function(){var r=a,i=un(n),o=[];a:{var c=$r.get(e);if(c!==void 0){var l=kn,u=e;switch(e){case`keypress`:if(wn(n)===0)break a;case`keydown`:case`keyup`:l=Kn;break;case`focusin`:u=`focus`,l=Ln;break;case`focusout`:u=`blur`,l=Ln;break;case`beforeblur`:case`afterblur`:l=Ln;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Fn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=In;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Jn;break;case Kr:case qr:case Jr:l=Rn;break;case Qr:l=Yn;break;case`scroll`:case`scrollend`:l=jn;break;case`wheel`:l=Xn;break;case`copy`:case`cut`:case`paste`:l=zn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=qn;break;case`toggle`:case`beforetoggle`:l=Zn}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=gn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),o.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==ln&&(u=n.relatedTarget||n.fromElement)&&(Ct(u)||u[gt]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?Ct(u):null,u!==null&&(f=s(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Fn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=qn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:Tt(l),h=u==null?c:Tt(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,Ct(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(o,c,l,d,!1),u!==null&&f!==null&&Od(o,f,u,d,!0)}}a:{if(c=r?Tt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=gr;else if(ur(c)){if(_r)v=Er;else{v=wr;var y=Cr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&rn(r.elementType)&&(v=gr):v=Tr;if(v&&(v=v(e,r))){dr(o,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Yt(c,`number`,c.value)}switch(y=r?Tt(r):window,e){case`focusin`:(ur(y)||y.contentEditable===`true`)&&(Ir=y,Lr=r,Rr=null);break;case`focusout`:Rr=Lr=Ir=null;break;case`mousedown`:zr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:zr=!1,Br(o,n,i);break;case`selectionchange`:if(Fr)break;case`keydown`:case`keyup`:Br(o,n,i)}var b;if($n)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else sr?ar(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(nr&&n.locale!==`ko`&&(sr||x!==`onCompositionStart`?x===`onCompositionEnd`&&sr&&(b=Cn()):(bn=i,xn=`value`in bn?bn.value:bn.textContent,sr=!0)),y=Ed(r,x),0<y.length&&(x=new Bn(x,e,null,n,i),o.push({event:x,listeners:y}),b?x.data=b:(b=or(n),b!==null&&(x.data=b)))),(b=tr?M(e,n):cr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Bn(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:y,listeners:x}),y.data=b)),md(o,e,r,n,i)}yd(o,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=gn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=gn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=gn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=gn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,i,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||$t(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&$t(e,``+r);break;case`className`:Lt(e,`class`,r);break;case`tabIndex`:Lt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Lt(e,n,r);break;case`style`:nn(e,r,o);break;case`data`:if(t!==`object`){Lt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=sn(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=sn(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=cn);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(a(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=sn(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),It(e,`popover`,r);break;case`xlinkActuate`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Rt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Rt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Rt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:It(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=an.get(n)||n,It(e,n,r))}}function Nd(e,t,n,r,i,o){switch(n){case`style`:nn(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(a(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?$t(e,r):(typeof r==`number`||typeof r==`bigint`)&&$t(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=cn);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!kt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),t=n.slice(2,i?n.length-7:void 0),o=e[A]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,i),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,i);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):It(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,o,s,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(a(137,t));break;default:$(e,t,r,d,n,null)}}Jt(e,o,c,l,u,s,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Xt(e,!!r,n,!0):Xt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(a(91));break;default:$(e,t,s,c,n,null)}Qt(e,r,i,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,u,r,n,null)}return;default:if(rn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:i=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(a(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}qt(e,s,c,l,u,d,o,i);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(i in r)if(o=r[i],l=n[i],r.hasOwnProperty(i)&&(o!=null||l!=null))switch(i){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,i,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Xt(e,!!n,n?[]:``,!1):Xt(e,!!n,t,!0)):Xt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,i)}for(s in r)if(i=r[s],o=n[s],r.hasOwnProperty(s)&&(i!=null||o!=null))switch(s){case`value`:p=i;break;case`defaultValue`:m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(a(91));break;default:i!==o&&$(e,t,s,i,r,o)}Zt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(a(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(rn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e!==Wd&&(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[xt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body)}n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),St(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[xt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(a(452));return e;case`head`:if(e=t.head,!e)throw Error(a(453));return e;case`body`:if(e=t.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);St(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=C.d;C.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=wt(e);t!==null&&t.tag===5&&t.type===`form`?Ds(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Kt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),Dt(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Kt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Kt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Kt(n.imageSizes)+`"]`)):i+=`[href="`+Kt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=p({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),Dt(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Kt(r)+`"][href="`+Kt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=p({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),Dt(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=Et(r).hoistableStyles,a=Af(e);t=t||`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=p({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);Dt(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=Et(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=p({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Dt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=Et(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=p({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Dt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var i=(i=ve.current)?gf(i):null;if(!i)throw Error(a(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=Et(i).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=Et(i).hoistableStyles,s=o.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=i.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(i,e,n,s.state))),t&&r===null)throw Error(a(528,``));return s}if(t&&r!==null)throw Error(a(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=Et(i).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Af(e){return`href="`+Kt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return p({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),Dt(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Kt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Kt(n.href)+`"]`);if(r)return t.instance=r,Dt(r),r;var i=p({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Dt(r),Pd(r,`style`,i),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Af(n.href);var o=e.querySelector(jf(i));if(o)return t.state.loading|=4,t.instance=o,Dt(o),o;r=Mf(n),(i=mf.get(i))&&Rf(r,i),o=(e.ownerDocument||e).createElement(`link`),Dt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(i=e.querySelector(Ff(o)))?(t.instance=i,Dt(i),i):(r=n,(i=mf.get(o))&&(r=p({},n),zf(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),Dt(i),Pd(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(a(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??(e.crossOrigin=t.crossOrigin),e.referrerPolicy??(e.referrerPolicy=t.referrerPolicy),e.title??(e.title=t.title)}function zf(e,t){e.crossOrigin??(e.crossOrigin=t.crossOrigin),e.referrerPolicy??(e.referrerPolicy=t.referrerPolicy),e.integrity??(e.integrity=t.integrity)}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[xt]||a[k]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Dt(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),Dt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:x,Provider:null,Consumer:null,_currentValue:w,_currentValue2:w,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ot(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ot(0),this.hiddenUpdates=ot(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=mi(3,null,null,t),e.current=a,a.stateNode=e,t=da(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Wa(a),e}function tp(e){return e?(e=fi,e):fi}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ka(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=qa(e,r,t),n!==null&&(hu(n,e,t),Ja(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=li(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=dt(t);var n=li(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=S.T;S.T=null;var a=C.p;try{C.p=2,up(e,t,n,r)}finally{C.p=a,S.T=i}}function lp(e,t,n,r){var i=S.T;S.T=null;var a=C.p;try{C.p=8,up(e,t,n,r)}finally{C.p=a,S.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=wt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=tt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Je(o);s.entanglements[1]|=c,o&=~c}rd(a),!(G&6)&&(tu=Ie()+500,id(0,!1))}}break;case 31:case 13:s=li(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=un(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=Ct(e),e!==null){var t=s(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=c(t),e!==null)return e;e=null}else if(n===31){if(e=l(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Le()){case Re:return 2;case ze:return 8;case Be:case Ve:return 32;case He:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=wt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=Ct(e.target);if(t!==null){var n=s(t);if(n!==null){if(t=n.tag,t===13){if(t=c(n),t!==null){e.blockedOn=t,mt(e.priority,function(){op(n)});return}}else if(t===31){if(t=l(n),t!==null){e.blockedOn=t,mt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ln=r,n.target.dispatchEvent(r),ln=null}else return t=wt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=wt(n);a!==null&&(e.splice(t,3),t-=3,Ts(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[A]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[A]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(a(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[gt]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=pt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.8`)throw Error(a(527,Lp,`19.2.8`));C.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(a(188)):(e=Object.keys(e).join(`,`),Error(a(268,e)));return e=d(t),e=e===null?null:f(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.8`,rendererPackageName:`react-dom`,currentDispatcherRef:S,reconcilerVersion:`19.2.8`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ge=zp.inject(Rp),Ke=zp}catch{}}e.createRoot=function(e,t){if(!o(e))throw Error(a(299));var n=!1,r=``,i=Js,s=Ys,c=Xs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,i,s,c,Pp),e[gt]=t.current,Sd(e),new Fp(t)}})),we=n(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=Ce()})),E=e(r(),1),Te=we(),Ee=t({invoke:()=>Oe});function De(e,t=!1){return window.__TAURI_INTERNALS__.transformCallback(e,t)}async function Oe(e,t={},n){return window.__TAURI_INTERNALS__.invoke(e,t,n)}var ke=t({listen:()=>Me}),Ae;(function(e){e.WINDOW_RESIZED=`tauri://resize`,e.WINDOW_MOVED=`tauri://move`,e.WINDOW_CLOSE_REQUESTED=`tauri://close-requested`,e.WINDOW_DESTROYED=`tauri://destroyed`,e.WINDOW_FOCUS=`tauri://focus`,e.WINDOW_BLUR=`tauri://blur`,e.WINDOW_SCALE_FACTOR_CHANGED=`tauri://scale-change`,e.WINDOW_THEME_CHANGED=`tauri://theme-changed`,e.WINDOW_CREATED=`tauri://window-created`,e.WINDOW_SUSPENDED=`tauri://suspended`,e.WINDOW_RESUMED=`tauri://resumed`,e.WEBVIEW_CREATED=`tauri://webview-created`,e.DRAG_ENTER=`tauri://drag-enter`,e.DRAG_OVER=`tauri://drag-over`,e.DRAG_DROP=`tauri://drag-drop`,e.DRAG_LEAVE=`tauri://drag-leave`})(Ae||(Ae={}));async function je(e,t){window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(e,t),await Oe(`plugin:event|unlisten`,{event:e,eventId:t})}async function Me(e,t,n){return Oe(`plugin:event|listen`,{event:e,target:typeof n?.target==`string`?{kind:`AnyLabel`,label:n.target}:n?.target??{kind:`Any`},handler:De(t)}).then(t=>async()=>je(e,t))}async function Ne(e,t){return Oe(`bridge_call`,{channel:e,args:t??null})}async function D(e,t){try{return{ok:!0,data:await Ne(e,t)}}catch(e){return{ok:!1,error:typeof e==`string`?e:e instanceof Error?e.message:String(e)}}}async function Pe(e,t,n){try{return await Ne(e,n)}catch{return t}}function Fe(e,t){Ne(e,t).catch(()=>{})}function Ie(e,t){let n,r=!1;return Me(e,e=>t(e.payload)).then(e=>{r?e():n=e}),()=>{r=!0,n?.()}}var Le={open:e=>D(`remoteAccess:open`,{base:e})},Re={writeText:e=>D(`clipboard:write-text`,{text:e})},ze={minimize:()=>Fe(`window:minimize`),toggleMaximize:()=>Fe(`window:toggle-maximize`),close:()=>Fe(`window:close`),isMaximized:()=>Pe(`window:is-maximized`,!1),onMaximized:e=>Ie(`window:maximized`,e)},Be={connected:!1,managed:!1,tunnelOpen:!1,directoryFound:!0,error:`Not ported yet`,serverDir:``},Ve={status:()=>Pe(`server:status`,Be),start:()=>Pe(`server:start`,Be),stop:()=>Pe(`server:stop`,Be),restart:()=>Pe(`server:restart`,Be),openAdmin:()=>Pe(`server:open-admin`,void 0),openWebsite:()=>Pe(`server:open-website`,void 0),setTunnel:e=>Pe(`server:set-tunnel`,Be,{on:e}),address:window.__KIRAYU_SERVER__??{url:``,cloudflare:``},setAddress:e=>D(`server:set-url`,{url:e})},He={getConfig:()=>D(`zeusx:getConfig`),getStatus:()=>D(`zeusx:getStatus`),saveConfig:e=>D(`zeusx:saveConfig`,{config:e}),start:()=>D(`zeusx:start`),stop:()=>D(`zeusx:stop`),resetOffer:e=>D(`zeusx:resetOffer`,{slot:e}),fetchGames:e=>D(`zeusx:fetchGames`,{categoryId:e}),launchChrome:()=>D(`zeusx:launchChrome`),getInfo:()=>D(`zeusx:getInfo`),chooseImages:()=>Pe(`zeusx:chooseImages`,[]),saveImage:(e,t,n)=>D(`zeusx:saveImage`,{url:e,base64:t,ext:n}),onEvent:e=>Ie(`zeusx:event`,e)},Ue={launch:(e,t,n)=>D(`roblox:launch-account`,{cookie:e,placeId:t,jobId:n})},We={state:()=>D(`relaunch:state`),onFailed:e=>Ie(`relaunch:failed`,e),configs:()=>D(`relaunch:configs`),saveConfig:e=>D(`relaunch:saveConfig`,{config:e}),deleteConfig:e=>D(`relaunch:deleteConfig`,{id:e}),cloneConfig:e=>D(`relaunch:cloneConfig`,{id:e}),setAccountConfig:(e,t)=>D(`relaunch:setAccountConfig`,{userIds:e,configId:t}),setDefaultConfig:e=>D(`relaunch:setDefaultConfig`,{id:e}),writeAutoexec:()=>D(`relaunch:writeAutoexec`),placeInfo:e=>D(`relaunch:placeInfo`,{placeId:e}),startQueue:()=>D(`relaunch:startQueue`),stopQueue:()=>D(`relaunch:stopQueue`),setRemoteOnline:e=>D(`relaunch:setRemoteOnline`,{usernames:e}),previews:()=>D(`relaunch:previews`),screen:()=>D(`relaunch:screen`),add:e=>D(`relaunch:add`,{userIds:e}),remove:e=>D(`relaunch:remove`,{userIds:e}),setAccount:(e,t)=>D(`relaunch:setAccount`,{userId:e,patch:t}),setSettings:e=>D(`relaunch:setSettings`,{patch:e}),relaunch:e=>D(`relaunch:relaunch`,{userId:e}),pickAutoexecDir:()=>D(`relaunch:pickAutoexecDir`),close:e=>D(`relaunch:close`,{userId:e}),script:()=>D(`relaunch:script`),setPaused:(e,t)=>D(`relaunch:setPaused`,{username:e,paused:t}),panic:()=>D(`relaunch:panic`),alertsStatus:()=>D(`relaunch:alertsStatus`),alertsSet:e=>D(`relaunch:alertsSet`,{url:e}),alertsTest:()=>D(`relaunch:alertsTest`),setPanicHotkey:e=>D(`relaunch:setPanicHotkey`,{accelerator:e})},Ge={list:()=>D(`altAccounts:list`),import:(e,t,n)=>D(`altAccounts:import`,{mode:e,lines:t,lztEmail:n}),manualLogin:()=>D(`altAccounts:manualLogin`),resetPassword:(e,t)=>D(`altAccounts:resetPassword`,{userIds:e,opts:t}),importLegacy:()=>D(`altAccounts:importLegacy`),remove:e=>D(`altAccounts:remove`,{userIds:e}),setField:(e,t,n)=>D(`altAccounts:setField`,{userIds:e,field:t,value:n}),tags:()=>D(`altAccounts:tags`),scanLzt:()=>D(`altAccounts:scanLzt`),openLztOrder:e=>D(`altAccounts:openLztOrder`,{itemId:e}),onLztProgress:e=>Ie(`altAccounts:lztProgress`,e),saveTag:(e,t)=>D(`altAccounts:saveTag`,{name:e,color:t}),deleteTag:e=>D(`altAccounts:deleteTag`,{name:e}),setTags:(e,t,n)=>D(`altAccounts:setTags`,{userIds:e,add:t,remove:n}),copy:(e,t)=>D(`altAccounts:copy`,{userIds:e,kind:t}),launch:(e,t,n)=>D(`altAccounts:launch`,{userId:e,placeId:t,jobId:n}),openBrowser:e=>D(`altAccounts:openBrowser`,{userId:e}),captchaCheck:e=>D(`altAccounts:captchaCheck`,{userId:e}),wealthCheck:e=>D(`altAccounts:wealthCheck`,{userId:e})},Ke={state:()=>D(`solveQueue:state`),launchWithProxy:e=>D(`solveQueue:launchWithProxy`,{userId:e}),stopProxyTest:()=>D(`solveQueue:stopProxyTest`),helperCommand:(e,t)=>D(`solveQueue:helperCommand`,{slot:e,command:t}),add:e=>D(`solveQueue:add`,{userIds:e}),remove:e=>D(`solveQueue:remove`,{userIds:e}),start:()=>D(`solveQueue:start`),stop:()=>D(`solveQueue:stop`),startHelper:()=>D(`solveQueue:startHelper`),stopHelper:()=>D(`solveQueue:stopHelper`)},qe={settings:()=>D(`captcha:settings`),saveOpenRouterKey:e=>D(`captcha:saveOpenRouterKey`,{key:e}),saveOpenRouterModel:e=>D(`captcha:saveOpenRouterModel`,{model:e}),saveOpenRouterReviewerModel:e=>D(`captcha:saveOpenRouterReviewerModel`,{model:e}),saveOpenRouterEffort:e=>D(`captcha:saveOpenRouterEffort`,{effort:e}),credits:()=>D(`captcha:credits`),saveWinCaptchaKey:e=>D(`captcha:saveWinCaptchaKey`,{key:e}),winCaptchaBalance:()=>D(`captcha:winCaptchaBalance`),saveZeroSolverKey:e=>D(`captcha:saveZeroSolverKey`,{key:e}),zeroSolverBalance:()=>D(`captcha:zeroSolverBalance`),setV1Solver:e=>D(`captcha:setV1Solver`,{value:e}),setV1Skip:e=>D(`captcha:setV1Skip`,{value:e}),setSolveSlots:e=>D(`captcha:setSolveSlots`,{value:e}),setLaunchDelaySec:e=>D(`captcha:setLaunchDelaySec`,{value:e}),setV2Solver:e=>D(`captcha:setV2Solver`,{value:e}),saveProxy:e=>D(`captcha:saveProxy`,{text:e}),setUseProxy:e=>D(`captcha:setUseProxy`,{on:e}),testProxy:()=>D(`captcha:testProxy`),request:(e,t)=>D(`captcha:request`,{userId:e,placeId:t})},Je={now:e=>D(`sync:now`,{token:e}),onChanged:e=>Ie(`appSync:changed`,e),setToken:e=>D(`sync:setToken`,{token:e}),autoState:()=>D(`sync:autoState`),getToken:()=>D(`sync:getToken`),signOut:()=>D(`sync:signOut`)},Ye={state:()=>D(`updater:state`),check:()=>D(`updater:check`),download:()=>D(`updater:download`),install:()=>D(`updater:install`),onState:e=>Ie(`updater:state`,e)},Xe={read:()=>D(`cinder:read`),write:e=>D(`cinder:write`,{change:e})},Ze={others:()=>D(`farm:others`),refresh:()=>D(`farm:refresh`),send:(e,t,n)=>D(`farm:send`,{pc:e,type:t,payload:n}),commands:e=>D(`farm:commands`,{pc:e}),status:()=>D(`farm:status`),updateNow:()=>D(`updater:now`),sendWorkspace:(e,t)=>D(`farm:sendWorkspace`,{pc:e,what:t})},Qe={state:()=>D(`chatbot:state`),setConfig:e=>D(`chatbot:setConfig`,{patch:e}),runNow:()=>D(`chatbot:runNow`),setOrder:(e,t)=>D(`chatbot:setOrder`,{orderId:e,patch:t}),markDelivered:e=>D(`chatbot:markDelivered`,{orderId:e}),cancelDelivery:e=>D(`chatbot:cancelDelivery`,{orderId:e}),removeOrder:e=>D(`chatbot:removeOrder`,{orderId:e}),restartOrder:e=>D(`chatbot:restartOrder`,{orderId:e}),startDelivery:e=>D(`chatbot:startDelivery`,{orderId:e}),retryDelivery:e=>D(`chatbot:retryDelivery`,{orderId:e}),resolveDelivery:(e,t)=>D(`chatbot:resolveDelivery`,{orderId:e,decision:t}),stopDeliveries:()=>D(`chatbot:stopDeliveries`)},$e={load:e=>D(`sales:load`,{opts:e}),markSent:(e,t,n)=>D(`sales:markSent`,{market:e,id:t,on:n}),setFee:(e,t)=>D(`sales:setFee`,{market:e,pct:t})};function et(e){return{loopState:()=>D(`${e}:loopState`),setLoop:t=>D(`${e}:setLoop`,{patch:t}),runNow:()=>D(`${e}:runNow`),approve:t=>D(`${e}:approve`,{offerId:t}),ignore:t=>D(`${e}:ignore`,{offerId:t}),state:()=>D(`${e}:state`),scan:()=>D(`${e}:scan`),settings:()=>D(`${e}:settings`),setItem:(t,n)=>D(`${e}:setItem`,{offerId:t,patch:n}),setInventoryItem:(t,n)=>D(`${e}:setInventoryItem`,{name:t,patch:n}),retryCreate:t=>D(`${e}:retryCreate`,{name:t})}}var tt={loopState:()=>D(`eldoradoAuto:loopState`),sales:e=>D(`eldoradoAuto:sales`,{days:e}),siteFilter:e=>D(`eldoradoAuto:siteFilter`,{offer:e}),setLoop:e=>D(`eldoradoAuto:setLoop`,{patch:e}),runNow:()=>D(`eldoradoAuto:runNow`),approve:e=>D(`eldoradoAuto:approve`,{offerId:e}),ignore:e=>D(`eldoradoAuto:ignore`,{offerId:e}),relistPlan:()=>D(`eldoradoAuto:relistPlan`),photo:(e,t)=>D(`eldoradoAuto:photo`,{tracked:e,fruit:t}),backup:()=>D(`eldoradoAuto:backup`),createFruit:(e,t,n)=>D(`eldoradoAuto:createFruit`,{item:e,price:t,photos:n}),deleteOffers:e=>D(`eldoradoAuto:deleteOffers`,{ids:e}),state:()=>D(`eldoradoAuto:state`),scan:()=>D(`eldoradoAuto:scan`),settings:()=>D(`eldoradoAuto:settings`),setItem:(e,t)=>D(`eldoradoAuto:setItem`,{offerId:e,patch:t})},nt=et(`zeusxAuto`),rt={...et(`gameflipAuto`),relistAll:()=>D(`gameflipAuto:relistAll`)},it={state:()=>D(`zeusxRepost:state`),setConfig:e=>D(`zeusxRepost:setConfig`,{patch:e}),runNow:e=>D(`zeusxRepost:runNow`,{force:e}),relistPlan:e=>D(`zeusxRepost:relistPlan`,{fresh:e}),removeDuplicates:()=>D(`zeusxRepost:removeDuplicates`),relistAll:e=>D(`zeusxRepost:relistAll`,{args:e})},at={eldorado:{configured:!1},gameflip:{configured:!1},zeusx:{configured:!1},g2g:{configured:!1}},ot={created:!1,visible:!1},st={running:!1,captured:{eldorado:!1,zeusx:!1},hidden:!1};window.remoteAccess=Le,window.nativeClipboard=Re,window.electronWindow=ze,window.kirayuServer=Ve,window.zeusx=He,window.robloxLauncher=Ue,window.relaunch=We,window.altAccounts=Ge,window.solveQueue=Ke,window.captchaSolver=qe,window.appSync=Je,window.appUpdater=Ye,window.cinder=Xe,window.farm=Ze,window.chatbot=Qe,window.salesTracker=$e,window.zeusxAuto=nt,window.gameflipAuto=rt,window.zeusxRepost=it,window.eldoradoAuto=tt,window.marketplace={credentialStatus:()=>Pe(`marketplace:credential-status`,at),connectionCredentials:e=>D(`marketplace:connection-credentials`,{market:e}),saveCredentials:(e,t)=>D(`marketplace:save-credentials`,{market:e,credentials:t}),clearCredentials:e=>D(`marketplace:clear-credentials`,{market:e}),manage:e=>D(`marketplace:manage`,{request:e}),browserStatus:e=>Pe(`marketplace:browser-status`,ot,{market:e}),toggleBrowser:e=>D(`marketplace:toggle-browser`,{market:e}),resetBrowser:e=>D(`marketplace:reset-browser`,{market:e}),launchEldoradoChrome:()=>D(`marketplace:launch-eldorado-chrome`),eldoradoChromeStatus:()=>Pe(`marketplace:eldorado-chrome-status`,st),toggleEldoradoChrome:()=>D(`marketplace:toggle-eldorado-chrome`),onCredentialsUpdated:e=>Ie(`marketplace:credentials-updated`,e)},window.perf={report:e=>Fe(`perf:report`,{snapshot:e})};var O=i();function ct({message:e,title:t,confirmLabel:n=`Confirm`,cancelLabel:r=`Cancel`,danger:i,onDone:a}){let o=(0,E.useRef)(null);return(0,E.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`&&a(!1)};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a]),(0,O.jsx)(`div`,{role:`presentation`,onClick:()=>a(!1),style:{position:`fixed`,inset:0,zIndex:1e4,display:`grid`,placeItems:`center`,background:`rgba(5,7,11,.6)`,backdropFilter:`blur(3px)`},children:(0,O.jsxs)(`div`,{role:`alertdialog`,"aria-modal":`true`,"aria-labelledby":`confirm-title`,onClick:e=>e.stopPropagation(),style:{width:`min(420px, calc(100vw - 32px))`,background:`#0c0f15`,border:`1px solid rgba(148,163,184,.14)`,borderRadius:16,boxShadow:`0 24px 64px rgba(0,0,0,.7)`,padding:22,color:`#e8ebf2`,fontFamily:`inherit`},children:[(0,O.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`flex-start`},children:[(0,O.jsx)(`span`,{style:{flexShrink:0,width:34,height:34,borderRadius:10,display:`grid`,placeItems:`center`,fontWeight:900,fontSize:18,background:i?`linear-gradient(160deg, #7d1734, #4f0d20)`:`linear-gradient(160deg, #22356f, #141f45)`,color:i?`#ff6b88`:`#9db4ff`,boxShadow:`inset 0 0 0 1px ${i?`#a3244a`:`#34489a`}`},children:`!`}),(0,O.jsxs)(`div`,{style:{minWidth:0},children:[(0,O.jsx)(`h2`,{id:`confirm-title`,style:{margin:`4px 0 6px`,fontSize:16,fontWeight:700},children:t||(i?`Are you sure?`:`Please confirm`)}),(0,O.jsx)(`p`,{style:{margin:0,fontSize:14,lineHeight:1.5,color:`#b4bccb`,whiteSpace:`pre-wrap`},children:e})]})]}),(0,O.jsxs)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,gap:8,marginTop:20},children:[(0,O.jsx)(`button`,{type:`button`,className:`confirm-btn`,onClick:()=>a(!1),children:r}),(0,O.jsx)(`button`,{ref:o,type:`button`,className:`confirm-btn ${i?`is-danger`:`is-primary`}`,onClick:()=>a(!0),children:n})]})]})})}function lt(e,t={}){return new Promise(n=>{let r=document.createElement(`div`);document.body.appendChild(r);let i=(0,Te.createRoot)(r),a=e=>{i.unmount(),r.remove(),n(e)};i.render((0,O.jsx)(ct,{message:e,...t,onDone:a}))})}var ut=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,dt=/^[\\/]{2}/;function ft(e,t){return t+e.replace(/\\/g,`/`)}var pt=`popstate`;function mt(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function ht(e={}){function t(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=bt(e.location.hash.substring(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),vt(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:yt(t))}function r(e,t){A(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)}return xt(t,n,r,e)}function k(e,t){if(e===!1||e==null)throw Error(t)}function A(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function gt(){return Math.random().toString(36).substring(2,10)}function _t(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function vt(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?bt(t):t,state:n,key:t&&t.key||r||gt(),mask:i}}function yt({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function bt(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function xt(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=mt(e)?e:vt(h.location,e,t);n&&n(r,e),l=u()+1;let d=_t(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=mt(e)?e:vt(h.location,e,t);n&&n(r,e),l=u();let i=_t(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return St(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(pt,d),c=e,()=>{i.removeEventListener(pt,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function St(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),k(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:yt(t);return i=i.replace(/ $/,`%20`),!n&&dt.test(i)&&(i=r+i),new URL(i,r)}function Ct(e,t,n=`/`){return wt(e,t,n,!1)}function wt(e,t,n,r,i){let a=Ut((typeof t==`string`?bt(t):t).pathname||`/`,n);if(a==null)return null;let o=i??Tt(e),s=null,c=Ht(a);for(let e=0;s==null&&e<o.length;++e)s=Rt(o[e],c,r);return s}function Tt(e){let t=Et(e);return Ot(t),t}function Et(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;k(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Zt([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(k(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),Et(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:It(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=Vt(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of Dt(e.path))a(e,t,!0,n)}),t}function Dt(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=Dt(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function Ot(e){e.sort((e,t)=>e.score===t.score?Lt(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var kt=/^:[\w-]+$/,At=3,jt=2,Mt=1,Nt=10,Pt=-2,Ft=e=>e===`*`;function It(e,t){let n=e.split(`/`),r=n.length;return n.some(Ft)&&(r+=Pt),t&&(r+=jt),n.filter(e=>!Ft(e)).reduce((e,t)=>e+(kt.test(t)?At:t===``?Mt:Nt),r)}function Lt(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function Rt(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?Bt(u,l,s.matcher,s.compiledParams):zt(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=zt({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Zt([a,d.pathname]),pathnameBase:$t(Zt([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Zt([a,d.pathnameBase]))}return o}function zt(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=Vt(e.path,e.caseSensitive,e.end);return Bt(e,t,n,r)}function Bt(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=Qt(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=Qt(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Vt(e,t=!1,n=!0){A(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Ht(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return A(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Ut(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Wt(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?bt(e):e,a;return n?(n=Xt(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?Gt(n.substring(1),`/`):Gt(n,t)):a=t,{pathname:a,search:en(r),hash:tn(i)}}function Gt(e,t){let n=Qt(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Kt(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function qt(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Jt(e){let t=qt(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Yt(e,t,n,r=!1){let i;typeof e==`string`?i=bt(e):(i={...e},k(!i.pathname||!i.pathname.includes(`?`),Kt(`?`,`pathname`,`search`,i)),k(!i.pathname||!i.pathname.includes(`#`),Kt(`#`,`pathname`,`hash`,i)),k(!i.search||!i.search.includes(`#`),Kt(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Wt(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Xt=e=>e.replace(/[\\/]{2,}/g,`/`),Zt=e=>Xt(e.join(`/`));function Qt(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var $t=e=>Qt(e).replace(/^\/*/,`/`),en=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,tn=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,nn=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function rn(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function an(e){return Zt(e.map(e=>e.route.path).filter(Boolean))||`/`}var on=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function sn(e,t){let n=e;if(typeof n!=`string`||!ut.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(on)try{let e=new URL(window.location.href),r=dt.test(n)?new URL(ft(n,e.protocol)):new URL(n),a=Ut(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{A(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var cn=new URL(`http://localhost`);function ln(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),cn)}catch{return cn}}function un(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function dn(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function fn(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!un(i,n),s=!un(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!dn(e,i)||!un(i,a)))throw Error(`External navigation is not allowed`)}var pn=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(pn);var mn=[`GET`,...pn];new Set(mn);var hn=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function gn(e){try{return hn.includes(new URL(e).protocol)}catch{return!1}}var _n=E.createContext(null);_n.displayName=`DataRouter`;var vn=E.createContext(null);vn.displayName=`DataRouterState`;var yn=E.createContext(!1);function bn(){return E.useContext(yn)}var xn=E.createContext({isTransitioning:!1});xn.displayName=`ViewTransition`;var Sn=E.createContext(new Map);Sn.displayName=`Fetchers`;var Cn=E.createContext(null);Cn.displayName=`Await`;var wn=E.createContext(null);wn.displayName=`Navigation`;var Tn=E.createContext(null);Tn.displayName=`Location`;var En=E.createContext({outlet:null,matches:[],isDataRoute:!1});En.displayName=`Route`;var Dn=E.createContext(null);Dn.displayName=`RouteError`;var On=`REACT_ROUTER_ERROR`,kn=`REDIRECT`,An=`ROUTE_ERROR_RESPONSE`;function jn(e){if(e.startsWith(`${On}:${kn}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function Mn(e){if(e.startsWith(`${On}:${An}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new nn(t.status,t.statusText,t.data)}catch{}}function Nn(e,{relative:t}={}){k(Pn(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=E.useContext(wn),{hash:i,pathname:a,search:o}=Bn(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Zt([n,a])),r.createHref({pathname:s,search:o,hash:i})}function Pn(){return E.useContext(Tn)!=null}function j(){return k(Pn(),`useLocation() may be used only in the context of a <Router> component.`),E.useContext(Tn).location}var Fn=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function In(e){E.useContext(wn).static||E.useLayoutEffect(e)}function Ln(){let{isDataRoute:e}=E.useContext(En);return e?rr():Rn()}function Rn(){k(Pn(),`useNavigate() may be used only in the context of a <Router> component.`);let e=E.useContext(_n),{basename:t,navigator:n}=E.useContext(wn),{matches:r}=E.useContext(En),{pathname:i}=j(),a=JSON.stringify(Jt(r)),o=E.useRef(!1);return In(()=>{o.current=!0}),E.useCallback((r,s={})=>{if(A(o.current,Fn),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Yt(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Zt([t,c.pathname])),fn(typeof r==`string`?r:yt(r),n.createHref(c),ln(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}E.createContext(null);function zn(){let{matches:e}=E.useContext(En);return e[e.length-1]?.params??{}}function Bn(e,{relative:t}={}){let{matches:n}=E.useContext(En),{pathname:r}=j(),i=JSON.stringify(Jt(n));return E.useMemo(()=>Yt(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function Vn(e,t){return Hn(e,t)}function Hn(e,t,n){k(Pn(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=E.useContext(wn),{matches:i}=E.useContext(En),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;ar(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=j(),d;if(t){let e=typeof t==`string`?bt(t):t;k(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):Ct(e,{pathname:p});A(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),A(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Yn(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Zt([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Zt([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?E.createElement(Tn.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function Un(){let e=nr(),t=rn(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=E.createElement(E.Fragment,null,E.createElement(`p`,null,`💿 Hey developer 👋`),E.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,E.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,E.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),E.createElement(E.Fragment,null,E.createElement(`h2`,null,`Unexpected Application Error!`),E.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?E.createElement(`pre`,{style:i},n):null,o)}var Wn=E.createElement(Un,null),Gn=class extends E.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=Mn(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:E.createElement(En.Provider,{value:this.props.routeContext},E.createElement(Dn.Provider,{value:e,children:this.props.component}));return this.context?E.createElement(qn,{error:e},t):t}};Gn.contextType=yn;var Kn=new WeakMap;function qn({children:e,error:t}){let{basename:n,navigator:r}=E.useContext(wn);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=jn(t.digest);if(e){let i=Kn.get(t);if(i)throw i;let a=sn(e.location,n),o=a.absoluteURL||a.to;if(fn(e.location,o,ln(r),`allow-explicit`),gn(o))throw Error(`Invalid redirect location`);if(on&&!Kn.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw Kn.set(t,n),n}}return E.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function Jn({routeContext:e,match:t,children:n}){let r=E.useContext(_n);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),E.createElement(En.Provider,{value:e},n)}function Yn(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);k(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:an(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||Wn,o&&(s<0&&c===0?(ar(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?E.createElement(n.route.Component,null):n.route.element?n.route.element:e,E.createElement(Jn,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?E.createElement(Gn,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Xn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Zn(e){let t=E.useContext(_n);return k(t,Xn(e)),t}function Qn(e){let t=E.useContext(vn);return k(t,Xn(e)),t}function $n(e){let t=E.useContext(En);return k(t,Xn(e)),t}function er(e){let t=$n(e),n=t.matches[t.matches.length-1];return k(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function tr(){return er(`useRouteId`)}function nr(){let e=E.useContext(Dn),t=Qn(`useRouteError`),n=er(`useRouteError`);return e===void 0?t.errors?.[n]:e}function rr(){let{router:e}=Zn(`useNavigate`),t=er(`useNavigate`),n=E.useRef(!1);return In(()=>{n.current=!0}),E.useCallback(async(r,i={})=>{A(n.current,Fn),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var ir={};function ar(e,t,n){!t&&!ir[e]&&(ir[e]=!0,A(!1,n))}E.memo(or);function or({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return Hn(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function sr({to:e,replace:t,state:n,relative:r}){k(Pn(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i,navigator:a}=E.useContext(wn);A(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:o}=E.useContext(En),{pathname:s}=j(),c=Ln(),l=Yt(e,Jt(o),s,r===`path`);fn(typeof e==`string`?e:yt(e),a.createHref(l),ln(a),`reject`);let u=JSON.stringify(l);return E.useEffect(()=>{c(JSON.parse(u),{replace:t,state:n,relative:r})},[c,u,r,t,n]),null}function M(e){k(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function cr({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){k(!Pn(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=E.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=bt(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=E.useMemo(()=>{let e=Ut(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return A(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:E.createElement(wn.Provider,{value:c},E.createElement(Tn.Provider,{children:t,value:h}))}function lr({children:e,location:t}){return Vn(ur(e),t)}E.Component;function ur(e,t=[]){let n=[];return E.Children.forEach(e,(e,r)=>{if(!E.isValidElement(e))return;let i=[...t,r];if(e.type===E.Fragment){n.push.apply(n,ur(e.props.children,i));return}k(e.type===M,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),k(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=ur(e.props.children,i)),n.push(a)}),n}var dr=`get`,fr=`application/x-www-form-urlencoded`;function pr(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function mr(e){return pr(e)&&e.tagName.toLowerCase()===`button`}function hr(e){return pr(e)&&e.tagName.toLowerCase()===`form`}function gr(e){return pr(e)&&e.tagName.toLowerCase()===`input`}function _r(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function vr(e,t){return e.button===0&&(!t||t===`_self`)&&!_r(e)}function yr(e=``){return new URLSearchParams(typeof e==`string`||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(e=>[n,e]):[[n,r]])},[]))}function br(e,t){let n=yr(e);return t&&t.forEach((e,r)=>{n.has(r)||t.getAll(r).forEach(e=>{n.append(r,e)})}),n}var xr=null;function Sr(){if(xr===null)try{new FormData(document.createElement(`form`),0),xr=!1}catch{xr=!0}return xr}var Cr=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function wr(e){return e!=null&&!Cr.has(e)?(A(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${fr}"`),null):e}function Tr(e,t){let n,r,i,a,o;if(hr(e)){let o=e.getAttribute(`action`);r=o?Ut(o,t):null,n=e.getAttribute(`method`)||dr,i=wr(e.getAttribute(`enctype`))||fr,a=new FormData(e)}else if(mr(e)||gr(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Ut(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||dr,i=wr(e.getAttribute(`formenctype`))||wr(o.getAttribute(`enctype`))||fr,a=new FormData(o,e),!Sr()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(pr(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=dr,r=null,i=fr,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function Er(e,t){if(e===!1||e==null)throw Error(t)}function Dr(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&Ut(i.pathname,t)===`/`?`${Qt(t)}/_root.${r}`:`${Qt(i.pathname)}.${r}`,i}async function Or(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function kr(e){return e!=null&&typeof e.page==`string`}function Ar(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function jr(e,t,n){return Ir((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await Or(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(Ar).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function Mr(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function Nr(e,t,{includeHydrateFallback:n}={}){return Pr(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function Pr(e){return[...new Set(e)]}function Fr(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function Ir(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!kr(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(Fr(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function Lr(){let e=E.useContext(_n);return Er(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function Rr(){let e=E.useContext(vn);return Er(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var zr=E.createContext(void 0);zr.displayName=`FrameworkContext`;function Br(){let e=E.useContext(zr);return Er(e,`You must render this element inside a <HydratedRouter> element`),e}function Vr(e,t){let n=E.useContext(zr),[r,i]=E.useState(!1),[a,o]=E.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=E.useRef(null);E.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),E.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:Hr(s,p),onBlur:Hr(c,m),onMouseEnter:Hr(l,p),onMouseLeave:Hr(u,m),onTouchStart:Hr(d,p)}]:[a,f,{}]:[!1,f,{}]}function Hr(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function Ur({page:e,...t}){let n=bn(),{nonce:r}=Br(),{router:i}=Lr(),a=E.useMemo(()=>Ct(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?E.createElement(Gr,{page:e,matches:a,...t}):E.createElement(Kr,{page:e,matches:a,...t})):null}function Wr(e){let{manifest:t,routeModules:n}=Br(),[r,i]=E.useState([]);return E.useEffect(()=>{let r=!1;return jr(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function Gr({page:e,matches:t,...n}){let r=j(),{future:i}=Br(),{basename:a}=Lr(),o=E.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=Dr(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return E.createElement(E.Fragment,null,o.map(e=>E.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Kr({page:e,matches:t,...n}){let r=j(),{future:i,manifest:a,routeModules:o}=Br(),{basename:s}=Lr(),{loaderData:c,matches:l}=Rr(),u=E.useMemo(()=>Mr(e,t,l,a,r,`data`),[e,t,l,a,r]),d=E.useMemo(()=>Mr(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=E.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=Dr(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=E.useMemo(()=>Nr(d,a),[d,a]),m=Wr(d);return E.createElement(E.Fragment,null,f.map(e=>E.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>E.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>E.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function qr(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}E.Component;var Jr=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Jr&&(window.__reactRouterVersion=`7.18.5`)}catch{}function Yr({basename:e,children:t,useTransitions:n,window:r}){let i=E.useRef();i.current??(i.current=ht({window:r,v5Compat:!0}));let a=i.current,[o,s]=E.useState({action:a.action,location:a.location}),c=E.useCallback(e=>{n===!1?s(e):E.startTransition(()=>s(e))},[n]);return E.useLayoutEffect(()=>a.listen(c),[a,c]),E.createElement(cr,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var Xr=E.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:_}=E.useContext(wn),v=typeof l==`string`&&ut.test(l),y=sn(l,h);l=y.to;let b=Nn(l,{relative:r}),x=j(),ee=null;if(o){let e=Yt(o,[],x.mask?x.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Zt([h,e.pathname])),ee=g.createHref(e)}let[te,ne,re]=Vr(n,p),ie=ti(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:_});function ae(t){e&&e(t),t.defaultPrevented||ie(t)}let oe=!(y.isExternal||i),se=E.createElement(`a`,{...p,...re,href:(oe?ee:void 0)||y.absoluteURL||b,onClick:oe?ae:e,ref:qr(m,ne),target:c,"data-discover":!v&&t===`render`?`true`:void 0});return te&&!v?E.createElement(E.Fragment,null,se,E.createElement(Ur,{page:b})):se});Xr.displayName=`Link`;var Zr=E.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=Bn(a,{relative:c.relative}),d=j(),f=E.useContext(vn),{navigator:p,basename:m}=E.useContext(wn),h=f!=null&&si(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,v=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),v=v?v.toLowerCase():null,g=g.toLowerCase()),v&&m&&(v=Ut(v,m)||v);let y=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,b=_===g||!r&&_.startsWith(g)&&_.charAt(y)===`/`,x=v!=null&&(v===g||!r&&v.startsWith(g)&&v.charAt(g.length)===`/`),ee={isActive:b,isPending:x,isTransitioning:h},te=b?e:void 0,ne;ne=typeof n==`function`?n(ee):[n,b?`active`:null,x?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let re=typeof i==`function`?i(ee):i;return E.createElement(Xr,{...c,"aria-current":te,className:ne,ref:l,style:re,to:a,viewTransition:o},typeof s==`function`?s(ee):s)});Zr.displayName=`NavLink`;var Qr=E.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=dr,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=E.useContext(wn),g=ai(),_=oi(s,{relative:l}),v=o.toLowerCase()===`get`?`get`:`post`,y=typeof s==`string`&&ut.test(s);return E.createElement(`form`,{ref:m,method:v,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?E.startTransition(()=>p()):p()},...p,"data-discover":!y&&e===`render`?`true`:void 0})});Qr.displayName=`Form`;function $r(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function ei(e){let t=E.useContext(_n);return k(t,$r(e)),t}function ti(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=Ln(),d=j(),f=Bn(e,{relative:o});return E.useCallback(p=>{if(vr(p,t)){p.preventDefault();let t=n===void 0?yt(d)===yt(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?E.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}function ni(e){A(typeof URLSearchParams<`u`,"You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let t=E.useRef(yr(e)),n=E.useRef(!1),r=j(),i=E.useMemo(()=>br(r.search,n.current?null:t.current),[r.search]),a=Ln();return[i,E.useCallback((e,t)=>{let r=yr(typeof e==`function`?e(new URLSearchParams(i)):e);n.current=!0,a(`?`+r,t)},[a,i])]}var ri=0,ii=()=>`__${String(++ri)}__`;function ai(){let{router:e}=ei(`useSubmit`),{basename:t}=E.useContext(wn),n=tr(),r=e.fetch,i=e.navigate;return E.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=Tr(e,t);if(a.navigate===!1){let e=a.fetcherKey||ii();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function oi(e,{relative:t}={}){let{basename:n}=E.useContext(wn),r=E.useContext(En);k(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...Bn(e||`.`,{relative:t})},o=j();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Zt([n,a.pathname])),yt(a)}function si(e,{relative:t}={}){let n=E.useContext(xn);k(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=ei(`useViewTransitionState`),i=Bn(e,{relative:t});if(!n.isTransitioning)return!1;let a=Ut(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Ut(n.nextLocation.pathname,r)||n.nextLocation.pathname;return zt(i.pathname,o)!=null||zt(i.pathname,a)!=null}var ci=class extends oe{constructor(e,t){super(e,t)}bindMethods(){super.bindMethods(),this.fetchNextPage=this.fetchNextPage.bind(this),this.fetchPreviousPage=this.fetchPreviousPage.bind(this)}setOptions(e){e._type=`infinite`,super.setOptions(e)}getOptimisticResult(e){return e._type=`infinite`,super.getOptimisticResult(e)}fetchNextPage(e){return this.fetch({...e,meta:{fetchMore:{direction:`forward`}}})}fetchPreviousPage(e){return this.fetch({...e,meta:{fetchMore:{direction:`backward`}}})}createResult(e,t){let{state:n}=e,r=super.createResult(e,t),{isFetching:i,isRefetching:a,isError:o,isRefetchError:s}=r,c=n.fetchMeta?.fetchMore?.direction,l=o&&c===`forward`,u=i&&c===`forward`,d=o&&c===`backward`,f=i&&c===`backward`;return{...r,fetchNextPage:this.fetchNextPage,fetchPreviousPage:this.fetchPreviousPage,hasNextPage:te(t,n.data),hasPreviousPage:y(t,n.data),isFetchNextPageError:l,isFetchingNextPage:u,isFetchPreviousPageError:d,isFetchingPreviousPage:f,isRefetchError:s&&!l&&!d,isRefetching:a&&!u&&!f}}},li=new WeakMap,ui=new WeakMap,di=new WeakMap,fi=class extends ue{constructor(e={}){super(),g(this,li,void 0),g(this,ui,void 0),g(this,di,void 0),this.config=e,u(li,this,new Set),u(ui,this,new Map),u(di,this,0)}build(e,t,n){var r;let i=new S({client:e,mutationCache:this,mutationId:u(di,this,(r=l(di,this),++r)),options:e.defaultMutationOptions(t),state:n});return this.add(i),i}add(e){l(li,this).add(e);let t=pi(e);if(typeof t==`string`){let n=l(ui,this).get(t);n?n.push(e):l(ui,this).set(t,[e])}this.notify({type:`added`,mutation:e})}remove(e){if(l(li,this).delete(e)){let t=pi(e);if(typeof t==`string`){let n=l(ui,this).get(t);if(n){if(n.length>1){let t=n.indexOf(e);t!==-1&&n.splice(t,1)}else n[0]===e&&l(ui,this).delete(t)}}}this.notify({type:`removed`,mutation:e})}canRun(e){let t=pi(e);if(typeof t==`string`){let n=l(ui,this).get(t)?.find(e=>e.state.status===`pending`);return!n||n===e}return!0}runNext(e){let t=pi(e);return typeof t==`string`?(l(ui,this).get(t)?.find(t=>t!==e&&t.state.isPaused))?.continue()??Promise.resolve():Promise.resolve()}clear(){le.batch(()=>{l(li,this).forEach(e=>{this.notify({type:`removed`,mutation:e})}),l(li,this).clear(),l(ui,this).clear()})}getAll(){return Array.from(l(li,this))}find(e){let t={exact:!0,...e};return this.getAll().find(e=>v(t,e))}findAll(e={}){return this.getAll().filter(t=>v(e,t))}notify(e){le.batch(()=>{this.listeners.forEach(t=>{t(e)})})}resumePausedMutations(){let e=this.getAll().filter(e=>e.state.isPaused);return le.batch(()=>Promise.all(e.map(e=>e.continue().catch(s))))}};function pi(e){return e.options.scope?.id}var mi=new WeakMap,hi=new WeakMap,gi=new WeakMap,_i=new WeakMap,vi=new WeakSet,yi=class extends ue{constructor(e,t){super(),ne(this,vi),g(this,mi,void 0),g(this,hi,void 0),g(this,gi,void 0),g(this,_i,void 0),u(mi,this,e),this.setOptions(t),this.bindMethods(),d(vi,this,bi).call(this)}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(e){let t=this.options;this.options=l(mi,this).defaultMutationOptions(e),re(this.options,t)||l(mi,this).getMutationCache().notify({type:`observerOptionsUpdated`,mutation:l(gi,this),observer:this}),t?.mutationKey&&this.options.mutationKey&&o(t.mutationKey)!==o(this.options.mutationKey)?this.reset():l(gi,this)?.state.status===`pending`&&l(gi,this).setOptions(this.options)}onUnsubscribe(){this.hasListeners()||l(gi,this)?.removeObserver(this)}onMutationUpdate(e){d(vi,this,bi).call(this),d(vi,this,xi).call(this,e)}getCurrentResult(){return l(hi,this)}reset(){l(gi,this)?.removeObserver(this),u(gi,this,void 0),d(vi,this,bi).call(this),d(vi,this,xi).call(this)}mutate(e,t){return u(_i,this,t),l(gi,this)?.removeObserver(this),u(gi,this,l(mi,this).getMutationCache().build(l(mi,this),this.options)),l(gi,this).addObserver(this),l(gi,this).execute(e)}};function bi(){let e=l(gi,this)?.state??de();u(hi,this,{...e,isPending:e.status===`pending`,isSuccess:e.status===`success`,isError:e.status===`error`,isIdle:e.status===`idle`,mutate:this.mutate,reset:this.reset})}function xi(e){le.batch(()=>{if(l(_i,this)&&this.hasListeners()){let t=l(hi,this).variables,n=l(hi,this).context,r={client:l(mi,this),meta:this.options.meta,mutationKey:this.options.mutationKey};if(e?.type===`success`){try{l(_i,this).onSuccess?.(e.data,t,n,r)}catch(e){Promise.reject(e)}try{l(_i,this).onSettled?.(e.data,null,t,n,r)}catch(e){Promise.reject(e)}}else if(e?.type===`error`){try{l(_i,this).onError?.(e.error,t,n,r)}catch(e){Promise.reject(e)}try{l(_i,this).onSettled?.(void 0,e.error,t,n,r)}catch(e){Promise.reject(e)}}}this.listeners.forEach(e=>{e(l(hi,this))})})}var Si=new WeakMap,Ci=class extends ue{constructor(e={}){super(),g(this,Si,void 0),this.config=e,u(Si,this,new Map)}build(e,t,n){let r=t.queryKey,i=t.queryHash??ce(r,t),a=this.get(i);return a||(a=new ie({client:e,queryKey:r,queryHash:i,options:e.defaultQueryOptions(t),state:n,defaultOptions:e.getQueryDefaults(r)}),this.add(a)),a}add(e){l(Si,this).has(e.queryHash)||(l(Si,this).set(e.queryHash,e),this.notify({type:`added`,query:e}))}remove(e){let t=l(Si,this).get(e.queryHash);t&&(e.destroy(),t===e&&l(Si,this).delete(e.queryHash),this.notify({type:`removed`,query:e}))}clear(){le.batch(()=>{this.getAll().forEach(e=>{this.remove(e)})})}get(e){return l(Si,this).get(e)}getAll(){return[...l(Si,this).values()]}find(e){let t={exact:!0,...e};return this.getAll().find(e=>c(t,e))}findAll(e={}){let t=this.getAll();return Object.keys(e).length>0?t.filter(t=>c(e,t)):t}notify(e){le.batch(()=>{this.listeners.forEach(t=>{t(e)})})}onFocus(){le.batch(()=>{this.getAll().forEach(e=>{e.onFocus()})})}onOnline(){le.batch(()=>{this.getAll().forEach(e=>{e.onOnline()})})}},N=new WeakMap,wi=new WeakMap,Ti=new WeakMap,Ei=new WeakMap,Di=new WeakMap,Oi=new WeakMap,ki=new WeakMap,Ai=new WeakMap,ji=class{constructor(e={}){g(this,N,void 0),g(this,wi,void 0),g(this,Ti,void 0),g(this,Ei,void 0),g(this,Di,void 0),g(this,Oi,void 0),g(this,ki,void 0),g(this,Ai,void 0),u(N,this,e.queryCache||new Ci),u(wi,this,e.mutationCache||new fi),u(Ti,this,e.defaultOptions||{}),u(Ei,this,new Map),u(Di,this,new Map),u(Oi,this,0)}mount(){var e;u(Oi,this,(e=l(Oi,this),e++,e)),l(Oi,this)===1&&(u(ki,this,h.subscribe(async e=>{e&&(await this.resumePausedMutations(),l(N,this).onFocus())})),u(Ai,this,b.subscribe(async e=>{e&&(await this.resumePausedMutations(),l(N,this).onOnline())})))}unmount(){var e;u(Oi,this,(e=l(Oi,this),e--,e)),l(Oi,this)===0&&(l(ki,this)?.call(this),u(ki,this,void 0),l(Ai,this)?.call(this),u(Ai,this,void 0))}isFetching(e){return l(N,this).findAll({...e,fetchStatus:`fetching`}).length}isMutating(e){return l(wi,this).findAll({...e,status:`pending`}).length}getQueryData(e){let t=this.defaultQueryOptions({queryKey:e});return l(N,this).get(t.queryHash)?.state.data}ensureQueryData(e){let t=this.defaultQueryOptions(e),n=l(N,this).build(this,t),r=n.state.data;return r===void 0?this.fetchQuery(e):(e.revalidateIfStale&&n.isStaleByTime(a(t.staleTime,n))&&this.prefetchQuery(t),Promise.resolve(r))}getQueriesData(e){return l(N,this).findAll(e).map(({queryKey:e,state:t})=>[e,t.data])}setQueryData(e,t,n){let r=this.defaultQueryOptions({queryKey:e}),i=l(N,this).get(r.queryHash)?.state.data,a=_(t,i);if(a!==void 0)return l(N,this).build(this,r).setData(a,{...n,manual:!0})}setQueriesData(e,t,n){return le.batch(()=>l(N,this).findAll(e).map(({queryKey:e})=>[e,this.setQueryData(e,t,n)]))}getQueryState(e){let t=this.defaultQueryOptions({queryKey:e});return l(N,this).get(t.queryHash)?.state}removeQueries(e){let t=l(N,this);le.batch(()=>{t.findAll(e).forEach(e=>{t.remove(e)})})}resetQueries(e,t){let n=l(N,this);return le.batch(()=>(n.findAll(e).forEach(e=>{e.reset()}),this.refetchQueries({type:`active`,...e},t)))}cancelQueries(e,t={}){let n={revert:!0,...t},r=le.batch(()=>l(N,this).findAll(e).map(e=>e.cancel(n)));return Promise.all(r).then(s).catch(s)}invalidateQueries(e,t={}){return le.batch(()=>(l(N,this).findAll(e).forEach(e=>{e.invalidate()}),e?.refetchType===`none`?Promise.resolve():this.refetchQueries({...e,type:e?.refetchType??e?.type??`active`},t)))}refetchQueries(e,t={}){let n={...t,cancelRefetch:t.cancelRefetch??!0},r=le.batch(()=>l(N,this).findAll(e).filter(e=>!e.isDisabled()&&!e.isStatic()).map(e=>{let t=e.fetch(void 0,n);return n.throwOnError||(t=t.catch(s)),e.state.fetchStatus===`paused`?Promise.resolve():t}));return Promise.all(r).then(s)}fetchQuery(e){let t=this.defaultQueryOptions(e);t.retry===void 0&&(t.retry=!1);let n=l(N,this).build(this,t);return n.isStaleByTime(a(t.staleTime,n))?n.fetch(t):Promise.resolve(n.state.data)}prefetchQuery(e){return this.fetchQuery(e).then(s).catch(s)}fetchInfiniteQuery(e){return e._type=`infinite`,this.fetchQuery(e)}prefetchInfiniteQuery(e){return this.fetchInfiniteQuery(e).then(s).catch(s)}ensureInfiniteQueryData(e){return e._type=`infinite`,this.ensureQueryData(e)}resumePausedMutations(){return b.isOnline()?l(wi,this).resumePausedMutations():Promise.resolve()}getQueryCache(){return l(N,this)}getMutationCache(){return l(wi,this)}getDefaultOptions(){return l(Ti,this)}setDefaultOptions(e){u(Ti,this,e)}setQueryDefaults(e,t){l(Ei,this).set(o(e),{queryKey:e,defaultOptions:t})}getQueryDefaults(e){let t=[...l(Ei,this).values()],n={};return t.forEach(t=>{m(e,t.queryKey)&&Object.assign(n,t.defaultOptions)}),n}setMutationDefaults(e,t){l(Di,this).set(o(e),{mutationKey:e,defaultOptions:t})}getMutationDefaults(e){let t=[...l(Di,this).values()],n={};return t.forEach(t=>{m(e,t.mutationKey)&&Object.assign(n,t.defaultOptions)}),n}defaultQueryOptions(e){if(e._defaulted)return e;let t={...l(Ti,this).queries,...this.getQueryDefaults(e.queryKey),...e,_defaulted:!0};return t.queryHash||(t.queryHash=ce(t.queryKey,t)),t.refetchOnReconnect===void 0&&(t.refetchOnReconnect=t.networkMode!==`always`),t.throwOnError===void 0&&(t.throwOnError=!!t.suspense),!t.networkMode&&t.persister&&(t.networkMode=`offlineFirst`),t.queryFn===p&&(t.enabled=!1),t}defaultMutationOptions(e){return e?._defaulted?e:{...l(Ti,this).mutations,...e?.mutationKey&&this.getMutationDefaults(e.mutationKey),...e,_defaulted:!0}}clear(){l(N,this).clear(),l(wi,this).clear()}};function Mi(e,t){let n=ee(t),[r]=E.useState(()=>new yi(n,e));E.useEffect(()=>{r.setOptions(e)},[r,e]);let i=E.useSyncExternalStore(E.useCallback(e=>r.subscribe(le.batchCalls(e)),[r]),()=>r.getCurrentResult(),()=>r.getCurrentResult()),a=E.useCallback((e,t)=>{r.mutate(e,t).catch(s)},[r]);if(i.error&&f(r.options.throwOnError,[i.error]))throw i.error;return{...i,mutate:a,mutateAsync:i.mutate}}function Ni(e,t){return ae(e,ci,t)}var Pi=new ji({defaultOptions:{queries:{staleTime:3e4,gcTime:6e5,retry:3,retryDelay:e=>Math.min(1e3*2**e,8e3),refetchOnWindowFocus:!1,refetchOnReconnect:!0}}}),Fi={accounts:12e4,stats:12e4,details:1/0},Ii=()=>window.appSync;function Li(){Ii()?.signOut(),w.authStore.clear()}function Ri(){let[e,t]=(0,E.useState)(w.authStore.record);return(0,E.useEffect)(()=>w.authStore.onChange((e,n)=>{t(n)}),[]),(0,E.useEffect)(()=>{if(!w.authStore.record)return;let e=!1,t=()=>{w.collection(`users`).authRefresh().catch(t=>{e||t?.status!==401&&t?.status!==403||w.authStore.clear()})};t();let n=setInterval(t,6e5);return()=>{e=!0,clearInterval(n)}},[]),{session:e,loading:!1}}var P=`demo@kirayu.dev`;function F(){let{session:e}=Ri();return String(e?.email??``).trim().toLowerCase()===P}function zi(){let[e,t]=(0,E.useState)(`checking`);return(0,E.useEffect)(()=>{let e=!1,n,r=()=>{fetch(`${w.baseURL}/api/health`,{signal:AbortSignal.timeout(5e3)}).then(e=>e.ok).catch(()=>!1).then(i=>{e||(t(i?`up`:`down`),i||(n=setTimeout(r,5e3)))})};return r(),()=>{e=!0,clearTimeout(n)}},[]),e}function Bi(e){"@babel/helpers - typeof";return Bi=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Bi(e)}function Vi(e,t){if(Bi(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(Bi(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Hi(e){var t=Vi(e,`string`);return Bi(t)==`symbol`?t:t+``}function Ui(e,t,n){return(t=Hi(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Wi=class extends E.Component{constructor(...e){super(...e),Ui(this,`state`,{error:null})}static getDerivedStateFromError(e){return{error:e}}componentDidCatch(e,t){console.error(`ErrorBoundary caught:`,e,t.componentStack)}render(){return this.state.error?this.props.fallback??(0,O.jsxs)(`div`,{className:`m-6 rounded-xl border border-red-300 bg-red-50 p-6 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200`,children:[(0,O.jsx)(`h2`,{className:`mb-1 font-semibold`,children:`Something went wrong`}),(0,O.jsx)(`p`,{className:`text-sm opacity-80`,children:this.state.error.message}),(0,O.jsx)(`button`,{className:`mt-3 rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700`,onClick:()=>this.setState({error:null}),children:`Try again`})]}):this.props.children}};function Gi(){return(0,O.jsxs)(`div`,{className:`cv-auto animate-pulse rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900`,children:[(0,O.jsxs)(`div`,{className:`mb-3 flex items-center gap-3`,children:[(0,O.jsx)(`div`,{className:`size-10 rounded-full bg-zinc-200 dark:bg-zinc-800`}),(0,O.jsxs)(`div`,{className:`flex-1 space-y-2`,children:[(0,O.jsx)(`div`,{className:`h-3 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800`}),(0,O.jsx)(`div`,{className:`h-2.5 w-1/3 rounded bg-zinc-200 dark:bg-zinc-800`})]})]}),(0,O.jsx)(`div`,{className:`grid grid-cols-3 gap-2`,children:[0,1,2].map(e=>(0,O.jsx)(`div`,{className:`h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800/60`},e))})]})}function Ki({count:e=9}){return(0,O.jsx)(`div`,{className:`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3`,children:Array.from({length:e},(e,t)=>(0,O.jsx)(Gi,{},t))})}var qi=(0,E.createContext)(null),Ji={success:`border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200`,error:`border-red-300 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200`,info:`border-zinc-200 bg-white text-zinc-700 dark:border-white/10 dark:bg-[#150f22] dark:text-zinc-200`};function Yi({children:e}){let[t,n]=(0,E.useState)([]),r=(0,E.useCallback)(e=>{n(t=>t.filter(t=>t.id!==e))},[]),i=(0,E.useCallback)((e,t,i)=>{let a=Date.now()+Math.random();n(n=>[...n,{id:a,kind:e,title:t,message:i}]),setTimeout(()=>r(a),e===`error`?8e3:4500)},[r]),a={notify:i,success:(e,t)=>i(`success`,e,t),error:(e,t)=>i(`error`,e,t),info:(e,t)=>i(`info`,e,t)};return(0,O.jsxs)(qi.Provider,{value:a,children:[e,(0,O.jsx)(`div`,{className:`pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4`,children:t.map(e=>(0,O.jsxs)(`div`,{onClick:()=>r(e.id),className:`pointer-events-auto w-full max-w-sm cursor-pointer rounded-xl border p-3 text-sm shadow-lg ${Ji[e.kind]}`,children:[(0,O.jsx)(`div`,{className:`font-semibold`,children:e.title}),e.message&&(0,O.jsx)(`div`,{className:`mt-0.5 text-xs opacity-80`,children:e.message})]},e.id))})]})}function Xi(){let e=(0,E.useContext)(qi);if(!e)throw Error(`useToast must be used within ToastProvider`);return e}function Zi({label:e,children:t}){return(0,O.jsxs)(`div`,{className:`tooltip-host group relative flex`,children:[t,(0,O.jsx)(`span`,{role:`tooltip`,className:`app-tooltip pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium opacity-0 shadow-lg transition-opacity delay-150 duration-150 group-hover:opacity-100`,children:e})]})}var Qi=`modulepreload`,$i=function(e,t){return new URL(e,t).href},ea={},ta=function(e){return e.pathname.endsWith(`.css`)},na=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},I=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=$i(t,n);let r=s(t),i=ta(r);return na(ea,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Qi,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ra=`w-full border px-2.5 py-1.5 text-xs outline-none`,ia={borderColor:`var(--panel-border, rgba(255, 255, 255, 0.1))`},aa=`shell-muted mb-1 block text-[11px] font-medium`;function oa(){let[e,t]=(0,E.useState)(null),[n,r]=(0,E.useState)(``),[i,a]=(0,E.useState)(null);(0,E.useEffect)(()=>{I(()=>import(`./eldorado-S4Za4ZZJ.js`).then(e=>e.s).then(e=>{t(e),r(e.getStoredUserAgent())}),__vite__mapDeps([0,1,2]),import.meta.url)},[]);function o(){if(e){try{e.saveUserAgent(n),a(`Saved.`)}catch(e){a(e instanceof Error?e.message:String(e))}setTimeout(()=>a(null),2500)}}return e?(0,O.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`div`,{className:`mb-1.5 text-xs font-semibold`,children:`Eldorado`}),(0,O.jsx)(`label`,{className:aa,children:`User-Agent`}),(0,O.jsx)(`input`,{type:`text`,value:n,onChange:e=>r(e.target.value),placeholder:`Your assigned seller-bot User-Agent`,autoComplete:`off`,className:ra,style:ia}),(0,O.jsx)(`p`,{className:`shell-muted mt-1 text-[10px]`,children:`Used for authorized Eldorado seller API requests.`})]}),(0,O.jsx)(`button`,{type:`button`,onClick:o,className:`shell-muted rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors`,style:ia,children:i??`Save`})]}):(0,O.jsx)(`div`,{className:`shell-muted text-xs`,children:`Loading…`})}async function sa(e){if(!e)throw Error(`The account manager only works in the desktop app.`);let t=await e;if(!t.ok)throw Error(t.error);return t.data}var ca=`inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 px-3 text-xs font-semibold text-zinc-200 transition-colors hover:bg-white/[0.06] disabled:pointer-events-none disabled:opacity-40`,la=`inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-sky-500 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-sky-400 disabled:pointer-events-none disabled:opacity-40`,ua=`inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/20 disabled:pointer-events-none disabled:opacity-40`,da=`inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-red-500/30 px-3 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/10 disabled:pointer-events-none disabled:opacity-40`,fa=`shell-surface h-8 w-full min-w-0 rounded-lg border border-white/10 px-2.5 text-xs text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-sky-400 disabled:opacity-50`;function pa({title:e,subtitle:t,actions:n,children:r,className:i=``,bodyClassName:a=`p-4`}){return(0,O.jsxs)(`section`,{className:`shell-surface overflow-hidden rounded-xl border border-white/10 ${i}`,children:[(e||n)&&(0,O.jsxs)(`header`,{className:`flex min-h-12 flex-wrap items-center gap-x-3 gap-y-2 border-b border-white/[0.06] px-4 py-2.5`,children:[(0,O.jsxs)(`div`,{className:`min-w-0`,children:[e&&(0,O.jsx)(`h2`,{className:`text-sm font-semibold text-zinc-100`,children:e}),t&&(0,O.jsx)(`p`,{className:`truncate text-[11px] text-zinc-500`,children:t})]}),n&&(0,O.jsx)(`div`,{className:`ml-auto flex flex-wrap items-center gap-2`,children:n})]}),(0,O.jsx)(`div`,{className:a,children:r})]})}function ma({label:e,hint:t,children:n,title:r}){return(0,O.jsxs)(`div`,{className:`flex min-h-10 items-center justify-between gap-4 py-1.5`,title:r,children:[(0,O.jsxs)(`div`,{className:`min-w-0`,children:[(0,O.jsx)(`div`,{className:`text-xs font-medium text-zinc-200`,children:e}),t&&(0,O.jsx)(`div`,{className:`text-[11px] leading-snug text-zinc-500`,children:t})]}),(0,O.jsx)(`div`,{className:`flex shrink-0 items-center gap-2`,children:n})]})}function ha({value:e,label:t,tone:n}){return(0,O.jsxs)(`div`,{className:`shell-surface flex min-w-28 flex-col rounded-xl border border-white/10 px-3.5 py-2`,children:[(0,O.jsx)(`span`,{className:`text-lg font-bold tabular-nums leading-tight ${n===`good`?`text-emerald-300`:n===`warn`?`text-amber-300`:n===`bad`?`text-red-300`:`text-zinc-100`}`,children:e}),(0,O.jsx)(`span`,{className:`text-[11px] text-zinc-500`,children:t})]})}function ga({value:e,options:t,onChange:n,disabled:r,label:i}){return(0,O.jsx)(`div`,{role:`radiogroup`,"aria-label":i,className:`inline-flex h-8 rounded-lg border border-white/10 p-0.5`,children:t.map(t=>(0,O.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":t.value===e,disabled:r,onClick:()=>n(t.value),className:`rounded-md px-2.5 text-xs font-semibold transition-colors disabled:opacity-40 ${t.value===e?`bg-sky-500/20 text-sky-200`:`text-zinc-400 hover:text-zinc-200`}`,children:t.label},String(t.value)))})}function _a({title:e,badge:t,children:n,className:r=``}){return(0,O.jsxs)(`div`,{className:`flex min-h-10 flex-wrap items-center gap-3 ${r}`,children:[(0,O.jsx)(`h1`,{className:`shrink-0 whitespace-nowrap text-2xl font-bold leading-none`,children:e}),t,n&&(0,O.jsx)(`div`,{className:`ml-auto flex min-w-0 flex-wrap items-center gap-2`,children:n})]})}function va({live:e,children:t}){return(0,O.jsxs)(`span`,{className:`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold ${e?`border-emerald-500/30 bg-emerald-500/10 text-emerald-300`:`border-white/10 text-zinc-400`}`,children:[e!==void 0&&(0,O.jsx)(`span`,{className:`size-1.5 rounded-full ${e?`animate-pulse bg-emerald-400`:`bg-zinc-500`}`}),t]})}function ya(){let e=Xi(),[t,n]=(0,E.useState)(null),[r,i]=(0,E.useState)(``),[a,o]=(0,E.useState)(!1),s=(0,E.useCallback)(async()=>{try{let e=(await sa(window.relaunch?.state())).autoexec;n(e),i(e.path.replace(/[\\/][^\\/]*\.lua$/i,``))}catch{}},[]);if((0,E.useEffect)(()=>{s()},[s]),!window.relaunch||!t)return null;async function c(t){o(!0);try{await sa(window.relaunch?.setSettings({autoexecDir:t})),e.success(`Autoexec folder saved`,t?`The scripts were written there.`:`Back to Volt's default folder.`)}catch(t){e.error(`Couldn't change the folder`,t instanceof Error?t.message:String(t))}o(!1),await s()}async function l(){let e=await sa(window.relaunch?.pickAutoexecDir?.()).catch(()=>null);e&&await c(e)}return(0,O.jsxs)(`div`,{className:`mb-3`,children:[(0,O.jsxs)(`label`,{htmlFor:`autoexec-folder`,className:`mb-1.5 flex items-center gap-2 text-xs font-semibold`,children:[`Volt autoexec folder`,(0,O.jsx)(`span`,{className:`size-1.5 rounded-full ${t.error?`bg-red-400`:`bg-emerald-400`}`,title:t.error??`Scripts written`})]}),(0,O.jsxs)(`div`,{className:`flex gap-2`,children:[(0,O.jsx)(`input`,{id:`autoexec-folder`,value:r,disabled:a,spellCheck:!1,onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},onBlur:()=>{let e=r.trim();e!==t.path.replace(/[\\/][^\\/]*\.lua$/i,``)&&c(e)},title:r,className:`${fa} font-mono text-[11px]`,placeholder:`Volt's default folder`}),(0,O.jsxs)(`button`,{type:`button`,className:ca,disabled:a,onClick:()=>void l(),"aria-label":`Choose the autoexec folder`,title:`Choose a folder`,children:[(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,className:`size-4`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,O.jsx)(`path`,{d:`M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`})}),`Change`]})]}),t.mode===`off`&&(0,O.jsxs)(`p`,{className:`mt-1 text-[11px] text-amber-300`,children:[`Autoexec is off: put these in yourself: `,t.library?.length?t.library.join(`, `):`Volt's Scripts folder was not found`,`.`]}),t.failed.map(e=>(0,O.jsxs)(`p`,{className:`mt-1 text-[11px] text-red-400`,children:[`Couldn't move `,e.name,`: `,e.error]},e.name)),t.error&&(0,O.jsx)(`p`,{className:`mt-1 text-[11px] text-red-400`,children:t.error}),(0,O.jsx)(`div`,{className:`mt-3 h-px`,style:{background:`var(--panel-border, rgba(255, 255, 255, 0.1))`}})]})}var ba=`rounded-full border border-white/10 px-3 py-1 text-xs font-semibold hover:bg-white/5 disabled:opacity-40`;function xa(){let[e,t]=(0,E.useState)(null),[n,r]=(0,E.useState)(``);if((0,E.useEffect)(()=>{if(window.appUpdater)return sa(window.appUpdater.state()).then(t).catch(()=>{}),window.appUpdater.onState(t)},[]),!window.appUpdater||!e)return null;let i=e=>{r(``),e().catch(e=>r(e instanceof Error?e.message:String(e)))},a=e.status===`checking`||e.status===`downloading`;return(0,O.jsxs)(`div`,{className:`mb-3`,children:[(0,O.jsxs)(`div`,{className:`shell-muted mb-2 text-xs font-medium`,children:[`App updates · v`,e.current]}),(0,O.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(e.status===`idle`||e.status===`current`||e.status===`error`||e.status===`checking`)&&(0,O.jsx)(`button`,{type:`button`,className:ba,disabled:a,onClick:()=>i(()=>sa(window.appUpdater?.check())),children:e.status===`checking`?`Checking…`:`Check for updates`}),e.status===`available`&&(0,O.jsxs)(`button`,{type:`button`,className:ba,onClick:()=>i(()=>sa(window.appUpdater?.download())),children:[`Download v`,e.version]}),e.status===`downloading`&&(0,O.jsxs)(`span`,{className:`text-xs`,children:[`Downloading… `,e.percent,`%`]}),e.status===`ready`&&(0,O.jsxs)(`button`,{type:`button`,className:`${ba} border-emerald-400/40 text-emerald-300`,onClick:()=>i(()=>sa(window.appUpdater?.install())),children:[`Restart and install v`,e.version]})]}),e.status===`current`&&(0,O.jsx)(`p`,{className:`shell-muted mt-1 text-xs`,children:`You're on the latest version.`}),e.status===`available`&&(0,O.jsxs)(`p`,{className:`shell-muted mt-1 text-xs`,children:[`Version `,e.version,` is available.`]}),(n||e.status===`error`)&&(0,O.jsx)(`p`,{role:`alert`,className:`mt-1 text-xs text-red-300`,children:n||e.error})]})}function Sa(e){return se({queryKey:[`${e}-tracker-token`],queryFn:async()=>{let{token:t}=await w.send(`/api/${e}/tracker-token`,{method:`GET`});return t},staleTime:1/0})}function Ca(e){let t=ee();return Mi({mutationFn:async()=>{let{token:t}=await w.send(`/api/${e}/tracker-token/regenerate`,{method:`POST`});return t},onSuccess:n=>{t.setQueryData([`${e}-tracker-token`],n)}})}var wa=String.raw`--!nonstrict
--[[
	Anime Expeditions - Account Data Tracker (v2)
	---------------------------------------------
	Reads the LocalPlayer's own account state from the game's Madwork
	ReplicaService replication and reports changes to an external dashboard.
]]

--// ---------------------------------------------------------------------------
--// Services
--// ---------------------------------------------------------------------------
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local HttpService = game:GetService("HttpService")

local LocalPlayer = Players.LocalPlayer

--// ---------------------------------------------------------------------------
--// Configuration
--// ---------------------------------------------------------------------------
local CONFIG = {
	-- Where to send updates. This is your personal tracker endpoint — do not
	-- share it, anyone with it can post data that gets attributed to you.
	Endpoint = "__INGEST_ENDPOINT__",

	-- Minimum seconds between checking for changes.
	FlushInterval = 20.0,

	-- Even with nothing changed, send a heartbeat this often so the dashboard
	-- doesn't show you as offline while you're actually still in-game.
	HeartbeatInterval = 60.0,

	-- Verbose discovery / diff logging. Off by default — flip to true locally
	-- when debugging; shipped scripts shouldn't spam a normal user's console.
	Debug = false,

	-- Replica token (Madwork ReplicaService class token) that holds live
	-- "currently in a stage/expedition" state. Only present while a match
	-- is actually running; absent while in the lobby. (MapData also exists
	-- but only holds waypoint/path geometry — huge and useless for tracking.)
	LiveStageTokens = { "GameState" },

	-- How long to wait at startup for the PlayerData replica to arrive.
	InitialDataTimeout = 15,

	-- Item asset names (ItemData keys) always reported as currencies even
	-- though the game's own Items sheet classifies them as SubType "Material"
	-- (e.g. Trait Crystal / "TraitReroll") — things worth tracking prominently
	-- alongside real currencies like Gems.
	PinnedCurrencyItems = { "TraitReroll", "CrowRelic" },
}

--// ---------------------------------------------------------------------------
--// Logger
--// ---------------------------------------------------------------------------
local Log = {}
do
	local PREFIX = "[AE-Tracker]"
	function Log.info(...)
		if CONFIG.Debug then
			print(PREFIX, ...)
		end
	end
	function Log.found(what, where)
		if CONFIG.Debug then
			print(PREFIX, "FOUND", what, "->", where)
		end
	end
	function Log.missing(what)
		if CONFIG.Debug then
			warn(PREFIX, "MISSING", what)
		end
	end
	function Log.warn(...)
		warn(PREFIX, ...)
	end
end

--// ---------------------------------------------------------------------------
--// Utility helpers (all fail-safe)
--// ---------------------------------------------------------------------------
local Util = {}

function Util.safe(fn, fallback)
	local ok, result = pcall(fn)
	if ok then
		return result
	end
	return fallback
end

-- Coerce arbitrary Roblox values into JSON-friendly primitives.
function Util.jsonSafe(v)
	local t = typeof(v)
	if t == "number" or t == "string" or t == "boolean" or t == "nil" then
		return v
	elseif t == "EnumItem" then
		return tostring(v)
	elseif t == "Vector3" then
		return { x = v.X, y = v.Y, z = v.Z }
	elseif t == "Vector2" then
		return { x = v.X, y = v.Y }
	elseif t == "Color3" then
		return { r = v.R, g = v.G, b = v.B }
	elseif t == "Instance" then
		return v.Name
	elseif t == "table" then
		return v -- handled by deepJsonSafe
	end
	return tostring(v)
end

-- Recursively copy a replica sub-table into a plain, JSON-safe table.
function Util.deepJsonSafe(v)
	if typeof(v) ~= "table" then
		return Util.jsonSafe(v)
	end
	local out = {}
	for k, val in pairs(v) do
		out[k] = Util.deepJsonSafe(val)
	end
	return out
end

-- Deep, order-independent equality for the plain tables we build.
function Util.deepEqual(a, b)
	if a == b then
		return true
	end
	if typeof(a) ~= "table" or typeof(b) ~= "table" then
		return false
	end
	for k, v in pairs(a) do
		if not Util.deepEqual(v, b[k]) then
			return false
		end
	end
	for k in pairs(b) do
		if a[k] == nil then
			return false
		end
	end
	return true
end

function Util.deepCopy(v)
	if typeof(v) ~= "table" then
		return v
	end
	local out = {}
	for k, val in pairs(v) do
		out[k] = Util.deepCopy(val)
	end
	return out
end

--// ---------------------------------------------------------------------------
--// ReplicaSource
--// This game replicates player state via Madwork's ReplicaService. The client
--// counterpart lives at ReplicatedStorage.Shared.ReplicaClient and exposes
--// OnNew(token, callback) which fires immediately for already-created
--// replicas of that class token (and again for future ones).
--// ---------------------------------------------------------------------------
local ReplicaSource = {}
ReplicaSource.RC = nil
ReplicaSource.PlayerReplica = nil
ReplicaSource.LiveTokenReplicas = {}

function ReplicaSource.init()
	local ok, RC = pcall(function()
		return require(ReplicatedStorage:WaitForChild("Shared"):WaitForChild("ReplicaClient"))
	end)
	if not ok then
		Log.warn("ReplicaClient not found:", RC)
		return nil
	end
	ReplicaSource.RC = RC

	Util.safe(function()
		RC.RequestData()
	end)

	RC.OnNew("PlayerData", function(replica)
		ReplicaSource.PlayerReplica = replica
		Log.found("PlayerData replica", tostring(replica.Id or replica))
	end)

	for _, token in ipairs(CONFIG.LiveStageTokens) do
		RC.OnNew(token, function(replica)
			ReplicaSource.LiveTokenReplicas[token] = replica
			Log.found("live stage replica", token)
		end)
	end

	return RC
end

function ReplicaSource.waitForPlayerData(timeoutSeconds)
	local start = os.clock()
	while ReplicaSource.PlayerReplica == nil and (os.clock() - start) < timeoutSeconds do
		task.wait(0.25)
	end
	if not ReplicaSource.PlayerReplica then
		Log.missing("PlayerData replica (timed out after " .. timeoutSeconds .. "s)")
	end
end

--// ---------------------------------------------------------------------------
--// Static game data (SheetSyncedModules) — used to enrich raw ids with
--// display names / rarity / currency classification. All optional: if the
--// game restructures these, trackers below fall back to raw values.
--// ---------------------------------------------------------------------------
-- Loaded via StaticInfo.load(), called from main() AFTER the game finishes
-- loading — NOT at file-load time. These modules can take a while to
-- replicate; requiring them too early silently leaves StaticInfo empty for
-- the rest of the session (nothing gets classified as a currency, no rarity
-- enrichment) with no retry, since it only ever runs once.
local StaticInfo = {}

local function tryRequire(...)
	local parts = { ... }
	local ok, mod = pcall(function()
		local cur = ReplicatedStorage
		for _, part in ipairs(parts) do
			cur = cur:WaitForChild(part, 15)
		end
		return require(cur)
	end)
	if ok then
		return mod
	end
	Log.missing("static info: " .. table.concat(parts, "/"))
	return nil
end

function StaticInfo.load()
	StaticInfo.Items = tryRequire("Shared", "Information", "Items")
	StaticInfo.Units = tryRequire("Shared", "Information", "Units")
	StaticInfo.Traits = tryRequire("Shared", "Information", "Traits")
	StaticInfo.Gamemodes = tryRequire("Shared", "Information", "Gamemodes")
	StaticInfo.Equipment = tryRequire("Shared", "Information", "Equipment")
	local levelMod = tryRequire("Shared", "Information", "PlayerLevelInfo")
	StaticInfo.LevelInfo = levelMod and levelMod.LevelInfo or nil
end

-- Convert cumulative Exp into an account Level using the game's own
-- level-threshold table (LevelInfo[n].TotalEXP = cumulative EXP required for level n).
local function levelFromExp(exp)
	local li = StaticInfo.LevelInfo
	if not li or typeof(exp) ~= "number" then
		return nil, nil
	end
	local level = 1
	local i = 1
	while li[i] and li[i].TotalEXP ~= nil and li[i].TotalEXP <= exp do
		level = i
		i += 1
	end
	local nextEntry = li[level + 1]
	return level, nextEntry and nextEntry.TotalEXP or nil
end

--// ---------------------------------------------------------------------------
--// Trackers
--// Each reads the flat PlayerData.Data table (already the live replica data,
--// mutated in place by ReplicaService as the server pushes updates).
--// ---------------------------------------------------------------------------
local Trackers = {}

function Trackers.account(data)
	local exp = data.Exp
	local level, nextLevelExp = levelFromExp(exp)
	return {
		Username = Util.safe(function() return LocalPlayer.Name end),
		DisplayName = Util.safe(function() return LocalPlayer.DisplayName end),
		UserId = Util.safe(function() return LocalPlayer.UserId end),
		Level = level,
		Exp = exp,
		NextLevelExp = nextLevelExp,
	}
end

-- ItemData holds both currencies and regular items; the static Items sheet
-- tags each Asset with SubType == "Currency" for the ones that are currencies.
local function isPinnedCurrency(name, def)
	if def and def.SubType == "Currency" then
		return true
	end
	for _, pinned in ipairs(CONFIG.PinnedCurrencyItems) do
		if name == pinned then
			return true
		end
	end
	return false
end

function Trackers.currencies(itemData)
	local out = {}
	if typeof(itemData) ~= "table" then
		return out
	end
	for name, entry in pairs(itemData) do
		local def = StaticInfo.Items and StaticInfo.Items[name]
		if isPinnedCurrency(name, def) then
			out[name] = {
				Amount = typeof(entry) == "table" and entry.Amount or entry,
				DisplayName = def and def.DisplayName or name,
				Rarity = def and def.Rarity,
				Icon = def and def.Icon,
			}
		end
	end
	return out
end

-- Pinned currencies (Gems, Trait Crystal, ...) are ALSO counted as regular
-- inventory here, not excluded — they used to be filtered out via
-- isPinnedCurrency(), but that check depends on StaticInfo.Items having
-- loaded successfully, and any inconsistency there (e.g. multiple tracker
-- instances from different sessions) made item_count flicker.
function Trackers.inventory(itemData)
	local out = {}
	if typeof(itemData) ~= "table" then
		return out
	end
	for name, entry in pairs(itemData) do
		local def = StaticInfo.Items and StaticInfo.Items[name]
		out[name] = {
			Amount = typeof(entry) == "table" and entry.Amount or entry,
			DisplayName = def and def.DisplayName or name,
			SubType = def and def.SubType,
			Rarity = def and def.Rarity,
			Icon = def and def.Icon,
		}
	end
	return out
end

-- Units don't carry a Trait until the player actually rolls one via the
-- Trait Crystal reroll system, so this is nil for most units — enriched
-- from Shared.Information.Traits.TraitData[traitName] when present.
local function traitInfo(traitName)
	if not traitName or not StaticInfo.Traits then
		return nil
	end
	local def = StaticInfo.Traits.TraitData and StaticInfo.Traits.TraitData[traitName]
	return {
		Trait = traitName,
		DisplayName = def and def.DisplayName or traitName,
		Rarity = def and def.Rarity,
		Icon = def and def.Image,
		Description = def and def.Description,
	}
end

function Trackers.units(unitData)
	local out = {}
	if typeof(unitData) ~= "table" then
		return out
	end
	for uniqueId, u in pairs(unitData) do
		local def = StaticInfo.Units and StaticInfo.Units[u.Asset]
		table.insert(out, {
			UniqueId = uniqueId,
			Asset = u.Asset,
			DisplayName = def and def.DisplayName or u.Asset,
			Rarity = def and def.Rarity,
			Element = def and def.Element,
			Archetype = def and def.Archetype,
			Level = u.Level,
			EXP = u.EXP,
			Equipped = u.Equipped,
			Worthiness = u.Worthiness,
			TotalTakedowns = u.TotalTakedowns,
			ObtainedAt = u.ObtainedAt,
			StatPotential = Util.deepJsonSafe(u.StatPotential),
			Trait = traitInfo(u.Trait),
		})
	end
	return out
end

-- "Stage" progress: historical completed maps plus, when a match is actually
-- running, whatever live zone/state replica the server created for it.
-- Pull just the compact, useful fields out of the GameState replica (its
-- Parameters table has the map/act/difficulty; the sibling MapData replica
-- holds full waypoint path geometry and is deliberately never read here).
local function extractMatch(gameStateData)
	if typeof(gameStateData) ~= "table" then
		return nil
	end
	local params = gameStateData.Parameters
	if typeof(params) ~= "table" or not params.MapName then
		-- Parameters can be transiently empty between wave/session resets.
		-- Report "not in a match" rather than a half-empty placeholder that
		-- would otherwise flicker on and off the real map/stage value.
		return nil
	end
	return {
		MapName = params.MapName,
		ActName = params.ActName,
		Difficulty = params.Difficulty,
		Gamemode = params.Gamemode,
		CurrentGameState = gameStateData.CurrentGameState,
		Wave = gameStateData.Wave,
		MaxWave = gameStateData.MaxWave,
		SessionTime = gameStateData.SessionTime,
	}
end

-- Gamemode progress: scans every map/act the game itself knows about for the
-- given gamemode (same Maps:GetOrderedMaps/GetOrderedActs/HasMapCompleted API
-- the auto-farm script uses to pick its next target) to get a total/completed
-- count for a progress bar, plus the very next uncleared act. Used for both
-- "Story" and "Raid" — same API, different gamemode name.
-- "includeActs": also returns a per-act {Name, Unlocked, Completed} breakdown
-- (Villain Invasion only, so its 4 acts — "Act 1".."Act 3" plus the "Crow"
-- finale stage — can each show their own unlock state, not just an aggregate
-- count). Story/Raid don't pass this, so their stored shape is unchanged.
local function computeGamemodeProgress(completedMaps, gamemode, accountLevel, includeActs)
	local gamemodeDef = StaticInfo.Gamemodes and StaticInfo.Gamemodes[gamemode]
	local requiredLevel = gamemodeDef and tonumber(gamemodeDef.RequiredLevel)
	if requiredLevel and (accountLevel == nil or accountLevel < requiredLevel) then
		return {
			Locked = true,
			RequiredLevel = requiredLevel,
		}
	end

	local ok, Maps = pcall(function()
		return require(ReplicatedStorage.Shared.Information.Maps)
	end)
	if not ok or typeof(Maps) ~= "table" then
		return nil
	end

	local okMaps, orderedMaps = pcall(function()
		return Maps:GetOrderedMaps(gamemode)
	end)
	if not okMaps or typeof(orderedMaps) ~= "table" then
		return nil
	end

	local totalActs, completedActs = 0, 0
	local nextMap, nextAct = nil, nil
	local actDetails = includeActs and {} or nil

	for _, mapName in ipairs(orderedMaps) do
		local actsOk, acts = pcall(function()
			return Maps:GetOrderedActs(gamemode, mapName)
		end)
		if actsOk and typeof(acts) == "table" then
			for _, actName in ipairs(acts) do
				totalActs += 1
				local cleared = false
				pcall(function()
					cleared = Maps:HasMapCompleted(completedMaps, gamemode, mapName, actName)
				end)
				if cleared then
					completedActs += 1
				elseif not nextMap then
					nextMap, nextAct = mapName, actName
				end
				if actDetails then
					local unlocked = cleared
					pcall(function()
						unlocked = Maps:HasActUnlocked(completedMaps, gamemode, mapName, actName)
					end)
					table.insert(actDetails, {
						Name = actName,
						Unlocked = unlocked,
						Completed = cleared,
					})
				end
			end
		end
	end

	if totalActs == 0 then
		return nil
	end

	return {
		Locked = false,
		CompletedActs = completedActs,
		TotalActs = totalActs,
		Percent = math.floor((completedActs / totalActs) * 1000 + 0.5) / 10,
		NextMap = nextMap,
		NextAct = nextAct,
		Completed = completedActs >= totalActs,
		Acts = actDetails,
	}
end

function Trackers.progress(data)
	local completed = {}
	local completedMaps = typeof(data.CompletedMaps) == "table" and data.CompletedMaps or {}
	for mapId in pairs(completedMaps) do
		table.insert(completed, tostring(mapId))
	end

	local gameStateReplica = ReplicaSource.LiveTokenReplicas["GameState"]
	local match = gameStateReplica and extractMatch(gameStateReplica.Data)
	local accountLevel = levelFromExp(data.Exp)

	return {
		InMatch = match ~= nil,
		Match = match,
		CompletedMapsCount = #completed,
		CompletedMaps = completed,
		Story = computeGamemodeProgress(completedMaps, "Story", accountLevel),
		Raid = computeGamemodeProgress(completedMaps, "Raid", accountLevel),
		VillainInvasion = computeGamemodeProgress(completedMaps, "VillainInvasion", accountLevel, true),
	}
end

function Trackers.stats(data)
	return Util.deepJsonSafe(data.Stats)
end

-- Equipment.Info[Asset].Stats defines named stat slots, each with a Types
-- list and per-type Min/Max ranges; the owned roll only stores a Type index
-- and a 0..1 Value fraction per slot. GetCalculatedStats resolves that back
-- into {Stat = <name>, Value = <interpolated number>} pairs — same math the
-- game's own equipment UI uses, so this mirrors exactly what a player sees.
function Trackers.equipment(equipmentData)
	local out = {}
	if typeof(equipmentData) ~= "table" or not StaticInfo.Equipment then
		return out
	end
	for uniqueId, e in pairs(equipmentData) do
		local def = StaticInfo.Equipment.Info and StaticInfo.Equipment.Info[e.Asset]
		local stats = {}
		local ok, calculated = pcall(function()
			return StaticInfo.Equipment:GetCalculatedStats(e)
		end)
		if ok and typeof(calculated) == "table" then
			for _, s in ipairs(calculated) do
				table.insert(stats, { Stat = s.Stat, Value = s.Value })
			end
		end
		table.insert(out, {
			UniqueId = uniqueId,
			Asset = e.Asset,
			DisplayName = def and def.DisplayName or e.Asset,
			Rarity = def and def.Rarity,
			Icon = def and def.Icon,
			Stats = stats,
		})
	end
	return out
end

-- Per-banner summon pity counters (data.BannerData[bannerId].Pity[rarity]).
-- Banner ids are dynamic and lazily created — a banner only appears here once
-- the account has summoned on it at least once — so this reports whatever's
-- present rather than a hardcoded banner list. Not every banner tracks every
-- rarity (e.g. only the Standard banner currently has a Secret pity).
function Trackers.pity(bannerData)
	local out = {}
	if typeof(bannerData) ~= "table" then
		return out
	end
	for bannerId, banner in pairs(bannerData) do
		if typeof(banner) == "table" and typeof(banner.Pity) == "table" then
			out[bannerId] = Util.deepJsonSafe(banner.Pity)
		end
	end
	return out
end

--// ---------------------------------------------------------------------------
--// Snapshot assembly
--// ---------------------------------------------------------------------------
local Tracker = {}
Tracker.Snapshot = {}

function Tracker.build()
	local replica = ReplicaSource.PlayerReplica
	if not replica or typeof(replica.Data) ~= "table" then
		return { SchemaVersion = 2, CapturedAt = Util.safe(function() return os.time() end), Ready = false }
	end

	local data = replica.Data
	return {
		SchemaVersion = 2,
		CapturedAt = Util.safe(function() return os.time() end),
		Ready = true,
		Account = Trackers.account(data),
		Currencies = Trackers.currencies(data.ItemData),
		Inventory = Trackers.inventory(data.ItemData),
		Units = Trackers.units(data.UnitData),
		Equipment = Trackers.equipment(data.EquipmentData),
		Progress = Trackers.progress(data),
		Stats = Trackers.stats(data),
		Pity = Trackers.pity(data.BannerData),
	}
end

--// ---------------------------------------------------------------------------
--// Transport
--// ---------------------------------------------------------------------------
local Transport = {}

-- Return every executor HTTP function that actually exists, in preference
-- order. We used to stop at the first non-nil candidate and give up if that
-- one threw; some executors expose more than one of these and only some
-- actually work, so now every candidate gets tried before falling through.
-- A request that never returns (server restarting mid-request) must not freeze this script: give up after
-- REQUEST_TIMEOUT seconds and treat it as a failed send, so the next cycle retries on its own.
local REQUEST_TIMEOUT = 30
local function callWithTimeout(fn, ...)
	local args, done, ok, result = table.pack(...), false, false, nil
	task.spawn(function()
		ok, result = pcall(fn, table.unpack(args, 1, args.n))
		done = true
	end)
	local started = os.clock()
	while not done and os.clock() - started < REQUEST_TIMEOUT do task.wait(0.1) end
	if not done then error("request timed out", 0) end
	if not ok then error(result, 0) end
	return result
end

local function resolveHttpRequestCandidates()
	local list = {}
	local function add(name, fn)
		if typeof(fn) == "function" then
			table.insert(list, { name = name, fn = fn })
		end
	end
	add("http_request", rawget(getfenv and getfenv() or _G, "http_request"))
	add("syn.request", syn and syn.request)
	add("http.request", http and http.request)
	add("request", rawget(_G, "request"))
	return list
end

function Transport.send(payload)
	local body = Util.safe(function()
		return HttpService:JSONEncode(payload)
	end)
	if not body then
		Log.warn("failed to JSON-encode payload")
		return false
	end

	if CONFIG.Endpoint == "" then
		Log.info("Endpoint not set; would send", #body, "bytes")
		return true
	end

	for _, candidate in ipairs(resolveHttpRequestCandidates()) do
		local ok, err = pcall(function()
			callWithTimeout(candidate.fn, {
				Url = CONFIG.Endpoint,
				Method = "POST",
				Headers = { ["Content-Type"] = "application/json" },
				Body = body,
			})
		end)
		if ok then
			Log.info("sent", #body, "bytes via", candidate.name)
			return true
		end
		Log.warn(candidate.name .. " failed:", tostring(err))
	end

	local ok, err = pcall(function()
		HttpService:PostAsync(CONFIG.Endpoint, body, Enum.HttpContentType.ApplicationJson)
	end)
	if ok then
		Log.info("sent", #body, "bytes via HttpService")
		return true
	end
	Log.warn("HttpService:PostAsync failed:", tostring(err))

	Log.warn("all transport methods failed")
	return false
end

--// ---------------------------------------------------------------------------
--// Change engine: diff, debounce, flush
--// ---------------------------------------------------------------------------
local Engine = {}
Engine._lastCheck = 0
Engine._lastSend = 0

-- 'force' sends even when nothing changed — used for the periodic heartbeat
-- so last_seen keeps getting touched while you're online but idle.
function Engine.evaluate(force)
	local fresh = Tracker.build()
	if not force and Util.deepEqual(fresh, Tracker.Snapshot) then
		return
	end
	Tracker.Snapshot = Util.deepCopy(fresh)
	if Transport.send(fresh) then
		Engine._lastSend = os.clock()
	end
end

--// ---------------------------------------------------------------------------
--// Main loop
--// PlayerData is a live replica: reading replica.Data on each tick already
--// reflects the latest server-pushed state, so a simple debounced poll loop
--// (rather than granular per-field signal wiring) is enough to catch changes.
--// ---------------------------------------------------------------------------
local function main()
	if not game:IsLoaded() then
		Log.info("waiting for the game to finish loading...")
		game.Loaded:Wait()
	end

	while not LocalPlayer do
		LocalPlayer = Players.LocalPlayer
		if not LocalPlayer then
			Log.info("waiting for LocalPlayer...")
			Players.PlayerAdded:Wait()
		end
	end

	Log.info("starting for", LocalPlayer.Name, "(" .. tostring(LocalPlayer.UserId) .. ")")

	StaticInfo.load()

	local RC = ReplicaSource.init()
	if not RC then
		Log.warn("could not initialize ReplicaClient; aborting")
		return
	end

	ReplicaSource.waitForPlayerData(CONFIG.InitialDataTimeout)

	-- Prime the first snapshot immediately.
	Engine.evaluate()

	RunService.Heartbeat:Connect(function()
		local now = os.clock()
		if (now - Engine._lastCheck) >= CONFIG.FlushInterval then
			Engine._lastCheck = now
			local heartbeatDue = (now - Engine._lastSend) >= CONFIG.HeartbeatInterval
			Engine.evaluate(heartbeatDue)
		end
	end)

	Log.info("running (polling every " .. CONFIG.FlushInterval .. "s)")
end

task.spawn(main)

--// Expose the module surface for external drivers / debugging consoles.
return {
	CONFIG = CONFIG,
	Tracker = Tracker,
	Trackers = Trackers,
	ReplicaSource = ReplicaSource,
	StaticInfo = StaticInfo,
	Transport = Transport,
	Engine = Engine,
}
`;function Ta(e){return`-- Kirayu AE tracker v3\n${wa.replace(`__INGEST_ENDPOINT__`,e)}`}var Ea=C;function Da(){let{data:e,isLoading:t}=Sa(`ae`),n=Ca(`ae`),r=Xi();async function i(){if(!e)return;let t=`${Ea}/api/ae/ingest?key=${e}`;try{await navigator.clipboard.writeText(Ta(t)),r.success(`Tracker v3 copied`,`Paste it into your Roblox executor while Anime Expeditions is open, then run it.`)}catch(e){r.error(`Couldn't copy the script`,e instanceof Error?e.message:`Allow clipboard access and try again.`)}}function a(){window.confirm(`Regenerate your tracker token?

Any script already running with the old token will stop reporting until you copy and re-paste the new one.`)&&n.mutate(void 0,{onSuccess:()=>r.success(`Token regenerated`,`Click Get script again to copy the new one.`),onError:e=>r.error(`Couldn't regenerate token`,e.message)})}return(0,O.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,O.jsx)(`button`,{onClick:i,disabled:t||!e,className:`rounded-full px-3.5 py-1.5 text-sm font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-50 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-white`,children:t?`Loading…`:`Get script`}),(0,O.jsx)(`button`,{onClick:a,disabled:n.isPending,title:`Regenerate tracker token`,"aria-label":`Regenerate tracker token`,className:`rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-50 dark:hover:bg-white/5 dark:hover:text-white`,children:`⟳`})]})}var Oa=String.raw`--!nonstrict
--[[
	Murder Mystery 2 - Account Data Tracker (v1)
	---------------------------------------------
	Reads the LocalPlayer's own account state from MM2's own client APIs and
	reports changes to an external dashboard.

	Pairs with the ingest.pb.js hook in mm2-server/pb_hooks: set CONFIG.Endpoint to
	  https://<your-mm2-server-host>/api/mm2/ingest?key=<your-tracker-token>

	Data sources (all verified against a live client before writing this):
	  * ReplicatedStorage.Remotes.Extras.GetFullInventory:InvokeServer(username)
	    is the same RemoteFunction MM2's own "View Profile" UI uses to show
	    *any* player's inventory — it returns the full save table read-only
	    (CoinBag, XP/NewXP, Prestige, and per-category Owned/Equipped tables).
	    This is a genuine network round trip (unlike a push-replicated value),
	    so don't drop FlushInterval much below the default.
	  * ReplicatedStorage.Database.Sync.{Item,Pets,Effects,Toys,Emotes,Radios,Materials}
	    are the static item catalogs used to enrich owned-item keys with a
	    display name / rarity / image. Materials also carries a \`Currency\`
	    flag on event-currency entries (e.g. Summer 2026's "Shells") — since
	    the catalog key changes every event (SummerKey2026, HalloweenKey2025,
	    ...), reporting the whole owned Materials map generically means a new
	    event's currency shows up on its own, no tracker changes needed.
	  * ReplicatedStorage.Modules.LevelModule exposes GetLevel(xp) and
	    GetProgressToNextLevel(xp) — used directly instead of re-implementing
	    the XP curve.
	  * Round/role state has no simple query API, so it's inferred
	    best-effort by passively listening to Remotes.Gameplay events the
	    client already receives (RoundStart/GameOver/LoadingMap/RoleSelect) —
	    nothing is invoked, only observed.
]]

--// ---------------------------------------------------------------------------
--// Services
--// ---------------------------------------------------------------------------
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local HttpService = game:GetService("HttpService")

local LocalPlayer = Players.LocalPlayer

--// ---------------------------------------------------------------------------
--// Configuration
--// ---------------------------------------------------------------------------
local CONFIG = {
	-- Where to send updates. This is your personal tracker endpoint — do not
	-- share it, anyone with it can post data that gets attributed to you.
	Endpoint = "__INGEST_ENDPOINT__",

	-- Minimum seconds between checking for changes. Each check is a real
	-- GetFullInventory server round trip (not a cheap local read), so this
	-- is deliberately less aggressive than a push-replicated tracker.
	FlushInterval = 30.0,

	-- Even with nothing changed, send a heartbeat this often so the dashboard
	-- doesn't show you as offline while you're actually still in-game.
	HeartbeatInterval = 90.0,

	-- Verbose discovery / diff logging. Off by default — flip to true locally
	-- when debugging; shipped scripts shouldn't spam a normal user's console.
	Debug = false,
}

--// ---------------------------------------------------------------------------
--// Logger
--// ---------------------------------------------------------------------------
local Log = {}
do
	local PREFIX = "[MM2-Tracker]"
	function Log.info(...)
		if CONFIG.Debug then
			print(PREFIX, ...)
		end
	end
	function Log.found(what, where)
		if CONFIG.Debug then
			print(PREFIX, "FOUND", what, "->", where)
		end
	end
	function Log.missing(what)
		if CONFIG.Debug then
			warn(PREFIX, "MISSING", what)
		end
	end
	function Log.warn(...)
		warn(PREFIX, ...)
	end
end

--// ---------------------------------------------------------------------------
--// Utility helpers (all fail-safe)
--// ---------------------------------------------------------------------------
local Util = {}

function Util.safe(fn, fallback)
	local ok, result = pcall(fn)
	if ok then
		return result
	end
	return fallback
end

-- Coerce arbitrary Roblox values into JSON-friendly primitives.
function Util.jsonSafe(v)
	local t = typeof(v)
	if t == "number" or t == "string" or t == "boolean" or t == "nil" then
		return v
	elseif t == "EnumItem" then
		return tostring(v)
	elseif t == "Vector3" then
		return { x = v.X, y = v.Y, z = v.Z }
	elseif t == "Vector2" then
		return { x = v.X, y = v.Y }
	elseif t == "Color3" then
		return { r = v.R, g = v.G, b = v.B }
	elseif t == "Instance" then
		return v.Name
	elseif t == "table" then
		return v -- handled by deepJsonSafe
	end
	return tostring(v)
end

-- Recursively copy a table into a plain, JSON-safe table.
function Util.deepJsonSafe(v)
	if typeof(v) ~= "table" then
		return Util.jsonSafe(v)
	end
	local out = {}
	for k, val in pairs(v) do
		out[k] = Util.deepJsonSafe(val)
	end
	return out
end

-- Deep, order-independent equality for the plain tables we build.
function Util.deepEqual(a, b)
	if a == b then
		return true
	end
	if typeof(a) ~= "table" or typeof(b) ~= "table" then
		return false
	end
	for k, v in pairs(a) do
		if not Util.deepEqual(v, b[k]) then
			return false
		end
	end
	for k in pairs(b) do
		if a[k] == nil then
			return false
		end
	end
	return true
end

function Util.deepCopy(v)
	if typeof(v) ~= "table" then
		return v
	end
	local out = {}
	for k, val in pairs(v) do
		out[k] = Util.deepCopy(val)
	end
	return out
end

--// ---------------------------------------------------------------------------
--// Static game data — item catalogs + the level curve, used to enrich raw
--// owned-item keys with a display name / rarity / image / level. All
--// optional: if the game restructures these, trackers below fall back to
--// raw values instead of erroring.
--// ---------------------------------------------------------------------------
local StaticInfo = {}

local function tryRequireChild(parent, name)
	if not parent then
		Log.missing("static info: " .. name .. " (parent missing)")
		return nil
	end
	local ok, mod = pcall(function()
		local child = parent:WaitForChild(name, 15)
		return require(child)
	end)
	if ok then
		Log.found("static info", name)
		return mod
	end
	Log.missing("static info: " .. name)
	return nil
end

function StaticInfo.load()
	local sync = Util.safe(function()
		return ReplicatedStorage:WaitForChild("Database", 15):WaitForChild("Sync", 15)
	end)
	if not sync then
		Log.missing("Database.Sync")
	end
	-- The weapon catalog module is named "Item" in-game; Knives and Guns are
	-- both entries in it, distinguished by each entry's own ItemType field.
	StaticInfo.Weapons = tryRequireChild(sync, "Item")
	StaticInfo.Pets = tryRequireChild(sync, "Pets")
	StaticInfo.Effects = tryRequireChild(sync, "Effects")
	StaticInfo.Toys = tryRequireChild(sync, "Toys")
	StaticInfo.Emotes = tryRequireChild(sync, "Emotes")
	StaticInfo.Radios = tryRequireChild(sync, "Radios")
	-- Crafting materials + rotating event currencies (e.g. Summer 2026's
	-- "Shells", keyed SummerKey2026) — a \`Currency\` flag on the catalog
	-- entry distinguishes the two.
	StaticInfo.Materials = tryRequireChild(sync, "Materials")

	local modules = Util.safe(function()
		return ReplicatedStorage:WaitForChild("Modules", 15)
	end)
	if not modules then
		Log.missing("Modules")
	end
	StaticInfo.LevelModule = tryRequireChild(modules, "LevelModule")
end

--// ---------------------------------------------------------------------------
--// Presence (best-effort round/role state)
--// MM2 has no simple "get my current round state" query, so this listens
--// passively to remotes the client already receives and caches the latest
--// value — nothing here ever invokes anything server-side.
--// ---------------------------------------------------------------------------
local Presence = {
	InRound = false,
	Map = nil,
	Role = nil,
}

local function connectPresenceEvents()
	local gameplay = Util.safe(function()
		return ReplicatedStorage:WaitForChild("Remotes", 15):WaitForChild("Gameplay", 15)
	end)
	if not gameplay then
		Log.missing("Remotes.Gameplay (presence tracking disabled)")
		return
	end

	local function onEvent(remoteName, handler)
		local remote = gameplay:FindFirstChild(remoteName)
		if not remote then
			Log.missing("Remotes.Gameplay." .. remoteName)
			return
		end
		Util.safe(function()
			remote.OnClientEvent:Connect(function(...)
				local args = { ... }
				Util.safe(function()
					handler(table.unpack(args))
				end)
			end)
		end)
	end

	onEvent("LoadingMap", function(mapName)
		Presence.Map = tostring(mapName)
		Presence.InRound = true
	end)
	onEvent("RoundStart", function()
		Presence.InRound = true
	end)
	onEvent("GameOver", function()
		Presence.InRound = false
		Presence.Role = nil
		Presence.Map = nil
	end)
	onEvent("RoleSelect", function(role)
		if role ~= nil then
			Presence.Role = tostring(role)
		end
	end)
	onEvent("ShowRoleSelectNew", function(role)
		if role ~= nil then
			Presence.Role = tostring(role)
		end
	end)

	Log.found("presence events", "Remotes.Gameplay")
end

--// ---------------------------------------------------------------------------
--// Trackers
--// ---------------------------------------------------------------------------
local Trackers = {}

-- The one live network read per poll: MM2's own "view profile" API, called
-- with our own username. Returns the full save table (currencies, level,
-- prestige, every per-category owned/equipped item map) or nil on failure.
function Trackers.profile()
	local ok, result = pcall(function()
		return ReplicatedStorage.Remotes.Extras.GetFullInventory:InvokeServer(LocalPlayer.Name)
	end)
	if ok and typeof(result) == "table" then
		return result
	end
	Log.missing("GetFullInventory result")
	return nil
end

function Trackers.account(profile)
	local xp = tonumber(profile.NewXP) or tonumber(profile.XP) or 0
	local level, progress
	if StaticInfo.LevelModule then
		level = Util.safe(function()
			return StaticInfo.LevelModule.GetLevel(xp)
		end)
		progress = Util.safe(function()
			return StaticInfo.LevelModule.GetProgressToNextLevel(xp)
		end)
	end
	return {
		Username = Util.safe(function() return LocalPlayer.Name end),
		DisplayName = Util.safe(function() return LocalPlayer.DisplayName end),
		UserId = Util.safe(function() return LocalPlayer.UserId end),
		Coins = tonumber(profile.CoinBag) or 0,
		XP = xp,
		Progress = progress,
		Level = level,
		Prestige = tonumber(profile.Prestige) or 0,
	}
end

function Trackers.presence()
	return {
		InRound = Presence.InRound,
		Map = Presence.Map,
		Role = Presence.Role,
	}
end

-- Generic per-category enrichment: profile.<Category>.Owned is {[itemKey]=qty},
-- profile.<Category>.Equipped (when present) is {[slot]=itemKey}. Looks each
-- owned key up in the matching static catalog for its display name/rarity/
-- image; falls back to the raw key if the catalog entry is missing.
function Trackers.category(owned, equippedMap, catalog)
	local out = {}
	if typeof(owned) ~= "table" then
		return out
	end

	local equippedKeys = {}
	if typeof(equippedMap) == "table" then
		for _, key in pairs(equippedMap) do
			if typeof(key) == "string" then
				equippedKeys[key] = true
			end
		end
	end

	for key, qty in pairs(owned) do
		local def = catalog and catalog[key]
		table.insert(out, {
			Key = key,
			Name = (def and (def.Name or def.ItemName)) or key,
			ItemType = def and def.ItemType,
			Rarity = def and def.Rarity,
			Image = def and def.Image,
			Quantity = tonumber(qty) or 0,
			Equipped = equippedKeys[key] == true,
			-- Only Materials catalog entries carry this; harmless elsewhere.
			Currency = (def and def.Currency) or nil,
		})
	end
	return out
end

--// ---------------------------------------------------------------------------
--// Snapshot assembly
--// ---------------------------------------------------------------------------
local Tracker = {}
Tracker.Snapshot = {}

function Tracker.build()
	local profile = Trackers.profile()
	if not profile then
		return { SchemaVersion = 1, CapturedAt = Util.safe(function() return os.time() end), Ready = false }
	end

	return {
		SchemaVersion = 1,
		CapturedAt = Util.safe(function() return os.time() end),
		Ready = true,
		Account = Trackers.account(profile),
		Presence = Trackers.presence(),
		Weapons = Trackers.category(
			profile.Weapons and profile.Weapons.Owned,
			profile.Weapons and profile.Weapons.Equipped,
			StaticInfo.Weapons
		),
		Pets = Trackers.category(
			profile.Pets and profile.Pets.Owned,
			profile.Pets and profile.Pets.Equipped,
			StaticInfo.Pets
		),
		Effects = Trackers.category(
			profile.Effects and profile.Effects.Owned,
			profile.Effects and profile.Effects.Equipped,
			StaticInfo.Effects
		),
		Toys = Trackers.category(
			profile.Toys and profile.Toys.Owned,
			profile.Toys and profile.Toys.Equipped,
			StaticInfo.Toys
		),
		-- Emotes carry no Equipped map (there's no "equipped emote" slot).
		Emotes = Trackers.category(profile.Emotes and profile.Emotes.Owned, nil, StaticInfo.Emotes),
		Radios = Trackers.category(
			profile.Radios and profile.Radios.Owned,
			profile.Radios and profile.Radios.Equipped,
			StaticInfo.Radios
		),
		-- No Equipped map — materials/currencies aren't equippable.
		Materials = Trackers.category(profile.Materials and profile.Materials.Owned, nil, StaticInfo.Materials),
	}
end

--// ---------------------------------------------------------------------------
--// Transport
--// ---------------------------------------------------------------------------
local Transport = {}

-- Return every executor HTTP function that actually exists, in preference
-- order. We used to stop at the first non-nil candidate and give up if that
-- one threw; some executors expose more than one of these and only some
-- actually work, so now every candidate gets tried before falling through.
-- A request that never returns (server restarting mid-request) must not freeze this script: give up after
-- REQUEST_TIMEOUT seconds and treat it as a failed send, so the next cycle retries on its own.
local REQUEST_TIMEOUT = 30
local function callWithTimeout(fn, ...)
	local args, done, ok, result = table.pack(...), false, false, nil
	task.spawn(function()
		ok, result = pcall(fn, table.unpack(args, 1, args.n))
		done = true
	end)
	local started = os.clock()
	while not done and os.clock() - started < REQUEST_TIMEOUT do task.wait(0.1) end
	if not done then error("request timed out", 0) end
	if not ok then error(result, 0) end
	return result
end

local function resolveHttpRequestCandidates()
	local list = {}
	local function add(name, fn)
		if typeof(fn) == "function" then
			table.insert(list, { name = name, fn = fn })
		end
	end
	add("http_request", rawget(getfenv and getfenv() or _G, "http_request"))
	add("syn.request", syn and syn.request)
	add("http.request", http and http.request)
	add("request", rawget(_G, "request"))
	return list
end

function Transport.send(payload)
	local body = Util.safe(function()
		return HttpService:JSONEncode(payload)
	end)
	if not body then
		Log.warn("failed to JSON-encode payload")
		return false
	end

	if CONFIG.Endpoint == "" then
		Log.info("Endpoint not set; would send", #body, "bytes")
		return true
	end

	for _, candidate in ipairs(resolveHttpRequestCandidates()) do
		local ok, err = pcall(function()
			callWithTimeout(candidate.fn, {
				Url = CONFIG.Endpoint,
				Method = "POST",
				Headers = { ["Content-Type"] = "application/json" },
				Body = body,
			})
		end)
		if ok then
			Log.info("sent", #body, "bytes via", candidate.name)
			return true
		end
		Log.warn(candidate.name .. " failed:", tostring(err))
	end

	local ok, err = pcall(function()
		HttpService:PostAsync(CONFIG.Endpoint, body, Enum.HttpContentType.ApplicationJson)
	end)
	if ok then
		Log.info("sent", #body, "bytes via HttpService")
		return true
	end
	Log.warn("HttpService:PostAsync failed:", tostring(err))

	Log.warn("all transport methods failed")
	return false
end

--// ---------------------------------------------------------------------------
--// Change engine: diff, debounce, flush
--// ---------------------------------------------------------------------------
local Engine = {}
Engine._lastCheck = 0
Engine._lastSend = 0

-- 'force' sends even when nothing changed — used for the periodic heartbeat
-- so last_seen keeps getting touched while you're online but idle.
function Engine.evaluate(force)
	local fresh = Tracker.build()
	if not force and Util.deepEqual(fresh, Tracker.Snapshot) then
		return
	end
	Tracker.Snapshot = Util.deepCopy(fresh)
	if Transport.send(fresh) then
		Engine._lastSend = os.clock()
	end
end

--// ---------------------------------------------------------------------------
--// Main loop
--// Unlike a push-replicated tracker, each check here is a real server round
--// trip (GetFullInventory), so the poll cadence is deliberately more
--// conservative than a purely local-read tracker would need.
--// ---------------------------------------------------------------------------
local function main()
	if not game:IsLoaded() then
		Log.info("waiting for the game to finish loading...")
		game.Loaded:Wait()
	end

	while not LocalPlayer do
		LocalPlayer = Players.LocalPlayer
		if not LocalPlayer then
			Log.info("waiting for LocalPlayer...")
			Players.PlayerAdded:Wait()
		end
	end

	Log.info("starting for", LocalPlayer.Name, "(" .. tostring(LocalPlayer.UserId) .. ")")

	StaticInfo.load()
	connectPresenceEvents()

	-- Prime the first snapshot immediately.
	Engine.evaluate()

	RunService.Heartbeat:Connect(function()
		local now = os.clock()
		if (now - Engine._lastCheck) >= CONFIG.FlushInterval then
			Engine._lastCheck = now
			local heartbeatDue = (now - Engine._lastSend) >= CONFIG.HeartbeatInterval
			Engine.evaluate(heartbeatDue)
		end
	end)

	Log.info("running (polling every " .. CONFIG.FlushInterval .. "s)")
end

task.spawn(main)

--// Expose the module surface for external drivers / debugging consoles.
return {
	CONFIG = CONFIG,
	Tracker = Tracker,
	Trackers = Trackers,
	StaticInfo = StaticInfo,
	Presence = Presence,
	Transport = Transport,
	Engine = Engine,
}
`;function ka(e){return`-- Kirayu MM2 tracker v3\n${Oa.replace(`__INGEST_ENDPOINT__`,e)}`}var Aa=C;function ja(){let{data:e,isLoading:t}=Sa(`mm2`),n=Ca(`mm2`),r=Xi();async function i(){if(!e)return;let t=`${Aa}/api/mm2/ingest?key=${e}`;try{await navigator.clipboard.writeText(ka(t)),r.success(`Tracker v3 copied`,`Paste it into your Roblox executor while Murder Mystery 2 is open, then run it.`)}catch(e){r.error(`Couldn't copy the script`,e instanceof Error?e.message:`Allow clipboard access and try again.`)}}function a(){window.confirm(`Regenerate your tracker token?

Any script already running with the old token will stop reporting until you copy and re-paste the new one.`)&&n.mutate(void 0,{onSuccess:()=>r.success(`Token regenerated`,`Click Get script again to copy the new one.`),onError:e=>r.error(`Couldn't regenerate token`,e.message)})}return(0,O.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,O.jsx)(`button`,{onClick:i,disabled:t||!e,className:`rounded-full px-3.5 py-1.5 text-sm font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-50 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-white`,children:t?`Loading…`:`Get script`}),(0,O.jsx)(`button`,{onClick:a,disabled:n.isPending,title:`Regenerate tracker token`,"aria-label":`Regenerate tracker token`,className:`rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-50 dark:hover:bg-white/5 dark:hover:text-white`,children:`⟳`})]})}var Ma=String.raw`-- ⚙️ CONFIG
local PB_URL         = "https://demo.invalid"
local SEND_INTERVAL  = 30    -- seconds between syncs
local FORCE_INTERVAL = 300   -- force sync even if nothing changed

-- ── SERVICES ─────────────────────────────────────────────────────
local Players     = game:GetService("Players")
local RS          = game:GetService("ReplicatedStorage")
local HttpService = game:GetService("HttpService")

-- ── HTTP FUNCTION ─────────────────────────────────────────────────
local requestFunc = request
    or http_request
    or (syn      and syn.request)
    or (fluxus   and fluxus.request)
    or (krnl     and krnl.request)
    or (electron and electron.request)
    or (oxygen   and oxygen.request)

    -- A request that never returns (server restarting mid-request) must not freeze this script: give up after
    -- REQUEST_TIMEOUT seconds and treat it as a failed send, so the next cycle retries on its own.
    local REQUEST_TIMEOUT = 30
    local function callWithTimeout(fn, ...)
    	local args, done, ok, result = table.pack(...), false, false, nil
    	task.spawn(function()
    		ok, result = pcall(fn, table.unpack(args, 1, args.n))
    		done = true
    	end)
    	local started = os.clock()
    	while not done and os.clock() - started < REQUEST_TIMEOUT do task.wait(0.1) end
    	if not done then error("request timed out", 0) end
    	if not ok then error(result, 0) end
    	return result
    end

    if requestFunc then
    	local rawRequest = requestFunc
    	requestFunc = function(options)
    		local ok, response = pcall(callWithTimeout, rawRequest, options)
    		if ok then return response end
    	end
    end

-- ── HELPERS ──────────────────────────────────────────────────────
local function getISO8601()
    return os.date("!%Y-%m-%dT%H:%M:%S.000Z", os.time())
end

local LOBBY_MAP_ID = "map_lobby"

local function getMapDisplay(sharedItemData)
    local mapId = workspace:GetAttribute("MapId")
    if not mapId or mapId == LOBBY_MAP_ID then return "lobby" end
    if sharedItemData then
        local ok, item = pcall(sharedItemData.GetItem, mapId)
        if ok and item and item.Params and item.Params.Name then
            return item.Params.Name
        end
    end
    -- Fallback: map_volcanic_vengeance → "Volcanic Vengeance"
    return mapId:gsub("^map_", ""):gsub("_", " "):gsub("(%a)([%a]*)", function(a, b) return a:upper() .. b:lower() end)
end

-- ── MAIN ─────────────────────────────────────────────────────────
task.spawn(function()
    if not game:IsLoaded() then game.Loaded:Wait() end

    -- LocalPlayer is a property, not a child: WaitForChild can never find it.
    local LP = Players.LocalPlayer
    while not LP do
        Players:GetPropertyChangedSignal("LocalPlayer"):Wait()
        LP = Players.LocalPlayer
    end

    local pGui = LP:WaitForChild("PlayerGui", 60)
    if not pGui then return warn("[PB] No PlayerGui") end

    pGui:WaitForChild("GameGui", 300)
    if not LP.Character then LP.CharacterAdded:Wait() end

    -- ── CONFIG SCRAPE (names + images, runs once at startup) ──────
    local IMAGE_FIELDS = { "Old__Image", "Image", "Thumbnail", "Icon", "ImageId", "AssetId", "Img" }
    local NameCache  = {}
    local ImageCache = {}

    local function extractImage(data)
        for _, f in ipairs(IMAGE_FIELDS) do
            local v = data[f]
            if v then
                local s = tostring(v)
                if s:find("^rbxassetid://") then return s end
                if tonumber(s) then return "rbxassetid://" .. s end
            end
        end
    end

    local function scrapeFolder(folder)
        if not folder then return end
        local list = folder:GetChildren()
        for i, m in ipairs(list) do
            if m:IsA("ModuleScript") then
                local ok, d = pcall(require, m)
                if ok and type(d) == "table" then
                    if d.Name then NameCache[m.Name] = d.Name end
                    local img = extractImage(d)
                    if img then ImageCache[m.Name] = img end
                end
            end
            if i % 25 == 0 then task.wait() end
        end
    end

    local ok, ItemData = pcall(function()
        return pGui
            :WaitForChild("LogicHolder", 30)
            :WaitForChild("ClientLoader", 30)
            :WaitForChild("SharedConfig", 30)
            :WaitForChild("ItemData", 30)
    end)

    if ok and ItemData then
        local UnitsFolder = ItemData:FindFirstChild("Units")
        if UnitsFolder then
            scrapeFolder(UnitsFolder:FindFirstChild("Configs"))
        end
        for _, obj in ipairs(ItemData:GetDescendants()) do
            if obj:IsA("ModuleScript") and obj.Name:find("^dp_") then
                local ok2, d = pcall(require, obj)
                if ok2 and type(d) == "table" then
                    if d.Name then NameCache[obj.Name] = d.Name end
                    local img = extractImage(d)
                    if img then ImageCache[obj.Name] = img end
                end
            end
        end
        print("[PB] Config scrape done.")
    else
        warn("[PB] ItemData not found - names/images will be IDs only")
    end

    -- Load SharedItemData for map name resolution
    local sharedItemData = nil
    pcall(function()
        local cl = pGui:WaitForChild("LogicHolder", 5):WaitForChild("ClientLoader", 5)
        sharedItemData = require(cl:WaitForChild("Modules", 5):WaitForChild("SharedItemData", 5))
    end)

    -- ── PB HELPERS ────────────────────────────────────────────────
    local JSON_HEADERS = { ["Content-Type"] = "application/json", ["X-Kirayu-Key"] = "__GTD_KEY__" }
    local pbRecordId = nil

    local function pbGet(path)
        local res = requestFunc({ Url = PB_URL .. path, Method = "GET", Headers = JSON_HEADERS })
        if res and res.StatusCode == 200 then
            local ok2, data = pcall(HttpService.JSONDecode, HttpService, res.Body)
            if ok2 then return data end
        elseif res then
            warn("[PB GET] " .. tostring(res.StatusCode) .. " " .. tostring(res.Body):sub(1,120))
        end
        return nil
    end

    local function pbPost(path, body)
        local res = requestFunc({ Url = PB_URL .. path, Method = "POST", Headers = JSON_HEADERS, Body = HttpService:JSONEncode(body) })
        if res and res.StatusCode ~= 200 then
            warn("[PB POST] " .. tostring(res.StatusCode) .. " " .. tostring(res.Body):sub(1,120))
        end
        return res
    end

    local function pbPatch(path, body)
        local res = requestFunc({ Url = PB_URL .. path, Method = "PATCH", Headers = JSON_HEADERS, Body = HttpService:JSONEncode(body) })
        if res and res.StatusCode ~= 200 then
            warn("[PB PATCH] " .. tostring(res.StatusCode) .. " " .. tostring(res.Body):sub(1,120))
        end
        return res
    end

    local function ensureRecord(username)
        if pbRecordId then return pbRecordId end
        local filter = HttpService:UrlEncode("(username='" .. username .. "')")
        local data = pbGet("/api/collections/gtd_accounts/records?filter=" .. filter)
        if data and data.items and data.items[1] then
            pbRecordId = data.items[1].id
        end
        return pbRecordId
    end

    print("[PB] Ready:", LP.Name)

    -- ── DEDUP STATE ───────────────────────────────────────────────
    local lastPayloadKey = ""
    local lastForcedSync = 0

    -- ── READ UPVALUE ──────────────────────────────────────────────
    local function readPlayerData()
        if not (getconnections and getupvalues) then return nil end
        local re = RS:FindFirstChild("RemoteEvents")
        if not re then return nil end

        for _, evtName in ipairs({ "LoadPlayerData", "UpdatePlayerData", "UpdateUnitInventory" }) do
            local evt = re:FindFirstChild(evtName)
            if not evt then continue end
            for _, conn in ipairs(getconnections(evt.OnClientEvent)) do
                if not conn.Function then continue end
                local ok2, uvs = pcall(getupvalues, conn.Function)
                if not ok2 then continue end
                for _, uv in pairs(uvs) do
                    if type(uv) ~= "table" then continue end
                    local inv = rawget(uv, "Inventory")
                    if type(inv) ~= "table" then continue end
                    return {
                        Inventory   = inv,
                        Seeds       = rawget(uv, "Seeds"),
                        LuckyBlocks = rawget(uv, "LuckyBlocks"),
                        Boosts      = rawget(uv, "Boosts"),
                        GamePasses  = rawget(uv, "GamePasses"),
                    }
                end
            end
        end
        return nil
    end

    -- ── SEND DATA ─────────────────────────────────────────────────
    local function sendData()
        if not requestFunc then return end

        local data = readPlayerData()
        if not data then
            warn("[PB] Could not read player data upvalue")
            return
        end

        -- Build inventory (all items with names + images)
        local itemDict  = {}
        local itemOrder = {}
        for _, e in pairs(data.Inventory) do
            if type(e) == "table" and type(e.ItemData) == "table" then
                local id  = e.ItemData.ID
                local amt = tonumber(e.Amount) or 0
                if type(id) == "string" and amt > 0 then
                    if not itemDict[id] then
                        itemDict[id] = {
                            id    = id,
                            name  = NameCache[id]  or id,
                            image = ImageCache[id] or "",
                            count = 0,
                        }
                        table.insert(itemOrder, id)
                    end
                    itemDict[id].count = itemDict[id].count + amt
                end
            end
        end

        local units    = {}
        local allItems = {}
        for _, id in ipairs(itemOrder) do
            local item = itemDict[id]
            table.insert(allItems, item)
            if id:find("^unit_") and id ~= "unit_more" then
                table.insert(units, item)
            end
        end

        local seeds       = math.floor(tonumber(data.Seeds)       or 0)
        local luckyBlocks = math.floor(tonumber(data.LuckyBlocks) or 0)
        local candy       = math.floor(tonumber(data.CurrencyHalloween26) or 0) -- Corn Candy

        local x2Seeds, x3Speed = false, false
        local gp = type(data.GamePasses) == "table" and data.GamePasses or {}
        for k, v in pairs(gp) do
            if v then
                local kl = tostring(k):lower()
                -- actual keys: gp_double_seeds, gp_gamespeed_3
                if kl:find("double_seed") or kl:find("2x") or kl:find("doubleseed") or kl:find("x2seed") or kl:find("seedmultip") then x2Seeds = true end
                if kl:find("gamespeed_3") or kl:find("speed_3") or kl:find("3x") or kl:find("triplespeed") or kl:find("x3speed") or kl:find("speedmultip") then x3Speed = true end
            end
        end

        local stateStr = getMapDisplay(sharedItemData)

        local invKey = ""
        for _, item in ipairs(units) do invKey = invKey .. item.id .. "=" .. item.count .. ";" end
        local payloadKey = stateStr .. "|" .. seeds .. "|" .. candy .. "|" .. luckyBlocks .. "|" .. invKey

        local now       = os.time()
        local forceSync = (now - lastForcedSync) >= FORCE_INTERVAL
        if payloadKey == lastPayloadKey and not forceSync then return end
        if forceSync then lastForcedSync = now end

        local body = {
            username     = LP.Name,
            seeds        = seeds,
            lucky_blocks = luckyBlocks,
            candy        = candy,
            units        = #units,
            lobby        = stateStr,
            status       = "online",
            x2_seeds     = x2Seeds,
            x3_speed     = x3Speed,
            inventory    = allItems,
        }

        local rid = ensureRecord(LP.Name)
        local res
        if rid then
            res = pbPatch("/api/collections/gtd_accounts/records/" .. rid, body)
        else
            local createRes = pbPost("/api/collections/gtd_accounts/records", body)
            if createRes and createRes.StatusCode == 200 then
                local ok2, created = pcall(HttpService.JSONDecode, HttpService, createRes.Body)
                if ok2 and created and created.id then
                    pbRecordId = created.id
                end
            end
            res = createRes
        end

        if res and res.StatusCode and res.StatusCode >= 200 and res.StatusCode < 300 then
            lastPayloadKey = payloadKey
            print(string.format("[PB] Synced: %s | seeds: %d | lb: %d | units: %d | %s",
                LP.Name, seeds, luckyBlocks, #units, stateStr))
        else
            if res and res.StatusCode == 404 then pbRecordId = nil end
        end
    end

    -- ── LOOP ──────────────────────────────────────────────────────
    pcall(sendData)
    while true do
        task.wait(SEND_INTERVAL)
        local ok2, err = pcall(sendData)
        if not ok2 then warn("[PB] Loop error:", err) end
    end
end)
`;function Na(e){return fe(Ma).replaceAll(`__GTD_KEY__`,e)}var Pa=String.raw`local CONFIG = {
	Map = "Volcanic Vengeance",
	Difficulty = "Insane",
	Speed = "Highest Available",

	AutoJoin = true,
	AutoEquip = true,

	Macro = "InsaneVolcano",
	MacroAutoPlay = true,
	MacroMode = "money",

	PerformanceMode = true,

	-- Hard cap on lobby permanent-shop purchases per unit, applied on top
	-- of the unit's own SeedsBuyLimit. Every attempt past the real cap is a
	-- refused purchase - which is what gets accounts banned.
	LobbyShopMaxPerUnit = 3,

	Tracker = true,
}

local Players           = game:GetService("Players")
local CollectionService = game:GetService("CollectionService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Workspace         = game:GetService("Workspace")
local HttpService       = game:GetService("HttpService")
local GuiService        = game:GetService("GuiService")
local Lighting          = game:GetService("Lighting")

print("[Kirayu Headless] Bootstrap: waiting for game to load...")
if not game:IsLoaded() then
	game.Loaded:Wait()
end

print("[Kirayu Headless] Bootstrap: waiting for LocalPlayer...")
local LocalPlayer = Players.LocalPlayer
while not LocalPlayer do
	Players:GetPropertyChangedSignal("LocalPlayer"):Wait()
	LocalPlayer = Players.LocalPlayer
end
print("[Kirayu Headless] Bootstrap: LocalPlayer ready (" .. LocalPlayer.Name .. ")")

local VirtualUser = game:GetService("VirtualUser")

local function resetIdleTimer()
	pcall(function()
		VirtualUser:CaptureController()
		VirtualUser:ClickButton2(Vector2.new())
	end)
end

LocalPlayer.Idled:Connect(resetIdleTimer)

task.spawn(function()
	while true do
		task.wait(180)
		resetIdleTimer()
	end
end)

print("[Kirayu Headless] Bootstrap: waiting for RemoteFunctions...")
local RemoteFunctions = ReplicatedStorage:WaitForChild("RemoteFunctions")

local function waitForChain(root, timeout, ...)
	local node = root
	for _, name in ipairs({ ... }) do
		if not node then
			return nil
		end
		node = node:WaitForChild(name, timeout)
	end
	return node
end

local PlayerGui = LocalPlayer:WaitForChild("PlayerGui")
local MapIdChanged = Workspace:GetAttributeChangedSignal("MapId")

local LOBBY_MAP_ID = "map_lobby"

local function isInActiveMatch()
	local mapId = Workspace:GetAttribute("MapId")
	return mapId ~= nil and mapId ~= LOBBY_MAP_ID
end

local currentActionText = ""

-- Set by ApplyTradeConfig() when a per-account auto_trade flag flips on;
-- checked at AutoJoin/macro-trigger decision points so trading pauses the
-- farm without any loop having to poll it.
local FarmPaused = false
local GTD_PLACE_ID = 108533757090220 -- Garden Tower Defense (confirmed via summon_remote.lua)

print("[Kirayu Headless] Bootstrap: waiting for LogicHolder/ClientLoader/Modules (up to 45s)...")
local ModulesFolder = waitForChain(PlayerGui, 15, "LogicHolder", "ClientLoader", "Modules")
print("[Kirayu Headless] Bootstrap: Modules folder " .. (ModulesFolder and "found" or "NOT FOUND"))

print("[Kirayu Headless] Bootstrap: waiting for unit remotes...")
local RF_PlaceUnit           = RemoteFunctions:WaitForChild("PlaceUnit")
local RF_UpgradeUnit         = RemoteFunctions:WaitForChild("UpgradeUnit")
local RF_SellUnit            = RemoteFunctions:WaitForChild("SellUnit")
local RF_ChangeTickSpeed     = RemoteFunctions:WaitForChild("ChangeTickSpeed")
local RF_ActivateUnitAbility = RemoteFunctions:WaitForChild("ActivateUnitAbility")
local RF_RestartGame = RemoteFunctions:FindFirstChild("RestartGame")

print("[Kirayu Headless] Booting - Map=" .. tostring(CONFIG.Map) .. " Difficulty=" .. tostring(CONFIG.Difficulty)
	.. " Macro=" .. tostring(CONFIG.Macro))

local SAVE_ROOT = "kirayu/GardenTowerDefense"

local function ensureFolderPath(path)
	local built = nil
	for segment in path:gmatch("[^/]+") do
		built = built and (built .. "/" .. segment) or segment
		pcall(function()
			if not isfolder(built) then
				makefolder(built)
			end
		end)
	end
end

ensureFolderPath(SAVE_ROOT)

local DIFFICULTIES_HIGH_TO_LOW = {
	"dif_hell",
	"dif_apocalypse",
	"dif_impossible",
	"dif_insane",
	"dif_hard",
	"dif_normal",
	"dif_easy",
}

local DIFFICULTY_LABELS = {
	dif_hell       = "Hell",
	dif_apocalypse = "Apocalypse",
	dif_impossible = "Impossible",
	dif_insane     = "Insane",
	dif_hard       = "Hard",
	dif_normal     = "Normal",
	dif_easy       = "Easy",
}

local HIGHEST_LABEL = "Highest Available"
local DIFFICULTY_LABEL_TO_ID = {}
local DIFFICULTY_ID_SET = {}
for _, id in ipairs(DIFFICULTIES_HIGH_TO_LOW) do
	DIFFICULTY_LABEL_TO_ID[DIFFICULTY_LABELS[id]] = id
	DIFFICULTY_ID_SET[id] = true
end

local LAST_DIFFICULTY_FILE = SAVE_ROOT .. "/LastDifficulty.txt"

local function rememberChosenDifficulty(difficulty)
	if difficulty then
		pcall(function()
			writefile(LAST_DIFFICULTY_FILE, difficulty)
		end)
	end
end

local function getRememberedDifficulty()
	local ok, data = pcall(function()
		if isfile(LAST_DIFFICULTY_FILE) then
			return readfile(LAST_DIFFICULTY_FILE)
		end
		return nil
	end)
	if ok and type(data) == "string" and data ~= "" then
		return data
	end
	return nil
end

local function safeRequire(moduleScript)
	local ok, result = pcall(require, moduleScript)
	if ok then
		return result
	end
	return nil
end

local SharedItemData = ModulesFolder and safeRequire(ModulesFolder:FindFirstChild("SharedItemData")) or nil

local function buildMapList()
	local list = {}
	if SharedItemData then
		for _, v in pairs(SharedItemData.GetCategory("Maps")) do
			local p = v.Params
			if not (p.IsLobby or p.IsDungeon or p.IsPVP or p.NoSandbox or p.IsAdminArena) then
				list[p.Name] = v.ID
			end
		end
	end
	return list
end

local MapList = buildMapList()

local function resolveMapId(name)
	local mapId = MapList[name]
	if not mapId then
		MapList = buildMapList()
		mapId = MapList[name]
	end
	return mapId
end

local State = {
	SelectedMap = CONFIG.Map,
	SelectedDifficulty = (CONFIG.Difficulty ~= HIGHEST_LABEL) and DIFFICULTY_LABEL_TO_ID[CONFIG.Difficulty] or nil,
	PreferredSpeed = CONFIG.Speed,
}

if not MapList[State.SelectedMap] then
	warn("[Kirayu Headless] CONFIG.Map '" .. tostring(State.SelectedMap) .. "' doesn't match any live map name.")
end
if CONFIG.Difficulty ~= HIGHEST_LABEL and not State.SelectedDifficulty then
	warn("[Kirayu Headless] CONFIG.Difficulty '" .. tostring(CONFIG.Difficulty) .. "' isn't recognized - falling back to Highest Available.")
end

local function buildDifficultyOrder()
	local startIdx = State.SelectedDifficulty
		and table.find(DIFFICULTIES_HIGH_TO_LOW, State.SelectedDifficulty) or 1
	local order = {}
	for i = startIdx, #DIFFICULTIES_HIGH_TO_LOW do
		order[#order + 1] = DIFFICULTIES_HIGH_TO_LOW[i]
	end
	return order
end

local AUTO_EQUIP_UNIT_IDS = { "unit_trident", "unit_rafflesia", "unit_meteor_plant", "unit_orb_lobber", "unit_water_cannon" } -- every unit type the InsaneVolcano macro places
local AUTO_EQUIP_UNIT_SET = {}
for _, id in ipairs(AUTO_EQUIP_UNIT_IDS) do
	AUTO_EQUIP_UNIT_SET[id] = true
end

local ClientDataHandler = ModulesFolder and safeRequire(ModulesFolder:FindFirstChild("ClientDataHandler"))
local RF_SetUnitEquipped = RemoteFunctions:FindFirstChild("SetUnitEquipped")

local function getInventory()
	if not ClientDataHandler then
		return nil
	end
	local ok, inventory = pcall(ClientDataHandler.GetValue, "Inventory")
	return (ok and type(inventory) == "table") and inventory or nil
end

local function findInventoryKeyForUnit(unitId)
	local inventory = getInventory()
	if not inventory then
		return nil
	end
	for key, item in pairs(inventory) do
		if type(item) == "table" and item.ItemData and item.ItemData.ID == unitId then
			return key, item.Equipped == true
		end
	end
	return nil
end

local function findUnequippableSlot()
	local inventory = getInventory()
	if not inventory then
		return nil
	end
	for key, item in pairs(inventory) do
		if type(item) == "table" and item.Equipped and item.ItemData and not AUTO_EQUIP_UNIT_SET[item.ItemData.ID] then
			return key
		end
	end
	return nil
end

local function ensureAutoEquipUnits()
	if not (ClientDataHandler and RF_SetUnitEquipped) then
		return
	end
	pcall(ClientDataHandler.WaitForDataToLoad)

	for _, unitId in ipairs(AUTO_EQUIP_UNIT_IDS) do
		local key, equipped = findInventoryKeyForUnit(unitId)
		if key and not equipped then
			for _ = 1, 5 do
				pcall(RF_SetUnitEquipped.InvokeServer, RF_SetUnitEquipped, key, true, {})
				local start = tick()
				local confirmed = false
				while tick() - start < 2 do
					local _, nowEquipped = findInventoryKeyForUnit(unitId)
					if nowEquipped then
						confirmed = true
						break
					end
					task.wait(0.2)
				end
				if confirmed then
					break
				end

				local freeSlot = findUnequippableSlot()
				if freeSlot then
					pcall(RF_SetUnitEquipped.InvokeServer, RF_SetUnitEquipped, freeSlot, false, {})
					task.wait(0.3)
				else
					break
				end
			end
		end
	end
end

local TRACKER_URL = "https://demo.invalid"
local TRACKER_FORCE_INTERVAL = 120
local TRACKER_FALLBACK_INTERVAL = 15

-- A request that never returns (server restarting mid-request) must not freeze this script: give up after
-- REQUEST_TIMEOUT seconds and treat it as a failed send, so the next cycle retries on its own.
local REQUEST_TIMEOUT = 30
local function callWithTimeout(fn, ...)
	local args, done, ok, result = table.pack(...), false, false, nil
	task.spawn(function()
		ok, result = pcall(fn, table.unpack(args, 1, args.n))
		done = true
	end)
	local started = os.clock()
	while not done and os.clock() - started < REQUEST_TIMEOUT do task.wait(0.1) end
	if not done then error("request timed out", 0) end
	if not ok then error(result, 0) end
	return result
end

local trackerRequestFunc = request
if trackerRequestFunc then
	local rawRequest = trackerRequestFunc
	trackerRequestFunc = function(options)
		local ok, response = pcall(callWithTimeout, rawRequest, options)
		if ok then return response end
	end
end
	or http_request
	or (syn and syn.request)
	or (fluxus and fluxus.request)
	or (krnl and krnl.request)
	or (electron and electron.request)
	or (oxygen and oxygen.request)

local TrackerNameCache = {}
local TrackerImageCache = {}

local function trackerExtractImage(data)
	for _, f in ipairs({ "Old__Image", "Image", "Thumbnail", "Icon", "ImageId", "AssetId", "Img" }) do
		local v = data[f]
		if v then
			local s = tostring(v)
			if s:find("^rbxassetid://") then
				return s
			end
			if tonumber(s) then
				return "rbxassetid://" .. s
			end
		end
	end
end

local function trackerScrapeFolder(folder)
	if not folder then
		return
	end
	local list = folder:GetChildren()
	for i, m in ipairs(list) do
		if m:IsA("ModuleScript") then
			local ok, d = pcall(require, m)
			if ok and type(d) == "table" then
				if d.Name then
					TrackerNameCache[m.Name] = d.Name
				end
				local img = trackerExtractImage(d)
				if img then
					TrackerImageCache[m.Name] = img
				end
			end
		end
		if i % 5 == 0 then
			task.wait()
		end
	end
end

if CONFIG.Tracker then
	task.spawn(function()
		local ClientLoader = ModulesFolder and ModulesFolder.Parent
		local ItemDataFolder = ClientLoader and ClientLoader:FindFirstChild("SharedConfig")
		ItemDataFolder = ItemDataFolder and ItemDataFolder:FindFirstChild("ItemData")
		if not ItemDataFolder then
			return
		end
		local UnitsFolder = ItemDataFolder:FindFirstChild("Units")
		if UnitsFolder then
			trackerScrapeFolder(UnitsFolder:FindFirstChild("Configs"))
		end
		local descendants = ItemDataFolder:GetDescendants()
		for i, obj in ipairs(descendants) do
			if obj:IsA("ModuleScript") and obj.Name:find("^dp_") then
				local ok2, d = pcall(require, obj)
				if ok2 and type(d) == "table" then
					if d.Name then
						TrackerNameCache[obj.Name] = d.Name
					end
					local img = trackerExtractImage(d)
					if img then
						TrackerImageCache[obj.Name] = img
					end
				end
			end
			if i % 25 == 0 then
				task.wait()
			end
		end
	end)
end

local TRACKER_JSON_HEADERS = { ["Content-Type"] = "application/json", ["X-Kirayu-Key"] = "__GTD_KEY__" }
local trackerRecordId = nil

local function trackerGet(path)
	if not trackerRequestFunc then
		return nil
	end
	local res = trackerRequestFunc({ Url = TRACKER_URL .. path, Method = "GET", Headers = TRACKER_JSON_HEADERS })
	if res and res.StatusCode == 200 then
		local ok, data = pcall(HttpService.JSONDecode, HttpService, res.Body)
		if ok then
			return data
		end
	end
	return nil
end

local function trackerWrite(method, path, body)
	if not trackerRequestFunc then
		return nil
	end
	return trackerRequestFunc({ Url = TRACKER_URL .. path, Method = method, Headers = TRACKER_JSON_HEADERS, Body = HttpService:JSONEncode(body) })
end

local function trackerEnsureRecord(username)
	if trackerRecordId then
		return trackerRecordId
	end
	local filter = HttpService:UrlEncode("(username='" .. username .. "')")
	local data = trackerGet("/api/collections/gtd_accounts/records?filter=" .. filter)
	if data and data.items and data.items[1] then
		trackerRecordId = data.items[1].id
	end
	return trackerRecordId
end

local trackerLastPayloadKey = ""
local trackerLastForcedSync = 0

local function getTrackerMapDisplay()
	local mapId = Workspace:GetAttribute("MapId")
	if not mapId or mapId == LOBBY_MAP_ID then
		return "lobby"
	end
	if SharedItemData then
		local ok, item = pcall(SharedItemData.GetItem, mapId)
		if ok and item and item.Params and item.Params.Name then
			return item.Params.Name
		end
	end
	return mapId:gsub("^map_", ""):gsub("_", " "):gsub("(%a)([%a]*)", function(a, b)
		return a:upper() .. b:lower()
	end)
end

local function hasGamePass(...)
	if not ClientDataHandler then
		return false
	end
	local ok, gp = pcall(ClientDataHandler.GetValue, "GamePasses")
	if not (ok and type(gp) == "table") then
		return false
	end
	local needles = { ... }
	for k, v in pairs(gp) do
		if v then
			local kl = tostring(k):lower()
			for _, needle in ipairs(needles) do
				if kl:find(needle) then
					return true
				end
			end
		end
	end
	return false
end

local function syncTracker()
	if not (CONFIG.Tracker and trackerRequestFunc and ClientDataHandler) then
		return
	end

	pcall(ClientDataHandler.WaitForDataToLoad)
	local inventory = getInventory()
	if not inventory then
		return
	end
	local _, seedsRaw = pcall(ClientDataHandler.GetValue, "Seeds")
	local _, luckyRaw = pcall(ClientDataHandler.GetValue, "LuckyBlocks")
	local _, candyRaw = pcall(ClientDataHandler.GetValue, "CurrencyHalloween26") -- Corn Candy

	local itemDict = {}
	local itemOrder = {}
	for _, e in pairs(inventory) do
		if type(e) == "table" and type(e.ItemData) == "table" then
			local id = e.ItemData.ID
			local amt = tonumber(e.Amount) or 0
			if type(id) == "string" and amt > 0 then
				if not itemDict[id] then
					if not TrackerImageCache[id] and SharedItemData then
						local okItem, item = pcall(SharedItemData.GetItem, id)
						if okItem and item and item.Params then
							local img = trackerExtractImage(item.Params)
							if img then
								TrackerImageCache[id] = img
							end
						end
					end
					itemDict[id] = {
						id = id,
						name = TrackerNameCache[id] or id,
						image = TrackerImageCache[id] or "",
						count = 0,
					}
					table.insert(itemOrder, id)
				end
				itemDict[id].count = itemDict[id].count + amt
			end
		end
	end

	local units = {}
	local allItems = {}
	for _, id in ipairs(itemOrder) do
		local item = itemDict[id]
		table.insert(allItems, item)
		if id:find("^unit_") and id ~= "unit_more" then
			table.insert(units, item)
		end
	end

	local seeds = math.floor(tonumber(seedsRaw) or 0)
	local luckyBlocks = math.floor(tonumber(luckyRaw) or 0)
	local candy = math.floor(tonumber(candyRaw) or 0)

	local x2Seeds = hasGamePass("double_seed", "2x", "doubleseed", "x2seed", "seedmultip")
	local x3Speed = hasGamePass("gamespeed_3", "speed_3", "3x", "triplespeed", "x3speed", "speedmultip")

	local stateStr = getTrackerMapDisplay()

	local invKey = ""
	for _, item in ipairs(units) do
		invKey = invKey .. item.id .. "=" .. item.count .. ";"
	end
	local payloadKey = stateStr .. "|" .. seeds .. "|" .. candy .. "|" .. luckyBlocks .. "|" .. invKey .. "|" .. currentActionText

	local now = os.time()
	local forceSync = (now - trackerLastForcedSync) >= TRACKER_FORCE_INTERVAL
	if payloadKey == trackerLastPayloadKey and not forceSync then
		return
	end
	if forceSync then
		trackerLastForcedSync = now
	end

	local body = {
		username = LocalPlayer.Name,
		seeds = seeds,
		lucky_blocks = luckyBlocks,
		candy = candy,
		units = #units,
		lobby = stateStr,
		status = "online",
		action = currentActionText,
		x2_seeds = x2Seeds,
		x3_speed = x3Speed,
		inventory = allItems,
	}

	local rid = trackerEnsureRecord(LocalPlayer.Name)
	local res
	if rid then
		res = trackerWrite("PATCH", "/api/collections/gtd_accounts/records/" .. rid, body)
	else
		local createRes = trackerWrite("POST", "/api/collections/gtd_accounts/records", body)
		if createRes and createRes.StatusCode == 200 then
			local ok2, created = pcall(HttpService.JSONDecode, HttpService, createRes.Body)
			if ok2 and created and created.id then
				trackerRecordId = created.id
			end
		end
		res = createRes
	end

	if res and res.StatusCode and res.StatusCode >= 200 and res.StatusCode < 300 then
		trackerLastPayloadKey = payloadKey
	elseif res and res.StatusCode == 404 then
		trackerRecordId = nil
	end
end

if CONFIG.Tracker then
	task.spawn(function()
		pcall(syncTracker)
		while true do
			task.wait(TRACKER_FALLBACK_INTERVAL)
			pcall(syncTracker)
		end
	end)
end

local function isAllowedMap(lobby, mapId)
	if lobby:GetAttribute("Mode") ~= nil then
		return false
	end
	local allowed = lobby:GetAttribute("AllowedMaps")
	if not allowed then
		return true
	end
	for id in string.gmatch(allowed, "[^;]+") do
		if id == mapId then
			return true
		end
	end
	return false
end

local function getEntryPart(lobby)
	local cage = lobby:FindFirstChild("Cage")
	if cage then
		local part = cage:FindFirstChildWhichIsA("BasePart")
		if part then
			return part
		end
	end
	return lobby:FindFirstChild("Detector") or lobby.PrimaryPart
end

local function getHumanoidRootPart(timeout)
	local start = tick()
	while tick() - start < (timeout or 5) do
		local character = LocalPlayer.Character
		local hrp = character and character:FindFirstChild("HumanoidRootPart")
		if hrp then
			return hrp
		end
		task.wait(0.2)
	end
	return nil
end

local function teleportInto(lobby)
	local hrp = getHumanoidRootPart(5)
	local part = lobby and lobby.Parent and getEntryPart(lobby)
	if not (hrp and part) then
		return false
	end
	hrp.CFrame = part.CFrame + Vector3.new(0, 3, 0)
	return true
end

local function waitForLobbyId(timeout)
	local start = tick()
	while tick() - start < (timeout or 5) do
		local id = LocalPlayer:GetAttribute("LobbyId")
		if id then
			return id
		end
		task.wait(0.25)
	end
	return nil
end

local function getGameLobbiesByTag()
	return CollectionService:GetTagged("GameLobby")
end

local function getGameLobbiesByHierarchy()
	local lobbies = {}
	local mapFolder = Workspace:FindFirstChild("Map")
	if mapFolder then
		for _, d in ipairs(mapFolder:GetDescendants()) do
			if d:IsA("Model") and d.Name == "GameLobby" then
				table.insert(lobbies, d)
			end
		end
	end
	return lobbies
end

local function getGameLobbies()
	local lobbies = getGameLobbiesByTag()
	if #lobbies == 0 then
		lobbies = getGameLobbiesByHierarchy()
	end
	return lobbies
end

local function findEmptySpotForMap(mapId)
	for _, lobby in ipairs(getGameLobbies()) do
		if lobby.Parent
			and not lobby:GetAttribute("MapId")
			and not lobby:GetAttribute("IsPvP")
			and not lobby:GetAttribute("IsTeleporter")
			and lobby:GetAttribute("CanPickMap")
			and isAllowedMap(lobby, mapId)
			and (lobby:GetAttribute("Players") or 0) < (lobby:GetAttribute("MaxPlayers") or 1) then
			return lobby
		end
	end
	return nil
end

local function invokeAndConfirm(remoteName, args, confirmFn, attempts)
	attempts = attempts or 3
	for _ = 1, attempts do
		local remote = RemoteFunctions:FindFirstChild(remoteName)
		if remote then
			pcall(remote.InvokeServer, remote, table.unpack(args))
			local start = tick()
			while tick() - start < 3 do
				local ok, confirmed = pcall(confirmFn)
				if ok and confirmed then
					return true
				end
				task.wait(0.2)
			end
		else
			task.wait(0.5)
		end
	end
	local ok, confirmed = pcall(confirmFn)
	return ok and confirmed or false
end

local function setLobbyDifficulty(spot, lobbyId, mapId)
	local remote = RemoteFunctions:FindFirstChild("LobbySetMap_" .. lobbyId)
	if not remote then
		return nil
	end

	for _, difficulty in ipairs(buildDifficultyOrder()) do
		if not spot.Parent then
			return nil
		end
		local before = spot:GetAttribute("ChosenDifficulty")
		pcall(remote.InvokeServer, remote, mapId, difficulty, false)

		local start = tick()
		while tick() - start < 1.0 do
			if not spot.Parent then
				return nil
			end
			if spot:GetAttribute("MapId") == mapId then
				local applied = spot:GetAttribute("ChosenDifficulty")
				if applied == difficulty then
					return applied
				end
				if applied and applied ~= before and DIFFICULTY_ID_SET[applied] then
					return applied
				end
			end
			task.wait(0.1)
		end
	end
	return nil
end

local function hostLobby(mapId, autoStart)
	local spot
	for _ = 1, 3 do
		spot = findEmptySpotForMap(mapId)
		if spot and teleportInto(spot) then
			break
		end
		spot = nil
		task.wait(0.5)
	end
	if not spot then
		return false
	end

	local lobbyId = waitForLobbyId(5)
	if not lobbyId then
		return false
	end

	local chosen = setLobbyDifficulty(spot, lobbyId, mapId)
	if not chosen then
		return false
	end

	rememberChosenDifficulty(chosen)

	local playersConfirmed = invokeAndConfirm(
		"LobbySetMaxPlayers_" .. lobbyId,
		{ 1 },
		function()
			return spot.Parent and spot:GetAttribute("MaxPlayers") == 1
		end
	)
	if not playersConfirmed then
		return false, chosen
	end

	if autoStart then
		invokeAndConfirm("StartLobby_" .. lobbyId, {}, function()
			return true
		end, 1)
	end

	return true, chosen
end

local function getCurrentLocation()
	local mapId = Workspace:GetAttribute("MapId")
	if not mapId or mapId == LOBBY_MAP_ID then
		return "Lobby", nil
	end
	local name = mapId
	if SharedItemData then
		local ok2, item = pcall(SharedItemData.GetItem, mapId)
		if ok2 and item and item.Params and item.Params.Name then
			name = item.Params.Name
		end
	end
	return "Map: " .. name, mapId
end

local GUIModule = waitForChain(PlayerGui, 10, "LogicHolder", "ClientLoader", "Plugins", "UserInterface", "GUI")
local GUI = GUIModule and safeRequire(GUIModule)

local function closeUnitViewer()
	if not GUI then
		return
	end
	pcall(GUI.CloseMenu, "UnitViewer")
end

local function clickGui(button)
	if not button then
		return
	end
	-- firesignal(button.Activated) is intentionally not used here: buttons
	-- whose handler yields (e.g. makes a server round trip, like the trade
	-- "Add" button) throw "ButtonBindError - attempt to yield across
	-- metamethod/C-call boundary" from the game's own UI framework when
	-- fired that way, aborting the click before it completes. A real
	-- VirtualInputManager click goes through the normal engine input
	-- pipeline instead, so the handler yields normally.
	local ok, VirtualInputManager = pcall(game.GetService, game, "VirtualInputManager")
	if ok and VirtualInputManager then
		pcall(function()
			-- AbsolutePosition excludes the topbar GuiInset, but
			-- SendMouseButtonEvent expects true screen coordinates - without
			-- adding the inset, every click here lands off-target.
			local inset = GuiService:GetGuiInset()
			local center = button.AbsolutePosition + button.AbsoluteSize / 2 + inset
			VirtualInputManager:SendMouseButtonEvent(center.X, center.Y, 0, true, game, 1)
			VirtualInputManager:SendMouseButtonEvent(center.X, center.Y, 0, false, game, 1)
		end)
	end
end

-- Scrolls a child into the ScrollingFrame's visible viewport before it's
-- clicked. ScrollingFrame clips descendants outside the viewport, and that
-- clip also blocks input hit-testing, not just rendering - so a
-- VirtualInputManager click computed from AbsolutePosition lands on nothing
-- if the item is currently scrolled out of view (observed: inventory units
-- only got added once manually scrolled into sight first).
local function ScrollIntoView(scrollingFrame, child)
	local framePos = scrollingFrame.AbsolutePosition
	local frameSize = scrollingFrame.AbsoluteSize
	local relY = child.AbsolutePosition.Y - framePos.Y

	if relY < 0 then
		scrollingFrame.CanvasPosition = Vector2.new(scrollingFrame.CanvasPosition.X, scrollingFrame.CanvasPosition.Y + relY - 10)
		task.wait(0.1)
	elseif relY + child.AbsoluteSize.Y > frameSize.Y then
		scrollingFrame.CanvasPosition = Vector2.new(scrollingFrame.CanvasPosition.X, scrollingFrame.CanvasPosition.Y + (relY + child.AbsoluteSize.Y - frameSize.Y) + 10)
		task.wait(0.1)
	end
end

local SPEED_VALUES = { ["x1"] = 1, ["x2"] = 2, ["x3"] = 3 }

local cachedWaveControls, cachedWaveControlsMapId = nil, nil

local function getWaveControls()
	local mapId = Workspace:GetAttribute("MapId")
	if cachedWaveControls and cachedWaveControlsMapId == mapId and cachedWaveControls.Parent then
		return cachedWaveControls
	end
	local waveControls = PlayerGui:FindFirstChild("GameGuiNoInset")
	waveControls = waveControls and waveControls:FindFirstChild("Screen")
	waveControls = waveControls and waveControls:FindFirstChild("Top")
	waveControls = waveControls and waveControls:FindFirstChild("WaveControls")
	cachedWaveControls = waveControls
	cachedWaveControlsMapId = mapId
	return waveControls
end

local function applyAutoSkipAndMaxSpeed()
	local waveControls = getWaveControls()
	if waveControls then
		local autoSkip = waveControls:FindFirstChild("AutoSkip")
		local autoSkipTitle = autoSkip and autoSkip:FindFirstChild("Title")
		if autoSkipTitle and autoSkipTitle.Text ~= "Auto Skip: On" then
			clickGui(autoSkip)
		end
	end

	local hasX3 = hasGamePass("gamespeed_3", "speed_3", "3x", "triplespeed", "x3speed", "speedmultip")
	local target = SPEED_VALUES[State.PreferredSpeed] or (hasX3 and 3 or 2)
	if Workspace:GetAttribute("TickSpeed") ~= target then
		pcall(RF_ChangeTickSpeed.InvokeServer, RF_ChangeTickSpeed, target)
	end
end

task.spawn(function()
	while true do
		if isInActiveMatch() then
			pcall(applyAutoSkipAndMaxSpeed)
		end
		task.wait(6)
	end
end)

local PERF_LIGHTING_EFFECT_NAMES = { "Bloom", "SunRays", "ColorCorrection" }

local PerfMode = {
	enabled = false,
	entitiesConn = nil,
	savedGlobalShadows = nil,
	hudManuallyHidden = false,
}

local function setModelHidden(root, hidden)
	local modifier = hidden and 1 or 0
	for _, d in ipairs(root:GetDescendants()) do
		if d:IsA("BasePart") then
			d.LocalTransparencyModifier = modifier
		elseif d:IsA("ParticleEmitter") or d:IsA("Trail") or d:IsA("Beam") then
			d.Enabled = not hidden
		end
	end
end

local function setEntitiesHidden(entitiesFolder, hidden)
	for _, model in ipairs(entitiesFolder:GetChildren()) do
		if model:IsA("Model") then
			pcall(setModelHidden, model, hidden)
		end
	end
end

local function getMapFolders()
	local map = Workspace:FindFirstChild("Map")
	return map and map:FindFirstChild("Entities"), map and map:FindFirstChild("Model")
end

local function refreshPerformanceStripping()
	if not (PerfMode.enabled and isInActiveMatch()) then
		return
	end

	local entitiesFolder, decorFolder = getMapFolders()

	if decorFolder then
		pcall(setModelHidden, decorFolder, true)
	end

	if PerfMode.entitiesConn then
		PerfMode.entitiesConn:Disconnect()
		PerfMode.entitiesConn = nil
	end
	if entitiesFolder then
		setEntitiesHidden(entitiesFolder, true)
		PerfMode.entitiesConn = entitiesFolder.ChildAdded:Connect(function(child)
			if PerfMode.enabled and child:IsA("Model") then
				pcall(setModelHidden, child, true)
			end
		end)
	end
end

local function restorePerformanceStripping()
	local entitiesFolder, decorFolder = getMapFolders()
	if decorFolder then
		pcall(setModelHidden, decorFolder, false)
	end
	if entitiesFolder then
		setEntitiesHidden(entitiesFolder, false)
	end
end

local DIM_TRANSPARENCY = 0
local DIM_DISPLAY_ORDER = 150
local HUD_DISPLAY_ORDER = 200
local EYE_DISPLAY_ORDER = 210

local function newScreenGui(name, order)
	local gui = Instance.new("ScreenGui")
	gui.Name = name
	gui.ResetOnSpawn = false
	gui.IgnoreGuiInset = true
	gui.DisplayOrder = order
	return gui
end

local DimGui, DimFrame
local function ensureDimGui()
	if DimGui then
		return
	end
	DimGui = newScreenGui("PerfModeDim", DIM_DISPLAY_ORDER)

	DimFrame = Instance.new("Frame")
	DimFrame.Name = "Dim"
	DimFrame.Size = UDim2.fromScale(1, 1)
	DimFrame.BackgroundColor3 = Color3.new(0, 0, 0)
	DimFrame.BackgroundTransparency = DIM_TRANSPARENCY
	DimFrame.BorderSizePixel = 0
	DimFrame.Active = false
	DimFrame.Visible = false
	DimFrame.Parent = DimGui

	DimGui.Parent = PlayerGui
end

local RunStats = {
	startClock = nil,
	startSeeds = nil,
}

local function formatNumber(n)
	n = math.floor(n or 0)
	local sign = n < 0 and "-" or ""
	local digits = tostring(math.abs(n)):reverse():gsub("(%d%d%d)", "%1,"):reverse():gsub("^,", "")
	return sign .. digits
end

local function formatDuration(totalSeconds)
	totalSeconds = math.floor(totalSeconds)
	local hours = math.floor(totalSeconds / 3600)
	local minutes = math.floor((totalSeconds % 3600) / 60)
	local seconds = totalSeconds % 60
	if hours > 0 then
		return string.format("%d:%02d:%02d", hours, minutes, seconds)
	end
	return string.format("%d:%02d", minutes, seconds)
end

local function getSeeds()
	local ok, v = pcall(ClientDataHandler.GetValue, "Seeds")
	return (ok and type(v) == "number") and v or 0
end

task.spawn(function()
	while not isInActiveMatch() do
		task.wait(1)
	end
	RunStats.startClock = os.clock()
	RunStats.startSeeds = getSeeds()
end)

local HUD_SEEDS_ICON = "rbxassetid://81971356726927"
local HUD_TEXT_COLOR = Color3.new(1, 1, 1)
local HUD_STROKE_COLOR = Color3.new(0, 0, 0)
local HUD_GAINED_COLOR = Color3.fromRGB(150, 255, 150)

local function applyHudTextStyle(label, size, color)
	label.Font = Enum.Font.Cartoon
	label.TextSize = size
	label.TextColor3 = color
	label.TextXAlignment = Enum.TextXAlignment.Left
	local stroke = Instance.new("UIStroke")
	stroke.Color = HUD_STROKE_COLOR
	stroke.Thickness = 3
	stroke.Parent = label
end

local function newIconLabel(name, image, size, parent)
	local icon = Instance.new("ImageLabel")
	icon.Name = name
	icon.BackgroundTransparency = 1
	icon.Size = UDim2.fromOffset(size, size)
	icon.Image = image
	icon.Parent = parent
	local ratio = Instance.new("UIAspectRatioConstraint")
	ratio.AspectRatio = 1
	ratio.Parent = icon
	return icon
end

local HudGui, HudPanel, HudNameText, HudMapText, HudRuntimeText, HudSeedsText, HudGainedText, HudLogText
local function ensureHud()
	if HudGui then
		return
	end
	HudGui = newScreenGui("KirayuHub", HUD_DISPLAY_ORDER)

	HudPanel = Instance.new("Frame")
	HudPanel.Name = "Panel"
	HudPanel.BackgroundTransparency = 1
	local topInset = select(1, GuiService:GetGuiInset()).Y
	HudPanel.AnchorPoint = Vector2.new(0.5, 0.5)
	HudPanel.Position = UDim2.new(0.5, 0, 0.42, topInset)
	HudPanel.Size = UDim2.fromOffset(0, 0)
	HudPanel.AutomaticSize = Enum.AutomaticSize.XY
	HudPanel.Visible = false
	HudPanel.Parent = HudGui

	local mainLayout = Instance.new("UIListLayout")
	mainLayout.Padding = UDim.new(0, 10)
	mainLayout.SortOrder = Enum.SortOrder.LayoutOrder
	mainLayout.HorizontalAlignment = Enum.HorizontalAlignment.Center
	mainLayout.Parent = HudPanel

	HudNameText = Instance.new("TextLabel")
	HudNameText.Name = "PlayerName"
	HudNameText.BackgroundTransparency = 1
	HudNameText.Size = UDim2.fromOffset(0, 26)
	HudNameText.AutomaticSize = Enum.AutomaticSize.X
	HudNameText.LayoutOrder = 0
	HudNameText.Parent = HudPanel
	applyHudTextStyle(HudNameText, 22, HUD_TEXT_COLOR)
	HudNameText.TextXAlignment = Enum.TextXAlignment.Center

	HudMapText = Instance.new("TextLabel")
	HudMapText.Name = "Map"
	HudMapText.BackgroundTransparency = 1
	HudMapText.Size = UDim2.fromOffset(0, 26)
	HudMapText.AutomaticSize = Enum.AutomaticSize.X
	HudMapText.LayoutOrder = 1
	HudMapText.Parent = HudPanel
	applyHudTextStyle(HudMapText, 22, HUD_TEXT_COLOR)
	HudMapText.TextXAlignment = Enum.TextXAlignment.Center

	local seedsRow = Instance.new("Frame")
	seedsRow.Name = "SeedsRow"
	seedsRow.BackgroundTransparency = 1
	seedsRow.Size = UDim2.fromOffset(0, 0)
	seedsRow.AutomaticSize = Enum.AutomaticSize.XY
	seedsRow.LayoutOrder = 2
	seedsRow.Parent = HudPanel
	local seedsRowLayout = Instance.new("UIListLayout")
	seedsRowLayout.FillDirection = Enum.FillDirection.Horizontal
	seedsRowLayout.VerticalAlignment = Enum.VerticalAlignment.Center
	seedsRowLayout.Padding = UDim.new(0, 6)
	seedsRowLayout.SortOrder = Enum.SortOrder.LayoutOrder
	seedsRowLayout.Parent = seedsRow
	local seedsIcon = newIconLabel("Icon", HUD_SEEDS_ICON, 50, seedsRow)
	seedsIcon.LayoutOrder = 0
	HudSeedsText = Instance.new("TextLabel")
	HudSeedsText.Name = "Text"
	HudSeedsText.BackgroundTransparency = 1
	HudSeedsText.Size = UDim2.fromOffset(0, 50)
	HudSeedsText.AutomaticSize = Enum.AutomaticSize.X
	HudSeedsText.LayoutOrder = 1
	HudSeedsText.Parent = seedsRow
	applyHudTextStyle(HudSeedsText, 36, HUD_TEXT_COLOR)

	HudGainedText = Instance.new("TextLabel")
	HudGainedText.Name = "Gained"
	HudGainedText.BackgroundTransparency = 1
	HudGainedText.Size = UDim2.fromOffset(0, 50)
	HudGainedText.AutomaticSize = Enum.AutomaticSize.X
	HudGainedText.LayoutOrder = 2
	HudGainedText.Parent = seedsRow
	applyHudTextStyle(HudGainedText, 36, HUD_GAINED_COLOR)

	HudRuntimeText = Instance.new("TextLabel")
	HudRuntimeText.Name = "Runtime"
	HudRuntimeText.BackgroundTransparency = 1
	HudRuntimeText.Size = UDim2.fromOffset(0, 26)
	HudRuntimeText.AutomaticSize = Enum.AutomaticSize.X
	HudRuntimeText.LayoutOrder = 3
	HudRuntimeText.Parent = HudPanel
	applyHudTextStyle(HudRuntimeText, 22, HUD_TEXT_COLOR)
	HudRuntimeText.TextXAlignment = Enum.TextXAlignment.Center

	HudLogText = Instance.new("TextLabel")
	HudLogText.Name = "Status"
	HudLogText.BackgroundTransparency = 1
	HudLogText.Size = UDim2.fromOffset(0, 0)
	HudLogText.AutomaticSize = Enum.AutomaticSize.XY
	HudLogText.LayoutOrder = 4
	HudLogText.TextWrapped = false
	HudLogText.Parent = HudPanel
	applyHudTextStyle(HudLogText, 16, Color3.fromRGB(190, 190, 190))
	HudLogText.TextXAlignment = Enum.TextXAlignment.Center

	HudGui.Parent = PlayerGui
end

local hudStatusBase = ""
local hudStatusAnimated = false

local function pushHudLog(msg)
	local base, hits = msg:gsub("%.%.%.$", "")
	hudStatusBase = base
	hudStatusAnimated = hits > 0
	currentActionText = base
	if HudLogText then
		HudLogText.Text = hudStatusAnimated and (hudStatusBase .. "...") or hudStatusBase
	end
	-- syncTracker walks the entire inventory on every call and pushHudLog
	-- fires on lots of small state changes. Throttled here; the periodic
	-- tracker loop (15s) still catches anything this skips.
	if tick() - (RunStats.lastHudLogSyncAt or 0) > 2 then
		RunStats.lastHudLogSyncAt = tick()
		pcall(syncTracker)
	end
end

task.spawn(function()
	local dotCount = 3
	while true do
		task.wait(0.4)
		if hudStatusAnimated and HudLogText then
			dotCount = (dotCount % 3) + 1
			HudLogText.Text = hudStatusBase .. string.rep(".", dotCount)
		end
	end
end)

local EyeGui, EyeButton
local refreshPerfVisibility

local function ensureEyeButton()
	if EyeGui then
		return
	end
	EyeGui = newScreenGui("KirayuHubEyeToggle", EYE_DISPLAY_ORDER)
	EyeGui.Enabled = false

	local topInset = select(1, GuiService:GetGuiInset()).Y

	EyeButton = Instance.new("TextButton")
	EyeButton.Name = "EyeToggle"
	EyeButton.AnchorPoint = Vector2.new(1, 0)
	EyeButton.Position = UDim2.new(1, -14, 0, topInset + 14)
	EyeButton.Size = UDim2.fromOffset(38, 38)
	EyeButton.BackgroundColor3 = Color3.new(0, 0, 0)
	EyeButton.BackgroundTransparency = 0.4
	EyeButton.AutoButtonColor = false
	EyeButton.Font = Enum.Font.SourceSansBold
	EyeButton.TextSize = 20
	EyeButton.TextColor3 = Color3.new(1, 1, 1)
	EyeButton.Text = "\240\159\145\129"
	EyeButton.Parent = EyeGui

	local corner = Instance.new("UICorner")
	corner.CornerRadius = UDim.new(1, 0)
	corner.Parent = EyeButton

	EyeButton.Activated:Connect(function()
		PerfMode.hudManuallyHidden = not PerfMode.hudManuallyHidden
		refreshPerfVisibility()
	end)

	EyeGui.Parent = PlayerGui
end

refreshPerfVisibility = function()
	local shouldShow = PerfMode.enabled and isInActiveMatch() and not PerfMode.hudManuallyHidden
	if DimFrame then
		DimFrame.Visible = shouldShow
	end
	if HudPanel then
		HudPanel.Visible = shouldShow
	end
	if EyeButton then
		EyeButton.Text = PerfMode.hudManuallyHidden and "\240\159\153\136" or "\240\159\145\129"
	end
end

local function refreshHud()
	if not (HudPanel and HudPanel.Visible) then
		return
	end

	local seeds = getSeeds()

	HudNameText.Text = LocalPlayer.Name
	HudMapText.Text = getCurrentLocation()
	HudSeedsText.Text = formatNumber(seeds)
	HudRuntimeText.Text = RunStats.startClock and formatDuration(os.clock() - RunStats.startClock) or "--"

	if RunStats.startSeeds then
		local delta = seeds - RunStats.startSeeds
		HudGainedText.Text = "(" .. (delta >= 0 and "+" or "") .. formatNumber(delta) .. ")"
	else
		HudGainedText.Text = "(+0)"
	end
end

task.spawn(function()
	while true do
		pcall(refreshHud)
		task.wait(2)
	end
end)

local function applyPerformanceEffects()
	if not (PerfMode.enabled and isInActiveMatch()) then
		return
	end
	refreshPerformanceStripping()
	for _, name in ipairs(PERF_LIGHTING_EFFECT_NAMES) do
		local fx = Lighting:FindFirstChild(name)
		if fx then
			fx.Enabled = false
		end
	end
	if PerfMode.savedGlobalShadows == nil then
		PerfMode.savedGlobalShadows = Lighting.GlobalShadows
	end
	Lighting.GlobalShadows = false
	ensureDimGui()
	ensureHud()
	ensureEyeButton()
	EyeGui.Enabled = true
	refreshPerfVisibility()
	refreshHud()
end

local function onMapExited()
	restorePerformanceStripping()
	for _, name in ipairs(PERF_LIGHTING_EFFECT_NAMES) do
		local fx = Lighting:FindFirstChild(name)
		if fx then
			fx.Enabled = true
		end
	end
	if PerfMode.savedGlobalShadows ~= nil then
		Lighting.GlobalShadows = PerfMode.savedGlobalShadows
	end
	if DimFrame then
		DimFrame.Visible = false
	end
	if HudPanel then
		HudPanel.Visible = false
	end
	if EyeGui then
		EyeGui.Enabled = false
	end
end

local function setPerformanceMode(on)
	PerfMode.enabled = on
	if on then
		applyPerformanceEffects()
	else
		if PerfMode.entitiesConn then
			PerfMode.entitiesConn:Disconnect()
			PerfMode.entitiesConn = nil
		end
		onMapExited()
	end
end

task.spawn(function()
	while true do
		MapIdChanged:Wait()
		local ok, err = pcall(function()
			if isInActiveMatch() then
				if PerfMode.enabled then
					task.wait(0.5)
					applyPerformanceEffects()
				end
			else
				if PerfMode.entitiesConn then
					PerfMode.entitiesConn:Disconnect()
					PerfMode.entitiesConn = nil
				end
				onMapExited()
			end
		end)
		if not ok then
			warn("[Kirayu Headless] Performance mode watcher error (recovered): " .. tostring(err))
		end
	end
end)

if CONFIG.PerformanceMode then
	setPerformanceMode(true)
end

task.spawn(function()
	while true do
		pcall(function()
			local gui = PlayerGui:FindFirstChild("CutsceneSkip")
			local btn = gui and gui:FindFirstChild("Cancel")
			if btn then
				task.wait(0.5)
				if btn.Parent then
					clickGui(btn)
				end
			end
		end)
		task.wait(1)
	end
end)

local function pickDifficultyVoteButton(itemsFrame)
	if not State.SelectedDifficulty then
		local remembered = getRememberedDifficulty()
		if remembered then
			local btn = itemsFrame:FindFirstChild(remembered)
			if btn and not btn.IsLocked.Visible then
				return btn
			end
		end
	end
	for _, id in ipairs(buildDifficultyOrder()) do
		local btn = itemsFrame:FindFirstChild(id)
		if btn and not btn.IsLocked.Visible then
			return btn
		end
	end
	return nil
end

local function voteDifficulty(itemsFrame)
	local remote = RemoteFunctions:FindFirstChild("PlaceDifficultyVote")
	if remote then
		local order = {}
		local seen = {}
		if not State.SelectedDifficulty then
			local remembered = getRememberedDifficulty()
			if remembered then
				table.insert(order, remembered)
				seen[remembered] = true
			end
		end
		for _, id in ipairs(buildDifficultyOrder()) do
			if not seen[id] then
				table.insert(order, id)
			end
		end

		for _, difficulty in ipairs(order) do
			local ok, result = pcall(remote.InvokeServer, remote, difficulty)
			if ok and result ~= false then
				return true
			end
		end
		return false
	end

	local btn = pickDifficultyVoteButton(itemsFrame)
	if btn then
		clickGui(btn)
		return true
	end
	return false
end

local onMatchRestarted = nil

local function probeDifficultyVote()
	local dv = PlayerGui.GameGui.Screen.Middle.DifficultyVote
	return dv.Visible, dv.Items.Frame.Items.Items
end

local function probeGameEnd()
	local gameEnd = PlayerGui.GameGui.Screen.Middle.GameEnd
	local frame = gameEnd.Items.Frame
	local outcome = "Match"
	if frame.Defeat.Visible then
		outcome = "Defeat"
	elseif frame.Victory.Visible then
		outcome = "Victory"
	elseif frame.Tie.Visible then
		outcome = "Tie"
	end
	return gameEnd.Visible, frame.Actions.Items.Again, outcome
end

task.spawn(function()
	local RETRY_INTERVAL = 0.35
	local RESTART_SETTLE_DELAY = 0.5
	local lastDifficultyPickAttempt = 0
	local lastRestartAttempt = 0
	local wasOutcomeVisible = false
	local outcomeVisibleSince = nil
	local hasLoggedRestarting = false
	local lastStuckWarn = 0
	while true do
		task.wait(0.15)

		local ok, err = pcall(function()
			closeUnitViewer()
			local okDv, dvVisible, itemsFrame = pcall(probeDifficultyVote)
			if okDv and dvVisible then
				if tick() - lastDifficultyPickAttempt > RETRY_INTERVAL then
					voteDifficulty(itemsFrame)
					lastDifficultyPickAttempt = tick()
				end
			else
				lastDifficultyPickAttempt = 0
			end

			local okGe, outcomeVisible, again, outcomeType = pcall(probeGameEnd)
			outcomeVisible = okGe and outcomeVisible or false

			if outcomeVisible then
				if not outcomeVisibleSince then
					outcomeVisibleSince = tick()
					hasLoggedRestarting = false
					pushHudLog((outcomeType or "Match") .. " - waiting for UI...")
				end

				local settled = tick() - outcomeVisibleSince >= RESTART_SETTLE_DELAY
				if settled then
					if not hasLoggedRestarting then
						pushHudLog("Restarting...")
						hasLoggedRestarting = true
					end
					if tick() - lastRestartAttempt > RETRY_INTERVAL then
						if RF_RestartGame then
							pcall(RF_RestartGame.InvokeServer, RF_RestartGame)
						end
						clickGui(again)
						lastRestartAttempt = tick()
					end
				end

				if tick() - outcomeVisibleSince > 10 and tick() - lastStuckWarn > 10 then
					warn("[Kirayu Headless] Outcome screen has stayed visible for " .. math.floor(tick() - outcomeVisibleSince) .. "s despite repeated 'Again' clicks - the click likely isn't registering on this executor.")
					pushHudLog("Stuck on outcome screen (" .. math.floor(tick() - outcomeVisibleSince) .. "s)")
					lastStuckWarn = tick()
				end
			else
				lastRestartAttempt = 0
				outcomeVisibleSince = nil
				hasLoggedRestarting = false
				if wasOutcomeVisible and onMatchRestarted then
					onMatchRestarted()
				end
			end
			wasOutcomeVisible = outcomeVisible
		end)
		if not ok then
			warn("[Kirayu Headless] Restart loop error (recovered): " .. tostring(err))
		end
	end
end)

local Macro = {
	events = {},
	playing = false,
	autoLoop = false,
	mode = CONFIG.MacroMode == "money" and "money" or "time",
}

local function shallowCopy(t)
	local out = {}
	for k, v in pairs(t) do
		out[k] = v
	end
	return out
end

local ACTION_RETRY_TIMEOUT = 60

local function attemptAction(remote, getArgs)
	local start = tick()
	local ok, success, resultId
	repeat
		local args = getArgs()
		ok, success, resultId = pcall(remote.InvokeServer, remote, table.unpack(args))
		if ok and success then
			return ok, success, resultId
		end
		task.wait(0.1)
	until not Macro.playing or tick() - start > ACTION_RETRY_TIMEOUT
	return ok, success, resultId
end

local JITTER_MIN_STUDS = 2
local JITTER_MAX_STUDS = 6

local function jitterPlacementArgs(args)
	local payload = args[2]
	if not (type(payload) == "table" and typeof(payload.CF) == "CFrame") then
		return args
	end
	local angle = math.random() * math.pi * 2
	local magnitude = JITTER_MIN_STUDS + math.random() * (JITTER_MAX_STUDS - JITTER_MIN_STUDS)
	local offset = Vector3.new(math.cos(angle) * magnitude, 0, math.sin(angle) * magnitude)

	local jitteredPayload = shallowCopy(payload)
	jitteredPayload.CF = payload.CF + offset

	local jitteredArgs = shallowCopy(args)
	jitteredArgs[2] = jitteredPayload
	return jitteredArgs
end

local function playMacro()
	if Macro.playing or #Macro.events == 0 then
		return
	end
	Macro.playing = true
	pushHudLog("Playing macro (" .. #Macro.events .. " actions)...")
	task.spawn(function()
		local ok, err = pcall(function()
		local lastT = 0
		local idRemap = {}
		for _, ev in ipairs(Macro.events) do
			if not Macro.playing then
				break
			end

			local remote = (ev.action == "Place" and RF_PlaceUnit)
				or (ev.action == "Upgrade" and RF_UpgradeUnit)
				or (ev.action == "Ability" and RF_ActivateUnitAbility)
				or RF_SellUnit

			local getArgs
			if ev.action == "Place" then
				getArgs = function()
					return jitterPlacementArgs(ev.args)
				end
			else
				local args = ev.args
				if args[1] ~= nil and idRemap[args[1]] ~= nil then
					args = shallowCopy(args)
					args[1] = idRemap[args[1]]
				end
				getArgs = function()
					return args
				end
			end

			if Macro.mode ~= "money" then
				local delay = ev.t - lastT
				if delay > 0 then
					task.wait(delay)
				end
			end

			local actionOk, success, resultId = attemptAction(remote, getArgs)
			lastT = ev.t

			if actionOk and ev.action == "Place" and success and ev.placedId ~= nil then
				idRemap[ev.placedId] = resultId
			end
		end
		end)
		closeUnitViewer()
		if not ok then
			warn("[Kirayu Headless] Macro playback error (recovered): " .. tostring(err))
			pushHudLog("Macro error (recovered)")
		else
			pushHudLog("Macro finished")
		end
		Macro.playing = false
	end)
end

local function decodePayload(payload)
	local info = {}
	for k, v in pairs(payload) do
		if k == "CF" and type(v) == "table" then
			info[k] = CFrame.new(table.unpack(v))
		elseif type(v) == "table" and #v == 3 then
			info[k] = Vector3.new(v[1], v[2], v[3])
		else
			info[k] = v
		end
	end
	return info
end

local function loadMacroFromJSON(jsonText)
	local ok, data = pcall(function()
		return HttpService:JSONDecode(jsonText)
	end)
	if not (ok and type(data) == "table" and type(data.actions) == "table") then
		return false, "Corrupt or unrecognized macro data"
	end

	local loaded = {}
	for _, a in ipairs(data.actions) do
		if a.type == "place" then
			table.insert(loaded, {
				t = a.gameTime or 0,
				action = "Place",
				args = { a.unitName, decodePayload(a.payload or {}) },
				placedId = tonumber(a.placedId),
				wave = a.wave,
			})
		elseif a.type == "upgrade" and a.placedId then
			table.insert(loaded, {
				t = a.gameTime or 0,
				action = "Upgrade",
				args = { tonumber(a.placedId) },
				wave = a.wave,
			})
		elseif a.type == "delete" and a.placedId then
			table.insert(loaded, {
				t = a.gameTime or 0,
				action = "Delete",
				args = { tonumber(a.placedId) },
				wave = a.wave,
			})
		elseif a.type == "ability" and a.placedId then
			table.insert(loaded, {
				t = a.gameTime or 0,
				action = "Ability",
				args = { tonumber(a.placedId) },
				wave = a.wave,
			})
		end
	end
	Macro.events = loaded
	return true
end

local EMBEDDED_MACRO_JSON = [==[
{
  "game": "GardenTowerDefense",
  "version": 1,
  "actions": [
    {
      "type": "place",
      "unitName": "unit_trident",
      "placedId": "405",
      "gameTime": 8.600484399999914,
      "wave": 1,
      "cost": 500,
      "costSource": "data",
      "payload": {
        "CF": [118.7294921875, -31.568737030029297, -61.21843719482422, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [118.7294921875, -31.568737030029297, -61.21843719482422],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_trident",
      "placedId": "415",
      "gameTime": 19.715460199999143,
      "wave": 2,
      "cost": 500,
      "costSource": "data",
      "payload": {
        "CF": [119.17703247070312, -31.568737030029297, -80.2462387084961, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [119.17703247070312, -31.568737030029297, -80.2462387084961],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_trident",
      "placedId": "422",
      "gameTime": 29.16502330000003,
      "wave": 3,
      "cost": 500,
      "costSource": "data",
      "payload": {
        "CF": [126.37179565429688, -31.568737030029297, -78.64552307128906, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [126.37179565429688, -31.568737030029297, -78.64552307128906],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "405",
      "upgradeIndex": 1,
      "gameTime": 32.065103299999464,
      "wave": 4,
      "cost": 700,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "405",
      "upgradeIndex": 2,
      "gameTime": 34.88174769999932,
      "wave": 4,
      "cost": 1050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "405",
      "upgradeIndex": 3,
      "gameTime": 41.46488150000005,
      "wave": 5,
      "cost": 1275,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "405",
      "upgradeIndex": 4,
      "gameTime": 44.43232779999926,
      "wave": 5,
      "cost": 1500,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "422",
      "upgradeIndex": 1,
      "gameTime": 48.881432199999836,
      "wave": 6,
      "cost": 700,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "422",
      "upgradeIndex": 2,
      "gameTime": 49.998134699999355,
      "wave": 6,
      "cost": 1050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "422",
      "upgradeIndex": 3,
      "gameTime": 54.063746799998626,
      "wave": 6,
      "cost": 1275,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "422",
      "upgradeIndex": 4,
      "gameTime": 60.0632988999987,
      "wave": 7,
      "cost": 1500,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "415",
      "upgradeIndex": 1,
      "gameTime": 62.064266999999745,
      "wave": 8,
      "cost": 700,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "415",
      "upgradeIndex": 2,
      "gameTime": 62.44678879999992,
      "wave": 8,
      "cost": 1050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "415",
      "upgradeIndex": 3,
      "gameTime": 62.98074850000012,
      "wave": 8,
      "cost": 1275,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "415",
      "upgradeIndex": 4,
      "gameTime": 64.23042559999885,
      "wave": 8,
      "cost": 1500,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_rafflesia",
      "placedId": "494",
      "gameTime": 66.74691079999866,
      "wave": 8,
      "cost": 1250,
      "costSource": "data",
      "payload": {
        "CF": [99.86353302001953, -31.318737030029297, -58.6021728515625, -1, 0, -0, -0, 1, -0, -0, 0, -1],
        "DistanceAlongPath": 5.42242431640625,
        "PathIndex": 1,
        "Position": [99.86353302001953, -31.318737030029297, -58.6021728515625],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_rafflesia",
      "placedId": "510",
      "gameTime": 75.596669999999,
      "wave": 10,
      "cost": 1250,
      "costSource": "data",
      "payload": {
        "CF": [99.86353302001953, -31.318737030029297, -58.70353698730469, -1, 0, -0, -0, 1, -0, -0, 0, -1],
        "DistanceAlongPath": 5.5237884521484375,
        "PathIndex": 1,
        "Position": [99.86353302001953, -31.318737030029297, -58.70353698730469],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_meteor_plant",
      "placedId": "514",
      "gameTime": 82.86351139999897,
      "wave": 11,
      "cost": 4300,
      "costSource": "data",
      "payload": {
        "CF": [108.48301696777344, -31.568735122680664, -80.78898620605469, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [108.48301696777344, -31.568735122680664, -80.78898620605469],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_meteor_plant",
      "placedId": "539",
      "gameTime": 92.71247810000023,
      "wave": 12,
      "cost": 4300,
      "costSource": "data",
      "payload": {
        "CF": [110.36369323730469, -31.568737030029297, -62.26122283935547, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [110.36369323730469, -31.568737030029297, -62.26122283935547],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_meteor_plant",
      "placedId": "570",
      "gameTime": 104.5290002999991,
      "wave": 13,
      "cost": 4300,
      "costSource": "data",
      "payload": {
        "CF": [106.34942626953125, -31.568737030029297, -88.16889953613281, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [106.34942626953125, -31.568737030029297, -88.16889953613281],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_rafflesia",
      "placedId": "494",
      "upgradeIndex": 1,
      "gameTime": 107.67863659999966,
      "wave": 14,
      "cost": 8000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_rafflesia",
      "placedId": "510",
      "upgradeIndex": 1,
      "gameTime": 110.51210339999852,
      "wave": 14,
      "cost": 8000,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_rafflesia",
      "placedId": "585",
      "gameTime": 112.34447379999983,
      "wave": 14,
      "cost": 1250,
      "costSource": "data",
      "payload": {
        "CF": [99.86353302001953, -31.318737030029297, -59.49779510498047, -1, 0, -0, -0, 1, -0, -0, 0, -1],
        "DistanceAlongPath": 6.318046569824219,
        "PathIndex": 1,
        "Position": [99.86353302001953, -31.318737030029297, -59.49779510498047],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_rafflesia",
      "placedId": "585",
      "upgradeIndex": 1,
      "gameTime": 113.41239869999845,
      "wave": 15,
      "cost": 8000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "539",
      "upgradeIndex": 1,
      "gameTime": 115.61157209999874,
      "wave": 15,
      "cost": 7200,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "539",
      "upgradeIndex": 2,
      "gameTime": 117.49518929999977,
      "wave": 15,
      "cost": 11750,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "539",
      "upgradeIndex": 3,
      "gameTime": 122.81248049999886,
      "wave": 16,
      "cost": 17000,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_rafflesia",
      "placedId": "595",
      "gameTime": 126.32748579999861,
      "wave": 17,
      "cost": 1250,
      "costSource": "data",
      "payload": {
        "CF": [99.86353302001953, -31.318737030029297, -58.60199737548828, -1, 0, -0, -0, 1, -0, -0, 0, -1],
        "DistanceAlongPath": 5.422248840332031,
        "PathIndex": 1,
        "Position": [99.86353302001953, -31.318737030029297, -58.60199737548828],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_rafflesia",
      "placedId": "595",
      "upgradeIndex": 1,
      "gameTime": 127.4782340999991,
      "wave": 17,
      "cost": 8000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "539",
      "upgradeIndex": 4,
      "gameTime": 133.39475409999977,
      "wave": 18,
      "cost": 23000,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_rafflesia",
      "placedId": "616",
      "gameTime": 135.16183499999897,
      "wave": 18,
      "cost": 1250,
      "costSource": "data",
      "payload": {
        "CF": [99.86353302001953, -31.318737030029297, -58.607940673828125, -1, 0, -0, -0, 1, -0, -0, 0, -1],
        "DistanceAlongPath": 5.428192138671875,
        "PathIndex": 1,
        "Position": [99.86353302001953, -31.318737030029297, -58.607940673828125],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_rafflesia",
      "placedId": "616",
      "upgradeIndex": 1,
      "gameTime": 138.02678860000015,
      "wave": 19,
      "cost": 8000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "514",
      "upgradeIndex": 1,
      "gameTime": 140.67794199999844,
      "wave": 19,
      "cost": 7200,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "514",
      "upgradeIndex": 2,
      "gameTime": 141.31181419999848,
      "wave": 19,
      "cost": 11750,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "514",
      "upgradeIndex": 3,
      "gameTime": 143.76043449999997,
      "wave": 19,
      "cost": 17000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "514",
      "upgradeIndex": 4,
      "gameTime": 149.49403410000014,
      "wave": 20,
      "cost": 23000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "570",
      "upgradeIndex": 1,
      "gameTime": 151.96070789999976,
      "wave": 20,
      "cost": 7200,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "570",
      "upgradeIndex": 2,
      "gameTime": 152.52782789999947,
      "wave": 20,
      "cost": 11750,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "570",
      "upgradeIndex": 3,
      "gameTime": 156.81077599999844,
      "wave": 21,
      "cost": 17000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "570",
      "upgradeIndex": 4,
      "gameTime": 161.59284130000015,
      "wave": 22,
      "cost": 23000,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_orb_lobber",
      "placedId": "687",
      "gameTime": 167.95987579999928,
      "wave": 23,
      "cost": 5600,
      "costSource": "data",
      "payload": {
        "CF": [100.83149719238281, -31.56873893737793, -76.98130798339844, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [100.83149719238281, -31.56873893737793, -76.98130798339844],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "687",
      "upgradeIndex": 1,
      "gameTime": 168.74335189999874,
      "wave": 23,
      "cost": 10000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "687",
      "upgradeIndex": 2,
      "gameTime": 169.29240889999892,
      "wave": 23,
      "cost": 14800,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "687",
      "upgradeIndex": 3,
      "gameTime": 170.16001009999854,
      "wave": 23,
      "cost": 19050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "687",
      "upgradeIndex": 4,
      "gameTime": 171.10998800000016,
      "wave": 23,
      "cost": 24500,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_orb_lobber",
      "placedId": "696",
      "gameTime": 175.7098748999997,
      "wave": 24,
      "cost": 5600,
      "costSource": "data",
      "payload": {
        "CF": [94.15786743164062, -31.568737030029297, -72.49555969238281, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [94.15786743164062, -31.568737030029297, -72.49555969238281],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "696",
      "upgradeIndex": 1,
      "gameTime": 176.6431309999989,
      "wave": 24,
      "cost": 10000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "696",
      "upgradeIndex": 2,
      "gameTime": 177.3589749999992,
      "wave": 24,
      "cost": 14800,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "696",
      "upgradeIndex": 3,
      "gameTime": 177.95917799999916,
      "wave": 24,
      "cost": 19050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "696",
      "upgradeIndex": 4,
      "gameTime": 180.05912349999926,
      "wave": 24,
      "cost": 24500,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_orb_lobber",
      "placedId": "706",
      "gameTime": 184.9584089,
      "wave": 25,
      "cost": 5600,
      "costSource": "data",
      "payload": {
        "CF": [92.22254943847656, -31.568737030029297, -64.93177795410156, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [92.22254943847656, -31.568737030029297, -64.93177795410156],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "706",
      "upgradeIndex": 1,
      "gameTime": 186.07560039999953,
      "wave": 25,
      "cost": 10000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "706",
      "upgradeIndex": 2,
      "gameTime": 187.8423014,
      "wave": 25,
      "cost": 14800,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "706",
      "upgradeIndex": 3,
      "gameTime": 188.6265687999985,
      "wave": 25,
      "cost": 19050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "706",
      "upgradeIndex": 4,
      "gameTime": 189.59249929999896,
      "wave": 26,
      "cost": 24500,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_orb_lobber",
      "placedId": "728",
      "gameTime": 196.42475479999848,
      "wave": 26,
      "cost": 5600,
      "costSource": "data",
      "payload": {
        "CF": [92.90193176269531, -31.568737030029297, -79.00384521484375, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [92.90193176269531, -31.568737030029297, -79.00384521484375],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "728",
      "upgradeIndex": 1,
      "gameTime": 197.0923563999986,
      "wave": 26,
      "cost": 10000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "728",
      "upgradeIndex": 2,
      "gameTime": 197.3078504999994,
      "wave": 27,
      "cost": 14800,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "728",
      "upgradeIndex": 3,
      "gameTime": 197.4925244999995,
      "wave": 27,
      "cost": 19050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_orb_lobber",
      "placedId": "728",
      "upgradeIndex": 4,
      "gameTime": 197.90859199999977,
      "wave": 27,
      "cost": 24500,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_water_cannon",
      "placedId": "743",
      "gameTime": 200.17582459999903,
      "wave": 27,
      "cost": 5000,
      "costSource": "data",
      "payload": {
        "CF": [115.16122436523438, -31.568737030029297, -88.46452331542969, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [115.16122436523438, -31.568737030029297, -88.46452331542969],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_water_cannon",
      "placedId": "743",
      "upgradeIndex": 1,
      "gameTime": 200.87533110000004,
      "wave": 27,
      "cost": 12500,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_water_cannon",
      "placedId": "743",
      "upgradeIndex": 2,
      "gameTime": 201.14227319999918,
      "wave": 27,
      "cost": 24000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_water_cannon",
      "placedId": "743",
      "upgradeIndex": 3,
      "gameTime": 201.5584244999991,
      "wave": 27,
      "cost": 36500,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_water_cannon",
      "placedId": "743",
      "upgradeIndex": 4,
      "gameTime": 202.05829339999946,
      "wave": 27,
      "cost": 50000,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_water_cannon",
      "placedId": "744",
      "gameTime": 204.55789149999873,
      "wave": 28,
      "cost": 5000,
      "costSource": "data",
      "payload": {
        "CF": [124.9130630493164, -31.568737030029297, -87.27143096923828, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [124.9130630493164, -31.568737030029297, -87.27143096923828],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_water_cannon",
      "placedId": "744",
      "upgradeIndex": 1,
      "gameTime": 205.74111249999987,
      "wave": 28,
      "cost": 12500,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_water_cannon",
      "placedId": "744",
      "upgradeIndex": 2,
      "gameTime": 206.1413847999993,
      "wave": 28,
      "cost": 24000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_water_cannon",
      "placedId": "744",
      "upgradeIndex": 3,
      "gameTime": 207.29154599999856,
      "wave": 28,
      "cost": 36500,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_water_cannon",
      "placedId": "744",
      "upgradeIndex": 4,
      "gameTime": 208.00852769999983,
      "wave": 28,
      "cost": 50000,
      "costSource": "data"
    }
  ]
}
]==]

if CONFIG.Macro then
	local ok, err = loadMacroFromJSON(EMBEDDED_MACRO_JSON)
	if ok then
		print("[Kirayu Headless] Loaded embedded macro '" .. CONFIG.Macro .. "' - " .. #Macro.events .. " events")
	else
		warn("[Kirayu Headless] " .. tostring(err))
	end
end
Macro.autoLoop = (CONFIG.Macro ~= nil) and CONFIG.MacroAutoPlay or false

onMatchRestarted = function()
	pushHudLog("Match restarted")
	if Macro.autoLoop and not FarmPaused then
		Macro.playing = false
		task.wait(2)
		playMacro()
	end
end

task.spawn(function()
	local wasInMap = false
	while true do
		local inMap = isInActiveMatch()
		if inMap and not wasInMap then
			pushHudLog("Round started")
		end
		wasInMap = inMap
		task.wait(1)
	end
end)

if CONFIG.Macro and CONFIG.MacroAutoPlay then
	task.spawn(function()
		while not isInActiveMatch() do
			task.wait(1)
		end
		if not FarmPaused then
			playMacro()
		end
	end)
end

-- ===== Auto-trade subsystem =====
-- Ported from headless-kaitun.lua. Reads gtd_summon_config (already live on
-- the tracker server) for a per-account auto_trade toggle + target + item
-- list; when on, pauses the farm (FarmPaused) and runs its own trade loop.
-- Everything here lives in its own task.spawn on a multi-second task.wait
-- cadence (5s config poll, 2s trade-loop tick) - nothing here ever runs
-- inside Macro/attemptAction's per-action loop, which is what caused the
-- previous "90% slower" regression when this was merged in before.

local TradeConfig = {
	AutoTrade = false,
	TargetPlayer = "",
	TargetJobId = "", -- when set, join this exact server instead of hopping randomly
	TradeItems = {}, -- { {unit_id = "unit_x", amount = 3}, ... }
}

-- Canonical string for a { {unit_id=, amount=}, ... } list, order-sensitive -
-- used only to cheaply detect whether the remote trade_items list changed.
local function TradeItemsSignature(items)
	local parts = {}
	for _, item in ipairs(items or {}) do
		table.insert(parts, tostring(item.unit_id) .. ":" .. tostring(item.amount))
	end
	return table.concat(parts, ",")
end

local function FetchTradeConfig()
	local filter = HttpService:UrlEncode("(username='" .. LocalPlayer.Name .. "')")
	local data = trackerGet("/api/collections/gtd_summon_config/records?filter=" .. filter)
	if not data or not data.items or #data.items == 0 then
		return nil
	end
	return data.items[1]
end

-- Fresh pre-round gate: checked right before AutoJoin's hostLobby() commits
-- to a round, so a just-flipped auto_trade can't be missed by the 5s poll.
local function isAutoTradeEnabledNow()
	local config = FetchTradeConfig()
	return config ~= nil and config.auto_trade == true
end

local TeleportService = game:GetService("TeleportService")

-- TeleportToPlaceInstance/Teleport only error synchronously for malformed
-- arguments - a bad/expired job id, full server, or other real failure
-- surfaces later via this event instead, and was previously going
-- completely unlogged (looked like the join just silently did nothing).
local lastJoinAttemptAt = 0
local JOIN_RETRY_COOLDOWN = 8 -- seconds between join attempts, so a failed/slow teleport doesn't get retried every trade-loop tick

-- Declared above this handler so the closure actually captures the local (it
-- used to be declared below, so the handler could only ever see a nil global).
-- A teleport that fails is known-failed immediately, so clear the cooldown and
-- let the next tick retry now instead of idling out the full 8s for nothing.
TeleportService.TeleportInitFailed:Connect(function(_, teleportResult, errorMessage)
	lastJoinAttemptAt = 0
	warn(
		"[Kirayu Headless] Trade: join to "
			.. tostring(TradeConfig.TargetPlayer)
			.. "'s server failed ("
			.. tostring(teleportResult)
			.. "): "
			.. tostring(errorMessage)
			.. " - retrying immediately."
	)
end)

-- Fallback: target has no known parked job id, so keep leaving/rejoining
-- until matchmaking happens to land both accounts together.
local function hopServer()
	if tick() - lastJoinAttemptAt < JOIN_RETRY_COOLDOWN then
		return
	end
	lastJoinAttemptAt = tick()
	print("[Kirayu Headless] Trade: target not seen for a while - hopping to another server.")
	pushHudLog("Hopping servers for " .. TradeConfig.TargetPlayer .. "...")
	pcall(TeleportService.Teleport, TeleportService, GTD_PLACE_ID, LocalPlayer)
end

-- Preferred: target is parked in a known server (lobby_parker.lua reports its
-- job id into trade_target_job_id) - join that exact instance directly.
-- Called as soon as the target isn't found in the current server (no 15s
-- wait-and-see, since a known job id means there's nothing to wait for);
-- JOIN_RETRY_COOLDOWN above debounces the repeated calls that produces.
local function joinTargetServer()
	if TradeConfig.TargetJobId ~= "" then
		if game.JobId == TradeConfig.TargetJobId then
			-- Already parked in the right instance - the target simply has not
			-- finished loading in yet. Teleporting again would bounce us out and
			-- restart the whole join, which is the slow path we are avoiding.
			return
		end
		if tick() - lastJoinAttemptAt < JOIN_RETRY_COOLDOWN then
			return
		end
		lastJoinAttemptAt = tick()
		print("[Kirayu Headless] Trade: joining parked server " .. TradeConfig.TargetJobId .. " for " .. TradeConfig.TargetPlayer .. ".")
		pushHudLog("Joining " .. TradeConfig.TargetPlayer .. "'s server...")
		local ok = pcall(TeleportService.TeleportToPlaceInstance, TeleportService, GTD_PLACE_ID, TradeConfig.TargetJobId, LocalPlayer)
		if ok then
			return
		end
		warn("[Kirayu Headless] Trade: direct join to parked server failed, falling back to random hop.")
	end
	hopServer()
end

-- The "Amount" field is a TextLabel, not typable - the only way to set
-- quantity is dragging the slider via VirtualInputManager. The slider's
-- exact pixel-to-value quantization (deadzones, rounding) isn't reliable to
-- precompute - live testing showed dragging to the container's own visual
-- right edge undershoots (lands one step short of max), so after an initial
-- estimate this nudges the drag and re-reads the Amount label until it
-- matches, instead of trusting a single precomputed target position.
local function setTradeAmount(picker, desiredAmount)
	local sliderBar = picker:FindFirstChild("SliderContainer")
	if not sliderBar then
		return false
	end
	local dragCircle = sliderBar:FindFirstChild("DragCircle")
	local maxValLabel = picker:FindFirstChild("AmountMax")

	-- Wall-clock deadline, not a fixed iteration count: 'for 1,20 do'
	-- task.wait(0.05) end' costs 20 *frames*, which is ~7s on a 3fps-capped
	-- client rather than the 1s it reads as.
	local ready = false
	local readyDeadline = tick() + 2
	repeat
		if sliderBar.AbsoluteSize.X > 0 and dragCircle.AbsoluteSize.X > 0 then
			ready = true
			break
		end
		task.wait()
	until tick() > readyDeadline
	if not ready then
		return false
	end

	local ok, VIM = pcall(game.GetService, game, "VirtualInputManager")
	if not ok then
		return false
	end

	local maxVal = tonumber(maxValLabel and maxValLabel.Text) or desiredAmount
	local clamped = math.max(1, math.min(desiredAmount, maxVal))
	local inset = GuiService:GetGuiInset()

	local leftX = sliderBar.AbsolutePosition.X + inset.X
	local rightX = sliderBar.AbsolutePosition.X + sliderBar.AbsoluteSize.X + inset.X
	local dragY = dragCircle.AbsolutePosition.Y + (dragCircle.AbsoluteSize.Y / 2) + inset.Y

	-- One sweep to the target instead of six interpolated steps: each extra
	-- move is a whole frame (~0.33s at 3fps), so the six-step sweep cost ~2s
	-- per attempt and bought nothing the convergence loop below does not.
	local function dragTo(targetX)
		local startX = dragCircle.AbsolutePosition.X + (dragCircle.AbsoluteSize.X / 2) + inset.X
		VIM:SendMouseMoveEvent(startX, dragY, game)
		task.wait()
		VIM:SendMouseButtonEvent(startX, dragY, 0, true, game, 0)
		task.wait()
		VIM:SendMouseMoveEvent(targetX, dragY, game)
		task.wait()
		VIM:SendMouseButtonEvent(targetX, dragY, 0, false, game, 0)
	end

	-- 1-indexed slider: value 1 sits at the left edge, not value 0.
	local targetX = leftX + (rightX - leftX) * ((clamped - 1) / math.max(1, maxVal - 1))
	local perStep = (rightX - leftX) / math.max(1, maxVal - 1)
	local reached = false
	local convergeDeadline = tick() + 10
	repeat
		dragTo(targetX)
		task.wait()
		local current = tonumber(picker.Amount.Text)
		if current == clamped then
			reached = true
			break
		end
		if not current then
			break
		end
		targetX = math.clamp(targetX + perStep * (clamped - current), leftX - perStep, rightX + perStep)
	until tick() > convergeDeadline

	return true, clamped, reached
end

local RF_SendTradeInvite = RemoteFunctions:FindFirstChild("SendTradeInvite")
local lastTradeInviteSent = 0
local TradeLoopRunning = false

local function runTradeLoop()
	if TradeLoopRunning then
		return
	end
	TradeLoopRunning = true

	task.spawn(function()
		while TradeConfig.AutoTrade do
			local ok, err = pcall(function()
				if not RF_SendTradeInvite or TradeConfig.TargetPlayer == "" then
					return
				end

				local target = nil
				for _, p in ipairs(Players:GetPlayers()) do
					if p ~= LocalPlayer and p.Name:lower() == TradeConfig.TargetPlayer:lower() then
						target = p
						break
					end
				end
				if not target then
					-- joinTargetServer's own cooldown debounces this firing every tick,
					-- whether it's a direct join to a known parked server or a blind hop.
					joinTargetServer()
					return
				end

				local tradeGui = PlayerGui:FindFirstChild("GameGui")
					and PlayerGui.GameGui.Screen.Middle:FindFirstChild("Trade")
				local termsUI = tradeGui and tradeGui:FindFirstChild("Terms")
				local moreBtn = tradeGui
					and tradeGui:FindFirstChild("Items", true)
					and tradeGui.Items.Container.Items.Left.Give.Items.ScrollingFrame:FindFirstChild("unit_more")

				if not (termsUI and termsUI.Visible) and not (moreBtn and moreBtn.Visible) then
					if tick() - lastTradeInviteSent > 8 then
						pcall(RF_SendTradeInvite.InvokeServer, RF_SendTradeInvite, target)
						lastTradeInviteSent = tick()
					end
				end

				if termsUI and termsUI.Visible then
					clickGui(termsUI.Items.Buttons.Items:FindFirstChild("Accept"))
					task.wait(0.5)
					-- Accepting terms (first trade with this partner this
					-- server session) can rebuild the trade window, so
					-- moreBtn/tradeGui captured above may now be stale -
					-- let the next pass re-fetch everything fresh instead
					-- of continuing to add items with pre-accept references.
					return
				end

				if moreBtn and moreBtn.Visible and #TradeConfig.TradeItems > 0 then
					local giveSf = tradeGui.Items.Container.Items.Left.Give.Items.ScrollingFrame

					for _, item in ipairs(TradeConfig.TradeItems) do
						-- Re-resolve unit_more every iteration. Adding an item reflows the Give
						-- grid and moves unit_more into a new cell, so the reference captured
						-- before the loop goes stale: the old code then either clicked a dead
						-- button or broke out on a stale .Visible, which is why only the first
						-- unit ever made it into the trade.
						local addBtn = giveSf:FindFirstChild("unit_more")
						if not (addBtn and addBtn.Visible) then break end
						if not giveSf:FindFirstChild(item.unit_id) then
							clickGui(addBtn:FindFirstChild("TextButton"))
							task.wait(1.2)
							if not tradeGui.Inventory.Visible then
								warn("[Kirayu Headless] Trade: Inventory picker never opened after clicking more for " .. item.unit_id .. ".")
							end
							local child = tradeGui.Inventory.Inventory.Frame.Items.Items.ScrollingFrame:FindFirstChild(item.unit_id)
							local btn = child and child:FindFirstChild("TextButton")
							if btn then
								ScrollIntoView(tradeGui.Inventory.Inventory.Frame.Items.Items.ScrollingFrame, child)
								clickGui(btn)
								task.wait(0.3)
								if tradeGui.AmountAdd.Visible then
									local picker = tradeGui.AmountAdd.Frame.Frame.Items.Items.Picker
									local setOk, applied, reached = setTradeAmount(picker, item.amount)
									if setOk then
										if not reached then
											-- setTradeAmount already polled the label to convergence; this is just
											-- a final re-read in case it lagged the last frame. The old 20-frame
											-- re-poll here cost ~7s at 3fps confirming what we already knew.
											reached = tonumber(picker.Amount.Text) == applied
										end
										if reached then
											clickGui(tradeGui.AmountAdd.Frame.Frame.Actions.Items.Add)
										else
											warn("[Kirayu Headless] Trade: amount slider never reached " .. tostring(applied) .. " for " .. item.unit_id .. " - cancelling, will retry.")
											clickGui(tradeGui.AmountAdd.Frame.Frame.Actions.Items.Cancel)
										end
									else
										warn("[Kirayu Headless] Trade: AmountAdd layout never became ready for " .. item.unit_id .. " - cancelling, will retry.")
										clickGui(tradeGui.AmountAdd.Frame.Frame.Actions.Items.Cancel)
									end
									-- Bounded: this was an unbounded repeat, so an AmountAdd panel that never
									-- closed would wedge the whole trade loop with no way out.
									local closeDeadline = tick() + 5
									while tradeGui.AmountAdd.Visible and tick() < closeDeadline do
										task.wait()
									end
									-- Adding an item reflows the Give list's
									-- UIGridLayout (shifting unit_more to a
									-- new cell) - give it a moment to settle
									-- before clicking again for the next item.
									task.wait(0.5)
								else
									warn("[Kirayu Headless] Trade: AmountAdd never opened after clicking " .. item.unit_id .. " in inventory (inventory closed=" .. tostring(not tradeGui.Inventory.Visible) .. ").")
								end
							else
								warn("[Kirayu Headless] Trade: " .. item.unit_id .. " not found in inventory picker (inventory visible=" .. tostring(tradeGui.Inventory.Visible) .. ", child found=" .. tostring(child ~= nil) .. ").")
							end
						end
					end

					local allQueued = true
					for _, item in ipairs(TradeConfig.TradeItems) do
						if not giveSf:FindFirstChild(item.unit_id) then
							allQueued = false
							break
						end
					end

					if not allQueued then
						warn("[Kirayu Headless] Trade: not all queued items are in the Give list yet - holding off Accept, will retry.")
					else
						local finalBtn = tradeGui.Items.Container.Items.Right.Controls.Items.Buttons:FindFirstChild("Accept")
						if finalBtn then
							-- The label text is not a reliable signal: once
							-- accepted, this "Accept" button just becomes
							-- invisible and a separate "Unaccept" button (at
							-- the same screen position) takes its place -
							-- the Accept label's own .Text never changes.
							-- Re-clicking based on label text kept landing on
							-- Unaccept instead once hidden, undoing our own
							-- acceptance every pass. Check Visible instead:
							-- only click while Accept is actually shown.
							if finalBtn.Visible then
								clickGui(finalBtn)
								task.wait(1)
							end
						end
					end
				end
			end)
			if not ok then
				warn("[Kirayu Headless] Trade loop error (recovered): " .. tostring(err))
			end
			task.wait(1)
		end
		TradeLoopRunning = false
	end)
end

local function ApplyTradeConfig(remote)
	if not remote then
		return
	end

	local newAutoTrade = remote.auto_trade == true
	if newAutoTrade ~= TradeConfig.AutoTrade then
		TradeConfig.AutoTrade = newAutoTrade
		FarmPaused = newAutoTrade
		if newAutoTrade then
			print("[Kirayu Headless] Trading enabled - pausing farm.")
			pushHudLog("Trading - farm paused")
			runTradeLoop()
		else
			print("[Kirayu Headless] Trading disabled - resuming farm.")
			pushHudLog("Resuming farm")
		end
	end

	if remote.trade_target ~= nil then
		TradeConfig.TargetPlayer = remote.trade_target
	end
	if remote.trade_target_job_id ~= nil then
		local newJobId = remote.trade_target_job_id
		local jobIdChanged = newJobId ~= TradeConfig.TargetJobId
		TradeConfig.TargetJobId = newJobId
		-- Jump on a newly parked server the moment the id lands rather than
		-- waiting for the trade loop to come round again - that tick was pure
		-- dead time stacked on top of the poll interval.
		if jobIdChanged and newJobId ~= "" and TradeConfig.AutoTrade then
			local targetHere = false
			for _, p in ipairs(Players:GetPlayers()) do
				if p ~= LocalPlayer and p.Name:lower() == TradeConfig.TargetPlayer:lower() then
					targetHere = true
					break
				end
			end
			if not targetHere then
				joinTargetServer()
			end
		end
	end
	if type(remote.trade_items) == "table" then
		local newSig = TradeItemsSignature(remote.trade_items)
		if newSig ~= TradeItemsSignature(TradeConfig.TradeItems) then
			TradeConfig.TradeItems = remote.trade_items
		end
	end
end

-- ===== Summon / Buy / Shop subsystem (ported from summon_remote.lua) =====
-- Shares the gtd_summon_config poll below with the trade subsystem instead
-- of running its own separate 5s fetch loop - both read disjoint fields off
-- the same record.

local ClientLoaderForShop = ModulesFolder and ModulesFolder.Parent
local SharedConfigForShop = ClientLoaderForShop and ClientLoaderForShop:FindFirstChild("SharedConfig")
local ItemDataForShop = SharedConfigForShop and SharedConfigForShop:FindFirstChild("ItemData")
local UnitsFolderForShop = ItemDataForShop and ItemDataForShop:FindFirstChild("Units")

local BoxData = {}
local ShopUnits = {} -- { id, name, price } for the manual buy_units list (shop + wandering trader)
local WTUnitTraderKey = {} -- unit_id -> "normal"/"luckyblock" for units sourced from the trader

local function ScrapeBoxData()
	local boxesFolder = UnitsFolderForShop and UnitsFolderForShop:FindFirstChild("Boxes")
	if not boxesFolder then
		return
	end
	for _, module in ipairs(boxesFolder:GetChildren()) do
		if module:IsA("ModuleScript") and module.Name:find("ub_") then
			local ok, mod = pcall(require, module)
			if ok and mod.Load then
				mod.Load({}, function(_, boxId, dataTable)
					local displayName = dataTable.Name or boxId
					local units = {}
					if dataTable.Items then
						for _, item in ipairs(dataTable.Items) do
							if item.ID then
								table.insert(units, item.ID)
							end
						end
					end
					BoxData[displayName] = { id = boxId, units = units, currency = dataTable.BuyCurrency }
				end)
			end
		end
	end
end

-- Determines which units are purchasable with Seeds, for the manually
-- configured buy_units list. Two live sources, both scraped fresh each call:
--   1. LimitedUnitDisplays - the physical lobby stands showing whichever
--      units are currently featured.
--   2. WanderingTrader rotation (weekly, seeds + luckyblock traders).
local function ScrapeShopUnits()
	local found = {}
	local seen = {}
	local function addUnit(id, price, name)
		if seen[id] then
			return
		end
		seen[id] = true
		table.insert(found, { id = id, name = name or TrackerNameCache[id] or id, price = type(price) == "number" and price or 0 })
	end

	-- Limited-display units (e.g. this rotation's Beaconbud/Dual Bellflower)
	-- aren't always present in Units.Configs, so ScrapeUnitNames() can't
	-- always resolve their name - pass item.Params.Name through directly
	-- since it's already in hand here, instead of falling back to the id.
	local displays = Workspace:FindFirstChild("Map") and Workspace.Map:FindFirstChild("LimitedUnitDisplays")
	if displays and SharedItemData then
		for _, slot in ipairs(displays:GetChildren()) do
			local sale = slot:FindFirstChild("Model") and slot.Model:FindFirstChild("Sale")
			local unitId = sale and sale:GetAttribute("UnitId")
			if unitId then
				local ok, item = pcall(SharedItemData.GetItem, unitId)
				if ok and item and item.Params then
					addUnit(unitId, item.Params.SeedsPrice or item.Params.Price or 0, item.Params.Name)
				end
			end
		end
	end

	local WTModule = ModulesFolder and ModulesFolder:FindFirstChild("SharedWanderingTrader")
	if WTModule then
		local ok, WT = pcall(require, WTModule)
		if ok and WT then
			for _, traderKey in ipairs({ "normal", "luckyblock" }) do
				local ok2, offer = pcall(WT.GetActiveOffer, traderKey)
				if ok2 and offer and offer.Items then
					for _, item in ipairs(offer.Items) do
						if item.ItemId then
							local price = item.SeedsPrice or item.CandyCornsPrice or item.ChristmasGiftsPrice or 0
							addUnit(item.ItemId, price)
							WTUnitTraderKey[item.ItemId] = traderKey
						end
					end
				end
			end
		end
	end

	table.sort(found, function(a, b)
		if a.price ~= b.price then
			return a.price < b.price
		end
		return a.name < b.name
	end)
	ShopUnits = found
end

local function PushShopUnits()
	if not trackerRequestFunc or #ShopUnits == 0 then
		return
	end
	for _, unit in ipairs(ShopUnits) do
		pcall(function()
			local filter = HttpService:UrlEncode("(unit_id='" .. unit.id .. "')")
			local data = trackerGet("/api/collections/gtd_shop_units/records?filter=" .. filter)
			local body = { unit_id = unit.id, name = unit.name, price = unit.price }
			if data and data.items and data.items[1] then
				trackerWrite("PATCH", "/api/collections/gtd_shop_units/records/" .. data.items[1].id, body)
			else
				trackerWrite("POST", "/api/collections/gtd_shop_units/records", body)
			end
		end)
	end
end

-- Synchronous (with periodic yields) so TrackerNameCache is actually
-- populated before ScrapeShopUnits() reads it below - the tracker's own
-- background scrape (task.spawn, gated on CONFIG.Tracker) can't be relied on
-- to have finished yet at this point in startup.
local function ScrapeUnitNames()
	if not UnitsFolderForShop then
		return
	end
	local configsFolder = UnitsFolderForShop:FindFirstChild("Configs")
	if not configsFolder then
		return
	end
	local children = configsFolder:GetChildren()
	for i, module in ipairs(children) do
		if module:IsA("ModuleScript") then
			local ok, data = pcall(require, module)
			if ok and data and data.Name then
				TrackerNameCache[module.Name] = data.Name
			end
		end
		if i % 20 == 0 then
			task.wait()
		end
	end
end

ScrapeUnitNames()
ScrapeBoxData()
-- Re-scraped on a loop (not just at startup) so the website's buy-unit list
-- stays current when the lobby's featured units rotate mid-session, with no
-- script redeploy needed - same 30s cadence as the lobby-shop buyer below.
task.spawn(function()
	while true do
		ScrapeShopUnits()
		pcall(PushShopUnits)
		task.wait(30)
	end
end)

-- Compare two string arrays as unordered sets
local function SetsEqual(a, b)
	if #a ~= #b then
		return false
	end
	local set = {}
	for _, v in ipairs(a) do
		set[v] = true
	end
	for _, v in ipairs(b) do
		if not set[v] then
			return false
		end
	end
	return true
end

local function RefreshBanOnServer(boxId, unitId, shouldBeBanned)
	local remote = ReplicatedStorage:FindFirstChild("RemoteEvents") and ReplicatedStorage.RemoteEvents:FindFirstChild("BanFromUnitBox")
	if not remote then
		return
	end
	remote:FireServer(boxId, unitId, false)
	if shouldBeBanned then
		task.wait(0.05)
		remote:FireServer(boxId, unitId, true)
	end
end

local SummonConfig = {
	SummonBox = "Greenhouse Summon",
	SummonAmount = 10,
	LoopSummon = false,
	StopSummonAt = 0,
	BannedUnits = {},

	AutoBuy = false,
	BuyUnits = {},
}

local RF_BuyUnitBox = RemoteFunctions:WaitForChild("BuyUnitBox")
local RF_BuyUnitWithSeeds = RemoteFunctions:WaitForChild("BuyUnitWithSeeds")
local RF_WTBuyItem = RemoteFunctions:WaitForChild("WTBuyItem")

local RunningSummon, RunningBuy = false, false

local function StartSummonLoop()
	if RunningSummon then
		return
	end
	local data = BoxData[SummonConfig.SummonBox]
	if not data then
		warn("[Kirayu Headless] Summon box not found: " .. tostring(SummonConfig.SummonBox))
		return
	end

	if #SummonConfig.BannedUnits > 0 then
		for _, id in ipairs(SummonConfig.BannedUnits) do
			RefreshBanOnServer(data.id, id, true)
		end
	end

	pushHudLog("Summoning (" .. SummonConfig.SummonBox .. ")")
	RunningSummon = true
	local boxId = data.id
	local amount = SummonConfig.SummonAmount
	local thresh = SummonConfig.StopSummonAt

	task.spawn(function()
		while RunningSummon do
			if thresh > 0 and getSeeds() <= thresh then
				RunningSummon = false
				pushHudLog("Summon stopped (seeds threshold reached)")
				break
			end
			pcall(RF_BuyUnitBox.InvokeServer, RF_BuyUnitBox, boxId, amount)
			task.wait(0.15)
		end
	end)
end

local function StopSummonLoop()
	if RunningSummon then
		RunningSummon = false
		pushHudLog("Summon stopped")
	end
end

-- Robust purchase-limit detection: BuyUnitWithSeeds/WTBuyItem return true
-- only on an actual successful purchase and nil/false for EVERY rejection
-- reason (per-unit SeedsBuyLimit/ForceBuyLimit reached - which varies unit to
-- unit and can double for Robux spenders/Premium - out of stock, can't
-- afford, or rotated out of circulation). No hardcoded limit number needed;
-- the same check is reused by the always-on lobby shop buyer below. Only a
-- definitive ok-and-not-success response marks a unit maxed - a failed
-- pcall (transport/executor error) is left unmarked so it's retried next
-- pass, and the whole table is periodically reset so a run of transient
-- failures (e.g. temporarily low on seeds) doesn't permanently disable
-- buying for the rest of the session. The reset timestamp is stashed under
-- a boolean true key in the same table (never collides with a real unit id
-- string) instead of a separate top-level local, since this script is one
-- flat chunk and Luau caps top-level locals at 200.
local MaxedUnits = { [true] = os.clock() }

local function StartBuyLoop()
	if RunningBuy or #SummonConfig.BuyUnits == 0 then
		return
	end
	RunningBuy = true
	pushHudLog("Buying configured units")

	task.spawn(function()
		while RunningBuy do
			if os.clock() - MaxedUnits[true] > 300 then
				MaxedUnits = { [true] = os.clock() }
			end
			for _, id in ipairs(SummonConfig.BuyUnits) do
				if not RunningBuy then
					break
				end
				if not MaxedUnits[id] then
					local traderKey = WTUnitTraderKey[id]
					local ok, success
					if traderKey then
						ok, success = pcall(RF_WTBuyItem.InvokeServer, RF_WTBuyItem, traderKey, id)
					else
						ok, success = pcall(RF_BuyUnitWithSeeds.InvokeServer, RF_BuyUnitWithSeeds, id)
					end
					if ok and not success then
						MaxedUnits[id] = true
					end
					task.wait(0.4)
				end
			end
			local allMaxed = true
			for _, id in ipairs(SummonConfig.BuyUnits) do
				if not MaxedUnits[id] then
					allMaxed = false
					break
				end
			end
			if allMaxed then
				RunningBuy = false
				pushHudLog("Buy loop finished (all units maxed)")
				break
			end
			task.wait(0.5)
		end
	end)
end

-- Applies every field from the remote config record to SummonConfig before
-- any loop is started/stopped/restarted, so a first-time enable (loop_summon
-- flipping on together with a new box/amount/threshold in the same save)
-- never starts a loop against stale/default values, then reconciles
-- start/stop/restart decisions using the now-fully-applied SummonConfig. A
-- box/amount/threshold change while the summon loop is already running
-- triggers a stop+restart (rather than a live re-read) so the loop re-runs
-- StartSummonLoop's box lookup and ban push for the new box. The apply/
-- reconcile split is kept as functions local to ApplySummonConfig (not
-- top-level) since this script is one flat chunk and Luau caps top-level
-- locals at 200.
local function ApplySummonConfig(remote)
	if not remote then
		return
	end

	local function applySettings()
		local flags = {
			loopSummonChanged = false,
			boxOrParamsChanged = false,
			bansChanged = false,
			autoBuyChanged = false,
			buyUnitsChanged = false,
		}

		local newLoopSummon = remote.loop_summon == true
		if newLoopSummon ~= SummonConfig.LoopSummon then
			SummonConfig.LoopSummon = newLoopSummon
			flags.loopSummonChanged = true
		end

		if remote.summon_box and remote.summon_box ~= SummonConfig.SummonBox then
			SummonConfig.SummonBox = remote.summon_box
			flags.boxOrParamsChanged = true
		end
		if remote.summon_amount and remote.summon_amount ~= SummonConfig.SummonAmount then
			SummonConfig.SummonAmount = remote.summon_amount
			flags.boxOrParamsChanged = true
		end
		if remote.stop_summon_at ~= nil and remote.stop_summon_at ~= SummonConfig.StopSummonAt then
			SummonConfig.StopSummonAt = remote.stop_summon_at
			flags.boxOrParamsChanged = true
		end
		if type(remote.banned_units) == "table" and not SetsEqual(remote.banned_units, SummonConfig.BannedUnits) then
			SummonConfig.BannedUnits = remote.banned_units
			flags.bansChanged = true
		end

		if remote.auto_buy ~= nil then
			local newAutoBuy = remote.auto_buy == true
			if newAutoBuy ~= SummonConfig.AutoBuy then
				SummonConfig.AutoBuy = newAutoBuy
				flags.autoBuyChanged = true
			end
		end
		if type(remote.buy_units) == "table" and not SetsEqual(remote.buy_units, SummonConfig.BuyUnits) then
			SummonConfig.BuyUnits = remote.buy_units
			flags.buyUnitsChanged = true
		end

		return flags
	end

	local function reconcile(flags)
		if flags.loopSummonChanged then
			if SummonConfig.LoopSummon then
				StartSummonLoop()
			else
				StopSummonLoop()
			end
		elseif RunningSummon and SummonConfig.LoopSummon and flags.boxOrParamsChanged then
			StopSummonLoop()
			StartSummonLoop()
		end

		if flags.bansChanged and RunningSummon then
			local data = BoxData[SummonConfig.SummonBox]
			if data then
				for _, id in ipairs(SummonConfig.BannedUnits) do
					RefreshBanOnServer(data.id, id, true)
				end
			end
		end

		if flags.buyUnitsChanged then
			MaxedUnits = { [true] = os.clock() }
		end

		if flags.autoBuyChanged then
			if SummonConfig.AutoBuy then
				StartBuyLoop()
			else
				RunningBuy = false
			end
		end
	end

	reconcile(applySettings())
end

-- ===== Lobby permanent-shop auto-buyer (ported from lobby_shop_buyer.lua) =====
-- Always on, independent of the dashboard's buy_units list - grabs whichever
-- units are currently featured on the physical lobby display stands. Uses its
-- own scrape (LimitedUnitDisplays only, no WanderingTrader) so it never mixes
-- up RF_BuyUnitWithSeeds vs RF_WTBuyItem routing with ScrapeShopUnits.
--
-- The stop condition is CONFIG.LobbyShopMaxPerUnit, clamped by the unit's own
-- declared SeedsBuyLimit - not "fire the purchase remote until the server
-- refuses". Every rejected purchase past the real cap is what gets an
-- account banned.
local function scrapeLimitedShopUnits()
	local found = {}
	local displays = Workspace:FindFirstChild("Map") and Workspace.Map:FindFirstChild("LimitedUnitDisplays")
	if not (displays and SharedItemData) then
		return found
	end
	for _, slot in ipairs(displays:GetChildren()) do
		local sale = slot:FindFirstChild("Model") and slot.Model:FindFirstChild("Sale")
		local unitId = sale and sale:GetAttribute("UnitId")
		if unitId then
			local ok, item = pcall(SharedItemData.GetItem, unitId)
			if ok and item and item.Params then
				local p = item.Params
				-- SeedsBuyLimit is the per-player purchase cap the game itself
				-- declares; LimitedStockCount is GLOBAL stock, not ours, and must
				-- never be used here. No declared limit means assume 1 -
				-- under-buying is the safe direction.
				table.insert(found, {
					id = unitId,
					name = p.Name or unitId,
					price = p.SeedsPrice or p.Price or 0,
					limit = math.min(
						tonumber(p.SeedsBuyLimit) or tonumber(p.ForceBuyLimit) or 1,
						tonumber(CONFIG.LobbyShopMaxPerUnit) or 1
					),
				})
			end
		end
	end
	return found
end

-- Also mirrored to gtd_accounts.shop_bought on PocketBase (unit_id -> bought
-- count only, no blocked flag), so a wiped device or a fresh executor
-- session still knows what's already been bought - the local JSON file
-- alone doesn't survive that. Never decremented by trades/trashes; only a
-- successful purchase here increments it.
local function fetchServerShopBought()
	if not (CONFIG.Tracker and trackerRequestFunc) then
		return nil
	end
	local rid = trackerEnsureRecord(LocalPlayer.Name)
	if not rid then
		return nil
	end
	local data = trackerGet("/api/collections/gtd_accounts/records/" .. rid .. "?fields=shop_bought")
	return data and type(data.shop_bought) == "table" and data.shop_bought or nil
end

local function pushServerShopBought(state)
	if not (CONFIG.Tracker and trackerRequestFunc) then
		return
	end
	local rid = trackerEnsureRecord(LocalPlayer.Name)
	if not rid then
		return
	end
	local boughtOnly = {}
	for id, entry in pairs(state) do
		boughtOnly[id] = entry.bought
	end
	trackerWrite("PATCH", "/api/collections/gtd_accounts/records/" .. rid, { shop_bought = boughtOnly })
end

-- unit_id -> { bought = <purchases this script has made>, blocked = <server refused> }.
-- Persisted to disk (and PocketBase, see above) because an in-memory-only
-- table would mean every rejoin (AutoJoin, the rejoin command, a trade
-- server-hop) restarted the whole buy sequence from zero. Nothing here is
-- ever auto-cleared on a timer.
local ShopBuyerState = (function()
	local ok, data = pcall(function()
		if isfile(SAVE_ROOT .. "/LobbyShopBuyer.json") then
			return HttpService:JSONDecode(readfile(SAVE_ROOT .. "/LobbyShopBuyer.json"))
		end
		return nil
	end)
	local state = (ok and type(data) == "table") and data or {}

	-- Server count wins on conflict (max, never lower) - it's the
	-- cross-device source of truth this local file can't be.
	local ok2, serverBought = pcall(fetchServerShopBought)
	if ok2 and serverBought then
		for id, count in pairs(serverBought) do
			local entry = state[id]
			if type(entry) ~= "table" then
				entry = { bought = 0, blocked = false }
				state[id] = entry
			end
			entry.bought = math.max(tonumber(entry.bought) or 0, tonumber(count) or 0)
		end
		pcall(function() writefile(SAVE_ROOT .. "/LobbyShopBuyer.json", HttpService:JSONEncode(state)) end)
	end

	return state
end)()

local function tryBuyLimitedUnitUntilLimit(unit)
	local entry = ShopBuyerState[unit.id]
	if type(entry) ~= "table" then
		entry = { bought = 0, blocked = false }
		ShopBuyerState[unit.id] = entry
	end
	entry.bought = tonumber(entry.bought) or 0
	if entry.blocked or entry.bought >= unit.limit then
		return
	end

	-- Already holding the cap: firing a purchase here can only be refused, and
	-- a refused purchase is the exact thing that got an account banned. Checked
	-- against live inventory (a local read - no remote call), and deliberately
	-- NOT persisted as blocked, so it re-evaluates itself for free every pass.
	-- Trade-off: under-buys if copies were acquired by trade rather than bought.
	-- Under-buying is the safe direction.
	local ownedCount = 0
	local inventoryNow = getInventory()
	if inventoryNow then
		for _, e in pairs(inventoryNow) do
			if type(e) == "table" and type(e.ItemData) == "table" and e.ItemData.ID == unit.id then
				ownedCount = ownedCount + (tonumber(e.Amount) or 0)
			end
		end
	end
	if ownedCount >= unit.limit then
		return
	end

	while entry.bought < unit.limit do
		if unit.price > 0 and getSeeds() < unit.price then
			return -- transient: seeds regenerate, so just retry on a later pass
		end
		local ok, success = pcall(RF_BuyUnitWithSeeds.InvokeServer, RF_BuyUnitWithSeeds, unit.id)
		-- Strict identity check. "not success" alone would treat 0, "" and {} as
		-- a successful purchase, since Lua counts only nil/false as falsy - so
		-- any other rejection shape would spin this loop until seeds ran out.
		if not ok or success ~= true then
			entry.blocked = true
			pcall(function() writefile(SAVE_ROOT .. "/LobbyShopBuyer.json", HttpService:JSONEncode(ShopBuyerState)) end)
			return
		end
		entry.bought = entry.bought + 1
		pcall(function() writefile(SAVE_ROOT .. "/LobbyShopBuyer.json", HttpService:JSONEncode(ShopBuyerState)) end)
		pcall(pushServerShopBought, ShopBuyerState)
		pushHudLog("Bought " .. unit.name .. " (" .. entry.bought .. "/" .. unit.limit .. ") from lobby shop")
		task.wait(0.6)
	end
end

local LOBBY_SHOP_AUTOBUY_ENABLED = false -- disabled for now, per request

if LOBBY_SHOP_AUTOBUY_ENABLED then
	task.spawn(function()
		while true do
			local ok, err = pcall(function()
				if not isInActiveMatch() then
					for _, unit in ipairs(scrapeLimitedShopUnits()) do
						tryBuyLimitedUnitUntilLimit(unit)
					end
				end
			end)
			if not ok then
				warn("[Kirayu Headless] Lobby shop buyer error (recovered): " .. tostring(err))
			end
			task.wait(30)
		end
	end)
end

-- ===== Rejoin command (website "Rejoin" / "Rejoin All" buttons) =====
-- The website bumps gtd_summon_config.rejoin_requested_at to a fresh
-- timestamp; whichever value we see on our very first poll is just this
-- script's starting baseline (not a command to act on), so we only act on
-- values that change *after* that baseline is captured.
local LastRejoinHandledAt = nil

local function ApplyRejoinConfig(remote)
	if not remote or remote.rejoin_requested_at == nil then
		return
	end

	if LastRejoinHandledAt == nil then
		LastRejoinHandledAt = remote.rejoin_requested_at
		return
	end

	if remote.rejoin_requested_at == LastRejoinHandledAt then
		return
	end
	LastRejoinHandledAt = remote.rejoin_requested_at

	if isInActiveMatch() then
		local backToLobby = ReplicatedStorage:FindFirstChild("RemoteEvents")
			and ReplicatedStorage.RemoteEvents:FindFirstChild("BackToMainLobby")
		if backToLobby then
			pushHudLog("Rejoin requested - leaving match...")
			pcall(backToLobby.FireServer, backToLobby)
		end
	else
		pushHudLog("Rejoin requested - already in lobby, AutoJoin will join shortly")
	end
end

-- ===== Unified gtd_summon_config poll (trade + summon + buy + rejoin) =====
task.spawn(function()
	local ok, remote = pcall(FetchTradeConfig)
	if ok then
		pcall(ApplyTradeConfig, remote)
		pcall(ApplySummonConfig, remote)
		pcall(ApplyRejoinConfig, remote)
	end
	while true do
		task.wait(1.5)
		local ok2, remote2 = pcall(FetchTradeConfig)
		if ok2 then
			pcall(ApplyTradeConfig, remote2)
			pcall(ApplySummonConfig, remote2)
			pcall(ApplyRejoinConfig, remote2)
		end
	end
end)

if CONFIG.AutoJoin then
	task.spawn(function()
		local lastDiag = 0
		local hasLoggedSearching = false
		while true do
			local ok, err = pcall(function()
				if FarmPaused then
					return
				end
				if not isInActiveMatch() and not LocalPlayer:GetAttribute("LobbyId") then
					local mapId = resolveMapId(State.SelectedMap)
					if not mapId then
						if tick() - lastDiag > 10 then
							warn("[Kirayu Headless] AutoJoin: map '" .. tostring(State.SelectedMap) .. "' not found yet (map list still loading or name mismatch) - retrying.")
							lastDiag = tick()
						end
					else
						if not hasLoggedSearching then
							pushHudLog("Joining " .. State.SelectedMap .. "...")
							hasLoggedSearching = true
						end

						if CONFIG.AutoEquip then
							ensureAutoEquipUnits()
						end

						if isAutoTradeEnabledNow() then
							-- Fresh gate: catches an auto_trade flip that landed after the
							-- last 5s poll, right before this loop would otherwise commit
							-- to hosting a new round.
							local ok3, remote3 = pcall(FetchTradeConfig)
							if ok3 then
								pcall(ApplyTradeConfig, remote3)
							end
						else
							local created, chosen = hostLobby(mapId, true)
							if created then
								print("[Kirayu Headless] Created & started " .. State.SelectedMap .. " (" .. (DIFFICULTY_LABELS[chosen] or tostring(chosen)) .. ")")
								pushHudLog("Hosted " .. State.SelectedMap .. " (" .. (DIFFICULTY_LABELS[chosen] or tostring(chosen)) .. ")")
								hasLoggedSearching = false
							elseif tick() - lastDiag > 10 then
								warn("[Kirayu Headless] AutoJoin: no empty lobby spot for '" .. State.SelectedMap .. "' found/hostable yet - retrying.")
								lastDiag = tick()
							end
						end
					end
				end
			end)
			if not ok then
				warn("[Kirayu Headless] AutoJoin loop error (recovered): " .. tostring(err))
			end
			task.wait(3)
		end
	end)
end

print("[Kirayu Headless] Running.")
`;function Fa(e){return fe(Pa).replaceAll(`__GTD_KEY__`,e)}var Ia=String.raw`-- Kirayu Lobby Parker
-- Minimal "parking" script: keeps an account sitting in the GTD lobby (never
-- joins a match, no farming logic at all), stays anti-AFK so Roblox doesn't
-- idle-kick it, and reports its live game.JobId to PocketBase every 15s. The
-- Automation tab's Trade section reads that job id and sends another bot
-- straight to this exact server via TeleportToPlaceInstance, instead of that
-- bot randomly hopping public servers hoping to land on the same one.
--
-- Deploy to the SAME autoexec folder as summon_remote.lua / headless-kaitun.lua,
-- but only run it on accounts you want parked as trade meeting points - it
-- intentionally does nothing else, so don't run it alongside the farm script
-- on the same account.

local Players     = game:GetService("Players")
local HttpService = game:GetService("HttpService")

print("[Kirayu Lobby Parker] Bootstrap: waiting for game to load...")
if not game:IsLoaded() then
	game.Loaded:Wait()
end

local LocalPlayer = Players.LocalPlayer
while not LocalPlayer do
	Players:GetPropertyChangedSignal("LocalPlayer"):Wait()
	LocalPlayer = Players.LocalPlayer
end
print("[Kirayu Lobby Parker] Ready as " .. LocalPlayer.Name .. " - job id " .. tostring(game.JobId))

-- ── Anti-AFK ──
local VirtualUser = game:GetService("VirtualUser")

local function resetIdleTimer()
	pcall(function()
		VirtualUser:CaptureController()
		VirtualUser:ClickButton2(Vector2.new())
	end)
end

LocalPlayer.Idled:Connect(resetIdleTimer)

task.spawn(function()
	while true do
		task.wait(180)
		resetIdleTimer()
	end
end)

-- ── PocketBase reporting (same collection/shape as headless-kaitun.lua's
-- syncTracker, but stripped down to just the fields a parked account needs) ──
local TRACKER_URL = "https://demo.invalid"
local TRACKER_JSON_HEADERS = { ["Content-Type"] = "application/json", ["X-Kirayu-Key"] = "__GTD_KEY__" }
-- A request that never returns (server restarting mid-request) must not freeze this script: give up after
-- REQUEST_TIMEOUT seconds and treat it as a failed send, so the next cycle retries on its own.
local REQUEST_TIMEOUT = 30
local function callWithTimeout(fn, ...)
	local args, done, ok, result = table.pack(...), false, false, nil
	task.spawn(function()
		ok, result = pcall(fn, table.unpack(args, 1, args.n))
		done = true
	end)
	local started = os.clock()
	while not done and os.clock() - started < REQUEST_TIMEOUT do task.wait(0.1) end
	if not done then error("request timed out", 0) end
	if not ok then error(result, 0) end
	return result
end

local trackerRequestFunc = request
if trackerRequestFunc then
	local rawRequest = trackerRequestFunc
	trackerRequestFunc = function(options)
		local ok, response = pcall(callWithTimeout, rawRequest, options)
		if ok then return response end
	end
end
local trackerRecordId = nil

local function trackerGet(path)
	if not trackerRequestFunc then
		return nil
	end
	local res = trackerRequestFunc({ Url = TRACKER_URL .. path, Method = "GET", Headers = TRACKER_JSON_HEADERS })
	if res and res.StatusCode == 200 then
		local ok, data = pcall(HttpService.JSONDecode, HttpService, res.Body)
		if ok then
			return data
		end
	end
	return nil
end

local function trackerPost(path, body)
	if not trackerRequestFunc then
		return nil
	end
	return trackerRequestFunc({ Url = TRACKER_URL .. path, Method = "POST", Headers = TRACKER_JSON_HEADERS, Body = HttpService:JSONEncode(body) })
end

local function trackerPatch(path, body)
	if not trackerRequestFunc then
		return nil
	end
	return trackerRequestFunc({ Url = TRACKER_URL .. path, Method = "PATCH", Headers = TRACKER_JSON_HEADERS, Body = HttpService:JSONEncode(body) })
end

local function trackerEnsureRecord(username)
	if trackerRecordId then
		return trackerRecordId
	end
	local filter = HttpService:UrlEncode("(username='" .. username .. "')")
	local data = trackerGet("/api/collections/gtd_accounts/records?filter=" .. filter)
	if data and data.items and data.items[1] then
		trackerRecordId = data.items[1].id
	end
	return trackerRecordId
end

local REPORT_INTERVAL = 15 -- seconds

local function reportParked()
	local body = {
		username = LocalPlayer.Name,
		status = "online",
		lobby = "Lobby",
		action = "Parked (trade meeting point)",
		parked_job_id = game.JobId,
	}

	local rid = trackerEnsureRecord(LocalPlayer.Name)
	local res
	if rid then
		res = trackerPatch("/api/collections/gtd_accounts/records/" .. rid, body)
	else
		local createRes = trackerPost("/api/collections/gtd_accounts/records", body)
		if createRes and createRes.StatusCode == 200 then
			local ok2, created = pcall(HttpService.JSONDecode, HttpService, createRes.Body)
			if ok2 and created and created.id then
				trackerRecordId = created.id
			end
		end
		res = createRes
	end

	if res and res.StatusCode == 404 then
		trackerRecordId = nil
	end
end

print("[Kirayu Lobby Parker] Reporting job id every " .. REPORT_INTERVAL .. "s.")

task.spawn(function()
	while true do
		pcall(reportParked)
		task.wait(REPORT_INTERVAL)
	end
end)
`;function La(e){return fe(Ia).replaceAll(`__GTD_KEY__`,e)}var Ra=String.raw`local Players           = game:GetService("Players")
local CollectionService = game:GetService("CollectionService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Workspace         = game:GetService("Workspace")
local HttpService       = game:GetService("HttpService")
local GuiService        = game:GetService("GuiService")
local Lighting          = game:GetService("Lighting")

print("[Kirayu Headless] Bootstrap: waiting for game to load...")
if not game:IsLoaded() then
	game.Loaded:Wait()
end

print("[Kirayu Headless] Bootstrap: waiting for LocalPlayer...")
local LocalPlayer = Players.LocalPlayer
while not LocalPlayer do
	Players:GetPropertyChangedSignal("LocalPlayer"):Wait()
	LocalPlayer = Players.LocalPlayer
end
print("[Kirayu Headless] Bootstrap: LocalPlayer ready (" .. LocalPlayer.Name .. ")")

local VirtualUser = game:GetService("VirtualUser")

local function resetIdleTimer()
	pcall(function()
		VirtualUser:CaptureController()
		VirtualUser:ClickButton2(Vector2.new())
	end)
end

LocalPlayer.Idled:Connect(resetIdleTimer)

task.spawn(function()
	while true do
		task.wait(180)
		resetIdleTimer()
	end
end)

print("[Kirayu Headless] Bootstrap: waiting for RemoteFunctions...")
local RemoteFunctions = ReplicatedStorage:WaitForChild("RemoteFunctions")

local function waitForChain(root, timeout, ...)
	local node = root
	for _, name in ipairs({ ... }) do
		if not node then
			return nil
		end
		node = node:WaitForChild(name, timeout)
	end
	return node
end

local PlayerGui = LocalPlayer:WaitForChild("PlayerGui")
local MapIdChanged = Workspace:GetAttributeChangedSignal("MapId")

local LOBBY_MAP_ID = "map_lobby"

local function isInActiveMatch()
	local mapId = Workspace:GetAttribute("MapId")
	return mapId ~= nil and mapId ~= LOBBY_MAP_ID
end

local currentActionText = ""

-- Set by ApplyTradeConfig() when a per-account auto_trade flag flips on;
-- checked at AutoJoin/macro-trigger decision points so trading pauses the
-- farm without any loop having to poll it.
local FarmPaused = false
local GTD_PLACE_ID = 108533757090220 -- Garden Tower Defense (confirmed via summon_remote.lua)

print("[Kirayu Headless] Bootstrap: waiting for LogicHolder/ClientLoader/Modules (up to 45s)...")
local ModulesFolder = waitForChain(PlayerGui, 15, "LogicHolder", "ClientLoader", "Modules")
print("[Kirayu Headless] Bootstrap: Modules folder " .. (ModulesFolder and "found" or "NOT FOUND"))

print("[Kirayu Headless] Bootstrap: waiting for unit remotes...")
local RF_PlaceUnit           = RemoteFunctions:WaitForChild("PlaceUnit")
local RF_UpgradeUnit         = RemoteFunctions:WaitForChild("UpgradeUnit")
local RF_SellUnit            = RemoteFunctions:WaitForChild("SellUnit")
local RF_DeleteUnit          = RemoteFunctions:WaitForChild("DeleteUnit")
local RF_ChangeTickSpeed     = ReplicatedStorage:WaitForChild("RemoteEvents"):WaitForChild("ChangeTickSpeed") -- a RemoteEvent now (was a RemoteFunction): fired, not invoked
local RF_ActivateUnitAbility = RemoteFunctions:WaitForChild("ActivateUnitAbility")
local RF_RestartGame = RemoteFunctions:FindFirstChild("RestartGame")

print("[Kirayu Headless] Booting - CornCandy (Corn Maze / Maze Massacre, Easy -> Normal -> Hard)")

local SAVE_ROOT = "kirayu/GardenTowerDefense"

local function ensureFolderPath(path)
	local built = nil
	for segment in path:gmatch("[^/]+") do
		built = built and (built .. "/" .. segment) or segment
		pcall(function()
			if not isfolder(built) then
				makefolder(built)
			end
		end)
	end
end

ensureFolderPath(SAVE_ROOT)

local DIFFICULTIES_HIGH_TO_LOW = {
	"dif_hell",
	"dif_apocalypse",
	"dif_impossible",
	"dif_insane",
	"dif_hard",
	"dif_normal",
	"dif_easy",
}

local DIFFICULTY_LABELS = {
	dif_hell       = "Hell",
	dif_apocalypse = "Apocalypse",
	dif_impossible = "Impossible",
	dif_insane     = "Insane",
	dif_hard       = "Hard",
	dif_normal     = "Normal",
	dif_easy       = "Easy",
}

-- HIGHEST_LABEL and DIFFICULTY_LABEL_TO_ID used to live here; both only ever
-- existed to translate the old CONFIG.Difficulty label and became write-only
-- when CONFIG was removed. Deleted rather than kept, since top-level locals
-- are the scarce resource in this file (Luau caps them at 200).
-- The LastDifficulty.txt round trip used to live here. Both of its readers
-- were guarded by ${"`"}if not State.SelectedDifficulty${"`"}, and this script always
-- sets that (State's initialiser, then every Jungle.enterPhase), so nothing
-- could ever read it back - it was a disk write feeding a dead branch.

local function safeRequire(moduleScript)
	local ok, result = pcall(require, moduleScript)
	if ok then
		return result
	end
	return nil
end

local SharedItemData = ModulesFolder and safeRequire(ModulesFolder:FindFirstChild("SharedItemData")) or nil

local function buildMapList()
	local list = {}
	if SharedItemData then
		for _, v in pairs(SharedItemData.GetCategory("Maps")) do
			local p = v.Params
			if not (p.IsLobby or p.IsDungeon or p.IsPVP or p.NoSandbox or p.IsAdminArena) then
				list[p.Name] = v.ID
			end
		end
	end
	return list
end

local MapList = buildMapList()

local function resolveMapId(name)
	local mapId = MapList[name]
	if not mapId then
		MapList = buildMapList()
		mapId = MapList[name]
	end
	return mapId
end

-- Placeholder values - both get overwritten below once the jungle phase
-- machine (the Jungle table) is defined and Jungle.enterPhase runs. Set here
-- only so nothing downstream sees a nil.
local State = {
	SelectedMap = "Maze Massacre",
	SelectedDifficulty = "dif_easy",
	PreferredSpeed = "Highest Available",
}

local function buildDifficultyOrder()
	local startIdx = State.SelectedDifficulty
		and table.find(DIFFICULTIES_HIGH_TO_LOW, State.SelectedDifficulty) or 1
	local order = {}
	for i = startIdx, #DIFFICULTIES_HIGH_TO_LOW do
		order[#order + 1] = DIFFICULTIES_HIGH_TO_LOW[i]
	end
	return order
end

-- Filled from the corn maze macro when it loads (Jungle.loadPhaseMacro): every
-- unit the macro places is kept equipped. Empty until a macro exists.
local AUTO_EQUIP_UNIT_IDS = {}
local AUTO_EQUIP_UNIT_SET = {}

local ClientDataHandler = ModulesFolder and safeRequire(ModulesFolder:FindFirstChild("ClientDataHandler"))
local RF_SetUnitEquipped = RemoteFunctions:FindFirstChild("SetUnitEquipped")

local function getInventory()
	if not ClientDataHandler then
		return nil
	end
	local ok, inventory = pcall(ClientDataHandler.GetValue, "Inventory")
	return (ok and type(inventory) == "table") and inventory or nil
end

local function findInventoryKeyForUnit(unitId)
	local inventory = getInventory()
	if not inventory then
		return nil
	end
	for key, item in pairs(inventory) do
		if type(item) == "table" and item.ItemData and item.ItemData.ID == unitId then
			return key, item.Equipped == true
		end
	end
	return nil
end

local function findUnequippableSlot()
	local inventory = getInventory()
	if not inventory then
		return nil
	end
	for key, item in pairs(inventory) do
		if type(item) == "table" and item.Equipped and item.ItemData and not AUTO_EQUIP_UNIT_SET[item.ItemData.ID] then
			return key
		end
	end
	return nil
end

local function ensureAutoEquipUnits()
	if not (ClientDataHandler and RF_SetUnitEquipped) then
		return
	end
	pcall(ClientDataHandler.WaitForDataToLoad)

	-- Cheap early-out on one inventory pass. AutoJoin calls this every 3s
	-- while sitting in the lobby, and the retry loop below walks the whole
	-- inventory once per target unit (via findInventoryKeyForUnit) even when
	-- every one of them is already equipped - the overwhelmingly common case.
	local inventory = getInventory()
	if inventory then
		local equippedState = {}
		for _, item in pairs(inventory) do
			if type(item) == "table" and item.ItemData then
				local id = item.ItemData.ID
				-- Any equipped copy counts as equipped, so a true never gets
				-- overwritten by a later unequipped duplicate.
				if AUTO_EQUIP_UNIT_SET[id] and equippedState[id] ~= true then
					equippedState[id] = item.Equipped == true
				end
			end
		end
		local needsEquip = false
		for _, unitId in ipairs(AUTO_EQUIP_UNIT_IDS) do
			if equippedState[unitId] == false then -- owned but not equipped
				needsEquip = true
				break
			end
		end
		if not needsEquip then
			return
		end
	end

	for _, unitId in ipairs(AUTO_EQUIP_UNIT_IDS) do
		local key, equipped = findInventoryKeyForUnit(unitId)
		if key and not equipped then
			for _ = 1, 5 do
				pcall(RF_SetUnitEquipped.InvokeServer, RF_SetUnitEquipped, key, true, {})
				local start = tick()
				local confirmed = false
				while tick() - start < 2 do
					local _, nowEquipped = findInventoryKeyForUnit(unitId)
					if nowEquipped then
						confirmed = true
						break
					end
					task.wait(0.2)
				end
				if confirmed then
					break
				end

				local freeSlot = findUnequippableSlot()
				if freeSlot then
					pcall(RF_SetUnitEquipped.InvokeServer, RF_SetUnitEquipped, freeSlot, false, {})
					task.wait(0.3)
				else
					break
				end
			end
		end
	end
end

local TRACKER_URL = "https://demo.invalid"
local TRACKER_FORCE_INTERVAL = 120
local TRACKER_FALLBACK_INTERVAL = 30

local trackerRequestFunc = request
	or http_request
	or (syn and syn.request)
	or (fluxus and fluxus.request)
	or (krnl and krnl.request)
	or (electron and electron.request)
	or (oxygen and oxygen.request)

local TrackerNameCache = {}
local TrackerImageCache = {}

local function trackerExtractImage(data)
	for _, f in ipairs({ "Old__Image", "Image", "Thumbnail", "Icon", "ImageId", "AssetId", "Img" }) do
		local v = data[f]
		if v then
			local s = tostring(v)
			if s:find("^rbxassetid://") then
				return s
			end
			if tonumber(s) then
				return "rbxassetid://" .. s
			end
		end
	end
end

local function trackerScrapeFolder(folder)
	if not folder then
		return
	end
	local list = folder:GetChildren()
	for i, m in ipairs(list) do
		if m:IsA("ModuleScript") then
			local ok, d = pcall(require, m)
			if ok and type(d) == "table" then
				if d.Name then
					TrackerNameCache[m.Name] = d.Name
				end
				local img = trackerExtractImage(d)
				if img then
					TrackerImageCache[m.Name] = img
				end
			end
		end
		if i % 5 == 0 then
			task.wait()
		end
	end
end

task.spawn(function()
	local ClientLoader = ModulesFolder and ModulesFolder.Parent
	local ItemDataFolder = ClientLoader and ClientLoader:FindFirstChild("SharedConfig")
	ItemDataFolder = ItemDataFolder and ItemDataFolder:FindFirstChild("ItemData")
	if not ItemDataFolder then
		return
	end
	local UnitsFolder = ItemDataFolder:FindFirstChild("Units")
	if UnitsFolder then
		trackerScrapeFolder(UnitsFolder:FindFirstChild("Configs"))
	end
	local descendants = ItemDataFolder:GetDescendants()
	for i, obj in ipairs(descendants) do
		if obj:IsA("ModuleScript") and obj.Name:find("^dp_") then
			local ok2, d = pcall(require, obj)
			if ok2 and type(d) == "table" then
				if d.Name then
					TrackerNameCache[obj.Name] = d.Name
				end
				local img = trackerExtractImage(d)
				if img then
					TrackerImageCache[obj.Name] = img
				end
			end
		end
		if i % 25 == 0 then
			task.wait()
		end
	end
end)

local TRACKER_JSON_HEADERS = { ["Content-Type"] = "application/json", ["X-Kirayu-Key"] = "__GTD_KEY__" }
local trackerRecordId = nil

local function trackerGet(path)
	if not trackerRequestFunc then
		return nil
	end
	local res = trackerRequestFunc({ Url = TRACKER_URL .. path, Method = "GET", Headers = TRACKER_JSON_HEADERS })
	if res and res.StatusCode == 200 then
		local ok, data = pcall(HttpService.JSONDecode, HttpService, res.Body)
		if ok then
			return data
		end
	end
	return nil
end

local function trackerWrite(method, path, body)
	if not trackerRequestFunc then
		return nil
	end
	return trackerRequestFunc({ Url = TRACKER_URL .. path, Method = method, Headers = TRACKER_JSON_HEADERS, Body = HttpService:JSONEncode(body) })
end

local function trackerEnsureRecord(username)
	if trackerRecordId then
		return trackerRecordId
	end
	local filter = HttpService:UrlEncode("(username='" .. username .. "')")
	local data = trackerGet("/api/collections/gtd_accounts/records?filter=" .. filter)
	if data and data.items and data.items[1] then
		trackerRecordId = data.items[1].id
	end
	return trackerRecordId
end

local trackerLastPayloadKey = ""
local trackerLastForcedSync = 0

local function getTrackerMapDisplay()
	local mapId = Workspace:GetAttribute("MapId")
	if not mapId or mapId == LOBBY_MAP_ID then
		return "lobby"
	end
	if SharedItemData then
		local ok, item = pcall(SharedItemData.GetItem, mapId)
		if ok and item and item.Params and item.Params.Name then
			return item.Params.Name
		end
	end
	return mapId:gsub("^map_", ""):gsub("_", " "):gsub("(%a)([%a]*)", function(a, b)
		return a:upper() .. b:lower()
	end)
end

local function hasGamePass(...)
	if not ClientDataHandler then
		return false
	end
	local ok, gp = pcall(ClientDataHandler.GetValue, "GamePasses")
	if not (ok and type(gp) == "table") then
		return false
	end
	local needles = { ... }
	for k, v in pairs(gp) do
		if v then
			local kl = tostring(k):lower()
			for _, needle in ipairs(needles) do
				if kl:find(needle) then
					return true
				end
			end
		end
	end
	return false
end

local function syncTracker()
	if not (trackerRequestFunc and ClientDataHandler) then
		return
	end

	pcall(ClientDataHandler.WaitForDataToLoad)
	local inventory = getInventory()
	if not inventory then
		return
	end
	local _, seedsRaw = pcall(ClientDataHandler.GetValue, "Seeds")
	local _, luckyRaw = pcall(ClientDataHandler.GetValue, "LuckyBlocks")
	local _, candyRaw = pcall(ClientDataHandler.GetValue, "CurrencyHalloween26") -- Corn Candy

	local itemDict = {}
	local itemOrder = {}
	for _, e in pairs(inventory) do
		if type(e) == "table" and type(e.ItemData) == "table" then
			local id = e.ItemData.ID
			local amt = tonumber(e.Amount) or 0
			if type(id) == "string" and amt > 0 then
				if not itemDict[id] then
					if not TrackerImageCache[id] and SharedItemData then
						local okItem, item = pcall(SharedItemData.GetItem, id)
						if okItem and item and item.Params then
							local img = trackerExtractImage(item.Params)
							if img then
								TrackerImageCache[id] = img
							end
						end
					end
					itemDict[id] = {
						id = id,
						name = TrackerNameCache[id] or id,
						image = TrackerImageCache[id] or "",
						count = 0,
					}
					table.insert(itemOrder, id)
				end
				itemDict[id].count = itemDict[id].count + amt
			end
		end
	end

	local units = {}
	local allItems = {}
	for _, id in ipairs(itemOrder) do
		local item = itemDict[id]
		table.insert(allItems, item)
		if id:find("^unit_") and id ~= "unit_more" then
			table.insert(units, item)
		end
	end

	local seeds = math.floor(tonumber(seedsRaw) or 0)
	local luckyBlocks = math.floor(tonumber(luckyRaw) or 0)
	local candy = math.floor(tonumber(candyRaw) or 0)

	local x2Seeds = hasGamePass("double_seed", "2x", "doubleseed", "x2seed", "seedmultip")
	local x3Speed = hasGamePass("gamespeed_3", "speed_3", "3x", "triplespeed", "x3speed", "speedmultip")

	local stateStr = getTrackerMapDisplay()

	local invKey = ""
	for _, item in ipairs(units) do
		invKey = invKey .. item.id .. "=" .. item.count .. ";"
	end
	local payloadKey = stateStr .. "|" .. seeds .. "|" .. candy .. "|" .. luckyBlocks .. "|" .. invKey .. "|" .. currentActionText

	local now = os.time()
	local forceSync = (now - trackerLastForcedSync) >= TRACKER_FORCE_INTERVAL
	if payloadKey == trackerLastPayloadKey and not forceSync then
		return
	end
	if forceSync then
		trackerLastForcedSync = now
	end

	local body = {
		username = LocalPlayer.Name,
		seeds = seeds,
		lucky_blocks = luckyBlocks,
		candy = candy,
		units = #units,
		lobby = stateStr,
		status = "online",
		action = currentActionText,
		x2_seeds = x2Seeds,
		x3_speed = x3Speed,
		inventory = allItems,
	}

	local rid = trackerEnsureRecord(LocalPlayer.Name)
	local res
	if rid then
		res = trackerWrite("PATCH", "/api/collections/gtd_accounts/records/" .. rid, body)
	else
		local createRes = trackerWrite("POST", "/api/collections/gtd_accounts/records", body)
		if createRes and createRes.StatusCode == 200 then
			local ok2, created = pcall(HttpService.JSONDecode, HttpService, createRes.Body)
			if ok2 and created and created.id then
				trackerRecordId = created.id
			end
		end
		res = createRes
	end

	if res and res.StatusCode and res.StatusCode >= 200 and res.StatusCode < 300 then
		trackerLastPayloadKey = payloadKey
	elseif res and res.StatusCode == 404 then
		trackerRecordId = nil
	end
end

task.spawn(function()
	pcall(syncTracker)
	while true do
		task.wait(TRACKER_FALLBACK_INTERVAL)
		pcall(syncTracker)
	end
end)

local function isAllowedMap(lobby, mapId)
	if lobby:GetAttribute("Mode") ~= nil then
		return false
	end
	local allowed = lobby:GetAttribute("AllowedMaps")
	if not allowed then
		return true
	end
	for id in string.gmatch(allowed, "[^;]+") do
		if id == mapId then
			return true
		end
	end
	return false
end

local function getEntryPart(lobby)
	local cage = lobby:FindFirstChild("Cage")
	if cage then
		local part = cage:FindFirstChildWhichIsA("BasePart")
		if part then
			return part
		end
	end
	return lobby:FindFirstChild("Detector") or lobby.PrimaryPart
end

local function getHumanoidRootPart(timeout)
	local start = tick()
	while tick() - start < (timeout or 5) do
		local character = LocalPlayer.Character
		local hrp = character and character:FindFirstChild("HumanoidRootPart")
		if hrp then
			return hrp
		end
		task.wait(0.2)
	end
	return nil
end

local function teleportInto(lobby)
	local hrp = getHumanoidRootPart(5)
	local part = lobby and lobby.Parent and getEntryPart(lobby)
	if not (hrp and part) then
		return false
	end
	hrp.CFrame = part.CFrame + Vector3.new(0, 3, 0)
	return true
end

local function waitForLobbyId(timeout)
	local start = tick()
	while tick() - start < (timeout or 5) do
		local id = LocalPlayer:GetAttribute("LobbyId")
		if id then
			return id
		end
		task.wait(0.25)
	end
	return nil
end

local function getGameLobbiesByTag()
	return CollectionService:GetTagged("GameLobby")
end

local function getGameLobbiesByHierarchy()
	local lobbies = {}
	local mapFolder = Workspace:FindFirstChild("Map")
	if mapFolder then
		for _, d in ipairs(mapFolder:GetDescendants()) do
			if d:IsA("Model") and d.Name == "GameLobby" then
				table.insert(lobbies, d)
			end
		end
	end
	return lobbies
end

local function getGameLobbies()
	local lobbies = getGameLobbiesByTag()
	if #lobbies == 0 then
		lobbies = getGameLobbiesByHierarchy()
	end
	return lobbies
end

-- Prefers a fully unoccupied lobby (Players==0, not "has room" - joining a
-- lobby someone else is already in would intrude on their game) with the
-- SMALLEST MaxPlayers among candidates - a free 0/1 needs no resize at all,
-- while claiming a 0/4 still needs LobbySetMaxPlayers brought down to 1
-- afterward (below), so picking the smallest available skips that step
-- whenever a small one is free.
local function findEmptySpotForMap(mapId)
	local best = nil
	for _, lobby in ipairs(getGameLobbies()) do
		if lobby.Parent
			and not lobby:GetAttribute("MapId")
			and not lobby:GetAttribute("IsPvP")
			and not lobby:GetAttribute("IsTeleporter")
			and lobby:GetAttribute("CanPickMap")
			and isAllowedMap(lobby, mapId)
			and (lobby:GetAttribute("Players") or 0) == 0 then
			local maxPlayers = lobby:GetAttribute("MaxPlayers") or 1
			if not best or maxPlayers < (best:GetAttribute("MaxPlayers") or 1) then
				best = lobby
			end
		end
	end
	return best
end

local function invokeAndConfirm(remoteName, args, confirmFn, attempts)
	attempts = attempts or 3
	for _ = 1, attempts do
		local remote = RemoteFunctions:FindFirstChild(remoteName)
		if remote then
			pcall(remote.InvokeServer, remote, table.unpack(args))
			local start = tick()
			while tick() - start < 3 do
				local ok, confirmed = pcall(confirmFn)
				if ok and confirmed then
					return true
				end
				task.wait(0.2)
			end
		else
			task.wait(0.5)
		end
	end
	local ok, confirmed = pcall(confirmFn)
	return ok and confirmed or false
end

-- Leaving is the recovery path for a half-completed join. The AutoJoin loop
-- at the bottom only runs while LobbyId is nil, so being parked in a lobby it
-- failed to finish setting up disabled joining PERMANENTLY - the only way out
-- was a human leaving the lobby by hand. LeaveLobby_<id> is live-verified to
-- exist (it is only present for lobbies that currently exist, which is why an
-- earlier probe taken mid-match did not see it).
local function leaveLobby(lobbyId)
	local remote = lobbyId and RemoteFunctions:FindFirstChild("LeaveLobby_" .. lobbyId)
	if remote then
		pcall(remote.InvokeServer, remote)
	end
end

local function getCurrentLocation()
	local mapId = Workspace:GetAttribute("MapId")
	if not mapId or mapId == LOBBY_MAP_ID then
		return "Lobby", nil
	end
	local name = mapId
	if SharedItemData then
		local ok2, item = pcall(SharedItemData.GetItem, mapId)
		if ok2 and item and item.Params and item.Params.Name then
			name = item.Params.Name
		end
	end
	return "Map: " .. name, mapId
end

local GUIModule = waitForChain(PlayerGui, 10, "LogicHolder", "ClientLoader", "Plugins", "UserInterface", "GUI")
local GUI = GUIModule and safeRequire(GUIModule)

local function closeUnitViewer()
	if not GUI then
		return
	end
	pcall(GUI.CloseMenu, "UnitViewer")
end

local function clickGui(button)
	if not button then
		return
	end
	-- firesignal(button.Activated) is intentionally not used here: buttons
	-- whose handler yields (e.g. makes a server round trip, like the trade
	-- "Add" button) throw "ButtonBindError - attempt to yield across
	-- metamethod/C-call boundary" from the game's own UI framework when
	-- fired that way, aborting the click before it completes. A real
	-- VirtualInputManager click goes through the normal engine input
	-- pipeline instead, so the handler yields normally.
	local ok, VirtualInputManager = pcall(game.GetService, game, "VirtualInputManager")
	if ok and VirtualInputManager then
		pcall(function()
			-- AbsolutePosition excludes the topbar GuiInset, but
			-- SendMouseButtonEvent expects true screen coordinates - without
			-- adding the inset, every click here lands off-target.
			local inset = GuiService:GetGuiInset()
			local center = button.AbsolutePosition + button.AbsoluteSize / 2 + inset
			VirtualInputManager:SendMouseButtonEvent(center.X, center.Y, 0, true, game, 1)
			VirtualInputManager:SendMouseButtonEvent(center.X, center.Y, 0, false, game, 1)
		end)
	end
end

-- Clamps the lobby to a single player. Tries the remote first (one call, no
-- clicking), then falls back to the in-game control a human would use: the
-- "Max Players:" row at Screen.Bottom.Lobby, whose Down button steps the
-- count and whose Amount label shows it. Both paths live-verified.
local function setLobbyMaxPlayersToOne(spot, lobbyId)
	local function atOne()
		return spot.Parent and spot:GetAttribute("MaxPlayers") == 1
	end
	if invokeAndConfirm("LobbySetMaxPlayers_" .. lobbyId, { 1 }, atOne, 2) then
		return true
	end

	local ok, panel = pcall(function()
		return PlayerGui.GameGui.Screen.Bottom.Lobby.Frame.MaxPlayers.Bg.Frame.MaxPlayers
	end)
	local down = ok and panel and panel:FindFirstChild("Down")
	local amount = ok and panel and panel:FindFirstChild("Amount")
	if not (down and amount) then
		return atOne()
	end

	-- Bounded by the lobby's own capacity (plus slack for clicks the UI
	-- swallows mid-animation) rather than a magic number, so this can never
	-- spin: the counter only ever moves one step per click.
	warn("[Kirayu Headless] LobbySetMaxPlayers didn't confirm - falling back to clicking the Max Players '-' button.")
	for _ = 1, (tonumber(spot:GetAttribute("MaxPlayers")) or 20) + 5 do
		if atOne() or tonumber(amount.Text) == 1 then
			break
		end
		clickGui(down)
		task.wait(0.25)
	end
	-- Let the clamped value replicate back before judging success.
	local deadline = tick() + 2
	while not atOne() and tick() < deadline do
		task.wait(0.2)
	end
	return atOne()
end

-- Scrolls a child into the ScrollingFrame's visible viewport before it's
-- clicked. ScrollingFrame clips descendants outside the viewport, and that
-- clip also blocks input hit-testing, not just rendering - so a
-- VirtualInputManager click computed from AbsolutePosition lands on nothing
-- if the item is currently scrolled out of view (observed: inventory units
-- only got added once manually scrolled into sight first).
local function ScrollIntoView(scrollingFrame, child)
	local framePos = scrollingFrame.AbsolutePosition
	local frameSize = scrollingFrame.AbsoluteSize
	local relY = child.AbsolutePosition.Y - framePos.Y

	if relY < 0 then
		scrollingFrame.CanvasPosition = Vector2.new(scrollingFrame.CanvasPosition.X, scrollingFrame.CanvasPosition.Y + relY - 10)
		task.wait(0.1)
	elseif relY + child.AbsoluteSize.Y > frameSize.Y then
		scrollingFrame.CanvasPosition = Vector2.new(scrollingFrame.CanvasPosition.X, scrollingFrame.CanvasPosition.Y + (relY + child.AbsoluteSize.Y - frameSize.Y) + 10)
		task.wait(0.1)
	end
end

-- Back to the LobbySetMap_<id> remote (mapId, difficulty, false) rather than
-- clicking the map picker: the picker could be covered by whatever popup
-- happened to be open, and a swallowed click looks exactly like a lobby that
-- refused to take the map.
--
-- Two things are deliberately kept from the UI version, because both were real
-- bugs rather than UI artefacts:
--   * EXACT match on ChosenDifficulty. The original also accepted "anything
--     that differs from the value before the call", which on a fresh lobby
--     (nil) meant the server's own default was accepted as if we had chosen
--     it - that is how Hard-unlocked accounts kept landing in Normal.
--   * A 5s confirm window, not 1s. At the 5 FPS this runs at, 1s is ~5 frames
--     of replication; timing out early falls through to the next difficulty
--     and each click re-applies, so the LAST one wins - the "picked 3, then 2,
--     then 1" downgrade.
local function setLobbyDifficulty(spot, lobbyId, mapId)
	local remote = RemoteFunctions:FindFirstChild("LobbySetMap_" .. lobbyId)
	if not remote then
		return nil
	end

	for _, difficulty in ipairs(buildDifficultyOrder()) do
		if not spot.Parent then
			return nil
		end
		pcall(remote.InvokeServer, remote, mapId, difficulty, false)

		local start = tick()
		while tick() - start < 5 do
			if not spot.Parent then
				return nil
			end
			if spot:GetAttribute("MapId") == mapId
				and spot:GetAttribute("ChosenDifficulty") == difficulty then
				return difficulty
			end
			task.wait(0.1)
		end
	end
	return nil
end

local function hostLobby(mapId, autoStart)
	local spot
	for _ = 1, 3 do
		spot = findEmptySpotForMap(mapId)
		if spot and teleportInto(spot) then
			break
		end
		spot = nil
		task.wait(0.5)
	end
	if not spot then
		return false
	end

	local lobbyId = waitForLobbyId(5)
	if not lobbyId then
		return false
	end

	-- Earliest possible attempt to shut the lobby. The Max Players control only
	-- exists once a map has been accepted, so it cannot be clicked yet - but the
	-- remote works immediately, and every second the lobby sits at its default
	-- cap (4, or 20 on some pads) is a second a stranger can walk in. Best
	-- effort only; the real enforcement is setLobbyMaxPlayersToOne below.
	pcall(function()
		local r = RemoteFunctions:FindFirstChild("LobbySetMaxPlayers_" .. lobbyId)
		if r then
			r:InvokeServer(1)
		end
	end)

	local chosen = setLobbyDifficulty(spot, lobbyId, mapId)
	if not chosen then
		-- Bail out rather than standing in a lobby with no map set; otherwise
		-- AutoJoin's LobbyId guard never lets us try again.
		leaveLobby(lobbyId)
		return false
	end

	if not setLobbyMaxPlayersToOne(spot, lobbyId) then
		leaveLobby(lobbyId)
		return false, chosen
	end

	if autoStart then
		-- Confirmed by actually landing in a match. The original passed a
		-- confirmFn of ${"`"}function() return true end${"`"}, so a start that silently
		-- failed still reported success and left the account parked until the
		-- 30s watchdog noticed.
		if not invokeAndConfirm("StartLobby_" .. lobbyId, {}, isInActiveMatch, 2) then
			leaveLobby(lobbyId)
			return false, chosen
		end
	end

	return true, chosen
end

local SPEED_VALUES = { ["x1"] = 1, ["x2"] = 2, ["x3"] = 3 }

local cachedWaveControls, cachedWaveControlsMapId = nil, nil

local function getWaveControls()
	local mapId = Workspace:GetAttribute("MapId")
	if cachedWaveControls and cachedWaveControlsMapId == mapId and cachedWaveControls.Parent then
		return cachedWaveControls
	end
	local waveControls = PlayerGui:FindFirstChild("GameGuiNoInset")
	waveControls = waveControls and waveControls:FindFirstChild("Screen")
	waveControls = waveControls and waveControls:FindFirstChild("Top")
	waveControls = waveControls and waveControls:FindFirstChild("WaveControls")
	cachedWaveControls = waveControls
	cachedWaveControlsMapId = mapId
	return waveControls
end

-- Returns true once BOTH auto-skip and the target tick speed are confirmed
-- already in effect, so the caller can stop retrying. Anything not yet in
-- effect gets a click / a ChangeTickSpeed fired on the way past.
-- Auto Skip stays ON for the whole round, by explicit preference: the farm
-- rate matters more than the extra build time holding it off would buy.
local function applyAutoSkipAndMaxSpeed()
	-- Auto Skip is server-side now: the button fires RemoteEvents.SetAutoSkip(bool)
	-- and the server mirrors it into Workspace's "AutoSkip" attribute (true or nil).
	-- The button has no "Auto Skip: On" label any more, so the old text check never
	-- matched and clicked it on every pass - toggling it off as often as on.
	local autoSkipOn = Workspace:GetAttribute("AutoSkip") == true
	if not autoSkipOn then
		local setAutoSkip = ReplicatedStorage.RemoteEvents:FindFirstChild("SetAutoSkip")
		if setAutoSkip then
			pcall(setAutoSkip.FireServer, setAutoSkip, true)
		end
	end

	local hasX3 = hasGamePass("gamespeed_3", "speed_3", "3x", "triplespeed", "x3speed", "speedmultip")
	local target = SPEED_VALUES[State.PreferredSpeed] or (hasX3 and 3 or 2)
	local speedOn = Workspace:GetAttribute("TickSpeed") == target
	if not speedOn then
		pcall(RF_ChangeTickSpeed.FireServer, RF_ChangeTickSpeed, target)
	end

	return autoSkipOn and speedOn
end

-- Applied on the match-start edge, not on the next slow tick. A single
-- attempt at that moment is unreliable - WaveControls usually is not built
-- yet, and the server resets TickSpeed for a fresh round - so this retries
-- fast until both are confirmed, then drops back to a cheap maintenance poll
-- (which only re-fires if something turned them off again). Polls at 1s while
-- in the lobby purely to catch the transition promptly; that is a single
-- GetAttribute, so it costs effectively nothing.
-- Instant speed + skip, event-driven instead of waiting on a poll and on the
-- WaveControls UI being built. Live-verified in the game's own GameControls
-- module: Auto Skip is purely client-side - whenever Workspace.CanSkipWave
-- turns true it just calls SkipWave("y") - so firing that remote ourselves
-- the moment the attribute flips does the same thing with zero UI delay.
-- ChangeTickSpeed likewise needs no UI, so it fires on the match edge and
-- again whenever the server resets TickSpeed.
do
local RF_SkipWave = ReplicatedStorage.RemoteEvents:FindFirstChild("SkipWave") -- a RemoteEvent now

local function targetTickSpeed()
	local hasX3 = hasGamePass("gamespeed_3", "speed_3", "3x", "triplespeed", "x3speed", "speedmultip")
	return SPEED_VALUES[State.PreferredSpeed] or (hasX3 and 3 or 2)
end

local function applySpeedNow()
	if isInActiveMatch() and Workspace:GetAttribute("TickSpeed") ~= targetTickSpeed() then
		task.spawn(pcall, RF_ChangeTickSpeed.FireServer, RF_ChangeTickSpeed, targetTickSpeed())
	end
end

local function skipNow()
	if RF_SkipWave and isInActiveMatch() and Workspace:GetAttribute("CanSkipWave") then
		task.spawn(pcall, RF_SkipWave.FireServer, RF_SkipWave)
	end
end

Workspace:GetAttributeChangedSignal("CanSkipWave"):Connect(skipNow)
Workspace:GetAttributeChangedSignal("TickSpeed"):Connect(applySpeedNow)
MapIdChanged:Connect(function()
	applySpeedNow()
	skipNow()
end)
applySpeedNow()
skipNow()
end

-- Kept as a slow backup: also flips the visible Auto Skip toggle on so the
-- game's own client logic keeps skipping too.
task.spawn(function()
	while true do
		local done = false
		if isInActiveMatch() then
			local ok, applied = pcall(applyAutoSkipAndMaxSpeed)
			done = ok and applied
		end
		task.wait(done and 3 or 0.3)
	end
end)

local PERF_LIGHTING_EFFECT_NAMES = { "Bloom", "SunRays", "ColorCorrection" }

local PerfMode = {
	enabled = false,
	entitiesConn = nil,
	savedGlobalShadows = nil,
	hudManuallyHidden = false,
}

local function setModelHidden(root, hidden)
	local modifier = hidden and 1 or 0
	for _, d in ipairs(root:GetDescendants()) do
		if d:IsA("BasePart") then
			d.LocalTransparencyModifier = modifier
		elseif d:IsA("ParticleEmitter") or d:IsA("Trail") or d:IsA("Beam") then
			d.Enabled = not hidden
		end
	end
end

local function setEntitiesHidden(entitiesFolder, hidden)
	for _, model in ipairs(entitiesFolder:GetChildren()) do
		if model:IsA("Model") then
			pcall(setModelHidden, model, hidden)
		end
	end
end

local function getMapFolders()
	local map = Workspace:FindFirstChild("Map")
	return map and map:FindFirstChild("Entities"), map and map:FindFirstChild("Model")
end

local function refreshPerformanceStripping()
	if not (PerfMode.enabled and isInActiveMatch()) then
		return
	end

	local entitiesFolder, decorFolder = getMapFolders()

	if decorFolder then
		pcall(setModelHidden, decorFolder, true)
	end

	if PerfMode.entitiesConn then
		PerfMode.entitiesConn:Disconnect()
		PerfMode.entitiesConn = nil
	end
	if entitiesFolder then
		setEntitiesHidden(entitiesFolder, true)
		PerfMode.entitiesConn = entitiesFolder.ChildAdded:Connect(function(child)
			if PerfMode.enabled and child:IsA("Model") then
				pcall(setModelHidden, child, true)
			end
		end)
	end
end

local function restorePerformanceStripping()
	local entitiesFolder, decorFolder = getMapFolders()
	if decorFolder then
		pcall(setModelHidden, decorFolder, false)
	end
	if entitiesFolder then
		setEntitiesHidden(entitiesFolder, false)
	end
end

local DIM_TRANSPARENCY = 0
local DIM_DISPLAY_ORDER = 150
local HUD_DISPLAY_ORDER = 200
local EYE_DISPLAY_ORDER = 210

local function newScreenGui(name, order)
	local gui = Instance.new("ScreenGui")
	gui.Name = name
	gui.ResetOnSpawn = false
	gui.IgnoreGuiInset = true
	gui.DisplayOrder = order
	return gui
end

local DimGui, DimFrame
local function ensureDimGui()
	if DimGui then
		return
	end
	DimGui = newScreenGui("PerfModeDim", DIM_DISPLAY_ORDER)

	DimFrame = Instance.new("Frame")
	DimFrame.Name = "Dim"
	DimFrame.Size = UDim2.fromScale(1, 1)
	DimFrame.BackgroundColor3 = Color3.new(0, 0, 0)
	DimFrame.BackgroundTransparency = DIM_TRANSPARENCY
	DimFrame.BorderSizePixel = 0
	DimFrame.Active = false
	DimFrame.Visible = false
	DimFrame.Parent = DimGui

	DimGui.Parent = PlayerGui
end

local RunStats = {
	startClock = nil,
	startSeeds = nil,
}

local function formatNumber(n)
	n = math.floor(n or 0)
	local sign = n < 0 and "-" or ""
	local digits = tostring(math.abs(n)):reverse():gsub("(%d%d%d)", "%1,"):reverse():gsub("^,", "")
	return sign .. digits
end

local function formatDuration(totalSeconds)
	totalSeconds = math.floor(totalSeconds)
	local hours = math.floor(totalSeconds / 3600)
	local minutes = math.floor((totalSeconds % 3600) / 60)
	local seconds = totalSeconds % 60
	if hours > 0 then
		return string.format("%d:%02d:%02d", hours, minutes, seconds)
	end
	return string.format("%d:%02d", minutes, seconds)
end

-- Despite the name (kept so every caller stays as it was), the HUD and run
-- stats track Corn Candy here: CurrencyHalloween26 is the corn maze's currency.
local function getSeeds()
	local ok, v = pcall(ClientDataHandler.GetValue, "CurrencyHalloween26")
	return (ok and type(v) == "number") and v or 0
end


task.spawn(function()
	while not isInActiveMatch() do
		task.wait(1)
	end
	RunStats.startClock = os.clock()
	RunStats.startSeeds = getSeeds()
end)

local HUD_SEEDS_ICON = "rbxassetid://105218737700605" -- the game's own Corn Candy icon (map picker rewards)
local HUD_TEXT_COLOR = Color3.new(1, 1, 1)
local HUD_STROKE_COLOR = Color3.new(0, 0, 0)
local HUD_GAINED_COLOR = Color3.fromRGB(150, 255, 150)

local function applyHudTextStyle(label, size, color)
	label.Font = Enum.Font.Cartoon
	label.TextSize = size
	label.TextColor3 = color
	label.TextXAlignment = Enum.TextXAlignment.Left
	local stroke = Instance.new("UIStroke")
	stroke.Color = HUD_STROKE_COLOR
	stroke.Thickness = 3
	stroke.Parent = label
end

local function newIconLabel(name, image, size, parent)
	local icon = Instance.new("ImageLabel")
	icon.Name = name
	icon.BackgroundTransparency = 1
	icon.Size = UDim2.fromOffset(size, size)
	icon.Image = image
	icon.Parent = parent
	local ratio = Instance.new("UIAspectRatioConstraint")
	ratio.AspectRatio = 1
	ratio.Parent = icon
	return icon
end

local HudGui, HudPanel, HudNameText, HudMapText, HudRuntimeText, HudSeedsText, HudGainedText, HudLogText
local function ensureHud()
	if HudGui then
		return
	end
	HudGui = newScreenGui("KirayuHub", HUD_DISPLAY_ORDER)

	HudPanel = Instance.new("Frame")
	HudPanel.Name = "Panel"
	HudPanel.BackgroundTransparency = 1
	local topInset = select(1, GuiService:GetGuiInset()).Y
	HudPanel.AnchorPoint = Vector2.new(0.5, 0.5)
	HudPanel.Position = UDim2.new(0.5, 0, 0.42, topInset)
	HudPanel.Size = UDim2.fromOffset(0, 0)
	HudPanel.AutomaticSize = Enum.AutomaticSize.XY
	HudPanel.Visible = false
	HudPanel.Parent = HudGui

	local mainLayout = Instance.new("UIListLayout")
	mainLayout.Padding = UDim.new(0, 10)
	mainLayout.SortOrder = Enum.SortOrder.LayoutOrder
	mainLayout.HorizontalAlignment = Enum.HorizontalAlignment.Center
	mainLayout.Parent = HudPanel

	HudNameText = Instance.new("TextLabel")
	HudNameText.Name = "PlayerName"
	HudNameText.BackgroundTransparency = 1
	HudNameText.Size = UDim2.fromOffset(0, 26)
	HudNameText.AutomaticSize = Enum.AutomaticSize.X
	HudNameText.LayoutOrder = 0
	HudNameText.Parent = HudPanel
	applyHudTextStyle(HudNameText, 22, HUD_TEXT_COLOR)
	HudNameText.TextXAlignment = Enum.TextXAlignment.Center

	HudMapText = Instance.new("TextLabel")
	HudMapText.Name = "Map"
	HudMapText.BackgroundTransparency = 1
	HudMapText.Size = UDim2.fromOffset(0, 26)
	HudMapText.AutomaticSize = Enum.AutomaticSize.X
	HudMapText.LayoutOrder = 1
	HudMapText.Parent = HudPanel
	applyHudTextStyle(HudMapText, 22, HUD_TEXT_COLOR)
	HudMapText.TextXAlignment = Enum.TextXAlignment.Center

	local seedsRow = Instance.new("Frame")
	seedsRow.Name = "SeedsRow"
	seedsRow.BackgroundTransparency = 1
	seedsRow.Size = UDim2.fromOffset(0, 0)
	seedsRow.AutomaticSize = Enum.AutomaticSize.XY
	seedsRow.LayoutOrder = 2
	seedsRow.Parent = HudPanel
	local seedsRowLayout = Instance.new("UIListLayout")
	seedsRowLayout.FillDirection = Enum.FillDirection.Horizontal
	seedsRowLayout.VerticalAlignment = Enum.VerticalAlignment.Center
	seedsRowLayout.Padding = UDim.new(0, 6)
	seedsRowLayout.SortOrder = Enum.SortOrder.LayoutOrder
	seedsRowLayout.Parent = seedsRow
	local seedsIcon = newIconLabel("Icon", HUD_SEEDS_ICON, 50, seedsRow)
	seedsIcon.LayoutOrder = 0
	HudSeedsText = Instance.new("TextLabel")
	HudSeedsText.Name = "Text"
	HudSeedsText.BackgroundTransparency = 1
	HudSeedsText.Size = UDim2.fromOffset(0, 50)
	HudSeedsText.AutomaticSize = Enum.AutomaticSize.X
	HudSeedsText.LayoutOrder = 1
	HudSeedsText.Parent = seedsRow
	applyHudTextStyle(HudSeedsText, 36, HUD_TEXT_COLOR)

	HudGainedText = Instance.new("TextLabel")
	HudGainedText.Name = "Gained"
	HudGainedText.BackgroundTransparency = 1
	HudGainedText.Size = UDim2.fromOffset(0, 50)
	HudGainedText.AutomaticSize = Enum.AutomaticSize.X
	HudGainedText.LayoutOrder = 2
	HudGainedText.Parent = seedsRow
	applyHudTextStyle(HudGainedText, 36, HUD_GAINED_COLOR)

	HudRuntimeText = Instance.new("TextLabel")
	HudRuntimeText.Name = "Runtime"
	HudRuntimeText.BackgroundTransparency = 1
	HudRuntimeText.Size = UDim2.fromOffset(0, 26)
	HudRuntimeText.AutomaticSize = Enum.AutomaticSize.X
	HudRuntimeText.LayoutOrder = 3
	HudRuntimeText.Parent = HudPanel
	applyHudTextStyle(HudRuntimeText, 22, HUD_TEXT_COLOR)
	HudRuntimeText.TextXAlignment = Enum.TextXAlignment.Center

	HudLogText = Instance.new("TextLabel")
	HudLogText.Name = "Status"
	HudLogText.BackgroundTransparency = 1
	HudLogText.Size = UDim2.fromOffset(0, 0)
	HudLogText.AutomaticSize = Enum.AutomaticSize.XY
	HudLogText.LayoutOrder = 4
	HudLogText.TextWrapped = false
	HudLogText.Parent = HudPanel
	applyHudTextStyle(HudLogText, 16, Color3.fromRGB(190, 190, 190))
	HudLogText.TextXAlignment = Enum.TextXAlignment.Center

	HudGui.Parent = PlayerGui
end

local hudStatusBase = ""
local hudStatusAnimated = false

local function pushHudLog(msg)
	local base, hits = msg:gsub("%.%.%.$", "")
	hudStatusBase = base
	hudStatusAnimated = hits > 0
	currentActionText = base
	if HudLogText then
		HudLogText.Text = hudStatusAnimated and (hudStatusBase .. "...") or hudStatusBase
	end
	-- syncTracker walks the entire inventory AND does an HTTP round trip on
	-- every call, and pushHudLog fires on lots of small state changes.
	-- Throttled hard here; the periodic tracker loop (15s) still catches
	-- anything this skips, so a tighter throttle bought nothing but CPU burn.
	if tick() - (RunStats.lastHudLogSyncAt or 0) > 10 then
		RunStats.lastHudLogSyncAt = tick()
		pcall(syncTracker)
	end
end

task.spawn(function()
	local dotCount = 3
	while true do
		task.wait(0.5)
		-- Purely cosmetic, so do no work at all while the HUD is hidden.
		if hudStatusAnimated and HudLogText and HudPanel and HudPanel.Visible then
			dotCount = (dotCount % 3) + 1
			HudLogText.Text = hudStatusBase .. string.rep(".", dotCount)
		end
	end
end)

local EyeGui, EyeButton
local refreshPerfVisibility

local function ensureEyeButton()
	if EyeGui then
		return
	end
	EyeGui = newScreenGui("KirayuHubEyeToggle", EYE_DISPLAY_ORDER)
	EyeGui.Enabled = false

	local topInset = select(1, GuiService:GetGuiInset()).Y

	EyeButton = Instance.new("TextButton")
	EyeButton.Name = "EyeToggle"
	EyeButton.AnchorPoint = Vector2.new(1, 0)
	EyeButton.Position = UDim2.new(1, -14, 0, topInset + 14)
	EyeButton.Size = UDim2.fromOffset(38, 38)
	EyeButton.BackgroundColor3 = Color3.new(0, 0, 0)
	EyeButton.BackgroundTransparency = 0.4
	EyeButton.AutoButtonColor = false
	EyeButton.Font = Enum.Font.SourceSansBold
	EyeButton.TextSize = 20
	EyeButton.TextColor3 = Color3.new(1, 1, 1)
	EyeButton.Text = "\240\159\145\129"
	EyeButton.Parent = EyeGui

	local corner = Instance.new("UICorner")
	corner.CornerRadius = UDim.new(1, 0)
	corner.Parent = EyeButton

	EyeButton.Activated:Connect(function()
		PerfMode.hudManuallyHidden = not PerfMode.hudManuallyHidden
		refreshPerfVisibility()
	end)

	EyeGui.Parent = PlayerGui
end

refreshPerfVisibility = function()
	local shouldShow = PerfMode.enabled and isInActiveMatch() and not PerfMode.hudManuallyHidden
	if DimFrame then
		DimFrame.Visible = shouldShow
	end
	if HudPanel then
		HudPanel.Visible = shouldShow
	end
	if EyeButton then
		EyeButton.Text = PerfMode.hudManuallyHidden and "\240\159\153\136" or "\240\159\145\129"
	end
end

local function refreshHud()
	if not (HudPanel and HudPanel.Visible) then
		return
	end

	local seeds = getSeeds()

	HudNameText.Text = LocalPlayer.Name
	HudMapText.Text = getCurrentLocation()
	HudSeedsText.Text = formatNumber(seeds)
	HudRuntimeText.Text = RunStats.startClock and formatDuration(os.clock() - RunStats.startClock) or "--"

	if RunStats.startSeeds then
		local delta = seeds - RunStats.startSeeds
		HudGainedText.Text = "(" .. (delta >= 0 and "+" or "") .. formatNumber(delta) .. ")"
	else
		HudGainedText.Text = "(+0)"
	end
end

task.spawn(function()
	while true do
		pcall(refreshHud)
		task.wait(2)
	end
end)

local function applyPerformanceEffects()
	if not (PerfMode.enabled and isInActiveMatch()) then
		return
	end
	refreshPerformanceStripping()
	for _, name in ipairs(PERF_LIGHTING_EFFECT_NAMES) do
		local fx = Lighting:FindFirstChild(name)
		if fx then
			fx.Enabled = false
		end
	end
	if PerfMode.savedGlobalShadows == nil then
		PerfMode.savedGlobalShadows = Lighting.GlobalShadows
	end
	Lighting.GlobalShadows = false
	-- PerfMode already covers the whole screen with an opaque black frame, so
	-- every frame the emulator spends rendering the 3D scene is drawn and then
	-- thrown away. Dropping render quality (and, where the executor exposes it,
	-- 3D rendering altogether) is therefore visually free and is by far the
	-- largest single saving on a 1-core LDPlayer instance. UI still renders, so
	-- the HUD and every click path are unaffected. Both are pcall'd: neither is
	-- guaranteed to exist on a given executor.
	pcall(function()
		settings().Rendering.QualityLevel = Enum.QualityLevel.Level01
	end)
	ensureDimGui()
	ensureHud()
	ensureEyeButton()
	EyeGui.Enabled = true
	refreshPerfVisibility()
	refreshHud()
end

local function onMapExited()
	pcall(function()
		game:GetService("RunService"):Set3dRenderingEnabled(true)
	end)
	restorePerformanceStripping()
	for _, name in ipairs(PERF_LIGHTING_EFFECT_NAMES) do
		local fx = Lighting:FindFirstChild(name)
		if fx then
			fx.Enabled = true
		end
	end
	if PerfMode.savedGlobalShadows ~= nil then
		Lighting.GlobalShadows = PerfMode.savedGlobalShadows
	end
	if DimFrame then
		DimFrame.Visible = false
	end
	if HudPanel then
		HudPanel.Visible = false
	end
	if EyeGui then
		EyeGui.Enabled = false
	end
end

local function setPerformanceMode(on)
	PerfMode.enabled = on
	if on then
		applyPerformanceEffects()
	else
		if PerfMode.entitiesConn then
			PerfMode.entitiesConn:Disconnect()
			PerfMode.entitiesConn = nil
		end
		onMapExited()
	end
end

task.spawn(function()
	while true do
		MapIdChanged:Wait()
		local ok, err = pcall(function()
			if isInActiveMatch() then
				if PerfMode.enabled then
					task.wait(0.5)
					applyPerformanceEffects()
				end
			else
				if PerfMode.entitiesConn then
					PerfMode.entitiesConn:Disconnect()
					PerfMode.entitiesConn = nil
				end
				onMapExited()
			end
		end)
		if not ok then
			warn("[Kirayu Headless] Performance mode watcher error (recovered): " .. tostring(err))
		end
	end
end)

setPerformanceMode(true)

task.spawn(function()
	while true do
		pcall(function()
			local gui = PlayerGui:FindFirstChild("CutsceneSkip")
			local btn = gui and gui:FindFirstChild("Cancel")
			if btn then
				task.wait(0.5)
				if btn.Parent then
					clickGui(btn)
				end
			end
		end)
		task.wait(1)
	end
end)

local function pickDifficultyVoteButton(itemsFrame)
	for _, id in ipairs(buildDifficultyOrder()) do
		local btn = itemsFrame:FindFirstChild(id)
		if btn and not btn.IsLocked.Visible then
			return btn
		end
	end
	return nil
end

local function voteDifficulty(itemsFrame)
	local remote = RemoteFunctions:FindFirstChild("PlaceDifficultyVote")
	if remote then
		for _, difficulty in ipairs(buildDifficultyOrder()) do
			local ok, result = pcall(remote.InvokeServer, remote, difficulty)
			if ok and result ~= false then
				return true
			end
		end
		return false
	end

	local btn = pickDifficultyVoteButton(itemsFrame)
	if btn then
		clickGui(btn)
		return true
	end
	return false
end

local onMatchRestarted = nil
-- Assigned down in the Jungle section. It has to be forward-declared here
-- because the restart watcher below is a closure: the Jungle table is a local
-- declared ~1000 lines later, so naming it directly in that closure would
-- resolve to a nil global instead.
local onGateClearedAtOutcome = nil

-- These two run every tick of the watcher below, forever. Re-walking a
-- 6-deep instance chain each time is pure overhead once resolved, so the
-- resolved nodes are cached and only re-resolved if the GUI is rebuilt
-- (Parent goes nil).
local ProbeCache = {}

local function probeMiddle(name)
	local node = ProbeCache[name]
	if not (node and node.Parent) then
		node = PlayerGui.GameGui.Screen.Middle[name]
		ProbeCache[name] = node
	end
	return node
end

local function probeDifficultyVote()
	local dv = probeMiddle("DifficultyVote")
	return dv.Visible, dv.Items.Frame.Items.Items
end

local function probeGameEnd()
	local gameEnd = probeMiddle("GameEnd")
	local frame = gameEnd.Items.Frame
	local outcome = "Match"
	if frame.Defeat.Visible then
		outcome = "Defeat"
	elseif frame.Victory.Visible then
		outcome = "Victory"
	elseif frame.Tie.Visible then
		outcome = "Tie"
	end
	return gameEnd.Visible, frame.Actions.Items.Again, outcome
end

task.spawn(function()
	local RETRY_INTERVAL = 0.5
	local RESTART_SETTLE_DELAY = 0.5
	local lastDifficultyPickAttempt = 0
	local lastRestartAttempt = 0
	local wasOutcomeVisible = false
	local outcomeVisibleSince = nil
	local hasLoggedRestarting = false
	local lastStuckWarn = 0
	local lastViewerClose = 0
	while true do
		task.wait(0.5)

		local ok, err = pcall(function()
			-- Sweeps for a stray UnitViewer popup every few seconds instead of
			-- making a module call + pcall on literally every frame.
			if tick() - lastViewerClose > 3 then
				lastViewerClose = tick()
				closeUnitViewer()
			end
			local okDv, dvVisible, itemsFrame = pcall(probeDifficultyVote)
			if okDv and dvVisible then
				if tick() - lastDifficultyPickAttempt > RETRY_INTERVAL then
					voteDifficulty(itemsFrame)
					lastDifficultyPickAttempt = tick()
				end
			else
				lastDifficultyPickAttempt = 0
			end

			local okGe, outcomeVisible, again, outcomeType = pcall(probeGameEnd)
			outcomeVisible = okGe and outcomeVisible or false

			if outcomeVisible then
				if not outcomeVisibleSince then
					outcomeVisibleSince = tick()
					hasLoggedRestarting = false
					pushHudLog((outcomeType or "Match") .. " - waiting for UI...")
				end

				local settled = tick() - outcomeVisibleSince >= RESTART_SETTLE_DELAY
				if settled then
					-- Gate complete? Leave to the lobby instead of replaying a
					-- difficulty we are finished with. This used to click
					-- "Again" here and only check the gate once the outcome
					-- screen closed, so every phase transition burned a full
					-- extra round at the old difficulty before abandoning it.
					-- Bounded to 15s: if the leave does not take we fall
					-- through to a normal restart rather than sitting on the
					-- outcome screen forever.
					local handled = false
					if onGateClearedAtOutcome and tick() - outcomeVisibleSince < 15 then
						local okGate, res = pcall(onGateClearedAtOutcome)
						handled = okGate and res == true
					end
					if not handled then
						if not hasLoggedRestarting then
							pushHudLog("Restarting...")
							hasLoggedRestarting = true
						end
						if tick() - lastRestartAttempt > RETRY_INTERVAL then
							if RF_RestartGame then
								pcall(RF_RestartGame.InvokeServer, RF_RestartGame)
							end
							clickGui(again)
							lastRestartAttempt = tick()
						end
					end
				end

				if tick() - outcomeVisibleSince > 10 and tick() - lastStuckWarn > 10 then
					warn("[Kirayu Headless] Outcome screen has stayed visible for " .. math.floor(tick() - outcomeVisibleSince) .. "s despite repeated 'Again' clicks - the click likely isn't registering on this executor.")
					pushHudLog("Stuck on outcome screen (" .. math.floor(tick() - outcomeVisibleSince) .. "s)")
					lastStuckWarn = tick()
				end
			else
				lastRestartAttempt = 0
				outcomeVisibleSince = nil
				hasLoggedRestarting = false
				if wasOutcomeVisible and onMatchRestarted then
					onMatchRestarted()
				end
			end
			wasOutcomeVisible = outcomeVisible
		end)
		if not ok then
			warn("[Kirayu Headless] Restart loop error (recovered): " .. tostring(err))
		end
	end
end)

local Macro = {
	events = {},
	playing = false,
	autoLoop = false,
	-- Overwritten per-phase by Jungle.loadPhaseMacro below (each phase in
	-- Jungle.phases declares its own ${"`"}mode${"`"}). This default only matters before
	-- the first phase loads.
	mode = "money",
}

local function shallowCopy(t)
	local out = {}
	for k, v in pairs(t) do
		out[k] = v
	end
	return out
end

local ACTION_RETRY_TIMEOUT = 60

-- Fires the remote unconditionally and lets the SERVER decide, which is what
-- the known-good build does.
--
-- Two smarter versions were tried here and BOTH lost rounds:
--   * gating on getSeeds() - Seeds does not change during a round at all, so
--     any action refused once never retried again;
--   * gating on getCash() - correct currency, but money is not the only reason
--     the server refuses. PlaceUnit/UpgradeUnit also reject on placement
--     cooldowns and transient state, and between waves Cash sits flat, so a
--     non-money refusal would stall that action for the full 60s timeout and
--     block every action queued behind it.
-- Retrying the call itself has neither failure mode: it costs some wasted
-- round trips while broke, and it always lands the moment the server is ready.
local function attemptAction(remote, getArgs)
	local start = tick()
	local ok, success, resultId
	repeat
		local args = getArgs()
		ok, success, resultId = pcall(remote.InvokeServer, remote, table.unpack(args))
		if ok and success then
			return ok, success, resultId
		end
		task.wait(0.1)
	until not Macro.playing or tick() - start > ACTION_RETRY_TIMEOUT
	return ok, success, resultId
end

local JITTER_MIN_STUDS = 1
local JITTER_MAX_STUDS = 3

local function jitterPlacementArgs(args)
	local payload = args[2]
	if not (type(payload) == "table" and typeof(payload.CF) == "CFrame") then
		return args
	end
	local angle = math.random() * math.pi * 2
	local magnitude = JITTER_MIN_STUDS + math.random() * (JITTER_MAX_STUDS - JITTER_MIN_STUDS)
	local offset = Vector3.new(math.cos(angle) * magnitude, 0, math.sin(angle) * magnitude)

	local jitteredPayload = shallowCopy(payload)
	jitteredPayload.CF = payload.CF + offset

	local jitteredArgs = shallowCopy(args)
	jitteredArgs[2] = jitteredPayload
	return jitteredArgs
end

-- Placed units live in Workspace.Map.Entities, each model carrying its server
-- placement id as an "ID" attribute - live-verified. Tostring-compared because
-- the recorded ids are numbers while a server-returned id may come back as a
-- string.
local function unitPositionById(id)
	local entities = Workspace:FindFirstChild("Map")
	entities = entities and entities:FindFirstChild("Entities")
	if not (entities and id) then
		return nil
	end
	for _, model in ipairs(entities:GetChildren()) do
		if tostring(model:GetAttribute("ID")) == tostring(id) then
			return model:GetPivot().Position
		end
	end
	return nil
end

-- Stand at the spot before acting on it. A place/upgrade fired while the
-- character is somewhere else across the map silently fails to register, so
-- the retry loop would burn its whole 60s on an action that could never land.
-- Skipped when already close, and done ONCE per action rather than per retry:
-- attemptAction can spin for a minute at 0.1s, and re-teleporting that fast
-- just fights the character's own physics.
local function moveToAction(pos)
	if not pos then
		return
	end
	local hrp = getHumanoidRootPart(2)
	if not hrp or (hrp.Position - pos).Magnitude < 10 then
		return
	end
	hrp.CFrame = CFrame.new(pos + Vector3.new(0, 6, 0))
	task.wait(0.15) -- let the move replicate before the remote fires
end

local function playMacro()
	if Macro.playing or #Macro.events == 0 then
		return
	end
	Macro.playing = true
	pushHudLog("Playing macro (" .. #Macro.events .. " actions)...")
	task.spawn(function()
		local ok, err = pcall(function()
		-- Anchored to an absolute wall-clock start, not chained delay-to-delay.
		-- The old version did ${"`"}task.wait(ev.t - lastT)${"`"} measured from NOW, then
		-- set lastT = ev.t - so any overhead on one action (moveToAction, a
		-- retried attemptAction, plain lag on a slow single-core emulator)
		-- pushed the wall clock later and that lost time was never recovered;
		-- it just stacked onto every wait after it. Recorded correctly with
		-- Auto Skip on or not, a macro played this way drifts further behind
		-- its own schedule with every action - by wave 15 that is minutes, and
		-- Auto Skip's wave timer does not wait for it. Scheduling each action
		-- against playStart + (ev.t - firstT) instead means a late action never
		-- pushes the NEXT one's target later - it just fires immediately and
		-- the schedule self-corrects rather than compounding.
		local firstT = Macro.events[1] and Macro.events[1].t or 0
		local playStart = tick()
		local idRemap = {}
		for _, ev in ipairs(Macro.events) do
			if not Macro.playing then
				break
			end

			local remote = (ev.action == "Place" and RF_PlaceUnit)
				or (ev.action == "Upgrade" and RF_UpgradeUnit)
				or (ev.action == "Ability" and RF_ActivateUnitAbility)
				or RF_SellUnit

			local getArgs
			if ev.action == "Place" then
				getArgs = function()
					return jitterPlacementArgs(ev.args)
				end
			else
				local args = ev.args
				if args[1] ~= nil and idRemap[args[1]] ~= nil then
					args = shallowCopy(args)
					args[1] = idRemap[args[1]]
				end
				getArgs = function()
					return args
				end
			end

			if ev.action == "Place" then
				local payload = ev.args[2]
				local cf = type(payload) == "table" and payload.CF
				moveToAction(typeof(cf) == "CFrame" and cf.Position or nil)
			else
				moveToAction(unitPositionById(getArgs()[1]))
			end

			if Macro.mode ~= "money" then
				local delay = (playStart + (ev.t - firstT)) - tick()
				if delay > 0 then
					task.wait(delay)
				end
			end

			local actionOk, success, resultId = attemptAction(remote, getArgs)

			if actionOk and ev.action == "Place" and success and ev.placedId ~= nil then
				idRemap[ev.placedId] = resultId
			end
		end
		end)
		closeUnitViewer()
		if not ok then
			warn("[Kirayu Headless] Macro playback error (recovered): " .. tostring(err))
			pushHudLog("Macro error (recovered)")
		else
			pushHudLog("Macro finished")
		end
		Macro.playing = false
	end)
end

local function decodePayload(payload)
	local info = {}
	for k, v in pairs(payload) do
		if k == "CF" and type(v) == "table" then
			info[k] = CFrame.new(table.unpack(v))
		elseif type(v) == "table" and #v == 3 then
			info[k] = Vector3.new(v[1], v[2], v[3])
		else
			info[k] = v
		end
	end
	return info
end

local function loadMacroFromJSON(jsonText)
	local ok, data = pcall(function()
		return HttpService:JSONDecode(jsonText)
	end)
	if not (ok and type(data) == "table" and type(data.actions) == "table") then
		return false, "Corrupt or unrecognized macro data"
	end

	local loaded = {}
	for _, a in ipairs(data.actions) do
		if a.type == "place" then
			table.insert(loaded, {
				t = a.gameTime or 0,
				action = "Place",
				args = { a.unitName, decodePayload(a.payload or {}) },
				placedId = tonumber(a.placedId),
				wave = a.wave,
			})
		elseif a.type == "upgrade" and a.placedId then
			table.insert(loaded, {
				t = a.gameTime or 0,
				action = "Upgrade",
				args = { tonumber(a.placedId) },
				wave = a.wave,
			})
		elseif a.type == "delete" and a.placedId then
			table.insert(loaded, {
				t = a.gameTime or 0,
				action = "Delete",
				args = { tonumber(a.placedId) },
				wave = a.wave,
			})
		elseif a.type == "ability" and a.placedId then
			table.insert(loaded, {
				t = a.gameTime or 0,
				action = "Ability",
				args = { tonumber(a.placedId) },
				wave = a.wave,
			})
		end
	end
	Macro.events = loaded
	return true
end


Macro.autoLoop = true

-- The "Round started" HUD log used to live in its own polling loop here; it
-- is folded into the single match-edge watcher further down (which was
-- already edge-detecting the exact same isInActiveMatch() transition on a
-- separate, faster tick) so only one loop polls that state.

-- ===== Auto-trade subsystem =====
-- Ported from headless-kaitun.lua. Reads gtd_summon_config (already live on
-- the tracker server) for a per-account auto_trade toggle + target + item
-- list; when on, pauses the farm (FarmPaused) and runs its own trade loop.
-- Everything here lives in its own task.spawn on a multi-second task.wait
-- cadence (5s config poll, 2s trade-loop tick) - nothing here ever runs
-- inside Macro/attemptAction's per-action loop, which is what caused the
-- previous "90% slower" regression when this was merged in before.

local TradeConfig = {
	AutoTrade = false,
	TargetPlayer = "",
	TargetJobId = "", -- when set, join this exact server instead of hopping randomly
	TradeItems = {}, -- { {unit_id = "unit_x", amount = 3}, ... }
	BanReason = nil, -- server-reported reason the last SendTradeInvite failed, or nil
	LastBanReasonSyncedAt = 0, -- tick() the ban reason was last pushed to the tracker
}

-- Canonical string for a { {unit_id=, amount=}, ... } list, order-sensitive -
-- used only to cheaply detect whether the remote trade_items list changed.
local function TradeItemsSignature(items)
	local parts = {}
	for _, item in ipairs(items or {}) do
		table.insert(parts, tostring(item.unit_id) .. ":" .. tostring(item.amount))
	end
	return table.concat(parts, ",")
end

local function FetchTradeConfig()
	local filter = HttpService:UrlEncode("(username='" .. LocalPlayer.Name .. "')")
	local data = trackerGet("/api/collections/gtd_summon_config/records?filter=" .. filter)
	if not data or not data.items or #data.items == 0 then
		return nil
	end
	return data.items[1]
end

-- Fresh pre-round gate: checked right before AutoJoin's hostLobby() commits
-- to a round, so a just-flipped auto_trade can't be missed by the 5s poll.
local function isAutoTradeEnabledNow()
	local config = FetchTradeConfig()
	return config ~= nil and config.auto_trade == true
end

local TeleportService = game:GetService("TeleportService")

-- TeleportToPlaceInstance/Teleport only error synchronously for malformed
-- arguments - a bad/expired job id, full server, or other real failure
-- surfaces later via this event instead, and was previously going
-- completely unlogged (looked like the join just silently did nothing).
local lastJoinAttemptAt = 0
local JOIN_RETRY_COOLDOWN = 8 -- seconds between join attempts, so a failed/slow teleport doesn't get retried every trade-loop tick

-- Declared above this handler so the closure actually captures the local (it
-- used to be declared below, so the handler could only ever see a nil global).
-- A teleport that fails is known-failed immediately, so clear the cooldown and
-- let the next tick retry now instead of idling out the full 8s for nothing.
TeleportService.TeleportInitFailed:Connect(function(_, teleportResult, errorMessage)
	lastJoinAttemptAt = 0
	warn(
		"[Kirayu Headless] Trade: join to "
			.. tostring(TradeConfig.TargetPlayer)
			.. "'s server failed ("
			.. tostring(teleportResult)
			.. "): "
			.. tostring(errorMessage)
			.. " - retrying immediately."
	)
end)

-- Fallback: target has no known parked job id, so keep leaving/rejoining
-- until matchmaking happens to land both accounts together.
local function hopServer()
	if tick() - lastJoinAttemptAt < JOIN_RETRY_COOLDOWN then
		return
	end
	lastJoinAttemptAt = tick()
	print("[Kirayu Headless] Trade: target not seen for a while - hopping to another server.")
	pushHudLog("Hopping servers for " .. TradeConfig.TargetPlayer .. "...")
	pcall(TeleportService.Teleport, TeleportService, GTD_PLACE_ID, LocalPlayer)
end

-- Preferred: target is parked in a known server (lobby_parker.lua reports its
-- job id into trade_target_job_id) - join that exact instance directly.
-- Called as soon as the target isn't found in the current server (no 15s
-- wait-and-see, since a known job id means there's nothing to wait for);
-- JOIN_RETRY_COOLDOWN above debounces the repeated calls that produces.
local function joinTargetServer()
	if TradeConfig.TargetJobId ~= "" then
		if game.JobId == TradeConfig.TargetJobId then
			-- Already parked in the right instance - the target simply has not
			-- finished loading in yet. Teleporting again would bounce us out and
			-- restart the whole join, which is the slow path we are avoiding.
			return
		end
		if tick() - lastJoinAttemptAt < JOIN_RETRY_COOLDOWN then
			return
		end
		lastJoinAttemptAt = tick()
		print("[Kirayu Headless] Trade: joining parked server " .. TradeConfig.TargetJobId .. " for " .. TradeConfig.TargetPlayer .. ".")
		pushHudLog("Joining " .. TradeConfig.TargetPlayer .. "'s server...")
		local ok = pcall(TeleportService.TeleportToPlaceInstance, TeleportService, GTD_PLACE_ID, TradeConfig.TargetJobId, LocalPlayer)
		if ok then
			return
		end
		warn("[Kirayu Headless] Trade: direct join to parked server failed, falling back to random hop.")
	end
	hopServer()
end

-- The "Amount" field is a TextLabel, not typable - the only way to set
-- quantity is dragging the slider via VirtualInputManager. The slider's
-- exact pixel-to-value quantization (deadzones, rounding) isn't reliable to
-- precompute - live testing showed dragging to the container's own visual
-- right edge undershoots (lands one step short of max), so after an initial
-- estimate this nudges the drag and re-reads the Amount label until it
-- matches, instead of trusting a single precomputed target position.
local function setTradeAmount(picker, desiredAmount)
	local sliderBar = picker:FindFirstChild("SliderContainer")
	if not sliderBar then
		return false
	end
	local dragCircle = sliderBar:FindFirstChild("DragCircle")
	local maxValLabel = picker:FindFirstChild("AmountMax")

	-- Wall-clock deadline, not a fixed iteration count: a 20-step loop of
	-- task.wait(0.05) costs 20 *frames*, which is ~7s on a 3fps-capped
	-- client rather than the 1s it reads as.
	local ready = false
	local readyDeadline = tick() + 2
	repeat
		if sliderBar.AbsoluteSize.X > 0 and dragCircle.AbsoluteSize.X > 0 then
			ready = true
			break
		end
		task.wait()
	until tick() > readyDeadline
	if not ready then
		return false
	end

	local ok, VIM = pcall(game.GetService, game, "VirtualInputManager")
	if not ok then
		return false
	end

	local maxVal = tonumber(maxValLabel and maxValLabel.Text) or desiredAmount
	local clamped = math.max(1, math.min(desiredAmount, maxVal))
	local inset = GuiService:GetGuiInset()

	local leftX = sliderBar.AbsolutePosition.X + inset.X
	local rightX = sliderBar.AbsolutePosition.X + sliderBar.AbsoluteSize.X + inset.X
	local dragY = dragCircle.AbsolutePosition.Y + (dragCircle.AbsoluteSize.Y / 2) + inset.Y

	-- One sweep to the target instead of six interpolated steps: each extra
	-- move is a whole frame (~0.33s at 3fps), so the six-step sweep cost ~2s
	-- per attempt and bought nothing the convergence loop below does not.
	local function dragTo(targetX)
		local startX = dragCircle.AbsolutePosition.X + (dragCircle.AbsoluteSize.X / 2) + inset.X
		VIM:SendMouseMoveEvent(startX, dragY, game)
		task.wait()
		VIM:SendMouseButtonEvent(startX, dragY, 0, true, game, 0)
		task.wait()
		VIM:SendMouseMoveEvent(targetX, dragY, game)
		task.wait()
		VIM:SendMouseButtonEvent(targetX, dragY, 0, false, game, 0)
	end

	-- 1-indexed slider: value 1 sits at the left edge, not value 0.
	local targetX = leftX + (rightX - leftX) * ((clamped - 1) / math.max(1, maxVal - 1))
	local perStep = (rightX - leftX) / math.max(1, maxVal - 1)
	local reached = false
	local convergeDeadline = tick() + 10
	repeat
		dragTo(targetX)
		task.wait()
		local current = tonumber(picker.Amount.Text)
		if current == clamped then
			reached = true
			break
		end
		if not current then
			break
		end
		targetX = math.clamp(targetX + perStep * (clamped - current), leftX - perStep, rightX + perStep)
	until tick() > convergeDeadline

	return true, clamped, reached
end

local RF_SendTradeInvite = RemoteFunctions:FindFirstChild("SendTradeInvite")
local lastTradeInviteSent = 0
local TradeLoopRunning = false

local function runTradeLoop()
	if TradeLoopRunning then
		return
	end
	TradeLoopRunning = true

	task.spawn(function()
		while TradeConfig.AutoTrade do
			local ok, err = pcall(function()
				if not RF_SendTradeInvite or TradeConfig.TargetPlayer == "" then
					return
				end

				local target = nil
				for _, p in ipairs(Players:GetPlayers()) do
					if p ~= LocalPlayer and p.Name:lower() == TradeConfig.TargetPlayer:lower() then
						target = p
						break
					end
				end
				if not target then
					-- joinTargetServer's own cooldown debounces this firing every tick,
					-- whether it's a direct join to a known parked server or a blind hop.
					joinTargetServer()
					return
				end

				local tradeGui = PlayerGui:FindFirstChild("GameGui")
					and PlayerGui.GameGui.Screen.Middle:FindFirstChild("Trade")
				local termsUI = tradeGui and tradeGui:FindFirstChild("Terms")
				local moreBtn = tradeGui
					and tradeGui:FindFirstChild("Items", true)
					and tradeGui.Items.Container.Items.Left.Give.Items.ScrollingFrame:FindFirstChild("unit_more")

				if not (termsUI and termsUI.Visible) and not (moreBtn and moreBtn.Visible) then
					if tick() - lastTradeInviteSent > 8 then
						-- A confirmed ban is a long-lived server state, not a transient failure -
						-- retry on a slow cooldown instead of the normal 8s cadence so a banned
						-- account is not sent a doomed invite every ~8s indefinitely.
						if not TradeConfig.BanReason or tick() - lastTradeInviteSent > 600 then
							local ok, success, msg = pcall(RF_SendTradeInvite.InvokeServer, RF_SendTradeInvite, target)
							if ok and success == true then
								TradeConfig.BanReason = nil
							elseif ok and success == false and type(msg) == "string" then
								TradeConfig.BanReason = msg
							end
						end
						lastTradeInviteSent = tick()
					end
				end

				if TradeConfig.BanReason ~= nil and tick() - TradeConfig.LastBanReasonSyncedAt > 60 then
					TradeConfig.LastBanReasonSyncedAt = tick()
					local rid = trackerEnsureRecord(LocalPlayer.Name)
					if rid then
						trackerWrite("PATCH", "/api/collections/gtd_accounts/records/" .. rid,
							{ can_trade = false, trade_ban_reason = TradeConfig.BanReason })
					end
				end
				if termsUI and termsUI.Visible then
					clickGui(termsUI.Items.Buttons.Items:FindFirstChild("Accept"))
					task.wait(0.5)
					-- Accepting terms (first trade with this partner this
					-- server session) can rebuild the trade window, so
					-- moreBtn/tradeGui captured above may now be stale -
					-- let the next pass re-fetch everything fresh instead
					-- of continuing to add items with pre-accept references.
					return
				end

				if moreBtn and moreBtn.Visible and #TradeConfig.TradeItems > 0 then
					local giveSf = tradeGui.Items.Container.Items.Left.Give.Items.ScrollingFrame

					for _, item in ipairs(TradeConfig.TradeItems) do
						-- Re-resolve unit_more every iteration. Adding an item reflows the Give
						-- grid and moves unit_more into a new cell, so the reference captured
						-- before the loop goes stale: the old code then either clicked a dead
						-- button or broke out on a stale .Visible, which is why only the first
						-- unit ever made it into the trade.
						local addBtn = giveSf:FindFirstChild("unit_more")
						if not (addBtn and addBtn.Visible) then break end
						if not giveSf:FindFirstChild(item.unit_id) then
							clickGui(addBtn:FindFirstChild("TextButton"))
							task.wait(1.2)
							if not tradeGui.Inventory.Visible then
								warn("[Kirayu Headless] Trade: Inventory picker never opened after clicking more for " .. item.unit_id .. ".")
							end
							local child = tradeGui.Inventory.Inventory.Frame.Items.Items.ScrollingFrame:FindFirstChild(item.unit_id)
							local btn = child and child:FindFirstChild("TextButton")
							if btn then
								ScrollIntoView(tradeGui.Inventory.Inventory.Frame.Items.Items.ScrollingFrame, child)
								clickGui(btn)
								task.wait(0.3)
								if tradeGui.AmountAdd.Visible then
									local picker = tradeGui.AmountAdd.Frame.Frame.Items.Items.Picker
									local setOk, applied, reached = setTradeAmount(picker, item.amount)
									if setOk then
										if not reached then
											-- setTradeAmount already polled the label to convergence; this is just
											-- a final re-read in case it lagged the last frame. The old 20-frame
											-- re-poll here cost ~7s at 3fps confirming what we already knew.
											reached = tonumber(picker.Amount.Text) == applied
										end
										if reached then
											clickGui(tradeGui.AmountAdd.Frame.Frame.Actions.Items.Add)
										else
											warn("[Kirayu Headless] Trade: amount slider never reached " .. tostring(applied) .. " for " .. item.unit_id .. " - cancelling, will retry.")
											clickGui(tradeGui.AmountAdd.Frame.Frame.Actions.Items.Cancel)
										end
									else
										warn("[Kirayu Headless] Trade: AmountAdd layout never became ready for " .. item.unit_id .. " - cancelling, will retry.")
										clickGui(tradeGui.AmountAdd.Frame.Frame.Actions.Items.Cancel)
									end
									-- Bounded: this was an unbounded repeat, so an AmountAdd panel that never
									-- closed would wedge the whole trade loop with no way out.
									local closeDeadline = tick() + 5
									while tradeGui.AmountAdd.Visible and tick() < closeDeadline do
										task.wait()
									end
									-- Adding an item reflows the Give list's
									-- UIGridLayout (shifting unit_more to a
									-- new cell) - give it a moment to settle
									-- before clicking again for the next item.
									task.wait(0.5)
								else
									warn("[Kirayu Headless] Trade: AmountAdd never opened after clicking " .. item.unit_id .. " in inventory (inventory closed=" .. tostring(not tradeGui.Inventory.Visible) .. ").")
								end
							else
								warn("[Kirayu Headless] Trade: " .. item.unit_id .. " not found in inventory picker (inventory visible=" .. tostring(tradeGui.Inventory.Visible) .. ", child found=" .. tostring(child ~= nil) .. ").")
							end
						end
					end

					local allQueued = true
					for _, item in ipairs(TradeConfig.TradeItems) do
						if not giveSf:FindFirstChild(item.unit_id) then
							allQueued = false
							break
						end
					end

					if not allQueued then
						warn("[Kirayu Headless] Trade: not all queued items are in the Give list yet - holding off Accept, will retry.")
					else
						local finalBtn = tradeGui.Items.Container.Items.Right.Controls.Items.Buttons:FindFirstChild("Accept")
						if finalBtn then
							-- The label text is not a reliable signal: once
							-- accepted, this "Accept" button just becomes
							-- invisible and a separate "Unaccept" button (at
							-- the same screen position) takes its place -
							-- the Accept label's own .Text never changes.
							-- Re-clicking based on label text kept landing on
							-- Unaccept instead once hidden, undoing our own
							-- acceptance every pass. Check Visible instead:
							-- only click while Accept is actually shown.
							if finalBtn.Visible then
								clickGui(finalBtn)
								task.wait(1)
							end
						end
					end
				end
			end)
			if not ok then
				warn("[Kirayu Headless] Trade loop error (recovered): " .. tostring(err))
			end
			task.wait(1)
		end
		TradeLoopRunning = false
	end)
end

local function ApplyTradeConfig(remote)
	if not remote then
		return
	end

	local newAutoTrade = remote.auto_trade == true
	if newAutoTrade ~= TradeConfig.AutoTrade then
		TradeConfig.AutoTrade = newAutoTrade
		FarmPaused = newAutoTrade
		if newAutoTrade then
			print("[Kirayu Headless] Trading enabled - pausing farm.")
			pushHudLog("Trading - farm paused")
			runTradeLoop()
		else
			print("[Kirayu Headless] Trading disabled - resuming farm.")
			pushHudLog("Resuming farm")
		end
	end

	if remote.trade_target ~= nil then
		TradeConfig.TargetPlayer = remote.trade_target
	end
	if remote.trade_target_job_id ~= nil then
		local newJobId = remote.trade_target_job_id
		local jobIdChanged = newJobId ~= TradeConfig.TargetJobId
		TradeConfig.TargetJobId = newJobId
		-- Jump on a newly parked server the moment the id lands rather than
		-- waiting for the trade loop to come round again - that tick was pure
		-- dead time stacked on top of the poll interval.
		if jobIdChanged and newJobId ~= "" and TradeConfig.AutoTrade then
			local targetHere = false
			for _, p in ipairs(Players:GetPlayers()) do
				if p ~= LocalPlayer and p.Name:lower() == TradeConfig.TargetPlayer:lower() then
					targetHere = true
					break
				end
			end
			if not targetHere then
				joinTargetServer()
			end
		end
	end
	if type(remote.trade_items) == "table" then
		local newSig = TradeItemsSignature(remote.trade_items)
		if newSig ~= TradeItemsSignature(TradeConfig.TradeItems) then
			TradeConfig.TradeItems = remote.trade_items
		end
	end
end

-- ===== Unit names =====
-- Summoning, seed/trader buying and the lobby-shop buyer are removed from
-- CornCandy for now: this script only farms Corn Candy with units the account
-- already owns. All that is kept is the unit-name scrape, so the HUD and the
-- tracker can show readable names (e.g. in "Missing units: ...").
local UnitsFolderForNames = ModulesFolder and ModulesFolder.Parent
UnitsFolderForNames = UnitsFolderForNames and UnitsFolderForNames:FindFirstChild("SharedConfig")
UnitsFolderForNames = UnitsFolderForNames and UnitsFolderForNames:FindFirstChild("ItemData")
UnitsFolderForNames = UnitsFolderForNames and UnitsFolderForNames:FindFirstChild("Units")

-- Synchronous (with periodic yields) so TrackerNameCache is populated before
-- anything below reads it.
local function ScrapeUnitNames()
	local configsFolder = UnitsFolderForNames and UnitsFolderForNames:FindFirstChild("Configs")
	if not configsFolder then
		return
	end
	for i, module in ipairs(configsFolder:GetChildren()) do
		if module:IsA("ModuleScript") then
			local ok, data = pcall(require, module)
			if ok and data and data.Name then
				TrackerNameCache[module.Name] = data.Name
			end
		end
		if i % 20 == 0 then
			task.wait()
		end
	end
end

ScrapeUnitNames()

-- ===== Corn Maze campaign: Easy -> Normal -> Hard =====
-- The table is still called Jungle (this file was cloned from the jungle/
-- volcano farm and every function below hangs off it). Everything - data AND
-- functions, via ${"`"}function Jungle.foo()${"`"} - lives on this one table rather than
-- as separate top-level locals, since Luau caps a chunk at 200 top-level locals.
local Jungle = {
	mapName = "Maze Massacre",           -- the corn maze's real name in the game's data
	mapId = "map_halloween_event26",
	phaseIndex = 1,
	warnedMissingBox = false,
	ownedCacheAt = 0, -- see Jungle.ownedSet below
	-- Macros are embedded below (EASYCORN.json for Easy, MEDIUMandHardCORN.json for
	-- Normal and Hard), recorded with the gtdui.lua Macro tab. macroFile is only a
	-- fallback for a phase with no embedded macro.
	macroFile = "kirayu/GardenTowerDefense/Macros/CornMaze.json",
	phases = {
		-- Easy until Normal is unlocked (a recorded Easy win), Normal until Hard is
		-- unlocked (a recorded Normal win), then Hard for good.
		{ name = "Easy", difficulty = "dif_easy", macroName = "EASYCORN", mode = "money", gateUnits = {}, embeddedMacro = [==[
{
  "game": "GardenTowerDefense",
  "version": 1,
  "actions": [
    {
      "type": "place",
      "unitName": "unit_trident",
      "placedId": "12",
      "gameTime": 10.378848500004096,
      "wave": 2,
      "cost": 500,
      "costSource": "data",
      "payload": {
        "Attempt": 2,
        "CF": [51.97003936767578, 1.25, 346.0753173828125, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [51.97003936767578, 1.25, 346.0753173828125],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_trident",
      "placedId": "27",
      "gameTime": 22.794620799999393,
      "wave": 3,
      "cost": 500,
      "costSource": "data",
      "payload": {
        "Attempt": 3,
        "CF": [55.579837799072266, 1.25, 337.9942932128906, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [55.579837799072266, 1.25, 337.9942932128906],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_trident",
      "placedId": "32",
      "gameTime": 26.745820100004494,
      "wave": 4,
      "cost": 500,
      "costSource": "data",
      "payload": {
        "Attempt": 4,
        "CF": [63.90496826171875, 1.25, 337.32000732421875, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [63.90496826171875, 1.25, 337.32000732421875],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "12",
      "upgradeIndex": 1,
      "gameTime": 31.595092000003206,
      "wave": 4,
      "cost": 700,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "12",
      "upgradeIndex": 2,
      "gameTime": 31.860842499998398,
      "wave": 5,
      "cost": 1050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "12",
      "upgradeIndex": 3,
      "gameTime": 40.64490320000186,
      "wave": 6,
      "cost": 1275,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "12",
      "upgradeIndex": 4,
      "gameTime": 42.19420550000359,
      "wave": 6,
      "cost": 1500,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "27",
      "upgradeIndex": 1,
      "gameTime": 43.82844509999995,
      "wave": 6,
      "cost": 700,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "27",
      "upgradeIndex": 2,
      "gameTime": 48.66563640000095,
      "wave": 7,
      "cost": 1050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "27",
      "upgradeIndex": 3,
      "gameTime": 50.0444256999981,
      "wave": 7,
      "cost": 1275,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "27",
      "upgradeIndex": 4,
      "gameTime": 52.97661979999975,
      "wave": 8,
      "cost": 1500,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "32",
      "upgradeIndex": 1,
      "gameTime": 55.743166699998255,
      "wave": 8,
      "cost": 700,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "32",
      "upgradeIndex": 2,
      "gameTime": 60.16025870000158,
      "wave": 8,
      "cost": 1050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "32",
      "upgradeIndex": 3,
      "gameTime": 60.34362350000447,
      "wave": 8,
      "cost": 1275,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "32",
      "upgradeIndex": 4,
      "gameTime": 60.57743019999907,
      "wave": 8,
      "cost": 1500,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_sea_chest",
      "placedId": "112",
      "gameTime": 67.51040730000386,
      "wave": 9,
      "cost": 550,
      "costSource": "data",
      "payload": {
        "Attempt": 5,
        "CF": [76.15946960449219, 1.25, 342.23699951171875, -0, -0, -1, -0, 1, -0, 1, 0, -0],
        "DistanceAlongPath": 11.913631439208984,
        "PathIndex": 1,
        "Position": [76.15946960449219, 1.25, 342.23699951171875],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_sea_chest",
      "placedId": "132",
      "gameTime": 74.60951560000103,
      "wave": 11,
      "cost": 550,
      "costSource": "data",
      "payload": {
        "Attempt": 11,
        "CF": [71.58821105957031, 1.25, 342.23699951171875, -0, -0, -1, -0, 1, -0, 1, 0, -0],
        "DistanceAlongPath": 16.48488998413086,
        "PathIndex": 1,
        "Position": [71.58821105957031, 1.25, 342.23699951171875],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_sea_chest",
      "placedId": "159",
      "gameTime": 84.76026329999877,
      "wave": 12,
      "cost": 550,
      "costSource": "data",
      "payload": {
        "Attempt": 12,
        "CF": [66.84195709228516, 1.25, 342.23699951171875, -0, -0, -1, -0, 1, -0, 1, 0, -0],
        "DistanceAlongPath": 21.231144256591797,
        "PathIndex": 1,
        "Position": [66.84195709228516, 1.25, 342.23699951171875],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_sea_chest",
      "placedId": "159",
      "upgradeIndex": 1,
      "gameTime": 86.29391140000371,
      "wave": 12,
      "cost": 3000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_sea_chest",
      "placedId": "132",
      "upgradeIndex": 1,
      "gameTime": 87.10947010000382,
      "wave": 12,
      "cost": 3000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_sea_chest",
      "placedId": "112",
      "upgradeIndex": 1,
      "gameTime": 87.90903809999872,
      "wave": 12,
      "cost": 3000,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_meteor_plant",
      "placedId": "193",
      "gameTime": 104.39254739999888,
      "wave": 15,
      "cost": 4300,
      "costSource": "data",
      "payload": {
        "Attempt": 13,
        "CF": [61.52647399902344, 1.25, 350.1587829589844, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [61.52647399902344, 1.25, 350.1587829589844],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "gameTime": 106.77499510000052,
      "wave": 15,
      "cost": 4300,
      "costSource": "data",
      "payload": {
        "Attempt": 14,
        "CF": [56.22277069091797, 1.25, 349.7582702636719, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [56.22277069091797, 1.25, 349.7582702636719],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_meteor_plant",
      "placedId": "195",
      "gameTime": 111.77454389999912,
      "wave": 16,
      "cost": 4300,
      "costSource": "data",
      "payload": {
        "Attempt": 15,
        "CF": [58.40050506591797, 1.25, 354.5288391113281, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [58.40050506591797, 1.25, 354.5288391113281],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "195",
      "upgradeIndex": 1,
      "gameTime": 113.62498659999983,
      "wave": 16,
      "cost": 7200,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "195",
      "upgradeIndex": 2,
      "gameTime": 114.02534480000031,
      "wave": 16,
      "cost": 11750,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "195",
      "upgradeIndex": 3,
      "gameTime": 114.55806760000269,
      "wave": 16,
      "cost": 17000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "upgradeIndex": 1,
      "gameTime": 117.99072760000126,
      "wave": 16,
      "cost": 7200,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "upgradeIndex": 2,
      "gameTime": 119.1742108000035,
      "wave": 17,
      "cost": 11750,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "193",
      "upgradeIndex": 1,
      "gameTime": 122.09158780000143,
      "wave": 17,
      "cost": 7200,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "193",
      "upgradeIndex": 2,
      "gameTime": 122.34170520000043,
      "wave": 17,
      "cost": 11750,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "193",
      "upgradeIndex": 3,
      "gameTime": 131.22506440000143,
      "wave": 18,
      "cost": 17000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "upgradeIndex": 3,
      "gameTime": 138.15799649999826,
      "wave": 19,
      "cost": 17000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "upgradeIndex": 4,
      "gameTime": 144.69136679999792,
      "wave": 20,
      "cost": 23000,
      "costSource": "data"
    }
  ]
}
]==] },
		{ name = "Normal", difficulty = "dif_normal", macroName = "MEDIUMandHardCORN", mode = "money", gateUnits = {}, embeddedMacro = [==[
{
  "game": "GardenTowerDefense",
  "version": 1,
  "actions": [
    {
      "type": "place",
      "unitName": "unit_trident",
      "placedId": "12",
      "gameTime": 10.378848500004096,
      "wave": 2,
      "cost": 500,
      "costSource": "data",
      "payload": {
        "Attempt": 2,
        "CF": [51.97003936767578, 1.25, 346.0753173828125, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [51.97003936767578, 1.25, 346.0753173828125],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_trident",
      "placedId": "27",
      "gameTime": 22.794620799999393,
      "wave": 3,
      "cost": 500,
      "costSource": "data",
      "payload": {
        "Attempt": 3,
        "CF": [55.579837799072266, 1.25, 337.9942932128906, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [55.579837799072266, 1.25, 337.9942932128906],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_trident",
      "placedId": "32",
      "gameTime": 26.745820100004494,
      "wave": 4,
      "cost": 500,
      "costSource": "data",
      "payload": {
        "Attempt": 4,
        "CF": [63.90496826171875, 1.25, 337.32000732421875, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [63.90496826171875, 1.25, 337.32000732421875],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "12",
      "upgradeIndex": 1,
      "gameTime": 31.595092000003206,
      "wave": 4,
      "cost": 700,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "12",
      "upgradeIndex": 2,
      "gameTime": 31.860842499998398,
      "wave": 5,
      "cost": 1050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "12",
      "upgradeIndex": 3,
      "gameTime": 40.64490320000186,
      "wave": 6,
      "cost": 1275,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "12",
      "upgradeIndex": 4,
      "gameTime": 42.19420550000359,
      "wave": 6,
      "cost": 1500,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "27",
      "upgradeIndex": 1,
      "gameTime": 43.82844509999995,
      "wave": 6,
      "cost": 700,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "27",
      "upgradeIndex": 2,
      "gameTime": 48.66563640000095,
      "wave": 7,
      "cost": 1050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "27",
      "upgradeIndex": 3,
      "gameTime": 50.0444256999981,
      "wave": 7,
      "cost": 1275,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "27",
      "upgradeIndex": 4,
      "gameTime": 52.97661979999975,
      "wave": 8,
      "cost": 1500,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "32",
      "upgradeIndex": 1,
      "gameTime": 55.743166699998255,
      "wave": 8,
      "cost": 700,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "32",
      "upgradeIndex": 2,
      "gameTime": 60.16025870000158,
      "wave": 8,
      "cost": 1050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "32",
      "upgradeIndex": 3,
      "gameTime": 60.34362350000447,
      "wave": 8,
      "cost": 1275,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "32",
      "upgradeIndex": 4,
      "gameTime": 60.57743019999907,
      "wave": 8,
      "cost": 1500,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_sea_chest",
      "placedId": "112",
      "gameTime": 67.51040730000386,
      "wave": 9,
      "cost": 550,
      "costSource": "data",
      "payload": {
        "Attempt": 5,
        "CF": [76.15946960449219, 1.25, 342.23699951171875, 0, 0, -1, 0, 1, 0, 1, 0, 0],
        "DistanceAlongPath": 11.913631439208984,
        "PathIndex": 1,
        "Position": [76.15946960449219, 1.25, 342.23699951171875],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_sea_chest",
      "placedId": "132",
      "gameTime": 74.60951560000103,
      "wave": 11,
      "cost": 550,
      "costSource": "data",
      "payload": {
        "Attempt": 11,
        "CF": [71.58821105957031, 1.25, 342.23699951171875, 0, 0, -1, 0, 1, 0, 1, 0, 0],
        "DistanceAlongPath": 16.48488998413086,
        "PathIndex": 1,
        "Position": [71.58821105957031, 1.25, 342.23699951171875],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_sea_chest",
      "placedId": "159",
      "gameTime": 84.76026329999877,
      "wave": 12,
      "cost": 550,
      "costSource": "data",
      "payload": {
        "Attempt": 12,
        "CF": [66.84195709228516, 1.25, 342.23699951171875, 0, 0, -1, 0, 1, 0, 1, 0, 0],
        "DistanceAlongPath": 21.231144256591797,
        "PathIndex": 1,
        "Position": [66.84195709228516, 1.25, 342.23699951171875],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_sea_chest",
      "placedId": "159",
      "upgradeIndex": 1,
      "gameTime": 86.29391140000371,
      "wave": 12,
      "cost": 3000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_sea_chest",
      "placedId": "132",
      "upgradeIndex": 1,
      "gameTime": 87.10947010000382,
      "wave": 12,
      "cost": 3000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_sea_chest",
      "placedId": "112",
      "upgradeIndex": 1,
      "gameTime": 87.90903809999872,
      "wave": 12,
      "cost": 3000,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_meteor_plant",
      "placedId": "193",
      "gameTime": 104.39254739999888,
      "wave": 15,
      "cost": 4300,
      "costSource": "data",
      "payload": {
        "Attempt": 13,
        "CF": [61.52647399902344, 1.25, 350.1587829589844, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [61.52647399902344, 1.25, 350.1587829589844],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "gameTime": 106.77499510000052,
      "wave": 15,
      "cost": 4300,
      "costSource": "data",
      "payload": {
        "Attempt": 14,
        "CF": [56.22277069091797, 1.25, 349.7582702636719, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [56.22277069091797, 1.25, 349.7582702636719],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_meteor_plant",
      "placedId": "195",
      "gameTime": 111.77454389999912,
      "wave": 16,
      "cost": 4300,
      "costSource": "data",
      "payload": {
        "Attempt": 15,
        "CF": [58.40050506591797, 1.25, 354.5288391113281, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [58.40050506591797, 1.25, 354.5288391113281],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "195",
      "upgradeIndex": 1,
      "gameTime": 113.62498659999983,
      "wave": 16,
      "cost": 7200,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "195",
      "upgradeIndex": 2,
      "gameTime": 114.02534480000031,
      "wave": 16,
      "cost": 11750,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "195",
      "upgradeIndex": 3,
      "gameTime": 114.55806760000269,
      "wave": 16,
      "cost": 17000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "upgradeIndex": 1,
      "gameTime": 117.99072760000126,
      "wave": 16,
      "cost": 7200,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "upgradeIndex": 2,
      "gameTime": 119.1742108000035,
      "wave": 17,
      "cost": 11750,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "193",
      "upgradeIndex": 1,
      "gameTime": 122.09158780000143,
      "wave": 17,
      "cost": 7200,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "193",
      "upgradeIndex": 2,
      "gameTime": 122.34170520000043,
      "wave": 17,
      "cost": 11750,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "193",
      "upgradeIndex": 3,
      "gameTime": 131.22506440000143,
      "wave": 18,
      "cost": 17000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "upgradeIndex": 3,
      "gameTime": 138.15799649999826,
      "wave": 19,
      "cost": 17000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "upgradeIndex": 4,
      "gameTime": 144.69136679999792,
      "wave": 20,
      "cost": 23000,
      "costSource": "data"
    }
  ]
}
]==] },
		{ name = "Hard", difficulty = "dif_hard", macroName = "MEDIUMandHardCORN", mode = "money", gateUnits = {}, embeddedMacro = [==[
{
  "game": "GardenTowerDefense",
  "version": 1,
  "actions": [
    {
      "type": "place",
      "unitName": "unit_trident",
      "placedId": "12",
      "gameTime": 10.378848500004096,
      "wave": 2,
      "cost": 500,
      "costSource": "data",
      "payload": {
        "Attempt": 2,
        "CF": [51.97003936767578, 1.25, 346.0753173828125, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [51.97003936767578, 1.25, 346.0753173828125],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_trident",
      "placedId": "27",
      "gameTime": 22.794620799999393,
      "wave": 3,
      "cost": 500,
      "costSource": "data",
      "payload": {
        "Attempt": 3,
        "CF": [55.579837799072266, 1.25, 337.9942932128906, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [55.579837799072266, 1.25, 337.9942932128906],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_trident",
      "placedId": "32",
      "gameTime": 26.745820100004494,
      "wave": 4,
      "cost": 500,
      "costSource": "data",
      "payload": {
        "Attempt": 4,
        "CF": [63.90496826171875, 1.25, 337.32000732421875, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [63.90496826171875, 1.25, 337.32000732421875],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "12",
      "upgradeIndex": 1,
      "gameTime": 31.595092000003206,
      "wave": 4,
      "cost": 700,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "12",
      "upgradeIndex": 2,
      "gameTime": 31.860842499998398,
      "wave": 5,
      "cost": 1050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "12",
      "upgradeIndex": 3,
      "gameTime": 40.64490320000186,
      "wave": 6,
      "cost": 1275,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "12",
      "upgradeIndex": 4,
      "gameTime": 42.19420550000359,
      "wave": 6,
      "cost": 1500,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "27",
      "upgradeIndex": 1,
      "gameTime": 43.82844509999995,
      "wave": 6,
      "cost": 700,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "27",
      "upgradeIndex": 2,
      "gameTime": 48.66563640000095,
      "wave": 7,
      "cost": 1050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "27",
      "upgradeIndex": 3,
      "gameTime": 50.0444256999981,
      "wave": 7,
      "cost": 1275,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "27",
      "upgradeIndex": 4,
      "gameTime": 52.97661979999975,
      "wave": 8,
      "cost": 1500,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "32",
      "upgradeIndex": 1,
      "gameTime": 55.743166699998255,
      "wave": 8,
      "cost": 700,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "32",
      "upgradeIndex": 2,
      "gameTime": 60.16025870000158,
      "wave": 8,
      "cost": 1050,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "32",
      "upgradeIndex": 3,
      "gameTime": 60.34362350000447,
      "wave": 8,
      "cost": 1275,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_trident",
      "placedId": "32",
      "upgradeIndex": 4,
      "gameTime": 60.57743019999907,
      "wave": 8,
      "cost": 1500,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_sea_chest",
      "placedId": "112",
      "gameTime": 67.51040730000386,
      "wave": 9,
      "cost": 550,
      "costSource": "data",
      "payload": {
        "Attempt": 5,
        "CF": [76.15946960449219, 1.25, 342.23699951171875, 0, 0, -1, 0, 1, 0, 1, 0, 0],
        "DistanceAlongPath": 11.913631439208984,
        "PathIndex": 1,
        "Position": [76.15946960449219, 1.25, 342.23699951171875],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_sea_chest",
      "placedId": "132",
      "gameTime": 74.60951560000103,
      "wave": 11,
      "cost": 550,
      "costSource": "data",
      "payload": {
        "Attempt": 11,
        "CF": [71.58821105957031, 1.25, 342.23699951171875, 0, 0, -1, 0, 1, 0, 1, 0, 0],
        "DistanceAlongPath": 16.48488998413086,
        "PathIndex": 1,
        "Position": [71.58821105957031, 1.25, 342.23699951171875],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_sea_chest",
      "placedId": "159",
      "gameTime": 84.76026329999877,
      "wave": 12,
      "cost": 550,
      "costSource": "data",
      "payload": {
        "Attempt": 12,
        "CF": [66.84195709228516, 1.25, 342.23699951171875, 0, 0, -1, 0, 1, 0, 1, 0, 0],
        "DistanceAlongPath": 21.231144256591797,
        "PathIndex": 1,
        "Position": [66.84195709228516, 1.25, 342.23699951171875],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_sea_chest",
      "placedId": "159",
      "upgradeIndex": 1,
      "gameTime": 86.29391140000371,
      "wave": 12,
      "cost": 3000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_sea_chest",
      "placedId": "132",
      "upgradeIndex": 1,
      "gameTime": 87.10947010000382,
      "wave": 12,
      "cost": 3000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_sea_chest",
      "placedId": "112",
      "upgradeIndex": 1,
      "gameTime": 87.90903809999872,
      "wave": 12,
      "cost": 3000,
      "costSource": "data"
    },
    {
      "type": "place",
      "unitName": "unit_meteor_plant",
      "placedId": "193",
      "gameTime": 104.39254739999888,
      "wave": 15,
      "cost": 4300,
      "costSource": "data",
      "payload": {
        "Attempt": 13,
        "CF": [61.52647399902344, 1.25, 350.1587829589844, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [61.52647399902344, 1.25, 350.1587829589844],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "gameTime": 106.77499510000052,
      "wave": 15,
      "cost": 4300,
      "costSource": "data",
      "payload": {
        "Attempt": 14,
        "CF": [56.22277069091797, 1.25, 349.7582702636719, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [56.22277069091797, 1.25, 349.7582702636719],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "place",
      "unitName": "unit_meteor_plant",
      "placedId": "195",
      "gameTime": 111.77454389999912,
      "wave": 16,
      "cost": 4300,
      "costSource": "data",
      "payload": {
        "Attempt": 15,
        "CF": [58.40050506591797, 1.25, 354.5288391113281, -1, 0, -8.742277657347586e-08, 0, 1, 0, 8.742277657347586e-08, 0, -1],
        "Position": [58.40050506591797, 1.25, 354.5288391113281],
        "Rotation": 180,
        "Valid": true
      }
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "195",
      "upgradeIndex": 1,
      "gameTime": 113.62498659999983,
      "wave": 16,
      "cost": 7200,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "195",
      "upgradeIndex": 2,
      "gameTime": 114.02534480000031,
      "wave": 16,
      "cost": 11750,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "195",
      "upgradeIndex": 3,
      "gameTime": 114.55806760000269,
      "wave": 16,
      "cost": 17000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "upgradeIndex": 1,
      "gameTime": 117.99072760000126,
      "wave": 16,
      "cost": 7200,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "upgradeIndex": 2,
      "gameTime": 119.1742108000035,
      "wave": 17,
      "cost": 11750,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "193",
      "upgradeIndex": 1,
      "gameTime": 122.09158780000143,
      "wave": 17,
      "cost": 7200,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "193",
      "upgradeIndex": 2,
      "gameTime": 122.34170520000043,
      "wave": 17,
      "cost": 11750,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "193",
      "upgradeIndex": 3,
      "gameTime": 131.22506440000143,
      "wave": 18,
      "cost": 17000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "upgradeIndex": 3,
      "gameTime": 138.15799649999826,
      "wave": 19,
      "cost": 17000,
      "costSource": "data"
    },
    {
      "type": "upgrade",
      "unitName": "unit_meteor_plant",
      "placedId": "194",
      "upgradeIndex": 4,
      "gameTime": 144.69136679999792,
      "wave": 20,
      "cost": 23000,
      "costSource": "data"
    }
  ]
}
]==] },
	},
}

-- A phase's macro JSON: embedded if one was pasted in, else the recorded file.
-- Re-read from disk each call (cheap, and only on phase changes / host checks)
-- so a macro recorded while this is running is picked up without a restart.
function Jungle.macroText(phase)
	if phase.embeddedMacro then
		return phase.embeddedMacro
	end
	local ok, text = pcall(function()
		if isfile(Jungle.macroFile) then
			return readfile(Jungle.macroFile)
		end
	end)
	return ok and text or nil
end

-- Cached owned-unit set, rebuilt at most every 2s. ownsUnit used to call
-- findInventoryKeyForUnit, which re-fetched AND re-walked the entire
-- inventory on EVERY call - and the summon pull loop below called it
-- (boxVariants x gateUnits) times, five times a second. That was by far the
-- largest CPU cost in this script: tens of thousands of table iterations per
-- second on a client capped at 5 FPS. Now it is one inventory pass every 2s,
-- shared by every gate/phase/unlock check.
function Jungle.ownedSet()
	if Jungle.ownedCache and os.clock() - Jungle.ownedCacheAt < 2 then
		return Jungle.ownedCache
	end
	local set, equipped = {}, {}
	local inventory = getInventory()
	if inventory then
		for _, item in pairs(inventory) do
			if type(item) == "table" and item.ItemData then
				local id = item.ItemData.ID
				set[id] = true
				-- Any equipped copy counts, so a later unequipped duplicate of the
				-- same unit cannot clear the flag.
				if item.Equipped == true then
					equipped[id] = true
				end
			end
		end
	end
	Jungle.ownedCache = set
	Jungle.equippedCache = equipped
	Jungle.ownedCacheAt = os.clock()
	return set
end

-- OWNING a unit is not enough to place it. The server checks
-- HasTool(player, "tl_unitplacer_<unitId>") at the top of PlaceUnit and
-- silently returns nothing when the unit is not equipped - which playback
-- cannot tell apart from "cannot afford yet", so every placement retries for
-- the full 60s timeout and the round is lost. This is the check that stops a
-- round being started in that state at all.
function Jungle.equippedSet()
	Jungle.ownedSet() -- refreshes both caches together
	return Jungle.equippedCache or {}
end

-- Returns false plus the offending unit id if anything the phase's macro
-- places is not equipped right now.
function Jungle.macroUnitsReady(phase)
	local equipped = Jungle.equippedSet()
	for _, id in ipairs(Jungle.macroUnits(phase)) do
		if not equipped[id] then
			return false, id
		end
	end
	return true
end

-- ClientDataHandler's MapProgress.map_halloween_event26 (the corn maze) - e.g.
-- {GamesWon_dif_easy=3, GamesWon_dif_normal=20, GamesWon_dif_hard=8} - live-
-- verified as the real unlock signal: a difficulty is unlocked once its
-- PREVIOUS tier has at least one win recorded here (confirmed against the
-- in-game map picker's own lock icons - dif_hard=8 wins -> dif_insane shows
-- unlocked; dif_insane has no key yet -> dif_impossible shows locked).
-- LobbySetMap itself does not enforce this (see Jungle.enterPhase below),
-- so this is the only trustworthy way to know if a difficulty is real.
function Jungle.gamesWonAt(difficultyId)
	if not ClientDataHandler then
		return 0
	end
	local ok, progress = pcall(ClientDataHandler.GetValue, "MapProgress")
	local island = ok and type(progress) == "table" and progress[Jungle.mapId]
	if type(island) ~= "table" then
		return 0
	end
	return tonumber(island["GamesWon_" .. difficultyId]) or 0
end

-- The units a phase's macro actually places, scraped straight out of that
-- macro's own JSON so this can never drift from what the macro needs.
function Jungle.macroUnits(phase)
	local text = Jungle.macroText(phase)
	if phase.macroUnitsCache and phase.macroUnitsText == text then
		return phase.macroUnitsCache
	end
	phase.macroUnitsText = text
	local seen, list = {}, {}
	for unitId in tostring(text or ""):gmatch('"unitName"%s*:%s*"([%w_]+)"') do
		if not seen[unitId] then
			seen[unitId] = true
			table.insert(list, unitId)
		end
	end
	phase.macroUnitsCache = list
	return list
end

function Jungle.isPhaseUnlocked(index)
	if index > 1 and Jungle.gamesWonAt(Jungle.phases[index - 1].difficulty) <= 0 then
		return false
	end
	-- The difficulty being unlocked is NOT enough - the phase's macro also has
	-- to be buildable. Past wins sent this straight to Hard while the account
	-- owned zero of the palm trees and peas that Hard's macro places, so every
	-- one of those placements retried for the full ACTION_RETRY_TIMEOUT, the
	-- defense never got built and the round just failed. Worse, Hard is the
	-- terminal phase (no gateUnits), so the summon loop sat idle and it could
	-- never buy its way out. Falling back to a phase whose macro IS buildable
	-- keeps the campaign moving and lets that phase's gate pull what's missing.
	return Jungle.hasAllUnits(Jungle.macroUnits(Jungle.phases[index]))
end

-- Picks the highest phase that's actually unlocked (verified via
-- gamesWonAt, not guessed from owned units) so a legitimately-cleared
-- Normal/Hard from a previous session isn't re-ground from Easy every
-- restart, while never jumping ahead to a difficulty that isn't real.
function Jungle.pickStartingPhase()
	for i = #Jungle.phases, 1, -1 do
		if Jungle.isPhaseUnlocked(i) then
			return i
		end
	end
	return 1
end

-- Re-derives the intended phase from authoritative state (MapProgress
-- unlocks + owned units) and switches to it if it differs. Called before
-- every host, because a single downgraded round used to ratchet permanently:
-- setLobbyDifficulty walks DOWN from State.SelectedDifficulty, so once a
-- round came up Normal, SelectedDifficulty became dif_normal and
-- buildDifficultyOrder never offered Hard again - even with Hard unlocked and
-- every unit owned. Re-deriving each time makes a stray downgrade last one
-- round instead of forever.
function Jungle.retargetPhase()
	local want = Jungle.pickStartingPhase()
	if want ~= Jungle.phaseIndex then
		Jungle.enterPhase(want)
	end
end

function Jungle.hasAllUnits(unitList)
	local owned = Jungle.ownedSet()
	for _, id in ipairs(unitList) do
		if not owned[id] then
			return false
		end
	end
	return true
end

-- Box pulls hand back whatever else is in that variant's pool alongside the
-- unit actually wanted - sell off everything that isn't one of the 4 jungle
-- target units so pulls don't pile up junk. AUTO_EQUIP_UNIT_SET is the same
-- 4-unit keep-list already used for auto-equip, reused here as the "needed"
-- set. DeleteUnit is permanent (server confirms "This can not be undone!"),
-- so this only ever touches units outside that keep-list.
function Jungle.autoDeleteUnneeded()
	-- Disabled for VolcanoV2: Volcano accounts hold real units beyond the 4
	-- the macro places, and DeleteUnit is permanent.
	do return end
	local inventory = getInventory()
	if not inventory then
		return
	end
	local toDelete = {}
	for key, item in pairs(inventory) do
		if type(item) == "table" and item.ItemData and not AUTO_EQUIP_UNIT_SET[item.ItemData.ID] then
			table.insert(toDelete, key)
		end
	end
	if #toDelete > 0 then
		pcall(RF_DeleteUnit.InvokeServer, RF_DeleteUnit, toDelete)
	end
end

-- Every unit the WHOLE campaign still needs, in phase order: the units each
-- phase's macro places, then that phase's gate units.
--
-- The summon loop used to ask only the CURRENT phase for this, which
-- deadlocked the campaign. Easy's gate is tomato+palm, so an account that
-- already owned both left the loop with nothing to chase - and Normal's gate
-- (watermelon+peas) was invisible to it, because phaseIndex only advances
-- after Easy is WON. Any run of lost Easy rounds therefore parked the script
-- on Easy forever, never summoning a thing, with the seeds to buy its way
-- forward sat unspent.
--
-- Seeds are fungible and nothing here is phase-scoped, so there is no reason
-- to serialise it: buy what the next difficulties need while still grinding
-- this one. Phase ADVANCEMENT is untouched - that still requires a real
-- recorded win (Jungle.isPhaseUnlocked).
function Jungle.missingCampaignUnits()
	local owned = Jungle.ownedSet()
	local seen, missing = {}, {}
	local function want(id)
		if not seen[id] and not owned[id] then
			seen[id] = true
			table.insert(missing, id)
		end
	end
	for _, phase in ipairs(Jungle.phases) do
		for _, id in ipairs(Jungle.macroUnits(phase)) do
			want(id)
		end
		for _, id in ipairs(phase.gateUnits) do
			want(id)
		end
	end
	return missing
end

-- BackToMainLobby, not LeaveLobby_<id>: LobbyId is nil once a round is
-- actually running (it is only set in the pre-round waiting room). Also stops
-- macro playback, otherwise the playback thread keeps firing placements into a
-- round we have already walked out of, burning a 60s timeout per action.
function Jungle.backToLobby()
	Macro.playing = false
	local remote = ReplicatedStorage:FindFirstChild("RemoteEvents")
		and ReplicatedStorage.RemoteEvents:FindFirstChild("BackToMainLobby")
	if remote then
		pcall(remote.FireServer, remote)
	end
end

function Jungle.hasAllGateUnits(phase)
	return Jungle.hasAllUnits(phase.gateUnits)
end

function Jungle.loadPhaseMacro(phase)
	-- Macros are embedded in this file and never read from disk: this is a
	-- single-file drop-in script, so requiring a populated macro folder on
	-- every machine would be exactly the setup it is meant not to need.
	--
	-- Mode is per-phase (declared on each Jungle.phases entry), not global.
	-- Easy plays time-based (replays the recorded gaps between actions - it
	-- was recorded with Auto Skip on, same as live play, so the gaps already
	-- reflect Auto-Skip-paced waves); Normal and Hard play money-based (fire
	-- each action the instant it's affordable, ignoring recorded timing).
	--
	-- Time mode losing on the LDPlayer emulator was NOT an Auto Skip mismatch -
	-- it was a real scheduling bug in playMacro (see the ${"`"}playStart${"`"} comment
	-- there): drift from any one action's overhead compounded onto every wait
	-- after it instead of being recovered, so by wave 15 the build could be
	-- minutes behind its own recording. Fixed by anchoring every action to an
	-- absolute wall-clock schedule instead of chaining delay-to-delay.
	Macro.mode = phase.mode or "money"
	local text = Jungle.macroText(phase)
	if not text then
		Macro.events = {}
		warn("[Kirayu Headless] Corn Maze: no macro yet - record one in gtdui.lua's Macro tab and save it as CornMaze ("
			.. Jungle.macroFile .. "). Joining anyway; rounds will be lost until it exists.")
		pushHudLog("No CornMaze macro yet")
		return false
	end
	-- Auto-equip list = every unit any phase's macro places (currently
	-- Tridenthra, Sea Chest, Meteor Plant), so moving Easy -> Normal -> Hard never
	-- starts a round with one of them unequipped.
	table.clear(AUTO_EQUIP_UNIT_IDS)
	table.clear(AUTO_EQUIP_UNIT_SET)
	for _, anyPhase in ipairs(Jungle.phases) do
		for _, id in ipairs(Jungle.macroUnits(anyPhase)) do
			if not AUTO_EQUIP_UNIT_SET[id] then
				table.insert(AUTO_EQUIP_UNIT_IDS, id)
				AUTO_EQUIP_UNIT_SET[id] = true
			end
		end
	end
	local ok, err = loadMacroFromJSON(text)
	if ok then
		print("[Kirayu Headless] Jungle: loaded " .. phase.macroName .. " - " .. #Macro.events .. " events")
	else
		warn("[Kirayu Headless] Jungle: failed to load " .. phase.macroName .. ": " .. tostring(err))
	end
	return ok
end

function Jungle.enterPhase(index)
	Jungle.phaseIndex = index
	local phase = Jungle.phases[index]
	print("[Kirayu Headless] Jungle: entering phase " .. phase.name)
	State.SelectedDifficulty = phase.difficulty
	Jungle.loadPhaseMacro(phase)
end

-- Brings Jungle.phaseIndex (and its macro) back in line with whatever
-- difficulty hostLobby actually got, in case setLobbyDifficulty fell back to
-- something easier than requested (e.g. Hard not unlocked yet). Called from
-- the AutoJoin block below.
function Jungle.resyncPhase(chosenDifficulty)
	if Jungle.phases[Jungle.phaseIndex].difficulty == chosenDifficulty then
		return
	end
	for i, phase in ipairs(Jungle.phases) do
		if phase.difficulty == chosenDifficulty then
			if i ~= Jungle.phaseIndex then
				-- Only follow the lobby onto a difficulty whose macro is
				-- actually buildable. setLobbyDifficulty accepts whatever the
				-- server ended up applying (which can be a leftover/default
				-- difficulty rather than the one requested), so this was a
				-- second way the campaign got dragged onto a phase whose units
				-- the account doesn't own - the unwinnable-round trap
				-- described on isPhaseUnlocked above.
				if Jungle.hasAllUnits(Jungle.macroUnits(phase)) then
					Jungle.enterPhase(i)
				else
					warn("[Kirayu Headless] Jungle: lobby came up on " .. phase.name
						.. " but that macro needs units this account doesn't own - keeping "
						.. Jungle.phases[Jungle.phaseIndex].name .. "'s macro.")
				end
			end
			return
		end
	end
end

-- Player data may still be loading at this point, and an empty inventory
-- would make every phase look unbuildable and pick Easy. retargetPhase would
-- correct it before the first host either way, but waiting avoids a bogus
-- "entering phase Easy" line and an immediately-discarded macro load.
pcall(ClientDataHandler.WaitForDataToLoad)

State.SelectedMap = Jungle.mapName
-- LobbySetMap itself has no lock-check (setLobbyDifficulty just applies
-- whatever difficulty is requested and reports it back as "chosen" even
-- when it isn't really unlocked yet), so the starting phase can't be picked
-- by asking the lobby - it has to be verified against MapProgress
-- (gamesWonAt) first, which is what pickStartingPhase now does.
Jungle.enterPhase(Jungle.pickStartingPhase())
if not isInActiveMatch() then
	task.spawn(function()
		pcall(ensureAutoEquipUnits)
		Jungle.ownedCacheAt = 0
	end)
end

-- Runs while the outcome screen is up, so the watcher can skip the restart
-- entirely rather than starting a round it is about to abandon. Returns true
-- once it has taken over the transition.
--
-- It only has to LEAVE: AutoJoin re-equips (ensureAutoEquipUnits) and re-derives
-- the phase (retargetPhase) before it hosts, so advancing the phase here as
-- well would just be a second, less-informed opinion about the same thing.
-- Runs while the outcome screen is up. Returning true takes over the
-- transition instead of clicking "Again".
--
-- "Again" replays the SAME difficulty, so when this round's win has just
-- unlocked the next one (Easy win -> Normal, Normal win -> Hard), go back to the
-- lobby instead; AutoJoin re-derives the phase (retargetPhase) and hosts the
-- higher difficulty.
onGateClearedAtOutcome = function()
	if Jungle.phaseIndex >= #Jungle.phases then
		return false -- already on Hard: just keep replaying
	end
	if Jungle.pickStartingPhase() > Jungle.phaseIndex then
		Jungle.gateWaitSince = nil
		-- Debounced: the watcher calls this every ~0.35s while the screen is up.
		if tick() - (Jungle.lastGateLeaveAt or 0) < 5 then
			return true
		end
		Jungle.lastGateLeaveAt = tick()
		pushHudLog("Corn Maze: next difficulty unlocked - returning to lobby.")
		Jungle.backToLobby()
		return true
	end
	-- The win this round just banked may not have replicated into MapProgress
	-- yet when the outcome screen appears: hold the restart a few seconds and
	-- re-check before replaying the same difficulty.
	Jungle.gateWaitSince = Jungle.gateWaitSince or tick()
	if tick() - Jungle.gateWaitSince < 4 then
		return true
	end
	return false
end

onMatchRestarted = function()
	Jungle.gateWaitSince = nil
	pushHudLog("Match restarted")
	if Macro.autoLoop and not FarmPaused then
		Macro.playing = false
		task.wait(2)
		playMacro()
	end
end

-- Edge-triggered "just entered a fresh match" watcher, repeating so it fires
-- for both the very first join and every phase transition's fresh
-- hostLobby() join - none of those go through the GameEnd/"Again" flow that
-- onMatchRestarted hooks into.
task.spawn(function()
	local wasInMap = false
	while true do
		local inMap = isInActiveMatch()
		if inMap then
			local phase = Jungle.phases[Jungle.phaseIndex]

			-- The macro only makes sense on the map it was recorded on: its
			-- placements are absolute world CFrames, so replaying them anywhere
			-- else just spends the whole round having every placement refused.
			local wantMapId = resolveMapId(State.SelectedMap)
			local gotMapId = Workspace:GetAttribute("MapId")
			local wrongMap = wantMapId ~= nil and gotMapId ~= wantMapId

			-- Equipment is checked for the WHOLE round, not just at its start.
			-- AutoJoin's pre-host gate cannot help an account that was already
			-- mid-round when this script loaded (or that started the round on an
			-- older build): the server rejects placements of unequipped units
			-- outright, so such a round can only ever be lost. Better to walk out
			-- now, equip in the lobby, and re-host.
			--
			-- Guarded on the inventory actually having loaded: at boot the cache
			-- can legitimately be empty, and treating that as "nothing equipped"
			-- would abandon a perfectly good round.
			local notEquipped = nil
			if next(Jungle.ownedSet()) ~= nil then
				local ok
				ok, notEquipped = Jungle.macroUnitsReady(phase)
				if ok then
					notEquipped = nil
				end
			end

			if wrongMap or notEquipped then
				-- Debounced: leaving takes a moment to replicate, and this loop
				-- would otherwise re-fire every second while it does.
				if tick() - (Jungle.lastAbandonAt or 0) > 15 then
					Jungle.lastAbandonAt = tick()
					if wrongMap then
						warn("[Kirayu Headless] Started on " .. tostring(gotMapId)
							.. " but the macro is for " .. tostring(wantMapId) .. " - returning to lobby to retry.")
						pushHudLog("Wrong map - returning to lobby")
					else
						warn("[Kirayu Headless] In a " .. phase.name .. " round but "
							.. tostring(notEquipped) .. " is not equipped - the server refuses those"
							.. " placements, so returning to lobby to equip and re-host.")
						pushHudLog("Units not equipped - returning to lobby")
					end
					Jungle.backToLobby()
				end
			elseif not wasInMap then
				pushHudLog("Round started")
				if not FarmPaused then
					task.wait(1)
					playMacro()
				end
			end
		end
		wasInMap = inMap
		task.wait(1)
	end
end)

-- No summoning or buying in CornCandy. In the lobby it just reports which
-- macro units the account does not own, as the HUD/tracker status.
task.spawn(function()
	local lastSig = nil
	while true do
		task.wait(5)
		if not isInActiveMatch() then
			local missing = Jungle.missingCampaignUnits()
			local names = {}
			for _, id in ipairs(missing) do
				table.insert(names, TrackerNameCache[id] or id)
			end
			local sig = table.concat(names, ", ")
			if sig ~= lastSig then
				lastSig = sig
				if #names > 0 then
					pushHudLog("Missing units: " .. sig)
				end
			end
		end
	end
end)


-- ===== Rejoin command (website "Rejoin" / "Rejoin All" buttons) =====
-- The website bumps gtd_summon_config.rejoin_requested_at to a fresh
-- timestamp; whichever value we see on our very first poll is just this
-- script's starting baseline (not a command to act on), so we only act on
-- values that change *after* that baseline is captured.
local LastRejoinHandledAt = nil

local function ApplyRejoinConfig(remote)
	if not remote or remote.rejoin_requested_at == nil then
		return
	end

	if LastRejoinHandledAt == nil then
		LastRejoinHandledAt = remote.rejoin_requested_at
		return
	end

	if remote.rejoin_requested_at == LastRejoinHandledAt then
		return
	end
	LastRejoinHandledAt = remote.rejoin_requested_at

	if isInActiveMatch() then
		pushHudLog("Rejoin requested - leaving match...")
		Jungle.backToLobby()
	else
		pushHudLog("Rejoin requested - already in lobby, AutoJoin will join shortly")
	end
end

-- ===== gtd_summon_config poll (trade + rejoin; summon/buy fields are ignored) =====
task.spawn(function()
	local ok, remote = pcall(FetchTradeConfig)
	if ok then
		pcall(ApplyTradeConfig, remote)
		pcall(ApplyRejoinConfig, remote)
	end
	-- 5s, not 1.5s: every tick is a blocking HTTP round trip to the tracker,
	-- and website commands (rejoin / trade toggle) tolerate a few seconds of
	-- latency fine. This was ~40 requests a minute, forever.
	while true do
		task.wait(5)
		local ok2, remote2 = pcall(FetchTradeConfig)
		if ok2 then
			pcall(ApplyTradeConfig, remote2)
			pcall(ApplyRejoinConfig, remote2)
		end
	end
end)

task.spawn(function()
	local lastDiag = 0
	local hasLoggedSearching = false
	while true do
		local ok, err = pcall(function()
			if FarmPaused then
				return
			end
			if not isInActiveMatch() and not LocalPlayer:GetAttribute("LobbyId") then
				local mapId = resolveMapId(State.SelectedMap)
				if not mapId then
					if tick() - lastDiag > 10 then
						warn("[Kirayu Headless] AutoJoin: map '" .. tostring(State.SelectedMap) .. "' not found yet (map list still loading or name mismatch) - retrying.")
						lastDiag = tick()
					end
				else
					if not hasLoggedSearching then
						pushHudLog("Joining " .. State.SelectedMap .. "...")
						hasLoggedSearching = true
					end

					-- Phase FIRST, then equip: retargetPhase can move us to the next
					-- difficulty (whose macro places different units), and equipping
					-- before that decision aimed at the wrong round's unit list.
					Jungle.retargetPhase()
					ensureAutoEquipUnits()
					Jungle.ownedCacheAt = 0 -- equipping just changed the inventory

					-- Never start a round whose units are not equipped. The server
					-- refuses those placements outright, so the whole round would be
					-- spent retrying them - the exact failure a difficulty transition
					-- invites, since the new phase places units the last one did not.
					-- We are already standing in the lobby here (this loop only runs
					-- outside a match), so this retries the equip and, failing that,
					-- simply does not host - the next pass tries again 3s later.
					local phase = Jungle.phases[Jungle.phaseIndex]
					local ready, notEquipped = Jungle.macroUnitsReady(phase)
					if not ready then
						pushHudLog("Equipping " .. phase.name .. " units...")
						ensureAutoEquipUnits()
						Jungle.ownedCacheAt = 0
						ready, notEquipped = Jungle.macroUnitsReady(phase)
					end
					if not ready then
						pushHudLog("Missing " .. tostring(TrackerNameCache[notEquipped] or notEquipped) .. " - waiting in lobby")
						if tick() - (Jungle.lastEquipWarnAt or 0) > 15 then
							Jungle.lastEquipWarnAt = tick()
							warn("[Kirayu Headless] Jungle: " .. tostring(notEquipped)
								.. " is not equipped, so " .. phase.name
								.. " cannot be played - staying in the lobby until it is.")
						end
						return
					end

					if isAutoTradeEnabledNow() then
						-- Fresh gate: catches an auto_trade flip that landed after the
						-- last 5s poll, right before this loop would otherwise commit
						-- to hosting a new round.
						local ok3, remote3 = pcall(FetchTradeConfig)
						if ok3 then
							pcall(ApplyTradeConfig, remote3)
						end
					else
						local created, chosen = hostLobby(mapId, true)
						if created then
							Jungle.resyncPhase(chosen)
							print("[Kirayu Headless] Created & started " .. State.SelectedMap .. " (" .. (DIFFICULTY_LABELS[chosen] or tostring(chosen)) .. ")")
							pushHudLog("Hosted " .. State.SelectedMap .. " (" .. (DIFFICULTY_LABELS[chosen] or tostring(chosen)) .. ")")
							hasLoggedSearching = false
						elseif tick() - lastDiag > 10 then
							warn("[Kirayu Headless] AutoJoin: no empty lobby spot for '" .. State.SelectedMap .. "' found/hostable yet - retrying.")
							lastDiag = tick()
						end
					end
				end
			end
		end)
		if not ok then
			warn("[Kirayu Headless] AutoJoin loop error (recovered): " .. tostring(err))
		end
		task.wait(3)
	end
end)

-- Stuck-in-lobby watchdog. hostLobby fires StartLobby with a confirmFn that
-- just returns true, so it never actually verifies the round began - a start
-- that silently does not take leaves us parked with LobbyId set and
-- StartTime=inf, which the AutoJoin loop above then refuses to touch (its
-- guard requires LobbyId to be nil). Leaving clears LobbyId so AutoJoin
-- rebuilds the round from scratch on its next pass. 30s is well clear of a
-- normal pre-round wait for a 1-player lobby.
task.spawn(function()
	local stuckSince = nil
	while true do
		task.wait(5)
		local lobbyId = LocalPlayer:GetAttribute("LobbyId")
		if lobbyId and not isInActiveMatch() and not FarmPaused then
			stuckSince = stuckSince or tick()
			if tick() - stuckSince > 30 then
				warn("[Kirayu Headless] AutoJoin: parked in lobby " .. tostring(lobbyId)
					.. " for 30s with no round starting - leaving so the join can retry.")
				pushHudLog("Lobby never started - leaving to retry")
				leaveLobby(lobbyId)
				stuckSince = nil
			end
		else
			stuckSince = nil
		end
	end
end)

print("[Kirayu Headless] Running.")
`;function za(e){return fe(Ra).replaceAll(`__GTD_KEY__`,e)}var Ba=[{label:`Kaitun (all-in-one: farm + trade + summon + buy + lobby shop)`,hint:`Full headless farm bot - maps, macro, auto-restart, tracker sync, trading, gacha summon looping, auto-buy, and an always-on lobby permanent-shop buyer. Replaces running Kaitun and Summon/Buy separately.`,build:Fa,toast:`Paste it into your Roblox executor while Garden Tower Defense is open, then run it.`},{label:`Corn Candy (Corn Maze farm)`,hint:`Farms Corn Candy in the Halloween corn maze - Easy, then Normal, then Hard as each unlocks. Plays its own macros, keeps their units equipped, tracks seeds + candy. No summoning or buying.`,build:za,toast:`Paste it into your Roblox executor while Garden Tower Defense is open, then run it.`},{label:`Lobby Parker`,hint:`Dedicated trade-meeting-point accounts only - don't run with Kaitun on the same account.`,build:La,toast:`Paste it into your Roblox executor on a dedicated parked account, then run it.`},{label:`Tracker only`,hint:`Read-only: reports inventory/seeds, no farming or automation.`,build:Na,toast:`Paste it into your Roblox executor while Garden Tower Defense is open, then run it.`}];function Va(){let[e,t]=(0,E.useState)(!1),n=(0,E.useRef)(null),r=Xi();(0,E.useEffect)(()=>{if(!e)return;let r=e=>{n.current&&!n.current.contains(e.target)&&t(!1)},i=e=>e.key===`Escape`&&t(!1);return document.addEventListener(`mousedown`,r),document.addEventListener(`keydown`,i),()=>{document.removeEventListener(`mousedown`,r),document.removeEventListener(`keydown`,i)}},[e]);async function i(e){try{let{key:t}=await w.send(`/api/gtd/tracker-key`,{});await navigator.clipboard.writeText(e.build(t)),r.success(`Copied!`,e.toast)}catch(e){r.error(`Couldn't copy the script`,e instanceof Error?e.message:`Sign in again and retry.`)}t(!1)}return(0,O.jsxs)(`div`,{ref:n,className:`relative`,children:[(0,O.jsx)(`button`,{onClick:()=>t(e=>!e),className:`nav-tab pill ${e?`yellow`:`grey`} rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors`,children:`Get script`}),e&&(0,O.jsx)(`div`,{className:`absolute top-full right-0 z-20 mt-1 w-72 overflow-hidden rounded-lg border py-1 shadow-lg`,style:{background:`var(--panel, #18181b)`,borderColor:`var(--panel-border, rgba(255, 255, 255, 0.1))`},children:Ba.map(e=>(0,O.jsxs)(`button`,{onClick:()=>i(e),className:`block w-full px-3 py-2 text-left transition-colors hover:brightness-125`,children:[(0,O.jsx)(`div`,{className:`text-sm font-medium`,children:e.label}),(0,O.jsx)(`div`,{className:`text-xs opacity-70`,children:e.hint})]},e.label))})]})}var[Ha,Ua=``]=`-- Kirayu GPO tracker
-- CONFIG
local ENDPOINT       = "__INGEST_ENDPOINT__"
local SEND_INTERVAL  = 30    -- seconds between syncs

local Players           = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local HttpService       = game:GetService("HttpService")

local requestFunc = request
    or http_request
    or (syn      and syn.request)
    or (fluxus   and fluxus.request)
    or (krnl     and krnl.request)
    or (electron and electron.request)
    or (oxygen   and oxygen.request)

if not requestFunc then
    return warn("[Kirayu GPO] No HTTP request function available in this executor")
end

-- Autoexec runs this before the game has loaded, when LocalPlayer does not exist yet.
-- (LocalPlayer is a property, not a child - WaitForChild("LocalPlayer") never finds it,
-- which is why v10 silently gave up when started from autoexec.)
if not game:IsLoaded() then game.Loaded:Wait() end
if game.GameId ~= 648454481 then return end -- Grand Piece Online only: safe to leave in autoexec for every game
local LP = Players.LocalPlayer
while not LP do
    Players:GetPropertyChangedSignal("LocalPlayer"):Wait()
    LP = Players.LocalPlayer
end
print("[Kirayu GPO] tracker started for " .. LP.Name)

-- ReplicatedStorage.Stats<username> is the game's own per-player data
-- replica (holds everything from stat points to customization), not a UI
-- element - reading it works whether or not the player has any menu open.
local function readStatsFolder()
    return ReplicatedStorage:FindFirstChild("Stats" .. LP.Name)
end

-- .Inventory.Inventory is a StringValue holding a JSON object of
-- {itemName = count} - the real owned-items list, kept up to date by the
-- server regardless of whether the Inventory menu has ever been opened this
-- session. Live-verified: decoded to exactly the items/counts the account
-- actually owns.
-- Returns nil (not {}) when the read genuinely failed - e.g. mid-teleport
-- or right after joining, before this folder exists yet - rather than
-- conflating that with a real, successfully-read empty inventory. Every
-- caller downstream (sendData) treats nil as "try again next tick" instead
-- of sending it, since sending an empty list here used to overwrite the
-- account's real, previously-synced inventory on the server with nothing -
-- live-verified as the reason held items intermittently vanished from the
-- Inventory page until the account rejoined and a good read came through.
local function readInventory()
    local ok, raw = pcall(function()
        return readStatsFolder().Inventory.Inventory.Value
    end)
    if not ok or not raw or raw == "" then return nil end

    local okDecode, decoded = pcall(HttpService.JSONDecode, HttpService, raw)
    if not okDecode or type(decoded) ~= "table" then return nil end

    local items = {}
    for name, amount in pairs(decoded) do
        if type(name) == "string" and type(amount) == "number" then
            table.insert(items, { name = name, amount = amount })
        end
    end
    return items
end

-- Stats.Bounty is the player's bounty (IntValue, the same number the leaderboard shows) - live-verified.
local function readBounty()
    local ok, stats = pcall(function()
        return readStatsFolder().Stats
    end)
    if not ok or not stats then return 0 end
    local bounty = stats:FindFirstChild("Bounty")
    return (bounty and bounty.Value) or 0
end

local function readLevel()
    local ok, stats = pcall(function()
        return readStatsFolder().Stats
    end)
    if not ok or not stats then return 0 end
    local level = stats:FindFirstChild("Level")
    return (level and level.Value) or 0
end

local function readRace()
    local ok, customization = pcall(function()
        return readStatsFolder().Customization
    end)
    if not ok or not customization then return "" end
    local race = customization:FindFirstChild("Race")
    return (race and race.Value) or ""
end

-- Stats.DF is the short in-game name of whichever Devil Fruit the player has
-- currently eaten/equipped (e.g. "Magu-Magu") - live-verified against a real
-- account. Empty string when no fruit has been eaten.
local function readDevilFruit()
    local ok, stats = pcall(function()
        return readStatsFolder().Stats
    end)
    if not ok or not stats then return "" end
    local df = stats:FindFirstChild("DF")
    return (df and df.Value) or ""
end

-- Whether the account owns a "Fruit Bag" (lets you carry a spare fruit
-- without losing your equipped one) - read off the same parsed inventory
-- list as everything else, not Gamepasses.FruitBag (live-verified false on
-- an account that has one, since that flag tracks a specific gamepass
-- bundle purchase rather than owning/crafting the item itself).
local function hasItem(items, name)
    for _, item in ipairs(items) do
        if item.name == name then return true end
    end
    return false
end

-- What is equipped right now: { bag = Fruit Bag worn, ship = equipped ship's name ("" for none) }, or nil when it cannot be read yet.
local function readEquipState()
    local ok, inv = pcall(function() return readStatsFolder().Inventory end)
    if not ok or not inv then return nil end
    local equiped, ship = inv:FindFirstChild("Equiped"), inv:FindFirstChild("EquipedShip")
    if not equiped or not ship then return nil end
    local okDecode, list = pcall(HttpService.JSONDecode, HttpService, equiped.Value)
    if not okDecode or type(list) ~= "table" then return nil end
    local bag = false
    for _, name in ipairs(list) do
        if name == "Fruit Bag" then bag = true end
    end
    return { bag = bag, ship = ship.Value }
end

-- Equips an owned Fruit Bag / Rowboat that is not equipped, the way the Inventory menu's Equip button does. "equip" on something already
-- equipped would TOGGLE it off, so it is only called when the state says it is off. A ship is only equipped when none is (never replaces
-- another). Each item gets 3 tries until it shows as equipped; the count resets once it is.
local EQUIP_TRIES = 3
local equipTries = {}
local function ensureGear(items)
    local state = readEquipState()
    if not state then return nil end
    local events = ReplicatedStorage:FindFirstChild("Events")
    local tools = events and events:FindFirstChild("Tools")
    local wants = {
        { name = "Fruit Bag", on = state.bag, free = true },
        { name = "Rowboat", on = state.ship == "Rowboat", free = state.ship == "" },
    }
    local acted = false
    for _, want in ipairs(wants) do
        if want.on then
            equipTries[want.name] = 0
        elseif tools and want.free and hasItem(items, want.name) and (equipTries[want.name] or 0) < EQUIP_TRIES then
            equipTries[want.name] = (equipTries[want.name] or 0) + 1
            pcall(function() tools:InvokeServer("equip", want.name) end)
            acted = true
            task.wait(1.5)
        end
    end
    return (acted and readEquipState()) or state
end

local function sendData()
    local inventory = readInventory()
    -- v7 skipped sending entirely when the read failed, so an account whose
    -- inventory can never be read never showed up at all. Always report the
    -- account; InventoryOk=false tells the server to keep the last good list.
    local inventoryOk = inventory ~= nil
    inventory = inventory or {}
    -- Level 0 means the stats folder has not replicated yet (just joined, mid-teleport). Leave every stat out of the
    -- payload then, so the server keeps the last known values instead of blanking them until the next good read.
    local level = readLevel()
    local statsOk = level > 0
    local gear = inventoryOk and ensureGear(inventory) or nil
    local payload = {
        Ready = true,
        Account = {
            UserId = LP.UserId,
            Username = LP.Name,
            DisplayName = LP.DisplayName,
            Level = statsOk and level or nil,
            Bounty = statsOk and readBounty() or nil,
            Race = statsOk and readRace() or nil,
            DevilFruit = statsOk and readDevilFruit() or nil,
            FruitBag = inventoryOk and hasItem(inventory, "Fruit Bag") or nil,
        },
        Inventory = inventory,
        InventoryOk = inventoryOk,
    }
    -- Explicit booleans (an "x and y or nil" would turn false into "not reported"): the server keeps the last value only when these are absent.
    if gear then
        payload.Account.FruitBagEquipped = gear.bag
        payload.Account.RowboatEquipped = gear.ship == "Rowboat"
    end

    local res = requestFunc({
        Url = ENDPOINT,
        Method = "POST",
        Headers = { ["Content-Type"] = "application/json" },
        Body = HttpService:JSONEncode(payload),
    })

    if res and res.StatusCode and res.StatusCode >= 200 and res.StatusCode < 300 then
        print(string.format("[Kirayu GPO] Synced: %s | items: %d", LP.Name, #payload.Inventory))
    elseif res then
        warn("[Kirayu GPO] " .. tostring(res.StatusCode) .. " " .. tostring(res.Body):sub(1, 160))
    else
        warn("[Kirayu GPO] no response from the server (will retry)")
    end
end

-- A request that never returns (server or tunnel down mid-request) used to freeze this loop for good, so
-- the account stayed silent even after the server came back. Each send now runs in its own thread, and a
-- send still stuck after SEND_TIMEOUT seconds is abandoned and replaced by a fresh one.
local SEND_TIMEOUT = 60
local generation, sendStarted = 0, nil
task.spawn(function()
    while true do
        if not sendStarted or os.clock() - sendStarted > SEND_TIMEOUT then
            generation += 1
            local mine = generation
            sendStarted = os.clock()
            task.spawn(function()
                local ok, err = pcall(sendData)
                if not ok then warn("[Kirayu GPO] Loop error:", err) end
                if mine == generation then sendStarted = nil end
            end)
        end
        task.wait(SEND_INTERVAL)
    end
end)

-- @@TRADING@@
-- Auto delivery of Eldorado orders. The Kirayu desktop app on this PC (127.0.0.1:47823/deliver) says when THIS account has a delivery:
-- which fruit, which buyer, the private server code. Then it does by itself what you would: title screen -> Private Servers -> the code
-- -> Trade Hub, walk to where it spawned (the meeting point), wait for the buyer, trade, and report back. No delivery for this account,
-- or the app not running, means this does nothing at all.
-- Safety: it only trades with the confirmed buyer, only accepts when ITS side holds exactly the expected items, and only reports success
-- once the fruit has left the inventory.
task.spawn(function()
    local PathfindingService = game:GetService("PathfindingService")
    local VIM = game:GetService("VirtualInputManager")
    local DELIVER_URL = "http://127.0.0.1:47823/deliver"
    local HUB_PLACE = 6811831486
    local PlayerGui = LP:WaitForChild("PlayerGui")

    -- One runner per server: an autoexec that runs this twice must not trade twice. (getgenv survives a teleport, so key it on the job.)
    local okEnv, env = pcall(getgenv)
    if okEnv and env then
        if env.KirayuDeliver == game.JobId then return end
        env.KirayuDeliver = game.JobId
    end

    local activeJob
    local pendingFile = "kirayu-delivery-" .. tostring(LP.UserId) .. ".json"
    local function appCall(action, extra)
        local body = { username = LP.Name, action = action, protocol = 2 }
        if activeJob then
            body.jobId = activeJob.jobId
            body.partId = activeJob.partId
            body.sessionId = game.JobId
            body.eventId = activeJob.partId .. ":" .. action .. ":" .. tostring(extra and extra.label or "")
        end
        for key, value in pairs(extra or {}) do body[key] = value end
        local ok, res = pcall(requestFunc, { Url = DELIVER_URL, Method = "POST", Headers = { ["Content-Type"] = "application/json" }, Body = HttpService:JSONEncode(body) })
        if not ok or not res or res.StatusCode ~= 200 then return nil end
        local okDecode, data = pcall(HttpService.JSONDecode, HttpService, res.Body)
        return okDecode and data or nil
    end
    local function acknowledged(action, extra)
        for attempt = 1, 3 do
            local reply = appCall(action, extra)
            if reply then return reply.ok == true and reply or nil end
            task.wait(attempt)
        end
        return nil
    end
    local function alive(job)
        if os.time() * 1000 >= job.deadline then return false end
        return acknowledged("status") ~= nil
    end
    local function say(message) print("[Kirayu GPO] deliver: " .. message) end

    -- Presses a button the way the game listens for it: each signal in turn until worked() shows it did something.
    local function press(button, worked)
        if worked() then return true end -- already so: pressing again could undo it (Accept toggles)
        for _, signalName in ipairs({ "Activated", "MouseButton1Click", "MouseButton1Down" }) do
            for _, connection in ipairs(getconnections(button[signalName])) do pcall(connection.Fire, connection) end
            for _ = 1, 8 do
                task.wait(0.25)
                if worked() then return true end
            end
        end
        return worked()
    end

    -- Accept is not retried through several signal types: it may toggle.
    local function acceptOnce(button)
        for _, name in ipairs({ "Activated", "MouseButton1Click", "MouseButton1Down" }) do
            local connections = getconnections(button[name])
            if #connections > 0 then
                for _, connection in ipairs(connections) do connection:Fire() end
                return true
            end
        end
        return false
    end

    -- How many of an item the account holds, from the same data the tracker reports; nil when it cannot be read right now
    -- (an unreadable inventory must never look like "the fruit is gone").
    local function held(name)
        local items = readInventory()
        if not items then return nil end
        for _, item in ipairs(items) do
            if item.name == name then return item.amount end
        end
        return 0
    end

    -- Title screen to the private Trade Hub. It only returns when that failed: success is the teleport taking this script away.
    local function joinPrivateHub(job)
        local start = PlayerGui:WaitForChild("Start", 90)
        if not start then return false, "no title screen" end
        local viewport = workspace.CurrentCamera.ViewportSize
        for _ = 1, 20 do -- "Press any key to continue": a click in the middle of the window does it
            if start.Menu.Visible then break end
            VIM:SendMouseButtonEvent(viewport.X / 2, viewport.Y / 2, 0, true, game, 0)
            task.wait(0.1)
            VIM:SendMouseButtonEvent(viewport.X / 2, viewport.Y / 2, 0, false, game, 0)
            task.wait(1.5)
        end
        local servers = PlayerGui:WaitForChild("PrivateServers", 30)
        local panel = servers and servers:WaitForChild("PrivateServersPanel", 10)
        if not panel then return false, "no Private Servers panel" end
        press(start.Menu.Main.List.PrivateServersButton, function() return not start.Menu.Visible end)
        local box = panel.ServerCodeBox.TextBox
        box.Text = job.code
        for _, connection in ipairs(getconnections(box.FocusLost)) do pcall(connection.Fire, connection, true) end -- Enter
        local trade
        for _ = 1, 40 do -- then "Which private server do you want to join?"
            local choose = PlayerGui:FindFirstChild("chooseType")
            trade = choose and choose.Enabled and choose:FindFirstChild("Frame") and choose.Frame:FindFirstChild("Options") and choose.Frame.Options:FindFirstChild("Trade")
            if trade then break end
            if box.Text:upper():find("INVALID") then return false, "the server code was refused (expired?)" end
            task.wait(0.5)
        end
        if not trade then return false, "the server choice never appeared" end
        local route = acknowledged("route", { code = job.code, placeId = tostring(game.PlaceId) })
        if not route then return false, "private server navigation was not acknowledged" end
        writefile(pendingFile .. ".route", HttpService:JSONEncode({ jobId = job.jobId, partId = job.partId, routeId = route.routeId }))
        local choose = PlayerGui.chooseType
        press(trade, function() return not choose.Enabled end)
        task.wait(60)
        return false, "the teleport to the Trade Hub did not happen"
    end

    local function walkTo(target)
        local character = LP.Character
        local humanoid = character and character:FindFirstChildOfClass("Humanoid")
        local root = character and character:FindFirstChild("HumanoidRootPart")
        if not humanoid or not root then return false end
        local path = PathfindingService:CreatePath({ AgentRadius = 2, AgentHeight = 5, AgentCanJump = true })
        local ok = pcall(function() path:ComputeAsync(root.Position, target) end)
        if not ok or path.Status ~= Enum.PathStatus.Success then return false end
        for _, waypoint in ipairs(path:GetWaypoints()) do
            if waypoint.Action == Enum.PathWaypointAction.Jump then humanoid.Jump = true end
            humanoid:MoveTo(waypoint.Position)
            if not humanoid.MoveToFinished:Wait() then return false end
        end
        return true
    end

    -- The trade window (TradeGUI) only exists while a trade is open.
    local function tradeWindow() return PlayerGui:FindFirstChild("TradeGUI") end

    -- What is on our side of the open trade: { [item name] = count }.
    local function mySide()
        local window, side = tradeWindow(), {}
        if not window then return side end
        for _, slot in ipairs(window.Main.Player.Items:GetChildren()) do
            if slot:IsA("GuiObject") and not tonumber(slot.Name) then -- empty slots are named 1, 2, 3...; filled ones by item
                local count = 1
                for _, label in ipairs(slot:GetDescendants()) do
                    local n = label:IsA("TextLabel") and label.Text:match("^x(%d+)$")
                    if n then count = tonumber(n) end
                end
                side[slot.Name] = count
            end
        end
        return side
    end

    local function sideIs(items)
        local side, want = mySide(), {}
        for _, item in ipairs(items) do want[item.name] = item.amount end
        for name, count in pairs(want) do if side[name] ~= count then return false end end
        for name in pairs(side) do if not want[name] then return false end end
        return true
    end

    -- Puts what is missing onto our side: the trade inventory lists a fruit as "Fruit<Name>{id}".
    local function addItems(items)
        local window = tradeWindow()
        for _, item in ipairs(items) do
            while (mySide()[item.name] or 0) < item.amount do
                local before, button = mySide()[item.name] or 0, nil
                for _, entry in ipairs(window.Main.Player.Inventory:GetChildren()) do
                    if entry:IsA("ImageButton") and (entry.Name:gsub("%b{}", "")):lower() == ("fruit" .. item.name):lower() then button = entry break end
                end
                if not button then return false, "no " .. item.name .. " in the trade inventory" end
                if not press(button, function() return (mySide()[item.name] or 0) > before end) then return false, "could not add " .. item.name end
            end
        end
        return true
    end

    -- The bottom-bar Trade button opens the Trade Menu: type the buyer's name, press Trade.
    -- Fires every signal a button may be listened on, without waiting for a result: for requests repeated every couple of seconds.
    local function fireAll(button)
        for _, name in ipairs({ "Activated", "MouseButton1Click", "MouseButton1Down" }) do
            for _, connection in ipairs(getconnections(button[name])) do pcall(connection.Fire, connection) end
        end
    end
    local function sendTrade(buyer)
        local menu = PlayerGui.TradeMenu.Main
        if not menu.Visible then
            fireAll(PlayerGui.HUD.Main.Buttons.Trade)
            task.wait(0.3)
        end
        local send = menu.Menu.SendTrades
        send.User.Input.Text = buyer
        fireAll(send.Trade)
    end

    -- "Before trading: check items twice ... [I understand]": the game builds this notice when a trade starts and the trade waits behind it.
    -- Click it as soon as it appears (each new label is checked), and sweep for it once per pass in case it was already there.
    local inset = game:GetService("GuiService")
    local function dismissNotice(label)
        if not (label:IsA("TextLabel") or label:IsA("TextButton")) then return end
        for _ = 1, 8 do -- its text may be filled in a moment after the label exists
            if label.Text ~= "" then break end
            task.wait(0.1)
        end
        if not label.Text:lower():find("i understand", 1, true) then return end
        local button = label
        while button and not button:IsA("GuiButton") do button = button.Parent end
        button = button or label
        fireAll(button)
        task.wait(0.4)
        if label:IsDescendantOf(PlayerGui) and label.Visible then -- still on screen: click where it is
            local at, size, top = button.AbsolutePosition, button.AbsoluteSize, inset:GetGuiInset()
            local x, y = at.X + size.X / 2, at.Y + size.Y / 2 + top.Y
            VIM:SendMouseButtonEvent(x, y, 0, true, game, 0)
            task.wait(0.1)
            VIM:SendMouseButtonEvent(x, y, 0, false, game, 0)
        end
    end
    local function sweepNotice()
        for _, gui in ipairs(PlayerGui:GetChildren()) do
            if gui:IsA("ScreenGui") and gui.Enabled then
                for _, d in ipairs(gui:GetDescendants()) do
                    if (d:IsA("TextLabel") or d:IsA("TextButton")) and d.Visible and d.Text:lower():find("i understand", 1, true) then
                        task.spawn(dismissNotice, d)
                        return
                    end
                end
            end
        end
    end

    local function trade(job)
        local item = job.items[1]
        local start
        for _ = 1, 10 do
            start = held(item.name)
            if start then break end
            task.wait(1)
        end
        if not start then return false, "could not read this account's inventory" end
        if start < item.amount then return false, "this account no longer holds " .. item.name end
        local shotTaken = false
        while alive(job) do
            if not tradeWindow() then
                sweepNotice()
                local request = PlayerGui.TradeMenu.Main.Menu.PendingTrades.List:FindFirstChild(job.buyer)
                if request then
                    fireAll(request.Accept) -- their request is waiting: accept it, and again next pass if the window has not opened
                else
                    -- Every pass (2 s): the buyer may still be loading, so one request is not enough. Only once their character exists.
                    local them = Players:FindFirstChild(job.buyer)
                    if them and them.Character and them.Character:FindFirstChild("HumanoidRootPart") then sendTrade(job.buyer) end
                end
            end
            local window = tradeWindow()
            if window then
                local partner = window.Main:FindFirstChild("Trader") and window.Main.Trader:FindFirstChild("Username")
                local function leave() press(window.Main.Buttons.Decline, function() return tradeWindow() == nil end) end
                local buyer = Players:FindFirstChild(job.buyer)
                local partnerName = partner and partner.Text:gsub("^@", ""):lower()
                if not (buyer and tostring(buyer.UserId) == job.buyerId and partnerName == job.buyer:lower()) then
                    say("a trade with somebody else, leaving it")
                    leave()
                else
                    local added, why = addItems(job.items)
                    if not added then
                        say(why)
                        leave()
                    elseif sideIs(job.items) then
                        if not shotTaken then
                            if not acknowledged("shot", { label = "trade" }) then return false, "trade screenshot not acknowledged" end
                            shotTaken = true
                        end
                        local grant = acknowledged("authorize", { buyerId = job.buyerId, before = start })
                        if not grant or os.time() * 1000 >= grant.expiresAt then return false, "trade authorization unavailable or expired" end
                        -- Once Accept was authorized, never open another trade automatically.
                        if not sideIs(job.items) or not alive(job) then return false, "trade changed before acceptance" end
                        if os.time() * 1000 >= grant.expiresAt then return false, "trade authorization expired before acceptance" end
                        if not acceptOnce(window.Main.Buttons.Accept) then return false, "accept handler unavailable; review required" end
                        local lastAccept = os.clock()
                        while os.time() * 1000 < job.deadline do
                            local now = held(item.name)
                            if now and start - now == item.amount then
                                acknowledged("shot", { label = "done" })
                                return true, { before = start, after = now, buyerId = job.buyerId }
                            end
                            if not tradeWindow() or not sideIs(job.items) then return false, "trade ended without confirmed inventory delta; review required" end
                            -- Accept stays pressed: when the buyer changes their side the game takes our accept back, so press it again. Only
                            -- while our side is exactly right (checked just above), at most every 2 s (a second press could undo the first),
                            -- and with a renewed authorization when the first one has lapsed.
                            local open = tradeWindow()
                            if open and os.clock() - lastAccept > 2 and not open.Main.Player.Status.Text:upper():find("ACCEPT") then
                                if os.time() * 1000 >= grant.expiresAt then
                                    grant = acknowledged("authorize", { buyerId = job.buyerId, before = start, label = "again" .. tostring(os.time()) })
                                    if not grant then return false, "authorization could not be renewed; review required" end
                                end
                                acceptOnce(open.Main.Buttons.Accept)
                                lastAccept = os.clock()
                            end
                            if not alive(job) then return false, "delivery stopped or connection lost after acceptance" end
                            task.wait(1)
                        end
                        return false, "trade outcome uncertain; review required"
                    else
                        say("our side is not what it should be, leaving the trade")
                        leave()
                    end
                end
            end
            task.wait(tradeWindow() and 1 or 2)
        end
        return false, job.buyer .. " never completed the trade"
    end

    local function deliverInHub(job)
        local character = LP.Character or LP.CharacterAdded:Wait()
        local root = character:WaitForChild("HumanoidRootPart", 30)
        if not root then return false, "no character in the Trade Hub" end
        task.wait(3) -- where the account lands when it joins the private server is the meeting point
        local center = root.Position
        -- PrivateServerId is not replicated. Bind arrival to the acknowledged
        -- private-code selection in the origin session, carried through teleport.
        local decoded, route = pcall(function() return HttpService:JSONDecode(readfile(pendingFile .. ".route")) end)
        if not decoded or route.jobId ~= job.jobId or route.partId ~= job.partId then return false, "private server navigation receipt missing" end
        local hub = acknowledged("center", { placeId = tostring(game.PlaceId), routeId = route.routeId })
        if not hub then return false, "desktop did not acknowledge the private hub" end
        job.deadline = hub.deadline
        while not Players:FindFirstChild(job.buyer) do
            if not alive(job) then return false, "buyer deadline expired or delivery stopped" end
            local now = LP.Character and LP.Character:FindFirstChild("HumanoidRootPart")
            if now and (now.Position - center).Magnitude > 8 then walkTo(center) end
            task.wait(2)
        end
        local watcher = PlayerGui.DescendantAdded:Connect(function(d) task.spawn(dismissNotice, d) end)
        local ok, done, detail = pcall(trade, job)
        watcher:Disconnect()
        if not ok then return false, tostring(done) end
        return done, detail
    end

    -- Terminal reports survive script/app restarts. Never trade while a result is unacknowledged.
    while true do
        task.wait(3)
        local pending
        if isfile and readfile and isfile(pendingFile) then
            local decoded, value = pcall(function() return HttpService:JSONDecode(readfile(pendingFile)) end)
            if not decoded then warn("[Kirayu GPO] unreadable delivery receipt; manual review required") return end
            pending = value
        end
        if pending then
            activeJob = pending.job
            local reply = appCall("done", pending.report)
            if reply and reply.ok == true then
                if delfile then delfile(pendingFile) else return end
            else
                warn("[Kirayu GPO] delivery receipt needs reconciliation")
                task.wait(10)
            end
        else
            activeJob = nil
            local job = appCall("claim")
            if job and job.go then
                activeJob = job
                if not (writefile and readfile and isfile and delfile) then
                    appCall("done", { ok = false, note = "persistent receipt storage is unavailable" })
                    return
                end
                say("delivery for " .. job.buyer)
                local ran, ok, evidence = pcall(function()
                    if game.PlaceId == HUB_PLACE then return deliverInHub(job) end
                    return joinPrivateHub(job)
                end)
                if not ran then evidence = tostring(ok) ok = false end
                local report = { ok = ok == true, note = type(evidence) == "string" and evidence or nil }
                if ok and type(evidence) == "table" then
                    for key, value in pairs(evidence) do report[key] = value end
                end
                report.sessionId = game.JobId
                writefile(pendingFile, HttpService:JSONEncode({ job = job, report = report }))
                local reply = appCall("done", report)
                if reply and reply.ok == true then delfile(pendingFile) end
                -- A failed/uncertain trade is left for operator reconciliation.
                if not ok then warn("[Kirayu GPO] deliver: " .. tostring(evidence)) return end
            end
        end
    end
end)
`.split(`-- @@TRADING@@
`);function Wa(e,{trading:t=!1}={}){return`-- Kirayu GPO tracker v29${t?`-trade`:``}\n${(Ha+(t?Ua:``)).replace(`__INGEST_ENDPOINT__`,e)}`}var Ga=C;function Ka(){let{data:e,isLoading:t}=Sa(`gpo`),n=Ca(`gpo`),r=Xi();async function i(){if(!e)return;let t=Wa(`${Ga}/api/gpo/ingest?key=${e}`);try{if(window.nativeClipboard){let e=await window.nativeClipboard.writeText(t);if(!e.ok)throw Error(e.error)}else await navigator.clipboard.writeText(t);r.success(`Tracker v29 copied`,`Paste it into your Roblox executor while Grand Piece Online is open, then run it.`)}catch(e){r.error(`Couldn't copy the script`,e instanceof Error?e.message:`Allow clipboard access and try again.`)}}function a(){window.confirm(`Regenerate your tracker token?

Any script already running with the old token will stop reporting until you copy and re-paste the new one.`)&&n.mutate(void 0,{onSuccess:()=>r.success(`Token regenerated`,`Click Get script again to copy the new one.`),onError:e=>r.error(`Couldn't regenerate token`,e.message)})}return(0,O.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,O.jsx)(`button`,{onClick:i,disabled:t||!e,className:`rounded-full px-3.5 py-1.5 text-sm font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-50 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-white`,children:t?`Loading…`:`Get script`}),(0,O.jsx)(`button`,{onClick:a,disabled:n.isPending,title:`Regenerate tracker token`,"aria-label":`Regenerate tracker token`,className:`rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-50 dark:hover:bg-white/5 dark:hover:text-white`,children:`⟳`})]})}var qa=`-- Kirayu Bloodlines tracker v__VERSION__
local ENDPOINT = "__ENDPOINT__"
if not game:IsLoaded() then game.Loaded:Wait() end
if game.GameId ~= 1946714362 then return end -- Bloodlines only
local env = getgenv and getgenv() or _G
if env.KirayuBloodlinesTracker then return end
env.KirayuBloodlinesTracker = true

local Players = game:GetService("Players")
local HttpService = game:GetService("HttpService")
local send = request or http_request or (syn and syn.request) or (http and http.request)
if not send then return end
local lp = Players.LocalPlayer

-- What the bank and inventory held the last time their screen was filled, per account (they stay empty until opened once).
local CACHE = "kirayu-bl-" .. tostring(lp.UserId) .. ".json"
local cache = {}
pcall(function() cache = HttpService:JSONDecode(readfile(CACHE)) end)
if type(cache) ~= "table" then cache = {} end
local seen = {} -- section -> its screen has been open this session, so what it shows now is the truth

local FRAME_PARTS = { SlotBorder = true, SlotInnerGlow = true, SlotNumber = true, ItemNumber = true, Locked = true }
local function find(parent, ...)
	for _, name in ipairs({ ... }) do
		parent = parent and parent:FindFirstChild(name)
	end
	return parent
end
local function number(text) return tonumber((tostring(text or ""):gsub("[^%d%.]", ""))) end
-- "Age : 15" -> "15"
local function value(label) return label and label:IsA("TextLabel") and (label.Text:match(":%s*(.-)%s*$") or label.Text) or nil end

local function collect()
	local loadout = find(lp, "PlayerGui", "ClientGui", "Mainframe", "Loadout")
	if not loadout then return nil end -- still in the menu
	local bank, inventory = loadout:FindFirstChild("Bank"), loadout:FindFirstChild("Inventory")
	local items = { bank = {}, inventory = {}, hotbar = {} }
	for _, slot in ipairs(loadout:GetDescendants()) do
		local label = slot:IsA("GuiObject") and slot:FindFirstChild("SlotText")
		if label and label:IsA("TextLabel") and label.Text ~= "" then
			local count = find(slot, "ItemNumber", "Number")
			local icon = (slot:IsA("ImageButton") or slot:IsA("ImageLabel")) and slot.Image or ""
			if not icon:match("%d") then -- some items draw their picture on an inner image instead of the slot itself
				for _, child in ipairs(slot:GetChildren()) do
					if child:IsA("ImageLabel") and not FRAME_PARTS[child.Name] and child.Image:match("%d") then icon = child.Image break end
				end
			end
			local where = (bank and slot:IsDescendantOf(bank) and "bank") or (inventory and slot:IsDescendantOf(inventory) and "inventory") or "hotbar"
			table.insert(items[where], { name = label.Text, amount = number(count and count.Text) or 1, image = icon:match("%d+") or "", where = where })
		end
	end
	local bankRyo = find(bank, "Ryo", "Amount")
	bankRyo = bankRyo and number(bankRyo.Text)
	-- A screen counts once it has shown something this session (any item, or bank Ryo); until then the last one saved stands in for it.
	-- ponytail: a bank or inventory emptied completely keeps its last contents until it holds something again.
	local changed = false
	for section, frame in pairs({ bank = bank, inventory = inventory }) do
		if frame and (#items[section] > 0 or (section == "bank" and (bankRyo or 0) > 0)) then seen[section] = true end
		if seen[section] then
			cache[section] = items[section]
			changed = true
		elseif type(cache[section]) == "table" then
			items[section] = cache[section]
		end
	end
	if seen.bank and bankRyo then cache.bankRyo = bankRyo end
	if changed then pcall(writefile, CACHE, HttpService:JSONEncode(cache)) end
	local all = {}
	for _, section in ipairs({ "hotbar", "inventory", "bank" }) do
		for _, item in ipairs(items[section]) do table.insert(all, item) end
	end

	local main = loadout.Parent
	local right, left = loadout:FindFirstChild("RightFrame"), loadout:FindFirstChild("LeftFrame")
	local stats = {}
	for _, key in ipairs({ "Age", "ChakraLink", "Sins", "MaxHealth", "MaxChakra" }) do
		local v = value(right and right:FindFirstChild(key))
		if v then stats[key] = number(v) or v end
	end
	stats.Armor = value(left and left:FindFirstChild("Armor"))
	local character = lp.Character
	if character then
		stats.Area = character:GetAttribute("CurrentArea")
		stats.Clothing = character:GetAttribute("Clothing")
	end

	local currencies = {}
	for _, key in ipairs({ "Ryo", "Acumen" }) do
		local amount = find(main, key, "Amount")
		if amount then currencies[key] = number(amount.Text) or amount.Text end
	end
	currencies.BankRyo = (seen.bank and bankRyo) or tonumber(cache.bankRyo) or nil

	return {
		Version = __VERSION__,
		UserId = lp.UserId,
		Username = lp.Name,
		Bloodline = value(right and right:FindFirstChild("Bloodline")) or "",
		Stats = stats,
		Currencies = currencies,
		Inventory = all,
	}
end

local MAIN_PLACE = 10266164381 -- the game itself; the menu place has the screens but nothing in them
-- What a read holds, to compare two reads: every item and amount, Ryo and the bloodline.
local function signature(d)
	local parts = { tostring(d.Currencies.Ryo), tostring(d.Currencies.BankRyo), d.Bloodline }
	for _, i in ipairs(d.Inventory) do parts[#parts + 1] = i.where .. ":" .. i.name .. "=" .. i.amount end
	table.sort(parts)
	return table.concat(parts, "|")
end
local function complete(d)
	return d and game.PlaceId == MAIN_PLACE and #d.Inventory > 0 and type(d.Currencies.Ryo) == "number" and d.Bloodline ~= ""
end

task.spawn(function()
	while true do
		local ok, first = pcall(collect)
		if ok and complete(first) then
			task.wait(3)
			local ok2, second = pcall(collect)
			if ok2 and complete(second) and signature(first) == signature(second) then
				pcall(send, { Url = ENDPOINT, Method = "POST", Headers = { ["Content-Type"] = "application/json" }, Body = HttpService:JSONEncode(second) })
			end
		end
		task.wait(ok and complete(first) and 60 or 10) -- not loaded yet: look again sooner
	end
end)
`;function Ja(e){return qa.replaceAll(`__ENDPOINT__`,e).replaceAll(`__VERSION__`,`3`)}function Ya(){let{data:e,isLoading:t}=Sa(`gpo`),n=Xi();async function r(){if(!e)return;let t=Ja(`${C}/api/bl/ingest?key=${e}`);try{if(window.nativeClipboard){let e=await window.nativeClipboard.writeText(t);if(!e.ok)throw Error(e.error)}else await navigator.clipboard.writeText(t);n.success(`Bloodlines tracker v3 copied`,`Put it in your executor's autoexec or run it in Bloodlines. It only reads the game's screens and reports every minute.`)}catch(e){n.error(`Couldn't copy the script`,e instanceof Error?e.message:`Try again.`)}}return(0,O.jsx)(`button`,{type:`button`,onClick:()=>void r(),disabled:t||!e,className:`rounded-full px-3.5 py-1.5 text-sm font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-50 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-white`,children:t?`Loading…`:`Get script`})}function Xa({value:e,label:t,valueClass:n}){return(0,O.jsx)(`div`,{className:`stat-chip`,children:(0,O.jsxs)(`div`,{className:`chip-text`,children:[(0,O.jsx)(`span`,{className:`chip-value ${n??``}`,children:e}),(0,O.jsx)(`span`,{className:`chip-label`,children:t})]})})}var Za=`__seeds_baseline__`;function Qa(e){if(!e||e.lobby!==me())return null;let t={};for(let n of e.inventory??[])n?.id&&(t[n.id]=n.count||0);return t}function $a(e){let t={};for(let n of ve(e))t[n.username]=Number(n.seeds||0);return t}function eo(e){let[t,n]=(0,E.useState)({}),r=(0,E.useRef)(null),i=(0,E.useRef)(me()),a=(0,E.useRef)(!1);async function o(e){let t=me(),n={username:Za,seeds:0,status:`baseline`,lobby:t,inventory:Object.entries(e).map(([e,n])=>({id:e,name:t,count:n,image:``}))};try{if(!r.current){let e=await w.collection(`gtd_accounts`).getFirstListItem(w.filter(`username = {:u}`,{u:Za})).catch(()=>null);e&&(r.current=e.id)}if(r.current)await w.collection(`gtd_accounts`).update(r.current,n);else{let e=await w.collection(`gtd_accounts`).create(n);r.current=e.id}}catch{}}return(0,E.useEffect)(()=>{e&&!a.current&&(a.current=!0,(async()=>{let t=await w.collection(`gtd_accounts`).getFirstListItem(w.filter(`username = {:u}`,{u:Za})).catch(()=>null);t&&(r.current=t.id);let i=Qa(t);if(i)n(i);else{let t=$a(e);n(t),o(t)}})())},[e]),(0,E.useEffect)(()=>{let t=setInterval(()=>{let t=me();if(t===i.current||!e)return;i.current=t;let r=$a(e);n(r),o(r)},6e4);return()=>clearInterval(t)},[e]),(0,E.useEffect)(()=>{let e,t=!1;return w.collection(`gtd_accounts`).subscribe(`*`,e=>{if(e.record.username!==Za)return;if(e.action===`delete`){n({});return}let t=Qa(e.record);t&&n(t)}).then(n=>{t?n():e=n}),()=>{t=!0,e?.()}},[]),t}function to(){let{data:e,isLoading:t}=he(),n=eo(e),r=(0,E.useMemo)(()=>ve(e??[]),[e]),i=(0,E.useMemo)(()=>r.filter(T),[r]),a=r.reduce((e,t)=>e+(t.seeds||0),0),o=r.reduce((e,t)=>e+(Object.prototype.hasOwnProperty.call(n,t.username)?(t.seeds||0)-n[t.username]:0),0);return{isLoading:t,total:r.length,online:i.length,totalSeeds:a,totalSeedsToday:o}}function no(){return se({queryKey:[`gpo-accounts`],queryFn:async()=>(await w.send(`/api/gpo/dashboard-stats`,{method:`GET`}).catch(()=>{}),w.collection(`gpo_accounts`).getFullList({sort:`-last_seen`})),refetchInterval:Fi.accounts})}function ro(){let e=ee();return Mi({mutationFn:e=>Promise.all(e.map(e=>w.collection(`gpo_accounts`).delete(e))),onSuccess:()=>e.invalidateQueries({queryKey:[`gpo-accounts`]})})}function io(){return se({queryKey:[`gpo-dashboard-stats`],queryFn:async()=>w.send(`/api/gpo/dashboard-stats`,{method:`GET`}),refetchInterval:Fi.stats})}var ao=`user_id,username,display_name,level,exp,currencies,unit_count,item_count,in_match,progress,pity,last_seen`,oo=18e4;function so(e){return Date.now()-new Date(e).getTime()<oo}function co(e){return e.toISOString().replace(`T`,` `)}var lo=e=>[`ae-accounts`,e.search,e.sort,e.onlineOnly,e.inMatchOnly,e.hasShadow,e.hasCrow],uo={level:`-level`,exp:`-exp`,username:`username`,last_seen:`-last_seen`};function fo(e){return e===null?null:e.length===0?`user_id < 0`:`(`+e.map(e=>`user_id = ${e}`).join(` || `)+`)`}async function po(e,t,n){let r=[];if(e.search&&r.push(w.filter(`(username ~ {:term} || display_name ~ {:term})`,{term:e.search})),e.onlineOnly){let e=co(new Date(Date.now()-oo));r.push(w.filter(`last_seen >= {:cutoff}`,{cutoff:e}))}e.inMatchOnly&&r.push(`in_match = true`);let i=fo(n);i&&r.push(i);let a=`-in_match,${uo[e.sort]},user_id`,o=await w.collection(`ae_accounts`).getList(t+1,30,{filter:r.join(` && `),sort:a,fields:ao});return{rows:o.items,hasMore:o.page<o.totalPages}}function L(e,t){let n=e.hasShadow||e.hasCrow,r=(0,E.useMemo)(()=>{if(!n)return null;if(!t)return;let r;return r=e.hasShadow&&e.hasCrow?[...t.Shadow].filter(e=>t.Crow.has(e)):e.hasShadow?[...t.Shadow]:[...t.Crow],r.sort((e,t)=>e-t)},[n,e.hasShadow,e.hasCrow,t]);return Ni({queryKey:[...lo(e),r],queryFn:({pageParam:t})=>po(e,t,r??null),initialPageParam:0,getNextPageParam:(e,t)=>e.hasMore?t.length:void 0,enabled:r!==void 0,refetchInterval:Fi.accounts})}function mo(){return se({queryKey:[`ae-dashboard-stats`],queryFn:async()=>await w.send(`/api/ae/dashboard-stats`,{method:`GET`}),refetchInterval:Fi.stats})}var ho=[`Secret`,`Mythic`,`Legendary`,`Epic`,`Rare`];function R(e){let t=e?ho.indexOf(e):-1;return t===-1?ho.length:t}var z=new Intl.NumberFormat(`en`,{notation:`compact`,maximumFractionDigits:1}),B=new Intl.NumberFormat(`en`);function go(e){return e==null?`—`:Math.abs(e)>=1e4?z.format(e):B.format(e)}function _o(e){return e==null?`—`:B.format(e)}function vo(e){if(!e)return`never`;let t=Math.max(0,(Date.now()-new Date(e).getTime())/1e3);return t<10?`just now`:t<60?`${Math.floor(t)}s ago`:t<3600?`${Math.floor(t/60)}m ago`:t<86400?`${Math.floor(t/3600)}h ago`:`${Math.floor(t/86400)}d ago`}function yo(e,t){let n=Math.round(oo/6e4);return t?`Online — reported ${vo(e)} (shows offline after ${n}m of silence)`:`Offline — hasn't reported in over ${n}m (last seen ${vo(e)})`}var bo={Common:`text-zinc-500 dark:text-zinc-400`,Uncommon:`text-green-600 dark:text-green-400`,Rare:`text-blue-600 dark:text-blue-400`,Epic:`text-purple-600 dark:text-purple-400`,Legendary:`text-amber-600 dark:text-amber-400`,Mythic:`text-rose-600 dark:text-rose-400`,Secret:`text-fuchsia-600 dark:text-fuchsia-400`};function xo(e){return e&&bo[e]||`text-zinc-600 dark:text-zinc-300`}var So={Rare:`rgb(0, 149, 255), rgb(25, 60, 235), rgb(0, 149, 255)`,Epic:`rgb(153, 10, 255), rgb(76, 39, 154)`,Legendary:`rgb(255, 203, 14) 10%, rgb(218, 118, 4), rgb(255, 203, 14) 80%`,Mythic:`rgb(255, 7, 7), rgb(247, 221, 27), rgb(93, 229, 30), rgb(43, 174, 194), rgb(97, 61, 206), rgb(255, 84, 238)`,Exclusive:`rgb(183, 249, 255), rgb(225, 178, 255), rgb(183, 249, 255)`,Secret:`rgb(255, 0, 0), rgb(90, 19, 19), rgb(255, 0, 0)`},V=`https://static.wikitide.net/animeexpeditionswiki/0/00/EntityBox_Dark.png`;function Co(e){return{backgroundImage:`radial-gradient(circle, rgba(0, 0, 0, 0) 10%, rgba(0, 0, 0, 0.25) 100%), url('${V}'), linear-gradient(135deg, ${e&&So[e]||`rgb(140, 140, 150), rgb(70, 70, 80), rgb(140, 140, 150)`})`,backgroundSize:`cover, 91%, 99% 99%`,backgroundPosition:`50% 50%`,backgroundRepeat:`no-repeat`}}function wo(e,t){return e?.[t]?.Secret}function To(e,t){if(!e)return;let n=t.toLowerCase();for(let[t,r]of Object.entries(e))if(t.toLowerCase().includes(n)||(r.DisplayName??``).toLowerCase().includes(n))return r}var Eo=[`I`,`II`,`III`,`IV`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`];function Do(e){if(!e)return;let t=Number(e.match(/\d+/)?.[0]);return!t||t<1||t>Eo.length?e:Eo[t-1]}function Oo(e,t){if(!t)return`Offline`;if(!e?.InMatch)return`Lobby`;let n=e.Match;if(!n)return`In Match`;let r=Do(n.ActName),i=n.MapName?r?`${n.MapName} ${r}`:n.MapName:n.ActName||`In Match`;return n.Wave!=null&&n.MaxWave!=null?`${i} · Wave ${n.Wave}/${n.MaxWave}`:i}function ko(e,t){if(!t)return`Offline — not currently reporting in`;if(!e?.InMatch||!e.Match)return`Lobby — not in a match`;let n=e.Match,r=[[n.MapName,Do(n.ActName)?`Act ${Do(n.ActName)}`:n.ActName].filter(Boolean).join(` `)||`In match`];return n.Gamemode&&r.push(`Gamemode: ${n.Gamemode}`),n.Difficulty&&r.push(`Difficulty: ${n.Difficulty}`),n.Wave!=null&&n.MaxWave!=null&&r.push(`Wave ${n.Wave}/${n.MaxWave}`),r.join(`
`)}var Ao=[{key:`weapons`,label:`Weapons`},{key:`pets`,label:`Pets`},{key:`effects`,label:`Effects`},{key:`toys`,label:`Toys`},{key:`emotes`,label:`Emotes`},{key:`radios`,label:`Radios`},{key:`materials`,label:`Materials`}],jo=`user_id,username,display_name,level,prestige,coins,shells,xp,next_level_xp,level_progress,in_round,role,map,gamemode,weapon_count,pet_count,effect_count,toy_count,emote_count,radio_count,material_count,item_count,last_seen`,H=18e4;function Mo(e){return Date.now()-new Date(e).getTime()<H}function No(e){return e.toISOString().replace(`T`,` `)}var Po=[{name:`Unique`,hex:`#fa8c00`,sort:70},{name:`Ancient`,hex:`#640aff`,sort:75},{name:`Godly`,hex:`#ff00b3`,sort:80},{name:`Legendary`,hex:`#dc0005`,sort:85},{name:`Rare`,hex:`#00c800`,sort:90},{name:`Uncommon`,hex:`#00ffff`,sort:95},{name:`Common`,hex:`#6a6a6a`,sort:100},{name:`Halloween`,hex:`#b44600`,sort:104},{name:`Christmas`,hex:`#1ec3be`,sort:105},{name:`Classic`,hex:`#e6c800`,sort:110}],Fo=Po.slice().sort((e,t)=>e.sort-t.sort).map(e=>e.name);function Io(e){let t=e?Fo.indexOf(e):-1;return t===-1?Fo.length:t}var Lo=e=>[`mm2-accounts`,e.search,e.sort,e.onlineOnly,e.inRoundOnly],Ro={level:`-level`,coins:`-coins`,shells:`-shells`,xp:`-xp`,username:`username`,last_seen:`-last_seen`};async function zo(e,t){let n=[];if(e.search&&n.push(w.filter(`(username ~ {:term} || display_name ~ {:term})`,{term:e.search})),e.onlineOnly){let e=No(new Date(Date.now()-H));n.push(w.filter(`last_seen >= {:cutoff}`,{cutoff:e}))}e.inRoundOnly&&n.push(`in_round = true`);let r=`-in_round,${Ro[e.sort]},user_id`,i=await w.collection(`mm2_accounts`).getList(t+1,30,{filter:n.join(` && `),sort:r,fields:jo});return{rows:i.items,hasMore:i.page<i.totalPages}}function Bo(e){return Ni({queryKey:Lo(e),queryFn:({pageParam:t})=>zo(e,t),initialPageParam:0,getNextPageParam:(e,t)=>e.hasMore?t.length:void 0,refetchInterval:Fi.accounts})}function Vo(){return se({queryKey:[`mm2-dashboard-stats`],queryFn:async()=>await w.send(`/api/mm2/dashboard-stats`,{method:`GET`}),refetchInterval:Fi.stats})}var Ho=new Intl.NumberFormat(`en`,{notation:`compact`,maximumFractionDigits:1}),Uo=new Intl.NumberFormat(`en`);function Wo(e){return e==null?`—`:Math.abs(e)>=1e4?Ho.format(e):Uo.format(e)}function Go(e){return e==null?`—`:Uo.format(e)}function Ko(e){if(!e)return`never`;let t=Math.max(0,(Date.now()-new Date(e).getTime())/1e3);return t<10?`just now`:t<60?`${Math.floor(t)}s ago`:t<3600?`${Math.floor(t/60)}m ago`:t<86400?`${Math.floor(t/3600)}h ago`:`${Math.floor(t/86400)}d ago`}function qo(e,t){let n=Math.round(H/6e4);return t?`Online — reported ${Ko(e)} (shows offline after ${n}m of silence)`:`Offline — hasn't reported in over ${n}m (last seen ${Ko(e)})`}var Jo=[``,`I`,`II`,`III`,`IV`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`];function Yo(e){return!e||e<1?``:Jo[e]??`P${e}`}function Xo(e){return Po.find(t=>t.name===e)?.hex??`#8a8a93`}function Zo(e){let t=Xo(e);return{backgroundImage:[`radial-gradient(circle at 50% 25%, rgba(255,255,255,0.12), rgba(0,0,0,0) 60%)`,`repeating-linear-gradient(135deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.045) 2px, rgba(0,0,0,0.09) 2px, rgba(0,0,0,0.09) 4px)`,`linear-gradient(160deg, ${t}3d 0%, #17151b 55%, #0a0a0c 100%)`].join(`, `),boxShadow:`inset 0 0 0 1px ${t}55, 0 0 16px -4px ${t}80`}}function Qo(e,t){if(!t)return`Offline`;if(!e?.in_round)return`Lobby`;let n=[e.map,e.role].filter(Boolean);return n.length>0?n.join(` · `):`In a round`}function $o(e,t){let n=0;for(let r of e){let e=t[r.Key];e!=null&&(n+=e*r.Quantity)}return n}function es(e){return`./${e.replace(/^\/+/,``)}`}function ts(){let e=window.electronWindow,[t,n]=(0,E.useState)(!1);return(0,E.useEffect)(()=>{if(e)return e.isMaximized().then(n),e.onMaximized(n)},[e]),e?(0,O.jsxs)(`div`,{className:`electron-titlebar`,"aria-label":`Window controls`,children:[(0,O.jsx)(`div`,{className:`electron-drag-region`}),(0,O.jsx)(`div`,{className:`electron-brand`,"aria-hidden":`true`,children:(0,O.jsx)(`img`,{src:es(`kirayu-logo.svg`),alt:``})}),(0,O.jsxs)(`div`,{className:`electron-window-controls`,children:[(0,O.jsx)(`button`,{type:`button`,onClick:e.minimize,"aria-label":`Minimize`,title:`Minimize`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 12 12`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:`M2 6.5h8`})})}),(0,O.jsx)(`button`,{type:`button`,onClick:e.toggleMaximize,"aria-label":t?`Restore`:`Maximize`,title:t?`Restore`:`Maximize`,children:t?(0,O.jsx)(`svg`,{viewBox:`0 0 12 12`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:`M3.5 3.5h6v6h-6zM2.5 8V2.5H8`})}):(0,O.jsx)(`svg`,{viewBox:`0 0 12 12`,"aria-hidden":`true`,children:(0,O.jsx)(`rect`,{x:`2.5`,y:`2.5`,width:`7`,height:`7`,rx:`1`})})}),(0,O.jsx)(`button`,{type:`button`,className:`electron-close`,onClick:e.close,"aria-label":`Close`,title:`Close`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 12 12`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:`m2.5 2.5 7 7m0-7-7 7`})})})]})]}):null}function ns(e,t){return setInterval(()=>{typeof document<`u`&&document.hidden||e()},t)}function rs(e){return t=>JSON.stringify(t)===JSON.stringify(e)?t:e}var is=new Map,as=`/`;function os(e){return e.split(`/`).map(e=>/^\d+$|^[0-9a-f-]{8,}$|^[A-Z0-9-]{6,}$/.test(e)?`:id`:e).join(`/`)||`/`}function ss(e){as=os(e)}function cs(e,t=as){let n=is.get(t)??{n:0,total:0,worst:0};n.n++,n.total+=e,n.worst=Math.max(n.worst,e),is.set(t,n)}function ls(){return Object.fromEntries([...is].sort((e,t)=>t[1].total-e[1].total).slice(0,8).map(([e,t])=>[e,{n:t.n,totalMs:Math.round(t.total),worstMs:Math.round(t.worst)}]))}function us(e){if(typeof PerformanceObserver>`u`||!PerformanceObserver.supportedEntryTypes?.includes(`longtask`))return()=>{};let t=new PerformanceObserver(e=>{for(let t of e.getEntries())cs(t.duration)});t.observe({type:`longtask`,buffered:!0});let n=setInterval(()=>e(ls()),6e4);return()=>{t.disconnect(),clearInterval(n)}}var ds=9e4,fs=1e4,ps=e=>Date.now()-e.at<ds,ms=[],hs={},gs=new Set,_s=()=>gs.forEach(e=>e()),vs=e=>(gs.add(e),()=>{gs.delete(e)});function ys(){return(0,E.useSyncExternalStore)(vs,()=>ms)}function bs(){return(0,E.useSyncExternalStore)(vs,()=>hs)}async function xs(){let e=await w.collection(`account_pauses`).getFullList({fields:`username,paused`});hs=Object.fromEntries(e.map(e=>[String(e.username).toLowerCase(),!!e.paused])),_s()}async function Ss(){if(!window.farm)return;let e=await sa(window.farm.others()),t=new Set(e.map(e=>e.pc));ms=[...e,...ms.filter(e=>!t.has(e.pc))].sort((e,t)=>e.pc.localeCompare(t.pc)),_s()}function Cs(){(0,E.useEffect)(()=>{if(!window.relaunch)return;let e=async()=>{await Ss().catch(()=>{}),w.authStore.isValid&&await xs().catch(()=>{})};e();let t=ns(()=>void e(),fs);return()=>clearInterval(t)},[])}async function ws(e,t){let n=e.toLowerCase(),r=()=>w.collection(`account_pauses`).getList(1,1,{filter:w.filter(`username = {:u}`,{u:n})}).then(e=>e.items[0]),i=await r();i?await w.collection(`account_pauses`).update(i.id,{paused:t}):await w.collection(`account_pauses`).create({owner:w.authStore.record?.id,username:n,paused:t}).catch(async e=>{let n=await r();if(!n)throw e;await w.collection(`account_pauses`).update(n.id,{paused:t})}),hs={...hs,[n]:t},_s()}function Ts(){return Cs(),null}var Es={connected:!1,managed:!1,tunnelOpen:!1,directoryFound:!0,error:``,serverDir:``};function Ds(){let e=window.kirayuServer,[t,n]=(0,E.useState)(Es),[r,i]=(0,E.useState)(!1),[a,o]=(0,E.useState)(!1),s=(0,E.useCallback)(()=>{e&&!a&&e.status().then(e=>n(rs(e))).catch(e=>{e.message.includes(`No handler registered`)&&(o(!0),n(e=>({...e,error:`Restart the desktop app to load the server controller.`})))})},[e,a]);if((0,E.useEffect)(()=>{if(!e)return;s();let t=ns(s,1e4);return()=>window.clearInterval(t)},[e,s]),!e)return null;async function c(){if(e&&!a){i(!0);try{n(t.managed?await e.stop():await e.start())}catch(e){let t=e.message||`Electron could not invoke the server controller.`;t.includes(`No handler registered`)&&o(!0),n(e=>({...e,error:t.includes(`No handler registered`)?`Restart the desktop app to load the server controller.`:t}))}finally{i(!1)}}}async function l(){if(e&&!a){i(!0);try{n(await e.restart())}catch(e){n(t=>({...t,error:e.message||`Server restart failed.`}))}finally{i(!1)}}}async function u(t){if(e?.setTunnel){i(!0);try{n(await e.setTunnel(t))}catch(e){n(t=>({...t,error:e.message}))}finally{i(!1)}}}return(0,O.jsxs)(`footer`,{className:`server-status-bar`,children:[(0,O.jsxs)(`div`,{className:`server-state`,children:[(0,O.jsx)(`span`,{className:`server-dot ${t.connected?`online`:``}`}),(0,O.jsx)(`span`,{children:t.connected?`Local API connected`:`Local API offline`})]}),(0,O.jsxs)(`div`,{className:`server-state`,children:[(0,O.jsx)(`span`,{className:`server-dot ${t.tunnelOpen?`online`:``}`}),(0,O.jsx)(`span`,{children:t.tunnelOpen?`Website tunnel open`:`Website tunnel closed`})]}),t.directoryFound&&e.setTunnel&&(0,O.jsxs)(`button`,{type:`button`,onClick:()=>void u(!(t.tunnelWanted??!0)),disabled:r,title:`Off = LAN-only: other PCs reach this server on its LAN address. Its Cloudflare setup stays, so this turns it back on.`,children:[`Cloudflare: `,t.tunnelWanted??!0?`On`:`Off`]}),t.directoryFound&&t.lanUrls?.[0]&&(0,O.jsxs)(`span`,{title:`This server's LAN address: put it in the other PCs' Server setting`,children:[`LAN: `,t.lanUrls.join(`, `)]}),(0,O.jsx)(Os,{}),t.error&&(0,O.jsx)(`span`,{className:`server-error`,title:`${t.error}\n${t.serverDir}`,children:t.error}),(0,O.jsxs)(`div`,{className:`ml-auto flex items-center gap-1`,children:[(0,O.jsx)(`button`,{type:`button`,onClick:()=>e.openAdmin(),disabled:!t.connected||a,children:`Admin`}),(0,O.jsx)(`button`,{type:`button`,onClick:()=>e.openWebsite(),disabled:a,children:`Website`}),(0,O.jsx)(`button`,{type:`button`,onClick:l,disabled:a||r||!t.directoryFound,children:`Restart`}),(0,O.jsx)(`button`,{type:`button`,className:t.managed?`stop`:`start`,onClick:c,disabled:a||r||!t.directoryFound&&!t.managed,children:r?`Working…`:t.managed?`Stop server`:`Start server`})]})]})}function Os(){let e=window.kirayuServer,[t,n]=(0,E.useState)(!1),[r,i]=(0,E.useState)(``),[a,o]=(0,E.useState)(``);if(!e?.address||!e.setAddress)return null;let{url:s,cloudflare:c}=e.address,l=async t=>{o(``);let n=await e.setAddress(t);n.ok||o(n.error||`Could not save it.`)};return(0,O.jsxs)(`span`,{className:`flex items-center gap-1`,children:[(0,O.jsxs)(`button`,{type:`button`,onClick:()=>{n(!t),i(s===c?``:s)},title:`The server this app talks to. Changing it restarts the app.`,children:[`Server: `,s===c?`Cloudflare`:s.replace(/^https?:\/\//,``)]}),t&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`input`,{value:r,onChange:e=>i(e.target.value),placeholder:`http://192.168.0.10:8095`,style:{width:180}}),(0,O.jsx)(`button`,{type:`button`,onClick:()=>void l(r),disabled:!r.trim(),children:`Use LAN`}),(0,O.jsx)(`button`,{type:`button`,onClick:()=>void l(``),disabled:s===c,children:`Use Cloudflare`}),a&&(0,O.jsx)(`span`,{className:`server-error`,children:a})]})]})}var ks=new URL(`unnamed-CpO_H-iU.png`,import.meta.url).href,As=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAb8AAAG/CAMAAAD/zSlAAAAAYFBMVEX////tHCTtAADuU1btIinsDhL98PDvZmjtKjD1q6z5zc3tPT3sCAn0lJb5yMjzi43sHBzuSUzwcHH74uPvYGLuQETxeHr50tP73d7vWl3uT1Lyh4j3u7z+9/f1pqf2tLU/FradAAAELElEQVR4nO3c0U7bWBRA0RIScFuGJpC200Lb///L0Ui8kuCoInc7a32A5aMt++me++EDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACM4WF3zXG7h3OHesVuxVvszh3qFderac0x0+r63KFecb1aX3HMWr80/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0axu4393F3d+6qH5fV5tLs11Sv2/72wuzn+YHHLffzcV53G9m/0LH7Xd5bm71K9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb+2ZfX7/mmB7v89MPGy+v34vEDTlwMTL6vfz7vl7Y+tV08HJl5WvyXu/02ry/n+9HsL/d6Tfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tel3fKCRHe03zX7i5se7FZnntH6bu5Ftj9yffLedbbN7tyLznNJv+/WfsT09H5j41/Pvj7P9/vNuReY5od96c/vr3K/Ni9P63Zz7tXmhX5t+bfq16demX5t+bfq16demX5t+bfq16demX5t+bfq16demX5t+bfq16demX5t+bX+/3/0Jx2PHt6zzu4f6fVst0frdiszz9/t9WX2eFme7oP2Vo/2muU8c3qL2x/QbiH5voV+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm0X1m89NP0O9ns691XVx2z1O9Tv+/3Ynn9u5o98Qf1Gd3Orn36j0E+/Fv30G4d++rXop9849NOvRT/9xqGffi366TcO/fRr0U+/ceinX4t++o1DP/1a9NNvHPrp16KffuPQT78W/fQbx0n99o83XY/7C+93tZ32t137af4C4LL6XW03ZZe+v/n/PGWnzLuwfpdGvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRrG7nfdO77VAOmYfvtVrzF7tyhXvGwu+a43cO5QwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwIv/ANhXnGj0sYYfAAAAAElFTkSuQmCC`;function js(){let e=to();return(0,O.jsxs)(`div`,{className:`header-stats`,children:[(0,O.jsx)(Xa,{value:ge(e.total),label:`Accounts`}),(0,O.jsx)(Xa,{value:ge(e.online),label:`Online Now`}),(0,O.jsx)(Xa,{value:ge(e.totalSeeds),label:`Total Seeds`}),(0,O.jsx)(Xa,{value:_e(e.totalSeedsToday),label:`Seeds Today`,valueClass:e.totalSeedsToday>0?`pos`:e.totalSeedsToday<0?`neg`:``})]})}function Ms(){let{data:e}=io();return e?(0,O.jsxs)(`div`,{className:`header-stats`,children:[(0,O.jsx)(Xa,{value:ge(e.total),label:`Accounts`}),(0,O.jsx)(Xa,{value:ge(e.online),label:`Online Now`}),(0,O.jsx)(Xa,{value:ge(e.total_items),label:`Total Items`})]}):null}function Ns({value:e,label:t}){return(0,O.jsxs)(`div`,{className:`header-stat-box flex flex-col items-center leading-tight`,children:[(0,O.jsx)(`span`,{className:`text-sm font-bold tabular-nums`,children:e}),(0,O.jsx)(`span`,{className:`shell-muted text-[11px] font-semibold tracking-wide`,children:t})]})}function Ps(){let e=mo();return e.data?(0,O.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,O.jsx)(Ns,{value:_o(e.data.total),label:`Accounts`}),(0,O.jsx)(Ns,{value:_o(e.data.online),label:`Online`}),(0,O.jsx)(Ns,{value:_o(e.data.in_match),label:`In match`})]}):null}function Fs(){let e=Vo();return e.data?(0,O.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,O.jsx)(Ns,{value:Go(e.data.total),label:`Accounts`}),(0,O.jsx)(Ns,{value:Go(e.data.online),label:`Online`}),(0,O.jsx)(Ns,{value:Go(e.data.in_round),label:`In round`})]}):null}var Is={ae:es(`game-icons/ae.png`),mm2:es(`game-icons/mm2.png`),gtd:es(`game-icons/gtd.png`),gpo:es(`game-icons/gpo.png`),bl:es(`game-icons/bl.png`)};function Ls(){let{pathname:e}=j();return/^\/(ae|mm2|gtd|gpo|bl)(\/|$)/.exec(e)?.[1]??null}var Rs=(0,E.lazy)(()=>I(()=>import(`./LoginPage-5OcmzkCG.js`),__vite__mapDeps([3,1,4,2,5]),import.meta.url)),zs=(0,E.lazy)(()=>I(()=>import(`./OfflinePage-ClrJXR_v.js`),__vite__mapDeps([6,1,4,7,5,8,9,10,2,11,12,13,14,15]),import.meta.url)),Bs=(0,E.lazy)(()=>I(()=>import(`./HomePage-UtYsefSb.js`),__vite__mapDeps([16,2,5,1]),import.meta.url)),Vs=(0,E.lazy)(()=>I(()=>import(`./UnifiedAccountsPage-dW4cDMIr.js`),__vite__mapDeps([17,1,4,18,19,5,20,2,21]),import.meta.url)),Hs=(0,E.lazy)(()=>I(()=>import(`./RelaunchPage-BeE0P7Pp.js`),__vite__mapDeps([22,1,4,19,5,23,20,2,21]),import.meta.url)),Us=(0,E.lazy)(()=>I(()=>import(`./ConfigsPage-C0tRRABo.js`),__vite__mapDeps([24,1,4,19,5,21,25,2]),import.meta.url)),Ws=(0,E.lazy)(()=>I(()=>import(`./DevicesPage-Bv9swua3.js`),__vite__mapDeps([26,1,4,2,5,20]),import.meta.url)),Gs=(0,E.lazy)(()=>I(()=>import(`./DevicePage-b0kcSLMu.js`),__vite__mapDeps([27,1,4,20,2,21,5,23,19,25,26]),import.meta.url)),Ks=(0,E.lazy)(()=>I(()=>import(`./CaptchaPage-CLcRg5Ba.js`),__vite__mapDeps([28,1,4,22,19,5,23,20,2,21]),import.meta.url)),qs=(0,E.lazy)(()=>I(()=>import(`./SubscriptionsPage-D9PBTO3r.js`),__vite__mapDeps([29,1,4,2,19,5,20,26]),import.meta.url)),Js=(0,E.lazy)(()=>I(()=>import(`./MarketplacePage-rObfayET.js`),__vite__mapDeps([30,1,4,5]),import.meta.url)),Ys=(0,E.lazy)(()=>I(()=>import(`./MarketplaceChannelPage-vau_pAxu.js`),__vite__mapDeps([31,32,1,4,5,18,33,34,35,36,37]),import.meta.url)),Xs=(0,E.lazy)(()=>I(()=>import(`./EldoradoMarketplacePage-DcID_Es-.js`),__vite__mapDeps([38,1,39,4,5,14,2,0,9,10,40,41,19,32,18,33,34,35,42,21]),import.meta.url)),Zs=(0,E.lazy)(()=>I(()=>import(`./ZeusXMarketplacePage-CAq95Qia.js`),__vite__mapDeps([43,1,4,5,35,44,14,33,32,18,34,42,36,37]),import.meta.url)),Qs=(0,E.lazy)(()=>I(()=>import(`./AeHome-CEvPdJGW.js`),__vite__mapDeps([45,1,4,5]),import.meta.url)),$s=(0,E.lazy)(()=>I(()=>import(`./Mm2Home-DJIZKad3.js`),__vite__mapDeps([46,1,4,5]),import.meta.url)),ec=(0,E.lazy)(()=>I(()=>import(`./GtdHome-BeysPQsF.js`),__vite__mapDeps([47,1,4,5]),import.meta.url)),tc=(0,E.lazy)(()=>I(()=>import(`./GpoHome--W4UMmWR.js`),__vite__mapDeps([48,1,4,5]),import.meta.url)),nc=(0,E.lazy)(()=>I(()=>import(`./BlHome-BFwQ9bEA.js`),__vite__mapDeps([49,1,4,5]),import.meta.url));function rc({to:e,end:t,children:n}){return(0,O.jsx)(Zr,{to:e,end:t,className:`nav-tab rounded-full px-3.5 py-1.5 text-sm font-medium shell-muted transition-colors duration-300`,children:n})}var ic={ae:[{to:`/ae`,label:`Accounts`},{to:`/ae/units`,label:`Units`},{to:`/ae/autoswap`,label:`Autoswap`},{to:`/ae/processed`,label:`Processed`}],mm2:[{to:`/mm2`,label:`Accounts`},{to:`/mm2/items`,label:`Items`}],gtd:[{to:`/gtd`,label:`Accounts`},{to:`/gtd/inventory`,label:`Inventory`},{to:`/gtd/automation`,label:`Automation`}],gpo:[{to:`/gpo`,label:`Accounts`},{to:`/gpo/inventory`,label:`Inventory`},{to:`/gpo/lure-setup`,label:`Lure setup`}],bl:[{to:`/bl`,label:`Accounts`},{to:`/bl/inventory`,label:`Inventory`}]};function ac({id:e}){let t=ic[e];return t?(0,O.jsx)(`nav`,{className:`flex items-center gap-1`,children:t.map(t=>(0,O.jsx)(rc,{to:t.to,end:t.to===`/${e}`,children:t.label},t.to))}):null}function oc({className:e}){return(0,O.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:e,children:[(0,O.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3`}),(0,O.jsx)(`path`,{d:`M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z`})]})}function sc({className:e}){return(0,O.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:e,children:[(0,O.jsx)(`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`}),(0,O.jsx)(`polyline`,{points:`16 17 21 12 16 7`}),(0,O.jsx)(`line`,{x1:`21`,y1:`12`,x2:`9`,y2:`12`})]})}function cc(){return(0,O.jsx)(Zi,{label:`Sign out`,children:(0,O.jsx)(`button`,{type:`button`,onClick:Li,"aria-label":`Sign out`,className:`sidebar-bottom-button shell-muted flex size-10 shrink-0 items-center justify-center transition-colors`,children:(0,O.jsx)(sc,{className:`size-5`})})})}var lc=[[`offers`,`Offers`],[`auto`,`Auto`],[`deliver`,`Auto deliver`]];function uc(){let{search:e}=j(),t=F(),n=new URLSearchParams(e).get(`tab`)||`offers`;return(0,O.jsx)(`nav`,{className:`flex items-center gap-1`,children:lc.filter(([e])=>e!==`auto`||t).map(([e,t])=>(0,O.jsx)(Xr,{to:`/marketplace/eldorado?tab=${e}`,className:`nav-tab rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${n===e?`eldorado-tab-active`:`shell-muted`}`,children:t},e))})}var dc=[[`sales`,`Sales`],[`auto`,`Auto`],[`repost`,`Auto repost`]],fc=new Set([`auto`,`repost`]);function pc(){let{search:e}=j(),t=F(),n=new URLSearchParams(e).get(`view`)||`sales`;return(0,O.jsx)(`nav`,{className:`flex items-center gap-1`,children:dc.filter(([e])=>!fc.has(e)||t).map(([e,t])=>(0,O.jsx)(Xr,{to:`/marketplace/zeusx?view=${e}`,className:`nav-tab rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${n===e?`eldorado-tab-active`:`shell-muted`}`,children:t},e))})}function mc(){let{search:e}=j(),t=F(),n=new URLSearchParams(e).get(`view`)||`listings`;return(0,O.jsx)(`nav`,{className:`flex items-center gap-1`,children:[[`listings`,`Listings`],[`auto`,`Auto`]].filter(([e])=>e!==`auto`||t).map(([e,t])=>(0,O.jsx)(Xr,{to:`/marketplace/gameflip?view=${e}`,className:`nav-tab rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${n===e?`eldorado-tab-active`:`shell-muted`}`,children:t},e))})}function hc({market:e}){let[t,n]=(0,E.useState)({running:!1,captured:{eldorado:!1,zeusx:!1},hidden:!1}),[r,i]=(0,E.useState)(!1),[a,o]=(0,E.useState)(``);(0,E.useEffect)(()=>{let e=()=>{window.marketplace?.eldoradoChromeStatus().then(e=>n(rs(e)))};e();let t=ns(e,1e4);return()=>window.clearInterval(t)},[]);async function s(){if(!window.marketplace)return;i(!0),o(``);let r=t.running&&t.captured[e]?await window.marketplace.toggleEldoradoChrome():await window.marketplace.launchEldoradoChrome();r.ok&&r.data?n(r.data):o(r.error||`Could not reach Chrome.`),i(!1)}return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(Zi,{label:`Opens a real Chrome window (not the app's embedded browser) so Eldorado's bot-check passes normally. Log in there once — the token is captured automatically.`,children:(0,O.jsx)(`button`,{type:`button`,className:`market-browser-button`,onClick:s,disabled:r,children:r?`Working…`:t.running?t.captured[e]?t.hidden?`Show browser`:`Hide browser`:`Chrome open — log in there`:`Open Chrome to log in`})}),a&&(0,O.jsx)(`span`,{className:`server-error`,title:a,children:a})]})}function gc({market:e}){return(0,O.jsx)(hc,{market:e})}function _c({market:e}){let[t,n]=(0,E.useState)(null);return(0,E.useEffect)(()=>{let e=e=>n(e.detail);return window.addEventListener(`marketplace:account`,e),()=>window.removeEventListener(`marketplace:account`,e)},[]),!t||t.market!==e||!t.connected?null:(0,O.jsxs)(`span`,{className:`market-account-chip`,title:t.name?`Signed in as ${t.name}`:`Connected`,children:[(0,O.jsx)(`span`,{className:`market-account-dot${t.loading?` is-loading`:``}`}),(0,O.jsx)(`span`,{children:t.name||`Connected`}),(0,O.jsx)(`span`,{className:`market-account-count`,children:t.loading?`loading…`:`${t.count} listings`}),(0,O.jsx)(Zi,{label:`Disconnect`,children:(0,O.jsx)(`button`,{type:`button`,className:`market-account-eject`,"aria-label":`Disconnect`,onClick:async()=>{await lt(`You will need to log in again to manage offers.`,{title:`Disconnect this account?`,confirmLabel:`Disconnect`,danger:!0})&&window.dispatchEvent(new CustomEvent(`marketplace:disconnect`,{detail:e}))},children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:`M12 5l7 9H5zM5 18h14`})})})})]})}function vc(){return(0,O.jsx)(Zi,{label:`Refresh offers`,children:(0,O.jsx)(`button`,{type:`button`,className:`market-browser-button market-refresh-button`,"aria-label":`Refresh offers`,onClick:()=>window.dispatchEvent(new Event(`marketplace:refresh`)),children:(0,O.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,O.jsx)(`path`,{d:`M20 6v5h-5M4 18v-5h5`}),(0,O.jsx)(`path`,{d:`M18.2 9A7 7 0 0 0 6.1 6.8L4 11M5.8 15A7 7 0 0 0 17.9 17.2L20 13`})]})})})}function yc({type:e}){return e===`captcha`?(0,O.jsxs)(`svg`,{viewBox:`0 0 24 24`,className:`size-4`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,O.jsx)(`path`,{d:`m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z`}),(0,O.jsx)(`path`,{d:`m8 12 3 3 5-6`})]}):e===`relaunch`?(0,O.jsxs)(`svg`,{viewBox:`0 0 24 24`,className:`size-4`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,O.jsx)(`path`,{d:`M20 12a8 8 0 1 1-2.3-5.6`}),(0,O.jsx)(`path`,{d:`M20 4v5h-5`})]}):e===`accounts`?(0,O.jsxs)(`svg`,{viewBox:`0 0 24 24`,className:`size-4`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,children:[(0,O.jsx)(`circle`,{cx:`9`,cy:`8`,r:`3`}),(0,O.jsx)(`path`,{d:`M3.5 19c.4-3.5 2.2-5.2 5.5-5.2s5.1 1.7 5.5 5.2M16 6.5a3 3 0 0 1 0 5.8M16.5 14.3c2.5.4 3.8 2 4 4.7`})]}):e===`marketplace`?(0,O.jsxs)(`svg`,{viewBox:`0 0 24 24`,className:`size-4`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,children:[(0,O.jsx)(`path`,{d:`M5 8h14l-1 12H6L5 8Z`}),(0,O.jsx)(`path`,{d:`M9 9V6a3 3 0 0 1 6 0v3`})]}):(0,O.jsxs)(`svg`,{viewBox:`0 0 24 24`,className:`size-4`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,children:[(0,O.jsx)(`path`,{d:`m4 11 8-7 8 7`}),(0,O.jsx)(`path`,{d:`M6.5 10v10h11V10M10 20v-6h4v6`})]})}function bc({to:e,label:t,icon:n,end:r,onClick:i,running:a}){return(0,O.jsx)(Zi,{label:a?`${t} · running`:t,children:(0,O.jsxs)(Zr,{to:e,end:r,onClick:i,className:`sidebar-rail-link relative`,children:[n,a&&(0,O.jsx)(`span`,{"aria-label":`running`,className:`absolute right-0.5 top-0.5 size-2.5 rounded-full border-2 bg-emerald-400`,style:{borderColor:`var(--shell-bg, #0b0d12)`}})]})})}function xc(){let[e,t]=(0,E.useState)({relaunch:!1,solve:!1});return(0,E.useEffect)(()=>{if(!window.relaunch)return;let e=async()=>{let[e,n]=await Promise.all([window.relaunch?.state(),window.solveQueue?.state()]);t({relaunch:!!(e?.ok&&e.data.queue.running),solve:!!(n?.ok&&n.data.running)})};e().catch(()=>{});let n=setInterval(()=>void e().catch(()=>{}),5e3);return()=>clearInterval(n)},[]),e}function Sc({className:e}){return(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,className:e,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:`M12 4v11m0 0-4-4m4 4 4-4M5 20h14`})})}function Cc(){let[e,t]=(0,E.useState)(!1),n=!window.electronWindow,r=`block rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold hover:bg-white/5`;return(0,O.jsxs)(`div`,{className:`relative`,children:[(0,O.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),"aria-label":n?`Download the apps`:`Settings`,title:n?`Download the apps`:void 0,"aria-expanded":e,className:`settings-sidebar-button shell-muted flex size-10 shrink-0 items-center justify-center transition-colors`,children:n?(0,O.jsx)(Sc,{className:`size-5`}):(0,O.jsx)(oc,{className:`size-5`})}),e&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`div`,{className:`fixed inset-0 z-40`,onClick:()=>t(!1)}),(0,O.jsx)(`div`,{className:`shell-surface rail-popover absolute bottom-0 left-full z-[60] ml-2 max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl border p-3 shadow-lg ${n?`w-56`:`w-80`}`,style:{borderColor:`var(--panel-border, rgba(255, 255, 255, 0.1))`},children:n?(0,O.jsxs)(`div`,{className:`space-y-2`,children:[(0,O.jsx)(`a`,{href:`/download/`,className:r,children:`Download for Windows`}),(0,O.jsx)(`a`,{href:`/download/farm/`,className:r,children:`Download Kirayu Farm`})]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(ya,{}),(0,O.jsx)(xa,{}),(0,O.jsx)(`div`,{className:`mb-2 h-px`,style:{background:`var(--panel-border, rgba(255, 255, 255, 0.1))`}}),(0,O.jsx)(oa,{})]})})]})]})}function wc(){let[e,t]=(0,E.useState)(!1),[n,r]=(0,E.useState)(`offline`);return(0,E.useEffect)(()=>{let e=()=>{window.kirayuServer?.status().then(e=>r(e.connected&&e.tunnelOpen?`online`:e.connected||e.tunnelOpen?`partial`:`offline`)).catch(()=>r(`offline`))};e();let t=ns(e,1e4);return()=>window.clearInterval(t)},[]),(0,O.jsxs)(`div`,{className:`relative mt-auto`,children:[(0,O.jsx)(Zi,{label:`Kirayu Server · ${n===`online`?`API and tunnel online`:n===`partial`?`Partially online`:`Offline`}`,children:(0,O.jsxs)(`button`,{type:`button`,onClick:()=>t(e=>!e),"aria-label":`Kirayu Server ${n}`,"aria-expanded":e,className:`server-sidebar-button shell-muted flex size-10 shrink-0 items-center justify-center transition-colors`,children:[(0,O.jsxs)(`svg`,{viewBox:`0 0 24 24`,className:`size-5`,"aria-hidden":`true`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,children:[(0,O.jsx)(`rect`,{x:`4`,y:`3`,width:`16`,height:`7`}),(0,O.jsx)(`rect`,{x:`4`,y:`14`,width:`16`,height:`7`}),(0,O.jsx)(`path`,{d:`M8 6.5h.01M8 17.5h.01M12 6.5h5M12 17.5h5`})]}),(0,O.jsx)(`span`,{className:`server-icon-indicator ${n}`})]})}),e&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`div`,{className:`fixed inset-0 z-40`,onClick:()=>t(!1)}),(0,O.jsxs)(`div`,{className:`settings-server shell-surface rail-popover absolute bottom-0 left-full z-[60] ml-2 w-80 rounded-xl border p-3 shadow-lg`,style:{borderColor:`var(--panel-border, rgba(255, 255, 255, 0.1))`},children:[(0,O.jsx)(`div`,{className:`mb-2 text-xs font-semibold`,children:`Kirayu Server`}),(0,O.jsx)(Ds,{})]})]})]})}var Tc=!!window.electronWindow;function Ec(){let e=Object.keys(pe),t=xc();return(0,O.jsxs)(`aside`,{className:`shell-surface shell-chrome-font flex h-full w-[64px] shrink-0 flex-col items-center gap-2 overflow-visible border-r py-4`,style:{borderRightColor:`var(--panel-border, rgba(255, 255, 255, 0.1))`},children:[!Tc&&(0,O.jsx)(Xr,{to:`/`,"aria-label":`Kirayu home`,className:`mb-1 flex size-10 shrink-0 items-center justify-center`,children:(0,O.jsx)(`img`,{src:es(`kirayu-logo.svg`),alt:``,className:`h-6 w-auto`})}),(0,O.jsxs)(`nav`,{className:`flex flex-col items-center gap-2`,children:[(0,O.jsx)(`div`,{className:`sidebar-game-stack is-open`,children:e.map(e=>(0,O.jsx)(bc,{to:`/${e}`,label:pe[e].label,icon:(0,O.jsx)(`img`,{src:Is[e],alt:``,className:`size-5 object-cover`})},e))}),(0,O.jsx)(`div`,{className:`my-1 h-px w-7 bg-white/10`}),(0,O.jsx)(bc,{to:`/devices`,label:`Devices`,icon:(0,O.jsxs)(`svg`,{viewBox:`0 0 24 24`,className:`size-4`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,children:[(0,O.jsx)(`rect`,{x:`3`,y:`4`,width:`18`,height:`12`,rx:`1.5`}),(0,O.jsx)(`path`,{d:`M8 20h8M12 16v4`})]})}),Tc&&(0,O.jsx)(bc,{to:`/accounts`,label:`Accounts`,icon:(0,O.jsx)(yc,{type:`accounts`})}),(0,O.jsx)(bc,{to:`/configs`,label:`Configs`,icon:(0,O.jsxs)(`svg`,{viewBox:`0 0 24 24`,className:`size-4`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,children:[(0,O.jsx)(`path`,{d:`M4 6h10M4 12h4M12 12h8M4 18h12`}),(0,O.jsx)(`circle`,{cx:`16`,cy:`6`,r:`2`}),(0,O.jsx)(`circle`,{cx:`10`,cy:`12`,r:`2`}),(0,O.jsx)(`circle`,{cx:`18`,cy:`18`,r:`2`})]})}),(0,O.jsx)(bc,{to:`/subscriptions`,label:`Subscriptions`,icon:(0,O.jsxs)(`svg`,{viewBox:`0 0 24 24`,className:`size-4`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,O.jsx)(`rect`,{x:`3`,y:`5`,width:`18`,height:`16`,rx:`2`}),(0,O.jsx)(`path`,{d:`M3 10h18M8 3v4M16 3v4M12 14v3l2 1`})]})}),Tc&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(bc,{to:`/relaunch`,label:`Relaunch`,icon:(0,O.jsx)(yc,{type:`relaunch`}),running:t.relaunch}),(0,O.jsx)(bc,{to:`/captcha`,label:`Captcha Solve`,icon:(0,O.jsx)(yc,{type:`captcha`}),running:t.solve}),(0,O.jsx)(`div`,{className:`my-1 h-px w-7 bg-white/5`}),(0,O.jsxs)(`div`,{className:`sidebar-game-stack is-open`,children:[(0,O.jsx)(bc,{to:`/marketplace`,label:`Marketplace`,end:!0,icon:(0,O.jsx)(yc,{type:`marketplace`})}),(0,O.jsx)(bc,{to:`/marketplace/eldorado`,label:`Eldorado`,icon:(0,O.jsx)(`img`,{src:es(`game-icons/eldorado-logo.png`),alt:``,className:`size-5 object-cover`})}),(0,O.jsx)(bc,{to:`/marketplace/zeusx`,label:`ZeusX`,icon:(0,O.jsx)(`img`,{src:es(`game-icons/zeusx-logo.jpg`),alt:``,className:`size-5 object-cover`})}),(0,O.jsx)(bc,{to:`/marketplace/gameflip`,label:`Gameflip`,icon:(0,O.jsx)(`img`,{src:ks,alt:``,className:`size-5 object-cover`})}),(0,O.jsx)(bc,{to:`/marketplace/g2g`,label:`G2G`,icon:(0,O.jsx)(`img`,{src:`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAb8AAAG/CAMAAAD/zSlAAAAAYFBMVEX////tHCTtAADuU1btIinsDhL98PDvZmjtKjD1q6z5zc3tPT3sCAn0lJb5yMjzi43sHBzuSUzwcHH74uPvYGLuQETxeHr50tP73d7vWl3uT1Lyh4j3u7z+9/f1pqf2tLU/FradAAAELElEQVR4nO3c0U7bWBRA0RIScFuGJpC200Lb///L0Ui8kuCoInc7a32A5aMt++me++EDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACM4WF3zXG7h3OHesVuxVvszh3qFderac0x0+r63KFecb1aX3HMWr80/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0axu4393F3d+6qH5fV5tLs11Sv2/72wuzn+YHHLffzcV53G9m/0LH7Xd5bm71K9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb82/dr0a9OvTb+2ZfX7/mmB7v89MPGy+v34vEDTlwMTL6vfz7vl7Y+tV08HJl5WvyXu/02ry/n+9HsL/d6Tfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tel3fKCRHe03zX7i5se7FZnntH6bu5Ftj9yffLedbbN7tyLznNJv+/WfsT09H5j41/Pvj7P9/vNuReY5od96c/vr3K/Ni9P63Zz7tXmhX5t+bfq16demX5t+bfq16demX5t+bfq16demX5t+bfq16demX5t+bfq16demX5t+bX+/3/0Jx2PHt6zzu4f6fVst0frdiszz9/t9WX2eFme7oP2Vo/2muU8c3qL2x/QbiH5voV+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm36tenXpl+bfm0X1m89NP0O9ns691XVx2z1O9Tv+/3Ynn9u5o98Qf1Gd3Orn36j0E+/Fv30G4d++rXop9849NOvRT/9xqGffi366TcO/fRr0U+/ceinX4t++o1DP/1a9NNvHPrp16KffuPQT78W/fQbx0n99o83XY/7C+93tZ32t137af4C4LL6XW03ZZe+v/n/PGWnzLuwfpdGvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRr069Nvzb92vRrG7nfdO77VAOmYfvtVrzF7tyhXvGwu+a43cO5QwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwIv/ANhXnGj0sYYfAAAAAElFTkSuQmCC`,alt:``,className:`size-5 object-cover`})})]})]})]}),(0,O.jsxs)(`div`,{className:`mt-auto flex flex-col items-center gap-2`,children:[Tc&&(0,O.jsx)(wc,{}),(0,O.jsx)(Cc,{}),(0,O.jsx)(cc,{})]})]})}function Dc({children:e,offline:t}){let n=Ls(),{pathname:r}=j();(0,E.useEffect)(()=>{ss(r)},[r]),(0,E.useEffect)(()=>us(e=>window.perf?.report(e)),[]);let i=Xi();(0,E.useEffect)(()=>window.relaunch?.onFailed?.(e=>i.error(e.title,e.error)),[i]);let a=r===`/`||r===`/accounts`||r===`/marketplace`||r===`/relaunch`||r===`/configs`||r===`/captcha`||r===`/subscriptions`||r.startsWith(`/devices`);return(0,O.jsxs)(`div`,{className:`shell-root flex h-dvh overflow-hidden ${n===`gtd`||n===`gpo`||n===`bl`?`gtd-theme`:``}`,"data-shell-theme":n===`gpo`||n===`bl`?`gtd`:n??`default`,children:[window.relaunch&&(0,O.jsx)(Ts,{}),(0,O.jsx)(Ec,{}),(0,O.jsxs)(`div`,{className:`flex min-w-0 flex-1 flex-col overflow-hidden`,children:[!a&&(0,O.jsx)(`header`,{className:`shell-surface shell-chrome-font z-40 shrink-0 border-b-2 transition-colors duration-300`,style:{borderBottomColor:`var(--shell-accent)`},children:(0,O.jsxs)(`div`,{className:`shell-header-row flex h-16 items-center gap-1.5 px-4`,children:[n&&(0,O.jsx)(ac,{id:n}),r===`/marketplace/eldorado`&&(0,O.jsx)(uc,{}),r===`/marketplace/zeusx`&&(0,O.jsx)(pc,{}),r===`/marketplace/gameflip`&&(0,O.jsx)(mc,{}),(0,O.jsxs)(`div`,{className:`ml-auto flex items-center gap-3`,children:[n===`gtd`&&!t&&(0,O.jsx)(js,{}),n===`gpo`&&!t&&(0,O.jsx)(Ms,{}),n===`ae`&&!t&&(0,O.jsx)(Ps,{}),n===`mm2`&&!t&&(0,O.jsx)(Fs,{}),n===`ae`&&(0,O.jsx)(Da,{}),n===`mm2`&&(0,O.jsx)(ja,{}),n===`gtd`&&(0,O.jsx)(Va,{}),n===`gpo`&&(0,O.jsx)(Ka,{}),n===`bl`&&(0,O.jsx)(Ya,{}),r===`/marketplace/eldorado`&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(_c,{market:`eldorado`}),(0,O.jsx)(vc,{}),(0,O.jsx)(gc,{market:`eldorado`})]}),r===`/marketplace/zeusx`&&(0,O.jsx)(gc,{market:`zeusx`})]})]})}),(0,O.jsx)(`main`,{className:`app-scrollbar min-h-0 flex-1 overflow-y-auto px-4 py-6`,children:e})]})]})}function Oc(){let{session:e,loading:t}=Ri(),n=zi(),{pathname:r}=j(),i=r===`/marketplace`||r.startsWith(`/marketplace/`);return Tc&&(i||r===`/accounts`||r===`/relaunch`||r===`/configs`||r===`/captcha`||r.startsWith(`/devices`))?(0,O.jsx)(Dc,{children:(0,O.jsx)(E.Suspense,{fallback:(0,O.jsx)(Ki,{count:6}),children:(0,O.jsxs)(lr,{children:[(0,O.jsx)(M,{path:`/accounts`,element:(0,O.jsx)(Vs,{})}),(0,O.jsx)(M,{path:`/relaunch`,element:(0,O.jsx)(Hs,{})}),(0,O.jsx)(M,{path:`/configs`,element:(0,O.jsx)(Us,{})}),(0,O.jsx)(M,{path:`/devices`,element:(0,O.jsx)(Ws,{})}),(0,O.jsx)(M,{path:`/devices/:pc`,element:(0,O.jsx)(Gs,{})}),(0,O.jsx)(M,{path:`/captcha`,element:(0,O.jsx)(Ks,{})}),(0,O.jsx)(M,{path:`/marketplace`,element:(0,O.jsx)(Js,{})}),(0,O.jsx)(M,{path:`/marketplace/eldorado`,element:(0,O.jsx)(Xs,{})}),(0,O.jsx)(M,{path:`/marketplace/zeusx`,element:(0,O.jsx)(Zs,{})}),(0,O.jsx)(M,{path:`/marketplace/:channel`,element:(0,O.jsx)(Ys,{})})]})})}):n===`down`?r===`/`?(0,O.jsx)(E.Suspense,{fallback:null,children:(0,O.jsx)(zs,{})}):(0,O.jsx)(sr,{to:`/`,replace:!0}):t||n===`checking`?(0,O.jsx)(`div`,{className:`mx-auto max-w-7xl p-6`,children:(0,O.jsx)(Ki,{count:6})}):e?(0,O.jsx)(Dc,{children:(0,O.jsx)(E.Suspense,{fallback:(0,O.jsx)(Ki,{count:6}),children:(0,O.jsxs)(lr,{children:[(0,O.jsx)(M,{path:`/`,element:(0,O.jsx)(Bs,{})}),(0,O.jsx)(M,{path:`/configs`,element:(0,O.jsx)(Us,{})}),(0,O.jsx)(M,{path:`/devices`,element:(0,O.jsx)(Ws,{})}),(0,O.jsx)(M,{path:`/devices/:pc`,element:(0,O.jsx)(Gs,{})}),(0,O.jsx)(M,{path:`/subscriptions`,element:(0,O.jsx)(qs,{})}),Tc&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(M,{path:`/accounts`,element:(0,O.jsx)(Vs,{})}),(0,O.jsx)(M,{path:`/relaunch`,element:(0,O.jsx)(Hs,{})}),(0,O.jsx)(M,{path:`/captcha`,element:(0,O.jsx)(Ks,{})}),(0,O.jsx)(M,{path:`/marketplace`,element:(0,O.jsx)(Js,{})}),(0,O.jsx)(M,{path:`/marketplace/eldorado`,element:(0,O.jsx)(Xs,{})}),(0,O.jsx)(M,{path:`/marketplace/zeusx`,element:(0,O.jsx)(Zs,{})}),(0,O.jsx)(M,{path:`/marketplace/:channel`,element:(0,O.jsx)(Ys,{})})]}),(0,O.jsx)(M,{path:`/ae/*`,element:(0,O.jsx)(Qs,{})}),(0,O.jsx)(M,{path:`/mm2/*`,element:(0,O.jsx)($s,{})}),(0,O.jsx)(M,{path:`/gtd/*`,element:(0,O.jsx)(ec,{})}),(0,O.jsx)(M,{path:`/gpo/*`,element:(0,O.jsx)(tc,{})}),(0,O.jsx)(M,{path:`/bl/*`,element:(0,O.jsx)(nc,{})}),(0,O.jsx)(M,{path:`*`,element:(0,O.jsx)(sr,{to:`/`,replace:!0})})]})})}):(0,O.jsx)(E.Suspense,{fallback:null,children:(0,O.jsx)(Rs,{})})}function kc(){let e=Yr;return(0,E.useEffect)(()=>{if(!window.appSync)return;let e=new Set,t=()=>void Ii()?.getToken().then(async t=>{if(t?.ok&&t.data&&!w.authStore.isValid&&!e.has(t.data)){e.add(t.data),w.authStore.save(t.data,null);try{await w.collection(`users`).authRefresh()}catch(e){let t=e?.status;(t===401||t===403)&&w.authStore.clear()}}}),n=()=>{w.authStore.isValid?window.appSync?.setToken(w.authStore.token):t()};return n(),w.authStore.onChange(n)},[]),(0,O.jsxs)(Wi,{children:[(0,O.jsx)(ts,{}),(0,O.jsx)(x,{client:Pi,children:(0,O.jsx)(Yi,{children:(0,O.jsx)(e,{children:(0,O.jsx)(Oc,{})})})})]})}window.kirayuFruitPhoto=async e=>{let[{resolveWikiIcon:t},{fetchAsBase64Photo:n}]=await Promise.all([I(()=>import(`./useWikiIcon-BxTq7Rlr.js`).then(e=>e.o),__vite__mapDeps([33,1,4]),import.meta.url),I(()=>import(`./photo-B54pdDrs.js`).then(e=>e.n),__vite__mapDeps([42,1]),import.meta.url)]),r=await t(e);if(!r)throw Error(`no wiki picture for ${e}`);return n(r,e)},I(async()=>{let{listen:e}=await Promise.resolve().then(()=>ke);return{listen:e}},[],import.meta.url).then(({listen:e})=>e(`photo:request`,async({payload:e})=>{let{invoke:t}=await I(async()=>{let{invoke:e}=await Promise.resolve().then(()=>Ee);return{invoke:e}},void 0,import.meta.url),n=window.kirayuFruitPhoto,r=await n(e.name).then(e=>({photo:e}),e=>({error:String(e instanceof Error?e.message:e)}));await t(`bridge_call`,{channel:`photo:reply`,args:{id:e.id,...r}})})),(0,Te.createRoot)(document.getElementById(`root`)).render((0,O.jsx)(E.StrictMode,{children:(0,O.jsx)(kc,{})}));export{ca as $,wo as A,mo as B,Fo as C,Do as D,ho as E,Co as F,to as G,no as H,xo as I,pa as J,eo as K,R as L,ko as M,Oo as N,_o as O,yo as P,va as Q,vo as R,Ao as S,Io as T,io as U,so as V,ro as W,ga as X,ma as Y,ha as Z,Zo as _,zn as _t,Ss as a,I as at,Bo as b,Oe as bt,bs as c,Ui as ct,$o as d,Mi as dt,ua as et,Go as f,Xr as ft,Yo as g,Ln as gt,qo as h,j as ht,ps as i,sa as it,To as j,go as k,ns as l,F as lt,Qo as m,lr as mt,As as n,la as nt,ws as o,Xi as ot,Wo as p,M as pt,_a as q,ks as r,fa as rt,ys as s,Ki as st,Dc as t,da as tt,es as u,Fi as ut,Xo as v,ni as vt,Mo as w,Vo as x,Se as xt,Ko as y,lt as yt,L as z};