(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,ee=33777,N=33778,te=33779,P=35840,F=35841,ne=35842,re=35843,ie=36196,ae=37492,I=37496,oe=37488,se=37489,ce=37490,le=37491,ue=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,et=36283,tt=36284,nt=36285,rt=36286,it=2300,at=2301,L=2302,ot=2303,st=2400,ct=2401,R=2402,lt=3200,ut=`srgb`,dt=`srgb-linear`,ft=`linear`,pt=`srgb`,mt=7680,ht=35044,gt=2e3;function _t(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function vt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function bt(){let e=yt(`canvas`);return e.style.display=`block`,e}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,z(...e))}function Tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nn=1234567,rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+`-`+tn[t&255]+tn[t>>8&255]+`-`+tn[t>>16&15|64]+tn[t>>24&255]+`-`+tn[n&63|128]+tn[n>>8&255]+`-`+tn[n>>16&255]+tn[n>>24&255]+tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]).toLowerCase()}function sn(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t){return(e%t+t)%t}function ln(e,t,n){return(1-n)*e+n*t}function un(e){return 2**Math.floor(Math.log2(e))}function dn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V={DEG2RAD:rn,RAD2DEG:an,generateUUID:on,clamp:sn,euclideanModulo:cn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ln,damp:function(e,t,n,r){return ln(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nn=e);let t=nn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rn},radToDeg:function(e){return e*an},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:un,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pn,denormalize:fn},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new U,gn=new mn,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new W,vn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:dt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ft:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[dt]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=yt(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new U,rr=class r extends en{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=on(),this.name=``,this.source=new En(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=sn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this.w=sn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this.w=sn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends en{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cr=class extends rr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*P,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*P,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*P,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=gt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=gt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new U,dr=new lr,fr=new U(0,0,0),pr=new U(1,1,1),mr=new U,hr=new U,gr=new U,_r=new lr,vr=new mn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-sn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(sn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new U,Cr=new mn,wr=new lr,Tr=new U,Er=new U,ei=new U,ti=new mn,ni=new U(1,0,0),ri=new U(0,1,0),ii=new U(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new yr,r=new mn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lr},normalMatrix:{value:new W}}),this.matrix=new lr,this.matrixWorld=new lr,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new U(0,1,0);var G=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fi={type:`move`},pi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new G,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new G,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new G,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new G;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hi={h:0,s:0,l:0},gi={h:0,s:0,l:0};function _i(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=cn(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_i(i,r,e+1/3),this.g=_i(i,r,e),this.b=_i(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=ut){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=mi[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return bn.workingToColorSpace(vi.copy(this),e),Math.round(sn(vi.r*255,0,255))*65536+Math.round(sn(vi.g*255,0,255))*256+Math.round(sn(vi.b*255,0,255))}getHexString(e=ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(vi.copy(this),t);let n=vi.r,r=vi.g,i=vi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=ut){bn.workingToColorSpace(vi.copy(this),e);let t=vi.r,n=vi.g,r=vi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(gi),hi.s===0&&(hi.h=gi.h),gi.s===0&&(gi.h=hi.h);let n=ln(hi.h,gi.h,t),r=ln(hi.s,gi.s,t),i=ln(hi.l,gi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new K;K.NAMES=mi;var yi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},bi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new U,Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new U,ea=new U,ta=new U,na=new U,ra=new U,ia=new ir,aa=new ir,oa=new ir,sa=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xi.subVectors(e,t),r.cross(xi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xi.subVectors(r,t),Si.subVectors(n,t),Ci.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Si),s=xi.dot(Ci),c=Si.dot(Si),l=Si.dot(Ci),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wi)!==null&&wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wi.x),s.addScaledVector(a,wi.y),s.addScaledVector(o,wi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ia.setScalar(0),aa.setScalar(0),oa.setScalar(0),ia.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,n),oa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ia,i.x),a.addScaledVector(aa,i.y),a.addScaledVector(oa,i.z),a}static isFrontFacing(e,t,n,r){return xi.subVectors(n,t),Si.subVectors(e,t),xi.cross(Si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),xi.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ti.subVectors(r,n),Ei.subVectors(i,n),ta.subVectors(e,n);let s=Ti.dot(ta),c=Ei.dot(ta);if(s<=0&&c<=0)return t.copy(n);na.subVectors(e,r);let l=Ti.dot(na),u=Ei.dot(na);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ti,a);ra.subVectors(e,i);let f=Ti.dot(ra),p=Ei.dot(ra);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ei,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ea.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ea,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ti,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ca=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ua.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ua.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ua.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ua):ua.fromBufferAttribute(r,t),ua.applyMatrix4(e.matrixWorld),this.expandByPoint(ua);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ua),ua.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),ya.subVectors(this.max,va),fa.subVectors(e.a,va),pa.subVectors(e.b,va),ma.subVectors(e.c,va),!Ca(Sa,fa,pa,ma,ya)))return!1;ha.subVectors(pa,fa),ga.subVectors(ma,pa),_a.subVectors(fa,ma);let t=[0,-ha.z,ha.y,0,-ga.z,ga.y,0,-_a.z,_a.y,ha.z,0,-ha.x,ga.z,0,-ga.x,_a.z,0,-_a.x,-ha.y,ha.x,0,-ga.y,ga.x,0,-_a.y,_a.x,0];return Ca(t,fa,pa,ma,ya)?(ba.crossVectors(ha,ga),t=[ba.x,ba.y,ba.z],Ca(t,fa,pa,ma,ya)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ua).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ua).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(la[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),la[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),la[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),la[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),la[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),la[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),la[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),la[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(la)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},la=[new U,new U,new U,new U,new U,new U,new U,new U],ua=new U,da=new ca,fa=new U,pa=new U,ma=new U,ha=new U,ga=new U,_a=new U,va=new U,ya=new U,ba=new U,xa=new U,Sa=[1,0,0,0,1,0,0,0,1];function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xa.fromArray(e,a);let o=i.x*Math.abs(xa.x)+i.y*Math.abs(xa.y)+i.z*Math.abs(xa.z),s=t.dot(xa),c=n.dot(xa),l=r.dot(xa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new U,Ta=new H,Ea=0,eo=class extends en{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ht,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.round(e*t)}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ro=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},io=new ca,ao=new U,oo=new U,so=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?io.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ao,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(oo)),this.expandByPoint(ao.copy(e.center).sub(oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},co=0,lo=new lr,uo=new di,fo=new U,po=new ca,mo=new ca,ho=new U,go=new U,_o=new U,vo=class e extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(_t(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ro(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,po.min),_o.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(po.min,mo.min),_o.addVectors(po.max,mo.max),po.expandByPoint(go),po.expandByPoint(_o)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yo=new U,bo=new U,xo=new W,So=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yo.subVectors(n,t).cross(bo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xo.getNormalMatrix(e),r=this.coplanarPoint(yo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Co=0,wo=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mt,this.stencilZFail=mt,this.stencilZPass=mt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new So().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},To=new U,Eo=new U,es=new U,ts=new U,ns=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,To)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=To.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(To.copy(this.origin).addScaledVector(this.direction,t),To.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Eo.copy(e).add(t).multiplyScalar(.5),es.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Eo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(es),o=ts.dot(this.direction),s=-ts.dot(es),c=ts.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Eo).addScaledVector(es,d),f}intersectSphere(e,t){if(e.radius<0)return null;To.subVectors(e.center,this.origin);let n=To.dot(this.direction),r=To.dot(To)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,To)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,F=T-N*D,ne=E-te*D,re=O-N*A,ie=k-te*A,ae=j-N*ee,I=M-te*ee,oe=ae*ie-I*re,se=F*I-ne*ae,ce=re*ne-ie*F;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=P*(oe*D+se*A+ce*ee);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends wo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},is=new lr,as=new ns,os=new so,ss=new U,cs=new U,ls=new U,us=new U,ds=new U,fs=new U,ps=new U,ms=new H,hs=new H,gs=new H,_s=new ir,vs=new ir,ys=new U,bs=new U,q=class extends di{constructor(e=new vo,t=new rs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){vs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_s.fromBufferAttribute(a[e],t),o?vs.addScaledVector(_s,r):vs.addScaledVector(_s.sub(n),r))}n.add(vs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere),os.applyMatrix4(i),as.copy(e.ray).recast(e.near),os.containsPoint(as.origin)===!1&&(as.intersectSphere(os,ss)===null||as.origin.distanceToSquared(ss)>(e.far-e.near)**2)||(is.copy(i).invert(),as.copy(e.ray).applyMatrix4(is),(n.boundingBox===null||as.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ss(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ss(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ss(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ss(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xs(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bs.copy(s),bs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bs);return c<n.near||c>n.far?null:{distance:c,point:bs.clone(),object:e}}function Ss(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,cs),e.getVertexAttribute(`position`,c,ls),e.getVertexAttribute(`position`,l,us);let u=xs(e,t,n,r,cs,ls,us,ys);if(u){let t=new U;sa.getBarycoord(ys,cs,ls,us,t),i&&(e.getVertexAttribute(`uv`,s,ms),e.getVertexAttribute(`uv`,c,hs),e.getVertexAttribute(`uv`,l,gs),u.uv=new H().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ms),e.getVertexAttribute(`uv1`,c,hs),e.getVertexAttribute(`uv1`,l,gs),u.uv1=new H().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ds),e.getVertexAttribute(`normal`,c,fs),e.getVertexAttribute(`normal`,l,ps),u.normal=new U().addScaledVector(ds,t.x).addScaledVector(fs,t.y).addScaledVector(ps,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};sa.getNormal(cs,ls,us,n.normal),u.face=n,u.barycoord=t}return u}var Cs=class extends rr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ws=new so,Ts=new H(.5,.5),Es=new U,ec=class{constructor(e=new So,t=new So,n=new So,r=new So,i=new So,a=new So){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476+Ts.distanceTo(e.center),ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Es.x=r.normal.x>0?e.max.x:e.min.x,Es.y=r.normal.y>0?e.max.y:e.min.y,Es.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Es)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tc=new lr,nc=class e{constructor(){this.coordinateSystem=gt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ec),n[e].setFromProjectionMatrix(tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ec),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rc=class extends wo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ic=new lr,ac=new ns,oc=new so,sc=new U,cc=class extends di{constructor(e=new vo,t=new rc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(r),oc.radius+=i,e.ray.intersectsSphere(oc)===!1)return;ic.copy(r).invert(),ac.copy(e.ray).applyMatrix4(ic);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sc.fromBufferAttribute(l,n),lc(sc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sc.fromBufferAttribute(l,a),lc(sc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function lc(e,t,n,r,i,a,o){let s=ac.distanceSqToPoint(e);if(s<n){let n=new U;ac.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var uc=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dc=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fc=class extends rr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pc=class extends fc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mc=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},J=class e extends vo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ro(c,3)),this.setAttribute(`normal`,new ro(l,3)),this.setAttribute(`uv`,new ro(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hc=class e extends vo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ro(o,3)),this.setAttribute(`normal`,new ro(s,3)),this.setAttribute(`uv`,new ro(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},gc=class e extends vo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ro(a,3)),this.setAttribute(`normal`,new ro(o,3)),this.setAttribute(`uv`,new ro(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Y=class e extends vo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ro(u,3)),this.setAttribute(`normal`,new ro(d,3)),this.setAttribute(`uv`,new ro(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_c=class e extends Y{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vc=class e extends vo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new ro(i,3)),this.setAttribute(`normal`,new ro(i.slice(),3)),this.setAttribute(`uv`,new ro(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},yc=class e extends vc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},bc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new lr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(sn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(sn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xc=class extends bc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sc=class extends xc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Cc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var wc=new U,Tc=new U,Ec=new Cc,el=new Cc,tl=new Cc,nl=class extends bc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Tc.subVectors(r[0],r[1]).add(r[0]),c=Tc);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(wc.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=wc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ec.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),el.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),tl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ec.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),el.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),tl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ec.calc(s),el.calc(s),tl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function il(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function al(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var ol=class extends bc{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(al(e,r.x,i.x,a.x,o.x),al(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends bc{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(al(e,r.x,i.x,a.x,o.x),al(e,r.y,i.y,a.y,o.y),al(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends bc{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends bc{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends bc{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(il(e,r.x,i.x,a.x),il(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends bc{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(il(e,r.x,i.x,a.x),il(e,r.y,i.y,a.y),il(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:nl,CubicBezierCurve:ol,CubicBezierCurve3:sl,EllipseCurve:xc,LineCurve:cl,LineCurve3:ll,QuadraticBezierCurve:ul,QuadraticBezierCurve3:dl,SplineCurve:class extends bc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(rl(o,s.x,c.x,l.x,u.x),rl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}}}),pl=class e extends vo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ml=class e extends vo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new ro(s,3)),this.setAttribute(`normal`,new ro(c,3)),this.setAttribute(`uv`,new ro(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},hl=class e extends vo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gl=class e extends vo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ro(c,3)),this.setAttribute(`normal`,new ro(l,3)),this.setAttribute(`uv`,new ro(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},_l=class e extends vo{constructor(e=new dl(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new ro(u,3)),this.setAttribute(`normal`,new ro(d,3)),this.setAttribute(`uv`,new ro(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new fl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bl(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function yl(e){let t={};for(let n=0;n<e.length;n++){let r=vl(e[n]);for(let e in r)t[e]=r[e]}return t}function bl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xl(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Sl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var Cl={clone:vl,merge:yl},wl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,El=class extends wo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wl,this.fragmentShader=Tl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vl(e.uniforms),this.uniformsGroups=xl(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},eu=class extends El{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},X=class extends wo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tu=class extends wo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=lt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nu=class extends wo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ru(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function iu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var au=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ou=class extends au{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:st,endingEnd:st}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ct:i=e,o=2*t-n;break;case R:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ct:a=e,s=2*n-t;break;case R:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},su=class extends au{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cu=class extends au{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lu=class extends au{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=fu(n,t,g,y,r);i[p]=uu(x,o,_,b,m)}return i}};function uu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function du(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function fu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=uu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=du(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var pu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ru(t,this.TimeBufferType),this.values=ru(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ru(e.times,Array),values:ru(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),iu(e.settings)&&(n.settings={inTangents:ru(e.settings.inTangents,Array),outTangents:ru(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case it:t=this.InterpolantFactoryMethodDiscrete;break;case at:t=this.InterpolantFactoryMethodLinear;break;case L:t=this.InterpolantFactoryMethodSmooth;break;case ot:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return it;case this.InterpolantFactoryMethodLinear:return at;case this.InterpolantFactoryMethodSmooth:return L;case this.InterpolantFactoryMethodBezier:return ot}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;iu(this.settings)&&(mu(this.settings.inTangents,e),mu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;iu(this.settings)&&(hu(this.settings.inTangents,e),hu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&vt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===L,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,iu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function mu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function hu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}pu.prototype.ValueTypeName=``,pu.prototype.TimeBufferType=Float32Array,pu.prototype.ValueBufferType=Float32Array,pu.prototype.DefaultInterpolation=at;var gu=class extends pu{constructor(e,t,n){super(e,t,n)}};gu.prototype.ValueTypeName=`bool`,gu.prototype.ValueBufferType=Array,gu.prototype.DefaultInterpolation=it,gu.prototype.InterpolantFactoryMethodLinear=void 0,gu.prototype.InterpolantFactoryMethodSmooth=void 0;var _u=class extends pu{constructor(e,t,n,r){super(e,t,n,r)}};_u.prototype.ValueTypeName=`color`;var vu=class extends pu{constructor(e,t,n,r){super(e,t,n,r)}};vu.prototype.ValueTypeName=`number`;var yu=class extends au{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},bu=class extends pu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}};bu.prototype.ValueTypeName=`quaternion`,bu.prototype.InterpolantFactoryMethodSmooth=void 0;var xu=class extends pu{constructor(e,t,n){super(e,t,n)}};xu.prototype.ValueTypeName=`string`,xu.prototype.ValueBufferType=Array,xu.prototype.DefaultInterpolation=it,xu.prototype.InterpolantFactoryMethodLinear=void 0,xu.prototype.InterpolantFactoryMethodSmooth=void 0;var Su=class extends pu{constructor(e,t,n,r){super(e,t,n,r)}};Su.prototype.ValueTypeName=`vector`;var Cu=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wu=class extends Cu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Tu=new lr,Eu=new U,ed=new U,td=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new lr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ec,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ed),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Tu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nd=new U,rd=new mn,id=new U,ad=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lr,this.projectionMatrix=new lr,this.projectionMatrixInverse=new lr,this.coordinateSystem=gt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nd,rd,id),id.x===1&&id.y===1&&id.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nd,rd,id.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(nd,rd,id),id.x===1&&id.y===1&&id.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nd,rd,id.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},od=new U,sd=new H,cd=new H,ld=class extends ad{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){od.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(od.x,od.y).multiplyScalar(-e/od.z),od.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(od.x,od.y).multiplyScalar(-e/od.z)}getViewSize(e,t){return this.getViewBounds(e,sd,cd),t.subVectors(cd,sd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ud=class extends td{constructor(){super(new ld(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=an*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},dd=class extends Cu{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ud}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fd=class extends ad{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pd=class extends td{constructor(){super(new fd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},md=class extends Cu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new pd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hd=class extends Cu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},gd=-90,_d=1,vd=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ld(gd,_d,e,t);r.layers=this.layers,this.add(r);let i=new ld(gd,_d,e,t);i.layers=this.layers,this.add(i);let a=new ld(gd,_d,e,t);a.layers=this.layers,this.add(a);let o=new ld(gd,_d,e,t);o.layers=this.layers,this.add(o);let s=new ld(gd,_d,e,t);s.layers=this.layers,this.add(s);let c=new ld(gd,_d,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yd=class extends ld{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bd=RegExp(`[\\[\\]\\.:\\/]`,`g`),xd=`[^\\[\\]\\.:\\/]`,Sd=`((?:WC+[\\/:])*)`.replace(`WC`,xd),Cd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xd),wd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xd),Td=RegExp(`^`+Sd+`([^\\[\\]:\\/]+)?`+Cd+wd+`$`),Ed=[`material`,`materials`,`bones`,`map`],ef=[`__proto__`,`constructor`,`prototype`],tf=class{constructor(e,t,n){let r=n||nf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bd,``)}static parseTrackName(e){let t=Td.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ed.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ef.includes(r)||ef.includes(n.objectIndex)||ef.includes(i)||ef.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nf.Composite=tf,nf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nf.prototype.GetterByBindingType=[nf.prototype._getValue_direct,nf.prototype._getValue_array,nf.prototype._getValue_arrayElement,nf.prototype._getValue_toArray],nf.prototype.SetterByBindingTypeAndVersioning=[[nf.prototype._setValue_direct,nf.prototype._setValue_direct_setNeedsUpdate,nf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nf.prototype._setValue_array,nf.prototype._setValue_array_setNeedsUpdate,nf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nf.prototype._setValue_arrayElement,nf.prototype._setValue_arrayElement_setNeedsUpdate,nf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nf.prototype._setValue_fromArray,nf.prototype._setValue_fromArray_setNeedsUpdate,nf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rf=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,z(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function af(e,t,n,r){let i=of(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case re:return Math.max(e,16)*Math.max(t,8)/4;case P:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function of(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function sf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var lf={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},uf=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new J(5,5,5),i=new El({name:`CubemapFromEquirect`,uniforms:vl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new vd(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},df=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vd(1,10,null),this._boxMesh=new q(new J(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ff(e,t,n){return new uf(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:dt,depthBuffer:n})}function pf(e,t,n){return new El({name:e,uniforms:t,vertexShader:lf.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function mf(e){return pf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function hf(e){return pf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gf=256,_f=256,vf=512,yf=class{constructor(e){this._cubeMapGenerator=new df(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(un(6/i),16),gf),s=Math.min(2*a,_f),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ff(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bf());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(un(n),_f),vf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ff(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function bf(){return pf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Z={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},xf={basic:{uniforms:yl([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:lf.meshbasic_vert,fragmentShader:lf.meshbasic_frag},lambert:{uniforms:yl([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:lf.meshlambert_vert,fragmentShader:lf.meshlambert_frag},phong:{uniforms:yl([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lf.meshphong_vert,fragmentShader:lf.meshphong_frag},standard:{uniforms:yl([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lf.meshphysical_vert,fragmentShader:lf.meshphysical_frag},toon:{uniforms:yl([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new K(0)}}]),vertexShader:lf.meshtoon_vert,fragmentShader:lf.meshtoon_frag},matcap:{uniforms:yl([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:lf.meshmatcap_vert,fragmentShader:lf.meshmatcap_frag},points:{uniforms:yl([Z.points,Z.fog]),vertexShader:lf.points_vert,fragmentShader:lf.points_frag},dashed:{uniforms:yl([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lf.linedashed_vert,fragmentShader:lf.linedashed_frag},depth:{uniforms:yl([Z.common,Z.displacementmap]),vertexShader:lf.depth_vert,fragmentShader:lf.depth_frag},normal:{uniforms:yl([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:lf.meshnormal_vert,fragmentShader:lf.meshnormal_frag},sprite:{uniforms:yl([Z.sprite,Z.fog]),vertexShader:lf.sprite_vert,fragmentShader:lf.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lf.background_vert,fragmentShader:lf.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:lf.backgroundCube_vert,fragmentShader:lf.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lf.cube_vert,fragmentShader:lf.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lf.equirect_vert,fragmentShader:lf.equirect_frag},distance:{uniforms:yl([Z.common,Z.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lf.distance_vert,fragmentShader:lf.distance_frag},shadow:{uniforms:yl([Z.lights,Z.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:lf.shadow_vert,fragmentShader:lf.shadow_frag}};xf.physical={uniforms:yl([xf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:lf.meshphysical_vert,fragmentShader:lf.meshphysical_frag};var Sf={r:0,b:0,g:0},Cf=new lr,wf=new W;wf.set(-1,0,0,0,1,0,0,0,1);function Tf(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new yf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(Sf,Sl(e)),n.buffers.color.setClear(Sf.r,Sf.g,Sf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new J(1,1,1),new El({name:`BackgroundCubeMaterial`,uniforms:vl(xf.backgroundCube.uniforms),vertexShader:xf.backgroundCube.vertexShader,fragmentShader:xf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wf),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==pt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new pl(2,2),new El({name:`BackgroundMaterial`,uniforms:vl(xf.background.uniforms),vertexShader:xf.background.vertexShader,fragmentShader:xf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==pt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Ef(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ep(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function tp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function np(e){let t=this,n=null,r=0,i=!1,a=!1,o=new So,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var rp=256,ip=3,ap=20,op=256,sp=16,cp=3,lp=new U,up=new K,dp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new df(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=lp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(up));let h=new vd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rp,un(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?rp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ff(e,!1,!1),n=Math.log2(e)-ip;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ff(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fp(),this._integrationMaterial=pp());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/sp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-cp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(op*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mp());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function fp(){return pf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${op}u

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
	`)}function pp(){return pf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function mp(){return pf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ap}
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
	`)}function hp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new uf(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new dp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new dp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function gp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _p(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?no:to)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function vp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function yp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function bp(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new sr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function xp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Sp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Cp(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vo;u.setAttribute(`position`,new ro([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ro([0,2,0,0,2,0],2));let d=new eu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new fd(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Sp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var wp=new rr,Tp=new fc(1,1),Ep=new pc(1),em=new sr,tm=new cr,nm=new uc,rm=[],im=[],am=new Float32Array(16),om=new Float32Array(9),sm=new Float32Array(4);function cm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rm[i];if(a===void 0&&(a=new Float32Array(i),rm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function lm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function um(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function dm(e,t){let n=im[t];n===void 0&&(n=new Int32Array(t),im[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function pm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lm(n,t))return;e.uniform2fv(this.addr,t),um(n,t)}}function mm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(lm(n,t))return;e.uniform3fv(this.addr,t),um(n,t)}}function hm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lm(n,t))return;e.uniform4fv(this.addr,t),um(n,t)}}function gm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),um(n,t)}else{if(lm(n,r))return;sm.set(r),e.uniformMatrix2fv(this.addr,!1,sm),um(n,r)}}function _m(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),um(n,t)}else{if(lm(n,r))return;om.set(r),e.uniformMatrix3fv(this.addr,!1,om),um(n,r)}}function vm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),um(n,t)}else{if(lm(n,r))return;am.set(r),e.uniformMatrix4fv(this.addr,!1,am),um(n,r)}}function ym(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function bm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lm(n,t))return;e.uniform2iv(this.addr,t),um(n,t)}}function xm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lm(n,t))return;e.uniform3iv(this.addr,t),um(n,t)}}function Sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lm(n,t))return;e.uniform4iv(this.addr,t),um(n,t)}}function Cm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lm(n,t))return;e.uniform2uiv(this.addr,t),um(n,t)}}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lm(n,t))return;e.uniform3uiv(this.addr,t),um(n,t)}}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lm(n,t))return;e.uniform4uiv(this.addr,t),um(n,t)}}function eh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function th(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?eh(Tp):wp,n.setTexture2D(t||a,i)}function nh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||tm,i)}function rh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?eh(Ep):nm,n.setTextureCube(t||a,i)}function ih(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||em,i)}function ah(e){switch(e){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return hm;case 35674:return gm;case 35675:return _m;case 35676:return vm;case 5124:case 35670:return ym;case 35667:case 35671:return bm;case 35668:case 35672:return xm;case 35669:case 35673:return Sm;case 5125:return Cm;case 36294:return wm;case 36295:return Tm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return th;case 35679:case 36299:case 36307:return nh;case 35680:case 36300:case 36308:case 36293:return rh;case 36289:case 36303:case 36311:case 36292:return ih}}function oh(e,t){e.uniform1fv(this.addr,t)}function sh(e,t){let n=cm(t,this.size,2);e.uniform2fv(this.addr,n)}function ch(e,t){let n=cm(t,this.size,3);e.uniform3fv(this.addr,n)}function lh(e,t){let n=cm(t,this.size,4);e.uniform4fv(this.addr,n)}function uh(e,t){let n=cm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dh(e,t){let n=cm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fh(e,t){let n=cm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ph(e,t){e.uniform1iv(this.addr,t)}function mh(e,t){e.uniform2iv(this.addr,t)}function hh(e,t){e.uniform3iv(this.addr,t)}function gh(e,t){e.uniform4iv(this.addr,t)}function _h(e,t){e.uniform1uiv(this.addr,t)}function vh(e,t){e.uniform2uiv(this.addr,t)}function yh(e,t){e.uniform3uiv(this.addr,t)}function bh(e,t){e.uniform4uiv(this.addr,t)}function xh(e,t,n){let r=this.cache,i=t.length,a=dm(n,i),o;lm(r,a)||(e.uniform1iv(this.addr,a),um(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?eh(Tp):wp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Sh(e,t,n){let r=this.cache,i=t.length,a=dm(n,i);lm(r,a)||(e.uniform1iv(this.addr,a),um(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||tm,a[e])}function Ch(e,t,n){let r=this.cache,i=t.length,a=dm(n,i),o;lm(r,a)||(e.uniform1iv(this.addr,a),um(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?eh(Ep):nm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function wh(e,t,n){let r=this.cache,i=t.length,a=dm(n,i);lm(r,a)||(e.uniform1iv(this.addr,a),um(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||em,a[e])}function Th(e){switch(e){case 5126:return oh;case 35664:return sh;case 35665:return ch;case 35666:return lh;case 35674:return uh;case 35675:return dh;case 35676:return fh;case 5124:case 35670:return ph;case 35667:case 35671:return mh;case 35668:case 35672:return hh;case 35669:case 35673:return gh;case 5125:return _h;case 36294:return vh;case 36295:return yh;case 36296:return bh;case 35678:case 36198:case 36298:case 36306:case 35682:return xh;case 35679:case 36299:case 36307:return Sh;case 35680:case 36300:case 36308:case 36293:return Ch;case 36289:case 36303:case 36311:case 36292:return wh}}var Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ah(t.type)}},eg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Th(t.type)}},tg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ng=/(\w+)(\])?(\[|\.)?/g;function rg(e,t){e.seq.push(t),e.map[t.id]=t}function ig(e,t,n){let r=e.name,i=r.length;for(ng.lastIndex=0;;){let a=ng.exec(r),o=ng.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){rg(n,l===void 0?new Eh(s,e,t):new eg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new tg(s),rg(n,e)),n=e}}}var ag=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ig(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function og(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var sg=37297,cg=0;function lg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ug=new W;function dg(e){bn._getMatrix(ug,bn.workingColorSpace,e);let t=`mat3( ${ug.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case ft:return[t,`LinearTransferOETF`];case pt:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function fg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+lg(e.getShaderSource(t),r)}return i}var pg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},mg=new U;function hg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function gg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function _g(e){return e!==``}function vg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xg(e){return e.replace(bg,Sg)}function Sg(e,t){let n=lf[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return xg(n)}var Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wg(e){return e.replace(Cg,Tg)}function Tg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Eg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var e_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},t_={302:`ENVMAP_MODE_REFRACTION`},n_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function r_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return e_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:t_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:n_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_g).join(`
`),p=hg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_g).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_g).join(`
`)).length>0&&(g+=`
`)):(h=[Eg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_g).join(`
`),g=[Eg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:lf.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=pg[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,lf.colorspace_pars_fragment,function(e,t){let n=dg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(mg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mg.x.toFixed(4)}, ${mg.y.toFixed(4)}, ${mg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_g).join(`
`)),o=xg(o),o=vg(o,n),o=yg(o,n),s=xg(s),s=vg(s,n),s=yg(s,n),o=wg(o),s=wg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=og(i,i.VERTEX_SHADER,v),x=og(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=fg(i,b,`vertex`),n=fg(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ag(i,m),w=gg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,sg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var i_=0,a_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new o_(e),t.set(e,n)),n}},o_=class{constructor(e){this.id=i_++,this.code=e,this.usedTimes=0}};function s_(e,t,n,r,i,a){let o=new br,s=new a_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=xf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,F=!!x,ne=F&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,L=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,R=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(R=e.toneMapping);let lt=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?lt.length-1:null,envMapSize:ne?lt[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:I,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||L),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=xf[t];n=Cl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new r_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function c_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function l_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||l_),r.length>1&&r.sort(t||u_),i.length>1&&i.sort(t||u_)}}}function f_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new d_,e.set(t,[i])):n>=r.length?(i=new d_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function p_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function m_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var h_=0;function g_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function __(e){let t=new p_,n=m_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new lr,o=new lr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(g_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=h_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function v_(e){let t=new __(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function y_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new v_(e),t.set(n,[a])):r>=i.length?(a=new v_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,S_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],C_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],w_=new lr,T_=new U,E_=new U;function e1(e,t,n){let i=new ec,a=new H,s=new H,c=new ir,l=new tu,u=new nu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new El({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:b_,fragmentShader:x_}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new vo;y.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new q(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new or(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new fc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new uf(a.x),p.map.depthTexture=new pc(a.x,m)):(p.map=new or(a.x,a.y),p.map.depthTexture=new fc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),T_.setFromMatrixPosition(d.matrixWorld),e.position.copy(T_),E_.copy(e.position),E_.add(S_[t]),e.up.copy(C_[t]),e.lookAt(E_),e.updateMatrixWorld(),n.makeTranslation(-T_.x,-T_.y,-T_.z),w_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(w_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function t1(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let ee=null,N={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),F=new ir().fromArray(te),ne=new ir().fromArray(P);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ae(e.CULL_FACE),ce(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),ee!==t&&(e.activeTexture(t),ee=t)},bindTexture:function(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+k-1:ee);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ee=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function n1(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):yt(`canvas`)}function O(e,t,n){let r=1,i=tt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function j(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function M(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?ft:bn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function ee(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function F(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,F),P(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),oe(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&I(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function I(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function oe(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&re(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let se=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ue(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let de={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},fe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},pe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function me(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,de[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,de[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,de[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,fe[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,fe[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,pe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function he(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,F),te(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ce(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&I(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ge(r.start,t.width,4),c=ge(n.start,t.width,4);r.start<=o+1&&s===c&&ge(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ve(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=he(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=bn.getPrimaries(bn.workingColorSpace),n=t.colorSpace===``?null:bn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=et(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=M(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);me(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=N(t,s);if(t.isDepthTexture)f=ee(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&_e(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=af(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=af(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=tt(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=tt(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n){if(t.image.length!==6)return;let r=he(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=bn.getPrimaries(bn.workingColorSpace),o=t.colorSpace===``?null:bn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=et(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=M(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h),C;if(me(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=ee(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=tt(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=M(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Te(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function xe(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=ee(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Ee(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Te(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Te(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=M(i.internalFormat,a,o,i.normalized,i.colorSpace);Ee(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Te(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Te(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Se(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ue(t.depthTexture,0):le(t.depthTexture,0);let o=i.__webglTexture,s=Te(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Se(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Se(t.__webglFramebuffer[0],e,0):Se(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),xe(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),xe(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(p.maxSamples,e.samples)}function Ee(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function et(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=se;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=le,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ve(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ve(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=ue,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&be(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ce(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ne),te(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ee(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=M(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Te(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),xe(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),me(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)be(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),me(o,r),be(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),me(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else be(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ce(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Ee(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(we.length=0,we.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&we.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,we))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function r1(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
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

}`,o1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new El({vertexShader:i1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new pl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s1=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new o1,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new H,k=null,A=null,j=new ld;j.viewport=new ir;let M=new ld;M.viewport=new ir;let ee=[j,M],N=new yd,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getHandSpace()};function F(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new fc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=M.near=j.near=t,N.far=M.far=j.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,M.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,N,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let I=null,oe=new sf;oe.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ee[n];o===void 0&&(o=new ld,o.layers.enable(n),o.viewport=new ir,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new mc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},c1=new lr,l1=new W;l1.set(-1,0,0,0,1,0,0,0,1);function u1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(l1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Sl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function d1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var f1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),p1=null;function m1(){return p1===null&&(p1=new Cs(f1,16,16,k,g),p1.name=`DFG_LUT`,p1.minFilter=o,p1.magFilter=o,p1.wrapS=t,p1.wrapT=t,p1.generateMipmaps=!1,p1.needsUpdate=!0),p1}var h1=class{constructor(e={}){let{canvas:t=bt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,M=null,ee=[],N=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=ut;let I=0,oe=0,se=null,ce=-1,le=null,ue=new ir,de=new ir,fe=null,pe=new K(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new ir(0,0,he,ge),xe=new ir(0,0,he,ge),Se=!1,Ce=new ec,we=new nc,Te=!1,Ee=!1,et=new lr,tt=new U,nt=new ir,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return se===null?_e:1}let L=n;function ot(e,n){return t.getContext(e,n)}let st,ct,R,lt,dt,ft,pt,mt,ht,_t,vt,yt,xt,Ct,wt,Et,en,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),L===null){let t=`webgl2`;if((L=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),B(`WebGLRenderer: `+e.message),e}function cn(){st=new gp(L),st.init(),an=new r1(L,st),ct=new tp(L,st,e,an),R=new t1(L,st),ct.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),re=L.createFramebuffer(),ie=L.createFramebuffer(),ae=L.createFramebuffer(),lt=new yp(L),dt=new c_,ft=new n1(L,st,R,dt,ct,an,lt),pt=new hp(P),mt=new cf(L),on=new Ef(L,mt),ht=new _p(L,mt,lt,on),_t=new xp(L,ht,mt,on,lt),tn=new bp(L,ct,ft),wt=new np(dt),vt=new s_(P,pt,st,ct,on,wt),yt=new u1(P,dt),xt=new f_,Ct=new y_(st),en=new Tf(P,pt,R,_t,x,s),Et=new e1(P,_t,ct),sn=new d1(L,lt,ct,R),nn=new ep(L,st,lt),rn=new vp(L,st,lt),lt.programs=vt.programs,P.capabilities=ct,P.extensions=st,P.properties=dt,P.renderLists=xt,P.shadowMap=Et,P.state=R,P.info=lt}S!==1009&&(te=new Cp(S,t.width,t.height,o,r,i));let ln=new s1(P,L);this.xr=ln,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ln.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(at()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(se!==null){let t=se.texture.format;e=C.has(t)}if(e){let e=se.texture.type,t=w.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,L.clearBufferuiv(L.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),te!==null&&te.dispose(),en.dispose(),xt.dispose(),Ct.dispose(),ft.dispose(),dt.dispose(),pt.dispose(),_t.dispose(),ht.dispose(),on.dispose(),sn.dispose(),vt.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,mn),ln.removeEventListener(`sessionend`,hn),gn.stop()};function un(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),F=!0}function dn(){St(`WebGLRenderer: Context Restored.`),F=!1;let e=lt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;cn(),lt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function fn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=dt.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),dt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=er(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=mt.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*at()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*at()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=dt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function V(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Te===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),M=Ct.get(n),M.init(t),N.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ne!==null&&ne.updateLights(M.state.lightsArray),Ee=this.localClippingEnabled,(Te=wt.init(this.clippingPlanes,Ee))===!0&&wt.setGlobalState(this.clippingPlanes,t),ne!==null&&Et.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];V(o,n,t,e),r.add(o)}else V(i,n,t,e),r.add(i)}}),M=N.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=dt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let H=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new sf;gn.setAnimationLoop(function(e){H&&H(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){H=e,ln.setAnimationLoop(e),e===null?gn.stop():gn.start()},ln.addEventListener(`sessionstart`,mn),ln.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(F===!0)return;ne!==null&&ne.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=te!==null&&(se===null||n)&&te.begin(P,se);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,se),M=Ct.get(e,N.length),M.init(t),M.state.textureUnits=ft.getTextureUnits(),N.push(M),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,gt,t.reversedDepth),Ee=this.localClippingEnabled,Te=wt.init(this.clippingPlanes,Ee),k=xt.get(e,ee.length),k.init(),ee.push(k),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&W(e,t,-1/0,P.sortObjects)}W(e,t,0,P.sortObjects),k.finish(),ne!==null&&ne.updateLights(M.state.lightsArray),P.sortObjects===!0&&k.sort(ve,ye),(it=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&en.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&wt.beginShadows();let i=M.state.shadowsArray;if(Et.render(i,e,t),Te===!0&&wt.endShadows(),(r&&te.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);it&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(k,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),it&&en.render(e),_n(k,e,t)}se!==null&&oe===0&&(ft.updateMultisampleRenderTarget(se),ft.updateRenderTargetMipmap(se)),r&&te.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),on.resetDefaultState(),ce=-1,le=null,N.pop(),N.length>0?(M=N[N.length-1],ft.setTextureUnits(M.state.textureUnits),Te===!0&&wt.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,ee.pop(),k=ee.length>0?ee[ee.length-1]:null,ne!==null&&ne.renderEnd()};function W(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=_t.update(e),a=e.material;a.visible&&k.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,nt.z,s,t)}}else a.visible&&k.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)W(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),Te===!0&&wt.setGlobalState(P.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(pe),(me=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),it&&en.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),Te===!0&&wt.setGlobalState(P.clippingPlanes,r),yn(e,n,r),ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(pe,me),p!==void 0&&(r.viewport=p),P.toneMapping=f}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=rt);let r=dt.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=vt.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,P),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e,t,n,r,i){let a=dt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ag.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=dt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e,t,n,r,i){t.isScene!==!0&&(t=rt),ft.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=se===null?P.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:bn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=dt.get(r),y=M.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;wt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wn(r,t,i,s,h):Cn(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(R.useProgram(S.program)&&(T=w=C=!0),r.id!==ce&&(ce=r.id,w=!0),C||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,ft),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,ft),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,ft),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,ft)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,ft))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,ft),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,ft),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,ft));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=m1()),w){if(E.setValue(L,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&tr(O,T),a&&r.fog===!0&&yt.refreshFogUniforms(O,a),yt.refreshMaterialUniforms(O,r,_e,ge,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}ag.upload(L,Tn(v),O,ft)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ag.upload(L,Tn(v),O,ft),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,S),sn.bind(n,S)}}return S}function tr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(e,t,n){let r=dt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),dt.get(e.texture).__webglTexture=t,dt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=dt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){se=e,I=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=dt.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)ft.setupRenderTarget(e);else if(o.__hasExternalTextures)ft.rebindTextures(e,dt.get(e.texture).__webglTexture,dt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&dt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ft.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=dt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ft.useMultisampledRTT(e)===!1?dt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).round(),de.copy(xe).multiplyScalar(_e).round(),fe=Se;if(n!==0&&(r=re),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=dt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=dt.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=dt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function nr(e){let t=dt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Tt(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ft.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(ft.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ft.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(ft.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=dt.get(e),r=dt.get(t),h=dt.get(n.__renderTarget),g=dt.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dt.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dt.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||dt.has(e)){let n=dt.get(e),r=dt.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ie),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){dt.get(e).__webglFramebuffer===void 0&&ft.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ft.setTextureCube(e,0):e.isData3DTexture?ft.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ft.setTexture2DArray(e,0):ft.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){I=0,oe=0,se=null,R.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return gt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},g1=[{id:`trail-cub-125`,category:`moto`,name:`獵人幼獸 Trail Cub 125`,subtitle:`CT 高位排氣管 · 大貨架 · 渦輪調校`,tag:`CT Hunter 風格`,description:`致敬經典獵人幼獸造型：高置防燙上繞排氣管、寬大黑色方形後貨架、高進氣導管、前叉防塵套與鋼絲越野胎，動力升級破 168 km/h！`,icon:`🏍️`,maxSpeedKmh:168,accel:16.5,brake:26,turnRate:2.45,maxLeanDeg:36,mass:185,maxHp:100,width:.85,length:1.98,gears:4,statSpeed:64,statAccel:78,statHandling:96,engineType:`cub-single`,defaultColor:`#c92a22`,swatches:[{name:`耀眼紅`,hex:`#c92a22`},{name:`消光卡其沙`,hex:`#9e8f70`},{name:`有機軍綠`,hex:`#3f5742`},{name:`薑黃限定`,hex:`#d49b24`},{name:`消光鐵灰`,hex:`#4a525a`}]},{id:`classic-cub-125`,category:`moto`,name:`經典幼獸 Classic Cub 125`,subtitle:`招牌白色擋風斜板 · 鍍鉻魚雷管`,tag:`Super Cub 風格`,description:`經典彎樑車身搭配白色弧形腿部擋風斜板、一體式圓燈手把罩、鍍鉻低置排氣管與酒紅單人坐墊，靈活穿梭淡水老街。`,icon:`🛵`,maxSpeedKmh:162,accel:15.6,brake:25,turnRate:2.55,maxLeanDeg:33,mass:175,maxHp:95,width:.8,length:1.92,gears:4,statSpeed:60,statAccel:74,statHandling:98,engineType:`cub-single`,defaultColor:`#1f4e78`,swatches:[{name:`珍珠寶藍`,hex:`#1f4e78`,secondary:`#f4efe6`},{name:`復古奶油`,hex:`#dfd7c5`,secondary:`#faf7f0`},{name:`薄荷蘇打`,hex:`#6fb3a0`,secondary:`#f5f2eb`},{name:`櫻桃酒紅`,hex:`#991f2a`,secondary:`#f4efe6`},{name:`曜石黑`,hex:`#232830`,secondary:`#d8d4cc`}]},{id:`cross-cub-110`,category:`moto`,name:`越野幼獸 Cross Cub 110`,subtitle:`裸把鋼管頭燈護網 · 輕量林道`,tag:`Cross Cub 風格`,description:`精悍裸把跨界設定，配備黑色鋼管圓燈護框、前迷你置物架與巧克力胎，觀音山髮夾彎壓車極致俐落。`,icon:`🏍️`,maxSpeedKmh:165,accel:16.8,brake:25,turnRate:2.6,maxLeanDeg:37,mass:175,maxHp:100,width:.82,length:1.94,gears:4,statSpeed:62,statAccel:80,statHandling:100,engineType:`cub-single`,defaultColor:`#5c7c99`,swatches:[{name:`普可霧藍`,hex:`#5c7c99`},{name:`豐收亮黃`,hex:`#e0a91f`},{name:`迷彩叢林綠`,hex:`#43533d`},{name:`水泥消光灰`,hex:`#6d7378`}]},{id:`superbike-r1`,category:`moto`,name:`淡海公升級仿賽 RR-1000`,subtitle:`全整流罩 · 雙鷹眼 LED · 狂暴四缸`,tag:`公升級重機`,description:`全包覆空力整流罩、低趴分離式手把、競技風鏡與短管尾排，加速按 Shift 直衝 350+ km/h 貼地飛行！`,icon:`🏁`,maxSpeedKmh:298,accel:25.5,brake:32,turnRate:2.35,maxLeanDeg:44,mass:240,maxHp:110,width:.86,length:2.08,gears:6,statSpeed:96,statAccel:98,statHandling:94,engineType:`superbike-i4`,defaultColor:`#d91e2b`,swatches:[{name:`賽道義紅`,hex:`#d91e2b`},{name:`競速寶藍`,hex:`#1449b8`},{name:`萊姆戰綠`,hex:`#3cb328`},{name:`暗夜碳黑`,hex:`#1c2026`},{name:`冠軍珠白`,hex:`#f1f5f9`}]},{id:`cafe-racer-900`,category:`moto`,name:`復古街車 Café 900`,subtitle:`水滴油箱 · 雙出拉絲排氣 · 圓燈街霸`,tag:`復古大排量`,description:`肌肉感水滴油箱、外露鋼管車架與雙側上揚拉絲排氣管，兼顧強勁扭力與經典咖啡賽車美學。`,icon:`🏍️`,maxSpeedKmh:238,accel:21,brake:29,turnRate:2.45,maxLeanDeg:40,mass:230,maxHp:115,width:.85,length:2.04,gears:6,statSpeed:82,statAccel:88,statHandling:94,engineType:`inline-4`,defaultColor:`#264637`,swatches:[{name:`英倫賽綠`,hex:`#264637`},{name:`拉絲銀灰`,hex:`#9aa4b0`},{name:`復古焦糖橘`,hex:`#c75b22`},{name:`消光黑金`,hex:`#20242b`}]},{id:`taiwan-scooter-158`,category:`moto`,name:`台灣街頭戰神 S-158`,subtitle:`銳利雙眼 LED · 裸把水冷速克達`,tag:`台灣白牌旗艦`,description:`參考台灣街頭運動水冷速克達打造（去識別化）：戰鬥銳利斜板、裸把儀表與高翹短尾，起步爆衝超靈巧。`,icon:`🛵`,maxSpeedKmh:182,accel:18.8,brake:26,turnRate:2.68,maxLeanDeg:38,mass:180,maxHp:95,width:.82,length:1.94,gears:5,statSpeed:70,statAccel:86,statHandling:99,engineType:`cub-single`,defaultColor:`#e2e8f0`,swatches:[{name:`冰雪珍珠白`,hex:`#e2e8f0`},{name:`消光戰鬥灰`,hex:`#475569`},{name:`極光電藍`,hex:`#0284c7`},{name:`烈焰赤紅`,hex:`#dc2626`}]},{id:`hyper-apex-v10`,category:`car`,name:`漁人碼頭超跑 Apex V10`,subtitle:`低趴寬體中置超跑 · 大型尾翼 · 極速狂飆`,tag:`旗艦超跑`,description:`超低寬體楔形超跑（去識別化）：透明後引擎蓋、側邊進氣道與巨型碳纖尾翼，極速破 340 km/h，撞飛對手威力驚人！`,icon:`🏎️`,maxSpeedKmh:342,accel:28,brake:36,turnRate:2.05,maxLeanDeg:3,mass:1580,maxHp:145,width:2.02,length:4.52,gears:7,statSpeed:100,statAccel:100,statHandling:90,engineType:`v10-exotic`,defaultColor:`#f59e0b`,swatches:[{name:`落日超跑黃`,hex:`#f59e0b`},{name:`義大利赤紅`,hex:`#dc2626`},{name:`萊姆螢光綠`,hex:`#65a30d`},{name:`午夜寶藍`,hex:`#1d4ed8`},{name:`消光暗影黑`,hex:`#181c24`}]},{id:`street-coupe-gt`,category:`car`,name:`淡江 GT 街頭轎跑`,subtitle:`日系雙門流線車身 · 尾翼 · 四輪獨立轉向`,tag:`去識別化街跑`,description:`參考日系經典街頭轎跑比例打造（去識別化）：低趴寬體姿態、貫穿尾燈與渦輪動力，雙大橋衝刺極致爽快。`,icon:`🚗`,maxSpeedKmh:272,accel:22,brake:31,turnRate:1.98,maxLeanDeg:4.2,mass:1420,maxHp:150,width:1.88,length:4.35,gears:6,statSpeed:88,statAccel:90,statHandling:86,engineType:`inline-4`,defaultColor:`#e8eaee`,swatches:[{name:`冠軍珍珠白`,hex:`#e8eaee`},{name:`午夜深海藍`,hex:`#1d3c73`},{name:`落日烈焰橘`,hex:`#d95326`},{name:`金屬鐵灰`,hex:`#48505a`},{name:`競速赤紅`,hex:`#bd1e24`}]},{id:`urban-suv-x`,category:`car`,name:`海岸都會休旅 SUV-X`,subtitle:`硬派方正休旅 · 高耐久高噸位`,tag:`重裝休旅`,description:`硬派方正都會休旅（去識別化），高血量與重裝車身在多人碰撞中耐打又具超強撞飛威力。`,icon:`🚙`,maxSpeedKmh:228,accel:18,brake:28,turnRate:1.82,maxLeanDeg:6,mass:1980,maxHp:195,width:1.94,length:4.45,gears:6,statSpeed:78,statAccel:78,statHandling:76,engineType:`suv-v4`,defaultColor:`#365446`,swatches:[{name:`荒野森林綠`,hex:`#365446`},{name:`象牙珍珠白`,hex:`#ece9e0`},{name:`沙漠卡其`,hex:`#b5a282`},{name:`曜石暗黑`,hex:`#22262e`}]},{id:`tamsui-truck-turbo`,category:`car`,name:`爆改渦輪發財車 Turbo`,subtitle:`台灣神車發財車 · 大尾翼雙排 · 超硬裝甲`,tag:`台灣神車爆改`,description:`台灣街頭最強傳說！經典藍發財車爆改大尾翼、雙煙囪直通排氣管與重裝防撞桿，242 km/h 與 230 超高耐久值，專把好友撞爆！`,icon:`🚚`,maxSpeedKmh:242,accel:20.5,brake:28,turnRate:1.92,maxLeanDeg:5.5,mass:2450,maxHp:230,width:1.72,length:4.15,gears:6,statSpeed:84,statAccel:86,statHandling:80,engineType:`inline-4`,defaultColor:`#2474bc`,swatches:[{name:`經典發財藍`,hex:`#2474bc`},{name:`工程亮白`,hex:`#e8edf2`},{name:`賽道熱血紅`,hex:`#c82424`},{name:`消光特仕黑`,hex:`#222730`}]},{id:`tamsui-speedboat-gt`,category:`boat`,name:`淡水河高速快艇 Bay Jet GT`,subtitle:`流線深V艇身 · 雙掛機噴射 · 淡水河＆外海自由飆浪`,tag:`水上快艇`,description:`自由馳騁整條淡水河、穿梭淡江大橋與關渡大橋橋墩之下並衝出台灣海峽外海！附帶白色浪花尾跡，海上高速甩尾超爽快。`,icon:`🚤`,maxSpeedKmh:185,accel:19.5,brake:20,turnRate:1.85,maxLeanDeg:18,mass:1650,maxHp:170,width:2.4,length:6.2,gears:5,statSpeed:80,statAccel:86,statHandling:88,engineType:`boat-jet`,defaultColor:`#f8fafc`,swatches:[{name:`海灣珠白`,hex:`#f8fafc`,secondary:`#0284c7`},{name:`競速赤紅`,hex:`#dc2626`,secondary:`#f8fafc`},{name:`落日金橘`,hex:`#ea580c`,secondary:`#1e293b`},{name:`暗夜碳黑`,hex:`#1e293b`,secondary:`#38bdf8`}]},{id:`tamsui-ferry-turbo`,category:`boat`,name:`渦輪淡水渡輪 Tamsui Ferry`,subtitle:`淡水⇄八里經典雙層渡輪 · 300 超厚裝甲撞擊艦`,tag:`重裝海上渡輪`,description:`致敬淡水渡船頭至八里經典雙層觀光渡輪（去識別化），改裝雙噴射渦輪引擎，擁有全場最高 300 耐久值與巨型撞擊噸位！`,icon:`⛴️`,maxSpeedKmh:138,accel:13.5,brake:16,turnRate:1.35,maxLeanDeg:10,mass:4800,maxHp:300,width:3.6,length:9.8,gears:4,statSpeed:62,statAccel:66,statHandling:68,engineType:`boat-jet`,defaultColor:`#f1f5f9`,swatches:[{name:`經典藍白渡輪`,hex:`#f1f5f9`,secondary:`#0369a1`},{name:`漁港海巡橘`,hex:`#f8fafc`,secondary:`#ea580c`},{name:`復古翡翠綠`,hex:`#f5f2e8`,secondary:`#0f766e`}]},{id:`rescue-heli-h1`,category:`heli`,name:`淡水海巡救援機 Rescue H1`,subtitle:`全空域 3D 自由飛行 · 探照燈 · 俯瞰雙大橋＆觀音山`,tag:`海巡直升機`,description:`Space 爬升 / Q 或 Ctrl 下降 / WASD 自由飛行！飛越淡江大橋 180m 單塔與觀音山頂，甚至可低空貼路俯衝撞飛路上的好友！`,icon:`🚁`,maxSpeedKmh:295,accel:24,brake:22,turnRate:1.95,maxLeanDeg:28,mass:3200,maxHp:210,width:3,length:9.2,gears:1,statSpeed:92,statAccel:90,statHandling:94,engineType:`heli-rotor`,defaultColor:`#f97316`,swatches:[{name:`海巡救援橘`,hex:`#f97316`,secondary:`#f8fafc`},{name:`天空警航藍`,hex:`#1d4ed8`,secondary:`#f8fafc`},{name:`新聞採訪紅`,hex:`#dc2626`,secondary:`#f8fafc`},{name:`消光黑鷹`,hex:`#232830`,secondary:`#64748b`}]},{id:`stealth-heli-x2`,category:`heli`,name:`淡海極速偵察機 Recon X2`,subtitle:`流線匿蹤雙翼 · 五葉高轉旋翼 · 345 KM/H 空中霸主`,tag:`極速直升機`,description:`低阻匿蹤雙短翼機身與五葉靜音主旋翼，極速 345 km/h（Shift 渦輪衝破 420 km/h），全地圖任你俯衝追擊任何地面車手與快艇！`,icon:`🚁`,maxSpeedKmh:345,accel:30,brake:26,turnRate:2.3,maxLeanDeg:34,mass:2900,maxHp:225,width:3.4,length:9.6,gears:1,statSpeed:100,statAccel:98,statHandling:98,engineType:`heli-rotor`,defaultColor:`#252b34`,swatches:[{name:`匿蹤曜石黑`,hex:`#252b34`,secondary:`#f59e0b`},{name:`陸航叢林綠`,hex:`#384d3a`,secondary:`#cbd5e1`},{name:`極地雪白`,hex:`#e2e8f0`,secondary:`#0284c7`},{name:`深海海軍灰`,hex:`#475569`,secondary:`#ef4444`}]}];function _1(e){return g1.find(t=>t.id===e)??g1[0]}var v1=[{name:`白皙`,hex:`#f8d7be`},{name:`自然`,hex:`#f1c29b`},{name:`小麥`,hex:`#d89e72`},{name:`古銅`,hex:`#b07449`},{name:`深古銅`,hex:`#7a4b2a`}],y1=[{id:`spiky`,name:`日系刺蝟`},{id:`bob`,name:`俐落短髮`},{id:`ponytail`,name:`帥氣馬尾`},{id:`mohawk`,name:`龐克雞冠`},{id:`afro`,name:`復古爆炸`},{id:`cap`,name:`反戴潮帽`}],b1=[{name:`烏黑`,hex:`#161922`},{name:`栗棕`,hex:`#5c3a21`},{name:`耀金`,hex:`#e6b84c`},{name:`銀白`,hex:`#d8e0eb`},{name:`櫻紅`,hex:`#c82838`},{name:`電藍`,hex:`#1d78d8`}],x1=[{id:`sunglasses`,name:`🕶️ 黑幫墨鏡`},{id:`headband`,name:`🥋 格鬥頭帶`},{id:`helmet`,name:`⛑️ 復古安全帽`},{id:`headphones`,name:`🎧 潮牌耳機`},{id:`none`,name:`無配飾`}],S1=[{id:`jacket`,name:`機車皮衣`},{id:`hoodie`,name:`大學帽T`},{id:`suit`,name:`黑幫西裝`},{id:`gi`,name:`格鬥道服`},{id:`tank`,name:`沙崙背心`}],C1=[{name:`烈焰紅`,hex:`#c92a22`},{name:`曜石黑`,hex:`#1e242d`},{name:`寶石藍`,hex:`#1d4ed8`},{name:`軍裝綠`,hex:`#385741`},{name:`落日橘`,hex:`#ea580c`},{name:`象牙白`,hex:`#edf0f5`},{name:`暗夜紫`,hex:`#6d28d9`},{name:`黃金黃`,hex:`#d99b1e`}],w1=[{name:`丹寧藍`,hex:`#243b5e`},{name:`暗黑褲`,hex:`#1b1f27`},{name:`卡其褲`,hex:`#9e8b6b`},{name:`軍綠褲`,hex:`#384a39`},{name:`炭灰褲`,hex:`#434a54`},{name:`酒紅褲`,hex:`#6b1d28`}],T1=[{id:`slim`,name:`精瘦敏捷`},{id:`normal`,name:`標準體格`},{id:`heavy`,name:`壯碩硬漢`}],E1=[{name:`淡江街頭騎士`,tag:`招牌皮衣＋墨鏡`,appearance:{skin:`#f1c29b`,hairStyle:`spiky`,hairColor:`#161922`,headgear:`sunglasses`,headgearColor:`#ef4444`,outfit:`jacket`,topColor:`#c92a22`,pantsColor:`#1b1f27`,build:`normal`}},{name:`淡水老街老大`,tag:`GTA 黑幫西裝`,appearance:{skin:`#d89e72`,hairStyle:`bob`,hairColor:`#161922`,headgear:`sunglasses`,headgearColor:`#f59e0b`,outfit:`suit`,topColor:`#1e242d`,pantsColor:`#1b1f27`,build:`heavy`}},{name:`快打旋風拳王`,tag:`白道服＋紅頭帶`,appearance:{skin:`#f1c29b`,hairStyle:`spiky`,hairColor:`#5c3a21`,headgear:`headband`,headgearColor:`#ef4444`,outfit:`gi`,topColor:`#edf0f5`,pantsColor:`#1b1f27`,build:`heavy`}},{name:`真理潮流大學生`,tag:`帽T＋馬尾＋耳機`,appearance:{skin:`#f8d7be`,hairStyle:`ponytail`,hairColor:`#e6b84c`,headgear:`headphones`,headgearColor:`#38bdf8`,outfit:`hoodie`,topColor:`#1d4ed8`,pantsColor:`#243b5e`,build:`slim`}},{name:`沙崙龐克飆仔`,tag:`龐克頭＋橘背心`,appearance:{skin:`#b07449`,hairStyle:`mohawk`,hairColor:`#c82838`,headgear:`helmet`,headgearColor:`#f59e0b`,outfit:`tank`,topColor:`#ea580c`,pantsColor:`#384a39`,build:`normal`}}],e0={...E1[0].appearance};function t0(e){return[e.skin,e.hairStyle,e.hairColor,e.headgear,e.headgearColor,e.outfit,e.topColor,e.pantsColor,e.build].join(`|`)}function n0(e){if(!e)return{...e0};let t=e.split(`|`);return t.length<9?{...e0}:{skin:t[0]||e0.skin,hairStyle:t[1]||e0.hairStyle,hairColor:t[2]||e0.hairColor,headgear:t[3]||e0.headgear,headgearColor:t[4]||e0.headgearColor,outfit:t[5]||e0.outfit,topColor:t[6]||e0.topColor,pantsColor:t[7]||e0.pantsColor,build:t[8]||e0.build}}function r0(){let e=e=>e[Math.floor(Math.random()*e.length)];return{skin:e(v1).hex,hairStyle:e(y1).id,hairColor:e(b1).hex,headgear:e(x1).id,headgearColor:e(C1).hex,outfit:e(S1).id,topColor:e(C1).hex,pantsColor:e(w1).hex,build:e(T1).id}}function i0(e,t=`#f5f6f8`,n=`#15181e`){let r=document.createElement(`canvas`);r.width=256,r.height=128;let i=r.getContext(`2d`);i.fillStyle=t,i.fillRect(0,0,256,128),i.strokeStyle=`#334155`,i.lineWidth=8,i.strokeRect(8,8,240,112),i.fillStyle=`#1e293b`,i.font=`bold 18px sans-serif`,i.textAlign=`center`,i.fillText(`TAMSUI · TW`,128,32),i.fillStyle=n,i.font=`bold 54px monospace`,i.fillText(e,128,92),i.fillStyle=`#64748b`,i.beginPath(),i.arc(46,26,5,0,Math.PI*2),i.arc(210,26,5,0,Math.PI*2),i.fill();let a=new dc(r);return a.colorSpace=ut,a}function a0(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#111622`,t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.strokeStyle=`#60a5fa`,t.lineWidth=4,t.beginPath(),t.arc(64,64,52,Math.PI*.75,Math.PI*2.25),t.stroke(),t.fillStyle=`#1e3a5f`,t.fillRect(36,44,56,42),t.fillStyle=`#93c5fd`,t.font=`bold 22px monospace`,t.textAlign=`center`,t.fillText(`CUB`,64,71),t.fillStyle=`#22c55e`,t.beginPath(),t.arc(64,98,4,0,Math.PI*2),t.fill();let n=new dc(e);return n.colorSpace=ut,n}function o0(e){let t=new G,{radius:n,tireTube:r,knobby:i,darkRim:a,whitewall:o,hasDiscBrake:s}=e,c=n-r*1.15,l=new X({color:1842722,roughness:.88,metalness:.05}),u=new q(new gl(n-r*.78,r,14,36),l);if(u.rotation.y=Math.PI/2,u.castShadow=!0,t.add(u),i){let e=new J(r*1.38,.018,.036);for(let r=0;r<26;r++){let i=r/26*Math.PI*2,a=new q(e,l);a.position.set(0,Math.cos(i)*(n-.004),Math.sin(i)*(n-.004)),a.rotation.x=i,t.add(a)}}if(o){let e=new X({color:0xede8dc,roughness:.65}),n=new gl(c+.025,.012,8,32);for(let i of[-1,1]){let a=new q(n,e);a.rotation.y=Math.PI/2,a.position.x=r*.72*i,t.add(a)}}let d=new X({color:a?2237995:0xd8dee6,roughness:a?.42:.18,metalness:a?.72:.92}),f=new q(new gl(c,.022,10,32),d);f.rotation.y=Math.PI/2,t.add(f);let p=new X({color:a?3685957:0xc0c8d2,roughness:.35,metalness:.85}),m=new q(new Y(.052,.052,.095,16),p);m.rotation.z=Math.PI/2,t.add(m);let h=new X({color:0xd4dae2,roughness:.25,metalness:.9}),g=c-.03,_=new Y(.0032,.0032,g,5);for(let e=0;e<16;e++){let n=e/16*Math.PI*2,r=e%2==0?1:-1,i=new q(_,h),a=.03+g*.5;i.position.set(r*.018,Math.cos(n)*a,Math.sin(n)*a),i.rotation.x=n,i.rotation.z=-r*.14,t.add(i)}if(s){let e=new X({color:0xbac3ce,roughness:.28,metalness:.88}),n=new q(new Y(.115,.115,.008,24),e);n.rotation.z=Math.PI/2,n.position.x=-.052,t.add(n)}return t}function s0(e){let t=new G,n=e===`trail-cub-125`?2964018:e===`classic-cub-125`?3886438:4539195,r=e===`trail-cub-125`?0xeae5d9:e===`classic-cub-125`?0xf5f0e4:2633013,i=new X({color:n,roughness:.82}),a=new X({color:2437700,roughness:.88}),o=new X({color:2891286,roughness:.65}),s=new X({color:1776928,roughness:.72}),c=new X({color:r,roughness:.22,metalness:.15}),l=new X({color:1120295,roughness:.12,metalness:.65,transparent:!0,opacity:.86}),u=new q(new J(.28,.14,.24),a);u.position.set(0,.88,-.23),u.castShadow=!0,t.add(u);let d=new q(new hc(.145,.28,8,12),i);d.scale.set(1.18,1,.72),d.position.set(0,1.15,-.18),d.rotation.x=.16,d.castShadow=!0,t.add(d);let f=new q(new Y(.085,.105,.06,12),s);f.position.set(0,1.37,-.15),t.add(f);for(let e of[-1,1]){let n=new q(new hl(.072,10,10),i);n.position.set(e*.175,1.3,-.14),t.add(n)}if(e!==`classic-cub-125`){let e=new X({color:4931634,roughness:.85}),n=new q(new hc(.11,.18,6,10),e);n.scale.set(1.12,1,.56),n.position.set(0,1.16,-.3),n.rotation.x=.16,n.castShadow=!0,t.add(n)}let p=new G;p.position.set(0,1.5,-.13);let m=new q(new hl(.135,18,16),c);m.scale.set(.95,1.04,1.08),m.castShadow=!0,p.add(m);let h=new X({color:0xd97706,roughness:.35}),g=new q(new J(.032,.14,.26),h);g.position.set(0,.06,0),p.add(g);let _=new q(new hl(.138,16,12,-Math.PI*.35,Math.PI*.7,Math.PI*.28,Math.PI*.42),l);_.rotation.y=Math.PI/2,p.add(_);let v=new q(new J(.16,.015,.08),s);v.position.set(0,.095,.135),v.rotation.x=-.18,p.add(v),t.add(p);for(let e of[-1,1]){let n=new q(new hc(.052,.24,6,10),i);n.position.set(e*.21,1.24,-.05),n.rotation.x=.85,n.rotation.z=e*.24,n.castShadow=!0,t.add(n);let r=new q(new hc(.044,.24,6,10),i);r.position.set(e*.29,1.09,.15),r.rotation.x=1.28,r.rotation.z=-e*.25,r.castShadow=!0,t.add(r);let c=new q(new hl(.045,10,10),s);c.position.set(e*.34,1.02,.3),t.add(c);let l=new q(new hc(.068,.28,6,10),a);l.position.set(e*.16,.74,-.05),l.rotation.x=1.05,l.rotation.z=e*.12,l.castShadow=!0,t.add(l);let u=new q(new hc(.052,.3,6,10),a);u.position.set(e*.18,.48,.05),u.rotation.x=-.22,u.castShadow=!0,t.add(u);let d=new q(new J(.09,.08,.2),o);d.position.set(e*.19,.3,.08),t.add(d)}return t}function c0(e,t,n=`#f4efe6`){let r=new G,i=new G;r.add(i);let a=e===`trail-cub-125`,o=e===`classic-cub-125`,s=e===`cross-cub-110`,c=new X({color:new K(t),roughness:s?.48:.24,metalness:s?.15:.36}),l=new X({color:new K(n),roughness:.22,metalness:.12}),u=new X({color:1777187,roughness:.65,metalness:.32}),d=new X({color:2369584,roughness:.38,metalness:.72}),f=new X({color:0xe6ecf2,roughness:.12,metalness:.96}),p=new X({color:0xb8c0ca,roughness:.34,metalness:.78}),m=new X({color:o?8135465:1842722,roughness:.78,metalness:.05}),h=new X({color:0xfff8e7,emissive:0xffe4a8,emissiveIntensity:1.4,roughness:.12}),g=new X({color:0xb91c1c,emissive:0xef4444,emissiveIntensity:.65,roughness:.22}),_=new X({color:0xf59e0b,emissive:0xf59e0b,emissiveIntensity:.35,roughness:.2}),v=[],y=new q(new _l(new nl([new U(0,.84,.39),new U(0,.63,.26),new U(0,.51,.11),new U(0,.61,-.08),new U(0,.7,-.26),new U(0,.66,-.58)]),28,o?.072:.062,12,!1),c);y.castShadow=!0,i.add(y);let b=new q(new J(.24,.28,.44),c);b.position.set(0,.6,-.26),b.castShadow=!0,i.add(b);let x=new q(new _l(new nl([new U(0,.68,-.36),new U(0,.67,-.58),new U(0,.61,-.78),new U(0,.49,-.92)]),18,.088,10,!1),c);x.scale.set(1.05,.45,1),x.castShadow=!0,i.add(x);for(let e of[-1,1]){let t=new q(new J(.04,.2,.32),s?u:c);t.position.set(e*.135,.59,-.22),t.rotation.x=-.14,t.castShadow=!0,i.add(t);let n=new q(new Y(.036,.036,.012,16),o?f:d);n.rotation.z=Math.PI/2,n.position.set(e*.158,.6,-.22),i.add(n)}let S=new q(new Y(.068,.085,.34,14),c);if(S.position.set(0,.73,.34),S.rotation.x=-.42,S.castShadow=!0,i.add(S),o){for(let e of[-1,1]){let t=new q(new J(.24,.56,.045),l);t.position.set(e*.16,.55,.27),t.rotation.x=-.34,t.rotation.y=e*.34,t.rotation.z=-e*.08,t.castShadow=!0,i.add(t);let n=new q(new J(.18,.24,.16),l);n.position.set(e*.18,.34,.17),n.rotation.y=e*.22,i.add(n)}let e=new q(new J(.22,.44,.05),l);e.position.set(0,.56,.32),e.rotation.x=-.36,i.add(e)}if(s)for(let e of[-1,1]){let t=new q(new J(.035,.24,.22),c);t.position.set(e*.11,.67,.27),t.rotation.y=e*.22,t.rotation.x=-.32,t.castShadow=!0,i.add(t)}let C=new G;C.position.set(0,.34,.05);let w=new q(new Y(.105,.105,.25,16),s?u:p);w.rotation.z=Math.PI/2,w.castShadow=!0,C.add(w);for(let e of[-1,1]){let t=new q(new Y(.088,.095,.03,16),o?f:d);t.rotation.z=Math.PI/2,t.position.x=e*.135,C.add(t)}let T=new q(new J(.14,.13,.22),u);T.position.set(0,.03,.16),T.rotation.x=-.18,C.add(T);for(let e=0;e<6;e++){let t=new q(new J(.175,.155,.012),p);t.position.set(0,.03+e*.005,.09+e*.026),t.rotation.x=-.18,C.add(t)}let E=new q(new J(.15,.13,.07),p);if(E.position.set(0,.06,.27),E.rotation.x=-.18,C.add(E),a){let e=d,t=new q(new J(.19,.015,.34),e);t.position.set(0,-.12,.11),t.rotation.x=-.22,C.add(t);for(let t of[-1,1]){let n=new q(new _l(new nl([new U(t*.08,.14,.22),new U(t*.15,.04,.26),new U(t*.13,-.11,.18),new U(t*.1,-.12,-.04)]),14,.011,8,!1),e);C.add(n)}}let D=new q(new Y(.014,.014,.48,8),u);if(D.rotation.z=Math.PI/2,D.position.set(0,-.07,-.02),C.add(D),i.add(C),a){let e=new q(new _l(new nl([new U(-.04,.31,.26),new U(-.14,.23,.14),new U(-.19,.3,-.08),new U(-.2,.56,-.34),new U(-.2,.67,-.66),new U(-.19,.69,-.84)]),32,.024,10,!1),u);e.castShadow=!0,i.add(e);let t=new q(new Y(.046,.042,.44,14),u);t.rotation.x=Math.PI/2-.14,t.position.set(-.2,.65,-.6),t.castShadow=!0,i.add(t);let n=new q(new _l(new nl([new U(-.228,.43,-.22),new U(-.242,.6,-.44),new U(-.242,.68,-.74)]),16,.026,8,!1),f);n.scale.set(.55,1.35,1),i.add(n)}else if(o){let e=new nl([new U(-.04,.31,.26),new U(-.15,.22,.12),new U(-.17,.24,-.18),new U(-.17,.28,-.78)]);i.add(new q(new _l(e,24,.021,10,!1),f));let t=new q(new Y(.048,.036,.56,16),f);t.rotation.x=Math.PI/2-.07,t.position.set(-.17,.27,-.56),t.castShadow=!0,i.add(t)}else{let e=new nl([new U(-.04,.31,.26),new U(-.15,.24,.1),new U(-.18,.31,-.26),new U(-.18,.38,-.76)]);i.add(new q(new _l(e,24,.022,10,!1),u));let t=new q(new Y(.046,.04,.48,14),u);t.rotation.x=Math.PI/2-.14,t.position.set(-.18,.35,-.54),i.add(t);let n=new q(new J(.015,.075,.36),p);n.position.set(-.225,.36,-.54),n.rotation.x=-.14,i.add(n)}for(let e of[-1,1]){let t=new q(new J(.03,.055,.5),o?c:d);t.position.set(e*.115,.32,-.38),i.add(t);let n=new U(e*.125,.65,-.44),r=new U(e*.125,.34,-.6),a=new U().subVectors(r,n),s=a.length(),l=new U().addVectors(n,r).multiplyScalar(.5),p=new q(new Y(.026,.026,s,10),o?c:f);if(p.position.copy(l),p.rotation.x=Math.atan2(a.z,-a.y),i.add(p),!o)for(let e=0;e<6;e++){let t=.18+e/6*.64,o=new q(new gl(.031,.007,6,12),u);o.position.lerpVectors(n,r,t),o.rotation.x=Math.PI/2+Math.atan2(a.z,-a.y),i.add(o)}}let O=new q(new J(.042,o?.13:.06,.52),o?c:u);O.position.set(.135,o?.33:.38,-.37),i.add(O);let k=o0({radius:.31,tireTube:a||s?.056:.048,knobby:a||s,darkRim:s,whitewall:o,hasDiscBrake:a});k.position.set(0,.31,-.63),i.add(k),v.push(k);let A=new q(new J(.27,.085,.38),m);A.position.set(0,.78,-.22),A.castShadow=!0,i.add(A);let j=new q(new Y(.135,.145,.36,12),m);if(j.rotation.x=Math.PI/2,j.scale.set(1,.42,1),j.position.set(0,.815,-.22),i.add(j),a){let e=new G;e.position.set(0,.77,-.65);let t=d,n=new q(new Y(.011,.011,.46,8),t);n.rotation.x=Math.PI/2,n.position.set(.2,0,0),e.add(n);let r=n.clone();r.position.x=-.2,e.add(r);for(let n of[-.23,-.11,0,.11,.23]){let r=new q(new Y(.01,.01,.42,8),t);r.rotation.z=Math.PI/2,r.position.set(0,0,n),e.add(r)}let a=new q(new J(.37,.014,.42),u);a.position.set(0,-.008,0),a.castShadow=!0,e.add(a);for(let n of[-1,1]){let r=new q(new Y(.009,.009,.26,8),t);r.position.set(n*.15,-.1,-.06),r.rotation.x=.5,e.add(r)}let o=new q(new _l(new nl([new U(.11,-.26,.18),new U(.17,-.14,.08),new U(.19,.04,.02),new U(.19,.14,-.04)]),14,.026,10,!1),u);e.add(o);let s=new q(new J(.07,.055,.08),u);s.position.set(.19,.15,-.05),e.add(s),i.add(e)}else{let e=o?f:d,t=o?.25:.3,n=o?.32:.36,r=new G;r.position.set(0,.75,-.6);for(let i of[-t/2,t/2]){let t=new q(new Y(.009,.009,n,8),e);t.rotation.x=Math.PI/2,t.position.x=i,r.add(t)}for(let i of[-n/2,0,n/2]){let n=new q(new Y(.009,.009,t,8),e);n.rotation.z=Math.PI/2,n.position.z=i,r.add(n)}i.add(r)}let M=new q(new J(.11,.07,.07),u);M.position.set(0,.6,-.89),i.add(M);let ee=new q(new J(.095,.055,.025),g);ee.position.set(0,.6,-.925),i.add(ee);for(let e of[-1,1]){let t=new q(new Y(.007,.007,.08,6),u);t.rotation.z=Math.PI/2,t.position.set(e*.09,.6,-.88),i.add(t);let n=new q(new hl(.022,8,8),_);n.position.set(e*.13,.6,-.88),i.add(n)}let N=i0(a?`TKU-125`:o?`CUB-125`:`CRS-110`),te=new q(new J(.16,.085,.008),new X({map:N,roughness:.45}));te.position.set(0,.48,-.935),te.rotation.x=.25,i.add(te);let P=new G;P.position.set(0,.85,.39),P.rotation.x=-.418,i.add(P);let F=new G;P.add(F);for(let e of[-1,1]){let t=e*.095,n=new q(new Y(.018,.018,.34,12),o?c:f);n.position.set(t,-.11,0),F.add(n);let r=new q(new Y(.024,.021,.32,12),o?c:d);if(r.position.set(t,-.43,0),r.castShadow=!0,F.add(r),!o)for(let e=0;e<6;e++){let n=new q(new gl(.025,.008,6,12),u);n.rotation.x=Math.PI/2,n.position.set(t,-.17-e*.022,0),F.add(n)}}let ne=new q(new J(.24,.028,.07),d);ne.position.set(0,.05,0),F.add(ne);let re=new q(new J(.24,.028,.07),d);re.position.set(0,-.14,0),F.add(re);let ie=new q(new Y(.35,.35,.135,18,1,!0,-.7,1.45),c);ie.rotation.z=Math.PI/2,ie.rotation.x=.42,ie.position.set(0,a?-.5:-.57,a?.02:0),ie.castShadow=!0,F.add(ie);let ae=o0({radius:.31,tireTube:a||s?.054:.046,knobby:a||s,darkRim:s,whitewall:o,hasDiscBrake:!0});ae.position.set(0,-.591,0),F.add(ae),v.push(ae);let I=new G;if(I.position.set(0,.11,0),I.rotation.x=.418,F.add(I),o){let e=new q(new J(.42,.14,.18),c);e.position.set(0,.06,.02),e.castShadow=!0,I.add(e);let t=new q(new Y(.086,.09,.05,20),f);t.rotation.x=Math.PI/2,t.position.set(0,.06,.115),I.add(t);let n=new q(new gc(.076,20),h);n.position.set(0,.06,.142),I.add(n);for(let e of[-1,1]){let t=new q(new Y(.017,.017,.14,10),u);t.rotation.z=Math.PI/2,t.position.set(e*.28,.06,-.02),t.rotation.y=e*.18,I.add(t)}}else{let e=a?d:u,t=new nl([new U(-.37,.11,-.06),new U(-.22,.13,0),new U(-.08,.05,.01),new U(.08,.05,.01),new U(.22,.13,0),new U(.37,.11,-.06)]);if(I.add(new q(new _l(t,22,.012,8,!1),e)),a){let t=new q(new Y(.008,.008,.34,8),e);t.rotation.z=Math.PI/2,t.position.set(0,.125,0),I.add(t)}for(let e of[-1,1]){let t=new q(new Y(.018,.018,.125,10),u);t.rotation.z=Math.PI/2,t.rotation.y=e*.25,t.position.set(e*.33,.115,-.045),I.add(t)}let n=-.05,r=new q(new hl(.082,18,14,0,Math.PI*2,0,Math.PI*.6),u);r.rotation.x=-Math.PI/2,r.position.set(0,n,.14),I.add(r);let i=new q(new gl(.082,.011,10,22),a?f:u);i.position.set(0,n,.15500000000000003),I.add(i);let o=new q(new gc(.075,20),h);if(o.position.set(0,n,.158),I.add(o),s){let e=new q(new gl(.102,.009,8,22),d);e.position.set(0,n,.165),I.add(e);for(let e of[-.038,.038]){let t=new q(new Y(.006,.006,.2,6),d);t.rotation.z=Math.PI/2,t.position.set(0,n+e,.17600000000000002),I.add(t)}let t=new q(new J(.19,.012,.13),d);t.position.set(0,.06,.13),I.add(t)}for(let e of[-1,1]){let t=new q(new Y(.007,.007,.09,6),u);t.rotation.z=Math.PI/2,t.position.set(e*.13,-.04,.12000000000000001),I.add(t);let n=new q(new Y(.024,.024,.036,12),_);n.rotation.x=Math.PI/2,n.position.set(e*.18,-.04,.13),I.add(n)}}let oe=a0(),se=new q(new Y(.052,.048,.038,18),d);se.position.set(0,o?.135:.08,o?.02:.09),se.rotation.x=-.55,I.add(se);let ce=new q(new gc(.045,18),new rs({map:oe}));ce.position.set(0,o?.153:.098,o?.008:.078),ce.rotation.x=-Math.PI/2-.55,I.add(ce);for(let e of[-1,1]){let t=new q(new Y(.0055,.0055,.17,6),o?f:u);t.position.set(e*.25,.19,-.01),t.rotation.z=-e*.34,I.add(t);let n=new q(new Y(.048,.048,.016,16),o?f:u);n.rotation.x=Math.PI/2,n.position.set(e*.29,.26,-.01),I.add(n);let r=new q(new gc(.042,16),new X({color:0xcbe3ff,roughness:.05,metalness:.95}));r.rotation.y=Math.PI,r.position.set(e*.29,.26,-.02),I.add(r)}let le=new dd(0xfff1d6,0,48,Math.PI/5,.55,1.4);le.position.set(0,.88,.56);let ue=new di;ue.position.set(0,.15,16),i.add(ue),le.target=ue,i.add(le);let de=s0(e);return i.add(de),{root:r,bodyGroup:i,steeringGroup:F,spinWheels:v,brakeLights:[g],headlightMats:[h],headlightSpot:le,riderGroup:de,firstPersonOffset:new U(0,1.26,-.2),paintMeshes:[c],accentMeshes:[l],setColor:(e,t)=>{c.color.set(e),t&&l.color.set(t)}}}function l0(e,t,n){let r=new G,i=new X({color:1447964,roughness:.84}),a=new X({color:n?0xd4a238:2764600,roughness:.25,metalness:.88}),o=new X({color:0xc2cbd6,roughness:.28,metalness:.9}),s=new q(new gl(e-t*.72,t,14,34),i);s.rotation.y=Math.PI/2,s.castShadow=!0,r.add(s);let c=e-t*1.2,l=new q(new gl(c,.025,10,28),a);l.rotation.y=Math.PI/2,r.add(l);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=new q(new J(.036,c*1.85,.032),a);n.rotation.x=t,r.add(n)}for(let e of[-.055,.055]){let t=new q(new Y(.13,.13,.008,20),o);t.rotation.z=Math.PI/2,t.position.x=e,r.add(t)}return r}function u0(e,t){let n=new G,r=new X({color:1909291,roughness:.65}),i=new X({color:0xea580c,roughness:.55}),a=new X({color:t,roughness:.18,metalness:.28}),o=new X({color:725536,roughness:.08,metalness:.85}),s=e?.62:.24,c=e?1.08:1.16,l=e?-.14:-.18,u=new q(new hc(.145,.3,8,12),r);if(u.scale.set(1.18,1,.72),u.position.set(0,c,l),u.rotation.x=s,u.castShadow=!0,n.add(u),e){let e=new q(new hc(.09,.18,6,8),i);e.position.set(0,c+.12,l-.11),e.rotation.x=s,n.add(e)}let d=e?1.32:1.5,f=e?.08:-.1,p=new q(new hl(.14,18,16),a);p.scale.set(.94,1,1.15),p.position.set(0,d,f),p.castShadow=!0,n.add(p);let m=new q(new hl(.144,14,10,-Math.PI*.38,Math.PI*.76,Math.PI*.3,Math.PI*.36),o);m.rotation.y=Math.PI/2,m.position.set(0,d,f),n.add(m);for(let t of[-1,1]){let i=new q(new hc(.048,.36,6,8),r);i.position.set(t*.23,e?1.02:1.12,e?.14:.08),i.rotation.x=e?1.25:1.12,i.rotation.z=-t*.12,n.add(i);let a=new q(new hc(.064,.32,6,8),r);a.position.set(t*.18,.66,-.14),a.rotation.x=e?.85:.95,n.add(a);let o=new q(new hc(.052,.28,6,8),r);o.position.set(t*.18,.42,e?-.18:.02),o.rotation.x=e?-.7:-.2,n.add(o)}return n}function d0(e,t){let n=new G,r=new G;n.add(r);let i=e===`superbike-r1`,a=e===`cafe-racer-900`,o=e===`taiwan-scooter-158`,s=new X({color:new K(t),roughness:i?.18:.26,metalness:i?.48:.32}),c=new X({color:1711652,roughness:.52,metalness:.4}),l=new X({color:0xcbd5e1,roughness:.24,metalness:.88}),u=new X({color:0xd9a434,roughness:.22,metalness:.9}),d=new X({color:988970,roughness:.1,metalness:.8,transparent:!0,opacity:.65}),f=new X({color:0xf8fafc,emissive:0xe6f2ff,emissiveIntensity:1.8,roughness:.1}),p=new X({color:0xb91c1c,emissive:0xff2222,emissiveIntensity:.8,roughness:.18}),m=[],h=o?.27:.32,g=o?.6:.7,_=o?-.58:-.68,v=l0(h,o?.062:.088,i||a);v.position.set(0,h,_),r.add(v),m.push(v);for(let e of[-.125,.125]){let t=new q(new J(.038,.075,.56),i?l:c);t.position.set(e,h+.02,_+.26),r.add(t)}if(i){let e=new q(new J(.38,.44,1.05),s);e.position.set(0,.56,.08),e.castShadow=!0,r.add(e);let t=new q(new J(.42,.28,.72),s);t.position.set(0,.88,.46),t.rotation.x=.24,t.castShadow=!0,r.add(t);let n=new q(new J(.34,.04,.46),d);n.position.set(0,1.08,.42),n.rotation.x=-.62,r.add(n);let i=new q(new hc(.17,.32,8,12),s);i.rotation.x=Math.PI/2-.12,i.scale.set(1.22,1,.88),i.position.set(0,.88,.06),i.castShadow=!0,r.add(i);let a=new q(new J(.24,.14,.68),s);a.position.set(0,.88,-.58),a.rotation.x=-.24,a.castShadow=!0,r.add(a);let o=new q(new J(.26,.07,.36),c);o.position.set(0,.8,-.24),r.add(o);for(let e of[-.12,.12]){let t=new q(new J(.13,.045,.06),f);t.position.set(e,.86,.8),t.rotation.z=e*1.4,r.add(t)}let u=new q(new Y(.056,.042,.48,12),l);u.rotation.x=Math.PI/2-.42,u.position.set(-.22,.46,-.46),r.add(u);let m=new q(new J(.18,.05,.04),p);m.position.set(0,.94,-.92),r.add(m)}else if(a){let e=new q(new J(.36,.38,.48),c);e.position.set(0,.48,.05),e.castShadow=!0,r.add(e);let t=new q(new hc(.16,.38,8,14),s);t.rotation.x=Math.PI/2,t.scale.set(1.18,1,.92),t.position.set(0,.85,.06),t.castShadow=!0,r.add(t);for(let e of[-.15,.15]){let t=new q(new Y(.018,.018,.82,8),l);t.rotation.x=Math.PI/2+.22,t.position.set(e,.68,-.02),r.add(t)}let n=new X({color:6042653,roughness:.78}),i=new q(new J(.25,.09,.42),n);i.position.set(0,.78,-.3),r.add(i);let a=new q(new hl(.14,14,10),s);a.scale.set(.9,.72,1.45),a.position.set(0,.81,-.58),r.add(a);for(let e of[-.21,.21]){let t=new q(new Y(.052,.032,.76,12),l);t.rotation.x=Math.PI/2-.14,t.position.set(e,.39,-.45),r.add(t)}let o=new q(new Y(.038,.038,.04,14),p);o.rotation.x=Math.PI/2,o.position.set(0,.78,-.78),r.add(o)}else{let e=new q(new J(.42,.1,.96),c);e.position.set(0,.28,.04),r.add(e);let t=new q(new J(.46,.68,.28),s);t.position.set(0,.64,.5),t.rotation.x=-.28,t.castShadow=!0,r.add(t);for(let e of[-.14,.14]){let t=new q(new J(.14,.05,.06),f);t.position.set(e,.68,.64),t.rotation.z=e*1.5,r.add(t)}let n=new q(new J(.42,.36,.84),s);n.position.set(0,.62,-.34),n.rotation.x=-.14,n.castShadow=!0,r.add(n);let i=new q(new J(.36,.11,.72),c);i.position.set(0,.82,-.3),r.add(i);let a=new q(new Y(.052,.044,.56,10),c);a.rotation.x=Math.PI/2-.3,a.position.set(-.24,.42,-.45),r.add(a);let o=new q(new J(.26,.07,.05),p);o.position.set(0,.74,-.78),r.add(o)}let y=.86,b=g-.24,x=h-y,S=g-b,C=Math.hypot(x,S),w=Math.atan2(S,-x),T=new G;T.position.set(0,y,b),T.rotation.x=-w,r.add(T);let E=new G;T.add(E);for(let e of[-.105,.105]){let t=new q(new Y(.024,.02,C,10),i||a?u:c);t.position.set(e,-C*.5,0),E.add(t)}let D=l0(h,o?.056:.072,i||a);D.position.set(0,-C,0),E.add(D),m.push(D);let O=new G;O.position.set(0,.1,0),O.rotation.x=w,E.add(O);let k=new q(new Y(.013,.013,i?.6:.72,8),c);k.rotation.z=Math.PI/2,k.position.set(0,i?-.02:.1,-.02),O.add(k);let A=new q(new J(.14,.08,.02),new rs({color:959977}));if(A.position.set(0,i?.04:.12,.09),A.rotation.x=-.45,O.add(A),a){let e=new q(new Y(.095,.095,.09,18),c);e.rotation.x=Math.PI/2,e.position.set(0,-.02,.15),O.add(e);let t=new q(new gc(.086,18),f);t.position.set(0,-.02,.198),O.add(t)}let j=new dd(0xf8fbff,0,62,Math.PI/4.5,.5,1.3);j.position.set(0,.88,g+.05);let M=new di;M.position.set(0,.1,20),r.add(M),j.target=M,r.add(j);let ee=u0(i,i?0xf8fafc:a?1976635:0xf59e0b);return r.add(ee),{root:n,bodyGroup:r,steeringGroup:E,spinWheels:m,brakeLights:[p],headlightMats:[f],headlightSpot:j,riderGroup:ee,firstPersonOffset:new U(0,i?1.16:1.26,i?-.1:-.18),paintMeshes:[s],setColor:e=>s.color.set(e)}}function f0(e,t,n=`#0284c7`){let r=new G,i=new G;r.add(i);let a=e===`tamsui-speedboat-gt`,o=new X({color:new K(t),roughness:.2,metalness:.28}),s=new X({color:new K(n),roughness:.28,metalness:.3}),c=new X({color:1777704,roughness:.55,metalness:.45}),l=new X({color:0xe2e8f0,roughness:.14,metalness:.92}),u=new X({color:988970,roughness:.08,metalness:.85,transparent:!0,opacity:.78}),d=new X({color:9068086,roughness:.82}),f=new X({color:0xffffff,emissive:0xfff6d6,emissiveIntensity:1.8,roughness:.1}),p=new X({color:0xdc2626,emissive:0xff2a2a,emissiveIntensity:1,roughness:.2}),m=new X({color:1483594,emissive:2278750,emissiveIntensity:1.8});if(a){let e=new q(new J(2.25,.72,4.6),o);e.position.set(0,.45,-.35),e.castShadow=!0,i.add(e);let t=new q(new _c(1.58,2.4,4),o);t.rotation.x=Math.PI/2,t.rotation.y=Math.PI/4,t.scale.set(1,1,.48),t.position.set(0,.48,3.05),t.castShadow=!0,i.add(t);let n=new q(new J(2.3,.18,4.5),s);n.position.set(0,.56,-.35),i.add(n);let r=new q(new J(1.85,.08,3),d);r.position.set(0,.82,-.65),i.add(r);for(let e of[-.46,.46]){let t=new q(new J(.55,.65,.52),s);t.position.set(e,1.12,-.55),i.add(t)}let a=new q(new J(1.96,.48,.95),u);a.position.set(0,1.06,.72),a.rotation.x=.48,i.add(a);let l=new q(new gl(1.02,.075,8,20,Math.PI),c);l.position.set(0,1.05,-1.65),l.rotation.x=-.32,i.add(l);for(let e of[-.52,.52]){let t=new q(new J(.42,.88,.54),c);t.position.set(e,.78,-2.85),t.castShadow=!0,i.add(t);let n=new q(new J(.44,.14,.56),s);n.position.set(e,1.15,-2.85),i.add(n)}let h=new q(new Y(.14,.14,.18,12),f);h.rotation.x=Math.PI/2,h.position.set(0,1.98,-1.55),i.add(h);let g=new q(new hl(.09,8,8),p);g.position.set(1.06,.92,1.45),i.add(g);let _=new q(new hl(.09,8,8),m);_.position.set(-1.06,.92,1.45),i.add(_)}else{let e=new q(new J(3.5,1.15,7.6),o);e.position.set(0,.55,-.35),e.castShadow=!0,i.add(e);let t=new q(new _c(2.45,2.6,4),o);t.rotation.x=Math.PI/2,t.rotation.y=Math.PI/4,t.scale.set(1,1,.48),t.position.set(0,.65,4.65),i.add(t);let n=new q(new J(3.56,.36,7.65),s);n.position.set(0,.72,-.35),i.add(n);let r=new q(new J(3.1,1.55,5.8),o);r.position.set(0,1.85,-.55),r.castShadow=!0,i.add(r);let a=new q(new J(3.16,.78,4.9),u);a.position.set(0,1.98,-.45),i.add(a);let c=new q(new J(3.15,.14,5.9),d);c.position.set(0,2.68,-.55),i.add(c);let p=new q(new J(2.2,1.25,2.1),o);p.position.set(0,3.35,1.15),p.castShadow=!0,i.add(p);let m=new q(new J(2.26,.62,1.7),u);m.position.set(0,3.48,1.35),i.add(m);let h=new X({color:0xf97316,roughness:.5});for(let e of[-1.62,1.62])for(let t of[-1.8,.5]){let n=new q(new gl(.28,.08,8,14),h);n.rotation.y=Math.PI/2,n.position.set(e,1.65,t),i.add(n)}for(let e of[-.75,.75]){let t=new q(new Y(.18,.22,1.9,10),l);t.position.set(e,3.45,-2.85),i.add(t)}let g=new q(new Y(.18,.18,.24,12),f);g.rotation.x=Math.PI/2,g.position.set(0,4.18,1.65),i.add(g)}let h=new dd(0xfff5db,0,80,Math.PI/4,.5,1.2);h.position.set(0,a?2:4.2,a?.5:2.2);let g=new di;return g.position.set(0,0,32),i.add(g),h.target=g,i.add(h),{root:r,bodyGroup:i,spinWheels:[],brakeLights:[p],headlightMats:[f],headlightSpot:h,firstPersonOffset:new U(0,a?1.55:3.55,a?-.35:1.55),paintMeshes:[o],accentMeshes:[s],setColor:(e,t)=>{o.color.set(e),t&&s.color.set(t)}}}function p0(e,t,n=`#f8fafc`){let r=new G,i=new G;r.add(i);let a=e===`rescue-heli-h1`,o=new X({color:new K(t),roughness:a?.24:.42,metalness:a?.35:.48}),s=new X({color:new K(n),roughness:.28,metalness:.32}),c=new X({color:1711653,roughness:.45,metalness:.72}),l=new X({color:2106669,roughness:.4,metalness:.55}),u=new X({color:0xfacc15,emissive:0xfacc15,emissiveIntensity:.35}),d=new X({color:726568,roughness:.08,metalness:.88,transparent:!0,opacity:.78}),f=new X({color:0xffffff,emissive:0xfff8e0,emissiveIntensity:2.4}),p=new X({color:0xef4444,emissive:0xff2222,emissiveIntensity:2.2}),m=new X({color:2278750,emissive:2278750,emissiveIntensity:2.2});for(let e of[-1.12,1.12]){let t=new q(new Y(.055,.055,4.2,10),c);t.rotation.x=Math.PI/2,t.position.set(e,.06,.2),i.add(t);let n=new q(new Y(.052,.052,.55,8),c);n.rotation.x=Math.PI/2-.52,n.position.set(e,.19,2.45),i.add(n);for(let t of[-.75,1.05]){let n=new q(new Y(.045,.045,.85,8),c);n.position.set(e*.86,.46,t),n.rotation.z=e*.25,i.add(n)}}if(a){let e=new q(new J(2.05,1.55,3.8),o);e.position.set(0,1.58,.15),e.castShadow=!0,i.add(e);let t=new q(new J(2.1,.42,3.82),s);t.position.set(0,1.28,.15),i.add(t);let n=new q(new hl(1.02,16,14),o);n.scale.set(1,.75,1.38),n.position.set(0,1.48,2.25),n.castShadow=!0,i.add(n);let r=new q(new hl(.96,16,12),d);r.scale.set(.98,.72,1.25),r.position.set(0,1.78,2.02),i.add(r);let a=new q(new J(1.18,.62,2.35),s);a.position.set(0,2.58,-.05),i.add(a)}else{let e=new q(new J(1.65,1.32,4.2),o);e.position.set(0,1.55,.2),e.castShadow=!0,i.add(e);let t=new q(new _c(1.15,2.2,4),o);t.rotation.x=Math.PI/2,t.rotation.y=Math.PI/4,t.scale.set(.92,.78,1),t.position.set(0,1.44,3.35),i.add(t);let n=new q(new J(1.22,.64,2.3),d);n.position.set(0,2.1,1.45),n.rotation.x=.22,i.add(n);for(let e of[-1,1]){let t=new q(new J(1.45,.14,.95),o);t.position.set(e*1.45,1.46,.1),t.rotation.z=-e*.14,t.castShadow=!0,i.add(t);let n=new q(new Y(.16,.16,1.05,10),s);n.rotation.x=Math.PI/2,n.position.set(e*1.75,1.24,.15),i.add(n)}}let h=new q(new Y(.18,.44,4.6,10),o);h.rotation.x=Math.PI/2,h.position.set(0,1.75,-3.75),h.castShadow=!0,i.add(h);let g=new q(new J(.16,1.65,.95),a?s:o);g.position.set(0,2.38,-5.85),g.rotation.x=-.32,i.add(g);let _=new q(new J(2.05,.1,.52),o);_.position.set(0,1.78,-4.75),i.add(_);let v=new q(new Y(.14,.18,.72,12),c);v.position.set(0,3.05,.15),i.add(v);let y=new G;y.position.set(0,3.38,.15);let b=new q(new Y(.32,.36,.2,14),c);y.add(b);let x=a?4:5;for(let e=0;e<x;e++){let t=e/x*Math.PI*2,n=new G;n.rotation.y=t;let r=new q(new J(.24,.04,4.85),l);r.position.set(0,0,2.55),r.castShadow=!0,n.add(r);let i=new q(new J(.245,.042,.42),u);i.position.set(0,0,4.82),n.add(i),y.add(n)}i.add(y);let S=new G;S.position.set(.24,2.62,-5.95);for(let e=0;e<4;e++){let t=e/4*Math.PI*2,n=new q(new J(.03,.12,.72),l);n.position.set(0,Math.sin(t)*.36,Math.cos(t)*.36),n.rotation.x=-t,S.add(n)}i.add(S);let C=new q(new hl(.11,8,8),p);C.position.set(1.12,1.55,.8),i.add(C);let w=new q(new hl(.11,8,8),m);w.position.set(-1.12,1.55,.8),i.add(w);let T=new q(new hl(.18,10,10),f);T.position.set(0,.88,2.35),i.add(T);let E=new dd(0xfff5db,0,180,Math.PI/4.2,.55,1.1);E.position.set(0,.82,2.4);let D=new di;return D.position.set(0,-30,34),i.add(D),E.target=D,i.add(E),{root:r,bodyGroup:i,spinWheels:[],mainRotor:y,tailRotor:S,brakeLights:[p],headlightMats:[f],headlightSpot:E,firstPersonOffset:new U(0,1.92,1.85),paintMeshes:[o],accentMeshes:[s],setColor:(e,t)=>{o.color.set(e),t&&s.color.set(t)}}}function m0(e,t=`#f5f6f8`,n=`#111827`){let r=document.createElement(`canvas`);r.width=256,r.height=96;let i=r.getContext(`2d`);i.fillStyle=t,i.fillRect(0,0,256,96),i.strokeStyle=`#334155`,i.lineWidth=6,i.strokeRect(5,5,246,86),i.fillStyle=n,i.font=`bold 48px monospace`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,128,52);let a=new dc(r);return a.colorSpace=ut,a}function h0(e){let t=document.createElement(`canvas`);t.width=512,t.height=96;let n=t.getContext(`2d`);n.fillStyle=`#090d14`,n.fillRect(0,0,512,96),n.fillStyle=`#fb923c`,n.font=`bold 48px "Noto Sans TC", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,256,50);let r=new dc(t);return r.colorSpace=ut,r}function g0(e,t,n){let r=new G,i=new X({color:1711136,roughness:.88}),a=new X({color:n?3356994:0xcbd5e1,roughness:.25,metalness:.85}),o=new q(new Y(e,e,t,24),i);o.rotation.z=Math.PI/2,o.castShadow=!0,r.add(o);let s=e*.68,c=new q(new Y(s,s,t+.01,18),a);c.rotation.z=Math.PI/2,r.add(c);let l=new X({color:n?9741240:0xf1f5f9,roughness:.2,metalness:.9});for(let e=0;e<5;e++){let n=e/5*Math.PI*2,i=new q(new J(t+.02,s*1.75,.038),l);i.rotation.x=n,r.add(i)}if(n){let e=new q(new J(t*.5,.11,.09),new X({color:0xdc2626,roughness:.35,metalness:.4}));e.position.set(0,.02,-s*.52),r.add(e)}return r}function _0(e,t){let n=new G,r=new G;n.add(r);let i=e===`street-coupe-gt`,a=new X({color:new K(t),roughness:.22,metalness:.42}),o=new X({color:1711652,roughness:.65,metalness:.25}),s=new X({color:988970,roughness:.08,metalness:.85,transparent:!0,opacity:.82}),c=new X({color:0xe2e8f0,roughness:.14,metalness:.92}),l=new X({color:0xf8fafc,emissive:0xfff3d4,emissiveIntensity:1.5,roughness:.1}),u=new X({color:0x991b1b,emissive:0xef4444,emissiveIntensity:.7,roughness:.2}),d=i?.34:.4,f=i?.24:.25,p=i?.83:.86,m=i?1.36:1.38,h=i?-1.32:-1.34,g=i?.56:.74,_=i?4.25:4.35,v=i?1.82:1.88,y=i?.58:.68,b=new q(new J(v,y,_),a);b.position.set(0,g,.02),b.castShadow=!0,b.receiveShadow=!0,r.add(b);let x=new q(new J(v-.08,.16,1.35),a);x.position.set(0,g+y*.48,1.32),x.rotation.x=i?.11:.05,x.castShadow=!0,r.add(x);let S=v-.24,C=i?.5:.66,w=i?1.92:2.38,T=i?-.18:-.26,E=g+y*.5+C*.45,D=new q(new J(S,C,w),s);D.position.set(0,E,T),D.castShadow=!0,r.add(D);let O=new q(new J(S-.06,.06,w-.24),i?a:o);O.position.set(0,E+C*.5,T-.04),O.castShadow=!0,r.add(O);let k=new q(new J(S-.04,.05,.82),s);k.position.set(0,E+.02,T+w*.5+.15),k.rotation.x=i?.66:.48,r.add(k);let A=new q(new J(S-.08,.05,i?.88:.62),s);A.position.set(0,E+.02,T-w*.5-(i?.18:.05)),A.rotation.x=i?-.62:-.25,r.add(A);let j=new q(new J(v*.62,.24,.08),o);j.position.set(0,g-.04,_/2+.02),r.add(j);let M=new q(new J(v+.04,.12,.14),o);M.position.set(0,g-y*.45,_/2+.03),r.add(M);let ee=new q(new J(v-.06,.18,.12),o);ee.position.set(0,g-y*.4,-_/2+.02),r.add(ee);for(let e of[-.56,.56]){let t=new q(new Y(.045,.045,.16,12),c);t.rotation.x=Math.PI/2,t.position.set(e,g-y*.42,-_/2-.04),r.add(t)}if(i){let e=new q(new J(1.66,.045,.24),o);e.position.set(0,g+y*.5+.18,-_/2+.26),e.rotation.x=.08,e.castShadow=!0,r.add(e);for(let e of[-.56,.56]){let t=new q(new J(.05,.18,.16),o);t.position.set(e,g+y*.5+.09,-_/2+.26),r.add(t)}}else{for(let e of[-.66,.66]){let t=new q(new J(.06,.06,2),o);t.position.set(e,E+C*.5+.06,T-.04),r.add(t)}for(let e of[-1,1]){let t=new q(new J(.06,.2,2.1),o);t.position.set(e*(v/2+.01),g-y*.36,0),r.add(t)}}for(let e of[-1,1]){let t=new q(new J(.16,.1,.12),a);t.position.set(e*(v/2+.07),g+y*.48,.54),r.add(t)}for(let e of[-.64,.64]){let t=new q(new J(.38,.12,.08),l);t.position.set(e,g+.08,_/2+.02),r.add(t)}let N=new q(new J(v-.14,.11,.07),u);N.position.set(0,g+.12,-_/2+.01),r.add(N);let te=new X({map:m0(i?`TKU-8868`:`BMV-5208`),roughness:.4}),P=new q(new J(.38,.15,.015),te);P.position.set(0,g-.08,-_/2-.01),r.add(P);let F=P.clone();F.position.set(0,g-.14,_/2+.06),r.add(F);let ne=new dd(0xfff6e5,0,62,Math.PI/4.2,.5,1.3);ne.position.set(0,g+.1,_/2+.15);let re=new di;re.position.set(0,.1,22),r.add(re),ne.target=re,r.add(ne);let ie=[],ae=new G;ae.position.set(p,d,m);let I=g0(d,f,i);ae.add(I),n.add(ae),ie.push(I);let oe=new G;oe.position.set(-p,d,m);let se=g0(d,f,i);oe.add(se),n.add(oe),ie.push(se);let ce=g0(d,f,i);ce.position.set(p,d,h),n.add(ce),ie.push(ce);let le=g0(d,f,i);return le.position.set(-p,d,h),n.add(le),ie.push(le),{root:n,bodyGroup:r,frontWheelSteerL:ae,frontWheelSteerR:oe,spinWheels:ie,brakeLights:[u],headlightMats:[l],headlightSpot:ne,firstPersonOffset:new U(.36,i?1.15:1.46,.25),paintMeshes:[a],setColor:e=>{a.color.set(e)}}}function v0(e,t){let n=new G,r=new G;n.add(r);let i=new X({color:new K(t),roughness:e===`hyper-apex-v10`?.16:.32,metalness:e===`hyper-apex-v10`?.52:.25}),a=new X({color:1514016,roughness:.45,metalness:.45}),o=new X({color:725794,roughness:.06,metalness:.9,transparent:!0,opacity:.84}),s=new X({color:0xeab308,roughness:.22,metalness:.88}),c=new X({color:0xe2e8f0,roughness:.14,metalness:.95}),l=new X({color:0xffffff,emissive:0xe0f2fe,emissiveIntensity:2,roughness:.08}),u=new X({color:0x991b1b,emissive:0xff1e1e,emissiveIntensity:.85,roughness:.18}),d=[],f=e===`hyper-apex-v10`,p=f?.35:.34,m=f?.29:.23,h=f?.94:.78,g=f?1.44:1.28,_=f?-1.4:-1.16;if(f){let e=new q(new J(1.98,.46,4.46),i);e.position.set(0,.48,0),e.castShadow=!0,r.add(e);let t=new q(new J(1.86,.16,1.45),i);t.position.set(0,.64,1.38),t.rotation.x=.18,r.add(t);let n=new q(new J(1.48,.42,1.75),o);n.position.set(0,.88,-.05),n.castShadow=!0,r.add(n);let s=new q(new J(1.38,.05,1.15),a);s.position.set(0,1.1,-.1),r.add(s);let d=new q(new J(1.22,.14,1.15),o);d.position.set(0,.82,-1.35),d.rotation.x=-.14,r.add(d);let f=new q(new J(.74,.16,.78),new X({color:0xf97316,emissive:0xff5a1f,emissiveIntensity:1.1,metalness:.7}));f.position.set(0,.72,-1.35),r.add(f);for(let e of[-1,1]){let t=new q(new J(.1,.32,1.2),a);t.position.set(e,.5,-.55),r.add(t)}let p=new q(new J(2.04,.08,.32),a);p.position.set(0,.24,2.24),r.add(p);let m=new q(new J(1.98,.06,.34),a);m.position.set(0,1.16,-2.02),m.rotation.x=.1,m.castShadow=!0,r.add(m);for(let e of[-.58,.58]){let t=new q(new J(.05,.44,.18),a);t.position.set(e,.94,-2.02),r.add(t)}for(let e of[-.42,-.26,.26,.42]){let t=new q(new Y(.044,.044,.16,10),c);t.rotation.x=Math.PI/2,t.position.set(e,.36,-2.26),r.add(t)}for(let e of[-.72,.72]){let t=new q(new J(.42,.07,.08),l);t.position.set(e,.58,2.24),r.add(t)}let h=new q(new J(1.88,.09,.06),u);h.position.set(0,.62,-2.24),r.add(h)}else{let e=new q(new J(1.62,1.38,1.38),i);e.position.set(0,1.06,1.34),e.castShadow=!0,r.add(e);let t=new q(new J(1.48,.58,.06),o);t.position.set(0,1.34,2.04),r.add(t);let n=new q(new J(1.74,.32,.22),c);n.position.set(0,.54,2.12),r.add(n);let d=new q(new J(1.68,.16,2.58),i);d.position.set(0,.68,-.68),d.castShadow=!0,r.add(d);for(let e of[-.8,.8]){let t=new q(new J(.08,.44,2.58),i);t.position.set(e,.94,-.68),r.add(t)}let f=new q(new J(1.68,.44,.08),i);f.position.set(0,.94,-1.94),r.add(f);for(let e of[-.66,.66]){let t=new q(new Y(.055,.06,1.85,10),c);t.position.set(e,1.48,.54),r.add(t)}let p=new q(new J(1.94,.07,.36),a);p.position.set(0,1.98,-1.72),p.rotation.x=.12,p.castShadow=!0,r.add(p);for(let e of[-.62,.62]){let t=new q(new J(.06,.95,.16),s);t.position.set(e,1.5,-1.72),r.add(t)}let m=new q(new J(.75,.6,.85),new X({color:0xb68952,roughness:.85}));m.position.set(-.3,1.05,-.42),r.add(m);let h=new q(new Y(.22,.22,.85,12),new X({color:165063,roughness:.25,metalness:.6}));h.rotation.x=Math.PI/2,h.position.set(.36,1,-.58),r.add(h);for(let e of[-.58,.58]){let t=new q(new J(.28,.14,.06),l);t.position.set(e,.78,2.05),r.add(t);let n=new q(new J(.32,.14,.06),u);n.position.set(e,.62,-2),r.add(n)}}let v=new dd(0xfff6e5,0,68,Math.PI/4,.45,1.2);v.position.set(0,.72,2.25);let y=new di;y.position.set(0,.1,24),r.add(y),v.target=y,r.add(v);let b=new G;b.position.set(h,p,g);let x=g0(p,m,!0);b.add(x),n.add(b),d.push(x);let S=new G;S.position.set(-h,p,g);let C=g0(p,m,!0);S.add(C),n.add(S),d.push(C);let w=g0(p,m,!0);w.position.set(h,p,_),n.add(w),d.push(w);let T=g0(p,m,!0);return T.position.set(-h,p,_),n.add(T),d.push(T),{root:n,bodyGroup:r,frontWheelSteerL:b,frontWheelSteerR:S,spinWheels:d,brakeLights:[u],headlightMats:[l],headlightSpot:v,firstPersonOffset:new U(.35,f?.96:1.54,f?.25:1.38),paintMeshes:[i],setColor:e=>i.color.set(e)}}function y0(e,t,n){return e===`trail-cub-125`||e===`classic-cub-125`||e===`cross-cub-110`?c0(e,t,n):e===`superbike-r1`||e===`cafe-racer-900`||e===`taiwan-scooter-158`?d0(e,t):e===`tamsui-speedboat-gt`||e===`tamsui-ferry-turbo`?f0(e,t,n):e===`rescue-heli-h1`||e===`stealth-heli-x2`?p0(e,t,n):e===`hyper-apex-v10`||e===`tamsui-truck-turbo`?v0(e,t):_0(e,t)}var b0=[0xe8ecf0,9741240,1976635,3359061,8330525,1981023];function x0(e,t){let n=new G,r=[],i=new X({color:8917265,emissive:0xef4444,emissiveIntensity:.4,roughness:.25}),a=new X({color:0xf8fafc,emissive:0xfff1c9,emissiveIntensity:.8,roughness:.15}),o=new X({color:1120295,roughness:.12,metalness:.78}),s=new X({color:1974824,roughness:.7}),c=(e,t,i,a,o)=>{let s=new G,c=new q(new Y(a,a,o,14),new X({color:1579551,roughness:.9}));c.rotation.z=Math.PI/2,s.add(c);let l=new q(new Y(a*.58,a*.58,o+.015,10),new X({color:0xcbd5e1,roughness:.3,metalness:.7}));l.rotation.z=Math.PI/2,s.add(l),s.position.set(e,t,i),n.add(s),r.push(s)};if(e===`taxi`||e===`sedan`||e===`suv`){let s=e===`taxi`,l=e===`suv`,u=new X({color:s?0xf5b800:b0[t%b0.length],roughness:.3,metalness:s?.2:.4}),d=l?4.4:4.3,f=l?1.88:1.78,p=l?.72:.56,m=l?.39:.33,h=new q(new J(f,p,d),u);h.position.set(0,m+p*.45,0),h.castShadow=!0,n.add(h);let g=l?.62:.52,_=l?2.45:2,v=new q(new J(f-.2,g,_),o);v.position.set(0,m+p*.9+g*.44,-.18),v.castShadow=!0,n.add(v);let y=new q(new J(f-.24,.06,_-.16),u);if(y.position.set(0,m+p*.9+g*.9,-.18),n.add(y),s){let e=new X({color:0xfff8dc,emissive:0xfde047,emissiveIntensity:1.1,roughness:.3}),t=new q(new J(.46,.16,.18),e);t.position.set(0,m+p*.9+g+.06,.05),n.add(t)}for(let e of[-.62,.62]){let t=new q(new J(.32,.13,.06),a);t.position.set(e,m+p*.55,d/2+.01),n.add(t);let r=new q(new J(.36,.13,.06),i);r.position.set(e,m+p*.55,-d/2-.01),n.add(r)}for(let e of[-f/2+.08,f/2-.08])c(e,m,1.32,m,.22),c(e,m,-1.28,m,.22);return{root:n,wheels:r,brakeMat:i,headMat:a,length:d,width:f}}if(e===`blue-truck`){let e=new X({color:2454712,roughness:.38,metalness:.22}),t=new X({color:0xe2e8f0,roughness:.6}),s=new q(new J(1.58,1.38,1.35),e);s.position.set(0,1.05,1.32),s.castShadow=!0,n.add(s);let l=new q(new J(1.44,.58,.06),o);l.position.set(0,1.34,2),l.rotation.x=.08,n.add(l);let u=new q(new J(1.62,.2,.14),t);u.position.set(0,.44,2.02),n.add(u);let d=new q(new J(1.64,.14,2.55),e);d.position.set(0,.68,-.68),d.castShadow=!0,n.add(d);let f=new q(new J(.08,.42,2.55),e);f.position.set(.78,.94,-.68),n.add(f);let p=f.clone();p.position.x=-.78,n.add(p);let m=new q(new J(1.64,.42,.08),e);m.position.set(0,.94,-1.92),n.add(m);let h=new X({color:0xb68952,roughness:.85}),g=new X({color:1920728,roughness:.78}),_=new q(new J(.68,.62,.75),h);_.position.set(.28,1.06,-.35),_.castShadow=!0,n.add(_);let v=new q(new J(.6,.5,.68),h);v.position.set(-.34,1,-.62),n.add(v);let y=new q(new J(1.25,.48,.86),g);y.position.set(0,.98,-1.35),n.add(y);for(let e of[-.58,.58]){let t=new q(new J(.24,.14,.06),a);t.position.set(e,.74,2.01),n.add(t);let r=new q(new J(.26,.12,.06),i);r.position.set(e,.62,-1.97),n.add(r)}for(let e of[-.72,.72])c(e,.32,1.25,.32,.2),c(e,.32,-1.12,.32,.2);return{root:n,wheels:r,brakeMat:i,headMat:a,length:4.05,width:1.66}}if(e===`city-bus`){let e=new X({color:0xf4f6f9,roughness:.32}),s=new X({color:165063,roughness:.35}),l=new X({color:0xea580c,roughness:.35}),u=new q(new J(2.42,2.55,8.8),e);u.position.set(0,1.72,0),u.castShadow=!0,n.add(u);let d=new q(new J(2.45,.52,8.82),s);d.position.set(0,.88,0),n.add(d);let f=new q(new J(2.46,.16,8.84),l);f.position.set(0,1.22,0),n.add(f);let p=new q(new J(2.45,1.05,7.6),o);p.position.set(0,2.02,.15),n.add(p);let m=new q(new J(2.26,1.38,.08),o);m.position.set(0,1.88,4.41),n.add(m);let h=new q(new J(1.5,.28,3.2),e);h.position.set(0,3.12,.4),n.add(h);let g=h0(t%2==0?`紅26 漁人碼頭`:`紅27 淡江大學`),_=new q(new pl(1.75,.32),new rs({map:g}));_.position.set(0,2.72,4.43),n.add(_);for(let e of[-.88,.88]){let t=new q(new J(.36,.18,.06),a);t.position.set(e,.78,4.42),n.add(t);let r=new q(new J(.28,.42,.06),i);r.position.set(e,1.08,-4.42),n.add(r)}for(let e of[-1.08,1.08])c(e,.48,2.65,.48,.28),c(e,.48,-2.55,.48,.34);return{root:n,wheels:r,brakeMat:i,headMat:a,length:9,width:2.48}}if(e===`van`){let e=[0xf1f5f9,0xcbd5e1,1981023,3359061],s=new X({color:e[t%e.length],roughness:.35}),l=new q(new J(1.86,1.65,4.75),s);l.position.set(0,1.18,0),l.castShadow=!0,n.add(l);let u=new q(new J(1.9,.62,3.65),o);u.position.set(0,1.5,-.15),n.add(u);let d=new q(new J(1.72,.65,.08),o);d.position.set(0,1.48,2.38),n.add(d);for(let e of[-.66,.66]){let t=new q(new J(.32,.16,.06),a);t.position.set(e,.78,2.39),n.add(t);let r=new q(new J(.24,.38,.06),i);r.position.set(e,.92,-2.39),n.add(r),c(e*1.32,.36,1.42,.36,.22),c(e*1.32,.36,-1.42,.36,.22)}return{root:n,wheels:r,brakeMat:i,headMat:a,length:4.85,width:1.92}}if(e===`cargo-truck`){let e=new X({color:0xf8fafc,roughness:.35}),s=[0xe2e8f0,0xdbeafe,0xfef3c7],l=new X({color:s[t%s.length],roughness:.45}),u=new q(new J(2.02,1.72,1.65),e);u.position.set(0,1.34,2.15),u.castShadow=!0,n.add(u);let d=new q(new J(1.86,.68,.08),o);d.position.set(0,1.62,2.98),n.add(d);let f=new q(new J(2.18,2.25,4.35),l);f.position.set(0,1.85,-.95),f.castShadow=!0,n.add(f);let p=new q(new J(2.22,.28,4.37),new X({color:t%2==0?366185:2450411,roughness:.4}));p.position.set(0,1.55,-.95),n.add(p);for(let e of[-.74,.74]){let t=new q(new J(.34,.16,.06),a);t.position.set(e,.85,3),n.add(t);let r=new q(new J(.32,.18,.06),i);r.position.set(e,.72,-3.14),n.add(r),c(e*1.28,.44,1.95,.44,.26),c(e*1.28,.44,-1.65,.44,.3)}return{root:n,wheels:r,brakeMat:i,headMat:a,length:6.2,width:2.24}}let l=e===`delivery-scooter`,u=[0xdbeafe,1976635,0xc82828,0xf1f5f9,3894866],d=new X({color:u[t%u.length],roughness:.28,metalness:.28}),f=new q(new J(.34,.08,.92),s);f.position.set(0,.26,.02),n.add(f);let p=new q(new J(.4,.62,.2),d);p.position.set(0,.58,.5),p.rotation.x=-.22,p.castShadow=!0,n.add(p);let m=new q(new J(.5,.11,.14),d);m.position.set(0,.94,.44),n.add(m);let h=new q(new hc(.18,.46,6,10),d);h.rotation.x=Math.PI/2,h.scale.set(1.12,1,.85),h.position.set(0,.55,-.3),h.castShadow=!0,n.add(h);let g=new q(new hc(.14,.42,6,10),s);g.rotation.x=Math.PI/2,g.scale.set(1.05,1,.55),g.position.set(0,.74,-.26),n.add(g);let _=new q(new Y(.04,.035,.48,8),s);_.rotation.x=Math.PI/2-.15,_.position.set(-.22,.34,-.42),n.add(_);let v=new q(new J(.16,.22,.04),s);v.position.set(0,.42,-.72),v.rotation.x=.25,n.add(v);let y=new q(new J(.2,.09,.05),a);y.position.set(0,.94,.52),n.add(y);let b=new q(new J(.2,.08,.04),i);b.position.set(0,.62,-.7),n.add(b);let x=new q(new hc(.14,.28,6,10),new X({color:t%2==0?2898767:4542041,roughness:.85}));x.scale.set(1.15,1,.72),x.position.set(0,1.09,-.18),x.rotation.x=.14,x.castShadow=!0,n.add(x);let S=new q(new hl(.135,12,10),new X({color:t%3==0?0xf8fafc:2567222,roughness:.25}));if(S.position.set(0,1.44,-.14),n.add(S),l){let e=t%2==0?1483594:0xec4899,r=new q(new J(.46,.44,.46),new X({color:e,roughness:.55}));r.position.set(0,1.06,-.58),r.castShadow=!0,n.add(r)}return c(0,.24,.54,.24,.1),c(0,.24,-.52,.24,.11),{root:n,wheels:r,brakeMat:i,headMat:a,length:1.82,width:.72}}var S0=10.2,C0=2.1,w0=5.1,T0=-2.1,E0=-5.1;function ev(){let n=1024,r=1024,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);a.fillStyle=`#2d3138`,a.fillRect(0,0,n,r);for(let e=0;e<16e3;e++){let e=Math.random()*n,t=Math.random()*r,i=36+Math.floor(Math.random()*28);a.fillStyle=`rgb(${i},${i+2},${i+5})`,a.fillRect(e,t,2,2)}for(let e of[.22,.35,.65,.78]){let t=a.createLinearGradient(e*n-40,0,e*n+40,0);t.addColorStop(0,`rgba(18,20,24,0)`),t.addColorStop(.5,`rgba(18,20,24,0.22)`),t.addColorStop(1,`rgba(18,20,24,0)`),a.fillStyle=t,a.fillRect(e*n-40,0,80,r)}a.fillStyle=`#e8edf2`,a.fillRect(22,0,12,r),a.fillRect(990,0,12,r),a.fillStyle=`rgba(235, 240, 246, 0.9)`;for(let e=0;e<r;e+=160)a.fillRect(229,e+20,10,88),a.fillRect(785,e+20,10,88);a.fillStyle=`#eab308`,a.fillRect(n/2-14,0,9,r),a.fillRect(517,0,9,r),a.save(),a.fillStyle=`rgba(235, 240, 246, 0.30)`,a.font=`bold 28px "Noto Sans TC", sans-serif`,a.textAlign=`center`,a.fillText(`機慢車優先`,n*.875,r*.5),a.translate(n*.125,r*.5),a.rotate(Math.PI),a.fillText(`機慢車優先`,0,0),a.restore();let o=new dc(i);return o.wrapS=t,o.wrapT=e,o.anisotropy=8,o.colorSpace=ut,o}function tv(){let t=document.createElement(`canvas`);t.width=256,t.height=256;let n=t.getContext(`2d`);n.fillStyle=`#9b968e`,n.fillRect(0,0,256,256),n.strokeStyle=`rgba(55, 50, 44, 0.35)`,n.lineWidth=2;for(let e=0;e<256;e+=32){n.beginPath(),n.moveTo(0,e),n.lineTo(256,e),n.stroke();let t=e/32%2==0?0:16;for(let r=t;r<256;r+=32)n.beginPath(),n.moveTo(r,e),n.lineTo(r,e+32),n.stroke()}n.fillStyle=`#c94136`,n.fillRect(0,0,14,256);let r=new dc(t);return r.wrapS=e,r.wrapT=e,r.anisotropy=4,r.colorSpace=ut,r}function nv(){let e=1024,t=1024,n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);r.clearRect(0,0,e,t),r.fillStyle=`rgba(22, 138, 86, 0.84)`,r.fillRect(24,415,976,194),r.fillStyle=`rgba(248, 250, 252, 0.94)`;for(let e=48;e<960;e+=72)r.fillRect(e,430,38,164);r.fillStyle=`rgba(248, 250, 252, 0.96)`,r.fillRect(528,650,456,20),r.strokeStyle=`rgba(248, 250, 252, 0.92)`,r.lineWidth=12,r.strokeRect(538,676,438,152),r.font=`bold 42px "Noto Sans TC", sans-serif`,r.textAlign=`center`,r.fillText(`機車停等區`,756,768),r.fillRect(40,354,456,20),r.strokeRect(48,196,438,152),r.save(),r.translate(267,272),r.rotate(Math.PI),r.fillText(`機車停等區`,0,14),r.restore();let i=new dc(n);return i.anisotropy=8,i.colorSpace=ut,i}var rv=class{curve;totalLength;samples=[];sampleSpacing=2.5;spawnS;zones;intersectionS;intersectionNames;danjiangBridge;guanduBridge;riverEastX=48;riverWestX=955;openSeaNorthZ=4060;riverSouthZ=-680;constructor(){let e=[new U(-42,7.5,420),new U(-72,13,580),new U(-165,29,685),new U(-285,49,810),new U(-348,64.5,975),new U(-302,65.5,1140),new U(-202,47,1245),new U(-102,24,1335),new U(-18,7.2,1455),new U(8,6.4,1615),new U(-18,7,1775),new U(-84,18,1905),new U(-172,32,2035),new U(-218,37.5,2205),new U(-162,25,2365),new U(-68,11.5,2495),new U(-14,6.5,2645),new U(-145,9,2860),new U(-235,11.5,3110),new U(-165,8,3360),new U(-35,5,3525),new U(6,4.4,3715),new U(36,16,3915),new U(210,31.5,4035),new U(495,38.5,4060),new U(785,31,4025),new U(965,15.5,3905),new U(1055,7.2,3660),new U(995,6.8,3340),new U(1065,11,3e3),new U(1005,12.5,2650),new U(1195,36,2410),new U(1415,66,2140),new U(1535,92,1820),new U(1425,72,1480),new U(1205,40,1190),new U(1025,14,880),new U(1085,12,520),new U(1005,10.5,140),new U(1045,12.5,-240),new U(975,15.5,-510),new U(825,23,-645),new U(500,26.5,-680),new U(175,23,-640),new U(15,12.5,-505),new U(-88,9,-320),new U(-24,7.5,-95),new U(-74,8.2,130),new U(2,7,285)];this.curve=new nl(e,!0,`centripetal`,.5),this.totalLength=this.curve.getLength();let t=new U(0,1,0),n=Math.ceil(this.totalLength/this.sampleSpacing);for(let e=0;e<n;e++){let n=e*this.sampleSpacing,r=n/this.totalLength,i=this.curve.getPointAt(r),a=this.curve.getTangentAt(r).normalize(),o=new U(a.x,0,a.z).normalize(),s=new U().crossVectors(o,t).normalize(),c=Math.asin(V.clamp(a.y,-.5,.5));this.samples.push({s:n,position:i,tangent:a,right:s,elevation:i.y,slope:c})}let r=t=>{let n=e[t],r=0,i=1/0;for(let e of this.samples){let t=e.position.distanceToSquared(n);t<i&&(i=t,r=e.s)}return r},i=r(0),a=r(1),o=r(4),s=r(8),c=r(9),l=r(11),u=r(13),d=r(16),f=r(18),p=r(21),m=r(22)+45,h=r(26)-45,g=r(28),_=r(30),v=r(33),y=r(36),b=r(40)+50,x=r(44)-50,S=r(45),C=r(47);this.danjiangBridge={name:`danjiang`,startS:m,endS:h},this.guanduBridge={name:`guandu`,startS:b,endS:x},this.spawnS={tamkang:this.wrapS(o+20),oldstreet:this.wrapS(c),aletheia:this.wrapS(u-65),shalun:this.wrapS(f),wharf:this.wrapS(p-25),danjiang:this.wrapS(m+35),bali:this.wrapS(g),guanyin:this.wrapS(v-35),guandu:this.wrapS(b+30),mangrove:this.wrapS(C)},this.zones=[{id:`mrt`,name:`淡水捷運站・中正東路`,roadName:`中正東路 ➔ 準備爬坡上淡大`,startS:i,endS:a+30},{id:`tamkang-climb`,name:`學府路盤山爬坡道`,roadName:`學府路 / 水源街二段（陡坡上山）`,startS:a+30,endS:o-60},{id:`tamkang`,name:`淡江大學・山頂大學城`,roadName:`淡江大學宮燈大道・海拔 65m`,startS:o-60,endS:o+210},{id:`tamkang-down`,name:`淡江山坡連續下坡彎道`,roadName:`大忠街 ➔ 中正路（俯瞰淡水河）`,startS:o+210,endS:s},{id:`oldstreet`,name:`淡水老街・淡水禮拜堂`,roadName:`中正路河畔歷史街區`,startS:s,endS:l-30},{id:`aletheia`,name:`紅毛城・真理大學山坡`,roadName:`真理街（牛津學堂・大禮拜堂）`,startS:l-30,endS:d-60},{id:`shalun`,name:`沙崙海灘・淡海新市鎮`,roadName:`沙崙海濱灣道・黃金沙灘`,startS:d-60,endS:p-140},{id:`wharf`,name:`淡水漁人碼頭・情人橋`,roadName:`觀海路 / 漁人碼頭廣場`,startS:p-140,endS:m},{id:`danjiang`,name:`淡江大橋・跨海斜張主橋`,roadName:`淡江大橋（淡水 ➔ 八里 · 38m高空）`,startS:m,endS:h},{id:`bali`,name:`八里左岸・渡船頭老街`,roadName:`十三行園區 / 八里左岸老街`,startS:h,endS:_},{id:`guanyin`,name:`觀音山硬漢嶺・92m盤山道`,roadName:`觀音山髮夾彎（俯瞰雙大橋＆台灣海峽）`,startS:_,endS:y},{id:`longmi`,name:`龍米路山海高速S彎`,roadName:`龍米路二段～一段 ➔ 關渡大橋`,startS:y,endS:b},{id:`guandu`,name:`關渡大橋・紅色三連拱鋼橋`,roadName:`關渡大橋（八里 ➔ 關渡竹圍）`,startS:b,endS:x},{id:`guandu-temple`,name:`關渡宮水岸・紅樹林濕地`,roadName:`民權路 / 關渡宮河濱 ➔ 淡水站`,startS:x,endS:this.totalLength}],this.intersectionS=[this.wrapS(i+35),this.wrapS(o-35),this.wrapS(c+45),this.wrapS(u+55),this.wrapS(d+25),this.wrapS(f+80),this.wrapS(p-45),this.wrapS(g+25),this.wrapS(S+45)],this.intersectionNames=[`淡水捷運站・中正東路口`,`淡江大學・學府山頂口`,`淡水老街・中正文化路口`,`真理大學・真理街口`,`沙崙路・淡海輕軌 V26 口`,`淡海新市鎮・沙崙海灘口`,`觀海路・漁人碼頭入口`,`八里左岸・渡船頭路口`,`關渡宮水岸・民權路口`]}wrapS(e){return(e%this.totalLength+this.totalLength)%this.totalLength}signedDeltaS(e,t){let n=this.wrapS(t)-this.wrapS(e);return n>this.totalLength*.5&&(n-=this.totalLength),n<-this.totalLength*.5&&(n+=this.totalLength),n}isInSpan(e,t,n=0){let r=this.wrapS(e),i=t.startS-n,a=t.endS+n;return i<=a?r>=i&&r<=a:r>=i||r<=a}isBridgeAtS(e,t=0){return this.isInSpan(e,this.danjiangBridge,t)||this.isInSpan(e,this.guanduBridge,t)}getWaterSpawnForLandmark(e){let t=this.spawnS[e],n=this.sampleAtS(t),r=V.clamp(n.position.x,this.riverEastX+65,this.riverWestX-65),i=n.position.z;return e===`tamkang`||e===`oldstreet`||e===`aletheia`||e===`mangrove`?r=180:e===`shalun`||e===`wharf`?(r=165,i=3680):e===`danjiang`?(r=490,i=3920):e===`bali`||e===`guanyin`?(r=810,i=e===`bali`?3340:1820):e===`guandu`&&(r=500,i=-520),{pos:new U(r,.05,i),yaw:0}}estimateGroundHeight(e,t){let n=this.findClosest(e,t),r=Math.sqrt(n.distSq);return r<12.2?n.sample.elevation+(r>7.2?.18:0):e.x>this.riverEastX+18&&e.x<this.riverWestX-18||e.z>this.openSeaNorthZ+40?0:Math.max(.5,n.sample.elevation)}sampleAtS(e){let t=this.wrapS(e),n=this.samples.length,r=t/this.totalLength*n,i=Math.floor(r)%n,a=(i+1)%n,o=r-Math.floor(r),s=this.samples[i],c=this.samples[a],l=new U().lerpVectors(s.position,c.position,o);return{s:t,position:l,tangent:new U().lerpVectors(s.tangent,c.tangent,o).normalize(),right:new U().lerpVectors(s.right,c.right,o).normalize(),elevation:l.y,slope:V.lerp(s.slope,c.slope,o)}}findClosest(e,t){let n=this.samples.length,r=0,i=1/0;if(t!==void 0){let a=Math.round(this.wrapS(t)/this.totalLength*n)%n;for(let t=-75;t<=75;t++){let o=((a+t)%n+n)%n,s=this.samples[o].position,c=e.x-s.x,l=e.z-s.z,u=c*c+l*l;u<i&&(i=u,r=o)}}if(i>1600||t===void 0)for(let t=0;t<n;t++){let n=this.samples[t].position,a=e.x-n.x,o=e.z-n.z,s=a*a+o*o;s<i&&(i=s,r=t)}let a=this.samples[r],o=new U().subVectors(e,a.position),s=new U(a.tangent.x,0,a.tangent.z).normalize(),c=o.x*s.x+o.z*s.z,l=this.sampleAtS(a.s+c),u=new U().subVectors(e,l.position);return{sample:l,lateralOffset:u.x*l.right.x+u.z*l.right.z,distSq:u.x*u.x+u.z*u.z}}getZoneAtS(e){let t=this.wrapS(e);for(let e of this.zones)if(e.startS<=e.endS){if(t>=e.startS&&t<e.endS)return e}else if(t>=e.startS||t<e.endS)return e;return this.zones[0]}buildRoadAndTerrainMeshes(e){let t=Math.floor(this.totalLength/6),n=ev();n.repeat.set(1,this.totalLength/18);let r=tv();r.repeat.set(1,this.totalLength/6);let i=(n,r,i,a,o,s=!0)=>{let c=[],l=[],u=[];for(let e=0;e<=t;e++){let o=e/t*this.totalLength,s=this.sampleAtS(o),d=s.position.clone().addScaledVector(s.right,n),f=s.position.clone().addScaledVector(s.right,r);d.y+=i,f.y+=a,c.push(d.x,d.y,d.z,f.x,f.y,f.z);let p=e/t;if(l.push(0,p,1,p),e<t){let t=e*2;u.push(t,t+1,t+2,t+1,t+3,t+2)}}let d=new vo;d.setAttribute(`position`,new ro(c,3)),d.setAttribute(`uv`,new ro(l,2)),d.setIndex(u),d.computeVertexNormals();let f=new q(d,o);return f.receiveShadow=s,e.add(f),f};i(-7,7,0,0,new X({map:n,roughness:.84,metalness:.06}),!0);let a=new X({map:r,roughness:.9,metalness:.04}),o=new X({color:8159882,roughness:.88});i(7,7.16,0,.18,o,!0),i(7.16,S0,.18,.18,a,!0),i(-7.16,-7,.18,0,o,!0),i(-10.2,-7.16,.18,.18,a,!0);let s=new X({color:6055024,roughness:.85});i(-10.2,-10.2,-2.5,.18,s,!1),i(S0,S0,.18,-2.5,s,!1);let c=new X({color:3890231,roughness:.95,metalness:.02,flatShading:!0}),l=new X({color:7041144,roughness:.9,flatShading:!0}),u=[],d=[],f=[],p=[],m=[S0,22,48,92,165,270],h=[];for(let e=0;e<=t;e++){let n=e/t*this.totalLength,r=this.sampleAtS(n),i=this.isBridgeAtS(n,16);h.push(!i);let a=r.position.x>500?.44:.24;for(let e=0;e<m.length;e++){let t=m[e],i=r.position.clone().addScaledVector(r.right,t);if(e<=1)i.y=r.elevation+.12;else{let o=t-22,s=Math.sin(n*.008+e*1.4)*5+Math.cos(n*.004)*4;i.y=r.elevation+o*a+e*.45*Math.max(0,s)}u.push(i.x,i.y,i.z)}let o=r.elevation>15,s=o?12:16,c=r.position.clone().addScaledVector(r.right,-10.2);c.y=r.elevation+.12;let l=r.position.clone().addScaledVector(r.right,-(S0+s));l.y=o?r.elevation-6:r.elevation-.14;let d=r.position.clone().addScaledVector(r.right,-(S0+s+(o?38:4)));d.y=o?Math.max(2,r.elevation-28):-1.2;let p=r.position.clone().addScaledVector(r.right,-(S0+s+(o?76:34)));p.y=-3.4,f.push(c.x,c.y,c.z,l.x,l.y,l.z,d.x,d.y,d.z,p.x,p.y,p.z)}for(let e=0;e<t;e++)if(h[e]&&h[e+1]){for(let t=0;t<m.length-1;t++){let n=e*m.length+t,r=n+1,i=(e+1)*m.length+t,a=i+1;d.push(n,r,i,r,a,i)}for(let t=0;t<3;t++){let n=e*4+t,r=n+1,i=(e+1)*4+t,a=i+1;p.push(n,i,r,r,i,a)}}let g=new vo;g.setAttribute(`position`,new ro(u,3)),g.setIndex(d),g.computeVertexNormals();let _=new q(g,c);_.receiveShadow=!0,e.add(_);let v=new vo;v.setAttribute(`position`,new ro(f,3)),v.setIndex(p),v.computeVertexNormals();let y=new q(v,l);y.receiveShadow=!0,e.add(y);let b=new X({map:nv(),transparent:!0,roughness:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let t of this.intersectionS){let n=this.sampleAtS(t),r=new q(new pl(13.8,22),b);r.position.copy(n.position),r.position.y+=.04;let i=Math.atan2(n.tangent.x,n.tangent.z);r.rotation.order=`YXZ`,r.rotation.y=i+Math.PI,r.rotation.x=-Math.PI/2+n.slope,e.add(r)}}};function iv(e,t,n,r){let i=document.createElement(`canvas`);i.width=128,i.height=384;let a=i.getContext(`2d`);a.fillStyle=t,a.fillRect(0,0,128,384),a.strokeStyle=r,a.lineWidth=8,a.strokeRect(6,6,116,372),a.fillStyle=n,a.font=`900 48px "Noto Sans TC", sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`;let o=Array.from(e),s=Math.min(68,320/Math.max(1,o.length)),c=192-(o.length-1)*s/2;o.forEach((e,t)=>{a.fillText(e,64,c+t*s)});let l=new dc(i);return l.colorSpace=ut,l}function av(e,t,n,r=`#0f6a43`){let i=document.createElement(`canvas`);i.width=768,i.height=224;let a=i.getContext(`2d`);a.fillStyle=r,a.fillRect(0,0,768,224),a.strokeStyle=`#ffffff`,a.lineWidth=10,a.strokeRect(10,10,748,204),a.fillStyle=`#ffffff`,a.textAlign=`center`,a.font=`bold 54px "Noto Sans TC", sans-serif`,a.fillText(e,384,76),a.font=`bold 26px Inter, sans-serif`,a.fillStyle=`#e2f5ec`,a.fillText(t,384,126),a.font=`bold 32px "Noto Sans TC", sans-serif`,a.fillStyle=`#fde047`,a.fillText(n,384,180);let o=new dc(i);return o.colorSpace=ut,o}function ov(t,n){let r=document.createElement(`canvas`);r.width=256,r.height=256;let i=r.getContext(`2d`);i.fillStyle=t,i.fillRect(0,0,256,256),i.strokeStyle=`rgba(0,0,0,0.09)`,i.lineWidth=2;for(let e=0;e<256;e+=16)i.beginPath(),i.moveTo(e,0),i.lineTo(e,256),i.stroke(),i.beginPath(),i.moveTo(0,e),i.lineTo(256,e),i.stroke();for(let e=0;e<3;e++)for(let t=0;t<3;t++){let r=20+t*80,a=22+e*78;i.fillStyle=(e*7+t*3)%3!=0&&n?`#e8c48b`:`#263447`,i.fillRect(r,a,52,46),i.strokeStyle=`#cbd5e1`,i.lineWidth=3,i.strokeRect(r,a,52,46),i.beginPath(),i.moveTo(r+26,a),i.lineTo(r+26,a+46),i.stroke()}let a=new dc(r);return a.wrapS=e,a.wrapT=e,a.colorSpace=ut,a}var sv=[{title:`淡水阿給`,bg:`#b91c1c`,fg:`#fef08a`,acc:`#ffffff`},{title:`正宗魚丸湯`,bg:`#1d4ed8`,fg:`#ffffff`,acc:`#93c5fd`},{title:`古早味蛋糕`,bg:`#d97706`,fg:`#ffffff`,acc:`#fef3c7`},{title:`珍珠奶茶`,bg:`#0f766e`,fg:`#ffffff`,acc:`#99f6e4`},{title:`便利超商`,bg:`#15803d`,fg:`#ffffff`,acc:`#fb923c`},{title:`豆漿蛋餅`,bg:`#9a3412`,fg:`#ffedd5`,acc:`#fbbf24`},{title:`淡水鐵蛋`,bg:`#3f3f46`,fg:`#fde047`,acc:`#f59e0b`},{title:`機車精品行`,bg:`#1e3a8a`,fg:`#38bdf8`,acc:`#f8fafc`},{title:`八里雙胞胎`,bg:`#9f1239`,fg:`#fef08a`,acc:`#fda4af`},{title:`孔雀蛤老店`,bg:`#0369a1`,fg:`#ffffff`,acc:`#7dd3fc`},{title:`左岸咖啡`,bg:`#451a03`,fg:`#fed7aa`,acc:`#d97706`},{title:`文化阿給`,bg:`#991b1b`,fg:`#ffffff`,acc:`#fbbf24`}],cv=18,lv=34,uv=class{intersections=[];route;constructor(e,t){this.route=t;let n=new X({color:3883596,roughness:.48,metalness:.65}),r=new X({color:1448223,roughness:.55,metalness:.4}),i=new X({color:2040876,roughness:.65});t.intersectionS.forEach((a,o)=>{let s=t.sampleAtS(a),c=new X({color:3804172,emissive:0xff2222,emissiveIntensity:.08,roughness:.2}),l=new X({color:3812104,emissive:0xffb800,emissiveIntensity:.08,roughness:.2}),u=new X({color:669725,emissive:1632366,emissiveIntensity:.08,roughness:.2}),d=document.createElement(`canvas`);d.width=128,d.height=128;let f=d.getContext(`2d`),p=new dc(d);p.colorSpace=ut;let m=new rs({map:p}),h=o=>{let s=new G,d=new q(new Y(.16,.2,6.4,10),n);d.position.set(0,3.2,0),d.castShadow=!0,s.add(d);let f=6.2,p=new q(new Y(.11,.14,f,10),n);p.rotation.z=Math.PI/2,p.position.set(f/2*o,6.1,0),s.add(p);let h=o*4.2,g=new q(new J(2.1,.68,.42),r);g.position.set(h,6.1,0),s.add(g);let _=new q(new J(2.24,.8,.08),new X({color:0xe2e8f0,roughness:.5}));_.position.set(h,6.1,-o*.2),s.add(_);let v=-o*.22,y=[{dx:-.62*o,mat:c},{dx:0,mat:l},{dx:.62*o,mat:u}];for(let e of y){let t=new q(new hl(.21,14,12),e.mat);t.scale.set(1,1,.4),t.position.set(h+e.dx,6.1,v),s.add(t);let n=new q(new Y(.23,.23,.26,12,1,!0,0,Math.PI),i);n.rotation.x=Math.PI/2,n.rotation.z=Math.PI/2,n.position.set(h+e.dx,6.14,v-o*.12),s.add(n)}let b=new q(new J(.76,.76,.34),r);b.position.set(h-o*1.55,6.1,0),s.add(b);let x=new q(new pl(.66,.66),m);x.position.set(h-o*1.55,6.1,v-o*.01),o===1&&(x.rotation.y=Math.PI),s.add(x);let S=t.wrapS(a+o*7.5),C=t.sampleAtS(S),w=C.position.clone().addScaledVector(C.right,o*7.8);s.position.copy(w),s.rotation.y=Math.atan2(C.tangent.x,C.tangent.z),e.add(s)};h(1),h(-1),this.intersections.push({id:o,s:a,name:t.intersectionNames[o]??`路口 #${o+1}`,cycleOffsetSec:o*7,phase:`green`,remainingSec:cv,worldPos:s.position.clone(),redMats:[c],yellowMats:[l],greenMats:[u],countdownCtx:f,countdownTex:p,lastDrawnSec:-1,lastDrawnPhase:``})}),this.update(Date.now())}update(e){let t=e/1e3;for(let e of this.intersections){let n=((t+e.cycleOffsetSec)%lv+lv)%lv,r,i;if(n<cv?(r=`green`,i=Math.ceil(cv-n)):n<21?(r=`yellow`,i=Math.ceil(21-n)):(r=`red`,i=Math.ceil(lv-n)),e.phase=r,e.remainingSec=i,e.lastDrawnSec!==i||e.lastDrawnPhase!==r){e.lastDrawnSec=i,e.lastDrawnPhase=r,e.redMats.forEach(e=>e.emissiveIntensity=r===`red`?4.2:.04),e.yellowMats.forEach(e=>e.emissiveIntensity=r===`yellow`?4.2:.04),e.greenMats.forEach(e=>e.emissiveIntensity=r===`green`?4.2:.04);let t=e.countdownCtx;t.fillStyle=`#090b10`,t.fillRect(0,0,128,128),t.strokeStyle=`#334155`,t.lineWidth=6,t.strokeRect(4,4,120,120),t.fillStyle=r===`green`?`#22c55e`:r===`yellow`?`#facc15`:`#ef4444`,t.font=`bold 74px monospace`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(String(i).padStart(2,`0`),64,68),e.countdownTex.needsUpdate=!0}}}getBlockingSignal(e,t,n){for(let r of this.intersections){if(r.phase===`green`)continue;let i=this.route.wrapS(r.s-t*7.8),a=this.route.signedDeltaS(e,i)*t;if(a>.5&&a<n)return{stopS:i,dist:a,phase:r.phase}}return null}},dv=[`taxi`,`scooter`,`blue-truck`,`sedan`,`delivery-scooter`,`suv`,`city-bus`,`van`,`taxi`,`scooter`,`cargo-truck`,`sedan`,`delivery-scooter`,`blue-truck`,`suv`,`van`],fv=class{agents=[];route;signals;constructor(e,t,n){this.route=t,this.signals=n;for(let n=0;n<110;n++){let r=dv[n%dv.length],i=n%2==0?1:-1,a=r===`scooter`||r===`delivery-scooter`,o;o=i===1?a?w0:C0:a?E0:T0;let s=Math.floor(n/2),c=t.wrapS(s/55*t.totalLength+(a?24:0)),l=r===`city-bus`?12.8:r===`cargo-truck`?13.5:r===`blue-truck`?14.5:r===`delivery-scooter`?17.5:a?15.2:16.8+n%4*1.6,u=x0(r,n+7);e.add(u.root);let d={id:n,kind:r,visual:u,dir:i,laneOffset:o,s:c,speed:l*.75,cruiseSpeed:l,worldPos:new U,braking:!1};this.positionAgent(d,0),this.agents.push(d)}}setHeadlightsIntensity(e){for(let t of this.agents)t.visual.headMat.emissiveIntensity=e}positionAgent(e,t){let n=this.route.sampleAtS(e.s),r=n.position.clone().addScaledVector(n.right,e.laneOffset);e.worldPos.copy(r),e.visual.root.position.copy(r);let i=Math.atan2(n.tangent.x,n.tangent.z);e.visual.root.rotation.order=`YXZ`,e.visual.root.rotation.y=e.dir===1?i:i+Math.PI,e.visual.root.rotation.x=e.dir===1?-n.slope:n.slope;let a=e.speed*t/.35;for(let t of e.visual.wheels)t.rotation.x+=a;e.visual.brakeMat.emissiveIntensity=e.braking?3.2:.45}update(e,t,n,r){for(let t of this.agents){let i=t.cruiseSpeed,a=this.signals.getBlockingSignal(t.s,t.dir,48);if(a){let e=a.dist-t.visual.length*.55;e<3?i=0:e<36&&(i=Math.min(i,Math.max(0,(e-2.5)*.5)))}for(let e of this.agents){if(e.id===t.id||e.dir!==t.dir||Math.abs(e.laneOffset-t.laneOffset)>1.8)continue;let n=this.route.signedDeltaS(t.s,e.s)*t.dir-(t.visual.length+e.visual.length)*.5;n>0&&n<22&&(i=n<4.5?0:Math.min(i,Math.min(e.speed,(n-3.5)*.78)))}if(Math.abs(r-t.laneOffset)<2.1){let e=this.route.signedDeltaS(t.s,n)*t.dir-(t.visual.length*.5+2.4);e>-1&&e<22&&(i=e<4.5?0:Math.min(i,(e-3.8)*.72))}let o=t.speed;t.speed=i<t.speed?Math.max(i,t.speed-13*e):Math.min(i,t.speed+5.6*e),t.braking=t.speed<o-.05||t.speed<.3&&i===0,t.s=this.route.wrapS(t.s+t.dir*t.speed*e),this.positionAgent(t,e)}}};function pv(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#252b34`,t.fillRect(0,0,256,256),t.strokeStyle=`#facc15`,t.lineWidth=14,t.beginPath(),t.arc(128,128,108,0,Math.PI*2),t.stroke(),t.fillStyle=`#facc15`,t.font=`900 130px Inter, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`H`,128,134);let n=new dc(e);return n.colorSpace=ut,n}function mv(){let e=new G,t=[],n=new X({color:1185309,roughness:.25,metalness:.35}),r=new X({color:0xf4f7fb,roughness:.25,metalness:.2}),i=new X({color:988970,roughness:.1,metalness:.85}),a=new X({color:0xdc2626,emissive:0xff1a1a,emissiveIntensity:3.5}),o=new X({color:2450411,emissive:2263295,emissiveIntensity:3.5}),s=new X({color:0xffffff,emissive:0xfff5d6,emissiveIntensity:2.2}),c=new X({color:0x991b1b,emissive:0xff2222,emissiveIntensity:1.5}),l=new q(new J(1.86,.58,4.45),n);l.position.set(0,.62,0),l.castShadow=!0,e.add(l);let u=new q(new J(1.89,.56,1.95),r);u.position.set(0,.63,-.08),e.add(u);let d=new q(new J(1.62,.52,2.08),i);d.position.set(0,1.14,-.14),e.add(d);let f=new q(new J(1.58,.08,1.85),r);f.position.set(0,1.42,-.14),e.add(f);let p=new q(new J(1.18,.08,.26),n);p.position.set(0,1.49,.05),e.add(p);let m=new q(new J(.45,.14,.24),a);m.position.set(.36,1.56,.05),e.add(m);let h=new q(new J(.45,.14,.24),o);h.position.set(-.36,1.56,.05),e.add(h);let g=new q(new J(1.3,.34,.18),n);g.position.set(0,.52,2.28),e.add(g);for(let r of[-.64,.64]){let i=new q(new J(.36,.13,.06),s);i.position.set(r,.68,2.24),e.add(i);let a=new q(new J(.36,.13,.06),c);a.position.set(r,.68,-2.24),e.add(a);for(let i of[1.34,-1.3]){let a=new q(new Y(.34,.34,.22,14),n);a.rotation.z=Math.PI/2,a.position.set(r*1.32,.34,i),e.add(a),t.push(a)}}return{root:e,wheels:t,redBar:a,blueBar:o}}function hv(e){switch(e){case`taxi`:return{vehId:`street-coupe-gt`,color:`#f5b800`,label:`台灣小黃計程車`};case`blue-truck`:return{vehId:`tamsui-truck-turbo`,color:`#2474bc`,label:`藍色發財車`};case`cargo-truck`:return{vehId:`tamsui-truck-turbo`,color:`#e8edf2`,label:`宅配貨車`};case`city-bus`:return{vehId:`urban-suv-x`,color:`#0284c7`,label:`淡水公車（攔截換乘）`};case`van`:return{vehId:`urban-suv-x`,color:`#cbd5e1`,label:`商旅廂型車`};case`suv`:return{vehId:`urban-suv-x`,color:`#365446`,label:`路過休旅車`};case`delivery-scooter`:return{vehId:`taiwan-scooter-158`,color:`#16a34a`,label:`外送機車`};case`scooter`:return{vehId:`taiwan-scooter-158`,color:`#e2e8f0`,label:`街頭白牌速克達`};default:return{vehId:`street-coupe-gt`,color:`#94a3b8`,label:`街頭房車`}}}var gv=class{scene;route;parkedVehicles=[];wantedLevel=0;cash=1e4;evadeTimer=0;policeChasingClose=!1;policeUnits=[];helipadTex;constructor(e,t){this.scene=e,this.route=t,this.helipadTex=pv(),this.spawnWorldParkedVehicles(),this.initPolicePool()}spawnWorldParkedVehicles(){[{landmark:`tamkang`,sOffset:10,lat:8.6,vehId:`trail-cub-125`,color:`#c92a22`},{landmark:`tamkang`,sOffset:16,lat:8.6,vehId:`classic-cub-125`,color:`#1f4e78`,secondary:`#f4efe6`},{landmark:`tamkang`,sOffset:24,lat:8.4,vehId:`superbike-r1`,color:`#d91e2b`},{landmark:`tamkang`,sOffset:-26,lat:-8.6,vehId:`rescue-heli-h1`,helipad:!0},{landmark:`oldstreet`,sOffset:8,lat:8.6,vehId:`cross-cub-110`,color:`#e0a91f`},{landmark:`oldstreet`,sOffset:15,lat:8.6,vehId:`taiwan-scooter-158`,color:`#e2e8f0`},{landmark:`oldstreet`,sOffset:-18,lat:8.2,vehId:`street-coupe-gt`,color:`#e8eaee`},{landmark:`oldstreet`,sOffset:0,lat:0,vehId:`tamsui-speedboat-gt`},{landmark:`aletheia`,sOffset:12,lat:8.6,vehId:`cafe-racer-900`,color:`#264637`},{landmark:`aletheia`,sOffset:24,lat:8.2,vehId:`urban-suv-x`,color:`#ece9e0`},{landmark:`shalun`,sOffset:12,lat:8.2,vehId:`hyper-apex-v10`,color:`#f59e0b`},{landmark:`wharf`,sOffset:8,lat:8.6,vehId:`trail-cub-125`,color:`#9e8f70`},{landmark:`wharf`,sOffset:18,lat:8.2,vehId:`hyper-apex-v10`,color:`#dc2626`},{landmark:`wharf`,sOffset:-24,lat:-8.8,vehId:`stealth-heli-x2`,helipad:!0},{landmark:`wharf`,sOffset:0,lat:0,vehId:`tamsui-ferry-turbo`},{landmark:`bali`,sOffset:14,lat:8.4,vehId:`tamsui-truck-turbo`,color:`#2474bc`},{landmark:`guanyin`,sOffset:18,lat:-8.6,vehId:`rescue-heli-h1`,helipad:!0}].forEach((e,t)=>{let n=_1(e.vehId),r=e.color??n.defaultColor,i=e.secondary??n.swatches[0]?.secondary,a=y0(e.vehId,r,i);a.riderGroup&&(a.riderGroup.visible=!1),a.headlightSpot&&(a.headlightSpot.intensity=0);let o=this.route.wrapS(this.route.spawnS[e.landmark]+e.sOffset),s,c;if(n.category===`boat`)s=this.route.getWaterSpawnForLandmark(e.landmark).pos.clone(),s.x=this.route.riverEastX+26,c=0;else{let t=this.route.sampleAtS(o);if(s=t.position.clone().addScaledVector(t.right,e.lat),s.y+=Math.abs(e.lat)>7.1?.18:0,c=Math.atan2(t.tangent.x,t.tangent.z),e.helipad){let e=new q(new Y(5.8,6.2,.25,24),new X({map:this.helipadTex,roughness:.7}));e.position.set(s.x,s.y-.08,s.z),this.scene.add(e)}}a.root.position.copy(s),a.root.rotation.y=c,this.scene.add(a.root),this.parkedVehicles.push({id:`world_veh_${t}`,vehId:e.vehId,color:r,secondary:i,pos:s,yaw:c,visual:a,s:o,active:!0})})}initPolicePool(){for(let e=0;e<4;e++){let e=mv();e.root.visible=!1,this.scene.add(e.root),this.policeUnits.push({root:e.root,wheels:e.wheels,redBar:e.redBar,blueBar:e.blueBar,pos:new U,yaw:0,speed:0,active:!1,ramCooldown:0})}}addCash(e){this.cash=Math.max(0,this.cash+Math.round(e))}addWantedStars(e){return this.wantedLevel=Math.min(5,this.wantedLevel+e),this.evadeTimer=15,this.wantedLevel}clearWanted(){this.wantedLevel=0,this.evadeTimer=0,this.policeChasingClose=!1;for(let e of this.policeUnits)e.active=!1,e.root.visible=!1}findNearbyInteract(e,t,n,r,i,a,o){let s=null,c=1/0,l=e.distanceTo(t);l<5.2&&(c=l,s={kind:`personal`,label:`[F] 回到你的 ${_1(r).name.split(` `)[0]}`,vehId:r,color:i,secondary:a,pos:t.clone(),yaw:n,wantedGain:0});for(let t of this.parkedVehicles){if(!t.active)continue;let n=_1(t.vehId),r=n.category===`boat`?38:n.category===`heli`?8.5:5.4,i=e.distanceTo(t.pos);i<r&&i<c+(n.category===`boat`?0:.2)&&(c=i,s={kind:`parked`,label:`[F] ${n.category===`heli`?`登機起飛`:n.category===`boat`?`登船出海`:`偷開`}：${n.name.split(` `)[0]}`,vehId:t.vehId,color:t.color,secondary:t.secondary,pos:t.pos.clone(),yaw:t.yaw,parkedRef:t,wantedGain:n.category===`heli`?2:0})}for(let t of o){let n=e.distanceTo(t.worldPos);if(n<6.4&&n<c){c=n;let e=hv(t.kind);s={kind:`traffic`,label:`[F] 攔截搶車：${e.label} (+1★ 通緝)`,vehId:e.vehId,color:e.color,pos:t.worldPos.clone(),yaw:t.visual.root.rotation.y,trafficRef:t,wantedGain:1}}}return s}update(e,t,n,r,i){let a=!1,o=0;for(let e of this.parkedVehicles)e.active&&_1(e.vehId).category===`boat`&&(e.visual.root.position.y=.08+Math.sin(t*2+e.pos.z)*.14);if(this.wantedLevel<=0)return this.policeChasingClose=!1,{rammedByPolice:a,escapedStars:o};let s=Math.min(4,this.wantedLevel),c=Math.floor(t*8)%2==0,l=1/0;for(let t=0;t<this.policeUnits.length;t++){let o=this.policeUnits[t];if(t>=s){o.active=!1,o.root.visible=!1;continue}if(!o.active){let e=this.route.wrapS(r+(t%2==0?-72-t*24:85+t*22)),i=this.route.sampleAtS(e);o.pos.copy(i.position).addScaledVector(i.right,t%2==0?2.5:-2.5),o.yaw=Math.atan2(n.x-o.pos.x,n.z-o.pos.z),o.speed=24,o.active=!0,o.ramCooldown=0,o.root.visible=!0}o.ramCooldown>0&&(o.ramCooldown-=e),o.redBar.emissiveIntensity=c?5.5:.25,o.blueBar.emissiveIntensity=c?.25:5.5;let u=n.x-o.pos.x,d=n.z-o.pos.z,f=Math.hypot(u,d);if(l=Math.min(l,f),f>340&&!i){let e=this.route.wrapS(r+(t%2==0?-95:135)),n=this.route.sampleAtS(e);o.pos.copy(n.position).addScaledVector(n.right,2.2),o.speed=32}let p=(Math.atan2(u,d)-o.yaw+Math.PI)%(Math.PI*2)-Math.PI;p<-Math.PI&&(p+=Math.PI*2),o.yaw+=V.clamp(p,-2.6*e,2.6*e);let m=34+this.wantedLevel*8.5,h=f<5?12:m;o.speed=V.lerp(o.speed,h,Math.min(1,e*3.5)),o.pos.x+=Math.sin(o.yaw)*o.speed*e,o.pos.z+=Math.cos(o.yaw)*o.speed*e;let g=this.route.findClosest(o.pos),_=V.clamp(g.lateralOffset,-(S0-1.2),S0-1.2),v=g.sample.position.clone().addScaledVector(g.sample.right,_);o.pos.set(v.x,g.sample.elevation,v.z),o.root.position.copy(o.pos),o.root.rotation.order=`YXZ`,o.root.rotation.y=o.yaw,o.root.rotation.x=-g.sample.slope;for(let t of o.wheels)t.rotation.x+=o.speed*e/.34;f<3.4&&Math.abs(n.y-o.pos.y)<2.2&&o.ramCooldown<=0&&(o.ramCooldown=1.6,a=!0)}return this.policeChasingClose=l<95&&!i,this.policeChasingClose?this.evadeTimer=14:(this.evadeTimer-=e*(i?1.8:1),this.evadeTimer<=0&&(o=this.wantedLevel,this.clearWanted())),{rammedByPolice:a,escapedStars:o}}},_v=class{state;spec;pitchDynamic=0;knockVel=new U;tumbleSpin=new U;bounceCount=0;damageCooldown=0;constructor(e,t,n,r){this.spec=e,this.state={position:t.clone(),yaw:n,pitch:0,lean:0,speed:0,velY:0,steerAngle:0,wheelSpin:0,rotorAngle:0,rpm:1400,gear:0,braking:!1,lightsOn:!0,hornOn:!1,airborne:!1,hp:e.maxHp,maxHp:e.maxHp,destroyed:!1,respawnTimer:0,s:r,lateralOffset:4.5}}getSpec(){return this.spec}setSpec(e){this.spec=e,this.state.lean=0,this.state.pitch=0,this.state.velY=0,this.state.maxHp=e.maxHp,this.state.hp=e.maxHp,this.state.destroyed=!1,this.state.respawnTimer=0}repairFull(){this.state.hp=this.spec.maxHp,this.state.maxHp=this.spec.maxHp,this.state.destroyed=!1,this.state.respawnTimer=0}applyDamage(e){if(this.state.destroyed||e<=0)return{applied:0,justExploded:!1};let t=this.state.hp;if(this.state.hp=Math.max(0,this.state.hp-e),this.state.hp<=0&&t>0){this.state.destroyed=!0,this.state.respawnTimer=3.2;let e=Math.random()*Math.PI*2;return this.applyLaunchImpulse(Math.cos(e)*14,19,Math.sin(e)*14,(Math.random()<.5?1:-1)*9.5,6.5,(Math.random()<.5?1:-1)*10.5),{applied:t,justExploded:!0}}return{applied:e,justExploded:!1}}teleport(e,t,n,r){this.state.position.copy(e),this.state.yaw=t,this.state.speed=0,this.state.velY=0,this.state.lean=0,this.state.pitch=0,this.state.steerAngle=0,this.state.airborne=!1,this.knockVel.set(0,0,0),this.tumbleSpin.set(0,0,0),this.bounceCount=0,this.state.s=n,this.state.lateralOffset=r}applyLaunchImpulse(e,t,n,r,i,a){this.state.airborne=!0,this.knockVel.set(e,Math.max(t,6.5),n),this.tumbleSpin.set(r,i,a),this.bounceCount=0,this.state.speed=0,this.state.velY=0}update(e,t,n,r,i){let a=Math.min(e,.05),o=this.state,s=this.spec,c=0,l=!1,u=!1;if(this.damageCooldown>0&&(this.damageCooldown=Math.max(0,this.damageCooldown-a)),o.destroyed&&(o.respawnTimer-=a,o.respawnTimer<=0&&(u=!0)),s.category===`heli`){let e=o.destroyed?4:26+Math.abs(o.speed)*.25+t.ascend*12;o.rotorAngle+=e*a}if(o.airborne){let e=!1;this.knockVel.y-=19.5*a,this.knockVel.x*=1-.16*a,this.knockVel.z*=1-.16*a,o.position.addScaledVector(this.knockVel,a),o.pitch+=this.tumbleSpin.x*a,o.yaw+=this.tumbleSpin.y*a,o.lean+=this.tumbleSpin.z*a,o.wheelSpin+=14*a;let r=n.findClosest(o.position,o.s),i;if(o.s=r.sample.s,o.lateralOffset=r.lateralOffset,s.category===`boat`)i=.05;else if(s.category===`heli`)i=n.estimateGroundHeight(o.position,o.s);else{let e=r.sample,t=S0+4.5;if(Math.abs(o.lateralOffset)>t){let n=Math.sign(o.lateralOffset)*t,r=e.position.clone().addScaledVector(e.right,n);o.position.x=r.x,o.position.z=r.z;let i=this.knockVel.x*e.right.x+this.knockVel.z*e.right.z;i*Math.sign(o.lateralOffset)>0&&this.knockVel.addScaledVector(e.right,-1.55*i),o.lateralOffset=n}i=e.elevation+(Math.abs(o.lateralOffset)>7.15?.18:0)}if(o.position.y<=i){if(o.position.y=i,this.bounceCount<2&&Math.abs(this.knockVel.y)>5.2)this.knockVel.y=Math.abs(this.knockVel.y)*.4,this.knockVel.x*=.62,this.knockVel.z*=.62,this.tumbleSpin.multiplyScalar(.58),this.bounceCount++,e=!0;else if(this.knockVel.set(0,0,0),this.tumbleSpin.set(0,0,0),o.airborne=!1,!o.destroyed&&(o.pitch=0,o.lean=0,o.speed=0,s.category===`moto`||s.category===`car`)){let e=V.clamp(o.lateralOffset,-(S0-1.2),S0-1.2),t=r.sample.position.clone().addScaledVector(r.sample.right,e);o.position.set(t.x,r.sample.elevation+(Math.abs(e)>7.15?.18:0),t.z)}}return o.braking=!1,o.hornOn=t.horn,{hitTraffic:!1,landedBounce:e,damageTaken:c,justExploded:l,shouldRespawn:u}}if(o.destroyed)return{hitTraffic:!1,landedBounce:!1,damageTaken:0,justExploded:!1,shouldRespawn:u};if(s.category===`heli`){let e=t.boost?1.26:1,r=s.maxSpeedKmh/3.6*e,i=0;t.throttle>0&&(i+=s.accel*t.throttle*(t.boost?1.38:1)),t.brake>0&&(i-=s.brake*t.brake),o.speed+=i*a,o.speed*=Math.max(0,1-.85*a),o.speed=V.clamp(o.speed,-r*.45,r);let d=t.ascend-t.descend;Math.abs(d)>.05?o.velY+=d*36*a:o.velY*=Math.max(0,1-3.8*a),o.velY=V.clamp(o.velY,-24,28),o.yaw+=t.steer*s.turnRate*a;let f=V.clamp(o.speed/45,-.32,.36),p=-t.steer*V.degToRad(s.maxLeanDeg);o.pitch=V.lerp(o.pitch,f,Math.min(1,a*5.5)),o.lean=V.lerp(o.lean,p,Math.min(1,a*6)),o.position.x+=Math.sin(o.yaw)*o.speed*a,o.position.z+=Math.cos(o.yaw)*o.speed*a,o.position.y+=o.velY*a,o.position.x=V.clamp(o.position.x,-1200,2600),o.position.z=V.clamp(o.position.z,-1400,5200),o.position.y=Math.min(260,o.position.y);let m=n.findClosest(o.position,o.s);o.s=m.sample.s,o.lateralOffset=m.lateralOffset;let h=n.estimateGroundHeight(o.position,o.s);if(o.position.y<=h){let e=Math.abs(o.velY);if(e>9.5&&this.damageCooldown<=0){this.damageCooldown=.7;let t=Math.round((e-7)*2.8),n=this.applyDamage(t);c+=n.applied,l=n.justExploded}o.position.y=h,o.velY=Math.max(0,o.velY),Math.abs(o.speed)<3&&(o.pitch=V.lerp(o.pitch,0,Math.min(1,a*10)),o.lean=V.lerp(o.lean,0,Math.min(1,a*10)))}return o.gear=1,o.rpm=3800+Math.abs(o.speed)*45+Math.abs(o.velY)*85,o.braking=t.brake>0,o.hornOn=t.horn,{hitTraffic:!1,landedBounce:!1,damageTaken:c,justExploded:l,shouldRespawn:u}}if(s.category===`boat`){let e=t.boost?1.24:1,r=s.maxSpeedKmh/3.6*e,d=0;t.throttle>0&&(d+=s.accel*t.throttle*(t.boost?1.38:1)),t.brake>0&&(d-=s.brake*t.brake),o.speed+=d*a;let f=.0045*o.speed*Math.abs(o.speed)+.32*o.speed;o.speed-=f*a,o.speed=V.clamp(o.speed,-11,r);let p=V.clamp(Math.abs(o.speed)/4.5,.25,1),m=o.speed>=-.1?1:-1;o.yaw+=t.steer*s.turnRate*p*m*a,o.position.x+=Math.sin(o.yaw)*o.speed*a,o.position.z+=Math.cos(o.yaw)*o.speed*a;let h=o.position.z>n.openSeaNorthZ,g=h?-800:n.riverEastX+14,_=h?2200:n.riverWestX-14,v=n.riverSouthZ-260,y=5400,b=!1;if(o.position.x<g?(o.position.x=g,b=!0):o.position.x>_&&(o.position.x=_,b=!0),o.position.z<v?(o.position.z=v,b=!0):o.position.z>y&&(o.position.z=y,b=!0),b&&Math.abs(o.speed)>16&&this.damageCooldown<=0){this.damageCooldown=.85;let e=this.applyDamage(Math.round(Math.abs(o.speed)*.42));c+=e.applied,l=e.justExploded,o.speed*=.48}else b&&(o.speed*=.72);let x=Math.sin(i*2.4+o.position.x*.06+o.position.z*.05)*.14;o.position.y=.05+x;let S=-V.clamp(o.speed/35,-.05,.13)+Math.cos(i*2.1)*.018,C=-t.steer*V.degToRad(s.maxLeanDeg)*V.clamp(Math.abs(o.speed)/18,0,1);o.pitch=V.lerp(o.pitch,S,Math.min(1,a*6)),o.lean=V.lerp(o.lean,C,Math.min(1,a*6));let w=n.findClosest(o.position,o.s);return o.s=w.sample.s,o.lateralOffset=w.lateralOffset,o.gear=o.speed<-.2?-1:o.speed<.8?0:Math.min(s.gears,Math.max(1,Math.ceil(Math.abs(o.speed)*3.6/36))),o.rpm=1200+Math.abs(o.speed)*140,o.braking=t.brake>0,o.hornOn=t.horn,{hitTraffic:!1,landedBounce:!1,damageTaken:c,justExploded:l,shouldRespawn:u}}let d=s.category===`moto`,f=t.boost?1.24:1,p=s.maxSpeedKmh/3.6*f,m=d?-4.5:-12,h=n.findClosest(o.position,o.s),g=h.sample;o.s=g.s,o.lateralOffset=h.lateralOffset;let _=new U(Math.sin(o.yaw),0,Math.cos(o.yaw)),v=_.x*g.tangent.x+_.z*g.tangent.z,y=g.slope*v,b=-Math.sin(y)*8.4,x=b;if(o.braking=!1,t.throttle>0){if(o.speed<-.5)x+=s.brake,o.braking=!0;else{let e=Math.max(0,o.speed/p),n=Math.max(.24,1-e**1.48);x+=s.accel*n*t.throttle*(t.boost?1.45:1)}}t.brake>0&&(o.speed>.6?(x-=s.brake*t.brake,o.braking=!0):x-=(d?6:11)*t.brake),t.handbrake&&(Math.abs(o.speed)>.2?(x-=Math.sign(o.speed)*s.brake*1.35,o.braking=!0):o.speed=0);let S=.0011*o.speed*Math.abs(o.speed)+.11*o.speed;x-=S,o.speed+=x*a,t.throttle===0&&t.brake===0&&Math.abs(o.speed)<.14&&Math.abs(b)<.6&&(o.speed=0),o.speed=V.clamp(o.speed,m,p);let C=Math.abs(o.speed),w=V.clamp(C/3.2,0,1),T=1/(1+C*(d?.032:.042)),E=t.steer*(d?.42:.5)*T;if(o.steerAngle=V.lerp(o.steerAngle,E,Math.min(1,a*11)),C>.08){let e=o.speed>=0?1:-1,n=t.steer*s.turnRate*w*T*e;o.yaw+=n*a}let D=V.degToRad(s.maxLeanDeg),O=0;if(d){let e=V.clamp(C/14,0,1);O=-t.steer*D*e*(t.boost?1.06:.95)}else{let e=V.clamp(C/26,0,1);O=t.steer*D*e}o.lean=V.lerp(o.lean,O,Math.min(1,a*9));let k=o.braking?d?.06:.028:t.throttle>0&&o.speed>0?d?-.042:-.022:0;this.pitchDynamic=V.lerp(this.pitchDynamic,k,Math.min(1,a*8.5)),o.pitch=-y+this.pitchDynamic,o.position.x+=Math.sin(o.yaw)*o.speed*a,o.position.z+=Math.cos(o.yaw)*o.speed*a;let A=n.findClosest(o.position,o.s),j=A.sample;o.s=j.s,o.lateralOffset=A.lateralOffset;let M=S0-s.width*.55;if(Math.abs(o.lateralOffset)>M){let e=Math.sign(o.lateralOffset)*M,t=j.position.clone().addScaledVector(j.right,e);if(o.position.x=t.x,o.position.z=t.z,o.lateralOffset=e,Math.abs(o.speed)>28&&this.damageCooldown<=0){this.damageCooldown=.85;let e=this.applyDamage(Math.round((Math.abs(o.speed)-22)*.45));c+=e.applied,l=e.justExploded}o.speed*=.92}let ee=Math.abs(o.lateralOffset)>7.15?.18:0;o.position.y=j.elevation+ee;let N=!1,te=s.width*.65;for(let e of r){let t=o.position.x-e.worldPos.x,n=o.position.z-e.worldPos.z,r=te+e.visual.width*.58;if(Math.abs(t)<e.visual.length*.6&&Math.abs(n)<e.visual.length*.6){let e=t*t+n*n,i=r+.35;if(e<i*i&&e>1e-4){let r=Math.sqrt(e),a=i-r;o.position.x+=t/r*a,o.position.z+=n/r*a;let s=Math.abs(o.speed);if(s>8&&this.damageCooldown<=0){this.damageCooldown=.6;let e=Math.round(Math.min(48,8+s*.72)),t=this.applyDamage(e);c+=t.applied,l=t.justExploded}o.speed*=.48,N=!0}}}let P=d?.31:.36;o.wheelSpin+=o.speed*a/P;let F=Math.abs(o.speed)*3.6;if(o.speed<-.3)o.gear=-1,o.rpm=1800+F*90;else if(F<1.2&&t.throttle===0)o.gear=0,o.rpm=1350+Math.sin(performance.now()*.02)*35;else{let e=s.maxSpeedKmh/s.gears,n=Math.min(s.gears,Math.max(1,Math.floor(F/e)+1));o.gear=n;let r=(F-(n-1)*e*.84)/(e*1.16),i=s.engineType===`superbike-i4`?14200:s.engineType===`v10-exotic`?9200:d?8500:7600,a=d?2200:1700;o.rpm=V.clamp(a+r*(i-a)+t.throttle*650,1300,i+400)}return o.hornOn=t.horn,{hitTraffic:N,landedBounce:!1,damageTaken:c,justExploded:l,shouldRespawn:u}}},vv=class{ctx=null;masterGain=null;oscPrimary=null;oscSub=null;engineFilter=null;engineGain=null;windGain=null;hornOsc1=null;hornOsc2=null;hornGain=null;sirenOsc=null;sirenGain=null;noiseBuf=null;engineType=`cub-single`;muted=!1;initialized=!1;init(){if(this.initialized){this.ctx&&this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let n=t.createGain();n.gain.value=this.muted?0:.24,n.connect(t.destination),this.masterGain=n;let r=t.createBiquadFilter();r.type=`lowpass`,r.frequency.value=260,r.Q.value=3.2;let i=t.createGain();i.gain.value=.22;let a=t.createOscillator();a.type=`sawtooth`,a.frequency.value=24;let o=t.createOscillator();o.type=`triangle`,o.frequency.value=48,a.connect(r),o.connect(r),r.connect(i),i.connect(n),a.start(),o.start(),this.oscPrimary=a,this.oscSub=o,this.engineFilter=r,this.engineGain=i;let s=t.sampleRate*2,c=t.createBuffer(1,s,t.sampleRate),l=c.getChannelData(0);for(let e=0;e<s;e++)l[e]=Math.random()*2-1;this.noiseBuf=c;let u=t.createBufferSource();u.buffer=c,u.loop=!0;let d=t.createBiquadFilter();d.type=`bandpass`,d.frequency.value=420,d.Q.value=.8;let f=t.createGain();f.gain.value=0,u.connect(d),d.connect(f),f.connect(n),u.start(),this.windGain=f;let p=t.createGain();p.gain.value=0;let m=t.createOscillator(),h=t.createOscillator();m.type=`sawtooth`,h.type=`triangle`;let g=t.createBiquadFilter();g.type=`bandpass`,g.frequency.value=950,m.connect(g),h.connect(g),g.connect(p),p.connect(n),m.start(),h.start(),this.hornOsc1=m,this.hornOsc2=h,this.hornGain=p;let _=t.createGain();_.gain.value=0;let v=t.createOscillator();v.type=`triangle`,v.frequency.value=660,v.connect(_),_.connect(n),v.start(),this.sirenOsc=v,this.sirenGain=_,this.initialized=!0}setEngineType(e){this.engineType=e}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.24,this.ctx.currentTime,.04)}playCrashImpact(e=1,t=!1){if(!this.initialized||!this.ctx||!this.masterGain||!this.noiseBuf||this.muted)return;let n=this.ctx.currentTime,r=this.ctx.createOscillator(),i=this.ctx.createGain();r.type=`sine`,r.frequency.setValueAtTime(135+e*45,n),r.frequency.exponentialRampToValueAtTime(28,n+.34),i.gain.setValueAtTime(Math.min(1.4,.75*e),n),i.gain.exponentialRampToValueAtTime(.001,n+.38),r.connect(i),i.connect(this.masterGain),r.start(n),r.stop(n+.4);let a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;let o=this.ctx.createBiquadFilter();o.type=`bandpass`,o.frequency.setValueAtTime(1400,n),o.frequency.exponentialRampToValueAtTime(320,n+.32),o.Q.value=1.2;let s=this.ctx.createGain();if(s.gain.setValueAtTime(Math.min(1.2,.65*e),n),s.gain.exponentialRampToValueAtTime(.001,n+.36),a.connect(o),o.connect(s),s.connect(this.masterGain),a.start(n),a.stop(n+.38),t){let e=this.ctx.createOscillator(),t=this.ctx.createGain();e.type=`triangle`,e.frequency.setValueAtTime(260,n+.04),e.frequency.exponentialRampToValueAtTime(860,n+.28),e.frequency.exponentialRampToValueAtTime(210,n+.75),t.gain.setValueAtTime(.28,n+.04),t.gain.exponentialRampToValueAtTime(.001,n+.78),e.connect(t),t.connect(this.masterGain),e.start(n+.04),e.stop(n+.8)}}playExplosion(){if(!this.initialized||!this.ctx||!this.masterGain||!this.noiseBuf||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`sine`,t.frequency.setValueAtTime(160,e),t.frequency.exponentialRampToValueAtTime(20,e+1.15),n.gain.setValueAtTime(1.6,e),n.gain.exponentialRampToValueAtTime(.001,e+1.25),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+1.3);let r=this.ctx.createBufferSource();r.buffer=this.noiseBuf;let i=this.ctx.createBiquadFilter();i.type=`lowpass`,i.frequency.setValueAtTime(2200,e),i.frequency.exponentialRampToValueAtTime(140,e+1.45);let a=this.ctx.createGain();a.gain.setValueAtTime(1.45,e),a.gain.exponentialRampToValueAtTime(.001,e+1.55),r.connect(i),i.connect(a),a.connect(this.masterGain),r.start(e),r.stop(e+1.6)}playFightWhoosh(e=1){if(!this.initialized||!this.ctx||!this.masterGain||!this.noiseBuf||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuf;let r=this.ctx.createBiquadFilter();r.type=`bandpass`,r.frequency.setValueAtTime(900*e,t),r.frequency.exponentialRampToValueAtTime(280*e,t+.14);let i=this.ctx.createGain();i.gain.setValueAtTime(.35,t),i.gain.exponentialRampToValueAtTime(.001,t+.15),n.connect(r),r.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+.16)}playFightHit(e,t=!1){if(!this.initialized||!this.ctx||!this.masterGain||!this.noiseBuf||this.muted)return;let n=this.ctx.currentTime,r=this.ctx.createOscillator(),i=this.ctx.createGain();r.type=`triangle`,r.frequency.setValueAtTime(t?240:e?190:260,n),r.frequency.exponentialRampToValueAtTime(42,n+(t?.34:.14)),i.gain.setValueAtTime(t?1.4:e?.95:.65,n),i.gain.exponentialRampToValueAtTime(.001,n+(t?.36:.16)),r.connect(i),i.connect(this.masterGain),r.start(n),r.stop(n+.38);let a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;let o=this.ctx.createBiquadFilter();o.type=`highpass`,o.frequency.value=1100;let s=this.ctx.createGain();s.gain.setValueAtTime(e?.85:.5,n),s.gain.exponentialRampToValueAtTime(.001,n+.12),a.connect(o),o.connect(s),s.connect(this.masterGain),a.start(n),a.stop(n+.14)}playGuardClang(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`square`,t.frequency.setValueAtTime(1180,e),t.frequency.exponentialRampToValueAtTime(520,e+.14),n.gain.setValueAtTime(.42,e),n.gain.exponentialRampToValueAtTime(.001,e+.15),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.16)}playHadouken(e){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=`sawtooth`,n.frequency.setValueAtTime(e?180:260,t),n.frequency.exponentialRampToValueAtTime(e?980:720,t+.22),n.frequency.exponentialRampToValueAtTime(180,t+.55);let i=this.ctx.createBiquadFilter();i.type=`lowpass`,i.frequency.value=e?2400:1600,r.gain.setValueAtTime(e?.95:.55,t),r.gain.exponentialRampToValueAtTime(.001,t+.58),n.connect(i),i.connect(r),r.connect(this.masterGain),n.start(t),n.stop(t+.6)}playShoryuken(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`sawtooth`,t.frequency.setValueAtTime(160,e),t.frequency.exponentialRampToValueAtTime(840,e+.38),n.gain.setValueAtTime(.62,e),n.gain.exponentialRampToValueAtTime(.001,e+.42),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.45)}updatePoliceSiren(e,t){if(!this.initialized||!this.ctx||!this.sirenOsc||!this.sirenGain||this.muted)return;let n=this.ctx.currentTime;if(e){let e=640+Math.sin(t*5.2)*240;this.sirenOsc.frequency.setTargetAtTime(e,n,.04),this.sirenGain.gain.setTargetAtTime(.16,n,.08)}else this.sirenGain.gain.setTargetAtTime(0,n,.12)}playCashChime(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime;for(let[t,n]of[880,1318.5].entries()){let r=this.ctx.createOscillator(),i=this.ctx.createGain();r.type=`sine`,r.frequency.setValueAtTime(n,e+t*.07),i.gain.setValueAtTime(.32,e+t*.07),i.gain.exponentialRampToValueAtTime(.001,e+t*.07+.25),r.connect(i),i.connect(this.masterGain),r.start(e+t*.07),r.stop(e+t*.07+.26)}}playKoGong(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime;for(let t of[110,164.8,220]){let n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=`triangle`,n.frequency.setValueAtTime(t,e),n.frequency.exponentialRampToValueAtTime(t*.72,e+1.4),r.gain.setValueAtTime(.55,e),r.gain.exponentialRampToValueAtTime(.001,e+1.5),n.connect(r),r.connect(this.masterGain),n.start(e),n.stop(e+1.55)}}update(e,t,n,r,i){if(!this.initialized||!this.ctx||!this.oscPrimary||!this.oscSub||!this.engineFilter||!this.engineGain||!this.windGain)return;let a=this.ctx.currentTime;if(!i){this.engineGain.gain.setTargetAtTime(0,a,.1),this.windGain.gain.setTargetAtTime(0,a,.1),this.hornGain&&this.hornGain.gain.setTargetAtTime(0,a,.03);return}let o=this.engineType===`cub-single`,s=this.engineType===`superbike-i4`,c=this.engineType===`v10-exotic`,l=this.engineType===`heli-rotor`,u=this.engineType===`boat-jet`,d=l?11+e/5500*8:u?Math.max(28,e/60*1.15):o?Math.max(18,e/60*.52):s?Math.max(55,e/60*1.95):c?Math.max(52,e/60*2.5):this.engineType===`inline-4`?Math.max(38,e/60*1.65):Math.max(32,e/60*1.25);this.oscPrimary.frequency.setTargetAtTime(d,a,.04),this.oscSub.frequency.setTargetAtTime(d*(l?2.5:o?2:c?1.25:1.5),a,.04);let f=l?140+e/6e3*220:o?190+e/8500*650+t*280:s||c?380+e/14e3*1850+t*600:280+e/7800*1150+t*420;this.engineFilter.frequency.setTargetAtTime(f,a,.05);let p=(l?.3:o?.24:.21)+t*.14;this.engineGain.gain.setTargetAtTime(p,a,.05);let m=Math.min(.24,(Math.abs(n)/55)**1.5*.22+(l?.09:0));this.windGain.gain.setTargetAtTime(m,a,.08),this.hornGain&&this.hornOsc1&&this.hornOsc2&&(r?(u?(this.hornOsc1.frequency.setTargetAtTime(155,a,.01),this.hornOsc2.frequency.setTargetAtTime(195,a,.01)):o||s?(this.hornOsc1.frequency.setTargetAtTime(560,a,.01),this.hornOsc2.frequency.setTargetAtTime(1120,a,.01)):(this.hornOsc1.frequency.setTargetAtTime(410,a,.01),this.hornOsc2.frequency.setTargetAtTime(515,a,.01)),this.hornGain.gain.setTargetAtTime(.34,a,.015)):this.hornGain.gain.setTargetAtTime(0,a,.025))}};function yv(e=e0,t=!1){let n=typeof e==`string`?{...e0,topColor:e}:{...e},r=new G,i=new G;r.add(i);let a=new X({color:n.skin,roughness:.62}),o=new X({color:n.topColor,roughness:.48,metalness:.12}),s=new X({color:0xf8fafc,roughness:.78}),c=new X({color:n.pantsColor,roughness:.82}),l=new X({color:t?0xf59e0b:0xdc2626,roughness:.42}),u=new X({color:1513759,roughness:.65}),d=new X({color:n.hairColor,roughness:.8}),f=new X({color:n.headgearColor,emissive:new K(n.headgearColor),emissiveIntensity:.25,roughness:.35}),p=new X({color:593174,roughness:.08,metalness:.9}),m=new X({color:0xc92a22,roughness:.45}),h=new q(new ml(.45,.6,24),new rs({color:t?0xef4444:3718648,side:2,transparent:!0,opacity:.65}));h.rotation.x=-Math.PI/2,h.position.y=.04,r.add(h);let g=new G;g.position.set(0,.92,0),i.add(g);let _=new q(new J(.36,.09,.24),u);_.position.set(0,.04,0),g.add(_);let v=new G;g.add(v);let y=new G;y.position.set(0,.68,.02),g.add(y);let b=new q(new hl(.145,16,14),a);b.castShadow=!0,y.add(b);for(let e of[-.046,.046]){let t=new q(new J(.026,.016,.02),p);t.position.set(e,.012,.138),y.add(t)}let x=new G;y.add(x);let S=new G;y.add(S);let C=e=>{let t=new G;t.position.set(e*.25,.51,0);let n=new q(new hc(.058,.22,6,10),o);n.position.set(0,-.14,0),n.castShadow=!0,t.add(n);let r=new q(new hc(.05,.22,6,10),a);r.position.set(0,-.36,.08),r.rotation.x=-.52,r.castShadow=!0,t.add(r);let i=new q(new hl(.066,10,10),l);i.position.set(0,-.46,.19),t.add(i);let s=new q(new hl(.16,12,10),new rs({color:0xff7b1c,transparent:!0,opacity:0,blending:2,depthWrite:!1}));return s.position.copy(i.position),t.add(s),g.add(t),{g:t,upper:n,forearm:r,aura:s}},w=C(1),T=C(-1),E=e=>{let t=new G;t.position.set(e*.125,.9,0);let n=new q(new hc(.072,.34,6,10),c);n.position.set(0,-.22,0),n.castShadow=!0,t.add(n);let r=new q(new hc(.06,.36,6,10),c);r.position.set(0,-.6,0),r.castShadow=!0,t.add(r);let a=new q(new J(.12,.11,.25),u);return a.position.set(0,-.84,.05),t.add(a),i.add(t),t},D=E(1),O=E(-1),k=new q(new hl(1.08,18,14),new rs({color:3718648,transparent:!0,opacity:0,blending:2,depthWrite:!1}));k.position.set(0,1.05,.2),i.add(k);let A=e=>{for(;e.children.length>0;)e.remove(e.children[0])},j=e=>{a.color.set(e.skin),o.color.set(e.topColor),c.color.set(e.pantsColor),d.color.set(e.hairColor),f.color.set(e.headgearColor),f.emissive.set(e.headgearColor);let t=e.build===`heavy`?1.18:e.build===`slim`?.88:1,n=e.build===`heavy`?1.05:e.build===`slim`?.96:1,r=e.build===`heavy`?1.15:e.build===`slim`?.9:1;i.scale.set(t,n,r);let l=e.outfit===`tank`||e.outfit===`gi`,u=e.outfit===`jacket`||e.outfit===`hoodie`||e.outfit===`suit`;if(w.upper.material=l?a:o,T.upper.material=l?a:o,w.forearm.material=u?o:a,T.forearm.material=u?o:a,A(v),e.outfit===`suit`){let e=new q(new J(.38,.48,.24),o);e.position.set(0,.32,0),e.castShadow=!0,v.add(e);let t=new q(new J(.14,.34,.03),s);t.position.set(0,.38,.115),v.add(t);let n=new q(new J(.045,.3,.025),m);n.position.set(0,.35,.132),v.add(n)}else if(e.outfit===`hoodie`){let e=new q(new hc(.175,.28,8,12),o);e.scale.set(1.18,1,.78),e.position.set(0,.32,0),e.castShadow=!0,v.add(e);let t=new q(new hl(.14,12,10),o);t.scale.set(1.2,.65,.9),t.position.set(0,.55,-.11),v.add(t);let n=new q(new J(.24,.14,.05),o);n.position.set(0,.19,.13),v.add(n)}else if(e.outfit===`gi`){let e=new q(new J(.38,.48,.24),o);e.position.set(0,.32,0),e.castShadow=!0,v.add(e);let t=new q(new J(.11,.22,.03),a);t.position.set(0,.44,.115),v.add(t)}else if(e.outfit===`tank`){let e=new q(new hc(.15,.3,8,12),o);e.scale.set(1.15,1,.74),e.position.set(0,.32,0),e.castShadow=!0,v.add(e)}else{let e=new q(new hc(.155,.29,8,12),s);e.scale.set(1.16,1,.74),e.position.set(0,.32,0),v.add(e);for(let e of[-1,1]){let t=new q(new J(.145,.46,.26),o);t.position.set(e*.128,.33,0),t.castShadow=!0,v.add(t)}let t=new q(new J(.37,.46,.09),o);t.position.set(0,.33,-.1),v.add(t);let n=new q(new Y(.11,.125,.07,12),o);n.position.set(0,.56,-.01),v.add(n)}if(A(x),e.hairStyle===`spiky`){let e=new q(new hl(.152,14,10,0,Math.PI*2,0,Math.PI*.58),d);e.position.y=.02,x.add(e);for(let e=0;e<6;e++){let t=new q(new _c(.045,.13,5),d),n=e/6*Math.PI*2;t.position.set(Math.cos(n)*.08,.15,Math.sin(n)*.08),t.rotation.z=-Math.cos(n)*.55,t.rotation.x=Math.sin(n)*.55,x.add(t)}}else if(e.hairStyle===`bob`){let e=new q(new hl(.162,16,12,0,Math.PI*2,0,Math.PI*.68),d);e.position.set(0,.01,-.01),x.add(e);let t=new q(new J(.28,.18,.14),d);t.position.set(0,-.04,-.1),x.add(t)}else if(e.hairStyle===`ponytail`){let e=new q(new hl(.154,14,10,0,Math.PI*2,0,Math.PI*.58),d);e.position.y=.02,x.add(e);let t=new q(new _c(.068,.34,8),d);t.position.set(0,.02,-.22),t.rotation.x=-2.25,x.add(t)}else if(e.hairStyle===`mohawk`){let e=new q(new J(.055,.14,.28),d);e.position.set(0,.15,-.01),x.add(e)}else if(e.hairStyle===`afro`){let e=new q(new yc(.225,1),d);e.position.set(0,.07,-.02),x.add(e)}else if(e.hairStyle===`cap`){let e=new q(new hl(.158,16,12,0,Math.PI*2,0,Math.PI*.55),d);e.position.y=.03,x.add(e);let t=new q(new J(.18,.02,.16),d);t.position.set(0,.05,-.18),x.add(t)}if(A(S),e.headgear===`sunglasses`){let e=new q(new J(.24,.055,.045),p);e.position.set(0,.018,.142),S.add(e);let t=new q(new J(.25,.014,.05),f);t.position.set(0,.046,.142),S.add(t)}else if(e.headgear===`headband`){let e=new q(new Y(.156,.156,.048,16),f);e.position.y=.055,S.add(e);for(let e of[-1,1]){let t=new q(new J(.032,.02,.28),f);t.position.set(e*.045,.03,-.24),t.rotation.x=-.35,t.rotation.y=e*.25,S.add(t)}}else if(e.headgear===`helmet`){let e=new q(new hl(.172,16,14),f);e.scale.set(.98,1.02,1.08),e.position.y=.02,S.add(e);let t=new q(new J(.22,.09,.06),p);t.position.set(0,.01,.155),S.add(t)}else if(e.headgear===`headphones`){let e=new q(new gl(.17,.018,8,20,Math.PI),f);e.position.y=.02,S.add(e);for(let e of[-1,1]){let t=new q(new Y(.065,.065,.05,12),f);t.rotation.z=Math.PI/2,t.position.set(e*.165,.01,0),S.add(t)}}};return j(n),{root:r,bodyPivot:i,torso:g,head:y,armL:w.g,armR:T.g,legL:D,legR:O,guardShield:k,fistAuraR:T.aura,fistAuraL:w.aura,groundRing:h,applyAppearance:j,setAccentColor:e=>o.color.set(e),applyPose:(e,t,n)=>{i.position.set(0,0,0),i.rotation.set(0,0,0),g.rotation.set(.06,-.14,0),y.rotation.set(0,.12,0),w.g.rotation.set(-.22,.1,.12),T.g.rotation.set(-.26,-.1,-.12),D.rotation.set(-.08,0,.05),O.rotation.set(.08,0,-.05);let r=k.material,a=T.aura.material,o=w.aura.material;if(r.opacity=0,a.opacity=0,o.opacity=0,e===`idle`){let e=Math.sin(n*5.2);i.position.y=Math.abs(e)*.035,w.g.rotation.x=-.35+e*.06,T.g.rotation.x=-.45-e*.06}else if(e===`walk`||e===`sprint`){let t=e===`sprint`,r=Math.sin(n*(t?15.5:10.5));i.position.y=Math.abs(r)*(t?.09:.05),g.rotation.x=t?.26:.1,D.rotation.x=r*(t?.92:.62),O.rotation.x=-r*(t?.92:.62),w.g.rotation.x=-.35-r*(t?.85:.5),T.g.rotation.x=-.35+r*(t?.85:.5)}else if(e===`jump`)D.rotation.x=-.85,O.rotation.x=-.55,w.g.rotation.x=-1.5,T.g.rotation.x=-1.5,g.rotation.x=.25;else if(e===`block`)g.rotation.set(.18,0,0),w.g.rotation.set(-1.55,-.55,-.3),T.g.rotation.set(-1.55,.55,.3),D.rotation.x=-.35,O.rotation.x=.35,r.opacity=.28+Math.sin(n*14)*.06;else if(e===`punch1`){let e=Math.sin(Math.min(1,t)*Math.PI);g.rotation.y=-.45*e,w.g.rotation.set(-1.65-e*.1,0,0),w.g.position.z=e*.28,o.color.set(0xfacc15),o.opacity=e*.7}else if(e===`punch2`){let e=Math.sin(Math.min(1,t)*Math.PI);g.rotation.y=.65*e,T.g.rotation.set(-1.72,.15*e,0),T.g.position.z=e*.34,a.color.set(0xff7b1c),a.opacity=e*.85}else if(e===`punch3`){let e=Math.sin(Math.min(1,t)*Math.PI);i.position.y=e*.35,g.rotation.set(.32*e,.75*e,0),T.g.rotation.set(-1.85,0,0),T.g.position.z=e*.42,D.rotation.x=-1.1*e,a.color.set(0xef4444),a.opacity=e*.95}else if(e===`kick`)i.rotation.y=t*Math.PI*2,i.position.y=Math.sin(t*Math.PI)*.55,O.rotation.set(-1.55,0,-.45),D.rotation.set(.35,0,.15),g.rotation.z=.32,a.color.set(0xf59e0b),a.opacity=.7;else if(e===`shoryuken`){let e=Math.sin(Math.min(1,t)*Math.PI);i.rotation.y=t*Math.PI*2.2,g.rotation.set(-.22,.35,0),T.g.rotation.set(-3.05,0,-.1),O.rotation.x=-1.15,D.rotation.x=.35,a.color.set(0xff4500),a.opacity=.95,T.aura.scale.setScalar(1.8+e*1.4)}else if(e===`hadouken`||e===`super`){let n=e===`super`,r=t<.35?-.35:Math.min(1,(t-.35)/.35);g.rotation.set(.28*Math.max(0,r),0,0),w.g.rotation.set(-1.62,-.25,0),T.g.rotation.set(-1.62,.25,0),w.g.position.z=r*.32,T.g.position.z=r*.32;let i=n?0xff9f1c:3718648;o.color.set(i),a.color.set(i),o.opacity=.95,a.opacity=.95;let s=n?2.4:1.5;w.aura.scale.setScalar(s),T.aura.scale.setScalar(s)}else if(e===`hurt`)g.rotation.set(-.45,0,.15),y.rotation.x=-.35,w.g.rotation.set(-.4,0,.8),T.g.rotation.set(-.4,0,-.8);else if(e===`ko`){let e=Math.min(1,t*2.2);i.rotation.x=-Math.PI*.48*e,i.position.y=.16*e,w.g.rotation.set(-.3,0,1.1),T.g.rotation.set(-.3,0,-1.1)}e!==`punch1`&&e!==`hadouken`&&e!==`super`&&(w.g.position.z=0),e!==`punch2`&&e!==`punch3`&&e!==`hadouken`&&e!==`super`&&(T.g.position.z=0),e!==`shoryuken`&&e!==`hadouken`&&e!==`super`&&(w.aura.scale.setScalar(1),T.aura.scale.setScalar(1))}}}var bv=new TextEncoder,xv=new TextDecoder;function Sv(e){let t=[],n=e;do{let e=n%128;(n=Math.floor(n/128))>0&&(e|=128),t.push(e)}while(n>0);return t}function Cv(e){let t=bv.encode(e),n=new Uint8Array(new ArrayBuffer(2+t.length));return n[0]=t.length>>8&255,n[1]=t.length&255,n.set(t,2),n}function wv(...e){let t=0;for(let n of e)t+=n.length;let n=new Uint8Array(new ArrayBuffer(t)),r=0;for(let t of e)n.set(t,r),r+=t.length;return n}function Tv(e,t){let n=new Uint8Array(Sv(t.length)),r=new Uint8Array(new ArrayBuffer(1+n.length+t.length));return r[0]=e,r.set(n,1),r.set(t,1+n.length),r}var Ev=class{brokers;brokerIdx=0;ws=null;clientId;subscriptions=new Set;packetId=1;rxBuf=new Uint8Array;pingTimer=null;reconnectTimer=null;closedByUser=!1;status=`disconnected`;activeBroker=``;onStatusChange;onMessage;constructor(e,t){this.brokers=e,this.clientId=t}connect(){this.closedByUser=!1,this.openSocket()}disconnect(){if(this.closedByUser=!0,this.clearTimers(),this.ws){try{this.ws.readyState===WebSocket.OPEN&&this.ws.send(new Uint8Array([224,0])),this.ws.close()}catch{}this.ws=null}this.setStatus(`disconnected`)}subscribe(e){this.subscriptions.add(e),this.status===`connected`&&this.sendSubscribe(e)}unsubscribeAll(){this.subscriptions.clear()}publish(e,t){if(!this.ws||this.ws.readyState!==WebSocket.OPEN||this.status!==`connected`)return!1;let n=Tv(48,wv(Cv(e),bv.encode(t)));try{return this.ws.send(n),!0}catch{return!1}}setStatus(e){this.status=e,this.onStatusChange?.(e,this.activeBroker)}clearTimers(){this.pingTimer!==null&&(window.clearInterval(this.pingTimer),this.pingTimer=null),this.reconnectTimer!==null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=null)}openSocket(){if(this.clearTimers(),this.closedByUser)return;let e=this.brokers[this.brokerIdx%this.brokers.length];this.activeBroker=e,this.rxBuf=new Uint8Array,this.setStatus(`connecting`);let t;try{t=new WebSocket(e,`mqtt`)}catch{this.scheduleReconnect();return}t.binaryType=`arraybuffer`,this.ws=t;let n=window.setTimeout(()=>{if(this.status!==`connected`&&this.ws===t)try{t.close()}catch{}},6500);t.onopen=()=>{let e=Tv(16,wv(Cv(`MQTT`),new Uint8Array([4,2,0,30]),Cv(this.clientId)));t.send(e)},t.onmessage=e=>{if(!(e.data instanceof ArrayBuffer))return;let t=new Uint8Array(e.data);this.rxBuf=wv(this.rxBuf,t),this.processBuffer(n)},t.onerror=()=>{},t.onclose=()=>{window.clearTimeout(n),this.ws===t&&(this.ws=null,this.clearTimers(),this.closedByUser||(this.setStatus(`disconnected`),this.brokerIdx=(this.brokerIdx+1)%this.brokers.length,this.scheduleReconnect()))}}scheduleReconnect(){this.closedByUser||this.reconnectTimer!==null||(this.reconnectTimer=window.setTimeout(()=>{this.reconnectTimer=null,this.openSocket()},2800))}sendSubscribe(e){if(!this.ws||this.ws.readyState!==WebSocket.OPEN)return;let t=this.packetId;this.packetId=this.packetId%65e3+1;let n=Tv(130,wv(new Uint8Array([t>>8&255,t&255]),Cv(e),new Uint8Array([0])));this.ws.send(n)}processBuffer(e){for(;this.rxBuf.length>=2;){let t=this.rxBuf[0],n=1,r=0,i=1,a=!1;for(;i<this.rxBuf.length&&i<=4;){let e=this.rxBuf[i];if(r+=(e&127)*n,i++,!(e&128)){a=!0;break}n*=128}if(!a)return;let o=i+r;if(this.rxBuf.length<o)return;let s=this.rxBuf.subarray(i,o);this.rxBuf=this.rxBuf.subarray(o);let c=t&240;if(c===32){if(window.clearTimeout(e),s.length>=2&&s[1]===0){this.setStatus(`connected`);for(let e of this.subscriptions)this.sendSubscribe(e);this.pingTimer=window.setInterval(()=>{this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(new Uint8Array([192,0]))},22e3)}}else if(c===48){let e=t>>1&3;if(s.length<2)continue;let n=2+(s[0]<<8|s[1]);if(n>s.length)continue;let r=xv.decode(s.subarray(2,n));e>0&&(n+=2);let i=xv.decode(s.subarray(n));this.onMessage?.(r,i)}}}},ey=[`wss://broker.emqx.io:8084/mqtt`,`wss://broker.hivemq.com:8884/mqtt`],ty=`tamsui-cub-drive/v1/room`;function ny(e,t){let n=(t-e+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),n}var ry=class{clientId;roomCode=`TAMSUI-01`;nickname=`淡江騎士`;peers=new Map;scene;nameplateLayer;mqtt;bc=null;lastSendMs=0;mqttStatus=`disconnected`;activeBrokerName=``;onStatusChange;onPeersChanged;onChatMessage;onRaceStart;onPlayerHit;onPlayerExplode;onDuelHit;onRemoteHadouken;onDuelKo;constructor(e,t){this.scene=e,this.nameplateLayer=t,this.clientId=`tku_`+Math.random().toString(36).slice(2,10),this.mqtt=new Ev(ey,this.clientId),this.mqtt.onStatusChange=(e,t)=>{this.mqttStatus=e,this.activeBrokerName=t.includes(`emqx`)?`EMQX WSS`:`HiveMQ WSS`,this.emitStatus()},this.mqtt.onMessage=(e,t)=>{this.handleIncoming(e,t)}}joinRoom(e,t){let n=e.trim().toUpperCase().replace(/[^A-Z0-9_-]/g,``)||`TAMSUI-01`;this.nickname=t.trim()||`淡江騎士`,n!==this.roomCode&&this.clearAllPeers(),this.roomCode=n,this.bc&&=(this.bc.close(),null),typeof BroadcastChannel<`u`&&(this.bc=new BroadcastChannel(`tamsui-cub-room-${this.roomCode}`),this.bc.onmessage=e=>{let t=e.data;t&&t.topic&&t.payload&&this.handleIncoming(t.topic,t.payload)}),this.mqtt.disconnect(),this.mqtt.unsubscribeAll(),this.mqtt.subscribe(`${ty}/${this.roomCode}/#`),this.mqtt.connect(),this.emitStatus(),this.onPeersChanged?.()}emitStatus(){this.mqttStatus===`connected`?this.onStatusChange?.(!0,`線上連線中 (${this.activeBrokerName} + 本機同步)`):this.mqttStatus===`connecting`?this.onStatusChange?.(!1,`正在連線線上房間...（本機多分頁已就緒）`):this.onStatusChange?.(!1,`本機多分頁模式（自動重連線上伺服器中...）`)}broadcastState(e,t,n,r,i=!1,a){let o=performance.now(),s=e.airborne||a?.active?38:62;if(!i&&o-this.lastSendMs<s)return;this.lastSendMs=o;let c={id:this.clientId,name:this.nickname,veh:t,col:n,sec:r,app:a?.appCode,x:Math.round(e.position.x*100)/100,y:Math.round(e.position.y*100)/100,z:Math.round(e.position.z*100)/100,yaw:Math.round(e.yaw*1e3)/1e3,pit:Math.round(e.pitch*1e3)/1e3,ln:Math.round(e.lean*1e3)/1e3,spd:Math.round(e.speed*100)/100,str:Math.round(e.steerAngle*1e3)/1e3,brk:+!!e.braking,lgt:+!!e.lightsOn,hrn:+!!e.hornOn,air:+!!e.airborne,hp:Math.round(e.hp/Math.max(1,e.maxHp)*100),dead:+!!e.destroyed,want:a?.wanted??0,foot:+!!a?.active,fx:a?.active?Math.round(a.pos.x*100)/100:void 0,fy:a?.active?Math.round(a.pos.y*100)/100:void 0,fz:a?.active?Math.round(a.pos.z*100)/100:void 0,fyaw:a?.active?Math.round(a.yaw*1e3)/1e3:void 0,act:a?.active?a.action:void 0,fhp:a?.active?Math.round(a.hp):void 0,t:Date.now()},l=`${ty}/${this.roomCode}/state/${this.clientId}`,u=JSON.stringify(c);this.mqtt.publish(l,u),this.bc?.postMessage({topic:l,payload:u})}sendDuelHit(e,t,n,r,i,a,o,s){let c={type:`duel-hit`,id:this.clientId,name:this.nickname,targetId:e,targetName:t,moveName:n,dmg:Math.round(r),vx:Math.round(i*100)/100,vy:Math.round(a*100)/100,vz:Math.round(o*100)/100,isSuper:s,t:Date.now()},l=`${ty}/${this.roomCode}/event`,u=JSON.stringify(c);this.mqtt.publish(l,u),this.bc?.postMessage({topic:l,payload:u})}sendHadouken(e,t,n){let r={type:`hadouken`,id:this.clientId,name:this.nickname,x:Math.round(e.x*100)/100,y:Math.round(e.y*100)/100,z:Math.round(e.z*100)/100,vx:Math.round(t.x*100)/100,vy:Math.round(t.y*100)/100,vz:Math.round(t.z*100)/100,isSuper:n,t:Date.now()},i=`${ty}/${this.roomCode}/event`,a=JSON.stringify(r);this.mqtt.publish(i,a),this.bc?.postMessage({topic:i,payload:a})}sendDuelKo(e,t){let n={type:`duel-ko`,id:this.clientId,name:e,targetName:t,t:Date.now()},r=`${ty}/${this.roomCode}/event`,i=JSON.stringify(n);this.mqtt.publish(r,i),this.bc?.postMessage({topic:r,payload:i})}sendPlayerHit(e,t,n,r,i,a,o,s,c,l){let u={type:`hit`,id:this.clientId,name:this.nickname,targetId:e,targetName:t,vx:Math.round(n*100)/100,vy:Math.round(r*100)/100,vz:Math.round(i*100)/100,sx:Math.round(a*100)/100,sy:Math.round(o*100)/100,sz:Math.round(s*100)/100,power:Math.round(c*100)/100,dmg:Math.round(l),t:Date.now()},d=`${ty}/${this.roomCode}/event`,f=JSON.stringify(u);this.mqtt.publish(d,f),this.bc?.postMessage({topic:d,payload:f})}sendExplosion(e){let t={type:`explode`,id:this.clientId,name:this.nickname,x:Math.round(e.x*10)/10,y:Math.round(e.y*10)/10,z:Math.round(e.z*10)/10,t:Date.now()},n=`${ty}/${this.roomCode}/event`,r=JSON.stringify(t);this.mqtt.publish(n,r),this.bc?.postMessage({topic:n,payload:r})}sendChat(e){let t={type:`chat`,id:this.clientId,name:this.nickname,text:e,t:Date.now()},n=`${ty}/${this.roomCode}/event`,r=JSON.stringify(t);this.mqtt.publish(n,r),this.bc?.postMessage({topic:n,payload:r}),this.onChatMessage?.(t)}sendRaceStart(e){let t={type:`race-start`,id:this.clientId,name:this.nickname,startAt:e,t:Date.now()},n=`${ty}/${this.roomCode}/event`,r=JSON.stringify(t);this.mqtt.publish(n,r),this.bc?.postMessage({topic:n,payload:r})}sendRaceFinish(e){let t={type:`race-finish`,id:this.clientId,name:this.nickname,raceTimeMs:e,t:Date.now()},n=`${ty}/${this.roomCode}/event`,r=JSON.stringify(t);this.mqtt.publish(n,r),this.bc?.postMessage({topic:n,payload:r}),this.onChatMessage?.(t)}handleIncoming(e,t){try{if(e.includes(`/state/`)){let e=JSON.parse(t);if(!e||!e.id||e.id===this.clientId)return;this.upsertPeer(e)}else if(e.endsWith(`/event`)){let e=JSON.parse(t);if(!e||e.id===this.clientId)return;e.type===`race-start`&&e.startAt?this.onRaceStart?.(e.startAt,e.name):e.type===`hit`?this.onPlayerHit?.(e):e.type===`explode`?this.onPlayerExplode?.(e):e.type===`duel-hit`?this.onDuelHit?.(e):e.type===`hadouken`?this.onRemoteHadouken?.(e):e.type===`duel-ko`?this.onDuelKo?.(e):this.onChatMessage?.(e)}}catch{}}upsertPeer(e){let t=performance.now(),n=this.peers.get(e.id);if(n){let r=!1;n.veh===e.veh?(n.color!==e.col||n.secondary!==e.sec)&&(n.visual.setColor(e.col,e.sec),n.color=e.col,n.secondary=e.sec,r=!0):(this.scene.remove(n.visual.root),n.visual=y0(e.veh,e.col,e.sec),n.visual.headlightSpot&&(n.visual.headlightSpot.intensity=0),this.scene.add(n.visual.root),n.veh=e.veh,n.color=e.col,n.secondary=e.sec,r=!0),n.name!==e.name&&(n.name=e.name,r=!0),r&&this.onPeersChanged?.(),n.targetPos.set(e.x,e.y,e.z),n.targetYaw=e.yaw,n.targetPitch=e.pit,n.targetLean=e.ln,n.speed=e.spd,n.steer=e.str,n.braking=e.brk===1,n.lightsOn=e.lgt===1,n.hornOn=e.hrn===1,n.airborne=e.air===1,e.app&&e.app!==n.appCode&&(n.appCode=e.app,n.fighterRig.applyAppearance(n0(e.app))),n.wanted=e.want??0,n.hp=e.hp??100,n.dead=e.dead===1;let i=e.foot===1;if(i&&!n.onFoot&&e.fx!==void 0&&e.fy!==void 0&&e.fz!==void 0&&n.fighterPos.set(e.fx,e.fy,e.fz),n.onFoot=i,n.fighterRig.root.visible=i,n.visual.riderGroup&&(n.visual.riderGroup.visible=!i),i&&e.fx!==void 0&&e.fy!==void 0&&e.fz!==void 0){n.fighterTargetPos.set(e.fx,e.fy,e.fz),n.fighterTargetYaw=e.fyaw??n.fighterTargetYaw;let t=e.act??`idle`;t!==n.fighterAct&&(n.fighterAct=t,n.fighterActElapsed=0),n.fighterHp=e.fhp??100}n.lastSeen=t}else{let r=y0(e.veh,e.col,e.sec);r.headlightSpot&&(r.headlightSpot.intensity=0),this.scene.add(r.root);let i=yv(e.app?n0(e.app):e.col,!0);i.root.visible=e.foot===1,this.scene.add(i.root);let a=document.createElement(`div`);a.className=`peer-tag`,this.nameplateLayer.appendChild(a),n={id:e.id,name:e.name||`車友`,veh:e.veh,color:e.col,secondary:e.sec,appCode:e.app||``,wanted:e.want??0,visual:r,fighterRig:i,onFoot:e.foot===1,fighterPos:new U(e.fx??e.x,e.fy??e.y,e.fz??e.z),fighterTargetPos:new U(e.fx??e.x,e.fy??e.y,e.fz??e.z),fighterYaw:e.fyaw??e.yaw,fighterTargetYaw:e.fyaw??e.yaw,fighterAct:e.act??`idle`,fighterActElapsed:0,fighterHp:e.fhp??100,pos:new U(e.x,e.y,e.z),targetPos:new U(e.x,e.y,e.z),yaw:e.yaw,targetYaw:e.yaw,pitch:e.pit,targetPitch:e.pit,lean:e.ln,targetLean:e.ln,speed:e.spd,steer:e.str,braking:e.brk===1,lightsOn:e.lgt===1,hornOn:e.hrn===1,airborne:e.air===1,hp:e.hp??100,dead:e.dead===1,wheelSpin:0,rotorAngle:0,lastSeen:t,nameplateEl:a},this.peers.set(e.id,n),this.onPeersChanged?.()}}update(e,t,n,r){let i=performance.now(),a=[],o=new U,s=window.innerWidth,c=window.innerHeight;for(let[l,u]of this.peers){if(i-u.lastSeen>8500){a.push(l);continue}let d=Math.min(1,e*(u.airborne?18:11.5));u.pos.distanceToSquared(u.targetPos)>1200?u.pos.copy(u.targetPos):u.pos.lerp(u.targetPos,d),u.airborne?u.yaw=V.lerp(u.yaw,u.targetYaw,d):u.yaw+=ny(u.yaw,u.targetYaw)*d,u.pitch=V.lerp(u.pitch,u.targetPitch,d),u.lean=V.lerp(u.lean,u.targetLean,d),u.visual.root.position.copy(u.pos),u.visual.root.rotation.set(0,u.yaw,0),u.visual.bodyGroup.rotation.set(u.pitch,0,u.lean),u.visual.steeringGroup&&(u.visual.steeringGroup.rotation.y=u.steer),u.visual.frontWheelSteerL&&u.visual.frontWheelSteerR&&(u.visual.frontWheelSteerL.rotation.y=u.steer,u.visual.frontWheelSteerR.rotation.y=u.steer),u.wheelSpin+=u.speed*e/.33;for(let e of u.visual.spinWheels)e.rotation.x=u.wheelSpin;u.visual.mainRotor&&(u.rotorAngle+=(u.dead?5:28)*e,u.visual.mainRotor.rotation.y=u.rotorAngle,u.visual.tailRotor&&(u.visual.tailRotor.rotation.x=u.rotorAngle*1.9));for(let e of u.visual.brakeLights)e.emissiveIntensity=u.braking?3.5:.65;for(let e of u.visual.headlightMats)e.emissiveIntensity=u.lightsOn?2.4:.35;if(u.onFoot){let t=Math.min(1,e*16);u.fighterPos.lerp(u.fighterTargetPos,t),u.fighterYaw+=ny(u.fighterYaw,u.fighterTargetYaw)*t,u.fighterActElapsed+=e,u.fighterRig.root.position.copy(u.fighterPos),u.fighterRig.root.rotation.y=u.fighterYaw;let n=u.fighterAct===`shoryuken`||u.fighterAct===`super`?.65:.4;u.fighterRig.applyPose(u.fighterAct,Math.min(1,u.fighterActElapsed/n),i*.001)}if(!r){u.nameplateEl.style.display=`none`;continue}o.copy(u.onFoot?u.fighterPos:u.pos),o.y+=u.onFoot?2.15:_1(u.veh).category===`heli`?4.2:2.35,o.project(t);let f=Math.round(n.distanceTo(u.onFoot?u.fighterPos:u.pos));if(o.z<1&&o.z>-1&&f<850){let e=(o.x*.5+.5)*s,t=(-o.y*.5+.5)*c;u.nameplateEl.style.display=`flex`,u.nameplateEl.style.left=`${e}px`,u.nameplateEl.style.top=`${t}px`;let n=u.onFoot?`🚶徒步`:_1(u.veh).name.split(` `)[0],r=u.wanted>0?` ${`★`.repeat(u.wanted)}`:``,i=u.hornOn&&!u.onFoot?` 📯`:``,a=u.onFoot?` ❤️${u.fighterHp}`:u.dead?` 💥爆炸!`:u.airborne?` 🚀飛天!`:u.hp<98?` ❤️${u.hp}%`:``;u.nameplateEl.innerHTML=`<span>${this.escapeHtml(u.name)}${r}${i}${a}</span><span class="peer-tag-veh">${n}</span><span class="peer-tag-dist">${f}m</span>`}else u.nameplateEl.style.display=`none`}if(a.length>0){for(let e of a){let t=this.peers.get(e);t&&(this.scene.remove(t.visual.root),this.scene.remove(t.fighterRig.root),t.nameplateEl.remove(),this.peers.delete(e))}this.onPeersChanged?.()}}clearAllPeers(){for(let e of this.peers.values())this.scene.remove(e.visual.root),this.scene.remove(e.fighterRig.root),e.nameplateEl.remove();this.peers.clear()}escapeHtml(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]||e)}},iy=class{canvas;route;ctx;w;h;minX=1/0;maxX=-1/0;minZ=1/0;maxZ=-1/0;constructor(e,t){this.canvas=e,this.route=t,this.ctx=e.getContext(`2d`),this.w=e.width,this.h=e.height;for(let e of t.samples)e.position.x<this.minX&&(this.minX=e.position.x),e.position.x>this.maxX&&(this.maxX=e.position.x),e.position.z<this.minZ&&(this.minZ=e.position.z),e.position.z>this.maxZ&&(this.maxZ=e.position.z);this.minX-=180,this.maxX+=240,this.minZ-=220,this.maxZ+=240}toCanvas(e,t){let n=this.maxX-this.minX,r=this.maxZ-this.minZ,i=this.w-32,a=this.h-32,o=1-(e-this.minX)/n,s=1-(t-this.minZ)/r;return[16+o*i,16+s*a]}render(e,t,n,r){let i=this.ctx;i.clearRect(0,0,this.w,this.h),i.fillStyle=`#0c1f36`,i.fillRect(0,0,this.w,this.h);let[a]=this.toCanvas(this.route.riverEastX,1800),[o]=this.toCanvas(this.route.riverWestX,1800),[,s]=this.toCanvas(500,this.route.openSeaNorthZ+40);i.fillStyle=`#182c24`,i.fillRect(a,s,this.w-a,this.h-s),i.fillRect(0,s,o,this.h-s),i.lineWidth=3.5,i.lineCap=`round`,i.lineJoin=`round`,i.strokeStyle=`rgba(226, 232, 240, 0.82)`,i.beginPath();for(let e=0;e<=this.route.samples.length;e+=8){let t=this.route.samples[e%this.route.samples.length],[n,r]=this.toCanvas(t.position.x,t.position.z);e===0?i.moveTo(n,r):i.lineTo(n,r)}i.closePath(),i.stroke();let c=(e,t,n)=>{i.strokeStyle=n,i.lineWidth=4.6,i.beginPath();for(let n=0;n<=16;n++){let r=e+n/16*(t-e),a=this.route.sampleAtS(r).position,[o,s]=this.toCanvas(a.x,a.z);n===0?i.moveTo(o,s):i.lineTo(o,s)}i.stroke()};c(this.route.danjiangBridge.startS,this.route.danjiangBridge.endS,`#38bdf8`),c(this.route.guanduBridge.startS,this.route.guanduBridge.endS,`#ef4444`);let l=[[`淡江大橋`,(this.route.danjiangBridge.startS+this.route.danjiangBridge.endS)*.5,-22,-6],[`關渡大橋`,(this.route.guanduBridge.startS+this.route.guanduBridge.endS)*.5,-22,12],[`淡大`,this.route.spawnS.tamkang,-2,3],[`真理`,this.route.spawnS.aletheia,-2,3],[`沙崙`,this.route.spawnS.shalun,-2,3],[`觀音山`,this.route.spawnS.guanyin,-32,3],[`八里`,this.route.spawnS.bali,-24,4]];i.font=`bold 9.5px "Noto Sans TC", sans-serif`,i.textAlign=`left`;for(let[e,t,n,r]of l){let a=this.route.sampleAtS(t).position,[o,s]=this.toCanvas(a.x,a.z);i.fillStyle=`#fde68a`,i.fillText(e,V.clamp(o+n,4,this.w-38),V.clamp(s+r,12,this.h-4))}for(let e of n.intersections){let[t,n]=this.toCanvas(e.worldPos.x,e.worldPos.z);i.fillStyle=e.phase===`green`?`#22c55e`:e.phase===`yellow`?`#facc15`:`#ef4444`,i.beginPath(),i.arc(t,n,2.8,0,Math.PI*2),i.fill()}for(let e of r.values()){let[t,n]=this.toCanvas(e.pos.x,e.pos.z);i.fillStyle=`#38bdf8`,i.beginPath(),i.arc(t,n,4.3,0,Math.PI*2),i.fill(),i.strokeStyle=`#fff`,i.lineWidth=1.3,i.stroke()}let[u,d]=this.toCanvas(e.x,e.z);i.save(),i.translate(u,d),i.rotate(-t),i.fillStyle=`#ff7b3b`,i.beginPath(),i.moveTo(0,-6.5),i.lineTo(4.6,5.5),i.lineTo(0,2.8),i.lineTo(-4.6,5.5),i.closePath(),i.fill(),i.strokeStyle=`#ffffff`,i.lineWidth=1.2,i.stroke(),i.restore()}};function ay(e,t,n){let r=document.createElement(`canvas`);r.width=64,r.height=64;let i=r.getContext(`2d`),a=i.createRadialGradient(32,32,2,32,32,30);a.addColorStop(0,e),a.addColorStop(.38,t),a.addColorStop(.75,n),a.addColorStop(1,`rgba(0,0,0,0)`),i.fillStyle=a,i.fillRect(0,0,64,64);let o=new dc(r);return o.colorSpace=ut,o}var oy=class{scene;bursts=[];sparkTex;smokeTex;foamTex;constructor(e){this.scene=e,this.sparkTex=ay(`rgba(255,255,255,1)`,`rgba(255,215,120,0.95)`,`rgba(255,100,25,0.45)`),this.smokeTex=ay(`rgba(70,70,75,0.8)`,`rgba(42,42,46,0.55)`,`rgba(25,25,28,0.2)`),this.foamTex=ay(`rgba(255,255,255,0.95)`,`rgba(205,238,255,0.65)`,`rgba(140,210,245,0.18)`)}spawnImpact(e,t=1){let n=Math.min(72,Math.floor(28+t*28)),r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new K(0xfff4c2),s=new K(0xff7b1c),c=new K(0xef4444);for(let l=0;l<n;l++){r[l*3]=e.x,r[l*3+1]=e.y+.7,r[l*3+2]=e.z;let n=Math.random()*Math.PI*2,u=(4+Math.random()*14)*(.7+t*.55);i[l*3]=Math.cos(n)*u,i[l*3+1]=(4+Math.random()*12)*(.7+t*.45),i[l*3+2]=Math.sin(n)*u;let d=Math.random(),f=d<.35?o:d<.75?s:c;a[l*3]=f.r,a[l*3+1]=f.g,a[l*3+2]=f.b}let l=new vo;l.setAttribute(`position`,new eo(r,3)),l.setAttribute(`color`,new eo(a,3));let u=new cc(l,new rc({size:.48+t*.16,map:this.sparkTex,vertexColors:!0,transparent:!0,opacity:1,blending:2,depthWrite:!1}));this.scene.add(u);let d=new q(new ml(.4,.85,24),new rs({color:0xffa43b,side:2,transparent:!0,opacity:.9,blending:2,depthWrite:!1}));d.position.copy(e),d.position.y+=.65,d.rotation.x=-Math.PI/2,this.scene.add(d),this.bursts.push({points:u,velocities:i,gravity:22,life:0,maxLife:.95,ring:d,baseScale:7.5})}spawnExplosion(e){let t=new Float32Array(330),n=new Float32Array(330),r=new Float32Array(330),i=new K(0xfffbe0),a=new K(0xff6b1a),o=new K(0xdc2626);for(let s=0;s<110;s++){t[s*3]=e.x+(Math.random()-.5)*1.2,t[s*3+1]=e.y+.8+Math.random()*1.2,t[s*3+2]=e.z+(Math.random()-.5)*1.2;let c=Math.random()*Math.PI*2,l=6+Math.random()*24;n[s*3]=Math.cos(c)*l,n[s*3+1]=6+Math.random()*22,n[s*3+2]=Math.sin(c)*l;let u=Math.random(),d=u<.28?i:u<.72?a:o;r[s*3]=d.r,r[s*3+1]=d.g,r[s*3+2]=d.b}let s=new vo;s.setAttribute(`position`,new eo(t,3)),s.setAttribute(`color`,new eo(r,3));let c=new cc(s,new rc({size:1.85,map:this.sparkTex,vertexColors:!0,transparent:!0,opacity:1,blending:2,depthWrite:!1}));this.scene.add(c);let l=new q(new hl(1.5,18,16),new rs({color:0xff7b22,transparent:!0,opacity:.95,blending:2,depthWrite:!1}));l.position.copy(e),l.position.y+=1.2,this.scene.add(l);let u=new q(new ml(.8,1.8,32),new rs({color:0xff922b,side:2,transparent:!0,opacity:.95,blending:2,depthWrite:!1}));u.position.copy(e),u.position.y+=.7,u.rotation.x=-Math.PI/2,this.scene.add(u),this.bursts.push({points:c,velocities:n,gravity:16,life:0,maxLife:1.9,ring:u,fireball:l,baseScale:16.5});let d=new Float32Array(114),f=new Float32Array(114);for(let t=0;t<38;t++){d[t*3]=e.x+(Math.random()-.5)*2.4,d[t*3+1]=e.y+1.2+Math.random()*1.5,d[t*3+2]=e.z+(Math.random()-.5)*2.4;let n=Math.random()*Math.PI*2,r=2+Math.random()*6;f[t*3]=Math.cos(n)*r,f[t*3+1]=6+Math.random()*9,f[t*3+2]=Math.sin(n)*r}let p=new vo;p.setAttribute(`position`,new eo(d,3));let m=new cc(p,new rc({size:4.8,map:this.smokeTex,color:3356479,transparent:!0,opacity:.85,depthWrite:!1}));this.scene.add(m),this.bursts.push({points:m,velocities:f,gravity:-2.5,life:0,maxLife:2.8})}spawnDamagePuff(e,t){let n=new Float32Array([e.x,e.y+.9,e.z]),r=new Float32Array([(Math.random()-.5)*1.5,3.2+Math.random()*1.8,(Math.random()-.5)*1.5]),i=new vo;i.setAttribute(`position`,new eo(n,3));let a=new cc(i,new rc({size:t?1.5:1.9,map:t?this.sparkTex:this.smokeTex,color:t?0xff6a1a:4541012,transparent:!0,opacity:t?.9:.65,blending:t?2:1,depthWrite:!1}));this.scene.add(a),this.bursts.push({points:a,velocities:r,gravity:-1.2,life:0,maxLife:.75})}spawnWaterWake(e,t){let n=-Math.sin(t),r=-Math.cos(t),i=Math.cos(t),a=-Math.sin(t),o=new Float32Array(12),s=new Float32Array(12);for(let t=0;t<4;t++){let c=t%2==0?1:-1;o[t*3]=e.x+n*2.8+i*c*.9,o[t*3+1]=.25,o[t*3+2]=e.z+r*2.8+a*c*.9,s[t*3]=i*c*(2.5+Math.random()*2.5)+n*3,s[t*3+1]=1.4+Math.random()*1.6,s[t*3+2]=a*c*(2.5+Math.random()*2.5)+r*3}let c=new vo;c.setAttribute(`position`,new eo(o,3));let l=new cc(c,new rc({size:1.55,map:this.foamTex,color:0xe6f7ff,transparent:!0,opacity:.75,depthWrite:!1}));this.scene.add(l),this.bursts.push({points:l,velocities:s,gravity:7.5,life:0,maxLife:.65})}update(e){for(let t=this.bursts.length-1;t>=0;t--){let n=this.bursts[t];n.life+=e;let r=n.life/n.maxLife;if(r>=1){this.scene.remove(n.points),n.points.geometry.dispose(),n.points.material.dispose(),n.ring&&(this.scene.remove(n.ring),n.ring.geometry.dispose(),n.ring.material.dispose()),n.fireball&&(this.scene.remove(n.fireball),n.fireball.geometry.dispose(),n.fireball.material.dispose()),this.bursts.splice(t,1);continue}let i=n.points.geometry.getAttribute(`position`),a=i.array;for(let t=0;t<a.length/3;t++)n.velocities[t*3+1]-=n.gravity*e,a[t*3]+=n.velocities[t*3]*e,a[t*3+1]+=n.velocities[t*3+1]*e,a[t*3+2]+=n.velocities[t*3+2]*e;if(i.needsUpdate=!0,n.points.material.opacity=Math.max(0,1-r),n.ring){let e=1+r*(n.baseScale??8);n.ring.scale.set(e,e,1),n.ring.material.opacity=Math.max(0,(1-r*1.35)*.88)}if(n.fireball){let e=1+Math.sin(Math.min(1,r*1.8)*Math.PI*.5)*6.2;n.fireball.scale.setScalar(e),n.fireball.material.opacity=Math.max(0,1-r*1.55)}}}},sy=[`淡水拳王・阿明`,`淡江格鬥哥`,`真理街鐵拳`,`漁人碼頭阿龍`],cy=class{scene;route;effects;audio;active=!1;rig;pos=new U;vel=new U;yaw=0;hp=100;superGauge=35;action=`idle`;actionTimer=0;actionDur=0;comboStep=0;comboCount=0;comboResetTimer=0;koTimer=0;hitstopTimer=0;hitSentThisAction=!1;projectileFiredThisAction=!1;projectiles=[];ai;onSendDuelHit;onSendHadouken;onSendKo;onAnnounce;onToast;onShake;constructor(e,t,n,r){this.scene=e,this.route=t,this.effects=n,this.audio=r,this.rig=yv(e0,!1),this.rig.root.visible=!1,e.add(this.rig.root);let i=yv({...e0,topColor:`#1d4ed8`,headgear:`headband`,headgearColor:`#38bdf8`,outfit:`gi`},!0);i.root.visible=!1,e.add(i.root),this.ai={active:!1,name:sy[0],rig:i,pos:new U,vel:new U,yaw:0,hp:100,action:`idle`,actionTimer:0,actionDur:0,hitSent:!1,decisionTimer:0,koTimer:0}}applyAppearance(e){this.rig.applyAppearance(e)}setAccentColor(e){this.rig.setAccentColor(e)}enterOnFoot(e,t){let n=new U(-Math.cos(t),0,Math.sin(t));this.pos.copy(e).addScaledVector(n,-1.8),this.pos.y=this.route.estimateGroundHeight(this.pos),this.vel.set(0,0,0),this.yaw=t,this.hp=100,this.superGauge=Math.max(this.superGauge,40),this.action=`idle`,this.actionTimer=0,this.actionDur=0,this.comboCount=0,this.koTimer=0,this.active=!0,this.rig.root.visible=!0,this.rig.root.position.copy(this.pos),this.rig.root.rotation.y=this.yaw}exitToVehicle(){this.active=!1,this.rig.root.visible=!1,this.dismissAiRival()}spawnAiRival(){if(!this.active)return;let e=new U(Math.sin(this.yaw),0,Math.cos(this.yaw));this.ai.pos.copy(this.pos).addScaledVector(e,5.5),this.ai.pos.y=this.route.estimateGroundHeight(this.ai.pos),this.ai.vel.set(0,0,0),this.ai.yaw=this.yaw+Math.PI,this.ai.hp=100,this.hp=100,this.ai.action=`idle`,this.ai.actionTimer=0,this.ai.actionDur=0,this.ai.koTimer=0,this.ai.decisionTimer=.5,this.ai.name=sy[Math.floor(Math.random()*sy.length)],this.ai.active=!0,this.ai.rig.root.visible=!0,this.ai.rig.root.position.copy(this.ai.pos),this.onAnnounce?.(`🥊 ROUND 1 · FIGHT!`,1400),this.onToast?.(`🤖 街頭挑戰者「${this.ai.name}」應戰！[J]拳 [K]踢 [U]昇龍 [I]波動 [O]超必殺`,`info`)}dismissAiRival(){this.ai.active=!1,this.ai.rig.root.visible=!1}isAiActive(){return this.ai.active}triggerPunch(){if(!this.active||this.action===`ko`||this.action===`hurt`||this.actionTimer<this.actionDur*.55&&this.isAttackAction(this.action))return;this.comboStep=this.comboStep%3+1;let e=this.comboStep===1?`punch1`:this.comboStep===2?`punch2`:`punch3`;this.startAction(e,this.comboStep===3?.42:.28),this.audio.playFightWhoosh(this.comboStep===3?.85:1.15),this.vel.x+=Math.sin(this.yaw)*(this.comboStep===3?7.5:4.2),this.vel.z+=Math.cos(this.yaw)*(this.comboStep===3?7.5:4.2)}triggerKick(){this.active&&this.action!==`ko`&&this.action!==`hurt`&&(this.isAttackAction(this.action)&&this.actionTimer<this.actionDur*.7||(this.startAction(`kick`,.46),this.audio.playFightWhoosh(.75),this.vel.x+=Math.sin(this.yaw)*8.8,this.vel.z+=Math.cos(this.yaw)*8.8))}triggerShoryuken(){this.active&&this.action!==`ko`&&this.action!==`hurt`&&(this.isAttackAction(this.action)&&this.actionTimer<this.actionDur*.75||(this.startAction(`shoryuken`,.64),this.audio.playShoryuken(),this.vel.y=11.2,this.vel.x=Math.sin(this.yaw)*7.2,this.vel.z=Math.cos(this.yaw)*7.2,this.effects.spawnImpact(this.pos,.9)))}triggerHadouken(){this.active&&this.action!==`ko`&&this.action!==`hurt`&&(this.isAttackAction(this.action)&&this.actionTimer<this.actionDur*.75||(this.startAction(`hadouken`,.48),this.audio.playHadouken(!1)))}triggerSuperArt(){this.active&&this.action!==`ko`&&this.action!==`hurt`&&(this.superGauge<100?this.onToast?.(`⚡ 氣力不足（目前 ${Math.floor(this.superGauge)}%），攻擊或格擋累積至 100% 可放超必殺！`,`info`):(this.superGauge=0,this.startAction(`super`,.68),this.audio.playHadouken(!0),this.onAnnounce?.(`🔥 淡江極意・滅殺波動！！`,1200),this.onShake?.(.95),this.effects.spawnImpact(this.pos,1.8)))}isAttackAction(e){return e===`punch1`||e===`punch2`||e===`punch3`||e===`kick`||e===`shoryuken`||e===`hadouken`||e===`super`}startAction(e,t){this.action=e,this.actionTimer=0,this.actionDur=t,this.hitSentThisAction=!1,this.projectileFiredThisAction=!1}spawnHadoukenProjectile(e,t,n,r,i){let a=new G,o=i?.95:.44,s=i?0xff9f1c:3718648,c=i?0xff3b1f:9684477,l=new q(new hl(o,16,14),new rs({color:0xffffff}));a.add(l);let u=new q(new hl(o*1.48,16,14),new rs({color:s,transparent:!0,opacity:.72,blending:2,depthWrite:!1}));a.add(u);let d=new q(new gl(o*1.65,o*.16,8,20),new rs({color:c,transparent:!0,opacity:.85,blending:2,depthWrite:!1}));a.add(d),a.position.copy(n),this.scene.add(a),this.projectiles.push({id:Math.random().toString(36).slice(2,9),ownerId:e,ownerName:t,isSuper:i,mesh:a,pos:n.clone(),vel:r.clone(),life:0,radius:i?1.55:.85,dmg:i?48:22})}receiveLocalHit(e,t,n,r,i,a,o,s){if(!this.active||this.action===`ko`)return;let c=this.action===`block`,l=c?Math.max(3,Math.round(n*.25)):n;this.hp=Math.max(0,this.hp-l),this.superGauge=Math.min(100,this.superGauge+(c?12:16)),c?(this.audio.playGuardClang(),this.vel.x+=r*.25,this.vel.z+=a*.25,this.effects.spawnImpact(this.pos.clone().add(new U(0,1,0)),.7),this.onToast?.(`🛡️ 成功格擋 ${e} 的 ${t}（-${l} HP）`,`info`)):(this.hitstopTimer=o?.1:.055,this.audio.playFightHit(n>=24,o),this.effects.spawnImpact(this.pos.clone().add(new U(0,1.1,0)),o?2.2:1.15),this.onShake?.(o?1.4:.65),this.vel.set(r,i,a),this.hp<=0?(this.startAction(`ko`,3.4),this.koTimer=3.4,this.audio.playKoGong(),this.effects.spawnExplosion(this.pos),this.onAnnounce?.(`💥 K.O.!! ${e} 獲勝！`,3e3),this.onSendKo?.(e,s)):(this.startAction(`hurt`,.34),this.onToast?.(`🥊 被 ${e} 的「${t}」擊中！-${l} HP`,`warn`)))}findClosestOnlineOpponent(e){let t=null,n=1444;for(let r of e.values()){if(!r.onFoot)continue;let e=this.pos.distanceToSquared(r.fighterPos);e<n&&(n=e,t=r)}return t}getHudSnapshot(e,t){let n=this.findClosestOnlineOpponent(t);return n?{active:this.active,p1Name:e,p1Hp:this.hp,p1Super:this.superGauge,p1Combo:this.comboCount,p1Blocking:this.action===`block`,hasOpponent:!0,p2Name:n.name,p2Hp:n.fighterHp,p2IsAi:!1,p2Pos:n.fighterPos.clone()}:this.ai.active?{active:this.active,p1Name:e,p1Hp:this.hp,p1Super:this.superGauge,p1Combo:this.comboCount,p1Blocking:this.action===`block`,hasOpponent:!0,p2Name:this.ai.name,p2Hp:this.ai.hp,p2IsAi:!0,p2Pos:this.ai.pos.clone()}:{active:this.active,p1Name:e,p1Hp:this.hp,p1Super:this.superGauge,p1Combo:this.comboCount,p1Blocking:this.action===`block`,hasOpponent:!1,p2Name:`等待對手（按 V 召喚 AI 或叫車友按 F 下車）`,p2Hp:100,p2IsAi:!1,p2Pos:null}}update(e,t,n,r,i,a,o){let s=Math.min(e,.05);if(this.hitstopTimer>0){this.hitstopTimer=Math.max(0,this.hitstopTimer-s);return}if(this.updateProjectiles(s,r,i,a),!this.active)return;this.comboResetTimer>0&&(this.comboResetTimer-=s,this.comboResetTimer<=0&&(this.comboCount=0,this.comboStep=0)),this.superGauge=Math.min(100,this.superGauge+s*2.2);let c=this.findClosestOnlineOpponent(a),l=c?c.fighterPos:this.ai.active?this.ai.pos:null;if(this.action===`ko`)this.koTimer-=s,this.actionTimer+=s,this.koTimer<=0&&(this.hp=100,this.action=`idle`,this.actionTimer=0,this.actionDur=0,this.onToast?.(`🥊 滿血復活，繼續單挑！`,`ok`));else{let e=this.route.estimateGroundHeight(this.pos),t=this.pos.y<=e+.08;if(this.actionDur>0){if(this.actionTimer+=s,(this.action===`hadouken`||this.action===`super`)&&!this.projectileFiredThisAction&&this.actionTimer>=.16){this.projectileFiredThisAction=!0;let e=this.action===`super`,t=Math.sin(this.yaw),n=Math.cos(this.yaw),a=this.pos.clone().add(new U(t*.9,1.15,n*.9)),o=new U(t*(e?34:25),0,n*(e?34:25));this.spawnHadoukenProjectile(r,i,a,o,e),this.onSendHadouken?.(a,o,e)}!this.hitSentThisAction&&this.actionTimer>=this.actionDur*.28&&this.actionTimer<=this.actionDur*.68&&(this.action===`punch1`||this.action===`punch2`||this.action===`punch3`||this.action===`kick`||this.action===`shoryuken`)&&this.checkLocalMeleeHit(i,c),this.actionTimer>=this.actionDur&&(this.action=`idle`,this.actionTimer=0,this.actionDur=0)}else if(n.block&&(l!==null||Math.abs(n.forward)<.1&&Math.abs(n.right)<.1)&&t)this.action=`block`,this.vel.x*=.8,this.vel.z*=.8;else{let e=n.sprint&&!l,r=e?12.6:7.6,i=Math.sin(o),a=Math.cos(o),c=-a,u=i,d=i*n.forward+c*n.right,f=a*n.forward+u*n.right,p=Math.hypot(d,f);if(p>.08){let n=d/p,i=f/p;this.vel.x=V.lerp(this.vel.x,n*r,Math.min(1,s*14)),this.vel.z=V.lerp(this.vel.z,i*r,Math.min(1,s*14)),l||(this.yaw=Math.atan2(n,i)),t&&(this.action=e?`sprint`:`walk`)}else this.vel.x*=Math.max(0,1-12*s),this.vel.z*=Math.max(0,1-12*s),t&&(this.action=`idle`);n.jump&&t&&(this.vel.y=9.4,this.action=`jump`,this.audio.playFightWhoosh(1.3))}if(l&&this.pos.distanceToSquared(l)<676&&this.action!==`hurt`){let e=(Math.atan2(l.x-this.pos.x,l.z-this.pos.z)-this.yaw+Math.PI)%(Math.PI*2)-Math.PI;e<-Math.PI&&(e+=Math.PI*2),this.yaw+=e*Math.min(1,s*14)}}this.vel.y-=23.5*s,this.pos.addScaledVector(this.vel,s);let u=this.route.estimateGroundHeight(this.pos);this.pos.y<=u&&(this.pos.y=u,this.vel.y=0,this.action===`jump`&&(this.action=`idle`)),this.vel.x*=Math.max(0,1-3.5*s),this.vel.z*=Math.max(0,1-3.5*s),this.rig.root.position.copy(this.pos),this.rig.root.rotation.y=this.yaw;let d=this.actionDur>0?Math.min(1,this.actionTimer/this.actionDur):0;this.rig.applyPose(this.action,d,t),this.ai.active&&this.updateAiRival(s,t,i)}checkLocalMeleeHit(e,t){let n={punch1:{range:2.35,dmg:12,name:`連環輕拳`,kh:4.5,ky:1.5},punch2:{range:2.45,dmg:15,name:`重鉤拳`,kh:6.2,ky:2},punch3:{range:2.75,dmg:22,name:`終結飛膝`,kh:11.5,ky:5.5},kick:{range:2.95,dmg:24,name:`龍捲旋風踢`,kh:13,ky:4.5},shoryuken:{range:2.85,dmg:32,name:`烈焰昇龍拳`,kh:8.5,ky:12.8}}[this.action];if(!n)return;let r=Math.sin(this.yaw),i=Math.cos(this.yaw);t&&t.fighterAct!==`ko`&&this.pos.distanceTo(t.fighterPos)<=n.range?(this.hitSentThisAction=!0,this.registerLocalCombo(n.dmg),this.audio.playFightHit(n.dmg>=22,this.action===`shoryuken`),this.effects.spawnImpact(t.fighterPos.clone().add(new U(0,1.1,0)),this.action===`shoryuken`?1.6:1),this.onShake?.(this.action===`shoryuken`?.9:.45),this.hitstopTimer=this.action===`shoryuken`?.08:.045,this.onSendDuelHit?.(t.id,t.name,n.name,n.dmg,r*n.kh,n.ky,i*n.kh,this.action===`shoryuken`)):this.ai.active&&this.ai.action!==`ko`&&this.pos.distanceTo(this.ai.pos)<=n.range&&(this.hitSentThisAction=!0,this.damageAiRival(e,n.name,n.dmg,r*n.kh,n.ky,i*n.kh,this.action===`shoryuken`))}registerLocalCombo(e){this.comboCount++,this.comboResetTimer=2.6,this.superGauge=Math.min(100,this.superGauge+Math.round(e*.72))}damageAiRival(e,t,n,r,i,a,o){let s=this.ai.action===`block`,c=s?Math.max(3,Math.round(n*.25)):n;this.ai.hp=Math.max(0,this.ai.hp-c),this.registerLocalCombo(c),s?(this.audio.playGuardClang(),this.ai.vel.x+=r*.25,this.ai.vel.z+=a*.25,this.effects.spawnImpact(this.ai.pos.clone().add(new U(0,1,0)),.6)):(this.hitstopTimer=o?.08:.045,this.audio.playFightHit(n>=22,o),this.effects.spawnImpact(this.ai.pos.clone().add(new U(0,1.1,0)),o?1.7:1.05),this.onShake?.(o?.95:.45),this.ai.vel.set(r,i,a),this.ai.hp<=0?(this.ai.action=`ko`,this.ai.actionTimer=0,this.ai.actionDur=3.2,this.ai.koTimer=3.2,this.audio.playKoGong(),this.effects.spawnExplosion(this.ai.pos),this.onAnnounce?.(`🏆 K.O.!! ${e} 擊倒 ${this.ai.name}！`,3e3),this.onToast?.(`🥊 漂亮！使用「${t}」完成 K.O.！3 秒後開始下一回合`,`ok`)):(this.ai.action=`hurt`,this.ai.actionTimer=0,this.ai.actionDur=.34))}updateAiRival(e,t,n){let r=this.ai,i=r.pos.distanceTo(this.pos),a=Math.atan2(this.pos.x-r.pos.x,this.pos.z-r.pos.z);if(r.action===`ko`)r.koTimer-=e,r.actionTimer+=e,r.koTimer<=0&&(r.hp=100,this.hp=100,r.action=`idle`,r.actionTimer=0,r.actionDur=0,this.onAnnounce?.(`🥊 NEXT ROUND · FIGHT!`,1200));else if(r.actionDur>0){if(r.actionTimer+=e,r.action===`hadouken`&&!r.hitSent&&r.actionTimer>=.18){r.hitSent=!0;let e=Math.sin(r.yaw),t=Math.cos(r.yaw);this.spawnHadoukenProjectile(`ai-rival`,r.name,r.pos.clone().add(new U(e*.9,1.15,t*.9)),new U(e*22,0,t*22),!1),this.audio.playHadouken(!1)}if(!r.hitSent&&r.actionTimer>=r.actionDur*.32&&r.actionTimer<=r.actionDur*.65&&(r.action===`punch1`||r.action===`kick`||r.action===`shoryuken`)&&i<2.65){r.hitSent=!0;let e=Math.sin(r.yaw),t=Math.cos(r.yaw),i=r.action===`shoryuken`?24:r.action===`kick`?18:11,a=r.action===`shoryuken`?`AI 昇龍拳`:r.action===`kick`?`AI 旋風踢`:`AI 連拳`;this.receiveLocalHit(r.name,a,i,e*(r.action===`kick`?10:6),r.action===`shoryuken`?11:3,t*(r.action===`kick`?10:6),r.action===`shoryuken`,n)}r.actionTimer>=r.actionDur&&(r.action=`idle`,r.actionTimer=0,r.actionDur=0)}else if(r.yaw=a,r.decisionTimer-=e,i>3.2)r.vel.x=Math.sin(r.yaw)*4.8,r.vel.z=Math.cos(r.yaw)*4.8,r.action=`walk`,r.decisionTimer<=0&&i>5&&i<16&&(r.decisionTimer=1.6+Math.random()*1.4,Math.random()<.55&&(r.action=`hadouken`,r.actionTimer=0,r.actionDur=.52,r.hitSent=!1));else if(r.decisionTimer<=0){r.decisionTimer=.65+Math.random()*.7;let e=Math.random();e<.28?(r.action=`block`,r.actionTimer=0,r.actionDur=.55):e<.58?(r.action=`punch1`,r.actionTimer=0,r.actionDur=.34,r.hitSent=!1):e<.82?(r.action=`kick`,r.actionTimer=0,r.actionDur=.48,r.hitSent=!1):(r.action=`shoryuken`,r.actionTimer=0,r.actionDur=.65,r.hitSent=!1,r.vel.y=10.2,this.audio.playShoryuken())}else r.action=`idle`,r.vel.x*=.85,r.vel.z*=.85;r.vel.y-=23.5*e,r.pos.addScaledVector(r.vel,e);let o=this.route.estimateGroundHeight(r.pos);r.pos.y<=o&&(r.pos.y=o,r.vel.y=0),r.vel.x*=Math.max(0,1-4*e),r.vel.z*=Math.max(0,1-4*e),r.rig.root.position.copy(r.pos),r.rig.root.rotation.y=r.yaw;let s=r.actionDur>0?Math.min(1,r.actionTimer/r.actionDur):0;r.rig.applyPose(r.action,s,t)}updateProjectiles(e,t,n,r){for(let i=this.projectiles.length-1;i>=0;i--){let a=this.projectiles[i];a.life+=e,a.pos.addScaledVector(a.vel,e),a.mesh.position.copy(a.pos),a.mesh.rotation.z+=e*11,a.mesh.rotation.x+=e*7;let o=a.life>2.2;if(!o&&a.ownerId!==t&&this.active&&this.action!==`ko`){let e=this.pos.clone().add(new U(0,1,0));if(a.pos.distanceTo(e)<a.radius+.65){let e=a.vel.clone().normalize();this.receiveLocalHit(a.ownerName,a.isSuper?`超必殺・滅殺波動`:`波動拳`,a.dmg,e.x*(a.isSuper?18:10),a.isSuper?9.5:3.5,e.z*(a.isSuper?18:10),a.isSuper,n),o=!0}}if(!o&&a.ownerId===t&&this.ai.active&&this.ai.action!==`ko`){let e=this.ai.pos.clone().add(new U(0,1,0));if(a.pos.distanceTo(e)<a.radius+.65){let e=a.vel.clone().normalize();this.damageAiRival(n,a.isSuper?`淡江滅殺波動`:`波動拳`,a.dmg,e.x*(a.isSuper?18:10),a.isSuper?9.5:3.5,e.z*(a.isSuper?18:10),a.isSuper),o=!0}}if(!o&&a.ownerId===t)for(let e of r.values()){if(!e.onFoot||e.fighterAct===`ko`)continue;let t=e.fighterPos.clone().add(new U(0,1,0));if(a.pos.distanceTo(t)<a.radius+.72){let n=a.vel.clone().normalize();this.registerLocalCombo(a.dmg),this.audio.playFightHit(!0,a.isSuper),this.effects.spawnImpact(t,a.isSuper?2.2:1.2),this.onShake?.(a.isSuper?1.2:.55),this.onSendDuelHit?.(e.id,e.name,a.isSuper?`淡江滅殺波動`:`波動拳`,a.dmg,n.x*(a.isSuper?18:10),a.isSuper?9.5:3.5,n.z*(a.isSuper?18:10),a.isSuper),o=!0;break}}o&&(this.scene.remove(a.mesh),this.projectiles.splice(i,1))}}},ly=document.getElementById(`canvas-container`),uy=new h1({antialias:!0,powerPreference:`high-performance`});uy.setPixelRatio(Math.min(window.devicePixelRatio,2)),uy.setSize(window.innerWidth,window.innerHeight),uy.shadowMap.enabled=!0,uy.shadowMap.type=2,uy.toneMapping=4,uy.toneMappingExposure=1.12,ly.appendChild(uy.domElement);var dy=new bi,fy=new ld(58,window.innerWidth/window.innerHeight,.15,4200),py=function(e){let t=new hd(0xffd2a8,.48);e.add(t);let n=new wu(0xffb478,2899022,.72);e.add(n);let r=new md(0xff9b52,2.35);r.position.set(220,68,220),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=10,r.shadow.camera.far=480,r.shadow.camera.left=-120,r.shadow.camera.right=120,r.shadow.camera.top=120,r.shadow.camera.bottom=-120,r.shadow.bias=-6e-4,e.add(r),e.add(r.target);let i={uTopColor:{value:new K(1979750)},uMidColor:{value:new K(0xc2676b)},uHorizonColor:{value:new K(0xffbe7a)},uSunDir:{value:new U(.84,.11,.52).normalize()},uSunColor:{value:new K(0xffe5a8)},uCloudColor:{value:new K(0xffd2a1)},uNightFactor:{value:0},uTime:{value:0}},a=new El({side:1,depthWrite:!1,uniforms:i,vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uCloudColor;
      uniform float uNightFactor;
      uniform float uTime;
      varying vec3 vWorldDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.22, h));
        col = mix(col, uTopColor, smoothstep(0.16, 0.68, h));

        // Dreamy drifting Tamsui coastal clouds lit by sunset/daylight!
        if (h > 0.025) {
          vec2 cuv = dir.xz / (h + 0.18) * 1.45 + vec2(uTime * 0.008, uTime * 0.004);
          float n = noise(cuv) * 0.55 + noise(cuv * 2.2 + 3.1) * 0.30 + noise(cuv * 4.5 + 1.7) * 0.15;
          float cloudMask = smoothstep(0.54, 0.78, n) * smoothstep(0.025, 0.16, h) * (1.0 - smoothstep(0.55, 0.92, h));
          col = mix(col, uCloudColor, cloudMask * (0.62 - uNightFactor * 0.45));
        }

        // Sun glow & crisp sunset disc over Taiwan Strait
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sunDot, 9.0) * 0.34;
        col += uSunColor * pow(sunDot, 220.0) * 1.4;
        col += vec3(1.0, 0.97, 0.88) * smoothstep(0.9986, 0.9993, sunDot) * (1.0 - uNightFactor * 0.75);

        // Subtle stars at night
        if (uNightFactor > 0.2 && h > 0.08) {
          vec2 sg = floor(dir.xz / max(0.05, h) * 180.0);
          float rnd = fract(sin(dot(sg, vec2(12.9898, 78.233))) * 43758.5453);
          float star = smoothstep(0.994, 0.999, rnd) * uNightFactor * smoothstep(0.08, 0.35, h);
          col += vec3(0.85, 0.92, 1.0) * star * 0.9;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `}),o=new q(new hl(2800,32,24),a);e.add(o);let s={uTime:{value:0},uSunDir:{value:i.uSunDir.value.clone()},uSunColor:{value:new K(0xffb566)},uDeepColor:{value:new K(1192524)},uShallowColor:{value:new K(2643568)},uSkyHorizon:{value:new K(0xffaa56)}},c=new El({uniforms:s,vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSkyHorizon;
      varying vec3 vWorldPos;

      void main() {
        vec2 p = vWorldPos.xz;
        // Layered gentle Tamsui estuary ripples
        float w1 = sin(p.x * 0.18 + uTime * 1.35 + sin(p.y * 0.08)) * 0.5;
        float w2 = cos(p.y * 0.24 - uTime * 1.1 + p.x * 0.09) * 0.5;
        float w3 = sin((p.x - p.y) * 0.42 + uTime * 2.1) * 0.25;
        vec3 normal = normalize(vec3((w1 + w3) * 0.06, 1.0, (w2 - w3) * 0.06));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.2);

        vec3 waterCol = mix(uDeepColor, uShallowColor, 0.35 + 0.15 * w1);
        waterCol = mix(waterCol, uSkyHorizon, clamp(fresnel * 0.72, 0.0, 0.8));

        // Iconic golden sunset glitter path across the Tamsui River!
        vec3 halfDir = normalize(normalize(uSunDir) + viewDir);
        float spec = pow(max(dot(normal, halfDir), 0.0), 92.0);
        float broadSpec = pow(max(dot(normal, halfDir), 0.0), 16.0);
        waterCol += uSunColor * (spec * 1.65 + broadSpec * 0.25);

        // Distance atmospheric fog blend
        float dist = length(cameraPosition - vWorldPos);
        float fogF = smoothstep(550.0, 2100.0, dist);
        waterCol = mix(waterCol, uSkyHorizon, fogF * 0.85);

        gl_FragColor = vec4(waterCol, 1.0);
      }
    `}),l=new q(new pl(11e3,11e3,1,1),c);l.rotation.x=-Math.PI/2,l.position.set(550,0,1800),e.add(l);let u=[],d=[],f=[],p=`sunset`,m=new U(240,62,160),h=a=>{p=a,a===`sunset`?(e.fog=new yi(0xd99e7e,46e-5),i.uTopColor.value.set(2046056),i.uMidColor.value.set(0xc96f6b),i.uHorizonColor.value.set(0xffc382),i.uSunDir.value.set(.84,.11,.52).normalize(),i.uSunColor.value.set(0xffe6a6),i.uCloudColor.value.set(0xffd6ad),i.uNightFactor.value=0,s.uSunDir.value.copy(i.uSunDir.value),s.uSunColor.value.set(0xffbe70),s.uDeepColor.value.set(1456212),s.uShallowColor.value.set(3234933),s.uSkyHorizon.value.set(0xf5b17a),r.color.set(0xffa968),r.intensity=2.55,n.color.set(0xffc699),n.groundColor.set(3819609),n.intensity=.88,t.color.set(0xffdbb8),t.intensity=.52,m.set(250,56,155),u.forEach(e=>e.emissiveIntensity=1.6),d.forEach(e=>e.emissiveIntensity=.55)):a===`day`?(e.fog=new yi(0x9ec9e6,42e-5),i.uTopColor.value.set(1795e3),i.uMidColor.value.set(6926048),i.uHorizonColor.value.set(0xcce7f7),i.uSunDir.value.set(.45,.78,.42).normalize(),i.uSunColor.value.set(0xfffbe8),i.uCloudColor.value.set(0xffffff),i.uNightFactor.value=0,s.uSunDir.value.copy(i.uSunDir.value),s.uSunColor.value.set(0xffffff),s.uDeepColor.value.set(1132912),s.uShallowColor.value.set(2587038),s.uSkyHorizon.value.set(0xbbe0f4),r.color.set(0xfff5e4),r.intensity=2.6,n.color.set(0xb9dff7),n.groundColor.set(4873032),n.intensity=.92,t.color.set(0xeef6ff),t.intensity=.52,m.set(140,240,120),u.forEach(e=>e.emissiveIntensity=.15),d.forEach(e=>e.emissiveIntensity=.12)):(e.fog=new yi(725798,88e-5),i.uTopColor.value.set(330004),i.uMidColor.value.set(858934),i.uHorizonColor.value.set(1780554),i.uSunDir.value.set(.75,.34,.56).normalize(),i.uSunColor.value.set(0xcbe0ff),i.uCloudColor.value.set(2702172),i.uNightFactor.value=1,s.uSunDir.value.copy(i.uSunDir.value),s.uSunColor.value.set(0x9dc2ff),s.uDeepColor.value.set(397342),s.uShallowColor.value.set(860472),s.uSkyHorizon.value.set(1451072),r.color.set(8168422),r.intensity=.65,n.color.set(3164797),n.groundColor.set(1448742),n.intensity=.42,t.color.set(4677258),t.intensity=.35,m.set(200,110,140),u.forEach(e=>e.emissiveIntensity=3.2),d.forEach(e=>e.emissiveIntensity=1.25))};return h(`sunset`),{sunLight:r,hemiLight:n,ambientLight:t,waterMaterial:c,skyMaterial:a,setTimeOfDay:h,registerLampMaterial:e=>u.push(e),registerSignMaterial:e=>d.push(e),registerBridgeLightMaterial:e=>f.push(e),update:(e,t)=>{if(s.uTime.value=e,i.uTime.value=e,o.position.copy(t),r.target.position.set(t.x,Math.max(0,t.y-4),t.z),r.position.copy(r.target.position).add(m),f.length>0){if(p===`night`){let t=e*.06%1,n=new K().setHSL(t,.85,.62);for(let e of f)e.emissive.copy(n),e.emissiveIntensity=2.4}else if(p===`sunset`)for(let e of f)e.emissive.set(0xffb86b),e.emissiveIntensity=.85;else for(let e of f)e.emissive.set(0xffffff),e.emissiveIntensity=.1}}}}(dy),my=new rv;my.buildRoadAndTerrainMeshes(dy);var hy=function(e,t,n){let r=[],i=null,a=null,o=null,s=new X({color:0xfff5db,emissive:0xffc875,emissiveIntensity:1.6,roughness:.2});n.registerLampMaterial(s);let c=new X({color:0xf8fafc,emissive:0xffb86b,emissiveIntensity:.85,roughness:.22,metalness:.4});n.registerBridgeLightMaterial(c);let l=(n,r,i,a=0,o=0)=>{let s=t.sampleAtS(r),c=s.position.clone().addScaledVector(s.right,i);c.y+=a,n.position.copy(c),n.rotation.y=Math.atan2(s.tangent.x,s.tangent.z)+o,e.add(n)},u=sv.map(e=>{let t=iv(e.title,e.bg,e.fg,e.acc),r=new X({map:t,emissiveMap:t,emissive:new K(0xffffff),emissiveIntensity:.55,roughness:.4});return n.registerSignMaterial(r),r}),d=[`#d6c5b3`,`#c7beb4`,`#b85c48`,`#d9d3c7`,`#a6b3bf`,`#cfc2a9`].map(e=>{let t=ov(e,!0),r=new X({map:t,emissiveMap:t,emissive:new K(0xffe1b5),emissiveIntensity:.12,roughness:.82});return n.registerSignMaterial(r),r}),f=new X({color:3883597,roughness:.55,metalness:.6}),p=new X({color:0x9c3d2d,roughness:.84}),m=new X({color:0xe6dfd3,roughness:.78}),h=new X({color:3094338,roughness:.75}),g=new X({color:1928014,roughness:.52,metalness:.15}),_=new X({color:0x9e3622,roughness:.72}),v=new X({color:0xf1f5f9,roughness:.42}),y=new X({color:8148020,roughness:.88}),b=new X({color:0xcf241f,roughness:.32,metalness:.45}),x=new X({color:0xdbe3ec,roughness:.32,metalness:.65});{let{startS:n,endS:r}=t.danjiangBridge,i=r-n,a=new G;for(let e=.04;e<=.96;e+=.13){if(Math.abs(e-.44)<.14)continue;let r=n+e*i,o=t.sampleAtS(r),s=o.elevation+3.5;for(let e of[-5.8,5.8]){let t=o.position.clone().addScaledVector(o.right,e),n=new q(new Y(1.4,2,s,12),v);n.position.set(t.x,o.elevation-s*.5-.5,t.z),a.add(n)}}let o=(e,r,o,s)=>{let c=[];for(let a=0;a<=48;a++){let o=n+a/48*i,s=t.sampleAtS(o),l=s.position.clone().addScaledVector(s.right,e);l.y+=r,c.push(l)}let l=new q(new _l(new nl(c),64,o,6,!1),s);a.add(l)};o(S0-.25,1.15,.22,v),o(-(S0-.25),1.15,.22,v),o(S0-.25,1.52,.12,c),o(-(S0-.25),1.52,.12,c);let s=n+i*.44,l=t.sampleAtS(s),u=l.elevation,d=l.position.clone().add(new U(0,148,0)),f=l.position.clone().add(new U(0,56,0));for(let e of[-1,1]){let t=new q(new _l(new nl([l.position.clone().addScaledVector(l.right,e*14.5).setY(-4),l.position.clone().addScaledVector(l.right,e*12.2).setY(u+4),l.position.clone().addScaledVector(l.right,e*10.6).setY(u+28),l.position.clone().addScaledVector(l.right,e*3.8).setY(u+52),f.clone().addScaledVector(l.right,e*.8)]),28,2.3,12,!1),v);t.castShadow=!0,a.add(t)}let p=d.y-f.y,m=new q(new Y(1.2,3.8,p,14),v);m.position.set(l.position.x,f.y+p*.5,l.position.z),m.castShadow=!0,a.add(m);let h=new q(new hl(2.2,12,12),c);h.position.copy(d),a.add(h);let g=[];for(let e=1;e<=12;e++)g.push(.44-e*.032);for(let e=1;e<=10;e++)g.push(.44+e*.044);g.forEach((e,r)=>{if(e<.04||e>.96)return;let o=Math.abs(e-.44)/.48,s=new U().lerpVectors(f,d,.16+o*.82),l=t.sampleAtS(n+e*i);for(let e of[-1,1]){let t=l.position.clone().addScaledVector(l.right,e*(S0-.3));t.y+=1.2;let n=new U().subVectors(t,s),i=new q(new Y(.14,.14,n.length(),6),r%2==0?c:x);i.position.copy(s).addScaledVector(n,.5),i.quaternion.setFromUnitVectors(new U(0,1,0),n.clone().normalize()),a.add(i)}}),e.add(a)}{let{startS:n,endS:r}=t.guanduBridge,i=r-n,a=new G,o=(e,r,o)=>{let s=[];for(let a=0;a<=48;a++){let o=n+a/48*i,c=t.sampleAtS(o),l=c.position.clone().addScaledVector(c.right,e);l.y+=r,s.push(l)}a.add(new q(new _l(new nl(s),60,o,6,!1),b))};o(S0-.25,1.1,.26),o(-(S0-.25),1.1,.26),o(S0-.1,-.7,.65),o(-(S0-.1),-.7,.65);let s=[{f0:.05,f1:.33,peakH:27},{f0:.33,f1:.67,peakH:43},{f0:.67,f1:.95,peakH:27}];for(let e of[.05,.33,.67,.95]){let r=t.sampleAtS(n+e*i),o=r.elevation+3.5;for(let e of[-7.2,7.2]){let t=r.position.clone().addScaledVector(r.right,e),n=new q(new Y(1.7,2.3,o,12),v);n.position.set(t.x,r.elevation-o*.5-.6,t.z),a.add(n)}}for(let e of s){let r=S0-.45,o=[],s=[];for(let c=0;c<=22;c++){let l=c/22,u=V.lerp(e.f0,e.f1,l),d=t.sampleAtS(n+u*i),f=Math.sin(l*Math.PI)*e.peakH,p=d.position.clone().addScaledVector(d.right,r);p.y+=f,s.push(p);let m=d.position.clone().addScaledVector(d.right,-r);if(m.y+=f,o.push(m),c>=2&&c<=20&&c%2==0&&f>3.5){for(let e of[m,p]){let t=new q(new Y(.14,.14,f,6),b);t.position.set(e.x,e.y-f*.5,e.z),a.add(t)}if(f>10.5){let e=new U().subVectors(p,m),t=new q(new Y(.36,.36,e.length(),8),b);t.position.copy(m).addScaledVector(e,.5),t.quaternion.setFromUnitVectors(new U(0,1,0),e.clone().normalize()),a.add(t)}}}let c=new q(new _l(new nl(o),30,.92,10,!1),b),l=new q(new _l(new nl(s),30,.92,10,!1),b);c.castShadow=!0,l.castShadow=!0,a.add(c,l)}e.add(a)}{let e=new G;for(let t=0;t<2;t++){let n=t*28-14,r=new q(new J(11,5.2,22),m);r.position.set(16,2.6,n),r.castShadow=!0,e.add(r);for(let t=-8;t<=8;t+=4){let r=new q(new Y(.32,.35,5,10),new X({color:0xa62626,roughness:.5}));r.position.set(9.8,2.5,n+t),e.add(r)}let i=new q(new _c(13.5,2.6,4),g);i.position.set(15.5,6.4,n),i.rotation.y=Math.PI/4,i.scale.set(.85,1,1.55),i.castShadow=!0,e.add(i);let a=new q(new _c(9.5,2.4,4),g);a.position.set(15.5,8.6,n),a.rotation.y=Math.PI/4,a.scale.set(.8,1,1.45),e.add(a);let o=new q(new hl(.45,10,10),new X({color:0xdc2626,emissive:0xff6b35,emissiveIntensity:1.5}));o.position.set(9.4,4.4,n),e.add(o)}let n=new G;n.position.set(11,.2,-34);let r=new q(new Y(5.5,6.2,.8,20),m);r.position.y=.4,n.add(r);for(let e=0;e<4;e++){let t=e/4*Math.PI*2,r=new q(new Y(1.1,1.35,6.5,16,1,!0,0,Math.PI*1.45),v);r.position.set(Math.cos(t)*1.5,3.8,Math.sin(t)*1.5),r.rotation.y=t,r.castShadow=!0,n.add(r)}e.add(n);let i=av(`淡江大學`,`TAMKANG UNIVERSITY · ELEV 64M`,`宮燈大道 / 書卷廣場 · 下山往中正路 ➔`,`#7f1d1d`),a=new q(new J(.6,2.8,10.2),new X({map:i,roughness:.45}));a.position.set(8.6,2.2,34),e.add(a),l(e,t.spawnS.tamkang,S0,0,Math.PI)}{let e=new G,r=new G;r.position.set(16.5,0,32);let i=new q(new J(11,6.2,22),p);i.position.set(0,3.1,0),i.castShadow=!0,r.add(i);let a=new q(new _c(10.8,3.2,4),_);a.position.set(0,7.8,0),a.rotation.y=Math.PI/4,a.scale.set(.84,1,1.56),a.castShadow=!0,r.add(a);let o=new X({color:0xfef08a,emissive:0xffc66e,emissiveIntensity:.85});n.registerSignMaterial(o);for(let e=-8;e<=8;e+=4){let t=new q(new J(.45,3,1.8),m);t.position.set(-5.45,2.8,e),r.add(t);let n=new q(new J(.52,2.5,1.35),o);n.position.set(-5.48,2.8,e),r.add(n)}for(let[e,t]of[[-4.8,-9.8],[-4.8,9.8],[4.8,-9.8],[4.8,9.8]]){let n=new q(new _c(.75,2.6,6),m);n.position.set(e,7.6,t),r.add(n)}e.add(r);let c=new G;c.position.set(20,0,-24);let u=new q(new J(15,13.5,22),p);u.position.set(0,6.75,0),u.castShadow=!0,c.add(u);let d=new q(new _c(12.2,12.5,4),h);d.position.set(0,19.2,0),d.rotation.y=Math.PI/4,d.scale.set(.95,1,1.35),d.castShadow=!0,c.add(d);for(let e of[-8.8,8.8]){let t=new q(new J(4,20,4),p);t.position.set(-7.2,10,e),t.castShadow=!0,c.add(t);let n=new q(new _c(2.5,11.5,4),p);n.position.set(-7.2,25.6,e),n.rotation.y=Math.PI/4,c.add(n);let r=new q(new J(.28,2.8,.28),s);r.position.set(-7.2,32.5,e),c.add(r);let i=new q(new J(.28,.28,1.6),s);i.position.set(-7.2,33.1,e),c.add(i)}for(let e of[-4,0,4]){let t=new q(new J(.6,9.5,2),o);t.position.set(-7.7,8.2,e),c.add(t)}let f=new q(new Y(2.4,2.4,.5,20),o);f.rotation.z=Math.PI/2,f.position.set(-7.7,15.8,0),c.add(f);let g=new q(new J(4.2,1.6,13),m);g.position.set(-9.1,.8,0),c.add(g),e.add(c);let v=new q(new Y(4.2,4.6,17,8),p);v.position.set(17,8.5,-58),v.castShadow=!0,e.add(v);let y=new q(new _c(5,4.2,8),_);y.position.set(17,19,-58),e.add(y);let b=av(`真理大學・牛津學堂`,`ALETHEIA UNIVERSITY · GREAT CHAPEL`,`真理街古蹟山坡（阿給老街 / 紅毛城）`,`#7c2d12`),x=new q(new J(.6,2.8,10.6),new X({map:b,roughness:.45}));x.position.set(6.4,2.2,50),e.add(x),l(e,t.wrapS(t.spawnS.aletheia+65),S0,0,Math.PI);let S=new G,C=new X({color:0xb53224,roughness:.82}),w=new q(new J(24,10,46),m);w.position.set(20,4,0),S.add(w);let T=new q(new J(14,11,14),C);T.position.set(18,14.5,0),T.castShadow=!0,S.add(T);for(let e=-5;e<=5;e+=2.5)for(let t of[-6.5,6.5]){let n=new q(new J(1.1,1.5,1.4),C);n.position.set(18+t,20.6,e),S.add(n)}l(S,t.wrapS(t.spawnS.aletheia-250),S0+1,0,Math.PI)}let S=(e,t,n,r,i,a=!1)=>{let o=new G,s=i&&r%2==0?p:d[r%d.length],c=t-3.6,l=new q(new J(n,c,e),s);l.position.set(n/2,3.6+c/2,0),l.castShadow=!0,l.receiveShadow=!0,o.add(l);let f=new q(new J(n-2.6,3.6,e-.3),new X({color:3880242,emissive:0xffd296,emissiveIntensity:.22,roughness:.7}));f.position.set(n/2+1.3,1.8,0),o.add(f);for(let t of[-e/2+.45,e/2-.45]){let e=new q(new J(.65,3.6,.65),i?p:m);e.position.set(.45,1.8,t),o.add(e)}let h=new q(new J(1.4,.16,e-.2),new X({color:r%2==0?3103306:3886435,roughness:.65}));h.position.set(-.55,3.65,0),h.rotation.z=.28,o.add(h);let g=new q(new J(n+.3,.45,e+.3),m);if(g.position.set(n/2,t+.22,0),o.add(g),i){let n=new q(new Y(e*.32,e*.32,.5,14,1,!1,0,Math.PI),p);n.rotation.z=Math.PI/2,n.position.set(.25,t,0),o.add(n)}else if(r%2==0){let e=new q(new Y(.95,.95,2.2,12),new X({color:0xd8dee6,roughness:.25,metalness:.85}));e.position.set(3.5,t+1.1,0),o.add(e)}let _=[8,9,10,4,5,3],v=a?_[r%_.length]:r%u.length,y=u[v],b=new q(new J(1.4,4.2,.26),y);return b.position.set(-.95,4.8+r%3*.9,(r%2==0?1:-1)*(e*.28)),o.add(b),o},C=t.spawnS.tamkang,w=t.spawnS.oldstreet,T=t.spawnS.aletheia,E=t.spawnS.bali,D=[[120,C-90,!1,!1],[C+90,w-70,!1,!1],[w-50,w+240,!0,!1],[T-135,T-15,!0,!1],[T+145,T+310,!1,!1],[E-180,E+220,!0,!0]],O=0;for(let[e,n,r,i]of D)for(let a=e;a<n;a+=19)t.isBridgeAtS(a,30)||t.intersectionS.some(e=>Math.abs(t.signedDeltaS(a,e))<22)||(l(S(13.5+O%3*1.4,r?8.5+O%3*2.2:11+O%4*3.2,11,O,r,i),a,S0+1,.1,Math.PI),O++);{let e=new G,t=new q(new J(16,8.5,40),p);t.position.set(16,4.25,0),t.castShadow=!0,e.add(t);for(let t=-14;t<=14;t+=7){let n=new q(new J(.6,4.4,3.2),new X({color:0xfee4b3,emissive:0xffc66e,emissiveIntensity:.7}));n.position.set(7.9,3.2,t),e.add(n)}let n=new q(new J(12,.8,43),h);n.position.set(12,10.6,0),n.rotation.z=.42,e.add(n);let r=n.clone();r.position.x=20,r.rotation.z=-.42,e.add(r);let a=new q(new J(9.5,1.4,210),m);a.position.set(22,9.2,-100),e.add(a);for(let t=-195;t<=-25;t+=24){let n=new q(new Y(1.1,1.3,9.2,10),m);n.position.set(22,4.6,t),e.add(n)}let o=new G,s=new X({color:0xe2e8f0,roughness:.25,metalness:.6}),c=new X({color:0xdc2626,roughness:.3});for(let e=0;e<3;e++){let t=new G,n=new q(new J(3.1,3.2,17.5),s);n.position.y=1.8,t.add(n);let r=new q(new J(3.18,.42,17.6),c);r.position.y=1.25,t.add(r),t.position.z=e*18.2,o.add(t)}o.position.set(22,9.9,-105),e.add(o),i=o,l(e,25,-(S0+2),0,0)}{let e=new G,t=new q(new J(14,9.5,18),p);t.position.set(11,4.75,0),e.add(t);let n=new q(new J(4.4,17.5,4.4),p);n.position.set(5.2,8.75,-6.5),e.add(n);let r=new q(new _c(2.6,8.5,4),h);r.position.set(5.2,21.7,-6.5),r.rotation.y=Math.PI/4,e.add(r),l(e,w+145,S0+1.5,0,Math.PI)}{let e=t.wrapS(t.spawnS.wharf-440),n=new G,r=new q(new J(7.2,1.1,180),v);r.position.set(15,8.6,0),n.add(r);for(let e=-78;e<=78;e+=26){let t=new q(new Y(.85,1,8.6,10),v);t.position.set(15,4.3,e),n.add(t)}let i=new q(new J(10.5,.5,34),new X({color:3718648,roughness:.25,metalness:.4}));i.position.set(15,13.8,0),n.add(i);let o=new G,s=new X({color:3718648,roughness:.22,metalness:.35});for(let e=0;e<3;e++){let t=new q(new J(2.65,2.9,11.5),e===1?v:s);t.position.set(0,1.6,e*12.1-12.1),o.add(t)}o.position.set(15,9.2,0),n.add(o),a=o,l(n,e,S0+4,0,Math.PI)}{let r=t.spawnS.wharf,i=new G,a=new X({color:937338,emissive:3718648,emissiveIntensity:.35,roughness:.15,metalness:.7});n.registerSignMaterial(a);let s=new q(new J(24,9,66),v);s.position.set(22,4.5,0),s.castShadow=!0,i.add(s);let u=new q(new J(20,8,54),v);u.position.set(23,13,2),i.add(u);let d=new q(new J(14,6.5,38),v);d.position.set(24,20.2,4),i.add(d);for(let e of[5.5,13,20]){let t=new q(new J(24.4-(e-5)*.65,2.8,50-(e-5)*.8),a);t.position.set(22+(e-5)*.12,e,2),i.add(t)}let f=new q(new Y(2.6,3.2,68,20),v);f.position.set(20,34,-44),i.add(f);let p=new q(new Y(4.2,2.8,5,20),c);p.position.set(20,69,-44),i.add(p),(o=new q(new Y(6.8,6.8,4.4,24),new X({color:3718648,emissive:0xffc366,emissiveIntensity:1.2,roughness:.2,metalness:.6}))).position.set(20,38,-44),i.add(o),l(i,r+25,S0+5,0,Math.PI);let m=new G,h=[];for(let e=0;e<=24;e++){let t=e/24;h.push(new U(0,3.5+Math.sin(t*Math.PI)*11.5,(t-.5)*135))}let g=new nl(h),_=new q(new _l(g,36,2.4,8,!1),v);_.scale.set(1.6,.35,1),m.add(_);for(let e of[-3.4,3.4]){let t=new q(new _l(g,30,.25,6,!1),c);t.position.set(e,1.1,0),m.add(t)}let b=new U(0,50,-24),x=new U(0,0,-46),S=new U().subVectors(b,x),C=new q(new Y(.9,2.3,S.length(),14),v);C.position.copy(x).addScaledVector(S,.5),C.quaternion.setFromUnitVectors(new U(0,1,0),S.clone().normalize()),m.add(C);for(let e=0;e<16;e++){let t=g.getPointAt(.12+e/15*.78),n=new U().lerpVectors(x,b,.36+e/15*.62),r=new U().subVectors(t,n),i=new q(new Y(.11,.11,r.length(),6),c);i.position.copy(n).addScaledVector(r,.5),i.quaternion.setFromUnitVectors(new U(0,1,0),r.clone().normalize()),m.add(i)}let w=t.sampleAtS(r+10),T=w.position.clone().addScaledVector(w.right,-52);T.y=0,m.position.copy(T),m.rotation.y=Math.atan2(w.tangent.x,w.tangent.z)+.12,e.add(m),l(new q(new J(12,.5,220),y),r,-(S0+14),-.1,0)}{let e=new G,n=new X({color:8094605,roughness:.72}),r=new q(new J(14,18,22),n);r.position.set(18,8.5,0),r.rotation.z=-.26,r.castShadow=!0,e.add(r);let i=new q(new J(18,9,36),n);i.position.set(22,4.5,24),e.add(i),l(e,t.wrapS(E-220),S0+5,0,Math.PI),l(new q(new J(10,.5,190),y),E,-(S0+12),-.1,0)}{let e=new G,n=new X({color:0xd9b87a,roughness:.94}),r=new q(new J(42,1.2,240),n);r.position.set(28,-.4,0),e.add(r);let i=[0xef4444,959977,0xf59e0b,1096065];for(let t=0;t<8;t++){let n=-95+t*28,r=new q(new Y(.08,.08,3.2,6),v);r.position.set(20+t%2*8,1.6,n),e.add(r);let a=new q(new _c(2.6,1.1,8),new X({color:i[t%i.length],roughness:.6}));a.position.set(20+t%2*8,3.2,n),e.add(a)}l(e,t.spawnS.shalun,-(S0+1),0,0);let a=new G;for(let e=0;e<4;e++){let t=28+e%3*11,n=new q(new J(16,t,20),d[(e+2)%d.length]);n.position.set(24+e%2*8,t*.5,-75+e*48),n.castShadow=!0,a.add(n)}l(a,t.spawnS.shalun,S0+4,0,Math.PI)}{let e=new G,n=new q(new Y(16,18,3.2,16),m);n.position.set(14,.6,0),e.add(n);for(let t=0;t<6;t++){let n=t/6*Math.PI*2,r=new q(new Y(.28,.32,6.4,8),new X({color:0xb91c1c,roughness:.5}));r.position.set(14+Math.cos(n)*5.2,4.6,Math.sin(n)*5.2),e.add(r)}let r=new q(new _c(8.5,3.6,6),_);r.position.set(14,9.4,0),r.castShadow=!0,e.add(r);let i=av(`觀音山・硬漢嶺觀景台`,`GUANYIN MOUNTAIN SUMMIT · ELEV 92M`,`俯瞰淡江＆關渡雙大橋・360° 淡水河全景`,`#14532d`),a=new q(new J(.6,2.8,10.6),new X({map:i,roughness:.45}));a.position.set(8.2,2.2,24),e.add(a),l(e,t.spawnS.guanyin,S0+2,0,Math.PI)}{let e=new G,n=new X({color:0xeab308,roughness:.35,metalness:.6}),r=new q(new J(16,9,28),p);r.position.set(20,4.5,0),r.castShadow=!0,e.add(r);let i=new q(new _c(18,4.2,4),n);i.position.set(20,11,0),i.rotation.y=Math.PI/4,i.scale.set(.75,1,1.38),e.add(i);for(let t of[-6.5,6.5]){let n=new q(new Y(.48,.54,8.5,10),b);n.position.set(9.5,4.25,t),e.add(n)}let a=new q(new J(1.6,1.4,16),n);a.position.set(9.5,8.8,0),e.add(a),l(e,t.wrapS(t.guanduBridge.endS+185),S0+2,0,Math.PI)}{let n=new X({color:2902847,roughness:.96,flatShading:!0});for(let t of[{x:1920,z:650,r:580,h:270},{x:2060,z:1680,r:740,h:430},{x:1980,z:2580,r:620,h:310},{x:1850,z:3450,r:500,h:195}]){let r=new q(new _c(t.r,t.h,9),n);r.position.set(t.x,t.h*.42,t.z),r.scale.set(.85,1,1.35),e.add(r)}[-200,350,960,1580,2240,2940,3580,3820].forEach((t,n)=>{let i=new G,a=new q(new J(3.4,1.3,10.5),new X({color:n%2==0?1981023:0xf8fafc,roughness:.35}));a.position.y=.55,i.add(a);let o=new q(new J(2.4,1.5,4.4),v);o.position.set(0,1.8,-.5),i.add(o);let c=new q(new hl(.24,8,8),s);c.position.set(0,2.8,-.5),i.add(c);let l=200+n%3*230;i.position.set(l,.1,t),i.rotation.y=Math.PI/2,e.add(i),r.push({mesh:i,baseY:.1,phase:n*1.3,speedX:n%2==0?6.2:-5.4,minX:115,maxX:880})});let i=new X({color:2059836,roughness:.92,flatShading:!0}),a=t.spawnS.mangrove;for(let n=-180;n<=180;n+=18){let r=t.sampleAtS(a+n);for(let t of[-22,-36,-52]){let a=new q(new yc(4.2+Math.abs(n)%3,1),i),o=r.position.clone().addScaledVector(r.right,t);a.position.set(o.x,1.2,o.z),a.scale.set(1.4,.55,1.4),e.add(a)}}}let k=[{s:110,l1:`學府路 ➔ 淡江大學（陡坡上山）`,en:`Xuefu Rd Steep Climb · Tamkang Univ`,l2:`連續彎道爬坡 海拔 65m ↗`,bg:`#0f6a43`},{s:w-65,l1:`淡水老街 · 中正路`,en:`Tamsui Old Street · Zhongzheng Rd`,l2:`往前：紅毛城 / 真理大學 ↑`,bg:`#0f6a43`},{s:T-180,l1:`真理街 ➔ 真理大學・紅毛城`,en:`Aletheia Univ · Oxford College & Chapel`,l2:`山坡古蹟彎道 ↗`,bg:`#1e40af`},{s:t.spawnS.shalun-130,l1:`沙崙海灘 ➔ 淡海新市鎮`,en:`Shalun Golden Beach · Danhai New Town`,l2:`海景彎道 ➔ 漁人碼頭 ↑`,bg:`#0369a1`},{s:t.danjiangBridge.startS-45,l1:`淡江大橋 ➔ 八里左岸`,en:`Danjiang Bridge · Single-Pylon Cable-Stayed`,l2:`跨海主橋 38m 高空 · 盡情馳騁 ↑`,bg:`#0f6a43`},{s:t.spawnS.guanyin-260,l1:`觀音山硬漢嶺 ➔ 92M 盤山道`,en:`Guanyin Mtn Hairpin Touge · Elev 92m`,l2:`連續髮夾彎爬坡 俯瞰雙大橋 ↗`,bg:`#14532d`},{s:t.guanduBridge.startS-45,l1:`關渡大橋 ➔ 關渡宮・竹圍`,en:`Guandu Bridge · Triple Red Steel Arch`,l2:`經典紅色三連拱鋼橋 ↑`,bg:`#991b1b`}];for(let e of k){let t=new G;for(let e of[-7.8,7.8]){let n=new q(new Y(.22,.26,7.4,10),f);n.position.set(e,3.7,0),t.add(n)}let n=new q(new J(16.2,.35,.35),f);n.position.set(0,7.1,0),t.add(n);let r=av(e.l1,e.en,e.l2,e.bg),i=new q(new J(9.2,2.6,.2),new X({map:r,roughness:.35}));i.position.set(0,6.9,.15),i.rotation.y=Math.PI,t.add(i),l(t,e.s,0,0,0)}let A=new X({color:6046509,roughness:.92}),j=new X({color:2973237,roughness:.9,flatShading:!0}),M=new X({color:3897400,roughness:.85,flatShading:!0}),ee=new X({color:3359061,roughness:.5,metalness:.65}),N=new Y(.1,.15,7.2,7),te=new J(2.1,.12,.12),P=new J(.75,.14,.32);for(let e=30;e<t.totalLength-30;e+=46){let n=t.isBridgeAtS(e,10);for(let t of[-1,1]){let n=new G,r=new q(N,f);r.position.y=3.6,n.add(r);let i=new q(te,f);i.position.set(t*.95,7.1,0),n.add(i);let a=new q(P,s);a.position.set(t*1.85,7,0),n.add(a),l(n,e,t*(S0-.6),.18,0)}if(n)continue;let r=t.sampleAtS(e),i=Math.abs(t.signedDeltaS(e,t.spawnS.wharf))<420||Math.abs(t.signedDeltaS(e,t.spawnS.bali))<360,a=(t,n)=>{let r=new G;if(i){let t=new q(new Y(.18,.32,7.2*n,7),A);t.position.y=3.6*n,t.rotation.z=.05,r.add(t);let i=7.15*n;for(let t=0;t<7;t++){let a=t/7*Math.PI*2+e%1,o=new G;o.position.set(0,i,0),o.rotation.y=a;let s=new q(new J(.55*n,.08,1.7*n),M);s.position.set(0,.25*n,.88*n),s.rotation.x=-.26,o.add(s);let c=new q(new J(.42*n,.07,1.6*n),M);c.position.set(0,.08*n,2.3*n),c.rotation.x=.44,o.add(c),r.add(o)}}else{let e=new q(new Y(.32,.5,3.6*n,7),A);e.position.y=1.8*n,r.add(e);for(let[e,t,i,a]of[[0,4.9,0,2.45],[1.2,4.3,.8,1.8],[-1.15,4.4,-.7,1.85]]){let o=new q(new yc(a*n,1),j);o.position.set(e*n,t*n,i*n),o.scale.set(1.15,.78,1.15),r.add(o)}}l(r,e+18,t,.15,e*1.7%6.28)};r.elevation<15&&a(-(S0+5),.92+e*7%4*.08),(r.position.x>400||r.elevation>22)&&a(S0+14.5,1.05),r.elevation<13&&l(new q(new J(.12,1.05,22),ee),e+11,-(S0+13.5),.55,0)}return{update:(e,t)=>{for(let n of r)n.mesh.position.y=n.baseY+Math.sin(e*1.6+n.phase)*.18,n.mesh.rotation.z=Math.sin(e*1.3+n.phase)*.035,n.mesh.position.x+=n.speedX*t,(n.mesh.position.x>n.maxX||n.mesh.position.x<n.minX)&&(n.speedX=-n.speedX,n.mesh.rotation.y+=Math.PI);i&&(i.position.z=-105+Math.sin(e*.22)*62),a&&(a.position.z=Math.sin(e*.28+1.1)*66),o&&(o.position.y=38+Math.sin(e*.35)*20,o.rotation.y=e*.4)}}}(dy,my,py),gy=new uv(dy,my),_y=new fv(dy,my,gy),vy=new gv(dy,my),yy=new vv,by=new iy(document.getElementById(`minimap-canvas`),my),xy=new ry(dy,document.getElementById(`nameplates-layer`)),Sy=new oy(dy),Q=new cy(dy,my,Sy,yy),Cy=!0,wy=`character`,Ty=`gta-foot`,Ey=!1,e2=`all`,t2=`trail-cub-125`,n2=_1(`trail-cub-125`).defaultColor,r2=_1(`trail-cub-125`).swatches[0].secondary,i2=`tamkang`,a2=`sunset`,o2=`chase`,s2=function(){try{let e=localStorage.getItem(`tamsui_gta_char_v1`);if(e)return n0(e)}catch{}return{...e0}}(),c2=t0(s2);Q.applyAppearance(s2);var l2=.45,u2=.16,d2=!1,f2=0,p2=0,m2=new U,h2=new U,g2=0,_2=my.sampleAtS(my.spawnS.tamkang),v2=w0,y2=_2.position.clone().addScaledVector(_2.right,v2),b2=Math.atan2(_2.tangent.x,_2.tangent.z),x2=y0(t2,n2,r2);dy.add(x2.root);var $=new _v(_1(t2),y2,b2,my.spawnS.tamkang),S2=`idle`,C2=0,w2=0,T2=new Map,E2=new Map,e4=null,t4=0,n4=null,r4=document.getElementById(`lobby-overlay`),i4=document.getElementById(`hud`),a4=document.getElementById(`vehicle-grid`),o4=document.getElementById(`color-swatches`),s4=document.getElementById(`input-nickname`),c4=document.getElementById(`input-room`),l4=document.getElementById(`hud-zone`),u4=document.getElementById(`hud-subzone`),d4=document.getElementById(`hud-speed`),f4=document.getElementById(`hud-gear`),p4=document.getElementById(`hud-lean`),m4=document.getElementById(`hud-rpm`),h4=document.getElementById(`hud-vehicle-name`),g4=document.getElementById(`hp-panel`),_4=document.getElementById(`hud-hp-text`),v4=document.getElementById(`hud-hp-fill`),y4=document.getElementById(`vehicle-mode-hint`),b4=document.getElementById(`rpm-arc`),x4=document.getElementById(`ind-light`),S4=document.getElementById(`ind-left`),C4=document.getElementById(`ind-right`),w4=document.getElementById(`ind-brake`),T4=document.getElementById(`net-dot`),E4=document.getElementById(`hud-room-code`),e3=document.getElementById(`hud-player-count`),t3=document.getElementById(`net-transport-label`),n3=document.getElementById(`player-list`),r3=document.getElementById(`players-drawer`),i3=document.getElementById(`chat-feed`),a3=document.getElementById(`signal-toast`),o3=document.getElementById(`race-banner`),s3=document.getElementById(`race-timer`),c3=document.getElementById(`race-progress`),l3=document.getElementById(`center-announce`),u3=document.getElementById(`duel-hud`),d3=document.getElementById(`sf-top-bar`),f3=document.getElementById(`btn-toggle-foot`),p3=document.getElementById(`sf-p1-name`),m3=document.getElementById(`sf-p1-hp-num`),h3=document.getElementById(`sf-p1-hp-fill`),g3=document.getElementById(`sf-p2-name`),_3=document.getElementById(`sf-p2-badge`),v3=document.getElementById(`sf-p2-hp-num`),y3=document.getElementById(`sf-p2-hp-fill`),b3=document.getElementById(`sf-super-fill`),x3=document.getElementById(`sf-super-pct`),S3=document.getElementById(`sf-combo-box`),C3=document.getElementById(`sf-combo-num`),w3=document.getElementById(`speedo-cluster`),T3=document.getElementById(`gta-interact-prompt`),E3=document.getElementById(`hud-cash`),e6=document.getElementById(`hud-wanted-stars`),t6=document.getElementById(`hud-wanted-sub`),n6=document.getElementById(`gta-phone`),r6=document.getElementById(`phone-vehicle-list`),i6=new URLSearchParams(window.location.search);s4.value=localStorage.getItem(`tamsui_nick`)||`淡江浪子${Math.floor(10+Math.random()*89)}`,c4.value=(i6.get(`room`)||localStorage.getItem(`tamsui_room`)||`TAMSUI-01`).toUpperCase();function a6(e,t=`warn`){a3.textContent=e,a3.className=`signal-toast ${t===`ok`?`ok`:t===`info`?`info`:``}`,n4!==null&&window.clearTimeout(n4),n4=window.setTimeout(()=>{a3.classList.add(`hidden`)},2700)}function o6(e,t=1500){l3.textContent=e,l3.classList.remove(`hidden`),window.setTimeout(()=>{l3.textContent===e&&l3.classList.add(`hidden`)},t)}function s6(e,t){let n=document.createElement(`div`);n.className=`chat-msg`;let r=document.createElement(`strong`);for(r.textContent=e,n.appendChild(r),n.appendChild(document.createTextNode(t)),i3.appendChild(n);i3.children.length>5;)i3.firstElementChild?.remove();window.setTimeout(()=>n.remove(),9e3)}function c6(e){let t=Math.max(0,e)/1e3,n=Math.floor(t/60),r=Math.floor(t%60),i=Math.floor(e%1e3/10);return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}.${String(i).padStart(2,`0`)}`}function l6(){E3.textContent=`$${vy.cash.toLocaleString()}`;let e=vy.wantedLevel;e6.textContent=`★`.repeat(e)+`☆`.repeat(5-e),e6.classList.toggle(`wanted`,e>0),e>0?(t6.classList.remove(`hidden`),t6.textContent=vy.policeChasingClose?`🚨 ${e}星警網追捕中！擺脫警車即可消星`:`🚓 甩開警車中... 剩餘 ${Math.ceil(Math.max(0,vy.evadeTimer))} 秒消星`):t6.classList.add(`hidden`)}function u6(e,t){vy.addCash(e),yy.playCashChime(),l6(),t&&a6(`💵 +$${e.toLocaleString()} ${t}`,`ok`)}function d6(){let e=(c4.value.trim().toUpperCase()||`TAMSUI-01`).replace(/[^A-Z0-9_-]/g,``);c4.value=e;let t=new URL(window.location.href);t.searchParams.set(`room`,e),window.history.replaceState({},``,t.toString()),navigator.clipboard&&navigator.clipboard.writeText(t.toString()),a6(`🔗 已複製房間連結（房號 ${e}），分享給好友即可同房 GTA 連線！`,`info`)}function f6(){c2=t0(s2),function(e){try{localStorage.setItem(`tamsui_gta_char_v1`,t0(e))}catch{}}(s2),Q.applyAppearance(s2),p6()}function p6(){let e=document.getElementById(`char-presets`);e.innerHTML=``;for(let t of E1){let n=document.createElement(`button`);n.className=`char-pill`,n.textContent=t.name,n.title=t.tag,n.onclick=()=>{s2={...t.appearance},f6()},e.appendChild(n)}let t=(e,t,n,r)=>{let i=document.getElementById(e);i.innerHTML=``;for(let e of t){let t=document.createElement(`button`);t.className=`mini-dot-btn ${e.hex.toLowerCase()===n.toLowerCase()?`active`:``}`,t.style.background=e.hex,t.title=e.name,t.onclick=()=>{r(e.hex),f6()},i.appendChild(t)}},n=(e,t,n,r)=>{let i=document.getElementById(e);i.innerHTML=``;for(let e of t){let t=document.createElement(`button`);t.className=`char-pill ${e.id===n?`active`:``}`,t.textContent=e.name,t.onclick=()=>{r(e.id),f6()},i.appendChild(t)}};t(`char-skin-swatches`,v1,s2.skin,e=>s2.skin=e),n(`char-hair-pills`,y1,s2.hairStyle,e=>s2.hairStyle=e),t(`char-hair-colors`,b1,s2.hairColor,e=>s2.hairColor=e),n(`char-headgear-pills`,x1,s2.headgear,e=>s2.headgear=e),n(`char-outfit-pills`,S1,s2.outfit,e=>s2.outfit=e),t(`char-top-colors`,C1,s2.topColor,e=>{s2.topColor=e,s2.headgearColor=e}),t(`char-pants-colors`,w1,s2.pantsColor,e=>s2.pantsColor=e),n(`char-build-pills`,T1,s2.build,e=>s2.build=e)}function m6(){let e=$.state,t=new U(-Math.cos(e.yaw),0,Math.sin(e.yaw));Q.pos.copy(e.position).addScaledVector(t,-1.65),Q.pos.y=e.position.y,Q.yaw=e.yaw,Q.rig.root.position.copy(Q.pos),Q.rig.root.rotation.y=Q.yaw,Q.rig.root.visible=!0}function h6(){if(Q.active){y4.classList.add(`hidden`);return}let e=_1(t2);e.category===`heli`?(y4.textContent=`🚁 Space 爬升 · Q / Ctrl 下降 · WASD 飛行 · Shift 渦輪`,y4.classList.remove(`hidden`)):e.category===`boat`?(y4.textContent=`🚤 淡水河＆外海自由航行 · Shift 噴射 · H 船笛`,y4.classList.remove(`hidden`)):y4.classList.add(`hidden`)}function g6(e){let t=$.state.position;Sy.spawnExplosion(t),yy.playExplosion(),xy.sendExplosion(t),t4=2.2,vy.addWantedStars(1),l6(),o6(`💥 耐久歸零！車輛爆炸！`,2800),s6(`🔥 爆炸現場`,`${xy.nickname} ${e}`),E6(!0)}function _6(){dy.remove(x2.root),(x2=y0(t2,n2,r2)).riderGroup&&(x2.riderGroup.visible=!Cy&&!Q.active&&o2!==`cockpit`),dy.add(x2.root);let e=_1(t2);$.setSpec(e),yy.setEngineType(e.engineType),h4.textContent=e.name.split(` `)[0],v6(),h6(),S6()}function v6(){let e=_1(t2);document.getElementById(`spec-name`).textContent=e.name,document.getElementById(`spec-tag`).textContent=e.tag,document.getElementById(`spec-desc`).textContent=e.description,document.getElementById(`bar-speed`).style.width=`${e.statSpeed}%`,document.getElementById(`bar-accel`).style.width=`${e.statAccel}%`,document.getElementById(`bar-handling`).style.width=`${e.statHandling}%`,o4.innerHTML=``;for(let t of e.swatches){let e=document.createElement(`button`);e.className=`swatch-btn ${t.hex.toLowerCase()===n2.toLowerCase()?`active`:``}`,e.innerHTML=`<span class="swatch-dot" style="background:${t.hex}"></span><span>${t.name}</span>`,e.onclick=()=>{n2=t.hex,r2=t.secondary,x2.setColor(t.hex,t.secondary),v6()},o4.appendChild(e)}}function y6(){a4.innerHTML=``;let e=g1.filter(e=>e2===`all`||e.category===e2);for(let t of e){let e=document.createElement(`button`);e.className=`vehicle-card ${t.id===t2?`active`:``}`,e.innerHTML=`
      <div class="vc-left">
        <div class="vc-icon">${t.icon}</div>
        <div>
          <div class="vc-name">${t.name}</div>
          <div class="vc-sub">${t.subtitle}</div>
        </div>
      </div>
      <span class="vc-badge ${t.category===`moto`?`cub`:``}">${t.category.toUpperCase()}</span>
    `,e.onclick=()=>{t2=t.id,n2=t.defaultColor,r2=t.swatches[0]?.secondary,_6(),y6()},a4.appendChild(e)}}function b6(e){let t=_1(e);t2=e,n2=t.defaultColor,r2=t.swatches[0]?.secondary,_6();let n=Q.active?Q.pos:$.state.position,r=Q.active?Q.yaw:$.state.yaw,i=my.findClosest(n,$.state.s);if(t.category===`boat`){let e=my.getWaterSpawnForLandmark(i2);e.pos.z=V.clamp(n.z,my.riverSouthZ+40,my.openSeaNorthZ+400),$.teleport(e.pos,0,i.sample.s,0),Q.active&&eb(),a6(`🚤 技師已將「${t.name.split(` `)[0]}」泊在淡水河航道並登船！`,`ok`)}else if(t.category===`heli`){let e=n.clone().add(new U(Math.sin(r)*4,24,Math.cos(r)*4));$.teleport(e,r,i.sample.s,i.lateralOffset),Q.active&&eb(),a6(`🚁 技師空投「${t.name.split(` `)[0]}」完成起飛！`,`ok`)}else{let e=new U(Math.sin(r),0,Math.cos(r)),i=n.clone().addScaledVector(e,Q.active?3.5:0),a=my.findClosest(i,$.state.s);i.y=a.sample.elevation,$.teleport(i,r,a.sample.s,a.lateralOffset),Q.active?a6(`🚗 技師已把「${t.name.split(` `)[0]}」送到你面前！按 F 上車！`,`ok`):(w6(),a6(`🚗 已切換座駕：${t.name.split(` `)[0]}！`,`ok`))}E6(!0)}function x6(e){i2=e;let t=0;for(let e=0;e<xy.clientId.length;e++)t=t*31+xy.clientId.charCodeAt(e)|0;let n=Math.abs(t)%6,r=(n-2.5)*3.8,i=n%2==0?-.65:.65,a=_1(t2),o=my.wrapS(my.spawnS[e]+r),s=my.sampleAtS(o);if(a.category===`boat`&&!Q.active&&!Cy){let t=my.getWaterSpawnForLandmark(e);t.pos.x+=(n-2.5)*6.5,$.teleport(t.pos,t.yaw,o,0)}else if(a.category===`heli`&&!Q.active&&!Cy){let e=s.position.clone().addScaledVector(s.right,i);e.y+=28,$.teleport(e,Math.atan2(s.tangent.x,s.tangent.z),o,i)}else{let e=(a.category===`moto`?w0:C0)+i,t=s.position.clone().addScaledVector(s.right,e),n=Math.atan2(s.tangent.x,s.tangent.z);$.teleport(t,n,o,e),Q.active&&Q.enterOnFoot(t,n)}Cy&&m6(),w6()}function S6(){let e=a2===`night`||a2===`sunset`;$.state.lightsOn=e,_y.setHeadlightsIntensity(a2===`night`?3.2:a2===`sunset`?1.5:.45)}function C6(e){a2=e,py.setTimeOfDay(e),S6();let t={sunset:`🌅 夕陽`,day:`☀️ 午後`,night:`🌃 夜景`};document.getElementById(`btn-time-cycle`).textContent=t[e],document.querySelectorAll(`#time-tabs .time-btn`).forEach(t=>{t.classList.toggle(`active`,t.getAttribute(`data-time`)===e)})}function w6(){let e=Q.active?Q.pos:$.state.position,t=Q.active?Q.yaw:$.state.yaw,n=new U(-Math.sin(t),0,-Math.cos(t));m2.copy(e).addScaledVector(n,5.2).add(new U(0,2.5,0)),h2.copy(e).add(new U(0,1.2,0))}function T6(e){Ey=e,n6.classList.toggle(`hidden`,!e)}function E6(e=!1){xy.broadcastState($.state,t2,n2,r2,e,{active:Q.active,pos:Q.pos,yaw:Q.yaw,action:Q.action,hp:Q.hp,appCode:c2,wanted:vy.wantedLevel})}function eb(){Q.exitToVehicle(),x2.riderGroup&&(x2.riderGroup.visible=o2!==`cockpit`),u3.classList.add(`hidden`),T3.classList.add(`hidden`),w3.classList.remove(`hidden`),g4.classList.remove(`hidden`),document.querySelector(`.mode-controls`)?.classList.remove(`hidden`),h6(),f3.textContent=`🥊 下車 (F)`,rb(),w6()}function tb(){$.state.speed=0,$.state.braking=!0,Q.applyAppearance(s2),Q.enterOnFoot($.state.position,$.state.yaw),x2.riderGroup&&(x2.riderGroup.visible=!1),u3.classList.remove(`hidden`),w3.classList.add(`hidden`),g4.classList.add(`hidden`),y4.classList.add(`hidden`),f3.textContent=`🚗 上/搶車 (F)`,rb()}function nb(){if(Cy)return;if(yy.init(),!Q.active){let e=$.getSpec();if(e.category===`boat`){let e=my.findClosest($.state.position,$.state.s),t=e.sample.position.clone().addScaledVector(e.sample.right,-8.5);t.y=e.sample.elevation+.18,$.state.speed=0,Q.applyAppearance(s2),Q.enterOnFoot(t,Math.atan2(e.sample.tangent.x,e.sample.tangent.z)),u3.classList.remove(`hidden`),w3.classList.add(`hidden`),g4.classList.add(`hidden`),y4.classList.add(`hidden`),f3.textContent=`🚗 上/搶車 (F)`,a6(`🚶 已離船登岸！探索淡水街頭吧！`,`info`),E6(!0);return}if(e.category===`heli`&&$.state.position.y>my.estimateGroundHeight($.state.position)+6){a6(`🚁 請先按 Q / Ctrl 降落至地面再下機！`,`warn`);return}tb(),a6(`🚶 已下車！靠近任何路邊車或行駛車按 F 搶車，按 J/K/U/I/O 快打格鬥！`,`info`),E6(!0);return}let e=vy.findNearbyInteract(Q.pos,$.state.position,$.state.yaw,t2,n2,r2,_y.agents);if(!e)a6(`🚗 附近沒有車！走到路邊載具／停機坪／行駛車輛旁按 F，或按 G 用手機叫車！`,`info`);else{if(e.kind===`personal`)eb(),a6(`🏍️ 已回到你的 ${_1(t2).name.split(` `)[0]}！`,`info`);else if(e.kind===`parked`&&e.parkedRef){t2=e.vehId,n2=e.color,r2=e.secondary,_6();let t=my.findClosest(e.pos),n=_1(e.vehId),r=e.pos.clone();n.category===`heli`&&(r.y+=1.5),$.teleport(r,e.yaw,t.sample.s,t.lateralOffset);let i=e.parkedRef;if(i.active=!1,i.visual.root.visible=!1,window.setTimeout(()=>{i.active=!0,i.visual.root.visible=!0},25e3),eb(),e.wantedGain>0){let t=vy.addWantedStars(e.wantedGain);l6(),a6(`🚨 強行劫持「${n.name.split(` `)[0]}」！通緝提升至 ${t} 星！`,`warn`)}else a6(`🔑 已偷開「${n.name.split(` `)[0]}」！盡情飆吧！`,`ok`)}else if(e.kind===`traffic`&&e.trafficRef){t2=e.vehId,n2=e.color,r2=void 0,_6();let t=my.findClosest(e.pos);$.teleport(e.pos,e.yaw,t.sample.s,t.lateralOffset),e.trafficRef.s=my.wrapS(e.trafficRef.s+1600),eb();let n=vy.addWantedStars(e.wantedGain);l6(),yy.playFightWhoosh(.9),o6(`🚨 街頭搶車！${`★`.repeat(n)}`,1500),s6(`🚨 街頭通緝`,`${xy.nickname} 當街攔截搶車（通緝 ${n}★）！`)}E6(!0)}}function rb(){e3.textContent=`${1+xy.peers.size} 人在線`,E4.textContent=xy.roomCode,n3.innerHTML=``;let e=_1(t2),t=document.createElement(`div`);t.className=`player-row self`,t.innerHTML=`
    <div class="player-meta">
      <span class="player-swatch" style="background:${s2.topColor}"></span>
      <div>
        <div class="player-name">${xy.nickname} (你)</div>
        <div class="player-veh">${Q.active?`🚶 徒步自由行動`:e.name.split(` `)[0]}</div>
      </div>
    </div>
    <span style="font-size:10px;color:#4ade80;">$${vy.cash.toLocaleString()}</span>
  `,n3.appendChild(t);for(let e of xy.peers.values()){let t=_1(e.veh),n=Q.active?Q.pos:$.state.position,r=Math.round(n.distanceTo(e.onFoot?e.fighterPos:e.pos)),i=document.createElement(`div`);i.className=`player-row`,i.innerHTML=`
      <div class="player-meta">
        <span class="player-swatch" style="background:${e.color}"></span>
        <div>
          <div class="player-name"></div>
          <div class="player-veh">${e.onFoot?`🚶徒步`:t.name.split(` `)[0]} · ${r}m</div>
        </div>
      </div>
    `,i.querySelector(`.player-name`).textContent=e.name;let a=document.createElement(`button`);a.className=`tp-peer-btn`,a.textContent=`找他`,a.onclick=()=>{let t=e.onFoot?e.fighterPos:e.pos,n=my.findClosest(t),r=t.clone().addScaledVector(n.sample.right,-2.5);Q.active?(Q.pos.copy(r),Q.pos.y=my.estimateGroundHeight(Q.pos)):$.teleport(r,e.yaw,n.sample.s,n.lateralOffset-2.5),w6(),a6(`✨ 已傳送到 ${e.name} 身旁！`,`ok`)},i.appendChild(a),n3.appendChild(i)}}xy.onStatusChange=(e,t)=>{t3.textContent=t,T4.className=`net-dot ${e?`online`:`local`}`},xy.onPeersChanged=()=>rb(),xy.onChatMessage=e=>{e.type===`race-finish`&&e.raceTimeMs?s6(`🏁 完賽`,`${e.name} 完成環河大賽！成績 ${c6(e.raceTimeMs)}`):e.text&&s6(e.name,e.text)},xy.onRaceStart=(e,t)=>{s6(`🏁 房間競賽`,`${t} 發起了 14KM 雙橋環河大賽！`),Cy||ib(e)},xy.onPlayerHit=e=>{if(e.targetId===xy.clientId&&!Cy&&!Q.active){let t=e.power??1.2,n=e.dmg??Math.round(22+t*18);$.applyDamage(n).justExploded?g6(`被 ${e.name} 撞爆成火球！！`):($.applyLaunchImpulse(e.vx??16,e.vy??16,e.vz??16,e.sx??7,e.sy??5,e.sz??8),Sy.spawnImpact($.state.position,t),yy.playCrashImpact(t,!0),t4=Math.min(1.6,.75+t*.45),o6(`💥 被 ${e.name} 撞飛 (-${n} HP)！`,1900),E6(!0))}},xy.onPlayerExplode=e=>{if(e.x!==void 0&&e.y!==void 0&&e.z!==void 0){let t=new U(e.x,e.y,e.z);Sy.spawnExplosion(t),t.distanceTo(Q.active?Q.pos:$.state.position)<420&&yy.playExplosion()}s6(`🔥 耐久歸零爆炸`,`${e.name} 載具耐久耗盡，當場炸成火球！！`)},xy.onDuelHit=e=>{e.targetId===xy.clientId&&Q.active&&Q.receiveLocalHit(e.name,e.moveName||`格鬥連擊`,e.dmg??16,e.vx??6,e.vy??3,e.vz??6,!!e.isSuper,xy.nickname)},xy.onRemoteHadouken=e=>{e.x!==void 0&&e.y!==void 0&&e.z!==void 0&&(Q.spawnHadoukenProjectile(e.id,e.name,new U(e.x,e.y,e.z),new U(e.vx??0,e.vy??0,e.vz??0),!!e.isSuper),yy.playHadouken(!!e.isSuper))},xy.onDuelKo=e=>{s6(`🏆 街頭單挑 K.O.`,`${e.name} 在淡水街頭擊倒了 ${e.targetName||`對手`}！`),e.name===xy.nickname&&u6(1500,`街頭單挑 K.O. 獎金`)},Q.onSendDuelHit=(e,t,n,r,i,a,o,s)=>{xy.sendDuelHit(e,t,n,r,i,a,o,s)},Q.onSendHadouken=(e,t,n)=>xy.sendHadouken(e,t,n),Q.onSendKo=(e,t)=>{xy.sendDuelKo(e,t),e===xy.nickname&&u6(1500,`擊倒對手賞金`)},Q.onAnnounce=(e,t)=>{o6(e,t),e.includes(`擊倒`)&&(u6(1200,`擊倒淡水拳王賞金`),vy.addWantedStars(1),l6())},Q.onToast=(e,t)=>a6(e,t),Q.onShake=e=>t4=Math.max(t4,e);function ib(e){Q.active&&eb(),x6(`tamkang`),S2=`countdown`,C2=e,w2=0,o3.classList.remove(`hidden`),document.getElementById(`btn-start-race`).classList.add(`active`)}var ab=new Set,ob={left:!1,right:!1,gas:!1,brake:!1,horn:!1};window.addEventListener(`keydown`,e=>{if(document.activeElement?.tagName===`INPUT`)return;let t=e.code;ab.add(t),Cy||(t===`KeyF`?nb():t===`KeyG`?T6(!Ey):t===`Escape`&&Ey?T6(!1):Q.active?(t===`KeyJ`&&Q.triggerPunch(),t===`KeyK`&&Q.triggerKick(),t===`KeyU`&&Q.triggerShoryuken(),t===`KeyI`&&Q.triggerHadouken(),t===`KeyO`&&Q.triggerSuperArt(),t===`KeyV`&&(Q.isAiActive()?(Q.dismissAiRival(),a6(`🤖 已結束街頭 AI 單挑`,`info`)):Q.spawnAiRival())):(t===`KeyC`&&lb(),t===`KeyL`&&($.state.lightsOn=!$.state.lightsOn,a6($.state.lightsOn?`💡 大燈已開啟`:`💡 大燈已關閉`,`info`)),t===`KeyR`&&(x6(i2),a6(`🔄 已重置回安全位置`,`info`))))}),window.addEventListener(`keyup`,e=>{ab.delete(e.code)}),uy.domElement.addEventListener(`pointerdown`,e=>{d2=!0,f2=e.clientX,p2=e.clientY}),window.addEventListener(`pointermove`,e=>{if(!d2)return;let t=e.clientX-f2,n=e.clientY-p2;f2=e.clientX,p2=e.clientY,l2-=t*.008,u2=V.clamp(u2+n*.005,.05,.72)}),window.addEventListener(`pointerup`,()=>{d2=!1});function sb(e,t){let n=document.getElementById(e);n.addEventListener(`pointerdown`,e=>{e.preventDefault(),ob[t]=!0});let r=()=>ob[t]=!1;n.addEventListener(`pointerup`,r),n.addEventListener(`pointercancel`,r),n.addEventListener(`pointerleave`,r)}sb(`touch-left`,`left`),sb(`touch-right`,`right`),sb(`touch-gas`,`gas`),sb(`touch-brake`,`brake`),sb(`touch-horn`,`horn`);function cb(){if(Cy||S2===`countdown`||$.state.destroyed)return{throttle:0,brake:0,steer:0,handbrake:!0,boost:!1,horn:!1,ascend:0,descend:0};let e=ab.has(`KeyW`)||ab.has(`ArrowUp`)||ob.gas?1:0,t=ab.has(`KeyS`)||ab.has(`ArrowDown`)||ob.brake?1:0,n=ab.has(`KeyA`)||ab.has(`ArrowLeft`)||ob.left?1:0,r=ab.has(`KeyD`)||ab.has(`ArrowRight`)||ob.right?1:0,i=ab.has(`Space`)||ab.has(`KeyE`)?1:0,a=ab.has(`KeyQ`)||ab.has(`ControlLeft`)||ab.has(`ControlRight`)?1:0;return{throttle:e,brake:t,steer:n-r,handbrake:ab.has(`Space`),boost:ab.has(`ShiftLeft`)||ab.has(`ShiftRight`),horn:ab.has(`KeyH`)||ob.horn,ascend:i,descend:a}}function lb(){let e=[`chase`,`cinematic`,`cockpit`,`orbit`],t={chase:`🎥 追尾`,cinematic:`🎬 運鏡`,cockpit:`🏍️ 第一人稱`,orbit:`📷 環景`},n=e[(e.indexOf(o2)+1)%e.length];o2=n,document.getElementById(`btn-cam-cycle`).textContent=t[n],x2.riderGroup&&(x2.riderGroup.visible=!Q.active&&n!==`cockpit`)}function ub(e=`character`){T6(!1),Q.active&&Q.exitToVehicle(),Cy=!0,wy=e,l2=e===`character`?.35:-2.32,u2=.16,r4.classList.remove(`hidden`),i4.classList.add(`hidden`),x2.riderGroup&&(x2.riderGroup.visible=!1),$.state.speed=0,m6(),db(e)}function db(e){wy=e,document.querySelectorAll(`.studio-tab`).forEach(t=>{t.classList.toggle(`active`,t.getAttribute(`data-studio`)===e)}),document.getElementById(`panel-character`).classList.toggle(`hidden`,e!==`character`),document.getElementById(`panel-garage`).classList.toggle(`hidden`,e!==`garage`),l2=e===`character`?.35:-2.32}document.querySelectorAll(`.studio-tab`).forEach(e=>{e.addEventListener(`click`,()=>{db(e.getAttribute(`data-studio`))})}),document.getElementById(`btn-rand-char`).addEventListener(`click`,()=>{s2=r0(),f6()}),document.querySelectorAll(`.cat-tab`).forEach(e=>{e.addEventListener(`click`,()=>{e2=e.getAttribute(`data-cat`),document.querySelectorAll(`.cat-tab`).forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),y6()})}),document.querySelectorAll(`#start-mode-tabs .time-btn`).forEach(e=>{e.addEventListener(`click`,()=>{Ty=e.getAttribute(`data-startmode`),document.querySelectorAll(`#start-mode-tabs .time-btn`).forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`)})}),document.querySelectorAll(`#time-tabs .time-btn`).forEach(e=>{e.addEventListener(`click`,()=>{C6(e.getAttribute(`data-time`))})}),document.querySelectorAll(`.spawn-btn`).forEach(e=>{e.addEventListener(`click`,()=>{i2=e.getAttribute(`data-spawn`),document.querySelectorAll(`.spawn-btn`).forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),x6(i2)})}),document.getElementById(`btn-start-drive`).addEventListener(`click`,function(){yy.init();let e=s4.value.trim()||`淡江浪子`,t=(c4.value.trim().toUpperCase()||`TAMSUI-01`).replace(/[^A-Z0-9_-]/g,``);s4.value=e,c4.value=t,localStorage.setItem(`tamsui_nick`,e),localStorage.setItem(`tamsui_room`,t),Cy=!1,r4.classList.add(`hidden`),i4.classList.remove(`hidden`),x6(i2),Ty===`gta-foot`?(tb(),a6(`🌆 歡迎來到淡水 GTA！按 F 搶路邊任何車／登直升機，按 G 開手機，按 V 街頭單挑！`,`ok`)):eb(),xy.joinRoom(t,e),E6(!0),rb(),l6()}),document.getElementById(`btn-toggle-foot`).addEventListener(`click`,nb),T3.addEventListener(`click`,nb),document.getElementById(`btn-open-phone`).addEventListener(`click`,()=>T6(!Ey)),document.getElementById(`btn-close-phone`).addEventListener(`click`,()=>T6(!1)),document.getElementById(`btn-open-garage`).addEventListener(`click`,()=>ub(`character`)),document.getElementById(`phone-clear-wanted`).addEventListener(`click`,()=>{vy.wantedLevel<=0?a6(`✅ 目前沒有通緝星級！`,`info`):vy.cash<500?a6(`💸 現金不足 $500！去單挑或甩掉警車賺錢吧！`,`warn`):(vy.addCash(-500),vy.clearWanted(),l6(),T6(!1),a6(`👮 已打通關節，淡水警網全面解除通緝 (-$500)！`,`ok`))}),document.getElementById(`phone-repair`).addEventListener(`click`,()=>{vy.cash<200?a6(`💸 現金不足 $200！`,`warn`):(vy.addCash(-200),$.repairFull(),Q.hp=100,l6(),T6(!1),a6(`🛠️ 載具與角色已滿血修復 (-$200)！`,`ok`))}),document.getElementById(`phone-edit-char`).addEventListener(`click`,()=>ub(`character`)),document.getElementById(`phone-summon-ai`).addEventListener(`click`,()=>{T6(!1),Q.active||tb(),Q.spawnAiRival()}),document.getElementById(`sf-btn-punch`).addEventListener(`click`,()=>Q.triggerPunch()),document.getElementById(`sf-btn-kick`).addEventListener(`click`,()=>Q.triggerKick()),document.getElementById(`sf-btn-shoryuken`).addEventListener(`click`,()=>Q.triggerShoryuken()),document.getElementById(`sf-btn-hadouken`).addEventListener(`click`,()=>Q.triggerHadouken()),document.getElementById(`sf-btn-super`).addEventListener(`click`,()=>Q.triggerSuperArt()),document.getElementById(`sf-btn-board`).addEventListener(`click`,nb),document.getElementById(`sf-btn-ai`).addEventListener(`click`,()=>{Q.isAiActive()?(Q.dismissAiRival(),a6(`🤖 已結束 AI 單挑`,`info`)):Q.spawnAiRival()}),document.getElementById(`btn-copy-link`).addEventListener(`click`,d6),document.getElementById(`btn-hud-copy`).addEventListener(`click`,d6),document.getElementById(`btn-cam-cycle`).addEventListener(`click`,lb),document.getElementById(`btn-start-race`).addEventListener(`click`,function(){if(S2!==`idle`){S2=`idle`,o3.classList.add(`hidden`),document.getElementById(`btn-start-race`).classList.remove(`active`);return}let e=Date.now()+3400;xy.sendRaceStart(e),s6(`🏁 環河大賽`,`全員準備！3 秒後從淡江大學山頂出發繞行 14KM 雙橋大賽！`),ib(e)}),document.getElementById(`btn-time-cycle`).addEventListener(`click`,()=>{let e=[`sunset`,`day`,`night`];C6(e[(e.indexOf(a2)+1)%e.length])}),document.getElementById(`btn-sound-toggle`).addEventListener(`click`,()=>{yy.init(),yy.setMuted(!yy.muted),document.getElementById(`btn-sound-toggle`).textContent=yy.muted?`🔇 靜音`:`🔊 音效`}),document.getElementById(`btn-toggle-players`).addEventListener(`click`,()=>{r3.classList.toggle(`hidden`)}),document.querySelectorAll(`.warp-btn`).forEach(e=>{e.addEventListener(`click`,()=>{x6(e.getAttribute(`data-warp`)),a6(`📍 GPS 快速傳送至 ${e.textContent}`,`info`)})}),document.querySelectorAll(`.ping-btn`).forEach(e=>{e.addEventListener(`click`,()=>{xy.sendChat(e.getAttribute(`data-ping`)||``)})}),x2.riderGroup&&(x2.riderGroup.visible=!1),p6(),y6(),function(){r6.innerHTML=``;for(let e of g1){let t=document.createElement(`button`);t.className=`phone-veh-btn`,t.innerHTML=`<span>${e.icon} ${e.name.split(` `)[0]}</span><span class="phone-veh-tag">${e.maxSpeedKmh} km/h</span>`,t.onclick=()=>{b6(e.id),T6(!1)},r6.appendChild(t)}}(),v6(),x6(`tamkang`),C6(`sunset`),l6(),xy.joinRoom(c4.value,s4.value);var fb=new rf,pb=-1,mb=0,hb=0,gb=0;window.addEventListener(`resize`,()=>{fy.aspect=window.innerWidth/window.innerHeight,fy.updateProjectionMatrix(),uy.setSize(window.innerWidth,window.innerHeight)});function _b(e,t){let n=$.state,r=_1(t2),i=r.category===`moto`;if(Cy){d2||(l2+=e*.22);let t=wy===`character`,a=t?Q.pos:n.position,o=t?3.75:i?3.35:r.category===`heli`?12.2:r.category===`boat`?9.8:5.4,s=a.clone().add(new U(0,t?1.15:i?.85:r.category===`heli`?1.8:1.15,0));fy.position.set(s.x+Math.sin(l2)*Math.cos(u2)*o,s.y+Math.sin(u2)*o+.15,s.z+Math.cos(l2)*Math.cos(u2)*o),fy.lookAt(s),fy.fov=V.lerp(fy.fov,t?42:46,Math.min(1,e*6)),fy.updateProjectionMatrix();return}if(Q.active){let t=Q.getHudSnapshot(xy.nickname,xy.peers);if(t.hasOpponent&&t.p2Pos){let n=new U().addVectors(Q.pos,t.p2Pos).multiplyScalar(.5),r=new U().subVectors(t.p2Pos,Q.pos),i=Math.max(3.5,Math.min(20,Math.hypot(r.x,r.z))),a=r.x/(Math.hypot(r.x,r.z)||1),o=-(r.z/(Math.hypot(r.x,r.z)||1)),s=a,c=5.4+i*.65,l=new U(n.x+o*c,n.y+2.55,n.z+s*c),u=new U(n.x,n.y+1.25,n.z);m2.lerp(l,Math.min(1,e*7.5)),h2.lerp(u,Math.min(1,e*10)),g2=Math.atan2(u.x-m2.x,u.z-m2.z)}else{let t=4.6,n=new U(Q.pos.x+Math.sin(l2)*Math.cos(u2)*t,Q.pos.y+1.55+Math.sin(u2)*t,Q.pos.z+Math.cos(l2)*Math.cos(u2)*t),r=new U(Q.pos.x,Q.pos.y+1.45,Q.pos.z);m2.lerp(n,Math.min(1,e*10)),h2.lerp(r,Math.min(1,e*12)),g2=Math.atan2(r.x-m2.x,r.z-m2.z)}if(t4>.005){let t=(Math.random()-.5)*t4*.8,n=(Math.random()-.5)*t4*.65;fy.position.set(m2.x+t,m2.y+n,m2.z+t*.5),t4=Math.max(0,t4-e*3.2)}else fy.position.copy(m2);fy.lookAt(h2),fy.fov=V.lerp(fy.fov,54,Math.min(1,e*6)),fy.updateProjectionMatrix();return}let a=new U(Math.sin(n.yaw),0,Math.cos(n.yaw)),o=new U(-Math.cos(n.yaw),0,Math.sin(n.yaw));if(o2===`cockpit`&&!n.airborne){let t=x2.firstPersonOffset.clone();t.applyEuler(new yr(n.pitch,0,n.lean,`YXZ`)),t.applyAxisAngle(new U(0,1,0),n.yaw),fy.position.copy(n.position).add(t);let r=n.position.clone().addScaledVector(a,14).add(new U(0,(i?.55:1)-Math.sin(n.pitch)*14,0));fy.lookAt(r),fy.rotation.z+=n.lean*.28,fy.fov=V.lerp(fy.fov,72+Math.abs(n.speed)*.25,Math.min(1,e*6)),fy.updateProjectionMatrix();return}if(o2===`orbit`){let t=i?4.4:6.8,r=n.position.clone().add(new U(0,1,0));fy.position.set(r.x+Math.sin(l2)*Math.cos(u2)*t,r.y+Math.sin(u2)*t+.4,r.z+Math.cos(l2)*Math.cos(u2)*t),fy.lookAt(r),fy.fov=V.lerp(fy.fov,54,Math.min(1,e*6)),fy.updateProjectionMatrix();return}if(n.airborne){let t=n.position.clone().add(new U(-4.5,4.2,-7.8));m2.lerp(t,Math.min(1,e*6)),h2.lerp(n.position.clone().add(new U(0,.7,0)),Math.min(1,e*12)),fy.position.copy(m2),fy.lookAt(h2),fy.fov=V.lerp(fy.fov,66,Math.min(1,e*5)),fy.updateProjectionMatrix();return}let s=o2===`cinematic`,c=r.category===`boat`,l=r.category===`heli`,u=l?s?12.5:15.5:c?s?9.5:12.5:i?s?3.45:4.6:s?5.6:6.8,d=l?s?4.2:5.8:c?s?3.4:4.6:i?s?1.55:2.25:s?1.9:2.65,f=s?l||c?2.2:.85:0,p=n.position.clone().addScaledVector(a,-u).addScaledVector(o,f).add(new U(0,d,0)),m=n.position.clone().addScaledVector(a,9).add(new U(0,i?1.15:1.25,0));m2.lerp(p,Math.min(1,e*7.8)),h2.lerp(m,Math.min(1,e*10));let h=n.position.y+.7;if(m2.y<h&&(m2.y=h),t4>.005){let t=(Math.random()-.5)*t4*.9,n=(Math.random()-.5)*t4*.75;fy.position.set(m2.x+t,m2.y+n,m2.z+t*.6),t4=Math.max(0,t4-e*2.8)}else fy.position.copy(m2);fy.lookAt(h2);let g=56+Math.min(24,Math.abs(n.speed)*.28);fy.fov=V.lerp(fy.fov,g,Math.min(1,e*5)),fy.updateProjectionMatrix()}function vb(){let e=$.state;if(e.airborne||Q.active)return;let t=performance.now(),n=$.getSpec(),r=Math.sin(e.yaw)*e.speed,i=Math.cos(e.yaw)*e.speed;for(let a of xy.peers.values()){if(t-(E2.get(a.id)??0)<950||a.onFoot)continue;let o=_1(a.veh),s=a.pos.x-e.position.x,c=a.pos.z-e.position.z,l=(n.width+o.width)*.65+.75;if(Math.abs(e.position.y-a.pos.y)>(n.category===`heli`||o.category===`heli`?3.8:2.6))continue;let u=s*s+c*c;if(u>l*l)continue;let d=Math.sin(a.yaw)*a.speed,f=Math.cos(a.yaw)*a.speed,p=Math.max(.05,Math.sqrt(u)),m=s/p,h=c/p,g=r*m+i*h,_=-(d*m+f*h),v=r-d,y=i-f,b=Math.hypot(v,y);if(g<2.8||b<3.5)continue;E2.set(a.id,t);let x=m,S=h;if(b>4){x=x*.45+v/b*.55,S=S*.45+y/b*.55;let e=Math.hypot(x,S)||1;x/=e,S/=e}let C=V.clamp(Math.sqrt(n.mass/o.mass),.65,2.35),w=Math.max(b,g+Math.max(0,_)),T=V.clamp(w/15*C,.85,2.8),E=V.clamp(13+w*.95*C,15,56),D=V.clamp(11+w*.44*C,12,29),O=x*E,k=S*E,A=D,j=Math.random()<.5?1:-1,M=(5.5+T*4.5)*j,ee=(4+T*3.5)*-j,N=(6.5+T*5)*j,te=Math.round(V.clamp((18+w*.9)*C,16,75));xy.sendPlayerHit(a.id,a.name,O,A,k,M,ee,N,T,te);let P=new U().addVectors(e.position,a.pos).multiplyScalar(.5);Sy.spawnImpact(P,T),yy.playCrashImpact(T,!1),t4=Math.min(1.5,.45+T*.42),a.targetPos.x+=x*3.2,a.targetPos.y+=2.6,a.targetPos.z+=S*3.2,a.airborne=!0,u6(400,`撞飛 ${a.name}`),vy.addWantedStars(1),l6();let F=V.clamp(Math.sqrt(o.mass/n.mass),.45,2.2),ne=Math.round(V.clamp((6+w*.32)*F,5,42));if($.applyDamage(ne).justExploded){g6(`高速撞擊 ${a.name} 後耐久歸零爆炸！！`);return}F>1.35&&b>18?($.applyLaunchImpulse(-x*Math.min(28,b*.55*F),Math.min(18,8.5+b*.22*F),-S*Math.min(28,b*.55*F),-M*.7,-ee*.7,-N*.7),yy.playCrashImpact(T,!0)):e.speed*=.78}}function yb(e,t){let n=performance.now();for(let r of gy.intersections){let i=my.wrapS(r.s-7.8),a=my.signedDeltaS(i,e),o=my.signedDeltaS(i,t),s=a<0&&a>-30&&o>=0&&o<30,c=my.wrapS(r.s+7.8),l=my.signedDeltaS(c,e),u=my.signedDeltaS(c,t);(s||l>0&&l<30&&u<=0&&u>-30)&&r.phase===`red`&&n-(T2.get(r.id)??0)>8e3&&(T2.set(r.id,n),a6(`🚦 闖紅燈！${r.name}`,`warn`))}}function bb(){requestAnimationFrame(bb);let e=Math.min(fb.getDelta(),.05),t=fb.elapsedTime,n=Date.now();gy.update(n),hy.update(t,e);let r=Q.active?Q.pos:$.state.position,i=my.findClosest(r,$.state.s);_y.update(e,r,i.sample.s,i.lateralOffset);let a=cb(),o=$.state.s,s=$.getSpec();if(Cy)Q.rig.applyPose(`idle`,0,t);else{let n=!Q.active&&(s.category===`heli`||s.category===`boat`),c=vy.update(e,t,r,i.sample.s,n);if(yy.updatePoliceSiren(vy.policeChasingClose,t),c.rammedByPolice&&(Sy.spawnImpact(r,1.1),yy.playCrashImpact(.85,!1),t4=Math.max(t4,.85),Q.active?Q.receiveLocalHit(`淡水警網警車`,`警車衝撞`,22,6,4,6,!1,xy.nickname):$.applyDamage(20).justExploded?g6(`遭淡水警車圍捕撞爆！！`):a6(`🚓 遭台灣警車撞擊 -20 耐久！快甩掉警網！`,`warn`)),c.escapedStars>0&&(u6(c.escapedStars*500,`甩掉 ${c.escapedStars}★ 淡水警網逃脫成功！`),o6(`✅ 成功擺脫警網！`,1700)),Q.active)(e4=vy.findNearbyInteract(Q.pos,$.state.position,$.state.yaw,t2,n2,r2,_y.agents))?(T3.textContent=e4.label,T3.classList.remove(`hidden`)):T3.classList.add(`hidden`);else{let n=$.update(e,a,my,_y.agents,t);n.justExploded?g6(`耐久值歸零，當場炸成火球！！`):n.damageTaken>0&&(Sy.spawnImpact($.state.position,.7),yy.playCrashImpact(.65,!1),t4=Math.max(t4,.55),a6(`⚠️ 車體受損 -${n.damageTaken} HP`,`warn`),n.hitTraffic&&n.damageTaken>=18&&vy.addWantedStars(1)),n.landedBounce&&(Sy.spawnImpact($.state.position,.7),yy.playCrashImpact(.6,!1),t4=Math.max(t4,.65)),n.shouldRespawn&&($.repairFull(),vy.clearWanted(),x6(i2),a6(`🛠️ 載具修復完成，滿血重生！`,`ok`)),vb(),(s.category===`moto`||s.category===`car`)&&yb(o,$.state.s),s.category===`boat`&&Math.abs($.state.speed)>4.5&&!$.state.destroyed&&(hb+=e)>.06&&(hb=0,Sy.spawnWaterWake($.state.position,$.state.yaw));let r=$.state.hp/Math.max(1,$.state.maxHp);(r<.45||$.state.destroyed)&&(gb+=e)>(r<.22||$.state.destroyed?.07:.14)&&(gb=0,Sy.spawnDamagePuff($.state.position,r<.22||$.state.destroyed)),T3.classList.add(`hidden`)}let l=(ab.has(`KeyW`)||ab.has(`ArrowUp`)?1:0)-(ab.has(`KeyS`)||ab.has(`ArrowDown`)?1:0),u=(ab.has(`KeyD`)||ab.has(`ArrowRight`)?1:0)-(ab.has(`KeyA`)||ab.has(`ArrowLeft`)?1:0);Q.update(e,t,{forward:l,right:u,jump:ab.has(`Space`),block:ab.has(`KeyB`)||ab.has(`ShiftLeft`)||ab.has(`ShiftRight`),sprint:ab.has(`ShiftLeft`)||ab.has(`ShiftRight`)},xy.clientId,xy.nickname,xy.peers,g2),l6()}Sy.update(e);let c=$.state;if(x2.riderGroup&&!Cy&&(x2.riderGroup.visible=!Q.active&&(c.airborne||o2!==`cockpit`)),x2.root.position.copy(c.position),x2.root.rotation.set(0,c.yaw,0),x2.bodyGroup.rotation.set(c.pitch,0,c.lean),x2.mainRotor){let e=Cy?t*10:c.rotorAngle;x2.mainRotor.rotation.y=e,x2.tailRotor&&(x2.tailRotor.rotation.x=e*1.9)}x2.steeringGroup&&(x2.steeringGroup.rotation.y=c.steerAngle),x2.frontWheelSteerL&&x2.frontWheelSteerR&&(x2.frontWheelSteerL.rotation.y=c.steerAngle,x2.frontWheelSteerR.rotation.y=c.steerAngle);for(let e of x2.spinWheels)e.rotation.x=c.wheelSpin;for(let e of x2.brakeLights)e.emissiveIntensity=c.braking?3.8:.7;for(let e of x2.headlightMats)e.emissiveIntensity=c.lightsOn?2.6:.35;if(x2.headlightSpot&&(x2.headlightSpot.intensity=c.lightsOn?a2===`night`?95:28:0),yy.update(c.rpm,a.throttle,c.speed,c.hornOn,!Cy&&!Q.active),E6(!1),_b(e,t),xy.update(e,fy,r,!Cy),py.update(t,fy.position),!Cy){let t=Math.round(Math.abs(c.speed)*3.6);d4.textContent=String(t),f4.textContent=c.gear===0?`N`:c.gear===-1?`R`:String(c.gear);let l=Math.round(Math.abs(V.radToDeg(c.lean)));p4.textContent=c.airborne?`🚀 AIR`:`${l}°`,m4.textContent=`${Math.round(c.rpm).toLocaleString()} RPM`;let u=V.clamp((c.rpm-1200)/7200,0,1);b4.style.strokeDashoffset=String(310*(1-u)),b4.style.stroke=u>.85?`#ef4444`:u>.62?`#facc15`:`#fb923c`,x4.classList.toggle(`on`,c.lightsOn),S4.classList.toggle(`on`,a.steer>.2),C4.classList.toggle(`on`,a.steer<-.2),w4.classList.toggle(`on`,c.braking);let d=Math.max(0,Math.min(100,c.hp/Math.max(1,c.maxHp)*100));v4.style.width=`${d}%`,_4.textContent=c.destroyed?`💥 爆炸 (${Math.ceil(Math.max(0,c.respawnTimer))}s)`:`${Math.round(c.hp)} / ${c.maxHp}`,g4.classList.toggle(`warn`,d<60&&d>=30),g4.classList.toggle(`danger`,d<30);let f=my.getZoneAtS(i.sample.s);if(Q.active?(l4.textContent=`🚶 ${f.name}`,u4.textContent=`GTA 徒步模式 · 海拔 ${Math.round(Q.pos.y)}m`):s.category===`heli`?(l4.textContent=`🚁 淡水空域 · ${f.name}`,u4.textContent=`飛行高度 ${Math.round(c.position.y)}m · 升降速 ${c.velY>=0?`+`:``}${Math.round(c.velY)} m/s`):s.category===`boat`?(l4.textContent=`🚤 ${c.position.z>my.openSeaNorthZ?`台灣海峽外海海域`:`淡水河航道（可穿越雙大橋下）`}`,u4.textContent=`鄰近 ${f.name} · 吃水 0m`):(l4.textContent=f.name,u4.textContent=`${f.roadName} · 海拔 ${Math.round(c.position.y)}m`),S2===`countdown`){let e=C2-n,t=Math.ceil(e/1e3);t>0&&t!==pb&&(pb=t,o6(String(t),950)),e<=0&&(S2=`running`,pb=-1,w2=0,o6(`GO! 環河雙橋出發!`,1300)),s3.textContent=`00:00.00`}else if(S2===`running`){let e=my.signedDeltaS(o,c.s);Math.abs(e)<80&&(w2+=e);let t=n-C2;s3.textContent=c6(t);let r=my.totalLength-40;c3.textContent=`環河剩餘距離：${Math.max(0,Math.round(r-w2)).toLocaleString()} m`,w2>=r&&(S2=`idle`,document.getElementById(`btn-start-race`).classList.remove(`active`),o6(`🏁 雙橋環河完賽！${c6(t)}`,3600),u6(5e3,`14KM 環河賽冠軍獎金！`),xy.sendRaceFinish(t))}if(Q.active){let e=Q.getHudSnapshot(xy.nickname,xy.peers);d3.classList.toggle(`hidden`,!e.hasOpponent),p3.textContent=e.p1Name,m3.textContent=String(Math.round(e.p1Hp)),h3.style.width=`${Math.max(0,e.p1Hp)}%`,g3.textContent=e.p2Name,_3.textContent=e.p2IsAi?`CPU`:`2P`,v3.textContent=e.hasOpponent?String(Math.round(e.p2Hp)):`--`,y3.style.width=`${e.hasOpponent?Math.max(0,e.p2Hp):0}%`,b3.style.width=`${Math.round(e.p1Super)}%`,b3.classList.toggle(`ready`,e.p1Super>=100),x3.textContent=e.p1Super>=100?`MAX!`:`${Math.floor(e.p1Super)}%`,e.p1Combo>=2?(S3.classList.remove(`hidden`),C3.textContent=String(e.p1Combo)):S3.classList.add(`hidden`)}(mb+=e)>.8&&(mb=0,xy.peers.size>0&&rb()),by.render(r,Q.active?Q.yaw:c.yaw,gy,xy.peers)}uy.render(dy,fy)}bb();