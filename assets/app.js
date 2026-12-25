var Pm=Object.defineProperty;var _m=(t,e,i)=>{for(var n in e)Pm(t,n,{get:e[n],set:i[n],enumerable:!0,configurable:!0})};var si={};_m(si,{unstable_now:()=>_t,unstable_IdlePriority:()=>ea,unstable_ImmediatePriority:()=>ia,unstable_LowPriority:()=>na,unstable_NormalPriority:()=>oi,unstable_Profiling:()=>js,unstable_UserBlockingPriority:()=>la,unstable_cancelCallback:()=>aa,unstable_forceFrameRate:()=>ks,unstable_getCurrentPriorityLevel:()=>ca,unstable_next:()=>Gs,unstable_requestPaint:()=>ra,unstable_runWithPriority:()=>Xs,unstable_scheduleCallback:()=>di,unstable_shouldYield:()=>ua,unstable_wrapCallback:()=>Zs},{unstable_now:(cg)=>_t=cg,unstable_IdlePriority:(cg)=>ea=cg,unstable_ImmediatePriority:(cg)=>ia=cg,unstable_LowPriority:(cg)=>na=cg,unstable_NormalPriority:(cg)=>oi=cg,unstable_Profiling:(cg)=>js=cg,unstable_UserBlockingPriority:(cg)=>la=cg,unstable_cancelCallback:(cg)=>aa=cg,unstable_forceFrameRate:(cg)=>ks=cg,unstable_getCurrentPriorityLevel:(cg)=>ca=cg,unstable_next:(cg)=>Gs=cg,unstable_requestPaint:(cg)=>ra=cg,unstable_runWithPriority:(cg)=>Xs=cg,unstable_scheduleCallback:(cg)=>di=cg,unstable_shouldYield:(cg)=>ua=cg,unstable_wrapCallback:(cg)=>Zs=cg});var $m=Symbol.for("react.strict_mode");var Ts={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},tp=Object.assign,Us={};function qn(t,e,i){this.props=t,this.context=e,this.refs=Us,this.updater=i||Ts}qn.prototype.isReactComponent={};qn.prototype.setState=function(t,e){if(typeof t!=="object"&&typeof t!=="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};qn.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Bs(){}Bs.prototype=qn.prototype;function Hs(t,e,i){this.props=t,this.context=e,this.refs=Us,this.updater=i||Ts}var Mc=Hs.prototype=new Bs;Mc.constructor=Hs;tp(Mc,qn.prototype);Mc.isPureReactComponent=!0;var ki={H:null,A:null,T:null,S:null};var Rc=$m;var Wl=ki;var Qn=function(t,e){return ki.H.useCallback(t,e)};var ui=function(t,e){return ki.H.useEffect(t,e)};var qc=function(t,e){return ki.H.useMemo(t,e)};var Dt=function(t){return ki.H.useRef(t)},I=function(t){return ki.H.useState(t)};var Qc="19.2.5";function P0(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(P0)}catch(t){console.error(t)}}function Vc(t,e){var i=t.length;t.push(e);t:for(;0<i;){var n=i-1>>>1,l=t[n];if(0<Il(l,e))t[n]=e,t[i]=l,i=n;else break t}}function ne(t){return t.length===0?null:t[0]}function ta(t){if(t.length===0)return null;var e=t[0],i=t.pop();if(i!==e){t[0]=i;t:for(var n=0,l=t.length,a=l>>>1;n<a;){var c=2*(n+1)-1,r=t[c],s=c+1,p=t[s];if(0>Il(r,i))s<l&&0>Il(p,r)?(t[n]=p,t[s]=i,n=s):(t[n]=r,t[c]=i,n=c);else if(s<l&&0>Il(p,i))t[n]=p,t[s]=i,n=s;else break t}}return e}function Il(t,e){var i=t.sortIndex-e.sortIndex;return i!==0?i:t.id-e.id}var _t=void 0;if(typeof performance==="object"&&typeof performance.now==="function")jc=performance,_t=function(){return jc.now()};else Pl=Date,kc=Pl.now(),_t=function(){return Pl.now()-kc};var jc,Pl,kc,oe=[],Re=[],ep=1,jt=null,vt=3,Gc=!1,Ln=!1,Vn=!1,Zc=!1,Rs=typeof setTimeout==="function"?setTimeout:null,qs=typeof clearTimeout==="function"?clearTimeout:null,Ms=typeof setImmediate<"u"?setImmediate:null;function _l(t){for(var e=ne(Re);e!==null;){if(e.callback===null)ta(Re);else if(e.startTime<=t)ta(Re),e.sortIndex=e.expirationTime,Vc(oe,e);else break;e=ne(Re)}}function Yc(t){if(Vn=!1,_l(t),!Ln)if(ne(oe)!==null)Ln=!0,Xi||(Xi=!0,Gi());else{var e=ne(Re);e!==null&&Jc(Yc,e.startTime-t)}}var Xi=!1,jn=-1,Qs=5,Ls=-1;function Vs(){return Zc?!0:si.unstable_now()-Ls<Qs?!1:!0}function Lc(){if(Zc=!1,Xi){var t=si.unstable_now();Ls=t;var e=!0;try{t:{Ln=!1,Vn&&(Vn=!1,qs(jn),jn=-1),Gc=!0;var i=vt;try{e:{_l(t);for(jt=ne(oe);jt!==null&&!(jt.expirationTime>t&&Vs());){var n=jt.callback;if(typeof n==="function"){jt.callback=null,vt=jt.priorityLevel;var l=n(jt.expirationTime<=t);if(t=si.unstable_now(),typeof l==="function"){jt.callback=l,_l(t),e=!0;break e}jt===ne(oe)&&ta(oe),_l(t)}else ta(oe);jt=ne(oe)}if(jt!==null)e=!0;else{var a=ne(Re);a!==null&&Jc(Yc,a.startTime-t),e=!1}}break t}finally{jt=null,vt=i,Gc=!1}e=void 0}}finally{e?Gi():Xi=!1}}}var Gi;if(typeof Ms==="function")Gi=function(){Ms(Lc)};else if(typeof MessageChannel<"u")$l=new MessageChannel,Xc=$l.port2,$l.port1.onmessage=Lc,Gi=function(){Xc.postMessage(null)};else Gi=function(){Rs(Lc,0)};var $l,Xc;function Jc(t,e){jn=Rs(function(){t(si.unstable_now())},e)}var ea=5,ia=1,na=4,oi=3,js=null,la=2,aa=function(t){t.callback=null},ks=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Qs=0<t?Math.floor(1000/t):5},ca=function(){return vt},Gs=function(t){switch(vt){case 1:case 2:case 3:var e=3;break;default:e=vt}var i=vt;vt=e;try{return t()}finally{vt=i}},ra=function(){Zc=!0},Xs=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var i=vt;vt=t;try{return e()}finally{vt=i}},di=function(t,e,i){var n=si.unstable_now();switch(typeof i==="object"&&i!==null?(i=i.delay,i=typeof i==="number"&&0<i?n+i:n):i=n,t){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5000}return l=i+l,t={id:ep++,callback:e,priorityLevel:t,startTime:i,expirationTime:l,sortIndex:-1},i>n?(t.sortIndex=i,Vc(Re,t),ne(oe)===null&&t===ne(Re)&&(Vn?(qs(jn),jn=-1):Vn=!0,Jc(Yc,i-n))):(t.sortIndex=l,Vc(oe,t),Ln||Gc||(Ln=!0,Xi||(Xi=!0,Gi()))),t},ua=Vs,Zs=function(t){var e=vt;return function(){var i=vt;vt=e;try{return t.apply(this,arguments)}finally{vt=i}}};function Ys(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ys)}catch(t){console.error(t)}}function ip(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function qe(){}var np={d:{f:qe,r:function(){throw Error(ip(522))},D:qe,C:qe,L:qe,m:qe,X:qe,S:qe,M:qe},p:0,findDOMNode:null};var Kc=np;Ys();function y(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ap(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Tl(t){var e=t,i=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(i=e.return),t=e.return;while(t)}return e.tag===3?i:null}function vd(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function gd(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Js(t){if(Tl(t)!==t)throw Error(y(188))}function cp(t){var e=t.alternate;if(!e){if(e=Tl(t),e===null)throw Error(y(188));return e!==t?null:t}for(var i=t,n=e;;){var l=i.return;if(l===null)break;var a=l.alternate;if(a===null){if(n=l.return,n!==null){i=n;continue}break}if(l.child===a.child){for(a=l.child;a;){if(a===i)return Js(l),t;if(a===n)return Js(l),e;a=a.sibling}throw Error(y(188))}if(i.return!==n.return)i=l,n=a;else{for(var c=!1,r=l.child;r;){if(r===i){c=!0,i=l,n=a;break}if(r===n){c=!0,n=l,i=a;break}r=r.sibling}if(!c){for(r=a.child;r;){if(r===i){c=!0,i=a,n=l;break}if(r===n){c=!0,n=a,i=l;break}r=r.sibling}if(!c)throw Error(y(189))}}if(i.alternate!==n)throw Error(y(190))}if(i.tag!==3)throw Error(y(188));return i.stateNode.current===i?t:e}function bd(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=bd(t),e!==null)return e;t=t.sibling}return null}var K=Object.assign,rp=Symbol.for("react.element"),sa=Symbol.for("react.transitional.element"),Kn=Symbol.for("react.portal"),Wi=Symbol.for("react.fragment"),xd=Symbol.for("react.strict_mode"),Er=Symbol.for("react.profiler"),yd=Symbol.for("react.consumer"),be=Symbol.for("react.context"),wu=Symbol.for("react.forward_ref"),Cr=Symbol.for("react.suspense"),Dr=Symbol.for("react.suspense_list"),zu=Symbol.for("react.memo"),Qe=Symbol.for("react.lazy"),Tr=Symbol.for("react.activity"),up=Symbol.for("react.memo_cache_sentinel"),Ks=Symbol.iterator;function kn(t){if(t===null||typeof t!=="object")return null;return t=Ks&&t[Ks]||t["@@iterator"],typeof t==="function"?t:null}var sp=Symbol.for("react.client.reference");function Ur(t){if(t==null)return null;if(typeof t==="function")return t.$$typeof===sp?null:t.displayName||t.name||null;if(typeof t==="string")return t;switch(t){case Wi:return"Fragment";case Er:return"Profiler";case xd:return"StrictMode";case Cr:return"Suspense";case Dr:return"SuspenseList";case Tr:return"Activity"}if(typeof t==="object")switch(t.$$typeof){case Kn:return"Portal";case be:return t.displayName||"Context";case yd:return(t._context.displayName||"Context")+".Consumer";case wu:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case zu:return e=t.displayName||null,e!==null?e:Ur(t.type)||"Memo";case Qe:e=t._payload,t=t._init;try{return Ur(t(e))}catch(i){}}return null}var Fn=Array.isArray,E=Wl,L=Kc,bi={pending:!1,data:null,method:null,action:null},Br=[],Ii=-1;function ue(t){return{current:t}}function ot(t){0>Ii||(t.current=Br[Ii],Br[Ii]=null,Ii--)}function Z(t,e){Ii++,Br[Ii]=t.current,t.current=e}var re=ue(null),hl=ue(null),Fe=ue(null),Va=ue(null);function ja(t,e){switch(Z(Fe,e),Z(hl,t),Z(re,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)?(t=t.namespaceURI)?$o(t):0:0;break;default:if(t=e.tagName,e=e.namespaceURI)e=$o(e),t=j0(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ot(re),Z(re,t)}function hn(){ot(re),ot(hl),ot(Fe)}function Hr(t){t.memoizedState!==null&&Z(Va,t);var e=re.current,i=j0(e,t.type);e!==i&&(Z(hl,t),Z(re,i))}function ka(t){hl.current===t&&(ot(re),ot(hl)),Va.current===t&&(ot(Va),El._currentValue=bi)}var Fc,Fs;function mi(t){if(Fc===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);Fc=e&&e[1]||"",Fs=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Fc+t+Fs}var Wc=!1;function Ic(t,e){if(!t||Wc)return"";Wc=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(b){var m=b}Reflect.construct(t,[],g)}else{try{g.call()}catch(b){m=b}t.call(g.prototype)}}else{try{throw Error()}catch(b){m=b}(g=t())&&typeof g.catch==="function"&&g.catch(function(){})}}catch(b){if(b&&m&&typeof b.stack==="string")return[b.stack,m.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=n.DetermineComponentFrameRoot(),c=a[0],r=a[1];if(c&&r){var s=c.split(`
`),p=r.split(`
`);for(l=n=0;n<s.length&&!s[n].includes("DetermineComponentFrameRoot");)n++;for(;l<p.length&&!p[l].includes("DetermineComponentFrameRoot");)l++;if(n===s.length||l===p.length)for(n=s.length-1,l=p.length-1;1<=n&&0<=l&&s[n]!==p[l];)l--;for(;1<=n&&0<=l;n--,l--)if(s[n]!==p[l]){if(n!==1||l!==1)do if(n--,l--,0>l||s[n]!==p[l]){var v=`
`+s[n].replace(" at new "," at ");return t.displayName&&v.includes("<anonymous>")&&(v=v.replace("<anonymous>",t.displayName)),v}while(1<=n&&0<=l);break}}}finally{Wc=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?mi(i):""}function op(t,e){switch(t.tag){case 26:case 27:case 5:return mi(t.type);case 16:return mi("Lazy");case 13:return t.child!==e&&e!==null?mi("Suspense Fallback"):mi("Suspense");case 19:return mi("SuspenseList");case 0:case 15:return Ic(t.type,!1);case 11:return Ic(t.type.render,!1);case 1:return Ic(t.type,!0);case 31:return mi("Activity");default:return""}}function Ws(t){try{var e="",i=null;do e+=op(t,i),i=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Or=Object.prototype.hasOwnProperty,Nu=di,Pc=aa,dp=ua,fp=ra,Ot=_t,mp=ca,Ad=ia,Sd=la,Ga=oi,pp=na,wd=ea,hp=void 0,vp=void 0,Ul=null,Mt=null;function Xe(t){if(typeof hp==="function"&&vp(t),Mt&&typeof Mt.setStrictMode==="function")try{Mt.setStrictMode(Ul,t)}catch(e){}}var Rt=Math.clz32?Math.clz32:xp,{log:gp,LN2:bp}=Math;function xp(t){return t>>>=0,t===0?32:31-(gp(t)/bp|0)|0}var oa=256,da=262144,fa=4194304;function pi(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function pc(t,e,i){var n=t.pendingLanes;if(n===0)return 0;var l=0,a=t.suspendedLanes,c=t.pingedLanes;t=t.warmLanes;var r=n&134217727;return r!==0?(n=r&~a,n!==0?l=pi(n):(c&=r,c!==0?l=pi(c):i||(i=r&~t,i!==0&&(l=pi(i))))):(r=n&~a,r!==0?l=pi(r):c!==0?l=pi(c):i||(i=n&~t,i!==0&&(l=pi(i)))),l===0?0:e!==0&&e!==l&&(e&a)===0&&(a=l&-l,i=e&-e,a>=i||a===32&&(i&4194048)!==0)?e:l}function Bl(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function yp(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zd(){var t=fa;return fa<<=1,(fa&62914560)===0&&(fa=4194304),t}function _c(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function hc(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Ap(t,e,i,n,l,a){var c=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var{entanglements:r,expirationTimes:s,hiddenUpdates:p}=t;for(i=c&~i;0<i;){var v=31-Rt(i),g=1<<v;r[v]=0,s[v]=-1;var m=p[v];if(m!==null)for(p[v]=null,v=0;v<m.length;v++){var b=m[v];b!==null&&(b.lane&=-536870913)}i&=~g}n!==0&&Nd(t,n,0),a!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=a&~(c&~e))}function Nd(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-Rt(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|i&261930}function Ed(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var n=31-Rt(i),l=1<<n;l&e|t[n]&e&&(t[n]|=e),i&=~l}}function Cd(t,e){var i=e&-e;return i=(i&42)!==0?1:Dd(i),(i&(t.suspendedLanes|e))!==0?0:i}function Dd(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Eu(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Td(){var t=L.p;if(t!==0)return t;return t=window.event,t===void 0?32:W0(t.type)}function Is(t,e){var i=L.p;try{return L.p=t,e()}finally{L.p=i}}var ai=Math.random().toString(36).slice(2),ft="__reactFiber$"+ai,Et="__reactProps$"+ai,Hl="__reactContainer$"+ai,Mr="__reactEvents$"+ai,Sp="__reactListeners$"+ai,wp="__reactHandles$"+ai,Ps="__reactResources$"+ai,Ol="__reactMarker$"+ai;function Cu(t){delete t[ft],delete t[Et],delete t[Mr],delete t[Sp],delete t[wp]}function Pi(t){var e=t[ft];if(e)return e;for(var i=t.parentNode;i;){if(e=i[Hl]||i[ft]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=ld(t);t!==null;){if(i=t[ft])return i;t=ld(t)}return e}t=i,i=t.parentNode}return null}function En(t){if(t=t[ft]||t[Hl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Wn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(y(33))}function un(t){var e=t[Ps];return e||(e=t[Ps]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function st(t){t[Ol]=!0}var Ud=new Set,Bd={};function Ui(t,e){vn(t,e),vn(t+"Capture",e)}function vn(t,e){Bd[t]=e;for(t=0;t<e.length;t++)Ud.add(e[t])}var zp=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),_s={},$s={};function Np(t){if(Or.call($s,t))return!0;if(Or.call(_s,t))return!1;if(zp.test(t))return $s[t]=!0;return _s[t]=!0,!1}function wa(t,e,i){if(Np(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+i)}}function ma(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+i)}}function de(t,e,i,n){if(n===null)t.removeAttribute(i);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,""+n)}}function Gt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Hd(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Ep(t,e,i){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get==="function"&&typeof n.set==="function"){var{get:l,set:a}=n;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(c){i=""+c,a.call(this,c)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(c){i=""+c},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Rr(t){if(!t._valueTracker){var e=Hd(t)?"checked":"value";t._valueTracker=Ep(t,e,""+t[e])}}function Od(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),n="";return t&&(n=Hd(t)?t.checked?"true":"false":t.value),t=n,t!==i?(e.setValue(t),!0):!1}function Xa(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch(e){return t.body}}var Cp=/[\n"\\]/g;function Yt(t){return t.replace(Cp,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function qr(t,e,i,n,l,a,c,r){if(t.name="",c!=null&&typeof c!=="function"&&typeof c!=="symbol"&&typeof c!=="boolean"?t.type=c:t.removeAttribute("type"),e!=null)if(c==="number"){if(e===0&&t.value===""||t.value!=e)t.value=""+Gt(e)}else t.value!==""+Gt(e)&&(t.value=""+Gt(e));else c!=="submit"&&c!=="reset"||t.removeAttribute("value");e!=null?Qr(t,c,Gt(e)):i!=null?Qr(t,c,Gt(i)):n!=null&&t.removeAttribute("value"),l==null&&a!=null&&(t.defaultChecked=!!a),l!=null&&(t.checked=l&&typeof l!=="function"&&typeof l!=="symbol"),r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"?t.name=""+Gt(r):t.removeAttribute("name")}function Md(t,e,i,n,l,a,c,r){if(a!=null&&typeof a!=="function"&&typeof a!=="symbol"&&typeof a!=="boolean"&&(t.type=a),e!=null||i!=null){if(!(a!=="submit"&&a!=="reset"||e!==void 0&&e!==null)){Rr(t);return}i=i!=null?""+Gt(i):"",e=e!=null?""+Gt(e):i,r||e===t.value||(t.value=e),t.defaultValue=e}n=n!=null?n:l,n=typeof n!=="function"&&typeof n!=="symbol"&&!!n,t.checked=r?t.checked:!!n,t.defaultChecked=!!n,c!=null&&typeof c!=="function"&&typeof c!=="symbol"&&typeof c!=="boolean"&&(t.name=c),Rr(t)}function Qr(t,e,i){e==="number"&&Xa(t.ownerDocument)===t||t.defaultValue===""+i||(t.defaultValue=""+i)}function sn(t,e,i,n){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&n&&(t[i].defaultSelected=!0)}else{i=""+Gt(i),e=null;for(l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,n&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Rd(t,e,i){if(e!=null&&(e=""+Gt(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+Gt(i):""}function qd(t,e,i,n){if(e==null){if(n!=null){if(i!=null)throw Error(y(92));if(Fn(n)){if(1<n.length)throw Error(y(93));n=n[0]}i=n}i==null&&(i=""),e=i}i=Gt(e),t.defaultValue=i,n=t.textContent,n===i&&n!==""&&n!==null&&(t.value=n),Rr(t)}function gn(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var Dp=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function to(t,e,i){var n=e.indexOf("--")===0;i==null||typeof i==="boolean"||i===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,i):typeof i!=="number"||i===0||Dp.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Qd(t,e,i){if(e!=null&&typeof e!=="object")throw Error(y(62));if(t=t.style,i!=null){for(var n in i)!i.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="");for(var l in e)n=e[l],e.hasOwnProperty(l)&&i[l]!==n&&to(t,l,n)}else for(var a in e)e.hasOwnProperty(a)&&to(t,a,e[a])}function Du(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Tp=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Up=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function za(t){return Up.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function xe(){}var Lr=null;function Tu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var _i=null,on=null;function eo(t){var e=En(t);if(e&&(t=e.stateNode)){var i=t[Et]||null;t:switch(t=e.stateNode,e.type){case"input":if(qr(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;i=i.querySelectorAll('input[name="'+Yt(""+e)+'"][type="radio"]');for(e=0;e<i.length;e++){var n=i[e];if(n!==t&&n.form===t.form){var l=n[Et]||null;if(!l)throw Error(y(90));qr(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)n=i[e],n.form===t.form&&Od(n)}break t;case"textarea":Rd(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&sn(t,!!i.multiple,e,!1)}}}var $c=!1;function Ld(t,e,i){if($c)return t(e,i);$c=!0;try{var n=t(e);return n}finally{if($c=!1,_i!==null||on!==null){if(Cc(),_i&&(e=_i,t=on,on=_i=null,eo(e),t))for(e=0;e<t.length;e++)eo(t[e])}}}function vl(t,e){var i=t.stateNode;if(i===null)return null;var n=i[Et]||null;if(n===null)return null;i=n[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break t;default:t=!1}if(t)return null;if(i&&typeof i!=="function")throw Error(y(231,e,typeof i));return i}var ze=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vr=!1;if(ze)try{hi={},Object.defineProperty(hi,"passive",{get:function(){Vr=!0}}),window.addEventListener("test",hi,hi),window.removeEventListener("test",hi,hi)}catch(t){Vr=!1}var hi,Ze=null,Uu=null,Na=null;function Vd(){if(Na)return Na;var t,e=Uu,i=e.length,n,l="value"in Ze?Ze.value:Ze.textContent,a=l.length;for(t=0;t<i&&e[t]===l[t];t++);var c=i-t;for(n=1;n<=c&&e[i-n]===l[a-n];n++);return Na=l.slice(t,1<n?1-n:void 0)}function Ea(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function pa(){return!0}function io(){return!1}function Ct(t){function e(i,n,l,a,c){this._reactName=i,this._targetInst=l,this.type=n,this.nativeEvent=a,this.target=c,this.currentTarget=null;for(var r in t)t.hasOwnProperty(r)&&(i=t[r],this[r]=i?i(a):a[r]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?pa:io,this.isPropagationStopped=io,this}return K(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!=="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=pa)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!=="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=pa)},persist:function(){},isPersistent:pa}),e}var Bi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vc=Ct(Bi),Ml=K({},Bi,{view:0,detail:0}),Bp=Ct(Ml),tr,er,Gn,gc=K({},Ml,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){if("movementX"in t)return t.movementX;return t!==Gn&&(Gn&&t.type==="mousemove"?(tr=t.screenX-Gn.screenX,er=t.screenY-Gn.screenY):er=tr=0,Gn=t),tr},movementY:function(t){return"movementY"in t?t.movementY:er}}),no=Ct(gc),Hp=K({},gc,{dataTransfer:0}),Op=Ct(Hp),Mp=K({},Ml,{relatedTarget:0}),ir=Ct(Mp),Rp=K({},Bi,{animationName:0,elapsedTime:0,pseudoElement:0}),qp=Ct(Rp),Qp=K({},Bi,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Lp=Ct(Qp),Vp=K({},Bi,{data:0}),lo=Ct(Vp),jp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xp(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Gp[t])?!!e[t]:!1}function Bu(){return Xp}var Zp=K({},Ml,{key:function(t){if(t.key){var e=jp[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ea(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?kp[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bu,charCode:function(t){return t.type==="keypress"?Ea(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ea(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Yp=Ct(Zp),Jp=K({},gc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ao=Ct(Jp),Kp=K({},Ml,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bu}),Fp=Ct(Kp),Wp=K({},Bi,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ip=Ct(Wp),Pp=K({},gc,{deltaX:function(t){return"deltaX"in t?t.deltaX:("wheelDeltaX"in t)?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:("wheelDeltaY"in t)?-t.wheelDeltaY:("wheelDelta"in t)?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),_p=Ct(Pp),$p=K({},Bi,{newState:0,oldState:0}),th=Ct($p),eh=[9,13,27,32],Hu=ze&&"CompositionEvent"in window,il=null;ze&&"documentMode"in document&&(il=document.documentMode);var ih=ze&&"TextEvent"in window&&!il,jd=ze&&(!Hu||il&&8<il&&11>=il),co=String.fromCharCode(32),ro=!1;function kd(t,e){switch(t){case"keyup":return eh.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gd(t){return t=t.detail,typeof t==="object"&&"data"in t?t.data:null}var $i=!1;function nh(t,e){switch(t){case"compositionend":return Gd(e);case"keypress":if(e.which!==32)return null;return ro=!0,co;case"textInput":return t=e.data,t===co&&ro?null:t;default:return null}}function lh(t,e){if($i)return t==="compositionend"||!Hu&&kd(t,e)?(t=Vd(),Na=Uu=Ze=null,$i=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return jd&&e.locale!=="ko"?null:e.data;default:return null}}var ah={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function uo(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ah[t.type]:e==="textarea"?!0:!1}function Xd(t,e,i,n){_i?on?on.push(n):on=[n]:_i=n,e=rc(e,"onChange"),0<e.length&&(i=new vc("onChange","change",null,i,n),t.push({event:i,listeners:e}))}var nl=null,gl=null;function ch(t){q0(t,0)}function bc(t){var e=Wn(t);if(Od(e))return t}function so(t,e){if(t==="change")return e}var Zd=!1;if(ze){if(ze){if(Pn="oninput"in document,!Pn)Ca=document.createElement("div"),Ca.setAttribute("oninput","return;"),Pn=typeof Ca.oninput==="function";In=Pn}else In=!1;Zd=In&&(!document.documentMode||9<document.documentMode)}var In,Pn,Ca;function oo(){nl&&(nl.detachEvent("onpropertychange",Yd),gl=nl=null)}function Yd(t){if(t.propertyName==="value"&&bc(gl)){var e=[];Xd(e,gl,t,Tu(t)),Ld(ch,e)}}function rh(t,e,i){t==="focusin"?(oo(),nl=e,gl=i,nl.attachEvent("onpropertychange",Yd)):t==="focusout"&&oo()}function uh(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return bc(gl)}function sh(t,e){if(t==="click")return bc(e)}function oh(t,e){if(t==="input"||t==="change")return bc(e)}function dh(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var qt=typeof Object.is==="function"?Object.is:dh;function bl(t,e){if(qt(t,e))return!0;if(typeof t!=="object"||t===null||typeof e!=="object"||e===null)return!1;var i=Object.keys(t),n=Object.keys(e);if(i.length!==n.length)return!1;for(n=0;n<i.length;n++){var l=i[n];if(!Or.call(e,l)||!qt(t[l],e[l]))return!1}return!0}function fo(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function mo(t,e){var i=fo(t);t=0;for(var n;i;){if(i.nodeType===3){if(n=t+i.textContent.length,t<=e&&n>=e)return{node:i,offset:e-t};t=n}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=fo(i)}}function Jd(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Jd(t,e.parentNode):("contains"in t)?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Kd(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Xa(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href==="string"}catch(n){i=!1}if(i)t=e.contentWindow;else break;e=Xa(t.document)}return e}function Ou(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var fh=ze&&"documentMode"in document&&11>=document.documentMode,tn=null,jr=null,ll=null,kr=!1;function po(t,e,i){var n=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;kr||tn==null||tn!==Xa(n)||(n=tn,("selectionStart"in n)&&Ou(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),ll&&bl(ll,n)||(ll=n,n=rc(jr,"onSelect"),0<n.length&&(e=new vc("onSelect","select",null,e,i),t.push({event:e,listeners:n}),e.target=tn)))}function fi(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var en={animationend:fi("Animation","AnimationEnd"),animationiteration:fi("Animation","AnimationIteration"),animationstart:fi("Animation","AnimationStart"),transitionrun:fi("Transition","TransitionRun"),transitionstart:fi("Transition","TransitionStart"),transitioncancel:fi("Transition","TransitionCancel"),transitionend:fi("Transition","TransitionEnd")},nr={},Fd={};ze&&(Fd=document.createElement("div").style,("AnimationEvent"in window)||(delete en.animationend.animation,delete en.animationiteration.animation,delete en.animationstart.animation),("TransitionEvent"in window)||delete en.transitionend.transition);function Hi(t){if(nr[t])return nr[t];if(!en[t])return t;var e=en[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in Fd)return nr[t]=e[i];return t}var Wd=Hi("animationend"),Id=Hi("animationiteration"),Pd=Hi("animationstart"),mh=Hi("transitionrun"),ph=Hi("transitionstart"),hh=Hi("transitioncancel"),_d=Hi("transitionend"),$d=new Map,Gr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Gr.push("scrollEnd");function ee(t,e){$d.set(t,e),Ui(e,[t])}var Za=typeof reportError==="function"?reportError:function(t){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t==="object"&&t!==null&&typeof t.message==="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",t);return}console.error(t)},kt=[],nn=0,Mu=0;function xc(){for(var t=nn,e=Mu=nn=0;e<t;){var i=kt[e];kt[e++]=null;var n=kt[e];kt[e++]=null;var l=kt[e];kt[e++]=null;var a=kt[e];if(kt[e++]=null,n!==null&&l!==null){var c=n.pending;c===null?l.next=l:(l.next=c.next,c.next=l),n.pending=l}a!==0&&tf(i,l,a)}}function yc(t,e,i,n){kt[nn++]=t,kt[nn++]=e,kt[nn++]=i,kt[nn++]=n,Mu|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function Ru(t,e,i,n){return yc(t,e,i,n),Ya(t)}function Oi(t,e){return yc(t,null,null,e),Ya(t)}function tf(t,e,i){t.lanes|=i;var n=t.alternate;n!==null&&(n.lanes|=i);for(var l=!1,a=t.return;a!==null;)a.childLanes|=i,n=a.alternate,n!==null&&(n.childLanes|=i),a.tag===22&&(t=a.stateNode,t===null||t._visibility&1||(l=!0)),t=a,a=a.return;return t.tag===3?(a=t.stateNode,l&&e!==null&&(l=31-Rt(i),t=a.hiddenUpdates,n=t[l],n===null?t[l]=[e]:n.push(e),e.lane=i|536870912),a):null}function Ya(t){if(50<ml)throw ml=0,su=null,Error(y(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ln={};function vh(t,e,i,n){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bt(t,e,i,n){return new vh(t,e,i,n)}function qu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ae(t,e){var i=t.alternate;return i===null?(i=Bt(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&65011712,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function ef(t,e){t.flags&=65011714;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Da(t,e,i,n,l,a){var c=0;if(n=t,typeof t==="function")qu(t)&&(c=1);else if(typeof t==="string")c=Sv(t,i,re.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case Tr:return t=Bt(31,i,e,l),t.elementType=Tr,t.lanes=a,t;case Wi:return xi(i.children,l,a,e);case xd:c=8,l|=24;break;case Er:return t=Bt(12,i,e,l|2),t.elementType=Er,t.lanes=a,t;case Cr:return t=Bt(13,i,e,l),t.elementType=Cr,t.lanes=a,t;case Dr:return t=Bt(19,i,e,l),t.elementType=Dr,t.lanes=a,t;default:if(typeof t==="object"&&t!==null)switch(t.$$typeof){case be:c=10;break t;case yd:c=9;break t;case wu:c=11;break t;case zu:c=14;break t;case Qe:c=16,n=null;break t}c=29,i=Error(y(130,t===null?"null":typeof t,"")),n=null}return e=Bt(c,i,e,l),e.elementType=t,e.type=n,e.lanes=a,e}function xi(t,e,i,n){return t=Bt(7,t,n,e),t.lanes=i,t}function lr(t,e,i){return t=Bt(6,t,null,e),t.lanes=i,t}function nf(t){var e=Bt(18,null,null,0);return e.stateNode=t,e}function ar(t,e,i){return e=Bt(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var ho=new WeakMap;function Jt(t,e){if(typeof t==="object"&&t!==null){var i=ho.get(t);if(i!==void 0)return i;return e={value:t,source:e,stack:Ws(e)},ho.set(t,e),e}return{value:t,source:e,stack:Ws(e)}}var an=[],cn=0,Ja=null,xl=0,Xt=[],Zt=0,ei=null,le=1,ae="";function ve(t,e){an[cn++]=xl,an[cn++]=Ja,Ja=t,xl=e}function lf(t,e,i){Xt[Zt++]=le,Xt[Zt++]=ae,Xt[Zt++]=ei,ei=t;var n=le;t=ae;var l=32-Rt(n)-1;n&=~(1<<l),i+=1;var a=32-Rt(e)+l;if(30<a){var c=l-l%5;a=(n&(1<<c)-1).toString(32),n>>=c,l-=c,le=1<<32-Rt(e)+l|i<<l|n,ae=a+t}else le=1<<a|i<<l|n,ae=t}function Qu(t){t.return!==null&&(ve(t,1),lf(t,1,0))}function Lu(t){for(;t===Ja;)Ja=an[--cn],an[cn]=null,xl=an[--cn],an[cn]=null;for(;t===ei;)ei=Xt[--Zt],Xt[Zt]=null,ae=Xt[--Zt],Xt[Zt]=null,le=Xt[--Zt],Xt[Zt]=null}function af(t,e){Xt[Zt++]=le,Xt[Zt++]=ae,Xt[Zt++]=ei,le=e.id,ae=e.overflow,ei=t}var mt=null,J=null,R=!1,We=null,Kt=!1,Xr=Error(y(519));function ii(t){var e=Error(y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw yl(Jt(e,t)),Xr}function vo(t){var{stateNode:e,type:i,memoizedProps:n}=t;switch(e[ft]=t,e[Et]=n,i){case"dialog":B("cancel",e),B("close",e);break;case"iframe":case"object":case"embed":B("load",e);break;case"video":case"audio":for(i=0;i<zl.length;i++)B(zl[i],e);break;case"source":B("error",e);break;case"img":case"image":case"link":B("error",e),B("load",e);break;case"details":B("toggle",e);break;case"input":B("invalid",e),Md(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":B("invalid",e);break;case"textarea":B("invalid",e),qd(e,n.value,n.defaultValue,n.children)}i=n.children,typeof i!=="string"&&typeof i!=="number"&&typeof i!=="bigint"||e.textContent===""+i||n.suppressHydrationWarning===!0||V0(e.textContent,i)?(n.popover!=null&&(B("beforetoggle",e),B("toggle",e)),n.onScroll!=null&&B("scroll",e),n.onScrollEnd!=null&&B("scrollend",e),n.onClick!=null&&(e.onclick=xe),e=!0):e=!1,e||ii(t,!0)}function go(t){for(mt=t.return;mt;)switch(mt.tag){case 5:case 31:case 13:Kt=!1;return;case 27:case 3:Kt=!0;return;default:mt=mt.return}}function Zi(t){if(t!==mt)return!1;if(!R)return go(t),R=!0,!1;var e=t.tag,i;if(i=e!==3&&e!==27){if(i=e===5)i=t.type,i=!(i!=="form"&&i!=="button")||vu(t.type,t.memoizedProps);i=!i}if(i&&J&&ii(t),go(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(y(317));J=nd(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(y(317));J=nd(t)}else e===27?(e=J,ci(t.type)?(t=yu,yu=null,J=t):J=e):J=mt?It(t.stateNode.nextSibling):null;return!0}function Ni(){J=mt=null,R=!1}function cr(){var t=We;return t!==null&&(zt===null?zt=t:zt.push.apply(zt,t),We=null),t}function yl(t){We===null?We=[t]:We.push(t)}var Zr=ue(null),Mi=null,ye=null;function Ve(t,e,i){Z(Zr,e._currentValue),e._currentValue=i}function Se(t){t._currentValue=Zr.current,ot(Zr)}function Yr(t,e,i){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===i)break;t=t.return}}function Jr(t,e,i,n){var l=t.child;l!==null&&(l.return=t);for(;l!==null;){var a=l.dependencies;if(a!==null){var c=l.child;a=a.firstContext;t:for(;a!==null;){var r=a;a=l;for(var s=0;s<e.length;s++)if(r.context===e[s]){a.lanes|=i,r=a.alternate,r!==null&&(r.lanes|=i),Yr(a.return,i,t),n||(c=null);break t}a=r.next}}else if(l.tag===18){if(c=l.return,c===null)throw Error(y(341));c.lanes|=i,a=c.alternate,a!==null&&(a.lanes|=i),Yr(c,i,t),c=null}else c=l.child;if(c!==null)c.return=l;else for(c=l;c!==null;){if(c===t){c=null;break}if(l=c.sibling,l!==null){l.return=c.return,c=l;break}c=c.return}l=c}}function Cn(t,e,i,n){t=null;for(var l=e,a=!1;l!==null;){if(!a){if((l.flags&524288)!==0)a=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var c=l.alternate;if(c===null)throw Error(y(387));if(c=c.memoizedProps,c!==null){var r=l.type;qt(l.pendingProps.value,c.value)||(t!==null?t.push(r):t=[r])}}else if(l===Va.current){if(c=l.alternate,c===null)throw Error(y(387));c.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(El):t=[El])}l=l.return}t!==null&&Jr(e,t,i,n),e.flags|=262144}function Ka(t){for(t=t.firstContext;t!==null;){if(!qt(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ei(t){Mi=t,ye=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function pt(t){return cf(Mi,t)}function ha(t,e){return Mi===null&&Ei(t),cf(t,e)}function cf(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},ye===null){if(t===null)throw Error(y(308));ye=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ye=ye.next=e;return i}var gh=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},bh=di,xh=oi,at={$$typeof:be,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Vu(){return{controller:new gh,data:new Map,refCount:0}}function Rl(t){t.refCount--,t.refCount===0&&bh(xh,function(){t.controller.abort()})}var al=null,Kr=0,bn=0,dn=null;function yh(t,e){if(al===null){var i=al=[];Kr=0,bn=os(),dn={status:"pending",value:void 0,then:function(n){i.push(n)}}}return Kr++,e.then(bo,bo),e}function bo(){if(--Kr===0&&al!==null){dn!==null&&(dn.status="fulfilled");var t=al;al=null,bn=0,dn=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Ah(t,e){var i=[],n={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){n.status="rejected",n.reason=l;for(l=0;l<i.length;l++)(0,i[l])(void 0)}),n}var xo=E.S;E.S=function(t,e){g0=Ot(),typeof e==="object"&&e!==null&&typeof e.then==="function"&&yh(t,e),xo!==null&&xo(t,e)};var yi=ue(null);function ju(){var t=yi.current;return t!==null?t:X.pooledCache}function Ta(t,e){e===null?Z(yi,yi.current):Z(yi,e.pool)}function rf(){var t=ju();return t===null?null:{parent:at._currentValue,pool:t}}var Dn=Error(y(460)),ku=Error(y(474)),Ac=Error(y(542)),Fa={then:function(){}};function yo(t){return t=t.status,t==="fulfilled"||t==="rejected"}function uf(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(xe,xe),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,So(t),t;default:if(typeof e.status==="string")e.then(xe,xe);else{if(t=X,t!==null&&100<t.shellSuspendCounter)throw Error(y(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=n}},function(n){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,So(t),t}throw Ai=e,Dn}}function vi(t){try{var e=t._init;return e(t._payload)}catch(i){if(i!==null&&typeof i==="object"&&typeof i.then==="function")throw Ai=i,Dn;throw i}}var Ai=null;function Ao(){if(Ai===null)throw Error(y(459));var t=Ai;return Ai=null,t}function So(t){if(t===Dn||t===Ac)throw Error(y(483))}var fn=null,Al=0;function va(t){var e=Al;return Al+=1,fn===null&&(fn=[]),uf(fn,t,e)}function Xn(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function ga(t,e){if(e.$$typeof===rp)throw Error(y(525));throw t=Object.prototype.toString.call(e),Error(y(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function sf(t){function e(o,d){if(t){var h=o.deletions;h===null?(o.deletions=[d],o.flags|=16):h.push(d)}}function i(o,d){if(!t)return null;for(;d!==null;)e(o,d),d=d.sibling;return null}function n(o){for(var d=new Map;o!==null;)o.key!==null?d.set(o.key,o):d.set(o.index,o),o=o.sibling;return d}function l(o,d){return o=Ae(o,d),o.index=0,o.sibling=null,o}function a(o,d,h){if(o.index=h,!t)return o.flags|=1048576,d;if(h=o.alternate,h!==null)return h=h.index,h<d?(o.flags|=67108866,d):h;return o.flags|=67108866,d}function c(o){return t&&o.alternate===null&&(o.flags|=67108866),o}function r(o,d,h,x){if(d===null||d.tag!==6)return d=lr(h,o.mode,x),d.return=o,d;return d=l(d,h),d.return=o,d}function s(o,d,h,x){var w=h.type;if(w===Wi)return v(o,d,h.props.children,x,h.key);if(d!==null&&(d.elementType===w||typeof w==="object"&&w!==null&&w.$$typeof===Qe&&vi(w)===d.type))return d=l(d,h.props),Xn(d,h),d.return=o,d;return d=Da(h.type,h.key,h.props,null,o.mode,x),Xn(d,h),d.return=o,d}function p(o,d,h,x){if(d===null||d.tag!==4||d.stateNode.containerInfo!==h.containerInfo||d.stateNode.implementation!==h.implementation)return d=ar(h,o.mode,x),d.return=o,d;return d=l(d,h.children||[]),d.return=o,d}function v(o,d,h,x,w){if(d===null||d.tag!==7)return d=xi(h,o.mode,x,w),d.return=o,d;return d=l(d,h),d.return=o,d}function g(o,d,h){if(typeof d==="string"&&d!==""||typeof d==="number"||typeof d==="bigint")return d=lr(""+d,o.mode,h),d.return=o,d;if(typeof d==="object"&&d!==null){switch(d.$$typeof){case sa:return h=Da(d.type,d.key,d.props,null,o.mode,h),Xn(h,d),h.return=o,h;case Kn:return d=ar(d,o.mode,h),d.return=o,d;case Qe:return d=vi(d),g(o,d,h)}if(Fn(d)||kn(d))return d=xi(d,o.mode,h,null),d.return=o,d;if(typeof d.then==="function")return g(o,va(d),h);if(d.$$typeof===be)return g(o,ha(o,d),h);ga(o,d)}return null}function m(o,d,h,x){var w=d!==null?d.key:null;if(typeof h==="string"&&h!==""||typeof h==="number"||typeof h==="bigint")return w!==null?null:r(o,d,""+h,x);if(typeof h==="object"&&h!==null){switch(h.$$typeof){case sa:return h.key===w?s(o,d,h,x):null;case Kn:return h.key===w?p(o,d,h,x):null;case Qe:return h=vi(h),m(o,d,h,x)}if(Fn(h)||kn(h))return w!==null?null:v(o,d,h,x,null);if(typeof h.then==="function")return m(o,d,va(h),x);if(h.$$typeof===be)return m(o,d,ha(o,h),x);ga(o,h)}return null}function b(o,d,h,x,w){if(typeof x==="string"&&x!==""||typeof x==="number"||typeof x==="bigint")return o=o.get(h)||null,r(d,o,""+x,w);if(typeof x==="object"&&x!==null){switch(x.$$typeof){case sa:return o=o.get(x.key===null?h:x.key)||null,s(d,o,x,w);case Kn:return o=o.get(x.key===null?h:x.key)||null,p(d,o,x,w);case Qe:return x=vi(x),b(o,d,h,x,w)}if(Fn(x)||kn(x))return o=o.get(h)||null,v(d,o,x,w,null);if(typeof x.then==="function")return b(o,d,h,va(x),w);if(x.$$typeof===be)return b(o,d,h,ha(d,x),w);ga(d,x)}return null}function A(o,d,h,x){for(var w=null,O=null,S=d,C=d=0,U=null;S!==null&&C<h.length;C++){S.index>C?(U=S,S=null):U=S.sibling;var q=m(o,S,h[C],x);if(q===null){S===null&&(S=U);break}t&&S&&q.alternate===null&&e(o,S),d=a(q,d,C),O===null?w=q:O.sibling=q,O=q,S=U}if(C===h.length)return i(o,S),R&&ve(o,C),w;if(S===null){for(;C<h.length;C++)S=g(o,h[C],x),S!==null&&(d=a(S,d,C),O===null?w=S:O.sibling=S,O=S);return R&&ve(o,C),w}for(S=n(S);C<h.length;C++)U=b(S,o,C,h[C],x),U!==null&&(t&&U.alternate!==null&&S.delete(U.key===null?C:U.key),d=a(U,d,C),O===null?w=U:O.sibling=U,O=U);return t&&S.forEach(function(yt){return e(o,yt)}),R&&ve(o,C),w}function z(o,d,h,x){if(h==null)throw Error(y(151));for(var w=null,O=null,S=d,C=d=0,U=null,q=h.next();S!==null&&!q.done;C++,q=h.next()){S.index>C?(U=S,S=null):U=S.sibling;var yt=m(o,S,q.value,x);if(yt===null){S===null&&(S=U);break}t&&S&&yt.alternate===null&&e(o,S),d=a(yt,d,C),O===null?w=yt:O.sibling=yt,O=yt,S=U}if(q.done)return i(o,S),R&&ve(o,C),w;if(S===null){for(;!q.done;C++,q=h.next())q=g(o,q.value,x),q!==null&&(d=a(q,d,C),O===null?w=q:O.sibling=q,O=q);return R&&ve(o,C),w}for(S=n(S);!q.done;C++,q=h.next())q=b(S,o,C,q.value,x),q!==null&&(t&&q.alternate!==null&&S.delete(q.key===null?C:q.key),d=a(q,d,C),O===null?w=q:O.sibling=q,O=q);return t&&S.forEach(function(Mn){return e(o,Mn)}),R&&ve(o,C),w}function D(o,d,h,x){if(typeof h==="object"&&h!==null&&h.type===Wi&&h.key===null&&(h=h.props.children),typeof h==="object"&&h!==null){switch(h.$$typeof){case sa:t:{for(var w=h.key;d!==null;){if(d.key===w){if(w=h.type,w===Wi){if(d.tag===7){i(o,d.sibling),x=l(d,h.props.children),x.return=o,o=x;break t}}else if(d.elementType===w||typeof w==="object"&&w!==null&&w.$$typeof===Qe&&vi(w)===d.type){i(o,d.sibling),x=l(d,h.props),Xn(x,h),x.return=o,o=x;break t}i(o,d);break}else e(o,d);d=d.sibling}h.type===Wi?(x=xi(h.props.children,o.mode,x,h.key),x.return=o,o=x):(x=Da(h.type,h.key,h.props,null,o.mode,x),Xn(x,h),x.return=o,o=x)}return c(o);case Kn:t:{for(w=h.key;d!==null;){if(d.key===w)if(d.tag===4&&d.stateNode.containerInfo===h.containerInfo&&d.stateNode.implementation===h.implementation){i(o,d.sibling),x=l(d,h.children||[]),x.return=o,o=x;break t}else{i(o,d);break}else e(o,d);d=d.sibling}x=ar(h,o.mode,x),x.return=o,o=x}return c(o);case Qe:return h=vi(h),D(o,d,h,x)}if(Fn(h))return A(o,d,h,x);if(kn(h)){if(w=kn(h),typeof w!=="function")throw Error(y(150));return h=w.call(h),z(o,d,h,x)}if(typeof h.then==="function")return D(o,d,va(h),x);if(h.$$typeof===be)return D(o,d,ha(o,h),x);ga(o,h)}return typeof h==="string"&&h!==""||typeof h==="number"||typeof h==="bigint"?(h=""+h,d!==null&&d.tag===6?(i(o,d.sibling),x=l(d,h),x.return=o,o=x):(i(o,d),x=lr(h,o.mode,x),x.return=o,o=x),c(o)):i(o,d)}return function(o,d,h,x){try{Al=0;var w=D(o,d,h,x);return fn=null,w}catch(S){if(S===Dn||S===Ac)throw S;var O=Bt(29,S,null,o.mode);return O.lanes=x,O.return=o,O}finally{}}}var Ci=sf(!0),of=sf(!1),Le=!1;function Gu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Fr(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Si(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function wi(t,e,i){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(Q&2)!==0){var l=n.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),n.pending=e,e=Ya(t),tf(t,null,i),e}return yc(t,n,e,i),Ya(t)}function cl(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,i|=n,e.lanes=i,Ed(t,i)}}function rr(t,e){var i=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,i===n)){var l=null,a=null;if(i=i.firstBaseUpdate,i!==null){do{var c={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};a===null?l=a=c:a=a.next=c,i=i.next}while(i!==null);a===null?l=a=e:a=a.next=e}else l=a=e;i={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:a,shared:n.shared,callbacks:n.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var Wr=!1;function rl(){if(Wr){var t=dn;if(t!==null)throw t}}function ul(t,e,i,n){Wr=!1;var l=t.updateQueue;Le=!1;var{firstBaseUpdate:a,lastBaseUpdate:c}=l,r=l.shared.pending;if(r!==null){l.shared.pending=null;var s=r,p=s.next;s.next=null,c===null?a=p:c.next=p,c=s;var v=t.alternate;v!==null&&(v=v.updateQueue,r=v.lastBaseUpdate,r!==c&&(r===null?v.firstBaseUpdate=p:r.next=p,v.lastBaseUpdate=s))}if(a!==null){var g=l.baseState;c=0,v=p=s=null,r=a;do{var m=r.lane&-536870913,b=m!==r.lane;if(b?(M&m)===m:(n&m)===m){m!==0&&m===bn&&(Wr=!0),v!==null&&(v=v.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});t:{var A=t,z=r;m=e;var D=i;switch(z.tag){case 1:if(A=z.payload,typeof A==="function"){g=A.call(D,g,m);break t}g=A;break t;case 3:A.flags=A.flags&-65537|128;case 0:if(A=z.payload,m=typeof A==="function"?A.call(D,g,m):A,m===null||m===void 0)break t;g=K({},g,m);break t;case 2:Le=!0}}m=r.callback,m!==null&&(t.flags|=64,b&&(t.flags|=8192),b=l.callbacks,b===null?l.callbacks=[m]:b.push(m))}else b={lane:m,tag:r.tag,payload:r.payload,callback:r.callback,next:null},v===null?(p=v=b,s=g):v=v.next=b,c|=m;if(r=r.next,r===null)if(r=l.shared.pending,r===null)break;else b=r,r=b.next,b.next=null,l.lastBaseUpdate=b,l.shared.pending=null}while(1);v===null&&(s=g),l.baseState=s,l.firstBaseUpdate=p,l.lastBaseUpdate=v,a===null&&(l.shared.lanes=0),li|=c,t.lanes=c,t.memoizedState=g}}function df(t,e){if(typeof t!=="function")throw Error(y(191,t));t.call(e)}function ff(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)df(i[t],e)}var xn=ue(null),Wa=ue(0);function wo(t,e){t=De,Z(Wa,t),Z(xn,e),De=t|e.baseLanes}function Ir(){Z(Wa,De),Z(xn,xn.current)}function Xu(){De=Wa.current,ot(xn),ot(Wa)}var Qt=ue(null),Ft=null;function je(t){var e=t.alternate;Z(tt,tt.current&1),Z(Qt,t),Ft===null&&(e===null||xn.current!==null?Ft=t:e.memoizedState!==null&&(Ft=t))}function Pr(t){Z(tt,tt.current),Z(Qt,t),Ft===null&&(Ft=t)}function mf(t){t.tag===22?(Z(tt,tt.current),Z(Qt,t),Ft===null&&(Ft=t)):ke(t)}function ke(){Z(tt,tt.current),Z(Qt,Qt.current)}function Ut(t){ot(Qt),Ft===t&&(Ft=null),ot(tt)}var tt=ue(0);function Ia(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||bu(i)||xu(i)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ne=0,T=null,G=null,nt=null,Pa=!1,mn=!1,Di=!1,_a=0,Sl=0,pn=null,Sh=0;function P(){throw Error(y(321))}function Zu(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!qt(t[i],e[i]))return!1;return!0}function Yu(t,e,i,n,l,a){return Ne=a,T=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,E.H=t===null||t.memoizedState===null?Zf:is,Di=!1,a=i(n,l),Di=!1,mn&&(a=hf(e,i,n,l)),pf(t),a}function pf(t){E.H=wl;var e=G!==null&&G.next!==null;if(Ne=0,nt=G=T=null,Pa=!1,Sl=0,pn=null,e)throw Error(y(300));t===null||ct||(t=t.dependencies,t!==null&&Ka(t)&&(ct=!0))}function hf(t,e,i,n){T=t;var l=0;do{if(mn&&(pn=null),Sl=0,mn=!1,25<=l)throw Error(y(301));if(l+=1,nt=G=null,t.updateQueue!=null){var a=t.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}E.H=Yf,a=e(i,n)}while(mn);return a}function wh(){var t=E.H,e=t.useState()[0];return e=typeof e.then==="function"?ql(e):e,t=t.useState()[0],(G!==null?G.memoizedState:null)!==t&&(T.flags|=1024),e}function Ju(){var t=_a!==0;return _a=0,t}function Ku(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function Fu(t){if(Pa){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Pa=!1}Ne=0,nt=G=T=null,mn=!1,Sl=_a=0,pn=null}function bt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nt===null?T.memoizedState=nt=t:nt=nt.next=t,nt}function et(){if(G===null){var t=T.alternate;t=t!==null?t.memoizedState:null}else t=G.next;var e=nt===null?T.memoizedState:nt.next;if(e!==null)nt=e,G=t;else{if(t===null){if(T.alternate===null)throw Error(y(467));throw Error(y(310))}G=t,t={memoizedState:G.memoizedState,baseState:G.baseState,baseQueue:G.baseQueue,queue:G.queue,next:null},nt===null?T.memoizedState=nt=t:nt=nt.next=t}return nt}function Sc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ql(t){var e=Sl;return Sl+=1,pn===null&&(pn=[]),t=uf(pn,t,e),e=T,(nt===null?e.memoizedState:nt.next)===null&&(e=e.alternate,E.H=e===null||e.memoizedState===null?Zf:is),t}function wc(t){if(t!==null&&typeof t==="object"){if(typeof t.then==="function")return ql(t);if(t.$$typeof===be)return pt(t)}throw Error(y(438,String(t)))}function Wu(t){var e=null,i=T.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var n=T.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=Sc(),T.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),n=0;n<t;n++)i[n]=up;return e.index++,i}function Ee(t,e){return typeof e==="function"?e(t):e}function Ua(t){var e=et();return Iu(e,G,t)}function Iu(t,e,i){var n=t.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=i;var l=t.baseQueue,a=n.pending;if(a!==null){if(l!==null){var c=l.next;l.next=a.next,a.next=c}e.baseQueue=l=a,n.pending=null}if(a=t.baseState,l===null)t.memoizedState=a;else{e=l.next;var r=c=null,s=null,p=e,v=!1;do{var g=p.lane&-536870913;if(g!==p.lane?(M&g)===g:(Ne&g)===g){var m=p.revertLane;if(m===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),g===bn&&(v=!0);else if((Ne&m)===m){p=p.next,m===bn&&(v=!0);continue}else g={lane:0,revertLane:p.revertLane,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},s===null?(r=s=g,c=a):s=s.next=g,T.lanes|=m,li|=m;g=p.action,Di&&i(a,g),a=p.hasEagerState?p.eagerState:i(a,g)}else m={lane:g,revertLane:p.revertLane,gesture:p.gesture,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},s===null?(r=s=m,c=a):s=s.next=m,T.lanes|=g,li|=g;p=p.next}while(p!==null&&p!==e);if(s===null?c=a:s.next=r,!qt(a,t.memoizedState)&&(ct=!0,v&&(i=dn,i!==null)))throw i;t.memoizedState=a,t.baseState=c,t.baseQueue=s,n.lastRenderedState=a}return l===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function ur(t){var e=et(),i=e.queue;if(i===null)throw Error(y(311));i.lastRenderedReducer=t;var{dispatch:n,pending:l}=i,a=e.memoizedState;if(l!==null){i.pending=null;var c=l=l.next;do a=t(a,c.action),c=c.next;while(c!==l);qt(a,e.memoizedState)||(ct=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),i.lastRenderedState=a}return[a,n]}function vf(t,e,i){var n=T,l=et(),a=R;if(a){if(i===void 0)throw Error(y(407));i=i()}else i=e();var c=!qt((G||l).memoizedState,i);if(c&&(l.memoizedState=i,ct=!0),l=l.queue,Pu(xf.bind(null,n,l,t),[t]),l.getSnapshot!==e||c||nt!==null&&nt.memoizedState.tag&1){if(n.flags|=2048,yn(9,{destroy:void 0},bf.bind(null,n,l,i,e),null),X===null)throw Error(y(349));a||(Ne&127)!==0||gf(n,e,i)}return i}function gf(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=T.updateQueue,e===null?(e=Sc(),T.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function bf(t,e,i,n){e.value=i,e.getSnapshot=n,yf(e)&&Af(t)}function xf(t,e,i){return i(function(){yf(e)&&Af(t)})}function yf(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!qt(t,i)}catch(n){return!0}}function Af(t){var e=Oi(t,2);e!==null&&Nt(e,t,2)}function _r(t){var e=bt();if(typeof t==="function"){var i=t;if(t=i(),Di){Xe(!0);try{i()}finally{Xe(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ee,lastRenderedState:t},e}function Sf(t,e,i,n){return t.baseState=i,Iu(t,G,typeof n==="function"?n:Ee)}function zh(t,e,i,n,l){if(Nc(t))throw Error(y(485));if(t=e.action,t!==null){var a={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){a.listeners.push(c)}};E.T!==null?i(!0):a.isTransition=!1,n(a),i=e.pending,i===null?(a.next=e.pending=a,wf(e,a)):(a.next=i.next,e.pending=i.next=a)}}function wf(t,e){var{action:i,payload:n}=e,l=t.state;if(e.isTransition){var a=E.T,c={};E.T=c;try{var r=i(l,n),s=E.S;s!==null&&s(c,r),zo(t,e,r)}catch(p){$r(t,e,p)}finally{a!==null&&c.types!==null&&(a.types=c.types),E.T=a}}else try{a=i(l,n),zo(t,e,a)}catch(p){$r(t,e,p)}}function zo(t,e,i){i!==null&&typeof i==="object"&&typeof i.then==="function"?i.then(function(n){No(t,e,n)},function(n){return $r(t,e,n)}):No(t,e,i)}function No(t,e,i){e.status="fulfilled",e.value=i,zf(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,wf(t,i)))}function $r(t,e,i){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=i,zf(e),e=e.next;while(e!==n)}t.action=null}function zf(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Nf(t,e){return e}function Eo(t,e){if(R){var i=X.formState;if(i!==null){t:{var n=T;if(R){if(J){e:{var l=J;for(var a=Kt;l.nodeType!==8;){if(!a){l=null;break e}if(l=It(l.nextSibling),l===null){l=null;break e}}a=l.data,l=a==="F!"||a==="F"?l:null}if(l){J=It(l.nextSibling),n=l.data==="F!";break t}}ii(n)}n=!1}n&&(e=i[0])}}return i=bt(),i.memoizedState=i.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nf,lastRenderedState:e},i.queue=n,i=kf.bind(null,T,n),n.dispatch=i,n=_r(!1),a=es.bind(null,T,!1,n.queue),n=bt(),l={state:e,dispatch:null,action:t,pending:null},n.queue=l,i=zh.bind(null,T,l,a,i),l.dispatch=i,n.memoizedState=t,[e,i,!1]}function Co(t){var e=et();return Ef(e,G,t)}function Ef(t,e,i){if(e=Iu(t,e,Nf)[0],t=Ua(Ee)[0],typeof e==="object"&&e!==null&&typeof e.then==="function")try{var n=ql(e)}catch(c){if(c===Dn)throw Ac;throw c}else n=e;e=et();var l=e.queue,a=l.dispatch;return i!==e.memoizedState&&(T.flags|=2048,yn(9,{destroy:void 0},Nh.bind(null,l,i),null)),[n,a,t]}function Nh(t,e){t.action=e}function Do(t){var e=et(),i=G;if(i!==null)return Ef(e,i,t);et(),e=e.memoizedState,i=et();var n=i.queue.dispatch;return i.memoizedState=t,[e,n,!1]}function yn(t,e,i,n){return t={tag:t,create:i,deps:n,inst:e,next:null},e=T.updateQueue,e===null&&(e=Sc(),T.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(n=i.next,i.next=t,t.next=n,e.lastEffect=t),t}function Cf(){return et().memoizedState}function Ba(t,e,i,n){var l=bt();T.flags|=t,l.memoizedState=yn(1|e,{destroy:void 0},i,n===void 0?null:n)}function zc(t,e,i,n){var l=et();n=n===void 0?null:n;var a=l.memoizedState.inst;G!==null&&n!==null&&Zu(n,G.memoizedState.deps)?l.memoizedState=yn(e,a,i,n):(T.flags|=t,l.memoizedState=yn(1|e,a,i,n))}function To(t,e){Ba(8390656,8,t,e)}function Pu(t,e){zc(2048,8,t,e)}function Eh(t){T.flags|=4;var e=T.updateQueue;if(e===null)e=Sc(),T.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function Df(t){var e=et().memoizedState;return Eh({ref:e,nextImpl:t}),function(){if((Q&2)!==0)throw Error(y(440));return e.impl.apply(void 0,arguments)}}function Tf(t,e){return zc(4,2,t,e)}function Uf(t,e){return zc(4,4,t,e)}function Bf(t,e){if(typeof e==="function"){t=t();var i=e(t);return function(){typeof i==="function"?i():e(null)}}if(e!==null&&e!==void 0)return t=t(),e.current=t,function(){e.current=null}}function Hf(t,e,i){i=i!==null&&i!==void 0?i.concat([t]):null,zc(4,4,Bf.bind(null,e,t),i)}function _u(){}function Of(t,e){var i=et();e=e===void 0?null:e;var n=i.memoizedState;if(e!==null&&Zu(e,n[1]))return n[0];return i.memoizedState=[t,e],t}function Mf(t,e){var i=et();e=e===void 0?null:e;var n=i.memoizedState;if(e!==null&&Zu(e,n[1]))return n[0];if(n=t(),Di){Xe(!0);try{t()}finally{Xe(!1)}}return i.memoizedState=[n,e],n}function $u(t,e,i){if(i===void 0||(Ne&1073741824)!==0&&(M&261930)===0)return t.memoizedState=e;return t.memoizedState=i,t=x0(),T.lanes|=t,li|=t,i}function Rf(t,e,i,n){if(qt(i,e))return i;if(xn.current!==null)return t=$u(t,i,n),qt(t,e)||(ct=!0),t;if((Ne&42)===0||(Ne&1073741824)!==0&&(M&261930)===0)return ct=!0,t.memoizedState=i;return t=x0(),T.lanes|=t,li|=t,e}function qf(t,e,i,n,l){var a=L.p;L.p=a!==0&&8>a?a:8;var c=E.T,r={};E.T=r,es(t,!1,e,i);try{var s=l(),p=E.S;if(p!==null&&p(r,s),s!==null&&typeof s==="object"&&typeof s.then==="function"){var v=Ah(s,n);sl(t,e,v,Wt(t))}else sl(t,e,n,Wt(t))}catch(g){sl(t,e,{then:function(){},status:"rejected",reason:g},Wt())}finally{L.p=a,c!==null&&r.types!==null&&(c.types=r.types),E.T=c}}function Ch(){}function tu(t,e,i,n){if(t.tag!==5)throw Error(y(476));var l=Qf(t).queue;qf(t,l,e,bi,i===null?Ch:function(){return Lf(t),i(n)})}function Qf(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:bi,baseState:bi,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ee,lastRenderedState:bi},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ee,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Lf(t){var e=Qf(t);e.next===null&&(e=t.alternate.memoizedState),sl(t,e.next.queue,{},Wt())}function ts(){return pt(El)}function Vf(){return et().memoizedState}function jf(){return et().memoizedState}function Dh(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=Wt();t=Si(i);var n=wi(e,t,i);n!==null&&(Nt(n,e,i),cl(n,e,i)),e={cache:Vu()},t.payload=e;return}e=e.return}}function Th(t,e,i){var n=Wt();i={lane:n,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Nc(t)?Gf(e,i):(i=Ru(t,e,i,n),i!==null&&(Nt(i,t,n),Xf(i,e,n)))}function kf(t,e,i){var n=Wt();sl(t,e,i,n)}function sl(t,e,i,n){var l={lane:n,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Nc(t))Gf(e,l);else{var a=t.alternate;if(t.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var c=e.lastRenderedState,r=a(c,i);if(l.hasEagerState=!0,l.eagerState=r,qt(r,c))return yc(t,e,l,0),X===null&&xc(),!1}catch(s){}finally{}if(i=Ru(t,e,l,n),i!==null)return Nt(i,t,n),Xf(i,e,n),!0}return!1}function es(t,e,i,n){if(n={lane:2,revertLane:os(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Nc(t)){if(e)throw Error(y(479))}else e=Ru(t,i,n,2),e!==null&&Nt(e,t,2)}function Nc(t){var e=t.alternate;return t===T||e!==null&&e===T}function Gf(t,e){mn=Pa=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function Xf(t,e,i){if((i&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,i|=n,e.lanes=i,Ed(t,i)}}var wl={readContext:pt,use:wc,useCallback:P,useContext:P,useEffect:P,useImperativeHandle:P,useLayoutEffect:P,useInsertionEffect:P,useMemo:P,useReducer:P,useRef:P,useState:P,useDebugValue:P,useDeferredValue:P,useTransition:P,useSyncExternalStore:P,useId:P,useHostTransitionStatus:P,useFormState:P,useActionState:P,useOptimistic:P,useMemoCache:P,useCacheRefresh:P};wl.useEffectEvent=P;var Zf={readContext:pt,use:wc,useCallback:function(t,e){return bt().memoizedState=[t,e===void 0?null:e],t},useContext:pt,useEffect:To,useImperativeHandle:function(t,e,i){i=i!==null&&i!==void 0?i.concat([t]):null,Ba(4194308,4,Bf.bind(null,e,t),i)},useLayoutEffect:function(t,e){return Ba(4194308,4,t,e)},useInsertionEffect:function(t,e){Ba(4,2,t,e)},useMemo:function(t,e){var i=bt();e=e===void 0?null:e;var n=t();if(Di){Xe(!0);try{t()}finally{Xe(!1)}}return i.memoizedState=[n,e],n},useReducer:function(t,e,i){var n=bt();if(i!==void 0){var l=i(e);if(Di){Xe(!0);try{i(e)}finally{Xe(!1)}}}else l=e;return n.memoizedState=n.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},n.queue=t,t=t.dispatch=Th.bind(null,T,t),[n.memoizedState,t]},useRef:function(t){var e=bt();return t={current:t},e.memoizedState=t},useState:function(t){t=_r(t);var e=t.queue,i=kf.bind(null,T,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:_u,useDeferredValue:function(t,e){var i=bt();return $u(i,t,e)},useTransition:function(){var t=_r(!1);return t=qf.bind(null,T,t.queue,!0,!1),bt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var n=T,l=bt();if(R){if(i===void 0)throw Error(y(407));i=i()}else{if(i=e(),X===null)throw Error(y(349));(M&127)!==0||gf(n,e,i)}l.memoizedState=i;var a={value:i,getSnapshot:e};return l.queue=a,To(xf.bind(null,n,a,t),[t]),n.flags|=2048,yn(9,{destroy:void 0},bf.bind(null,n,a,i,e),null),i},useId:function(){var t=bt(),e=X.identifierPrefix;if(R){var i=ae,n=le;i=(n&~(1<<32-Rt(n)-1)).toString(32)+i,e="_"+e+"R_"+i,i=_a++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=Sh++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:ts,useFormState:Eo,useActionState:Eo,useOptimistic:function(t){var e=bt();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=es.bind(null,T,!0,i),i.dispatch=e,[t,e]},useMemoCache:Wu,useCacheRefresh:function(){return bt().memoizedState=Dh.bind(null,T)},useEffectEvent:function(t){var e=bt(),i={impl:t};return e.memoizedState=i,function(){if((Q&2)!==0)throw Error(y(440));return i.impl.apply(void 0,arguments)}}},is={readContext:pt,use:wc,useCallback:Of,useContext:pt,useEffect:Pu,useImperativeHandle:Hf,useInsertionEffect:Tf,useLayoutEffect:Uf,useMemo:Mf,useReducer:Ua,useRef:Cf,useState:function(){return Ua(Ee)},useDebugValue:_u,useDeferredValue:function(t,e){var i=et();return Rf(i,G.memoizedState,t,e)},useTransition:function(){var t=Ua(Ee)[0],e=et().memoizedState;return[typeof t==="boolean"?t:ql(t),e]},useSyncExternalStore:vf,useId:Vf,useHostTransitionStatus:ts,useFormState:Co,useActionState:Co,useOptimistic:function(t,e){var i=et();return Sf(i,G,t,e)},useMemoCache:Wu,useCacheRefresh:jf};is.useEffectEvent=Df;var Yf={readContext:pt,use:wc,useCallback:Of,useContext:pt,useEffect:Pu,useImperativeHandle:Hf,useInsertionEffect:Tf,useLayoutEffect:Uf,useMemo:Mf,useReducer:ur,useRef:Cf,useState:function(){return ur(Ee)},useDebugValue:_u,useDeferredValue:function(t,e){var i=et();return G===null?$u(i,t,e):Rf(i,G.memoizedState,t,e)},useTransition:function(){var t=ur(Ee)[0],e=et().memoizedState;return[typeof t==="boolean"?t:ql(t),e]},useSyncExternalStore:vf,useId:Vf,useHostTransitionStatus:ts,useFormState:Do,useActionState:Do,useOptimistic:function(t,e){var i=et();if(G!==null)return Sf(i,G,t,e);return i.baseState=t,[t,i.queue.dispatch]},useMemoCache:Wu,useCacheRefresh:jf};Yf.useEffectEvent=Df;function sr(t,e,i,n){e=t.memoizedState,i=i(n,e),i=i===null||i===void 0?e:K({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var eu={enqueueSetState:function(t,e,i){t=t._reactInternals;var n=Wt(),l=Si(n);l.payload=e,i!==void 0&&i!==null&&(l.callback=i),e=wi(t,l,n),e!==null&&(Nt(e,t,n),cl(e,t,n))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var n=Wt(),l=Si(n);l.tag=1,l.payload=e,i!==void 0&&i!==null&&(l.callback=i),e=wi(t,l,n),e!==null&&(Nt(e,t,n),cl(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=Wt(),n=Si(i);n.tag=2,e!==void 0&&e!==null&&(n.callback=e),e=wi(t,n,i),e!==null&&(Nt(e,t,i),cl(e,t,i))}};function Uo(t,e,i,n,l,a,c){return t=t.stateNode,typeof t.shouldComponentUpdate==="function"?t.shouldComponentUpdate(n,a,c):e.prototype&&e.prototype.isPureReactComponent?!bl(i,n)||!bl(l,a):!0}function Bo(t,e,i,n){t=e.state,typeof e.componentWillReceiveProps==="function"&&e.componentWillReceiveProps(i,n),typeof e.UNSAFE_componentWillReceiveProps==="function"&&e.UNSAFE_componentWillReceiveProps(i,n),e.state!==t&&eu.enqueueReplaceState(e,e.state,null)}function Ti(t,e){var i=e;if("ref"in e){i={};for(var n in e)n!=="ref"&&(i[n]=e[n])}if(t=t.defaultProps){i===e&&(i=K({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Uh(t){Za(t)}function Bh(t){console.error(t)}function Hh(t){Za(t)}function $a(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function Ho(t,e,i){try{var n=t.onCaughtError;n(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function iu(t,e,i){return i=Si(i),i.tag=3,i.payload={element:null},i.callback=function(){$a(t,e)},i}function Jf(t){return t=Si(t),t.tag=3,t}function Kf(t,e,i,n){var l=i.type.getDerivedStateFromError;if(typeof l==="function"){var a=n.value;t.payload=function(){return l(a)},t.callback=function(){Ho(e,i,n)}}var c=i.stateNode;c!==null&&typeof c.componentDidCatch==="function"&&(t.callback=function(){Ho(e,i,n),typeof l!=="function"&&(Ie===null?Ie=new Set([this]):Ie.add(this));var r=n.stack;this.componentDidCatch(n.value,{componentStack:r!==null?r:""})})}function Oh(t,e,i,n,l){if(i.flags|=32768,n!==null&&typeof n==="object"&&typeof n.then==="function"){if(e=i.alternate,e!==null&&Cn(e,i,l,!0),i=Qt.current,i!==null){switch(i.tag){case 31:case 13:return Ft===null?lc():i.alternate===null&&_===0&&(_=3),i.flags&=-257,i.flags|=65536,i.lanes=l,n===Fa?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([n]):e.add(n),yr(t,n,l)),!1;case 22:return i.flags|=65536,n===Fa?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([n]):i.add(n)),yr(t,n,l)),!1}throw Error(y(435,i.tag))}return yr(t,n,l),lc(),!1}if(R)return e=Qt.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,n!==Xr&&(t=Error(y(422),{cause:n}),yl(Jt(t,i)))):(n!==Xr&&(e=Error(y(423),{cause:n}),yl(Jt(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,n=Jt(n,i),l=iu(t.stateNode,n,l),rr(t,l),_!==4&&(_=2)),!1;var a=Error(y(520),{cause:n});if(a=Jt(a,i),fl===null?fl=[a]:fl.push(a),_!==4&&(_=2),e===null)return!0;n=Jt(n,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=iu(i.stateNode,n,t),rr(i,t),!1;case 1:if(e=i.type,a=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError==="function"||a!==null&&typeof a.componentDidCatch==="function"&&(Ie===null||!Ie.has(a))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Jf(l),Kf(l,t,i,n),rr(i,l),!1}i=i.return}while(i!==null);return!1}var ns=Error(y(461)),ct=!1;function dt(t,e,i,n){e.child=t===null?of(e,null,i,n):Ci(e,t.child,i,n)}function Oo(t,e,i,n,l){i=i.render;var a=e.ref;if("ref"in n){var c={};for(var r in n)r!=="ref"&&(c[r]=n[r])}else c=n;if(Ei(e),n=Yu(t,e,i,c,a,l),r=Ju(),t!==null&&!ct)return Ku(t,e,l),Ce(t,e,l);return R&&r&&Qu(e),e.flags|=1,dt(t,e,n,l),e.child}function Mo(t,e,i,n,l){if(t===null){var a=i.type;if(typeof a==="function"&&!qu(a)&&a.defaultProps===void 0&&i.compare===null)return e.tag=15,e.type=a,Ff(t,e,a,n,l);return t=Da(i.type,null,n,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t}if(a=t.child,!ls(t,l)){var c=a.memoizedProps;if(i=i.compare,i=i!==null?i:bl,i(c,n)&&t.ref===e.ref)return Ce(t,e,l)}return e.flags|=1,t=Ae(a,n),t.ref=e.ref,t.return=e,e.child=t}function Ff(t,e,i,n,l){if(t!==null){var a=t.memoizedProps;if(bl(a,n)&&t.ref===e.ref)if(ct=!1,e.pendingProps=n=a,ls(t,l))(t.flags&131072)!==0&&(ct=!0);else return e.lanes=t.lanes,Ce(t,e,l)}return nu(t,e,i,n,l)}function Wf(t,e,i,n){var l=n.children,a=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(a=a!==null?a.baseLanes|i:i,t!==null){n=e.child=t.child;for(l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~a}else n=0,e.child=null;return Ro(t,e,a,i,n)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ta(e,a!==null?a.cachePool:null),a!==null?wo(e,a):Ir(),mf(e);else return n=e.lanes=536870912,Ro(t,e,a!==null?a.baseLanes|i:i,i,n)}else a!==null?(Ta(e,a.cachePool),wo(e,a),ke(e),e.memoizedState=null):(t!==null&&Ta(e,null),Ir(),ke(e));return dt(t,e,l,i),e.child}function _n(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Ro(t,e,i,n,l){var a=ju();return a=a===null?null:{parent:at._currentValue,pool:a},e.memoizedState={baseLanes:i,cachePool:a},t!==null&&Ta(e,null),Ir(),mf(e),t!==null&&Cn(t,e,n,!0),e.childLanes=l,null}function Ha(t,e){return e=tc({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function qo(t,e,i){return Ci(e,t.child,null,i),t=Ha(e,e.pendingProps),t.flags|=2,Ut(e),e.memoizedState=null,t}function Mh(t,e,i){var n=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(R){if(n.mode==="hidden")return t=Ha(e,n),e.lanes=536870912,_n(null,t);if(Pr(e),(t=J)?(t=G0(t,Kt),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ei!==null?{id:le,overflow:ae}:null,retryLane:536870912,hydrationErrors:null},i=nf(t),i.return=e,e.child=i,mt=e,J=null)):t=null,t===null)throw ii(e);return e.lanes=536870912,null}return Ha(e,n)}var a=t.memoizedState;if(a!==null){var c=a.dehydrated;if(Pr(e),l)if(e.flags&256)e.flags&=-257,e=qo(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(y(558));else if(ct||Cn(t,e,i,!1),l=(i&t.childLanes)!==0,ct||l){if(n=X,n!==null&&(c=Cd(n,i),c!==0&&c!==a.retryLane))throw a.retryLane=c,Oi(t,c),Nt(n,t,c),ns;lc(),e=qo(t,e,i)}else t=a.treeContext,J=It(c.nextSibling),mt=e,R=!0,We=null,Kt=!1,t!==null&&af(e,t),e=Ha(e,n),e.flags|=4096;return e}return t=Ae(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Oa(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!=="function"&&typeof i!=="object")throw Error(y(284));if(t===null||t.ref!==i)e.flags|=4194816}}function nu(t,e,i,n,l){if(Ei(e),i=Yu(t,e,i,n,void 0,l),n=Ju(),t!==null&&!ct)return Ku(t,e,l),Ce(t,e,l);return R&&n&&Qu(e),e.flags|=1,dt(t,e,i,l),e.child}function Qo(t,e,i,n,l,a){if(Ei(e),e.updateQueue=null,i=hf(e,n,i,l),pf(t),n=Ju(),t!==null&&!ct)return Ku(t,e,a),Ce(t,e,a);return R&&n&&Qu(e),e.flags|=1,dt(t,e,i,a),e.child}function Lo(t,e,i,n,l){if(Ei(e),e.stateNode===null){var a=ln,c=i.contextType;typeof c==="object"&&c!==null&&(a=pt(c)),a=new i(n,a),e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=eu,e.stateNode=a,a._reactInternals=e,a=e.stateNode,a.props=n,a.state=e.memoizedState,a.refs={},Gu(e),c=i.contextType,a.context=typeof c==="object"&&c!==null?pt(c):ln,a.state=e.memoizedState,c=i.getDerivedStateFromProps,typeof c==="function"&&(sr(e,i,c,n),a.state=e.memoizedState),typeof i.getDerivedStateFromProps==="function"||typeof a.getSnapshotBeforeUpdate==="function"||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(c=a.state,typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount(),c!==a.state&&eu.enqueueReplaceState(a,a.state,null),ul(e,n,a,l),rl(),a.state=e.memoizedState),typeof a.componentDidMount==="function"&&(e.flags|=4194308),n=!0}else if(t===null){a=e.stateNode;var r=e.memoizedProps,s=Ti(i,r);a.props=s;var p=a.context,v=i.contextType;c=ln,typeof v==="object"&&v!==null&&(c=pt(v));var g=i.getDerivedStateFromProps;v=typeof g==="function"||typeof a.getSnapshotBeforeUpdate==="function",r=e.pendingProps!==r,v||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(r||p!==c)&&Bo(e,a,n,c),Le=!1;var m=e.memoizedState;a.state=m,ul(e,n,a,l),rl(),p=e.memoizedState,r||m!==p||Le?(typeof g==="function"&&(sr(e,i,g,n),p=e.memoizedState),(s=Le||Uo(e,i,s,n,m,p,c))?(v||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==="function"&&(e.flags|=4194308)):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=p),a.props=n,a.state=p,a.context=c,n=s):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),n=!1)}else{a=e.stateNode,Fr(t,e),c=e.memoizedProps,v=Ti(i,c),a.props=v,g=e.pendingProps,m=a.context,p=i.contextType,s=ln,typeof p==="object"&&p!==null&&(s=pt(p)),r=i.getDerivedStateFromProps,(p=typeof r==="function"||typeof a.getSnapshotBeforeUpdate==="function")||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(c!==g||m!==s)&&Bo(e,a,n,s),Le=!1,m=e.memoizedState,a.state=m,ul(e,n,a,l),rl();var b=e.memoizedState;c!==g||m!==b||Le||t!==null&&t.dependencies!==null&&Ka(t.dependencies)?(typeof r==="function"&&(sr(e,i,r,n),b=e.memoizedState),(v=Le||Uo(e,i,v,n,m,b,s)||t!==null&&t.dependencies!==null&&Ka(t.dependencies))?(p||typeof a.UNSAFE_componentWillUpdate!=="function"&&typeof a.componentWillUpdate!=="function"||(typeof a.componentWillUpdate==="function"&&a.componentWillUpdate(n,b,s),typeof a.UNSAFE_componentWillUpdate==="function"&&a.UNSAFE_componentWillUpdate(n,b,s)),typeof a.componentDidUpdate==="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate==="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!=="function"||c===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||c===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=b),a.props=n,a.state=b,a.context=s,n=v):(typeof a.componentDidUpdate!=="function"||c===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||c===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),n=!1)}return a=n,Oa(t,e),n=(e.flags&128)!==0,a||n?(a=e.stateNode,i=n&&typeof i.getDerivedStateFromError!=="function"?null:a.render(),e.flags|=1,t!==null&&n?(e.child=Ci(e,t.child,null,l),e.child=Ci(e,null,i,l)):dt(t,e,i,l),e.memoizedState=a.state,t=e.child):t=Ce(t,e,l),t}function Vo(t,e,i,n){return Ni(),e.flags|=256,dt(t,e,i,n),e.child}var or={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function dr(t){return{baseLanes:t,cachePool:rf()}}function fr(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=Ht),t}function If(t,e,i){var n=e.pendingProps,l=!1,a=(e.flags&128)!==0,c;if((c=a)||(c=t!==null&&t.memoizedState===null?!1:(tt.current&2)!==0),c&&(l=!0,e.flags&=-129),c=(e.flags&32)!==0,e.flags&=-33,t===null){if(R){if(l?je(e):ke(e),(t=J)?(t=G0(t,Kt),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ei!==null?{id:le,overflow:ae}:null,retryLane:536870912,hydrationErrors:null},i=nf(t),i.return=e,e.child=i,mt=e,J=null)):t=null,t===null)throw ii(e);return xu(t)?e.lanes=32:e.lanes=536870912,null}var r=n.children;if(n=n.fallback,l)return ke(e),l=e.mode,r=tc({mode:"hidden",children:r},l),n=xi(n,l,i,null),r.return=e,n.return=e,r.sibling=n,e.child=r,n=e.child,n.memoizedState=dr(i),n.childLanes=fr(t,c,i),e.memoizedState=or,_n(null,n);return je(e),lu(e,r)}var s=t.memoizedState;if(s!==null&&(r=s.dehydrated,r!==null)){if(a)e.flags&256?(je(e),e.flags&=-257,e=mr(t,e,i)):e.memoizedState!==null?(ke(e),e.child=t.child,e.flags|=128,e=null):(ke(e),r=n.fallback,l=e.mode,n=tc({mode:"visible",children:n.children},l),r=xi(r,l,i,null),r.flags|=2,n.return=e,r.return=e,n.sibling=r,e.child=n,Ci(e,t.child,null,i),n=e.child,n.memoizedState=dr(i),n.childLanes=fr(t,c,i),e.memoizedState=or,e=_n(null,n));else if(je(e),xu(r)){if(c=r.nextSibling&&r.nextSibling.dataset,c)var p=c.dgst;c=p,n=Error(y(419)),n.stack="",n.digest=c,yl({value:n,source:null,stack:null}),e=mr(t,e,i)}else if(ct||Cn(t,e,i,!1),c=(i&t.childLanes)!==0,ct||c){if(c=X,c!==null&&(n=Cd(c,i),n!==0&&n!==s.retryLane))throw s.retryLane=n,Oi(t,n),Nt(c,t,n),ns;bu(r)||lc(),e=mr(t,e,i)}else bu(r)?(e.flags|=192,e.child=t.child,e=null):(t=s.treeContext,J=It(r.nextSibling),mt=e,R=!0,We=null,Kt=!1,t!==null&&af(e,t),e=lu(e,n.children),e.flags|=4096);return e}if(l)return ke(e),r=n.fallback,l=e.mode,s=t.child,p=s.sibling,n=Ae(s,{mode:"hidden",children:n.children}),n.subtreeFlags=s.subtreeFlags&65011712,p!==null?r=Ae(p,r):(r=xi(r,l,i,null),r.flags|=2),r.return=e,n.return=e,n.sibling=r,e.child=n,_n(null,n),n=e.child,r=t.child.memoizedState,r===null?r=dr(i):(l=r.cachePool,l!==null?(s=at._currentValue,l=l.parent!==s?{parent:s,pool:s}:l):l=rf(),r={baseLanes:r.baseLanes|i,cachePool:l}),n.memoizedState=r,n.childLanes=fr(t,c,i),e.memoizedState=or,_n(t.child,n);return je(e),i=t.child,t=i.sibling,i=Ae(i,{mode:"visible",children:n.children}),i.return=e,i.sibling=null,t!==null&&(c=e.deletions,c===null?(e.deletions=[t],e.flags|=16):c.push(t)),e.child=i,e.memoizedState=null,i}function lu(t,e){return e=tc({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function tc(t,e){return t=Bt(22,t,null,e),t.lanes=0,t}function mr(t,e,i){return Ci(e,t.child,null,i),t=lu(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function jo(t,e,i){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),Yr(t.return,e,i)}function pr(t,e,i,n,l,a){var c=t.memoizedState;c===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:i,tailMode:l,treeForkCount:a}:(c.isBackwards=e,c.rendering=null,c.renderingStartTime=0,c.last=n,c.tail=i,c.tailMode=l,c.treeForkCount=a)}function Pf(t,e,i){var n=e.pendingProps,l=n.revealOrder,a=n.tail;n=n.children;var c=tt.current,r=(c&2)!==0;if(r?(c=c&1|2,e.flags|=128):c&=1,Z(tt,c),dt(t,e,n,i),n=R?xl:0,!r&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&jo(t,i,e);else if(t.tag===19)jo(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"forwards":i=e.child;for(l=null;i!==null;)t=i.alternate,t!==null&&Ia(t)===null&&(l=i),i=i.sibling;i=l,i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),pr(e,!1,l,i,a,n);break;case"backwards":case"unstable_legacy-backwards":i=null,l=e.child;for(e.child=null;l!==null;){if(t=l.alternate,t!==null&&Ia(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}pr(e,!0,i,null,a,n);break;case"together":pr(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function Ce(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),li|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(Cn(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(y(153));if(e.child!==null){t=e.child,i=Ae(t,t.pendingProps),e.child=i;for(i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=Ae(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function ls(t,e){if((t.lanes&e)!==0)return!0;return t=t.dependencies,t!==null&&Ka(t)?!0:!1}function Rh(t,e,i){switch(e.tag){case 3:ja(e,e.stateNode.containerInfo),Ve(e,at,t.memoizedState.cache),Ni();break;case 27:case 5:Hr(e);break;case 4:ja(e,e.stateNode.containerInfo);break;case 10:Ve(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Pr(e),null;break;case 13:var n=e.memoizedState;if(n!==null){if(n.dehydrated!==null)return je(e),e.flags|=128,null;if((i&e.child.childLanes)!==0)return If(t,e,i);return je(e),t=Ce(t,e,i),t!==null?t.sibling:null}je(e);break;case 19:var l=(t.flags&128)!==0;if(n=(i&e.childLanes)!==0,n||(Cn(t,e,i,!1),n=(i&e.childLanes)!==0),l){if(n)return Pf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Z(tt,tt.current),n)break;else return null;case 22:return e.lanes=0,Wf(t,e,i,e.pendingProps);case 24:Ve(e,at,t.memoizedState.cache)}return Ce(t,e,i)}function _f(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)ct=!0;else{if(!ls(t,i)&&(e.flags&128)===0)return ct=!1,Rh(t,e,i);ct=(t.flags&131072)!==0?!0:!1}else ct=!1,R&&(e.flags&1048576)!==0&&lf(e,xl,e.index);switch(e.lanes=0,e.tag){case 16:t:{var n=e.pendingProps;if(t=vi(e.elementType),e.type=t,typeof t==="function")qu(t)?(n=Ti(t,n),e.tag=1,e=Lo(null,e,t,n,i)):(e.tag=0,e=nu(null,e,t,n,i));else{if(t!==void 0&&t!==null){var l=t.$$typeof;if(l===wu){e.tag=11,e=Oo(null,e,t,n,i);break t}else if(l===zu){e.tag=14,e=Mo(null,e,t,n,i);break t}}throw e=Ur(t)||t,Error(y(306,e,""))}}return e;case 0:return nu(t,e,e.type,e.pendingProps,i);case 1:return n=e.type,l=Ti(n,e.pendingProps),Lo(t,e,n,l,i);case 3:t:{if(ja(e,e.stateNode.containerInfo),t===null)throw Error(y(387));n=e.pendingProps;var a=e.memoizedState;l=a.element,Fr(t,e),ul(e,n,null,i);var c=e.memoizedState;if(n=c.cache,Ve(e,at,n),n!==a.cache&&Jr(e,[at],i,!0),rl(),n=c.element,a.isDehydrated)if(a={element:n,isDehydrated:!1,cache:c.cache},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){e=Vo(t,e,n,i);break t}else if(n!==l){l=Jt(Error(y(424)),e),yl(l),e=Vo(t,e,n,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}J=It(t.firstChild),mt=e,R=!0,We=null,Kt=!0,i=of(e,null,n,i);for(e.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling}else{if(Ni(),n===l){e=Ce(t,e,i);break t}dt(t,e,n,i)}e=e.child}return e;case 26:return Oa(t,e),t===null?(i=cd(e.type,null,e.pendingProps,null))?e.memoizedState=i:R||(i=e.type,t=e.pendingProps,n=uc(Fe.current).createElement(i),n[ft]=e,n[Et]=t,ht(n,i,t),st(n),e.stateNode=n):e.memoizedState=cd(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Hr(e),t===null&&R&&(n=e.stateNode=X0(e.type,e.pendingProps,Fe.current),mt=e,Kt=!0,l=J,ci(e.type)?(yu=l,J=It(n.firstChild)):J=l),dt(t,e,e.pendingProps.children,i),Oa(t,e),t===null&&(e.flags|=4194304),e.child;case 5:if(t===null&&R){if(l=n=J)n=sv(n,e.type,e.pendingProps,Kt),n!==null?(e.stateNode=n,mt=e,J=It(n.firstChild),Kt=!1,l=!0):l=!1;l||ii(e)}return Hr(e),l=e.type,a=e.pendingProps,c=t!==null?t.memoizedProps:null,n=a.children,vu(l,a)?n=null:c!==null&&vu(l,c)&&(e.flags|=32),e.memoizedState!==null&&(l=Yu(t,e,wh,null,null,i),El._currentValue=l),Oa(t,e),dt(t,e,n,i),e.child;case 6:if(t===null&&R){if(t=i=J)i=ov(i,e.pendingProps,Kt),i!==null?(e.stateNode=i,mt=e,J=null,t=!0):t=!1;t||ii(e)}return null;case 13:return If(t,e,i);case 4:return ja(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=Ci(e,null,n,i):dt(t,e,n,i),e.child;case 11:return Oo(t,e,e.type,e.pendingProps,i);case 7:return dt(t,e,e.pendingProps,i),e.child;case 8:return dt(t,e,e.pendingProps.children,i),e.child;case 12:return dt(t,e,e.pendingProps.children,i),e.child;case 10:return n=e.pendingProps,Ve(e,e.type,n.value),dt(t,e,n.children,i),e.child;case 9:return l=e.type._context,n=e.pendingProps.children,Ei(e),l=pt(l),n=n(l),e.flags|=1,dt(t,e,n,i),e.child;case 14:return Mo(t,e,e.type,e.pendingProps,i);case 15:return Ff(t,e,e.type,e.pendingProps,i);case 19:return Pf(t,e,i);case 31:return Mh(t,e,i);case 22:return Wf(t,e,i,e.pendingProps);case 24:return Ei(e),n=pt(at),t===null?(l=ju(),l===null&&(l=X,a=Vu(),l.pooledCache=a,a.refCount++,a!==null&&(l.pooledCacheLanes|=i),l=a),e.memoizedState={parent:n,cache:l},Gu(e),Ve(e,at,l)):((t.lanes&i)!==0&&(Fr(t,e),ul(e,null,null,i),rl()),l=t.memoizedState,a=e.memoizedState,l.parent!==n?(l={parent:n,cache:n},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Ve(e,at,n)):(n=a.cache,Ve(e,at,n),n!==l.cache&&Jr(e,[at],i,!0))),dt(t,e,e.pendingProps.children,i),e.child;case 29:throw e.pendingProps}throw Error(y(156,e.tag))}function fe(t){t.flags|=4}function hr(t,e,i,n,l){if(e=(t.mode&32)!==0)e=!1;if(e){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(S0())t.flags|=8192;else throw Ai=Fa,ku}else t.flags&=-16777217}function ko(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!J0(e))if(S0())t.flags|=8192;else throw Ai=Fa,ku}function ba(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?zd():536870912,t.lanes|=e,An|=e)}function Zn(t,e){if(!R)switch(t.tailMode){case"hidden":e=t.tail;for(var i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null;break;case"collapsed":i=t.tail;for(var n=null;i!==null;)i.alternate!==null&&(n=i),i=i.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function Y(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,n=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,n|=l.subtreeFlags&65011712,n|=l.flags&65011712,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=n,t.childLanes=i,e}function qh(t,e,i){var n=e.pendingProps;switch(Lu(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Y(e),null;case 1:return Y(e),null;case 3:if(i=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Se(at),hn(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),t===null||t.child===null)Zi(e)?fe(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,cr());return Y(e),null;case 26:var{type:l,memoizedState:a}=e;return t===null?(fe(e),a!==null?(Y(e),ko(e,a)):(Y(e),hr(e,l,null,n,i))):a?a!==t.memoizedState?(fe(e),Y(e),ko(e,a)):(Y(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&fe(e),Y(e),hr(e,l,t,n,i)),null;case 27:if(ka(e),i=Fe.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&fe(e);else{if(!n){if(e.stateNode===null)throw Error(y(166));return Y(e),null}t=re.current,Zi(e)?vo(e,t):(t=X0(l,n,i),e.stateNode=t,fe(e))}return Y(e),null;case 5:if(ka(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&fe(e);else{if(!n){if(e.stateNode===null)throw Error(y(166));return Y(e),null}if(a=re.current,Zi(e))vo(e,a);else{var c=uc(Fe.current);switch(a){case 1:a=c.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:a=c.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":a=c.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":a=c.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":a=c.createElement("div"),a.innerHTML="<script></script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof n.is==="string"?c.createElement("select",{is:n.is}):c.createElement("select"),n.multiple?a.multiple=!0:n.size&&(a.size=n.size);break;default:a=typeof n.is==="string"?c.createElement(l,{is:n.is}):c.createElement(l)}}a[ft]=e,a[Et]=n;t:for(c=e.child;c!==null;){if(c.tag===5||c.tag===6)a.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===e)break t;for(;c.sibling===null;){if(c.return===null||c.return===e)break t;c=c.return}c.sibling.return=c.return,c=c.sibling}e.stateNode=a;t:switch(ht(a,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break t;case"img":n=!0;break t;default:n=!1}n&&fe(e)}}return Y(e),hr(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&fe(e);else{if(typeof n!=="string"&&e.stateNode===null)throw Error(y(166));if(t=Fe.current,Zi(e)){if(t=e.stateNode,i=e.memoizedProps,n=null,l=mt,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}t[ft]=e,t=t.nodeValue===i||n!==null&&n.suppressHydrationWarning===!0||V0(t.nodeValue,i)?!0:!1,t||ii(e,!0)}else t=uc(t).createTextNode(n),t[ft]=e,e.stateNode=t}return Y(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(n=Zi(e),i!==null){if(t===null){if(!n)throw Error(y(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(y(557));t[ft]=e}else Ni(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Y(e),t=!1}else i=cr(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t){if(e.flags&256)return Ut(e),e;return Ut(e),null}if((e.flags&128)!==0)throw Error(y(558))}return Y(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Zi(e),n!==null&&n.dehydrated!==null){if(t===null){if(!l)throw Error(y(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(y(317));l[ft]=e}else Ni(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Y(e),l=!1}else l=cr(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l){if(e.flags&256)return Ut(e),e;return Ut(e),null}}if(Ut(e),(e.flags&128)!==0)return e.lanes=i,e;return i=n!==null,t=t!==null&&t.memoizedState!==null,i&&(n=e.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==l&&(n.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),ba(e,e.updateQueue),Y(e),null;case 4:return hn(),t===null&&Q0(e.stateNode.containerInfo),Y(e),null;case 10:return Se(e.type),Y(e),null;case 19:if(ot(tt),n=e.memoizedState,n===null)return Y(e),null;if(l=(e.flags&128)!==0,a=n.rendering,a===null)if(l)Zn(n,!1);else{if(_!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(a=Ia(t),a!==null){e.flags|=128,Zn(n,!1),t=a.updateQueue,e.updateQueue=t,ba(e,t),e.subtreeFlags=0,t=i;for(i=e.child;i!==null;)ef(i,t),i=i.sibling;return Z(tt,tt.current&1|2),R&&ve(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&Ot()>ic&&(e.flags|=128,l=!0,Zn(n,!1),e.lanes=4194304)}else{if(!l)if(t=Ia(a),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,ba(e,t),Zn(n,!0),n.tail===null&&n.tailMode==="hidden"&&!a.alternate&&!R)return Y(e),null}else 2*Ot()-n.renderingStartTime>ic&&i!==536870912&&(e.flags|=128,l=!0,Zn(n,!1),e.lanes=4194304);n.isBackwards?(a.sibling=e.child,e.child=a):(t=n.last,t!==null?t.sibling=a:e.child=a,n.last=a)}if(n.tail!==null)return t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Ot(),t.sibling=null,i=tt.current,Z(tt,l?i&1|2:i&1),R&&ve(e,n.treeForkCount),t;return Y(e),null;case 22:case 23:return Ut(e),Xu(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(i&536870912)!==0&&(e.flags&128)===0&&(Y(e),e.subtreeFlags&6&&(e.flags|=8192)):Y(e),i=e.updateQueue,i!==null&&ba(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==i&&(e.flags|=2048),t!==null&&ot(yi),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Se(at),Y(e),null;case 25:return null;case 30:return null}throw Error(y(156,e.tag))}function Qh(t,e){switch(Lu(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Se(at),hn(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return ka(e),null;case 31:if(e.memoizedState!==null){if(Ut(e),e.alternate===null)throw Error(y(340));Ni()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ut(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(y(340));Ni()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ot(tt),null;case 4:return hn(),null;case 10:return Se(e.type),null;case 22:case 23:return Ut(e),Xu(),t!==null&&ot(yi),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Se(at),null;case 25:return null;default:return null}}function $f(t,e){switch(Lu(e),e.tag){case 3:Se(at),hn();break;case 26:case 27:case 5:ka(e);break;case 4:hn();break;case 31:e.memoizedState!==null&&Ut(e);break;case 13:Ut(e);break;case 19:ot(tt);break;case 10:Se(e.type);break;case 22:case 23:Ut(e),Xu(),t!==null&&ot(yi);break;case 24:Se(at)}}function Ql(t,e){try{var i=e.updateQueue,n=i!==null?i.lastEffect:null;if(n!==null){var l=n.next;i=l;do{if((i.tag&t)===t){n=void 0;var a=i.create,c=i.inst;n=a(),c.destroy=n}i=i.next}while(i!==l)}}catch(r){j(e,e.return,r)}}function ni(t,e,i){try{var n=e.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var a=l.next;n=a;do{if((n.tag&t)===t){var c=n.inst,r=c.destroy;if(r!==void 0){c.destroy=void 0,l=e;var s=i,p=r;try{p()}catch(v){j(l,s,v)}}}n=n.next}while(n!==a)}}catch(v){j(e,e.return,v)}}function t0(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{ff(e,i)}catch(n){j(t,t.return,n)}}}function e0(t,e,i){i.props=Ti(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(n){j(t,e,n)}}function ol(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:n=t.stateNode;break;default:n=t.stateNode}typeof i==="function"?t.refCleanup=i(n):i.current=n}}catch(l){j(t,e,l)}}function ce(t,e){var i=t.ref,n=t.refCleanup;if(i!==null)if(typeof n==="function")try{n()}catch(l){j(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i==="function")try{i(null)}catch(l){j(t,e,l)}else i.current=null}function i0(t){var{type:e,memoizedProps:i,stateNode:n}=t;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&n.focus();break t;case"img":i.src?n.src=i.src:i.srcSet&&(n.srcset=i.srcSet)}}catch(l){j(t,t.return,l)}}function vr(t,e,i){try{var n=t.stateNode;nv(n,t.type,i,e),n[Et]=e}catch(l){j(t,t.return,l)}}function n0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ci(t.type)||t.tag===4}function gr(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||n0(t.return))return null;t=t.return}t.sibling.return=t.return;for(t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ci(t.type))continue t;if(t.flags&2)continue t;if(t.child===null||t.tag===4)continue t;else t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function au(t,e,i){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(t,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(t),i=i._reactRootContainer,i!==null&&i!==void 0||e.onclick!==null||(e.onclick=xe));else if(n!==4&&(n===27&&ci(t.type)&&(i=t.stateNode,e=null),t=t.child,t!==null))for(au(t,e,i),t=t.sibling;t!==null;)au(t,e,i),t=t.sibling}function ec(t,e,i){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?i.insertBefore(t,e):i.appendChild(t);else if(n!==4&&(n===27&&ci(t.type)&&(i=t.stateNode),t=t.child,t!==null))for(ec(t,e,i),t=t.sibling;t!==null;)ec(t,e,i),t=t.sibling}function l0(t){var{stateNode:e,memoizedProps:i}=t;try{for(var n=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);ht(e,n,i),e[ft]=t,e[Et]=i}catch(a){j(t,t.return,a)}}var ge=!1,lt=!1,br=!1,Go=typeof WeakSet==="function"?WeakSet:Set,ut=null;function Lh(t,e){if(t=t.containerInfo,pu=fc,t=Kd(t),Ou(t)){if("selectionStart"in t)var i={start:t.selectionStart,end:t.selectionEnd};else t:{i=(i=t.ownerDocument)&&i.defaultView||window;var n=i.getSelection&&i.getSelection();if(n&&n.rangeCount!==0){i=n.anchorNode;var l=n.anchorOffset,a=n.focusNode;n=n.focusOffset;try{i.nodeType,a.nodeType}catch(z){i=null;break t}var c=0,r=-1,s=-1,p=0,v=0,g=t,m=null;e:for(;;){for(var b;;){if(g!==i||l!==0&&g.nodeType!==3||(r=c+l),g!==a||n!==0&&g.nodeType!==3||(s=c+n),g.nodeType===3&&(c+=g.nodeValue.length),(b=g.firstChild)===null)break;m=g,g=b}for(;;){if(g===t)break e;if(m===i&&++p===l&&(r=c),m===a&&++v===n&&(s=c),(b=g.nextSibling)!==null)break;g=m,m=g.parentNode}g=b}i=r===-1||s===-1?null:{start:r,end:s}}else i=null}i=i||{start:0,end:0}}else i=null;hu={focusedElem:t,selectionRange:i},fc=!1;for(ut=e;ut!==null;)if(e=ut,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ut=t;else for(;ut!==null;){switch(e=ut,a=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(i=0;i<t.length;i++)l=t[i],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&a!==null){t=void 0,i=e,l=a.memoizedProps,a=a.memoizedState,n=i.stateNode;try{var A=Ti(i.type,l);t=n.getSnapshotBeforeUpdate(A,a),n.__reactInternalSnapshotBeforeUpdate=t}catch(z){j(i,i.return,z)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,i=t.nodeType,i===9)gu(t);else if(i===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":gu(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(y(163))}if(t=e.sibling,t!==null){t.return=e.return,ut=t;break}ut=e.return}}function a0(t,e,i){var n=i.flags;switch(i.tag){case 0:case 11:case 15:pe(t,i),n&4&&Ql(5,i);break;case 1:if(pe(t,i),n&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(c){j(i,i.return,c)}else{var l=Ti(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(c){j(i,i.return,c)}}n&64&&t0(i),n&512&&ol(i,i.return);break;case 3:if(pe(t,i),n&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{ff(t,e)}catch(c){j(i,i.return,c)}}break;case 27:e===null&&n&4&&l0(i);case 26:case 5:pe(t,i),e===null&&n&4&&i0(i),n&512&&ol(i,i.return);break;case 12:pe(t,i);break;case 31:pe(t,i),n&4&&u0(t,i);break;case 13:pe(t,i),n&4&&s0(t,i),n&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=Kh.bind(null,i),dv(t,i))));break;case 22:if(n=i.memoizedState!==null||ge,!n){e=e!==null&&e.memoizedState!==null||lt,l=ge;var a=lt;ge=n,(lt=e)&&!a?he(t,i,(i.subtreeFlags&8772)!==0):pe(t,i),ge=l,lt=a}break;case 30:break;default:pe(t,i)}}function c0(t){var e=t.alternate;e!==null&&(t.alternate=null,c0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Cu(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var W=null,wt=!1;function me(t,e,i){for(i=i.child;i!==null;)r0(t,e,i),i=i.sibling}function r0(t,e,i){if(Mt&&typeof Mt.onCommitFiberUnmount==="function")try{Mt.onCommitFiberUnmount(Ul,i)}catch(a){}switch(i.tag){case 26:lt||ce(i,e),me(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:lt||ce(i,e);var n=W,l=wt;ci(i.type)&&(W=i.stateNode,wt=!1),me(t,e,i),pl(i.stateNode),W=n,wt=l;break;case 5:lt||ce(i,e);case 6:if(n=W,l=wt,W=null,me(t,e,i),W=n,wt=l,W!==null)if(wt)try{(W.nodeType===9?W.body:W.nodeName==="HTML"?W.ownerDocument.body:W).removeChild(i.stateNode)}catch(a){j(i,e,a)}else try{W.removeChild(i.stateNode)}catch(a){j(i,e,a)}break;case 18:W!==null&&(wt?(t=W,ed(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Nn(t)):ed(W,i.stateNode));break;case 4:n=W,l=wt,W=i.stateNode.containerInfo,wt=!0,me(t,e,i),W=n,wt=l;break;case 0:case 11:case 14:case 15:ni(2,i,e),lt||ni(4,i,e),me(t,e,i);break;case 1:lt||(ce(i,e),n=i.stateNode,typeof n.componentWillUnmount==="function"&&e0(i,e,n)),me(t,e,i);break;case 21:me(t,e,i);break;case 22:lt=(n=lt)||i.memoizedState!==null,me(t,e,i),lt=n;break;default:me(t,e,i)}}function u0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Nn(t)}catch(i){j(e,e.return,i)}}}function s0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Nn(t)}catch(i){j(e,e.return,i)}}function Vh(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Go),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Go),e;default:throw Error(y(435,t.tag))}}function xa(t,e){var i=Vh(t);e.forEach(function(n){if(!i.has(n)){i.add(n);var l=Fh.bind(null,t,n);n.then(l,l)}})}function At(t,e){var i=e.deletions;if(i!==null)for(var n=0;n<i.length;n++){var l=i[n],a=t,c=e,r=c;t:for(;r!==null;){switch(r.tag){case 27:if(ci(r.type)){W=r.stateNode,wt=!1;break t}break;case 5:W=r.stateNode,wt=!1;break t;case 3:case 4:W=r.stateNode.containerInfo,wt=!0;break t}r=r.return}if(W===null)throw Error(y(160));r0(a,c,l),W=null,wt=!1,a=l.alternate,a!==null&&(a.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)o0(e,t),e=e.sibling}var te=null;function o0(t,e){var i=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:At(e,t),St(t),n&4&&(ni(3,t,t.return),Ql(3,t),ni(5,t,t.return));break;case 1:At(e,t),St(t),n&512&&(lt||i===null||ce(i,i.return)),n&64&&ge&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:var l=te;if(At(e,t),St(t),n&512&&(lt||i===null||ce(i,i.return)),n&4){var a=i!==null?i.memoizedState:null;if(n=t.memoizedState,i===null)if(n===null)if(t.stateNode===null){t:{n=t.type,i=t.memoizedProps,l=l.ownerDocument||l;e:switch(n){case"title":if(a=l.getElementsByTagName("title")[0],!a||a[Ol]||a[ft]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))a=l.createElement(n),l.head.insertBefore(a,l.querySelector("head > title"));ht(a,n,i),a[ft]=t,st(a),n=a;break t;case"link":var c=ud("link","href",l).get(n+(i.href||""));if(c){for(var r=0;r<c.length;r++)if(a=c[r],a.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&a.getAttribute("rel")===(i.rel==null?null:i.rel)&&a.getAttribute("title")===(i.title==null?null:i.title)&&a.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(r,1);break e}}a=l.createElement(n),ht(a,n,i),l.head.appendChild(a);break;case"meta":if(c=ud("meta","content",l).get(n+(i.content||""))){for(r=0;r<c.length;r++)if(a=c[r],a.getAttribute("content")===(i.content==null?null:""+i.content)&&a.getAttribute("name")===(i.name==null?null:i.name)&&a.getAttribute("property")===(i.property==null?null:i.property)&&a.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&a.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(r,1);break e}}a=l.createElement(n),ht(a,n,i),l.head.appendChild(a);break;default:throw Error(y(468,n))}a[ft]=t,st(a),n=a}t.stateNode=n}else sd(l,t.type,t.stateNode);else t.stateNode=rd(l,n,t.memoizedProps);else a!==n?(a===null?i.stateNode!==null&&(i=i.stateNode,i.parentNode.removeChild(i)):a.count--,n===null?sd(l,t.type,t.stateNode):rd(l,n,t.memoizedProps)):n===null&&t.stateNode!==null&&vr(t,t.memoizedProps,i.memoizedProps)}break;case 27:At(e,t),St(t),n&512&&(lt||i===null||ce(i,i.return)),i!==null&&n&4&&vr(t,t.memoizedProps,i.memoizedProps);break;case 5:if(At(e,t),St(t),n&512&&(lt||i===null||ce(i,i.return)),t.flags&32){l=t.stateNode;try{gn(l,"")}catch(A){j(t,t.return,A)}}n&4&&t.stateNode!=null&&(l=t.memoizedProps,vr(t,l,i!==null?i.memoizedProps:l)),n&1024&&(br=!0);break;case 6:if(At(e,t),St(t),n&4){if(t.stateNode===null)throw Error(y(162));n=t.memoizedProps,i=t.stateNode;try{i.nodeValue=n}catch(A){j(t,t.return,A)}}break;case 3:if(qa=null,l=te,te=sc(e.containerInfo),At(e,t),te=l,St(t),n&4&&i!==null&&i.memoizedState.isDehydrated)try{Nn(e.containerInfo)}catch(A){j(t,t.return,A)}br&&(br=!1,d0(t));break;case 4:n=te,te=sc(t.stateNode.containerInfo),At(e,t),St(t),te=n;break;case 12:At(e,t),St(t);break;case 31:At(e,t),St(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xa(t,n)));break;case 13:At(e,t),St(t),t.child.flags&8192&&t.memoizedState!==null!==(i!==null&&i.memoizedState!==null)&&(Ec=Ot()),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xa(t,n)));break;case 22:l=t.memoizedState!==null;var s=i!==null&&i.memoizedState!==null,p=ge,v=lt;if(ge=p||l,lt=v||s,At(e,t),lt=v,ge=p,St(t),n&8192)t:for(e=t.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(i===null||s||ge||lt||gi(t)),i=null,e=t;;){if(e.tag===5||e.tag===26){if(i===null){s=i=e;try{if(a=s.stateNode,l)c=a.style,typeof c.setProperty==="function"?c.setProperty("display","none","important"):c.display="none";else{r=s.stateNode;var g=s.memoizedProps.style,m=g!==void 0&&g!==null&&g.hasOwnProperty("display")?g.display:null;r.style.display=m==null||typeof m==="boolean"?"":(""+m).trim()}}catch(A){j(s,s.return,A)}}}else if(e.tag===6){if(i===null){s=e;try{s.stateNode.nodeValue=l?"":s.memoizedProps}catch(A){j(s,s.return,A)}}}else if(e.tag===18){if(i===null){s=e;try{var b=s.stateNode;l?id(b,!0):id(s.stateNode,!1)}catch(A){j(s,s.return,A)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;i===e&&(i=null),e=e.return}i===e&&(i=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=t.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,xa(t,i))));break;case 19:At(e,t),St(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xa(t,n)));break;case 30:break;case 21:break;default:At(e,t),St(t)}}function St(t){var e=t.flags;if(e&2){try{for(var i,n=t.return;n!==null;){if(n0(n)){i=n;break}n=n.return}if(i==null)throw Error(y(160));switch(i.tag){case 27:var l=i.stateNode,a=gr(t);ec(t,a,l);break;case 5:var c=i.stateNode;i.flags&32&&(gn(c,""),i.flags&=-33);var r=gr(t);ec(t,r,c);break;case 3:case 4:var s=i.stateNode.containerInfo,p=gr(t);au(t,p,s);break;default:throw Error(y(161))}}catch(v){j(t,t.return,v)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function d0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;d0(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function pe(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)a0(t,e.alternate,e),e=e.sibling}function gi(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:ni(4,e,e.return),gi(e);break;case 1:ce(e,e.return);var i=e.stateNode;typeof i.componentWillUnmount==="function"&&e0(e,e.return,i),gi(e);break;case 27:pl(e.stateNode);case 26:case 5:ce(e,e.return),gi(e);break;case 22:e.memoizedState===null&&gi(e);break;case 30:gi(e);break;default:gi(e)}t=t.sibling}}function he(t,e,i){i=i&&(e.subtreeFlags&8772)!==0;for(e=e.child;e!==null;){var n=e.alternate,l=t,a=e,c=a.flags;switch(a.tag){case 0:case 11:case 15:he(l,a,i),Ql(4,a);break;case 1:if(he(l,a,i),n=a,l=n.stateNode,typeof l.componentDidMount==="function")try{l.componentDidMount()}catch(p){j(n,n.return,p)}if(n=a,l=n.updateQueue,l!==null){var r=n.stateNode;try{var s=l.shared.hiddenCallbacks;if(s!==null)for(l.shared.hiddenCallbacks=null,l=0;l<s.length;l++)df(s[l],r)}catch(p){j(n,n.return,p)}}i&&c&64&&t0(a),ol(a,a.return);break;case 27:l0(a);case 26:case 5:he(l,a,i),i&&n===null&&c&4&&i0(a),ol(a,a.return);break;case 12:he(l,a,i);break;case 31:he(l,a,i),i&&c&4&&u0(l,a);break;case 13:he(l,a,i),i&&c&4&&s0(l,a);break;case 22:a.memoizedState===null&&he(l,a,i),ol(a,a.return);break;case 30:break;default:he(l,a,i)}e=e.sibling}}function as(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Rl(i))}function cs(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Rl(t))}function $t(t,e,i,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)f0(t,e,i,n),e=e.sibling}function f0(t,e,i,n){var l=e.flags;switch(e.tag){case 0:case 11:case 15:$t(t,e,i,n),l&2048&&Ql(9,e);break;case 1:$t(t,e,i,n);break;case 3:$t(t,e,i,n),l&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Rl(t)));break;case 12:if(l&2048){$t(t,e,i,n),t=e.stateNode;try{var a=e.memoizedProps,c=a.id,r=a.onPostCommit;typeof r==="function"&&r(c,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(s){j(e,e.return,s)}}else $t(t,e,i,n);break;case 31:$t(t,e,i,n);break;case 13:$t(t,e,i,n);break;case 23:break;case 22:a=e.stateNode,c=e.alternate,e.memoizedState!==null?a._visibility&2?$t(t,e,i,n):dl(t,e):a._visibility&2?$t(t,e,i,n):(a._visibility|=2,Ji(t,e,i,n,(e.subtreeFlags&10256)!==0||!1)),l&2048&&as(c,e);break;case 24:$t(t,e,i,n),l&2048&&cs(e.alternate,e);break;default:$t(t,e,i,n)}}function Ji(t,e,i,n,l){l=l&&((e.subtreeFlags&10256)!==0||!1);for(e=e.child;e!==null;){var a=t,c=e,r=i,s=n,p=c.flags;switch(c.tag){case 0:case 11:case 15:Ji(a,c,r,s,l),Ql(8,c);break;case 23:break;case 22:var v=c.stateNode;c.memoizedState!==null?v._visibility&2?Ji(a,c,r,s,l):dl(a,c):(v._visibility|=2,Ji(a,c,r,s,l)),l&&p&2048&&as(c.alternate,c);break;case 24:Ji(a,c,r,s,l),l&&p&2048&&cs(c.alternate,c);break;default:Ji(a,c,r,s,l)}e=e.sibling}}function dl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,n=e,l=n.flags;switch(n.tag){case 22:dl(i,n),l&2048&&as(n.alternate,n);break;case 24:dl(i,n),l&2048&&cs(n.alternate,n);break;default:dl(i,n)}e=e.sibling}}var $n=8192;function Yi(t,e,i){if(t.subtreeFlags&$n)for(t=t.child;t!==null;)m0(t,e,i),t=t.sibling}function m0(t,e,i){switch(t.tag){case 26:Yi(t,e,i),t.flags&$n&&t.memoizedState!==null&&wv(i,te,t.memoizedState,t.memoizedProps);break;case 5:Yi(t,e,i);break;case 3:case 4:var n=te;te=sc(t.stateNode.containerInfo),Yi(t,e,i),te=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=$n,$n=16777216,Yi(t,e,i),$n=n):Yi(t,e,i));break;default:Yi(t,e,i)}}function p0(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Yn(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var n=e[i];ut=n,v0(n,t)}p0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)h0(t),t=t.sibling}function h0(t){switch(t.tag){case 0:case 11:case 15:Yn(t),t.flags&2048&&ni(9,t,t.return);break;case 3:Yn(t);break;case 12:Yn(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Ma(t)):Yn(t);break;default:Yn(t)}}function Ma(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var n=e[i];ut=n,v0(n,t)}p0(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ni(8,e,e.return),Ma(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,Ma(e));break;default:Ma(e)}t=t.sibling}}function v0(t,e){for(;ut!==null;){var i=ut;switch(i.tag){case 0:case 11:case 15:ni(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var n=i.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Rl(i.memoizedState.cache)}if(n=i.child,n!==null)n.return=i,ut=n;else t:for(i=t;ut!==null;){n=ut;var l=n.sibling,a=n.return;if(c0(n),n===i){ut=null;break t}if(l!==null){l.return=a,ut=l;break t}ut=a}}}var jh={getCacheForType:function(t){var e=pt(at),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return pt(at).controller.signal}},kh=typeof WeakMap==="function"?WeakMap:Map,Q=0,X=null,H=null,M=0,V=0,Tt=null,Ye=!1,Tn=!1,rs=!1,De=0,_=0,li=0,zi=0,us=0,Ht=0,An=0,fl=null,zt=null,cu=!1,Ec=0,g0=0,ic=1/0,nc=null,Ie=null,rt=0,Pe=null,Sn=null,we=0,ru=0,uu=null,b0=null,ml=0,su=null;function Wt(){return(Q&2)!==0&&M!==0?M&-M:E.T!==null?os():Td()}function x0(){if(Ht===0)if((M&536870912)===0||R){var t=da;da<<=1,(da&3932160)===0&&(da=262144),Ht=t}else Ht=536870912;return t=Qt.current,t!==null&&(t.flags|=32),Ht}function Nt(t,e,i){if(t===X&&(V===2||V===9)||t.cancelPendingCommit!==null)wn(t,0),Je(t,M,Ht,!1);if(hc(t,i),(Q&2)===0||t!==X)t===X&&((Q&2)===0&&(zi|=i),_===4&&Je(t,M,Ht,!1)),Te(t)}function y0(t,e,i){if((Q&6)!==0)throw Error(y(327));var n=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Bl(t,e),l=n?Zh(t,e):xr(t,e,!0),a=n;do{if(l===0){Tn&&!n&&Je(t,e,0,!1);break}else{if(i=t.current.alternate,a&&!Gh(i)){l=xr(t,e,!1),a=!1;continue}if(l===2){if(a=e,t.errorRecoveryDisabledLanes&a)var c=0;else c=t.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){e=c;t:{var r=t;l=fl;var s=r.current.memoizedState.isDehydrated;if(s&&(wn(r,c).flags|=256),c=xr(r,c,!1),c!==2){if(rs&&!s){r.errorRecoveryDisabledLanes|=a,zi|=a,l=4;break t}a=zt,zt=l,a!==null&&(zt===null?zt=a:zt.push.apply(zt,a))}l=c}if(a=!1,l!==2)continue}}if(l===1){wn(t,0),Je(t,e,0,!0);break}t:{switch(n=t,a=l,a){case 0:case 1:throw Error(y(345));case 4:if((e&4194048)!==e)break;case 6:Je(n,e,Ht,!Ye);break t;case 2:zt=null;break;case 3:case 5:break;default:throw Error(y(329))}if((e&62914560)===e&&(l=Ec+300-Ot(),10<l)){if(Je(n,e,Ht,!Ye),pc(n,0,!0)!==0)break t;we=e,n.timeoutHandle=k0(Xo.bind(null,n,i,zt,nc,cu,e,Ht,zi,An,Ye,a,"Throttled",-0,0),l);break t}Xo(n,i,zt,nc,cu,e,Ht,zi,An,Ye,a,null,-0,0)}}break}while(1);Te(t)}function Xo(t,e,i,n,l,a,c,r,s,p,v,g,m,b){if(t.timeoutHandle=-1,g=e.subtreeFlags,g&8192||(g&16785408)===16785408){g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:xe},m0(e,a,g);var A=(a&62914560)===a?Ec-Ot():(a&4194048)===a?g0-Ot():0;if(A=zv(g,A),A!==null){we=a,t.cancelPendingCommit=A(Yo.bind(null,t,e,a,i,n,l,c,r,s,v,g,null,m,b)),Je(t,a,c,!p);return}}Yo(t,e,a,i,n,l,c,r,s)}function Gh(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var n=0;n<i.length;n++){var l=i[n],a=l.getSnapshot;l=l.value;try{if(!qt(a(),l))return!1}catch(c){return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Je(t,e,i,n){e&=~us,e&=~zi,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var l=e;0<l;){var a=31-Rt(l),c=1<<a;n[a]=-1,l&=~c}i!==0&&Nd(t,i,e)}function Cc(){return(Q&6)===0?(Ll(0,!1),!1):!0}function ss(){if(H!==null){if(V===0)var t=H.return;else t=H,ye=Mi=null,Fu(t),fn=null,Al=0,t=H;for(;t!==null;)$f(t.alternate,t),t=t.return;H=null}}function wn(t,e){var i=t.timeoutHandle;i!==-1&&(t.timeoutHandle=-1,cv(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),we=0,ss(),X=t,H=i=Ae(t.current,null),M=e,V=0,Tt=null,Ye=!1,Tn=Bl(t,e),rs=!1,An=Ht=us=zi=li=_=0,zt=fl=null,cu=!1,(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var l=31-Rt(n),a=1<<l;e|=t[l],n&=~a}return De=e,xc(),i}function A0(t,e){T=null,E.H=wl,e===Dn||e===Ac?(e=Ao(),V=3):e===ku?(e=Ao(),V=4):V=e===ns?8:e!==null&&typeof e==="object"&&typeof e.then==="function"?6:1,Tt=e,H===null&&(_=1,$a(t,Jt(e,t.current)))}function S0(){var t=Qt.current;return t===null?!0:(M&4194048)===M?Ft===null?!0:!1:(M&62914560)===M||(M&536870912)!==0?t===Ft:!1}function w0(){var t=E.H;return E.H=wl,t===null?wl:t}function z0(){var t=E.A;return E.A=jh,t}function lc(){_=4,Ye||(M&4194048)!==M&&Qt.current!==null||(Tn=!0),(li&134217727)===0&&(zi&134217727)===0||X===null||Je(X,M,Ht,!1)}function xr(t,e,i){var n=Q;Q|=2;var l=w0(),a=z0();if(X!==t||M!==e)nc=null,wn(t,e);e=!1;var c=_;t:do try{if(V!==0&&H!==null){var r=H,s=Tt;switch(V){case 8:ss(),c=6;break t;case 3:case 2:case 9:case 6:Qt.current===null&&(e=!0);var p=V;if(V=0,Tt=null,rn(t,r,s,p),i&&Tn){c=0;break t}break;default:p=V,V=0,Tt=null,rn(t,r,s,p)}}Xh(),c=_;break}catch(v){A0(t,v)}while(1);return e&&t.shellSuspendCounter++,ye=Mi=null,Q=n,E.H=l,E.A=a,H===null&&(X=null,M=0,xc()),c}function Xh(){for(;H!==null;)N0(H)}function Zh(t,e){var i=Q;Q|=2;var n=w0(),l=z0();X!==t||M!==e?(nc=null,ic=Ot()+500,wn(t,e)):Tn=Bl(t,e);t:do try{if(V!==0&&H!==null){e=H;var a=Tt;e:switch(V){case 1:V=0,Tt=null,rn(t,e,a,1);break;case 2:case 9:if(yo(a)){V=0,Tt=null,Zo(e);break}e=function(){V!==2&&V!==9||X!==t||(V=7),Te(t)},a.then(e,e);break t;case 3:V=7;break t;case 4:V=5;break t;case 7:yo(a)?(V=0,Tt=null,Zo(e)):(V=0,Tt=null,rn(t,e,a,7));break;case 5:var c=null;switch(H.tag){case 26:c=H.memoizedState;case 5:case 27:var r=H;if(c?J0(c):r.stateNode.complete){V=0,Tt=null;var s=r.sibling;if(s!==null)H=s;else{var p=r.return;p!==null?(H=p,Dc(p)):H=null}break e}}V=0,Tt=null,rn(t,e,a,5);break;case 6:V=0,Tt=null,rn(t,e,a,6);break;case 8:ss(),_=6;break t;default:throw Error(y(462))}}Yh();break}catch(v){A0(t,v)}while(1);if(ye=Mi=null,E.H=n,E.A=l,Q=i,H!==null)return 0;return X=null,M=0,xc(),_}function Yh(){for(;H!==null&&!dp();)N0(H)}function N0(t){var e=_f(t.alternate,t,De);t.memoizedProps=t.pendingProps,e===null?Dc(t):H=e}function Zo(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=Qo(i,e,e.pendingProps,e.type,void 0,M);break;case 11:e=Qo(i,e,e.pendingProps,e.type.render,e.ref,M);break;case 5:Fu(e);default:$f(i,e),e=H=ef(e,De),e=_f(i,e,De)}t.memoizedProps=t.pendingProps,e===null?Dc(t):H=e}function rn(t,e,i,n){ye=Mi=null,Fu(e),fn=null,Al=0;var l=e.return;try{if(Oh(t,l,e,i,M)){_=1,$a(t,Jt(i,t.current)),H=null;return}}catch(a){if(l!==null)throw H=l,a;_=1,$a(t,Jt(i,t.current)),H=null;return}if(e.flags&32768){if(R||n===1)t=!0;else if(Tn||(M&536870912)!==0)t=!1;else if(Ye=t=!0,n===2||n===9||n===3||n===6)n=Qt.current,n!==null&&n.tag===13&&(n.flags|=16384);E0(e,t)}else Dc(e)}function Dc(t){var e=t;do{if((e.flags&32768)!==0){E0(e,Ye);return}t=e.return;var i=qh(e.alternate,e,De);if(i!==null){H=i;return}if(e=e.sibling,e!==null){H=e;return}H=e=t}while(e!==null);_===0&&(_=5)}function E0(t,e){do{var i=Qh(t.alternate,t);if(i!==null){i.flags&=32767,H=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){H=t;return}H=t=i}while(t!==null);_=6,H=null}function Yo(t,e,i,n,l,a,c,r,s){t.cancelPendingCommit=null;do Tc();while(rt!==0);if((Q&6)!==0)throw Error(y(327));if(e!==null){if(e===t.current)throw Error(y(177));if(a=e.lanes|e.childLanes,a|=Mu,Ap(t,i,a,c,r,s),t===X&&(H=X=null,M=0),Sn=e,Pe=t,we=i,ru=a,uu=l,b0=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Wh(Ga,function(){return B0(),null})):(t.callbackNode=null,t.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=E.T,E.T=null,l=L.p,L.p=2,c=Q,Q|=4;try{Lh(t,e,i)}finally{Q=c,L.p=l,E.T=n}}rt=1,C0(),D0(),T0()}}function C0(){if(rt===1){rt=0;var t=Pe,e=Sn,i=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||i){i=E.T,E.T=null;var n=L.p;L.p=2;var l=Q;Q|=4;try{o0(e,t);var a=hu,c=Kd(t.containerInfo),{focusedElem:r,selectionRange:s}=a;if(c!==r&&r&&r.ownerDocument&&Jd(r.ownerDocument.documentElement,r)){if(s!==null&&Ou(r)){var{start:p,end:v}=s;if(v===void 0&&(v=p),"selectionStart"in r)r.selectionStart=p,r.selectionEnd=Math.min(v,r.value.length);else{var g=r.ownerDocument||document,m=g&&g.defaultView||window;if(m.getSelection){var b=m.getSelection(),A=r.textContent.length,z=Math.min(s.start,A),D=s.end===void 0?z:Math.min(s.end,A);!b.extend&&z>D&&(c=D,D=z,z=c);var o=mo(r,z),d=mo(r,D);if(o&&d&&(b.rangeCount!==1||b.anchorNode!==o.node||b.anchorOffset!==o.offset||b.focusNode!==d.node||b.focusOffset!==d.offset)){var h=g.createRange();h.setStart(o.node,o.offset),b.removeAllRanges(),z>D?(b.addRange(h),b.extend(d.node,d.offset)):(h.setEnd(d.node,d.offset),b.addRange(h))}}}}g=[];for(b=r;b=b.parentNode;)b.nodeType===1&&g.push({element:b,left:b.scrollLeft,top:b.scrollTop});typeof r.focus==="function"&&r.focus();for(r=0;r<g.length;r++){var x=g[r];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}fc=!!pu,hu=pu=null}finally{Q=l,L.p=n,E.T=i}}t.current=e,rt=2}}function D0(){if(rt===2){rt=0;var t=Pe,e=Sn,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=E.T,E.T=null;var n=L.p;L.p=2;var l=Q;Q|=4;try{a0(t,e.alternate,e)}finally{Q=l,L.p=n,E.T=i}}rt=3}}function T0(){if(rt===4||rt===3){rt=0,fp();var t=Pe,e=Sn,i=we,n=b0;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?rt=5:(rt=0,Sn=Pe=null,U0(t,t.pendingLanes));var l=t.pendingLanes;if(l===0&&(Ie=null),Eu(i),e=e.stateNode,Mt&&typeof Mt.onCommitFiberRoot==="function")try{Mt.onCommitFiberRoot(Ul,e,void 0,(e.current.flags&128)===128)}catch(s){}if(n!==null){e=E.T,l=L.p,L.p=2,E.T=null;try{for(var a=t.onRecoverableError,c=0;c<n.length;c++){var r=n[c];a(r.value,{componentStack:r.stack})}}finally{E.T=e,L.p=l}}(we&3)!==0&&Tc(),Te(t),l=t.pendingLanes,(i&261930)!==0&&(l&42)!==0?t===su?ml++:(ml=0,su=t):ml=0,Ll(0,!1)}}function U0(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Rl(e)))}function Tc(){return C0(),D0(),T0(),B0()}function B0(){if(rt!==5)return!1;var t=Pe,e=ru;ru=0;var i=Eu(we),n=E.T,l=L.p;try{L.p=32>i?32:i,E.T=null,i=uu,uu=null;var a=Pe,c=we;if(rt=0,Sn=Pe=null,we=0,(Q&6)!==0)throw Error(y(331));var r=Q;if(Q|=4,h0(a.current),f0(a,a.current,c,i),Q=r,Ll(0,!1),Mt&&typeof Mt.onPostCommitFiberRoot==="function")try{Mt.onPostCommitFiberRoot(Ul,a)}catch(s){}return!0}finally{L.p=l,E.T=n,U0(t,e)}}function Jo(t,e,i){e=Jt(i,e),e=iu(t.stateNode,e,2),t=wi(t,e,2),t!==null&&(hc(t,2),Te(t))}function j(t,e,i){if(t.tag===3)Jo(t,t,i);else for(;e!==null;){if(e.tag===3){Jo(e,t,i);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError==="function"||typeof n.componentDidCatch==="function"&&(Ie===null||!Ie.has(n))){t=Jt(i,t),i=Jf(2),n=wi(e,i,2),n!==null&&(Kf(i,n,e,t),hc(n,2),Te(n));break}}e=e.return}}function yr(t,e,i){var n=t.pingCache;if(n===null){n=t.pingCache=new kh;var l=new Set;n.set(e,l)}else l=n.get(e),l===void 0&&(l=new Set,n.set(e,l));l.has(i)||(rs=!0,l.add(i),t=Jh.bind(null,t,e,i),e.then(t,t))}function Jh(t,e,i){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,X===t&&(M&i)===i&&(_===4||_===3&&(M&62914560)===M&&300>Ot()-Ec?(Q&2)===0&&wn(t,0):us|=i,An===M&&(An=0)),Te(t)}function H0(t,e){e===0&&(e=zd()),t=Oi(t,e),t!==null&&(hc(t,e),Te(t))}function Kh(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),H0(t,i)}function Fh(t,e){var i=0;switch(t.tag){case 31:case 13:var{stateNode:n,memoizedState:l}=t;l!==null&&(i=l.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(y(314))}n!==null&&n.delete(e),H0(t,i)}function Wh(t,e){return Nu(t,e)}var ac=null,Ki=null,ou=!1,cc=!1,Ar=!1,Ke=0;function Te(t){t!==Ki&&t.next===null&&(Ki===null?ac=Ki=t:Ki=Ki.next=t),cc=!0,ou||(ou=!0,Ph())}function Ll(t,e){if(!Ar&&cc){Ar=!0;do{var i=!1;for(var n=ac;n!==null;){if(!e)if(t!==0){var l=n.pendingLanes;if(l===0)var a=0;else{var c=n.suspendedLanes,r=n.pingedLanes;a=(1<<31-Rt(42|t)+1)-1,a&=l&~(c&~r),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(i=!0,Ko(n,a))}else a=M,a=pc(n,n===X?a:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(a&3)===0||Bl(n,a)||(i=!0,Ko(n,a));n=n.next}}while(i);Ar=!1}}function Ih(){O0()}function O0(){cc=ou=!1;var t=0;Ke!==0&&av()&&(t=Ke);for(var e=Ot(),i=null,n=ac;n!==null;){var l=n.next,a=M0(n,e);if(a===0)n.next=null,i===null?ac=l:i.next=l,l===null&&(Ki=i);else if(i=n,t!==0||(a&3)!==0)cc=!0;n=l}rt!==0&&rt!==5||Ll(t,!1),Ke!==0&&(Ke=0)}function M0(t,e){for(var{suspendedLanes:i,pingedLanes:n,expirationTimes:l}=t,a=t.pendingLanes&-62914561;0<a;){var c=31-Rt(a),r=1<<c,s=l[c];if(s===-1){if((r&i)===0||(r&n)!==0)l[c]=yp(r,e)}else s<=e&&(t.expiredLanes|=r);a&=~r}if(e=X,i=M,i=pc(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,i===0||t===e&&(V===2||V===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&Pc(n),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Bl(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(n!==null&&Pc(n),Eu(i)){case 2:case 8:i=Sd;break;case 32:i=Ga;break;case 268435456:i=wd;break;default:i=Ga}return n=R0.bind(null,t),i=Nu(i,n),t.callbackPriority=e,t.callbackNode=i,e}return n!==null&&n!==null&&Pc(n),t.callbackPriority=2,t.callbackNode=null,2}function R0(t,e){if(rt!==0&&rt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Tc()&&t.callbackNode!==i)return null;var n=M;if(n=pc(t,t===X?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0)return null;return y0(t,n,e),M0(t,Ot()),t.callbackNode!=null&&t.callbackNode===i?R0.bind(null,t):null}function Ko(t,e){if(Tc())return null;y0(t,e,!0)}function Ph(){rv(function(){(Q&6)!==0?Nu(Ad,Ih):O0()})}function os(){if(Ke===0){var t=bn;t===0&&(t=oa,oa<<=1,(oa&261888)===0&&(oa=256)),Ke=t}return Ke}function Fo(t){return t==null||typeof t==="symbol"||typeof t==="boolean"?null:typeof t==="function"?t:za(""+t)}function Wo(t,e){var i=e.ownerDocument.createElement("input");return i.name=e.name,i.value=e.value,t.id&&i.setAttribute("form",t.id),e.parentNode.insertBefore(i,e),t=new FormData(t),i.parentNode.removeChild(i),t}function _h(t,e,i,n,l){if(e==="submit"&&i&&i.stateNode===l){var a=Fo((l[Et]||null).action),c=n.submitter;c&&(e=(e=c[Et]||null)?Fo(e.formAction):c.getAttribute("formAction"),e!==null&&(a=e,c=null));var r=new vc("action","action",null,n,l);t.push({event:r,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Ke!==0){var s=c?Wo(l,c):new FormData(l);tu(i,{pending:!0,data:s,method:l.method,action:a},null,s)}}else typeof a==="function"&&(r.preventDefault(),s=c?Wo(l,c):new FormData(l),tu(i,{pending:!0,data:s,method:l.method,action:a},a,s))},currentTarget:l}]})}}for(tl=0;tl<Gr.length;tl++)el=Gr[tl],du=el.toLowerCase(),fu=el[0].toUpperCase()+el.slice(1),ee(du,"on"+fu);var el,du,fu,tl;ee(Wd,"onAnimationEnd");ee(Id,"onAnimationIteration");ee(Pd,"onAnimationStart");ee("dblclick","onDoubleClick");ee("focusin","onFocus");ee("focusout","onBlur");ee(mh,"onTransitionRun");ee(ph,"onTransitionStart");ee(hh,"onTransitionCancel");ee(_d,"onTransitionEnd");vn("onMouseEnter",["mouseout","mouseover"]);vn("onMouseLeave",["mouseout","mouseover"]);vn("onPointerEnter",["pointerout","pointerover"]);vn("onPointerLeave",["pointerout","pointerover"]);Ui("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ui("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ui("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ui("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ui("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ui("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var zl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$h=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(zl));function q0(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var n=t[i],l=n.event;n=n.listeners;t:{var a=void 0;if(e)for(var c=n.length-1;0<=c;c--){var r=n[c],s=r.instance,p=r.currentTarget;if(r=r.listener,s!==a&&l.isPropagationStopped())break t;a=r,l.currentTarget=p;try{a(l)}catch(v){Za(v)}l.currentTarget=null,a=s}else for(c=0;c<n.length;c++){if(r=n[c],s=r.instance,p=r.currentTarget,r=r.listener,s!==a&&l.isPropagationStopped())break t;a=r,l.currentTarget=p;try{a(l)}catch(v){Za(v)}l.currentTarget=null,a=s}}}}function B(t,e){var i=e[Mr];i===void 0&&(i=e[Mr]=new Set);var n=t+"__bubble";i.has(n)||(L0(e,t,2,!1),i.add(n))}function Sr(t,e,i){var n=0;e&&(n|=4),L0(i,t,n,e)}var ya="_reactListening"+Math.random().toString(36).slice(2);function Q0(t){if(!t[ya]){t[ya]=!0,Ud.forEach(function(i){i!=="selectionchange"&&($h.has(i)||Sr(i,!1,t),Sr(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ya]||(e[ya]=!0,Sr("selectionchange",!1,e))}}function L0(t,e,i,n){switch(W0(e)){case 2:var l=Tv;break;case 8:l=Uv;break;default:l=ps}i=l.bind(null,e,i,t),l=void 0,!Vr||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),n?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function wr(t,e,i,n,l){var a=n;if((e&1)===0&&(e&2)===0&&n!==null)t:for(;;){if(n===null)return;var c=n.tag;if(c===3||c===4){var r=n.stateNode.containerInfo;if(r===l)break;if(c===4)for(c=n.return;c!==null;){var s=c.tag;if((s===3||s===4)&&c.stateNode.containerInfo===l)return;c=c.return}for(;r!==null;){if(c=Pi(r),c===null)return;if(s=c.tag,s===5||s===6||s===26||s===27){n=a=c;continue t}r=r.parentNode}}n=n.return}Ld(function(){var p=a,v=Tu(i),g=[];t:{var m=$d.get(t);if(m!==void 0){var b=vc,A=t;switch(t){case"keypress":if(Ea(i)===0)break t;case"keydown":case"keyup":b=Yp;break;case"focusin":A="focus",b=ir;break;case"focusout":A="blur",b=ir;break;case"beforeblur":case"afterblur":b=ir;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=no;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=Op;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=Fp;break;case Wd:case Id:case Pd:b=qp;break;case _d:b=Ip;break;case"scroll":case"scrollend":b=Bp;break;case"wheel":b=_p;break;case"copy":case"cut":case"paste":b=Lp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=ao;break;case"toggle":case"beforetoggle":b=th}var z=(e&4)!==0,D=!z&&(t==="scroll"||t==="scrollend"),o=z?m!==null?m+"Capture":null:m;z=[];for(var d=p,h;d!==null;){var x=d;if(h=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||h===null||o===null||(x=vl(d,o),x!=null&&z.push(Nl(d,x,h))),D)break;d=d.return}0<z.length&&(m=new b(m,A,null,i,v),g.push({event:m,listeners:z}))}}if((e&7)===0){t:{if(m=t==="mouseover"||t==="pointerover",b=t==="mouseout"||t==="pointerout",m&&i!==Lr&&(A=i.relatedTarget||i.fromElement)&&(Pi(A)||A[Hl]))break t;if(b||m){if(m=v.window===v?v:(m=v.ownerDocument)?m.defaultView||m.parentWindow:window,b){if(A=i.relatedTarget||i.toElement,b=p,A=A?Pi(A):null,A!==null&&(D=Tl(A),z=A.tag,A!==D||z!==5&&z!==27&&z!==6))A=null}else b=null,A=p;if(b!==A){if(z=no,x="onMouseLeave",o="onMouseEnter",d="mouse",t==="pointerout"||t==="pointerover")z=ao,x="onPointerLeave",o="onPointerEnter",d="pointer";if(D=b==null?m:Wn(b),h=A==null?m:Wn(A),m=new z(x,d+"leave",b,i,v),m.target=D,m.relatedTarget=h,x=null,Pi(v)===p&&(z=new z(o,d+"enter",A,i,v),z.target=h,z.relatedTarget=D,x=z),D=x,b&&A)e:{z=tv,o=b,d=A,h=0;for(x=o;x;x=z(x))h++;x=0;for(var w=d;w;w=z(w))x++;for(;0<h-x;)o=z(o),h--;for(;0<x-h;)d=z(d),x--;for(;h--;){if(o===d||d!==null&&o===d.alternate){z=o;break e}o=z(o),d=z(d)}z=null}else z=null;b!==null&&Io(g,m,b,z,!1),A!==null&&D!==null&&Io(g,D,A,z,!0)}}}t:{if(m=p?Wn(p):window,b=m.nodeName&&m.nodeName.toLowerCase(),b==="select"||b==="input"&&m.type==="file")var O=so;else if(uo(m))if(Zd)O=oh;else{O=uh;var S=rh}else b=m.nodeName,!b||b.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?p&&Du(p.elementType)&&(O=so):O=sh;if(O&&(O=O(t,p))){Xd(g,O,i,v);break t}S&&S(t,m,p),t==="focusout"&&p&&m.type==="number"&&p.memoizedProps.value!=null&&Qr(m,"number",m.value)}switch(S=p?Wn(p):window,t){case"focusin":if(uo(S)||S.contentEditable==="true")tn=S,jr=p,ll=null;break;case"focusout":ll=jr=tn=null;break;case"mousedown":kr=!0;break;case"contextmenu":case"mouseup":case"dragend":kr=!1,po(g,i,v);break;case"selectionchange":if(fh)break;case"keydown":case"keyup":po(g,i,v)}var C;if(Hu)t:{switch(t){case"compositionstart":var U="onCompositionStart";break t;case"compositionend":U="onCompositionEnd";break t;case"compositionupdate":U="onCompositionUpdate";break t}U=void 0}else $i?kd(t,i)&&(U="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(U="onCompositionStart");if(U&&(jd&&i.locale!=="ko"&&($i||U!=="onCompositionStart"?U==="onCompositionEnd"&&$i&&(C=Vd()):(Ze=v,Uu=("value"in Ze)?Ze.value:Ze.textContent,$i=!0)),S=rc(p,U),0<S.length&&(U=new lo(U,t,null,i,v),g.push({event:U,listeners:S}),C?U.data=C:(C=Gd(i),C!==null&&(U.data=C)))),C=ih?nh(t,i):lh(t,i))U=rc(p,"onBeforeInput"),0<U.length&&(S=new lo("onBeforeInput","beforeinput",null,i,v),g.push({event:S,listeners:U}),S.data=C);_h(g,t,p,i,v)}q0(g,e)})}function Nl(t,e,i){return{instance:t,listener:e,currentTarget:i}}function rc(t,e){for(var i=e+"Capture",n=[];t!==null;){var l=t,a=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||a===null||(l=vl(t,i),l!=null&&n.unshift(Nl(t,l,a)),l=vl(t,e),l!=null&&n.push(Nl(t,l,a))),t.tag===3)return n;t=t.return}return[]}function tv(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t?t:null}function Io(t,e,i,n,l){for(var a=e._reactName,c=[];i!==null&&i!==n;){var r=i,s=r.alternate,p=r.stateNode;if(r=r.tag,s!==null&&s===n)break;r!==5&&r!==26&&r!==27||p===null||(s=p,l?(p=vl(i,a),p!=null&&c.unshift(Nl(i,p,s))):l||(p=vl(i,a),p!=null&&c.push(Nl(i,p,s)))),i=i.return}c.length!==0&&t.push({event:e,listeners:c})}var ev=/\r\n?/g,iv=/\u0000|\uFFFD/g;function Po(t){return(typeof t==="string"?t:""+t).replace(ev,`
`).replace(iv,"")}function V0(t,e){return e=Po(e),Po(t)===e?!0:!1}function k(t,e,i,n,l,a){switch(i){case"children":typeof n==="string"?e==="body"||e==="textarea"&&n===""||gn(t,n):(typeof n==="number"||typeof n==="bigint")&&e!=="body"&&gn(t,""+n);break;case"className":ma(t,"class",n);break;case"tabIndex":ma(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":ma(t,i,n);break;case"style":Qd(t,n,a);break;case"data":if(e!=="object"){ma(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(n==null||typeof n==="function"||typeof n==="symbol"||typeof n==="boolean"){t.removeAttribute(i);break}n=za(""+n),t.setAttribute(i,n);break;case"action":case"formAction":if(typeof n==="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a==="function"&&(i==="formAction"?(e!=="input"&&k(t,e,"name",l.name,l,null),k(t,e,"formEncType",l.formEncType,l,null),k(t,e,"formMethod",l.formMethod,l,null),k(t,e,"formTarget",l.formTarget,l,null)):(k(t,e,"encType",l.encType,l,null),k(t,e,"method",l.method,l,null),k(t,e,"target",l.target,l,null)));if(n==null||typeof n==="symbol"||typeof n==="boolean"){t.removeAttribute(i);break}n=za(""+n),t.setAttribute(i,n);break;case"onClick":n!=null&&(t.onclick=xe);break;case"onScroll":n!=null&&B("scroll",t);break;case"onScrollEnd":n!=null&&B("scrollend",t);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!=="object"||!("__html"in n))throw Error(y(61));if(i=n.__html,i!=null){if(l.children!=null)throw Error(y(60));t.innerHTML=i}}break;case"multiple":t.multiple=n&&typeof n!=="function"&&typeof n!=="symbol";break;case"muted":t.muted=n&&typeof n!=="function"&&typeof n!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n==="function"||typeof n==="boolean"||typeof n==="symbol"){t.removeAttribute("xlink:href");break}i=za(""+n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!=="function"&&typeof n!=="symbol"?t.setAttribute(i,""+n):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!=="function"&&typeof n!=="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":n===!0?t.setAttribute(i,""):n!==!1&&n!=null&&typeof n!=="function"&&typeof n!=="symbol"?t.setAttribute(i,n):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!=="function"&&typeof n!=="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(i,n):t.removeAttribute(i);break;case"rowSpan":case"start":n==null||typeof n==="function"||typeof n==="symbol"||isNaN(n)?t.removeAttribute(i):t.setAttribute(i,n);break;case"popover":B("beforetoggle",t),B("toggle",t),wa(t,"popover",n);break;case"xlinkActuate":de(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":de(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":de(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":de(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":de(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":de(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":de(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":de(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":de(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":wa(t,"is",n);break;case"innerText":case"textContent":break;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=Tp.get(i)||i,wa(t,i,n)}}function mu(t,e,i,n,l,a){switch(i){case"style":Qd(t,n,a);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!=="object"||!("__html"in n))throw Error(y(61));if(i=n.__html,i!=null){if(l.children!=null)throw Error(y(60));t.innerHTML=i}}break;case"children":typeof n==="string"?gn(t,n):(typeof n==="number"||typeof n==="bigint")&&gn(t,""+n);break;case"onScroll":n!=null&&B("scroll",t);break;case"onScrollEnd":n!=null&&B("scrollend",t);break;case"onClick":n!=null&&(t.onclick=xe);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Bd.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),e=i.slice(2,l?i.length-7:void 0),a=t[Et]||null,a=a!=null?a[i]:null,typeof a==="function"&&t.removeEventListener(e,a,l),typeof n==="function")){typeof a!=="function"&&a!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(e,n,l);break t}i in t?t[i]=n:n===!0?t.setAttribute(i,""):wa(t,i,n)}}}function ht(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":B("error",t),B("load",t);var n=!1,l=!1,a;for(a in i)if(i.hasOwnProperty(a)){var c=i[a];if(c!=null)switch(a){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(y(137,e));default:k(t,e,a,c,i,null)}}l&&k(t,e,"srcSet",i.srcSet,i,null),n&&k(t,e,"src",i.src,i,null);return;case"input":B("invalid",t);var r=a=c=l=null,s=null,p=null;for(n in i)if(i.hasOwnProperty(n)){var v=i[n];if(v!=null)switch(n){case"name":l=v;break;case"type":c=v;break;case"checked":s=v;break;case"defaultChecked":p=v;break;case"value":a=v;break;case"defaultValue":r=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(y(137,e));break;default:k(t,e,n,v,i,null)}}Md(t,a,r,s,p,c,l,!1);return;case"select":B("invalid",t),n=c=a=null;for(l in i)if(i.hasOwnProperty(l)&&(r=i[l],r!=null))switch(l){case"value":a=r;break;case"defaultValue":c=r;break;case"multiple":n=r;default:k(t,e,l,r,i,null)}e=a,i=c,t.multiple=!!n,e!=null?sn(t,!!n,e,!1):i!=null&&sn(t,!!n,i,!0);return;case"textarea":B("invalid",t),a=l=n=null;for(c in i)if(i.hasOwnProperty(c)&&(r=i[c],r!=null))switch(c){case"value":n=r;break;case"defaultValue":l=r;break;case"children":a=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(y(91));break;default:k(t,e,c,r,i,null)}qd(t,n,l,a);return;case"option":for(s in i)if(i.hasOwnProperty(s)&&(n=i[s],n!=null))switch(s){case"selected":t.selected=n&&typeof n!=="function"&&typeof n!=="symbol";break;default:k(t,e,s,n,i,null)}return;case"dialog":B("beforetoggle",t),B("toggle",t),B("cancel",t),B("close",t);break;case"iframe":case"object":B("load",t);break;case"video":case"audio":for(n=0;n<zl.length;n++)B(zl[n],t);break;case"image":B("error",t),B("load",t);break;case"details":B("toggle",t);break;case"embed":case"source":case"link":B("error",t),B("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(p in i)if(i.hasOwnProperty(p)&&(n=i[p],n!=null))switch(p){case"children":case"dangerouslySetInnerHTML":throw Error(y(137,e));default:k(t,e,p,n,i,null)}return;default:if(Du(e)){for(v in i)i.hasOwnProperty(v)&&(n=i[v],n!==void 0&&mu(t,e,v,n,i,void 0));return}}for(r in i)i.hasOwnProperty(r)&&(n=i[r],n!=null&&k(t,e,r,n,i,null))}function nv(t,e,i,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,a=null,c=null,r=null,s=null,p=null,v=null;for(b in i){var g=i[b];if(i.hasOwnProperty(b)&&g!=null)switch(b){case"checked":break;case"value":break;case"defaultValue":s=g;default:n.hasOwnProperty(b)||k(t,e,b,null,n,g)}}for(var m in n){var b=n[m];if(g=i[m],n.hasOwnProperty(m)&&(b!=null||g!=null))switch(m){case"type":a=b;break;case"name":l=b;break;case"checked":p=b;break;case"defaultChecked":v=b;break;case"value":c=b;break;case"defaultValue":r=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(y(137,e));break;default:b!==g&&k(t,e,m,b,n,g)}}qr(t,c,r,s,p,v,a,l);return;case"select":b=c=r=m=null;for(a in i)if(s=i[a],i.hasOwnProperty(a)&&s!=null)switch(a){case"value":break;case"multiple":b=s;default:n.hasOwnProperty(a)||k(t,e,a,null,n,s)}for(l in n)if(a=n[l],s=i[l],n.hasOwnProperty(l)&&(a!=null||s!=null))switch(l){case"value":m=a;break;case"defaultValue":r=a;break;case"multiple":c=a;default:a!==s&&k(t,e,l,a,n,s)}e=r,i=c,n=b,m!=null?sn(t,!!i,m,!1):!!n!==!!i&&(e!=null?sn(t,!!i,e,!0):sn(t,!!i,i?[]:"",!1));return;case"textarea":b=m=null;for(r in i)if(l=i[r],i.hasOwnProperty(r)&&l!=null&&!n.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:k(t,e,r,null,n,l)}for(c in n)if(l=n[c],a=i[c],n.hasOwnProperty(c)&&(l!=null||a!=null))switch(c){case"value":m=l;break;case"defaultValue":b=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(y(91));break;default:l!==a&&k(t,e,c,l,n,a)}Rd(t,m,b);return;case"option":for(var A in i)if(m=i[A],i.hasOwnProperty(A)&&m!=null&&!n.hasOwnProperty(A))switch(A){case"selected":t.selected=!1;break;default:k(t,e,A,null,n,m)}for(s in n)if(m=n[s],b=i[s],n.hasOwnProperty(s)&&m!==b&&(m!=null||b!=null))switch(s){case"selected":t.selected=m&&typeof m!=="function"&&typeof m!=="symbol";break;default:k(t,e,s,m,n,b)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var z in i)m=i[z],i.hasOwnProperty(z)&&m!=null&&!n.hasOwnProperty(z)&&k(t,e,z,null,n,m);for(p in n)if(m=n[p],b=i[p],n.hasOwnProperty(p)&&m!==b&&(m!=null||b!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(y(137,e));break;default:k(t,e,p,m,n,b)}return;default:if(Du(e)){for(var D in i)m=i[D],i.hasOwnProperty(D)&&m!==void 0&&!n.hasOwnProperty(D)&&mu(t,e,D,void 0,n,m);for(v in n)m=n[v],b=i[v],!n.hasOwnProperty(v)||m===b||m===void 0&&b===void 0||mu(t,e,v,m,n,b);return}}for(var o in i)m=i[o],i.hasOwnProperty(o)&&m!=null&&!n.hasOwnProperty(o)&&k(t,e,o,null,n,m);for(g in n)m=n[g],b=i[g],!n.hasOwnProperty(g)||m===b||m==null&&b==null||k(t,e,g,m,n,b)}function _o(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function lv(){if(typeof performance.getEntriesByType==="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),n=0;n<i.length;n++){var l=i[n],{transferSize:a,initiatorType:c,duration:r}=l;if(a&&r&&_o(c)){c=0,r=l.responseEnd;for(n+=1;n<i.length;n++){var s=i[n],p=s.startTime;if(p>r)break;var v=s.transferSize,g=s.initiatorType;v&&_o(g)&&(s=s.responseEnd,c+=v*(s<r?1:(r-p)/(s-p)))}if(--n,e+=8*(a+c)/(l.duration/1000),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==="number")?t:5}var pu=null,hu=null;function uc(t){return t.nodeType===9?t:t.ownerDocument}function $o(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function j0(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function vu(t,e){return t==="textarea"||t==="noscript"||typeof e.children==="string"||typeof e.children==="number"||typeof e.children==="bigint"||typeof e.dangerouslySetInnerHTML==="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var zr=null;function av(){var t=window.event;if(t&&t.type==="popstate"){if(t===zr)return!1;return zr=t,!0}return zr=null,!1}var k0=typeof setTimeout==="function"?setTimeout:void 0,cv=typeof clearTimeout==="function"?clearTimeout:void 0,td=typeof Promise==="function"?Promise:void 0,rv=typeof queueMicrotask==="function"?queueMicrotask:typeof td<"u"?function(t){return td.resolve(null).then(t).catch(uv)}:k0;function uv(t){setTimeout(function(){throw t})}function ci(t){return t==="head"}function ed(t,e){var i=e,n=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(n===0){t.removeChild(l),Nn(e);return}n--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")n++;else if(i==="html")pl(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,pl(i);for(var a=i.firstChild;a;){var c=a.nextSibling,r=a.nodeName;a[Ol]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&a.rel.toLowerCase()==="stylesheet"||i.removeChild(a),a=c}}else i==="body"&&pl(t.ownerDocument.body);i=l}while(i);Nn(e)}function id(t,e){var i=t;t=0;do{var n=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),n&&n.nodeType===8)if(i=n.data,i==="/$")if(t===0)break;else t--;else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=n}while(i)}function gu(t){var e=t.firstChild;e&&e.nodeType===10&&(e=e.nextSibling);for(;e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":gu(i),Cu(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function sv(t,e,i,n){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(!n)if(e==="input"&&t.type==="hidden"){var a=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===a)return t}else return t;else if(!t[Ol])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(a=t.getAttribute("rel"),a==="stylesheet"&&t.hasAttribute("data-precedence"))break;else if(a!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(a=t.getAttribute("src"),(a!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&a&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}if(t=It(t.nextSibling),t===null)break}return null}function ov(t,e,i){if(e==="")return null;for(;t.nodeType!==3;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i)return null;if(t=It(t.nextSibling),t===null)return null}return t}function G0(t,e){for(;t.nodeType!==8;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e)return null;if(t=It(t.nextSibling),t===null)return null}return t}function bu(t){return t.data==="$?"||t.data==="$~"}function xu(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function dv(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var n=function(){e(),i.removeEventListener("DOMContentLoaded",n)};i.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function It(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var yu=null;function nd(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return It(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function ld(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function X0(t,e,i){switch(e=uc(i),t){case"html":if(t=e.documentElement,!t)throw Error(y(452));return t;case"head":if(t=e.head,!t)throw Error(y(453));return t;case"body":if(t=e.body,!t)throw Error(y(454));return t;default:throw Error(y(451))}}function pl(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Cu(t)}var Pt=new Map,ad=new Set;function sc(t){return typeof t.getRootNode==="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Ue=L.d;L.d={f:fv,r:mv,D:pv,C:hv,L:vv,m:gv,X:xv,S:bv,M:yv};function fv(){var t=Ue.f(),e=Cc();return t||e}function mv(t){var e=En(t);e!==null&&e.tag===5&&e.type==="form"?Lf(e):Ue.r(t)}var Un=typeof document>"u"?null:document;function Z0(t,e,i){var n=Un;if(n&&typeof e==="string"&&e){var l=Yt(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i==="string"&&(l+='[crossorigin="'+i+'"]'),ad.has(l)||(ad.add(l),t={rel:t,crossOrigin:i,href:e},n.querySelector(l)===null&&(e=n.createElement("link"),ht(e,"link",t),st(e),n.head.appendChild(e)))}}function pv(t){Ue.D(t),Z0("dns-prefetch",t,null)}function hv(t,e){Ue.C(t,e),Z0("preconnect",t,e)}function vv(t,e,i){Ue.L(t,e,i);var n=Un;if(n&&t&&e){var l='link[rel="preload"][as="'+Yt(e)+'"]';e==="image"?i&&i.imageSrcSet?(l+='[imagesrcset="'+Yt(i.imageSrcSet)+'"]',typeof i.imageSizes==="string"&&(l+='[imagesizes="'+Yt(i.imageSizes)+'"]')):l+='[href="'+Yt(t)+'"]':l+='[href="'+Yt(t)+'"]';var a=l;switch(e){case"style":a=zn(t);break;case"script":a=Bn(t)}Pt.has(a)||(t=K({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),Pt.set(a,t),n.querySelector(l)!==null||e==="style"&&n.querySelector(Vl(a))||e==="script"&&n.querySelector(jl(a))||(e=n.createElement("link"),ht(e,"link",t),st(e),n.head.appendChild(e)))}}function gv(t,e){Ue.m(t,e);var i=Un;if(i&&t){var n=e&&typeof e.as==="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Yt(n)+'"][href="'+Yt(t)+'"]',a=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Bn(t)}if(!Pt.has(a)&&(t=K({rel:"modulepreload",href:t},e),Pt.set(a,t),i.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(jl(a)))return}n=i.createElement("link"),ht(n,"link",t),st(n),i.head.appendChild(n)}}}function bv(t,e,i){Ue.S(t,e,i);var n=Un;if(n&&t){var l=un(n).hoistableStyles,a=zn(t);e=e||"default";var c=l.get(a);if(!c){var r={loading:0,preload:null};if(c=n.querySelector(Vl(a)))r.loading=5;else{t=K({rel:"stylesheet",href:t,"data-precedence":e},i),(i=Pt.get(a))&&ds(t,i);var s=c=n.createElement("link");st(s),ht(s,"link",t),s._p=new Promise(function(p,v){s.onload=p,s.onerror=v}),s.addEventListener("load",function(){r.loading|=1}),s.addEventListener("error",function(){r.loading|=2}),r.loading|=4,Ra(c,e,n)}c={type:"stylesheet",instance:c,count:1,state:r},l.set(a,c)}}}function xv(t,e){Ue.X(t,e);var i=Un;if(i&&t){var n=un(i).hoistableScripts,l=Bn(t),a=n.get(l);a||(a=i.querySelector(jl(l)),a||(t=K({src:t,async:!0},e),(e=Pt.get(l))&&fs(t,e),a=i.createElement("script"),st(a),ht(a,"link",t),i.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},n.set(l,a))}}function yv(t,e){Ue.M(t,e);var i=Un;if(i&&t){var n=un(i).hoistableScripts,l=Bn(t),a=n.get(l);a||(a=i.querySelector(jl(l)),a||(t=K({src:t,async:!0,type:"module"},e),(e=Pt.get(l))&&fs(t,e),a=i.createElement("script"),st(a),ht(a,"link",t),i.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},n.set(l,a))}}function cd(t,e,i,n){var l=(l=Fe.current)?sc(l):null;if(!l)throw Error(y(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence==="string"&&typeof i.href==="string"?(e=zn(i.href),i=un(l).hoistableStyles,n=i.get(e),n||(n={type:"style",instance:null,count:0,state:null},i.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href==="string"&&typeof i.precedence==="string"){t=zn(i.href);var a=un(l).hoistableStyles,c=a.get(t);if(c||(l=l.ownerDocument||l,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(t,c),(a=l.querySelector(Vl(t)))&&!a._p&&(c.instance=a,c.state.loading=5),Pt.has(t)||(i={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},Pt.set(t,i),a||Av(l,t,i,c.state))),e&&n===null)throw Error(y(528,""));return c}if(e&&n!==null)throw Error(y(529,""));return null;case"script":return e=i.async,i=i.src,typeof i==="string"&&e&&typeof e!=="function"&&typeof e!=="symbol"?(e=Bn(i),i=un(l).hoistableScripts,n=i.get(e),n||(n={type:"script",instance:null,count:0,state:null},i.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(y(444,t))}}function zn(t){return'href="'+Yt(t)+'"'}function Vl(t){return'link[rel="stylesheet"]['+t+"]"}function Y0(t){return K({},t,{"data-precedence":t.precedence,precedence:null})}function Av(t,e,i,n){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=t.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),ht(e,"link",i),st(e),t.head.appendChild(e))}function Bn(t){return'[src="'+Yt(t)+'"]'}function jl(t){return"script[async]"+t}function rd(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+Yt(i.href)+'"]');if(n)return e.instance=n,st(n),n;var l=K({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),st(n),ht(n,"style",l),Ra(n,i.precedence,t),e.instance=n;case"stylesheet":l=zn(i.href);var a=t.querySelector(Vl(l));if(a)return e.state.loading|=4,e.instance=a,st(a),a;n=Y0(i),(l=Pt.get(l))&&ds(n,l),a=(t.ownerDocument||t).createElement("link"),st(a);var c=a;return c._p=new Promise(function(r,s){c.onload=r,c.onerror=s}),ht(a,"link",n),e.state.loading|=4,Ra(a,i.precedence,t),e.instance=a;case"script":if(a=Bn(i.src),l=t.querySelector(jl(a)))return e.instance=l,st(l),l;if(n=i,l=Pt.get(a))n=K({},i),fs(n,l);return t=t.ownerDocument||t,l=t.createElement("script"),st(l),ht(l,"link",n),t.head.appendChild(l),e.instance=l;case"void":return null;default:throw Error(y(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,Ra(n,i.precedence,t));return e.instance}function Ra(t,e,i){for(var n=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,a=l,c=0;c<n.length;c++){var r=n[c];if(r.dataset.precedence===e)a=r;else if(a!==l)break}a?a.parentNode.insertBefore(t,a.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function ds(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function fs(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var qa=null;function ud(t,e,i){if(qa===null){var n=new Map,l=qa=new Map;l.set(i,n)}else l=qa,n=l.get(i),n||(n=new Map,l.set(i,n));if(n.has(t))return n;n.set(t,null),i=i.getElementsByTagName(t);for(l=0;l<i.length;l++){var a=i[l];if(!(a[Ol]||a[ft]||t==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var c=a.getAttribute(e)||"";c=t+c;var r=n.get(c);r?r.push(a):n.set(c,[a])}}return n}function sd(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function Sv(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!=="string"||typeof e.href!=="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!=="string"||typeof e.href!=="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence==="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!=="function"&&typeof e.async!=="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src==="string")return!0}return!1}function J0(t){return t.type==="stylesheet"&&(t.state.loading&3)===0?!1:!0}function wv(t,e,i,n){if(i.type==="stylesheet"&&(typeof n.media!=="string"||matchMedia(n.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=zn(n.href),a=e.querySelector(Vl(l));if(a){e=a._p,e!==null&&typeof e==="object"&&typeof e.then==="function"&&(t.count++,t=oc.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=a,st(a);return}a=e.ownerDocument||e,n=Y0(n),(l=Pt.get(l))&&ds(n,l),a=a.createElement("link"),st(a);var c=a;c._p=new Promise(function(r,s){c.onload=r,c.onerror=s}),ht(a,"link",n),i.instance=a}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=oc.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Nr=0;function zv(t,e){return t.stylesheets&&t.count===0&&Qa(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var n=setTimeout(function(){if(t.stylesheets&&Qa(t,t.stylesheets),t.unsuspend){var a=t.unsuspend;t.unsuspend=null,a()}},60000+e);0<t.imgBytes&&Nr===0&&(Nr=62500*lv());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Qa(t,t.stylesheets),t.unsuspend)){var a=t.unsuspend;t.unsuspend=null,a()}},(t.imgBytes>Nr?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function oc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Qa(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var dc=null;function Qa(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,dc=new Map,e.forEach(Nv,t),dc=null,oc.call(t))}function Nv(t,e){if(!(e.state.loading&4)){var i=dc.get(t);if(i)var n=i.get(null);else{i=new Map,dc.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<l.length;a++){var c=l[a];if(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")i.set(c.dataset.precedence,c),n=c}n&&i.set(null,n)}l=e.instance,c=l.getAttribute("data-precedence"),a=i.get(c)||n,a===n&&i.set(null,l),i.set(c,l),this.count++,n=oc.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),a?a.parentNode.insertBefore(l,a.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var El={$$typeof:be,Provider:null,Consumer:null,_currentValue:bi,_currentValue2:bi,_threadCount:0};function Ev(t,e,i,n,l,a,c,r,s){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_c(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_c(0),this.hiddenUpdates=_c(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=a,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function Cv(t,e,i,n,l,a,c,r,s,p,v,g){return t=new Ev(t,e,i,c,s,p,v,g,r),e=1,a===!0&&(e|=24),a=Bt(3,null,null,e),t.current=a,a.stateNode=t,e=Vu(),e.refCount++,t.pooledCache=e,e.refCount++,a.memoizedState={element:n,isDehydrated:i,cache:e},Gu(a),t}function Dv(t){if(!t)return ln;return t=ln,t}function K0(t,e,i,n,l,a){l=Dv(l),n.context===null?n.context=l:n.pendingContext=l,n=Si(e),n.payload={element:i},a=a===void 0?null:a,a!==null&&(n.callback=a),i=wi(t,n,e),i!==null&&(Nt(i,t,e),cl(i,t,e))}function od(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function ms(t,e){od(t,e),(t=t.alternate)&&od(t,e)}function F0(t){if(t.tag===13||t.tag===31){var e=Oi(t,67108864);e!==null&&Nt(e,t,67108864),ms(t,67108864)}}function dd(t){if(t.tag===13||t.tag===31){var e=Wt();e=Dd(e);var i=Oi(t,e);i!==null&&Nt(i,t,e),ms(t,e)}}var fc=!0;function Tv(t,e,i,n){var l=E.T;E.T=null;var a=L.p;try{L.p=2,ps(t,e,i,n)}finally{L.p=a,E.T=l}}function Uv(t,e,i,n){var l=E.T;E.T=null;var a=L.p;try{L.p=8,ps(t,e,i,n)}finally{L.p=a,E.T=l}}function ps(t,e,i,n){if(fc){var l=Au(n);if(l===null)wr(t,e,n,mc,i),fd(t,n);else if(Hv(l,t,e,i,n))n.stopPropagation();else if(fd(t,n),e&4&&-1<Bv.indexOf(t)){for(;l!==null;){var a=En(l);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var c=pi(a.pendingLanes);if(c!==0){var r=a;r.pendingLanes|=2;for(r.entangledLanes|=2;c;){var s=1<<31-Rt(c);r.entanglements[1]|=s,c&=~s}Te(a),(Q&6)===0&&(ic=Ot()+500,Ll(0,!1))}}break;case 31:case 13:r=Oi(a,2),r!==null&&Nt(r,a,2),Cc(),ms(a,2)}if(a=Au(n),a===null&&wr(t,e,n,mc,i),a===l)break;l=a}l!==null&&n.stopPropagation()}else wr(t,e,n,null,i)}}function Au(t){return t=Tu(t),hs(t)}var mc=null;function hs(t){if(mc=null,t=Pi(t),t!==null){var e=Tl(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=vd(e),t!==null)return t;t=null}else if(i===31){if(t=gd(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return mc=t,null}function W0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(mp()){case Ad:return 2;case Sd:return 8;case Ga:case pp:return 32;case wd:return 268435456;default:return 32}default:return 32}}var Su=!1,_e=null,$e=null,ti=null,Cl=new Map,Dl=new Map,Ge=[],Bv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function fd(t,e){switch(t){case"focusin":case"focusout":_e=null;break;case"dragenter":case"dragleave":$e=null;break;case"mouseover":case"mouseout":ti=null;break;case"pointerover":case"pointerout":Cl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Dl.delete(e.pointerId)}}function Jn(t,e,i,n,l,a){if(t===null||t.nativeEvent!==a)return t={blockedOn:e,domEventName:i,eventSystemFlags:n,nativeEvent:a,targetContainers:[l]},e!==null&&(e=En(e),e!==null&&F0(e)),t;return t.eventSystemFlags|=n,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t}function Hv(t,e,i,n,l){switch(e){case"focusin":return _e=Jn(_e,t,e,i,n,l),!0;case"dragenter":return $e=Jn($e,t,e,i,n,l),!0;case"mouseover":return ti=Jn(ti,t,e,i,n,l),!0;case"pointerover":var a=l.pointerId;return Cl.set(a,Jn(Cl.get(a)||null,t,e,i,n,l)),!0;case"gotpointercapture":return a=l.pointerId,Dl.set(a,Jn(Dl.get(a)||null,t,e,i,n,l)),!0}return!1}function I0(t){var e=Pi(t.target);if(e!==null){var i=Tl(e);if(i!==null){if(e=i.tag,e===13){if(e=vd(i),e!==null){t.blockedOn=e,Is(t.priority,function(){dd(i)});return}}else if(e===31){if(e=gd(i),e!==null){t.blockedOn=e,Is(t.priority,function(){dd(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function La(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Au(t.nativeEvent);if(i===null){i=t.nativeEvent;var n=new i.constructor(i.type,i);Lr=n,i.target.dispatchEvent(n),Lr=null}else return e=En(i),e!==null&&F0(e),t.blockedOn=i,!1;e.shift()}return!0}function md(t,e,i){La(t)&&i.delete(e)}function Ov(){Su=!1,_e!==null&&La(_e)&&(_e=null),$e!==null&&La($e)&&($e=null),ti!==null&&La(ti)&&(ti=null),Cl.forEach(md),Dl.forEach(md)}function Aa(t,e){t.blockedOn===e&&(t.blockedOn=null,Su||(Su=!0,di(oi,Ov)))}var Sa=null;function pd(t){Sa!==t&&(Sa=t,di(oi,function(){Sa===t&&(Sa=null);for(var e=0;e<t.length;e+=3){var i=t[e],n=t[e+1],l=t[e+2];if(typeof n!=="function")if(hs(n||i)===null)continue;else break;var a=En(i);a!==null&&(t.splice(e,3),e-=3,tu(a,{pending:!0,data:l,method:i.method,action:n},n,l))}}))}function Nn(t){function e(s){return Aa(s,t)}_e!==null&&Aa(_e,t),$e!==null&&Aa($e,t),ti!==null&&Aa(ti,t),Cl.forEach(e),Dl.forEach(e);for(var i=0;i<Ge.length;i++){var n=Ge[i];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Ge.length&&(i=Ge[0],i.blockedOn===null);)I0(i),i.blockedOn===null&&Ge.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(n=0;n<i.length;n+=3){var l=i[n],a=i[n+1],c=l[Et]||null;if(typeof a==="function")c||pd(i);else if(c){var r=null;if(a&&a.hasAttribute("formAction")){if(l=a,c=a[Et]||null)r=c.formAction;else if(hs(l)!==null)continue}else r=c.action;typeof r==="function"?i[n+1]=r:(i.splice(n,3),n-=3),pd(i)}}}function Mv(){function t(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(c){return l=c})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),n||setTimeout(i,20)}function i(){if(!n&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var n=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function vs(t){this._internalRoot=t}gs.prototype.render=vs.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(y(409));var i=e.current,n=Wt();K0(i,n,t,e,null,null)};gs.prototype.unmount=vs.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;K0(t.current,2,null,t,null,null),Cc(),e[Hl]=null}};function gs(t){this._internalRoot=t}gs.prototype.unstable_scheduleHydration=function(t){if(t){var e=Td();t={blockedOn:null,target:t,priority:e};for(var i=0;i<Ge.length&&e!==0&&e<Ge[i].priority;i++);Ge.splice(i,0,t),i===0&&I0(t)}};var hd=Qc;if(hd!=="19.2.5")throw Error(y(527,hd,"19.2.5"));L.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0){if(typeof t.render==="function")throw Error(y(188));throw t=Object.keys(t).join(","),Error(y(268,t))}return t=cp(e),t=t!==null?bd(t):null,t=t===null?null:t.stateNode,t};var Rv={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:E,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(Fi=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Fi.isDisabled&&Fi.supportsFiber)try{Ul=Fi.inject(Rv),Mt=Fi}catch(t){}}var Fi;var bs=function(t,e){if(!ap(t))throw Error(y(299));var i=!1,n="",l=Uh,a=Bh,c=Hh;return e!==null&&e!==void 0&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(a=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError)),e=Cv(t,1,!1,null,null,i,n,null,l,a,c,Mv),t[Hl]=e.current,Q0(t),new vs(e)};P0();var _0={ch01:{extraGoals:["컴파일 오류 메시지를 읽고 원인이 된 줄을 찾을 수 있다","이스케이프 문자 \\n, \\t, \\\", \\\\를 구분해 쓸 수 있다"],extraSlides:[{title:"이스케이프 문자 모음",bullets:["\\n 줄바꿈, \\t 탭(칸 맞추기), \\\\ 역슬래시 자체","\\\" 는 문자열 안에서 큰따옴표를 찍을 때 써요","역슬래시 뒤 글자 하나가 특별한 뜻을 가져요","아래 예제를 실행해 탭 간격을 눈으로 확인하세요"],code:{title:"escape.c",code:`#include <stdio.h>

int main(void) {
    printf("이름\\t점수\\n");
    printf("씨씨\\t100\\n");
    printf("그는 \\"안녕!\\"이라고 했어요\\n");
    printf("경로: C:\\\\study\\\\c\\n");
    return 0;
}`}},{title:"컴파일 오류 읽는 법",bullets:["오류 메시지는 '파일:줄번호:열' 순서로 위치를 알려줘요","첫 번째 오류부터 고치세요. 뒤 오류는 연쇄 반응일 수 있어요","expected ';' 는 세미콜론이 빠졌다는 뜻이에요","undeclared 는 선언하지 않은 이름을 썼다는 뜻이에요"],cici:"오류 메시지는 혼내는 게 아니라 길 안내야. 줄 번호부터 확인하는 습관을 들이자!"},{title:"읽기 좋은 코드 습관",bullets:["중괄호 안쪽은 공백 4칸 들여쓰기로 단계를 표시해요","한 줄에 문장 하나씩 쓰면 오류 찾기가 쉬워요","변수와 함수 이름은 뜻이 드러나게 지어요","주석은 '왜' 했는지를 적을 때 가장 쓸모 있어요"],code:{title:"들여쓰기 비교",code:`#include <stdio.h>

int main(void) {
    // 들여쓰기가 있으면 구조가 한눈에 보여요
    printf("첫째 줄\\n");
    printf("둘째 줄\\n");
    return 0;
}`}}],lecture:[{heading:"C언어는 왜 지금도 쓰일까?",body:["C는 1972년 벨 연구소에서 유닉스 운영체제를 만들기 위해 탄생했어요. 운영체제처럼 하드웨어를 직접 다루는 프로그램을 짜려면 기계와 가깝고 빠른 언어가 필요했거든요. 반세기가 지난 지금도 리눅스 커널, 임베디드 기기, 데이터베이스 엔진, 게임 엔진의 핵심 부분은 C나 C++로 만들어져요.","C를 배우는 또 다른 이유는 '컴퓨터가 실제로 어떻게 일하는지'를 보여 주기 때문이에요. 메모리 주소, 값 복사, 자료형 크기 같은 개념을 직접 만지다 보면 다른 언어를 배울 때도 내부 동작을 상상할 수 있어요. 그래서 대학 컴퓨터공학의 첫 언어로 오랫동안 사랑받아 왔어요."]},{heading:"소스 코드에서 실행 파일까지, 네 단계",body:["우리가 작성한 .c 파일은 사람이 읽는 글이에요. 컴퓨터가 실행하려면 번역이 필요한데, 이 과정은 크게 전처리 → 컴파일 → 어셈블 → 링크 네 단계로 나뉘어요. 전처리기는 #include와 #define을 먼저 처리하고, 컴파일러는 C 코드를 어셈블리어로, 어셈블러는 기계어로 바꿔요. 마지막으로 링커가 printf 같은 라이브러리 함수를 붙여 실행 파일을 완성해요.","이 강좌의 실행 버튼은 브라우저에 내장된 실제 Clang 22 컴파일러를 사용해요. 문법 오류가 있으면 컴파일 단계에서 멈추고, 실행 자체가 시작되지 않아요. 반면 0으로 나누기처럼 실행 중에 생기는 문제는 컴파일은 통과하지만 실행이 비정상 종료돼요. '컴파일 오류'와 '실행 오류'를 구분하는 것이 디버깅의 첫걸음이에요."],diagram:"compile"},{heading:"프로그램의 뼈대 해부하기",body:["모든 C 프로그램은 비슷한 뼈대를 가져요. 맨 위의 #include는 도구 상자를 가져오는 줄, int main(void)는 프로그램의 입구, 중괄호 { } 사이는 실행할 문장들, return 0은 정상 종료 신호예요. 문장 끝의 세미콜론은 마침표와 같아서, 빼먹으면 컴파일러가 다음 줄까지 한 문장으로 읽어 오류를 내요.","printf의 첫 번째 인자는 '형식 문자열'이에요. 따옴표 안의 글자는 그대로 출력되고, \\n 같은 이스케이프 문자는 줄바꿈 같은 특별한 동작으로 바뀌어요. 뒤 챕터에서 %d 같은 서식 문자를 배우면 숫자나 변수 값도 이 자리에 끼워 넣을 수 있게 돼요."],code:{title:"뼈대 해부",code:`#include <stdio.h>   // 1. 도구 상자 가져오기

int main(void) {     // 2. 프로그램 입구
    printf("시작!\\n");  // 3. 문장 (끝에 세미콜론)
    return 0;        // 4. 정상 종료 신호
}`}}],pitfalls:[{title:"세미콜론 빼먹기",desc:"printf(...) 뒤에 ; 를 빼먹으면 다음 줄에서 오류가 표시돼 헷갈리기 쉬워요.",fix:"오류 줄 바로 위 문장의 끝부터 확인하세요"},{title:"따옴표 짝 맞추기",desc:'문자열은 큰따옴표 "..." 로 감싸요. 한쪽만 쓰거나 한글 따옴표를 쓰면 오류가 나요.',fix:"키보드의 곧은 큰따옴표로 짝을 맞추세요"},{title:"main 철자와 대소문자",desc:"C는 대소문자를 구분해요. Main, PRINTF처럼 쓰면 다른 이름으로 취급돼 오류가 나요.",fix:"main, printf는 전부 소문자로 쓰세요"}],extraCici:["참고로 return 0의 종료 코드는 이 강좌의 출력 화면 아래에도 표시돼요. 프로그램이 정상적으로 끝나면 '종료 코드 0'이 보이죠. 나중에 조건문과 반복문을 배우면 종료 코드로 성공과 실패를 구분하는 프로그램도 만들 수 있어요.","첫 챕터에서는 외울 게 많아 보이지만, 사실 뼈대는 매번 똑같아요. 실습을 몇 번 반복하면 #include부터 return 0까지 손이 먼저 움직이게 될 거예요. 모르는 단어가 나와도 괜찮아요. 챕터가 진행될수록 하나씩 풀어 설명할게요."],extraSummary:["컴파일 오류는 줄 번호부터, 첫 번째 오류부터 고친다","\\t는 탭, \\\"는 따옴표, \\\\는 역슬래시 자체를 찍는다","들여쓰기와 한 줄 한 문장이 읽기 좋은 코드의 기본이다"],legacyLevel:"기초",legacyIndex:0,legacySolution:`#include <stdio.h>

int main(void) {
    printf("안녕하세요!\\n");
    printf("C언어를 배우고 있어요.\\n");
    printf("잘 부탁드립니다!\\n");
    return 0;
}`,exercises:[{id:"e1",level:"기초",title:"별 계단 출력",task:`printf를 세 번 사용해 아래와 똑같이 별 계단을 출력하세요.

*
**
***`,starter:`#include <stdio.h>

int main(void) {
    // 별을 한 개, 두 개, 세 개씩 출력하세요

    return 0;
}`,stdin:"",expected:`*
**
***`,hint:'printf("*\\n"); printf("**\\n"); 처럼 한 줄씩 출력하면 돼요.',solution:`#include <stdio.h>

int main(void) {
    printf("*\\n");
    printf("**\\n");
    printf("***\\n");
    return 0;
}`},{id:"e2",level:"기본",title:"탭으로 표 맞추기",task:`\\t(탭)를 이용해 이름과 점수를 칸 맞춰 출력하세요. 아래 출력에서 이름과 점수 사이는 탭 문자 하나예요.

이름	점수
씨씨	100`,starter:`#include <stdio.h>

int main(void) {
    // \\t를 넣어 두 줄을 출력하세요

    return 0;
}`,stdin:"",expected:`이름	점수
씨씨	100`,hint:'printf("이름\\t점수\\n"); 처럼 문자열 안에 \\t를 넣으면 탭이 출력돼요.',solution:`#include <stdio.h>

int main(void) {
    printf("이름\\t점수\\n");
    printf("씨씨\\t100\\n");
    return 0;
}`},{id:"e3",level:"응용",title:"계산 결과 출력하기",task:`printf의 서식 문자 %d를 이용해 계산 결과를 출력하세요. 숫자 7, 6, 12는 직접 적지 말고 3 + 4처럼 계산식으로 구하세요.

3 + 4 = 7
10 - 4 = 6
3 x 4 = 12`,starter:`#include <stdio.h>

int main(void) {
    printf("3 + 4 = %d\\n", 3 + 4);
    // 나머지 두 줄도 같은 방식으로 출력하세요

    return 0;
}`,stdin:"",expected:`3 + 4 = 7
10 - 4 = 6
3 x 4 = 12`,hint:'%d 자리에 계산식의 결과가 끼워져요. printf("10 - 4 = %d\\n", 10 - 4); 처럼 쓰세요.',solution:`#include <stdio.h>

int main(void) {
    printf("3 + 4 = %d\\n", 3 + 4);
    printf("10 - 4 = %d\\n", 10 - 4);
    printf("3 x 4 = %d\\n", 3 * 4);
    return 0;
}`},{id:"e4",level:"도전",title:"상자 그리기",task:`printf만으로 아래 상자 모양을 출력하세요. 가로줄은 +----+ 입니다.

+----+
| C! |
+----+`,starter:`#include <stdio.h>

int main(void) {
    // 세 줄을 출력하세요

    return 0;
}`,stdin:"",expected:`+----+
| C! |
+----+`,hint:'가운데 줄은 "| C! |"예요. 공백 위치까지 똑같이 맞춰 보세요.',solution:`#include <stdio.h>

int main(void) {
    printf("+----+\\n");
    printf("| C! |\\n");
    printf("+----+\\n");
    return 0;
}`}]},ch02:{extraGoals:["long, float, unsigned 등 자료형의 크기와 범위를 구분한다","자동 형 변환과 명시적 형 변환(캐스팅)을 사용할 수 있다"],extraSlides:[{title:"자료형 가족 더 만나기",bullets:["short(2바이트), int(4), long long(8): 정수 크기 선택","float(4바이트)보다 double(8)이 더 정밀해요","unsigned int: 음수 없이 0부터 더 큰 수까지","범위를 넘으면 값이 감겨 버리니(오버플로) 주의!"],diagram:"types",code:{title:"크기 확인",code:`#include <stdio.h>

int main(void) {
    printf("short: %zu바이트\\n", sizeof(short));
    printf("long long: %zu바이트\\n", sizeof(long long));
    printf("float: %zu바이트\\n", sizeof(float));
    return 0;
}`}},{title:"형 변환: 상자 옮겨 담기",bullets:["int를 double에 넣으면 자동으로 실수가 돼요","double을 int에 넣으면 소수점 아래가 잘려요","(double)7 / 2 처럼 캐스팅하면 실수 나눗셈이 돼요","7 / 2는 정수끼리라 결과도 정수 3이에요"],code:{title:"나눗셈의 함정",code:`#include <stdio.h>

int main(void) {
    printf("7 / 2 = %d\\n", 7 / 2);
    printf("7.0 / 2 = %.1f\\n", 7.0 / 2);
    printf("(double)7 / 2 = %.1f\\n", (double)7 / 2);
    return 0;
}`},cici:"평균 구할 때 소수점이 사라지면 십중팔구 정수 나눗셈 때문이야!"},{title:"변수의 범위와 수명",bullets:["중괄호 { } 안에서 만든 변수는 그 안에서만 살아요","범위를 벗어나면 변수는 사라져요","같은 이름의 변수를 안쪽에 또 만들면 안쪽이 우선해요","함수 챕터에서 지역 변수로 다시 만나요"],code:{title:"범위 실험",code:`#include <stdio.h>

int main(void) {
    int x = 10;
    {
        int x = 99;
        printf("안쪽 x: %d\\n", x);
    }
    printf("바깥 x: %d\\n", x);
    return 0;
}`}}],lecture:[{heading:"메모리는 주소가 있는 칸의 연속",body:["컴퓨터 메모리는 바이트 단위 칸이 길게 이어진 구조이고, 칸마다 주소가 붙어 있어요. 변수를 선언하면 컴파일러가 자료형 크기만큼 칸을 확보하고, 그 시작 주소를 변수 이름과 연결해요. int age = 17; 이면 4바이트 칸에 17이 이진수로 저장되고, 이후 age를 읽으면 그 칸의 값을 꺼내 와요.","그래서 자료형은 두 가지를 정해요. 몇 바이트를 쓸지와, 그 비트를 어떻게 해석할지예요. 같은 4바이트라도 int로 읽으면 정수, float로 읽으면 실수가 돼요. 포인터 챕터에서 주소를 직접 다루게 되면 이 그림이 훨씬 선명해져요."],diagram:"memory"},{heading:"정수형의 범위와 오버플로",body:["int가 보통 4바이트(32비트)이므로 표현 범위는 약 -21억부터 21억까지예요. 이 범위를 넘는 값을 넣으면 오버플로가 일어나 값이 반대쪽 끝으로 감겨 버려요. 예를 들어 int 최댓값에 1을 더하면 음수가 돼요. 큰 수를 다룰 때는 long long(8바이트)을 쓰면 약 922경까지 표현할 수 있어요.","unsigned를 붙이면 부호 비트까지 숫자에 써서 0부터 약 42억까지 표현해요. 대신 음수를 넣으면 아주 큰 양수로 해석돼요. 개수나 크기처럼 음수가 없는 값에 주로 쓰이며, sizeof의 결과 타입인 size_t도 unsigned 계열이에요."],code:{title:"오버플로 눈으로 보기",code:`#include <stdio.h>
#include <limits.h>

int main(void) {
    int big = INT_MAX;
    printf("int 최댓값: %d\\n", big);
    printf("여기에 1을 더하면: %d\\n", big + 1);
    long long huge = 9000000000LL;
    printf("long long: %lld\\n", huge);
    return 0;
}`}},{heading:"실수형과 정밀도",body:["double은 8바이트로 소수점 아래 약 15자리까지 정확히 표현해요. 다만 0.1처럼 이진수로 딱 떨어지지 않는 수는 근삿값으로 저장돼요. 그래서 0.1 + 0.2를 %.17f로 출력하면 0.30000000000000004 같은 값이 보여요. 돈 계산처럼 정확도가 중요한 곳에서는 정수(원 단위)로 다루는 경우가 많아요.","float은 4바이트라 정밀도가 약 7자리로 낮아요. 특별한 이유가 없으면 실수는 double을 기본으로 쓰는 것이 좋아요. printf에서 %f는 double을 받으며, %.2f처럼 자리수를 지정하면 반올림해서 보여 줘요."]}],pitfalls:[{title:"초기화하지 않은 변수 사용",desc:"int score; 만 선언하고 바로 출력하면 쓰레기 값이 나와요. 실행할 때마다 달라질 수 있어요.",fix:"선언할 때 초기값을 함께 넣으세요"},{title:"정수 나눗셈의 소수점 실종",desc:"7 / 2는 3.5가 아니라 3이에요. 평균이 정수로만 나온다면 이 함정이에요.",fix:"(double)7 / 2처럼 한쪽을 실수로 바꾸세요"},{title:"변수 이름 규칙 위반",desc:"2score처럼 숫자로 시작하거나 my score처럼 공백을 넣으면 오류가 나요. int 같은 예약어도 쓸 수 없어요.",fix:"영문·숫자·_ 조합으로, 숫자로 시작하지 않게 지으세요"}],extraCici:["변수 이름을 지을 때 팁 하나! totalScore처럼 단어 첫 글자를 대문자로 잇는 camelCase나 total_score 같은 snake_case 중 하나로 통일하면 코드가 훨씬 읽기 쉬워져요. C 표준 라이브러리는 snake_case를 주로 써요.","그리고 const 상수는 대문자로 쓰는 관습이 있어요. const double PI = 3.14159; 처럼요. 이름만 봐도 '바꾸면 안 되는 값'임을 알 수 있죠. 다음 챕터에서는 이 상자들에 키보드 입력으로 값을 채워 넣는 법을 배워요."],extraSummary:["int 범위를 넘으면 오버플로로 값이 감긴다, 큰 수는 long long","실수는 double이 기본, 0.1 같은 수는 근삿값으로 저장된다","캐스팅 (double)로 정수 나눗셈의 소수점을 살릴 수 있다"],legacyLevel:"기초",legacyIndex:0,legacySolution:`#include <stdio.h>

int main(void) {
    int year = 2026;
    double temp = 36.5;
    char mark = 'O';
    printf("연도: %d\\n", year);
    printf("체온: %.1f도\\n", temp);
    printf("표시: %c\\n", mark);
    return 0;
}`,exercises:[{id:"e1",level:"기초",title:"변수 값 바꾸기",task:`int 변수 a에 10을 넣고 출력한 뒤, 25로 바꿔 다시 출력하세요.

a = 10
a = 25`,starter:`#include <stdio.h>

int main(void) {
    int a = 10;
    printf("a = %d\\n", a);
    // a를 25로 바꾸고 다시 출력하세요

    return 0;
}`,stdin:"",expected:`a = 10
a = 25`,hint:"a = 25; 라고 다시 대입하면 상자 속 값이 교체돼요.",solution:`#include <stdio.h>

int main(void) {
    int a = 10;
    printf("a = %d\\n", a);
    a = 25;
    printf("a = %d\\n", a);
    return 0;
}`},{id:"e2",level:"기본",title:"두 변수 값 교환",task:`a = 3, b = 7인 두 변수의 값을 임시 변수 temp를 이용해 서로 바꾸고 출력하세요.

a = 7, b = 3`,starter:`#include <stdio.h>

int main(void) {
    int a = 3, b = 7;
    int temp;
    // temp를 이용해 a와 b를 교환하세요

    printf("a = %d, b = %d\\n", a, b);
    return 0;
}`,stdin:"",expected:"a = 7, b = 3",hint:"temp = a; a = b; b = temp; 순서로 옮기면 값이 사라지지 않아요.",solution:`#include <stdio.h>

int main(void) {
    int a = 3, b = 7;
    int temp;
    temp = a;
    a = b;
    b = temp;
    printf("a = %d, b = %d\\n", a, b);
    return 0;
}`},{id:"e3",level:"응용",title:"원의 둘레 구하기",task:`const double PI = 3.14, 반지름 radius = 5로 원의 둘레(2 x PI x radius)를 소수점 첫째 자리까지 출력하세요.

둘레: 31.4`,starter:`#include <stdio.h>

int main(void) {
    const double PI = 3.14;
    int radius = 5;
    // 둘레를 계산해 %.1f로 출력하세요

    return 0;
}`,stdin:"",expected:"둘레: 31.4",hint:'printf("둘레: %.1f\\n", 2 * PI * radius); 처럼 계산식을 바로 넣어도 돼요.',solution:`#include <stdio.h>

int main(void) {
    const double PI = 3.14;
    int radius = 5;
    printf("둘레: %.1f\\n", 2 * PI * radius);
    return 0;
}`},{id:"e4",level:"도전",title:"정수 나눗셈과 실수 나눗셈",task:`7 / 2의 정수 나눗셈 결과와, 캐스팅을 이용한 실수 나눗셈 결과를 각각 출력하세요.

정수 나눗셈: 3
실수 나눗셈: 3.5`,starter:`#include <stdio.h>

int main(void) {
    printf("정수 나눗셈: %d\\n", 7 / 2);
    // (double) 캐스팅으로 실수 나눗셈 결과를 %.1f로 출력하세요

    return 0;
}`,stdin:"",expected:`정수 나눗셈: 3
실수 나눗셈: 3.5`,hint:"(double)7 / 2 로 쓰면 한쪽이 실수가 되어 결과도 실수가 돼요.",solution:`#include <stdio.h>

int main(void) {
    printf("정수 나눗셈: %d\\n", 7 / 2);
    printf("실수 나눗셈: %.1f\\n", (double)7 / 2);
    return 0;
}`}]}};var $0={ch03:{extraGoals:["너비·정렬·0 채우기 등 printf 서식을 표 출력에 활용한다","scanf 반환값으로 입력 성공 여부를 검사할 수 있다"],extraSlides:[{title:"printf 서식 총정리",bullets:["%d 정수, %lld long long, %zu sizeof 결과","%f 실수, %.2f 소수 둘째 자리, %e 지수 표기","%c 문자, %s 문자열, %p 주소(포인터 챕터에서!)","%5d 오른쪽 정렬, %-5d 왼쪽 정렬, %05d 0 채우기"],code:{title:"표처럼 정렬하기",code:`#include <stdio.h>

int main(void) {
    printf("|%6s|%6s|\\n", "이름", "점수");
    printf("|%6s|%6d|\\n", "씨씨", 100);
    printf("|%6s|%6d|\\n", "민준", 85);
    printf("학번: %05d\\n", 42);
    return 0;
}`}},{title:"scanf 반환값 검사하기",bullets:["scanf는 성공적으로 읽은 항목 수를 반환해요","숫자 자리에 글자를 넣으면 읽기에 실패해요","반환값을 검사하면 잘못된 입력을 걸러낼 수 있어요","아래 예제는 입력 칸 값을 바꿔 실험해 보세요"],code:{title:"입력 검사",stdin:"25",code:`#include <stdio.h>

int main(void) {
    int age;
    int ok = scanf("%d", &age);
    if (ok == 1) {
        printf("나이 %d살을 입력받았어요\\n", age);
    } else {
        printf("숫자를 입력해 주세요\\n");
    }
    return 0;
}`},cici:"입력 칸에 'abc'를 넣고 실행해 봐. 반환값 검사가 왜 필요한지 바로 보여!"},{title:"문자 입력과 버퍼 주의",bullets:["%c는 공백과 줄바꿈까지 그대로 읽어요","숫자 입력 뒤 문자 입력 시 엔터가 먼저 읽힐 수 있어요",'scanf(" %c", &ch)처럼 앞에 공백을 넣으면 건너뛰어요',"문자열 %s는 공백에서 끊기니 문장은 fgets를 써요"],code:{title:"숫자 다음 문자 받기",stdin:"7 A",code:`#include <stdio.h>

int main(void) {
    int n;
    char ch;
    scanf("%d", &n);
    scanf(" %c", &ch);
    printf("숫자 %d, 문자 %c\\n", n, ch);
    return 0;
}`}}],lecture:[{heading:"형식 문자열은 작은 언어",body:["printf의 형식 문자열은 %로 시작하는 서식 지시자가 섞인 작은 언어예요. %d는 '여기에 정수를 십진수로 찍어라', %.2f는 '실수를 소수 둘째 자리까지 찍어라'는 명령이죠. 지시자 개수와 뒤에 오는 인자 개수가 맞아야 하고, 자료형도 맞아야 해요. 어긋나면 엉뚱한 값이 찍히거나 프로그램이 죽을 수 있어요.","컴파일러는 -Wall 옵션에서 서식과 인자의 불일치를 경고해 줘요. 이 강좌의 실행 결과 아래 '컴파일러 메시지'에 경고가 보인다면 서식 문자를 먼저 의심해 보세요. 경고를 무시하지 않는 습관이 버그를 크게 줄여 줘요."],diagram:"io"},{heading:"입력 버퍼: 키보드와 프로그램 사이",body:["키보드로 친 글자는 곧장 변수에 들어가지 않고 입력 버퍼라는 임시 공간에 모여요. scanf는 버퍼에서 서식에 맞는 만큼 꺼내 가죠. 숫자를 읽을 때는 앞에 있는 공백과 줄바꿈을 건너뛰지만, %c는 건너뛰지 않고 다음 문자 하나를 그대로 가져와요. 숫자 입력 후 문자 입력이 이상하게 동작하는 이유가 바로 이거예요.","문자열을 읽는 %s도 공백에서 멈춰요. '홍 길동'처럼 공백 있는 이름을 통째로 받으려면 fgets로 한 줄을 읽어야 해요. fgets는 줄바꿈까지 포함해서 가져오므로, 필요하면 끝의 \\n을 지워 주는 처리가 따라와요. 배열·문자열 챕터에서 자세히 다뤄요."],image:"mailbox"},{heading:"&는 왜 붙일까, 다시 보기",body:["scanf가 변수에 값을 '써 넣으려면' 그 변수가 메모리 어디에 있는지 알아야 해요. &age는 age 상자의 주소를 뜻하고, scanf는 그 주소로 찾아가 입력값을 저장해요. 주소 없이 값만 건네면 scanf는 어디에 저장할지 알 수 없어요.","문자열 배열 name은 이름 자체가 첫 칸의 주소처럼 동작해서 &를 붙이지 않아요. 이 차이는 포인터 챕터에서 완전히 이해하게 돼요. 지금은 '숫자·문자 변수에는 &, 문자열 배열에는 & 없음'으로 기억해 두세요."],code:{title:"주소 건네기",stdin:"17",code:`#include <stdio.h>

int main(void) {
    int age;
    printf("나이를 입력하세요: ");
    scanf("%d", &age);   // age 상자의 주소를 건넴
    printf("내년에는 %d살이에요\\n", age + 1);
    return 0;
}`}}],pitfalls:[{title:"scanf에서 & 빼먹기",desc:'scanf("%d", age); 처럼 &를 빼면 프로그램이 죽거나 이상하게 동작해요.',fix:"숫자·문자 변수 앞에는 &를 붙이세요"},{title:"실수 입력에 %f 쓰기",desc:"printf는 %f지만 scanf로 double을 받을 때는 %lf예요. 틀리면 값이 깨져요.",fix:"scanf double 입력은 %lf로 쓰세요"},{title:"서식과 자료형 불일치",desc:"double 값을 %d로 찍으면 엉뚱한 숫자가 나와요. 컴파일러 경고가 힌트예요.",fix:"정수는 %d, 실수는 %f, 문자는 %c로 맞추세요"}],extraCici:['printf에 인자를 여러 개 넣을 때는 왼쪽부터 서식 지시자와 하나씩 짝을 이뤄요. printf("%d + %d = %d", a, b, a + b)처럼 계산식을 바로 넣어도 돼요. 실습에서 자주 쓰게 될 패턴이에요.',"입력 칸이 있는 예제는 값을 바꿔 가며 실행해 보는 게 최고의 공부예요. 음수, 0, 아주 큰 수를 넣어 보면 프로그램이 어떻게 반응하는지, 어디서 깨지는지 알 수 있거든요. 경계값을 시험하는 습관은 실무에서도 그대로 쓰여요."],extraSummary:["%5d, %-5d, %05d로 너비와 정렬을 조절한다","scanf 반환값으로 입력 성공 여부를 검사한다",'숫자 입력 뒤 문자 입력은 " %c"로 줄바꿈을 건너뛴다'],legacyLevel:"기본",legacyIndex:1,legacySolution:`#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d x %d = %d\\n", a, b, a * b);
    return 0;
}`,exercises:[{id:"e1",level:"기초",title:"내년 나이 계산",task:`입력으로 주어지는 나이(입력 칸: 17)를 읽어 내년 나이를 출력하세요.

내년에는 18살이에요`,starter:`#include <stdio.h>

int main(void) {
    int age;
    // scanf로 나이를 입력받으세요 (& 주의)

    // age + 1을 출력하세요
    return 0;
}`,stdin:"17",expected:"내년에는 18살이에요",hint:'scanf("%d", &age); 로 읽고 printf("내년에는 %d살이에요\\n", age + 1); 로 출력하세요.',solution:`#include <stdio.h>

int main(void) {
    int age;
    scanf("%d", &age);
    printf("내년에는 %d살이에요\\n", age + 1);
    return 0;
}`},{id:"e2",level:"기본",title:"두 실수의 평균",task:`입력으로 주어지는 두 실수(입력 칸: 80.5 92.5)를 읽어 평균을 소수점 첫째 자리까지 출력하세요. double 입력 서식은 %lf예요.

평균: 86.5`,starter:`#include <stdio.h>

int main(void) {
    double a, b;
    // %lf로 두 실수를 입력받으세요

    // 평균을 %.1f로 출력하세요
    return 0;
}`,stdin:"80.5 92.5",expected:"평균: 86.5",hint:'scanf("%lf %lf", &a, &b); 로 읽고 (a + b) / 2를 출력하세요.',solution:`#include <stdio.h>

int main(void) {
    double a, b;
    scanf("%lf %lf", &a, &b);
    printf("평균: %.1f\\n", (a + b) / 2);
    return 0;
}`},{id:"e3",level:"응용",title:"이름과 나이 함께 받기",task:`입력으로 주어지는 이름과 나이(입력 칸: 씨씨 7)를 읽어 아래 형식으로 출력하세요. 이름은 char 배열로 받아요.

씨씨님은 7살이에요`,starter:`#include <stdio.h>

int main(void) {
    char name[20];
    int age;
    // 이름(%s, & 없음)과 나이(%d, & 있음)를 입력받으세요

    // 출력하세요
    return 0;
}`,stdin:"씨씨 7",expected:"씨씨님은 7살이에요",hint:'scanf("%19s %d", name, &age); 처럼 한 번에 읽을 수 있어요.',solution:`#include <stdio.h>

int main(void) {
    char name[20];
    int age;
    scanf("%19s %d", name, &age);
    printf("%s님은 %d살이에요\\n", name, age);
    return 0;
}`},{id:"e4",level:"도전",title:"서식 정렬 마스터",task:`숫자 42를 이용해 너비 5 오른쪽 정렬, 너비 5 왼쪽 정렬, 너비 5에 0 채우기를 각각 대괄호 안에 출력하세요.

[   42]
[42   ]
[00042]`,starter:`#include <stdio.h>

int main(void) {
    // %5d, %-5d, %05d를 각각 사용하세요

    return 0;
}`,stdin:"",expected:`[   42]
[42   ]
[00042]`,hint:'printf("[%5d]\\n", 42); 처럼 대괄호는 서식 문자 앞뒤에 그대로 적으면 돼요.',solution:`#include <stdio.h>

int main(void) {
    printf("[%5d]\\n", 42);
    printf("[%-5d]\\n", 42);
    printf("[%05d]\\n", 42);
    return 0;
}`}]},ch04:{extraGoals:["복합 대입 연산자 +=, -=, *=를 누적 계산에 활용한다","비트 연산 &, |, ^, <<, >>의 기본 동작을 설명할 수 있다"],extraSlides:[{title:"복합 대입 연산자",bullets:["score += 10; 은 score = score + 10; 의 줄임말","-=, *=, /=, %= 도 같은 방식으로 써요","누적 합, 카운터 증가에 자주 등장해요","읽기도 쉽고 실수도 줄어요"],code:{title:"점수 누적",code:`#include <stdio.h>

int main(void) {
    int score = 80;
    score += 15;
    score -= 5;
    score *= 2;
    printf("최종 점수: %d\\n", score);
    return 0;
}`}},{title:"비트 연산 맛보기",bullets:["& 둘 다 1일 때 1, | 하나라도 1이면 1, ^ 다르면 1","<< 왼쪽으로 밀면 2배, >> 오른쪽으로 밀면 절반","하드웨어 제어와 플래그 관리에 쓰여요","논리 연산자 &&, ||와 헷갈리지 마세요"],code:{title:"비트 연산",code:`#include <stdio.h>

int main(void) {
    printf("6 & 3 = %d\\n", 6 & 3);
    printf("6 | 3 = %d\\n", 6 | 3);
    printf("1 << 4 = %d\\n", 1 << 4);
    printf("32 >> 2 = %d\\n", 32 >> 2);
    return 0;
}`},cici:"6은 이진수 110, 3은 011이야. 자리별로 비교하면 &는 010=2가 되지!"},{title:"단락 평가: 똑똑한 &&와 ||",bullets:["&&는 앞이 거짓이면 뒤를 아예 검사하지 않아요","||는 앞이 참이면 뒤를 검사하지 않아요","x != 0 && 10 / x > 1 처럼 0 나누기를 막을 수 있어요","조건 순서를 바꾸면 안전장치가 무너져요"],code:{title:"0 나누기 방지",code:`#include <stdio.h>

int main(void) {
    int x = 0;
    if (x != 0 && 10 / x > 1) {
        printf("몫이 1보다 커요\\n");
    } else {
        printf("안전하게 건너뛰었어요\\n");
    }
    return 0;
}`}}],lecture:[{heading:"연산자는 값으로 평가되는 식",body:["C에서 연산자는 피연산자들과 함께 '식(expression)'을 만들고, 식은 하나의 값으로 평가돼요. 3 + 4는 7이라는 값이고, a > b는 참이면 1, 거짓이면 0이라는 값이에요. 대입식 a = 5도 5라는 값을 가져서, a = b = 5처럼 연달아 쓸 수 있어요.","비교 연산자의 결과가 0과 1이라는 점은 C의 특징이에요. 전용 불리언 타입이 없던 시절부터 이어진 약속이죠. stdbool.h를 포함하면 bool, true, false도 쓸 수 있지만 내부적으로는 여전히 정수예요. 조건문 챕터에서 이 약속이 중요해져요."],diagram:"precedence"},{heading:"나머지 연산자의 활용법",body:["%는 나눗셈의 나머지를 구해요. 짝·홀 판정(n % 2), 자리수 분리(n % 10은 일의 자리), 주기 반복(i % 7은 요일), 범위 제한(rand() % 100은 0~99) 등 쓰임새가 아주 많아요. 실습의 시간 변환처럼 몫(/)과 나머지(%)를 짝으로 쓰면 단위 변환을 깔끔하게 표현할 수 있어요.","주의할 점은 음수의 나머지예요. C에서 -7 % 3은 -1이에요. 부호가 왼쪽 피연산자를 따라가거든요. 수학의 나머지(양수)와 다를 수 있으니, 음수가 들어올 수 있는 입력에서는 조심해야 해요."],code:{title:"자리수 분리",code:`#include <stdio.h>

int main(void) {
    int n = 472;
    printf("백의 자리: %d\\n", n / 100);
    printf("십의 자리: %d\\n", (n / 10) % 10);
    printf("일의 자리: %d\\n", n % 10);
    return 0;
}`}},{heading:"증감 연산자의 앞뒤 차이",body:["i++는 '지금 값을 쓰고 나서 1 증가', ++i는 '먼저 1 증가하고 그 값을 쓰기'예요. 단독 문장으로 쓸 때는 둘 다 같은 결과지만, 식 안에 넣으면 차이가 드러나요. int a = i++; 와 int a = ++i; 는 a에 들어가는 값이 달라요.",'한 식 안에서 같은 변수를 여러 번 바꾸는 코드는 피하세요. printf("%d %d", i++, i++); 같은 코드는 실행 순서가 정해져 있지 않아 컴파일러마다 결과가 다를 수 있어요. 읽기 쉬운 코드가 결국 정확한 코드예요.']}],pitfalls:[{title:"=와 == 혼동",desc:"if (x = 5)는 비교가 아니라 대입이라 항상 참이 돼요. 조건문에서 가장 유명한 실수예요.",fix:"비교는 ==, 대입은 =로 구분하세요"},{title:"0으로 나누기",desc:"정수를 0으로 나누면 프로그램이 강제 종료돼요. 입력값이 분모라면 검사가 필요해요.",fix:"나누기 전에 분모가 0인지 확인하세요"},{title:"우선순위 착각",desc:"a + b / 2는 (a + b) / 2가 아니에요. 평균 계산에서 자주 틀려요.",fix:"헷갈리면 괄호를 명시적으로 쓰세요"}],extraCici:["연산자 우선순위를 전부 외울 필요는 없어요. 괄호, 곱셈·나눗셈, 덧셈·뺄셈, 비교, 논리 순서만 기억하고 나머지는 괄호로 명확히 쓰는 게 실무 스타일이에요. 괄호는 공짜니까요!","복합 대입 연산자는 반복문 챕터에서 누적 합을 구할 때 매일 쓰게 돼요. sum += i; 한 줄이 반복문의 심장이라고 해도 과언이 아니죠. 실습에서 손에 익혀 두세요."],extraSummary:["복합 대입 +=, -=는 누적 계산의 기본 도구다","비트 연산은 자리별 비교, <<는 2배, >>는 절반","&&와 ||는 단락 평가로 뒤쪽 검사를 건너뛸 수 있다"],legacyLevel:"응용",legacyIndex:3,legacySolution:`#include <stdio.h>

int main(void) {
    int total;
    scanf("%d", &total);
    int h = total / 3600;
    int m = (total % 3600) / 60;
    int s = total % 60;
    printf("%d시간 %d분 %d초\\n", h, m, s);
    return 0;
}`,exercises:[{id:"e1",level:"기초",title:"사칙연산 총출동",task:`a = 17, b = 5로 합, 차, 곱, 몫, 나머지를 아래 형식으로 출력하세요.

17 + 5 = 22
17 - 5 = 12
17 x 5 = 85
17 / 5 = 3
17 % 5 = 2`,starter:`#include <stdio.h>

int main(void) {
    int a = 17, b = 5;
    printf("%d + %d = %d\\n", a, b, a + b);
    // 차, 곱, 몫, 나머지도 같은 방식으로 출력하세요
    // % 기호 자체를 출력하려면 %%라고 써요

    return 0;
}`,stdin:"",expected:`17 + 5 = 22
17 - 5 = 12
17 x 5 = 85
17 / 5 = 3
17 % 5 = 2`,hint:'나머지 줄은 printf("%d %% %d = %d\\n", a, b, a % b); 처럼 %%로 %를 찍어요.',solution:`#include <stdio.h>

int main(void) {
    int a = 17, b = 5;
    printf("%d + %d = %d\\n", a, b, a + b);
    printf("%d - %d = %d\\n", a, b, a - b);
    printf("%d x %d = %d\\n", a, b, a * b);
    printf("%d / %d = %d\\n", a, b, a / b);
    printf("%d %% %d = %d\\n", a, b, a % b);
    return 0;
}`},{id:"e2",level:"기본",title:"복합 대입으로 점수 관리",task:`score = 80에서 시작해 += 15, -= 5를 차례로 적용하고 최종 점수를 출력하세요.

최종 점수: 90`,starter:`#include <stdio.h>

int main(void) {
    int score = 80;
    // score += 15; 와 score -= 5; 를 적용하세요

    printf("최종 점수: %d\\n", score);
    return 0;
}`,stdin:"",expected:"최종 점수: 90",hint:"score += 15; 는 score = score + 15; 와 같아요.",solution:`#include <stdio.h>

int main(void) {
    int score = 80;
    score += 15;
    score -= 5;
    printf("최종 점수: %d\\n", score);
    return 0;
}`},{id:"e3",level:"기본",title:"증감 연산자 앞뒤 차이",task:`i = 5에서 시작해 i++를 출력하고, 이어서 ++i를 출력하세요. 두 출력이 어떻게 다른지 확인해 보세요.

5
7`,starter:`#include <stdio.h>

int main(void) {
    int i = 5;
    printf("%d\\n", i++);
    // ++i를 출력하세요

    return 0;
}`,stdin:"",expected:`5
7`,hint:"i++는 5를 출력한 뒤 i가 6이 되고, ++i는 먼저 7로 만든 뒤 출력해요.",solution:`#include <stdio.h>

int main(void) {
    int i = 5;
    printf("%d\\n", i++);
    printf("%d\\n", ++i);
    return 0;
}`},{id:"e4",level:"도전",title:"세 자리 수 분해",task:`입력으로 주어지는 세 자리 정수(입력 칸: 472)의 백의 자리, 십의 자리, 일의 자리를 각각 출력하세요.

백의 자리: 4
십의 자리: 7
일의 자리: 2`,starter:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // / 와 %를 조합해 각 자리수를 구하세요

    return 0;
}`,stdin:"472",expected:`백의 자리: 4
십의 자리: 7
일의 자리: 2`,hint:"백의 자리는 n / 100, 십의 자리는 (n / 10) % 10, 일의 자리는 n % 10이에요.",solution:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    printf("백의 자리: %d\\n", n / 100);
    printf("십의 자리: %d\\n", (n / 10) % 10);
    printf("일의 자리: %d\\n", n % 10);
    return 0;
}`}]}};var tm={ch05:{extraGoals:["중첩 if로 여러 조건을 단계별로 검사할 수 있다","switch의 fallthrough를 의도적으로 활용할 수 있다"],extraSlides:[{title:"중첩 if: 조건 안의 조건",bullets:["if 블록 안에 또 if를 넣을 수 있어요","바깥 조건을 통과한 경우에만 안쪽을 검사해요","들여쓰기로 단계를 구분하면 읽기 쉬워요","너무 깊어지면 &&로 합치는 것도 방법이에요"],code:{title:"입장 검사",stdin:"20 1",code:`#include <stdio.h>

int main(void) {
    int age, ticket;
    scanf("%d %d", &age, &ticket);
    if (age >= 19) {
        if (ticket) {
            printf("입장하세요\\n");
        } else {
            printf("표가 필요해요\\n");
        }
    } else {
        printf("19세 이상만 입장할 수 있어요\\n");
    }
    return 0;
}`}},{title:"switch의 fallthrough 활용",bullets:["break가 없으면 다음 case로 흘러내려요(fallthrough)","여러 case가 같은 처리를 할 때 묶어서 써요","의도한 fallthrough인지 주석으로 표시하세요","default는 어떤 case에도 안 맞을 때 실행돼요"],code:{title:"주말 판정",stdin:"6",code:`#include <stdio.h>

int main(void) {
    int day;
    scanf("%d", &day);
    switch (day) {
        case 6:
        case 7:
            printf("주말이에요\\n");
            break;
        default:
            printf("평일이에요\\n");
            break;
    }
    return 0;
}`},cici:"case 6과 7을 붙여 쓴 게 fallthrough 활용이야. break를 빼먹은 실수와 구분되게 주석을 달자!"},{title:"범위 검사 패턴",bullets:["0 <= x && x <= 100 처럼 양쪽을 모두 검사해요","수학처럼 0 <= x <= 100 으로 쓰면 안 돼요","C에서는 (0 <= x) 결과가 0/1이라 엉뚱해져요","범위 밖 입력을 거르는 검증에 자주 써요"],code:{title:"점수 범위 검사",stdin:"85",code:`#include <stdio.h>

int main(void) {
    int score;
    scanf("%d", &score);
    if (score >= 0 && score <= 100) {
        printf("유효한 점수예요\\n");
    } else {
        printf("점수는 0~100 사이여야 해요\\n");
    }
    return 0;
}`}}],lecture:[{heading:"조건문은 프로그램의 갈림길",body:["프로그램이 단순히 위에서 아래로만 실행되면 계산기에 불과해요. 조건문이 있어야 입력과 상황에 따라 다른 길을 선택할 수 있죠. if는 조건식이 0이 아니면 참으로 취급해 블록을 실행하고, 0이면 건너뛰어요. 비교 연산자뿐 아니라 변수 자체도 조건이 될 수 있어요. if (count)는 count가 0이 아닐 때 참이에요.","else if 사다리는 위에서부터 차례로 검사해 처음 참인 블록 하나만 실행해요. 그래서 순서가 중요해요. 학점 판정에서 90점 이상(A)을 먼저 검사해야 85점 조건(B)에 걸리지 않죠. 범위가 큰 조건을 뒤에 두는 것이 사다리 설계의 핵심이에요."],diagram:"branch"},{heading:"if와 switch, 언제 무엇을 쓸까",body:["비교 대상이 하나의 변수이고 값이 딱 떨어지는 경우(메뉴 번호, 요일, 등급 문자)에는 switch가 읽기 쉬워요. 범위 비교(score >= 90)나 복합 조건(age >= 19 && ticket)에는 if가 맞아요. switch의 case에는 정수 상수만 올 수 있고, 실수나 문자열은 쓸 수 없어요.","switch에서 break를 빼먹으면 다음 case까지 실행되는 fallthrough가 일어나요. 의도적으로 묶을 때는 유용하지만, 실수로 빠뜨리면 찾기 어려운 버그가 돼요. case마다 break를 확인하는 습관을 들이세요."]},{heading:"조건을 뒤집어 읽기 쉽게",body:["조건이 복잡하면 부정 연산자 !와 드모르간 법칙으로 단순화할 수 있어요. !(a && b)는 !a || !b와 같고, !(a || b)는 !a && !b와 같아요. 예를 들어 '범위 밖'은 score < 0 || score > 100으로 쓰는 편이 !(score >= 0 && score <= 100)보다 읽기 쉬워요.","삼항 연산자 조건 ? 값1 : 값2는 짧은 선택을 한 줄로 표현해요. 변수 초기화나 printf 인자에서 빛나지만, 중첩해서 쓰면 오히려 읽기 어려워져요. 한 단계까지만 쓰는 것을 권해요."],code:{title:"삼항 연산자 활용",stdin:"72",code:`#include <stdio.h>

int main(void) {
    int score;
    scanf("%d", &score);
    printf("%d점은 %s예요\\n", score,
           score >= 60 ? "합격" : "불합격");
    return 0;
}`}}],pitfalls:[{title:"if 뒤 세미콜론",desc:"if (x > 0); 처럼 세미콜론을 찍으면 빈 문장이 조건에 걸리고, 다음 블록은 항상 실행돼요.",fix:"if 조건 뒤에는 세미콜론을 찍지 마세요"},{title:"범위 검사를 수학식으로 쓰기",desc:"0 <= x <= 100은 C에서 항상 참이 될 수 있어요. (0 <= x)의 결과 0/1과 100을 비교하기 때문이에요.",fix:"x >= 0 && x <= 100으로 나눠 쓰세요"},{title:"switch break 누락",desc:"break가 없으면 다음 case까지 줄줄이 실행돼요.",fix:"case 끝마다 break를 확인하세요"}],extraCici:["조건문을 짤 때는 경계값을 꼭 시험해 보세요. 60점 합격이면 59, 60, 61을 넣어 보는 거예요. >=와 >의 차이는 경계에서만 드러나거든요. 실습 입력 칸의 값을 바꿔 가며 확인하는 습관이 중요해요.","윤년 판정 실습은 조건 조합의 좋은 연습이에요. '4로 나누어떨어지고, (100으로 나누어떨어지지 않거나 400으로 나누어떨어진다)'를 괄호로 묶어 표현하면 규칙이 코드에 그대로 드러나요."],extraSummary:["else if 사다리는 순서가 중요하다, 좁은 범위부터 검사한다","범위 검사는 &&로 양쪽을 나눠 쓴다","switch fallthrough는 묶음 처리에 활용하되 break를 확인한다"],legacyLevel:"도전",legacyIndex:4,legacySolution:`#include <stdio.h>

int main(void) {
    int year;
    scanf("%d", &year);
    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
        printf("윤년\\n");
    } else {
        printf("평년\\n");
    }
    return 0;
}`,exercises:[{id:"e1",level:"기초",title:"양수·음수·0 판정",task:'입력으로 주어지는 정수(입력 칸: -3)가 양수면 "양수", 음수면 "음수", 0이면 "0"을 출력하세요.',starter:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // if - else if - else로 판정하세요

    return 0;
}`,stdin:"-3",expected:"음수",hint:"if (n > 0) ... else if (n < 0) ... else ... 순서로 검사하세요.",solution:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n > 0) {
        printf("양수\\n");
    } else if (n < 0) {
        printf("음수\\n");
    } else {
        printf("0\\n");
    }
    return 0;
}`},{id:"e2",level:"기본",title:"성인 판정",task:'입력으로 주어지는 나이(입력 칸: 19)가 19세 이상이면 "성인입니다", 아니면 "미성년자입니다"를 출력하세요.',starter:`#include <stdio.h>

int main(void) {
    int age;
    scanf("%d", &age);
    // age >= 19인지 검사하세요

    return 0;
}`,stdin:"19",expected:"성인입니다",hint:"경계값 19가 포함되도록 >=를 쓰세요.",solution:`#include <stdio.h>

int main(void) {
    int age;
    scanf("%d", &age);
    if (age >= 19) {
        printf("성인입니다\\n");
    } else {
        printf("미성년자입니다\\n");
    }
    return 0;
}`},{id:"e3",level:"기본",title:"학점 계산기",task:`입력으로 주어지는 점수(입력 칸: 85)에 대해 90 이상 A, 80 이상 B, 70 이상 C, 60 이상 D, 그 외 F로 학점을 출력하세요.

학점: B`,starter:`#include <stdio.h>

int main(void) {
    int score;
    scanf("%d", &score);
    char grade;
    // else if 사다리로 grade를 정하세요

    printf("학점: %c\\n", grade);
    return 0;
}`,stdin:"85",expected:"학점: B",hint:"90 이상부터 차례로 검사하면 범위를 양쪽 다 적지 않아도 돼요.",solution:`#include <stdio.h>

int main(void) {
    int score;
    scanf("%d", &score);
    char grade;
    if (score >= 90) grade = 'A';
    else if (score >= 80) grade = 'B';
    else if (score >= 70) grade = 'C';
    else if (score >= 60) grade = 'D';
    else grade = 'F';
    printf("학점: %c\\n", grade);
    return 0;
}`},{id:"e4",level:"응용",title:"세 수 중 가장 큰 수",task:`입력으로 주어지는 세 정수(입력 칸: 12 30 7) 중 가장 큰 수를 출력하세요.

가장 큰 수: 30`,starter:`#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    int max = a;
    // b, c와 비교해 max를 갱신하세요

    printf("가장 큰 수: %d\\n", max);
    return 0;
}`,stdin:"12 30 7",expected:"가장 큰 수: 30",hint:"if (b > max) max = b; if (c > max) max = c; 처럼 후보를 하나씩 비교하세요.",solution:`#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    int max = a;
    if (b > max) max = b;
    if (c > max) max = c;
    printf("가장 큰 수: %d\\n", max);
    return 0;
}`}]},ch06:{extraGoals:["누적 패턴(합·곱·개수·최댓값)을 반복문으로 구현한다","무한 반복의 원인과 탈출 조건을 설명할 수 있다"],extraSlides:[{title:"누적 패턴 총정리",bullets:["합: sum = 0에서 시작해 sum += i","곱: fact = 1에서 시작해 fact *= i","개수: 조건에 맞으면 count++","최댓값: 첫 값으로 시작해 더 크면 교체"],code:{title:"개수 세기",code:`#include <stdio.h>

int main(void) {
    int count = 0;
    for (int i = 1; i <= 20; i++) {
        if (i % 3 == 0) count++;
    }
    printf("1~20 중 3의 배수: %d개\\n", count);
    return 0;
}`}},{title:"무한 반복과 탈출 조건",bullets:["조건이 영원히 참이면 프로그램이 멈추지 않아요","반복 변수를 바꾸는 코드가 있는지 확인하세요","while (1) + break 패턴은 입력 종료에 자주 써요","이 강좌에서는 실행 시간 초과로 중단돼요"],code:{title:"0 입력까지 합산",stdin:"5 3 8 0",code:`#include <stdio.h>

int main(void) {
    int n, sum = 0;
    while (1) {
        scanf("%d", &n);
        if (n == 0) break;
        sum += n;
    }
    printf("합계: %d\\n", sum);
    return 0;
}`},cici:"입력 칸의 마지막 0을 지우고 실행하면 어떻게 될까? 무한 반복을 체험해 봐!"},{title:"반복문으로 패턴 만들기",bullets:["바깥 반복은 줄, 안쪽 반복은 칸을 담당해요","줄마다 별 개수가 바뀌면 안쪽 조건에 바깥 변수를 써요",'printf("*")로 줄바꿈 없이 찍고, 줄 끝에서 \\n',"별 삼각형, 구구단 표가 대표 패턴이에요"],image:"carousel",code:{title:"역삼각형",code:`#include <stdio.h>

int main(void) {
    for (int row = 4; row >= 1; row--) {
        for (int col = 1; col <= row; col++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}`}}],lecture:[{heading:"반복문 세 형제, 선택 기준",body:["for는 횟수가 정해졌거나 카운터가 중심일 때, while은 조건이 중심일 때, do-while은 최소 한 번은 실행해야 할 때 써요. 세 문법은 서로 바꿔 쓸 수 있지만, 의도가 드러나는 쪽을 고르면 코드가 읽기 쉬워져요. 배열 순회처럼 시작·끝·증감이 한눈에 보이는 경우 for가 특히 좋아요.","for의 세 부분(초기화; 조건; 증감)은 모두 생략할 수 있어요. for (;;)는 무한 반복이죠. 조건 검사는 매 반복 시작 전에 일어나므로, 처음부터 거짓이면 몸통은 한 번도 실행되지 않아요. do-while만 몸통을 먼저 실행하고 조건을 검사해요."],diagram:"loop"},{heading:"break와 continue의 자리",body:["break는 반복문을 즉시 빠져나가고, continue는 이번 회차의 나머지를 건너뛰고 다음 회차로 넘어가요. 중첩 반복문에서 break는 가장 안쪽 반복문 하나만 빠져나가요. 바깥까지 한 번에 나가려면 플래그 변수를 쓰거나 함수로 분리해 return하는 방법이 있어요.","continue를 쓸 때는 증감 코드가 건너뛰어지지 않는지 조심하세요. while문에서 i++ 앞에 continue가 있으면 i가 영원히 그대로라 무한 반복이 될 수 있어요. for문은 증감이 자동으로 실행돼 상대적으로 안전해요."]},{heading:"반복 횟수 세기: 경계값의 기술",body:["for (int i = 0; i < 5; i++)는 0,1,2,3,4 다섯 번, for (int i = 1; i <= 5; i++)는 1부터 5까지 다섯 번 실행돼요. 배열 인덱스는 0부터라 i < n 패턴이 표준이고, 사람 기준 횟수는 i <= n이 직관적이에요. 한 번 더 또는 덜 도는 실수(off-by-one)는 가장 흔한 반복문 버그예요.","확인법은 간단해요. n에 1 같은 작은 값을 넣어 손으로 세어 보는 거예요. 경계값 테스트는 조건문에서 배운 습관 그대로 반복문에도 적용돼요."],code:{title:"두 가지 세기",code:`#include <stdio.h>

int main(void) {
    for (int i = 0; i < 5; i++) printf("%d ", i);
    printf("\\n");
    for (int i = 1; i <= 5; i++) printf("%d ", i);
    printf("\\n");
    return 0;
}`}}],pitfalls:[{title:"for 뒤 세미콜론",desc:"for (int i = 0; i < 5; i++); 처럼 세미콜론을 찍으면 몸통이 빈 문장이 돼요.",fix:"for 조건 뒤에는 세미콜론을 찍지 마세요"},{title:"누적 변수 초기화 누락",desc:"sum을 0으로 초기화하지 않으면 쓰레기 값부터 누적돼요. 곱셈 누적은 1에서 시작해야 해요.",fix:"합은 0, 곱은 1로 초기화하세요"},{title:"무한 반복",desc:"반복 변수를 바꾸지 않거나 조건 방향이 반대면 끝나지 않아요.",fix:"몸통에서 조건이 거짓 쪽으로 가는지 확인하세요"}],extraCici:['구구단 실습처럼 표를 출력할 때는 %2d 같은 너비 서식으로 칸을 맞추면 훨씬 보기 좋아요. printf("%d x %d = %2d\\n", ...)처럼요. 서식 문자는 출력 디자인의 도구예요.',"소수 판정 도전 실습은 '나누어떨어지는 수가 하나라도 있으면 소수가 아니다'라는 판정을 플래그 변수로 표현해요. break로 일찍 빠져나오는 최적화도 함께 연습해 보세요."],extraSummary:["합은 0, 곱은 1, 개수는 0에서 누적을 시작한다","break는 탈출, continue는 이번 회차 건너뛰기","i < n과 i <= n의 경계를 작은 값으로 검증한다"],legacyLevel:"기본",legacyIndex:2,legacySolution:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int fact = 1;
    for (int i = 1; i <= n; i++) {
        fact *= i;
    }
    printf("%d! = %d\\n", n, fact);
    return 0;
}`,exercises:[{id:"e1",level:"기초",title:"1부터 5까지 출력",task:`for 반복문으로 1부터 5까지 한 줄에 하나씩 출력하세요.

1
2
3
4
5`,starter:`#include <stdio.h>

int main(void) {
    // for (int i = 1; i <= 5; i++) 로 출력하세요

    return 0;
}`,stdin:"",expected:`1
2
3
4
5`,hint:'printf("%d\\n", i); 를 반복 몸통에 넣으면 돼요.',solution:`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        printf("%d\\n", i);
    }
    return 0;
}`},{id:"e2",level:"기본",title:"짝수만 출력",task:`1부터 10까지 중 짝수만 공백으로 구분해 한 줄에 출력하세요.

2 4 6 8 10`,starter:`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 10; i++) {
        // 짝수일 때만 출력하세요
    }
    printf("\\n");
    return 0;
}`,stdin:"",expected:"2 4 6 8 10",hint:'if (i % 2 == 0) printf("%d ", i); 처럼 조건을 걸면 돼요.',solution:`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`},{id:"e3",level:"응용",title:"구구단 3단",task:`반복문으로 구구단 3단을 아래 형식으로 출력하세요.

3 x 1 = 3
3 x 2 = 6
... (9단까지)
3 x 9 = 27`,starter:`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 9; i++) {
        // "3 x i = 결과" 형식으로 출력하세요
    }
    return 0;
}`,stdin:"",expected:`3 x 1 = 3
3 x 2 = 6
3 x 3 = 9
3 x 4 = 12
3 x 5 = 15
3 x 6 = 18
3 x 7 = 21
3 x 8 = 24
3 x 9 = 27`,hint:'printf("3 x %d = %d\\n", i, 3 * i); 한 줄이면 돼요.',solution:`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 9; i++) {
        printf("3 x %d = %d\\n", i, 3 * i);
    }
    return 0;
}`},{id:"e4",level:"도전",title:"소수 판정",task:'입력으로 주어지는 정수(입력 칸: 17)가 소수면 "소수입니다", 아니면 "소수가 아닙니다"를 출력하세요. 2부터 자기 자신 직전까지 나누어떨어지는 수가 있는지 검사해 보세요.',starter:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int isPrime = 1;
    // 2부터 n-1까지 나누어떨어지면 isPrime = 0

    printf("%s\\n", isPrime ? "소수입니다" : "소수가 아닙니다");
    return 0;
}`,stdin:"17",expected:"소수입니다",hint:"for (int i = 2; i < n; i++) if (n % i == 0) { isPrime = 0; break; } 로 검사하세요.",solution:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int isPrime = 1;
    for (int i = 2; i < n; i++) {
        if (n % i == 0) {
            isPrime = 0;
            break;
        }
    }
    printf("%s\\n", isPrime ? "소수입니다" : "소수가 아닙니다");
    return 0;
}`}]}};var em={ch07:{extraGoals:["strcmp, strcat, strcpy 등 문자열 함수를 구분해 쓴다","2차원 배열을 이중 반복문으로 순회할 수 있다"],extraSlides:[{title:"배열 경계 지키기",bullets:["int a[5]의 유효 인덱스는 0~4뿐이에요","a[5] 접근은 다른 메모리를 건드리는 위험한 실수","C는 경계를 검사해 주지 않아요. 개발자 책임!","크기를 변수로 관리하면 실수가 줄어요"],diagram:"array",cici:"기차 칸이 5개인데 6번째 칸에 앉으려는 것과 같아. 인덱스 범위를 꼭 확인하자!"},{title:"문자열 함수 심화",bullets:["strlen: 길이, strcpy: 복사, strcat: 이어 붙이기","strcmp(a, b): 같으면 0, 사전 순 비교 결과 반환","문자열 비교에 ==를 쓰면 주소 비교가 돼요","#include <string.h> 가 필요해요"],code:{title:"문자열 비교와 연결",code:`#include <stdio.h>
#include <string.h>

int main(void) {
    char a[20] = "cici";
    char b[20] = "cici";
    printf("비교 결과: %d\\n", strcmp(a, b));
    strcat(a, " cat");
    printf("연결 결과: %s\\n", a);
    return 0;
}`}},{title:"2차원 배열 순회",bullets:["int grid[2][3]은 2행 3열 표예요","바깥 반복은 행, 안쪽 반복은 열을 담당해요","grid[row][col] 순서로 접근해요","좌석표, 게임 보드, 행렬에 쓰여요"],code:{title:"표 출력",code:`#include <stdio.h>

int main(void) {
    int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};
    for (int r = 0; r < 2; r++) {
        for (int c = 0; c < 3; c++) {
            printf("%d ", grid[r][c]);
        }
        printf("\\n");
    }
    return 0;
}`}}],lecture:[{heading:"배열은 메모리에 연속으로 놓인다",body:["배열의 칸들은 메모리에 빈틈없이 연속으로 배치돼요. int scores[5]라면 4바이트 칸 다섯 개가 이어져 총 20바이트를 차지하죠. 그래서 scores[i]의 주소는 시작 주소 + i × 4바이트로 바로 계산할 수 있고, 어떤 칸이든 같은 속도로 접근할 수 있어요.","인덱스가 0부터 시작하는 이유도 여기에 있어요. 인덱스는 '시작점에서 몇 칸 떨어졌는가'를 뜻하거든요. 첫 칸은 0칸 떨어져 있으니 scores[0]이죠. 포인터 챕터에서 scores[i]가 *(scores + i)와 같다는 것을 확인하게 돼요."],image:"train"},{heading:"문자열의 끝을 알리는 널 문자",body:[`C에는 별도의 문자열 타입이 없어요. 문자열은 char 배열에 문자들을 담고, 끝에 널 문자 '\\0'(값 0)을 붙여 끝을 표시해요. "cat"은 'c', 'a', 't', '\\0' 네 칸을 차지해요. strlen은 널 문자를 만날 때까지 세고, printf의 %s도 널 문자에서 멈춰요.`,'그래서 문자열을 담을 배열은 글자 수 + 1칸 이상이어야 해요. char name[20]에 19글자까지 안전하게 담을 수 있는 이유죠. scanf("%19s", name)처럼 너비를 제한하면 넘치는 입력을 막을 수 있어요.'],diagram:"string"},{heading:"배열 크기를 코드에 박지 않기",body:["반복 조건에 5 같은 숫자를 직접 쓰면 배열 크기가 바뀔 때 여러 곳을 고쳐야 해요. sizeof(scores) / sizeof(scores[0])으로 칸 수를 계산하거나, const int N = 5; 처럼 상수로 관리하면 한 곳만 바꾸면 돼요.","다만 함수에 배열을 넘기면 sizeof 트릭이 동작하지 않아요. 배열이 포인터로 변환되어 넘어가기 때문이죠. 그래서 함수에는 배열과 길이를 함께 넘기는 패턴이 표준이에요. 다음 챕터에서 자세히 다뤄요."],code:{title:"칸 수 계산하기",code:`#include <stdio.h>

int main(void) {
    int scores[] = {90, 85, 77, 92, 88};
    int n = sizeof(scores) / sizeof(scores[0]);
    int sum = 0;
    for (int i = 0; i < n; i++) sum += scores[i];
    printf("%d명 평균: %.1f\\n", n, (double)sum / n);
    return 0;
}`}}],pitfalls:[{title:"인덱스 범위 초과",desc:"a[5]처럼 마지막 칸 다음을 접근하면 엉뚱한 값을 읽거나 프로그램이 죽어요.",fix:"인덱스는 0부터 크기-1까지만 쓰세요"},{title:"문자열 비교에 == 사용",desc:"if (a == b)는 내용이 아니라 주소를 비교해요. 항상 거짓이 되기 쉬워요.",fix:"strcmp(a, b) == 0으로 비교하세요"},{title:"널 문자 자리 부족",desc:'char s[3] = "cat"; 은 널 문자가 들어갈 자리가 없어 위험해요.',fix:"글자 수 + 1칸 이상 확보하세요"}],extraCici:["배열과 반복문은 단짝이에요. 합, 평균, 최대, 최소, 개수 세기 같은 통계는 전부 '순회하면서 누적' 패턴이죠. 이 패턴을 몸에 익히면 데이터 처리의 절반은 해결돼요.","문자열 뒤집기 도전 실습에서는 인덱스를 거꾸로 세는 연습을 해요. strlen(word) - 1부터 0까지 내려가며 한 글자씩 출력하면 돼요. 경계값을 손으로 세어 보는 것도 잊지 마세요."],extraSummary:["배열 칸은 메모리에 연속 배치되어 인덱스로 바로 접근한다","문자열 끝에는 널 문자, 배열은 글자 수 + 1칸 필요","문자열 비교는 strcmp, 연결은 strcat, 복사는 strcpy"],legacyLevel:"기본",legacyIndex:2,legacySolution:`#include <stdio.h>

int main(void) {
    int nums[5] = {42, 17, 88, 5, 63};
    int min = nums[0];
    for (int i = 1; i < 5; i++) {
        if (nums[i] < min) min = nums[i];
    }
    printf("최솟값: %d\\n", min);
    return 0;
}`,exercises:[{id:"e1",level:"기초",title:"배열 합계 구하기",task:`배열 {10, 20, 30, 40}의 모든 원소 합을 반복문으로 구해 출력하세요.

합계: 100`,starter:`#include <stdio.h>

int main(void) {
    int nums[4] = {10, 20, 30, 40};
    int sum = 0;
    // 반복문으로 sum에 누적하세요

    printf("합계: %d\\n", sum);
    return 0;
}`,stdin:"",expected:"합계: 100",hint:"for (int i = 0; i < 4; i++) sum += nums[i]; 로 누적하세요.",solution:`#include <stdio.h>

int main(void) {
    int nums[4] = {10, 20, 30, 40};
    int sum = 0;
    for (int i = 0; i < 4; i++) {
        sum += nums[i];
    }
    printf("합계: %d\\n", sum);
    return 0;
}`},{id:"e2",level:"기본",title:"문자열 길이 재기",task:`문자열 "hello"의 길이를 strlen으로 구해 출력하세요. string.h를 포함해야 해요.

길이: 5`,starter:`#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "hello";
    // strlen(word)를 %zu로 출력하세요

    return 0;
}`,stdin:"",expected:"길이: 5",hint:'printf("길이: %zu\\n", strlen(word)); 처럼 쓰세요. 널 문자는 길이에 포함되지 않아요.',solution:`#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "hello";
    printf("길이: %zu\\n", strlen(word));
    return 0;
}`},{id:"e3",level:"응용",title:"평균 이상인 학생 수",task:`점수 배열 {70, 85, 90, 60, 95}의 평균과, 평균 이상인 학생 수를 출력하세요.

평균: 80.0
평균 이상: 3명`,starter:`#include <stdio.h>

int main(void) {
    int scores[5] = {70, 85, 90, 60, 95};
    int sum = 0;
    // 1) 합과 평균을 구하세요

    // 2) 평균 이상인 개수를 세세요

    return 0;
}`,stdin:"",expected:`평균: 80.0
평균 이상: 3명`,hint:"평균은 (double)sum / 5로 구하고, 다시 순회하며 scores[i] >= avg인 개수를 세세요.",solution:`#include <stdio.h>

int main(void) {
    int scores[5] = {70, 85, 90, 60, 95};
    int sum = 0;
    for (int i = 0; i < 5; i++) sum += scores[i];
    double avg = (double)sum / 5;
    int count = 0;
    for (int i = 0; i < 5; i++) {
        if (scores[i] >= avg) count++;
    }
    printf("평균: %.1f\\n", avg);
    printf("평균 이상: %d명\\n", count);
    return 0;
}`},{id:"e4",level:"도전",title:"문자열 거꾸로 출력",task:`문자열 "coding"을 거꾸로 뒤집어 출력하세요. 인덱스를 뒤에서부터 세는 반복문을 사용하세요.

gnidoc`,starter:`#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "coding";
    int len = strlen(word);
    // len - 1부터 0까지 내려가며 한 글자씩 출력하세요

    printf("\\n");
    return 0;
}`,stdin:"",expected:"gnidoc",hint:'for (int i = len - 1; i >= 0; i--) printf("%c", word[i]); 로 출력하세요.',solution:`#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "coding";
    int len = strlen(word);
    for (int i = len - 1; i >= 0; i--) {
        printf("%c", word[i]);
    }
    printf("\\n");
    return 0;
}`}]},ch08:{extraGoals:["함수 원형(prototype)을 선언해 정의 순서 문제를 해결한다","지역 변수와 전역 변수의 범위 차이를 설명할 수 있다"],extraSlides:[{title:"함수 원형: 먼저 알리기",bullets:["함수는 사용하기 전에 선언되어 있어야 해요","원형: int square(int x); 처럼 머리만 먼저 적어요","정의는 main 아래에 두어도 돼요","큰 프로그램에서는 헤더 파일에 원형을 모아 둬요"],code:{title:"원형 선언",code:`#include <stdio.h>

int square(int x);   // 함수 원형

int main(void) {
    printf("9의 제곱: %d\\n", square(9));
    return 0;
}

int square(int x) {
    return x * x;
}`}},{title:"지역 변수와 전역 변수",bullets:["함수 안에서 만든 변수는 그 함수 안에서만 살아요","함수 밖 전역 변수는 어디서든 접근할 수 있어요","전역 변수가 많으면 누가 바꿨는지 추적하기 어려워요","매개변수와 반환값으로 주고받는 편이 깔끔해요"],code:{title:"지역 변수 실험",code:`#include <stdio.h>

void test(void) {
    int local = 10;
    printf("test 안: %d\\n", local);
}

int main(void) {
    int local = 99;
    test();
    printf("main 안: %d\\n", local);
    return 0;
}`},cici:"이름이 같아도 사는 집(함수)이 다르면 서로 다른 변수야!"},{title:"재귀의 종료 조건",bullets:["재귀 함수는 자기 자신을 더 작은 문제로 불러요","종료 조건이 없으면 무한히 불러 스택이 넘쳐요","factorial(0) = 1 같은 바닥 경우가 필요해요","호출이 깊어질수록 메모리를 더 써요"],diagram:"function",code:{title:"재귀 합",code:`#include <stdio.h>

int sumTo(int n) {
    if (n == 0) return 0;
    return n + sumTo(n - 1);
}

int main(void) {
    printf("1부터 10까지 합: %d\\n", sumTo(10));
    return 0;
}`}}],lecture:[{heading:"함수는 왜 나누는가",body:["함수는 코드를 의미 단위로 나누는 도구예요. 같은 계산을 여러 번 쓸 때 복사-붙여넣기 대신 함수 하나로 모으면, 수정할 곳이 한 군데로 줄어요. 입력(매개변수)과 출력(반환값)이 명확하면 함수 내부를 몰라도 사용할 수 있어, 큰 프로그램을 조각조각 만들 수 있게 돼요.","좋은 함수는 한 가지 일만 해요. 이름이 그 일을 설명하고, 길이가 화면 한 페이지를 넘지 않으며, 전역 변수에 기대지 않아요. '평균 계산 함수'처럼 이름만 봐도 역할이 드러나는 것이 목표예요."],image:"vending"},{heading:"값 복사 전달의 의미",body:["C의 함수 호출은 인자 값을 복사해서 매개변수에 넣어요. 그래서 함수 안에서 매개변수를 바꿔도 호출한 쪽 원본은 그대로예요. 숫자나 문자 같은 작은 값은 복사가 싸고 안전해요.","하지만 배열은 다르게 동작해요. 배열 이름이 첫 칸 주소로 변환되어 넘어가므로, 함수 안에서 원소를 바꾸면 원본 배열이 바뀌어요. 이 차이는 포인터 챕터의 핵심 주제예요. 원본을 바꿔야 할 때는 주소를 건네는 패턴을 쓰게 돼요."],code:{title:"배열은 원본이 바뀐다",code:`#include <stdio.h>

void addTen(int arr[], int n) {
    for (int i = 0; i < n; i++) arr[i] += 10;
}

int main(void) {
    int scores[3] = {70, 80, 90};
    addTen(scores, 3);
    printf("%d %d %d\\n", scores[0], scores[1], scores[2]);
    return 0;
}`}},{heading:"호출 스택: 함수가 쌓이는 방식",body:["함수를 호출하면 스택(stack) 영역에 그 함수의 지역 변수와 돌아갈 위치가 쌓여요. 함수가 끝나면 쌓인 칸이 치워지고 호출한 곳으로 돌아가죠. 재귀 호출은 같은 함수가 스택에 여러 겹 쌓이는 경우예요.","종료 조건 없는 재귀는 스택을 끝없이 쌓아 결국 스택 오버플로로 프로그램이 죽어요. 재귀를 쓸 때는 '문제가 작아지는 방향'과 '멈추는 조건'을 먼저 정하는 습관이 중요해요."]}],pitfalls:[{title:"반환값 누락",desc:"int 함수에서 return 없이 끝나면 엉뚱한 값이 반환돼요. 컴파일러 경고를 확인하세요.",fix:"모든 경로에서 값을 반환하세요"},{title:"정의 전에 호출",desc:"선언되지 않은 함수를 부르면 오류가 나요. main 아래에 정의했다면 원형이 필요해요.",fix:"함수 원형을 위에 선언하세요"},{title:"매개변수 바꿔도 원본 불변",desc:"함수 안에서 매개변수를 바꿔도 호출한 쪽 변수는 그대로예요. 값 복사 전달 때문이에요.",fix:"원본을 바꾸려면 주소를 건네세요 (포인터 챕터)"}],extraCici:["함수를 만들 때는 먼저 '무엇을 받고 무엇을 돌려주는가'를 정하세요. int max(int a, int b)처럼 머리 부분만 정해도 몸통은 자연스럽게 따라와요. 이 머리가 바로 함수 원형이에요.","거듭제곱 실습에서는 반복문으로 곱을 누적해요. 지수가 0인 경우 결과가 1이 되는지 경계값을 확인해 보세요. 누적 곱은 1에서 시작한다는 패턴, 기억나죠?"],extraSummary:["함수 원형을 선언하면 정의 순서를 자유롭게 둘 수 있다","지역 변수는 함수 안에서만 살고, 전역 변수는 공유된다","재귀는 종료 조건과 작아지는 방향이 필수다"],legacyLevel:"기본",legacyIndex:1,legacySolution:`#include <stdio.h>

int absValue(int x) {
    return x < 0 ? -x : x;
}

int main(void) {
    printf("-7의 절댓값: %d\\n", absValue(-7));
    printf("3의 절댓값: %d\\n", absValue(3));
    return 0;
}`,exercises:[{id:"e1",level:"기초",title:"인사 함수 만들기",task:`"안녕하세요!"를 출력하는 void 함수 greet를 만들고, main에서 두 번 호출하세요.

안녕하세요!
안녕하세요!`,starter:`#include <stdio.h>

// greet 함수를 정의하세요

int main(void) {
    // greet를 두 번 호출하세요

    return 0;
}`,stdin:"",expected:`안녕하세요!
안녕하세요!`,hint:'void greet(void) { printf("안녕하세요!\\n"); } 로 정의하고 greet(); 로 호출해요.',solution:`#include <stdio.h>

void greet(void) {
    printf("안녕하세요!\\n");
}

int main(void) {
    greet();
    greet();
    return 0;
}`},{id:"e2",level:"기본",title:"최댓값 함수",task:`두 정수 중 큰 값을 반환하는 함수 maxValue를 완성하고 maxValue(12, 30)의 결과를 출력하세요.

큰 수: 30`,starter:`#include <stdio.h>

int maxValue(int a, int b) {
    // 삼항 연산자나 if로 큰 값을 반환하세요

}

int main(void) {
    printf("큰 수: %d\\n", maxValue(12, 30));
    return 0;
}`,stdin:"",expected:"큰 수: 30",hint:"return a > b ? a : b; 한 줄로 표현할 수 있어요.",solution:`#include <stdio.h>

int maxValue(int a, int b) {
    return a > b ? a : b;
}

int main(void) {
    printf("큰 수: %d\\n", maxValue(12, 30));
    return 0;
}`},{id:"e3",level:"응용",title:"거듭제곱 함수",task:`밑 base와 지수 exp를 받아 거듭제곱을 반환하는 함수 power를 반복문으로 완성하고, 2의 10제곱을 출력하세요.

2의 10제곱: 1024`,starter:`#include <stdio.h>

int power(int base, int exp) {
    int result = 1;
    // exp번 반복하며 result에 base를 곱하세요

    return result;
}

int main(void) {
    printf("2의 10제곱: %d\\n", power(2, 10));
    return 0;
}`,stdin:"",expected:"2의 10제곱: 1024",hint:"for (int i = 0; i < exp; i++) result *= base; 로 누적하세요.",solution:`#include <stdio.h>

int power(int base, int exp) {
    int result = 1;
    for (int i = 0; i < exp; i++) {
        result *= base;
    }
    return result;
}

int main(void) {
    printf("2의 10제곱: %d\\n", power(2, 10));
    return 0;
}`},{id:"e4",level:"도전",title:"재귀로 합 구하기",task:`1부터 n까지의 합을 재귀로 구하는 함수 sumTo를 완성하고 sumTo(10)의 결과를 출력하세요. 종료 조건은 n == 0일 때 0 반환이에요.

1부터 10까지 합: 55`,starter:`#include <stdio.h>

int sumTo(int n) {
    // 종료 조건: n == 0이면 0
    // 그 외: n + sumTo(n - 1)

}

int main(void) {
    printf("1부터 10까지 합: %d\\n", sumTo(10));
    return 0;
}`,stdin:"",expected:"1부터 10까지 합: 55",hint:"if (n == 0) return 0; return n + sumTo(n - 1); 두 줄이 핵심이에요.",solution:`#include <stdio.h>

int sumTo(int n) {
    if (n == 0) return 0;
    return n + sumTo(n - 1);
}

int main(void) {
    printf("1부터 10까지 합: %d\\n", sumTo(10));
    return 0;
}`}]}};var im={ch09:{extraGoals:["포인터 연산 p + i가 자료형 크기만큼 이동함을 설명한다","초기화하지 않은 포인터와 NULL 역참조의 위험을 안다"],extraSlides:[{title:"포인터 연산: 칸 단위 이동",bullets:["int 포인터에 1을 더하면 주소가 4바이트 이동해요","자료형 크기만큼 자동으로 건너뛰어요","arr[i]와 *(arr + i)는 완전히 같은 표현이에요","배열 끝을 넘어가면 위험한 영역이에요"],code:{title:"인덱스와 포인터",code:`#include <stdio.h>

int main(void) {
    int arr[4] = {10, 20, 30, 40};
    printf("arr[2] = %d\\n", arr[2]);
    printf("*(arr + 2) = %d\\n", *(arr + 2));
    int *p = arr;
    p++;
    printf("p++ 뒤 *p = %d\\n", *p);
    return 0;
}`}},{title:"이중 포인터 맛보기",bullets:["포인터 변수의 주소도 포인터로 가리킬 수 있어요","int **pp는 'int 포인터를 가리키는 포인터'","함수 안에서 포인터 자체를 바꿀 때 필요해요","문자열 배열(char *names[])과도 연결돼요"],code:{title:"이중 포인터",code:`#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;
    int **pp = &p;
    printf("x = %d, *p = %d, **pp = %d\\n", x, *p, **pp);
    return 0;
}`},cici:"지도를 가리키는 지도야. 별이 두 개면 두 번 찾아가야 원본이 나와!"},{title:"포인터 안전 수칙 총정리",bullets:["선언만 한 포인터에는 쓰레기 주소가 들어 있어요","NULL로 초기화하고, 쓰기 전에 검사하세요","사라진 지역 변수의 주소를 반환하면 안 돼요","역참조 전에 '이 주소가 유효한가'를 생각하세요"],code:{title:"NULL 검사 패턴",code:`#include <stdio.h>

int main(void) {
    int *p = NULL;
    if (p != NULL) {
        printf("%d\\n", *p);
    } else {
        printf("아직 가리키는 곳이 없어요\\n");
    }
    return 0;
}`}}],lecture:[{heading:"주소는 메모리의 번지",body:["변수를 선언하면 메모리 어딘가에 칸이 확보되고, 그 칸에는 주소라는 번지가 있어요. & 연산자는 변수의 주소를, * 연산자는 주소에 저장된 값을 꺼내요. 포인터 변수는 이 주소를 저장하는 전용 상자예요. int *p = &age; 라고 쓰면 p에는 age의 번지가 들어가고, *p는 age 그 자체와 같아져요.","포인터에도 자료형이 붙는 이유는 찾아가서 몇 바이트를 어떻게 읽을지 알아야 하기 때문이에요. int 포인터는 4바이트를 정수로, double 포인터는 8바이트를 실수로 읽어요. 포인터 연산에서 이동 폭이 자료형 크기를 따르는 것도 같은 이유예요."],diagram:"pointer",image:"map"},{heading:"함수가 원본을 바꾸는 법",body:["값 복사 전달에서는 함수가 원본을 바꿀 수 없었죠. 주소를 건네면 이야기가 달라져요. swap(int *a, int *b)처럼 주소를 받으면 *a, *b로 원본 칸에 직접 써 넣을 수 있어요. scanf에 &를 붙이던 이유도 정확히 이것이에요.","또 다른 활용은 결과를 여러 개 돌려주는 거예요. 반환값은 하나뿐이지만, 주소 매개변수를 쓰면 몫과 나머지처럼 두 결과를 한 번에 채워 줄 수 있어요. 도전 실습에서 직접 만들어 봐요."],code:{title:"두 결과 채워 주기",code:`#include <stdio.h>

void divide(int a, int b, int *q, int *r) {
    *q = a / b;
    *r = a % b;
}

int main(void) {
    int q, r;
    divide(17, 5, &q, &r);
    printf("몫 %d, 나머지 %d\\n", q, r);
    return 0;
}`}},{heading:"배열과 포인터의 관계",body:["배열 이름은 식 안에서 첫 칸의 주소로 변환돼요. 그래서 int *p = arr; 이 가능하고, p[i]와 arr[i]가 같아져요. 함수 매개변수의 int arr[]도 실제로는 int *arr과 같아서, 함수 안에서는 sizeof로 길이를 알 수 없어요. 길이를 함께 넘기는 패턴이 그래서 필요해요.","다만 배열과 포인터가 완전히 같은 것은 아니에요. 배열 이름 자체에 다른 주소를 대입할 수는 없고, sizeof(arr)은 전체 크기를 알려 줘요. '배열 이름은 주소처럼 동작하지만 포인터 변수는 아니다'로 정리해 두세요."]}],pitfalls:[{title:"초기화하지 않은 포인터 역참조",desc:"int *p; *p = 10; 은 쓰레기 주소에 쓰는 위험한 코드예요. 프로그램이 죽을 수 있어요.",fix:"포인터는 NULL이나 유효한 주소로 초기화하세요"},{title:"*와 & 혼동",desc:"선언 int *p와 역참조 *p, 주소 &x의 역할을 섞으면 오류가 나요.",fix:"&는 주소 얻기, *는 주소로 찾아가기로 구분하세요"},{title:"지역 변수 주소 반환",desc:"함수 안 지역 변수의 주소를 반환하면, 함수가 끝난 뒤 사라진 칸을 가리켜요.",fix:"반환할 데이터는 호출한 쪽 공간이나 힙에 두세요"}],extraCici:["포인터가 어렵게 느껴지는 건 정상이에요. 그림을 그려 보세요. 상자 두 개를 그리고, 포인터 상자에서 원본 상자로 화살표를 긋는 거예요. *p를 볼 때마다 화살표를 따라가면 헷갈리지 않아요.",'주소 자체를 출력해 보고 싶다면 printf("%p", (void *)&x)처럼 %p 서식을 써요. 실행할 때마다 주소가 달라질 수 있는데, 보안 때문에 운영체제가 배치 위치를 무작위로 바꾸기 때문이에요.'],extraSummary:["포인터 연산은 자료형 크기 단위로 이동한다","arr[i]와 *(arr + i)는 같은 표현이다","포인터는 NULL 초기화와 사용 전 검사가 안전 수칙이다"],legacyLevel:"기본",legacyIndex:1,legacySolution:`#include <stdio.h>

void doubleIt(int *p) {
    *p = *p * 2;
}

int main(void) {
    int value = 21;
    printf("원래 값: %d\\n", value);
    doubleIt(&value);
    printf("두 배 값: %d\\n", value);
    return 0;
}`,exercises:[{id:"e1",level:"기초",title:"포인터로 값 읽기",task:`int x = 42의 주소를 포인터 p에 저장하고, *p로 값을 읽어 출력하세요.

*p = 42`,starter:`#include <stdio.h>

int main(void) {
    int x = 42;
    // int *p에 x의 주소를 저장하세요

    // *p를 출력하세요
    return 0;
}`,stdin:"",expected:"*p = 42",hint:'int *p = &x; 로 선언하고 printf("*p = %d\\n", *p); 로 출력하세요.',solution:`#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;
    printf("*p = %d\\n", *p);
    return 0;
}`},{id:"e2",level:"기본",title:"포인터로 배열 합 구하기",task:`배열 {5, 10, 15, 20}의 합을 *(arr + i) 표현으로 구해 출력하세요.

합계: 50`,starter:`#include <stdio.h>

int main(void) {
    int arr[4] = {5, 10, 15, 20};
    int sum = 0;
    // *(arr + i)로 각 원소를 더하세요

    printf("합계: %d\\n", sum);
    return 0;
}`,stdin:"",expected:"합계: 50",hint:"for (int i = 0; i < 4; i++) sum += *(arr + i); 로 누적하세요.",solution:`#include <stdio.h>

int main(void) {
    int arr[4] = {5, 10, 15, 20};
    int sum = 0;
    for (int i = 0; i < 4; i++) {
        sum += *(arr + i);
    }
    printf("합계: %d\\n", sum);
    return 0;
}`},{id:"e3",level:"응용",title:"swap 함수 완성",task:`두 변수의 값을 교환하는 함수 swap(int *a, int *b)를 완성하고, a = 3, b = 9를 교환해 출력하세요.

a = 9, b = 3`,starter:`#include <stdio.h>

void swap(int *a, int *b) {
    // 임시 변수로 *a와 *b를 교환하세요

}

int main(void) {
    int a = 3, b = 9;
    swap(&a, &b);
    printf("a = %d, b = %d\\n", a, b);
    return 0;
}`,stdin:"",expected:"a = 9, b = 3",hint:"int temp = *a; *a = *b; *b = temp; 순서로 교환하세요.",solution:`#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int a = 3, b = 9;
    swap(&a, &b);
    printf("a = %d, b = %d\\n", a, b);
    return 0;
}`},{id:"e4",level:"도전",title:"몫과 나머지 동시에 구하기",task:`divide(17, 5, &q, &r)처럼 주소 매개변수로 몫과 나머지를 채워 주는 함수를 완성하고 결과를 출력하세요.

몫: 3, 나머지: 2`,starter:`#include <stdio.h>

void divide(int a, int b, int *q, int *r) {
    // *q에 몫, *r에 나머지를 저장하세요

}

int main(void) {
    int q, r;
    divide(17, 5, &q, &r);
    printf("몫: %d, 나머지: %d\\n", q, r);
    return 0;
}`,stdin:"",expected:"몫: 3, 나머지: 2",hint:"*q = a / b; *r = a % b; 두 줄이면 돼요.",solution:`#include <stdio.h>

void divide(int a, int b, int *q, int *r) {
    *q = a / b;
    *r = a % b;
}

int main(void) {
    int q, r;
    divide(17, 5, &q, &r);
    printf("몫: %d, 나머지: %d\\n", q, r);
    return 0;
}`}]},ch10:{extraGoals:["typedef로 구조체 타입 이름을 줄여 쓸 수 있다","구조체 대입 복사와 중첩 구조체를 활용할 수 있다"],extraSlides:[{title:"typedef로 이름 줄이기",bullets:["typedef struct { ... } Student; 로 별명을 붙여요","struct Student 대신 Student만 쓰면 돼요","표준 라이브러리의 size_t도 typedef예요","긴 타입 이름을 짧게 만드는 도구예요"],code:{title:"typedef 사용",code:`#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int score;
} Student;

int main(void) {
    Student s;
    strcpy(s.name, "씨씨");
    s.score = 95;
    printf("%s: %d점\\n", s.name, s.score);
    return 0;
}`}},{title:"구조체 복사 대입",bullets:["Student b = a; 로 전체 멤버가 한 번에 복사돼요","배열과 달리 구조체는 대입이 가능해요","함수에 값으로 넘기면 복사본이 전달돼요","큰 구조체는 포인터로 넘기는 편이 효율적이에요"],code:{title:"구조체 복사",code:`#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int score;
} Student;

int main(void) {
    Student a = {"민준", 88};
    Student b = a;
    b.score = 100;
    printf("a: %d점, b: %d점\\n", a.score, b.score);
    return 0;
}`},cici:"복사본 b를 바꿔도 원본 a는 그대로야. 값 복사 전달, 기억나지?"},{title:"중첩 구조체",bullets:["구조체 안에 다른 구조체를 멤버로 넣을 수 있어요","s.birth.year처럼 점을 이어서 접근해요","날짜, 좌표, 주소 같은 묶음을 재사용해요","데이터 모델링의 기본 기법이에요"],diagram:"struct",code:{title:"생일 품은 학생",code:`#include <stdio.h>

typedef struct {
    int year, month, day;
} Date;

typedef struct {
    char name[20];
    Date birth;
} Student;

int main(void) {
    Student s = {"씨씨", {2020, 5, 3}};
    printf("%s 생일: %d-%02d-%02d\\n",
           s.name, s.birth.year, s.birth.month, s.birth.day);
    return 0;
}`}}],lecture:[{heading:"구조체는 데이터 모델링의 시작",body:["현실의 대상은 여러 속성을 함께 가져요. 학생은 이름, 학번, 점수를, 책은 제목, 저자, 가격을 가지죠. 구조체는 이 속성들을 하나의 타입으로 묶어, 관련 데이터가 흩어지지 않게 해 줘요. 변수 여러 개를 따로 관리할 때 생기는 순서 실수가 사라져요.","구조체 배열과 반복문을 결합하면 명단, 상품 목록, 성적표 같은 데이터를 다룰 수 있어요. 여기에 정렬과 검색을 얹으면 작은 데이터베이스가 되고, 파일 입출력과 결합하면 저장까지 가능해져요. 종합 프로젝트의 뼈대가 바로 이 조합이에요."],image:"bento"},{heading:"멤버 접근: 점과 화살표",body:["구조체 변수에서는 점(.)으로 멤버에 접근해요. s.score처럼요. 구조체 포인터에서는 화살표(->)를 써요. p->score는 (*p).score의 줄임말이에요. 함수에 구조체 주소를 넘겨 원본을 수정할 때 화살표가 등장해요.",'문자열 멤버는 char 배열이라 대입 연산자로 바꿀 수 없어요. s.name = "씨씨"; 는 오류이고, strcpy(s.name, "씨씨"); 를 써야 해요. 초기화할 때만 Student s = {"씨씨", 95}; 처럼 한 번에 넣을 수 있어요.'],code:{title:"포인터로 멤버 수정",code:`#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int score;
} Student;

void bonus(Student *s, int point) {
    s->score += point;
}

int main(void) {
    Student s = {"서연", 90};
    bonus(&s, 5);
    printf("%s: %d점\\n", s.name, s.score);
    return 0;
}`}},{heading:"구조체 크기와 패딩",body:["sizeof로 구조체 크기를 재 보면 멤버 합보다 클 수 있어요. CPU가 빠르게 읽도록 멤버 사이에 빈 공간(패딩)을 넣기 때문이에요. 예를 들어 char와 int를 섞으면 정렬 때문에 크기가 늘어날 수 있어요.","지금 단계에서는 '구조체 크기는 멤버 합의 단순 합이 아닐 수 있다' 정도만 알아 두면 돼요. 파일에 구조체를 그대로 저장할 때 이 패딩이 문제가 될 수 있다는 점은 파일 챕터에서 이어져요."]}],pitfalls:[{title:"문자열 멤버에 대입 시도",desc:'s.name = "씨씨"; 는 배열에 대입할 수 없어 오류예요.',fix:'strcpy(s.name, "씨씨"); 를 쓰세요'},{title:"포인터에 점 연산자",desc:"Student *p에서 p.score는 오류예요. 포인터는 화살표가 필요해요.",fix:"p->score로 접근하세요"},{title:"구조체 정의 뒤 세미콜론 누락",desc:"struct { ... } 뒤의 세미콜론을 빼먹으면 뒤쪽 코드에서 오류가 터져요.",fix:"닫는 중괄호 뒤에 ;를 찍으세요"}],extraCici:["구조체를 설계할 때는 '이 대상을 설명하는 데 꼭 필요한 속성이 무엇인가'를 먼저 적어 보세요. 상품이면 이름과 가격, 학생이면 이름과 점수처럼요. 속성이 정해지면 타입 정의는 금방이에요.","가장 비싼 상품 찾기 실습은 최댓값 패턴의 구조체 버전이에요. 값만 기억하는 대신 '몇 번째인지'를 기억하면 이름까지 함께 출력할 수 있어요."],extraSummary:["typedef로 구조체 타입에 짧은 별명을 붙인다","구조체는 대입으로 전체 복사가 된다","중첩 구조체로 날짜·좌표 같은 묶음을 재사용한다"],legacyLevel:"기초",legacyIndex:0,legacySolution:`#include <stdio.h>
#include <string.h>

typedef struct {
    char title[30];
    int price;
} Book;

int main(void) {
    Book b;
    strcpy(b.title, "C언어 입문");
    b.price = 25000;
    printf("제목: %s\\n", b.title);
    printf("가격: %d원\\n", b.price);
    return 0;
}`,exercises:[{id:"e1",level:"기본",title:"학생 평균 구하기",task:`이름(name), 국어(kor), 영어(eng) 멤버를 가진 Student 구조체로 씨씨의 점수 90, 80을 저장하고 평균을 출력하세요.

씨씨 평균: 85.0`,starter:`#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int kor;
    int eng;
} Student;

int main(void) {
    Student s = {"씨씨", 90, 80};
    // 평균을 구해 "이름 평균: 값" 형식으로 출력하세요

    return 0;
}`,stdin:"",expected:"씨씨 평균: 85.0",hint:"(s.kor + s.eng) / 2.0 으로 실수 평균을 구하세요.",solution:`#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int kor;
    int eng;
} Student;

int main(void) {
    Student s = {"씨씨", 90, 80};
    double avg = (s.kor + s.eng) / 2.0;
    printf("%s 평균: %.1f\\n", s.name, avg);
    return 0;
}`},{id:"e2",level:"기본",title:"상품 가격 합계",task:`이름(name)과 가격(price)을 가진 Product 구조체 배열에 상품 3개(연필 1000원, 공책 2500원, 지우개 500원)를 담고 가격 합계를 출력하세요.

총 가격: 4000원`,starter:`#include <stdio.h>

typedef struct {
    char name[20];
    int price;
} Product;

int main(void) {
    Product items[3] = {{"연필", 1000}, {"공책", 2500}, {"지우개", 500}};
    int sum = 0;
    // 반복문으로 가격을 누적하세요

    printf("총 가격: %d원\\n", sum);
    return 0;
}`,stdin:"",expected:"총 가격: 4000원",hint:"sum += items[i].price; 로 누적하세요.",solution:`#include <stdio.h>

typedef struct {
    char name[20];
    int price;
} Product;

int main(void) {
    Product items[3] = {{"연필", 1000}, {"공책", 2500}, {"지우개", 500}};
    int sum = 0;
    for (int i = 0; i < 3; i++) {
        sum += items[i].price;
    }
    printf("총 가격: %d원\\n", sum);
    return 0;
}`},{id:"e3",level:"응용",title:"가장 비싼 상품 찾기",task:`Product 배열 {마우스 30000원, 키보드 55000원, 모니터 180000원}에서 가장 비싼 상품의 이름을 출력하세요. 가장 비싼 상품의 인덱스를 기억하는 방식을 사용하세요.

가장 비싼 상품: 모니터`,starter:`#include <stdio.h>

typedef struct {
    char name[20];
    int price;
} Product;

int main(void) {
    Product items[3] = {{"마우스", 30000}, {"키보드", 55000}, {"모니터", 180000}};
    int best = 0;
    // 더 비싼 상품을 찾으면 best를 그 인덱스로 바꾸세요

    printf("가장 비싼 상품: %s\\n", items[best].name);
    return 0;
}`,stdin:"",expected:"가장 비싼 상품: 모니터",hint:"if (items[i].price > items[best].price) best = i; 로 갱신하세요.",solution:`#include <stdio.h>

typedef struct {
    char name[20];
    int price;
} Product;

int main(void) {
    Product items[3] = {{"마우스", 30000}, {"키보드", 55000}, {"모니터", 180000}};
    int best = 0;
    for (int i = 1; i < 3; i++) {
        if (items[i].price > items[best].price) best = i;
    }
    printf("가장 비싼 상품: %s\\n", items[best].name);
    return 0;
}`},{id:"e4",level:"도전",title:"포인터로 할인 적용",task:`Product 포인터와 할인율(%)을 받아 가격을 깎는 함수 applyDiscount를 완성하세요. 10000원 상품에 20% 할인을 적용해 출력합니다.

할인 후 가격: 8000원`,starter:`#include <stdio.h>

typedef struct {
    char name[20];
    int price;
} Product;

void applyDiscount(Product *p, int percent) {
    // p->price를 percent만큼 깎으세요

}

int main(void) {
    Product item = {"헤드폰", 10000};
    applyDiscount(&item, 20);
    printf("할인 후 가격: %d원\\n", item.price);
    return 0;
}`,stdin:"",expected:"할인 후 가격: 8000원",hint:"p->price = p->price * (100 - percent) / 100; 으로 계산하세요.",solution:`#include <stdio.h>

typedef struct {
    char name[20];
    int price;
} Product;

void applyDiscount(Product *p, int percent) {
    p->price = p->price * (100 - percent) / 100;
}

int main(void) {
    Product item = {"헤드폰", 10000};
    applyDiscount(&item, 20);
    printf("할인 후 가격: %d원\\n", item.price);
    return 0;
}`}]}};var nm={ch11:{extraGoals:["파일 모드 r, w, a, r+의 차이를 표로 설명할 수 있다","fscanf로 구조화된 데이터를 읽어 처리할 수 있다"],extraSlides:[{title:"파일 모드 총정리",bullets:['"r" 읽기 전용, 파일이 없으면 NULL','"w" 새로 쓰기, 기존 내용은 삭제돼요','"a" 이어 쓰기, 끝에 덧붙여요','"r+" 읽기와 쓰기 모두 가능해요'],diagram:"file",cici:'"w"는 공책을 새 페이지로 갈아 끼우는 것, "a"는 마지막 줄 뒤에 이어 쓰는 거야!'},{title:"구조화 데이터 읽고 쓰기",bullets:['fprintf로 "이름 점수" 형식으로 저장해요','fscanf(fp, "%s %d", name, &score)로 다시 읽어요',"읽기에 성공한 항목 수로 종료를 판단해요","CSV 같은 텍스트 형식이 이 원리예요"],code:{title:"성적 파일 왕복",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("grade.txt", "w");
    fprintf(fp, "씨씨 95\\n민준 88\\n");
    fclose(fp);

    fp = fopen("grade.txt", "r");
    char name[20];
    int score;
    while (fscanf(fp, "%19s %d", name, &score) == 2) {
        printf("%s: %d점\\n", name, score);
    }
    fclose(fp);
    return 0;
}`}},{title:"파일 끝 판단의 정석",bullets:["feof만으로 반복 조건을 만들면 한 번 더 읽는 실수가 생겨요","fgets/fscanf의 반환값으로 종료를 판단하세요","읽기 함수가 실패하면 그때가 파일 끝이에요","while (fgets(...) != NULL) 패턴이 정석이에요"],code:{title:"줄 수 세기",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("lines.txt", "w");
    fprintf(fp, "하나\\n둘\\n셋\\n");
    fclose(fp);

    fp = fopen("lines.txt", "r");
    char line[100];
    int count = 0;
    while (fgets(line, sizeof(line), fp) != NULL) {
        count++;
    }
    fclose(fp);
    printf("총 %d줄\\n", count);
    return 0;
}`}}],lecture:[{heading:"텍스트 파일과 이진 파일",body:["지금까지 다룬 파일은 사람이 읽을 수 있는 텍스트 파일이에요. 숫자를 fprintf로 쓰면 문자 '9', '5'처럼 글자로 저장돼요. 반면 이진(binary) 모드는 메모리 값을 그대로 저장해서 용량이 작고 빠르지만 사람이 직접 읽기 어려워요. fwrite와 fread로 구조체를 통째로 저장할 때 이진 모드를 써요.","학습 단계에서는 텍스트 파일이 좋아요. 저장 결과를 눈으로 확인할 수 있고, 형식이 단순하거든요. 설정 파일, 로그, CSV 데이터가 모두 텍스트 형식인 이유이기도 해요."]},{heading:"버퍼링: 왜 fclose가 중요한가",body:["파일 쓰기는 매번 디스크에 바로 기록되지 않아요. 버퍼라는 임시 공간에 모아 두었다가 가득 차거나 fclose할 때 한꺼번에 기록해요. 이 덕분에 속도가 빠르지만, fclose 없이 프로그램이 죽으면 버퍼 속 내용이 사라질 수 있어요.","fflush(fp)를 호출하면 버퍼를 강제로 비울 수 있어요. 로그를 실시간으로 남겨야 하는 프로그램에서 쓰죠. 화면 출력 stdout도 버퍼링되어서, 줄바꿈 없이 printf한 내용이 바로 안 보일 수 있어요."],code:{title:"이어 쓰기 모드",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("log.txt", "w");
    fprintf(fp, "프로그램 시작\\n");
    fclose(fp);

    fp = fopen("log.txt", "a");
    fprintf(fp, "작업 완료\\n");
    fclose(fp);

    fp = fopen("log.txt", "r");
    char line[100];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("%s", line);
    }
    fclose(fp);
    return 0;
}`}},{heading:"파일 경로와 작업 폴더",body:['fopen("memo.txt", ...)처럼 파일 이름만 쓰면 프로그램이 실행되는 작업 폴더를 기준으로 찾아요. "data/memo.txt"처럼 상대 경로를 쓰거나 절대 경로를 쓸 수도 있어요. 파일이 안 열릴 때는 경로가 맞는지, 폴더가 존재하는지부터 확인하세요.',"이 강좌의 실행 환경은 실행할 때마다 새 공간에서 돌기 때문에 파일이 다음 실행까지 남지 않아요. 그래서 쓰고 바로 읽는 패턴으로 연습해요. 내 컴퓨터에서 같은 코드를 실행하면 파일이 실제로 남는 것을 확인할 수 있어요."]}],pitfalls:[{title:"NULL 검사 생략",desc:"열기에 실패한 NULL 포인터로 fprintf를 하면 프로그램이 죽어요.",fix:"fopen 직후 NULL인지 검사하세요"},{title:'"w" 모드로 기존 파일 날리기',desc:'"w"는 파일을 비우고 새로 써요. 이어 쓰려면 "a"가 필요해요.',fix:"목적에 맞는 모드를 고르세요"},{title:"fclose 누락",desc:"닫지 않으면 버퍼 내용이 기록되지 않을 수 있어요.",fix:"열었으면 반드시 fclose로 닫으세요"}],extraCici:["파일 입출력은 구조체 챕터와 만나면 진짜 프로그램이 돼요. 학생 명단을 구조체 배열로 관리하고 파일에 저장하면, 프로그램을 껐다 켜도 데이터가 남는 주소록이 완성되죠.","읽기 반복문에서는 반환값 검사가 핵심이에요. while (fscanf(...) == 항목수) 패턴을 익혀 두면 파일 끝 처리가 깔끔해져요."],extraSummary:["모드 선택: r 읽기, w 새로 쓰기, a 이어 쓰기","파일 끝은 읽기 함수의 반환값으로 판단한다","버퍼 때문에 fclose가 기록 완료를 보장한다"],legacyLevel:"기본",legacyIndex:1,legacySolution:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("note.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "C언어 공부 중");
    fclose(fp);

    fp = fopen("note.txt", "r");
    if (fp == NULL) return 1;
    char line[100];
    fgets(line, sizeof(line), fp);
    fclose(fp);
    printf("메모: %s\\n", line);
    return 0;
}`,exercises:[{id:"e1",level:"기초",title:"숫자 저장하고 불러오기",task:`숫자 42를 num.txt 파일에 쓰고, 다시 읽어서 출력하세요.

읽은 숫자: 42`,starter:`#include <stdio.h>

int main(void) {
    // 1) "w" 모드로 열어 42를 쓰고 닫으세요

    // 2) "r" 모드로 열어 fscanf로 읽고 출력하세요

    return 0;
}`,stdin:"",expected:"읽은 숫자: 42",hint:'fprintf(fp, "%d", 42); 로 쓰고 fscanf(fp, "%d", &value); 로 읽으세요.',solution:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("num.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "%d", 42);
    fclose(fp);

    fp = fopen("num.txt", "r");
    if (fp == NULL) return 1;
    int value;
    fscanf(fp, "%d", &value);
    fclose(fp);
    printf("읽은 숫자: %d\\n", value);
    return 0;
}`},{id:"e2",level:"기본",title:"파일 줄 수 세기",task:`"하나", "둘", "셋" 세 줄을 lines.txt에 쓰고, 다시 읽으며 줄 수를 세어 출력하세요.

총 3줄`,starter:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("lines.txt", "w");
    fprintf(fp, "하나\\n둘\\n셋\\n");
    fclose(fp);

    // "r" 모드로 열어 fgets 반복문으로 줄 수를 세세요

    return 0;
}`,stdin:"",expected:"총 3줄",hint:"while (fgets(line, sizeof(line), fp) != NULL) count++; 패턴을 쓰세요.",solution:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("lines.txt", "w");
    fprintf(fp, "하나\\n둘\\n셋\\n");
    fclose(fp);

    fp = fopen("lines.txt", "r");
    char line[100];
    int count = 0;
    while (fgets(line, sizeof(line), fp) != NULL) {
        count++;
    }
    fclose(fp);
    printf("총 %d줄\\n", count);
    return 0;
}`},{id:"e3",level:"응용",title:"점수 파일 평균",task:`점수 70, 80, 90을 scores.txt에 공백으로 구분해 쓰고, 다시 읽어 평균을 소수점 첫째 자리까지 출력하세요.

평균: 80.0`,starter:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("scores.txt", "w");
    fprintf(fp, "70 80 90\\n");
    fclose(fp);

    // fscanf로 세 점수를 읽어 평균을 구하세요

    return 0;
}`,stdin:"",expected:"평균: 80.0",hint:'반복문으로 fscanf(fp, "%d", &value); 를 세 번 읽어 합산하세요.',solution:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("scores.txt", "w");
    fprintf(fp, "70 80 90\\n");
    fclose(fp);

    fp = fopen("scores.txt", "r");
    int sum = 0, value;
    for (int i = 0; i < 3; i++) {
        fscanf(fp, "%d", &value);
        sum += value;
    }
    fclose(fp);
    printf("평균: %.1f\\n", (double)sum / 3);
    return 0;
}`},{id:"e4",level:"도전",title:"이어 쓰기 모드 활용",task:`"w" 모드로 "첫째 줄"을 쓰고, "a" 모드로 "둘째 줄"을 이어 쓴 뒤, 파일 전체를 읽어 출력하세요.

첫째 줄
둘째 줄`,starter:`#include <stdio.h>

int main(void) {
    // 1) "w" 모드로 첫째 줄 쓰기

    // 2) "a" 모드로 둘째 줄 이어 쓰기

    // 3) "r" 모드로 읽어 출력하기

    return 0;
}`,stdin:"",expected:`첫째 줄
둘째 줄`,hint:'각 줄 끝에 \\n을 넣어 쓰고, 읽을 때는 fgets로 한 줄씩 printf("%s", line); 하세요.',solution:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("diary.txt", "w");
    fprintf(fp, "첫째 줄\\n");
    fclose(fp);

    fp = fopen("diary.txt", "a");
    fprintf(fp, "둘째 줄\\n");
    fclose(fp);

    fp = fopen("diary.txt", "r");
    char line[100];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("%s", line);
    }
    fclose(fp);
    return 0;
}`}]},ch12:{extraGoals:["calloc과 realloc의 용도를 malloc과 구분한다","메모리 누수·이중 해제 등 동적 메모리 실수를 예방한다"],extraSlides:[{title:"calloc과 realloc",bullets:["calloc(n, 크기): 0으로 채워진 메모리를 빌려요","realloc(p, 새크기): 빌린 공간을 늘리거나 줄여요","realloc 결과는 임시 변수로 받는 게 안전해요","모두 stdlib.h에 들어 있어요"],code:{title:"calloc으로 초기화",code:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *arr = calloc(4, sizeof(int));
    if (arr == NULL) return 1;
    for (int i = 0; i < 4; i++) printf("%d ", arr[i]);
    printf("\\n");
    free(arr);
    return 0;
}`}},{title:"동적 메모리 실수 총정리",bullets:["누수: free를 잊어 메모리가 계속 쌓여요","이중 해제: free한 메모리를 또 free하면 오류","해제 후 사용: free 뒤 포인터를 읽으면 위험해요","free 후에는 p = NULL; 로 표시해 두세요"],diagram:"heap",cici:"빌린 책은 반납하고, 반납한 책은 다시 읽지 않기. 도서관 규칙과 똑같아!"},{title:"다음 단계 로드맵",bullets:["자료구조: 연결 리스트, 스택, 큐, 트리","알고리즘: 정렬, 탐색, 재귀 심화","프로젝트: 주소록, 가계부, 숫자 야구 게임","도구: 디버거, Makefile, 버전 관리(Git)"],image:"hero",cici:"12개 챕터를 완주했어! 이제 작은 프로젝트를 직접 만들어 보는 게 최고의 복습이야."}],lecture:[{heading:"스택과 힙, 두 개의 메모리 영역",body:["지역 변수는 스택에 살다가 함수가 끝나면 자동으로 사라져요. 크기가 컴파일할 때 정해지고, 수명이 함수 호출과 묶여 있죠. 반면 malloc으로 빌린 힙 메모리는 free할 때까지 남아 있어요. 함수 밖으로 데이터를 건네거나, 실행 중에 크기가 정해지는 배열을 만들 때 힙이 필요해요.","대신 책임도 따라와요. 스택은 자동 정리되지만 힙은 개발자가 직접 반납해야 해요. 'malloc 한 번에 free 한 번' 짝을 맞추고, 소유권이 누구에게 있는지 명확히 하는 것이 동적 메모리 프로그래밍의 핵심이에요."],diagram:"heap"},{heading:"전처리기와 헤더 파일",body:["#include는 다른 파일의 내용을 그 자리에 붙여 넣는 명령이에요. stdio.h에는 printf와 scanf의 원형이, stdlib.h에는 malloc과 free의 원형이 들어 있어요. 원형을 알아야 컴파일러가 호출이 올바른지 검사할 수 있죠.","#define 매크로는 이름 치환이에요. #define MAX 100이라고 쓰면 코드 속 MAX가 컴파일 전에 100으로 바뀌어요. 함수형 매크로 SQUARE(x)는 인자를 괄호로 감싸는 것이 중요해요. SQUARE(1 + 2)가 (1 + 2) * (1 + 2)가 되도록 말이죠. 상수는 const 변수가 타입 검사를 해 줘서 더 안전한 경우가 많아요."],code:{title:"매크로 괄호의 중요성",code:`#include <stdio.h>
#define SQUARE(x) ((x) * (x))

int main(void) {
    printf("SQUARE(3) = %d\\n", SQUARE(3));
    printf("SQUARE(1 + 2) = %d\\n", SQUARE(1 + 2));
    return 0;
}`}},{heading:"종합 프로젝트로 엮기",body:["지금까지 배운 조각들을 엮으면 실제 프로그램이 돼요. 구조체로 데이터를 모델링하고, 배열이나 동적 메모리로 모으고, 함수로 기능을 나누고, 파일로 저장하는 거예요. 주소록 프로그램이 대표적인 예예요. 연락처 구조체, 추가·검색·삭제 함수, 파일 저장까지 들어가죠.","프로젝트를 시작할 때는 작게 시작하세요. 먼저 구조체와 출력만, 다음에 입력 추가, 그다음 파일 저장처럼 단계별로 기능을 붙이고 매 단계 실행해 확인하는 거예요. 이 강좌의 실습들이 그 연습 과정이었어요."]}],pitfalls:[{title:"malloc 결과 검사 생략",desc:"메모리가 부족하면 malloc은 NULL을 반환해요. 검사 없이 쓰면 프로그램이 죽어요.",fix:"malloc 직후 NULL인지 검사하세요"},{title:"free 누락과 이중 해제",desc:"반납을 잊으면 누수, 두 번 반납하면 오류예요.",fix:"malloc과 free의 짝을 맞추고 free 후 NULL로 표시하세요"},{title:"크기 계산 실수",desc:"malloc(n)이 아니라 malloc(sizeof(int) * n)처럼 자료형 크기를 곱해야 해요.",fix:"sizeof(자료형) × 개수로 계산하세요"}],extraCici:["동적 배열 평균 도전 실습은 입력 개수를 먼저 받고 그만큼 메모리를 빌리는 패턴이에요. 실제 프로그램에서 데이터를 읽는 방식과 똑같아요. free까지 잊지 마세요.","졸업 축하해요! C의 뼈대를 한 바퀴 돌았으니, 이제 모르는 코드를 만나도 구조를 읽어낼 수 있을 거예요. 씨씨와의 여행은 여기까지지만, 코딩 여행은 이제 시작이에요."],extraSummary:["calloc은 0 초기화, realloc은 크기 조절","누수·이중 해제·해제 후 사용을 피한다","다음 단계는 자료구조와 작은 프로젝트 만들기"],legacyLevel:"응용",legacyIndex:3,legacySolution:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    arr[0] = 1;
    for (int i = 1; i < n; i++) {
        arr[i] = arr[i - 1] * 2;
    }
    for (int i = 0; i < n; i++) {
        printf("%d%s", arr[i], i < n - 1 ? " " : "\\n");
    }
    free(arr);
    return 0;
}`,exercises:[{id:"e1",level:"기초",title:"동적 배열에 제곱 채우기",task:`입력으로 주어지는 n(입력 칸: 5)만큼 int 배열을 malloc으로 만들고, 각 칸에 인덱스의 제곱(0, 1, 4, 9, 16)을 채워 출력하세요. free도 잊지 마세요.

0 1 4 9 16`,starter:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    // arr[i] = i * i 로 채우고 출력하세요

    free(arr);
    return 0;
}`,stdin:"5",expected:"0 1 4 9 16",hint:"채우는 반복문과 출력하는 반복문을 나누면 깔끔해요.",solution:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    for (int i = 0; i < n; i++) {
        arr[i] = i * i;
    }
    for (int i = 0; i < n; i++) {
        printf("%d%s", arr[i], i < n - 1 ? " " : "\\n");
    }
    free(arr);
    return 0;
}`},{id:"e2",level:"기본",title:"calloc으로 0 채우기",task:`calloc으로 int 4칸을 빌려 초기값이 모두 0인지 출력해 확인하세요.

0 0 0 0`,starter:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    // calloc(4, sizeof(int))로 메모리를 빌리세요

    // 네 칸을 출력하고 free하세요
    return 0;
}`,stdin:"",expected:"0 0 0 0",hint:"malloc과 달리 calloc은 메모리를 0으로 채워 줘요.",solution:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *arr = calloc(4, sizeof(int));
    if (arr == NULL) return 1;
    for (int i = 0; i < 4; i++) {
        printf("%d%s", arr[i], i < 3 ? " " : "\\n");
    }
    free(arr);
    return 0;
}`},{id:"e3",level:"기본",title:"매크로로 제곱 구하기",task:`#define으로 SQUARE(x) 매크로를 정의하고 9의 제곱을 출력하세요. 인자는 괄호로 감싸야 해요.

9의 제곱: 81`,starter:`#include <stdio.h>
// SQUARE(x) 매크로를 정의하세요

int main(void) {
    printf("9의 제곱: %d\\n", SQUARE(9));
    return 0;
}`,stdin:"",expected:"9의 제곱: 81",hint:"#define SQUARE(x) ((x) * (x)) 처럼 전체와 인자를 괄호로 감싸세요.",solution:`#include <stdio.h>
#define SQUARE(x) ((x) * (x))

int main(void) {
    printf("9의 제곱: %d\\n", SQUARE(9));
    return 0;
}`},{id:"e4",level:"도전",title:"동적 배열 평균 구하기",task:`입력으로 개수 n과 n개의 정수(입력 칸: 4 10 20 30 40)가 주어집니다. n만큼 동적 배열을 만들어 값을 저장하고 평균을 소수점 첫째 자리까지 출력하세요.

평균: 25.0`,starter:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    // n개의 정수를 읽어 arr에 저장하고 합을 구하세요

    // 평균을 출력하고 free하세요
    return 0;
}`,stdin:"4 10 20 30 40",expected:"평균: 25.0",hint:'scanf("%d", &arr[i]); 로 배열 칸에 바로 입력받을 수 있어요.',solution:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    int sum = 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
        sum += arr[i];
    }
    printf("평균: %.1f\\n", (double)sum / n);
    free(arr);
    return 0;
}`}]}};var lm={..._0,...$0,...tm,...em,...im,...nm};var am={ch01:{extraGoals:["전처리기 지시문 #include와 #define의 역할을 구분할 수 있다",`문자 'A'와 문자열 "A"의 차이를 설명할 수 있다`,"ASCII 코드로 글자가 숫자로 저장됨을 확인할 수 있다","컴파일 오류·실행 오류·논리 오류를 구분할 수 있다"],extraSlides:[{title:"소스 파일과 확장자 .c",bullets:["C 코드는 보통 hello.c처럼 .c 확장자 파일에 저장해요","파일 이름은 영문 소문자와 밑줄(_) 조합이 안전해요","컴파일하면 실행 파일이 따로 만들어져요","소스 파일은 설계도, 실행 파일은 완성품이에요"],cici:"파일 이름에 공백이나 한글을 넣으면 도구마다 다르게 동작할 수 있어. hello.c처럼 단순하게 짓자!"},{title:"전처리기: #으로 시작하는 줄",bullets:["#include : 다른 파일의 내용을 가져와 붙여요","#define : 이름에 값을 붙여 두는 치환 규칙이에요","전처리기는 컴파일보다 먼저, 글자 치환만 해요","# 줄 끝에는 세미콜론을 붙이지 않아요"],code:{title:"define.c",code:`#include <stdio.h>
#define SCHOOL "씨씨학교"
#define STUDENTS 30

int main(void) {
    printf("%s 학생은 %d명\\n", SCHOOL, STUDENTS);
    return 0;
}`}},{title:"표준 라이브러리 지도",bullets:["stdio.h : printf, scanf 같은 입출력 도구","stdlib.h : 메모리, 난수, 프로그램 종료 도구","string.h : 문자열을 다루는 도구 모음","math.h : 제곱근, 거듭제곱 같은 수학 함수","ctype.h : 문자 종류 판별, time.h : 시간 도구"],cici:"도구가 필요하면 먼저 '표준 라이브러리에 있지 않을까?'를 떠올려 봐. 바퀴를 다시 발명하지 않는 게 프로그래머의 지혜야."},{title:"문자 하나 vs 문자열",bullets:["'A' 작은따옴표는 문자 딱 하나예요",'"A" 큰따옴표는 문자 배열인 문자열이에요',"문자는 %c, 문자열은 %s로 출력해요","문자열 끝에는 보이지 않는 \\0이 붙어 있어요"],code:{title:"char_vs_string.c",code:`#include <stdio.h>

int main(void) {
    printf("문자: %c\\n", 'A');
    printf("문자열: %s\\n", "A");
    printf("문자열: %s\\n", "ABC");
    return 0;
}`}},{title:"ASCII: 글자도 숫자다",bullets:["컴퓨터는 글자를 숫자 코드로 저장해요","'A'는 65, 'a'는 97, '0'은 48이에요","%d로 문자를 찍으면 코드 번호가 보여요","대문자와 소문자는 32 차이로 나란히 배치돼요"],code:{title:"ascii.c",code:`#include <stdio.h>

int main(void) {
    printf("'A' = %d\\n", 'A');
    printf("'a' = %d\\n", 'a');
    printf("'0' = %d\\n", '0');
    printf("65번 글자 = %c\\n", 65);
    return 0;
}`}},{title:"종료 코드: return 값의 의미",bullets:["main의 return 값은 운영체제에게 보내는 신호예요","0은 정상 종료, 0이 아니면 문제가 생겼다는 뜻이에요","이 강좌의 출력 화면 아래에 종료 코드가 표시돼요","return을 만나면 그 자리에서 프로그램이 끝나요"],code:{title:"exit_code.c",code:`#include <stdio.h>

int main(void) {
    printf("여기까지 실행돼요\\n");
    return 3;
    printf("이 줄은 실행되지 않아요\\n");
}`},cici:"실행해 보면 종료 코드 3이 보일 거야. return 아래 줄은 도달할 수 없는 코드라 경고가 뜰 수도 있어!"},{title:"오류의 세 종류",bullets:["컴파일 오류: 문법이 틀려 번역 자체가 안 돼요","실행 오류: 0으로 나누기처럼 실행 중 멈춰요","논리 오류: 실행은 되지만 결과가 틀려요","논리 오류는 컴파일러가 못 잡아 가장 찾기 어려워요"],diagram:"compile"},{title:"printf로 그림 그리기",bullets:["공백과 별을 조합하면 그림도 그릴 수 있어요","한 줄씩 printf를 쓰면 모양을 통제하기 쉬워요","반복문을 배우면 이런 그림을 자동으로 그려요","아래 하트를 실행해 모양을 확인해 보세요"],code:{title:"heart.c",code:`#include <stdio.h>

int main(void) {
    printf(" **   ** \\n");
    printf("**** ****\\n");
    printf(" ******* \\n");
    printf("  *****  \\n");
    printf("   ***   \\n");
    printf("    *    \\n");
    return 0;
}`}},{title:"C 표준 버전 이야기",bullets:["1989년 C89로 처음 표준이 정해졌어요","C99에서 // 주석과 중간 선언이 공식화됐어요","이 강좌는 C17 표준으로 컴파일해요","최신 C23에서는 몇 가지 문법이 더 편해졌어요","기본 뼈대는 어느 버전에서나 똑같아요"],cici:"버전이 달라도 main과 printf는 그대로야. 지금 배우는 기초는 수십 년째 변하지 않은 핵심이지!"}],lecture:[{heading:"전처리기는 컴파일 전에 일한다",body:["#으로 시작하는 줄은 컴파일러가 아니라 전처리기(preprocessor)가 먼저 처리해요. #include <stdio.h>는 stdio.h 파일의 내용을 그 자리에 통째로 붙여 넣는 명령이고, #define STUDENTS 30은 코드 속 STUDENTS라는 단어를 전부 30으로 바꿔 치는 규칙이에요. 전처리기는 C 문법을 이해하지 못하고 글자만 치환하기 때문에, #define으로 만든 상수에는 자료형 검사가 일어나지 않아요.","그래서 #define 줄 끝에 세미콜론을 붙이면 그 세미콜론까지 치환 결과에 포함되어 엉뚱한 오류가 생길 수 있어요. 값을 바꾸지 못하게 고정하는 용도라면 뒤에서 배울 const가 더 안전하지만, 배열 크기처럼 컴파일 시점에 값이 필요한 자리에서는 #define이 여전히 널리 쓰여요."],code:{title:"전처리기 치환 확인",code:`#include <stdio.h>
#define PRICE 1500
#define COUNT 4

int main(void) {
    printf("총액: %d원\\n", PRICE * COUNT);
    return 0;
}`}},{heading:"글자는 숫자로 저장된다: ASCII와 인코딩",body:["컴퓨터 메모리는 숫자만 저장할 수 있어서, 글자마다 번호를 정해 두었어요. 영문과 기본 기호의 번호표가 ASCII 코드예요. 'A'는 65, 'B'는 66처럼 알파벳이 순서대로 배치되어 있어서, 문자에 1을 더하면 다음 글자가 되는 재미있는 연산이 가능해요. 이 성질은 뒤 챕터에서 대소문자 변환 같은 문제에 쓰여요.","한글은 ASCII에 없어서 UTF-8 같은 인코딩으로 여러 바이트에 나눠 저장해요. 그래서 printf로 한글을 출력하는 것은 되지만, 문자 하나를 char 변수에 담는 것은 영문·숫자·기호까지만 가능해요. 문자열 챕터에서 이 차이를 다시 만나게 돼요."],code:{title:"다음 글자 만들기",code:`#include <stdio.h>

int main(void) {
    printf("%c 다음은 %c\\n", 'A', 'A' + 1);
    printf("%c 다음은 %c\\n", 'x', 'x' + 1);
    return 0;
}`}},{heading:"디버깅: 오류를 찾는 순서",body:["오류를 만나면 당황하지 말고 순서를 정해 보세요. 첫째, 오류 메시지의 줄 번호를 확인해요. 둘째, 그 줄과 바로 위 줄의 세미콜론·따옴표·중괄호 짝을 살펴요. 셋째, 첫 번째 오류만 고치고 다시 실행해요. 뒤쪽 오류는 첫 오류의 연쇄 반응인 경우가 많아서, 한 번에 다 고치려 하면 오히려 길을 잃어요.","실행은 되는데 결과가 틀린 논리 오류는 중간 값을 printf로 찍어 보는 것이 가장 확실한 방법이에요. 변수가 예상과 달라지는 지점을 좁혀 가면 원인이 드러나요. 이 '찍어 보기' 습관은 프로그래밍 경력 내내 쓰이는 기본기예요."],diagram:"compile"}],pitfalls:[{title:"#include 뒤 세미콜론",desc:"#include <stdio.h>; 처럼 세미콜론을 붙이면 전처리기 지시문이 아니게 되어 오류가 나요.",fix:"#으로 시작하는 줄에는 세미콜론을 붙이지 마세요"},{title:"전각 문자 섞기",desc:"한글 입력 상태에서 친 ；나 ＂는 모양만 비슷할 뿐 다른 문자라 컴파일 오류가 나요.",fix:"코드 기호는 영문 입력 모드에서 치세요"},{title:"중괄호 짝 안 맞추기",desc:"{ 를 열고 } 로 닫지 않으면 오류가 파일 끝에서 표시돼 찾기 어려워요.",fix:"중괄호를 열면 닫는 짝부터 먼저 쓰세요"}],extraCici:["전처리기를 '컴파일 전에 원고를 다듬는 편집자'라고 생각해 봐. #include는 다른 원고 뭉치를 끼워 넣고, #define은 약어를 풀어 써 주는 역할이지. 편집자는 내용의 뜻은 모르니, 치환 결과가 문법적으로 맞는지는 우리가 책임져야 해.","ASCII 코드표에서 재미있는 규칙 하나: 대문자 'A'(65)와 소문자 'a'(97)는 정확히 32 차이 나. 그래서 문자에 32를 더하거나 빼면 대소문자를 바꿀 수 있어. 물론 실무에서는 ctype.h의 toupper, tolower 함수를 쓰는 게 안전해.","종료 코드는 생각보다 중요해. 셸 스크립트나 다른 프로그램이 '성공했나?'를 판단할 때 이 값을 보거든. 지금은 return 0 습관만 들이면 되지만, 파일 챕터에서 실패 시 return 1을 쓰는 패턴을 만나게 될 거야.","논리 오류를 줄이는 비결은 '작게 만들고 자주 실행하기'야. 코드 열 줄을 한 번에 쓰고 오류를 찾는 것보다, 두세 줄 쓰고 실행해 확인하는 쪽이 훨씬 빨라. 이 강좌의 실행 버튼을 아끼지 말고 눌러 봐.","표준 라이브러리 지도에서 stdio.h, stdlib.h, string.h, math.h 네 개만 기억해도 절반은 온 거야. 챕터가 진행될수록 도구 상자가 하나씩 열리니, 어떤 헤더가 어떤 챕터에서 등장했는지 연결해 두면 좋아."],extraSummary:["#include와 #define은 전처리기가 컴파일 전에 처리한다",`'A'는 문자 하나, "A"는 \\0이 붙은 문자열이다`,"글자는 ASCII 같은 숫자 코드로 저장된다","오류는 컴파일·실행·논리 세 종류로 나뉜다","디버깅은 첫 번째 오류부터, 중간 값은 찍어 보며 찾는다"],exercises:[{id:"ex2-namecard",level:"기초",title:"명함 출력하기",task:`아래와 똑같이 네 줄을 출력하세요.

+------------+
| 씨씨       |
| C언어 안내자 |
+------------+`,starter:`#include <stdio.h>

int main(void) {
    // printf를 네 번 써서 명함을 그리세요

    return 0;
}`,stdin:"",expected:`+------------+
| 씨씨       |
| C언어 안내자 |
+------------+`,hint:"공백 개수를 정확히 세어 보세요. 둘째 줄은 씨씨 뒤에 공백 7개, 셋째 줄은 안내자 뒤에 공백 1개예요.",solution:`#include <stdio.h>

int main(void) {
    printf("+------------+\\n");
    printf("| 씨씨       |\\n");
    printf("| C언어 안내자 |\\n");
    printf("+------------+\\n");
    return 0;
}`},{id:"ex2-escape",level:"기본",title:"따옴표와 역슬래시 출력",task:`이스케이프 문자를 이용해 아래 두 줄을 똑같이 출력하세요.

그는 "씨씨!"라고 외쳤다.
경로는 C:\\study\\c 입니다.`,starter:`#include <stdio.h>

int main(void) {
    // \\" 와 \\\\ 이스케이프를 사용하세요

    return 0;
}`,stdin:"",expected:`그는 "씨씨!"라고 외쳤다.
경로는 C:\\study\\c 입니다.`,hint:"문자열 안의 큰따옴표는 \\\", 역슬래시 자체는 \\\\로 써요.",solution:`#include <stdio.h>

int main(void) {
    printf("그는 \\"씨씨!\\"라고 외쳤다.\\n");
    printf("경로는 C:\\\\study\\\\c 입니다.\\n");
    return 0;
}`},{id:"ex2-ascii",level:"기본",title:"ASCII 코드 알아보기",task:`'A', 'a', '0'의 ASCII 코드를 아래 형식으로 출력하세요.

A = 65
a = 97
0 = 48`,starter:`#include <stdio.h>

int main(void) {
    // %c와 %d에 같은 문자를 넣어 보세요

    return 0;
}`,stdin:"",expected:`A = 65
a = 97
0 = 48`,hint:`printf("%c = %d\\n", 'A', 'A'); 처럼 같은 문자를 두 서식으로 출력해요.`,solution:`#include <stdio.h>

int main(void) {
    printf("%c = %d\\n", 'A', 'A');
    printf("%c = %d\\n", 'a', 'a');
    printf("%c = %d\\n", '0', '0');
    return 0;
}`},{id:"ex2-define",level:"응용",title:"#define으로 상수 출력",task:`#define으로 과목 이름 SUBJECT를 "C언어", 수업 횟수 LESSONS를 12로 정의하고 아래처럼 출력하세요.

과목: C언어
수업: 12회`,starter:`#include <stdio.h>
// 여기에 #define 두 줄을 쓰세요

int main(void) {

    return 0;
}`,stdin:"",expected:`과목: C언어
수업: 12회`,hint:'#define SUBJECT "C언어" 처럼 쓰고, printf의 %s와 %d 자리에 이름을 넣어요. #define 줄에는 세미콜론이 없어요.',solution:`#include <stdio.h>
#define SUBJECT "C언어"
#define LESSONS 12

int main(void) {
    printf("과목: %s\\n", SUBJECT);
    printf("수업: %d회\\n", LESSONS);
    return 0;
}`},{id:"ex2-bigc",level:"도전",title:"큰 C 글자 그리기",task:`별(*)로 큰 C 글자를 아래와 똑같이 다섯 줄로 그리세요.

  ****
 *
*
 *
  ****`,starter:`#include <stdio.h>

int main(void) {
    // 공백과 별의 개수를 세어 한 줄씩 출력하세요

    return 0;
}`,stdin:"",expected:`  ****
 *
*
 *
  ****`,hint:"첫 줄과 마지막 줄은 공백 2개 뒤 별 4개, 둘째·넷째 줄은 공백 1개 뒤 별 1개, 가운데 줄은 별 1개예요.",solution:`#include <stdio.h>

int main(void) {
    printf("  ****\\n");
    printf(" *\\n");
    printf("*\\n");
    printf(" *\\n");
    printf("  ****\\n");
    return 0;
}`}]},ch02:{extraGoals:["short, long, long long의 크기와 용도를 구분할 수 있다","unsigned가 음수를 담지 못하는 이유를 설명할 수 있다","float와 double의 정밀도 차이를 확인할 수 있다","리터럴 접미사 L, f와 16진수 표기를 읽을 수 있다"],extraSlides:[{title:"정수형 가족 크기표",bullets:["char 1바이트, short 2바이트, int 4바이트가 보통이에요","long은 환경에 따라 4 또는 8바이트예요","long long은 최소 8바이트로 아주 큰 수를 담아요","sizeof로 실제 크기를 직접 확인할 수 있어요"],code:{title:"sizes.c",code:`#include <stdio.h>

int main(void) {
    printf("char: %zu\\n", sizeof(char));
    printf("short: %zu\\n", sizeof(short));
    printf("int: %zu\\n", sizeof(int));
    printf("long long: %zu\\n", sizeof(long long));
    return 0;
}`}},{title:"unsigned: 음수 없는 정수",bullets:["unsigned int는 0부터 약 42억까지 담아요","부호 비트를 값에 써서 양수 범위가 두 배예요","음수를 넣으면 아주 큰 양수로 바뀌어 버려요","개수, 크기처럼 음수가 없는 값에 어울려요"],code:{title:"unsigned.c",code:`#include <stdio.h>

int main(void) {
    unsigned int count = 4000000000U;
    printf("개수: %u\\n", count);
    return 0;
}`}},{title:"float vs double 정밀도",bullets:["float는 4바이트, 유효숫자 약 7자리예요","double은 8바이트, 유효숫자 약 15자리예요","특별한 이유가 없으면 double을 쓰세요","0.1 같은 수는 이진수로는 정확히 못 담아요"],code:{title:"precision.c",code:`#include <stdio.h>

int main(void) {
    float f = 0.1f;
    double d = 0.1;
    printf("float : %.20f\\n", f);
    printf("double: %.20f\\n", d);
    return 0;
}`}},{title:"char는 작은 정수",bullets:["char 변수에는 문자 코드 숫자가 저장돼요","'A' + 1은 'B'가 돼요","char끼리 더하면 int로 승격되어 계산돼요","%c로 찍으면 글자, %d로 찍으면 숫자가 나와요"],code:{title:"char_math.c",code:`#include <stdio.h>

int main(void) {
    char grade = 'B';
    printf("%c 다음 등급은 %c\\n", grade, grade + 1);
    printf("'a' - 'A' = %d\\n", 'a' - 'A');
    return 0;
}`}},{title:"리터럴 표기법 읽기",bullets:["0xFF는 16진수, 값은 255예요","100L은 long, 3.14f는 float 리터럴이에요","1e3은 1000.0을 뜻하는 지수 표기예요","접미사가 없으면 정수는 int, 실수는 double이에요"],code:{title:"literals.c",code:`#include <stdio.h>

int main(void) {
    printf("0xFF = %d\\n", 0xFF);
    printf("1e3 = %.1f\\n", 1e3);
    printf("큰 수: %lld\\n", 9000000000LL);
    return 0;
}`}},{title:"여러 변수 한 번에 선언",bullets:["int a = 1, b = 2; 처럼 쉼표로 이어 선언해요","초기화는 변수마다 따로 해 줘야 해요","int a, b = 2; 에서 a는 초기화되지 않아요","읽기 쉽게 한 줄에 하나씩 쓰는 습관도 좋아요"],code:{title:"multi_decl.c",code:`#include <stdio.h>

int main(void) {
    int width = 5, height = 3;
    int area = width * height;
    printf("넓이: %d\\n", area);
    return 0;
}`}},{title:"변수 이름 짓기 규칙 심화",bullets:["영문, 숫자, 밑줄만 쓸 수 있고 숫자로 시작 못 해요","int, return 같은 예약어는 이름으로 못 써요","studentCount처럼 뜻이 드러나는 이름이 좋아요","대문자와 소문자는 다른 변수로 취급돼요"],cici:"변수 이름은 미래의 나에게 보내는 편지야. x1, x2보다 score, total처럼 뜻이 보이는 이름이 훨씬 친절하지!"},{title:"대입은 값 복사",bullets:["b = a; 는 a의 값을 복사해 b에 넣어요","복사 뒤 a를 바꿔도 b는 그대로예요","변수끼리는 값을 공유하지 않아요","이 성질이 값 교환에 임시 변수가 필요한 이유예요"],diagram:"memory",code:{title:"copy.c",code:`#include <stdio.h>

int main(void) {
    int a = 10;
    int b = a;
    a = 99;
    printf("a=%d, b=%d\\n", a, b);
    return 0;
}`}},{title:"자동 형 변환 규칙",bullets:["작은 자료형은 큰 자료형으로 자동 변환돼요","int와 double을 계산하면 double이 돼요","큰 값을 작은 상자에 넣으면 잘릴 수 있어요","명시적 변환은 (double)처럼 괄호로 써요"],code:{title:"cast.c",code:`#include <stdio.h>

int main(void) {
    int total = 7, count = 2;
    printf("정수 나눗셈: %d\\n", total / count);
    printf("실수 나눗셈: %.1f\\n", (double)total / count);
    return 0;
}`}}],lecture:[{heading:"음수는 어떻게 저장될까: 2의 보수",body:["정수 상자의 맨 앞 비트는 부호를 나타내요. 음수는 '2의 보수'라는 방식으로 저장되는데, 덕분에 덧셈 회로 하나로 뺄셈까지 처리할 수 있어요. 4바이트 int가 약 -21억부터 21억까지 담는 것도, 양수 쪽이 음수 쪽보다 하나 적은 것도 이 방식 때문이에요.","범위를 넘는 값을 넣으면 오버플로가 일어나 값이 반대쪽 끝으로 돌아가 버려요. unsigned에 -1을 넣으면 가장 큰 양수가 되는 것도 같은 원리예요. 큰 수를 다룰 때는 long long처럼 넉넉한 자료형을 고르는 습관이 중요해요."],diagram:"types"},{heading:"0.1을 정확히 담지 못하는 이유",body:["실수는 부동소수점 방식으로 저장돼요. 십진수 0.1은 이진수로 바꾸면 0.0001100110011...처럼 무한히 반복되어, 유한한 비트로는 근삿값만 담을 수 있어요. 그래서 0.1 + 0.2가 정확히 0.3과 같지 않을 수 있고, 실수를 ==로 비교하는 것은 위험해요.","float보다 double이 유효숫자가 두 배라 오차가 훨씬 작아요. 돈 계산처럼 정확함이 중요한 경우에는 실수 대신 정수(원 단위, 센트 단위)로 계산하는 것이 실무의 요령이에요."],code:{title:"실수 비교의 함정",code:`#include <stdio.h>

int main(void) {
    double sum = 0.1 + 0.2;
    printf("%.20f\\n", sum);
    printf("0.3과 같은가? %d\\n", sum == 0.3);
    return 0;
}`}},{heading:"리터럴과 접미사, 그리고 상수의 자료형",body:["코드에 직접 쓴 값을 리터럴이라고 해요. 42는 int, 42L은 long, 42LL은 long long, 3.14는 double, 3.14f는 float예요. int 범위를 넘는 수를 접미사 없이 쓰면 컴파일러가 더 큰 자료형으로 알아서 골라 주기도 하지만, 의도를 드러내려면 접미사를 붙이는 편이 좋아요.","16진수 0x 표기는 비트 패턴이나 색상 값을 다룰 때 자주 보여요. 0xFF는 255, 0x10은 16이죠. 출력할 때 %x 서식을 쓰면 16진수로 찍을 수 있어, 메모리 주소를 볼 때(포인터 챕터) 다시 만나게 돼요."],code:{title:"16진수 출력",code:`#include <stdio.h>

int main(void) {
    int color = 0xFF8800;
    printf("십진수: %d\\n", color);
    printf("16진수: %06X\\n", color);
    return 0;
}`}}],pitfalls:[{title:"unsigned에 음수 넣기",desc:"unsigned 변수에 -1을 넣으면 오류 없이 아주 큰 양수로 바뀌어 버려요.",fix:"음수가 될 수 있는 값은 signed 자료형을 쓰세요"},{title:"같은 이름 다시 선언",desc:"같은 범위에서 int score;를 두 번 선언하면 재선언 오류가 나요.",fix:"두 번째부터는 선언 없이 score = 값; 으로 대입하세요"},{title:"실수를 ==로 비교",desc:"0.1 + 0.2 == 0.3은 거짓일 수 있어요. 부동소수점 오차 때문이에요.",fix:"차이의 절댓값이 작은지 검사하세요"}],extraCici:["자료형 선택은 '이 값이 얼마나 커질 수 있지?'라는 질문에서 시작해. 학생 수는 int로 충분하지만, 인구수나 파일 크기는 long long이 안전하지. 넉넉하게 잡는다고 손해 볼 일은 거의 없어.","unsigned는 양수 범위가 두 배라 매력적으로 보이지만, 음수가 섞이는 계산에서는 함정이 많아. 예를 들어 unsigned끼리 빼서 음수가 되면 거대한 양수가 돼. 초보 단계에서는 int와 long long 위주로 쓰는 걸 추천해.","char 연산은 문자열 처리의 기초야. 'a' - 'A'가 32라는 것만 알아도 대소문자 변환 원리가 보이지. 뒤에서 ctype.h 함수를 배우면 이 원리를 안전하게 포장한 도구를 쓰게 될 거야.","리터럴 접미사는 사소해 보이지만 큰 수 계산에서 중요해. 100000 * 100000은 int끼리 곱해 오버플로가 나지만, 100000LL * 100000처럼 한쪽을 long long으로 만들면 안전해져. 연산자 챕터에서 다시 짚어 줄게.","대입이 값 복사라는 사실은 함수 챕터의 '값 복사 전달'과 포인터 챕터의 핵심으로 이어져. 지금 '복사본은 원본과 독립'이라는 감각을 확실히 잡아 두면 뒤 챕터가 훨씬 쉬워져."],extraSummary:["정수형은 char, short, int, long, long long 순으로 커진다","unsigned는 음수 없이 양수 범위가 두 배다","실수는 double이 기본, 0.1은 정확히 저장되지 않는다","char는 작은 정수라 문자 연산이 가능하다","리터럴 접미사와 0x 표기로 자료형과 진법을 드러낸다"],exercises:[{id:"ex2-sizeof",level:"기초",title:"자료형 크기 출력",task:`sizeof를 이용해 int, double, char의 크기를 아래 형식으로 출력하세요. (이 강좌 환경 기준 int 4, double 8, char 1)

int: 4
double: 8
char: 1`,starter:`#include <stdio.h>

int main(void) {
    // sizeof 결과를 %zu 서식으로 출력하세요

    return 0;
}`,stdin:"",expected:`int: 4
double: 8
char: 1`,hint:'printf("int: %zu\\n", sizeof(int)); 처럼 써요.',solution:`#include <stdio.h>

int main(void) {
    printf("int: %zu\\n", sizeof(int));
    printf("double: %zu\\n", sizeof(double));
    printf("char: %zu\\n", sizeof(char));
    return 0;
}`},{id:"ex2-charnext",level:"기본",title:"다음 문자 구하기",task:`char 변수 letter에 'm'을 저장하고, 다음 문자인 'n'을 아래 형식으로 출력하세요.

m 다음은 n`,starter:`#include <stdio.h>

int main(void) {
    char letter = 'm';
    // letter + 1 을 %c로 출력하세요

    return 0;
}`,stdin:"",expected:"m 다음은 n",hint:'printf("%c 다음은 %c\\n", letter, letter + 1); 이에요.',solution:`#include <stdio.h>

int main(void) {
    char letter = 'm';
    printf("%c 다음은 %c\\n", letter, letter + 1);
    return 0;
}`},{id:"ex2-hex",level:"기본",title:"16진수로 출력하기",task:`변수 value에 255를 저장하고 아래 형식으로 출력하세요.

십진수: 255
16진수: FF`,starter:`#include <stdio.h>

int main(void) {
    int value = 255;
    // %d와 %X 서식을 사용하세요

    return 0;
}`,stdin:"",expected:`십진수: 255
16진수: FF`,hint:"%X는 대문자 16진수, %x는 소문자 16진수로 출력해요.",solution:`#include <stdio.h>

int main(void) {
    int value = 255;
    printf("십진수: %d\\n", value);
    printf("16진수: %X\\n", value);
    return 0;
}`},{id:"ex2-temp",level:"응용",title:"섭씨를 화씨로 변환",task:`double 변수 celsius에 25.0을 저장하고 화씨로 변환해 소수점 첫째 자리까지 출력하세요. 공식은 화씨 = 섭씨 * 9 / 5 + 32 입니다.

섭씨 25.0도 = 화씨 77.0도`,starter:`#include <stdio.h>

int main(void) {
    double celsius = 25.0;
    // 변환 공식을 적용하세요

    return 0;
}`,stdin:"",expected:"섭씨 25.0도 = 화씨 77.0도",hint:"double fahrenheit = celsius * 9 / 5 + 32; 로 계산하고 %.1f로 출력해요.",solution:`#include <stdio.h>

int main(void) {
    double celsius = 25.0;
    double fahrenheit = celsius * 9 / 5 + 32;
    printf("섭씨 %.1f도 = 화씨 %.1f도\\n", celsius, fahrenheit);
    return 0;
}`},{id:"ex2-bigsum",level:"도전",title:"큰 수의 합 구하기",task:`long long 변수 a에 3000000000, b에 4000000000을 저장하고 합을 출력하세요. int 범위를 넘는 수이므로 자료형과 서식에 주의하세요.

합: 7000000000`,starter:`#include <stdio.h>

int main(void) {
    // long long과 LL 접미사, %lld 서식을 사용하세요

    return 0;
}`,stdin:"",expected:"합: 7000000000",hint:"long long a = 3000000000LL; 처럼 쓰고 printf의 서식은 %lld예요.",solution:`#include <stdio.h>

int main(void) {
    long long a = 3000000000LL;
    long long b = 4000000000LL;
    printf("합: %lld\\n", a + b);
    return 0;
}`}]}};var cm={ch03:{extraGoals:["printf의 폭·정렬·0 채우기를 조절할 수 있다","소수점 자리수를 지정해 반올림 출력할 수 있다","getchar와 putchar로 문자 하나를 다룰 수 있다","fgets로 공백 포함 한 줄을 안전하게 입력받을 수 있다"],extraSlides:[{title:"printf 폭과 정렬",bullets:["%5d는 최소 5칸을 확보해 오른쪽 정렬해요","%-5d는 왼쪽 정렬, 빈칸이 오른쪽에 붙어요","%05d는 빈칸을 0으로 채워요","표 모양 출력의 핵심 도구예요"],code:{title:"width.c",code:`#include <stdio.h>

int main(void) {
    printf("[%5d]\\n", 42);
    printf("[%-5d]\\n", 42);
    printf("[%05d]\\n", 42);
    return 0;
}`}},{title:"소수점 자리와 반올림",bullets:["%.2f는 소수점 아래 2자리까지 출력해요","자리수를 줄이면 자동으로 반올림돼요","%8.2f는 전체 폭 8칸에 소수점 2자리예요","돈·평균 출력에서 자주 써요"],code:{title:"round.c",code:`#include <stdio.h>

int main(void) {
    double pi = 3.14159265;
    printf("%.2f\\n", pi);
    printf("%.4f\\n", pi);
    printf("[%8.2f]\\n", pi);
    return 0;
}`}},{title:"scanf로 여러 값 한 번에",bullets:["서식을 나란히 쓰면 공백으로 구분해 입력해요","입력 개수가 부족하면 Enter를 기다려요","반환값은 성공적으로 읽은 개수예요","형식이 어긋나면 그 지점에서 멈춰요"],code:{title:"multi_scan.c",code:`#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("합: %d\\n", a + b + c);
    return 0;
}`,stdin:"10 20 30"}},{title:"getchar와 putchar",bullets:["getchar()는 문자 하나를 읽어 와요","putchar(c)는 문자 하나를 출력해요","반환형은 int예요. EOF(-1)를 구분하기 위해서죠","한 글자씩 처리하는 문제의 기본 도구예요"],code:{title:"getchar.c",code:`#include <stdio.h>

int main(void) {
    int ch = getchar();
    printf("입력한 문자: ");
    putchar(ch);
    printf("\\n코드: %d\\n", ch);
    return 0;
}`,stdin:"Z"}},{title:"fgets로 한 줄 통째로",bullets:["scanf %s는 공백에서 끊기지만 fgets는 한 줄을 읽어요","버퍼 크기를 넘지 않게 막아 줘서 안전해요","줄 끝의 개행 문자 \\n까지 포함될 수 있어요","이름·문장 입력의 표준 방법이에요"],code:{title:"fgets.c",code:`#include <stdio.h>

int main(void) {
    char line[100];
    fgets(line, sizeof(line), stdin);
    printf("입력: %s", line);
    return 0;
}`,stdin:"안녕 씨씨"}},{title:"입력 검증 패턴",bullets:["scanf 반환값이 기대 개수와 같은지 검사해요","실패하면 안내 메시지를 내고 종료해요","잘못된 입력으로 계산이 폭주하는 것을 막아요","return 1로 실패를 알리는 패턴과 짝을 이뤄요"],code:{title:"validate.c",code:`#include <stdio.h>

int main(void) {
    int score;
    if (scanf("%d", &score) != 1) {
        printf("숫자를 입력해 주세요\\n");
        return 1;
    }
    printf("점수: %d\\n", score);
    return 0;
}`,stdin:"85"}},{title:"출력 버퍼와 fflush",bullets:["printf 출력은 버퍼에 모였다가 한 번에 나가요","줄바꿈 \\n이 있으면 보통 바로 출력돼요","입력 전에 안내문을 확실히 보이려면 fflush(stdout)","프롬프트 출력 뒤 scanf 전에 자주 써요"],code:{title:"prompt.c",code:`#include <stdio.h>

int main(void) {
    int age;
    printf("나이 입력: ");
    fflush(stdout);
    scanf("%d", &age);
    printf("내년에는 %d살\\n", age + 1);
    return 0;
}`,stdin:"20"}},{title:"서식 문자 총표",bullets:["%d 정수, %lld 큰 정수, %u 부호 없는 정수","%f 실수, %c 문자, %s 문자열","%x 16진수, %zu 크기(sizeof 결과)","서식과 자료형이 어긋나면 엉뚱한 값이 나와요"],diagram:"io"},{title:"표 모양으로 출력하기",bullets:["폭 지정과 탭을 섞으면 표가 깔끔해져요","제목 줄과 구분선을 먼저 찍어요","숫자는 오른쪽, 글자는 왼쪽 정렬이 보기 좋아요","아래 성적표를 실행해 정렬을 확인하세요"],code:{title:"table.c",code:`#include <stdio.h>

int main(void) {
    printf("%-8s %5s\\n", "이름", "점수");
    printf("----------------\\n");
    printf("%-8s %5d\\n", "씨씨", 100);
    printf("%-8s %5d\\n", "멍멍이", 85);
    return 0;
}`}}],lecture:[{heading:"printf 서식 해부: 폭·정밀도·플래그",body:["서식 지정자는 % 뒤에 플래그, 폭, 정밀도, 변환 문자가 순서대로 붙는 작은 언어예요. %-8.2f라면 왼쪽 정렬(-), 최소 폭 8칸, 소수점 아래 2자리, 실수(f)라는 뜻이죠. 폭보다 긴 값은 잘리지 않고 그대로 출력되므로, 폭은 '최소 너비' 보장이라고 이해하면 돼요.","정수에서 정밀도는 최소 자릿수를 뜻해 %.5d는 42를 00042로 찍어요. 문자열에서는 %.3s처럼 최대 길이를 제한하는 데 쓰여요. 같은 점(.)이라도 자료형마다 뜻이 조금씩 다르니, 표를 외우기보다 실행해 보며 감을 잡는 편이 빨라요."],code:{title:"서식 조합 실험",code:`#include <stdio.h>

int main(void) {
    printf("[%8.3f]\\n", 3.14159);
    printf("[%-8.3f]\\n", 3.14159);
    printf("[%.5d]\\n", 42);
    printf("[%.3s]\\n", "abcdef");
    return 0;
}`}},{heading:"scanf가 멈추는 지점과 입력 버퍼",body:["키보드로 친 글자는 입력 버퍼에 줄 단위로 쌓이고, scanf는 거기서 필요한 만큼만 꺼내 가요. %d는 앞의 공백을 건너뛰고 숫자만 읽은 뒤, 숫자가 아닌 문자 앞에서 멈춰요. 그래서 12abc를 입력하면 12만 읽히고 abc는 버퍼에 남아 다음 입력을 방해해요.",'문자 입력 %c는 공백을 건너뛰지 않아서, 앞선 scanf가 남긴 개행 문자를 그대로 읽어 버리는 사고가 잦아요. 서식 앞에 공백을 넣어 " %c"로 쓰면 공백과 개행을 건너뛰어 이 문제를 피할 수 있어요. 입력이 꼬일 때는 버퍼에 무엇이 남았는지 상상하는 것이 핵심이에요.'],diagram:"io"},{heading:"안전한 문자열 입력: fgets",body:["scanf의 %s는 버퍼 크기를 모르기 때문에, 긴 입력이 들어오면 배열을 넘쳐 메모리를 망가뜨릴 수 있어요. %99s처럼 폭을 제한하거나, fgets처럼 크기를 함께 넘기는 함수를 쓰는 것이 안전해요. 실무에서는 fgets로 한 줄을 읽은 뒤 필요하면 sscanf로 값을 뽑아내는 패턴을 많이 써요.","fgets는 줄 끝 개행 문자까지 버퍼에 넣어요. 그래서 출력할 때 줄이 두 번 바뀌어 보일 수 있죠. 문자열 챕터에서 배우는 strcspn으로 개행을 지우는 패턴을 함께 익히면 한 줄 입력이 완성돼요."],code:{title:"fgets와 개행 제거",code:`#include <stdio.h>
#include <string.h>

int main(void) {
    char name[50];
    fgets(name, sizeof(name), stdin);
    name[strcspn(name, "\\n")] = '\\0';
    printf("[%s]님 환영해요\\n", name);
    return 0;
}`,stdin:"씨씨 고양이"}}],pitfalls:[{title:"문자열 scanf에 & 붙이기",desc:'char name[50]에 scanf("%s", &name)처럼 &를 붙이면 타입이 어긋나 경고가 떠요.',fix:"배열 이름은 그 자체가 주소라 & 없이 쓰세요"},{title:"폭 없는 %s 입력",desc:"버퍼보다 긴 문자열이 들어오면 배열을 넘쳐 프로그램이 망가져요.",fix:"%49s처럼 폭을 제한하거나 fgets를 쓰세요"},{title:"printf 서식과 값 불일치",desc:"%d 자리에 double 값을 넣으면 엉뚱한 숫자가 출력돼요.",fix:"서식 문자와 값의 자료형을 짝 맞춰 주세요"}],extraCici:["printf 서식은 처음엔 암호 같지만, '폭은 최소 너비, 정밀도는 소수점 자리' 두 가지만 잡으면 표 출력이 자유로워져. 성적표나 영수증처럼 정렬이 필요한 출력에서 진가를 발휘하지.","입력 버퍼를 '대기 줄'로 상상해 봐. scanf는 줄 맨 앞부터 필요한 만큼만 데려가고, 나머지는 그대로 서 있어. 다음 scanf가 엉뚱한 값을 읽는다면, 앞사람이 남긴 글자가 원인인 경우가 대부분이야.","getchar의 반환형이 char가 아니라 int인 이유, 기억나? 파일 끝을 알리는 EOF가 -1이라서, 모든 문자 코드와 구분하려면 int가 필요해. 이런 설계 이유를 아는 게 C를 깊이 이해하는 길이야.",`fgets로 읽은 문자열에 개행이 붙어 있는 건 버그가 아니라 사양이야. 지우는 패턴 name[strcspn(name, "\\n")] = '\\0'; 은 통째로 외워 두면 평생 써먹어.`,"입력 검증은 귀찮아 보여도 프로그램의 품격을 결정해. 숫자를 기대했는데 글자가 들어왔을 때 조용히 폭주하는 프로그램과, 안내하고 멈추는 프로그램은 신뢰도가 완전히 다르거든."],extraSummary:["%5d, %-5d, %05d로 폭·정렬·0 채우기를 조절한다","%.2f는 소수점 자리 지정과 반올림을 함께 한다","scanf는 버퍼에서 필요한 만큼만 읽고 나머지를 남긴다","getchar/putchar는 문자 하나, 반환형은 int다","문자열 입력은 fgets가 안전하고 개행 제거가 필요하다"],exercises:[{id:"ex2-align",level:"기초",title:"숫자 정렬 출력",task:`7, 42, 315를 각각 폭 5칸 오른쪽 정렬로 대괄호 안에 출력하세요.

[    7]
[   42]
[  315]`,starter:`#include <stdio.h>

int main(void) {
    // %5d 서식을 사용하세요

    return 0;
}`,stdin:"",expected:`[    7]
[   42]
[  315]`,hint:'printf("[%5d]\\n", 7); 처럼 폭을 지정해요.',solution:`#include <stdio.h>

int main(void) {
    printf("[%5d]\\n", 7);
    printf("[%5d]\\n", 42);
    printf("[%5d]\\n", 315);
    return 0;
}`},{id:"ex2-round",level:"기본",title:"평균 소수점 맞추기",task:`double 변수 average에 87.456을 저장하고 소수점 둘째 자리까지 출력하세요.

평균: 87.46`,starter:`#include <stdio.h>

int main(void) {
    double average = 87.456;
    // %.2f 서식을 사용하세요

    return 0;
}`,stdin:"",expected:"평균: 87.46",hint:"%.2f는 셋째 자리에서 반올림해 87.46이 돼요.",solution:`#include <stdio.h>

int main(void) {
    double average = 87.456;
    printf("평균: %.2f\\n", average);
    return 0;
}`},{id:"ex2-threesum",level:"기본",title:"세 수 입력받아 합 구하기",task:`정수 세 개를 입력받아 합을 출력하세요. 입력은 5 8 13 입니다.

합: 26`,starter:`#include <stdio.h>

int main(void) {
    int a, b, c;
    // scanf로 세 개를 한 번에 읽으세요

    return 0;
}`,stdin:"5 8 13",expected:"합: 26",hint:'scanf("%d %d %d", &a, &b, &c); 로 읽어요.',solution:`#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("합: %d\\n", a + b + c);
    return 0;
}`},{id:"ex2-getchar",level:"응용",title:"문자 하나 읽어 코드 출력",task:`getchar로 문자 하나를 읽어 아래 형식으로 출력하세요. 입력은 Q 입니다.

문자: Q
코드: 81`,starter:`#include <stdio.h>

int main(void) {
    // getchar의 반환값은 int 변수에 받으세요

    return 0;
}`,stdin:"Q",expected:`문자: Q
코드: 81`,hint:"int ch = getchar(); 후 %c와 %d로 각각 출력해요.",solution:`#include <stdio.h>

int main(void) {
    int ch = getchar();
    printf("문자: %c\\n", ch);
    printf("코드: %d\\n", ch);
    return 0;
}`},{id:"ex2-fgets",level:"도전",title:"한 줄 입력받아 인사하기",task:`fgets로 한 줄을 입력받아 개행을 지운 뒤 아래 형식으로 출력하세요. 입력은 씨씨 고양이 입니다.

[씨씨 고양이]님, 안녕하세요!`,starter:`#include <stdio.h>
#include <string.h>

int main(void) {
    char name[50];
    // fgets로 읽고 strcspn으로 개행을 지우세요

    return 0;
}`,stdin:"씨씨 고양이",expected:"[씨씨 고양이]님, 안녕하세요!",hint:`fgets(name, sizeof(name), stdin); 후 name[strcspn(name, "\\n")] = '\\0'; 로 개행을 지워요.`,solution:`#include <stdio.h>
#include <string.h>

int main(void) {
    char name[50];
    fgets(name, sizeof(name), stdin);
    name[strcspn(name, "\\n")] = '\\0';
    printf("[%s]님, 안녕하세요!\\n", name);
    return 0;
}`}]},ch04:{extraGoals:["대입 연산자 자체도 값을 가진다는 것을 활용할 수 있다","비트 연산으로 짝·홀 판정과 2배 만들기를 할 수 있다","시프트 연산이 곱셈·나눗셈과 연결됨을 설명할 수 있다","음수 나머지의 부호 규칙을 안다"],extraSlides:[{title:"대입도 값을 가진다",bullets:["a = 5 라는 식 자체의 값은 5예요","a = b = 0; 처럼 연달아 대입할 수 있어요","오른쪽부터 결합하는 연산자예요","if (a = 5) 실수가 생기는 이유이기도 해요"],code:{title:"assign_value.c",code:`#include <stdio.h>

int main(void) {
    int a, b, c;
    a = b = c = 7;
    printf("%d %d %d\\n", a, b, c);
    return 0;
}`}},{title:"복합 대입 심화",bullets:["x += 3 은 x = x + 3 의 줄임말이에요","*=, /=, %= 도 같은 방식으로 써요","x *= 2 + 3 은 x = x * (2 + 3) 이에요","오른쪽 전체가 먼저 계산된다는 점이 중요해요"],code:{title:"compound.c",code:`#include <stdio.h>

int main(void) {
    int score = 10;
    score += 5;
    score *= 2;
    score %= 7;
    printf("점수: %d\\n", score);
    return 0;
}`}},{title:"비트 연산 실전: 짝·홀 판정",bullets:["수의 맨 끝 비트가 0이면 짝수, 1이면 홀수예요","n & 1 로 끝 비트만 확인할 수 있어요","% 2 와 같은 결과지만 비트 관점이 새로워요","플래그 검사에도 같은 패턴을 써요"],code:{title:"bit_odd.c",code:`#include <stdio.h>

int main(void) {
    int n = 13;
    printf("%d는 %s\\n", n, (n & 1) ? "홀수" : "짝수");
    printf("12 & 10 = %d\\n", 12 & 10);
    printf("12 | 10 = %d\\n", 12 | 10);
    return 0;
}`}},{title:"시프트 연산: 비트 밀기",bullets:["x << 1 은 비트를 왼쪽으로 밀어 2배가 돼요","x >> 1 은 오른쪽으로 밀어 절반이 돼요","1 << n 은 2의 n제곱을 만들어요","음수 시프트는 주의가 필요해요"],code:{title:"shift.c",code:`#include <stdio.h>

int main(void) {
    printf("3 << 2 = %d\\n", 3 << 2);
    printf("40 >> 3 = %d\\n", 40 >> 3);
    printf("1 << 10 = %d\\n", 1 << 10);
    return 0;
}`}},{title:"연산자 우선순위 표 심화",bullets:["단항 연산자(!, -, ++)가 가장 먼저예요","곱셈·나눗셈이 덧셈·뺄셈보다 먼저예요","비교가 논리보다, &&가 ||보다 먼저예요","헷갈리면 괄호로 의도를 드러내세요"],diagram:"precedence"},{title:"결합 방향: 왼쪽부터? 오른쪽부터?",bullets:["대부분의 연산자는 왼쪽부터 결합해요","10 - 4 - 3 은 (10 - 4) - 3 = 3 이에요","대입과 단항 연산자는 오른쪽부터 결합해요","a = b = 5 는 a = (b = 5) 로 읽어요"],code:{title:"assoc.c",code:`#include <stdio.h>

int main(void) {
    printf("%d\\n", 10 - 4 - 3);
    printf("%d\\n", 100 / 10 / 2);
    return 0;
}`}},{title:"정수 오버플로 주의",bullets:["int끼리 곱하면 결과도 int 범위에서 계산돼요","100000 * 100000 은 int를 넘어 엉뚱해져요","한쪽을 long long으로 만들면 안전해요","계산 전에 결과 크기를 먼저 생각하세요"],code:{title:"overflow.c",code:`#include <stdio.h>

int main(void) {
    long long safe = 100000LL * 100000;
    printf("안전한 곱: %lld\\n", safe);
    return 0;
}`}},{title:"음수 나머지의 부호",bullets:["C에서 -7 % 3 은 -1 이에요","나머지의 부호는 나누어지는 수를 따라요","수학의 모듈러와 다를 수 있어 주의해요","양수 나머지가 필요하면 보정이 필요해요"],code:{title:"neg_mod.c",code:`#include <stdio.h>

int main(void) {
    printf("-7 %% 3 = %d\\n", -7 % 3);
    printf("7 %% -3 = %d\\n", 7 % -3);
    printf("-7 / 3 = %d\\n", -7 / 3);
    return 0;
}`}},{title:"비교 결과는 0 아니면 1",bullets:["비교 연산의 결과는 참이면 1, 거짓이면 0이에요","결과를 변수에 저장해 셀 수 있어요","(score >= 60) + (score >= 80) 같은 셈도 가능해요","논리 연산 결과도 0 또는 1이에요"],code:{title:"compare_value.c",code:`#include <stdio.h>

int main(void) {
    int score = 85;
    int passed = score >= 60;
    int excellent = score >= 90;
    printf("합격: %d, 우수: %d\\n", passed, excellent);
    return 0;
}`}}],lecture:[{heading:"우선순위와 결합 방향, 괄호의 역할",body:["연산자가 여럿 섞인 식은 우선순위가 높은 연산자부터, 같은 순위끼리는 결합 방향대로 계산돼요. a + b * c에서 곱셈이 먼저인 것은 우선순위 때문이고, a - b - c가 왼쪽부터인 것은 결합 방향 때문이에요. 표를 전부 외울 필요는 없지만, 단항 > 곱셈·나눗셈 > 덧셈·뺄셈 > 비교 > && > || > 대입이라는 큰 흐름은 익혀 두세요.","실무에서는 헷갈리는 식에 괄호를 쳐서 의도를 드러내는 것이 좋은 습관이에요. 괄호는 실행 속도를 늦추지 않으면서 읽는 사람의 실수를 막아 줘요. 특히 비트 연산자는 우선순위가 낮아서 (n & 1) == 0처럼 괄호가 꼭 필요해요."],diagram:"precedence"},{heading:"비트 연산 실전 활용",body:["비트 연산은 여러 개의 켜짐/꺼짐 상태를 한 변수에 담는 플래그 기법의 핵심이에요. | 로 비트를 켜고, & 로 검사하고, ^ 로 뒤집고, ~ 로 전체를 반전해요. 파일 권한, 옵션 설정, 하드웨어 레지스터 제어에서 이 패턴이 그대로 쓰여요.","시프트 연산은 2의 거듭제곱 곱셈·나눗셈과 연결돼요. 1 << 10이 1024인 것처럼, 메모리 크기를 1 << 20(1MB)으로 쓰는 코드를 자주 만나게 돼요. 다만 가독성을 위해 일반 계산은 곱셈으로 쓰는 편이 낫고, 비트 의도가 있을 때 시프트를 쓰는 것이 관례예요."],code:{title:"플래그 켜고 검사하기",code:`#include <stdio.h>

int main(void) {
    int flags = 0;
    flags |= 1 << 0;   /* 0번 플래그 켜기 */
    flags |= 1 << 2;   /* 2번 플래그 켜기 */
    printf("flags = %d\\n", flags);
    printf("0번 켜짐? %d\\n", (flags & (1 << 0)) != 0);
    printf("1번 켜짐? %d\\n", (flags & (1 << 1)) != 0);
    return 0;
}`}},{heading:"오버플로와 안전한 계산",body:["정수 연산의 가장 흔한 사고는 오버플로예요. 두 int를 곱한 결과가 int 범위를 넘으면, long long 변수에 대입하더라도 이미 int끼리 계산된 뒤라 늦어요. 계산 전에 한쪽을 (long long)으로 변환하거나 LL 접미사를 붙여야 해요.","나눗셈에서는 0으로 나누는 경우를 먼저 검사하고, 나머지 연산의 부호 규칙도 기억해 두세요. 음수가 섞인 나머지 계산은 달력·시계 같은 순환 문제에서 보정이 필요해요. '결과가 얼마나 커질 수 있는가, 0이 될 수 있는가'를 묻는 습관이 안전한 계산의 시작이에요."],code:{title:"안전한 곱셈",code:`#include <stdio.h>

int main(void) {
    int a = 100000, b = 100000;
    long long result = (long long)a * b;
    printf("곱: %lld\\n", result);
    return 0;
}`}}],pitfalls:[{title:"증감 연산자 한 식에 두 번",desc:"i++ + i++ 같은 식은 평가 순서가 정해져 있지 않아 결과가 보장되지 않아요.",fix:"한 식에서 같은 변수는 한 번만 바꾸세요"},{title:"&와 && 혼동",desc:"&는 비트 AND, &&는 논리 AND예요. 조건 검사에 &를 쓰면 단락 평가가 사라져요.",fix:"조건 결합에는 &&와 ||를 쓰세요"},{title:"비트 연산 괄호 누락",desc:"n & 1 == 0 은 ==가 먼저 계산되어 의도와 달라져요.",fix:"(n & 1) == 0 처럼 괄호로 묶으세요"}],extraCici:["대입 연산자가 값을 가진다는 사실은 scanf 반환값 검사 같은 패턴의 바탕이야. while ((ch = getchar()) != EOF) 같은 유명한 코드도 이 성질을 이용해. 괄호를 빼면 비교가 먼저 일어나 버리니 주의해!","비트 연산은 임베디드와 시스템 프로그래밍의 공용어야. 지금은 짝·홀 판정과 플래그 정도만 익혀도 충분하지만, 나중에 하드웨어를 다루게 되면 이 챕터가 다시 떠오를 거야.","우선순위 표를 통째로 외우려고 애쓰지 마. 큰 흐름만 잡고, 애매하면 괄호를 치는 게 전문가의 방식이야. 괄호 많은 코드는 부끄러운 게 아니라 친절한 코드야.","오버플로는 조용히 일어나서 더 무서워. 오류 메시지 없이 틀린 답만 나오거든. 큰 수를 다룰 땐 계산 전에 자료형부터 점검하는 습관을 들이자.","음수 나머지는 언어마다 규칙이 달라. C는 나누어지는 수의 부호를 따르지만, 파이썬은 나누는 수의 부호를 따라. 다른 언어를 배울 때 비교해 보면 재미있을 거야."],extraSummary:["대입 식 자체도 값을 가져 연달아 대입할 수 있다","복합 대입은 오른쪽 전체를 먼저 계산한다","n & 1로 짝·홀을, 시프트로 2의 거듭제곱을 다룬다","우선순위가 애매하면 괄호로 의도를 드러낸다","큰 곱셈은 계산 전에 long long으로 변환한다"],exercises:[{id:"ex2-bitand",level:"기초",title:"비트 AND와 OR",task:`12와 10의 비트 AND와 OR 결과를 아래 형식으로 출력하세요.

12 & 10 = 8
12 | 10 = 14`,starter:`#include <stdio.h>

int main(void) {
    // & 와 | 연산자를 사용하세요. % 기호가 아니에요

    return 0;
}`,stdin:"",expected:`12 & 10 = 8
12 | 10 = 14`,hint:'printf("12 & 10 = %d\\n", 12 & 10); 처럼 써요.',solution:`#include <stdio.h>

int main(void) {
    printf("12 & 10 = %d\\n", 12 & 10);
    printf("12 | 10 = %d\\n", 12 | 10);
    return 0;
}`},{id:"ex2-shift",level:"기본",title:"시프트로 2의 거듭제곱",task:`시프트 연산으로 2의 5제곱과 2의 10제곱을 출력하세요.

2^5 = 32
2^10 = 1024`,starter:`#include <stdio.h>

int main(void) {
    // 1 << n 형태를 사용하세요

    return 0;
}`,stdin:"",expected:`2^5 = 32
2^10 = 1024`,hint:"1 << 5는 32, 1 << 10은 1024예요.",solution:`#include <stdio.h>

int main(void) {
    printf("2^5 = %d\\n", 1 << 5);
    printf("2^10 = %d\\n", 1 << 10);
    return 0;
}`},{id:"ex2-chain",level:"기본",title:"연달아 대입하기",task:`변수 a, b, c에 연달아 대입으로 모두 0을 넣고 출력하세요.

a=0 b=0 c=0`,starter:`#include <stdio.h>

int main(void) {
    int a, b, c;
    // a = b = c = 0; 형태를 사용하세요

    return 0;
}`,stdin:"",expected:"a=0 b=0 c=0",hint:"대입은 오른쪽부터 결합해서 a = (b = (c = 0)) 순서로 동작해요.",solution:`#include <stdio.h>

int main(void) {
    int a, b, c;
    a = b = c = 0;
    printf("a=%d b=%d c=%d\\n", a, b, c);
    return 0;
}`},{id:"ex2-days",level:"응용",title:"초를 일·시·분·초로",task:`변수 total에 90061초가 저장되어 있습니다. 일, 시, 분, 초로 나눠 출력하세요.

1일 1시 1분 1초`,starter:`#include <stdio.h>

int main(void) {
    int total = 90061;
    // 하루는 86400초, 한 시간은 3600초예요

    return 0;
}`,stdin:"",expected:"1일 1시 1분 1초",hint:"일은 total / 86400, 시는 (total % 86400) / 3600, 분은 (total % 3600) / 60, 초는 total % 60 이에요.",solution:`#include <stdio.h>

int main(void) {
    int total = 90061;
    int days = total / 86400;
    int hours = (total % 86400) / 3600;
    int minutes = (total % 3600) / 60;
    int seconds = total % 60;
    printf("%d일 %d시 %d분 %d초\\n", days, hours, minutes, seconds);
    return 0;
}`},{id:"ex2-coins",level:"도전",title:"동전 개수 거스름돈",task:`변수 money에 3870원이 있습니다. 500원, 100원, 50원, 10원 동전을 큰 것부터 최대한 많이 사용해 거슬러 줄 때 각 개수를 출력하세요.

500원: 7개
100원: 3개
50원: 1개
10원: 2개`,starter:`#include <stdio.h>

int main(void) {
    int money = 3870;
    // 나눗셈으로 개수를, 나머지로 남은 금액을 구하세요

    return 0;
}`,stdin:"",expected:`500원: 7개
100원: 3개
50원: 1개
10원: 2개`,hint:"개수는 money / 500, 남은 돈은 money % 500으로 갱신하며 반복해요.",solution:`#include <stdio.h>

int main(void) {
    int money = 3870;
    printf("500원: %d개\\n", money / 500);
    money %= 500;
    printf("100원: %d개\\n", money / 100);
    money %= 100;
    printf("50원: %d개\\n", money / 50);
    money %= 50;
    printf("10원: %d개\\n", money / 10);
    return 0;
}`}]}};var rm={ch05:{extraGoals:["0이 아닌 모든 값이 참임을 활용할 수 있다","else가 가장 가까운 if와 짝지어짐을 설명할 수 있다","문자로 switch 분기를 만들 수 있다","guard clause로 중첩을 평평하게 만들 수 있다"],extraSlides:[{title:"참과 거짓의 기준: 0",bullets:["C에서는 0만 거짓, 나머지는 전부 참이에요","if (count) 는 count가 0이 아닐 때 실행돼요","음수도 참으로 취급돼요","비교 결과 1과 0이 이 규칙과 맞물려요"],code:{title:"truthy.c",code:`#include <stdio.h>

int main(void) {
    int count = 3;
    if (count) printf("개수가 있어요\\n");
    if (!count) printf("비어 있어요\\n");
    return 0;
}`}},{title:"else는 가장 가까운 if와 짝",bullets:["else는 들여쓰기가 아니라 가장 가까운 if와 짝지어요","들여쓰기로 속인 코드는 읽는 사람을 헷갈리게 해요","중괄호를 쓰면 짝이 명확해져요","이 규칙을 dangling else 문제라고 불러요"],code:{title:"dangling.c",code:`#include <stdio.h>

int main(void) {
    int a = 1, b = 0;
    if (a)
        if (b) printf("둘 다 참\\n");
        else printf("a만 참\\n");
    return 0;
}`}},{title:"문자로 switch 분기",bullets:["switch는 문자 값으로도 분기할 수 있어요","메뉴 선택, 등급 판정에 자주 써요","case 'A': 처럼 문자 리터럴을 써요","default로 예상 밖 입력을 처리해요"],code:{title:"grade_switch.c",code:`#include <stdio.h>

int main(void) {
    char grade = 'B';
    switch (grade) {
        case 'A': printf("최우수\\n"); break;
        case 'B': printf("우수\\n"); break;
        case 'C': printf("보통\\n"); break;
        default: printf("노력 필요\\n");
    }
    return 0;
}`}},{title:"switch가 못 하는 것",bullets:["범위 검사(90점 이상)는 switch로 못 해요","실수 값으로도 분기할 수 없어요","case 값은 컴파일 시점 상수여야 해요","범위 문제는 else if 사다리가 정답이에요"],cici:"switch는 '정확히 이 값'일 때, if 사다리는 '이 범위'일 때! 도구마다 잘하는 일이 달라."},{title:"삼항 연산자 중첩 주의",bullets:["삼항 연산자는 값 선택에 간결해요","겹겹이 중첩하면 읽기 어려워져요","두 단계까지만 쓰고 그 이상은 if로 풀어요","괄호로 묶으면 의도가 드러나요"],code:{title:"ternary.c",code:`#include <stdio.h>

int main(void) {
    int score = 75;
    const char *msg = score >= 90 ? "우수"
                    : score >= 60 ? "합격" : "재시험";
    printf("%s\\n", msg);
    return 0;
}`}},{title:"조건 결합 패턴",bullets:["범위 안: x >= 10 && x <= 20","범위 밖: x < 10 || x > 20","예외 제외: day != 0 && day != 6","드모르간 법칙으로 뒤집어 쓸 수 있어요"],code:{title:"range.c",code:`#include <stdio.h>

int main(void) {
    int temp = 25;
    if (temp >= 18 && temp <= 26)
        printf("쾌적한 온도\\n");
    else
        printf("조절이 필요해요\\n");
    return 0;
}`}},{title:"guard clause: 먼저 걸러내기",bullets:["예외 조건을 먼저 검사해 일찍 빠져나와요","중첩이 줄어 코드가 평평해져요","정상 흐름이 아래에 곧게 이어져요","함수 챕터의 조기 반환과 같은 패턴이에요"],code:{title:"guard.c",code:`#include <stdio.h>

int main(void) {
    int score = 85;
    if (score < 0 || score > 100) {
        printf("잘못된 점수\\n");
        return 1;
    }
    printf(score >= 60 ? "합격\\n" : "불합격\\n");
    return 0;
}`}},{title:"플래그 변수 패턴",bullets:["조건 결과를 변수에 저장해 두고 써요","복잡한 조건에 이름을 붙이는 효과가 있어요","여러 곳에서 재사용할 때 특히 좋아요","isValid처럼 is로 시작하는 이름이 관례예요"],code:{title:"flag.c",code:`#include <stdio.h>

int main(void) {
    int age = 20, hasTicket = 1;
    int canEnter = age >= 19 && hasTicket;
    if (canEnter) printf("입장 가능\\n");
    else printf("입장 불가\\n");
    return 0;
}`}},{title:"경계값으로 테스트하기",bullets:["조건의 경계 바로 아래·위 값을 넣어 보세요","60점 합격이면 59, 60, 61을 테스트해요","off-by-one 실수는 경계에서 드러나요","입력값을 바꿔 가며 실행해 확인하세요"],diagram:"branch"}],lecture:[{heading:"dangling else와 중괄호의 힘",body:["else는 들여쓰기와 무관하게 가장 가까운, 아직 짝이 없는 if와 연결돼요. 사람이 들여쓰기를 보고 짝을 짐작하는 것과 컴파일러의 규칙이 어긋나면, 겉보기와 다르게 동작하는 코드가 돼요. 그래서 중첩 조건문에서는 중괄호를 생략하지 않는 것이 안전한 습관이에요.","한 줄짜리 if라도 중괄호를 쓰면 나중에 줄을 추가할 때 생기는 사고를 막을 수 있어요. 실제로 유명한 보안 버그 중에는 중괄호 누락으로 한 줄이 조건 밖에 놓인 사례가 있어요. 중괄호는 공짜 보험이에요."],code:{title:"중괄호로 짝 명확히",code:`#include <stdio.h>

int main(void) {
    int a = 1, b = 0;
    if (a) {
        if (b) {
            printf("둘 다 참\\n");
        }
    } else {
        printf("a가 거짓\\n");
    }
    return 0;
}`}},{heading:"guard clause로 평평하게 만들기",body:["조건이 겹겹이 쌓인 코드는 읽는 사람이 머릿속에 조건 스택을 유지해야 해서 피곤해요. guard clause는 예외·오류 조건을 맨 앞에서 검사해 return이나 break로 빠져나오고, 정상 흐름을 들여쓰기 없이 곧게 이어 가는 기법이에요.","입력 검증, 범위 검사, NULL 검사처럼 '안 되면 일찍 끝내기' 패턴은 함수와 파일 챕터에서도 반복 등장해요. 조건문을 설계할 때 '정상 흐름이 한눈에 보이는가'를 기준으로 삼으면 코드 품질이 확 올라가요."],diagram:"branch"},{heading:"조건 설계와 경계값 테스트",body:["조건을 쓸 때는 값의 전체 범위를 구간으로 나눠 보고, 각 구간이 빠짐없이·겹침 없이 처리되는지 확인하세요. else if 사다리에서 순서가 중요한 이유도 구간이 위에서부터 잘려 나가기 때문이에요. 마지막 else는 '그 외 전부'를 받는 안전망 역할을 해요.","테스트는 경계값에서 하세요. 합격 기준이 60점이면 59, 60, 61을, 나이 기준이 19세면 18, 19, 20을 넣어 보는 거예요. 부등호 방향이나 등호 포함 여부의 실수는 경계에서만 드러나거든요. 이 강좌의 입력칸에 값을 바꿔 넣으며 직접 확인해 보세요."],code:{title:"경계값 확인",code:`#include <stdio.h>

int main(void) {
    int score = 60;
    if (score >= 60) printf("%d점 합격\\n", score);
    else printf("%d점 불합격\\n", score);
    return 0;
}`}}],pitfalls:[{title:"else 짝 착각",desc:"들여쓰기와 다르게 else는 가장 가까운 if와 짝지어져요.",fix:"중첩 조건문에는 중괄호를 꼭 쓰세요"},{title:"실수를 ==로 비교",desc:"double 값을 ==로 비교하면 오차 때문에 거짓이 되기 쉬워요.",fix:"차이가 작은지 범위로 검사하세요"},{title:"조건에 대입 연산자",desc:"if (score = 60)은 대입 후 60이 참이라 항상 실행돼요.",fix:"비교는 ==, 경고 메시지를 눈여겨보세요"}],extraCici:["0만 거짓이라는 규칙은 처음엔 낯설지만, '개수가 있으면', '찾았으면' 같은 검사를 짧게 써 줘. if (count != 0)과 if (count)는 같은 뜻이니, 읽기 좋은 쪽을 고르면 돼.","dangling else는 시험 단골 문제이기도 해. else의 짝은 들여쓰기가 아니라 가장 가까운 if! 이 한 문장만 기억하면 돼. 물론 실무에선 중괄호로 애초에 헷갈릴 일을 만들지 않아.","guard clause는 내가 가장 좋아하는 패턴 중 하나야. 예외를 먼저 치우고 나면 본문이 곧게 읽히거든. 함수 챕터에서 조기 반환으로 다시 만나게 될 거야.","플래그 변수에 이름을 붙이는 건 조건에 설명을 다는 것과 같아. canEnter, isValid 같은 이름이 있으면 복잡한 논리식도 한눈에 읽혀.","경계값 테스트 습관은 채점 실습에서도 빛을 발해. 기대 출력과 다르면 경계 근처 입력으로 바꿔 실행해 봐. 실수의 위치가 금방 좁혀질 거야."],extraSummary:["0만 거짓이고 나머지는 전부 참이다","else는 가장 가까운 if와 짝지어진다","switch는 정확한 값, if 사다리는 범위에 쓴다","guard clause로 예외를 먼저 걸러낸다","조건 테스트는 경계값 바로 아래·위에서 한다"],exercises:[{id:"ex2-oddeven",level:"기초",title:"짝수·홀수 판정",task:`정수 하나를 입력받아 짝수인지 홀수인지 출력하세요. 입력은 7 입니다.

7은 홀수`,starter:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // n % 2 로 판정하세요

    return 0;
}`,stdin:"7",expected:"7은 홀수",hint:"n % 2 == 0이면 짝수, 아니면 홀수예요.",solution:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) printf("%d은 짝수\\n", n);
    else printf("%d은 홀수\\n", n);
    return 0;
}`},{id:"ex2-fare",level:"기본",title:"나이별 요금 계산",task:`나이를 입력받아 요금을 출력하세요. 7세 미만 무료, 7~18세 800원, 19~64세 1500원, 65세 이상 무료입니다. 입력은 25 입니다.

요금: 1500원`,starter:`#include <stdio.h>

int main(void) {
    int age;
    scanf("%d", &age);
    // else if 사다리로 구간을 나누세요

    return 0;
}`,stdin:"25",expected:"요금: 1500원",hint:"age < 7 또는 age >= 65면 0원, age <= 18이면 800원, 나머지는 1500원이에요.",solution:`#include <stdio.h>

int main(void) {
    int age;
    scanf("%d", &age);
    int fare;
    if (age < 7 || age >= 65) fare = 0;
    else if (age <= 18) fare = 800;
    else fare = 1500;
    printf("요금: %d원\\n", fare);
    return 0;
}`},{id:"ex2-vowel",level:"기본",title:"모음 판정",task:`소문자 하나를 입력받아 모음(a, e, i, o, u)인지 출력하세요. 입력은 e 입니다.

e는 모음`,starter:`#include <stdio.h>

int main(void) {
    char ch;
    scanf(" %c", &ch);
    // switch의 fallthrough를 활용해 보세요

    return 0;
}`,stdin:"e",expected:"e는 모음",hint:"case 'a': case 'e': ... 처럼 break 없이 이어 붙이면 한 번에 처리돼요.",solution:`#include <stdio.h>

int main(void) {
    char ch;
    scanf(" %c", &ch);
    switch (ch) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
            printf("%c는 모음\\n", ch);
            break;
        default:
            printf("%c는 자음\\n", ch);
    }
    return 0;
}`},{id:"ex2-bmi",level:"응용",title:"BMI 판정",task:`몸무게(kg)와 키(m)를 입력받아 BMI를 소수점 첫째 자리까지 출력하고, 18.5 미만 저체중, 25 미만 정상, 그 이상 과체중으로 판정하세요. 입력은 70 1.75 입니다.

BMI: 22.9 (정상)`,starter:`#include <stdio.h>

int main(void) {
    double weight, height;
    scanf("%lf %lf", &weight, &height);
    // BMI = 몸무게 / (키 * 키)

    return 0;
}`,stdin:"70 1.75",expected:"BMI: 22.9 (정상)",hint:"double bmi = weight / (height * height); 로 구하고 구간을 나눠 판정해요.",solution:`#include <stdio.h>

int main(void) {
    double weight, height;
    scanf("%lf %lf", &weight, &height);
    double bmi = weight / (height * height);
    const char *label = bmi < 18.5 ? "저체중"
                      : bmi < 25 ? "정상" : "과체중";
    printf("BMI: %.1f (%s)\\n", bmi, label);
    return 0;
}`},{id:"ex2-rps",level:"도전",title:"가위바위보 판정",task:'두 사람의 손을 숫자로 입력받으세요. 0=가위, 1=바위, 2=보 입니다. 첫 번째 사람이 이기면 "첫 번째 승리", 지면 "두 번째 승리", 비기면 "무승부"를 출력하세요. 입력은 1 0 입니다.',starter:`#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    // 비기는 경우를 먼저 처리하면 쉬워요

    return 0;
}`,stdin:"1 0",expected:"첫 번째 승리",hint:"a == b면 무승부, (a - b + 3) % 3 == 1이면 첫 번째가 이겨요. 가위(0)는 보(2)를, 바위(1)는 가위(0)를, 보(2)는 바위(1)를 이기는 순환 구조예요.",solution:`#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    if (a == b) printf("무승부\\n");
    else if ((a - b + 3) % 3 == 1) printf("첫 번째 승리\\n");
    else printf("두 번째 승리\\n");
    return 0;
}`}]},ch06:{extraGoals:["for문의 감소·건너뛰기 변형을 쓸 수 있다","누적 곱과 개수 세기 패턴을 구분할 수 있다","종료 조건이 입력에 달린 while문을 설계할 수 있다","중첩 반복의 실행 횟수를 계산할 수 있다"],extraSlides:[{title:"for문 변형: 감소와 건너뛰기",bullets:["i-- 로 거꾸로 셀 수 있어요","i += 2 로 두 칸씩 건너뛰어요","초기·조건·증감 세 자리가 자유로워요","조건 방향과 증감 방향을 맞춰야 해요"],code:{title:"for_variants.c",code:`#include <stdio.h>

int main(void) {
    for (int i = 5; i >= 1; i--) printf("%d ", i);
    printf("\\n");
    for (int i = 0; i < 10; i += 3) printf("%d ", i);
    printf("\\n");
    return 0;
}`}},{title:"누적 패턴: 곱과 개수",bullets:["합 누적은 0에서, 곱 누적은 1에서 시작해요","개수 세기는 조건을 만족할 때만 ++ 해요","초기값 선택이 누적 패턴의 핵심이에요","팩토리얼은 곱 누적의 대표 예예요"],code:{title:"accumulate.c",code:`#include <stdio.h>

int main(void) {
    int product = 1, count = 0;
    for (int i = 1; i <= 10; i++) {
        product *= i;
        if (i % 3 == 0) count++;
    }
    printf("10! = %d, 3의 배수 %d개\\n", product, count);
    return 0;
}`}},{title:"입력이 정하는 종료 조건",bullets:["0이 입력될 때까지 계속 읽는 패턴이에요","while (1) 안에서 break로 빠져나와요","읽기 → 검사 → 처리 순서가 중요해요","합계·평균 계산에 자주 쓰여요"],code:{title:"until_zero.c",code:`#include <stdio.h>

int main(void) {
    int n, sum = 0;
    while (1) {
        scanf("%d", &n);
        if (n == 0) break;
        sum += n;
    }
    printf("합: %d\\n", sum);
    return 0;
}`,stdin:"3 5 7 0"}},{title:"do-while 메뉴 패턴",bullets:["메뉴는 최소 한 번은 보여 줘야 해요","do-while은 본문을 먼저 실행하고 검사해요","종료 선택이 나올 때까지 반복해요","게임·도구 프로그램의 기본 골격이에요"],code:{title:"menu.c",code:`#include <stdio.h>

int main(void) {
    int choice;
    do {
        printf("1. 시작 2. 종료\\n");
        scanf("%d", &choice);
    } while (choice != 2);
    printf("종료합니다\\n");
    return 0;
}`,stdin:"1 2"}},{title:"중첩 반복 탈출과 플래그",bullets:["break는 가장 안쪽 반복문만 빠져나와요","바깥까지 나가려면 플래그 변수를 써요","찾았는지 여부를 플래그에 기록해요","함수 안이라면 return이 깔끔한 탈출이에요"],code:{title:"nested_break.c",code:`#include <stdio.h>

int main(void) {
    int found = 0;
    for (int i = 1; i <= 3 && !found; i++)
        for (int j = 1; j <= 3; j++)
            if (i * j == 6) {
                printf("%d x %d = 6\\n", i, j);
                found = 1;
                break;
            }
    return 0;
}`}},{title:"패턴 만들기 심화: 피라미드",bullets:["공백 개수와 별 개수를 행마다 계산해요","행 i에서 별은 2*i-1개예요","안쪽 반복문이 두 개 필요해요","수식을 먼저 세우면 코드가 따라와요"],code:{title:"pyramid.c",code:`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 4; i++) {
        for (int s = 0; s < 4 - i; s++) printf(" ");
        for (int j = 0; j < 2 * i - 1; j++) printf("*");
        printf("\\n");
    }
    return 0;
}`}},{title:"약수와 소수 패턴",bullets:["n % i == 0이면 i는 n의 약수예요","약수를 세면 소수인지 판정할 수 있어요","검사 범위는 n/2까지면 충분해요","제곱근까지 줄이면 더 빨라져요"],code:{title:"divisors.c",code:`#include <stdio.h>

int main(void) {
    int n = 12;
    for (int i = 1; i <= n; i++)
        if (n % i == 0) printf("%d ", i);
    printf("\\n");
    return 0;
}`}},{title:"반복 횟수 계산법",bullets:["for (i = 0; i < n; i++) 는 정확히 n번 돌아요","i <= n 이면 n+1번 돌아요","시작값과 조건의 등호가 횟수를 정해요","헷갈리면 작은 n으로 손으로 세어 보세요"],diagram:"loop"},{title:"반복문과 배열 예고",bullets:["배열의 모든 칸을 도는 것이 순회예요","인덱스 i가 0부터 크기-1까지 가요","합·최댓값·검색이 전부 순회 패턴이에요","다음 챕터에서 본격적으로 만나요"],diagram:"array"}],lecture:[{heading:"누적 패턴 세 가지: 합·곱·개수",body:["반복문 문제의 절반은 누적 패턴이에요. 합은 0에서 시작해 더하고, 곱은 1에서 시작해 곱하고, 개수는 조건을 만족할 때만 1씩 늘려요. 초기값을 잘못 고르면(곱을 0에서 시작하면) 결과가 통째로 무너지니, '아무것도 누적하지 않은 상태의 값'이 무엇인지 먼저 생각하세요.","최댓값·최솟값 찾기도 누적의 친척이에요. 첫 번째 값을 기준으로 삼고, 더 큰 값을 만날 때마다 교체해요. 평균은 합과 개수를 함께 누적한 뒤 마지막에 나누는 조합 패턴이죠. 패턴을 알아보면 새 문제도 익숙하게 보여요."],code:{title:"합·개수·평균 한 번에",code:`#include <stdio.h>

int main(void) {
    int sum = 0, count = 0;
    for (int i = 1; i <= 100; i++) {
        if (i % 7 == 0) {
            sum += i;
            count++;
        }
    }
    printf("7의 배수 %d개, 합 %d, 평균 %.1f\\n",
           count, sum, (double)sum / count);
    return 0;
}`}},{heading:"종료 조건 설계하기",body:["반복문이 끝나려면 조건이 거짓이 되는 길이 반드시 있어야 해요. 횟수가 정해진 for문은 증감이 그 길을 만들고, 입력 주도 while문은 종료 신호(0, -1, EOF)가 그 역할을 해요. 무한 반복이 생겼다면 '조건을 거짓으로 만드는 코드가 어디인가'를 먼저 찾으세요.","continue를 쓸 때는 증감 코드가 건너뛰어지지 않는지 확인하세요. while문에서 continue 아래에 i++가 있으면 무한 반복이 되기 쉬워요. for문은 증감이 머리 부분에 있어 이 사고가 적다는 것도 for문을 선호하는 이유 중 하나예요."],diagram:"loop"},{heading:"중첩 반복과 실행 횟수 감각",body:["반복문 안에 반복문이 있으면 실행 횟수는 곱셈으로 늘어나요. 바깥 100번 × 안쪽 100번이면 본문은 10,000번 실행돼요. 구구단처럼 작은 규모는 문제없지만, 데이터가 커지면 이 곱셈이 성능을 결정해요. 알고리즘의 시간 복잡도라는 개념이 여기서 출발해요.","중첩 반복을 설계할 때는 바깥 변수가 '행', 안쪽 변수가 '열'이라고 생각하면 표·패턴·2차원 배열 문제가 한결 쉬워져요. 안쪽 반복의 범위가 바깥 변수에 따라 달라지는 삼각형 패턴도 이 관점에서 수식을 세울 수 있어요."],code:{title:"실행 횟수 세기",code:`#include <stdio.h>

int main(void) {
    int count = 0;
    for (int i = 0; i < 10; i++)
        for (int j = 0; j < 10; j++)
            count++;
    printf("본문 실행: %d번\\n", count);
    return 0;
}`}}],pitfalls:[{title:"경계 off-by-one",desc:"i < 5와 i <= 5는 실행 횟수가 하나 차이 나요. 배열에서는 범위 초과로 이어져요.",fix:"작은 값으로 횟수를 손으로 세어 확인하세요"},{title:"continue 뒤 증감 누락",desc:"while문에서 continue가 i++를 건너뛰면 무한 반복이 돼요.",fix:"증감을 continue보다 앞에 두거나 for문을 쓰세요"},{title:"중첩에서 같은 변수 재사용",desc:"안쪽과 바깥쪽이 같은 i를 쓰면 바깥 반복이 망가져요.",fix:"i, j, k처럼 단계마다 다른 변수를 쓰세요"}],extraCici:["누적 패턴은 요리 레시피와 같아. 합은 빈 그릇(0), 곱은 1에서 시작하는 것만 기억하면 팩토리얼도, 평균도, 개수 세기도 같은 틀로 풀려.","종료 신호로 0을 쓰는 패턴은 '센티넬 값'이라고 불러. 실제 데이터와 겹치지 않는 값을 신호로 정하는 게 핵심이야. 점수 입력이라면 -1이 좋은 센티넬이지.","피라미드 같은 패턴 문제는 수식 세우기가 8할이야. 행마다 공백 몇 개, 별 몇 개인지 표로 적어 보면 코드가 저절로 따라와.","중첩 반복의 실행 횟수를 세는 감각은 나중에 알고리즘 공부에서 큰 자산이 돼. 100×100=10,000, 1000×1000=백만이라는 곱셈 감각을 지금 몸에 익혀 두자.","무한 반복에 빠지면 당황하지 말고 조건 변수가 실제로 변하는지 printf로 찍어 봐. 변하지 않는 변수가 범인이야."],extraSummary:["for문은 감소·건너뛰기 등 자유롭게 변형된다","합은 0, 곱은 1에서 누적 시작한다","입력 주도 반복은 종료 신호를 설계해야 한다","break는 가장 안쪽 반복문만 빠져나온다","중첩 반복 실행 횟수는 곱셈으로 늘어난다"],exercises:[{id:"ex2-countdown",level:"기초",title:"거꾸로 세기",task:`for문으로 5부터 1까지 한 줄에 공백으로 구분해 출력하세요.

5 4 3 2 1`,starter:`#include <stdio.h>

int main(void) {
    // i-- 를 사용하는 for문을 쓰세요

    return 0;
}`,stdin:"",expected:"5 4 3 2 1",hint:'for (int i = 5; i >= 1; i--) 로 돌며 printf("%d", i) 후 마지막이 아니면 공백을 찍거나, "%d "로 찍고 다듬어요. 기대 출력은 끝 공백이 없어도 채점 시 다듬어져요.',solution:`#include <stdio.h>

int main(void) {
    for (int i = 5; i >= 1; i--) {
        printf("%d", i);
        if (i > 1) printf(" ");
    }
    printf("\\n");
    return 0;
}`},{id:"ex2-mult3",level:"기본",title:"3의 배수 합",task:`1부터 30까지 중 3의 배수의 합을 출력하세요.

합: 165`,starter:`#include <stdio.h>

int main(void) {
    int sum = 0;
    // 조건을 만족할 때만 누적하세요

    return 0;
}`,stdin:"",expected:"합: 165",hint:"i % 3 == 0일 때 sum += i; 해요. 3+6+...+30 = 165예요.",solution:`#include <stdio.h>

int main(void) {
    int sum = 0;
    for (int i = 1; i <= 30; i++) {
        if (i % 3 == 0) sum += i;
    }
    printf("합: %d\\n", sum);
    return 0;
}`},{id:"ex2-divisors",level:"기본",title:"약수 모두 출력",task:`입력받은 수의 약수를 오름차순으로 공백 구분해 출력하세요. 입력은 18 입니다.

1 2 3 6 9 18`,starter:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // n % i == 0 인 i를 출력하세요

    return 0;
}`,stdin:"18",expected:"1 2 3 6 9 18",hint:"i를 1부터 n까지 돌며 나누어떨어지면 출력해요. 공백 처리는 첫 출력인지 플래그로 구분하면 깔끔해요.",solution:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int first = 1;
    for (int i = 1; i <= n; i++) {
        if (n % i == 0) {
            if (!first) printf(" ");
            printf("%d", i);
            first = 0;
        }
    }
    printf("\\n");
    return 0;
}`},{id:"ex2-fibonacci",level:"응용",title:"피보나치 수열",task:`피보나치 수열의 처음 10개 항을 공백으로 구분해 출력하세요. 첫 두 항은 1, 1 입니다.

1 1 2 3 5 8 13 21 34 55`,starter:`#include <stdio.h>

int main(void) {
    int a = 1, b = 1;
    // 다음 항은 a + b, 그다음을 위해 값을 밀어 주세요

    return 0;
}`,stdin:"",expected:"1 1 2 3 5 8 13 21 34 55",hint:"a를 출력한 뒤 next = a + b; a = b; b = next; 순서로 밀어 주면 돼요.",solution:`#include <stdio.h>

int main(void) {
    int a = 1, b = 1;
    for (int i = 0; i < 10; i++) {
        printf("%d", a);
        if (i < 9) printf(" ");
        int next = a + b;
        a = b;
        b = next;
    }
    printf("\\n");
    return 0;
}`},{id:"ex2-pyramid",level:"도전",title:"별 피라미드",task:`높이 5의 별 피라미드를 출력하세요.

    *
   ***
  *****
 *******
*********`,starter:`#include <stdio.h>

int main(void) {
    // 행 i(1~5)에서 공백은 5-i개, 별은 2*i-1개예요

    return 0;
}`,stdin:"",expected:`    *
   ***
  *****
 *******
*********`,hint:"바깥 반복이 행, 안쪽 반복 두 개가 공백과 별을 담당해요.",solution:`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        for (int s = 0; s < 5 - i; s++) printf(" ");
        for (int j = 0; j < 2 * i - 1; j++) printf("*");
        printf("\\n");
    }
    return 0;
}`}]}};var um={ch07:{extraGoals:["배열 초기화의 여러 형태를 쓸 수 있다","sizeof로 배열 원소 개수를 계산할 수 있다","버블 정렬의 동작을 설명하고 구현할 수 있다","ctype.h와 atoi로 문자를 분류·변환할 수 있다"],extraSlides:[{title:"배열 초기화 변형",bullets:["int a[5] = {0}; 이면 전부 0으로 채워져요","일부만 적으면 나머지는 0이 돼요","크기를 생략하면 초기값 개수로 정해져요","초기화 없이 선언하면 쓰레기 값이 들어 있어요"],code:{title:"array_init.c",code:`#include <stdio.h>

int main(void) {
    int a[5] = {1, 2};
    int b[] = {10, 20, 30};
    printf("%d %d %d\\n", a[0], a[1], a[4]);
    printf("b 원소: %zu개\\n", sizeof(b) / sizeof(b[0]));
    return 0;
}`}},{title:"배열 크기 계산하기",bullets:["sizeof(배열) / sizeof(원소) = 원소 개수예요","크기를 코드 곳곳에 박지 않아도 돼요","배열 크기가 바뀌어도 반복문이 따라가요","함수에 넘긴 배열에서는 이 계산이 안 통해요"],code:{title:"array_size.c",code:`#include <stdio.h>

int main(void) {
    int scores[] = {90, 85, 77, 100, 64};
    int n = sizeof(scores) / sizeof(scores[0]);
    int sum = 0;
    for (int i = 0; i < n; i++) sum += scores[i];
    printf("%d명 평균 %.1f\\n", n, (double)sum / n);
    return 0;
}`}},{title:"검색 패턴: 찾기",bullets:["순회하며 목표 값과 비교해요","찾으면 인덱스를 기록하고 멈춰요","못 찾으면 -1을 반환하는 관례가 있어요","선형 검색이라고 부르는 기본 패턴이에요"],code:{title:"search.c",code:`#include <stdio.h>

int main(void) {
    int a[] = {5, 12, 7, 20, 3};
    int target = 20, found = -1;
    for (int i = 0; i < 5; i++)
        if (a[i] == target) { found = i; break; }
    printf("%d의 위치: %d\\n", target, found);
    return 0;
}`}},{title:"정렬 맛보기: 버블 정렬",bullets:["이웃끼리 비교해 큰 값을 뒤로 밀어요","한 바퀴 돌면 가장 큰 값이 끝에 자리해요","이 과정을 반복하면 오름차순 정렬 완성","교환에는 임시 변수가 필요해요"],code:{title:"bubble.c",code:`#include <stdio.h>

int main(void) {
    int a[] = {5, 2, 8, 1, 9};
    int n = 5;
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) {
                int tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
            }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`}},{title:"문자열 복사: strcpy",bullets:["문자열은 = 로 복사할 수 없어요","strcpy(목적지, 원본) 으로 복사해요","목적지 버퍼가 충분히 커야 해요","strncpy는 최대 길이를 제한해 더 안전해요"],code:{title:"strcpy.c",code:`#include <stdio.h>
#include <string.h>

int main(void) {
    char dest[20];
    strcpy(dest, "씨씨");
    printf("복사 결과: %s (길이 %zu)\\n", dest, strlen(dest));
    return 0;
}`}},{title:"문자열 연결: strcat",bullets:["strcat은 기존 문자열 뒤에 이어 붙여요","목적지에는 합친 길이를 담을 공간이 필요해요","sprintf로 형식 맞춰 조립하는 방법도 있어요","버퍼 크기를 항상 먼저 계산하세요"],code:{title:"strcat.c",code:`#include <stdio.h>
#include <string.h>

int main(void) {
    char msg[50] = "안녕, ";
    strcat(msg, "씨씨");
    strcat(msg, "!");
    printf("%s\\n", msg);
    return 0;
}`}},{title:"문자 분류: ctype.h",bullets:["isdigit, isalpha, isspace로 종류를 판별해요","toupper, tolower로 대소문자를 바꿔요","직접 범위 비교하는 것보다 안전해요","문자열을 한 글자씩 검사할 때 써요"],code:{title:"ctype.c",code:`#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[] = "C언어 2026!";
    int digits = 0;
    for (int i = 0; s[i] != '\\0'; i++)
        if (isdigit((unsigned char)s[i])) digits++;
    printf("숫자 문자: %d개\\n", digits);
    return 0;
}`}},{title:"문자열을 숫자로: atoi",bullets:['atoi("123")은 정수 123을 돌려줘요',"atof는 실수로 바꿔 줘요","숫자가 아닌 글자에서 변환이 멈춰요","엄격한 검사가 필요하면 strtol을 써요"],code:{title:"atoi.c",code:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int year = atoi("2026");
    double pi = atof("3.14");
    printf("%d년, 원주율 %.2f\\n", year, pi);
    return 0;
}`}},{title:"2차원 배열 행 합 구하기",bullets:["행마다 안쪽 반복문으로 합을 구해요","표 데이터의 행·열 합계 패턴이에요","초기화는 중괄호를 행 단위로 묶어요","인덱스 순서는 [행][열]이에요"],code:{title:"matrix_sum.c",code:`#include <stdio.h>

int main(void) {
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    for (int i = 0; i < 2; i++) {
        int sum = 0;
        for (int j = 0; j < 3; j++) sum += m[i][j];
        printf("%d행 합: %d\\n", i, sum);
    }
    return 0;
}`}}],lecture:[{heading:"배열 이름은 첫 칸의 주소",body:["배열 이름은 대부분의 상황에서 첫 번째 원소의 주소로 취급돼요. 그래서 문자열을 함수에 넘길 때 배열 이름만 적으면 되고, scanf에서 문자열에 &를 붙이지 않는 이유도 여기에 있어요. 포인터 챕터에서 이 연결을 본격적으로 파헤쳐요.","다만 배열 자체를 통째로 대입하거나 비교하는 것은 안 돼요. a = b; 같은 코드는 컴파일 오류가 나고, 문자열 비교에 ==를 쓰면 주소끼리 비교하는 꼴이 돼요. 복사는 원소별로, 문자열은 strcpy와 strcmp로 하는 것이 규칙이에요."],diagram:"array"},{heading:"정렬 알고리즘 맛보기",body:["버블 정렬은 이웃 비교와 교환만으로 정렬하는 가장 단순한 알고리즘이에요. 원소가 n개면 비교 횟수가 대략 n²/2 수준으로 늘어나, 데이터가 커지면 느려져요. 그래서 실무에서는 퀵 정렬 같은 빠른 알고리즘을 쓰고, C 표준 라이브러리는 qsort 함수를 제공해요.","정렬을 배우는 진짜 이유는 '문제를 단계로 쪼개는 사고'예요. 가장 큰 값을 끝으로 보내는 한 바퀴, 그 바퀴를 반복하는 구조처럼, 큰 문제를 반복 가능한 작은 단계로 나누는 감각이 프로그래밍 전반에 쓰여요."],code:{title:"내림차순 정렬",code:`#include <stdio.h>

int main(void) {
    int a[] = {3, 9, 1, 7};
    int n = 4;
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] < a[j + 1]) {
                int tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
            }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`}},{heading:"문자열 처리 파이프라인",body:["문자열 작업은 보통 '입력받기 → 다듬기 → 검사·변환 → 출력'의 흐름을 타요. fgets로 읽고, 개행을 지우고, ctype 함수로 분류하고, 필요하면 atoi로 숫자로 바꾸는 식이죠. 각 단계가 string.h, ctype.h, stdlib.h의 도구와 대응해요.",'한글 문자열은 UTF-8에서 한 글자가 3바이트라 strlen이 글자 수가 아니라 바이트 수를 돌려줘요. "씨씨"의 strlen이 6인 이유예요. 바이트 단위 처리가 필요한지, 글자 단위가 필요한지 구분하는 것이 문자열 처리의 첫 질문이에요.'],diagram:"string"}],pitfalls:[{title:"배열끼리 대입 시도",desc:"a = b; 처럼 배열을 통째로 대입하면 컴파일 오류가 나요.",fix:"원소별 복사나 strcpy를 사용하세요"},{title:"strcpy 버퍼 넘침",desc:"목적지보다 긴 문자열을 복사하면 메모리가 망가져요.",fix:"버퍼를 넉넉히 잡거나 strncpy를 쓰세요"},{title:"함수 안에서 sizeof 배열",desc:"함수 매개변수로 받은 배열은 포인터라 sizeof 계산이 어긋나요.",fix:"원소 개수를 매개변수로 함께 넘기세요"}],extraCici:["배열 초기화에서 {0} 하나면 전부 0이 되는 규칙, 은근히 자주 써먹어. 누적용 배열을 만들 때 특히 편하지.","버블 정렬 이름의 유래는 큰 값이 거품처럼 위로 떠오르는 모습 때문이야. 느리지만 원리가 투명해서 정렬 입문으로 딱 좋아.","strcpy는 편리하지만 버퍼 크기를 확인하지 않는 위험한 함수로 유명해. 목적지 크기를 항상 의식하는 습관이 보안의 시작이야.","ctype 함수에 문자를 넘길 때 (unsigned char)로 변환하는 건 음수 char 값에서 생기는 문제를 피하려는 관례야. 지금은 패턴으로 외워 두면 돼.","한글 strlen이 바이트 수라는 사실은 나중에 파일·네트워크 처리에서 중요해져. 글자 수와 바이트 수를 구분하는 감각을 지금 잡아 두자."],extraSummary:["배열 초기화는 {0}, 부분 초기화, 크기 생략이 가능하다","원소 개수는 sizeof(배열)/sizeof(원소)로 구한다","버블 정렬은 이웃 비교·교환의 반복이다","문자열 복사는 strcpy, 연결은 strcat, 버퍼 크기 주의","ctype.h로 분류하고 atoi로 숫자로 바꾼다"],exercises:[{id:"ex2-maxval",level:"기초",title:"배열 최댓값 찾기",task:`배열 {12, 45, 7, 89, 34}의 최댓값을 출력하세요.

최댓값: 89`,starter:`#include <stdio.h>

int main(void) {
    int a[] = {12, 45, 7, 89, 34};
    // 첫 원소를 기준으로 삼고 더 큰 값을 만나면 교체하세요

    return 0;
}`,stdin:"",expected:"최댓값: 89",hint:"int max = a[0]; 으로 시작해 순회하며 if (a[i] > max) max = a[i]; 해요.",solution:`#include <stdio.h>

int main(void) {
    int a[] = {12, 45, 7, 89, 34};
    int max = a[0];
    for (int i = 1; i < 5; i++)
        if (a[i] > max) max = a[i];
    printf("최댓값: %d\\n", max);
    return 0;
}`},{id:"ex2-evencount",level:"기본",title:"짝수 개수 세기",task:`배열 {3, 8, 15, 22, 7, 10}에서 짝수의 개수를 출력하세요.

짝수: 3개`,starter:`#include <stdio.h>

int main(void) {
    int a[] = {3, 8, 15, 22, 7, 10};
    // 개수 세기 패턴을 사용하세요

    return 0;
}`,stdin:"",expected:"짝수: 3개",hint:"a[i] % 2 == 0일 때 count++ 해요.",solution:`#include <stdio.h>

int main(void) {
    int a[] = {3, 8, 15, 22, 7, 10};
    int count = 0;
    for (int i = 0; i < 6; i++)
        if (a[i] % 2 == 0) count++;
    printf("짝수: %d개\\n", count);
    return 0;
}`},{id:"ex2-strcopy",level:"기본",title:"문자열 복사하고 연결하기",task:`char greeting[30]에 "안녕"을 복사한 뒤 ", 씨씨!"를 연결해 출력하세요.

안녕, 씨씨!`,starter:`#include <stdio.h>
#include <string.h>

int main(void) {
    char greeting[30];
    // strcpy와 strcat을 사용하세요

    return 0;
}`,stdin:"",expected:"안녕, 씨씨!",hint:'strcpy(greeting, "안녕"); 후 strcat(greeting, ", 씨씨!"); 해요.',solution:`#include <stdio.h>
#include <string.h>

int main(void) {
    char greeting[30];
    strcpy(greeting, "안녕");
    strcat(greeting, ", 씨씨!");
    printf("%s\\n", greeting);
    return 0;
}`},{id:"ex2-bubble",level:"응용",title:"버블 정렬로 오름차순",task:`배열 {9, 3, 7, 1, 8}을 버블 정렬로 오름차순 정렬해 공백으로 구분해 출력하세요.

1 3 7 8 9`,starter:`#include <stdio.h>

int main(void) {
    int a[] = {9, 3, 7, 1, 8};
    int n = 5;
    // 이웃 비교와 교환을 반복하세요

    return 0;
}`,stdin:"",expected:"1 3 7 8 9",hint:"바깥 반복 i, 안쪽 반복 j에서 a[j] > a[j+1]이면 임시 변수로 교환해요.",solution:`#include <stdio.h>

int main(void) {
    int a[] = {9, 3, 7, 1, 8};
    int n = 5;
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) {
                int tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
            }
    for (int i = 0; i < n; i++) {
        printf("%d", a[i]);
        if (i < n - 1) printf(" ");
    }
    printf("\\n");
    return 0;
}`},{id:"ex2-palindrome",level:"도전",title:"회문 판정",task:`문자열 "level"이 앞에서 읽으나 뒤에서 읽으나 같은 회문인지 판정해 출력하세요.

level은 회문`,starter:`#include <stdio.h>
#include <string.h>

int main(void) {
    char s[] = "level";
    // 양쪽 끝에서 가운데로 좁혀 오며 비교하세요

    return 0;
}`,stdin:"",expected:"level은 회문",hint:"i는 0부터, j는 strlen(s)-1부터 시작해 s[i]와 s[j]를 비교하며 좁혀 와요.",solution:`#include <stdio.h>
#include <string.h>

int main(void) {
    char s[] = "level";
    int n = strlen(s);
    int ok = 1;
    for (int i = 0; i < n / 2; i++)
        if (s[i] != s[n - 1 - i]) ok = 0;
    printf("%s은 %s\\n", s, ok ? "회문" : "회문 아님");
    return 0;
}`}]},ch08:{extraGoals:["반환값을 변수와 식에 활용할 수 있다","배열을 함수에 넘기고 크기를 함께 전달할 수 있다","static 지역 변수의 수명을 설명할 수 있다","math.h 라이브러리 함수를 사용할 수 있다"],extraSlides:[{title:"반환값 활용하기",bullets:["함수 호출 자체가 하나의 값이에요","변수에 저장하거나 식에 바로 넣을 수 있어요","함수 결과를 다른 함수의 인자로 넘길 수 있어요","반환값을 무시하면 경고가 뜰 수도 있어요"],code:{title:"return_use.c",code:`#include <stdio.h>

int square(int x) { return x * x; }

int main(void) {
    int a = square(3);
    printf("%d, %d\\n", a, square(3) + square(4));
    return 0;
}`}},{title:"void 함수: 반환 없는 함수",bullets:["출력·그리기처럼 동작만 하는 함수예요","return; 으로 중간에 빠져나올 수 있어요","void 함수 결과를 변수에 넣으면 오류예요","매개변수가 없으면 (void)로 적어요"],code:{title:"void_fn.c",code:`#include <stdio.h>

void print_line(int n) {
    for (int i = 0; i < n; i++) printf("-");
    printf("\\n");
}

int main(void) {
    print_line(10);
    printf("씨씨\\n");
    print_line(10);
    return 0;
}`}},{title:"매개변수 여러 개",bullets:["쉼표로 구분해 여러 값을 받을 수 있어요","각 매개변수는 독립된 지역 변수예요","호출할 때 순서와 자료형을 맞춰야 해요","너무 많으면 구조체로 묶는 것을 고려해요"],code:{title:"multi_param.c",code:`#include <stdio.h>

double average3(int a, int b, int c) {
    return (a + b + c) / 3.0;
}

int main(void) {
    printf("평균: %.1f\\n", average3(80, 90, 100));
    return 0;
}`}},{title:"함수에 배열 넘기기",bullets:["배열 이름은 첫 칸 주소로 전달돼요","그래서 함수 안에서 원본을 바꿀 수 있어요","원소 개수는 따로 넘겨야 해요","포인터 챕터에서 원리를 파헤쳐요"],code:{title:"array_param.c",code:`#include <stdio.h>

int sum_array(int a[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) sum += a[i];
    return sum;
}

int main(void) {
    int scores[] = {90, 80, 70};
    printf("합: %d\\n", sum_array(scores, 3));
    return 0;
}`}},{title:"전역 변수 주의보",bullets:["함수 밖 변수는 어디서든 접근할 수 있어요","편하지만 누가 바꿨는지 추적하기 어려워요","초기화하지 않으면 자동으로 0이 돼요","꼭 필요할 때만, 이름을 분명히 지어 쓰세요"],code:{title:"global.c",code:`#include <stdio.h>

int call_count = 0;

void greet(void) {
    call_count++;
    printf("인사 %d번째\\n", call_count);
}

int main(void) {
    greet();
    greet();
    return 0;
}`}},{title:"static 지역 변수",bullets:["함수가 끝나도 값이 사라지지 않아요","다음 호출 때 이전 값을 기억해요","초기화는 프로그램 시작 때 한 번만 돼요","호출 횟수 세기 같은 패턴에 써요"],code:{title:"static_var.c",code:`#include <stdio.h>

int next_id(void) {
    static int id = 0;
    id++;
    return id;
}

int main(void) {
    printf("%d %d %d\\n", next_id(), next_id(), next_id());
    return 0;
}`}},{title:"재귀 심화: 피보나치",bullets:["fib(n) = fib(n-1) + fib(n-2) 로 정의돼요","종료 조건은 n이 0 또는 1일 때예요","같은 계산을 반복해 느려지는 단점이 있어요","반복문 버전과 비교해 보세요"],code:{title:"fib.c",code:`#include <stdio.h>

int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

int main(void) {
    for (int i = 0; i < 8; i++) printf("%d ", fib(i));
    printf("\\n");
    return 0;
}`}},{title:"라이브러리 함수: math.h",bullets:["sqrt 제곱근, pow 거듭제곱, fabs 절댓값","sin, cos 같은 삼각함수도 들어 있어요","각도는 라디안 단위를 써요","직접 만들지 말고 검증된 도구를 쓰세요"],code:{title:"math_fn.c",code:`#include <stdio.h>
#include <math.h>

int main(void) {
    printf("sqrt(16) = %.1f\\n", sqrt(16));
    printf("pow(2, 10) = %.0f\\n", pow(2, 10));
    printf("fabs(-3.5) = %.1f\\n", fabs(-3.5));
    return 0;
}`}},{title:"좋은 함수 설계 원칙",bullets:["한 함수는 한 가지 일만 해요","이름만 보고 역할을 알 수 있게 지어요","입력은 매개변수, 결과는 반환값으로 주고받아요","길어지면 작은 함수로 쪼개세요"],diagram:"function"}],lecture:[{heading:"호출 스택과 재귀의 비용",body:["함수를 호출하면 매개변수와 지역 변수를 담는 스택 프레임이 쌓이고, 반환하면 사라져요. 재귀는 이 프레임이 깊이만큼 쌓이는 구조라, 종료 조건이 없거나 너무 깊으면 스택 오버플로로 프로그램이 죽어요. 재귀 깊이는 입력 크기에 비례하므로 큰 입력에서는 반복문이 안전할 때가 많아요.","피보나치 재귀처럼 같은 부분 문제를 반복 계산하면 호출 횟수가 폭발해요. 이런 경우 반복문으로 바꾸거나, 이미 계산한 값을 저장하는 메모이제이션을 쓰면 극적으로 빨라져요. 재귀는 구조가 우아하지만 비용을 함께 봐야 하는 도구예요."],diagram:"function"},{heading:"변수의 수명: 지역·전역·static",body:["지역 변수는 함수가 실행되는 동안만 살고, 전역 변수는 프로그램 전체 기간 동안 살아요. static 지역 변수는 그 중간으로, 접근 범위는 함수 안으로 제한되지만 수명은 프로그램 끝까지예요. '어디서 보이는가(범위)'와 '언제까지 사는가(수명)'를 구분하면 변수 설계가 명확해져요.","전역 변수는 편리하지만 함수 사이의 숨은 연결을 만들어 디버깅을 어렵게 해요. 값을 주고받을 때는 매개변수와 반환값을 우선하고, 전역은 정말 공유해야 하는 상태에만 쓰는 것이 원칙이에요."],code:{title:"수명 비교",code:`#include <stdio.h>

void counter(void) {
    int local = 0;
    static int kept = 0;
    local++;
    kept++;
    printf("지역 %d, static %d\\n", local, kept);
}

int main(void) {
    counter();
    counter();
    counter();
    return 0;
}`}},{heading:"좋은 함수로 나누는 법",body:["함수를 나누는 기준은 '한 문장으로 설명되는 일'이에요. 입력받기, 계산하기, 출력하기를 분리하면 각 부분을 따로 테스트할 수 있고, 계산 함수는 다른 프로그램에서도 재사용할 수 있어요. main은 전체 흐름을 조율하는 지휘자 역할만 남기는 것이 이상적이에요.","함수 이름은 동사로 시작해 역할을 드러내게 짓고, 매개변수는 적을수록 좋아요. 반환값으로 성공·실패를 알리는 패턴, 포인터로 여러 결과를 돌려주는 패턴은 다음 챕터에서 이어져요."],code:{title:"역할 분리 예시",code:`#include <stdio.h>

int read_score(void) {
    int score;
    scanf("%d", &score);
    return score;
}

const char *grade_of(int score) {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    return "F";
}

int main(void) {
    int score = read_score();
    printf("%d점은 %s학점\\n", score, grade_of(score));
    return 0;
}`,stdin:"85"}}],pitfalls:[{title:"반환형과 return 불일치",desc:"int 함수에서 실수를 반환하면 소수점이 잘려 나가요.",fix:"반환형과 return 값의 자료형을 맞추세요"},{title:"재귀 깊이 폭발",desc:"종료 조건이 없거나 깊이가 너무 크면 스택 오버플로로 죽어요.",fix:"종료 조건을 먼저 쓰고 깊이를 가늠하세요"},{title:"전역 변수 남용",desc:"어디서 값이 바뀌는지 몰라 버그 추적이 어려워져요.",fix:"매개변수와 반환값으로 주고받으세요"}],extraCici:["함수 호출이 값이라는 감각이 잡히면 square(3) + square(4) 같은 식이 자연스러워져. 수학의 함수와 같은 개념이야.","배열을 함수에 넘기면 원본이 바뀔 수 있다는 점, 값 복사 전달과 대조해서 기억해 둬. 포인터 챕터에서 '왜 그런지'가 풀릴 거야.","static 변수는 '기억하는 지역 변수'야. 호출 횟수나 일련번호처럼 상태를 유지해야 할 때 전역 변수보다 안전하게 쓸 수 있어.","재귀 피보나치가 느린 이유는 같은 계산의 반복이야. fib(30)만 돼도 호출이 백만 번을 넘어. 우아함과 효율은 별개라는 좋은 교훈이지.","math.h처럼 검증된 라이브러리를 쓰는 건 게으름이 아니라 실력이야. 직접 구현은 공부용으로, 실전에서는 도구를 쓰자."],extraSummary:["함수 호출은 값이라 식에 바로 쓸 수 있다","void 함수는 동작만 하고 값을 반환하지 않는다","배열은 주소로 전달되어 원본 수정이 가능하다","static 지역 변수는 호출 사이 값을 기억한다","재귀는 종료 조건과 깊이 비용을 함께 봐야 한다"],exercises:[{id:"ex2-squarefn",level:"기초",title:"제곱 함수 만들기",task:`정수를 받아 제곱을 반환하는 square 함수를 만들고, 9의 제곱을 출력하세요.

9의 제곱: 81`,starter:`#include <stdio.h>

// square 함수를 정의하세요

int main(void) {
    printf("9의 제곱: %d\\n", square(9));
    return 0;
}`,stdin:"",expected:"9의 제곱: 81",hint:"int square(int x) { return x * x; } 로 정의해요.",solution:`#include <stdio.h>

int square(int x) {
    return x * x;
}

int main(void) {
    printf("9의 제곱: %d\\n", square(9));
    return 0;
}`},{id:"ex2-avgfn",level:"기본",title:"배열 평균 함수",task:`배열과 개수를 받아 평균을 반환하는 average 함수를 만들고, {80, 90, 100, 70}의 평균을 소수점 첫째 자리까지 출력하세요.

평균: 85.0`,starter:`#include <stdio.h>

// double average(int a[], int n) 함수를 정의하세요

int main(void) {
    int scores[] = {80, 90, 100, 70};
    printf("평균: %.1f\\n", average(scores, 4));
    return 0;
}`,stdin:"",expected:"평균: 85.0",hint:"합을 구한 뒤 (double)sum / n 으로 나눠 반환해요.",solution:`#include <stdio.h>

double average(int a[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) sum += a[i];
    return (double)sum / n;
}

int main(void) {
    int scores[] = {80, 90, 100, 70};
    printf("평균: %.1f\\n", average(scores, 4));
    return 0;
}`},{id:"ex2-isprimefn",level:"기본",title:"소수 판정 함수",task:`소수이면 1, 아니면 0을 반환하는 is_prime 함수를 만들고 17과 18을 판정해 출력하세요.

17: 소수
18: 소수 아님`,starter:`#include <stdio.h>

// is_prime 함수를 정의하세요

int main(void) {
    printf("17: %s\\n", is_prime(17) ? "소수" : "소수 아님");
    printf("18: %s\\n", is_prime(18) ? "소수" : "소수 아님");
    return 0;
}`,stdin:"",expected:`17: 소수
18: 소수 아님`,hint:"2부터 n-1까지 나누어떨어지는 수가 있으면 0, 끝까지 없으면 1을 반환해요. guard clause로 일찍 반환하면 깔끔해요.",solution:`#include <stdio.h>

int is_prime(int n) {
    if (n < 2) return 0;
    for (int i = 2; i < n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int main(void) {
    printf("17: %s\\n", is_prime(17) ? "소수" : "소수 아님");
    printf("18: %s\\n", is_prime(18) ? "소수" : "소수 아님");
    return 0;
}`},{id:"ex2-factrec",level:"응용",title:"재귀 팩토리얼",task:`재귀로 팩토리얼을 구하는 factorial 함수를 만들고 6!을 출력하세요.

6! = 720`,starter:`#include <stdio.h>

// 종료 조건: n <= 1이면 1 반환

int main(void) {
    printf("6! = %d\\n", factorial(6));
    return 0;
}`,stdin:"",expected:"6! = 720",hint:"return n * factorial(n - 1); 이 핵심이에요.",solution:`#include <stdio.h>

int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main(void) {
    printf("6! = %d\\n", factorial(6));
    return 0;
}`},{id:"ex2-gcd",level:"도전",title:"최대공약수 함수",task:`유클리드 호제법으로 최대공약수를 구하는 gcd 함수를 만들고, 48과 36의 최대공약수를 출력하세요. gcd(a, b)는 b가 0이면 a, 아니면 gcd(b, a % b) 입니다.

gcd(48, 36) = 12`,starter:`#include <stdio.h>

// 재귀로 gcd를 정의하세요

int main(void) {
    printf("gcd(48, 36) = %d\\n", gcd(48, 36));
    return 0;
}`,stdin:"",expected:"gcd(48, 36) = 12",hint:"if (b == 0) return a; return gcd(b, a % b); 두 줄이면 돼요.",solution:`#include <stdio.h>

int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}

int main(void) {
    printf("gcd(48, 36) = %d\\n", gcd(48, 36));
    return 0;
}`}]}};var sm={ch09:{extraGoals:["포인터 선언을 소리 내어 읽고 해석할 수 있다","const 포인터의 두 형태를 구분할 수 있다","포인터로 문자열을 순회할 수 있다","댕글링 포인터가 왜 위험한지 설명할 수 있다"],extraSlides:[{title:"포인터 선언 읽는 법",bullets:["int *p; 는 'p는 int를 가리키는 포인터'","*는 선언에서는 '포인터'라는 표시예요","int* p와 int *p는 같은 뜻이에요","int *p, q; 에서 q는 그냥 int예요. 주의!"],code:{title:"declare_ptr.c",code:`#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;
    printf("x = %d, *p = %d\\n", x, *p);
    return 0;
}`}},{title:"주소 출력하기: %p",bullets:["%p 서식으로 주소를 16진수로 찍어요","주소는 실행할 때마다 달라질 수 있어요","(void *)로 변환해 넘기는 것이 표준이에요","이웃 변수 주소 차이는 자료형 크기와 같아요"],code:{title:"print_addr.c",code:`#include <stdio.h>

int main(void) {
    int a = 1, b = 2;
    printf("a 주소: %p\\n", (void *)&a);
    printf("b 주소: %p\\n", (void *)&b);
    return 0;
}`}},{title:"const 포인터 두 형태",bullets:["const int *p : 가리키는 값을 못 바꿔요","int *const p : 포인터 자체를 못 바꿔요","읽기 전용 매개변수에 const를 붙여요","실수를 컴파일 단계에서 잡아 줘요"],code:{title:"const_ptr.c",code:`#include <stdio.h>

void print_value(const int *p) {
    printf("값: %d\\n", *p);
}

int main(void) {
    int x = 7;
    print_value(&x);
    return 0;
}`}},{title:"포인터와 문자열",bullets:['char *s = "씨씨"; 는 문자열 주소를 가리켜요',"포인터를 이동하며 한 글자씩 읽을 수 있어요","문자열 리터럴은 수정하면 안 돼요","수정하려면 char 배열에 복사해 두세요"],code:{title:"ptr_string.c",code:`#include <stdio.h>

int main(void) {
    const char *s = "Cici";
    while (*s != '\\0') {
        printf("%c ", *s);
        s++;
    }
    printf("\\n");
    return 0;
}`}},{title:"포인터로 배열 순회",bullets:["p++ 하면 다음 칸으로 이동해요","이동 단위는 자료형 크기만큼이에요","끝 주소와 비교해 종료를 판단해요","인덱스 방식과 결과는 같아요"],code:{title:"ptr_walk.c",code:`#include <stdio.h>

int main(void) {
    int a[] = {10, 20, 30, 40};
    int *p = a;
    int *end = a + 4;
    while (p < end) {
        printf("%d ", *p);
        p++;
    }
    printf("\\n");
    return 0;
}`}},{title:"여러 결과를 돌려주는 함수",bullets:["반환값은 하나뿐이지만 포인터로는 여럿 가능해요","결과를 담을 변수의 주소를 넘겨요","함수가 역참조해 값을 채워 넣어요","scanf가 바로 이 패턴이에요"],code:{title:"multi_out.c",code:`#include <stdio.h>

void min_max(int a, int b, int *min, int *max) {
    *min = a < b ? a : b;
    *max = a > b ? a : b;
}

int main(void) {
    int lo, hi;
    min_max(17, 42, &lo, &hi);
    printf("작은 값 %d, 큰 값 %d\\n", lo, hi);
    return 0;
}`}},{title:"포인터 뺄셈과 거리",bullets:["같은 배열의 포인터끼리 빼면 칸 수 차이가 나와요","문자열 길이 계산에 활용돼요","다른 배열끼리의 뺄셈은 의미가 없어요","결과 타입은 ptrdiff_t예요"],code:{title:"ptr_diff.c",code:`#include <stdio.h>

int main(void) {
    int a[] = {5, 10, 15, 20, 25};
    int *p = &a[1];
    int *q = &a[4];
    printf("거리: %td칸\\n", q - p);
    return 0;
}`}},{title:"이중 포인터 활용",bullets:["포인터의 주소를 담는 포인터예요","함수가 포인터 자체를 바꿔야 할 때 써요","문자열 배열 argv가 대표 예예요","**p로 두 번 역참조해 값에 닿아요"],code:{title:"double_ptr.c",code:`#include <stdio.h>

int main(void) {
    int x = 99;
    int *p = &x;
    int **pp = &p;
    printf("x=%d, *p=%d, **pp=%d\\n", x, *p, **pp);
    return 0;
}`}},{title:"댕글링 포인터의 위험",bullets:["사라진 변수를 가리키는 포인터예요","역참조하면 정의되지 않은 동작이 돼요","함수 지역 변수의 주소를 반환하면 생겨요","free한 메모리도 같은 위험이 있어요"],diagram:"pointer"}],lecture:[{heading:"포인터에 자료형이 필요한 이유",body:["주소는 숫자일 뿐인데 왜 int *, double *처럼 자료형을 구분할까요? 역참조할 때 몇 바이트를 어떤 방식으로 읽을지 알아야 하고, p++로 이동할 때 한 칸의 크기를 알아야 하기 때문이에요. int 포인터는 4바이트씩, double 포인터는 8바이트씩 움직여요.","그래서 서로 다른 자료형 포인터끼리 대입하면 경고가 떠요. 주소 숫자만 보면 같아도 해석 방식이 다르거든요. void *는 자료형이 정해지지 않은 범용 포인터로, malloc의 반환값처럼 어떤 자료형으로든 바꿔 쓸 수 있는 자리에 등장해요."],diagram:"pointer"},{heading:"문자열 리터럴과 char 배열의 차이",body:[`char *s = "hello"; 에서 s는 읽기 전용 영역에 놓인 문자열 리터럴을 가리켜요. s[0] = 'H'처럼 수정하려 하면 프로그램이 죽을 수 있어요. 반면 char s[] = "hello"; 는 배열에 글자를 복사해 둔 것이라 자유롭게 수정할 수 있어요.`,"이 차이 때문에 수정하지 않을 문자열 포인터에는 const char *를 쓰는 것이 현대 C의 관례예요. 컴파일러가 수정을 막아 주어 실수를 일찍 잡을 수 있거든요. 문자열을 다루는 함수 매개변수에도 const를 붙이는 습관을 들이세요."],code:{title:"수정 가능한 문자열",code:`#include <stdio.h>

int main(void) {
    char s[] = "hello";
    s[0] = 'H';
    printf("%s\\n", s);
    const char *t = "world";
    printf("%s\\n", t);
    return 0;
}`}},{heading:"포인터 안전 체크리스트",body:["포인터를 쓰기 전에는 네 가지를 확인하세요. 초기화했는가, NULL이 아닌가, 가리키는 대상이 아직 살아 있는가, 배열 범위 안인가. 이 네 가지가 포인터 버그의 대부분을 막아 줘요. 특히 함수 매개변수로 받은 포인터는 NULL 검사를 먼저 하는 것이 관례예요.","포인터 버그는 오류가 난 자리와 원인이 멀리 떨어져 있어 찾기 어려워요. 그래서 포인터를 다루는 코드는 짧게 유지하고, 주소와 값을 printf로 찍어 확인하는 습관이 중요해요. 다음 챕터의 동적 메모리에서 이 체크리스트가 다시 등장해요."],code:{title:"NULL 검사 패턴",code:`#include <stdio.h>

void print_if_valid(const int *p) {
    if (p == NULL) {
        printf("값이 없어요\\n");
        return;
    }
    printf("값: %d\\n", *p);
}

int main(void) {
    int x = 5;
    print_if_valid(&x);
    print_if_valid(NULL);
    return 0;
}`}}],pitfalls:[{title:"문자열 리터럴 수정",desc:`char *s = "hi"; s[0] = 'H'; 는 정의되지 않은 동작이에요.`,fix:"수정하려면 char 배열에 복사해 두세요"},{title:"자료형 다른 포인터 대입",desc:"int *에 double 변수의 주소를 넣으면 해석이 어긋나요.",fix:"포인터 자료형과 대상 자료형을 맞추세요"},{title:"범위 밖 포인터 이동",desc:"배열 끝을 넘어 이동·역참조하면 남의 메모리를 건드려요.",fix:"끝 주소와 비교하며 순회하세요"}],extraCici:["포인터 선언에서 int *p, q; 의 q가 포인터가 아니라는 함정, 꼭 기억해. 별표는 변수마다 붙여야 해. 그래서 한 줄에 포인터 하나씩 선언하는 습관이 안전해.","const int *p와 int *const p는 별표 위치로 구분해. const가 별표 왼쪽이면 값이 고정, 오른쪽이면 포인터가 고정. 처음엔 헷갈리지만 읽는 연습을 하면 금방 익숙해져.","문자열을 포인터로 순회하는 while (*s) 패턴은 C 프로그래머의 관용구야. 널 문자에서 멈추는 원리를 이해하면 strlen 같은 함수도 직접 만들 수 있어.","댕글링 포인터는 '이사 간 집 주소'와 같아. 주소는 있는데 그 집에 누가 사는지 보장할 수 없지. 대상의 수명을 항상 의식하는 게 포인터의 핵심이야.","이중 포인터가 어렵게 느껴지면 그림을 그려 봐. 상자에서 상자로 화살표가 이어지는 그림 한 장이 백 줄 설명보다 나아."],extraSummary:["포인터 선언의 *는 변수마다 붙인다","const 위치에 따라 값 고정과 포인터 고정이 갈린다","문자열 리터럴은 수정할 수 없고 const로 받는다","포인터 이동 단위는 자료형 크기다","초기화·NULL·수명·범위 네 가지를 검사한다"],exercises:[{id:"ex2-deref",level:"기초",title:"포인터로 값 바꾸기",task:`변수 x에 10을 저장하고, 포인터 p로 x를 가리킨 뒤 *p에 25를 대입해 x를 출력하세요.

x = 25`,starter:`#include <stdio.h>

int main(void) {
    int x = 10;
    // int *p = &x; 후 *p로 값을 바꾸세요

    return 0;
}`,stdin:"",expected:"x = 25",hint:"*p = 25; 라고 쓰면 p가 가리키는 x의 값이 바뀌어요.",solution:`#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;
    *p = 25;
    printf("x = %d\\n", x);
    return 0;
}`},{id:"ex2-ptrwalk",level:"기본",title:"포인터로 배열 합",task:`배열 {4, 8, 15, 16, 23, 42}를 포인터 이동으로 순회해 합을 출력하세요. 인덱스 []는 쓰지 마세요.

합: 108`,starter:`#include <stdio.h>

int main(void) {
    int a[] = {4, 8, 15, 16, 23, 42};
    // int *p = a; 부터 시작해 p++로 이동하세요

    return 0;
}`,stdin:"",expected:"합: 108",hint:"for (int *p = a; p < a + 6; p++) sum += *p; 패턴이에요.",solution:`#include <stdio.h>

int main(void) {
    int a[] = {4, 8, 15, 16, 23, 42};
    int sum = 0;
    for (int *p = a; p < a + 6; p++) sum += *p;
    printf("합: %d\\n", sum);
    return 0;
}`},{id:"ex2-strlenptr",level:"기본",title:"포인터로 문자열 길이",task:`포인터 순회로 문자열 "pointer"의 길이를 세어 출력하세요. strlen은 쓰지 마세요.

길이: 7`,starter:`#include <stdio.h>

int main(void) {
    const char *s = "pointer";
    // *s가 '\\0'이 아닐 때까지 세어 보세요

    return 0;
}`,stdin:"",expected:"길이: 7",hint:"const char *p = s; while (*p) { len++; p++; } 패턴이에요.",solution:`#include <stdio.h>

int main(void) {
    const char *s = "pointer";
    const char *p = s;
    int len = 0;
    while (*p != '\\0') {
        len++;
        p++;
    }
    printf("길이: %d\\n", len);
    return 0;
}`},{id:"ex2-minmax",level:"응용",title:"최솟값과 최댓값 동시에",task:`배열과 개수를 받아 최솟값과 최댓값을 포인터 매개변수로 돌려주는 min_max 함수를 만들고, {7, 2, 9, 4}의 결과를 출력하세요.

최솟값: 2, 최댓값: 9`,starter:`#include <stdio.h>

// void min_max(int a[], int n, int *min, int *max) 정의

int main(void) {
    int a[] = {7, 2, 9, 4};
    int lo, hi;
    min_max(a, 4, &lo, &hi);
    printf("최솟값: %d, 최댓값: %d\\n", lo, hi);
    return 0;
}`,stdin:"",expected:"최솟값: 2, 최댓값: 9",hint:"*min = a[0]; *max = a[0]; 으로 시작해 순회하며 갱신해요.",solution:`#include <stdio.h>

void min_max(int a[], int n, int *min, int *max) {
    *min = a[0];
    *max = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] < *min) *min = a[i];
        if (a[i] > *max) *max = a[i];
    }
}

int main(void) {
    int a[] = {7, 2, 9, 4};
    int lo, hi;
    min_max(a, 4, &lo, &hi);
    printf("최솟값: %d, 최댓값: %d\\n", lo, hi);
    return 0;
}`},{id:"ex2-reverseptr",level:"도전",title:"두 포인터로 배열 뒤집기",task:`배열 {1, 2, 3, 4, 5}를 양쪽 끝 포인터 두 개로 뒤집어 출력하세요.

5 4 3 2 1`,starter:`#include <stdio.h>

int main(void) {
    int a[] = {1, 2, 3, 4, 5};
    // int *left = a, *right = a + 4; 로 시작하세요

    return 0;
}`,stdin:"",expected:"5 4 3 2 1",hint:"left < right인 동안 *left와 *right를 교환하고 left++, right-- 해요.",solution:`#include <stdio.h>

int main(void) {
    int a[] = {1, 2, 3, 4, 5};
    int *left = a;
    int *right = a + 4;
    while (left < right) {
        int tmp = *left;
        *left = *right;
        *right = tmp;
        left++;
        right--;
    }
    for (int i = 0; i < 5; i++) {
        printf("%d", a[i]);
        if (i < 4) printf(" ");
    }
    printf("\\n");
    return 0;
}`}]},ch10:{extraGoals:["지정 초기화자로 멤버를 골라 초기화할 수 있다","구조체를 반환하는 함수를 만들 수 있다","enum으로 이름 있는 상수 집합을 만들 수 있다","자기참조 구조체가 연결 리스트로 이어짐을 안다"],extraSlides:[{title:"지정 초기화자",bullets:[".멤버 = 값 형태로 골라서 초기화해요","순서를 바꿔 써도 돼요","적지 않은 멤버는 0으로 채워져요","멤버가 많을 때 실수를 줄여 줘요"],code:{title:"designated.c",code:`#include <stdio.h>

struct Student {
    char name[20];
    int score;
    int age;
};

int main(void) {
    struct Student s = {.score = 95, .name = "씨씨", .age = 3};
    printf("%s %d점 %d살\\n", s.name, s.score, s.age);
    return 0;
}`}},{title:"구조체 배열 정렬 맛보기",bullets:["멤버 값을 기준으로 구조체끼리 교환해요","교환은 구조체 통째로 복사 대입해요","점수순 정렬 같은 실전 패턴이에요","비교 기준을 바꾸면 이름순도 가능해요"],code:{title:"sort_struct.c",code:`#include <stdio.h>
#include <string.h>

struct Student { char name[20]; int score; };

int main(void) {
    struct Student a[3] = {{"민수", 70}, {"씨씨", 95}, {"영희", 85}};
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2 - i; j++)
            if (a[j].score < a[j + 1].score) {
                struct Student tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
            }
    for (int i = 0; i < 3; i++)
        printf("%s %d\\n", a[i].name, a[i].score);
    return 0;
}`}},{title:"구조체를 반환하는 함수",bullets:["함수가 구조체 값을 통째로 돌려줄 수 있어요","여러 결과를 묶어 반환하는 방법이에요","복사가 일어나므로 큰 구조체는 포인터가 나아요","점의 중점 계산 같은 예가 대표적이에요"],code:{title:"return_struct.c",code:`#include <stdio.h>

struct Point { double x, y; };

struct Point midpoint(struct Point a, struct Point b) {
    struct Point m = {(a.x + b.x) / 2, (a.y + b.y) / 2};
    return m;
}

int main(void) {
    struct Point p = {0, 0}, q = {4, 6};
    struct Point m = midpoint(p, q);
    printf("중점: (%.1f, %.1f)\\n", m.x, m.y);
    return 0;
}`}},{title:"enum: 이름 있는 상수",bullets:["enum은 정수 상수에 이름을 붙인 집합이에요","요일, 상태, 방향 같은 값에 어울려요","기본값은 0부터 차례로 매겨져요","switch와 함께 쓰면 코드가 읽혀요"],code:{title:"enum.c",code:`#include <stdio.h>

enum Day { MON, TUE, WED, THU, FRI, SAT, SUN };

int main(void) {
    enum Day today = WED;
    printf("오늘은 %d번째 요일\\n", today + 1);
    if (today == SAT || today == SUN) printf("주말\\n");
    else printf("평일\\n");
    return 0;
}`}},{title:"공용체 union 맛보기",bullets:["멤버들이 같은 메모리를 나눠 써요","크기는 가장 큰 멤버 크기와 같아요","한 번에 한 멤버만 유효해요","메모리 절약과 비트 해석에 쓰여요"],code:{title:"union.c",code:`#include <stdio.h>

union Value {
    int i;
    double d;
};

int main(void) {
    union Value v;
    v.i = 42;
    printf("정수: %d, 크기: %zu\\n", v.i, sizeof(v));
    return 0;
}`}},{title:"구조체 패딩 심화",bullets:["멤버 정렬을 위해 빈 공간이 끼어들어요","멤버 순서에 따라 전체 크기가 달라져요","큰 멤버부터 배치하면 패딩이 줄어요","sizeof로 실제 크기를 확인하세요"],code:{title:"padding.c",code:`#include <stdio.h>

struct A { char c; int i; };
struct B { int i; char c; char d; };

int main(void) {
    printf("A: %zu, B: %zu\\n", sizeof(struct A), sizeof(struct B));
    return 0;
}`}},{title:"자기참조 구조체 예고",bullets:["구조체 안에 같은 구조체의 포인터를 담아요","노드끼리 줄줄이 연결하면 연결 리스트예요","크기가 변하는 데이터 구조의 출발점이에요","동적 메모리 챕터와 합쳐져 완성돼요"],code:{title:"node.c",code:`#include <stdio.h>

struct Node {
    int value;
    struct Node *next;
};

int main(void) {
    struct Node third = {3, NULL};
    struct Node second = {2, &third};
    struct Node first = {1, &second};
    for (struct Node *p = &first; p != NULL; p = p->next)
        printf("%d ", p->value);
    printf("\\n");
    return 0;
}`}},{title:"구조체와 함수: 포인터 전달",bullets:["큰 구조체는 주소로 넘겨 복사를 피하세요","읽기만 하면 const 포인터로 받아요","멤버 접근은 -> 연산자를 써요","수정 의도가 코드에 드러나요"],code:{title:"struct_ptr_param.c",code:`#include <stdio.h>

struct Student { char name[20]; int score; };

void print_student(const struct Student *s) {
    printf("%s: %d점\\n", s->name, s->score);
}

int main(void) {
    struct Student s = {"씨씨", 100};
    print_student(&s);
    return 0;
}`}},{title:"데이터 모델링 연습",bullets:["현실의 대상을 멤버로 쪼개는 것이 설계예요","책: 제목, 저자, 가격, 재고","주문: 상품, 수량, 날짜, 상태(enum)","멤버 선택이 프로그램 구조를 결정해요"],diagram:"struct"}],lecture:[{heading:"데이터 모델링 심화",body:["구조체 설계는 프로그램이 다룰 대상을 정확히 정의하는 일이에요. 어떤 속성이 필요한지, 각 속성의 자료형은 무엇인지, 어떤 값이 유효한지를 정하는 것이죠. 상태처럼 정해진 값만 갖는 속성은 enum으로, 날짜처럼 묶이는 속성은 중첩 구조체로 표현하면 코드가 스스로를 설명해요.","구조체 배열은 표 데이터를 다루는 기본 단위예요. 정렬, 검색, 집계가 모두 구조체 배열 위에서 일어나고, 파일 챕터에서는 이 구조체를 통째로 저장하고 불러오는 방법까지 이어져요. 작은 데이터베이스를 만드는 감각으로 접근해 보세요."],diagram:"struct"},{heading:"enum과 typedef로 이름 짓기",body:["enum은 매직 넘버를 이름으로 바꿔 줘요. status == 2보다 status == SHIPPED가 훨씬 읽기 쉽고, 잘못된 값을 넣는 실수도 줄어요. typedef와 함께 쓰면 enum Day 대신 Day라고 짧게 쓸 수 있어요.","typedef는 새 자료형을 만드는 것이 아니라 기존 자료형에 별명을 붙이는 것이에요. 구조체, enum, 함수 포인터처럼 길게 쓰이는 타입에 별명을 붙이면 코드가 간결해져요. 다만 별명이 너무 많으면 오히려 헷갈리니, 도메인 개념에만 붙이는 것이 좋아요."],code:{title:"typedef enum",code:`#include <stdio.h>

typedef enum { READY, RUNNING, DONE } Status;

int main(void) {
    Status s = RUNNING;
    switch (s) {
        case READY: printf("준비 중\\n"); break;
        case RUNNING: printf("실행 중\\n"); break;
        case DONE: printf("완료\\n"); break;
    }
    return 0;
}`}},{heading:"연결 리스트로 가는 길",body:["자기참조 구조체는 데이터 구조의 문을 열어요. 각 노드가 다음 노드의 주소를 들고 있으면, 배열과 달리 중간 삽입·삭제가 쉬운 연결 리스트가 돼요. 대신 인덱스로 바로 접근할 수 없어 처음부터 따라가야 해요. 자료구조마다 장단점이 있다는 첫 교훈이죠.","지금은 스택에 만든 노드를 연결해 봤지만, 실전에서는 동적 메모리로 노드를 만들어 붙여요. 다음다음 챕터의 malloc과 합쳐지면 크기가 자유롭게 변하는 자료구조를 완성할 수 있어요."],code:{title:"리스트 순회와 합",code:`#include <stdio.h>

struct Node {
    int value;
    struct Node *next;
};

int main(void) {
    struct Node c = {30, NULL};
    struct Node b = {20, &c};
    struct Node a = {10, &b};
    int sum = 0;
    for (struct Node *p = &a; p != NULL; p = p->next)
        sum += p->value;
    printf("합: %d\\n", sum);
    return 0;
}`}}],pitfalls:[{title:"구조체끼리 == 비교",desc:"구조체는 ==로 비교할 수 없어요. 멤버별로 비교해야 해요.",fix:"필요한 멤버를 하나씩 비교하세요"},{title:"얕은 복사 주의",desc:"포인터 멤버가 있는 구조체를 복사하면 같은 대상을 공유해요.",fix:"포인터 멤버는 복사 정책을 정해 두세요"},{title:"패딩 크기 착각",desc:"구조체 크기는 멤버 크기 합보다 클 수 있어요.",fix:"크기는 sizeof로 확인하세요"}],extraCici:["지정 초기화자는 멤버가 많은 구조체에서 진가를 발휘해. .score = 95처럼 이름이 붙어 있으면 순서 실수가 사라지거든.","enum은 숫자 대신 이름을 쓰는 습관의 시작이야. 요일, 상태, 방향처럼 정해진 값 집합이 보이면 enum을 떠올려 봐.","구조체 정렬에서 교환이 통째 복사 대입으로 되는 것, 봤지? 배열은 안 되지만 구조체는 돼. 이 차이가 구조체의 매력이야.","연결 리스트 예고편 어땠어? 포인터와 구조체가 만나면 자료구조라는 새로운 세계가 열려. 동적 메모리 챕터에서 완성해 보자.","패딩 때문에 구조체 크기가 예상과 다를 수 있어. 파일에 구조체를 그대로 저장할 때 이 점이 중요해지니, 파일 챕터에서 다시 짚어 줄게."],extraSummary:["지정 초기화자로 멤버를 골라 초기화한다","구조체는 반환·대입·교환이 통째로 가능하다","enum은 정해진 값 집합에 이름을 붙인다","패딩 때문에 구조체 크기는 합보다 클 수 있다","자기참조 구조체가 연결 리스트로 이어진다"],exercises:[{id:"ex2-pointdist",level:"기초",title:"점 구조체와 거리",task:`struct Point { double x, y; } 로 점 (0,0)과 (3,4)를 만들고 두 점 사이 거리를 소수점 첫째 자리까지 출력하세요. sqrt를 사용하세요.

거리: 5.0`,starter:`#include <stdio.h>
#include <math.h>

struct Point { double x, y; };

int main(void) {
    // 두 점을 만들고 sqrt((dx*dx)+(dy*dy))를 구하세요

    return 0;
}`,stdin:"",expected:"거리: 5.0",hint:"dx = 3, dy = 4이므로 sqrt(9 + 16) = 5예요.",solution:`#include <stdio.h>
#include <math.h>

struct Point { double x, y; };

int main(void) {
    struct Point a = {0, 0};
    struct Point b = {3, 4};
    double dx = b.x - a.x;
    double dy = b.y - a.y;
    printf("거리: %.1f\\n", sqrt(dx * dx + dy * dy));
    return 0;
}`},{id:"ex2-studentavg",level:"기본",title:"학생 배열 평균",task:`구조체 배열에 학생 3명(민수 80, 씨씨 100, 영희 90)의 점수를 담고 평균을 소수점 첫째 자리까지 출력하세요.

평균: 90.0`,starter:`#include <stdio.h>

struct Student { char name[20]; int score; };

int main(void) {
    // 구조체 배열을 만들고 점수 합을 구하세요

    return 0;
}`,stdin:"",expected:"평균: 90.0",hint:"순회하며 a[i].score를 누적한 뒤 3.0으로 나눠요.",solution:`#include <stdio.h>

struct Student { char name[20]; int score; };

int main(void) {
    struct Student a[3] = {{"민수", 80}, {"씨씨", 100}, {"영희", 90}};
    int sum = 0;
    for (int i = 0; i < 3; i++) sum += a[i].score;
    printf("평균: %.1f\\n", sum / 3.0);
    return 0;
}`},{id:"ex2-enumday",level:"기본",title:"enum으로 요일 판정",task:`enum Day { MON, TUE, WED, THU, FRI, SAT, SUN } 을 정의하고 today가 SAT일 때 "주말"을 출력하세요.

주말`,starter:`#include <stdio.h>

// enum Day를 정의하세요

int main(void) {
    // today 변수를 SAT로 두고 판정하세요

    return 0;
}`,stdin:"",expected:"주말",hint:"today == SAT || today == SUN이면 주말이에요.",solution:`#include <stdio.h>

enum Day { MON, TUE, WED, THU, FRI, SAT, SUN };

int main(void) {
    enum Day today = SAT;
    if (today == SAT || today == SUN) printf("주말\\n");
    else printf("평일\\n");
    return 0;
}`},{id:"ex2-midpoint",level:"응용",title:"중점 반환 함수",task:`두 점을 받아 중점을 구조체로 반환하는 midpoint 함수를 만들고, (2, 4)와 (6, 8)의 중점을 출력하세요.

중점: (4.0, 6.0)`,starter:`#include <stdio.h>

struct Point { double x, y; };

// midpoint 함수를 정의하세요

int main(void) {
    struct Point a = {2, 4}, b = {6, 8};
    struct Point m = midpoint(a, b);
    printf("중점: (%.1f, %.1f)\\n", m.x, m.y);
    return 0;
}`,stdin:"",expected:"중점: (4.0, 6.0)",hint:"struct Point m = {(a.x + b.x) / 2, (a.y + b.y) / 2}; return m; 이에요.",solution:`#include <stdio.h>

struct Point { double x, y; };

struct Point midpoint(struct Point a, struct Point b) {
    struct Point m = {(a.x + b.x) / 2, (a.y + b.y) / 2};
    return m;
}

int main(void) {
    struct Point a = {2, 4}, b = {6, 8};
    struct Point m = midpoint(a, b);
    printf("중점: (%.1f, %.1f)\\n", m.x, m.y);
    return 0;
}`},{id:"ex2-topstudent",level:"도전",title:"최고 점수 학생 찾기",task:`학생 4명(민수 78, 씨씨 100, 영희 92, 철수 85) 중 가장 높은 점수의 학생 이름과 점수를 출력하세요.

최고: 씨씨 100점`,starter:`#include <stdio.h>

struct Student { char name[20]; int score; };

int main(void) {
    // 가장 높은 점수의 인덱스를 기록하며 순회하세요

    return 0;
}`,stdin:"",expected:"최고: 씨씨 100점",hint:"int best = 0; 으로 시작해 a[i].score > a[best].score이면 best = i; 로 갱신해요.",solution:`#include <stdio.h>

struct Student { char name[20]; int score; };

int main(void) {
    struct Student a[4] = {
        {"민수", 78}, {"씨씨", 100}, {"영희", 92}, {"철수", 85}
    };
    int best = 0;
    for (int i = 1; i < 4; i++)
        if (a[i].score > a[best].score) best = i;
    printf("최고: %s %d점\\n", a[best].name, a[best].score);
    return 0;
}`}]}};var om={ch11:{extraGoals:["fprintf와 fscanf로 형식 맞춰 저장·복원할 수 있다","fgets로 파일의 줄을 안전하게 읽을 수 있다","feof를 루프 조건으로 쓰면 안 되는 이유를 안다","fwrite와 fread로 구조체를 이진 저장할 수 있다"],extraSlides:[{title:"파일 모드 심화",bullets:['"r" 읽기, "w" 새로 쓰기, "a" 이어 쓰기','"r+"는 읽고 쓰기, 파일이 있어야 해요','"rb", "wb"는 이진 모드예요',"모드 선택이 기존 데이터 운명을 정해요"],diagram:"file"},{title:"fprintf와 fscanf",bullets:["printf와 같은 서식으로 파일에 써요","fscanf로 같은 형식으로 읽어 와요","저장 형식과 읽기 형식을 짝 맞춰야 해요","점수·기록 저장의 기본 패턴이에요"],code:{title:"fprintf.c",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("score.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "%s %d\\n", "씨씨", 100);
    fclose(fp);

    fp = fopen("score.txt", "r");
    char name[20];
    int score;
    fscanf(fp, "%s %d", name, &score);
    fclose(fp);
    printf("%s %d점\\n", name, score);
    return 0;
}`}},{title:"fgets로 파일 줄 읽기",bullets:["한 줄씩 읽어 처리하는 패턴이에요","반환값이 NULL이면 파일 끝이에요","줄 수 세기, 검색에 바로 응용돼요","버퍼보다 긴 줄은 나눠 읽혀요"],code:{title:"read_lines.c",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("memo.txt", "w");
    fprintf(fp, "첫째 줄\\n둘째 줄\\n셋째 줄\\n");
    fclose(fp);

    fp = fopen("memo.txt", "r");
    char line[100];
    int count = 0;
    while (fgets(line, sizeof(line), fp) != NULL) count++;
    fclose(fp);
    printf("총 %d줄\\n", count);
    return 0;
}`}},{title:"fgetc와 fputc: 한 글자씩",bullets:["파일을 문자 단위로 복사·변환해요","반환형은 int, EOF와 비교해요","대문자 변환 같은 처리에 어울려요","버퍼링 덕분에 생각보다 빨라요"],code:{title:"copy_upper.c",code:`#include <stdio.h>
#include <ctype.h>

int main(void) {
    FILE *fp = fopen("abc.txt", "w");
    fputs("hello", fp);
    fclose(fp);

    fp = fopen("abc.txt", "r");
    int ch;
    while ((ch = fgetc(fp)) != EOF) putchar(toupper(ch));
    fclose(fp);
    printf("\\n");
    return 0;
}`}},{title:"feof의 함정",bullets:["feof는 '끝을 읽으려다 실패한 뒤' 참이 돼요","while (!feof(fp)) 패턴은 한 번 더 돌아요","읽기 함수의 반환값으로 종료를 판단하세요","파일 입출력 단골 버그 1위예요"],cici:"feof는 '이미 끝을 만났는가'를 알려줄 뿐, '다음이 끝인가'는 몰라. 읽기 반환값을 검사하는 게 정석이야!"},{title:"파일 위치: fseek와 ftell",bullets:["fseek로 읽기 위치를 옮길 수 있어요","ftell은 현재 위치를 알려 줘요","파일 크기는 끝으로 이동해 잴 수 있어요","이진 파일에서 레코드 접근에 써요"],code:{title:"file_size.c",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("data.txt", "w");
    fputs("1234567890", fp);
    fclose(fp);

    fp = fopen("data.txt", "r");
    fseek(fp, 0, SEEK_END);
    long size = ftell(fp);
    fclose(fp);
    printf("파일 크기: %ld바이트\\n", size);
    return 0;
}`}},{title:"이진 저장: fwrite와 fread",bullets:["구조체를 통째로 저장하고 불러와요","텍스트보다 빠르고 정확해요","사람이 읽을 수 없는 형식이에요","패딩 때문에 환경이 바뀌면 주의가 필요해요"],code:{title:"binary.c",code:`#include <stdio.h>

struct Student { char name[20]; int score; };

int main(void) {
    struct Student s = {"씨씨", 100};
    FILE *fp = fopen("student.bin", "wb");
    fwrite(&s, sizeof(s), 1, fp);
    fclose(fp);

    struct Student loaded;
    fp = fopen("student.bin", "rb");
    fread(&loaded, sizeof(loaded), 1, fp);
    fclose(fp);
    printf("%s %d점\\n", loaded.name, loaded.score);
    return 0;
}`}},{title:"파일 삭제와 이름 바꾸기",bullets:["remove로 파일을 지워요","rename으로 이름을 바꿔요","성공하면 0, 실패하면 0이 아닌 값을 반환해요","임시 파일 정리에 쓰여요"],code:{title:"remove_file.c",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("temp.txt", "w");
    fputs("임시", fp);
    fclose(fp);
    if (remove("temp.txt") == 0) printf("삭제 완료\\n");
    return 0;
}`}},{title:"오류 처리: perror",bullets:["perror는 실패 이유를 메시지로 보여 줘요","fopen 실패 직후 호출해야 정확해요","사용자가 원인을 알 수 있게 해 줘요","return 1과 짝을 이루는 패턴이에요"],code:{title:"perror.c",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("없는파일.txt", "r");
    if (fp == NULL) {
        perror("파일 열기 실패");
        return 1;
    }
    fclose(fp);
    return 0;
}`}}],lecture:[{heading:"스트림: 파일과 화면의 공통점",body:["C의 입출력은 스트림이라는 추상화로 통일돼 있어요. 키보드(stdin), 화면(stdout), 파일이 모두 같은 방식으로 읽고 써지죠. 그래서 fprintf의 첫 인자만 바꾸면 화면 출력이 파일 출력으로 바뀌고, fgets의 스트림만 바꾸면 키보드 입력이 파일 읽기로 바뀌어요.","스트림에는 버퍼가 있어서 데이터가 모였다가 한 번에 이동해요. fclose가 중요한 이유도 버퍼에 남은 데이터를 파일에 확실히 써 넣기 때문이에요. 프로그램을 강제 종료하면 버퍼 내용이 사라질 수 있어요."],diagram:"file"},{heading:"텍스트 저장 vs 이진 저장",body:["텍스트 저장은 사람이 읽고 고칠 수 있지만, 숫자를 글자로 바꾸는 변환 비용이 들고 정밀도가 떨어질 수 있어요. 이진 저장은 메모리 모습을 그대로 저장해 빠르고 정확하지만, 사람이 읽을 수 없고 구조체 패딩 같은 환경 차이에 민감해요.","설정 파일이나 로그는 텍스트, 대량의 숫자 데이터나 게임 세이브는 이진이 어울려요. 어느 쪽이든 저장 형식과 읽기 형식을 정확히 짝 맞추는 것이 핵심이고, 형식이 바뀌면 옛 파일을 읽지 못하는 문제도 설계에 포함해야 해요."],code:{title:"배열 이진 저장",code:`#include <stdio.h>

int main(void) {
    int data[] = {10, 20, 30, 40, 50};
    FILE *fp = fopen("nums.bin", "wb");
    fwrite(data, sizeof(int), 5, fp);
    fclose(fp);

    int loaded[5];
    fp = fopen("nums.bin", "rb");
    fread(loaded, sizeof(int), 5, fp);
    fclose(fp);
    int sum = 0;
    for (int i = 0; i < 5; i++) sum += loaded[i];
    printf("합: %d\\n", sum);
    return 0;
}`}},{heading:"파일 오류 처리 설계",body:["파일 작업은 실패할 수 있는 일의 대표예요. 파일이 없거나, 권한이 없거나, 디스크가 가득 찰 수 있죠. 그래서 fopen 반환값 검사는 선택이 아니라 필수이고, 실패 시 perror로 이유를 알리고 정리 후 종료하는 흐름을 몸에 익혀야 해요.","읽기 루프는 읽기 함수의 반환값으로 종료를 판단하세요. fgets가 NULL을, fscanf가 EOF를, fread가 기대보다 적은 개수를 반환하는 순간이 파일 끝이에요. feof는 원인을 구분할 때만 보조로 쓰는 것이 올바른 사용법이에요."],code:{title:"안전한 읽기 루프",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("nums.txt", "w");
    fprintf(fp, "10 20 30 40\\n");
    fclose(fp);

    fp = fopen("nums.txt", "r");
    if (fp == NULL) { perror("열기 실패"); return 1; }
    int n, sum = 0;
    while (fscanf(fp, "%d", &n) == 1) sum += n;
    fclose(fp);
    printf("합: %d\\n", sum);
    return 0;
}`}}],pitfalls:[{title:"feof로 루프 조건",desc:"while (!feof(fp))는 마지막 데이터를 두 번 처리하기 쉬워요.",fix:"읽기 함수의 반환값으로 종료를 판단하세요"},{title:"텍스트·이진 모드 혼동",desc:"이진 데이터를 텍스트 모드로 열면 일부 환경에서 변환이 일어나요.",fix:'이진 데이터는 "rb"/"wb"로 여세요'},{title:"상대 경로 착각",desc:"파일은 실행 위치(작업 폴더) 기준으로 열려요. 소스 위치가 아니에요.",fix:"작업 폴더를 확인하고 경로를 맞추세요"}],extraCici:["스트림 개념을 잡으면 화면·키보드·파일이 한 가족으로 보여. printf와 fprintf, scanf와 fscanf가 짝인 이유가 그거야.","feof 함정은 정말 많은 초보자가 빠져. '읽기 반환값 검사'라는 정석 패턴만 몸에 익히면 파일 읽기가 안정돼.","이진 저장은 빠르지만 패딩 문제로 다른 환경에서 깨질 수 있어. 오래 보관할 데이터는 텍스트 형식이 안전할 때가 많아.","perror로 실패 이유를 보여 주는 건 사용자를 위한 배려야. '파일 없음'과 '권한 없음'은 대처법이 완전히 다르거든.","파일을 열었으면 닫는 것까지가 한 세트야. fclose를 빠뜨리면 버퍼 데이터가 사라질 수 있어. 열고-검사하고-쓰고-닫는 네 박자를 외워 두자."],extraSummary:["스트림 추상화로 화면·키보드·파일을 같은 방식으로 다룬다","fprintf/fscanf는 저장·읽기 형식을 짝 맞춘다","읽기 종료는 반환값으로 판단하고 feof에 의존하지 않는다","fwrite/fread로 구조체를 이진 저장할 수 있다","fopen 실패는 perror로 알리고 정리 후 종료한다"],exercises:[{id:"ex2-filewrite",level:"기초",title:"파일에 쓰고 다시 읽기",task:`"hello.txt" 파일에 "안녕 파일!"을 쓰고, 다시 열어 읽은 내용을 출력하세요.

안녕 파일!`,starter:`#include <stdio.h>

int main(void) {
    // "w"로 열어 쓰고 닫은 뒤, "r"로 열어 fgets로 읽으세요

    return 0;
}`,stdin:"",expected:"안녕 파일!",hint:"쓰기 후 fclose, 읽기 모드로 다시 열어 fgets로 읽어 출력해요. 개행까지 저장했다면 출력에 그대로 포함돼요.",solution:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("hello.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "안녕 파일!\\n");
    fclose(fp);

    fp = fopen("hello.txt", "r");
    if (fp == NULL) return 1;
    char line[100];
    fgets(line, sizeof(line), fp);
    fclose(fp);
    printf("%s", line);
    return 0;
}`},{id:"ex2-filescore",level:"기본",title:"점수 저장하고 복원",task:`"score2.txt"에 이름과 점수를 "씨씨 100" 형식으로 저장하고, fscanf로 읽어 아래처럼 출력하세요.

씨씨의 점수: 100점`,starter:`#include <stdio.h>

int main(void) {
    // fprintf로 저장하고 fscanf로 읽으세요

    return 0;
}`,stdin:"",expected:"씨씨의 점수: 100점",hint:'저장 형식 "%s %d"와 읽기 형식을 똑같이 맞춰요.',solution:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("score2.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "%s %d\\n", "씨씨", 100);
    fclose(fp);

    fp = fopen("score2.txt", "r");
    if (fp == NULL) return 1;
    char name[20];
    int score;
    fscanf(fp, "%s %d", name, &score);
    fclose(fp);
    printf("%s의 점수: %d점\\n", name, score);
    return 0;
}`},{id:"ex2-filelines",level:"기본",title:"파일 줄 수 세기 심화",task:`"lines.txt"에 네 줄을 쓰고, fgets 루프로 줄 수를 세어 출력하세요.

총 4줄`,starter:`#include <stdio.h>

int main(void) {
    // 네 줄을 쓴 뒤 while (fgets(...) != NULL) 로 세세요

    return 0;
}`,stdin:"",expected:"총 4줄",hint:"fgets 반환값이 NULL이 아닐 때까지 세는 것이 정석 패턴이에요.",solution:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("lines.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "하나\\n둘\\n셋\\n넷\\n");
    fclose(fp);

    fp = fopen("lines.txt", "r");
    if (fp == NULL) return 1;
    char line[100];
    int count = 0;
    while (fgets(line, sizeof(line), fp) != NULL) count++;
    fclose(fp);
    printf("총 %d줄\\n", count);
    return 0;
}`},{id:"ex2-filewords",level:"응용",title:"파일 속 숫자 합계",task:`"nums2.txt"에 5 10 15 20 25를 저장하고, fscanf 루프로 모두 읽어 합을 출력하세요.

합: 75`,starter:`#include <stdio.h>

int main(void) {
    // while (fscanf(fp, "%d", &n) == 1) 패턴을 쓰세요

    return 0;
}`,stdin:"",expected:"합: 75",hint:"fscanf가 1을 반환하는 동안 읽힌 숫자를 누적해요.",solution:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("nums2.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "5 10 15 20 25\\n");
    fclose(fp);

    fp = fopen("nums2.txt", "r");
    if (fp == NULL) return 1;
    int n, sum = 0;
    while (fscanf(fp, "%d", &n) == 1) sum += n;
    fclose(fp);
    printf("합: %d\\n", sum);
    return 0;
}`},{id:"ex2-filebinary",level:"도전",title:"구조체 이진 저장",task:`struct Book { char title[30]; int price; } 변수에 {"C언어 입문", 25000}을 담아 "book.bin"에 fwrite로 저장하고, fread로 불러와 출력하세요.

C언어 입문: 25000원`,starter:`#include <stdio.h>

struct Book { char title[30]; int price; };

int main(void) {
    // "wb"로 fwrite, "rb"로 fread 하세요

    return 0;
}`,stdin:"",expected:"C언어 입문: 25000원",hint:"fwrite(&book, sizeof(book), 1, fp); 와 fread(&loaded, sizeof(loaded), 1, fp); 가 짝이에요.",solution:`#include <stdio.h>

struct Book { char title[30]; int price; };

int main(void) {
    struct Book book = {"C언어 입문", 25000};
    FILE *fp = fopen("book.bin", "wb");
    if (fp == NULL) return 1;
    fwrite(&book, sizeof(book), 1, fp);
    fclose(fp);

    struct Book loaded;
    fp = fopen("book.bin", "rb");
    if (fp == NULL) return 1;
    fread(&loaded, sizeof(loaded), 1, fp);
    fclose(fp);
    printf("%s: %d원\\n", loaded.title, loaded.price);
    return 0;
}`}]},ch12:{extraGoals:["동적 문자열을 만들고 해제할 수 있다","realloc으로 배열을 안전하게 키울 수 있다","연결 리스트를 동적 메모리로 완성할 수 있다","메모리 소유권 개념을 설명할 수 있다"],extraSlides:[{title:"malloc 실패 검사 심화",bullets:["메모리가 부족하면 malloc은 NULL을 반환해요","검사 없이 쓰면 그 자리에서 죽어요","할당 직후 검사가 습관이어야 해요","실패 시 정리하고 종료하는 흐름을 만들어요"],code:{title:"malloc_check.c",code:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = malloc(sizeof(int) * 5);
    if (a == NULL) {
        printf("메모리 부족\\n");
        return 1;
    }
    for (int i = 0; i < 5; i++) a[i] = (i + 1) * 10;
    printf("합: %d\\n", a[0] + a[1] + a[2] + a[3] + a[4]);
    free(a);
    return 0;
}`}},{title:"동적 문자열 만들기",bullets:["길이에 딱 맞는 메모리를 할당해요","널 문자 자리 +1을 잊지 마세요","strcpy로 내용을 복사해요","다 쓰면 free로 해제해요"],code:{title:"dyn_string.c",code:`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    const char *src = "씨씨";
    char *copy = malloc(strlen(src) + 1);
    if (copy == NULL) return 1;
    strcpy(copy, src);
    printf("복사본: %s\\n", copy);
    free(copy);
    return 0;
}`}},{title:"realloc으로 키우기",bullets:["기존 내용을 유지하며 크기를 바꿔요","새 포인터로 받아 실패에 대비해요","실패하면 원래 메모리는 그대로예요","동적 배열 성장의 핵심 도구예요"],code:{title:"realloc.c",code:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = malloc(sizeof(int) * 3);
    if (a == NULL) return 1;
    a[0] = 1; a[1] = 2; a[2] = 3;
    int *b = realloc(a, sizeof(int) * 5);
    if (b == NULL) { free(a); return 1; }
    a = b;
    a[3] = 4; a[4] = 5;
    int sum = 0;
    for (int i = 0; i < 5; i++) sum += a[i];
    printf("합: %d\\n", sum);
    free(a);
    return 0;
}`}},{title:"2차원 동적 배열",bullets:["행 포인터 배열을 먼저 할당해요","각 행을 따로 할당해요","해제는 행부터 거꾸로 해요","행마다 길이가 달라도 돼요"],code:{title:"dyn_2d.c",code:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int rows = 2, cols = 3;
    int **m = malloc(sizeof(int *) * rows);
    if (m == NULL) return 1;
    for (int i = 0; i < rows; i++) {
        m[i] = malloc(sizeof(int) * cols);
        for (int j = 0; j < cols; j++) m[i][j] = i * cols + j + 1;
    }
    printf("m[1][2] = %d\\n", m[1][2]);
    for (int i = 0; i < rows; i++) free(m[i]);
    free(m);
    return 0;
}`}},{title:"연결 리스트 완성",bullets:["노드를 malloc으로 만들어 연결해요","머리 포인터가 리스트의 시작이에요","순회하며 값을 읽고, 끝나면 전부 해제해요","자료구조 공부의 본격적인 시작이에요"],code:{title:"linked_list.c",code:`#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

int main(void) {
    struct Node *head = NULL;
    for (int i = 3; i >= 1; i--) {
        struct Node *node = malloc(sizeof(struct Node));
        if (node == NULL) return 1;
        node->value = i * 10;
        node->next = head;
        head = node;
    }
    struct Node *p = head;
    while (p != NULL) {
        printf("%d ", p->value);
        struct Node *tmp = p;
        p = p->next;
        free(tmp);
    }
    printf("\\n");
    return 0;
}`}},{title:"메모리 누수 탐지 습관",bullets:["malloc과 free의 짝을 코드에서 세어 보세요","함수가 반환하기 전에 해제를 확인해요","포인터를 잃어버리기 전에 해제하세요","Valgrind 같은 도구로 검사할 수 있어요"],diagram:"heap"},{title:"매크로 함수 주의점",bullets:["#define SQUARE(x) ((x) * (x)) 처럼 괄호를 쳐요","인자가 두 번 평가될 수 있어요","SQUARE(i++)는 예상과 다르게 동작해요","가능하면 진짜 함수를 쓰세요"],code:{title:"macro_fn.c",code:`#include <stdio.h>
#define MAX(a, b) ((a) > (b) ? (a) : (b))

int main(void) {
    printf("큰 값: %d\\n", MAX(10, 25));
    return 0;
}`}},{title:"헤더 가드",bullets:["헤더가 두 번 포함되는 것을 막아요","#ifndef, #define, #endif 조합이에요","자기 헤더 파일을 만들 때 필수예요","#pragma once도 널리 쓰여요"],code:{title:"guard_demo.c",code:`#include <stdio.h>
#define PI 3.14159265

int main(void) {
    double r = 2.0;
    printf("원 넓이: %.2f\\n", PI * r * r);
    return 0;
}`}},{title:"종합 프로젝트 확장 설계",bullets:["성적 관리를 동적 배열로 키울 수 있어요","파일 저장으로 데이터를 영속화해요","구조체·함수·포인터가 모두 동원돼요","작게 시작해 기능을 하나씩 붙이세요"],diagram:"heap"}],lecture:[{heading:"힙 관리와 소유권",body:["동적 메모리의 핵심 질문은 '누가 해제할 책임이 있는가'예요. malloc한 쪽이 free까지 책임지는 것이 기본이고, 함수에서 할당한 메모리를 반환하면 호출한 쪽으로 책임이 넘어가요. 이 약속을 문서화하지 않으면 누수와 이중 해제가 생겨요.","해제한 뒤에는 포인터에 NULL을 넣어 두는 습관이 좋아요. 실수로 다시 free해도 free(NULL)은 안전하고, 역참조하면 즉시 알아챌 수 있거든요. 소유권을 의식하는 설계는 C를 넘어 모든 시스템 프로그래밍의 기본기예요."],diagram:"heap"},{heading:"연결 리스트 완성하기",body:["연결 리스트는 노드 삽입이 머리에서 O(1)로 끝나는 대신, 원하는 위치를 찾으려면 처음부터 따라가야 해요. 배열과 정반대의 장단점이죠. 어떤 자료구조를 고를지는 '어떤 연산이 잦은가'로 결정돼요.","리스트를 해제할 때는 다음 노드 주소를 먼저 저장하고 현재 노드를 해제해야 해요. 순서를 바꾸면 다음 노드를 잃어버려 누수가 생겨요. 이 패턴은 트리·그래프 같은 구조에서도 반복 등장해요."],code:{title:"리스트에 값 찾기",code:`#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

int main(void) {
    struct Node *head = NULL;
    int values[] = {30, 20, 10};
    for (int i = 0; i < 3; i++) {
        struct Node *node = malloc(sizeof(struct Node));
        if (node == NULL) return 1;
        node->value = values[i];
        node->next = head;
        head = node;
    }
    int target = 20, found = 0;
    for (struct Node *p = head; p != NULL; p = p->next)
        if (p->value == target) found = 1;
    printf("%d %s\\n", target, found ? "찾았어요" : "없어요");
    while (head != NULL) {
        struct Node *tmp = head;
        head = head->next;
        free(tmp);
    }
    return 0;
}`}},{heading:"다음 단계 심화 로드맵",body:["여기까지 왔다면 C의 핵심 문법은 모두 만난 거예요. 다음은 자료구조(스택, 큐, 해시 테이블, 트리), 알고리즘(정렬, 탐색, 재귀 심화), 시스템 프로그래밍(파일·프로세스·네트워크) 순서로 넓혀 가면 좋아요. 각 주제가 이 강좌의 챕터들과 연결돼 있어요.","작은 프로젝트를 완성하는 경험이 가장 큰 스승이에요. 성적 관리에 파일 저장을 붙이고, 동적 배열로 키우고, 정렬과 검색을 추가해 보세요. 막힐 때마다 이 강좌의 해당 챕터로 돌아와 복습하면 지식이 단단해져요. 씨씨와의 여행은 여기서 졸업이지만, 프로그래밍 여행은 이제 시작이에요."],code:{title:"졸업 인사",code:`#include <stdio.h>

int main(void) {
    const char *topics[] = {"자료구조", "알고리즘", "시스템", "프로젝트"};
    for (int i = 0; i < 4; i++)
        printf("%d. %s\\n", i + 1, topics[i]);
    printf("씨씨와 함께한 C언어 여행, 졸업 축하해요!\\n");
    return 0;
}`}}],pitfalls:[{title:"realloc 결과 덮어쓰기",desc:"a = realloc(a, ...)가 실패하면 원래 주소를 잃어 누수가 생겨요.",fix:"임시 포인터로 받아 검사한 뒤 대입하세요"},{title:"매크로 인자 중복 평가",desc:"MAX(i++, j)처럼 부작용 있는 인자는 두 번 실행될 수 있어요.",fix:"매크로에는 부작용 없는 식만 넘기세요"},{title:"해제 후 포인터 재사용",desc:"free한 포인터를 다시 쓰면 정의되지 않은 동작이에요.",fix:"해제 후 NULL을 넣어 두세요"}],extraCici:["소유권 개념은 C의 심장이야. '이 메모리는 누가 해제하지?'라는 질문에 항상 답할 수 있으면 동적 메모리 버그의 대부분을 피할 수 있어.","연결 리스트를 완성한 지금, 자료구조의 문이 열렸어. 스택과 큐는 연결 리스트의 변형이고, 트리는 노드에 자식이 두 개 달린 형태야. 전부 오늘 배운 패턴의 확장이지.","realloc은 편리하지만 실패 처리를 빼먹기 쉬워. 임시 포인터 패턴을 몸에 익히면 안전하게 배열을 키울 수 있어.","매크로 함수는 타입 검사가 없고 인자가 중복 평가돼. 공부용으로는 좋지만, 실전에서는 static inline 함수 같은 안전한 대안을 쓰게 될 거야.","졸업 프로젝트로 성적 관리 프로그램을 파일 저장까지 완성해 봐. 12챕터의 모든 개념이 한 프로그램에 모이는 경험을 하면 자신감이 확 붙을 거야."],extraSummary:["malloc 결과는 반드시 NULL 검사한다","동적 문자열은 길이 + 1만큼 할당한다","realloc은 임시 포인터로 받아 실패에 대비한다","연결 리스트는 노드 할당·연결·해제의 반복이다","메모리 소유권, 즉 해제 책임을 항상 정해 둔다"],exercises:[{id:"ex2-dynsum",level:"기초",title:"동적 배열 합 구하기",task:`malloc으로 int 4개 공간을 할당해 10, 20, 30, 40을 채우고 합을 출력한 뒤 free하세요.

합: 100`,starter:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    // malloc, NULL 검사, 채우기, 합, free 순서로 작성하세요

    return 0;
}`,stdin:"",expected:"합: 100",hint:"int *a = malloc(sizeof(int) * 4); 후 검사하고 값을 채워요.",solution:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = malloc(sizeof(int) * 4);
    if (a == NULL) return 1;
    for (int i = 0; i < 4; i++) a[i] = (i + 1) * 10;
    int sum = 0;
    for (int i = 0; i < 4; i++) sum += a[i];
    printf("합: %d\\n", sum);
    free(a);
    return 0;
}`},{id:"ex2-dynstr",level:"기본",title:"동적 문자열 복사",task:`"hello"를 동적 메모리에 복사해 출력하고 free하세요. 할당 크기는 strlen + 1 입니다.

복사본: hello`,starter:`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    const char *src = "hello";
    // malloc(strlen(src) + 1) 후 strcpy 하세요

    return 0;
}`,stdin:"",expected:"복사본: hello",hint:"널 문자 자리까지 포함해 strlen(src) + 1만큼 할당해요.",solution:`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    const char *src = "hello";
    char *copy = malloc(strlen(src) + 1);
    if (copy == NULL) return 1;
    strcpy(copy, src);
    printf("복사본: %s\\n", copy);
    free(copy);
    return 0;
}`},{id:"ex2-realloc",level:"기본",title:"realloc으로 배열 키우기",task:`int 2개 공간에 1, 2를 넣은 뒤 realloc으로 4개로 키워 3, 4를 채우고 모두 출력하세요.

1 2 3 4`,starter:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    // 임시 포인터로 realloc 결과를 받으세요

    return 0;
}`,stdin:"",expected:"1 2 3 4",hint:"int *b = realloc(a, sizeof(int) * 4); 검사 후 a = b; 해요.",solution:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = malloc(sizeof(int) * 2);
    if (a == NULL) return 1;
    a[0] = 1;
    a[1] = 2;
    int *b = realloc(a, sizeof(int) * 4);
    if (b == NULL) { free(a); return 1; }
    a = b;
    a[2] = 3;
    a[3] = 4;
    for (int i = 0; i < 4; i++) {
        printf("%d", a[i]);
        if (i < 3) printf(" ");
    }
    printf("\\n");
    free(a);
    return 0;
}`},{id:"ex2-list",level:"응용",title:"연결 리스트 합 구하기",task:`노드 10, 20, 30을 연결 리스트로 만들고 순회하며 합을 출력한 뒤 전부 free하세요.

합: 60`,starter:`#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

int main(void) {
    // 머리부터 노드를 붙이고 순회·해제하세요

    return 0;
}`,stdin:"",expected:"합: 60",hint:"값을 거꾸로(30, 20, 10) 머리 삽입하면 10, 20, 30 순서가 돼요. 해제할 때는 다음 주소를 먼저 저장해요.",solution:`#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

int main(void) {
    struct Node *head = NULL;
    int values[] = {30, 20, 10};
    for (int i = 0; i < 3; i++) {
        struct Node *node = malloc(sizeof(struct Node));
        if (node == NULL) return 1;
        node->value = values[i];
        node->next = head;
        head = node;
    }
    int sum = 0;
    struct Node *p = head;
    while (p != NULL) {
        sum += p->value;
        struct Node *tmp = p;
        p = p->next;
        free(tmp);
    }
    printf("합: %d\\n", sum);
    return 0;
}`},{id:"ex2-dynmax",level:"도전",title:"입력 개수만큼 동적 배열",task:`먼저 개수 n을 입력받고, n개 정수를 동적 배열에 읽어 최댓값을 출력하세요. 입력은 5 3 9 1 7 4 입니다. (첫 수가 개수, 뒤에 5개의 수)

최댓값: 9`,starter:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // n개 공간을 할당해 읽고 최댓값을 찾으세요

    return 0;
}`,stdin:"5 3 9 1 7 4",expected:"최댓값: 9",hint:"malloc(sizeof(int) * n)으로 할당하고 scanf로 채운 뒤 순회해 최댓값을 찾아요. free도 잊지 마세요.",solution:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *a = malloc(sizeof(int) * n);
    if (a == NULL) return 1;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int max = a[0];
    for (int i = 1; i < n; i++)
        if (a[i] > max) max = a[i];
    printf("최댓값: %d\\n", max);
    free(a);
    return 0;
}`}]}};var dm={...am,...cm,...rm,...um,...sm,...om};var Lv=[{id:"ch01",title:"C언어 시작하기",subtitle:"첫 프로그램과 컴파일의 비밀",color:"#0f766e",image:"hero",goals:["C 프로그램의 기본 구조를 설명할 수 있다","소스 코드가 실행 파일이 되는 과정을 안다","printf로 화면에 글자를 출력할 수 있다"],slides:[{title:"C언어는 어떤 언어일까?",bullets:["1972년, 유닉스 운영체제를 만들기 위해 태어난 언어예요","컴퓨터 하드웨어와 가까워서 빠르고 가벼워요","운영체제, 임베디드, 게임 엔진의 뼈대에 지금도 쓰여요","한 번 익히면 C++, Java, C# 등 다른 언어도 쉽게 읽혀요"],cici:"안녕! 나는 씨씨야. C언어의 'C' 모양 몸통을 가진 안내 고양이지. 12개 챕터를 함께 여행하자!"},{title:"코드가 실행되기까지",bullets:["우리가 쓰는 글(소스 코드)은 컴퓨터가 바로 못 읽어요","컴파일러가 기계어로 번역해 실행 파일을 만들어요","문법 오류가 있으면 컴파일 단계에서 알려줘요","이 강좌의 실행 버튼도 실제 Clang 컴파일러를 사용해요"],diagram:"compile"},{title:"첫 번째 프로그램",bullets:["#include <stdio.h> : 입출력 도구 상자를 가져와요","main 함수 : 프로그램이 시작되는 입구예요","printf : 화면에 글자를 찍는 함수예요","return 0 : '정상 종료'라는 약속의 신호예요"],code:{title:"hello.c",code:`#include <stdio.h>

int main(void) {
    printf("안녕하세요, C언어!\\n");
    printf("저는 씨씨입니다.\\n");
    return 0;
}`}},{title:"문장의 끝에는 세미콜론 ;",bullets:["C에서 문장 하나가 끝나면 반드시 ; 를 찍어요","\\n 은 '줄 바꾸기'라는 뜻의 특수 문자예요","// 뒤의 글은 주석이라 실행되지 않아요","{ } 중괄호는 코드 덩어리의 시작과 끝을 묶어요"],code:{title:"주석과 줄바꿈",code:`#include <stdio.h>

int main(void) {
    // 이 줄은 설명이라 실행되지 않아요
    printf("첫째 줄\\n");   /* 블록 주석도 가능해요 */
    printf("둘째 줄\\n");
    printf("줄바꿈 없이 이어서 ");
    printf("출력돼요\\n");
    return 0;
}`},cici:"세미콜론을 빼먹는 건 초보자의 단골 실수! 오류 메시지가 나오면 그 줄 바로 위를 먼저 살펴봐."}],ciciDetail:{title:"씨씨의 상세 설명: 왜 main부터 시작할까?",pose:"point",paragraphs:["프로그램을 실행하면 운영체제는 약속된 입구인 main 함수를 찾아 그 안의 문장을 위에서 아래로 차례차례 실행해요. 그래서 어떤 C 프로그램이든 main이 딱 하나 있어야 해요.","#include <stdio.h>는 '표준 입출력(standard input/output) 도구 상자를 가져오라'는 전처리기 지시문이에요. printf 같은 함수는 이 상자 안에 들어 있어서, 가져오지 않으면 컴파일러가 'printf가 뭐예요?'라고 오류를 내요. 직접 지워 보고 실행해 보면 오류 메시지를 눈으로 확인할 수 있어요.","return 0의 0은 운영체제에게 보내는 종료 코드예요. 0이면 정상 종료, 0이 아니면 문제가 생겼다는 뜻이죠. 지금은 습관처럼 적어 두면 돼요."]},example:{title:"예제: 씨씨의 자기소개 카드",desc:"printf를 여러 번 사용해 카드 모양으로 출력해 보세요. 글자를 바꿔서 실행해 봐도 좋아요.",code:`#include <stdio.h>

int main(void) {
    printf("================\\n");
    printf("  이름 : 씨씨\\n");
    printf("  취미 : 코딩\\n");
    printf("  목표 : C언어 마스터\\n");
    printf("================\\n");
    return 0;
}`},exercise:{title:"실습 1: 세 줄 자기소개",task:`아래와 똑같이 세 줄을 출력하는 프로그램을 완성하세요.

안녕하세요!
C언어를 배우고 있어요.
잘 부탁드립니다!`,starter:`#include <stdio.h>

int main(void) {
    // 여기에 printf를 세 번 써 보세요

    return 0;
}`,stdin:"",expected:`안녕하세요!
C언어를 배우고 있어요.
잘 부탁드립니다!`,hint:'printf("안녕하세요!\\n"); 처럼 한 줄씩 출력하면 돼요. \\n을 빼먹으면 줄이 붙어 나와요.'},summary:["C 프로그램은 main 함수에서 시작해 위에서 아래로 실행된다","#include <stdio.h>로 입출력 도구를 가져온다","문장 끝에는 세미콜론, 줄바꿈은 \\n"]},{id:"ch02",title:"변수와 자료형",subtitle:"값을 담는 상자 만들기",color:"#e0653a",goals:["변수를 선언하고 값을 대입할 수 있다","int, double, char의 차이를 안다","const 상수와 sizeof를 사용할 수 있다"],slides:[{title:"변수는 이름표 붙은 상자",bullets:["변수는 값을 저장하는 메모리 상자예요","상자마다 이름(변수명)과 종류(자료형)가 있어요","선언: int age;  → 정수 상자를 만들어요","대입: age = 17;  → 상자에 값을 넣어요"],diagram:"memory",cici:"상자에 이름표를 붙여 두면, 나중에 이름만 불러서 값을 꺼내 쓸 수 있어!"},{title:"대표 자료형 3총사",bullets:["int : 정수 (예: 17, -3, 2026) — 보통 4바이트","double : 실수 (예: 3.14, 175.5) — 8바이트","char : 문자 하나 (예: 'A', '가' 아님 주의) — 1바이트","종류에 맞는 값을 넣어야 정확히 저장돼요"],diagram:"types"},{title:"선언과 동시에 초기화",bullets:["int score = 95; 처럼 만들면서 값을 넣을 수 있어요","초기화하지 않은 변수에는 쓰레기 값이 들어 있어요","변수 이름은 영문, 숫자, _ 로 짓고 숫자로 시작 못 해요","score, totalCount처럼 뜻이 드러나는 이름이 좋아요"],code:{title:"변수 사용하기",code:`#include <stdio.h>

int main(void) {
    int age = 17;
    double height = 172.5;
    char grade = 'A';

    printf("나이: %d살\\n", age);
    printf("키: %.1fcm\\n", height);
    printf("등급: %c\\n", grade);
    return 0;
}`}},{title:"바꾸지 않을 값은 const",bullets:["const double PI = 3.14159; 처럼 상수로 선언해요","상수는 중간에 바꾸려 하면 컴파일 오류가 나요","sizeof(변수)는 상자의 크기(바이트)를 알려줘요","원주율, 최대 인원처럼 고정값에 쓰면 실수가 줄어요"],code:{title:"상수와 크기 확인",code:`#include <stdio.h>

int main(void) {
    const double PI = 3.14159;
    int radius = 5;

    printf("원의 넓이: %.2f\\n", PI * radius * radius);
    printf("int 크기: %zu바이트\\n", sizeof(int));
    printf("double 크기: %zu바이트\\n", sizeof(double));
    printf("char 크기: %zu바이트\\n", sizeof(char));
    return 0;
}`}}],ciciDetail:{title:"씨씨의 상세 설명: 자료형이 왜 필요할까?",pose:"think",paragraphs:["컴퓨터 메모리는 0과 1의 나열일 뿐이라, 같은 비트 패턴도 '정수로 읽을지 실수로 읽을지'를 정해 줘야 해요. 자료형은 바로 그 읽는 방법과 상자의 크기를 정하는 약속이에요.","예를 들어 int 상자에 3.9를 넣으면 소수점 아래가 잘려 3이 돼요. 반대로 double 상자에 정수를 넣으면 3.0처럼 실수로 저장되죠. 그래서 '무엇을 담을지'를 먼저 생각하고 자료형을 고르는 습관이 중요해요.","char는 문자 하나를 담지만 사실은 작은 정수예요. 'A'는 숫자 65로 저장되거든요. 그래서 char 변수에 1을 더하면 'B'가 되는 재미있는 계산도 가능해요. 다음 챕터의 서식 문자 %c와 %d로 두 얼굴을 모두 확인할 수 있어요."]},example:{title:"예제: 내 정보 상자 열기",desc:"변수 값을 바꿔 가며 실행해 보세요. char를 %d로 출력하면 어떤 숫자가 나올까요?",code:`#include <stdio.h>

int main(void) {
    int level = 7;
    double exp = 82.5;
    char rank = 'B';

    printf("레벨 %d, 경험치 %.1f%%, 랭크 %c\\n", level, exp, rank);
    printf("랭크 %c의 숫자 코드: %d\\n", rank, rank);
    printf("다음 랭크 문자: %c\\n", rank - 1);
    return 0;
}`},exercise:{title:"실습 2: 변수로 출력하기",task:`int 변수 year에 2026, double 변수 temp에 36.5, char 변수 mark에 'O'를 저장한 뒤 아래와 같이 출력하세요.

연도: 2026
체온: 36.5도
표시: O`,starter:`#include <stdio.h>

int main(void) {
    // 변수 세 개를 선언하고 초기화하세요

    // printf로 출력하세요 (실수는 %.1f)
    return 0;
}`,stdin:"",expected:`연도: 2026
체온: 36.5도
표시: O`,hint:'printf("연도: %d\\n", year); 처럼 서식 문자 자리에 변수 값이 끼워져요.'},summary:["변수는 자료형과 이름을 가진 메모리 상자다","int는 정수, double은 실수, char는 문자 하나","const 상수는 바꿀 수 없고, sizeof로 크기를 잰다"]},{id:"ch03",title:"입력과 출력",subtitle:"printf와 scanf로 대화하기",color:"#d99a26",image:"mailbox",goals:["서식 문자 %d, %f, %c, %s를 구분해 쓴다","scanf로 키보드 입력을 받을 수 있다","scanf에서 &가 왜 필요한지 설명할 수 있다"],slides:[{title:"출력의 달인 printf",bullets:["%d 정수, %f 실수, %c 문자, %s 문자열","%.2f 처럼 소수점 자리수를 정할 수 있어요","%5d 처럼 너비를 정하면 표처럼 정렬돼요","%% 를 쓰면 % 기호 자체가 출력돼요"],code:{title:"서식 문자 연습",code:`#include <stdio.h>

int main(void) {
    printf("정수: %d\\n", 42);
    printf("실수: %f / %.2f\\n", 3.14159, 3.14159);
    printf("문자: %c, 문자열: %s\\n", 'C', "언어");
    printf("너비 맞추기: [%5d][%-5d]\\n", 42, 42);
    printf("진행률: %d%%\\n", 80);
    return 0;
}`}},{title:"입력받는 scanf",bullets:['scanf("%d", &age); 로 정수를 입력받아요',"변수 앞의 &는 '이 상자의 주소'라는 뜻이에요","주소를 알려줘야 scanf가 상자에 값을 넣을 수 있어요","실수는 %lf, 문자는 %c를 써요 (printf와 조금 달라요)"],diagram:"io",image:"mailbox",cici:"우체통에 편지를 넣으려면 주소가 필요하잖아? scanf의 &가 바로 그 주소야!"},{title:"입력받아 계산하기",bullets:["아래 예제는 입력 칸에 미리 적힌 값을 읽어요","실행하면 두 수의 합이 계산되어 출력돼요","입력 칸의 숫자를 바꿔서 다시 실행해 보세요","공백이나 줄바꿈으로 입력이 구분돼요"],code:{title:"두 수 더하기",stdin:"7 5",code:`#include <stdio.h>

int main(void) {
    int a, b;
    printf("두 정수를 입력하세요: ");
    scanf("%d %d", &a, &b);
    printf("%d + %d = %d\\n", a, b, a + b);
    return 0;
}`}},{title:"문자열 입력받기",bullets:["char name[20]; 처럼 문자 상자를 여러 개 이어요",'scanf("%s", name); — 문자열은 &를 붙이지 않아요',"공백이 있는 문장은 fgets가 더 안전해요","배열과 문자열은 7챕터에서 자세히 만나요"],code:{title:"이름 묻기",stdin:"씨씨",code:`#include <stdio.h>

int main(void) {
    char name[20];
    printf("이름이 뭐예요? ");
    scanf("%19s", name);
    printf("반가워요, %s님!\\n", name);
    return 0;
}`}}],ciciDetail:{title:"씨씨의 상세 설명: &를 빼먹으면 어떻게 될까?",pose:"point",paragraphs:["scanf는 값을 '어디에' 넣을지 알아야 해요. 변수 이름만 주면 그 안에 든 옛날 값을 주소로 착각해서, 엉뚱한 메모리에 쓰려다 프로그램이 죽을 수 있어요. &age는 'age 상자가 있는 주소'를 건네는 것이죠.",`반면 printf는 값을 읽기만 하면 되니 주소가 필요 없어요. printf("%d", age)는 상자 속 값을 복사해서 보여주는 거예요. '읽을 때는 값, 쓸 때는 주소'라고 기억하면 헷갈리지 않아요.`,"문자열 배열 name은 이름 자체가 첫 칸의 주소 역할을 해서 &를 붙이지 않아요. 이 비밀은 포인터 챕터에서 풀리니, 지금은 규칙으로 익혀 두세요."]},example:{title:"예제: 거스름돈 계산기",desc:"입력 칸의 금액을 바꿔 보세요. 낸 돈과 물건 값의 차이를 계산합니다.",stdin:"10000 7300",code:`#include <stdio.h>

int main(void) {
    int paid, price;
    printf("낸 돈과 물건 값을 입력하세요: ");
    scanf("%d %d", &paid, &price);
    printf("거스름돈은 %d원입니다.\\n", paid - price);
    return 0;
}`},exercise:{title:"실습 3: 곱셈 계산기",task:`입력으로 주어지는 두 정수(입력 칸: 6 7)를 읽어 아래 형식으로 출력하세요.

6 x 7 = 42`,starter:`#include <stdio.h>

int main(void) {
    int a, b;
    // scanf로 두 정수를 입력받으세요

    // "a x b = 곱" 형식으로 출력하세요
    return 0;
}`,stdin:"6 7",expected:"6 x 7 = 42",hint:'scanf("%d %d", &a, &b); 로 읽고 printf("%d x %d = %d\\n", a, b, a * b); 로 출력해요.'},summary:["printf 서식: %d 정수, %f 실수, %c 문자, %s 문자열","scanf는 변수 주소(&변수)를 받아 값을 채운다","실수 입력은 %lf, 문자열 배열은 & 없이 쓴다"]},{id:"ch04",title:"연산자",subtitle:"계산하고, 비교하고, 판단하기",color:"#4aa8d8",goals:["산술 연산과 나머지 %를 활용할 수 있다","증감 연산자 ++, --의 동작을 안다","비교·논리 연산으로 참과 거짓을 만들 수 있다"],slides:[{title:"산술 연산자 다섯 형제",bullets:["+ 더하기, - 빼기, * 곱하기, / 나누기","% 는 나눈 나머지예요 (7 % 3 = 1)","정수끼리 나누면 소수점이 버려져요 (7 / 2 = 3)","실수가 섞이면 실수 나눗셈이 돼요 (7.0 / 2 = 3.5)"],code:{title:"나눗셈의 두 얼굴",code:`#include <stdio.h>

int main(void) {
    printf("7 / 2 = %d\\n", 7 / 2);
    printf("7 %% 2 = %d\\n", 7 % 2);
    printf("7.0 / 2 = %.1f\\n", 7.0 / 2);
    printf("(double)7 / 2 = %.1f\\n", (double)7 / 2);
    return 0;
}`},cici:"정수 나눗셈에서 소수점이 사라지는 것, 시험에도 실무에도 자주 나오는 함정이야!"},{title:"1씩 늘리고 줄이기",bullets:["x++ 는 x를 1 증가, x-- 는 1 감소시켜요","x += 5 는 x = x + 5 의 줄임말이에요","++x와 x++는 '먼저 늘릴지, 나중에 늘릴지'가 달라요","반복문에서 카운터를 셀 때 매일 쓰여요"],code:{title:"증감 연산자",code:`#include <stdio.h>

int main(void) {
    int x = 10;
    x++;            // 11
    printf("x = %d\\n", x);
    x += 5;         // 16
    printf("x = %d\\n", x);
    printf("x++ 출력: %d, 이후 x = %d\\n", x++, x);
    printf("++x 출력: %d\\n", ++x);
    return 0;
}`}},{title:"비교와 논리",bullets:["== 같다, != 다르다, > < >= <= 크기 비교","비교 결과는 참이면 1, 거짓이면 0이에요","&& 그리고(AND), || 또는(OR), ! 부정(NOT)","= 대입과 == 비교를 헷갈리지 마세요!"],code:{title:"참과 거짓",code:`#include <stdio.h>

int main(void) {
    int score = 85;
    printf("60점 이상? %d\\n", score >= 60);
    printf("만점? %d\\n", score == 100);
    printf("B학점 구간? %d\\n", score >= 80 && score < 90);
    printf("짝수? %d\\n", score % 2 == 0);
    return 0;
}`}},{title:"연산자 우선순위",bullets:["* / % 가 + - 보다 먼저 계산돼요","비교는 산술보다 나중, 논리는 그보다 나중이에요","헷갈리면 괄호 ( ) 로 순서를 직접 정하세요","괄호는 공짜예요. 읽기 쉬운 코드가 좋은 코드!"],diagram:"precedence"}],ciciDetail:{title:"씨씨의 상세 설명: 나머지는 어디에 쓸까?",pose:"think",paragraphs:["% 연산자는 생각보다 쓸 곳이 많아요. n % 2 == 0이면 짝수, n % 10이면 마지막 자리 숫자, 초를 60으로 나눈 나머지는 '초' 부분이죠. 시계, 달력, 자리수 분리 같은 문제의 핵심 도구예요.","또 하나, 정수 나눗셈은 버림이에요. 평균을 구할 때 sum / count가 정수끼리면 소수점이 사라져요. (double)sum / count처럼 한쪽을 실수로 바꿔 주는 형변환(casting)을 기억하세요.","++x와 x++의 차이는 '값이 사용되는 시점'이에요. 단독 문장으로 쓸 때는 같지만, printf 안에 넣으면 결과가 달라져요. 헷갈리는 코드를 피하려면 증감은 따로 한 줄로 쓰는 습관이 좋아요."]},example:{title:"예제: 초를 분과 초로",desc:"입력 칸의 초를 바꿔 보세요. 나눗셈과 나머지가 짝을 이뤄 동작합니다.",stdin:"200",code:`#include <stdio.h>

int main(void) {
    int total;
    printf("초를 입력하세요: ");
    scanf("%d", &total);
    printf("%d초 = %d분 %d초\\n", total, total / 60, total % 60);
    return 0;
}`},exercise:{title:"실습 4: 시간 변환기",task:`입력으로 주어지는 초(입력 칸: 3725)를 시·분·초로 바꿔 아래 형식으로 출력하세요.

1시간 2분 5초`,starter:`#include <stdio.h>

int main(void) {
    int total;
    scanf("%d", &total);
    // 시 = total / 3600, 분과 초는 나머지를 이용해 구하세요

    return 0;
}`,stdin:"3725",expected:"1시간 2분 5초",hint:"분은 (total % 3600) / 60, 초는 total % 60 이에요."},summary:["정수 나눗셈은 소수점을 버리고, %는 나머지를 준다","x++, x += 5 같은 줄임 표현을 익힌다","비교 결과는 1(참) 또는 0(거짓), && || ! 로 조합한다"]},{id:"ch05",title:"조건문",subtitle:"갈림길에서 선택하기",color:"#7c5cd6",goals:["if와 if-else로 흐름을 나눌 수 있다","else if 사다리로 구간을 판정할 수 있다","switch와 삼항 연산자를 상황에 맞게 쓴다"],slides:[{title:"if: 조건이 참일 때만",bullets:["if (조건) { ... } — 조건이 참(0이 아님)일 때 실행돼요","else를 붙이면 거짓일 때의 길도 만들 수 있어요","실행할 문장이 하나여도 { }를 쓰는 습관이 안전해요","조건 안의 ==와 =를 꼭 구분하세요"],diagram:"branch",code:{title:"합격 판정",stdin:"72",code:`#include <stdio.h>

int main(void) {
    int score;
    printf("점수를 입력하세요: ");
    scanf("%d", &score);
    if (score >= 60) {
        printf("합격입니다!\\n");
    } else {
        printf("조금만 더 힘내요.\\n");
    }
    return 0;
}`}},{title:"else if 사다리",bullets:["위에서부터 검사해 처음 참인 구간만 실행돼요","구간 순서를 큰 값부터(또는 작은 값부터) 정렬하세요","마지막 else는 '그 외 전부'를 받아요","학점, 등급, 요금 구간 판정에 딱이에요"],code:{title:"학점 계산",stdin:"87",code:`#include <stdio.h>

int main(void) {
    int score;
    scanf("%d", &score);
    if (score >= 90)      printf("A학점\\n");
    else if (score >= 80) printf("B학점\\n");
    else if (score >= 70) printf("C학점\\n");
    else if (score >= 60) printf("D학점\\n");
    else                  printf("F학점\\n");
    return 0;
}`},cici:"사다리는 위에서부터 한 칸씩! 87점은 90 구간을 지나 80 구간에서 멈춰."},{title:"switch: 값으로 고르기",bullets:["정수·문자 값에 따라 case로 점프해요","각 case 끝에는 break를 잊지 마세요","break가 없으면 다음 case까지 흘러내려요","default는 맞는 case가 없을 때 실행돼요"],code:{title:"요일 메뉴",stdin:"3",code:`#include <stdio.h>

int main(void) {
    int day;
    scanf("%d", &day);
    switch (day) {
        case 1: printf("월요일: 국밥\\n"); break;
        case 2: printf("화요일: 비빔밥\\n"); break;
        case 3: printf("수요일: 돈가스\\n"); break;
        default: printf("오늘은 자유 메뉴\\n"); break;
    }
    return 0;
}`}},{title:"삼항 연산자 ? :",bullets:["조건 ? 참일 때 값 : 거짓일 때 값","짧은 선택을 한 줄로 표현해요","예: int max = (a > b) ? a : b;","길어지면 if-else가 더 읽기 쉬워요"],code:{title:"큰 수 고르기",code:`#include <stdio.h>

int main(void) {
    int a = 12, b = 25;
    int max = (a > b) ? a : b;
    printf("큰 수는 %d\\n", max);
    printf("%d는 %s입니다.\\n", a, (a % 2 == 0) ? "짝수" : "홀수");
    return 0;
}`}}],ciciDetail:{title:"씨씨의 상세 설명: 조건문은 프로그램의 판단력",pose:"point",paragraphs:["지금까지의 프로그램은 항상 같은 길만 걸었어요. 조건문이 생기면 입력에 따라 다른 행동을 하는, 진짜 '판단하는' 프로그램이 돼요. 게임의 승패, 로그인 성공 여부, 요금 계산이 전부 조건문의 조합이죠.","자주 하는 실수 두 가지: 첫째, if (score = 60)처럼 =를 쓰면 대입이 일어나 조건이 항상 참(60)이 돼요. 둘째, else if 사다리에서 구간 순서를 섞으면 도달할 수 없는 구간이 생겨요. 예를 들어 score >= 60을 먼저 검사하면 90점도 거기서 걸려 A학점에 영영 못 가요.","switch는 '값이 딱 떨어지는 경우'에, if-else는 '범위나 복합 조건'에 강해요. 상황에 맞는 도구를 고르는 눈을 길러 보세요."]},example:{title:"예제: 놀이기구 탑승 검사",desc:"키와 나이를 바꿔 입력해 보세요. &&로 두 조건을 동시에 검사합니다.",stdin:"135 9",code:`#include <stdio.h>

int main(void) {
    int height, age;
    printf("키(cm)와 나이를 입력하세요: ");
    scanf("%d %d", &height, &age);
    if (height >= 130 && age >= 8) {
        printf("탑승할 수 있어요!\\n");
    } else {
        printf("아쉽지만 다음에 만나요.\\n");
    }
    return 0;
}`},exercise:{title:"실습 5: 윤년 판정기",task:'입력으로 주어지는 연도(입력 칸: 2024)가 윤년이면 "윤년", 아니면 "평년"을 출력하세요. 윤년 규칙: 4로 나누어떨어지고, 100으로는 나누어떨어지지 않거나, 400으로 나누어떨어지는 해.',starter:`#include <stdio.h>

int main(void) {
    int year;
    scanf("%d", &year);
    // 윤년 조건을 if로 검사하세요

    return 0;
}`,stdin:"2024",expected:"윤년",hint:"조건은 (year % 4 == 0 && year % 100 != 0) || year % 400 == 0 이에요."},summary:["if-else로 참과 거짓의 길을 나눈다","else if 사다리는 위에서부터 처음 참인 구간만 실행","switch는 break를 잊지 말고, 짧은 선택은 삼항 연산자"]},{id:"ch06",title:"반복문",subtitle:"같은 일을 지치지 않고",color:"#e0567a",image:"carousel",goals:["for문으로 횟수가 정해진 반복을 만든다","while과 do-while의 차이를 안다","break와 continue로 흐름을 조절한다"],slides:[{title:"for: 횟수가 정해진 반복",bullets:["for (시작; 조건; 증감) { ... } 세 칸이 한 세트예요","예: for (int i = 1; i <= 5; i++) — 1부터 5까지","i는 반복 횟수를 세는 카운터예요","회전목마처럼 정해진 바퀴 수를 돌아요"],image:"carousel",code:{title:"1부터 5까지 세기",code:`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        printf("%d번째 바퀴\\n", i);
    }
    printf("회전목마 종료!\\n");
    return 0;
}`}},{title:"누적 합 구하기",bullets:["sum = 0으로 시작해 매 바퀴 값을 더해요","sum += i; 는 sum = sum + i; 와 같아요","곱셈 누적은 1부터 시작해야 해요 (0이면 계속 0)","개수 세기, 평균 구하기의 기본 패턴이에요"],diagram:"loop",code:{title:"1부터 10까지 합",code:`#include <stdio.h>

int main(void) {
    int sum = 0;
    for (int i = 1; i <= 10; i++) {
        sum += i;
    }
    printf("합계: %d\\n", sum);
    return 0;
}`}},{title:"while과 do-while",bullets:["while: 조건을 먼저 보고, 참일 때만 반복해요","do-while: 일단 한 번 실행하고 조건을 봐요","횟수를 모를 때(입력 종료까지 등) while이 어울려요","조건이 영원히 참이면 무한 반복! 탈출구를 챙기세요"],code:{title:"카운트다운",code:`#include <stdio.h>

int main(void) {
    int n = 5;
    while (n > 0) {
        printf("%d...\\n", n);
        n--;
    }
    printf("발사!\\n");
    return 0;
}`},cici:"while문 안에서 조건을 바꾸는 문장(n--)을 빼먹으면 영원히 돌아. 무한 반복은 Ctrl+C로 멈추지만, 이 강좌에서는 시간 초과로 중단돼!"},{title:"break와 continue",bullets:["break: 반복문을 즉시 빠져나와요","continue: 이번 바퀴만 건너뛰고 다음으로 가요","찾는 값을 발견하면 break로 일찍 끝낼 수 있어요","중첩 반복문에서는 가장 안쪽만 빠져나와요"],code:{title:"홀수만 출력하다 멈추기",code:`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 20; i++) {
        if (i % 2 == 0) continue;  // 짝수는 건너뛰기
        if (i > 9) break;          // 9를 넘으면 종료
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`}},{title:"중첩 반복문: 구구단",bullets:["반복문 안에 반복문을 넣을 수 있어요","바깥이 한 바퀴 돌 때 안쪽은 전부 돌아요","표, 격자, 별 찍기 패턴의 기본이에요","안쪽 카운터는 바깥과 다른 이름을 쓰세요 (i, j)"],code:{title:"구구단 2단~4단",code:`#include <stdio.h>

int main(void) {
    for (int dan = 2; dan <= 4; dan++) {
        for (int i = 1; i <= 9; i++) {
            printf("%d x %d = %2d  ", dan, i, dan * i);
        }
        printf("\\n");
    }
    return 0;
}`}}],ciciDetail:{title:"씨씨의 상세 설명: 반복문 선택 가이드",pose:"think",paragraphs:["횟수가 정해져 있으면 for, 조건이 핵심이면 while, 최소 한 번은 실행해야 하면 do-while을 고르세요. 메뉴를 보여주고 선택을 받는 프로그램은 do-while의 대표 사례예요. 일단 메뉴를 띄워야 하니까요.","반복문을 짤 때는 세 가지를 점검하세요. 시작값이 맞는가, 종료 조건이 맞는가, 카운터가 조건을 향해 움직이는가. 특히 i <= 10과 i < 10의 차이(포함 여부)는 '하나 차이 오류(off-by-one)'의 단골 원인이에요.","누적 변수(sum, count, max)는 반복문 밖에서 초기화하고, 안에서 갱신하고, 끝난 뒤 사용해요. 이 패턴 하나면 합계, 평균, 최대값, 개수 세기가 전부 해결돼요."]},example:{title:"예제: 별 삼각형 찍기",desc:"입력 칸의 숫자를 바꿔 크기를 조절해 보세요. 중첩 반복문의 대표 패턴입니다.",stdin:"5",code:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}`},exercise:{title:"실습 6: 팩토리얼 계산",task:`입력으로 주어지는 정수 n(입력 칸: 5)에 대해 n! (1부터 n까지의 곱)을 아래 형식으로 출력하세요.

5! = 120`,starter:`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int fact = 1;
    // 반복문으로 1부터 n까지 곱하세요

    printf("%d! = %d\\n", n, fact);
    return 0;
}`,stdin:"5",expected:"5! = 120",hint:"for (int i = 1; i <= n; i++) fact *= i; 가 핵심이에요."},summary:["for는 시작·조건·증감 세 칸, while은 조건 중심","누적 변수는 밖에서 초기화, 안에서 갱신","break는 탈출, continue는 이번 바퀴 건너뛰기"]},{id:"ch07",title:"배열과 문자열",subtitle:"기차처럼 이어진 상자들",color:"#2f9e6e",image:"train",goals:["배열을 선언하고 인덱스로 접근할 수 있다","반복문으로 배열 전체를 순회할 수 있다","문자열과 '\\0', string.h 함수를 안다"],slides:[{title:"배열: 같은 상자의 기차",bullets:["int scores[5]; — 정수 상자 5개가 한 줄로 이어져요","번호(인덱스)는 0부터 시작해요: scores[0] ~ scores[4]","선언과 초기화: int scores[5] = {90, 85, 77, 92, 88};","범위를 벗어난 인덱스는 위험한 오류의 원인이에요"],diagram:"array",image:"train",cici:"기차 칸 번호가 0번부터 시작한다는 것만 기억하면 배열은 쉬워!"},{title:"반복문으로 순회하기",bullets:["for (int i = 0; i < 5; i++) 로 모든 칸을 방문해요","합계, 평균, 최대값을 한 바퀴로 구할 수 있어요","칸 수는 sizeof(scores)/sizeof(scores[0])로 계산해요","i < 5 처럼 '<'를 쓰는 것이 관례예요 (0부터니까)"],code:{title:"점수 통계",code:`#include <stdio.h>

int main(void) {
    int scores[5] = {90, 85, 77, 92, 88};
    int sum = 0, max = scores[0];
    for (int i = 0; i < 5; i++) {
        sum += scores[i];
        if (scores[i] > max) max = scores[i];
    }
    printf("합계 %d, 평균 %.1f, 최고 %d\\n",
           sum, (double)sum / 5, max);
    return 0;
}`}},{title:"문자열은 문자 배열 + \\0",bullets:[`char word[] = "cat"; 은 'c','a','t','\\0' 네 칸이에요`,"\\0(널 문자)이 문자열의 끝을 표시해요","%s는 \\0을 만날 때까지 출력해요","한글 한 글자는 UTF-8에서 보통 3바이트를 차지해요"],diagram:"string",code:{title:"문자열 해부",code:`#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "cat";
    printf("문자열: %s\\n", word);
    printf("길이: %zu, 배열 크기: %zu\\n", strlen(word), sizeof(word));
    printf("첫 글자: %c, 마지막 글자: %c\\n", word[0], word[2]);
    word[0] = 'b';
    printf("바꾸면: %s\\n", word);
    return 0;
}`}},{title:"string.h 도구 상자",bullets:["strlen(s): 문자열 길이 (\\0 제외)","strcpy(dst, src): 문자열 복사","strcat(dst, src): 뒤에 이어 붙이기","strcmp(a, b): 같으면 0을 반환해요 (== 아님!)"],code:{title:"문자열 다루기",code:`#include <stdio.h>
#include <string.h>

int main(void) {
    char msg[30] = "안녕";
    strcat(msg, ", C언어!");
    printf("%s (길이 %zu)\\n", msg, strlen(msg));
    if (strcmp(msg, "안녕, C언어!") == 0) {
        printf("같은 문자열이에요.\\n");
    }
    return 0;
}`}},{title:"2차원 배열: 표 만들기",bullets:["int grid[2][3]; — 행 2개, 열 3개의 표예요","grid[행][열] 순서로 접근해요","중첩 반복문으로 전체를 순회해요","게임판, 이미지 픽셀, 행렬 계산에 쓰여요"],code:{title:"좌석표 출력",code:`#include <stdio.h>

int main(void) {
    int seats[2][3] = {{1, 0, 1}, {0, 1, 1}};
    for (int r = 0; r < 2; r++) {
        for (int c = 0; c < 3; c++) {
            printf("%s ", seats[r][c] ? "■" : "□");
        }
        printf("\\n");
    }
    return 0;
}`}}],ciciDetail:{title:"씨씨의 상세 설명: 인덱스가 0부터인 이유",pose:"point",paragraphs:["배열 이름은 첫 칸의 주소를 가리켜요. scores[i]는 사실 '첫 칸 주소에서 i칸만큼 떨어진 곳'이라는 뜻이라, 첫 칸은 0칸 떨어져 있으니 인덱스가 0인 거예요. 포인터 챕터에서 이 그림이 완성돼요.","C는 인덱스 범위를 검사하지 않아요. scores[5]나 scores[100]에 써도 컴파일은 되지만, 남의 메모리를 건드려 프로그램이 죽거나 이상하게 동작할 수 있어요. 그래서 반복 조건 i < 칸수 를 지키는 습관이 정말 중요해요.","문자열 비교에 ==를 쓰면 주소끼리 비교하게 돼서 항상 다르다고 나와요. strcmp가 0을 반환하는지 확인하는 것이 올바른 방법이에요. 초보자가 가장 많이 틀리는 부분 중 하나랍니다."]},example:{title:"예제: 거꾸로 출력하기",desc:"배열을 뒤에서부터 순회하면 역순 출력이 됩니다. 문자열도 같은 원리예요.",code:`#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "programming";
    int len = strlen(word);
    printf("원본: %s\\n", word);
    printf("역순: ");
    for (int i = len - 1; i >= 0; i--) {
        printf("%c", word[i]);
    }
    printf("\\n");
    return 0;
}`},exercise:{title:"실습 7: 최솟값 찾기",task:`배열 {42, 17, 88, 5, 63}에서 가장 작은 값을 찾아 아래 형식으로 출력하세요.

최솟값: 5`,starter:`#include <stdio.h>

int main(void) {
    int nums[5] = {42, 17, 88, 5, 63};
    int min = nums[0];
    // 반복문으로 더 작은 값을 찾으세요

    printf("최솟값: %d\\n", min);
    return 0;
}`,stdin:"",expected:"최솟값: 5",hint:"if (nums[i] < min) min = nums[i]; 를 반복문 안에 넣으세요."},summary:["배열 인덱스는 0부터, 범위를 벗어나면 위험하다","문자열은 \\0으로 끝나는 문자 배열이다","길이·복사·비교는 string.h의 strlen, strcpy, strcmp"]},{id:"ch08",title:"함수",subtitle:"자판기처럼 재사용하기",color:"#c2517d",image:"vending",goals:["함수를 정의하고 호출할 수 있다","매개변수와 반환값의 흐름을 안다","지역 변수와 재귀의 개념을 이해한다"],slides:[{title:"함수는 자판기",bullets:["재료(매개변수)를 넣으면 결과(반환값)가 나와요","한 번 만들어 두면 몇 번이고 다시 쓸 수 있어요","큰 프로그램을 작은 부품으로 나누는 핵심 기술이에요","printf, scanf도 남이 만든 함수예요"],image:"vending",diagram:"function"},{title:"함수 정의하고 호출하기",bullets:["반환형 이름(매개변수) { ... return 값; }","호출하면 실행 흐름이 함수로 점프했다 돌아와요","반환값이 없으면 void라고 적어요","main보다 아래에 정의하면 위에 선언(원형)이 필요해요"],code:{title:"제곱 함수",code:`#include <stdio.h>

int square(int x) {
    return x * x;
}

void greet(void) {
    printf("함수 세계에 온 걸 환영해요!\\n");
}

int main(void) {
    greet();
    printf("5의 제곱: %d\\n", square(5));
    printf("9의 제곱: %d\\n", square(9));
    return 0;
}`},cici:"자판기에 동전을 넣듯 square(5)라고 부르면 25가 툭 떨어져!"},{title:"값 복사 전달",bullets:["매개변수는 원본의 복사본이에요","함수 안에서 바꿔도 호출한 쪽 변수는 그대로예요","원본을 바꾸려면 주소(포인터)를 넘겨야 해요 — 다음 챕터!","지역 변수는 함수 안에서만 살아 있어요"],code:{title:"복사본 실험",code:`#include <stdio.h>

void tryChange(int x) {
    x = 999;
    printf("함수 안 x = %d\\n", x);
}

int main(void) {
    int a = 10;
    tryChange(a);
    printf("main의 a = %d (그대로!)\\n", a);
    return 0;
}`}},{title:"재귀: 자기 자신을 부르기",bullets:["함수가 자기 자신을 호출하는 기법이에요","반드시 멈추는 조건(기저 조건)이 있어야 해요","팩토리얼, 피보나치, 폴더 탐색에 쓰여요","멈추지 않으면 스택이 넘쳐 프로그램이 죽어요"],code:{title:"재귀 팩토리얼",code:`#include <stdio.h>

int factorial(int n) {
    if (n <= 1) return 1;          // 멈추는 조건
    return n * factorial(n - 1);   // 자기 자신 호출
}

int main(void) {
    printf("5! = %d\\n", factorial(5));
    printf("7! = %d\\n", factorial(7));
    return 0;
}`}}],ciciDetail:{title:"씨씨의 상세 설명: 좋은 함수의 조건",pose:"think",paragraphs:["좋은 함수는 한 가지 일만 하고, 이름만 봐도 하는 일을 알 수 있어요. calculateAverage, printReport처럼 동사로 시작하는 이름이 관례예요. 함수가 길어지면 더 작은 함수로 쪼갤 신호예요.","지역 변수는 함수가 호출될 때 생기고 반환될 때 사라져요. 그래서 서로 다른 함수가 같은 이름의 변수를 써도 충돌하지 않죠. 반대로 함수 밖에 선언하는 전역 변수는 어디서든 접근할 수 있지만, 누가 바꿨는지 추적하기 어려워 남용하면 코드가 엉켜요.","재귀는 '큰 문제를 같은 모양의 작은 문제로 줄이는' 사고방식이에요. factorial(5) = 5 × factorial(4)처럼요. 기저 조건까지 줄어들면 거꾸로 곱해지며 답이 완성돼요. 반복문으로 바꿀 수 있는 경우도 많으니, 읽기 쉬운 쪽을 고르면 돼요."]},example:{title:"예제: 평균 계산 함수",desc:"배열과 개수를 넘겨 평균을 구합니다. 배열을 함수에 넘기는 패턴을 눈여겨보세요.",code:`#include <stdio.h>

double average(int arr[], int count) {
    int sum = 0;
    for (int i = 0; i < count; i++) {
        sum += arr[i];
    }
    return (double)sum / count;
}

int main(void) {
    int scores[4] = {80, 92, 76, 88};
    printf("평균: %.1f점\\n", average(scores, 4));
    return 0;
}`},exercise:{title:"실습 8: 절댓값 함수",task:`정수를 받아 절댓값을 반환하는 함수 absValue를 완성하고, 아래 형식으로 출력하세요.

-7의 절댓값: 7
3의 절댓값: 3`,starter:`#include <stdio.h>

int absValue(int x) {
    // x가 음수면 -x, 아니면 x를 반환하세요

}

int main(void) {
    printf("-7의 절댓값: %d\\n", absValue(-7));
    printf("3의 절댓값: %d\\n", absValue(3));
    return 0;
}`,stdin:"",expected:`-7의 절댓값: 7
3의 절댓값: 3`,hint:"return (x < 0) ? -x : x; 한 줄이면 충분해요."},summary:["함수는 매개변수를 받아 반환값을 돌려주는 부품이다","매개변수는 복사본이라 원본은 바뀌지 않는다","재귀에는 반드시 멈추는 조건이 필요하다"]},{id:"ch09",title:"포인터",subtitle:"보물 지도의 주소 읽기",color:"#8a5a2b",image:"map",goals:["&(주소)와 *(역참조)를 구분해 쓸 수 있다","포인터로 원본 변수의 값을 바꿀 수 있다","포인터와 배열의 관계를 설명할 수 있다"],slides:[{title:"주소라는 개념",bullets:["모든 변수는 메모리 어딘가에 주소(번지)를 가져요","&변수 는 그 변수의 주소를 알려줘요","포인터 변수는 주소를 저장하는 상자예요","int *p = &age; — p에 age의 주소를 담아요"],image:"map",diagram:"pointer",cici:"보물이 묻힌 곳의 지도 좌표가 포인터야. 좌표만 있으면 찾아가서 꺼낼 수 있지!"},{title:"역참조: 주소로 찾아가기",bullets:["*p 는 p가 가리키는 곳의 값을 뜻해요","*p를 읽으면 원본 값, *p에 쓰면 원본이 바뀌어요","선언할 때의 *와 사용할 때의 *는 역할이 달라요","주소 출력은 %p 서식을 써요"],code:{title:"포인터 첫걸음",code:`#include <stdio.h>

int main(void) {
    int age = 17;
    int *p = &age;

    printf("age 값: %d\\n", age);
    printf("*p 값: %d (같은 상자!)\\n", *p);
    *p = 18;
    printf("바꾼 뒤 age: %d\\n", age);
    return 0;
}`}},{title:"함수로 원본 바꾸기: swap",bullets:["주소를 넘기면 함수가 원본 상자를 열 수 있어요","scanf에 &를 붙이던 이유가 바로 이것이에요","두 값 교환(swap)은 임시 변수가 필요해요","포인터가 C의 강력함이자 어려움의 원천이에요"],code:{title:"값 교환하기",code:`#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int x = 3, y = 7;
    printf("교환 전: x=%d, y=%d\\n", x, y);
    swap(&x, &y);
    printf("교환 후: x=%d, y=%d\\n", x, y);
    return 0;
}`}},{title:"포인터와 배열은 친구",bullets:["배열 이름은 첫 칸의 주소와 같아요","arr[i]와 *(arr + i)는 같은 뜻이에요","p++ 하면 다음 칸으로 이동해요 (자료형 크기만큼)","문자열을 한 글자씩 읽을 때 자주 써요"],code:{title:"포인터로 배열 순회",code:`#include <stdio.h>

int main(void) {
    int nums[4] = {10, 20, 30, 40};
    int *p = nums;
    for (int i = 0; i < 4; i++) {
        printf("nums[%d] = %d, *(p+%d) = %d\\n",
               i, nums[i], i, *(p + i));
    }
    return 0;
}`}},{title:"NULL 포인터와 안전 수칙",bullets:["아무것도 가리키지 않는 포인터는 NULL로 초기화해요","NULL을 역참조하면 프로그램이 즉시 죽어요","쓰기 전에 if (p != NULL) 검사가 안전해요","초기화 안 한 포인터는 쓰레기 주소를 가리켜 위험해요"],code:{title:"안전한 포인터",code:`#include <stdio.h>

int main(void) {
    int *p = NULL;
    if (p == NULL) {
        printf("아직 가리키는 곳이 없어요.\\n");
    }
    int value = 42;
    p = &value;
    printf("이제 *p = %d\\n", *p);
    return 0;
}`}}],ciciDetail:{title:"씨씨의 상세 설명: 포인터, 왜 배워야 할까?",pose:"point",paragraphs:["포인터는 C의 심장이에요. scanf의 &, 배열의 동작, 문자열 처리, 동적 메모리, 파일 포인터까지 전부 포인터로 연결돼요. 이 챕터를 넘기면 C 코드가 갑자기 투명하게 보이기 시작해요.","핵심은 두 기호의 짝이에요. &는 '주소를 내놔', *는 '그 주소로 찾아가'. &age로 얻은 주소를 p에 담고, *p로 찾아가면 age 상자 그 자체를 만지는 거예요. 복사본이 아니라 원본이죠.","위험한 만큼 규칙을 지키세요. 선언하면 바로 초기화하고(NULL이라도), 역참조 전에 유효한지 확인하고, 배열 범위를 벗어나지 않기. 이 세 가지만 지켜도 포인터 사고의 대부분을 막을 수 있어요."]},example:{title:"예제: 포인터로 최대값 찾기",desc:"포인터를 이동시키며 배열을 훑습니다. p++가 다음 칸으로 가는 것을 확인해 보세요.",code:`#include <stdio.h>

int main(void) {
    int nums[5] = {42, 17, 88, 5, 63};
    int *p = nums;
    int max = *p;
    for (int i = 0; i < 5; i++) {
        if (*p > max) max = *p;
        p++;
    }
    printf("최댓값: %d\\n", max);
    return 0;
}`},exercise:{title:"실습 9: 포인터로 두 배 만들기",task:`포인터를 이용해 변수 value의 값을 두 배로 바꾸는 함수 doubleIt을 완성하고 아래 형식으로 출력하세요.

원래 값: 21
두 배 값: 42`,starter:`#include <stdio.h>

void doubleIt(int *p) {
    // *p를 이용해 원본 값을 두 배로 만드세요

}

int main(void) {
    int value = 21;
    printf("원래 값: %d\\n", value);
    doubleIt(&value);
    printf("두 배 값: %d\\n", value);
    return 0;
}`,stdin:"",expected:`원래 값: 21
두 배 값: 42`,hint:"*p = *p * 2; 또는 *p *= 2; 라고 쓰면 돼요."},summary:["&는 주소, *는 그 주소의 값(역참조)","주소를 넘기면 함수가 원본을 바꿀 수 있다","배열 이름은 첫 칸 주소, arr[i] == *(arr + i)"]},{id:"ch10",title:"구조체",subtitle:"도시락처럼 묶어서 관리하기",color:"#b3541e",image:"bento",goals:["struct로 관련 데이터를 묶을 수 있다","멤버 접근 연산자 . 과 -> 를 구분한다","구조체 배열로 여러 개를 관리할 수 있다"],slides:[{title:"구조체: 나만의 자료형",bullets:["서로 다른 자료형을 한 묶음으로 만들어요","학생 = 이름 + 나이 + 점수 처럼요","struct Student { char name[20]; int age; int score; };","도시락 칸칸이 반찬이 나뉜 모습을 떠올리세요"],image:"bento",diagram:"struct"},{title:"구조체 변수 사용하기",bullets:['struct Student s = {"씨씨", 17, 95}; 로 초기화해요',"멤버 접근은 점 연산자: s.age, s.score","typedef를 쓰면 struct를 생략하고 짧게 쓸 수 있어요","구조체끼리 대입하면 전체가 복사돼요"],code:{title:"학생 구조체",code:`#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int age;
    int score;
} Student;

int main(void) {
    Student s;
    strcpy(s.name, "씨씨");
    s.age = 17;
    s.score = 95;
    printf("%s (%d살) 점수: %d\\n", s.name, s.age, s.score);
    return 0;
}`},cici:"이름, 나이, 점수를 따로 들고 다니지 말고 도시락 하나에 담아 다니자!"},{title:"구조체 배열",bullets:["Student class[3]; 처럼 여러 명을 한 줄로 세워요","반복문으로 전체 명단을 처리할 수 있어요","성적 관리, 주소록, 게임 캐릭터 목록의 기본이에요","정렬과 검색도 구조체 배열 위에서 이뤄져요"],code:{title:"우리 반 명단",code:`#include <stdio.h>

typedef struct {
    char name[20];
    int score;
} Student;

int main(void) {
    Student cls[3] = {{"민준", 88}, {"서연", 95}, {"지호", 76}};
    int sum = 0;
    for (int i = 0; i < 3; i++) {
        printf("%s: %d점\\n", cls[i].name, cls[i].score);
        sum += cls[i].score;
    }
    printf("평균: %.1f점\\n", (double)sum / 3);
    return 0;
}`}},{title:"구조체 포인터와 ->",bullets:["구조체 주소를 넘기면 복사 없이 원본을 다뤄요","포인터로 멤버에 접근할 때는 -> 를 써요","p->score 는 (*p).score 의 줄임말이에요","함수에 구조체를 넘길 때의 표준 방식이에요"],code:{title:"점수 올려주기",code:`#include <stdio.h>

typedef struct {
    char name[20];
    int score;
} Student;

void bonus(Student *s, int point) {
    s->score += point;
}

int main(void) {
    Student s = {"씨씨", 90};
    bonus(&s, 5);
    printf("%s의 점수: %d\\n", s.name, s.score);
    return 0;
}`}}],ciciDetail:{title:"씨씨의 상세 설명: 구조체가 여는 세계",pose:"think",paragraphs:["구조체는 '데이터를 의미 단위로 묶는' 첫걸음이에요. 이름 배열, 나이 배열, 점수 배열을 따로 관리하면 순서가 어긋나는 순간 데이터가 엉키지만, 구조체로 묶으면 학생 한 명이 하나의 덩어리로 움직여요.","이 개념이 발전하면 객체지향 프로그래밍의 클래스가 돼요. C++의 class는 구조체에 함수를 더한 것이죠. 그래서 구조체를 이해하면 다른 언어의 객체 개념도 자연스럽게 이어져요.","구조체를 함수에 값으로 넘기면 전체가 복사돼요. 멤버가 많으면 복사 비용이 커지니, 보통은 포인터로 넘기고 -> 로 접근해요. 바꾸지 않을 때는 const Student *s 처럼 const를 붙여 안전하게 만드는 습관도 좋아요."]},example:{title:"예제: 가장 높은 점수 찾기",desc:"구조체 배열을 순회하며 최고 점수 학생을 찾습니다.",code:`#include <stdio.h>

typedef struct {
    char name[20];
    int score;
} Student;

int main(void) {
    Student cls[4] = {{"민준", 88}, {"서연", 95}, {"지호", 76}, {"하은", 91}};
    int best = 0;
    for (int i = 1; i < 4; i++) {
        if (cls[i].score > cls[best].score) best = i;
    }
    printf("최고 점수: %s (%d점)\\n", cls[best].name, cls[best].score);
    return 0;
}`},exercise:{title:"실습 10: 책 구조체",task:`제목(title)과 가격(price)을 가진 Book 구조체를 이용해 "C언어 입문" 25000원인 책을 만들고 아래 형식으로 출력하세요.

제목: C언어 입문
가격: 25000원`,starter:`#include <stdio.h>
#include <string.h>

typedef struct {
    char title[30];
    int price;
} Book;

int main(void) {
    Book b;
    // strcpy로 제목을 넣고 가격을 대입하세요

    // 출력하세요
    return 0;
}`,stdin:"",expected:`제목: C언어 입문
가격: 25000원`,hint:'strcpy(b.title, "C언어 입문"); b.price = 25000; 순서로 채우면 돼요.'},summary:["struct는 서로 다른 자료형을 하나의 묶음으로 만든다","멤버 접근은 . , 포인터로는 ->","구조체 배열 + 반복문이 데이터 관리의 기본 패턴"]},{id:"ch11",title:"파일 입출력",subtitle:"프로그램이 끝나도 남는 기록",color:"#5b7a99",goals:["fopen의 모드 r, w, a를 구분한다","fprintf와 fscanf로 파일을 읽고 쓴다","파일 열기 실패를 검사하는 습관을 들인다"],slides:[{title:"왜 파일이 필요할까?",bullets:["변수는 프로그램이 끝나면 사라져요","파일에 저장하면 다음 실행에서도 이어 쓸 수 있어요","게임 세이브, 설정, 로그가 전부 파일이에요","FILE * 포인터로 파일을 다뤄요"],diagram:"file",cici:"메모리는 칠판, 파일은 공책이야. 지워지면 안 되는 건 공책에 적어 두자!"},{title:"파일 열고 쓰기",bullets:['FILE *fp = fopen("memo.txt", "w"); — 쓰기 모드','"w"는 새로 쓰기(기존 내용 삭제), "a"는 이어 쓰기',"fprintf(fp, ...)는 printf와 같은 방식으로 써요","다 쓰면 fclose(fp); 로 반드시 닫아요"],code:{title:"메모 저장하기",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("memo.txt", "w");
    if (fp == NULL) {
        printf("파일을 열 수 없어요.\\n");
        return 1;
    }
    fprintf(fp, "오늘 배운 것: 파일 입출력\\n");
    fprintf(fp, "점수: %d점\\n", 95);
    fclose(fp);
    printf("저장 완료!\\n");
    return 0;
}`}},{title:"파일 읽어오기",bullets:['"r" 모드는 읽기 전용이에요',"fgets(버퍼, 크기, fp)로 한 줄씩 읽어요","더 읽을 게 없으면 fgets가 NULL을 반환해요","숫자만 읽을 때는 fscanf를 써요"],code:{title:"쓰고 다시 읽기",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("diary.txt", "w");
    fprintf(fp, "첫째 줄 일기\\n둘째 줄 일기\\n");
    fclose(fp);

    fp = fopen("diary.txt", "r");
    char line[100];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("읽음: %s", line);
    }
    fclose(fp);
    return 0;
}`}},{title:"안전 수칙 세 가지",bullets:["fopen 결과가 NULL인지 항상 검사하세요","열었으면 반드시 fclose로 닫으세요",'"w" 모드는 기존 파일을 지우니 조심하세요',"읽기 모드에서 없는 파일을 열면 NULL이 돌아와요"],code:{title:"없는 파일 열기",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("없는파일.txt", "r");
    if (fp == NULL) {
        printf("파일이 없어요. 새로 시작합니다.\\n");
        return 0;
    }
    fclose(fp);
    return 0;
}`}}],ciciDetail:{title:"씨씨의 상세 설명: 버퍼와 fclose의 비밀",pose:"point",paragraphs:["fprintf로 쓴 내용은 곧바로 디스크에 가지 않고 버퍼라는 임시 공간에 모였다가 한꺼번에 기록돼요. fclose는 버퍼를 비우고 파일을 정리하는 마무리 작업이라, 닫지 않으면 마지막 내용이 사라질 수 있어요.","표준 입출력도 사실 파일이에요. stdin(키보드), stdout(화면), stderr(오류 화면)는 처음부터 열려 있는 FILE 포인터죠. printf는 stdout에 쓰는 fprintf의 줄임말인 셈이에요.","이 강좌의 실행 환경에서도 파일 쓰기와 읽기가 실제로 동작해요. 다만 실행이 끝나면 파일은 사라지니, 쓰고 바로 읽는 방식으로 연습하면 돼요. 내 컴퓨터에서 실행하면 파일이 실제로 남는 것을 확인할 수 있어요."]},example:{title:"예제: 점수 저장하고 불러오기",desc:"숫자를 파일에 쓰고 fscanf로 다시 읽어 평균을 구합니다.",code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("scores.txt", "w");
    fprintf(fp, "80 92 76 88\\n");
    fclose(fp);

    fp = fopen("scores.txt", "r");
    int sum = 0, value;
    for (int i = 0; i < 4; i++) {
        fscanf(fp, "%d", &value);
        sum += value;
    }
    fclose(fp);
    printf("불러온 점수 평균: %.1f\\n", (double)sum / 4);
    return 0;
}`},exercise:{title:"실습 11: 한 줄 메모장",task:`"C언어 공부 중"이라는 문장을 note.txt 파일에 쓰고, 다시 읽어서 아래 형식으로 출력하세요.

메모: C언어 공부 중`,starter:`#include <stdio.h>

int main(void) {
    // 1) "w" 모드로 열어 문장을 쓰고 닫으세요

    // 2) "r" 모드로 열어 fgets로 읽고 출력하세요

    return 0;
}`,stdin:"",expected:"메모: C언어 공부 중",hint:'쓸 때 줄바꿈을 넣지 않으면 읽은 문자열에도 줄바꿈이 없어요. printf("메모: %s\\n", line); 로 출력하세요.'},summary:["fopen 모드: r 읽기, w 새로 쓰기, a 이어 쓰기","fprintf/fscanf/fgets로 쓰고 읽고, fclose로 닫는다","열기 실패(NULL) 검사는 필수 습관"]},{id:"ch12",title:"동적 메모리와 마무리",subtitle:"malloc, 전처리기, 종합 프로젝트",color:"#0e7c86",image:"hero",goals:["malloc과 free로 메모리를 빌리고 반납한다","#define과 헤더 파일의 역할을 안다","지금까지 배운 것을 종합 프로젝트로 엮는다"],slides:[{title:"실행 중에 정해지는 크기",bullets:["배열 크기는 보통 컴파일할 때 정해져요","학생 수가 실행 중에 정해지면 어떻게 할까요?","malloc은 힙(heap) 영역에서 메모리를 빌려줘요","#include <stdlib.h> 가 필요해요"],diagram:"heap",cici:"필요한 만큼만 빌리고, 다 쓰면 꼭 반납하기! 도서관 책이랑 똑같아."},{title:"malloc과 free",bullets:["int *arr = malloc(sizeof(int) * n); — n칸 빌리기","빌린 메모리는 배열처럼 arr[i]로 써요","다 쓰면 free(arr); 로 반납해요","반납을 잊으면 메모리 누수(leak)가 생겨요"],code:{title:"크기를 입력받아 배열 만들기",stdin:"4",code:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    free(arr);
    return 0;
}`}},{title:"전처리기: #으로 시작하는 명령",bullets:["#include: 다른 파일의 내용을 가져와요","#define MAX 100: 이름에 값을 붙이는 매크로예요","컴파일 전에 먼저 처리돼서 '전'처리기예요","함수 선언을 모아 둔 것이 헤더 파일(.h)이에요"],code:{title:"매크로 활용",code:`#include <stdio.h>
#define MAX_SCORE 100
#define SQUARE(x) ((x) * (x))

int main(void) {
    printf("만점: %d점\\n", MAX_SCORE);
    printf("7의 제곱: %d\\n", SQUARE(7));
    return 0;
}`}},{title:"종합 프로젝트: 성적 관리",bullets:["구조체 + 배열 + 함수 + 반복문이 한자리에 모여요","입력, 계산, 출력을 함수로 나누면 읽기 쉬워요","아래 예제를 실행하고 기능을 하나 더 붙여 보세요","여기까지 왔다면 C의 뼈대는 완성된 거예요!"],code:{title:"미니 성적 관리",code:`#include <stdio.h>

typedef struct {
    char name[20];
    int score;
} Student;

double average(Student cls[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) sum += cls[i].score;
    return (double)sum / n;
}

int main(void) {
    Student cls[3] = {{"민준", 88}, {"서연", 95}, {"지호", 76}};
    for (int i = 0; i < 3; i++) {
        printf("%s: %d점 (%s)\\n", cls[i].name, cls[i].score,
               cls[i].score >= 80 ? "우수" : "노력");
    }
    printf("반 평균: %.1f점\\n", average(cls, 3));
    return 0;
}`}}],ciciDetail:{title:"씨씨의 상세 설명: 스택과 힙, 그리고 다음 단계",pose:"cheer",paragraphs:["지역 변수는 스택(stack) 영역에 살다가 함수가 끝나면 자동으로 사라져요. malloc으로 빌린 힙(heap) 메모리는 free할 때까지 남아 있어서, 함수 밖으로 데이터를 건네거나 크기가 변하는 자료구조(연결 리스트, 트리)를 만들 때 쓰여요.","대신 책임도 따라와요. 빌린 메모리를 반납하지 않으면 누수, 반납한 뒤 또 쓰면 오류, 두 번 반납해도 오류예요. 'malloc 한 번에 free 한 번' 짝을 맞추는 습관이 중요해요.","이제 여러분은 변수, 조건, 반복, 배열, 함수, 포인터, 구조체, 파일, 동적 메모리까지 C의 전체 지도를 한 바퀴 돌았어요. 다음 단계로는 작은 프로젝트(주소록, 가계부, 숫자 야구 게임)를 직접 만들어 보거나, 자료구조와 알고리즘으로 넘어가면 좋아요. 씨씨와의 여행은 여기까지, 정말 수고했어요!"]},example:{title:"예제: 동적 배열로 합계 구하기",desc:"개수를 입력받아 그만큼 메모리를 빌리고 1부터 채워 합을 구합니다.",stdin:"10",code:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    int sum = 0;
    for (int i = 0; i < n; i++) {
        arr[i] = i + 1;
        sum += arr[i];
    }
    printf("1부터 %d까지 합: %d\\n", n, sum);
    free(arr);
    return 0;
}`},exercise:{title:"실습 12: 졸업 과제",task:`입력으로 주어지는 n(입력 칸: 5)만큼 int 배열을 malloc으로 만들고, 2의 거듭제곱(1, 2, 4, 8, 16)을 채워 공백으로 구분해 출력하세요. 마지막에 free도 잊지 마세요.

1 2 4 8 16`,starter:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    // arr[0]=1, 이후는 앞 칸의 두 배로 채우세요

    // 공백으로 구분해 출력하세요

    free(arr);
    return 0;
}`,stdin:"5",expected:"1 2 4 8 16",hint:'arr[0] = 1; for (int i = 1; i < n; i++) arr[i] = arr[i-1] * 2; 로 채우고, 출력은 printf("%d%s", arr[i], i < n-1 ? " " : "\\n"); 처럼 하면 돼요.'},summary:["malloc으로 빌리고 free로 반납하는 짝을 지킨다","#include와 #define은 컴파일 전에 처리된다","구조체·함수·반복문을 엮으면 작은 프로그램이 완성된다"]}],fm={기초:0,기본:1,응용:2,도전:3},se=Lv.map((t)=>{let e=lm[t.id];if(!e)throw Error(`확장 콘텐츠가 없는 챕터: ${t.id}`);let i=dm[t.id];if(!i)throw Error(`2배 확장 콘텐츠가 없는 챕터: ${t.id}`);let{exercise:n,...l}=t,a={id:"legacy",level:e.legacyLevel,...n,title:n.title.replace(/^실습 \d+:\s*/,""),solution:e.legacySolution,legacy:!0},c=[...e.exercises];c.splice(e.legacyIndex,0,a);let r=[...c,...i.exercises].map((m,b)=>({exercise:m,i:b})).sort((m,b)=>fm[m.exercise.level]-fm[b.exercise.level]||m.i-b.i).map(({exercise:m})=>m),s=[...e.pitfalls,...i.pitfalls],p=[...t.summary,...e.extraSummary,...i.extraSummary],v={title:"흔한 실수와 주의점",bullets:s.map((m)=>`${m.title} — ${m.fix}`),cici:"실수는 누구나 해. 중요한 건 오류 메시지를 읽고 원인을 찾는 습관이야!"},g={title:"챕터 정리",bullets:p,cici:"여기까지 이해했다면 아래 실습 10개에 도전해 보자. 기초부터 차근차근!"};return{...l,goals:[...t.goals,...e.extraGoals,...i.extraGoals],slides:[...t.slides,...e.extraSlides,...i.extraSlides,v,g],lecture:[...e.lecture,...i.lecture],pitfalls:s,ciciDetail:{...t.ciciDetail,paragraphs:[...t.ciciDetail.paragraphs,...e.extraCici,...i.extraCici]},exercises:r,summary:p}}),Ri=se.reduce((t,e)=>t+e.exercises.length,0);var mm="data:image/webp;base64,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",pm="data:image/webp;base64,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";var hm="data:image/webp;base64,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",vm="data:image/webp;base64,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",gm="data:image/webp;base64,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",bm="data:image/webp;base64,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",xm="data:image/webp;base64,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";var ym="data:image/webp;base64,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",Am="data:image/webp;base64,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",Sm="data:image/webp;base64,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",wm="data:image/webp;base64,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";var Hn={hero:mm,mailbox:pm,carousel:hm,train:vm,map:gm,vending:bm,bento:xm},Be={wave:ym,point:Am,think:Sm,cheer:wm};var Vv=Symbol.for("react.transitional.element"),jv=Symbol.for("react.fragment");function zm(t,e,i){var n=null;if(i!==void 0&&(n=""+i),e.key!==void 0&&(n=""+e.key),"key"in e){i={};for(var l in e)l!=="key"&&(i[l]=e[l])}else i=e;return e=i.ref,{$$typeof:Vv,type:t,key:n,ref:e!==void 0?e:null,props:i}}var He=jv,u=zm,f=zm;function it({children:t,tone:e="var(--surface-alt)",className:i=""}){return u("div",{className:`rounded-[0.85em] px-[0.85em] py-[0.55em] text-center text-[1em] font-semibold shadow-sm ring-1 ring-[var(--border)] ${i}`,style:{background:e},children:t})}function Lt({label:t}){return f("div",{className:"flex flex-col items-center text-[var(--accent)]","aria-hidden":"true",children:[t&&u("span",{className:"text-[0.78em] font-bold",children:t}),u("svg",{style:{width:"1.85em",height:"1em"},viewBox:"0 0 26 14",children:u("path",{d:"M1 7h21M17 2l5 5-5 5",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"})})]})}function kl({top:t,bottom:e,tone:i}){return f("div",{className:"min-w-[3.6em] flex-1",children:[u("div",{className:"rounded-[0.6em] px-[0.3em] py-[0.65em] text-center font-mono text-[1.15em] font-bold ring-2 ring-[var(--accent)]/50",style:{background:i??"var(--surface)"},children:t}),u("div",{className:"mt-[0.35em] whitespace-nowrap text-center font-mono text-[0.72em] text-[var(--dim)]",children:e})]})}function Uc({kind:t}){switch(t){case"compile":return f("div",{className:"flex flex-wrap items-center justify-center gap-[0.55em]",children:[f(it,{tone:"#ffe3d3",children:["소스 코드",u("br",{}),u("span",{className:"font-mono text-[0.85em]",children:"hello.c"})]}),u(Lt,{label:"컴파일러"}),f(it,{tone:"#d7f0e8",children:["기계어",u("br",{}),u("span",{className:"font-mono text-[0.85em]",children:"실행 파일"})]}),u(Lt,{label:"실행"}),f(it,{tone:"#dbeafe",children:["화면 출력",u("br",{}),u("span",{className:"font-mono text-[0.85em]",children:"안녕하세요!"})]})]});case"memory":return f("div",{className:"flex flex-wrap items-end justify-center gap-[0.8em]",children:[f("div",{children:[u("div",{className:"rounded-t-[0.85em] bg-[#ffd9c9] px-[1.1em] py-[0.7em] text-center ring-2 ring-[#e0653a]/60",children:u("div",{className:"font-mono text-[1.7em] font-bold",children:"17"})}),u("div",{className:"rounded-b-[0.85em] bg-[#e0653a] py-[0.3em] text-center font-mono text-[0.95em] font-bold text-white",children:"int age"})]}),f("div",{children:[u("div",{className:"rounded-t-[0.85em] bg-[#cdeeda] px-[1.1em] py-[0.7em] text-center ring-2 ring-[#2f9e6e]/60",children:u("div",{className:"font-mono text-[1.7em] font-bold",children:"172.5"})}),u("div",{className:"rounded-b-[0.85em] bg-[#2f9e6e] py-[0.3em] text-center font-mono text-[0.95em] font-bold text-white",children:"double height"})]}),f("div",{children:[u("div",{className:"rounded-t-[0.85em] bg-[#ffe9b8] px-[1.1em] py-[0.7em] text-center ring-2 ring-[#d99a26]/60",children:u("div",{className:"font-mono text-[1.7em] font-bold",children:"'A'"})}),u("div",{className:"rounded-b-[0.85em] bg-[#d99a26] py-[0.3em] text-center font-mono text-[0.95em] font-bold text-white",children:"char grade"})]})]});case"types":return u("div",{className:"w-full space-y-[0.55em]",children:[["char",1,"#f2b33d","문자 하나"],["int",4,"#4aa8d8","정수"],["double",8,"#7c5cd6","실수"]].map(([e,i,n,l])=>f("div",{className:"flex items-center gap-[0.55em]",children:[u("span",{className:"w-[4.4em] shrink-0 text-right font-mono text-[0.95em] font-bold",children:e}),u("div",{className:"h-[1.65em] shrink-0 rounded-[0.45em]",style:{width:`${i*9.5}%`,background:n}}),f("span",{className:"shrink-0 text-[0.82em] text-[var(--dim)]",children:[i,"바이트 · ",l]})]},e))});case"io":return f("div",{className:"flex flex-wrap items-center justify-center gap-[0.55em]",children:[f(it,{tone:"#ffe3d3",children:["키보드 입력",u("br",{}),u("span",{className:"font-mono text-[0.85em]",children:"7 5"})]}),u(Lt,{label:"scanf(&age)"}),f(it,{tone:"#d7f0e8",children:["변수 상자",u("br",{}),u("span",{className:"font-mono text-[0.85em]",children:"age = 7"})]}),u(Lt,{label:"printf"}),f(it,{tone:"#dbeafe",children:["화면 출력",u("br",{}),u("span",{className:"font-mono text-[0.85em]",children:"나이: 7"})]})]});case"precedence":return u("div",{className:"w-full space-y-[0.45em]",children:[["1순위","( ) 괄호","#ff7a59"],["2순위","*  /  %  곱셈·나눗셈·나머지","#f2b33d"],["3순위","+  -  덧셈·뺄셈","#2f9e6e"],["4순위","비교  >  <  ==  !=","#4aa8d8"],["5순위","논리  &&  ||","#7c5cd6"]].map(([e,i,n])=>f("div",{className:"flex items-center gap-[0.55em]",children:[u("span",{className:"w-[4.3em] shrink-0 rounded-full py-[0.18em] text-center text-[0.82em] font-bold text-white",style:{background:n},children:e}),u("span",{className:"font-mono text-[0.95em]",children:i})]},e))});case"branch":return f("div",{className:"flex w-full flex-col items-center gap-[0.35em]",children:[u("div",{className:"rounded-[0.85em] bg-[#e4defc] px-[1.2em] py-[0.65em] text-[1em] font-bold ring-2 ring-[#7c5cd6]/60",children:"조건이 참인가요?"}),f("div",{className:"flex w-full max-w-[30em] justify-between px-[0.5em] text-[0.82em] font-bold",children:[u("span",{className:"text-[#2f9e6e]",children:"↙ 참 (1)"}),u("span",{className:"text-[#e0567a]",children:"거짓 (0) ↘"})]}),f("div",{className:"flex w-full max-w-[30em] gap-[0.8em]",children:[u(it,{tone:"#d7f0e8",className:"flex-1",children:"if 블록 실행"}),u(it,{tone:"#ffe0e8",className:"flex-1",children:"else 블록 실행"})]})]});case"loop":return f("div",{className:"flex flex-wrap items-center justify-center gap-[0.55em]",children:[f(it,{tone:"#ffe0e8",children:["i = 1",u("br",{}),u("span",{className:"text-[0.85em]",children:"시작"})]}),u(Lt,{}),f(it,{tone:"#ffe9b8",children:["i <= 10 ?",u("br",{}),u("span",{className:"text-[0.85em]",children:"조건 검사"})]}),u(Lt,{label:"참"}),f(it,{tone:"#d7f0e8",children:["sum += i",u("br",{}),u("span",{className:"text-[0.85em]",children:"몸통 실행"})]}),u(Lt,{label:"i++"}),u(it,{tone:"#dbeafe",children:"다시 검사 ↺"})]});case"array":return f("div",{children:[u("div",{className:"flex gap-[0.45em]",children:[90,85,77,92,88].map((e,i)=>u(kl,{top:String(e),bottom:`scores[${i}]`,tone:i===0?"#ffe9b8":void 0},i))}),u("p",{className:"mt-[0.4em] text-center text-[0.82em] text-[var(--dim)]",children:"인덱스는 0부터 시작해요"})]});case"string":return f("div",{children:[f("div",{className:"flex gap-[0.45em]",children:[u(kl,{top:"'c'",bottom:"[0]"}),u(kl,{top:"'a'",bottom:"[1]"}),u(kl,{top:"'t'",bottom:"[2]"}),u(kl,{top:"'\\\\0'",bottom:"[3] 끝!",tone:"#ffe0e8"})]}),u("p",{className:"mt-[0.4em] text-center text-[0.82em] text-[var(--dim)]",children:'char word[] = "cat"; — 널 문자가 끝을 표시해요'})]});case"function":return f("div",{className:"flex flex-wrap items-center justify-center gap-[0.55em]",children:[f(it,{tone:"#ffe3d3",children:["재료 넣기",u("br",{}),u("span",{className:"font-mono text-[0.85em]",children:"square(5)"})]}),u(Lt,{}),f(it,{tone:"#e4defc",children:["함수 몸통",u("br",{}),u("span",{className:"font-mono text-[0.85em]",children:"return x * x;"})]}),u(Lt,{}),f(it,{tone:"#d7f0e8",children:["결과 받기",u("br",{}),u("span",{className:"font-mono text-[0.85em]",children:"25"})]})]});case"pointer":return f("div",{className:"flex flex-wrap items-center justify-center gap-[0.55em]",children:[f("div",{children:[f("div",{className:"rounded-[0.85em] bg-[#ffe9b8] px-[1em] py-[0.65em] text-center ring-2 ring-[#d99a26]/70",children:[u("div",{className:"font-mono text-[0.82em] text-[var(--dim)]",children:"int *p"}),u("div",{className:"font-mono text-[1.15em] font-bold",children:"0x7f…a4"})]}),u("div",{className:"mt-[0.35em] text-center text-[0.82em]",children:"주소 보관"})]}),f("div",{className:"flex flex-col items-center text-[var(--accent)]",children:[u("span",{className:"font-mono text-[0.82em] font-bold",children:"*p 로 찾아가기"}),u("svg",{style:{width:"5em",height:"1.1em"},viewBox:"0 0 72 16","aria-hidden":"true",children:u("path",{d:"M2 8h62M56 2l8 6-8 6",fill:"none",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"5 4"})})]}),f("div",{children:[f("div",{className:"rounded-[0.85em] bg-[#d7f0e8] px-[1em] py-[0.65em] text-center ring-2 ring-[#2f9e6e]/70",children:[u("div",{className:"font-mono text-[0.82em] text-[var(--dim)]",children:"int age (0x7f…a4)"}),u("div",{className:"font-mono text-[1.15em] font-bold",children:"17"})]}),u("div",{className:"mt-[0.35em] text-center text-[0.82em]",children:"원본 상자"})]})]});case"struct":return f("div",{className:"mx-auto w-full max-w-[30em] overflow-hidden rounded-[1.1em] ring-2 ring-[#b3541e]/50",children:[u("div",{className:"bg-[#b3541e] py-[0.45em] text-center font-mono text-[0.95em] font-bold text-white",children:"Student s"}),f("div",{className:"grid grid-cols-3 divide-x divide-[var(--border)] bg-[var(--surface)] text-center",children:[f("div",{className:"py-[0.8em]",children:[u("div",{className:"font-mono text-[0.82em] text-[var(--dim)]",children:"s.name"}),u("div",{className:"text-[1.05em] font-bold",children:'"씨씨"'})]}),f("div",{className:"py-[0.8em]",children:[u("div",{className:"font-mono text-[0.82em] text-[var(--dim)]",children:"s.age"}),u("div",{className:"text-[1.05em] font-bold",children:"17"})]}),f("div",{className:"py-[0.8em]",children:[u("div",{className:"font-mono text-[0.82em] text-[var(--dim)]",children:"s.score"}),u("div",{className:"text-[1.05em] font-bold",children:"95"})]})]})]});case"file":return f("div",{className:"flex flex-wrap items-center justify-center gap-[0.55em]",children:[f(it,{tone:"#d7f0e8",children:["프로그램",u("br",{}),u("span",{className:"font-mono text-[0.85em]",children:"fprintf(fp, …)"})]}),u(Lt,{label:"쓰기"}),f(it,{tone:"#ffe9b8",children:["파일",u("br",{}),u("span",{className:"font-mono text-[0.85em]",children:"memo.txt"})]}),u(Lt,{label:"읽기"}),f(it,{tone:"#dbeafe",children:["다음 실행",u("br",{}),u("span",{className:"font-mono text-[0.85em]",children:"fgets(…)"})]})]});case"heap":return f("div",{className:"flex flex-wrap items-center justify-center gap-[0.55em]",children:[f(it,{tone:"#ffe3d3",children:["malloc(n칸)",u("br",{}),u("span",{className:"text-[0.85em]",children:"힙에서 빌리기"})]}),u(Lt,{}),f(it,{tone:"#d7f0e8",children:["arr[i] 사용",u("br",{}),u("span",{className:"text-[0.85em]",children:"배열처럼 접근"})]}),u(Lt,{}),f(it,{tone:"#dbeafe",children:["free(arr)",u("br",{}),u("span",{className:"text-[0.85em]",children:"꼭 반납하기"})]})]})}}var Me={state:"idle",percent:null},xs=new Set;function ri(t){Me=t;for(let e of xs)e(Me)}function Cm(t){return xs.add(t),t(Me),()=>{xs.delete(t)}}var Oe=null,kv=1,qi=new Map,Nm=Promise.resolve();function Em(t){return{ok:!1,didExecute:!1,exitCode:null,stdout:"",stderr:"",compileLog:"",execTimeMs:null,error:t}}function Dm(){if(Oe)return Oe;let t=new Worker(new URL("./compiler-worker.js",import.meta.url),{type:"module"});return t.onmessage=(e)=>{let i=e.data;if(i.type==="progress"){if(Me.state!=="ready")ri({state:"loading",percent:i.percent})}else if(i.type==="ready")ri({state:"ready",percent:100});else if(i.type==="load-error"){if(ri({state:"error",percent:null}),t.terminate(),Oe===t)Oe=null}else if(i.type==="phase")for(let[n,l]of qi){if(l.runTimer)continue;l.runTimer=setTimeout(()=>{if(qi.delete(n),t.terminate(),Oe===t)Oe=null;ri({state:"idle",percent:null}),ys(),l.resolve(Em("실행 시간이 5초를 넘어 중단됐어요. 무한 반복문이 없는지 확인하고 다시 실행해 주세요."))},5000)}else if(i.type==="result"){let n=qi.get(i.id);if(n){if(qi.delete(i.id),n.runTimer)clearTimeout(n.runTimer);if(Me.state!=="ready")ri({state:"ready",percent:100});n.resolve(i.result)}}},t.onerror=()=>{if(t.terminate(),Oe===t)Oe=null;ri({state:"error",percent:null});for(let[e,i]of qi){if(qi.delete(e),i.runTimer)clearTimeout(i.runTimer);i.resolve(Em("내장 컴파일러를 불러오지 못했어요. 인터넷 연결을 확인하고 다시 실행해 주세요."))}},Oe=t,t}function ys(){if(Me.state==="loading"||Me.state==="ready")return;ri({state:"loading",percent:null}),Dm().postMessage({type:"preload"})}function Tm(t,e){let i=Nm.then(()=>new Promise((n)=>{if(Me.state!=="ready")ri({state:"loading",percent:Me.percent});let l=kv++;qi.set(l,{resolve:n,runTimer:null}),Dm().postMessage({type:"run",id:l,code:t,stdin:e})}));return Nm=i.then(()=>{return},()=>{return}),i}function xt(t){return function({size:i=18}){return u("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t})}}var Gv=xt(u("polygon",{points:"6 3 20 12 6 21 6 3",fill:"currentColor",stroke:"none"})),Um=xt(u("path",{d:"M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"})),Bm=xt(f(He,{children:[u("path",{d:"m9 11-6 6v3h9l3-3"}),u("path",{d:"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"})]})),Hm=xt(f(He,{children:[u("path",{d:"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"}),u("path",{d:"M22 21H7"}),u("path",{d:"m5 11 9 9"})]})),Om=xt(f(He,{children:[u("path",{d:"M9 14 4 9l5-5"}),u("path",{d:"M4 9h10.5a5.5 5.5 0 0 1 0 11H11"})]})),Mm=xt(f(He,{children:[u("path",{d:"M3 6h18"}),u("path",{d:"M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"}),u("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"})]})),Rm=xt(u("path",{d:"M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"})),qm=xt(u("path",{d:"M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"})),Bc=xt(u("path",{d:"m15 18-6-6 6-6"})),Hc=xt(u("path",{d:"m9 18 6-6-6-6"})),Qi=xt(u("path",{d:"M20 6 9 17l-5-5"})),As=xt(f(He,{children:[u("path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5A5.5 5.5 0 1 0 7.5 11.5c.8.8 1.3 1.5 1.5 2.5"}),u("path",{d:"M9 18h6"}),u("path",{d:"M10 22h4"})]})),Ss=xt(f(He,{children:[u("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),u("path",{d:"M3 3v5h5"})]})),ws=xt(f(He,{children:[u("path",{d:"m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"}),u("path",{d:"M9 22v-8h6v8"})]})),Qm=xt(u("path",{d:"m4 3 7.5 18 2.5-7.5L21.5 11Z"})),Xv=new Set(["if","else","for","while","do","switch","case","default","break","continue","return","sizeof","typedef","struct","const","static"]),Zv=new Set(["int","double","float","char","void","long","short","unsigned","size_t","FILE","NULL"]);function Lm(t){let e=[],i=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*")|('(?:\\.|[^'\\])')|(#[a-z]+)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|(.)/g,n,l=0;while((n=i.exec(t))!==null){let[a,c,r,s,p,v,g]=n,m;if(c)m="tok-com";else if(r||s)m="tok-str";else if(p)m="tok-pre";else if(v)m="tok-num";else if(g){if(Xv.has(g))m="tok-kw";else if(Zv.has(g))m="tok-type";else if(t[i.lastIndex]==="(")m="tok-fn"}e.push(m?u("span",{className:m,children:a},l++):u("span",{children:a},l++))}return e}function Gl({code:t,className:e="text-[13px]",style:i}){return u("pre",{style:i,className:`overflow-auto rounded-xl bg-[var(--code-bg)] p-3 font-mono leading-relaxed text-[var(--code-text)] ${e}`,children:u("code",{className:"my-auto block",children:Lm(t)})})}function zs({value:t,onChange:e,ariaLabel:i,minHeight:n=220}){let l=Dt(null),a=Dt(null),c=Dt(null),r=t.split(`
`).length,s=()=>{let g=l.current;if(!g)return;if(a.current)a.current.scrollTop=g.scrollTop,a.current.scrollLeft=g.scrollLeft;if(c.current)c.current.scrollTop=g.scrollTop},p=(g)=>{if(g.key!=="Tab")return;g.preventDefault();let m=g.currentTarget,{selectionStart:b,selectionEnd:A}=m,z=t.slice(0,b)+"    "+t.slice(A);e(z),requestAnimationFrame(()=>{m.selectionStart=m.selectionEnd=b+4})},v="font-mono text-[13.5px] leading-[1.55] whitespace-pre p-3 pl-2";return f("div",{className:"flex overflow-hidden rounded-xl bg-[var(--code-bg)] ring-1 ring-black/20 focus-within:ring-2 focus-within:ring-[var(--accent)]",style:{minHeight:n},children:[u("div",{ref:c,"aria-hidden":"true",className:"w-10 shrink-0 overflow-hidden bg-black/25 py-3 text-right font-mono text-[13.5px] leading-[1.55] text-[#6f8b94] select-none",children:Array.from({length:r},(g,m)=>u("div",{className:"pr-2",children:m+1},m))}),f("div",{className:"relative min-w-0 flex-1",children:[f("pre",{ref:a,"aria-hidden":"true",className:"pointer-events-none absolute inset-0 overflow-hidden text-[var(--code-text)] font-mono text-[13.5px] leading-[1.55] whitespace-pre p-3 pl-2",children:[u("code",{children:Lm(t)}),`
`]}),u("textarea",{ref:l,"aria-label":i,value:t,onChange:(g)=>e(g.target.value),onScroll:s,onKeyDown:p,spellCheck:!1,autoCapitalize:"off",autoCorrect:"off",className:"absolute inset-0 h-full w-full resize-none bg-transparent text-transparent caret-[#ffd479] outline-none selection:bg-[#2dd4bf]/30 font-mono text-[13.5px] leading-[1.55] whitespace-pre p-3 pl-2"})]})]})}function Xl(){let[t,e]=I(null),[i,n]=I(!1);return{run:(a,c)=>{n(!0),Tm(a,c).then((r)=>e(r)).catch(()=>e({ok:!1,didExecute:!1,exitCode:null,stdout:"",stderr:"",compileLog:"",execTimeMs:null,error:"실행 요청에 실패했어요. 잠시 후 다시 눌러 주세요."})).finally(()=>n(!1))},running:i,result:t,clear:()=>e(null)}}function Zl({result:t,running:e,emptyText:i="아직 실행하지 않았어요. 실행 버튼을 눌러 보세요.",className:n="text-[13.5px]",style:l}){if(e)return f("div",{style:l,className:`flex items-center gap-[0.55em] font-mono text-[var(--code-text)] ${n}`,children:[u("span",{className:"inline-block h-[0.9em] w-[0.9em] shrink-0 animate-spin rounded-full border-2 border-[#2dd4bf] border-t-transparent"}),"컴파일하고 실행하는 중…"]});if(!t)return u("p",{style:l,className:`font-mono text-[#8fb0b8] ${n}`,children:i});let a=!t.didExecute&&!t.error;return f("div",{style:l,className:`space-y-[0.55em] font-mono leading-relaxed ${n}`,children:[t.error&&u("p",{className:"rounded-[0.6em] bg-[#5b2b23] px-[0.85em] py-[0.55em] text-[#ffd9cf]",children:t.error}),a&&u("p",{className:"text-[#ffb59e]",children:"컴파일 오류가 있어요. 아래 메시지의 줄 번호를 확인해 보세요."}),t.stdout&&u("pre",{className:"whitespace-pre-wrap break-words text-[var(--code-text)]",children:t.stdout}),t.didExecute&&!t.stdout&&!t.stderr&&u("p",{className:"text-[#8fb0b8]",children:"(출력 없음)"}),t.stderr&&u("pre",{className:"whitespace-pre-wrap break-words text-[#ffb59e]",children:t.stderr}),t.compileLog&&f("details",{open:a,children:[f("summary",{className:"cursor-pointer text-[#f2b33d]",children:["컴파일러 메시지 ",a?"":"(경고)"]}),u("pre",{className:"mt-1 max-h-56 overflow-auto whitespace-pre-wrap break-words text-[#c9d8db]",children:t.compileLog})]}),t.didExecute&&f("p",{className:"text-[0.85em] text-[#6f8b94]",children:["종료 코드 ",t.exitCode??"-",t.execTimeMs!=null?` · 실행 ${t.execTimeMs}ms`:""," · 내장 Clang 22 (C17)"]})]})}function Yl({onClick:t,running:e,label:i="실행",className:n="text-sm",style:l}){return f("button",{type:"button",onClick:t,disabled:e,style:l,className:`inline-flex items-center gap-[0.45em] rounded-full bg-[var(--accent)] px-[1.15em] py-[0.55em] font-bold text-[var(--on-accent)] shadow-sm transition hover:brightness-110 disabled:opacity-50 ${n}`,children:[u("span",{className:"inline-flex h-[1.05em] w-[1.05em] [&>svg]:h-full [&>svg]:w-full",children:u(Gv,{size:15})}),e?"실행 중…":i]})}var Vm=["#e23b3b","#2563eb","#0f766e","#f59e0b","#263238"];function ie(t,e){return{"--fs":t,"--fs-md":e}}function Yv(t){if(!(t.code||t.diagram||t.image))return"roomy";let i=t.code?t.code.code.split(`
`).length:0,n=t.bullets.reduce((l,a)=>l+a.length,0)+(t.cici?.length??0);if(i>=15||t.code&&(t.diagram||t.image)||n>185)return"dense";return"normal"}var jm={roomy:["max(20px,min(6.6cqw,8.4cqh))","max(20px,min(5.4cqw,7.6cqh))"],normal:["max(20px,min(6.2cqw,7.8cqh))","max(20px,min(5cqw,7cqh))"],dense:["max(19px,min(5.8cqw,7.2cqh))","max(19px,min(4.6cqw,6.4cqh))"]},Jv={roomy:["min(5.6cqw,5.6cqh)","min(5cqw,4.9cqh)"],normal:["min(4.7cqw,4.4cqh)","min(4.2cqw,3.8cqh)"],dense:["min(4.4cqw,4.1cqh)","min(4cqw,3.5cqh)"]},Kv=["min(5.1cqw,5cqh)","min(4.6cqw,4.5cqh)"],Fv=["min(4.3cqw,3.9cqh)","min(3.9cqw,3.5cqh)"];function Wv({slide:t,shared:e,flex:i}){let{run:n,running:l,result:a}=Xl();if(!t.code)return null;let c=t.code.code.split(`
`),r=c.length,s=Math.max(...c.map((g)=>[...g].reduce((m,b)=>m+(b.charCodeAt(0)>4352?2:1),0)),1),p=ie(`clamp(10.5px,min(${((e?26:37)/(r*1.45)).toFixed(2)}cqh,${(132/s).toFixed(2)}cqw),3.4cqh)`,`clamp(11px,min(${((e?40:63)/(r*1.45)).toFixed(2)}cqh,${(70/s).toFixed(2)}cqw),3.5cqh)`),v=ie("min(3.6cqw,2.9cqh)","min(2.2cqw,2.5cqh)");return f("div",{className:"flex min-h-0 min-w-0 flex-col",style:{flex:i},children:[f("div",{className:"flex shrink-0 flex-wrap items-center gap-[0.6em]",style:{...v,marginBottom:"1.4cqh"},children:[u("span",{className:"fs-slide rounded-[0.5em] bg-[var(--code-bg)] px-[0.7em] py-[0.3em] font-mono font-bold text-[#ffd479]",children:t.code.title}),t.code.stdin!==void 0&&f("span",{className:"fs-slide rounded-[0.5em] bg-[var(--surface-alt)] px-[0.7em] py-[0.3em] font-mono text-[var(--dim)]",children:["입력: ",t.code.stdin]}),u(Yl,{label:"예제 실행",running:l,onClick:()=>n(t.code.code,t.code.stdin??""),className:"fs-slide",style:ie("min(4cqw,3.2cqh)","min(2.4cqw,2.7cqh)")})]}),u(Gl,{code:t.code.code,className:"fs-slide flex min-h-0 flex-1 flex-col rounded-[2cqh]",style:{...p,padding:"0.85em 1em",lineHeight:1.45}}),(a||l)&&u("div",{className:"max-h-[44%] shrink-0 overflow-auto rounded-[2cqh] bg-[var(--code-bg)]",style:{marginTop:"1.6cqh",padding:"2cqh 2.4cqw"},children:u(Zl,{result:a,running:l,className:"fs-slide",style:ie("min(3.9cqw,3.1cqh)","min(2.3cqw,2.6cqh)")})})]})}function km({text:t,wide:e}){let i=e?ie("min(4.5cqw,3.6cqh)","min(3.4cqw,3.25cqh)"):ie("min(4.3cqw,3.4cqh)","min(3.1cqw,2.95cqh)");return f("div",{className:"fs-slide flex w-full shrink-0 items-center gap-[0.8em]",style:{...i,marginTop:"2.4cqh"},children:[u("img",{src:Be.point,alt:"씨씨 캐릭터",className:`cici-bob shrink-0 rounded-[1.1em] object-cover ring-1 ring-[var(--border)] ${e?"h-[min(13cqh,76px)] w-[min(13cqh,76px)] sm:h-[13cqh] sm:w-[13cqh]":"h-[min(11cqh,60px)] w-[min(11cqh,60px)] sm:h-[11.5cqh] sm:w-[11.5cqh]"}`}),f("div",{className:"min-w-0 flex-1 rounded-[1.1em] rounded-tl-[0.3em] bg-[var(--surface-alt)] px-[1em] py-[0.75em] leading-[1.4]",style:{wordBreak:"keep-all",overflowWrap:"break-word"},children:[u("span",{className:"mb-[0.25em] block text-[0.75em] font-extrabold text-[var(--accent)]",children:"씨씨의 한마디"}),t]})]})}function Gm({chapter:t}){let[e,i]=I(0),[n,l]=I("pointer"),[a,c]=I(Vm[0]),[r,s]=I(3),[p,v]=I({}),[g,m]=I(!1),b=Dt(null),A=Dt(null),z=Dt(null),D=Dt(null),o=t.slides[e]??t.slides[0],d=p[e]??[],h=Qn(()=>{let N=z.current,F=A.current;if(!N||!F)return;let Li=F.getBoundingClientRect(),Rn=Math.min(window.devicePixelRatio||1,2),Vi=Math.round(Li.width*Rn),ji=Math.round(Li.height*Rn);if(N.width!==Vi||N.height!==ji)N.width=Vi,N.height=ji;let gt=N.getContext("2d");if(!gt)return;gt.clearRect(0,0,Vi,ji),gt.lineCap="round",gt.lineJoin="round";let Im=D.current?[...d,D.current]:d;for(let Vt of Im){if(Vt.points.length===0)continue;gt.globalCompositeOperation=Vt.tool==="eraser"?"destination-out":"source-over",gt.strokeStyle=Vt.color,gt.globalAlpha=Vt.tool==="highlighter"?0.35:1,gt.lineWidth=(Vt.tool==="highlighter"?Vt.width*4:Vt.tool==="eraser"?Vt.width*6:Vt.width)*Rn,gt.beginPath();let Fl=Vt.points[0];if(gt.moveTo(Fl.x*Vi,Fl.y*ji),Vt.points.length===1)gt.lineTo(Fl.x*Vi+0.1,Fl.y*ji+0.1);for(let Ds of Vt.points.slice(1))gt.lineTo(Ds.x*Vi,Ds.y*ji);gt.stroke()}gt.globalAlpha=1,gt.globalCompositeOperation="source-over"},[d]);ui(()=>{h();let N=A.current;if(!N)return;let F=new ResizeObserver(()=>h());return F.observe(N),()=>F.disconnect()},[h,e]),ui(()=>{let N=()=>m(document.fullscreenElement===b.current);return document.addEventListener("fullscreenchange",N),()=>document.removeEventListener("fullscreenchange",N)},[]);let x=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await b.current?.requestFullscreen()}catch{}},w=(N)=>{let F=A.current.getBoundingClientRect();return{x:Math.min(1,Math.max(0,(N.clientX-F.left)/F.width)),y:Math.min(1,Math.max(0,(N.clientY-F.top)/F.height))}},O=(N)=>{if(n==="pointer")return;N.preventDefault(),N.target.setPointerCapture(N.pointerId),D.current={tool:n,color:a,width:r,points:[w(N)]},h()},S=(N)=>{if(!D.current)return;D.current.points.push(w(N)),h()},C=()=>{let N=D.current;if(!N)return;D.current=null,v((F)=>({...F,[e]:[...F[e]??[],N]}))},U=()=>v((N)=>({...N,[e]:(N[e]??[]).slice(0,-1)})),q=()=>v((N)=>({...N,[e]:[]})),yt=(N)=>i(Math.min(t.slides.length-1,Math.max(0,N))),Mn=Yv(o),Ns=!!(o.code||o.diagram||o.image),Es=!Ns&&o.bullets.length>=5,Cs=Es?o.bullets.length>=9?Fv:Kv:Jv[Mn],Wm=o.diagram&&(o.code||o.image)?ie("min(4.3cqw,4cqh)","min(2.9cqw,3.6cqh)"):ie("min(4.7cqw,4.6cqh)","min(3.3cqw,4.3cqh)"),Oc=(N,F)=>u("ul",{className:`fs-slide ${N}`,style:{...ie(Cs[0],Cs[1]),gap:F,lineHeight:1.4},children:o.bullets.map((Li,Rn)=>f("li",{className:"flex gap-[0.45em]",children:[u("span",{className:"mt-[0.42em] h-[0.34em] w-[0.34em] shrink-0 rounded-full",style:{background:t.color},"aria-hidden":"true"}),u("span",{className:"min-w-0",style:{textWrap:"balance",wordBreak:"keep-all",overflowWrap:"break-word"},children:Li})]},Rn))}),Kl=(N,F,Li)=>u("button",{type:"button","aria-label":F,"aria-pressed":n===N,title:F,onClick:()=>l(N),className:`inline-flex h-9 w-9 items-center justify-center rounded-lg transition ${n===N?"bg-[var(--accent)] text-[var(--on-accent)]":"text-[var(--dim)] hover:bg-[var(--surface-alt)]"}`,children:Li});return f("div",{ref:b,className:`overflow-hidden rounded-3xl bg-[var(--surface)] shadow-md ring-1 ring-[var(--border)] ${g?"flex h-full flex-col":""}`,children:[f("div",{className:"flex flex-wrap items-center gap-1 border-b border-[var(--border)] bg-[var(--surface)] px-2 py-1.5",children:[u("span",{className:"mr-1 hidden text-xs font-bold text-[var(--dim)] sm:inline",children:"판서"}),Kl("pointer","포인터 (판서 끄기)",u(Qm,{size:17})),Kl("pen","펜",u(Um,{size:17})),Kl("highlighter","형광펜",u(Bm,{size:17})),Kl("eraser","지우개",u(Hm,{size:17})),u("span",{className:"mx-1 h-6 w-px bg-[var(--border)]","aria-hidden":"true"}),Vm.map((N)=>u("button",{type:"button","aria-label":`펜 색상 ${N}`,"aria-pressed":a===N,onClick:()=>{if(c(N),n==="pointer"||n==="eraser")l("pen")},className:`h-7 min-h-0 w-7 shrink-0 rounded-full ring-2 ring-offset-2 ring-offset-[var(--surface)] transition ${a===N?"ring-[var(--accent)]":"ring-transparent"}`,style:{background:N}},N)),f("label",{className:"ml-1 flex items-center gap-1 text-xs text-[var(--dim)]",children:["굵기",u("input",{type:"range",min:1,max:8,step:1,value:r,"aria-label":"펜 굵기",onChange:(N)=>s(Number(N.target.value)),className:"w-16 accent-[var(--accent)]"})]}),u("span",{className:"mx-1 h-6 w-px bg-[var(--border)]","aria-hidden":"true"}),u("button",{type:"button","aria-label":"판서 실행 취소",title:"실행 취소",onClick:U,disabled:d.length===0,className:"inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--dim)] transition hover:bg-[var(--surface-alt)] disabled:opacity-35",children:u(Om,{size:17})}),u("button",{type:"button","aria-label":"이 슬라이드 판서 지우기",title:"판서 모두 지우기",onClick:q,disabled:d.length===0,className:"inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--dim)] transition hover:bg-[var(--surface-alt)] disabled:opacity-35",children:u(Mm,{size:17})}),f("div",{className:"ml-auto flex items-center gap-1",children:[f("span",{className:"mr-1 font-mono text-xs text-[var(--dim)]",children:[e+1," / ",t.slides.length]}),f("button",{type:"button","aria-label":g?"전체화면 종료":"전체화면으로 보기",title:g?"전체화면 종료":"최대 화면",onClick:x,className:"inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--surface-alt)] px-3 text-sm font-bold text-[var(--text)] transition hover:brightness-95",children:[g?u(qm,{size:16}):u(Rm,{size:16}),g?"닫기":"최대 화면"]})]})]}),f("div",{ref:A,tabIndex:0,role:"region","aria-label":`${t.title} 슬라이드 ${e+1}`,onKeyDown:(N)=>{if(N.key==="ArrowRight"||N.key===" ")N.preventDefault(),yt(e+1);else if(N.key==="ArrowLeft")N.preventDefault(),yt(e-1)},className:`dot-grid relative overflow-hidden bg-[var(--surface)] outline-none ${g?"min-h-0 flex-1":"h-[80dvh] sm:aspect-video sm:h-auto"}`,style:{containerType:"size"},children:[u("div",{className:"absolute inset-x-0 top-0",style:{background:t.color,height:"max(6px,1.2cqh)"},"aria-hidden":"true"}),f("div",{className:"absolute inset-0 flex flex-col overflow-hidden",style:{padding:"3.6cqh 4.2cqw 3.8cqh"},children:[f("div",{className:"shrink-0",style:{marginBottom:"2.4cqh"},children:[f("div",{className:"fs-slide font-bold tracking-wide",style:{...ie("min(3.8cqw,3cqh)","min(2.1cqw,2.7cqh)"),color:t.color,marginBottom:"0.6cqh"},children:[t.title," · ",e+1,"번째 슬라이드"]}),u("h3",{className:"fs-slide font-extrabold leading-[1.14]",style:{...ie(jm[Mn][0],jm[Mn][1]),wordBreak:"keep-all"},children:o.title})]}),Ns?f("div",{className:"grid min-h-0 flex-1 grid-rows-[minmax(0,auto)_minmax(0,1fr)] sm:grid-cols-[0.92fr_1.08fr] sm:grid-rows-1",style:{gap:"2.2cqh 3.4cqw"},children:[f("div",{className:"flex min-h-0 flex-col",children:[Oc("flex min-h-0 flex-1 flex-col justify-evenly","1.2cqh"),o.cici&&u(km,{text:o.cici,wide:!1})]}),f("div",{className:"flex min-h-0 min-w-0 flex-col",style:{gap:"2cqh"},children:[o.image&&u("div",{className:"min-h-0",style:{flex:o.code?"0.85 1 0":o.diagram?"1.05 1 0":"1 1 0"},children:u("img",{src:Hn[o.image],alt:`${o.title} 일러스트`,className:"h-full w-full rounded-[2cqh] object-contain"})}),o.diagram&&u("div",{className:"flex min-h-0 items-center justify-center rounded-[2.2cqh] bg-[var(--surface)]/80 ring-1 ring-[var(--border)]",style:{flex:"1 1 0",padding:"2.2cqh 2.4cqw"},children:u("div",{className:"fs-slide w-full",style:Wm,children:u(Uc,{kind:o.diagram})})}),o.code&&u(Wv,{slide:o,shared:!!(o.diagram||o.image),flex:o.diagram||o.image?"1.45 1 0":"1 1 0"},e)]})]}):f("div",{className:"flex min-h-0 flex-1 flex-col",children:[Es?Oc("grid min-h-0 flex-1 content-evenly sm:grid-cols-2","1.6cqh 3.4cqw"):Oc("flex min-h-0 flex-1 flex-col justify-evenly","1.6cqh"),o.cici&&u(km,{text:o.cici,wide:!0})]})]}),u("canvas",{ref:z,"aria-label":"판서 캔버스",onPointerDown:O,onPointerMove:S,onPointerUp:C,onPointerCancel:C,className:"absolute inset-0 h-full w-full",style:{pointerEvents:n==="pointer"?"none":"auto",touchAction:n==="pointer"?"auto":"none",cursor:n==="pointer"?"default":"crosshair"}})]}),f("div",{className:"flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 pb-safe",children:[f("button",{type:"button","aria-label":"이전 슬라이드",onClick:()=>yt(e-1),disabled:e===0,className:"inline-flex h-10 items-center gap-1 rounded-full px-3 text-sm font-bold transition hover:bg-[var(--surface-alt)] disabled:opacity-35",children:[u(Bc,{size:18})," 이전"]}),f("div",{className:"flex-1 text-center text-sm font-bold text-[var(--dim)] sm:hidden",children:[e+1," / ",t.slides.length]}),u("div",{className:"hidden flex-1 flex-wrap justify-center gap-1 sm:flex sm:gap-1.5",children:t.slides.map((N,F)=>u("button",{type:"button","aria-label":`${F+1}번째 슬라이드: ${N.title}`,"aria-current":F===e,onClick:()=>yt(F),className:"h-8 min-w-0 rounded-full px-[3px] sm:px-2",children:u("span",{className:`block h-2.5 rounded-full transition-all ${F===e?"w-7":"w-2.5 opacity-40"}`,style:{background:t.color}})},F))}),f("button",{type:"button","aria-label":"다음 슬라이드",onClick:()=>yt(e+1),disabled:e===t.slides.length-1,className:"inline-flex h-10 items-center gap-1 rounded-full px-3 text-sm font-bold transition hover:bg-[var(--surface-alt)] disabled:opacity-35",children:["다음 ",u(Hc,{size:18})]})]})]})}var Zm="studyCkut-progress-v1";function Iv(){try{let t=localStorage.getItem(Zm);if(!t)return[];let e=JSON.parse(t);if(!Array.isArray(e))return[];return e.filter((i)=>typeof i==="object"&&i!==null&&typeof i.chapterId==="string"&&typeof i.draftCode==="string")}catch{return[]}}function Ym(t,e){return`${t}:${e}`}function Jl(t,e,i){return t.get(Ym(e.id,i.id))??(i.legacy?t.get(e.id):void 0)}function On(t,e){return e.exercises.filter((i)=>Jl(t,e,i)?.passed).length}var Jm={기초:"bg-[#e2f5ec] text-[#14532d] ring-[#2f9e6e]/50",기본:"bg-[#e0f2fe] text-[#075985] ring-[#4aa8d8]/50",응용:"bg-[#fff3d6] text-[#8a5a00] ring-[#f2b33d]/60",도전:"bg-[#fdecec] text-[#7f1d2d] ring-[#e0567a]/50"};function Xm(t){return t.replace(/\r\n/g,`
`).split(`
`).map((e)=>e.trimEnd()).join(`
`).trim()}function Pv({chapter:t}){let[e,i]=I(t.example.code),[n,l]=I(t.example.stdin??""),{run:a,running:c,result:r}=Xl();return f("section",{"aria-label":t.example.title,className:"rounded-3xl bg-[var(--surface)] p-4 shadow-sm ring-1 ring-[var(--border)] sm:p-5",children:[u("h3",{className:"text-lg font-extrabold",children:t.example.title}),u("p",{className:"mt-1 text-sm text-[var(--dim)]",children:t.example.desc}),f("div",{className:"mt-3 grid gap-3 lg:grid-cols-2",children:[f("div",{children:[u(zs,{value:e,onChange:i,ariaLabel:"예제 코드 편집기",minHeight:200}),f("div",{className:"mt-2.5 flex flex-wrap items-center gap-2",children:[u(Yl,{running:c,onClick:()=>a(e,n)}),f("button",{type:"button",onClick:()=>i(t.example.code),className:"inline-flex items-center gap-1 rounded-full bg-[var(--surface-alt)] px-3 py-2 text-sm font-bold",children:[u(Ss,{size:15})," 원래 코드로"]}),t.example.stdin!==void 0&&f("label",{className:"flex items-center gap-1.5 text-sm text-[var(--dim)]",children:["입력",u("input",{"aria-label":"예제 입력값",value:n,onChange:(s)=>l(s.target.value),className:"w-28 rounded-lg bg-[var(--surface-alt)] px-2.5 py-1.5 font-mono text-sm text-[var(--text)] outline-none ring-1 ring-[var(--border)] focus:ring-2 focus:ring-[var(--accent)]"})]})]})]}),f("div",{className:"flex min-h-40 flex-col rounded-xl bg-[var(--code-bg)] p-3.5",children:[u("div",{className:"mb-2 text-xs font-bold tracking-wide text-[#8fb0b8]",children:"출력 화면"}),u(Zl,{result:r,running:c})]})]})]})}function _v({chapter:t,exercise:e,progress:i,onSave:n}){let l=i&&i.draftCode.trim()?i.draftCode:e.starter,[a,c]=I(l),[r,s]=I(e.stdin),[p,v]=I(!1),[g,m]=I(!1),[b,A]=I(i?.passed?"pass":null),{run:z,running:D,result:o,clear:d}=Xl(),h=Dt(null),x=Dt(null),w={mutate:(S)=>n(Ym(t.id,e.id),S)},O=(S)=>{if(c(S),h.current)clearTimeout(h.current);h.current=setTimeout(()=>w.mutate({draftCode:S}),900)};return ui(()=>{if(!o||D)return;let S=`${o.stdout}|${o.exitCode}|${o.didExecute}`;if(x.current===S)return;x.current=S;let C=o.didExecute&&Xm(o.stdout)===Xm(e.expected);A(C?"pass":"fail"),w.mutate({draftCode:a,passed:C,countAttempt:!0})},[o,D]),f("section",{"aria-label":e.title,className:"overflow-hidden rounded-3xl bg-[var(--surface)] shadow-sm ring-2 ring-[var(--accent)]/40",children:[f("div",{className:"flex flex-wrap items-center gap-2 bg-[var(--accent)] px-4 py-3 text-[var(--on-accent)] sm:px-5",children:[u("span",{className:`rounded-full px-2.5 py-0.5 text-xs font-extrabold ring-1 ${Jm[e.level]}`,children:e.level}),u("h3",{className:"text-lg font-extrabold",children:e.title}),(i?.passed||b==="pass")&&f("span",{className:"inline-flex items-center gap-1 rounded-full bg-white/25 px-2.5 py-0.5 text-xs font-bold",children:[u(Qi,{size:13})," 통과 완료"]}),i&&i.attempts>0&&f("span",{className:"text-xs opacity-80",children:["채점 ",i.attempts,"회"]})]}),f("div",{className:"p-4 sm:p-5",children:[u("p",{className:"whitespace-pre-wrap text-[15px] leading-relaxed",children:e.task}),f("div",{className:"mt-2 flex flex-wrap gap-2",children:[f("button",{type:"button","aria-expanded":p,onClick:()=>v((S)=>!S),className:"inline-flex items-center gap-1 rounded-full bg-[#fff3d6] px-3 py-1.5 text-sm font-bold text-[#8a5a00] ring-1 ring-[#f2b33d]/60",children:[u(As,{size:15})," ",p?"힌트 닫기":"힌트 보기"]}),f("button",{type:"button",onClick:()=>{c(e.starter),A(i?.passed?"pass":null),d(),w.mutate({draftCode:e.starter})},className:"inline-flex items-center gap-1 rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-bold",children:[u(Ss,{size:15})," 처음 코드로 되돌리기"]}),u("button",{type:"button","aria-expanded":g,onClick:()=>m((S)=>!S),className:"inline-flex items-center gap-1 rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-bold",children:g?"모범 답안 닫기":"모범 답안 보기"})]}),p&&f("div",{className:"mt-3 flex items-start gap-2.5 rounded-2xl bg-[#fff8e6] p-3 ring-1 ring-[#f2b33d]/50",children:[u("img",{src:Be.think,alt:"생각하는 씨씨",className:"h-12 w-12 shrink-0 rounded-xl object-cover"}),f("p",{className:"text-sm leading-relaxed text-[#6b4e00]",children:[u("span",{className:"font-extrabold",children:"씨씨의 힌트: "}),e.hint]})]}),g&&f("div",{className:"mt-3",children:[u("div",{className:"mb-1.5 text-sm font-extrabold",children:"모범 답안"}),u(Gl,{code:e.solution})]}),f("div",{className:"mt-4 grid gap-3 lg:grid-cols-2",children:[f("div",{children:[f("div",{className:"mb-1.5 flex items-center justify-between",children:[u("span",{className:"text-sm font-extrabold",children:"내 코드 에디터"}),u("span",{className:"font-mono text-xs text-[var(--dim)]",children:"main.c · 자동 저장됨"})]}),u(zs,{value:a,onChange:O,ariaLabel:"실습 코드 에디터",minHeight:260}),f("div",{className:"mt-2.5 flex flex-wrap items-center gap-2",children:[u(Yl,{label:"실행하고 채점하기",running:D,onClick:()=>{x.current=null,z(a,r)}}),f("label",{className:"flex items-center gap-1.5 text-sm text-[var(--dim)]",children:["입력",u("input",{"aria-label":"실습 입력값",value:r,onChange:(S)=>s(S.target.value),placeholder:"(없음)",className:"w-28 rounded-lg bg-[var(--surface-alt)] px-2.5 py-1.5 font-mono text-sm text-[var(--text)] outline-none ring-1 ring-[var(--border)] focus:ring-2 focus:ring-[var(--accent)]"})]})]})]}),f("div",{children:[u("div",{className:"mb-1.5 text-sm font-extrabold",children:"출력 화면"}),u("div",{className:"flex min-h-[260px] flex-col rounded-xl bg-[var(--code-bg)] p-3.5",children:u(Zl,{result:o,running:D,emptyText:"코드를 작성하고 '실행하고 채점하기'를 눌러 보세요."})}),b==="pass"&&o&&f("div",{className:"mt-3 flex items-center gap-3 rounded-2xl bg-[#e2f5ec] p-3 ring-1 ring-[#2f9e6e]/50",children:[u("img",{src:Be.cheer,alt:"축하하는 씨씨",className:"h-14 w-14 shrink-0 rounded-xl object-cover"}),u("p",{className:"text-sm font-bold text-[#14532d]",children:"정답이에요! 기대 출력과 정확히 일치해요. 다음 실습으로 넘어가도 좋아요."})]}),b==="fail"&&o&&f("div",{className:"mt-3 rounded-2xl bg-[#fdecec] p-3 ring-1 ring-[#e0567a]/40",children:[u("p",{className:"text-sm font-bold text-[#7f1d2d]",children:"아직 기대 출력과 달라요. 아래와 비교해 보세요."}),f("div",{className:"mt-2 grid gap-2 sm:grid-cols-2",children:[f("div",{children:[u("div",{className:"text-xs font-bold text-[#7f1d2d]",children:"기대 출력"}),u("pre",{className:"mt-1 whitespace-pre-wrap rounded-lg bg-white/70 p-2 font-mono text-[13px] text-[#263238]",children:e.expected})]}),f("div",{children:[u("div",{className:"text-xs font-bold text-[#7f1d2d]",children:"내 출력"}),u("pre",{className:"mt-1 whitespace-pre-wrap rounded-lg bg-white/70 p-2 font-mono text-[13px] text-[#263238]",children:o.stdout.trim()||"(출력 없음)"})]})]})]})]})]})]})]})}function $v({chapter:t,progressMap:e,onSave:i}){let n=On(e,t),l=t.exercises.findIndex((s)=>!Jl(e,t,s)?.passed),[a,c]=I(l===-1?0:l),r=t.exercises[a]??t.exercises[0];return f("section",{"aria-label":"실습 과제 목록",className:"space-y-3",children:[f("div",{className:"flex flex-wrap items-end justify-between gap-2",children:[f("h3",{className:"text-xl font-extrabold",children:["실습 과제 ",t.exercises.length,"개",f("span",{className:"ml-2 text-sm font-bold text-[var(--dim)]",children:["기초부터 도전까지 · ",n,"/",t.exercises.length," 통과"]})]}),n===t.exercises.length&&f("span",{className:"inline-flex items-center gap-1 rounded-full bg-[#e2f5ec] px-3 py-1 text-sm font-bold text-[#14532d] ring-1 ring-[#2f9e6e]/50",children:[u(Qi,{size:14})," 이 챕터 실습 완주!"]})]}),u("ol",{className:"grid gap-2 sm:grid-cols-2 lg:grid-cols-5",children:t.exercises.map((s,p)=>{let v=Jl(e,t,s),g=p===a;return u("li",{children:f("button",{type:"button",onClick:()=>c(p),"aria-pressed":g,"aria-label":`실습 ${p+1} ${s.level} ${s.title}${v?.passed?" (통과)":""}`,className:`flex h-full w-full flex-col items-start gap-1.5 rounded-2xl p-3 text-left ring-1 transition ${g?"bg-[var(--surface)] shadow-md ring-2 ring-[var(--accent)]":"bg-[var(--surface)] ring-[var(--border)] hover:shadow-sm"}`,children:[f("span",{className:"flex items-center gap-1.5",children:[u("span",{className:`rounded-full px-2 py-0.5 text-[11px] font-extrabold ring-1 ${Jm[s.level]}`,children:s.level}),v?.passed&&f("span",{className:"inline-flex items-center gap-0.5 text-[11px] font-bold text-[#2f9e6e]",children:[u(Qi,{size:12})," 통과"]}),!v?.passed&&v&&v.attempts>0&&f("span",{className:"text-[11px] font-bold text-[var(--dim)]",children:["채점 ",v.attempts,"회"]})]}),f("span",{className:"text-sm font-extrabold leading-snug",children:[p+1,". ",s.title]})]})},s.id)})}),u(_v,{chapter:t,exercise:r,progress:Jl(e,t,r),onSave:i},`${t.id}:${r.id}`)]})}function tg({chapter:t}){return f("section",{"aria-label":"강의 본문",className:"rounded-3xl bg-[var(--surface)] p-4 shadow-sm ring-1 ring-[var(--border)] sm:p-6",children:[u("h3",{className:"text-xl font-extrabold",children:"강의 본문"}),u("div",{className:"mt-4 space-y-7",children:t.lecture.map((e,i)=>f("article",{children:[f("h4",{className:"flex items-center gap-2 text-lg font-extrabold",children:[u("span",{className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white",style:{background:t.color},"aria-hidden":"true",children:i+1}),e.heading]}),f("div",{className:`mt-2.5 grid gap-4 ${e.code||e.diagram||e.image?"lg:grid-cols-[1.25fr_1fr]":""}`,children:[u("div",{className:"space-y-2.5",children:e.body.map((n,l)=>u("p",{className:"leading-relaxed text-[15px]",children:n},l))}),(e.code||e.diagram||e.image)&&f("div",{className:"min-w-0 space-y-3",children:[e.image&&u("img",{src:Hn[e.image],alt:`${e.heading} 일러스트`,className:"mx-auto max-h-56 w-auto rounded-2xl object-contain"}),e.diagram&&u("div",{className:"rounded-2xl bg-[var(--surface-alt)]/60 p-3 text-sm ring-1 ring-[var(--border)]",children:u(Uc,{kind:e.diagram})}),e.code&&f("div",{children:[f("div",{className:"mb-1.5 flex flex-wrap items-center gap-2",children:[u("span",{className:"rounded-md bg-[var(--code-bg)] px-2 py-0.5 font-mono text-xs font-bold text-[#ffd479]",children:e.code.title}),e.code.stdin!==void 0&&f("span",{className:"rounded-md bg-[var(--surface-alt)] px-2 py-0.5 font-mono text-xs text-[var(--dim)]",children:["입력: ",e.code.stdin]})]}),u(Gl,{code:e.code.code})]})]})]})]},e.heading))})]})}function eg({chapter:t}){return f("section",{"aria-label":"흔한 실수와 주의점",className:"rounded-3xl bg-[#fff8e6] p-4 ring-1 ring-[#f2b33d]/50 sm:p-5",children:[f("h3",{className:"flex items-center gap-2 text-lg font-extrabold text-[#6b4e00]",children:[u(As,{size:19})," 흔한 실수와 주의점"]}),u("ul",{className:"mt-3 grid gap-3 md:grid-cols-3",children:t.pitfalls.map((e)=>f("li",{className:"rounded-2xl bg-white/70 p-3.5 ring-1 ring-[#f2b33d]/40",children:[u("div",{className:"font-extrabold text-[#7f1d2d]",children:e.title}),u("p",{className:"mt-1 text-sm leading-relaxed text-[#5c4a12]",children:e.desc}),f("p",{className:"mt-2 flex gap-1.5 text-sm font-bold text-[#14532d]",children:[u("span",{className:"mt-0.5 shrink-0",children:u(Qi,{size:14})}),e.fix]})]},e.title))})]})}function ig({chapter:t,index:e,progressMap:i,onSave:n,onNavigate:l,onHome:a}){return f("div",{className:"space-y-5",children:[f("div",{children:[f("button",{type:"button",onClick:a,className:"inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-3 py-1.5 text-sm font-bold ring-1 ring-[var(--border)]",children:[u(ws,{size:15})," 학습 지도"]}),f("div",{className:"mt-3 flex flex-wrap items-end gap-x-3 gap-y-1",children:[f("span",{className:"rounded-full px-3 py-1 text-sm font-extrabold text-white",style:{background:t.color},children:[e+1,"챕터"]}),u("h2",{className:"text-3xl font-extrabold leading-tight",children:t.title}),u("span",{className:"pb-1 text-[var(--dim)]",children:t.subtitle})]}),u("ul",{className:"mt-3 flex flex-wrap gap-2",children:t.goals.map((c)=>u("li",{className:"rounded-full bg-[var(--surface)] px-3 py-1.5 text-[13px] font-semibold ring-1 ring-[var(--border)]",children:c},c))})]}),u(Gm,{chapter:t},t.id),u(tg,{chapter:t}),u("section",{"aria-label":t.ciciDetail.title,className:"rounded-3xl bg-[var(--surface)] p-4 shadow-sm ring-1 ring-[var(--border)] sm:p-5",children:f("div",{className:"flex flex-col gap-4 sm:flex-row",children:[f("div",{className:"shrink-0 text-center",children:[u("img",{src:Be[t.ciciDetail.pose],alt:"씨씨 캐릭터",className:"cici-bob mx-auto h-36 w-36 rounded-3xl object-cover ring-1 ring-[var(--border)]"}),u("div",{className:"mt-1.5 text-sm font-extrabold text-[var(--accent)]",children:"안내 고양이 씨씨"})]}),f("div",{className:"min-w-0",children:[u("h3",{className:"text-lg font-extrabold",children:t.ciciDetail.title}),t.ciciDetail.paragraphs.map((c,r)=>u("p",{className:"mt-2.5 leading-relaxed text-[15px]",children:c},r))]})]})}),u(eg,{chapter:t}),u(Pv,{chapter:t},`ex-${t.id}`),u($v,{chapter:t,progressMap:i,onSave:n},`tasks-${t.id}`),f("section",{"aria-label":"핵심 정리",className:"rounded-3xl p-4 ring-1 ring-[var(--border)] sm:p-5",style:{background:"var(--surface-alt)"},children:[f("h3",{className:"font-extrabold",children:[e+1,"챕터 핵심 정리"]}),u("ul",{className:"mt-2 space-y-1.5",children:t.summary.map((c)=>f("li",{className:"flex gap-2 text-[15px]",children:[u("span",{className:"mt-0.5 text-[var(--accent)]",children:u(Qi,{size:16})}),c]},c))})]}),f("nav",{"aria-label":"챕터 이동",className:"flex items-center justify-between gap-2 pb-2",children:[f("button",{type:"button",disabled:e===0,onClick:()=>l(e-1),className:"inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-4 py-2.5 font-bold ring-1 ring-[var(--border)] disabled:opacity-35",children:[u(Bc,{size:17})," 이전 챕터"]}),e<se.length-1?f("button",{type:"button",onClick:()=>l(e+1),className:"inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-2.5 font-bold text-[var(--on-accent)]",children:["다음 챕터: ",se[e+1].title,u(Hc,{size:17})]}):f("button",{type:"button",onClick:a,className:"inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-2.5 font-bold text-[var(--on-accent)]",children:[u(ws,{size:16})," 학습 지도로 돌아가기"]})]})]})}function ng({progressMap:t,onOpen:e}){let i=se.reduce((l,a)=>l+On(t,a),0),n=se.findIndex((l)=>On(t,l)<l.exercises.length);return f("div",{className:"space-y-6",children:[f("section",{className:"overflow-hidden rounded-3xl bg-[var(--surface)] shadow-sm ring-1 ring-[var(--border)]",children:[u("img",{src:Hn.hero,alt:"씨씨와 컴퓨터가 있는 아기자기한 공부방 일러스트",className:"aspect-[16/8] w-full object-cover sm:aspect-[16/6]"}),f("div",{className:"p-4 sm:p-6",children:[u("h2",{className:"text-2xl font-extrabold leading-tight sm:text-3xl",children:"씨씨와 함께하는 C언어 여행"}),u("p",{className:"mt-2 max-w-2xl leading-relaxed text-[var(--dim)]",children:"슬라이드를 넘기며 배우고, 판서로 표시하고, 그 자리에서 코드를 실행해 보세요. 챕터마다 강의 본문 6절과 기초부터 도전까지 실습 과제 10개가 기다리고 있어요. 모든 코드는 브라우저에 내장된 실제 Clang 컴파일러로 컴파일되어 실행됩니다."}),f("div",{className:"mt-4 flex flex-wrap items-center gap-3",children:[u("button",{type:"button",onClick:()=>e(n===-1?0:n),className:"rounded-full bg-[var(--accent)] px-5 py-2.5 font-extrabold text-[var(--on-accent)] shadow-sm transition hover:brightness-110",children:i===0?"1챕터부터 시작하기":n===-1?"처음부터 복습하기":`${n+1}챕터 이어서 학습하기`}),f("div",{className:"min-w-44 flex-1",children:[f("div",{className:"mb-1 flex justify-between text-xs font-bold text-[var(--dim)]",children:[u("span",{children:"실습 통과"}),f("span",{children:[i," / ",Ri," 실습"]})]}),u("div",{className:"h-3 overflow-hidden rounded-full bg-[var(--surface-alt)]",role:"progressbar","aria-valuenow":i,"aria-valuemin":0,"aria-valuemax":Ri,"aria-label":"실습 통과 진행률",children:u("div",{className:"h-full rounded-full bg-[var(--accent)] transition-all",style:{width:`${i/Ri*100}%`}})})]})]}),i===Ri&&f("div",{className:"mt-4 flex items-center gap-3 rounded-2xl bg-[#e2f5ec] p-3 ring-1 ring-[#2f9e6e]/50",children:[u("img",{src:Be.cheer,alt:"축하하는 씨씨",className:"h-14 w-14 rounded-xl object-cover"}),f("p",{className:"font-bold text-[#14532d]",children:["모든 챕터의 실습 ",Ri,"개를 전부 통과했어요. C언어 졸업 축하해요!"]})]})]})]}),f("section",{"aria-label":"챕터 목록",children:[u("h3",{className:"mb-3 text-xl font-extrabold",children:"학습 지도 · 12개 챕터"}),u("ol",{className:"grid gap-3 sm:grid-cols-2 lg:grid-cols-3",children:se.map((l,a)=>{let c=On(t,l),r=l.exercises.reduce((s,p)=>s+(Jl(t,l,p)?.attempts??0),0);return u("li",{children:f("button",{type:"button",onClick:()=>e(a),"aria-label":`${a+1}챕터 ${l.title} 열기 (실습 ${c}/${l.exercises.length} 통과)`,className:"group flex h-full w-full flex-col overflow-hidden rounded-3xl bg-[var(--surface)] text-left shadow-sm ring-1 ring-[var(--border)] transition hover:shadow-md",children:[l.image?u("img",{src:Hn[l.image],alt:"",className:"h-32 w-full object-cover object-center"}):u("div",{className:"dot-grid flex h-32 items-center justify-center",style:{background:"var(--surface-alt)"},"aria-hidden":"true",children:u("span",{className:"font-mono text-5xl font-extrabold",style:{color:l.color},children:["{ }","int","printf","+ %","if","for","[ ]","f(x)","*p","struct","FILE","malloc"][a]})}),f("div",{className:"flex flex-1 flex-col p-4",children:[f("div",{className:"flex items-center gap-2",children:[f("span",{className:"rounded-full px-2.5 py-0.5 text-xs font-extrabold text-white",style:{background:l.color},children:[a+1,"챕터"]}),c===l.exercises.length?f("span",{className:"inline-flex items-center gap-0.5 text-xs font-bold text-[#2f9e6e]",children:[u(Qi,{size:13})," 실습 완주"]}):c>0?f("span",{className:"text-xs font-bold text-[#2f9e6e]",children:["실습 ",c,"/",l.exercises.length," 통과"]}):r>0?f("span",{className:"text-xs font-bold text-[var(--dim)]",children:["도전 중 · 채점 ",r,"회"]}):null]}),u("span",{className:"mt-2 text-lg font-extrabold leading-snug",children:l.title}),u("span",{className:"mt-0.5 text-sm text-[var(--dim)]",children:l.subtitle}),f("span",{className:"mt-auto pt-3 text-sm font-bold text-[var(--accent)]",children:["슬라이드 ",l.slides.length,"장 · 강의 ",l.lecture.length,"절 · 실습 ",l.exercises.length,"개 →"]})]})]})},l.id)})})]}),f("section",{className:"flex flex-col items-center gap-4 rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)] sm:flex-row",children:[u("img",{src:Be.wave,alt:"손 흔드는 씨씨",className:"cici-bob h-28 w-28 rounded-3xl object-cover"}),f("div",{children:[u("h3",{className:"font-extrabold",children:"안내 고양이 씨씨를 소개해요"}),u("p",{className:"mt-1 leading-relaxed text-[var(--dim)]",children:"몸통이 C 모양인 씨씨는 각 챕터의 핵심 개념을 비유와 함께 자세히 설명해 줘요. 슬라이드에서는 판서 도구로 직접 표시하며 공부할 수 있고, 최대 화면 버튼을 누르면 발표 화면처럼 크게 볼 수 있어요."})]})]})]})}function Km(){let[t,e]=I(null),[i,n]=I({state:"idle",percent:null});ui(()=>{let v=Cm(n);return ys(),v},[]);let[l,a]=I(Iv),c=qc(()=>{let v=new Map;for(let g of l)v.set(g.chapterId,g);return v},[l]),r=Qn((v,g)=>{a((m)=>{let b=m.find((D)=>D.chapterId===v),A={chapterId:v,draftCode:g.draftCode,passed:g.passed===!0?!0:b?.passed??!1,attempts:(b?.attempts??0)+(g.countAttempt?1:0)},z=b?m.map((D)=>D.chapterId===v?A:D):[...m,A];try{localStorage.setItem(Zm,JSON.stringify(z))}catch{}return z})},[]),s=(v)=>{e(v),window.scrollTo({top:0})},p=se.reduce((v,g)=>v+On(c,g),0);return f("div",{className:"min-h-screen bg-[var(--bg)] text-[var(--text)]",children:[u("header",{className:"sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/92 pt-safe backdrop-blur",children:f("div",{className:"mx-auto flex max-w-6xl items-center gap-2.5 px-4 py-2",children:[f("button",{type:"button",onClick:()=>e(null),"aria-label":"학습 지도로 이동",className:"flex items-center gap-2.5 rounded-full pr-2 text-left",children:[u("img",{src:Be.wave,alt:"",className:"h-10 w-10 rounded-full object-cover ring-2 ring-[var(--accent)]/40"}),f("span",{className:"leading-tight",children:[u("span",{className:"block font-extrabold",children:"C언어 강좌"}),u("span",{className:"hidden whitespace-nowrap text-xs text-[var(--dim)] min-[430px]:block",children:"씨씨와 함께하는 코딩 여행"})]})]}),f("div",{className:"ml-auto flex items-center gap-2",children:[u("label",{className:"sr-only",htmlFor:"chapter-select",children:"챕터 선택"}),f("select",{id:"chapter-select",value:t??-1,onChange:(v)=>{let g=Number(v.target.value);if(g===-1)e(null);else s(g)},className:"max-w-44 rounded-full bg-[var(--surface)] px-3 py-2 text-sm font-bold ring-1 ring-[var(--border)] outline-none",children:[u("option",{value:-1,children:"학습 지도"}),se.map((v,g)=>f("option",{value:g,children:[g+1,". ",v.title," (",On(c,v),"/",v.exercises.length,")"]},v.id))]}),u("span",{className:"whitespace-nowrap rounded-full bg-[var(--surface)] px-3 py-2 text-xs font-bold ring-1 ring-[var(--border)] sm:text-sm",role:"status","aria-label":"내장 컴파일러 준비 상태",children:i.state==="ready"?"내장 Clang 22 준비 완료":i.state==="error"?"컴파일러 로드 실패":i.percent!=null?`컴파일러 준비 중… ${i.percent}%`:"컴파일러 준비 중…"}),f("a",{href:"https://samcho93.github.io/studyCkutTest/",target:"_blank",rel:"noopener noreferrer",className:"whitespace-nowrap rounded-full bg-[var(--surface)] px-3 py-2 text-xs font-bold ring-1 ring-[var(--border)] transition hover:ring-[var(--accent)] sm:text-sm",children:[u("span",{className:"hidden sm:inline",children:"문제풀이 사이트"}),u("span",{className:"sm:hidden",children:"문제풀이"})]}),f("span",{className:"hidden rounded-full bg-[var(--surface)] px-3 py-2 text-sm font-bold ring-1 ring-[var(--border)] sm:inline",children:["통과 ",p,"/",Ri]})]})]})}),f("main",{className:"mx-auto max-w-6xl px-4 pb-10 pt-4",children:[t===null?u(ng,{progressMap:c,onOpen:s}):u(ig,{chapter:se[t],index:t,progressMap:c,onSave:r,onNavigate:s,onHome:()=>e(null)}),u("footer",{className:"mt-8 text-center text-xs leading-relaxed text-[var(--dim)]",children:"코드는 내장 Clang 22 · C17 표준으로 이 브라우저 안에서 컴파일되어 실행돼요. 코드가 외부로 전송되지 않습니다. 학습 기록과 작성 중인 코드는 이 브라우저에 자동 저장됩니다."})]})]})}var Fm=document.getElementById("root");if(!Fm)throw Error("missing root element");bs(Fm).render(u(Rc,{children:u(Km,{})}));
