var Bh=0,kl=1,zh=2;var yr=1,kh=2,zs=3,Gi=0,Ze=1,me=2,as=0,ks=1,Hl=2,Gl=3,Vl=4,Hh=5;var os=100,Gh=101,Vh=102,Wh=103,qh=104,Xh=200,Yh=201,Zh=202,$h=203,Wl=204,ql=205,Kh=206,Jh=207,jh=208,Qh=209,tu=210,eu=211,nu=212,iu=213,su=214,ga=0,xa=1,va=2,Ps=3,_a=4,ya=5,Ma=6,Sa=7,Xl=0,ru=1,au=2,hi=0,Yl=1,Zl=2,$l=3,Kl=4,Jl=5,jl=6,Ql=7;var tc=300,Ai=301,Vi=302,Mr=303,Sr=304,Is=1e3,si=1001,ba=1002,xe=1003,Ya=1004;var ec=1005;var Ye=1006,ou=1007;var ke=1008;var Cn=1009,nc=1010,ic=1011,Hs=1012,Za=1013,Pn=1014,Un=1015,Kn=1016,$a=1017,Ka=1018,ls=1020,sc=35902,rc=35899,ac=1021,oc=1022,In=1023,ai=1026,ui=1027,lc=1028,Ja=1029,Wi=1030,ja=1031;var Qa=1033,br=33776,wr=33777,Er=33778,Tr=33779,to=35840,eo=35841,no=35842,io=35843,so=36196,ro=37492,ao=37496,oo=37488,lo=37489,Ar=37490,co=37491,ho=37808,uo=37809,fo=37810,po=37811,mo=37812,go=37813,xo=37814,vo=37815,_o=37816,yo=37817,Mo=37818,So=37819,bo=37820,wo=37821,Eo=36492,To=36494,Ao=36495,Ro=36283,Co=36284,Rr=36285,Po=36286;var ir=2300,wa=2301,pa=2302,Dl=2303,Nl=2400,Fl=2401,Ul=2402;var lu=3200;var cc=0,cu=1,Ue="",En="srgb",is="srgb-linear",sr="linear",le="srgb";var ma=7680;var hu=519,uu=512,du=513,fu=514,hc=515,pu=516,mu=517,uc=518,dc=519,fc=35044;var pc="300 es",Fn=2e3,rr=2001;function $d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kd.Float16Array=Float16Array);function Jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gu(){let i=ar("canvas");return i.style.display="block",i}var uh={},Ls=null;function or(...i){let t="THREE."+i.shift();Ls?Ls("log",t,...i):console.log(t,...i)}function xu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=xu(i);let t="THREE."+i.shift();if(Ls)Ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=xu(i);let t="THREE."+i.shift();if(Ls)Ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ri(...i){let t=i.join(" ");t in uh||(uh[t]=!0,Bt(...i))}function vu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _u={[ga]:ga,[va]:Ma,[_a]:_a,[Ps]:ya,[xa]:xa,[Ma]:va,[Sa]:Sa,[ya]:Ps},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hl=Math.PI/180,Ea=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function jd(i,t){return(i%t+t)%t}function ul(i,t,e){return(1-e)*i+e*t}function Io(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Lo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Mu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Lo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _c=class _c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_c.prototype.isVector2=!0;var Gt=_c,li=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let h=n[s+0],l=n[s+1],c=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||h!==u||l!==p||c!==g){let f=h*u+l*p+c*g+d*x;f<0&&(u=-u,p=-p,g=-g,x=-x,f=-f);let m=1-o;if(f<.9995){let _=Math.acos(f),y=Math.sin(_);m=Math.sin(m*_)/y,o=Math.sin(o*_)/y,h=h*m+u*o,l=l*m+p*o,c=c*m+g*o,d=d*m+x*o}else{h=h*m+u*o,l=l*m+p*o,c=c*m+g*o,d=d*m+x*o;let _=1/Math.sqrt(h*h+l*l+c*c+d*d);h*=_,l*=_,c*=_,d*=_}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],h=n[s+1],l=n[s+2],c=n[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+c*d+h*p-l*u,t[e+1]=h*g+c*u+l*d-o*p,t[e+2]=l*g+c*p+o*u-h*d,t[e+3]=c*g-o*d-h*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,l=o(n/2),c=o(s/2),d=o(r/2),u=h(n/2),p=h(s/2),g=h(r/2);switch(a){case"XYZ":this._x=u*c*d+l*p*g,this._y=l*p*d-u*c*g,this._z=l*c*g+u*p*d,this._w=l*c*d-u*p*g;break;case"YXZ":this._x=u*c*d+l*p*g,this._y=l*p*d-u*c*g,this._z=l*c*g-u*p*d,this._w=l*c*d+u*p*g;break;case"ZXY":this._x=u*c*d-l*p*g,this._y=l*p*d+u*c*g,this._z=l*c*g+u*p*d,this._w=l*c*d-u*p*g;break;case"ZYX":this._x=u*c*d-l*p*g,this._y=l*p*d+u*c*g,this._z=l*c*g-u*p*d,this._w=l*c*d+u*p*g;break;case"YZX":this._x=u*c*d+l*p*g,this._y=l*p*d+u*c*g,this._z=l*c*g-u*p*d,this._w=l*c*d-u*p*g;break;case"XZY":this._x=u*c*d-l*p*g,this._y=l*p*d-u*c*g,this._z=l*c*g+u*p*d,this._w=l*c*d+u*p*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],h=e[9],l=e[2],c=e[6],d=e[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(c-h)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(c-h)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(h+c)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(h+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,h=e._y,l=e._z,c=e._w;return this._x=n*c+a*o+s*l-r*h,this._y=s*c+a*h+r*o-n*l,this._z=r*c+a*l+n*h-s*o,this._w=a*c-n*o-s*h-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let h=1-e;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);h=Math.sin(h*l)/c,e=Math.sin(e*l)/c,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yc=class yc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,h=t.w,l=2*(a*s-o*n),c=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+h*l+a*d-o*c,this.y=n+h*c+o*l-r*d,this.z=s+h*d+r*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yc.prototype.isVector3=!0;var q=yc,dl=new q,dh=new li,Mc=class Mc{constructor(t,e,n,s,r,a,o,h,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,l)}set(t,e,n,s,r,a,o,h,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=h,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],h=n[6],l=n[1],c=n[4],d=n[7],u=n[2],p=n[5],g=n[8],x=s[0],f=s[3],m=s[6],_=s[1],y=s[4],b=s[7],w=s[2],M=s[5],v=s[8];return r[0]=a*x+o*_+h*w,r[3]=a*f+o*y+h*M,r[6]=a*m+o*b+h*v,r[1]=l*x+c*_+d*w,r[4]=l*f+c*y+d*M,r[7]=l*m+c*b+d*v,r[2]=u*x+p*_+g*w,r[5]=u*f+p*y+g*M,r[8]=u*m+p*b+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8];return e*a*c-e*o*l-n*r*c+n*o*h+s*r*l-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],d=c*a-o*l,u=o*h-c*r,p=l*r-a*h,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*l-c*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(c*e-s*h)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*h-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*a+l*o)+a+t,-s*l,s*h,-s*(-l*a+h*o)+o+e,0,0,1),this}scale(t,e){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fl.makeScale(t,e)),this}rotate(t){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fl.makeRotation(-t)),this}translate(t,e){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Mc.prototype.isMatrix3=!0;var zt=Mc,fl=new zt,fh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){let i={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ue?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[is]:{primaries:t,whitePoint:n,transfer:sr,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:n,transfer:le,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var $t=Qd();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,Ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=ar("canvas")),gs.width=t.width,gs.height=t.height;let s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tf=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pl(s[a].image)):r.push(pl(s[a]))}else r=pl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var ef=0,ml=new q,ln=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=si,s=si,r=Ye,a=ke,o=In,h=Cn,l=i.DEFAULT_ANISOTROPY,c=Ue){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=cs(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=tc;ln.DEFAULT_ANISOTROPY=1;var Sc=class Sc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,l=h[0],c=h[4],d=h[8],u=h[1],p=h[5],g=h[9],x=h[2],f=h[6],m=h[10];if(Math.abs(c-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,b=(p+1)/2,w=(m+1)/2,M=(c+u)/4,v=(d+x)/4,S=(g+f)/4;return y>b&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=v/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((f-g)*(f-g)+(d-x)*(d-x)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(d-x)/_,this.z=(u-c)/_,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sc.prototype.isVector4=!0;var Wt=Sc,Aa=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Wt(0,0,t,e),this.scissorTest=!1,this.viewport=new Wt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],h=o.images?o.images[0]:o.image;h.width=t,h.height=e,h.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lr=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xa=class Xa{constructor(t,e,n,s,r,a,o,h,l,c,d,u,p,g,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,l,c,d,u,p,g,x,f)}set(t,e,n,s,r,a,o,h,l,c,d,u,p,g,x,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=h,m[2]=l,m[6]=c,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),a=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),l=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*c,p=a*d,g=o*c,x=o*d;e[0]=h*c,e[4]=-h*d,e[8]=l,e[1]=p+g*l,e[5]=u-x*l,e[9]=-o*h,e[2]=x-u*l,e[6]=g+p*l,e[10]=a*h}else if(t.order==="YXZ"){let u=h*c,p=h*d,g=l*c,x=l*d;e[0]=u+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=p*o-g,e[6]=x+u*o,e[10]=a*h}else if(t.order==="ZXY"){let u=h*c,p=h*d,g=l*c,x=l*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*c,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let u=a*c,p=a*d,g=o*c,x=o*d;e[0]=h*c,e[4]=g*l-p,e[8]=u*l+x,e[1]=h*d,e[5]=x*l+u,e[9]=p*l-g,e[2]=-l,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let u=a*h,p=a*l,g=o*h,x=o*l;e[0]=h*c,e[4]=x-u*d,e[8]=g*d+p,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-l*c,e[6]=p*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*h,p=a*l,g=o*h,x=o*l;e[0]=h*c,e[4]=-d,e[8]=l*c,e[1]=u*d+x,e[5]=a*c,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*c,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nf,t,sf)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Li.crossVectors(n,bn),Li.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Li.crossVectors(n,bn)),Li.normalize(),Hr.crossVectors(bn,Li),s[0]=Li.x,s[4]=Hr.x,s[8]=bn.x,s[1]=Li.y,s[5]=Hr.y,s[9]=bn.y,s[2]=Li.z,s[6]=Hr.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],h=n[8],l=n[12],c=n[1],d=n[5],u=n[9],p=n[13],g=n[2],x=n[6],f=n[10],m=n[14],_=n[3],y=n[7],b=n[11],w=n[15],M=s[0],v=s[4],S=s[8],L=s[12],P=s[1],E=s[5],I=s[9],A=s[13],F=s[2],D=s[6],U=s[10],O=s[14],W=s[3],H=s[7],V=s[11],K=s[15];return r[0]=a*M+o*P+h*F+l*W,r[4]=a*v+o*E+h*D+l*H,r[8]=a*S+o*I+h*U+l*V,r[12]=a*L+o*A+h*O+l*K,r[1]=c*M+d*P+u*F+p*W,r[5]=c*v+d*E+u*D+p*H,r[9]=c*S+d*I+u*U+p*V,r[13]=c*L+d*A+u*O+p*K,r[2]=g*M+x*P+f*F+m*W,r[6]=g*v+x*E+f*D+m*H,r[10]=g*S+x*I+f*U+m*V,r[14]=g*L+x*A+f*O+m*K,r[3]=_*M+y*P+b*F+w*W,r[7]=_*v+y*E+b*D+w*H,r[11]=_*S+y*I+b*U+w*V,r[15]=_*L+y*A+b*O+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],h=t[9],l=t[13],c=t[2],d=t[6],u=t[10],p=t[14],g=t[3],x=t[7],f=t[11],m=t[15],_=h*p-l*u,y=o*p-l*d,b=o*u-h*d,w=a*p-l*c,M=a*u-h*c,v=a*d-o*c;return e*(x*_-f*y+m*b)-n*(g*_-f*w+m*M)+s*(g*y-x*w+m*v)-r*(g*b-x*M+f*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],h=t[2],l=t[6],c=t[10];return e*(a*c-o*l)-n*(r*c-o*h)+s*(r*l-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],d=t[9],u=t[10],p=t[11],g=t[12],x=t[13],f=t[14],m=t[15],_=e*o-n*a,y=e*h-s*a,b=e*l-r*a,w=n*h-s*o,M=n*l-r*o,v=s*l-r*h,S=c*x-d*g,L=c*f-u*g,P=c*m-p*g,E=d*f-u*x,I=d*m-p*x,A=u*m-p*f,F=_*A-y*I+b*E+w*P-M*L+v*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/F;return t[0]=(o*A-h*I+l*E)*D,t[1]=(s*I-n*A-r*E)*D,t[2]=(x*v-f*M+m*w)*D,t[3]=(u*M-d*v-p*w)*D,t[4]=(h*P-a*A-l*L)*D,t[5]=(e*A-s*P+r*L)*D,t[6]=(f*b-g*v-m*y)*D,t[7]=(c*v-u*b+p*y)*D,t[8]=(a*I-o*P+l*S)*D,t[9]=(n*P-e*I-r*S)*D,t[10]=(g*M-x*b+m*_)*D,t[11]=(d*b-c*M-p*_)*D,t[12]=(o*L-a*E-h*S)*D,t[13]=(e*E-n*L+s*S)*D,t[14]=(x*y-g*w-f*_)*D,t[15]=(c*w-d*y+u*_)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,h=t.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-s*h,l*h+s*o,0,l*o+s*h,c*o+n,c*h-s*a,0,l*h-s*o,c*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,l=r+r,c=a+a,d=o+o,u=r*l,p=r*c,g=r*d,x=a*c,f=a*d,m=o*d,_=h*l,y=h*c,b=h*d,w=n.x,M=n.y,v=n.z;return s[0]=(1-(x+m))*w,s[1]=(p+b)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(u+m))*M,s[6]=(f+_)*M,s[7]=0,s[8]=(g+y)*v,s[9]=(f-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),h=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let l=1/a,c=1/o,d=1/h;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=c,Hn.elements[5]*=c,Hn.elements[6]*=c,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=h,this}makePerspective(t,e,n,s,r,a,o=Fn,h=!1){let l=this.elements,c=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(h)g=r/(a-r),x=a*r/(a-r);else if(o===Fn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===rr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn,h=!1){let l=this.elements,c=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(h)g=1/(a-r),x=a/(a-r);else if(o===Fn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===rr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Xa.prototype.isMatrix4=!0;var se=Xa,xs=new q,Hn=new se,nf=new q(0,0,0),sf=new q(1,1,1),Li=new q,Hr=new q,bn=new q,mh=new se,gh=new li,ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],h=s[1],l=s[5],c=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rf=0,xh=new q,vs=new li,yi=new se,Gr=new q,Qs=new q,af=new q,of=new li,vh=new q(1,0,0),_h=new q(0,1,0),yh=new q(0,0,1),Mh={type:"added"},lf={type:"removed"},_s={type:"childadded",child:null},gl={type:"childremoved",child:null},xl=!0,vl=!0,Xn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new ci,n=new li,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new zt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=xl,this.matrixWorldAutoUpdate=vl,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(vh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(yh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gr.copy(t):Gr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Qs,Gr,this.up):yi.lookAt(Gr,Qs,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(yi),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mh),_s.child=t,this.dispatchEvent(_s),_s.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lf),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mh),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let d=h[l];r(t.shapes,d)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(t.materials,this.material[h]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),l=a(t.textures),c=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vl=t}};Xn.DEFAULT_UP=new q(0,1,0);var Yt=class extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cf={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),m=this._getHandJoint(l,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=c.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cf)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function _l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=jd(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_l(a,r,t+1/3),this.g=_l(a,r,t),this.b=_l(a,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=En){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let n=Su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return $t.workingToColorSpace(en.copy(this),t),Math.round(Jt(en.r*255,0,255))*65536+Math.round(Jt(en.g*255,0,255))*256+Math.round(Jt(en.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,l,c=(o+a)/2;if(o===a)h=0,l=0;else{let d=a-o;switch(l=c<=.5?d/(a+o):d/(2-a-o),a){case n:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-n)/d+2;break;case r:h=(n-s)/d+4;break}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=En){$t.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==En?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(ji),Gn.s===0&&(Gn.h=ji.h),ji.s===0&&(ji.h=Gn.h);let n=ul(Gn.h,ji.h,e),s=ul(Gn.s,ji.s,e),r=ul(Gn.l,ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Qt;Qt.NAMES=Su;var Ti=class extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new q,Mi=new q,yl=new q,Si=new q,ys=new q,Ms=new q,Sh=new q,Ml=new q,Sl=new q,bl=new q,wl=new Wt,El=new Wt,Tl=new Wt,hr=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),Mi.subVectors(n,e),yl.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(Mi),h=Vn.dot(yl),l=Mi.dot(Mi),c=Mi.dot(yl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*h-o*c)*u,g=(a*c-o*h)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,a,o,h){return this.getBarycoord(t,e,n,s,Si)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Si.x),h.addScaledVector(a,Si.y),h.addScaledVector(o,Si.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return wl.setScalar(0),El.setScalar(0),Tl.setScalar(0),wl.fromBufferAttribute(t,e),El.fromBufferAttribute(t,n),Tl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(wl,r.x),a.addScaledVector(El,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),Mi.subVectors(t,e),Vn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Vn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,n),Ms.subVectors(r,n),Ml.subVectors(t,n);let h=ys.dot(Ml),l=Ms.dot(Ml);if(h<=0&&l<=0)return e.copy(n);Sl.subVectors(t,s);let c=ys.dot(Sl),d=Ms.dot(Sl);if(c>=0&&d<=c)return e.copy(s);let u=h*d-c*l;if(u<=0&&h>=0&&c<=0&&h-c>0)return a=h/(h-c),e.copy(n).addScaledVector(ys,a);bl.subVectors(t,r);let p=ys.dot(bl),g=Ms.dot(bl);if(g>=0&&p<=g)return e.copy(r);let x=p*l-h*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ms,o);let f=c*g-p*d;if(f<=0&&d-c>=0&&p-g>=0)return Sh.subVectors(r,s),o=(d-c)/(d-c+(p-g)),e.copy(s).addScaledVector(Sh,o);let m=1/(f+x+u);return a=x*m,o=u*m,e.copy(n).addScaledVector(ys,a).addScaledVector(Ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ui=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(tr),Wr.subVectors(this.max,tr),Ss.subVectors(t.a,tr),bs.subVectors(t.b,tr),ws.subVectors(t.c,tr),!Al(hf,Ss,bs,ws,Wr)))return!1;Di.subVectors(bs,Ss),Ni.subVectors(ws,bs),Qi.subVectors(Ss,ws);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-Qi.z,Qi.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,Qi.z,0,-Qi.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-Qi.y,Qi.x,0];return Al(e,Ss,bs,ws,Wr)?(qr.crossVectors(Di,Ni),e=[qr.x,qr.y,qr.z],Al(e,Ss,bs,ws,Wr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bi=[new q,new q,new q,new q,new q,new q,new q,new q],Wn=new q,Vr=new Ui,Ss=new q,bs=new q,ws=new q,Di=new q,Ni=new q,Qi=new q,tr=new q,Wr=new q,qr=new q,ts=new q,hf=[1,0,0,0,1,0,0,0,1];function Al(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),h=t.dot(ts),l=e.dot(ts),c=n.dot(ts);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var Fe=new q,Xr=new Gt,uf=0,we=class extends oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Lo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mu(t,this.array)}};var ur=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var dr=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},df=new Ui,er=new q,Rl=new q,Tn=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):df.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(Rl)),this.expandByPoint(er.copy(t.center).sub(Rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ff=0,Nn=new se,Cl=new Xn,Es=new q,wn=new Ui,nr=new Ui,ni=new q,Yr=new q,Zr=new q,Ie=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?dr:ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Cl.lookAt(t),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yr.addVectors(this.boundingBox.min,wn.min),Zr.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Yr),this.boundingBox.expandByPoint(Zr)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yr.addVectors(wn.min,nr.min),Zr.addVectors(wn.max,nr.max),wn.expandByPoint(Yr),wn.expandByPoint(Zr)):(wn.expandByPoint(nr.min),wn.expandByPoint(nr.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ni.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ni));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)ni.fromBufferAttribute(o,l),h&&(Es.fromBufferAttribute(t,l),ni.add(Es)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],h=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new q,h[L]=new q;let c=new q,d=new q,u=new q,p=new Gt,g=new Gt,x=new Gt,f=new q,m=new q;function _(L,P,E){l[L]=l[P]=l[E]=1,c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,E),p.fromBufferAttribute(r,L),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,E),d.sub(c),u.sub(c),g.sub(p),x.sub(p);let I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(f.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(I),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(I),o[L].add(f),o[P].add(f),o[E].add(f),h[L].add(m),h[P].add(m),h[E].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,P=y.length;L<P;++L){let E=y[L],I=E.start,A=E.count;for(let F=I,D=Math.min(t.count,I+A);F<D;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new q,w=new q,M=new q,v=new q;function S(L){M.fromBufferAttribute(s,L),v.copy(M);let P=o[L];b.copy(P),b.sub(M.multiplyScalar(M.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),w.crossVectors(v,P);let I=w.dot(h[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,I)}for(let L=0,P=n.count;L<P;++L)l[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,h=new q,l=new q,c=new q,d=new q;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(n,g),h.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),o.add(c),h.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ni.fromBufferAttribute(t,e),ni.normalize(),t.setXYZ(e,ni.x,ni.y,ni.z)}toNonIndexed(){function t(o,h){let l=o.array,c=o.itemSize,d=o.normalized,u=new l.constructor(h.length*c),p=0,g=0;for(let x=0,f=h.length;x<f;x++){o.isInterleavedBufferAttribute?p=h[x]*o.data.stride+o.offset:p=h[x]*c;for(let m=0;m<c;m++)u[g++]=l[p++]}return new we(u,c,d)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],l=t(h,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let h=[],l=r[o];for(let c=0,d=l.length;c<d;c++){let u=l[c],p=t(u,n);h.push(p)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let l=n[h];t.data.attributes[h]=l.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];c.push(p.toJSON(t.data))}c.length>0&&(s[h]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],d=r[l];for(let u=0,p=d.length;u<p;u++)c.push(d[u].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fc,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var an=new q,Fs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Lo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){or("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){or("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mu(t,this.data.array)}},Pl=new q,pf=new q,mf=new zt,qn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pl.subVectors(n,e).cross(pf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mf.getNormalMatrix(t),s=this.coplanarPoint(Pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gf=0,Oi=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=ks,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=ql,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var wi=new q,Il=new q,$r=new q,Kr=new q,pr=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Il.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),Kr.copy(this.origin).sub(Il);let r=t.distanceTo(e)*.5,a=-this.direction.dot($r),o=Kr.dot(this.direction),h=-Kr.dot($r),l=Kr.lengthSq(),c=Math.abs(1-a*a),d,u,p,g;if(c>0)if(d=a*h-o,u=a*o-h,g=r*c,d>=0)if(u>=-g)if(u<=g){let x=1/c;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*h)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*h)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*h)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-h),r),p=-d*d+u*(u+2*h)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-h),r),p=u*(u+2*h)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-h),r),p=-d*d+u*(u+2*h)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Il).addScaledVector($r,u),p}intersectSphere(t,e){if(t.radius<0)return null;wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,h,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,h=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,h=(t.min.z-u.z)*d),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,h=o.x,l=o.y,c=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,g=e.x-a.x,x=e.y-a.y,f=e.z-a.z,m=n.x-a.x,_=n.y-a.y,y=n.z-a.z,b=Math.abs(h),w=Math.abs(l),M=Math.abs(c),v,S,L,P,E,I,A,F,D,U,O,W;if(b>=w&&b>=M?(L=h,I=d,D=g,W=m,h>=0?(v=l,S=c,P=u,E=p,A=x,F=f,U=_,O=y):(v=c,S=l,P=p,E=u,A=f,F=x,U=y,O=_)):w>=M?(L=l,I=u,D=x,W=_,l>=0?(v=c,S=h,P=p,E=d,A=f,F=g,U=y,O=m):(v=h,S=c,P=d,E=p,A=g,F=f,U=m,O=y)):(L=c,I=p,D=f,W=y,c>=0?(v=h,S=l,P=d,E=u,A=g,F=x,U=m,O=_):(v=l,S=h,P=u,E=d,A=x,F=g,U=_,O=m)),L===0)return null;let H=v/L,V=S/L,K=1/L,st=P-H*I,bt=E-V*I,X=A-H*D,et=F-V*D,lt=U-H*W,St=O-V*W,ft=lt*et-St*X,Lt=st*St-bt*lt,_e=X*bt-et*st;if(s){if(ft<0||Lt<0||_e<0)return null}else if((ft<0||Lt<0||_e<0)&&(ft>0||Lt>0||_e>0))return null;let Pt=ft+Lt+_e;if(Pt===0)return null;let ne=K*(ft*I+Lt*D+_e*W);return(Pt>0?ne<0:ne>0)?null:this.at(ne/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ca=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wh=new se,es=new pr,Jr=new Tn,Eh=new q,jr=new q,Qr=new q,ta=new q,Th=new q,Ah=new q,Rh=new q,ea=new Gt,na=new Gt,ia=new Gt,Ll=new Wt,sa=new Wt,Ch=new q,ra=new q,kt=class extends Xn{constructor(t=new Ie,e=new Ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let h=this.morphTargetInfluences;if(a&&h){sa.setScalar(0);for(let l=0,c=a.length;l<c;l++){let d=h[l];d!==0&&(Ll.fromBufferAttribute(a[l],e),o?sa.addScaledVector(Ll,d):sa.addScaledVector(Ll.sub(n),d))}n.add(sa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Jr.containsPoint(es.origin)===!1&&(es.intersectSphere(Jr,Eh)===null||es.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(wh.copy(r).invert(),es.copy(t.ray).applyMatrix4(wh),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let f=u[g],m=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let b=_,w=y;b<w;b+=3){let M=o.getX(b),v=o.getX(b+1),S=o.getX(b+2);s=aa(this,m,t,n,l,c,d,M,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let _=o.getX(f),y=o.getX(f+1),b=o.getX(f+2);s=aa(this,a,t,n,l,c,d,_,y,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let f=u[g],m=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(h.count,Math.min(f.start+f.count,p.start+p.count));for(let b=_,w=y;b<w;b+=3){let M=b,v=b+1,S=b+2;s=aa(this,m,t,n,l,c,d,M,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(h.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let _=f,y=f+1,b=f+2;s=aa(this,a,t,n,l,c,d,_,y,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function xf(i,t,e,n,s,r,a,o){let h;if(t.side===Ze?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,t.side===Gi,o),h===null)return null;ra.copy(o),ra.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ra);return l<e.near||l>e.far?null:{distance:l,point:ra.clone(),object:i}}function aa(i,t,e,n,s,r,a,o,h,l){i.getVertexAttribute("position",o,jr),i.getVertexAttribute("position",h,Qr),i.getVertexAttribute("position",l,ta);let c=xf(i,t,e,n,jr,Qr,ta,Ch);if(c){let d=new q;hr.getBarycoord(Ch,jr,Qr,ta,d),s&&(i.getVertexAttribute("uv",o,ea),i.getVertexAttribute("uv",h,na),i.getVertexAttribute("uv",l,ia),c.uv=new Gt().addScaledVector(ea,d.x).addScaledVector(na,d.y).addScaledVector(ia,d.z)),r&&(i.getVertexAttribute("uv1",o,ea),i.getVertexAttribute("uv1",h,na),i.getVertexAttribute("uv1",l,ia),c.uv1=new Gt().addScaledVector(ea,d.x).addScaledVector(na,d.y).addScaledVector(ia,d.z)),a&&(i.getVertexAttribute("normal",o,Th),i.getVertexAttribute("normal",h,Ah),i.getVertexAttribute("normal",l,Rh),c.normal=new q().addScaledVector(Th,d.x).addScaledVector(Ah,d.y).addScaledVector(Rh,d.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:h,c:l,normal:new q,materialIndex:0};hr.getNormal(jr,Qr,ta,u.normal),c.face=u,c.barycoord=d}return c}var Us=class extends ln{constructor(t=null,e=1,n=1,s,r,a,o,h,l=xe,c=xe,d,u){super(null,a,o,h,l,c,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ns=new Tn,vf=new Gt(.5,.5),oa=new q,ss=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],h=r[2],l=r[3],c=r[4],d=r[5],u=r[6],p=r[7],g=r[8],x=r[9],f=r[10],m=r[11],_=r[12],y=r[13],b=r[14],w=r[15];if(s[0].setComponents(l-a,p-c,m-g,w-_).normalize(),s[1].setComponents(l+a,p+c,m+g,w+_).normalize(),s[2].setComponents(l+o,p+d,m+x,w+y).normalize(),s[3].setComponents(l-o,p-d,m-x,w-y).normalize(),n)s[4].setComponents(h,u,f,b).normalize(),s[5].setComponents(l-h,p-u,m-f,w-b).normalize();else if(s[4].setComponents(l-h,p-u,m-f,w-b).normalize(),e===Fn)s[5].setComponents(l+h,p+u,m+f,w+b).normalize();else if(e===rr)s[5].setComponents(h,u,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=vf.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ph=new se,Pa=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ph.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(Ph,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ia=class extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ih=new se,Ol=new pr,la=new Tn,ca=new q,rs=class extends Xn{constructor(t=new Ie,e=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=r,t.ray.intersectsSphere(la)===!1)return;Ih.copy(s).invert(),Ol.copy(t.ray).applyMatrix4(Ih);let o=r/s.getMaxScaleOnAxis(),h=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=u,x=p;g<x;g++){let f=l.getX(g);ca.fromBufferAttribute(d,f),Lh(ca,f,h,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,x=p;g<x;g++)ca.fromBufferAttribute(d,g),Lh(ca,g,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lh(i,t,e,n,s,r,a){let o=Ol.distanceSqToPoint(i);if(o<e){let h=new q;Ol.closestPointToPoint(i,h),h.applyMatrix4(n);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var mr=class extends ln{constructor(t=[],e=Ai,n,s,r,a,o,h,l,c){super(t,e,n,s,r,a,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xn=class extends ln{constructor(t,e,n,s,r,a,o,h,l){super(t,e,n,s,r,a,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends ln{constructor(t,e,n=Pn,s,r,a,o=xe,h=xe,l,c=ai,d=1){if(c!==ai&&c!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,h,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gr=class extends Yn{constructor(t,e=Pn,n=Ai,s,r,a=xe,o=xe,h,l=ai){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,h,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xr=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bi=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],l=[],c=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(d,2));function g(x,f,m,_,y,b,w,M,v,S,L){let P=b/v,E=w/S,I=b/2,A=w/2,F=M/2,D=v+1,U=S+1,O=0,W=0,H=new q;for(let V=0;V<U;V++){let K=V*E-A;for(let st=0;st<D;st++){let bt=st*P-I;H[x]=bt*_,H[f]=K*y,H[m]=F,l.push(H.x,H.y,H.z),H[x]=0,H[f]=0,H[m]=M>0?1:-1,c.push(H.x,H.y,H.z),d.push(st/v),d.push(1-V/S),O+=1}}for(let V=0;V<S;V++)for(let K=0;K<v;K++){let st=u+K+D*V,bt=u+K+D*(V+1),X=u+(K+1)+D*(V+1),et=u+(K+1)+D*V;h.push(st,bt,et),h.push(bt,X,et),W+=6}o.addGroup(p,W,L),p+=W,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zn=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),h=Math.floor(s),l=o+1,c=h+1,d=t/o,u=e/h,p=[],g=[],x=[],f=[];for(let m=0;m<c;m++){let _=m*u-a;for(let y=0;y<l;y++){let b=y*d-r;g.push(b,-_,0),x.push(0,0,1),f.push(y/o),f.push(1-m/h)}}for(let m=0;m<h;m++)for(let _=0;_<o;_++){let y=_+l*m,b=_+l*(m+1),w=_+1+l*(m+1),M=_+1+l*m;p.push(y,b,M),p.push(b,w,M)}this.setIndex(p),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Dh(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _f(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var bu={clone:hs,merge:nn},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=_f(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},La=class extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Da=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Na=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fl:r=t,o=2*e-n;break;case Ul:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Fl:a=t,h=2*n-e;break;case Ul:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(h-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,f=x*g,m=-u*f+2*u*x-u*g,_=(1+u)*f+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-p)*f+(1.5+p)*x+.5*g,b=p*f-p*x;for(let w=0;w!==o;++w)r[w]=m*a[c+w]+_*a[l+w]+y*a[h+w]+b*a[d+w];return r}},Ua=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=(n-e)/(s-e),d=1-c;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[h+u]*c;return r}},Oa=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ba=class extends zi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this.inTangents,d=this.outTangents;if(!c||!d){let g=(n-e)/(s-e),x=1-g;for(let f=0;f!==o;++f)r[f]=a[l+f]*x+a[h+f]*g;return r}let u=o*2,p=t-1;for(let g=0;g!==o;++g){let x=a[l+g],f=a[h+g],m=p*u+g*2,_=d[m],y=d[m+1],b=t*u+g*2,w=c[b],M=c[b+1],v=bf(n,e,_,w,s);r[g]=wu(v,x,y,M,f)}return r}};function wu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Sf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function bf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=wu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let h=Sf(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-o/h))}return r}var Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ha(t.settings)&&(n.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ba(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ir:e=this.InterpolantFactoryMethodDiscrete;break;case wa:e=this.InterpolantFactoryMethodLinear;break;case pa:e=this.InterpolantFactoryMethodSmooth;break;case Dl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ha(this.settings)&&(Nh(this.settings.inTangents,t),Nh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ha(this.settings)&&(Fh(this.settings.inTangents,t),Fh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){Ut("KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){Ut("KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(s!==void 0&&Jd(s))for(let o=0,h=s.length;o!==h;++o){let l=s[o];if(isNaN(l)){Ut("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(s)h=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[p+g]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,h=a*n,l=0;l!==n;++l)e[h+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=wa;var ki=class extends Rn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=ir;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="color";var ka=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="number";var Ha=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-e)/(s-e),l=t*o;for(let c=l+o;l!==c;l+=4)li.slerpFlat(r,0,a,l-o,a,l,h);return r}},vr=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=ir;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="vector";var Va=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);return d!==-1&&l.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Eu=new Va,Wa=class{constructor(t){this.manager=t!==void 0?t:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=new q,da=new li,ii=new q,_r=class extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ua,da,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ua,da,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new q,Uh=new Gt,Oh=new Gt,on=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Uh,Oh),e.subVectors(Oh,Uh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/l,s*=a.width/h,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Os=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var $n=class extends Ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var As=-90,Rs=1,Bs=class extends Xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(As,Rs,t,e);s.layers=this.layers,this.add(s);let r=new on(As,Rs,t,e);r.layers=this.layers,this.add(r);let a=new on(As,Rs,t,e);a.layers=this.layers,this.add(a);let o=new on(As,Rs,t,e);o.layers=this.layers,this.add(o);let h=new on(As,Rs,t,e);h.layers=this.layers,this.add(h);let l=new on(As,Rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,h]=e;for(let l of e)this.remove(l);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,l,c]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qa=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gc="\\[\\]\\.:\\/",wf=new RegExp("["+gc+"]","g"),xc="[^"+gc+"]",Ef="[^"+gc.replace("\\.","")+"]",Tf=/((?:WC+[\/:])*)/.source.replace("WC",xc),Af=/(WCOD+)?/.source.replace("WCOD",Ef),Rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),Cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),Pf=new RegExp("^"+Tf+Af+Rf+Cf+"$"),If=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Bl=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wf,"")}static parseTrackName(t){let e=Pf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);If.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=n(o.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(e.objectIndex)||fa.includes(s)||fa.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Bl;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m1=new Float32Array(1);var bc=class bc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};bc.prototype.isMatrix2=!0;var zl=bc;function vc(i,t,e,n){let s=Lf(n);switch(e){case ac:return i*t;case lc:return i*t/s.components*s.byteLength;case Ja:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case ja:return i*t*2/s.components*s.byteLength;case oc:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case Qa:return i*t*4/s.components*s.byteLength;case br:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:case io:return Math.max(i,16)*Math.max(t,8)/4;case to:case no:return Math.max(i,8)*Math.max(t,8)/2;case so:case ro:case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case Ar:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Eo:case To:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ro:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rr:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lf(i){switch(i){case Cn:case nc:return{byteLength:1,components:1};case Hs:case ic:case Kn:return{byteLength:2,components:1};case $a:case Ka:return{byteLength:2,components:4};case Pn:case Za:case Un:return{byteLength:4,components:1};case sc:case rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nf(i){let t=new WeakMap;function e(h,l){let c=h.array,d=h.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,d),h.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:h.version,size:u}}function n(h,l,c){let d=l.array,u=l.updateRanges;if(i.bindBuffer(c,h),u.length===0)i.bufferSubData(c,0,d);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let x=u[p],f=u[g];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++p,u[p]=f)}u.length=p+1;for(let g=0,x=u.length;g<x;g++){let f=u[g];i.bufferSubData(c,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(h,l){return h.start-l.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let l=t.get(h);l&&(i.deleteBuffer(l.buffer),t.delete(h))}function o(h,l){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let d=t.get(h);(!d||d.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let c=t.get(h);if(c===void 0)t.set(h,e(h,l));else if(c.version<h.version){if(c.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,h,l),c.version=h.version}}return{get:r,remove:a,update:o}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uf=`#ifdef USE_ALPHAHASH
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
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sp=`#define PI 3.141592653589793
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
} // validated`,rp=`vec3 transformedNormal = objectNormal;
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
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tp=`#ifdef USE_ANISOTROPY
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
#endif`,Ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ip=`PhysicalMaterial material;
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
#endif`,Lp=`uniform sampler2D dfgLUT;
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
}`,Dp=`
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Up=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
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
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_m=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform float backgroundBlurriness;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Vm=`#define DISTANCE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`uniform float scale;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,jm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,t0=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,n0=`#define PHONG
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
}`,i0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,r0=`#define STANDARD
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
}`,a0=`#define TOON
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
}`,o0=`#define TOON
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
}`,l0=`uniform float size;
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,u0=`uniform vec3 color;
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
}`,d0=`uniform float rotation;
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
}`,f0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Ff,alphahash_pars_fragment:Uf,alphamap_fragment:Of,alphamap_pars_fragment:Bf,alphatest_fragment:zf,alphatest_pars_fragment:kf,aomap_fragment:Hf,aomap_pars_fragment:Gf,batching_pars_vertex:Vf,batching_vertex:Wf,begin_vertex:qf,beginnormal_vertex:Xf,bsdfs:Yf,iridescence_fragment:Zf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Qf,color_fragment:tp,color_pars_fragment:ep,color_pars_vertex:np,color_vertex:ip,common:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:ap,displacementmap_vertex:op,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:dp,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Tp,envmap_vertex:gp,fog_vertex:xp,fog_pars_vertex:vp,fog_fragment:_p,fog_pars_fragment:yp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:Sp,lights_lambert_fragment:bp,lights_lambert_pars_fragment:wp,lights_pars_begin:Ep,lights_toon_fragment:Ap,lights_toon_pars_fragment:Rp,lights_phong_fragment:Cp,lights_phong_pars_fragment:Pp,lights_physical_fragment:Ip,lights_physical_pars_fragment:Lp,lights_fragment_begin:Dp,lights_fragment_maps:Np,lights_fragment_end:Fp,lightprobes_pars_fragment:Up,logdepthbuf_fragment:Op,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:kp,map_fragment:Hp,map_pars_fragment:Gp,map_particle_fragment:Vp,map_particle_pars_fragment:Wp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:Yp,morphcolor_vertex:Zp,morphnormal_vertex:$p,morphtarget_pars_vertex:Kp,morphtarget_vertex:Jp,normal_fragment_begin:jp,normal_fragment_maps:Qp,normal_pars_fragment:tm,normal_pars_vertex:em,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:am,iridescence_pars_fragment:om,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:hm,project_vertex:um,dithering_fragment:dm,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:xm,shadowmap_vertex:vm,shadowmask_pars_fragment:_m,skinbase_vertex:ym,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:bm,specularmap_fragment:wm,specularmap_pars_fragment:Em,tonemapping_fragment:Tm,tonemapping_pars_fragment:Am,transmission_fragment:Rm,transmission_pars_fragment:Cm,uv_pars_fragment:Pm,uv_pars_vertex:Im,uv_vertex:Lm,worldpos_vertex:Dm,background_vert:Nm,background_frag:Fm,backgroundCube_vert:Um,backgroundCube_frag:Om,cube_vert:Bm,cube_frag:zm,depth_vert:km,depth_frag:Hm,distance_vert:Gm,distance_frag:Vm,equirect_vert:Wm,equirect_frag:qm,linedashed_vert:Xm,linedashed_frag:Ym,meshbasic_vert:Zm,meshbasic_frag:$m,meshlambert_vert:Km,meshlambert_frag:Jm,meshmatcap_vert:jm,meshmatcap_frag:Qm,meshnormal_vert:t0,meshnormal_frag:e0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:a0,meshtoon_frag:o0,points_vert:l0,points_frag:c0,shadow_vert:h0,shadow_frag:u0,sprite_vert:d0,sprite_frag:f0},Ir=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:as});r.uniforms.tEquirect.value=e;let a=new kt(s,r),o=e.minFilter;return e.minFilter===ke&&(e.minFilter=Ye),new Bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new kt(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ai||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Uo(i,t,e){return new Ir(i,{minFilter:ke,generateMipmaps:t,type:Kn,colorSpace:is,depthBuffer:e})}function Vs(i,t,e){return new hn({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:Ze,blending:as,depthTest:!1,depthWrite:!1})}function Tu(i){return Vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Au(i){return Vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p0=256,Ru=256,m0=512,Tc=class{constructor(t){this._cubeMapGenerator=new Fo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Io(6/r),16),p0),o=Math.min(2*a,Ru),h=2/o,l=2/a,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-h*h/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Uo(a,!1,!1),n.texture.minFilter=Ye);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=g0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*c/h):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ai||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Io(s),Ru),m0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function g0(){return Vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},fi={basic:{uniforms:nn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:nn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:nn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:nn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:nn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:nn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:nn([yt.points,yt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:nn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:nn([yt.common,yt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:nn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:nn([yt.sprite,yt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:nn([yt.common,yt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:nn([yt.lights,yt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};fi.physical={uniforms:nn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Do={r:0,b:0,g:0},x0=new se,Zu=new zt;Zu.set(-1,0,0,0,1,0,0,0,1);function v0(i,t,e,n,s,r){let a=new Qt(0),o=s===!0?0:1,h,l,c=null,d=0,u=null,p=new WeakMap,g=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Ai||v===Vi||v===Mr||v===Sr)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(w):M=t.get(M)}return M}function f(w){let M=w.background,v=p.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(w,v));let S=w.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==S){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new Tc(i)),v.renderTarget=g.fromTexture(M,S,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(w){let M=!1,v=x(w);v===null?y(a,o):v&&v.isColor&&(y(v,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,M){let v=x(M);v&&v.isCubeTexture?(l===void 0&&(l=new kt(new Bi(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:hs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Zu),l.material.toneMapped=$t.getTransfer(v.colorSpace)!==le,(c!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new kt(new Zn(2,2),new hn({name:"BackgroundMaterial",uniforms:hs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=$t.getTransfer(v.colorSpace)!==le,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||d!==v.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,c=v,d=v.version,u=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function y(w,M){w.getRGB(Do,mc(i)),e.buffers.color.setClear(Do.r,Do.g,Do.b,M,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:m,addToRenderList:_,dispose:b}}function _0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(E,I,A,F,D){let U=!1,O=d(E,F,A,I);r!==O&&(r=O,l(r.object)),U=p(E,F,A,D),U&&g(E,F,A,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(E,I,A,F),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function h(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function c(E){return i.deleteVertexArray(E)}function d(E,I,A,F){let D=F.wireframe===!0,U=n[I.id];U===void 0&&(U={},n[I.id]=U);let O=E.isInstancedMesh===!0?E.id:0,W=U[O];W===void 0&&(W={},U[O]=W);let H=W[A.id];H===void 0&&(H={},W[A.id]=H);let V=H[D];return V===void 0&&(V=u(h()),H[D]=V),V}function u(E){let I=[],A=[],F=[];for(let D=0;D<e;D++)I[D]=0,A[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:A,attributeDivisors:F,object:E,attributes:{},index:null}}function p(E,I,A,F){let D=r.attributes,U=I.attributes,O=0,W=A.getAttributes();for(let H in W)if(W[H].location>=0){let K=D[H],st=U[H];if(st===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(st=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(st=E.instanceColor)),K===void 0||K.attribute!==st||st&&K.data!==st.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function g(E,I,A,F){let D={},U=I.attributes,O=0,W=A.getAttributes();for(let H in W)if(W[H].location>=0){let K=U[H];K===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(K=E.instanceColor));let st={};st.attribute=K,K&&K.data&&(st.data=K.data),D[H]=st,O++}r.attributes=D,r.attributesNum=O,r.index=F}function x(){let E=r.newAttributes;for(let I=0,A=E.length;I<A;I++)E[I]=0}function f(E){m(E,0)}function m(E,I){let A=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;A[E]=1,F[E]===0&&(i.enableVertexAttribArray(E),F[E]=1),D[E]!==I&&(i.vertexAttribDivisor(E,I),D[E]=I)}function _(){let E=r.newAttributes,I=r.enabledAttributes;for(let A=0,F=I.length;A<F;A++)I[A]!==E[A]&&(i.disableVertexAttribArray(A),I[A]=0)}function y(E,I,A,F,D,U,O){O===!0?i.vertexAttribIPointer(E,I,A,D,U):i.vertexAttribPointer(E,I,A,F,D,U)}function b(E,I,A,F){x();let D=F.attributes,U=A.getAttributes(),O=I.defaultAttributeValues;for(let W in U){let H=U[W];if(H.location>=0){let V=D[W];if(V===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(V=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(V=E.instanceColor)),V!==void 0){let K=V.normalized,st=V.itemSize,bt=t.get(V);if(bt===void 0)continue;let X=bt.buffer,et=bt.type,lt=bt.bytesPerElement,St=et===i.INT||et===i.UNSIGNED_INT||V.gpuType===Za;if(V.isInterleavedBufferAttribute){let ft=V.data,Lt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,_e=V.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Pt=0;Pt<H.locationSize;Pt++)m(H.location+Pt,ft.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Pt=0;Pt<H.locationSize;Pt++)f(H.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Pt=0;Pt<H.locationSize;Pt++)y(H.location+Pt,st/H.locationSize,et,K,Lt*lt,(_e+st/H.locationSize*Pt)*lt,St)}else{if(V.isInstancedBufferAttribute){for(let ft=0;ft<H.locationSize;ft++)m(H.location+ft,V.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ft=0;ft<H.locationSize;ft++)f(H.location+ft);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ft=0;ft<H.locationSize;ft++)y(H.location+ft,st/H.locationSize,et,K,st*lt,st/H.locationSize*ft*lt,St)}}else if(O!==void 0){let K=O[W];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(H.location,K);break;case 3:i.vertexAttrib3fv(H.location,K);break;case 4:i.vertexAttrib4fv(H.location,K);break;default:i.vertexAttrib1fv(H.location,K)}}}}_()}function w(){L();for(let E in n){let I=n[E];for(let A in I){let F=I[A];for(let D in F){let U=F[D];for(let O in U)c(U[O].object),delete U[O];delete F[D]}}delete n[E]}}function M(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let A in I){let F=I[A];for(let D in F){let U=F[D];for(let O in U)c(U[O].object),delete U[O];delete F[D]}}delete n[E.id]}function v(E){for(let I in n){let A=n[I];for(let F in A){let D=A[F];if(D[E.id]===void 0)continue;let U=D[E.id];for(let O in U)c(U[O].object),delete U[O];delete D[E.id]}}}function S(E){for(let I in n){let A=n[I],F=E.isInstancedMesh===!0?E.id:0,D=A[F];if(D!==void 0){for(let U in D){let O=D[U];for(let W in O)c(O[W].object),delete O[W];delete D[U]}delete A[F],Object.keys(A).length===0&&delete n[I]}}}function L(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function y0(i,t,e){let n;function s(h){n=h}function r(h,l){i.drawArrays(n,h,l),e.update(l,n,1)}function a(h,l,c){c!==0&&(i.drawArraysInstanced(n,h,l,c),e.update(l,n,c))}function o(h,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function M0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==In&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Cn&&v!==Un&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=h(l);c!==l&&(Bt("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:b,maxSamples:w,samples:M}}function S0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new qn,o=new zt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=c(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?c(null):l();else{let _=r?0:n,y=_*4,b=m.clippingState||null;h.value=b,b=c(g,u,y,p);for(let w=0;w!==y;++w)b[w]=e[w];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,u,p,g){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=h.value,g!==!0||f===null){let m=p+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(d[y]).applyMatrix4(_,o),a.normal.toArray(f,b),f[b+3]=a.constant}h.value=f,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var Cu=256,b0=3,w0=20,$u=256,Ku=16,E0=3,T0=new q,A0=new Qt,Oo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=T0}=r,h=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let d=h.autoClear,u=h.autoClearColor,p=h.autoClearDepth,g=h.autoClearStencil,x=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,x===null&&(t.background=h.getClearColor(A0));let f=new Bs(n,s,c);return f.position.copy(o),f.update(h,t),h.autoClear=d,h.autoClearColor=u,h.autoClearDepth=p,h.autoClearStencil=g,t.background=x,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cu,Io(t))}_fromTexture(t,e){t.mapping===Ai||t.mapping===Vi?this._setSize(t.image.length===0?Cu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Uo(t,!1,!1),n=Math.log2(t)-b0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=R0(),this._integrationMaterial=C0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ku);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-E0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let h=o>0?Math.log2(e)+.5*Math.log2(6/($u*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=h,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function R0(){return Vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$u}u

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
	`)}function C0(){return Vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ku}},`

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
	`)}function P0(){return Vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w0}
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
	`)}function I0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Mr||p===Sr)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Ir(g.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Mr||p===Sr,x=p===Ai||p===Vi;if(g||x){let f=e.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Oo(i)),f=g?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let _=u.image;return g&&_&&_.height>0||x&&_&&h(_)?(n===null&&(n=new Oo(i)),f=g?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",c),f.texture):null}}}return u}function o(u,p){return p===Mr?u.mapping=Ai:p===Sr&&(u.mapping=Vi),u}function h(u){let p=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&p++;return p===g}function l(u){let p=u.target;p.removeEventListener("dispose",l);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function L0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function D0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){h(g.target)}function h(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function c(g){let x=g.attributes;for(let f in x)t.update(x[f],i.ARRAY_BUFFER)}function d(g){let x=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let _=x!==null?x.count:f.count-1,y=f.count>=65535?dr:ur,b=new y(Math.ceil(_/3)*6,1),w=b.array;if(x!==null){let v=x.array;m=x.version;for(let S=0,L=0;S<_;S+=3){let P=v[S+0],E=v[S+1],I=v[S+2];w[L++]=P,w[L++]=E,w[L++]=E,w[L++]=I,w[L++]=I,w[L++]=P}}else{m=f.version;for(let v=0,S=0;v<_;v+=3){let L=v+0,P=v+1,E=v+2;w[S++]=L,w[S++]=P,w[S++]=P,w[S++]=E,w[S++]=E,w[S++]=L}}b.version=m;let M=r.get(g);M&&t.remove(M),r.set(g,b)}function u(g){let x=r.get(g);if(x){let f=g.index;f!==null&&x.version<f.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();x!==void 0&&h(x)}}return{get:l,update:c,getWireframeAttribute:u,dispose:p}}function N0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function h(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),e.update(u,n,p))}function c(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let f=0;f<p;f++)x+=u[f];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c}function F0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U0(i,t,e){let n=new WeakMap,s=new Wt;function r(a,o,h){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==d){let L=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*w*4*d),v=new lr(M,b,w,d);v.type=Un,v.needsUpdate=!0;let S=y*4;for(let P=0;P<d;P++){let E=f[P],I=m[P],A=_[P],F=b*w*4*P;for(let D=0;D<E.count;D++){let U=D*S;p===!0&&(s.fromBufferAttribute(E,D),M[F+U+0]=s.x,M[F+U+1]=s.y,M[F+U+2]=s.z,M[F+U+3]=0),g===!0&&(s.fromBufferAttribute(I,D),M[F+U+4]=s.x,M[F+U+5]=s.y,M[F+U+6]=s.z,M[F+U+7]=0),x===!0&&(s.fromBufferAttribute(A,D),M[F+U+8]=s.x,M[F+U+9]=s.y,M[F+U+10]=s.z,M[F+U+11]=A.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new Gt(b,w)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function O0(i,t,e,n,s){let r=new WeakMap;function a(l){let c=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",h)===!1&&l.addEventListener("dispose",h),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return u}function o(){r=new WeakMap}function h(l){let c=l.target;c.removeEventListener("dispose",h),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var B0={[Yl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[$l]:"CINEON_TONE_MAPPING",[Kl]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function z0(i,t,e,n,s,r){let a=new cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,h=null,l=null,c=new Ie;c.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new We([0,2,0,0,2,0],2));let d=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new kt(c,d),p=new Os(-1,1,1,-1,0,1),g=null,x=null,f=!1,m,_=null,y=[],b=!1,w=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),h!==null&&h.setSize(M,v);for(let S=0;S<y.length;S++){let L=y[S];L.setSize&&L.setSize(M,v)}},this.setEffects=function(M){y=M,b=y.length>0&&y[0].isRenderPass===!0;let v=a.width,S=a.height;y.length>0&&o===null&&(o=new cn(v,S,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),h=new cn(v,S,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&y.some(P=>P.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new Yn(v,S),r===!0&&(l.format=ui,l.type=ls)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let P=0;P<y.length;P++){let E=y[P];E.setSize&&E.setSize(v,S),L&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(M,v){if(f||M.toneMapping===hi&&y.length===0)return!1;if(_=v,v!==null){let S=v.width,L=v.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return b===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=hi,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=m,f=!0;let v=performance.now(),S=(v-w)/1e3;w=v;let L=a,P=o;for(let E=0;E<y.length;E++){let I=y[E];I.enabled!==!1&&(I.render(M,P,L,S),I.needsSwap!==!1&&(L=P,P=P===o?h:o))}if(g!==M.outputColorSpace||x!==M.toneMapping){g=M.outputColorSpace,x=M.toneMapping,d.defines={},$t.getTransfer(g)===le&&(d.defines.SRGB_TRANSFER="");let E=B0[x];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(_),M.render(u,p),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var Ju=new ln,ju=new Yn(1,1),Qu=new gr(1),td=new lr,ed=new Ra,nd=new mr,Pu=[],Iu=[],Lu=new Float32Array(16),Du=new Float32Array(9),Nu=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zo(i,t){let e=Iu[t];e===void 0&&(e=new Int32Array(t),Iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function W0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Nu.set(n),i.uniformMatrix2fv(this.addr,!1,Nu),Ge(e,n)}}function q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Du.set(n),i.uniformMatrix3fv(this.addr,!1,Du),Ge(e,n)}}function X0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Lu.set(n),i.uniformMatrix4fv(this.addr,!1,Lu),Ge(e,n)}}function Y0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function J0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function ko(i){return i.version===0&&(i.compareFunction=dc,i.needsUpdate=!0),i}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ko(ju):r=Ju,e.setTexture2D(t||r,s)}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ed,s)}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(Qu):r=nd,e.setTextureCube(t||r,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||td,s)}function rg(i){switch(i){case 5126:return k0;case 35664:return H0;case 35665:return G0;case 35666:return V0;case 35674:return W0;case 35675:return q0;case 35676:return X0;case 5124:case 35670:return Y0;case 35667:case 35671:return Z0;case 35668:case 35672:return $0;case 35669:case 35673:return K0;case 5125:return J0;case 36294:return j0;case 36295:return Q0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}function ag(i,t){i.uniform1fv(this.addr,t)}function og(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function lg(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function cg(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function hg(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ug(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dg(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fg(i,t){i.uniform1iv(this.addr,t)}function pg(i,t){i.uniform2iv(this.addr,t)}function mg(i,t){i.uniform3iv(this.addr,t)}function gg(i,t){i.uniform4iv(this.addr,t)}function xg(i,t){i.uniform1uiv(this.addr,t)}function vg(i,t){i.uniform2uiv(this.addr,t)}function _g(i,t){i.uniform3uiv(this.addr,t)}function yg(i,t){i.uniform4uiv(this.addr,t)}function Mg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko(ju):a=Ju;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Sg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ed,r[a])}function bg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ko(Qu):a=nd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function wg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||td,r[a])}function Eg(i){switch(i){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return xg;case 36294:return vg;case 36295:return _g;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return wg}}var Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rg(e.type)}},Rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}},Cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wc=/(\w+)(\])?(\[|\.)?/g;function Fu(i,t){i.seq.push(t),i.map[t.id]=t}function Tg(i,t,e){let n=i.name,s=n.length;for(wc.lastIndex=0;;){let r=wc.exec(n),a=wc.lastIndex,o=r[1],h=r[2]==="]",l=r[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===s){Fu(e,l===void 0?new Ac(o,i,t):new Rc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Cc(o),Fu(e,d)),e=d}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),h=t.getUniformLocation(e,o.name);Tg(o,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ag=37297,Rg=0;function Cg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ou=new zt;function Pg(i){$t._getMatrix(Ou,$t.workingColorSpace,i);let t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case sr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cg(i.getShaderSource(t),o)}else return r}function Ig(i,t){let e=Pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lg={[Yl]:"Linear",[Zl]:"Reinhard",[$l]:"Cineon",[Kl]:"ACESFilmic",[jl]:"AgX",[Ql]:"Neutral",[Jl]:"Custom"};function Dg(i,t){let e=Lg[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var No=new q;function Ng(){$t.getLuminanceCoefficients(No);let i=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function Ug(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Og(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pr(i){return i!==""}function zu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ku(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pc(i){return i.replace(Bg,zg)}function zg(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Pc(e)}var kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(i){return i.replace(kg,Hg)}function Hg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Gg={[yr]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function Vg(i){return Gg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wg={[Vi]:"ENVMAP_MODE_REFRACTION"};function qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xg={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[ru]:"ENVMAP_BLENDING_MIX",[au]:"ENVMAP_BLENDING_ADD"};function Yg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xg[i.combine]||"ENVMAP_BLENDING_NONE"}function Zg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=Vg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=qg(e),d=Yg(e),u=Fg(e),p=Ug(r),g=s.createProgram(),x,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pr).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pr).join(`
`),f.length>0&&(f+=`
`)):(x=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),f=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==hi?Dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Ig("linearToOutputTexel",e.outputColorSpace),Ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),a=Pc(a),a=zu(a,e),a=ku(a,e),o=Pc(o),o=zu(o,e),o=ku(o,e),a=Hu(a),o=Hu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=m+x+a,y=m+f+o,b=Uu(s,s.VERTEX_SHADER,_),w=Uu(s,s.FRAGMENT_SHADER,y);s.attachShader(g,b),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(P){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(b)||"",A=s.getShaderInfoLog(w)||"",F=E.trim(),D=I.trim(),U=A.trim(),O=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,w);else{let H=Bu(s,b,"vertex"),V=Bu(s,w,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+H+`
`+V)}else F!==""?Bt("WebGLProgram: Program Info Log:",F):(D===""||U==="")&&(W=!1);W&&(P.diagnostics={runnable:O,programLog:F,vertexShader:{log:D,prefix:x},fragmentShader:{log:U,prefix:f}})}s.deleteShader(b),s.deleteShader(w),v=new Gs(s,g),S=Og(s,g)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,Ag)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var $g=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lc(t),e.set(t,n)),n}},Lc=class{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}};function Kg(i){return i===Wi||i===Ar||i===Rr}function Jg(i,t,e,n,s,r){let a=new cr,o=new Ic,h=new Set,l=[],c=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return h.add(v),v===0?"uv":`uv${v}`}function g(v,S,L,P,E,I){let A=P.fog,F=E.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=t.get(v.envMap||D,U),W=u[v.type],H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&Bt("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let V=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,K=V!==void 0?V.length:0,st=0;F.morphAttributes.position!==void 0&&(st=1),F.morphAttributes.normal!==void 0&&(st=2),F.morphAttributes.color!==void 0&&(st=3);let bt,X,et,lt;if(W){let _t=fi[W];bt=_t.vertexShader,X=_t.fragmentShader}else{bt=v.vertexShader,X=v.fragmentShader;let _t=o.getVertexShaderStage(v),qt=o.getFragmentShaderStage(v);o.update(v,_t,qt),et=_t.id,lt=qt.id}let St=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Lt=E.isInstancedMesh===!0,_e=E.isBatchedMesh===!0,Pt=!!v.map,ne=!!v.matcap,ie=!!O,Ht=ie&&O.isPMREMTexture===!0,be=!!v.aoMap,oe=!!v.lightMap,Ae=!!v.bumpMap&&v.wireframe===!1,de=!!v.normalMap,pn=!!v.displacementMap,De=!!v.emissiveMap,sn=!!v.metalnessMap,mn=!!v.roughnessMap,gn=v.anisotropy>0,G=v.clearcoat>0,Pe=v.diffuseRoughness>0,fe=v.dispersion>0,ce=v.retroreflectivity>0,ht=v.iridescence>0,Re=v.sheen>0,Dt=v.transmission>0,Nt=gn&&!!v.anisotropyMap,N=G&&!!v.clearcoatMap,T=G&&!!v.clearcoatNormalMap,k=G&&!!v.clearcoatRoughnessMap,tt=Pe&&!!v.diffuseRoughnessMap,J=ht&&!!v.iridescenceMap,ct=ht&&!!v.iridescenceThicknessMap,dt=Re&&!!v.sheenColorMap,Q=Re&&!!v.sheenRoughnessMap,nt=!!v.specularMap,pt=!!v.specularColorMap,wt=!!v.specularIntensityMap,B=Dt&&!!v.transmissionMap,j=Dt&&!!v.thicknessMap,at=!!v.gradientMap,ut=!!v.alphaMap,xt=v.alphaTest>0,vt=!!v.alphaHash,Ft=!!v.extensions,ot=hi;v.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Vt=Ht?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ct={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:bt,fragmentShader:X,defines:v.defines,customVertexShaderID:et,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:_e,batchingColor:_e&&E._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&E.instanceColor!==null,instancingMorph:Lt&&E.morphTexture!==null,outputColorSpace:St===null?i.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:ne,envMap:ie,envMapMode:ie&&O.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Vt.length-1:null,envMapSize:Ht?Vt[0].width:null,aoMap:be,lightMap:oe,bumpMap:Ae,normalMap:de,displacementMap:pn,emissiveMap:De,normalMapObjectSpace:de&&v.normalMapType===cu,normalMapTangentSpace:de&&v.normalMapType===cc,packedNormalMap:de&&v.normalMapType===cc&&Kg(v.normalMap.format),metalnessMap:sn,roughnessMap:mn,anisotropy:gn,anisotropyMap:Nt,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:Pe,diffuseRoughnessMap:tt,dispersion:fe,retroreflection:ce,iridescence:ht,iridescenceMap:J,iridescenceThicknessMap:ct,sheen:Re,sheenColorMap:dt,sheenRoughnessMap:Q,specularMap:nt,specularColorMap:pt,specularIntensityMap:wt,transmission:Dt,transmissionMap:B,thicknessMap:j,gradientMap:at,opaque:v.transparent===!1&&v.blending===ks&&v.alphaToCoverage===!1,alphaMap:ut,alphaTest:xt,alphaHash:vt,combine:v.combine,mapUv:Pt&&p(v.map.channel),aoMapUv:be&&p(v.aoMap.channel),lightMapUv:oe&&p(v.lightMap.channel),bumpMapUv:Ae&&p(v.bumpMap.channel),normalMapUv:de&&p(v.normalMap.channel),displacementMapUv:pn&&p(v.displacementMap.channel),emissiveMapUv:De&&p(v.emissiveMap.channel),metalnessMapUv:sn&&p(v.metalnessMap.channel),roughnessMapUv:mn&&p(v.roughnessMap.channel),anisotropyMapUv:Nt&&p(v.anisotropyMap.channel),clearcoatMapUv:N&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(v.sheenRoughnessMap.channel),specularMapUv:nt&&p(v.specularMap.channel),specularColorMapUv:pt&&p(v.specularColorMap.channel),specularIntensityMapUv:wt&&p(v.specularIntensityMap.channel),transmissionMapUv:B&&p(v.transmissionMap.channel),thicknessMapUv:j&&p(v.thicknessMap.channel),alphaMapUv:ut&&p(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(de||gn),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!F.attributes.uv&&(Pt||ut),fog:!!A,useFog:v.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&de===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:st,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&$t.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:De&&v.emissiveMap.isVideoTexture===!0&&$t.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===me,flipSided:v.side===Ze,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ft&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&v.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ct.vertexUv1s=h.has(1),Ct.vertexUv2s=h.has(2),Ct.vertexUv3s=h.has(3),h.clear(),Ct}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)S.push(L),S.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(f(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function f(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=u[v.type],L;if(S){let P=fi[S];L=bu.clone(P.uniforms)}else L=v.uniforms;return L}function y(v,S){let L=c.get(S);return L!==void 0?++L.usedTimes:(L=new Zg(i,S,v,s),l.push(L),c.set(S,L)),L}function b(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),c.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:b,releaseShaderCache:w,programs:l,dispose:M}}function jg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,x,f,m){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:m},i[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=g,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=f,_.group=m),t++,_}function h(u,p,g,x,f,m,_){_.reversedDepth===!0&&(f=-f);let y=o(u,p,g,x,f,m);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function l(u,p,g,x,f,m){let _=o(u,p,g,x,f,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function c(u,p){e.length>1&&e.sort(u||Qg),n.length>1&&n.sort(p||Vu),s.length>1&&s.sort(p||Vu)}function d(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:l,finish:d,sort:c}}function tx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Wu,i.set(n,[a])):s>=r.length?(a=new Wu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ex(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Qt};break;case"SpotLight":e={position:new q,direction:new q,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ix=0;function sx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rx(i){let t=new ex,e=nx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new se,a=new se;function o(l){let c=0,d=0,u=0,p=0,g=0,x=0,f=0,m=0,_=0,y=0,b=0,w=0,M=0,v=0,S=0,L=0;l.sort(sx);for(let E=0,I=l.length;E<I;E++){let A=l[E],F=A.color,D=A.intensity,U=A.distance,O=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Wi?O=A.shadow.map.texture:O=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)c+=F.r*D,d+=F.g*D,u+=F.b*D;else if(A.isSunLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let H=A.shadow,V=e.get(A);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=O;let K=H.getViewportCount();for(let st=0;st<K;st++)n.sunShadowMatrix[x+st]=H.getMatrix(st),n.sunShadowCascade[x+st]=H._cascadeData[st];x+=K,g++}n.sun[p]=W,p++}else if(A.isDirectionalLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let H=A.shadow,V=e.get(A);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=A.shadow.matrix,w++}n.directional[f]=W,f++}else if(A.isSpotLight){let W=t.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(F).multiplyScalar(D),W.distance=U,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,n.spot[_]=W;let H=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,H.updateMatrices(A),A.castShadow&&L++),n.spotLightMatrix[_]=H.matrix,A.castShadow){let V=e.get(A);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=O,v++}_++}else if(A.isRectAreaLight){let W=t.get(A);W.color.copy(F).multiplyScalar(D),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),n.rectArea[y]=W,y++}else if(A.isPointLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){let H=A.shadow,V=e.get(A);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,V.shadowCameraNear=H.camera.near,V.shadowCameraFar=H.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=A.shadow.matrix,M++}n.point[m]=W,m++}else if(A.isHemisphereLight){let W=t.get(A);W.skyColor.copy(A.color).multiplyScalar(D),W.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[b]=W,b++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.sunLength!==p||P.directionalLength!==f||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==y||P.hemiLength!==b||P.numSunShadows!==g||P.numDirectionalShadows!==w||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=f,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,P.sunLength=p,P.directionalLength=f,P.pointLength=m,P.spotLength=_,P.rectAreaLength=y,P.hemiLength=b,P.numSunShadows=g,P.numDirectionalShadows=w,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=S,n.version=ix++)}function h(l,c){let d=0,u=0,p=0,g=0,x=0,f=0,m=c.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let b=l[_];if(b.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(b.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let w=n.hemi[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),f++}}}return{setup:o,setupView:h,state:n}}function qu(i){let t=new rx(i),e=[],n=[],s=[];function r(d){c.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function h(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:h,setupLightsView:l,pushLight:a,pushShadow:o}}function ax(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qu(i),t.set(s,[o])):r>=a.length?(o=new qu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`,cx=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],hx=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Xu=new se,Cr=new q,Ec=new q;function ux(i,t,e){let n=new ss,s=new Gt,r=new Gt,a=new Wt,o=new Da,h=new Na,l={},c=e.maxTextureSize,d={[Gi]:Ze,[Ze]:Gi,[me]:me},u=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:ox,fragmentShader:lx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ie;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kt(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let m=this.type;this.render=function(M,v,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===kh&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(as),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let A=m!==this.type;A&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(D=>D.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,D=M.length;F<D;F++){let U=M[F],O=U.shadow;if(O===void 0){Bt("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let W=O.getFrameExtents();s.multiply(W),r.copy(O.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/W.y),s.y=r.y*W.y,O.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||A===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===zs){if(U.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new cn(s.x,s.y,{format:Wi,type:Kn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new Yn(s.x,s.y,Un),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=ai,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=xe,O.map.depthTexture.magFilter=xe}else U.isPointLight?(O.map=new Ir(s.x),O.map.depthTexture=new gr(s.x,Pn)):(O.map=new cn(s.x,s.y),O.map.depthTexture=new Yn(s.x,s.y,Pn)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=ai,this.type===yr?(O.map.depthTexture.compareFunction=H?uc:hc,O.map.depthTexture.minFilter=Ye,O.map.depthTexture.magFilter=Ye):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=xe,O.map.depthTexture.magFilter=xe);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let V=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,S);let K=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let st=0;st<V;st++){let bt=O.getCamera(st);if(U.isPointLight){let X=O.camera,et=O.matrix,lt=U.distance||X.far;lt!==X.far&&(X.far=lt,X.updateProjectionMatrix()),Cr.setFromMatrixPosition(U.matrixWorld),X.position.copy(Cr),Ec.copy(X.position),Ec.add(cx[st]),X.up.copy(hx[st]),X.lookAt(Ec),X.updateMatrixWorld(),et.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Xu.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Xu,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,st),i.clear();else{st===0&&(i.setRenderTarget(O.map),i.clear());let X=O.getViewport(st);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),I.viewport(a)}n=O.getFrustum(st),b(v,S,bt,U,K,this.type)}O.isPointLightShadow!==!0&&this.type===zs&&_(O,S),O.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(L,P,E)};function _(M,v){let S=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new cn(s.x,s.y,{format:Wi,type:Kn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,S,u,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,S,p,x,null)}function y(M,v,S,L){let P=null,E=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)P=E;else if(P=S.isPointLight===!0?h:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=P.uuid,A=v.uuid,F=l[I];F===void 0&&(F={},l[I]=F);let D=F[A];D===void 0&&(D=P.clone(),F[A]=D,v.addEventListener("dispose",w)),P=D}if(P.visible=v.visible,P.wireframe=v.wireframe,L===zs?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:d[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let I=i.properties.get(P);I.light=S}return P}function b(M,v,S,L,P,E){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===zs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let F=t.update(M),D=M.material;if(Array.isArray(D)){let U=F.groups;for(let O=0,W=U.length;O<W;O++){let H=U[O],V=D[H.materialIndex];if(V&&V.visible){let K=y(M,V,L,E);M.onBeforeShadow(i,M,v,S,F,K,H),i.renderBufferDirect(S,null,F,K,M,H),M.onAfterShadow(i,M,v,S,F,K,H)}}}else if(D.visible){let U=y(M,D,L,E);M.onBeforeShadow(i,M,v,S,F,U,null),i.renderBufferDirect(S,null,F,U,M,null),M.onAfterShadow(i,M,v,S,F,U,null)}}let A=M.children;for(let F=0,D=A.length;F<D;F++)b(A[F],v,S,L,P,E)}function w(M){M.target.removeEventListener("dispose",w);for(let S in l){let L=l[S],P=M.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function dx(i,t){function e(){let B=!1,j=new Wt,at=null,ut=new Wt(0,0,0,0);return{setMask:function(xt){at!==xt&&!B&&(i.colorMask(xt,xt,xt,xt),at=xt)},setLocked:function(xt){B=xt},setClear:function(xt,vt,Ft,ot,Vt){Vt===!0&&(xt*=ot,vt*=ot,Ft*=ot),j.set(xt,vt,Ft,ot),ut.equals(j)===!1&&(i.clearColor(xt,vt,Ft,ot),ut.copy(j))},reset:function(){B=!1,at=null,ut.set(-1,0,0,0)}}}function n(){let B=!1,j=!1,at=null,ut=null,xt=null;return{setReversed:function(vt){if(j!==vt){let Ft=t.get("EXT_clip_control");vt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),j=vt;let ot=xt;xt=null,this.setClear(ot)}},getReversed:function(){return j},setTest:function(vt){vt?ft(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(vt){at!==vt&&!B&&(i.depthMask(vt),at=vt)},setFunc:function(vt){if(j&&(vt=_u[vt]),ut!==vt){switch(vt){case ga:i.depthFunc(i.NEVER);break;case xa:i.depthFunc(i.ALWAYS);break;case va:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=vt}},setLocked:function(vt){B=vt},setClear:function(vt){xt!==vt&&(xt=vt,j&&(vt=1-vt),i.clearDepth(vt))},reset:function(){B=!1,at=null,ut=null,xt=null,j=!1}}}function s(){let B=!1,j=null,at=null,ut=null,xt=null,vt=null,Ft=null,ot=null,Vt=null;return{setTest:function(Ct){B||(Ct?ft(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Ct){j!==Ct&&!B&&(i.stencilMask(Ct),j=Ct)},setFunc:function(Ct,_t,qt){(at!==Ct||ut!==_t||xt!==qt)&&(i.stencilFunc(Ct,_t,qt),at=Ct,ut=_t,xt=qt)},setOp:function(Ct,_t,qt){(vt!==Ct||Ft!==_t||ot!==qt)&&(i.stencilOp(Ct,_t,qt),vt=Ct,Ft=_t,ot=qt)},setLocked:function(Ct){B=Ct},setClear:function(Ct){Vt!==Ct&&(i.clearStencil(Ct),Vt=Ct)},reset:function(){B=!1,j=null,at=null,ut=null,xt=null,vt=null,Ft=null,ot=null,Vt=null}}}let r=new e,a=new n,o=new s,h={},l=new WeakMap,c={},d={},u={},p=new WeakMap,g=[],x=null,f=!1,m=null,_=null,y=null,b=null,w=null,M=null,v=null,S=new Qt(0,0,0),L=0,P=!1,E=null,I=null,A=null,F=null,D=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=W>=2);let V=null,K={},st=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),X=new Wt().fromArray(st),et=new Wt().fromArray(bt);function lt(B,j,at,ut){let xt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(B,vt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<at;Ft++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(j+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return vt}let St={};St[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(Ps),de(!1),pn(kl),ft(i.CULL_FACE),oe(as);function ft(B){c[B]!==!0&&(i.enable(B),c[B]=!0)}function Lt(B){c[B]!==!1&&(i.disable(B),c[B]=!1)}function _e(B,j){return B===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[B]===j?!1:(i.bindFramebuffer(B,j),u[B]=j,!0)}function Pt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),u[B]||null}function ne(B,j){let at=g,ut=!1;if(B){at=p.get(j),at===void 0&&(at=[],p.set(j,at));let xt=B.textures;if(at.length!==xt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Ft=xt.length;vt<Ft;vt++)at[vt]=i.COLOR_ATTACHMENT0+vt;at.length=xt.length,ut=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ut=!0);ut&&i.drawBuffers(at)}function ie(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let Ht={[os]:i.FUNC_ADD,[Gh]:i.FUNC_SUBTRACT,[Vh]:i.FUNC_REVERSE_SUBTRACT};Ht[Wh]=i.MIN,Ht[qh]=i.MAX;let be={[Xh]:i.ZERO,[Yh]:i.ONE,[Zh]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[tu]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[Kh]:i.DST_ALPHA,[$h]:i.ONE_MINUS_SRC_COLOR,[ql]:i.ONE_MINUS_SRC_ALPHA,[Qh]:i.ONE_MINUS_DST_COLOR,[Jh]:i.ONE_MINUS_DST_ALPHA,[eu]:i.CONSTANT_COLOR,[nu]:i.ONE_MINUS_CONSTANT_COLOR,[iu]:i.CONSTANT_ALPHA,[su]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(B,j,at,ut,xt,vt,Ft,ot,Vt,Ct){if(B===as){f===!0&&(Lt(i.BLEND),f=!1);return}if(f===!1&&(ft(i.BLEND),f=!0),B!==Hh){if(B!==m||Ct!==P){if((_!==os||w!==os)&&(i.blendEquation(i.FUNC_ADD),_=os,w=os),Ct)switch(B){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",B);break}else switch(B){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gl:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",B);break}y=null,b=null,M=null,v=null,S.set(0,0,0),L=0,m=B,P=Ct}return}xt=xt||j,vt=vt||at,Ft=Ft||ut,(j!==_||xt!==w)&&(i.blendEquationSeparate(Ht[j],Ht[xt]),_=j,w=xt),(at!==y||ut!==b||vt!==M||Ft!==v)&&(i.blendFuncSeparate(be[at],be[ut],be[vt],be[Ft]),y=at,b=ut,M=vt,v=Ft),(ot.equals(S)===!1||Vt!==L)&&(i.blendColor(ot.r,ot.g,ot.b,Vt),S.copy(ot),L=Vt),m=B,P=!1}function Ae(B,j){B.side===me?Lt(i.CULL_FACE):ft(i.CULL_FACE);let at=B.side===Ze;j&&(at=!at),de(at),B.blending===ks&&B.transparent===!1?oe(as):oe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let ut=B.stencilWrite;o.setTest(ut),ut&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),sn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(B){E!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),E=B)}function pn(B){B!==Bh?(ft(i.CULL_FACE),B!==I&&(B===kl?i.cullFace(i.BACK):B===zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),I=B}function De(B){B!==A&&(O&&i.lineWidth(B),A=B)}function sn(B,j,at){B?(ft(i.POLYGON_OFFSET_FILL),(F!==j||D!==at)&&(F=j,D=at,a.getReversed()&&(j=-j,at=-at),i.polygonOffset(j,at))):Lt(i.POLYGON_OFFSET_FILL)}function mn(B){B?ft(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function gn(B){B===void 0&&(B=i.TEXTURE0+U-1),V!==B&&(i.activeTexture(B),V=B)}function G(B,j,at){at===void 0&&(V===null?at=i.TEXTURE0+U-1:at=V);let ut=K[at];ut===void 0&&(ut={type:void 0,texture:void 0},K[at]=ut),(ut.type!==B||ut.texture!==j)&&(V!==at&&(i.activeTexture(at),V=at),i.bindTexture(B,j||St[B]),ut.type=B,ut.texture=j)}function Pe(){let B=K[V];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function ht(){try{i.texSubImage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function Re(){try{i.texSubImage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function N(){try{i.texStorage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function T(){try{i.texStorage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function k(){try{i.texImage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function tt(){try{i.texImage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function J(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function ct(B,j){d[B]!==j&&(i.pixelStorei(B,j),d[B]=j)}function dt(B){X.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),X.copy(B))}function Q(B){et.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),et.copy(B))}function nt(B,j){let at=l.get(j);at===void 0&&(at=new WeakMap,l.set(j,at));let ut=at.get(B);ut===void 0&&(ut=i.getUniformBlockIndex(j,B.name),i.uniformBlockBinding(j,ut,ut),at.set(B,ut))}function pt(B,j,at){let xt=l.get(j).get(B);h[xt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,at),h[xt]=at)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},d={},V=null,K={},u={},h={},p=new WeakMap,g=[],x=null,f=!1,m=null,_=null,y=null,b=null,w=null,M=null,v=null,S=new Qt(0,0,0),L=0,P=!1,E=null,I=null,A=null,F=null,D=null,X.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Lt,bindFramebuffer:_e,getBoundFramebuffer:Pt,drawBuffers:ne,useProgram:ie,setBlending:oe,setMaterial:Ae,setFlipSided:de,setCullFace:pn,setLineWidth:De,setPolygonOffset:sn,setScissorTest:mn,activeTexture:gn,bindTexture:G,unbindTexture:Pe,compressedTexImage2D:fe,compressedTexImage3D:ce,texImage2D:k,texImage3D:tt,pixelStorei:ct,getParameter:J,updateUBOMapping:nt,uniformBlockBinding:pt,texStorage2D:N,texStorage3D:T,texSubImage2D:ht,texSubImage3D:Re,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Nt,scissor:dt,viewport:Q,reset:wt}}function fx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,c=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,x=new FinalizationRegistry(N=>g.delete(N)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,T){return f?new OffscreenCanvas(N,T):ar("canvas")}function _(N,T,k){let tt=1,J=Nt(N);if((J.width>k||J.height>k)&&(tt=k/Math.max(J.width,J.height)),tt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ct=Math.floor(tt*J.width),dt=Math.floor(tt*J.height);u===void 0&&(u=m(ct,dt));let Q=T?m(ct,dt):u;return Q.width=ct,Q.height=dt,Q.getContext("2d").drawImage(N,0,0,ct,dt),Bt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ct+"x"+dt+")."),Q}else return"data"in N&&Bt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),N;return N}function y(N){return N.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function b(N){i.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(N,T,k,tt,J,ct=!1){if(N!==null){if(i[N]!==void 0)return i[N];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let dt;tt&&(dt=t.get("EXT_texture_norm16"),dt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8),k===i.UNSIGNED_SHORT&&dt&&(Q=dt.R16_EXT),k===i.SHORT&&dt&&(Q=dt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),T===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8),k===i.UNSIGNED_SHORT&&dt&&(Q=dt.RG16_EXT),k===i.SHORT&&dt&&(Q=dt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_SHORT&&dt&&(Q=dt.RGB16_EXT),k===i.SHORT&&dt&&(Q=dt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let nt=ct?sr:$t.getTransfer(J);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=nt===le?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&dt&&(Q=dt.RGBA16_EXT),k===i.SHORT&&dt&&(Q=dt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(N,T){let k;return N?T===null||T===Pn||T===ls?k=i.DEPTH24_STENCIL8:T===Un?k=i.DEPTH32F_STENCIL8:T===Hs&&(k=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Pn||T===ls?k=i.DEPTH_COMPONENT24:T===Un?k=i.DEPTH_COMPONENT32F:T===Hs&&(k=i.DEPTH_COMPONENT16),k}function S(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==xe&&N.minFilter!==Ye?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function L(N){let T=new WeakRef(N);n.get(N).__ref=T,g.add(T),x.register(N,T,T)}function P(N){let T=n.get(N).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function E(N){A(N.target)}function I(N){F(N.target)}function A(N){N.removeEventListener("dispose",E),P(N),U(N),N.isVideoTexture&&c.delete(N),N.isHTMLTexture&&d.delete(N)}function F(N){N.removeEventListener("dispose",I),P(N),W(N)}function D(){for(let N of g){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):A(T))}g.clear(),d.clear()}function U(N){let T=n.get(N);if(T.__webglInit===void 0)return;let k=N.source,tt=p.get(k);if(tt){let J=tt[T.__cacheKey];J.usedTimes--,J.usedTimes===0&&O(N),Object.keys(tt).length===0&&p.delete(k)}n.remove(N)}function O(N){let T=n.get(N);i.deleteTexture(T.__webglTexture);let k=N.source,tt=p.get(k);delete tt[T.__cacheKey],a.memory.textures--}function W(N){let T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let k=N.depthTexture;if(k&&k.renderTarget===N&&A(k),N.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ct=0;ct<T.__webglFramebuffer[J].length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[J][ct]);else i.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)i.deleteFramebuffer(T.__webglFramebuffer[J]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let tt=N.textures;for(let J=0,ct=tt.length;J<ct;J++){let dt=n.get(tt[J]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(tt[J])}n.remove(N)}let H=0;function V(){H=0}function K(){return H}function st(N){H=N}function bt(){let N=H;return N>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,N}function X(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function et(N,T){let k=n.get(N);if(N.isVideoTexture&&Re(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&k.__version!==N.version){let tt=N.image;if(tt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(k,N,T);return}}else N.isExternalTexture&&(k.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function lt(N,T){let k=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&k.__version!==N.version){oe(k,N,T);return}else N.isExternalTexture&&(k.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function St(N,T){let k=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&k.__version!==N.version){oe(k,N,T);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function ft(N,T){let k=n.get(N);if(N.version>0&&k.__version!==N.version){Ae(k,N,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}let Lt={[Is]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},_e={[xe]:i.NEAREST,[Ya]:i.NEAREST_MIPMAP_NEAREST,[ec]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[ou]:i.LINEAR_MIPMAP_NEAREST,[ke]:i.LINEAR_MIPMAP_LINEAR},Pt={[uu]:i.NEVER,[dc]:i.ALWAYS,[du]:i.LESS,[hc]:i.LEQUAL,[fu]:i.EQUAL,[uc]:i.GEQUAL,[pu]:i.GREATER,[mu]:i.NOTEQUAL};function ne(N,T){let k=T.magFilter,tt=T.minFilter;if(T.type===Un&&T.format!==ai&&T.format!==ui&&t.has("OES_texture_float_linear")===!1&&((k!==xe||tt!==xe&&tt!==Ya)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=xe,tt=tt!==xe&&tt!==Ye&&T.mipmaps.length>0?Ya:xe),i.texParameteri(N,i.TEXTURE_WRAP_S,Lt[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Lt[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Lt[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,_e[k]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,_e[tt]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xe||T.minFilter!==ec&&T.minFilter!==ke||T.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ie(N,T){let k=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",E),L(T));let tt=T.source,J=p.get(tt);J===void 0&&(J={},p.set(tt,J));let ct=X(T);if(ct!==N.__cacheKey){J[ct]===void 0&&(J[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[ct].usedTimes++;let dt=J[N.__cacheKey];dt!==void 0&&(J[N.__cacheKey].usedTimes--,dt.usedTimes===0&&O(T)),N.__cacheKey=ct,N.__webglTexture=J[ct].texture}return k}function Ht(N,T,k){return Math.floor(Math.floor(N/k)/T)}function be(N,T,k,tt){let ct=N.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,tt,T.data);else{ct.sort((wt,B)=>wt.start-B.start);let dt=0;for(let wt=1;wt<ct.length;wt++){let B=ct[dt],j=ct[wt],at=B.start+B.count,ut=Ht(j.start,T.width,4),xt=Ht(B.start,T.width,4);j.start<=at+1&&ut===xt&&Ht(j.start+j.count-1,T.width,4)===ut?B.count=Math.max(B.count,j.start+j.count-B.start):(++dt,ct[dt]=j)}ct.length=dt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let wt=0,B=ct.length;wt<B;wt++){let j=ct[wt],at=Math.floor(j.start/4),ut=Math.ceil(j.count/4),xt=at%T.width,vt=Math.floor(at/T.width),Ft=ut,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,xt,vt,Ft,ot,k,tt,T.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function oe(N,T,k){let tt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(tt=i.TEXTURE_3D);let J=ie(N,T),ct=T.source;e.bindTexture(tt,N.__webglTexture,i.TEXTURE0+k);let dt=n.get(ct);if(ct.version!==dt.__version||J===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ot=$t.getPrimaries($t.workingColorSpace),Vt=T.colorSpace===Ue?null:$t.getPrimaries(T.colorSpace),Ct=T.colorSpace===Ue||ot===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let nt=_(T.image,!1,s.maxTextureSize);nt=Dt(T,nt);let pt=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),B=M(T.internalFormat,pt,wt,T.normalized,T.colorSpace,T.isVideoTexture);ne(tt,T);let j,at=T.mipmaps,ut=T.isVideoTexture!==!0,xt=dt.__version===void 0||J===!0,vt=ct.dataReady,Ft=S(T,nt);if(T.isDepthTexture)B=v(T.format===ui,T.type),xt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,B,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,B,nt.width,nt.height,0,pt,wt,null));else if(T.isDataTexture)if(at.length>0){ut&&xt&&e.texStorage2D(i.TEXTURE_2D,Ft,B,at[0].width,at[0].height);for(let ot=0,Vt=at.length;ot<Vt;ot++)j=at[ot],ut?vt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,pt,wt,j.data):e.texImage2D(i.TEXTURE_2D,ot,B,j.width,j.height,0,pt,wt,j.data);T.generateMipmaps=!1}else ut?(xt&&e.texStorage2D(i.TEXTURE_2D,Ft,B,nt.width,nt.height),vt&&be(T,nt,pt,wt)):e.texImage2D(i.TEXTURE_2D,0,B,nt.width,nt.height,0,pt,wt,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ut&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,B,at[0].width,at[0].height,nt.depth);for(let ot=0,Vt=at.length;ot<Vt;ot++)if(j=at[ot],T.format!==In)if(pt!==null)if(ut){if(vt)if(T.layerUpdates.size>0){let Ct=vc(j.width,j.height,T.format,T.type);for(let _t of T.layerUpdates){let qt=j.data.subarray(_t*Ct/j.data.BYTES_PER_ELEMENT,(_t+1)*Ct/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,_t,j.width,j.height,1,pt,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,j.width,j.height,nt.depth,pt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,B,j.width,j.height,nt.depth,0,j.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,j.width,j.height,nt.depth,pt,wt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,B,j.width,j.height,nt.depth,0,pt,wt,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ut&&xt&&e.texStorage2D(i.TEXTURE_2D,Ft,B,at[0].width,at[0].height);for(let ot=0,Vt=at.length;ot<Vt;ot++)j=at[ot],T.format!==In?pt!==null?ut?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,pt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,B,j.width,j.height,0,j.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?vt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,pt,wt,j.data):e.texImage2D(i.TEXTURE_2D,ot,B,j.width,j.height,0,pt,wt,j.data)}else if(T.isDataArrayTexture)if(ut){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,B,nt.width,nt.height,nt.depth),vt)if(T.layerUpdates.size>0){let ot=vc(nt.width,nt.height,T.format,T.type);for(let Vt of T.layerUpdates){let Ct=nt.data.subarray(Vt*ot/nt.data.BYTES_PER_ELEMENT,(Vt+1)*ot/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,nt.width,nt.height,1,pt,wt,Ct)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,wt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,nt.width,nt.height,nt.depth,0,pt,wt,nt.data);else if(T.isData3DTexture)ut?(xt&&e.texStorage3D(i.TEXTURE_3D,Ft,B,nt.width,nt.height,nt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,wt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,B,nt.width,nt.height,nt.depth,0,pt,wt,nt.data);else if(T.isFramebufferTexture){if(xt)if(ut)e.texStorage2D(i.TEXTURE_2D,Ft,B,nt.width,nt.height);else{let ot=nt.width,Vt=nt.height;for(let Ct=0;Ct<Ft;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,B,ot,Vt,0,pt,wt,null),ot>>=1,Vt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ot){ot.appendChild(nt),d.add(T),ot.onpaint=qt=>{let Ne=qt.changedElements;for(let zn of d)Ne.includes(zn.image)&&(zn.needsUpdate=!0)},ot.requestPaint();return}let Vt;try{Vt=ot.getElementImageDefaultSize(nt)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;ot.requestPaint();return}let Ct=Math.ceil(Vt.width),_t=Math.ceil(Vt.height);if(Ct===0||_t===0)return;(xt||N.__width!==Ct||N.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Ct,N.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Ct,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ut&&xt){let ot=Nt(at[0]);e.texStorage2D(i.TEXTURE_2D,Ft,B,ot.width,ot.height)}for(let ot=0,Vt=at.length;ot<Vt;ot++)j=at[ot],ut?vt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,pt,wt,j):e.texImage2D(i.TEXTURE_2D,ot,B,pt,wt,j);T.generateMipmaps=!1}else if(ut){if(xt){let ot=Nt(nt);e.texStorage2D(i.TEXTURE_2D,Ft,B,ot.width,ot.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,wt,nt)}else e.texImage2D(i.TEXTURE_2D,0,B,pt,wt,nt);y(T)&&T.mipmapsAutoUpdate===!0&&b(tt),dt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ae(N,T,k){if(T.image.length!==6)return;let tt=ie(N,T),J=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+k);let ct=n.get(J);if(J.version!==ct.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);let dt=$t.getPrimaries($t.workingColorSpace),Q=T.colorSpace===Ue?null:$t.getPrimaries(T.colorSpace),nt=T.colorSpace===Ue||dt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pt=T.isCompressedTexture||T.image[0].isCompressedTexture,wt=T.image[0]&&T.image[0].isDataTexture,B=[];for(let _t=0;_t<6;_t++)!pt&&!wt?B[_t]=_(T.image[_t],!0,s.maxCubemapSize):B[_t]=wt?T.image[_t].image:T.image[_t],B[_t]=Dt(T,B[_t]);let j=B[0],at=r.convert(T.format,T.colorSpace),ut=r.convert(T.type),xt=M(T.internalFormat,at,ut,T.normalized,T.colorSpace),vt=T.isVideoTexture!==!0,Ft=ct.__version===void 0||tt===!0,ot=J.dataReady,Vt=S(T,j);ne(i.TEXTURE_CUBE_MAP,T);let Ct;if(T.isDepthTexture){if(xt=v(T.format===ui,T.type),Ft)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,j.width,j.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,xt,j.width,j.height,0,at,ut,null)}else if(pt){vt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,xt,j.width,j.height);for(let _t=0;_t<6;_t++){Ct=B[_t].mipmaps;for(let qt=0;qt<Ct.length;qt++){let Ne=Ct[qt];T.format!==In?at!==null?vt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,0,0,Ne.width,Ne.height,at,Ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,xt,Ne.width,Ne.height,0,Ne.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,0,0,Ne.width,Ne.height,at,ut,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,xt,Ne.width,Ne.height,0,at,ut,Ne.data)}}}else{if(Ct=T.mipmaps,vt&&Ft){Ct.length>0&&Vt++;let _t=Nt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,xt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(wt){vt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,B[_t].width,B[_t].height,at,ut,B[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,xt,B[_t].width,B[_t].height,0,at,ut,B[_t].data);for(let qt=0;qt<Ct.length;qt++){let zn=Ct[qt].image[_t].image;vt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,0,0,zn.width,zn.height,at,ut,zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,xt,zn.width,zn.height,0,at,ut,zn.data)}}else{vt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,at,ut,B[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,xt,at,ut,B[_t]);for(let qt=0;qt<Ct.length;qt++){let Ne=Ct[qt];vt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,0,0,at,ut,Ne.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,xt,at,ut,Ne.image[_t])}}}y(T)&&T.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ct.__version=J.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function de(N,T,k,tt,J,ct){let dt=r.convert(k.format,k.colorSpace),Q=r.convert(k.type),nt=M(k.internalFormat,dt,Q,k.normalized,k.colorSpace),pt=n.get(T),wt=n.get(k);if(wt.__renderTarget=T,!pt.__hasExternalTextures){let B=Math.max(1,T.width>>ct),j=Math.max(1,T.height>>ct);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,ct,nt,B,j,T.depth,0,dt,Q,null):e.texImage2D(J,ct,nt,B,j,0,dt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),ht(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,J,wt.__webglTexture,0,ce(T)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,J,wt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(N,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){let tt=T.depthTexture,J=tt&&tt.isDepthTexture?tt.type:null,ct=v(T.stencilBuffer,J),dt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(T),ct,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(T),ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ct,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,N)}else{let tt=T.textures;for(let J=0;J<tt.length;J++){let ct=tt[J],dt=r.convert(ct.format,ct.colorSpace),Q=r.convert(ct.type),nt=M(ct.internalFormat,dt,Q,ct.normalized,ct.colorSpace);ht(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(T),nt,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(T),nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,nt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(N,T,k){let tt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(T.depthTexture);J.__renderTarget=T;let ct=tt?T.depthTexture.image[0]:T.depthTexture.image;(!J.__webglTexture||ct.width!==T.width||ct.height!==T.height)&&(ct.width=T.width,ct.height=T.height,T.depthTexture.needsUpdate=!0),tt?ft(T.depthTexture,0):et(T.depthTexture,0);let dt=J.__webglTexture,Q=ce(T),nt=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,pt=T.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ai)ht(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,dt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,dt,0);else if(T.depthTexture.format===ui)ht(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,dt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(N){let T=n.get(N),k=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let tt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),tt){let J=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,tt.removeEventListener("dispose",J)};tt.addEventListener("dispose",J),T.__depthDisposeCallback=J}T.__boundDepthTexture=tt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)De(T.__webglFramebuffer[tt],N,tt);else N.texture.mipmaps.length>0?De(T.__webglFramebuffer[0],N,0):De(T.__webglFramebuffer,N,0);else if(k){T.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[tt]),T.__webglDepthbuffer[tt]===void 0)T.__webglDepthbuffer[tt]=i.createRenderbuffer(),pn(T.__webglDepthbuffer[tt],N,!1);else{let J=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ct)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),pn(T.__webglDepthbuffer,N,!1);else{let J=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mn(N,T,k){let tt=n.get(N);T!==void 0&&de(tt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&sn(N)}function gn(N){let T=N.texture,k=n.get(N),tt=n.get(T);N.addEventListener("dispose",I),L(N);let J=N.textures,ct=N.isWebGLCubeRenderTarget===!0,dt=J.length>1;if(dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=T.version,a.memory.textures++),ct){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let nt=0;nt<T.mipmaps.length;nt++)k.__webglFramebuffer[Q][nt]=i.createFramebuffer()}else k.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)k.__webglFramebuffer[Q]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(dt)for(let Q=0,nt=J.length;Q<nt;Q++){let pt=n.get(J[Q]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ht(N)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<J.length;Q++){let nt=J[Q];k.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let pt=r.convert(nt.format,nt.colorSpace),wt=r.convert(nt.type),B=M(nt.internalFormat,pt,wt,nt.normalized,nt.colorSpace,N.isXRRenderTarget===!0),j=ce(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,B,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),pn(k.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ne(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)de(k.__webglFramebuffer[Q][nt],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else de(k.__webglFramebuffer[Q],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(T)?b(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Q=0,nt=J.length;Q<nt;Q++){let pt=J[Q],wt=n.get(pt),B=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(B=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,wt.__webglTexture),ne(B,pt),de(k.__webglFramebuffer,N,pt,i.COLOR_ATTACHMENT0+Q,B,0),y(pt)&&b(B)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Q=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,tt.__webglTexture),ne(Q,T),T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)de(k.__webglFramebuffer[nt],N,T,i.COLOR_ATTACHMENT0,Q,nt);else de(k.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,Q,0);y(T)?b(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&sn(N)}function G(N){let T=N.textures;for(let k=0,tt=T.length;k<tt;k++){let J=T[k];if(y(J)&&J.mipmapsAutoUpdate===!0){let ct=w(N),dt=n.get(J).__webglTexture;e.bindTexture(ct,dt),b(ct),e.unbindTexture()}}}let Pe=[];function fe(N){if(N.samples>0){if(ht(N)===!1){let T=N.textures,k=N.width,tt=N.height,J=i.COLOR_BUFFER_BIT,ct=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(N),Q=T.length>1;if(Q)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[pt]);let wt=n.get(T[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,k,tt,0,0,k,tt,J,i.NEAREST),h===!0&&(Pe.length=0,Pe.push(i.COLOR_ATTACHMENT0+pt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Pe.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[pt]);let wt=n.get(T[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&h){let T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ce(N){return Math.min(s.maxSamples,N.samples)}function ht(N){let T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Re(N){let T=a.render.frame;c.get(N)!==T&&(c.set(N,T),N.update())}function Dt(N,T){let k=N.colorSpace,tt=N.format,J=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||k!==is&&k!==Ue&&($t.getTransfer(k)===le?(tt!==In||J!==Cn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",k)),T}function Nt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=bt,this.resetTextureUnits=V,this.getTextureUnits=K,this.setTextureUnits=st,this.setTexture2D=et,this.setTexture2DArray=lt,this.setTexture3D=St,this.setTextureCube=ft,this.rebindTextures=mn,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ht,this.dispose=D}function px(i,t){function e(n,s=Ue){let r,a=$t.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nc)return i.BYTE;if(n===ic)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===oc)return i.RGB;if(n===In)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===br||n===wr||n===Er||n===Tr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===ro||n===ao||n===oo||n===lo||n===Ar||n===co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===so||n===ro)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ao)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oo)return r.COMPRESSED_R11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===yo||n===Mo||n===So||n===bo||n===wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===po)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_o)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===To||n===Ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Eo)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ro||n===Co||n===Rr||n===Po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`,Dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:mx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,l=null,c=null,d=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",f=new Dc,m={},_=e.getContextAttributes(),y=null,b=null,w=[],M=[],v=new Gt,S=null,L=null,P=new on;P.viewport=new Wt;let E=new on;E.viewport=new Wt;let I=[P,E],A=new qa,F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=w[X];return et===void 0&&(et=new Ns,w[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=w[X];return et===void 0&&(et=new Ns,w[X]=et),et.getGripSpace()},this.getHand=function(X){let et=w[X];return et===void 0&&(et=new Ns,w[X]=et),et.getHandSpace()};function U(X){let et=M.indexOf(X.inputSource);if(et===-1)return;let lt=w[et];lt!==void 0&&(lt.update(X.inputSource,X.frame,l||a),lt.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let X=0;X<w.length;X++){let et=M[X];et!==null&&(M[X]=null,w[X].disconnect(et))}F=null,D=null,f.reset();for(let X in m)delete m[X];if(t.setRenderTarget(y),p=null,u=null,d=null,s=null,b=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),L!==null){let X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,St=null,ft=null;_.depth&&(ft=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=_.stencil?ui:ai,St=_.stencil?ls:Pn);let Lt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new cn(u.textureWidth,u.textureHeight,{format:In,type:Cn,depthTexture:new Yn(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new cn(p.framebufferWidth,p.framebufferHeight,{format:In,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function W(X){for(let et=0;et<X.removed.length;et++){let lt=X.removed[et],St=M.indexOf(lt);St>=0&&(M[St]=null,w[St].disconnect(lt))}for(let et=0;et<X.added.length;et++){let lt=X.added[et],St=M.indexOf(lt);if(St===-1){for(let Lt=0;Lt<w.length;Lt++)if(Lt>=M.length){M.push(lt),St=Lt;break}else if(M[Lt]===null){M[Lt]=lt,St=Lt;break}if(St===-1)break}let ft=w[St];ft&&ft.connect(lt)}}function H(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let et=X.near,lt=X.far;f.texture!==null&&(f.depthNear>0&&(et=f.depthNear),f.depthFar>0&&(lt=f.depthFar)),A.near=E.near=P.near=et,A.far=E.far=P.far=lt,(F!==A.near||D!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,D=A.far),A.layers.mask=X.layers.mask|6,P.layers.mask=A.layers.mask&-5,E.layers.mask=A.layers.mask&-3;let St=X.parent,ft=A.cameras;H(A,St);for(let Lt=0;Lt<ft.length;Lt++)H(ft[Lt],St);A.projectionMatrix.copy(P.projectionMatrix),A.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),V(X,A,St)};function V(X,et,lt){lt===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ea*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&p===null))return h},this.setFoveation=function(X){h=X,u!==null&&(u.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(A)},this.getCameraTexture=function(X){return m[X]};let K=null;function st(X,et){if(c=et.getViewerPose(l||a),g=et,c!==null){let lt=c.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let St=!1;lt.length!==A.cameras.length&&(A.cameras.length=0,St=!0);for(let Pt=0;Pt<lt.length;Pt++){let ne=lt[Pt],ie=null;if(p!==null)ie=p.getViewport(ne);else{let be=d.getViewSubImage(u,ne);ie=be.viewport,Pt===0&&(t.setRenderTargetTextures(b,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(b))}let Ht=I[Pt];Ht===void 0&&(Ht=new on,Ht.layers.enable(Pt),Ht.viewport=new Wt,I[Pt]=Ht),Ht.matrix.fromArray(ne.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(ne.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ie.x,ie.y,ie.width,ie.height),Pt===0&&(A.matrix.copy(Ht.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),St===!0&&A.cameras.push(Ht)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Pt=d.getDepthInformation(lt[0]);Pt&&Pt.isValid&&Pt.texture&&f.init(Pt,s.renderState)}if(ft&&ft.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Pt=0;Pt<lt.length;Pt++){let ne=lt[Pt].camera;if(ne){let ie=m[ne];ie||(ie=new xr,m[ne]=ie);let Ht=d.getCameraImage(ne);ie.sourceTexture=Ht}}}}for(let lt=0;lt<w.length;lt++){let St=M[lt],ft=w[lt];St!==null&&ft!==void 0&&ft.update(St,et,l||a)}K&&K(X,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let bt=new Yu;bt.setAnimationLoop(st),this.setAnimationLoop=function(X){K=X},this.dispose=function(){}}},xx=new se,id=new zt;id.set(-1,0,0,0,1,0,0,0,1);function vx(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,mc(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,y,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),c(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,b)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?h(f,m,_,y):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ze&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ze&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,b=_.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(id),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function h(f,m,_,y){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=y*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,_){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let _=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _x(i,t,e,n){let s={},r={};function a(_,y){let b=y.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,y){let b=s[_.id];b===void 0&&(g(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",f));let w=y.program;n.updateUBOMapping(_,w);let M=t.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function h(_){let y=i.createBuffer(),b=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(_){let y=s[_.id],b=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,v=b.length;M<v;M++){let S=b[M];if(Array.isArray(S))for(let L=0,P=S.length;L<P;L++)c(S[L],M,L,w);else c(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(_,y,b,w){if(u(_,y,b,w)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let L=0;L<v.length;L++){let P=v[L],E=x(P,!0);d(P,_.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function d(_,y,b){typeof _=="number"||typeof _=="boolean"?y[b]=_:_.isMatrix3?(y[b]=_.elements[0],y[b+1]=_.elements[1],y[b+2]=_.elements[2],y[b+3]=0,y[b+4]=_.elements[3],y[b+5]=_.elements[4],y[b+6]=_.elements[5],y[b+7]=0,y[b+8]=_.elements[6],y[b+9]=_.elements[7],y[b+10]=_.elements[8],y[b+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-b),b):_.toArray(y,b)}function u(_,y,b,w){let M=_.value,v=y+"_"+b;if(Array.isArray(M)){w[v]===void 0&&(w[v]=[]);let S=w[v],L=!1;for(let P=0;P<M.length;P++)p(M[P],S,P)===!0&&(L=!0);return L}return p(M,w,v)}function p(_,y,b){if(y[b]===void 0)return typeof _=="number"||typeof _=="boolean"?y[b]=_:ArrayBuffer.isView(_)?y[b]=_.slice():y[b]=_.clone(),!0;{let w=y[b];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){let y=_.uniforms,b=0,w=16;for(let v=0,S=y.length;v<S;v++){let L=Array.isArray(y[v])?y[v]:[y[v]];for(let P=0,E=L.length;P<E;P++){let I=L[P],A=Array.isArray(I.value)?I.value:[I.value],F=Array.isArray(y[v])||Array.isArray(I.value),D=b;for(let O=0,W=A.length;O<W;O++){let H=A[O],V=x(H,F),K=b%w,st=K%V.boundary,bt=K+st;b+=st,bt!==0&&w-bt<V.storage&&(b+=w-bt),O===0&&(D=b),b+=V.storage}let U=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new U((b-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let M=b%w;return M>0&&(b+=w-M),_.__size=b,_.__cache={},this}function x(_,y){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(_){let y=_.target;y.removeEventListener("dispose",f),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var yx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function Mx(){return di===null&&(di=new Us(yx,16,16,Wi,Kn),di.name="DFG_LUT",di.minFilter=Ye,di.magFilter=Ye,di.wrapS=si,di.wrapT=si,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Bo=class{constructor(t={}){let{canvas:e=gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Cn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=p,f=new Set([Qa,ja,Ja]),m=new Set([Cn,Pn,Hs,ls,$a,Ka]),_=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,v=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,E=!1,I=null,A=null,F=null,D=null;this._outputColorSpace=En;let U=0,O=0,W=null,H=-1,V=null,K=new Wt,st=new Wt,bt=null,X=new Qt(0),et=0,lt=e.width,St=e.height,ft=1,Lt=null,_e=null,Pt=new Wt(0,0,lt,St),ne=new Wt(0,0,lt,St),ie=!1,Ht=new ss,be=new Pa,oe=!1,Ae=!1,de=new se,pn=new q,De=new Wt,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mn=!1;function gn(){return W===null?ft:1}let G=n;function Pe(R,z){return e.getContext(R,z)}let fe,ce,ht,Re,Dt,Nt,N,T,k,tt,J,ct,dt,Q,nt,pt,wt,B,j,at,ut,xt,vt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",_t,!1),G===null){let z="webgl2";if(G=Pe(z,R),G===null)throw Pe(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(R){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ut("WebGLRenderer: "+R.message),R}function Ft(){fe=new L0(G),fe.init(),ut=new px(G,fe),ce=new M0(G,fe,t,ut),ht=new dx(G,fe),ce.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),A=G.createFramebuffer(),F=G.createFramebuffer(),D=G.createFramebuffer(),Re=new F0(G),Dt=new jg,Nt=new fx(G,fe,ht,Dt,ce,ut,Re),N=new I0(P),T=new Nf(G),xt=new _0(G,T),k=new D0(G,T,Re,xt),tt=new O0(G,k,T,xt,Re),B=new U0(G,ce,Nt),nt=new S0(Dt),J=new Jg(P,N,fe,ce,xt,nt),ct=new vx(P,Dt),dt=new tx,Q=new ax(fe),wt=new v0(P,N,ht,tt,g,h),pt=new ux(P,tt,ce),vt=new _x(G,Re,ce,ht),j=new y0(G,fe,Re),at=new N0(G,fe,Re),Re.programs=J.programs,P.capabilities=ce,P.extensions=fe,P.properties=Dt,P.renderLists=dt,P.shadowMap=pt,P.state=ht,P.info=Re}x!==Cn&&(L=new z0(x,e.width,e.height,o,s,r));let ot=new Nc(P,G);this.xr=ot,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(R){R===void 0||R===ft||(ft=R,this.setSize(lt,St,!1))},this.getSize=function(R){return R.set(lt,St)},this.setSize=function(R,z,$=!0){if(ot.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=R,St=z,e.width=Math.floor(R*ft),e.height=Math.floor(z*ft),$===!0&&(e.style.width=R+"px",e.style.height=z+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(lt*ft,St*ft).floor()},this.setDrawingBufferSize=function(R,z,$){lt=R,St=z,ft=$,e.width=Math.floor(R*$),e.height=Math.floor(z*$),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(x===Cn){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(K)},this.getViewport=function(R){return R.copy(Pt)},this.setViewport=function(R,z,$,Y){R.isVector4?Pt.set(R.x,R.y,R.z,R.w):Pt.set(R,z,$,Y),ht.viewport(K.copy(Pt).multiplyScalar(gn()).round())},this.getScissor=function(R){return R.copy(ne)},this.setScissor=function(R,z,$,Y){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,z,$,Y),ht.scissor(st.copy(ne).multiplyScalar(gn()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(R){ht.setScissorTest(ie=R)},this.setOpaqueSort=function(R){Lt=R},this.setTransparentSort=function(R){_e=R},this.getClearColor=function(R){return R.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,$=!0){let Y=0;if(R){let Z=!1;if(W!==null){let mt=W.texture.format;Z=f.has(mt)}if(Z){let mt=W.texture.type,Et=m.has(mt),gt=wt.getClearColor(),Mt=wt.getClearAlpha(),It=gt.r,Ot=gt.g,Kt=gt.b;Et?(_[0]=It,_[1]=Ot,_[2]=Kt,_[3]=Mt,G.clearBufferuiv(G.COLOR,0,_)):(y[0]=It,y[1]=Ot,y[2]=Kt,y[3]=Mt,G.clearBufferiv(G.COLOR,0,y))}else Y|=G.COLOR_BUFFER_BIT}z&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),L!==null&&L.dispose(),wt.dispose(),dt.dispose(),Q.dispose(),Nt.dispose(),Dt.dispose(),N.dispose(),tt.dispose(),k.dispose(),xt.dispose(),vt.dispose(),J.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",eh),ot.removeEventListener("sessionend",nh),$i.stop()};function Vt(R){R.preventDefault(),or("WebGLRenderer: Context Lost."),E=!0}function Ct(){or("WebGLRenderer: Context Restored."),E=!1;let R=Re.autoReset,z=pt.enabled,$=pt.autoUpdate,Y=pt.needsUpdate,Z=pt.type;Ft(),Re.autoReset=R,pt.enabled=z,pt.autoUpdate=$,pt.needsUpdate=Y,pt.type=Z}function _t(R){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function qt(R){let z=R.target;z.removeEventListener("dispose",qt),Ne(z)}function Ne(R){zn(R),Dt.remove(R)}function zn(R){let z=Dt.get(R).programs;z!==void 0&&(z.forEach(function($){J.releaseProgram($)}),(R.isShaderMaterial||R.isNodeMaterial)&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,$,Y,Z,mt){z===null&&(z=sn);let Et=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,gt=Xd(R,z,$,Y,Z);ht.setMaterial(Y,Et);let Mt=$.index,It=1;if(Y.wireframe===!0){if(Mt=k.getWireframeAttribute($),Mt===void 0)return;It=2}let Ot=$.drawRange,Kt=$.attributes.position,At=Ot.start*It,Zt=(Ot.start+Ot.count)*It;mt!==null&&(At=Math.max(At,mt.start*It),Zt=Math.min(Zt,(mt.start+mt.count)*It)),Mt!==null?(At=Math.max(At,0),Zt=Math.min(Zt,Mt.count)):Kt!=null&&(At=Math.max(At,0),Zt=Math.min(Zt,Kt.count));let Ce=Zt-At;if(Ce<0||Ce===1/0)return;xt.setup(Z,Y,gt,$,Mt);let ge,pe=j;if(Mt!==null&&(ge=T.get(Mt),pe=at,pe.setIndex(ge)),Z.isMesh)Y.wireframe===!0?(ht.setLineWidth(Y.wireframeLinewidth*gn()),pe.setMode(G.LINES)):pe.setMode(G.TRIANGLES);else if(Z.isLine){let je=Y.linewidth;je===void 0&&(je=1),ht.setLineWidth(je*gn()),Z.isLineSegments?pe.setMode(G.LINES):Z.isLineLoop?pe.setMode(G.LINE_LOOP):pe.setMode(G.LINE_STRIP)}else Z.isPoints?pe.setMode(G.POINTS):Z.isSprite&&pe.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))pe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let je=Z._multiDrawStarts,Tt=Z._multiDrawCounts,rn=Z._multiDrawCount,re=Mt?T.get(Mt).bytesPerElement:1,Ki=Dt.get(Y).currentProgram.getUniforms();for(let Qe=0;Qe<rn;Qe++)Ki.setValue(G,"_gl_DrawID",Qe),pe.render(je[Qe]/re,Tt[Qe])}else if(Z.isInstancedMesh)pe.renderInstances(At,Ce,Z.count);else if($.isInstancedBufferGeometry){let je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Tt=Math.min($.instanceCount,je);pe.renderInstances(At,Ce,Tt)}else pe.render(At,Ce)};function th(R,z,$,Y){I!==null&&R.isNodeMaterial&&I.setObject(Y,R),oe===!0&&nt.setState(R,$,!1),R.transparent===!0&&R.side===me&&R.forceSinglePass===!1?(R.side=Ze,R.needsUpdate=!0,js(R,z,Y),R.side=Gi,R.needsUpdate=!0,js(R,z,Y),R.side=me):js(R,z,Y)}this.compile=function(R,z,$=null){$===null&&($=R),I!==null&&I.renderStart(R,z,$),M=Q.get($),M.init(z),S.push(M),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),R!==$&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),Ae=this.localClippingEnabled,oe=nt.init(this.clippingPlanes,Ae),oe===!0&&nt.setGlobalState(this.clippingPlanes,z),I!==null&&pt.render(M.state.shadowsArray,$,z);let Y=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let mt=Z.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){let gt=mt[Et];th(gt,$,z,Z),Y.add(gt)}else th(mt,$,z,Z),Y.add(mt)}),M=S.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(R,z,$=null){let Y=this.compile(R,z,$);return new Promise(Z=>{function mt(){if(Y.forEach(function(Et){let Mt=Dt.get(Et).currentProgram;(Mt===void 0||Mt.isReady())&&Y.delete(Et)}),Y.size===0){Z(R);return}setTimeout(mt,10)}fe.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ll=null;function Wd(R){ll&&ll(R)}function eh(){$i.stop()}function nh(){$i.start()}let $i=new Yu;$i.setAnimationLoop(Wd),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(R){ll=R,ot.setAnimationLoop(R),R===null?$i.stop():$i.start()},ot.addEventListener("sessionstart",eh),ot.addEventListener("sessionend",nh),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(R,z);let $=ot.enabled===!0&&ot.isPresenting===!0,Y=L!==null&&(W===null||$)&&L.begin(P,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(z),z=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,z,W),M=Q.get(R,S.length),M.init(z),M.state.textureUnits=Nt.getTextureUnits(),S.push(M),de.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?be.setFromArrayCamera(z):Ht.setFromProjectionMatrix(de,Fn,z.reversedDepth),Ae=this.localClippingEnabled,oe=nt.init(this.clippingPlanes,Ae),w=dt.get(R,v.length),w.init(),v.push(w),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Et=P.xr.getDepthSensingMesh();Et!==null&&cl(Et,z,-1/0,P.sortObjects)}cl(R,z,0,P.sortObjects),w.finish(),I!==null&&I.updateLights(M.state.lightsArray),P.sortObjects===!0&&w.sort(Lt,_e),mn=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,mn&&wt.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),oe===!0&&nt.beginShadows();let Z=M.state.shadowsArray;if(pt.render(Z,R,z),oe===!0&&nt.endShadows(),(Y&&L.hasRenderPass())===!1){let Et=w.opaque,gt=w.transmissive;if(M.setupLights(),z.isArrayCamera){let Mt=z.cameras;if(gt.length>0)for(let It=0,Ot=Mt.length;It<Ot;It++){let Kt=Mt[It];sh(Et,gt,R,Kt)}mn&&wt.render(R);for(let It=0,Ot=Mt.length;It<Ot;It++){let Kt=Mt[It];ih(w,R,Kt,Kt.viewport)}}else gt.length>0&&sh(Et,gt,R,z),mn&&wt.render(R),ih(w,R,z)}W!==null&&O===0&&(Nt.updateMultisampleRenderTarget(W),Nt.updateRenderTargetMipmap(W)),Y&&L.end(P),R.isScene===!0&&R.onAfterRender(P,R,z),xt.resetDefaultState(),H=-1,V=null,S.pop(),S.length>0?(M=S[S.length-1],Nt.setTextureUnits(M.state.textureUnits),oe===!0&&nt.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,I!==null&&I.renderEnd()};function cl(R,z,$,Y){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Et=z.isArrayCamera?be:Ht;if(!R.frustumCulled||R.intersectsFrustum(Et)){Y&&De.setFromMatrixPosition(R.matrixWorld).applyMatrix4(de);let gt=tt.update(R),Mt=R.material;Mt.visible&&w.push(R,gt,Mt,$,De.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Et=z.isArrayCamera?be:Ht;if(!R.frustumCulled||R.intersectsFrustum(Et)){let gt=tt.update(R),Mt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),De.copy(R.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),De.copy(gt.boundingSphere.center)),De.applyMatrix4(R.matrixWorld).applyMatrix4(de)),Array.isArray(Mt)){let It=gt.groups;for(let Ot=0,Kt=It.length;Ot<Kt;Ot++){let At=It[Ot],Zt=Mt[At.materialIndex];Zt&&Zt.visible&&w.push(R,gt,Zt,$,De.z,At,z)}}else Mt.visible&&w.push(R,gt,Mt,$,De.z,null,z)}}}let mt=R.children;for(let Et=0,gt=mt.length;Et<gt;Et++)cl(mt[Et],z,$,Y)}function ih(R,z,$,Y){let{opaque:Z,transmissive:mt,transparent:Et}=R;M.setupLightsView($),oe===!0&&nt.setGlobalState(P.clippingPlanes,$),Y&&ht.viewport(K.copy(Y)),Z.length>0&&zr(Z,z,$),mt.length>0&&zr(mt,z,$),Et.length>0&&zr(Et,z,$),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function sh(R,z,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let At=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new cn(1,1,{generateMipmaps:!0,type:At?Kn:Cn,minFilter:ke,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let mt=M.state.transmissionRenderTarget[Y.id],Et=Y.viewport||K;mt.setSize(Et.z*P.transmissionResolutionScale,Et.w*P.transmissionResolutionScale);let gt=P.getRenderTarget(),Mt=P.getActiveCubeFace(),It=P.getActiveMipmapLevel();P.setRenderTarget(mt),P.getClearColor(X),et=P.getClearAlpha(),et<1&&P.setClearColor(16777215,.5),P.clear(),mn&&wt.render($);let Ot=P.toneMapping;P.toneMapping=hi;let Kt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),oe===!0&&nt.setGlobalState(P.clippingPlanes,Y),zr(R,$,Y),Nt.updateMultisampleRenderTarget(mt),Nt.updateRenderTargetMipmap(mt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Zt=0,Ce=z.length;Zt<Ce;Zt++){let ge=z[Zt],{object:pe,geometry:je,material:Tt,group:rn}=ge;if(Tt.side===me&&pe.layers.test(Y.layers)){let re=Tt.side;Tt.side=Ze,Tt.needsUpdate=!0,rh(pe,$,Y,je,Tt,rn),Tt.side=re,Tt.needsUpdate=!0,At=!0}}At===!0&&(Nt.updateMultisampleRenderTarget(mt),Nt.updateRenderTargetMipmap(mt))}P.setRenderTarget(gt,Mt,It),P.setClearColor(X,et),Kt!==void 0&&(Y.viewport=Kt),P.toneMapping=Ot}function zr(R,z,$){let Y=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,mt=R.length;Z<mt;Z++){let Et=R[Z],{object:gt,geometry:Mt,group:It}=Et,Ot=Et.material;Ot.allowOverride===!0&&Y!==null&&(Ot=Y),gt.layers.test($.layers)&&rh(gt,z,$,Mt,Ot,It)}}function rh(R,z,$,Y,Z,mt){I!==null&&Z.isNodeMaterial&&I.setObject(R,Z),R.onBeforeRender(P,z,$,Y,Z,mt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(P,z,$,Y,R,mt),Z.transparent===!0&&Z.side===me&&Z.forceSinglePass===!1?(Z.side=Ze,Z.needsUpdate=!0,P.renderBufferDirect($,z,Y,Z,R,mt),Z.side=Gi,Z.needsUpdate=!0,P.renderBufferDirect($,z,Y,Z,R,mt),Z.side=me):P.renderBufferDirect($,z,Y,Z,R,mt),R.onAfterRender(P,z,$,Y,Z,mt)}function ah(R){let z=0;for(let $ of R)$.texture!==null&&z++;return z}function js(R,z,$){z.isScene!==!0&&(z=sn);let Y=Dt.get(R),Z=M.state.lights,mt=M.state.shadowsArray,Et=Z.state.version,gt=J.getParameters(R,Z.state,mt,z,$,M.state.lightProbeGridArray),Mt=J.getProgramCacheKey(gt),It=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let Ot=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=N.get(R.envMap||Y.environment,Ot),Y.envMapRotation=Y.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,It===void 0&&(R.addEventListener("dispose",qt),It=new Map,Y.programs=It,Y.programVariants=new Map);let Kt=It.get(Mt);if(Kt!==void 0){if(Y.currentProgram===Kt&&Y.lightsStateVersion===Et)return lh(R,gt),Kt}else gt.uniforms=J.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,$,gt),R.onBeforeCompile(gt,P),Kt=J.acquireProgram(gt,Mt),It.set(Mt,Kt),Y.uniforms=gt.uniforms;let At=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(At.clippingPlanes=nt.uniform),lh(R,gt),Y.needsLights=Zd(R),Y.lightsStateVersion=Et,Y.needsLights&&(At.ambientLightColor.value=Z.state.ambient,At.sunLights.value=Z.state.sun,At.sunLightShadows.value=Z.state.sunShadow,At.directionalLights.value=Z.state.directional,At.directionalLightShadows.value=Z.state.directionalShadow,At.spotLights.value=Z.state.spot,At.spotLightShadows.value=Z.state.spotShadow,At.rectAreaLights.value=Z.state.rectArea,At.ltc_1.value=Z.state.rectAreaLTC1,At.ltc_2.value=Z.state.rectAreaLTC2,At.pointLights.value=Z.state.point,At.pointLightShadows.value=Z.state.pointShadow,At.hemisphereLights.value=Z.state.hemi,At.sunShadowMatrix.value=Z.state.sunShadowMatrix,At.sunShadowCascade.value=Z.state.sunShadowCascade,At.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,At.spotLightMatrix.value=Z.state.spotLightMatrix,At.spotLightMap.value=Z.state.spotLightMap,At.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=ah(M.state.lightProbeGridArray),Y.currentProgram=Kt,Y.uniformsList=null,Kt}function qd(R,z,$,Y,Z){let mt=Dt.get(R),Et=mt.currentProgram.id+","+Y+","+Z,gt=mt.programVariants.get(Et);return gt===void 0?(gt=js(R,z,$),mt.programVariants.set(Et,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=Y,mt.toneMapping=Z),gt}function oh(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=Gs.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function lh(R,z){let $=Dt.get(R);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Xd(R,z,$,Y,Z){z.isScene!==!0&&(z=sn),Nt.resetTextureUnits();let mt=z.fog,Et=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,gt=W===null?P.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:$t.workingColorSpace,Mt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,It=N.get(Y.envMap||Et,Mt),Ot=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Kt=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),At=!!$.morphAttributes.position,Zt=!!$.morphAttributes.normal,Ce=!!$.morphAttributes.color,ge=hi;Y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ge=P.toneMapping);let pe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,je=pe!==void 0?pe.length:0,Tt=Dt.get(Y),rn=M.state.lights;if(oe===!0&&(Ae===!0||R!==V)){let ye=R===V&&Y.id===H;nt.setState(Y,R,ye)}let re=!1,Ki=!1;Y.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==rn.state.version||Z.isBatchedMesh&&Tt.batching===!1||!Z.isBatchedMesh&&Tt.batching===!0||Z.isBatchedMesh&&Tt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Tt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Tt.instancing===!1||!Z.isInstancedMesh&&Tt.instancing===!0||Z.isSkinnedMesh&&Tt.skinning===!1||!Z.isSkinnedMesh&&Tt.skinning===!0||Z.isInstancedMesh&&Tt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Tt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Tt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Tt.instancingMorph===!1&&Z.morphTexture!==null||Tt.envMap!==It||Y.fog===!0&&Tt.fog!==mt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==Ot||Tt.vertexTangents!==Kt||Tt.morphTargets!==At||Tt.morphNormals!==Zt||Tt.morphColors!==Ce||Tt.morphTargetsCount!==je||Tt.numLightProbeGrids!==ah(M.state.lightProbeGridArray)?re=!0:(Tt.outputColorSpace!==gt||Tt.toneMapping!==ge)&&(Ki=!0):(re=!0,Tt.__version=Y.version);let Qe=Tt.currentProgram;(re===!0||Ki===!0)&&(Qe=Ki===!0?qd(Y,z,Z,gt,ge):js(Y,z,Z),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,Qe,Tt));let kr=!1,Ii=!1,Ji=!1,te=Qe.getUniforms(),Ve=Tt.uniforms;if(ht.useProgram(Qe.program)&&(kr=!0,Ii=!0,Ji=!0),Y.id!==H&&(H=Y.id,Ii=!0),kr||V!==R){ht.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),te.setValue(G,"projectionMatrix",R.projectionMatrix),te.setValue(G,"viewMatrix",R.matrixWorldInverse);let ze=te.map.cameraPosition;ze!==void 0&&ze.setValue(G,pn.setFromMatrixPosition(R.matrixWorld)),ce.logarithmicDepthBuffer&&te.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&te.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,Ii=!0,Ji=!0)}if(Tt.needsLights&&(rn.state.sunShadowMap.length>0&&te.setValue(G,"sunShadowMap",rn.state.sunShadowMap,Nt),rn.state.directionalShadowMap.length>0&&te.setValue(G,"directionalShadowMap",rn.state.directionalShadowMap,Nt),rn.state.spotShadowMap.length>0&&te.setValue(G,"spotShadowMap",rn.state.spotShadowMap,Nt),rn.state.pointShadowMap.length>0&&te.setValue(G,"pointShadowMap",rn.state.pointShadowMap,Nt)),Z.isSkinnedMesh){te.setOptional(G,Z,"bindMatrix"),te.setOptional(G,Z,"bindMatrixInverse");let ye=Z.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),te.setValue(G,"boneTexture",ye.boneTexture,Nt))}Z.isBatchedMesh&&(te.setOptional(G,Z,"batchingTexture"),te.setValue(G,"batchingTexture",Z._matricesTexture,Nt),te.setOptional(G,Z,"batchingIdTexture"),te.setValue(G,"batchingIdTexture",Z._indirectTexture,Nt),te.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&te.setValue(G,"batchingColorTexture",Z._colorsTexture,Nt));let kn=$.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&B.update(Z,$,Qe),(Ii||Tt.receiveShadow!==Z.receiveShadow)&&(Tt.receiveShadow=Z.receiveShadow,te.setValue(G,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(Ve.envMapIntensity.value=z.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=Mx()),Ii){if(te.setValue(G,"toneMappingExposure",P.toneMappingExposure),Tt.needsLights&&Yd(Ve,Ji),mt&&Y.fog===!0&&ct.refreshFogUniforms(Ve,mt),ct.refreshMaterialUniforms(Ve,Y,ft,St,M.state.transmissionRenderTarget[R.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ye=b,ze=0;for(let ei of M.state.lightProbeGridArray)ei.texture!==null&&(ye.textures[ze]=ei.texture,ye.min[ze]=ei.boundingBox.min,ye.max[ze]=ei.boundingBox.max,ye.resolution[ze]=ei.resolution,ye.intensity[ze]=ei.intensity,ze++);for(let ei in ye)ye[ei].length=ze;Ve.probesSH.value=ye.textures,Ve.probesMin.value=ye.min,Ve.probesMax.value=ye.max,Ve.probesResolution.value=ye.resolution,Ve.probesIntensity.value=ye.intensity}Gs.upload(G,oh(Tt),Ve,Nt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Gs.upload(G,oh(Tt),Ve,Nt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&te.setValue(G,"center",Z.center),te.setValue(G,"modelViewMatrix",Z.modelViewMatrix),te.setValue(G,"normalMatrix",Z.normalMatrix),te.setValue(G,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let ye=Y.uniformsGroups;for(let ze=0,ei=ye.length;ze<ei;ze++){let hh=ye[ze];vt.update(hh,Qe),vt.bind(hh,Qe)}}return Qe}function Yd(R,z){R.ambientLightColor.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Zd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,z,$){let Y=Dt.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Dt.get(R.texture).__webglTexture=z,Dt.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let $=Dt.get(R);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,$=0){W=R,U=z,O=$;let Y=null,Z=!1,mt=!1;if(R){let gt=Dt.get(R);if(gt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(G.FRAMEBUFFER,gt.__webglFramebuffer),K.copy(R.viewport),st.copy(R.scissor),bt=R.scissorTest,ht.viewport(K),ht.scissor(st),ht.setScissorTest(bt),H=-1;return}else if(gt.__webglFramebuffer===void 0)Nt.setupRenderTarget(R);else if(gt.__hasExternalTextures)Nt.rebindTextures(R,Dt.get(R.texture).__webglTexture,Dt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ot=R.depthTexture;if(gt.__boundDepthTexture!==Ot){if(Ot!==null&&Dt.has(Ot)&&(R.width!==Ot.image.width||R.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(R)}}let Mt=R.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(mt=!0);let It=Dt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(It[z])?Y=It[z][$]:Y=It[z],Z=!0):R.samples>0&&Nt.useMultisampledRTT(R)===!1?Y=Dt.get(R).__webglMultisampledFramebuffer:Array.isArray(It)?Y=It[$]:Y=It,K.copy(R.viewport),st.copy(R.scissor),bt=R.scissorTest}else K.copy(Pt).multiplyScalar(ft).round(),st.copy(ne).multiplyScalar(ft).round(),bt=ie;if($!==0&&(Y=A),ht.bindFramebuffer(G.FRAMEBUFFER,Y)&&ht.drawBuffers(R,Y),ht.viewport(K),ht.scissor(st),ht.setScissorTest(bt),Z){let gt=Dt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,gt.__webglTexture,$)}else if(mt){let gt=z;for(let Mt=0;Mt<R.textures.length;Mt++){let It=Dt.get(R.textures[Mt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Mt,It.__webglTexture,$,gt)}}else if(R!==null&&$!==0){let gt=Dt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,gt.__webglTexture,$)}H=-1};function ch(R){let z=Dt.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=ce.textureFormatReadable(R.format),z.__typeReadable=ce.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,$,Y,Z,mt,Et,gt=0){if(!(R&&R.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let It=ht.getBoundFramebuffer(G.READ_FRAMEBUFFER);ht.bindFramebuffer(G.READ_FRAMEBUFFER,Mt);try{let Ot=R.textures[gt],Kt=Ot.format,At=Ot.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+gt);let Zt=ch(Ot);if(Zt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-Y&&$>=0&&$<=R.height-Z&&G.readPixels(z,$,Y,Z,ut.convert(Kt),ut.convert(At),mt)}finally{ht.bindFramebuffer(G.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(R,z,$,Y,Z,mt,Et,gt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(z>=0&&z<=R.width-Y&&$>=0&&$<=R.height-Z){let It=ht.getBoundFramebuffer(G.READ_FRAMEBUFFER);ht.bindFramebuffer(G.READ_FRAMEBUFFER,Mt);let Ot=R.textures[gt],Kt=Ot.format,At=Ot.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+gt);let Zt=ch(Ot);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ce),G.bufferData(G.PIXEL_PACK_BUFFER,mt.byteLength,G.STREAM_READ),G.readPixels(z,$,Y,Z,ut.convert(Kt),ut.convert(At),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(G.READ_FRAMEBUFFER,It);let ge=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await vu(G,ge,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ce),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,mt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ce),G.deleteSync(ge),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,$=0){let Y=Math.pow(2,-$),Z=Math.floor(R.image.width*Y),mt=Math.floor(R.image.height*Y),Et=z!==null?z.x:0,gt=z!==null?z.y:0;Nt.setTexture2D(R,0),ht.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,$,0,0,Et,gt,Z,mt),ht.unbindTexture()},this.copyTextureToTexture=function(R,z,$=null,Y=null,Z=0,mt=0){let Et,gt,Mt,It,Ot,Kt,At,Zt,Ce,ge=R.isCompressedTexture?R.mipmaps[mt]:R.image;if($!==null)Et=$.max.x-$.min.x,gt=$.max.y-$.min.y,Mt=$.isBox3?$.max.z-$.min.z:1,It=$.min.x,Ot=$.min.y,Kt=$.isBox3?$.min.z:0;else{let te=Math.pow(2,-Z);Et=Math.floor(R.width*te),gt=Math.floor(R.height*te),R.isDataArrayTexture?Mt=ge.depth:R.isData3DTexture?Mt=Math.floor(ge.depth*te):Mt=1,It=0,Ot=0,Kt=0}Y!==null?(At=Y.x,Zt=Y.y,Ce=Y.z):(At=0,Zt=0,Ce=0);let pe=ut.convert(z.format),je=ut.convert(z.type),Tt;z.isData3DTexture?(Nt.setTexture3D(z,0),Tt=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Nt.setTexture2DArray(z,0),Tt=G.TEXTURE_2D_ARRAY):(Nt.setTexture2D(z,0),Tt=G.TEXTURE_2D),ht.activeTexture(G.TEXTURE0),ht.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),ht.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ht.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let rn=ht.getParameter(G.UNPACK_ROW_LENGTH),re=ht.getParameter(G.UNPACK_IMAGE_HEIGHT),Ki=ht.getParameter(G.UNPACK_SKIP_PIXELS),Qe=ht.getParameter(G.UNPACK_SKIP_ROWS),kr=ht.getParameter(G.UNPACK_SKIP_IMAGES);ht.pixelStorei(G.UNPACK_ROW_LENGTH,ge.width),ht.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ge.height),ht.pixelStorei(G.UNPACK_SKIP_PIXELS,It),ht.pixelStorei(G.UNPACK_SKIP_ROWS,Ot),ht.pixelStorei(G.UNPACK_SKIP_IMAGES,Kt);let Ii=R.isDataArrayTexture||R.isData3DTexture,Ji=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let te=Dt.get(R),Ve=Dt.get(z),kn=Dt.get(te.__renderTarget),ye=Dt.get(Ve.__renderTarget);ht.bindFramebuffer(G.READ_FRAMEBUFFER,kn.__webglFramebuffer),ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ze=0;ze<Mt;ze++)Ii&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.get(R).__webglTexture,Z,Kt+ze),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.get(z).__webglTexture,mt,Ce+ze)),G.blitFramebuffer(It,Ot,It+Et,Ot+gt,At,Zt,At+Et,Zt+gt,G.DEPTH_BUFFER_BIT,G.NEAREST);ht.bindFramebuffer(G.READ_FRAMEBUFFER,null),ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Dt.has(R)){let te=Dt.get(R),Ve=Dt.get(z);ht.bindFramebuffer(G.READ_FRAMEBUFFER,F),ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let kn=0;kn<Mt;kn++)Ii?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,te.__webglTexture,Z,Kt+kn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,te.__webglTexture,Z),Ji?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ve.__webglTexture,mt,Ce+kn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ve.__webglTexture,mt),Z!==0?G.blitFramebuffer(It,Ot,It+Et,Ot+gt,At,Zt,At+Et,Zt+gt,G.COLOR_BUFFER_BIT,G.NEAREST):Ji?G.copyTexSubImage3D(Tt,mt,At,Zt,Ce+kn,It,Ot,Et,gt):G.copyTexSubImage2D(Tt,mt,At,Zt,It,Ot,Et,gt);ht.bindFramebuffer(G.READ_FRAMEBUFFER,null),ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ji?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Tt,mt,At,Zt,Ce,Et,gt,Mt,pe,je,ge.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Tt,mt,At,Zt,Ce,ge.width,ge.height,Mt,pe,ge.data):G.texSubImage3D(Tt,mt,At,Zt,Ce,Et,gt,Mt,pe,je,ge):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,mt,At,Zt,Et,gt,pe,je,ge.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,mt,At,Zt,ge.width,ge.height,pe,ge.data):G.texSubImage2D(G.TEXTURE_2D,mt,At,Zt,Et,gt,pe,je,ge);ht.pixelStorei(G.UNPACK_ROW_LENGTH,rn),ht.pixelStorei(G.UNPACK_IMAGE_HEIGHT,re),ht.pixelStorei(G.UNPACK_SKIP_PIXELS,Ki),ht.pixelStorei(G.UNPACK_SKIP_ROWS,Qe),ht.pixelStorei(G.UNPACK_SKIP_IMAGES,kr),mt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Tt),ht.unbindTexture()},this.initRenderTarget=function(R){Dt.get(R).__webglFramebuffer===void 0&&Nt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Nt.setTextureCube(R,0):R.isData3DTexture?Nt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Nt.setTexture2DArray(R,0):Nt.setTexture2D(R,0),ht.unbindTexture()},this.resetState=function(){U=0,O=0,W=null,ht.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var dn=`
precision highp float;
uniform float uRise;      // 0 \u8EBA\u5728\u7EB8\u4E0A\uFF0C1 \u7AD9\u8D77\u6765
uniform float uFrame;     // \u6CB8\u817E\u5E27\u53F7\uFF0C\u4E00\u79D2\u8DF3\u516B\u6B21
uniform vec2  uRes;       // \u753B\u5E03\u50CF\u7D20
uniform float uPx;        // \u4E00\u4E2A\u201C\u8BBE\u8BA1\u50CF\u7D20\u201D\u7B49\u4E8E\u591A\u5C11\u753B\u5E03\u50CF\u7D20
const float KX = .36, KY = .27;   // \u7EB8\u4E0A\u659C\u753B\u6CD5\uFF1A\u8D8A\u9760\u540E\u8D8A\u5F80\u53F3\u4E0A
float backOut(float t){ t = clamp(t,0.,1.); float s = 1.35; float u = t-1.; return 1. + (s+1.)*u*u*u + s*u*u; }
// k.x \u8D77\u8EAB\u5148\u540E\uFF080 \u5148 1 \u540E\uFF09\uFF0Czb \u8FD9\u4EF6\u4E1C\u897F\u811A\u4E0B\u90A3\u6761\u6298\u7EBF\u7684 z
vec3 rise(vec3 p, float delay, float zb){
  float r0 = uRise*1.7 - delay*.7, r = clamp(r0, 0., 1.);
  float e = r*r*(3.-2.*r);
  float ov = max(r0-1.,0.); float a = (e + .085*sin(ov*24.)*exp(-ov*7.5))*1.5707963;   // \u7ACB\u76F4\u4EE5\u540E\u50CF\u5F39\u7C27\u7247\u4E00\u6837\u6643\u4E24\u4E0B
  float d = backOut(clamp((r-.26)/.50, 0., 1.));                      // \u6298\u5230\u4E00\u534A\uFF0C\u539A\u5EA6\u624D\u6491\u5F00
  float bz = smoothstep(0.,1.,r);
  vec3 Y = vec3(0., sin(a), -cos(a));
  vec3 N = vec3(0., cos(a),  sin(a));
  float z = p.z - zb;
  vec3 Z = (1.-d)*(vec3(-KX,0.,0.) - KY*Y) + mix(.05, 1., d)*N;
  vec3 base = vec3(p.x - KX*zb*(1.-bz), 0., mix(KY*zb, zb, bz));
  return base + p.y*Y + z*Z + N*(1.-d)*(.32+.05*max(zb,0.));   // \u8EBA\u7740\u65F6\u9760\u524D\u7684\u538B\u5728\u4E0A\u9762
}
`,Ln=`
uniform sampler2D uNoise;   // R \u4E91\u72B6  G \u7B14\u89E6  B \u7EB8\u7C92  A \u7EC6\u70B9
`,sd=`
${dn}
uniform mat4 uShadowM;
#ifdef DYN
uniform vec2 uObj;          // \u8D77\u8EAB\u5148\u540E\u3001\u6298\u7EBF z
#endif
attribute vec3 color;
attribute vec4 aK;          // \u8D77\u8EAB\u5148\u540E\u3001\u6298\u7EBF z\u3001\u624B\u7ED8\u6697\u5904\u3001\u4EAE\u7A97
attribute vec2 aUv;
varying vec3 vC, vN, vW, vL;
varying vec4 vK, vS;
varying vec2 vUv2;
void main(){
  vec4 w = modelMatrix*vec4(position,1.);
  vL = w.xyz;
  vec2 o = aK.xy;
  #ifdef DYN
  o = uObj; vL = position*1.6;
  #endif
  w.xyz = rise(w.xyz, o.x, o.y);
  vW = w.xyz; vC = color; vK = aK; vUv2 = aUv;
  vN = normalize(mat3(modelMatrix)*normal);
  vS = uShadowM*w;
  gl_Position = projectionMatrix*viewMatrix*w;
}`,rd=`
uniform sampler2D uShadow;
uniform sampler2D uDecal;
uniform vec3 uInk, uPaper;
uniform float uPaint;       // \u4E0A\u8272\uFF1A0 \u767D\u7EB8\uFF0C1 \u753B\u5B8C
uniform float uNight;       // \u591C\u8272
uniform vec4 uLamp[4];      // \u706F\uFF1A\u4F4D\u7F6E\u3001\u534A\u5F84\uFF080 \u4E0D\u4EAE\uFF09
uniform vec3 uMoon;
uniform float uHatch, uFlash;
uniform float uShadowOn, uDrawn;
float nz(vec2 p){ return texture2D(uNoise, p).r; }

// \u6392\u7EBF\uFF1A\u6CBF\u56FA\u5B9A\u659C\u9762\u5207\u7269\u4F53\uFF0C\u7EBF\u5C31\u7C98\u5728\u7269\u4F53\u4E0A\uFF1B\u95F4\u8DDD\u6309\u5C4F\u5E55\u50CF\u7D20\u6311\u6863\uFF0C\u8FDC\u8FD1\u4E00\u6837\u5BC6
float hatch(vec3 p, vec3 dir, float dens, float amt){
  float s = dot(p, dir);
  float fw = max(fwidth(s), 1e-5);
  float want = uPx*dens*fw;
  float lv = log2(want); float f0 = exp2(floor(lv)); float bl = fract(lv);
  vec2 q = vec2(dot(p, vec3(dir.y,-dir.x,dir.z*.3)), s);
  float wob = (nz(q*.045 + uFrame*.37)-.5)*.9;
  float brk = texture2D(uNoise, vec2(q.x*.12, q.y*.021) + uFrame*.113).g;
  float a = abs(fract(s/(f0*2.)+wob*.35)-.5)*2.*(f0*2.)/fw*.5;
  float b = abs(fract(s/(f0*2.)+wob*.35+.5)-.5)*2.*(f0*2.)/fw*.5;
  float w = uPx*(.55+amt*1.5)*(.55+brk*.95);
  float la = 1.-smoothstep(w-.8, w+.8, a);
  float lb = (1.-smoothstep(w-.8, w+.8, b))*(1.-smoothstep(.35,.95,bl));
  return max(la, lb)*step(.2,brk+amt*.35);
}
float shadowAt(vec4 s, float bias){
  if(uShadowOn<.5) return 0.;
  vec3 q = s.xyz/s.w*.5+.5;
  if(q.x<.002||q.y<.002||q.x>.998||q.y>.998||q.z>1.) return 0.;
  vec2 j = (vec2(nz(q.xy*3.1+uFrame*.21), nz(q.yx*3.7+uFrame*.17))-.5)*.006;
  float v = 0.; vec2 e = vec2(.0007,0.);
  v += step(texture2D(uShadow,q.xy+j+e.xy).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j-e.xy).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j+e.yx).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j-e.yx).r+bias, q.z);
  return smoothstep(.3,.7,v*.25);
}
float lampAt(vec3 w, vec3 n, float j){
  float m = 0.;
  for(int i=0;i<4;i++){
    vec4 L = uLamp[i]; if(L.w<.01) continue;
    vec3 d = L.xyz-w; float r = length(d);
    float f = 1.-smoothstep(L.w-.12, L.w+.02, r + j*.9);
    m = max(m, f*smoothstep(-.12,.02,dot(n,d/r)));
  }
  return m;
}
vec3 grain(vec3 c){
  vec2 g = gl_FragCoord.xy/uPx;
  float a = texture2D(uNoise, g/300.).b, b = texture2D(uNoise, g/900.).r;
  return c*(1.-(a-.5)*.11-(b-.5)*.07);
}
vec3 nightTint(vec3 c){ float l = dot(c,vec3(.3,.55,.15)); return mix(c, mix(vec3(l),c,.7)*vec3(.44,.64,.65)+vec3(.0,.012,.016), uNight); }
`,ad=`
${dn}
${Ln}
${rd}
varying vec3 vC, vN, vW, vL;
varying vec4 vK, vS;
varying vec2 vUv2;
#ifdef CLIP
uniform float uClipY;
#endif
void main(){
  #ifdef CLIP
  if(vW.y>uClipY) discard;
  #endif
  vec3 n = normalize(vN);
  float j = nz(vL.xy*.16+vL.z*.11+uFrame*.07)-.5;
  float j2 = texture2D(uNoise, vec2(vL.x+vL.z,vL.y)*.11).g-.5;
  float ndl = dot(n, uMoon);
  float up = smoothstep(.55,1.,uRise);
  float sh = shadowAt(vS, .0022);
  float lit = smoothstep(.0,.09, ndl + (j+j2)*.16)*(1.-sh);
  float lamp = lampAt(vW, n, j)*uNight;
  float D = max((1.-lit)*.62*mix(.55,1.,up), 0.) + vK.z*.75;
  D *= mix(1.,.45,lamp);
  vec3 base = vC;
  // \u5370\u5728\u8868\u9762\u4E0A\u7684\u5B57\u548C\u56FE
  float dc = 0.;
  if(vUv2.x>-.5){ dc = texture2D(uDecal, vUv2).r*smoothstep(0.,.08,(uDrawn-.72)*3.6-(vL.x*.05+.3)+(nz(vL.xy*.9)-.5)*.3); }
  vec3 c = nightTint(base);
  c = mix(c, base, lamp*.96);
  c = mix(c, base, vK.w);
  c *= mix(1., .80, smoothstep(.42,.5,D+j*.1)*(1.-vK.w));
  // \u4E0A\u8272\u50CF\u6C34\u5F69\u6F2B\u4E0A\u6765\uFF0C\u8FB9\u4E0A\u79EF\u4E00\u9053\u6DF1\u7684
  float front = uPaint*21. - (vL.y + 5.) + (nz(vL.xz*.09+vL.y*.07)-.5)*5.;
  #ifdef DYN
  front = uPaint*17.-2.;
  #endif
  float pm = smoothstep(0.,.12,front);
  c = mix(uPaper, c, pm);
  c = mix(c, uInk, .35*pm*(1.-smoothstep(0.,.5,front)));
  c = mix(c, uInk, dc);
  float h1 = hatch(vL, vec3(.62,.70,.35), 6.2, smoothstep(.3,1.,D)*.8)*smoothstep(.34,.40,D+j*.16);
  float h2 = hatch(vL, vec3(-.55,.72,.42), 7.0, .35)*smoothstep(.80,.86,D+j*.16);
  float hk = max(h1,h2)*uHatch*(1.-vK.w);
  c = mix(c, uInk, hk*.86);
  if(uFlash>.5) c = mix(uPaper*1.06, uInk, max(dc, hk*.86));
  gl_FragColor = vec4(grain(c),1.);
}`,od=`
${dn}
${Ln}
#ifdef DYN
uniform vec2 uObj;
#endif
uniform float uHullPx, uHullBack;
attribute vec4 aK;
varying vec3 vL;
void main(){
  vec4 w = modelMatrix*vec4(position,1.);
  vec3 n = normalize(mat3(modelMatrix)*normal);
  vec2 o = aK.xy;
  #ifdef DYN
  o = uObj;
  #endif
  vL = w.xyz;
  vec3 a = rise(w.xyz, o.x, o.y), b = rise(w.xyz+n*.02, o.x, o.y);
  vec4 ca = projectionMatrix*viewMatrix*vec4(a,1.), cb = projectionMatrix*viewMatrix*vec4(b,1.);
  vec2 d = cb.xy/cb.w-ca.xy/ca.w; d *= uRes; float l = length(d); d = l>1e-6? d/l : vec2(0.);
  float nn = textureLod(uNoise, w.xy*.31+w.z*.17+uFrame*.23, 0.).r;
  float px = uHullPx*uPx*(.55+nn*.95)*clamp(pow(13./ca.w,.35),.55,1.9);
  ca.xy += d*px*2./uRes*ca.w;
  float hb=uHullBack;
  #ifdef DYN
  hb=min(hb,.04);
  #endif
  float ew=ca.w+hb; ca.z=(projectionMatrix[2][2]*(-ew)+projectionMatrix[3][2])/ew*ca.w;
  gl_Position = ca;
}`,ld=`
precision highp float;
uniform vec3 uInk; uniform float uHullShow;
varying vec3 vL;
void main(){ if(uHullShow<.01) discard; gl_FragColor = vec4(uInk,1.); }`,cd=`
${dn}
${Ln}
uniform float uDraw;        // 0..1 \u753B\u5230\u54EA\u4E86
uniform float uBoil, uMis, uWide, uBias;
#ifdef DYN
uniform vec2 uObj;
#endif
attribute vec3 iA, iB;
attribute vec4 iP;          // \u7B14\u753B\u5185\u8D77\u6B62\u957F\u5EA6\u3001\u603B\u957F\u3001\u79CD\u5B50
attribute vec4 iQ;          // \u7C97\u7EC6\u3001\u8D77\u8EAB\u5148\u540E\u3001\u6298\u7EBF z\u3001\u591C\u91CC\u53D8\u767D
attribute vec3 iT;          // \u8D77\u7B14\u3001\u6536\u7B14\u3001\u53E6\u4E00\u5934\u7684\u8D77\u8EAB\u5148\u540E
varying float vS, vU, vPxW, vChalk, vSeed;
#ifdef CLIP
varying float vWy;
#endif
float n1(float x, float s){ return textureLod(uNoise, vec2(x*.071, s), 0.).r-.5; }
void main(){
  float q = clamp((uDraw-iT.x)/max(iT.y-iT.x,1e-5),0.,1.);
  vec4 bad = vec4(2.,2.,2.,1.);
  float lim = q*iP.z;
  if(q<=0.||iP.x>lim){ gl_Position = bad; return; }
  #ifdef DYN
  vec4 a = projectionMatrix*viewMatrix*vec4(rise((modelMatrix*vec4(iA,1.)).xyz,uObj.x,uObj.y),1.);
  vec4 b = projectionMatrix*viewMatrix*vec4(rise((modelMatrix*vec4(iB,1.)).xyz,uObj.x,uObj.y),1.);
  #else
  vec4 a = projectionMatrix*viewMatrix*vec4(rise(iA,iQ.y,iQ.z),1.);
  vec4 b = projectionMatrix*viewMatrix*vec4(rise(iB,iT.z,iQ.z),1.);
  #endif
  float nr = .12;
  if(a.w<nr&&b.w<nr){ gl_Position = bad; return; }
  float ta=0., tb=1.;
  if(a.w<nr) ta=(nr-a.w)/(b.w-a.w); if(b.w<nr) tb=(nr-a.w)/(b.w-a.w);
  vec4 a2=mix(a,b,ta), b2=mix(a,b,tb);
  vec2 sa=a2.xy/a2.w*uRes*.5, sb=b2.xy/b2.w*uRes*.5;
  vec2 d=sb-sa; float L=max(length(d),.001); d/=L; vec2 nn=vec2(-d.y,d.x);
  float seed=iP.w;
  // \u8D77\u7B14\u6536\u7B14\u90FD\u591A\u51FA\u53BB\u4E00\u70B9\uFF0C\u50CF\u624B\u5FEB\u753B\u8FC7\u4E86\u5934
  float os=0.,oe=0.;
  if(iP.x<=.0001) os=uPx*(1.5+5.*fract(seed*7.31));
  if(iP.y>=iP.z-.0001) oe=uPx*(1.5+6.*fract(seed*3.17));
  float len01=(iP.y-iP.x)/iP.z;
  float t=position.x;
  float tEnd=min(1., (lim-iP.x)/max(iP.y-iP.x,1e-5));
  t=mix(-os/L, tEnd<1.?tEnd:1.+oe/L, t);
  float u=mix(iP.x,iP.y,clamp(mix(ta,tb,t),-.2,1.2));
  float amp=min(uPx*2.6, L/len01*.022+uPx*.25);
  float wob=n1(u*1.6+seed*31., seed*5.7)*2.2 + n1(u*4.3+seed*11., seed*9.1+uFrame*.173)*uBoil*1.5;
  float e=u/iP.z;
  float press=.38+.62*smoothstep(-.02,.10,e)*(1.-smoothstep(.86,1.04,e));
  #ifdef CORD
  press=1.;
  #endif
  press*=.72+.75*(n1(u*2.1+seed*3., seed*2.3+uFrame*.091)+.5);
  float s2=mix(a2.w,b2.w,.5);
  float wd=iQ.x*uWide*uPx*press*clamp(pow(13./s2,.38),.45,2.2);
  wd=max(wd,.9);
  float pad=1.;
  vec2 p=mix(sa,sb,t)+nn*(wob*amp+position.y*(wd*.5+pad))+vec2(1.5,-1.2)*uPx*uMis;
  float tc=t*a2.w/max(b2.w+t*(a2.w-b2.w),1e-4);
  vec4 c=mix(a2,b2,clamp(tc,0.,1.));
  // \u5F80\u955C\u5934\u65B9\u5411\u632A\u51E0\u5398\u7C73\uFF08\u4E16\u754C\u5355\u4F4D\uFF09\uFF0C\u7EBF\u5C31\u538B\u5728\u81EA\u5DF1\u7684\u9762\u4E0A\uFF0C\u53C8\u4E0D\u4F1A\u7A7F\u5230\u524D\u9762\u7684\u4E1C\u897F\u5916\u5934
  float ew=max(c.w-uBias,.05); float zz=(projectionMatrix[2][2]*(-ew)+projectionMatrix[3][2])/ew*c.w;
  gl_Position=vec4(p/(uRes*.5)*c.w,zz,c.w);
  #ifdef CLIP
  vWy=(modelMatrix*vec4(mix(iA,iB,clamp(t,0.,1.)),1.)).y;
  #endif
  vS=position.y*(wd*.5+pad); vPxW=wd*.5; vU=u; vChalk=iQ.w; vSeed=seed;
}`,hd=`
precision highp float;
uniform vec3 uInk, uChalk; uniform float uNight, uFrame, uLineA; uniform sampler2D uNoise;
varying float vS, vU, vPxW, vChalk, vSeed;
#ifdef CLIP
varying float vWy; uniform float uClipY;
#endif
void main(){
  #ifdef CLIP
  if(vWy>uClipY) discard;
  #endif
  float g=texture2D(uNoise, vec2(vU*.35+vSeed, vS*.03+uFrame*.13)).g;
  float r=vPxW*(.82+g*.36);
  float a=1.-smoothstep(r-.7,r+.7,abs(vS));
  gl_FragColor=vec4(mix(uInk,uChalk,vChalk*uNight), a*uLineA);
}`,ud=`
${dn}
uniform mat4 uShadowM; uniform float uFold, uCrease;
varying vec3 vW; varying vec2 vP; varying vec4 vS;
void main(){
  vec2 p=position.xy;          // x \u6A2A\u5411\uFF0Cy \u6CBF\u7EB8\u5F80\u4E0A\uFF08\u8857\u9762\u5904\u7B49\u4E8E -z\uFF09
  float a=uFold*1.5707963;
  float over=p.y-uCrease, R=.9;
  vec3 w=vec3(p.x,0.,-p.y);
  if(over>0.){
    float arc=min(over, R*a), th=a>1e-4?arc/R:0.;
    vec3 c=vec3(p.x, a>1e-4?R*(1.-cos(th)):0., -uCrease-(a>1e-4?R*sin(th):over));
    float rest=a>1e-4?max(over-R*a,0.):0.;
    w=c+rest*vec3(0.,sin(a),-cos(a));
  }
  vW=w; vP=p; vS=uShadowM*vec4(w,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,dd=`
${dn}
${Ln}
${rd}
uniform vec3 uSky, uSky2, uSnow;
uniform float uFold, uCrease, uFlood, uSwirl, uTime;
uniform vec4 uEdge;     // \u5DE6 \u53F3 \u8FD1\u8FB9 \u4E0A\u8FB9
varying vec3 vW; varying vec2 vP; varying vec4 vS;
void main(){
  // \u6495\u8FC7\u7684\u7EB8\u8FB9
  float en=(nz(vP*.05)-.5)*1.1+(nz(vP*.31)-.5)*.28;
  float e=min(min(vP.x-uEdge.x,uEdge.y-vP.x),min(vP.y+uEdge.z,uEdge.w-vP.y))+en;
  if(e<0.) discard;
  float j=nz(vP*.13+uFrame*.05)-.5;
  bool sky=vP.y>uCrease+.7;
  float sh=shadowAt(vS,.003);
  vec3 c=uPaper;
  // \u58A8\u4ECE\u6298\u75D5\u5F80\u4E24\u5934\u6F2B
  float dist=sky? (vP.y-uCrease)*.55 : (uCrease-vP.y)*1.35;
  float fr=uFlood*(sky?124.:50.)-11.-dist-abs(vP.x)*.12+(nz(vP*.035)-.5)*9.+(nz(vP*.16)-.5)*2.4;
  float fm=smoothstep(0.,.10,fr);
  float rim=fm*(1.-smoothstep(0.,.9,fr));
  if(sky){
    // \u591C\u7A7A\uFF1A\u5927\u7B14\u6392\u7EBF\u7ED5\u7740\u5C4B\u9876\u7684\u6F0F\u6597\u8F6C
    vec2 q=vP-vec2(0.,uCrease+13.); float r=length(q)+1e-3, an=atan(q.y,q.x);
    float band=textureLod(uNoise,vec2(an*.31830988+r*.012, r*.021)+uTime*.0012*uSwirl,0.).r+ .35*textureLod(uNoise,vec2(an*.6366197, r*.06),1.).r;
    band=mix(nz(q*.028+3.)*1.0+.18, band, smoothstep(4.,15.,r));
    vec3 s=mix(uSky,uSky2,smoothstep(.70,.715,band+(nz(vP*.4)-.5)*.05));
    float fw=max(fwidth(r),1e-4); float per=.95; float ln=abs(fract((r+an*.45359)/per+ (nz(q*.03)-.5)*1.3)-.5)*per/fw;
    float bk=textureLod(uNoise, vec2(an*2.2281692, r*.043)+uFrame*.05,1.).g;
    float hl=(1.-smoothstep(uPx*.6,uPx*1.7,ln))*step(.56,bk)*smoothstep(2.,9.,r)*smoothstep(1.2,.4,fw*per*4.);
    s=mix(s,uSky2*1.24,hl*.75*uNight);
    // \u6708\u4EAE\uFF1A\u4E00\u5757\u6CA1\u6CBE\u58A8\u7684\u7EB8
    vec2 mq=vP-vec2(11.9,uCrease+9.6); float mr=length(mq)+(nz(mq*.13+uFrame*.03)-.5)*.35, mw=fwidth(vP.x)*1.2;
    float md=length(mq-vec2(.75,.45))+(nz(mq*.2)-.5)*.3;
    vec3 mc=mix(uPaper,uPaper*vec3(.62,.76,.74),smoothstep(1.75,1.75+mw,md));
    mc=mix(mc,uInk,.8*smoothstep(1.7,1.8,md)*hatch(vec3(vP,0.),vec3(.62,.70,0.),6.,.4));
    s=mix(s,mc,smoothstep(1.95+mw,1.95-mw,mr)); s=mix(s,uInk,smoothstep(uPx*1.6*mw,uPx*.6*mw,abs(mr-1.95)));
    c=mix(c,s,fm);
  } else {
    float lamp=lampAt(vW,vec3(0.,1.,0.),j*1.2)*uNight;
    vec3 g=mix(uSnow, uSnow*vec3(.52,.70,.70), uNight);
    g=mix(g,uPaper,lamp);
    c=mix(c,g,fm);
    float far=smoothstep(3.,-9.,vW.z+j*3.);
    float D=sh*.62*uHatch+far*.12*uNight*(1.-lamp);
    D*=1.-lamp*.25;
    c*=1.-.16*step(.4,D)*fm;
    vec3 hp=vec3(vP.x,vP.y,0.);
    float h=hatch(hp,vec3(.80,.52,0.),6.4,.45)*smoothstep(.34,.4,D+j*.12);
    c=mix(c,uInk,h*.82*uHatch);
  }
  // \u6298\u75D5
  float cr=1.-smoothstep(.0,.55,abs(vP.y-uCrease-.45)); c*=1.-.14*cr*smoothstep(0.,.15,uFold)*(1.-uNight*.4);
  if(sky) c*=1.-.07*sin(uFold*3.14159)*(1.-fm);
  c=mix(c,uInk,rim*.45);
  // \u7EB8\u8FB9\u9732\u51FA\u767D\u82AF
  c=mix(c,uPaper*1.03,(1.-smoothstep(.10,.16,e))*.95);
  gl_FragColor=vec4(grain(c),1.);
}`;function Le(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function fd(i=256){let t=Le(7),e=new Uint8Array(i*i*4),n=(g,x)=>{let f=new Float32Array(g*x).map(()=>t());return(m,_)=>{let y=m/i*g,b=_/i*x,w=Math.floor(y),M=Math.floor(b),v=y-w,S=b-M;v=v*v*(3-2*v),S=S*S*(3-2*S);let L=f[M%x*g+w%g],P=f[M%x*g+(w+1)%g],E=f[(M+1)%x*g+w%g],I=f[(M+1)%x*g+(w+1)%g];return(L+(P-L)*v)*(1-S)+(E+(I-E)*v)*S}},s=[n(6,6),n(13,13),n(29,29),n(61,61)],r=[.5,.27,.15,.08],a=n(9,90),o=n(22,128),h=n(128,128),l=n(40,90),c=new Float32Array(i*i),d=9,u=-9;for(let g=0;g<i;g++)for(let x=0;x<i;x++){let f=0;s.forEach((m,_)=>f+=m(x,g)*r[_]),c[g*i+x]=f,d=Math.min(d,f),u=Math.max(u,f)}for(let g=0;g<i;g++)for(let x=0;x<i;x++){let f=(g*i+x)*4;e[f]=(c[g*i+x]-d)/(u-d)*255,e[f+1]=(a(x,g)*.55+o(x,g)*.45)*255,e[f+2]=(t()*.45+h(x,g)*.3+l(x,g)*.25)*255,e[f+3]=t()*255}let p=new Us(e,i,i,In);return p.wrapS=p.wrapT=Is,p.magFilter=Ye,p.minFilter=ke,p.generateMipmaps=!0,p.needsUpdate=!0,p}function pd(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),n=Le(21),s={};e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.fillStyle=e.strokeStyle="#fff",e.textBaseline="middle",e.textAlign="center";let r=(h,l,c,d,u,p)=>{e.save(),e.beginPath(),e.rect(l,c,d,u),e.clip(),e.translate(l,c),p(d,u),e.restore(),s[h]=[(l+2)/1024,1-(c+u-2)/1024,(l+d-2)/1024,1-(c+2)/1024]},a=(h,l,c,d,u)=>{e.lineWidth=u,e.lineCap="round",e.beginPath(),e.moveTo(h,l);let p=6;for(let g=1;g<=p;g++){let x=g/p;e.lineTo(h+(c-h)*x+(n()-.5)*3,l+(d-l)*x+(n()-.5)*3)}e.stroke()};r("sign",0,0,640,256,(h,l)=>{e.font="236px Bao",e.fillText("\u62A5\u9986",h/2+4,l/2+10,h-40)}),r("vert",640,0,160,440,(h,l)=>{e.font="150px Bao","\u591C\u73ED".split("").forEach((c,d)=>e.fillText(c,h/2,118+d*200))}),r("clock",800,0,224,224,h=>{let l=h/2;for(let c=0;c<12;c++){let d=c/12*6.2832,u=c%3?84:70;a(l+Math.sin(d)*u,l-Math.cos(d)*u,l+Math.sin(d)*96,l-Math.cos(d)*96,c%3?7:13)}}),r("news",0,256,512,512,(h,l)=>{e.font="92px Bao",e.fillText("\u591C\u73ED\u65B0\u95FB",h/2,62,h-40),a(16,118,h-16,118,8),a(16,130,h-16,130,3),e.strokeRect(24,156,200,150),e.lineWidth=5;for(let c=0;c<16;c++)a(30+c*12,300,60+c*12-c%5*9,200+c*37%60,5);for(let c=0;c<2;c++)for(let d=0;d<13;d++){let u=c?252:24,p=(c?162:330)+d*26;if(p>l-14)break;a(u,p,u+(d%5===4?110:c?232:200),p,9)}}),r("small",512,440,256,128,(h,l)=>{e.font="74px Bao",e.fillText("\u9001\u62A5",h/2,l/2+4)}),["\u4E00","\u4E8C","\u4E09"].forEach((h,l)=>r("n"+(l+1),640+l*60,940,60,80,(c,d)=>{e.font="56px Bao",e.fillText(h,c/2,d/2+2)})),["\u5934\u6761","\u4F01\u9E45","\u767E\u5BB6"].forEach((h,l)=>r("pf"+l,512+l*170,772,168,84,(c,d)=>{e.font="78px Bao",e.fillText(h,c/2,d/2+3,c-10)})),r("coin",850,850,170,150,(h,l)=>{e.font="104px Bao",e.fillText("5\u5143",h/2,l/2+4,h-8)}),r("manual",512,860,330,80,(h,l)=>{e.font="50px Bao",e.fillText("\u6CA1\u6709\u81EA\u52A8\u53D1\u5E03",h/2,l/2+2,h-24)}),r("stripe",768,440,256,256,(h,l)=>{for(let c=0;c<4;c++)e.fillRect(c*64,0,32,l)}),r("shadeA",512,570,256,200,(h,l)=>{e.beginPath(),e.ellipse(92,128,44,40,0,0,7),e.fill(),e.beginPath(),e.moveTo(34,104),e.lineTo(150,100),e.lineTo(96,44),e.fill(),e.beginPath(),e.ellipse(92,210,62,54,0,0,7),e.fill(),[[178,178,60,22],[184,156,52,20],[174,134,62,20],[186,114,44,18]].forEach(c=>e.fillRect(...c))}),r("machine",0,770,512,254,(h,l)=>{e.fillRect(40,190,430,64),e.fillRect(70,90,30,120),e.fillRect(400,70,34,140),[[160,130,56],[276,130,56],[218,60,34]].forEach(([c,d,u])=>{e.beginPath(),e.arc(c,d,u,0,7),e.lineWidth=16,e.stroke(),a(c-u,d,c+u,d,7),a(c,d-u,c,d+u,7)}),a(300,74,420,96,9),a(330,186,480,150,10)});let o=new xn(t);return o.anisotropy=4,o.generateMipmaps=!0,o.minFilter=ke,o.colorSpace=Ue,{tex:o,box:s}}var Se=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],Dr=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Lr=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Ho=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Fc=i=>Math.hypot(...i)||1e-9,qs=i=>{let t=Fc(i);return[i[0]/t,i[1]/t,i[2]/t]},pi=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],he=class i{constructor(t=1){this.R=Le(t),this.flat=this.buf(),this.round=this.buf(),this.lines=[],this.delay=0,this.zb=0,this.rank=1,this.jit=.05,this.dark=0,this.chalk=0}buf(){return{p:[],n:[],c:[],k:[],u:[]}}j(t,e=this.jit){return t+(this.R()-.5)*2*e}with(t,e){let n={};for(let s in t)n[s]=this[s],this[s]=t[s];return e(),Object.assign(this,n),this}vert(t,e,n,s,r,a,o){t.p.push(...e),t.n.push(...n),t.c.push(...s),t.k.push(this.delayAt?this.delayAt(e):this.delay,this.zb,r,a),t.u.push(...o||[-1,-1])}tri(t,e,n,s,r={}){let a=r.n||qs(Ho(Dr(e,t),Dr(n,t))),o=h=>(r.dark?Array.isArray(r.dark)?r.dark[h]:r.dark:0)+this.dark;[t,e,n].forEach((h,l)=>this.vert(this.flat,h,a,s,o(l),r.win||0,r.uv&&r.uv[l]))}quad(t,e,n,s,r,a={}){let o=a.dark,h=a.uv&&(a.uv.length===4&&typeof a.uv[0]=="number"?[[a.uv[0],a.uv[1]],[a.uv[2],a.uv[1]],[a.uv[2],a.uv[3]],[a.uv[0],a.uv[3]]]:a.uv),l=Array.isArray(o)?o:[o||0,o||0,o||0,o||0];this.tri(t,e,n,r,{...a,dark:[l[0],l[1],l[2]],uv:h&&[h[0],h[1],h[2]]}),this.tri(t,n,s,r,{...a,dark:[l[0],l[2],l[3]],uv:h&&[h[0],h[2],h[3]]})}line(t,e=2,n={}){this.lines.push({pts:t,w:e,dl:this.delayAt?t.map(this.delayAt):null,delay:this.delay,zb:this.zb,chalk:n.chalk??this.chalk,rank:n.rank??this.rank})}loop(t,e,n){this.line([...t,t[0]],e,n)}box(t,e,n,s,r,a,o,h={}){let l=h.top??1,c=h.lean??0,d=h.jit??this.jit,u=[];for(let m of[0,1])for(let[_,y]of[[-1,1],[1,1],[1,-1],[-1,-1]]){let b=m?l:1;u.push([this.j(t+_*s/2*b+m*c,d),e+m*r+(m?this.j(0,d):0),this.j(n+y*a/2*b,d)])}if(h.rot){let m=Math.cos(h.rot),_=Math.sin(h.rot);u.forEach(y=>{let b=y[0]-t,w=y[2]-n;y[0]=t+b*m+w*_,y[2]=n-b*_+w*m})}let p=h.cols||{},g=h.lw??2.4,x=h.dark||0,f=h.grime??0;if(this.quad(u[0],u[1],u[5],u[4],p.f||o,{dark:[x+f,x+f,x,x],uv:h.uvF}),this.quad(u[1],u[2],u[6],u[5],p.r||o,{dark:[x+f,x+f,x,x],uv:h.uvR}),this.quad(u[3],u[0],u[4],u[7],p.l||o,{dark:[x+f,x+f,x,x],uv:h.uvL}),this.quad(u[2],u[3],u[7],u[6],p.b||o,{dark:x}),h.noTop||this.quad(u[4],u[5],u[6],u[7],p.t||o,{dark:x,uv:h.uvT}),h.noBottom||this.quad(u[3],u[2],u[1],u[0],p.b||o,{dark:x+.3}),g){let m=h.edges||"all";this.loop([u[0],u[1],u[5],u[4]],g),this.line([u[5],u[6],u[7],u[4]],g*.85),this.line([u[1],u[2],u[6]],g*.85),this.line([u[0],u[3],u[7]],g*.7),this.line([u[2],u[3]],g*.6)}return u}poly(t,e,n={}){let s=n.uv;for(let r=1;r<t.length-1;r++)this.tri(t[0],t[r],t[r+1],e,{...n,uv:s&&[s[0],s[r],s[r+1]]});n.lw&&this.loop(t,n.lw)}prism(t,e,n,s,r={}){let a=r.jit??this.jit,o=t.map(([c,d])=>[this.j(c,a),this.j(d,a),n]),h=o.map(c=>[this.j(c[0],a*.5),c[1],e]);this.poly(o,s,{uv:r.uv}),this.poly([...h].reverse(),r.back||s),o.forEach((c,d)=>{let u=(d+1)%o.length;this.quad(h[d],h[u],o[u],c,r.sides&&r.sides[d]||r.side||s,{dark:r.sideDark||0})});let l=r.lw??2.4;return l&&(this.loop(o,l),this.loop(h,l*.7),o.forEach((c,d)=>this.line([c,h[d]],l*.8))),[o,h]}panel(t,e,n,s,r,a,o={}){let h=o.jit??this.jit*.7,l=qs(Ho(e,n)),c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,u])=>Lr(Lr(Lr(t,e,this.j(d*s/2,h)),n,this.j(u*r/2,h)),l,o.off??.02));return this.quad(c[0],c[1],c[2],c[3],a,{win:o.win,uv:o.uv,dark:o.dark}),o.lw!==0&&this.loop(c,o.lw??2),c}lathe(t,e,n,s,r,a,o={}){let h=o.hull===!1?this.flat:this.round,l=o.sx??1,c=o.sz??1,d=o.m,u=(x,f,m)=>{let _=[x*Math.cos(m)*l,f,x*Math.sin(m)*c];return d&&(_=d(_)),[_[0]+t,_[1]+e,_[2]+n]},p=s.map((x,f)=>{let m=s[Math.max(0,f-1)],_=s[Math.min(s.length-1,f+1)];return qs([_[1]-m[1],-(_[0]-m[0]),0])}),g=(x,f)=>{let m=[p[x][0]*Math.cos(f),p[x][1],p[x][0]*Math.sin(f)];return d&&(m=d(m)),qs(m)};for(let x=0;x<s.length-1;x++)for(let f=0;f<r;f++){let m=f/r*6.283185,_=(f+1)/r*6.283185,[y,b]=s[x],[w,M]=s[x+1],v=u(y,b,m),S=u(y,b,_),L=u(w,M,_),P=u(w,M,m),E=o.colAt?o.colAt(x,f):a,I=(o.dark||0)+this.dark,A=o.flip,F=[[v,g(x,m)],[P,g(x+1,m)],[L,g(x+1,_)],[v,g(x,m)],[L,g(x+1,_)],[S,g(x,_)]];(A?[0,2,1,3,5,4]:[0,1,2,3,4,5]).forEach(U=>{let O=F[U],W=A?O[1].map(H=>-H):O[1];this.vert(h,O[0],W,E,I,o.win||0)})}(o.rings||[]).forEach(([x,f])=>{let m=[],_=this.R()*6;for(let y=0;y<=22;y++)m.push(u(s[x][0],s[x][1],_+y/22*6.6));this.line(m,f)})}ball(t,e,n,s,r,a={}){let o=a.n||7,h=[];for(let l=0;l<=o;l++){let c=-Math.PI/2+l/o*Math.PI;h.push([Math.cos(c)*s,Math.sin(c)*s*(a.sy??1)])}this.lathe(t,e,n,h,a.seg||12,r,a)}tube(t,e,n,s={}){let r=s.seg||7,a=s.hull===!1?this.flat:this.round,o=[],h=[0,0,1];t.forEach((l,c)=>{let d=qs(Dr(t[Math.min(c+1,t.length-1)],t[Math.max(c-1,0)]));Math.abs(d[2])>.9&&(h=[0,1,0]);let u=qs(Ho(d,h)),p=Ho(u,d),g=[],x=Array.isArray(e)?e[0]+(e[1]-e[0])*c/(t.length-1):e;for(let f=0;f<r;f++){let m=f/r*6.283185,_=Lr([u[0]*Math.cos(m),u[1]*Math.cos(m),u[2]*Math.cos(m)],p,Math.sin(m));g.push([Lr(l,_,x),_])}o.push(g)});for(let l=0;l<o.length-1;l++)for(let c=0;c<r;c++){let d=(c+1)%r,u=o[l][c],p=o[l][d],g=o[l+1][d],x=o[l+1][c];[u,g,p,u,x,g].forEach(f=>this.vert(a,f[0],f[1],n,(s.dark||0)+this.dark,0))}}geometry(t){let e=this[t],n=new Ie,s=(r,a)=>new we(new Float32Array(r),a);return n.setAttribute("position",s(e.p,3)),n.setAttribute("normal",s(e.n,3)),n.setAttribute("color",s(e.c,3)),n.setAttribute("aK",s(e.k,4)),n.setAttribute("aUv",s(e.u,2)),n}merged(){let t=new i;for(let e of["p","n","c","k","u"])t.flat[e]=[...this.flat[e],...this.round[e]];return t.geometry("flat")}};function vn(i,{penSpeed:t=1,seg:e=7,order:n=!0}={}){let s=Le(99),r=.36,a=.27,o=(M,v)=>[M[0]-r*M[2],M[1]-a*M[2]],h=i.map(M=>{let v=0,S=[0];for(let L=1;L<M.pts.length;L++)v+=Fc(Dr(M.pts[L],M.pts[L-1])),S.push(v);return{...M,acc:S,total:Math.max(v,1e-4),seed:s()}});if(n){let M=[],v=[...new Set(h.map(L=>L.rank))].sort((L,P)=>L-P),S=[-14,0];for(let L of v){let P=h.filter(E=>E.rank===L);for(;P.length;){let E=0,I=1e9,A=!1;P.forEach((D,U)=>{let O=o(D.pts[0]),W=o(D.pts[D.pts.length-1]),H=Math.hypot(O[0]-S[0],O[1]-S[1]),V=Math.hypot(W[0]-S[0],W[1]-S[1]);H<I&&(I=H,E=U,A=!1),V<I&&(I=V,E=U,A=!0)});let F=P.splice(E,1)[0];if(A){F.pts=[...F.pts].reverse(),F.dl=F.dl&&[...F.dl].reverse();let D=[0],U=0;for(let O=1;O<F.pts.length;O++)U+=Fc(Dr(F.pts[O],F.pts[O-1])),D.push(U);F.acc=D}S=o(F.pts[F.pts.length-1]),M.push(F)}}h=M}let l=M=>M<=0?1:M===1?3:M===2?9:20,c=0,d=[];h.forEach(M=>{let v=Math.pow(M.total,.75)+.12;d.push([c,c+v]),c+=v/l(M.rank)});let u=Math.max(...d.map(M=>M[1])),p=[],g=[],x=[],f=[],m=[];h.forEach((M,v)=>{for(let S=0;S<M.pts.length-1;S++)p.push(...M.pts[S]),g.push(...M.pts[S+1]),x.push(M.acc[S],M.acc[S+1],M.total,M.seed),f.push(M.w,M.dl?M.dl[S]:M.delay,M.zb,M.chalk),m.push(d[v][0]/u,d[v][1]/u,M.dl?M.dl[S+1]:M.delay)});let _=new $n,y=[],b=[];for(let M=0;M<=e;M++)y.push(M/e,-1,0,M/e,1,0);for(let M=0;M<e;M++){let v=M*2;b.push(v,v+2,v+1,v+1,v+2,v+3)}_.setAttribute("position",new We(y,3)),_.setIndex(b);let w=(M,v,S)=>_.setAttribute(M,new An(new Float32Array(v),S));return w("iA",p,3),w("iB",g,3),w("iP",x,4),w("iQ",f,4),w("iT",m,3),_.instanceCount=p.length/3,_.boundingSphere=new Tn(new q,1e5),_}var C={paper:Se(15722194),ink:Se(1058346),sky:Se(1521981),sky2:Se(2050636),snow:Se(14474443),wall:Se(12832190),wallR:Se(11123116),wall2:Se(14341826),roof:Se(4154467),roofD:Se(2903632),tin:Se(13883595),tinIn:Se(2377546),wood:Se(9210744),woodD:Se(6186588),door:Se(3496026),trim:Se(15722194),stone:Se(10988704),lamp:Se(16249053),far:Se(2313808),far2:Se(1918023),HOT:Se(15859482),kraft:Se(12037266),dark:Se(1783354),mid:Se(8166034)};$t.enabled=!1;var Nr=i=>new q(...i),Go=class{constructor(t){let e=this.r=new Bo({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1});e.outputColorSpace=is,e.autoClear=!1,e.info.autoReset=!1,this.decal=pd();let n=1024;this.shadowRT=new cn(n,n,{depthTexture:new Yn(n,n,Pn),minFilter:xe,magFilter:xe}),this.shadowCam=new Os(-15,15,15,-9,1,60),this.moon=new q(-.52,.62,.6).normalize(),this.u={uRise:{value:1},uFrame:{value:0},uTime:{value:0},uRes:{value:new Gt(1,1)},uPx:{value:1},uNoise:{value:fd()},uDecal:{value:this.decal.tex},uShadow:{value:this.shadowRT.depthTexture},uShadowM:{value:new se},uShadowOn:{value:1},uInk:{value:Nr(C.ink)},uPaper:{value:Nr(C.paper)},uChalk:{value:new q(.55,.68,.64)},uPaint:{value:1},uNight:{value:1},uHatch:{value:1},uFlash:{value:0},uMoon:{value:this.moon},uLamp:{value:[0,1,2,3].map(()=>new Wt)},uDraw:{value:1},uDrawn:{value:1},uBoil:{value:1},uMis:{value:1},uWide:{value:1},uBias:{value:.07},uLineA:{value:1},uHullPx:{value:2.5},uHullShow:{value:1},uHullBack:{value:.03},uSky:{value:Nr(C.sky)},uSky2:{value:Nr(C.sky2)},uSnow:{value:Nr(C.snow)},uFold:{value:1},uCrease:{value:7},uFlood:{value:1},uSwirl:{value:1},uEdge:{value:new Wt(-68,68,6,98)}}}mat(t,e,n={},s={}){return new hn({vertexShader:t,fragmentShader:e,uniforms:{...this.u,...s},...n})}fill(t,e){return this.mat(sd,ad,{polygonOffset:!0,polygonOffsetFactor:1.2,polygonOffsetUnits:2,...t},e)}hull(t,e){return this.mat(od,ld,{side:Ze,...t},e)}line(t,e){return this.mat(cd,hd,{transparent:!0,depthWrite:!1,side:me,...t},e)}page(){return this.mat(ud,dd,{side:me,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:6})}figMats(t,e){let n={uObj:{value:new Gt(t,e)}},s={defines:{DYN:1}};return()=>({solid:[this.fill(s,n),this.hull(s,n)],line:this.line(s,n),u:n})}size(t,e,n){this.r.setPixelRatio(n),this.r.setSize(t,e,!1);let s=Math.round(t*n),r=Math.round(e*n);this.u.uRes.value.set(s,r),this.u.uPx.value=Math.max(.75,Math.min(s/620,r/860)*(t<e?1.18:1)),this.w=t,this.h=e,this.dpr=n}shadow(t,e,n=15){let s=this.shadowCam;s.left=-n,s.right=n,s.top=n,s.bottom=-n*.7,s.updateProjectionMatrix(),s.position.copy(e).addScaledVector(this.moon,32),s.lookAt(e),s.updateMatrixWorld(),this.u.uShadowM.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let r=this.r,a=this.u.uShadowOn.value,o=this.u.uShadow.value;this.u.uShadowOn.value=0,this.u.uShadow.value=null,s.layers.set(1),r.setRenderTarget(this.shadowRT),r.clear(!0,!0,!1),r.render(t,s),r.setRenderTarget(null),this.u.uShadowOn.value=a,this.u.uShadow.value=o}};function Xs(i){let t=new he(11);t.delayAt=l=>t.zb!==0?t.delay:.04+l[1]*.007;let e=[1,0,0],n=[0,1,0],s=[0,0,-1],r=(l,c,d,u,p,g)=>t.panel([l,c,g?.z??0],e,n,d,u,p,g),a=(l,c,d,u,p,g)=>t.panel([2.62+(g?.dx??0),c,l],s,n,d,u,p,g);t.with({rank:0,delay:.05,jit:.09},()=>{t.box(0,0,-2.4,5.1,3.3,4.8,C.wall,{cols:{r:C.wallR,l:C.wallR},lw:3.8,top:1.02,lean:.05,grime:.42})}),t.with({rank:0,delay:.2,jit:.08},()=>{t.box(.08,3.3,-2.35,5.7,2.75,5.15,C.wall2,{cols:{r:C.wall,l:C.wall},lw:3.8,top:.97,lean:-.12})}),t.with({rank:0,delay:.34,jit:.06},()=>{t.prism([[-2.75,6],[2.75,6.03],[-.05,8.25]],-4.85,.16,C.wall2,{lw:3.2,back:C.wall});let l=.22,c=(d,u,p,g,x)=>{let f=[d[0],d[1],g],m=[u[0],u[1],g],_=[d[0],d[1]+l*1.3,g],y=[u[0],u[1]+l*1.3,g],b=E=>[E[0]+t.j(0,.05),E[1],p],w=b(f),M=b(m),v=b(_),S=b(y),L=u[0]>d[0],P=(E,I)=>L?t.quad(...E,x,I):t.quad(E[1],E[0],E[3],E[2],x,I);return P([f,m,y,_]),P([_,y,S,v]),P([M,w,v,S]),L?t.quad(m,M,S,y,x):t.quad(M,m,y,S,x),P([w,M,m,f],{dark:.7}),t.loop([f,m,y,_],3.4),t.line([_,v,S,y],3),t.line([m,M,S],2.6),[_,y,v,S]};t.slabL=c([-.05,8.12],[-3.45,5.55],-5.1,.72,C.roof),t.slabR=c([-.05,8.12],[3.4,5.6],-5.1,.72,C.roof)}),t.with({rank:2,delay:.36},()=>{for(let l of[t.slabL,t.slabR])for(let c=1;c<6;c++){let d=pi(l[0],l[1],c/6),u=pi(l[2],l[3],c/6);d[1]+=.02,u[1]+=.02;let p=t.R()*.2,g=.55+t.R()*.45;t.line([pi(d,u,p),pi(d,u,g)],1.5);for(let x=0;x<6;x++){let f=p+(g-p)*(x+t.R()*.6)/6,m=pi(d,u,f),_=pi(pi(l[0],l[1],Math.min(1,(c+.8)/6)),pi(l[2],l[3],Math.min(1,(c+.8)/6)),f+.01);t.R()>.35&&t.line([m,_],1.3)}}}),t.with({rank:3,delay:.2},()=>{t.quad([-2.75,5.4,.24],[2.7,5.4,.24],[2.7,6,.24],[-2.7,6,.24],C.wall2,{dark:[0,0,.8,.8]}),t.quad([-2.55,2.75,.03],[2.6,2.75,.03],[2.62,3.32,.03],[-2.5,3.32,.03],C.wall,{dark:[0,0,.85,.85]})}),t.with({delay:.6,zb:0,rank:0,jit:.04},()=>{let d=u=>[u[0]+u[1]*.05,u[1]+u[0]*-.045,u[2]];t.lathe(-.05,8,-2.3,[[.62,0],[.66,.5],[.62,1],[2.95,3.25],[3.05,3.6]],22,C.tin,{m:d,rings:[[4,4.4],[3,2.4],[2,2.2]]}),t.lathe(-.05,8,-2.3,[[.3,.9],[2.8,3.22],[2.96,3.6]],22,C.tinIn,{m:d,flip:!0,hull:!1,dark:.3}),t.lathe(-.05,8,-2.3,[[2.93,3.6],[3.06,3.6]],22,C.trim,{m:d,hull:!1}),t.lathe(-.05,8,-2.3,[[.31,.9],[.02,.88]],14,C.ink,{m:d,hull:!1,flip:!0}),t.rank=2;for(let u=0;u<9;u++){let p=u/9*6.283+.2,g=(x,f)=>{let m=d([x*Math.cos(p),f,x*Math.sin(p)]);return[m[0]+-.05,m[1]+8,m[2]+-2.3]};t.line([g(.75,1.08),g(2.92,3.2)],1.8);for(let x of[.25,.5,.78]){let f=g(.66+2.3*x+.04,1+2.25*x),m=[f[0]+.05,f[1]+.07,f[2]];t.line([f,m],3)}}for(let u=0;u<12;u++){let p=u/12*6.283,g=(x,f)=>{let m=d([x*Math.cos(p),f,x*Math.sin(p)]);return[m[0]+-.05,m[1]+8,m[2]+-2.3]};t.line([g(.34,.98),g(1.5,2.1),g(2.72,3.2)],1.8)}for(let[u,p]of[[2.1,2.62],[1.2,1.84]]){let g=[];for(let x=0;x<=26;x++){let f=x/25*6.4,m=d([u*Math.cos(f),p,u*Math.sin(f)]);g.push([m[0]+-.05,m[1]+8,m[2]+-2.3])}t.line(g,1.8)}t.rank=1;for(let[u,p]of[[-1,.9],[1,.9],[1,-1],[-1,-1]])t.tube([[-.05+u*1.75,6.95,-2.3+p*1.7],[-.05+u*1.62,10.15,-2.3+p*1.05]],.075,C.wood)}),t.with({delay:.5,rank:1,zb:0},()=>{t.box(2.15,6.4,-3.7,.72,2.2,.72,C.kraft,{lw:2.8}),t.box(2.15,8.6,-3.7,.95,.22,.95,C.stone,{lw:2.6})}),t.with({rank:1,delay:.1},()=>{let l=i.machine;r(-1.02,1.62,2.5,1.72,C.trim,{off:.03,lw:3}),r(-1.02,1.62,2.22,1.46,C.lamp,{off:.06,lw:2,win:1,uv:[l[0],l[1]+.02,l[2],l[3]]}),t.line([[-1.02,.9,.09],[-1,2.36,.09]],2.6),t.line([[-2.12,1.72,.09],[.1,1.7,.09]],2.6),t.box(-1.02,.52,.14,2.75,.2,.34,C.wood,{lw:2.4}),r(1.5,1.32,1.36,2.5,C.trim,{off:.03,lw:3}),r(1.5,1.28,1.1,2.3,C.lamp,{off:.06,lw:2,win:1}),t.poly([[.98,.13,.08],[.55,.1,.95],[.55,2.42,.95],[.98,2.42,.08]].reverse(),C.door,{lw:2.8}),t.poly([[.97,.13,.08],[.54,.1,.95],[.54,2.42,.95],[.97,2.42,.08]],C.door,{}),t.loop([[.9,.4,.27],[.66,.4,.76],[.66,1.15,.76],[.9,1.15,.27]],1.6),t.loop([[.9,1.4,.27],[.66,1.4,.76],[.66,2.2,.76],[.9,2.2,.27]],1.6),t.box(1.5,0,.45,1.9,.16,.95,C.stone,{lw:2.6})}),t.with({rank:1,delay:.3,jit:.05},()=>{let l=i.sign;t.box(-.2,2.78,.28,3.9,1.18,.3,C.paper,{lw:3.8,uvF:l,cols:{r:C.stone,t:C.trim},lean:.06}),t.line([[-1.9,3.95,.3],[-1.75,4.45,.05]],2),t.line([[1.5,3.95,.3],[1.4,4.45,.05]],2)}),t.with({rank:1,delay:.4},()=>{for(let[l,c,d]of[[-1.35,1.25,i.shadeA],[1.3,1.1,null]])r(l,5,c+.24,1.34,C.trim,{z:.24,off:.02,lw:2.8}),r(l,5,c,1.12,d?C.lamp:C.dark,{z:.24,off:.05,lw:1.8,win:d?1:0,uv:d||void 0}),t.line([[l,4.45,.32],[l,5.55,.32]],2.2),t.box(l,4.2,.36,c+.5,.14,.3,C.wood,{lw:2.2});t.line([[.8,4.6,.32],[1.2,5.3,.32]],1.4,{chalk:1}),t.line([[1,4.55,.32],[1.35,5.15,.32]],1.4,{chalk:1})}),t.with({rank:1,delay:.5},()=>{let u=[],p=i.clock;for(let x=0;x<18;x++){let f=x/18*6.2832;u.push([-.05+Math.cos(f)*.62,6.95+Math.sin(f)*.6,.22])}t.poly(u,C.lamp,{win:.8,uv:u.map(x=>[(p[0]+p[2])/2+(x[0]- -.05)/.64*(p[2]-p[0])/2,(p[1]+p[3])/2+(x[1]-6.95)/.64*(p[3]-p[1])/2])});let g=[];for(let x=0;x<=22;x++){let f=x/20*6.2832+1;g.push([-.05+Math.cos(f)*.64,6.95+Math.sin(f)*.62,.22+.02])}t.line(g,3.2),t.line([[-.05,6.95,.22+.03],[-.05+.07,6.95+.3,.22+.03]],4.6),t.line([[-.05,6.95,.22+.03],[-.05+.17,6.95+.46,.22+.03]],3)}),t.with({rank:1,delay:.3},()=>{a(-3.3,1.9,1.3,1.2,C.trim,{lw:2.6}),a(-3.3,1.9,1.05,.95,C.lamp,{off:.05,lw:1.8,win:1}),t.line([[2.7,1.42,-3.3],[2.7,2.38,-3.3]],2),a(-1.4,4.9,1,1,C.trim,{dx:.3,lw:2.4}),a(-1.4,4.9,.78,.78,C.dark,{dx:.3,off:.05,lw:1.6}),t.delay=.55,t.tube([[.35,8.9,-1.7],[1.5,9,-1],[2.6,8.3,-.75],[3.15,7.2,-.72],[3.18,4.2,-.72],[3.16,2.2,-.72],[2.95,1.65,-.72],[2.5,1.5,-.72]],.2,C.tin,{seg:8});for(let l of[6.6,4.6,2.6])t.lathe(3.17,l,-.72,[[.27,-.1],[.29,0],[.27,.1]],9,C.stone)}),t.with({rank:3,delay:.15},()=>{let l=(c,d,u,p)=>{for(let g=0;g<3;g++){let x=1+(t.R()*2.4|0);for(let f=0;f<x;f++){let m=c+f*.5+g%2*.22,_=d+g*.2;p?t.loop([[2.66,_,u-m],[2.66,_,u-m-.4],[2.66,_+.15,u-m-.4],[2.66,_+.15,u-m]],1.2):t.loop([[m,_,u],[m+.4,_,u],[m+.4,_+.15,u],[m,_+.15,u]],1.2)}}};l(-2.4,.18,.06),l(-.15,4.55,.28),l(-2.6,5.35,.28),l(2.05,2.2,.06),l(1.6,.4,0,1),l(3.6,2.5,0,1),l(.3,2.4,0,1),l(2.2,4,.02)});let o=(l,c,d,u,p,g,x=0)=>{for(let f=0;f<g;f++)t.box(l+t.j(0,.05),c+f*.26,d+t.j(0,.05),u,.25,p,C.trim,{lw:2,rot:x+t.j(0,.12),uvT:i.news,jit:.025});t.line([[l-u*.1,c+g*.26+.02,d+p*.5],[l-u*.08,c+g*.26+.02,d-p*.5]],2.6)};t.with({rank:2,delay:.3,zb:.9},()=>{o(-1.55,0,.95,.95,.7,4),o(-.62,0,1.05,.9,.66,2,.25)}),t.with({rank:2,delay:.45,zb:-2},()=>{o(3.5,0,-2.4,.9,.9,5,.1)}),t.with({rank:1,delay:.4,zb:1.6},()=>{t.lathe(-5.6,0,1.6,[[.34,0],[.32,.22],[.13,.42],[.09,1.4],[.08,5]],9,C.dark),t.tube([[-5.6,4.95,1.6],[-5.6+.15,5.5,1.6],[-5.6+.7,5.72,1.6],[-5.6+1.15,5.5,1.6]],.07,C.dark),t.lathe(-5.6+1.2,5.02,1.6,[[.62,0],[.5,.16],[.12,.44],[.05,.6]],12,C.roof,{rings:[[0,2.6]]}),t.ball(-5.6+1.2,4.98,1.6,.2,C.lamp,{win:1,seg:9})}),t.with({rank:1,delay:.45,zb:-1},()=>{t.tube([[7.6,0,-1.2],[7.6+.12,4.5,-1.2],[7.6-.1,9.6,-1.2]],[.2,.13],C.woodD),t.box(7.6-.08,8.5,-1.2,2.5,.17,.17,C.woodD,{lw:2.2}),t.box(7.6-.06,7.8,-1.2,1.8,.15,.15,C.woodD,{lw:2});for(let u of[-1.1,-.4,.5,1.1])t.lathe(7.6+u-.08,8.66,-1.2,[[.07,0],[.1,.12],[.05,.25]],7,C.trim);let d=(u,p,g)=>{let x=[];for(let f=0;f<=12;f++){let m=f/12,_=pi(u,p,m);_[1]-=Math.sin(m*Math.PI)*g,x.push(_)}t.line(x,1.7,{chalk:.55})};d([7.6-1.18,8.9,-1.2],[3.3,6.5,-.4],.8),d([7.6-.48,8.9,-1.2],[3.3,6.2,-.9],1.1),d([7.6+.42,8.9,-1.2],[21,9.4,-2],1.7),d([7.6+1.02,8.9,-1.2],[21,9,-2],2.1)}),t.with({rank:2,delay:.3,zb:2.6},()=>{let d=(u,p,g)=>{let x=f=>{let m=[];for(let _=0;_<=18;_++){let y=_/17*6.283;m.push([u+Math.cos(y)*f,g+Math.sin(y)*f,p])}return m};t.line(x(g),4.2),t.line(x(g*.8),1.5);for(let f=0;f<6;f++){let m=f/6*3.14159;t.line([[u+Math.cos(m)*g*.8,g+Math.sin(m)*g*.8,p],[u-Math.cos(m)*g*.8,g-Math.sin(m)*g*.8,p]],1)}};d(5.4-1.35,2.4,.5),d(5.4+.95,2.4+.62,.5),d(5.4+.95,2.4-.62,.5),t.box(5.4+1,.72,2.4,1.7,.8,1.15,C.mid,{lw:2.8,uvF:[i.small[0]-.02,i.small[1],i.small[2]+.02,i.small[3]],top:1.06}),t.tube([[5.4-1.35,.5,2.4],[5.4-1.12,1.35,2.4],[5.4-1.02,1.62,2.4]],.05,C.dark),t.tube([[5.4-1.2,1.1,2.4],[5.4-.55,.55,2.4],[5.4+.4,.72,2.4]],.05,C.dark),t.tube([[5.4-.5,.55,2.4],[5.4-.38,1.2,2.4]],.05,C.dark),t.tube([[5.4-1.2,1.62,2.4-.32],[5.4-.98,1.62,2.4],[5.4-1.2,1.62,2.4+.32]],.045,C.dark),t.ball(5.4-.36,1.25,2.4,.2,C.dark,{sy:.45,seg:8});for(let u=0;u<3;u++)t.box(5.4+.65+u*.34,1.5,2.4+t.j(0,.1),.28,.28+t.R()*.2,.8,C.trim,{lw:1.8,jit:.03})}),t.with({rank:2,delay:0,zb:0},()=>{let l=(c,d,u,p,g)=>{let x=[];for(let f=0;f<=10;f++){let m=f/10;x.push([c+(u-c)*m,.03,d+(p-d)*m+(t.R()-.5)*.1])}t.line(x,g)};t.rank=0,l(-15,.5,-2.7,.22,2.6),t.rank=2,l(2.9,.3,15,.5,2.6),l(-15,4.6,15,4.35,2.8),l(-15,4.95,15,4.75,1.4);for(let c=0;c<9;c++){let d=1.6+c*.52,u=1.5+c*.34+c%2*.3,p=[];for(let g=0;g<=8;g++){let x=g/8*6.6;p.push([d+Math.cos(x)*.13,.03,u+Math.sin(x)*.08])}t.line(p,1.5)}});let h=(l,c,d,u,p,g,x)=>t.with({rank:3,delay:x,zb:c,jit:.12},()=>{let f=[[l-d/2,0],[l+d/2,0],[l+d/2,u],[l+d*.1,u+p],[l-d/2,u*.96]].map(([m,_])=>[t.j(m),_?t.j(_):0,c]);t.poly(f,g,{lw:2.2}),t.chalk=0;for(let m=0;m<3;m++)if(t.R()>.3){let _=l+(t.R()-.5)*d*.6,y=u*(.25+t.R()*.5);t.loop([[_,y,c+.03],[_+.5,y,c+.03],[_+.5,y+.6,c+.03],[_,y+.6,c+.03]],1.3)}});return h(-9.6,-4.2,5.2,4.2,1.5,C.far,.75),h(-14.8,-5.2,5.5,5.8,1.2,C.far2,.9),h(-5.3,-5.6,3.6,3.1,1.6,C.far2,.85),h(6.4,-5.2,4.6,3.6,1.8,C.far,.7),h(11.4,-5.8,5.4,5.2,1.1,C.far2,.85),h(16.4,-4.8,4.8,3.9,1.5,C.far,.95),t}var Fr=(i,t=3)=>{let e=new he(t);return i(e),{all:e.merged(),round:e.geometry("round")}},Ys=class{constructor(t,e,n){this.r=t,this.S=7,this.N=7;let s=(this.N+1)*this.S,r=this.g=new Ie;this.p=new Float32Array(s*3),this.n=new Float32Array(s*3),r.setAttribute("position",new we(this.p,3)),r.setAttribute("normal",new we(this.n,3));let a=new Float32Array(s*3),o=new Float32Array(s*4),h=new Float32Array(s*2).fill(-1);for(let c=0;c<s;c++)a.set(e,c*3);r.setAttribute("color",new we(a,3)),r.setAttribute("aK",new we(o,4)),r.setAttribute("aUv",new we(h,2));let l=[];for(let c=0;c<this.N;c++)for(let d=0;d<this.S;d++){let u=(d+1)%this.S,p=c*this.S;l.push(p+d,p+u,p+this.S+u,p+d,p+this.S+u,p+this.S+d)}r.setIndex(l),this.mesh=new Yt;for(let c of n){let d=new kt(r,c);d.frustumCulled=!1,d.userData.hull=c.userData.hull,this.mesh.add(d)}}set(t,e,n){let{N:s,S:r,p:a,n:o,r:h}=this,l=[0,0,0],c=[0,0,0];for(let d=0;d<=s;d++){let u=d/s,p=1-u;for(let w=0;w<3;w++)l[w]=p*p*t[w]+2*p*u*e[w]+u*u*n[w],c[w]=2*p*(e[w]-t[w])+2*u*(n[w]-e[w]);let g=Math.hypot(...c)||1;c[0]/=g,c[1]/=g,c[2]/=g;let x=c[1],f=-c[0],m=0;g=Math.hypot(x,f),g<.05&&(x=1,f=0,g=1),x/=g,f/=g;let _=f*c[2]-m*c[1],y=m*c[0]-x*c[2],b=x*c[1]-f*c[0];for(let w=0;w<r;w++){let M=w/r*6.2832,v=Math.cos(M),S=Math.sin(M),L=x*v+_*S,P=f*v+y*S,E=m*v+b*S,I=(d*r+w)*3;o[I]=L,o[I+1]=P,o[I+2]=E,a[I]=l[0]+L*h,a[I+1]=l[1]+P*h,a[I+2]=l[2]+E*h}}this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=!0}};function us(i,t,e={}){let{solid:n,line:s}=i(),r=new Yt,a=new Yt,o=new Yt;r.add(a),a.add(o);let h=(E,I,A)=>{let F=new Yt;for(let D of A||n){let U=new kt(D===n[1]?E.round:E.all,D);U.frustumCulled=!1,F.add(U)}return I.add(F),F},l=e.coat||C.mid,c=e.trousers||C.dark,d=C.paper;h(Fr(E=>{E.lathe(0,0,0,[[.02,.4],[.25,.41],[.37,.52],[.385,.7],[.33,.92],[.23,1.08],[.05,1.13]],14,l,{sz:.86,colAt:e.apron?(I,A)=>I<4&&A>=1&&A<=5?e.apron:I<2?c:l:I=>I<2?c:l}),e.scarf&&E.lathe(0,1.02,0,[[.2,0],[.29,.05],[.27,.13],[.16,.16]],12,e.scarf,{sz:.95})}),a),o.position.set(0,1.08,0),h(Fr(E=>{E.ball(0,.3,0,.39,d,{sy:.9,seg:16,n:9,win:.35});for(let I of[-1,1])E.ball(I*.14,.235,.352,e.glasses?.046:.058,C.ink,{sy:1.4,seg:7,n:5,hull:!1,win:1});if(e.glasses)for(let I of[-1,1]){let A=[],F=[];for(let D=0;D<=14;D++){let U=D/14*6.2832;A.push([I*.155+Math.cos(U)*.145,.235+Math.sin(U)*.14,.4])}E.tube(A,.02,C.ink,{seg:5,hull:!1})}e.glasses&&E.tube([[-.03,.25,.41],[.03,.25,.41]],.013,C.ink,{seg:5,hull:!1})}),o),h(Fr(E=>{let I=t.news,A=(K,st)=>[I[0]+(I[2]-I[0])*K,I[1]+(I[3]-I[1])*st],F=[-.5,.5,0],D=[.5,.52,0],U=[.03,1.02,0],O=[.02,.47,.38],W=[0,.49,-.38],H=(K,st,bt,X)=>{E.poly([K,st,bt],C.trim,{uv:X})};H(F,O,U,[A(0,.55),A(.5,.5),A(.5,1)]),H(O,D,U,[A(.5,.5),A(1,.55),A(.5,1)]),H(D,W,U,[A(0,.1),A(.5,.05),A(.5,.5)]),H(W,F,U,[A(.5,0),A(1,0),A(.5,.5)]),E.poly([W,D,O,F],C.kraft,{dark:.4});let V=(K,st,bt)=>[K[0]*st,K[1]+bt,K[2]*st];E.poly([V(F,1.08,-.05),V(O,1.1,-.05),V(O,1,.19),V(F,.9,.18)],C.trim,{uv:[A(0,.2),A(.5,.2),A(.5,.42),A(0,.42)]}),E.poly([V(O,1.1,-.05),V(D,1.08,-.05),V(D,.9,.18),V(O,1,.19)],C.trim,{uv:[A(.5,.2),A(1,.2),A(1,.42),A(.5,.42)]}),E.poly([V(D,1.08,-.05),V(W,1.1,-.05),V(W,1,.19),V(D,.9,.18)],C.trim),E.poly([V(W,1.1,-.05),V(F,1.08,-.05),V(F,.9,.18),V(W,1,.19)],C.trim)},5),o,[n[0]]);let u=[[p([-.5,.5,0],1.08,-.05),p([.02,.47,.38],1.1,-.05),p([.5,.52,0],1.08,-.05)],[p([-.5,.5,0],.9,.18),p([.02,.47,.38],1,.19),p([.5,.52,0],.9,.18),[.03,1.02,0],p([-.5,.5,0],.9,.18)],[p([-.5,.5,0],1.08,-.05),p([-.5,.5,0],.9,.18)],[p([.5,.52,0],1.08,-.05),p([.5,.52,0],.9,.18)],[p([.02,.47,.38],1,.19),[.03,1.02,0]],[p([.02,.47,.38],1.1,-.05),p([.02,.47,.38],1,.19)]];function p(E,I,A){return[E[0]*I,E[1]+A,E[2]*I]}let g=new kt(vn(u.map(E=>({pts:E,w:2.8,delay:0,zb:0,chalk:0,rank:0})),{order:!1}),s);g.frustumCulled=!1,g.renderOrder=5,o.add(g);let x=Fr(E=>E.ball(0,0,0,.125,d,{seg:10,n:6})),f=Fr(E=>E.lathe(0,0,.05,[[.02,0],[.17,.01],[.19,.08],[.13,.18],[.02,.21]],12,e.shoes||C.ink,{sz:1.35})),m=h(x,a),_=h(x,a),y=h(f,r),b=h(f,r),w=new Ys(.068,l,n),M=new Ys(.068,l,n),v=new Ys(.078,c,n),S=new Ys(.078,c,n);a.add(w.mesh,M.mesh),r.add(v.mesh,S.mesh);let L=new q,P={root:r,body:a,head:o,hL:m,hR:_,mats:n,lineMat:s,pose(E){a.position.set(E.sway||0,E.hop||0,0),a.rotation.set(E.lean||0,E.twist||0,E.tilt||0),a.scale.set(1+(E.sq||0)*.5,1-(E.sq||0),1+(E.sq||0)*.5),o.rotation.set(E.nod||0,E.turn||0,E.cock||0);let I=(W,H)=>[(W*.33+H[0])/2+W*(E.elbow??.16),(.9+H[1])/2-.12,H[2]/2+(E.ez??.02)],A=E.L||[-.52,.52,.1],F=E.R||[.52,.52,.1];m.position.set(...A),_.position.set(...F),w.set([-.27,.93,0],I(-1,A),A),M.set([.27,.93,0],I(1,F),F);let D=E.fl||[-.19,0,.02],U=E.fr||[.19,0,.02];y.position.set(...D),b.position.set(...U),y.rotation.set(E.flr||0,-.25,0),b.rotation.set(E.frr||0,.25,0);let O=.52+(E.hop||0);v.set([-.17+(E.sway||0),O,0],[(D[0]-.17)/2-.05,(D[1]+.1+O)/2,D[2]/2+.08],[D[0],D[1]+.1,D[2]]),S.set([.17+(E.sway||0),O,0],[(U[0]+.17)/2+.05,(U[1]+.1+O)/2,U[2]/2+.08],[U[0],U[1]+.1,U[2]])}};return P.pose({}),P}var md=["\u767E\u5EA6","B \u7AD9","\u5FAE\u535A","\u77E5\u4E4E","\u6296\u97F3","\u8D34\u5427"],gd=["\u9694\u58C1\u7684\u4ED9\u4EBA\u638C\u5F00\u82B1\u4E86","\u697C\u4E0B\u7684\u732B\u53C8\u5347\u804C\u4E86","\u539F\u6765\u5927\u5BB6\u90FD\u4E0D\u4F1A\u53E0\u88AB\u5B50","\u6709\u4EBA\u628A\u95F9\u949F\u8C03\u65E9\u4E86\u4E94\u5206\u949F","\u4ED6\u7EC8\u4E8E\u56DE\u4E86\u4E00\u4E2A\u201C\u55EF\u201D","\u4E00\u89C9\u9192\u6765\u5168\u53D8\u4E86","\u771F\u7684\u6709\u4EBA\u8FD9\u6837\u5403\u897F\u74DC","\u6700\u540E\u4E00\u4E2A\u77E5\u9053\u7684\u662F\u6211","\u8FD9\u628A\u4F1E\u5230\u5E95\u662F\u8C01\u7684","\u7535\u68AF\u91CC\u90A3\u53E5\u8BDD\u706B\u4E86","\u4E13\u5BB6\u8BF4\u4E86\u7B49\u4E8E\u6CA1\u8BF4","\u7B2C\u4E8C\u676F\u5976\u8336\u53BB\u54EA\u4E86","\u5979\u53EA\u8BF4\u4E86\u4E09\u4E2A\u5B57","\u8FDE\u591C\u5220\u4E86\u53C8\u53D1","\u51CC\u6668\u4E24\u70B9\u8C01\u8FD8\u6CA1\u7761","\u4E91\u4E5F\u4F1A\u8FF7\u8DEF","\u5927\u5BB6\u7A81\u7136\u90FD\u5728\u627E\u52FA\u5B50","\u770B\u5B8C\u6C89\u9ED8\u4E86","\u540E\u7EED\u6765\u4E86\u4F46\u6CA1\u5168\u6765","\u5341\u4E2A\u4EBA\u91CC\u4E5D\u4E2A\u70B9\u5934","\u6708\u4EAE\u4ECA\u5929\u8BF7\u5047\u4E86","\u4E00\u53EA\u9E3D\u5B50\u6253\u4E71\u4E86\u8BA1\u5212","\u5168\u7F51\u90FD\u5728\u7B49\u4E0B\u4E00\u53E5","\u5230\u5E95\u5148\u8FC8\u54EA\u53EA\u811A","\u8FD9\u8C01\u9876\u5F97\u4F4F","\u62D6\u978B\u53EA\u5269\u5DE6\u811A","\u53CD\u8F6C\u4E86\u53C8\u53CD\u8F6C","\u96EA\u4EBA\u88AB\u8981\u6C42\u51FA\u793A\u8BC1\u4EF6"];var xd=2;function bx(){let e=document.createElement("canvas"),n=Le(5);e.width=1024,e.height=1288;let s=e.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,1024,1288),s.fillStyle="#fff",s.textBaseline="middle",gd.forEach((a,o)=>{let h=o%xd*512,l=(o/xd|0)*92;s.save(),s.beginPath(),s.rect(h,l,512,92),s.clip(),s.translate(h+256,l+46),s.rotate((n()-.5)*.025);let c=md[o%6];s.font="30px Bao";let d=s.measureText(c).width+18;s.fillRect(-238,-25,d,50),s.fillStyle="#000",s.textAlign="center",s.fillText(c,-238+d/2,2),s.fillStyle="#fff",s.font="50px Shou",s.textAlign="left",s.fillText(a,-238+d+14,3,460-d),s.restore()});let r=new xn(e);return r.colorSpace=Ue,r.generateMipmaps=!0,r.minFilter=ke,r.anisotropy=4,r}var wx,Uc=()=>wx||=bx(),qi=`
${dn}
${Ln}
uniform float uTime, uRain, uSuck, uTick; uniform mat4 uCamW;
#ifndef FREE
attribute vec4 iS; attribute vec2 iH;   // \u968F\u673A\u6570\uFF1Bx: \u7B2C\u51E0\u6761\u5B57  y: 0 \u98CE\u66B4 1 \u8D34\u7740\u955C\u5934
#else
uniform float uRow; uniform vec4 uCurl;
#endif
varying vec2 vUv; varying float vRow, vF, vBand, vDead, vDim; varying vec3 vN;
mat3 rot(vec3 a, float t){ float c=cos(t),s=sin(t),o=1.-c; return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s, o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s, o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c); }
void main(){
  vec2 q=position.xy; vUv=uv; vDead=0.; vDim=0.;  // q.x \u2208 [-.5,.5]
  #ifdef FREE
  vRow=uRow; float len=1.;
  float th=q.x*uCurl.x+uCurl.y*sin(q.x*6.+uCurl.z);
  vec3 p=vec3(q.x*(1.-abs(uCurl.x)*.04), q.y*.17, (cos(q.x*uCurl.x)-1.)*(-.22)*sign(uCurl.x+.001)*abs(uCurl.x)*.6+uCurl.y*.09*sin(q.x*6.+uCurl.z));
  vec3 n=normalize(vec3(-th*.6,0.,1.));
  vec4 w=modelMatrix*vec4(p,1.); vN=normalize(mat3(modelMatrix)*n); vBand=th;
  #else
  vRow=iH.x; float k1=iS.x,k2=iS.y,k3=iS.z,k4=iS.w;
  float fl=uTick*.9+k1*40.;            // \u6296\u52A8\u62BD\u5E27
  float amp=.05+.05*k3, z=amp*sin(q.x*7.+fl)+.10*(k2-.5)*4.*q.x*q.x;
  float dz=amp*7.*cos(q.x*7.+fl)+.8*(k2-.5)*q.x;
  vec3 p=vec3(q.x,q.y*.17,z), n=normalize(vec3(-dz,0.,1.)); vBand=dz;
  vec4 w;
  if(iH.y<.5){
    // \u9F99\u5377\uFF1A\u4E0A\u5934\u5BBD\u5F97\u6CA1\u8FB9\uFF0C\u4E0B\u5934\u6536\u8FDB\u6F0F\u6597
    float u=fract(k1+uTime*(.018+.02*k4)); float e=1.-pow(1.-u,1.18);
    float R=1.35+pow(1.-e,1.25)*(8.+30.*k2)*uSpread, h=11.3+pow(1.-e,.92)*(14.+34.*k3)+sin(k4*50.+uTime*.7)*.5;
    float in2=smoothstep(.93,1.,u); R=mix(R,.35,in2); h=mix(h,9.4,in2);
    float an=k4*6.2832+e*5.4+uTime*.05;
    vec3 c=vec3(.1+R*cos(an),h,-2.3+R*sin(an));
    float s=(1.5+1.5*k3)*mix(uBig,1.,e*e)*smoothstep(0.,.05,u)*(1.-in2*.65)*smoothstep(0.,.12,uRain*1.12-fract(k1*7.7+k3))*mix(1.,smoothstep(uClear.x,uClear.y,distance(c,cameraPosition)),step(.01,uClear.y));
    if(uFace.w>0.){ vec3 fd=uFace.xyz-cameraPosition; float q2=clamp(dot(c-cameraPosition,fd)/dot(fd,fd),0.,1.); s*=smoothstep(uFace.w*.5,uFace.w,distance(c,cameraPosition+fd*q2)); }   // \u522B\u6321\u4F4F\u5C0F\u4EBA\u7684\u8138
    vec3 ax=normalize(vec3(k2-.5,.9,k3-.5));
    mat3 M=rot(ax,-an+1.5708+(k3-.5)*1.6+sin(fl*.31)*.35)*rot(vec3(1.,0.,0.),(k2-.5)*1.5+uTime*(.2+k3*.5)*.6)*rot(vec3(0.,0.,1.),(k4-.5)*1.1);
    w=vec4(c+M*(p*s),1.); vN=M*n;
  } else {
    // \u64E6\u7740\u955C\u5934\u8FC7\u53BB\u7684\u51E0\u6761\uFF0C\u5B57\u80FD\u770B\u6E05
    float asp=uRes.x/uRes.y, d=4.2+k1*7.; float hh=d*uHalf, ww=hh*asp;
    float y=fract(k2+uTime*(.022+.02*k3)+uSuck*(.35+k4*.5));
    float sd=k4<.5?-1.:1.;            // \u4ECE\u4E0A\u5934\u8FDB\uFF0C\u5F80\u4E24\u8FB9\u7529\u51FA\u53BB\uFF0C\u4E0D\u538B\u623F\u5B50\u548C\u5B57
    vec3 c=vec3(sd*(ww*mix(.05+k3*.5,1.0,y*y)+y*y*2.2)+sin(uTime*.4+k1*9.)*.2, mix(hh*1.3,-hh*.28,y), -d);
    mat3 M=rot(vec3(0.,0.,1.),(k3-.5)*1.3+sin(uTime*.5+k2*9.)*.12)*rot(normalize(vec3(.3,1.,0.)),sin(uTime*.45+k1*20.)*.55)*rot(vec3(1.,0.,0.),sin(uTime*.6+k3*20.)*.5);
    float s=(2.0+1.0*k3)*smoothstep(0.,.5,uHeroA*1.5-k1*.5);
    w=uCamW*vec4(c+M*(p*s),1.); vN=mat3(uCamW)*(M*n);
  }
  #endif
  vec4 v=viewMatrix*w; vF=dot(normalize((viewMatrix*vec4(vN,0.)).xyz),normalize(-v.xyz));
  gl_Position=projectionMatrix*v;
}`.replace("uniform mat4 uCamW;","uniform mat4 uCamW; uniform float uHalf, uHeroA, uBig, uSpread; uniform vec2 uClear; uniform vec4 uFace;"),Ex=qi.slice(0,qi.indexOf("void main(){"))+`
uniform float uHx, uFloor; uniform vec3 uX; attribute vec4 iD;   // \u79BB\u4E3B\u89D2\u591A\u8FDC\u3001\u6B7B\u5728\u54EA\u4E00\u5C42\u3001y\u3001z
void main(){
  vec2 q=position.xy; vUv=uv; vRow=iH.x; float k1=iS.x,k2=iS.y,k3=iS.z,k4=iS.w;
  float X=iD.y<.5?uX.x:iD.y<1.5?uX.y:uX.z, x=uHx+iD.x+sin(uTime*.5+k1*20.)*.35, d=max(x-X+.35,0.);
  float open=smoothstep(-17.,-8.,x), born=smoothstep(-17.6,-15.5,x);
  vec3 c=vec3(x, iD.z*mix(.35,1.,open)+sin(x*.6+k1*9.)*.3, iD.w*mix(.3,1.,open)+cos(x*.5+k2*9.)*.3);
  float land=uFloor+.12+k3*k3*.9, y0=c.y, bounce=min(d*1.2,.5+k4*.8);
  float fall=.62*max(d-.25*k4,0.)*max(d-.25*k4,0.);
  if(d>0.){ c.x=X-.30-bounce*.9-k1*1.4*smoothstep(0.,3.,d); c.z+=(k2-.5)*1.6*smoothstep(0.,3.,d); c.y=max(y0-fall,land); }
  float down=smoothstep(0.,1.1,d), lie=1.-smoothstep(0.,.6,c.y-land), mv=1.-lie*step(.01,d);
  float fl=uTick*.9*mv+k1*40., amp=(.05+.05*k3)*mix(1.,.5,lie*down), z=amp*sin(q.x*7.+fl)+.4*(k2-.5)*q.x*q.x, dz=amp*7.*cos(q.x*7.+fl)+.8*(k2-.5)*q.x;
  vec3 p=vec3(q.x,q.y*.17,z), n=normalize(vec3(-dz,0.,1.)); vBand=dz;
  float s=(1.7+1.3*k3)*born;
  mat3 F=rot(vec3(0.,1.,0.),-.45+(k2-.5)*1.1+sin(uTime*.6+k1*30.)*.25)*rot(vec3(1.,0.,0.),(k4-.5)*1.4)*rot(vec3(0.,0.,1.),(k3-.5)*.6);
  mat3 G=rot(vec3(0.,1.,0.),(k2-.5)*5.+d*mv*.8)*rot(vec3(1.,0.,0.),mix(d*2.5*(k1-.5),-1.45,lie))*rot(vec3(0.,0.,1.),(k3-.5)*(1.+d*mv));
  vec3 a=F*(p*s), b=G*(p*s); vec4 w=vec4(c+mix(a,b,down),1.); vN=mix(F*n,G*n,down); vDead=smoothstep(.2,2.6,d); vDim=.55+.45*smoothstep(1.,-3.,iD.w);
  vec4 v=viewMatrix*w; vF=dot(normalize((viewMatrix*vec4(vN,0.)).xyz),normalize(-v.xyz)); gl_Position=projectionMatrix*v;
}`,Zs=`
${dn}
${Ln}
uniform sampler2D uText; uniform vec3 uHot, uInk, uMoon; uniform float uInkIt, uBlank;
varying vec2 vUv; varying float vRow, vF, vBand, vDead, vDim; varying vec3 vN;
void main(){
  vec2 q=vUv; float asp=5.9;
  float nn=texture2D(uNoise, vec2(q.x*.9+vRow*.37,q.y*.13+uFrame*.11)).r-.5;
  vec2 e2=min(q,1.-q)*vec2(asp,1.); float e=min(e2.x+nn*.10,e2.y+nn*.09);
  if(e<.015) discard;
  float fw=fwidth(vUv.y)+1e-5;                // \u7EB8\u6761\u9AD8\u5EA6\u7684\u4E00\u4E2A\u50CF\u7D20
  float wpx=min(uPx*2.1*fw,.13);
  float ed=1.-smoothstep(.015+wpx*.7,.015+wpx*1.3+fw*.6,e);
  vec3 c=uHot;
  // \u80CC\u5149\u7684\u4E00\u6BB5\u753B\u51E0\u9053\u6392\u7EBF
  float sh=(1.-uBlank)*smoothstep(.10,.16,vBand*.28*sign(vF)+nn*.1);
  float s=(q.x*asp+q.y*.8)*5.5; float ln=1.-smoothstep(.10,.2,abs(fract(s+nn*.5)-.5));
  float det=smoothstep(.10,.02,fw);
  c=mix(c,uInk,sh*ln*.75*det); c=mix(c,c*vec3(.86,.90,.6),sh*.7);
  if(vF>0.){ vec2 cell=vec2(mod(vRow,2.),floor(vRow*.5)); vec2 uv=vec2((cell.x+clamp(q.x,.01,.99))/2.,1.-(cell.y+1.-clamp(q.y,.03,.97))/14.);
    #ifdef BIG
    uv=q;
    #endif
    float t=texture2D(uText,uv).r; c=mix(c,uInk,smoothstep(.3,.65,t)*mix(.75,1.,det)*(1.-uBlank)); }
  else c*=vec3(.93,.95,.75);
  c*=mix(vec3(1.),vec3(.70,.79,.62),vDim); c=mix(c, dot(c,vec3(.33))*vec3(.62,.80,.76)*.95, vDead);
  c=mix(c,uInk,ed*(1.-smoothstep(.12,.34,fw)));
  gl_FragColor=vec4(c,1.);
}`,Vo=class{constructor(t,e,n){let s=Le(77),r=this.tex=Uc();this.E=t,this.u={uText:{value:r},uHot:{value:new q(...C.HOT)},uRain:{value:0},uSuck:{value:0},uTick:{value:0},uHeroA:{value:0},uBig:{value:1.6},uSpread:{value:1},uClear:{value:new Gt},uFace:{value:new Wt},uHalf:{value:.5},uCamW:{value:new se},uInkIt:{value:0}};let a=new Zn(1,1,12,1),o=new $n;o.index=a.index,o.attributes.position=a.attributes.position,o.attributes.uv=a.attributes.uv;let h=e+n,l=new Float32Array(h*4),c=new Float32Array(h*2);for(let d=0;d<h;d++)if(l.set([s(),s(),s(),s()],d*4),c.set([d%28,d<e?0:1],d*2),d>=e){let u=d-e;l[d*4]=(u+.5)/n,l[d*4+1]=u*.618%1,l[d*4+3]=u*.382%1}o.setAttribute("iS",new An(l,4)),o.setAttribute("iH",new An(c,2)),o.instanceCount=h,o.boundingSphere=new Tn(new q,1e5),this.mesh=new kt(o,t.mat(qi,Zs,{side:me},this.u)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.base=a}big(t){let e=document.createElement("canvas");e.width=2048,e.height=512;let n=e.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,2048,512),n.fillStyle="#fff",n.font="300px Shou",n.textAlign="center",n.textBaseline="middle",n.fillText(t,1024,270,1960);let s=new xn(e);s.colorSpace=Ue,s.generateMipmaps=!0,s.minFilter=ke,s.anisotropy=4;let r={...this.u,uText:{value:s},uRow:{value:0},uCurl:{value:new Wt}},a=new kt(this.base,this.E.mat(qi,Zs,{side:me,depthTest:!1,transparent:!0,defines:{FREE:1,BIG:1}},r));return a.frustumCulled=!1,a.curl=r.uCurl.value,a.renderOrder=40,a}free(t){let e={...this.u,uRow:{value:t},uCurl:{value:new Wt(.6,.5,0,0)}},n=new kt(this.base,this.E.mat(qi,Zs,{side:me,defines:{FREE:1}},e));return n.frustumCulled=!1,n.curl=e.uCurl.value,n.renderOrder=7,n}};function vd(i,t,e,n){let s=Le(31),r=Uc(),a={uText:{value:r},uHot:{value:new q(...C.HOT)},uTick:{value:0},uHx:{value:0},uFloor:{value:n},uX:{value:new q(...e)}},o=new Zn(1,1,12,1),h=new $n;h.index=o.index,h.attributes.position=o.attributes.position,h.attributes.uv=o.attributes.uv;let l=new Float32Array(t*4),c=new Float32Array(t*2),d=new Float32Array(t*4);for(let f=0;f<t;f++){l.set([s(),s(),s(),s()],f*4),c.set([1+f%27,0],f*2);let m=f/t,_=m<.74?0:m<.94?1:2,y,b;do y=(s()*2-1)*3.1,b=-3.6+s()*6.4;while(Math.abs(y)<(b>-.5?1.25:.55));d.set([(s()*2-1)*(_?6:11)+(_?0:1),_,y,b],f*4)}let u=(f,m,_)=>h.setAttribute(f,new An(m,_));u("iS",l,4),u("iH",c,2),u("iD",d,4),h.instanceCount=t,h.boundingSphere=new Tn(new q,1e5);let p=new kt(h,i.mat(Ex,Zs,{side:me},a));p.frustumCulled=!1,p.renderOrder=7;let g={...a,uBlank:{value:0},uRow:{value:0},uCurl:{value:new Wt(.6,.5,0,0)}},x=new kt(o,i.mat(qi,Zs,{side:me,defines:{FREE:1}},g));return x.frustumCulled=!1,x.curl=g.uCurl.value,x.renderOrder=9,{mesh:p,hero:x,blank:g.uBlank,set({hx:f,tick:m}){a.uHx.value=f,a.uTick.value=m}}}var Tx=qi.slice(0,qi.indexOf("void main(){"))+`
attribute vec4 iD; uniform float uGo,uDie,uBul,uFloor,uX0;
void main(){
  vec2 q=position.xy; vUv=uv; vDim=0.; vRow=iH.x; float k1=iS.x,k2=iS.y,k3=iS.z,k4=iS.w, s=iD.z, fl=uTick*.9+k1*40.;
  float a=clamp((uGo-(.56+.34*iD.w))/.20+1.,0.,1.), fly=1.-a, hit=smoothstep(.94,1.,a), late=clamp((uGo-(.56+.34*iD.w))/.10,0.,1.);
  float go2=step(.80,k4), thr=go2*clamp((uDie-(.10+.45*k1))/.34,0.,1.); thr*=thr;   // \u4E94\u6761\u91CC\u653E\u8FC7\u53BB\u4E00\u6761\uFF0C\u8DDF\u7740\u4E3B\u89D2\u4E00\u8D77\u94BB
  float d=(1.-go2)*clamp((uDie-(.02+.42*(1.-(iD.x+3.7)/7.4)*.6+.12*k3))/.5,0.,1.), dead=step(.001,d); vDead=smoothstep(0.,.10,d);
  float amp=mix(.22,.028,hit), z=amp*sin(q.x*7.+fl), dz=amp*7.*cos(q.x*7.+fl); vBand=dz*.6; vec3 p=vec3(q.x,q.y*.17,z)*s*(1.+.30*hit*(1.-late)*(1.-dead)); vec3 n=normalize(vec3(-dz,0.,1.));
  vec3 L=rot(vec3(0.,0.,1.),(k2-.5)*1.5)*p, Ln=rot(vec3(0.,0.,1.),(k2-.5)*1.5)*n;
  vec3 ax=normalize(vec3(k2-.5,k3-.3,k4-.5)); mat3 T=rot(ax,fly*(4.+k3*6.)+d*(2.+4.*k4)+thr*(1.2+k3)); L=T*L; Ln=T*Ln;
  vec3 w0=vec3(L.z,L.y,-L.x), wn=vec3(Ln.z,Ln.y,-Ln.x);
  float y=iD.x, zz=iD.y, b=.02+max(0.,cos(y/3.7*1.5708)*cos(zz/4.1*1.5708)); float x=uX0-.62-.10*k1+b*uBul;
  vec3 c=vec3(x-fly*fly*34.-fly*3., mix(y,y*.8+sin(fly*9.+k1*6.)*1.2,fly), mix(zz,zz*.9,fly));
  c.y=max(c.y-d*d*17., uFloor+.05+.5*k2*k3); c.x-=d*(.4+1.6*k1); c.x+=thr*16.; c.yz*=1.+thr*.5;
  if(uGo<=.001) { gl_Position=vec4(2.,2.,2.,1.); return; }
  vN=wn; vec3 w=c+w0; vF=dot(wn,cameraPosition-w); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`;function _d(i,t,e,n){let s=Le(91),r={uText:{value:Uc()},uHot:{value:new q(...C.HOT)},uTick:{value:0},uGo:{value:0},uDie:{value:0},uBul:{value:0},uFloor:{value:n},uX0:{value:e}},a=new Zn(1,1,12,1),o=new $n;o.index=a.index,o.attributes.position=a.attributes.position,o.attributes.uv=a.attributes.uv;let h=new Float32Array(t*4),l=new Float32Array(t*2),c=new Float32Array(t*4);for(let p=0;p<t;p++)h.set([s(),s(),s(),s()],p*4),l.set([1+p%27,0],p*2),c.set([-3.5+7*(p*.618%1),-3.9+7.8*((p*.7549+.3)%1),3.4+s()*1.8,p/t],p*4);let d=(p,g,x)=>o.setAttribute(p,new An(g,x));d("iS",h,4),d("iH",l,2),d("iD",c,4),o.instanceCount=t,o.boundingSphere=new Tn(new q,1e5);let u=new kt(o,i.mat(Tx,Zs,{side:me},r));return u.frustumCulled=!1,u.renderOrder=7,{mesh:u,set(p,g,x,f){r.uGo.value=p,r.uDie.value=g,r.uBul.value=x,r.uTick.value=f}}}var ee=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Rt=(i,t,e)=>ee((i-t)/(e-t)),Ax=i=>i*i*(3-2*i),rt=(i,t,e)=>Ax(Rt(i,t,e)),it=(i,t,e)=>i+(t-i)*e,_n=(i,t=1.7)=>{let e=ee(i)-1;return 1+(t+1)*e*e*e+t*e*e};function Ee(i){let t=i.length,e=i[0].length,n=[];for(let s=1;s<e;s++){let r=[],a=new Array(t).fill(0);for(let o=0;o<t-1;o++)r.push((i[o+1][s]-i[o][s])/(i[o+1][0]-i[o][0]));for(let o=1;o<t-1;o++)a[o]=r[o-1]*r[o]<=0?0:2*r[o-1]*r[o]/(r[o-1]+r[o]);n.push(a)}return s=>{s=ee(s,i[0][0],i[t-1][0]);let r=0;for(;r<t-2&&s>i[r+1][0];)r++;let a=i[r+1][0]-i[r][0],o=(s-i[r][0])/a,h=o*o,l=h*o,c=[];for(let d=1;d<e;d++)c.push((2*l-3*h+1)*i[r][d]+(l-2*h+o)*a*n[d-1][r]+(-2*l+3*h)*i[r+1][d]+(l-h)*a*n[d-1][r+1]);return c}}var Oc=Math.PI/180,yd=new ci(0,0,0,"YXZ"),Md=new q;function $e(i,t,e=0,n=0){let[s,r,a,o,h,l,c,d]=t,u=h*Oc+Math.sin(n*.31)*.006*e,p=l*Oc+Math.sin(n*.23+1)*.01*e;Md.set(Math.sin(p)*Math.cos(u),Math.sin(u),Math.cos(p)*Math.cos(u)),i.position.set(s,r,a).addScaledVector(Md,o),yd.set(-u,p,d*Oc),i.quaternion.setFromEuler(yd),i.fov=c,i.updateProjectionMatrix(),i.updateMatrixWorld()}var Rx={wide:Ee([[0,1.2,0,-5.6,36,90,0,28,0],[.04,1.2,0,-5.6,36,90,0,28,0],[.16,1.3,1.6,-3.9,35,63,7,29,-2],[.5,1.3,2.5,-3.2,34,59,10,29,-3],[.56,1.2,3,-2.9,34,54,14,29,-3],[.68,1,4.6,-2.2,33,24,32,30,-1],[.82,1.1,5,-1.4,30.5,4,25,30,0],[1,2.3,5.15,-1,27,-4.8,15,30,0]]),tall:Ee([[0,.9,0,-4.9,38,90,0,31,0],[.04,.9,0,-4.9,38,90,0,31,0],[.16,.9,1.6,-3.4,40,62,7,31.5,-2],[.5,.9,2.4,-2.9,40,58,10,32,-3],[.56,.8,2.9,-2.8,40.5,53,14,32,-3],[.68,.6,4.4,-2.2,39.5,24,30,32,-1],[.82,.45,4.9,-1.4,37,5,23,32,0],[1,.55,5.75,-1,33.5,-5.3,13,32.5,0]])},Jn=.478,Cx=i=>i<.4?.47*rt(i,.09,.4):i<.462?.47+.01*Rt(i,.4,.462):i<Jn?it(.48,.63,Rt(i,.462,Jn)):it(.63,1,Rt(i,Jn,.62)),yn=.5,Px={wide:Ee([[0,2.3,5.15,-1,27,-4.8,15,30,0],[.24,-2,13.2,-2,30.5,-25,-9,60,-7],[yn,-2,14.4,-2,30.8,-26.6,6,63,4]]),tall:Ee([[0,.55,5.75,-1,33.5,-5.3,13,32.5,0],[.24,0,14.5,-2,34,-24,-8,72,-8],[yn,0,15.8,-2,34.4,-26,5,74,5]])},Ix={wide:Ee([[yn,0,12.7,-2.3,3,-30,20,84,8],[.7,0,12.8,-2.3,3,-34,62,84,-5],[.79,0,13.6,-2.3,5.4,8,84,74,-9],[.89,.05,11.4,-2.3,9.5,74,104,58,-4],[1,.12,8.95,-2.3,.5,88,130,52,0]]),tall:Ee([[yn,0,12.9,-2.3,3,-36,20,92,8],[.7,0,13,-2.3,3,-40,60,92,-5],[.79,0,13.8,-2.3,6.4,8,80,82,-9],[.89,.05,11.4,-2.3,10.5,74,100,62,-4],[1,.12,8.95,-2.3,.42,88,126,58,0]])},Wo=class{constructor(t,e){this.E=t;let n=this.scene=new Ti,s=t.decal.box,r=this.kit=Xs(s),a=(E,I,A,F)=>{let D=new kt(E,I);return D.frustumCulled=!1,D.renderOrder=A,F&&D.layers.enable(1),n.add(D),D},o=[];for(let E=-9;E<6.4;E+=1.9)o.push(E);for(let E=6.6;E<9.2;E+=.2)o.push(E);for(let E of[12,18,26,36,48,70,100])o.push(E);let h=[],l=[],c=10;o.forEach(E=>{for(let I=0;I<=c;I++)h.push(-70+140*I/c,E,0)});for(let E=0;E<o.length-1;E++)for(let I=0;I<c;I++){let A=E*(c+1)+I;l.push(A,A+1,A+c+2,A,A+c+2,A+c+1)}let d=new Ie;d.setAttribute("position",new We(h,3)),d.setIndex(l),this.page=a(d,t.page(),0),this.fill=a(r.merged(),t.fill(),1,!0),this.hull=a(r.geometry("round"),t.hull(),2),this.line=a(vn(r.lines),t.line(),6);let u=(E,I,A,F,D)=>{let U=us(t.figMats(D,A),s,E);return U.home=[I,A,F],U.root.position.set(I,.02,A),U.root.rotation.y=F,n.add(U.root),U.root.traverse(O=>{O.isMesh&&O.material===U.mats[0]&&O.layers.enable(1)}),U};this.boss=u({coat:C.dark,trousers:C.woodD,scarf:C.trim},2,1.75,.25,0),this.runner=u({coat:C.mid,trousers:C.dark,glasses:!0,apron:C.trim},-3.3,2.5,.5,.2);let p=new he(8);p.jit=.02;for(let E=0;E<5;E++)p.box(p.j(0,.03),E*.1,p.j(0,.03),.66,.1,.5,C.trim,{lw:1.8,uvT:s.news});let g=this.runner;this.stack=new Yt;let x=new kt(p.merged(),g.mats[0]),f=new kt(vn(p.lines,{order:!1}),g.lineMat);x.layers.enable(1),f.renderOrder=6,x.frustumCulled=f.frustumCulled=!1,this.stack.add(x,f),g.body.add(this.stack),this.stack.position.set(0,.6,.52);let m=new he(9);m.lathe(0,0,0,[[.02,0],[.21,.03],[.2,.2],[.11,.4],[.02,.46]],10,C.ink,{sz:1.1}),m.ball(0,.5,.06,.16,C.ink,{seg:9,n:6});for(let E of[-1,1])m.lathe(E*.09,.58,.05,[[.07,0],[.005,.16]],5,C.ink),m.ball(E*.06,.52,.2,.028,C.paper,{seg:6,n:4,hull:!1,win:1});let _=t.figMats(.4,.9)();this.cat=new kt(m.merged(),_.solid[0]),this.cat.position.set(-.55,.52,1.12),this.cat.frustumCulled=!1,n.add(this.cat);let y=new he(2);y.tube([[0,.06,0],[.2,.02,.06],[.32,-.18,.1],[.28,-.42,.12],[.4,-.52,.12]],[.05,.03],C.ink),this.tail=new kt(y.merged(),_.solid[0]),this.tail.position.set(-.45,.52,1.3),this.tail.frustumCulled=!1,n.add(this.tail);let b=new he(4);b.ball(0,0,0,.5,C.snow,{seg:10,n:7});let w=b.merged(),M=t.figMats(.5,0)();this.smoke=[0,1,2,3,4].map(()=>{let E=new Yt;return M.solid.forEach(I=>{let A=new kt(w,I);A.frustumCulled=!1,E.add(A)}),n.add(E),E});let v=e?110:220,S=new Float32Array(v*3);for(let E=0;E<v;E++)S.set([(r.R()-.5)*40,r.R()*24,r.R()*26-6],E*3);let L=new Ie;L.setAttribute("position",new we(S,3)),this.snow=a(L,t.mat("uniform float uTime,uPx; uniform vec2 uRes; uniform float uNight; void main(){ vec3 p=position; p.y=mod(p.y-uTime*(.5+fract(p.x*7.)*.5),24.); p.x+=sin(uTime*.5+p.z*3.)*.5; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=uPx*clamp(70./-v.z,1.6,7.)*(.6+fract(p.z*9.)*.7)*uNight; }","precision highp float; uniform vec3 uPaper; void main(){ vec2 q=gl_PointCoord-.5; if(length(q)>.46) discard; gl_FragColor=vec4(uPaper*.86,1.); }"),8),this.snow.isPoints=!0,n.remove(this.snow),this.snow=new rs(L,this.snow.material),this.snow.frustumCulled=!1,this.snow.renderOrder=8,n.add(this.snow),this.strips=new Vo(t,e?900:1500,e?9:12),n.add(this.strips.mesh),this.first=this.strips.free(0),n.add(this.first),this.big=this.strips.big("\u53CD\u8F6C\u4E86\u53C8\u53CD\u8F6C"),n.add(this.big),this.bm=new se,this.bm2=new se;let P=[];for(let[E,I,A,F,D]of[[-3.6,.9,2.5,4.3,5],[3.9,.9,-1.1,.5,5],[0,1.4,1.1,2.05,4]])for(let U=0;U<D;U++){let O=A+(F-A)*U/(D-1),W=.5,H=1.5+U%2*.8,V=Math.cos(O),K=Math.sin(O);P.push({pts:[[E+V*W,.1,I+K*W],[E+V*H,.1,I+K*H]],w:6,delay:0,zb:0,chalk:0,rank:5})}this.popU={uDraw:{value:0},uLineA:{value:1},uRise:{value:1}},this.pop=a(vn(P,{order:!1}),t.line({},this.popU),9),this.tgt=new q(.6,3,-1),this.lampBase=[[1.7,1.5,1,3.5],[-1,1.2,1.4,3.1],[-4.4,4.7,1.7,5.6],[3.4,1.6,-3.3,2]],this.key=""}update(t,e,n,s,r,a){this.bg=n>.1?1521981:1058346;let o=this.E.u,h=Math.floor(s*8),l=h/8,c=n>0;$e(t,c?(n<yn?Px:Ix)[r](n):Rx[r](e),c?it(1,0,rt(n,.7,.9)):rt(e,.8,1),s);{let X=c?0:Math.exp(-Math.max(0,e-Jn)*90)*(e>=Jn?1:0);X>.01&&(t.position.y+=Math.sin(e*2600)*.35*X,t.position.x+=Math.cos(e*3100)*.22*X,t.updateMatrixWorld())}t.near=c&&n>=yn?.08:1,t.far=220,t.updateProjectionMatrix(),o.uRise.value=Cx(e),o.uFold.value=it(0,1,_n(rt(e,.3,.72),.5)),o.uPaint.value=rt(e,.58,.8),o.uFlood.value=Math.pow(Rt(e,.59,.87),1.5),o.uNight.value=rt(e,.66,.82),o.uHatch.value=rt(e,.12,.34),o.uHullBack.value=.03+.22*rt(e,.12,.2)*(1-rt(e,.38,.45));let d=Rt(e,.82,.925),u=d<=0?0:d<.25?1:d<.4?0:d<.55?.9:d<.62?.2:1,p=a?1:1+(Math.sin(h*12.9)>.93?-.05:0);this.lampBase.forEach((X,et)=>{let lt=ee(Rt(e,.82+et*.02,.93+et*.015)*3);o.uLamp.value[et].set(X[0],X[1],X[2],X[3]*(et===2?u*p:_n(lt)))});let g=c?rt(n,0,.2):0,x=Math.sin(l*5),f=Math.abs(Math.sin(l*5));this.boss.pose({R:[.6+.05*x,it(1.32,1.6,g)+.07*x,.12],L:[-.5,.56,.16],hop:.02*f+(c?0:.5*Math.sin(3.14159*Rt(e,Jn,Jn+.045))),tilt:-.05+.03*x,nod:-.05-g*.5,turn:-.15+g*.1,cock:.05*x});let m=c?1:rt(e,.88,.96)*0,_=l*9,y=this.runner,b=y.home;y.pose({L:[-.34,.7,.5],R:[.34,.7,.5],elbow:.2,fl:[-.19,Math.max(0,Math.sin(_))*.22*m,.02+Math.cos(_)*.26*m],fr:[.19,Math.max(0,-Math.sin(_))*.22*m,.02-Math.cos(_)*.26*m],hop:.03*f+m*.05*Math.abs(Math.sin(_)),lean:.04+.12*m,nod:-.04,turn:.22*Math.sin(l*.9),tilt:.03*x});let w=s*.09%1,M=w<.5?1:-1,v=c?it(b[0],it(-3.6,.6,w<.5?w*2:2-w*2),rt(n,0,.08)):b[0];if(y.root.position.set(v,.02,b[1]),y.root.rotation.y=c?M*1.35:b[2],this.stack.visible=!(c&&n>=yn),c&&n>=yn){let X=220*Math.PI/180,et=1.55,lt=Math.sin(l*6);y.root.position.set(-.05+3*Math.sin(X),11.02,-2.3+3*Math.cos(X)),y.root.rotation.y=X+Math.PI,y.root.scale.setScalar(et),y.pose({L:[-.62-.06*lt,1.62+.1*lt,.22],R:[.58+.05*lt,1.7-.12*lt,.2],elbow:.22,fl:[-.3,.14+.05*lt,.5],fr:[.3,.14-.05*lt,.5],flr:-.5,frr:-.5,nod:-.32,turn:.25*Math.sin(l*1.3),tilt:.07*Math.sin(l*3)});let St=y.root.position;this.strips.u.uFace.value.set(St.x,St.y+1.9,St.z,1.9*(1-rt(n,.72,.8))),o.uLamp.value[3].set(-1.4,13.6,-3.2,5.2)}else y.root.scale.setScalar(1),this.strips.u.uFace.value.w=0;this.tail.rotation.z=Math.sin(l*2.2)*.22,this.cat.rotation.y=.2*Math.sin(l*.7),this.smoke.forEach((X,et)=>{let lt=(l*.11+et/5)%1,St=o.uNight.value<.5?0:1;X.visible=St>0,X.position.set(2.15+lt*lt*2.4+Math.sin(lt*9+et)*.15,8.95+lt*3.4,-3.7),X.scale.setScalar(Math.max(.001,St*(.35+lt*1)*(1-rt(lt,.72,1))))});let S=c?1+Rt(n,.01,.12):Rt(e,.89,1),L=this.first;L.visible=S>0&&S<1.99;let P=r==="tall",E=ee(S),I=Math.max(0,S-1),A=Math.sin(E*4.6+.4),F=P?1.5:5.6,D=P?13.1:10.9,U=F+(1-E)*(A*3.2+1.5),O=it(P?19:17.5,D,Math.pow(E,.85));L.position.set(it(U,.1,rt(I,0,.7))+Math.sin(s*.9)*.12*(1-I),it(O+Math.sin(I*3.1)*1.2,9.6,rt(I,.35,1))+Math.sin(s*1.3)*.08,it(1.6,-2.3,rt(I,0,.8))),L.rotation.set(-.1+Math.sin(s*.8)*.1,.15+Math.sin(s*.6)*.16,.1+.28*Math.cos(E*4.6+.4)*(1-E*.6)+Math.sin(s*.9)*.06+I*1.5),L.scale.setScalar((P?4.6:5)*(1-rt(I,.5,1)*.75)),L.curl.set(.7,.55,l*3,0);let W=c?Rt(n,yn-.06,yn+.06):0,H=this.big;if(H.visible=W>0&&W<1,H.visible){let X=t.aspect,et=2.2,lt=Math.tan(t.fov*Math.PI/360)*et,St=lt*X,ft=Math.max(15,St*5),Lt=r==="tall"?.16:.11,_e=(lt*Math.cos(Lt)+St*Math.sin(Lt))*2.5/.17,Pt=it(St+ft/2+.5,-St-ft/2-.5,W);H.matrixAutoUpdate=!1,H.matrix.copy(t.matrixWorld).multiply(this.bm.makeTranslation(Pt*Math.cos(Lt),Pt*Math.sin(Lt)*-1,-et)).multiply(this.bm2.makeRotationZ(-Lt)).multiply(this.bm2.makeScale(ft,_e,1)),H.curl.set(.02,.01,W*9,0)}let V=c?1:Rt(e,Jn-.004,Jn+.055);this.pop.visible=V>0&&V<1,this.popU.uDraw.value=_n(ee(V*2.2),.5),this.popU.uLineA.value=1-rt(V,.45,1);let K=this.strips.u;K.uTick.value=h,K.uRain.value=c?Math.pow(rt(n,.02,.32),1.3):0,K.uSuck.value=n*1.3;let st=c&&n>=yn;K.uBig.value=st?it(1.35,1.7,rt(n,.74,.86)):r==="tall"?2.3:1.9,st?K.uClear.value.set(it(1.6,.6,rt(n,.76,.9)),it(5.5,1.6,rt(n,.76,.9))):K.uClear.value.set(0,0),K.uSpread.value=r==="tall"?1:1.45,K.uHeroA.value=c?rt(n,.16,.3)*(1-rt(n,.66,.76)):0,K.uHalf.value=Math.tan(t.fov*Math.PI/360),K.uCamW.value.copy(t.matrixWorld),this.strips.mesh.visible=c,this.snow.visible=o.uNight.value>.3,this.scene.updateMatrixWorld(!0);let bt=o.uRise.value.toFixed(4)+(n<.75?h:"x");bt!==this.key&&!(o.uHatch.value<=0)&&(this.key=bt,this.E.shadow(this.scene,this.tgt,15))}};var Lx={boss:{coat:C.dark,trousers:C.woodD,scarf:C.trim},runner:{coat:C.mid,trousers:C.dark,glasses:!0,apron:C.trim},scholar:{coat:C.stone,trousers:C.dark,glasses:!0,scarf:C.dark},shouter:{coat:C.wall2,trousers:C.door,apron:C.roof}},Mn=class{constructor(t){this.E=t,this.scene=new Ti,this.bg=1058346,this.one={uDraw:{value:1},uRise:{value:1}}}indoor(t,e=1){let n=this.E.u;n.uRise.value=1,n.uPaint.value=4,n.uNight.value=e,n.uHatch.value=1,n.uShadowOn.value=0,n.uDraw.value=1,n.uDrawn.value=1,n.uHullShow.value=1,n.uHullBack.value=.03,n.uFlood.value=1,n.uFold.value=1,n.uMis.value=1,n.uLineA.value=1;for(let s=0;s<4;s++){let r=t[s];r?n.uLamp.value[s].set(r[0],r[1],r[2],r[3]):n.uLamp.value[s].w=0}}mats(){return this._m||={fill:this.E.fill(),hull:this.E.hull(),line:this.E.line({},this.one)}}put(t,{dyn:e=!1,to:n=this.scene,o:s=1,order:r=!1,M:a}={}){if(e&&!this._d){let c=this.E.figMats(0,0)();this._d={fill:c.solid[0],hull:c.solid[1],line:c.line}}let o=a||(e?this._d:this.mats()),h=new Yt,l=(c,d,u)=>{let p=new kt(c,d);return p.frustumCulled=!1,p.renderOrder=u,h.add(p),p};return(t.flat.p.length||t.round.p.length)&&l(t.merged(),o.fill,s),t.round.p.length&&l(t.geometry("round"),o.hull,s),t.lines.length&&l(vn(t.lines,{order:r}),o.line,s+5),n.add(h),h}kit(t,e,n){let s=new he(t);return s.jit=.03,e(s),this.put(s,n)}fig(t,e,n,s,r,a=1,o=this.scene){let h=us(this.E.figMats(0,0),this.E.decal.box,Lx[t]);return h.root.position.set(e,n,s),h.root.rotation.y=r,h.root.scale.setScalar(a),o.add(h.root),h.root.traverse(l=>{l.isMesh&&(l.renderOrder=l.material===h.lineMat?8:3)}),h}};var ue={f0:.165,slam:.212,die:.262,hero:.285,cut:.335,lamp:.725},qe=[0,17,34],Bc=[.27,.46,.65],Dx=Ee([[0,-17.5],[.08,-10.5],[.24,-1.5],[Bc[0],0],[.31,2.6],[.43,15.4],[Bc[1],17],[.5,19.6],[.62,32.4],[Bc[2],34],[.7,38.2],[.8,39.6],[.88,40.1],[1,40.8]]),Nx={tall:Ee([[0,2.4,-1.6,9,2,-62,56,6],[.12,1.6,-2,13,3,-40,52,3],[.27,1.2,-2.2,13.6,4,-34,52,-2],[.46,1,-2.3,13.2,7,-46,52,3],[.65,.8,-2.1,12.6,3,-30,52,-3],[.71,-.8,-1.75,15.8,2,-14,50,-2],[.87,-1,-1.7,14.8,2,-10,50,1],[.95,0,0,11,0,0,50,0],[1,0,0,11,0,0,50,0]]),wide:Ee([[0,3.4,-1.15,9,2,-64,48,6],[.12,3.2,-1.75,13,3,-40,46,3],[.27,2.6,-1.95,13.6,4,-32,46,-2],[.46,2.4,-2.15,13.6,7,-44,46,3],[.65,2.2,-1.95,13,3,-28,46,-3],[.71,-1.4,-1.9,16,2,-20,44,-2],[.87,-1.9,-1.8,14.6,2,-13,44,1],[.95,0,0,11,0,0,44,0],[1,0,0,11,0,0,44,0]])},ae=-6,qo=class extends Mn{constructor(t,e){super(t);let n=t.decal.box,s=Le(12);this.kit(41,a=>{a.quad([-30,ae,3],[64,ae,3],[64,ae,-9],[-30,ae,-9],C.snow),a.quad([-30,ae-.5,5],[64,ae-.5,3],[64,ae,3],[-30,ae,5],C.stone,{dark:.3});let o=(h,l,c)=>{for(let d=-30;d<64;d+=8)a.line([[d,h+a.j(0,.04),l],[d+4,h+a.j(0,.04),l],[d+8.2,h,l]],c)};o(ae,3,3),o(ae-.5,3,2.4),o(ae,-9,2);for(let h=-28;h<64;h+=4)a.line([[h,ae+.01,3],[h,ae+.01,-9]],1.2);a.quad([-40,ae,-9],[74,ae,-9],[74,13,-9],[-40,13,-9],C.far);for(let h=0;h<9;h++){let l=-23+h*9.6;a.panel([l,1.2,-8.95],[1,0,0],[0,1,0],2.7,5.8,C.mid,{lw:3}),a.panel([l,1.2,-8.9],[1,0,0],[0,1,0],2.1,5.2,C.wallR,{lw:2.4,win:.85}),a.line([[l,-1.4,-8.8],[l,3.8,-8.8]],2);for(let c of[-.1,1.7])a.line([[l-1.05,c,-8.8],[l+1.05,c,-8.8]],2);a.box(l,-1.75,-8.7,2.9,.22,.5,C.mid,{lw:2})}for(let h=0;h<8;h++){let l=-18.3+h*9.6;a.box(l,ae,-8.2,4.4,3+h%3*.5,1.3,C.door,{lw:2.6});for(let c=0;c<6;c++)a.box(l-1.6+c*.62,ae+3+h%3*.5,-8,.46,.7+a.R()*.7,.8,[C.mid,C.far,C.kraft,C.trim][a.R()*4|0],{lw:1.6,lean:a.j(0,.06)})}a.tube([[-40,6.4,-6],[74,6.4,-6]],.42,C.roof),a.tube([[-40,5.3,-6.6],[74,5.3,-6.6]],.2,C.door);for(let h=-30;h<70;h+=7)a.box(h,5,-6.1,.3,2.2,.3,C.dark,{lw:1.8});a.lathe(-17.6,.2,0,[[2.7,-.2],[3,0],[3,.5],[2.6,.6],[2.6,14]],20,C.tin,{m:h=>[-h[1],h[0],h[2]],rings:[[1,4],[2,3],[3,2.6]]}),a.lathe(-17.6,.2,0,[[.05,7],[2.62,0]],20,C.ink,{m:h=>[-h[1],h[0],h[2]],hull:!1}),qe.forEach((h,l)=>{a.line([[h+8,13,-2],[h+8,6.6,-2]],2.6),a.lathe(h+8,5.4,-2,[[1.5,0],[1.2,.35],[.25,1.1],[.1,1.3]],14,C.dark,{rings:[[0,3]]}),a.ball(h+8,5.3,-2,.42,C.lamp,{win:1,seg:10})})}),this.gate=qe.map((a,o)=>{let h=this.kit(51+o,l=>{for(let x of[-1,1])l.box(0,-4.25,x*4.375,.77,8.5,.55,C.wall2,{lw:4.6}),l.box(0,x>0?3.7:-4.25,0,.77,.55,8.2,C.wall2,{lw:4.6}),l.box(0,ae,x>0?2.6:-4.3999999999999995,1.6,-4.25-ae,.9,C.mid,{lw:3.4});if(o){let x=[4,9,18][o],f=[4,8,16][o],m=[5.5,3.4,2.2][o];l.with({chalk:1},()=>{for(let _=1;_<x;_++){let y=-4.1+8.2*_/x;l.line([[0,-3.7,y+l.j(0,.05)],[0+l.j(0,.08),0,y+l.j(0,.05)],[0,3.7,y]],m)}for(let _=1;_<f;_++){let y=-3.7+7.4*_/f;l.line([[0,y,-4.1],[0+l.j(0,.08),y+l.j(0,.05),0],[0,y,4.1]],m)}})}l.lathe(-.5,5,3.2,[[.02,0],[.95,0],[.95,.16],[.02,.16]],18,C.trim,{m:x=>[-x[1],x[0],x[2]],rings:[[1,3],[2,2]]}),l.tube([[0,4.1000000000000005,3.2],[-.4,5,3.2]],.09,C.dark);let g=n["n"+(o+1)];l.quad([-.7,4.45,2.65],[-.7,4.45,3.75],[-.7,5.550000000000001,3.75],[-.7,5.550000000000001,2.65],C.trim,{uv:g})},{dyn:!0});return h.position.x=a,h}),this.net=this.kit(55,a=>{a.jit=0;let o=3.7,h=4.1,l=(d,u)=>.02+Math.cos(d/o*1.5708)*Math.cos(u/h*1.5708),c=5;for(let d=1;d<c;d++){let u=-h+2*h*d/c,p=-o+2*o*d/c,g=[],x=[];for(let f=0;f<=10;f++){let m=-1+f/5;g.push([l(m*o,u),m*o,u]),x.push([l(p,m*h),p,m*h])}a.tube(g,.13,C.paper,{seg:6,win:1}),a.line(g.map(f=>[f[0]+.1,f[1],f[2]+.16]),7),a.line(g.map(f=>[f[0]+.1,f[1],f[2]-.16]),5),a.line(x.map(f=>[f[0]+.1,f[1]-.16,f[2]]),7),a.line(x.map(f=>[f[0]+.1,f[1]+.16,f[2]]),5),a.tube(x,.13,C.paper,{seg:6,win:1});for(let f=1;f<c;f++)a.ball(l(p,-h+2*h*f/c),p,-h+2*h*f/c,.25,C.paper,{seg:7,n:5,win:1})}},{dyn:!0,to:this.gate[0],o:9}),this.splat=_d(t,e?120:170,qe[0],ae),this.scene.add(this.splat.mesh),this.dust=this.kit(57,a=>{for(let o of[-1,1])for(let h=0;h<7;h++){let l=.12+h*.17,c=1+h%2*.35;a.line([[o*(1+Math.cos(l)*.7),ae+Math.sin(l)*.9+.1,3],[o*(1.2+Math.cos(l)*2.6*c),ae+Math.sin(l)*2.6*c+.1,3.2]],7,{chalk:1})}},{dyn:!0,o:12}),this.beam=this.kit(58,a=>{let h=(c,d,u,p)=>a.quad([-d,ae+.02,u],[d,ae+.02,u],[c,13,u],[-c,13,u],p,{win:1});h(1.5,4.9,-3.2,C.roof),h(1,3.8,-3.1,C.mid),h(.55,2.6,-3,C.wallR);for(let c of[-1,1])for(let d=0;d<7;d++){let u=-4.6+d*2.2,p=4.9-(u-ae)/19*3.4;a.line([[c*p,u,-2.9],[c*(p-.35-d%3*.3),u+.5,-2.9]],5)}let l=(c,d,u,p,g)=>a.poly(Array.from({length:22},(x,f)=>{let m=-f/22*6.2832;return[Math.cos(m)*c*(1+.03*Math.sin(f*5)),u,Math.sin(m)*d-.6]}),p,{win:1,lw:g});l(4.7,3,ae+.03,C.wall2,3),l(3.3,2,ae+.05,C.paper,0)},{dyn:!0,o:1}),this.lampO=this.kit(59,a=>{a.lathe(0,0,0,[[1.9,0],[1.5,.5],[.4,1.5],[.15,1.8]],18,C.paper,{rings:[[0,5]]}),a.ball(0,.05,0,.8,C.lamp,{win:1,seg:12}),a.line([[0,1.8,0],[0,9,0]],5)},{dyn:!0,o:2}),this.keep=this.fig("runner",36.7,ae,2.2,.75,2.15),this.post=this.kit(43,a=>{for(let o=0;o<3;o++){let h=-8.5+o*15.2;a.box(h,ae-9,5.6,.7,26,.7,C.ink,{lw:0})}}),this.a=this.fig("runner",qe[0],4.25,-1.4,-1.45,1.5),this.b=this.fig("boss",qe[1],4.25,-1.6,-1.45,1.5),this.c=this.fig("scholar",qe[2],4.25,-1.5,-1.45,1.5),this.S=vd(t,e?280:460,qe,ae),this.scene.add(this.S.mesh,this.S.hero);let r=[]}update(t,e,n,s,r){let a=Math.floor(n*8),o=a/8,h=Dx(e)[0],l=I=>Math.exp(-Math.pow((h-qe[I])/2.2,2)),c=Math.max(l(0),l(1),l(2)),d=.25*Math.sin(h*.55)+.1*Math.sin(n*2.1),u=.3*Math.sin(h*.31);this.indoor([[h+.4,d+1.6,2.4,5.2],...qe.map(I=>[I+8,3.6,-2.4,8.8])],.62);let p=(I,A,F={})=>{let D=l(A),U=Math.sin(o*9+A);I.pose({L:[-.42,.95,.52],R:[.46,.85+.25*U*(.3+D),.5],elbow:.2,fl:[-.24,-.12+.08*U,.42],fr:[.24,-.12-.08*U,.42],flr:-.4,frr:-.4,nod:.42,turn:ee((h-qe[A])*.12,-.6,.6),lean:.16,hop:-.36,...F})};p(this.a,0),p(this.b,1),p(this.c,2);let g=e>=ue.f0&&e<ue.cut,x=s==="wide",f=[Math.pow(Rt(e,ue.slam-.022,ue.slam),2.2),...[1,2].map(I=>Math.pow(Rt(h,qe[I]-6.4,qe[I]-3.4),2.4))];e<ue.f0&&(f[0]=0);let m=0,_=null;this.gate.forEach((I,A)=>{I.position.y=(1-f[A])*15;let F=A?Rt(h,qe[A]-3.4,qe[A]-.4):Rt(e,ue.slam,ue.slam+.03);F>0&&F<1&&(m=Math.max(m,Math.exp(-F*5)*(A?.5:1)),g||(_=[qe[A],F]))}),this.dust.visible=!!_&&!r,_&&(this.dust.position.set(_[0],0,0),this.dust.scale.set(.7+_[1],1,1));let y=Rt(e,ue.f0,ue.die),b=Rt(e,ue.die,ue.cut+.02),w=e<ue.slam?.12:.12+1.15*rt(e,ue.slam+.004,ue.slam+.026)*(1-.75*rt(e,ue.die,ue.die+.05))+.16*Math.sin((e-ue.slam)*420)*Math.exp(-(e-ue.slam)*55);this.net.scale.x=w,this.splat.mesh.visible=g,this.splat.set(y,b,w,a),this.S.mesh.visible=!g,this.post.visible=!g,this.S.set({hx:h+9*rt(e,.665,.72),tick:a,t:n});let M=Nx[s](e),v=e>=ue.lamp,S=rt(e,.675,.7);if(this.beam.visible=v,this.beam.position.set(h,0,0),this.lampO.visible=e>.66,this.lampO.position.set(h,6.6,-2.8),this.keep.root.visible=e>.55,e>.66){let I=this.E.u.uLamp.value;v?(I[0].set(h,d+1,3.4,7.5),I[1].set(36.9,-3.4,5,5),I[2].set(h,ae+1,1,4.5),I[3].w=0):(I[0].w*=1-.7*S,I[3].w*=1-S),this.E.u.uNight.value=v?.8:it(.62,1,S)}{let I=Math.sin(o*3),A=this.keep;A.root.rotation.y=v?.95:.3,A.pose(v?{L:[-.62,1.3,.05],R:[.4,1.62+.03*I,.3],elbow:.2,nod:-.42,turn:.1,tilt:.1,hop:.02*Math.abs(I)}:{L:[-.62,1.3,.05],R:[.42,.6,.2],nod:.1,turn:.5*Math.sin(o*1.4)})}if(g){let I=Rt(e,ue.f0,ue.cut),A=x?6:8.3;$e(t,[qe[0],-.1,0,A+1.2*(1-rt(e,ue.f0,ue.slam))+1*w,0,90,46,it(-4,4,I)],.4,n)}else $e(t,[h+M[0],d*.5+M[1],0,M[2],M[3],M[4],M[5],M[6]],1,n);m>.01&&!r&&(t.position.y+=Math.cos(e*1900)*.34*m,t.position.z+=Math.sin(e*1500)*.12*m),t.near=.15,t.far=90,t.updateProjectionMatrix(),t.updateMatrixWorld();let L=this.S.hero,P=Math.pow(Rt(e,.86,1),2.6),E=rt(e,.72,.88);if(L.position.set(h,d,it(u,1.5,P)),L.rotation.set(.12*Math.sin(n*1.6)*(1-P),it(-.55,0,E)+.15*Math.sin(h*.5)*(1-E),-.05+.1*Math.sin(h*.7)*(1-E)-.08*P),L.scale.setScalar(it(it(s==="tall"?4.4:5.2,s==="tall"?4.6:6.4,E),s==="tall"?95:90,P)),this.S.blank.value=rt(e,.93,.975),g){let I=Rt(e,ue.hero,ue.cut),A=rt(I,.25,.75),F=t.position.x-qe[0],D=Math.tan(23*Math.PI/180)*t.aspect*2;L.visible=I>0;let U=it(-3,F-(x?3.6:4.6),1-Math.pow(1-I,2));L.position.set(qe[0]+U,-.1+.5*Math.sin(I*3),0),L.rotation.set(.05,A*Math.PI/2,-.1+.06*Math.sin(o*5)),L.scale.setScalar(it(2.4,(x?3.6:4.6)*D*.94,A)),L.curl.set(.5,1.2-.7*A,o*7,0)}else L.visible=!0;L.curl.set(.7*(1-E*.6)*(1-P),(.8+.9*c)*(1-P),o*5,0),this.scene.updateMatrixWorld(!0)}};var mi=(()=>{let i=[],t=.13,e=.058;for(let n=0;n<15;n++)i.push([t,n%2]),t+=e,e=Math.max(.0105,e*.82);return i})(),Te={hush:mi[mi.length-1][0]+.035,hmm:.635,merge:.8,dark:.955},Xo=[.17,.235,.29,.335,.37,.4,.425,.445,.46].map((i,t)=>[i,t%2?0:1]),Fx={tall:Ee([[0,0,0,0,3.4,90,0,40,-14],[.1,0,0,0,17.5,82,0,40,-8],[.3,0,0,.1,17.2,74,-7,40,4],[Te.hush,0,0,.1,15.8,76,8,40,-5],[.6,0,0,0,17.4,88,0,40,0],[.7,0,0,0,15,90,0,40,0],[Te.merge,0,0,.3,11.2,90,0,40,0],[.93,0,0,.3,10.6,90,0,40,0],[1,0,0,.3,10.6,90,0,40,0]]),wide:Ee([[0,0,0,0,3.4,90,0,40,-14],[.1,0,0,.3,13.2,78,0,40,-8],[.3,0,0,.4,13,66,-9,40,4],[Te.hush,0,0,.4,12,70,9,40,-5],[.6,0,0,0,13.4,88,0,40,0],[.7,0,0,0,12,90,0,40,0],[Te.merge,0,0,0,8.4,90,0,40,0],[.93,0,0,0,7.6,90,0,40,0],[1,0,0,0,7.6,90,0,40,0]])},Ux=`
${dn}
uniform float uBend; varying vec2 vUv; varying vec3 vW; varying float vB;
void main(){ vUv=uv; vec3 p=position; vB=uBend*(p.x*p.x*.9); p.z+=vB*.5; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,Ox=`
${dn}
${Ln}
uniform sampler2D uText, uText2; uniform vec3 uInk, uPaper, uHot; uniform float uMark; uniform vec4 uGlow; uniform mat4 uAinv; uniform float uA, uShow, uNight, uDim; varying vec2 vUv; varying vec3 vW; varying float vB;
void main(){
  float n=texture2D(uNoise,vUv*.35).r-.5, n2=texture2D(uNoise,vUv*1.7+uFrame*.06).g-.5; vec2 q=min(vUv,1.-vUv); float e=min(q.x*.9,q.y*1.2)+n*.012+n2*.004; if(e<.006) discard;
  float t=texture2D(uText,vUv).r, r=length(vW.xz-uGlow.xy)+n*.9; float lit=(1.-smoothstep(uGlow.z-.06,uGlow.z+.02,r))*uGlow.w;
  vec3 c=mix(uPaper*vec3(.60,.76,.74), uPaper*1.04, max(lit,uDim)); float al=1.; c=mix(c,uHot,texture2D(uText,vUv).g*smoothstep(0.,.06,uMark-vUv.x*.9+n*.05)*step(.5,uA));
  if(uA>.5){ vec2 a=(uAinv*vec4(vW,1.)).xz; vec2 ua=vec2(a.x+.5,.5-a.y); float in1=step(.012,min(min(ua.x,1.-ua.x),min(ua.y,1.-ua.y)));   // \u538B\u7740\u53E6\u4E00\u4EFD\uFF1A\u5BF9\u9762\u7684\u5B57\u900F\u8FC7\u6765
    c*=1.-.05*in1; c=mix(c,uInk,in1*smoothstep(.35,.6,texture2D(uText2,ua).r)*mix(.38,1.,lit)); al=mix(.86,1.,in1); }
  c=mix(c,uInk,smoothstep(.35,.6,t)*uShow);
  float fw=fwidth(vUv.x)*.9; c=mix(c,uInk,smoothstep(uPx*2.4*fw,uPx*1.2*fw,e-.006));
  vec2 g=gl_FragCoord.xy/uPx; c*=1.-(texture2D(uNoise,g/300.).b-.5)*.11; gl_FragColor=vec4(c,al);
}`;function Bx(){let e=[["\u9694\u58C1\u4ED9\u4EBA\u638C",170,184],["\u5F00\u82B1\u4E86",420,250],["\u4E00\u6735\uFF0C\u521A\u521A\u597D",640,150]],n=s=>{let r=document.createElement("canvas");r.width=1024,r.height=1024;let a=r.getContext("2d"),o=Le(s+3);a.fillStyle="#000",a.fillRect(0,0,1024,1024),a.fillStyle=a.strokeStyle="#f00",a.textAlign="center",a.textBaseline="middle",a.lineCap="round";for(let[l,c,d]of e){let u=l.length,p=1024/2-(u-1)*d/2;[...l].forEach((g,x)=>{let f=p+x*d,m=d*.62;a.save(),a.beginPath(),s?(a.moveTo(f+m,c-m-3),a.lineTo(f+m,c+m),a.lineTo(f-m-3,c+m)):(a.moveTo(f-m,c+m+3),a.lineTo(f-m,c-m),a.lineTo(f+m+3,c-m)),a.closePath(),a.clip(),a.font=`${d}px Bao`,a.fillText(g,f,c+d*.03),a.restore()})}a.fillStyle="#0f0",a.globalCompositeOperation="lighter",a.beginPath(),[[62,578],[220,566],[372,574],[366,700],[210,712],[70,702]].forEach(([l,c],d)=>a[d?"lineTo":"moveTo"](l,c)),a.fill(),a.globalCompositeOperation="source-over",a.lineWidth=11;for(let l=0;l<7;l++)if(l%2===s){let c=770+l*32,d=l===6?520:930;a.beginPath();for(let u=0;u<=14;u++)a.lineTo(94+(d-94)*u/14,c+(o()-.5)*5);a.stroke()}let h=new xn(r);return h.colorSpace=Ue,h.generateMipmaps=!0,h.minFilter=ke,h.anisotropy=4,h};return[n(0),n(1)]}var Yo=class extends Mn{constructor(t){super(t);let e=t.decal.box,n=Le(8);this.kit(51,c=>{c.quad([-16,-3,16],[16,-3,16],[16,-3,-16],[-16,-3,-16],C.far);for(let x=-15;x<16;x+=1.6)c.line([[x,-2.98,16],[x+c.j(0,.1),-2.98,0],[x,-2.98,-16]],1.6);let d=(x,f,m,_,y=40,b={})=>{for(let w=0;w<y;w++){let M=w/y*6.28319,v=(w+1)/y*6.28319,S=(L,P)=>[Math.cos(P)*L,m,Math.sin(P)*L];c.quad(S(x,M),S(x,v),S(f,v),S(f,M),_,{n:[0,1,0],...b})}},u=(x,f,m,_=0,y=6.4)=>{let b=[],w=Math.ceil((y-_)*6);for(let M=0;M<=w;M++){let v=_+(y-_)*M/w;b.push([Math.cos(v)*(x+c.j(0,.02)),f,Math.sin(v)*(x+c.j(0,.02))])}c.line(b,m)};d(0,7.2,-2.96,C.door),u(7.2,-2.94,3.4),u(6.8,-2.94,1.6),c.lathe(0,-.28,0,[[3.92,0],[4.02,.12],[3.98,.26]],44,C.woodD),d(1.42,3.98,0,C.wall),u(3.98,.02,5),u(1.42,.02,4),u(3.72,.01,1.6,.4,5.6);for(let x=0;x<26;x++){let f=x/26*6.283+c.j(0,.06),m=1.55+c.R()*.7,_=m+.5+c.R()*1.2;c.line([[Math.cos(f)*m,.01,Math.sin(f)*m],[Math.cos(f)*Math.min(3.6,_),.01,Math.sin(f)*Math.min(3.6,_)]],1.3)}d(0,1.42,-1.6,C.dark,24);let p=(x,f,m,_,y,b,w)=>{c.box(x,f,m,_,.16,y,w,{lw:2.2,rot:b,jit:.02})},g=(x,f,m,_)=>{let y=_;for(let b=0;b<m;b++)y+=c.j(0,.22),p(x+c.j(0,.06),.01+b*.17,f+c.j(0,.06),.95-c.R()*.15,.68,y,[C.mid,C.trim,C.kraft,C.roof,C.wall2,C.stone][c.R()*6|0])};g(-1.75,-2.75,6,.5),g(1.7,-2.85,5,-.4),g(-.62,-3.15,3,.1),g(-2.75,-1.75,4,.9),g(2.72,-1.8,3,-.8),p(.5,.01,-2.15,.9,.62,.3,C.trim),c.lathe(2.55,0,2.1,[[.26,0],[.28,.42],[.24,.44]],12,C.trim,{rings:[[1,3],[2,2]]}),c.lathe(2.55,0,2.1,[[.22,.4],[.01,.4]],12,C.woodD,{hull:!1,flip:!0});for(let x=0;x<5;x++){let f=1.1+x*.32,m=2.7+c.j(0,.4);c.box(Math.cos(f)*m-1.4,.01,Math.sin(f)*m*.9,.62,.02,.84,C.trim,{lw:1.8,rot:c.j(0,1.2),uvT:e.news})}for(let x of[2.95,.1,3.7]){let f=Math.cos(x)*5.2,m=Math.sin(x)*5.2;c.lathe(f,-2.9,m,[[.12,0],[.12,1.3],[.62,1.35],[.64,1.5],[.02,1.52]],16,C.wood,{rings:[[2,2.6]]})}c.lathe(0,-.55,0,[[.55,0],[.6,.2],[.5,.5]],18,C.dark,{rings:[[2,3]]}),d(0,.5,-.06,C.lamp,18,{win:1})}),this.sch=this.fig("scholar",0,-1.35,-4.15,0,2),this.sho=this.fig("shouter",.1,0,2.75,Math.PI,1.75),this.boss=this.fig("boss",0,-1.55,.72,Math.PI,1.55),this.says=mi.map(([,c],d)=>{let u=this.kit(70+d,p=>{if(p.jit=.05,c){let x=[],f=1.15+p.R()*.25;for(let m=0;m<22;m++){let _=m/22*6.283,y=m%2?f*.62:f*(1+p.j(0,.16));x.push([Math.cos(_)*y*1.15,0,-Math.sin(_)*y*.85])}for(let m=0;m<x.length;m++)p.tri([0,0,0],x[m],x[(m+1)%x.length],C.dark,{win:1,n:[0,1,0]});p.loop(x,3.4),p.with({chalk:1},()=>{let m=f*.42;for(let _=0;_<3;_++)p.line([[-m+_*m*.8,.03,-m*.7+p.j(0,.1)],[-m+_*m*.8+.1,.03,m*.22]],9);for(let _=0;_<3;_++)p.line([[-m+_*m*.8+.1,.03,m*.62],[-m+_*m*.8+.16,.03,m*.72]],9)})}else{let g=1.9+p.R()*.5,x=1.15+p.R()*.3,f=[[-g/2,0,x/2],[g/2,0,x/2],[g/2,0,-x/2],[-g/2,0,-x/2]].map(m=>[p.j(m[0]),0,p.j(m[2])]);p.poly(f,C.trim,{lw:3.2,win:1});for(let m=0;m<5;m++){let _=-x*.34+m*x*.165;p.line([[-g*.4,.02,_],[0,.02,_+p.j(0,.02)],[g*(m===4?-.05:.4),.02,_]],2)}p.line([[g*.2,.02,x*.32],[g*.4,.02,x*.32]],1.4)}},{dyn:!0,o:14});return u.children.forEach(p=>{p.renderOrder+=d*.1}),u});let s=new he(90);s.jit=.07;{let c=[];s.ball(0,0,0,.27,C.trim,{seg:7,n:5});for(let u=0;u<6;u++){let p=u*1.1,g=p+1.4;s.line([[Math.cos(p)*.24,.12,Math.sin(p)*.24],[.04,.28,.02],[Math.cos(g)*.25,.06,Math.sin(g)*.25]],1.8)}}this.balls=Xo.map(()=>this.put(s,{dyn:!0,o:9}));let[r,a]=Bx(),o=new Zn(1,1,10,1);o.rotateX(-Math.PI/2);let h=this.glow={value:new Wt(0,0,0,0)};this.show={value:0},this.mark={value:0},this.dim={value:1},this.ainv={value:new se};let l=(c,d)=>{let u={uHot:{value:new q(...C.HOT)},uMark:this.mark,uAinv:this.ainv,uText:{value:c},uText2:{value:r},uGlow:h,uA:{value:d},uShow:this.show,uDim:this.dim,uBend:{value:0}},p=new kt(o,t.mat(Ux,Ox,{side:me,transparent:!0,depthWrite:d<.5},u));return p.frustumCulled=!1,p.renderOrder=30+d,p.u=u,this.scene.add(p),p};this.A=l(r,0),this.B=l(a,1)}update(t,e,n,s){let r=e>=Te.hush&&e<Te.hmm,a=r?0:Math.floor(n*8),o=a/8,h=s==="wide";r&&(this.E.u.uFrame.value=0);let l=rt(e,Te.hush-.01,Te.hush+.02),c=e>=Te.dark,d=rt(e,.72,.8);this.indoor(c?[]:[[0,5.5,0,it(7.6,5.4,d)],[0,1.4,0,2.2]]),this.bg=1058346;let u=-1;mi.forEach(([P],E)=>{e>=P&&(u=E)});let p=u<0||e>Te.hush?-1:mi[u][1],g=Rt(e,.13,Te.hush),x=P=>p===P?_n(Rt(e,mi[u][0],mi[u][0]+.012),3):0,f=x(0),m=x(1),_=Math.sin(o*26)*.05*(.4+g);this.sch.pose({L:[-.5-.1*f,it(.75,1.25,f),.42],R:[it(.42,.5,f),it(.8,1.62,f)+_*f,it(.45,.35,f)],elbow:.2,hop:.1*f,lean:it(.05,.28,f),nod:it(.1,-.22,f),tilt:-.04+_*f,turn:.1}),this.sho.pose({L:[it(-.5,-.95,m),it(.6,1.35,m)+_,.2],R:[it(.5,.95,m),it(.6,1.35,m)-_,.2],elbow:.1,hop:.34*m*(1-l),lean:it(0,.22,m),nod:it(.05,-.3,m),tilt:_*m*1.5,fl:[-.26,.28*m*(1-l),.05],fr:[.26,.28*m*(1-l),-.05],sq:.08*m});let y=rt(e,Te.hmm+.02,.7);this.boss.pose({L:[it(-.46,-1.05,y),it(1.38,.92,y),it(.02,.25,y)],R:[it(.46,1.05,y),it(1.38,.92,y),it(.02,.25,y)],elbow:it(.34,.1,y),nod:it(.3,-.35,rt(e,Te.hmm-.005,Te.hmm+.02)),sway:l?0:_*g,sq:.12*(1-l)*g,turn:l?0:.25*Math.sin(o*5)}),this.boss.root.visible=e<.775,this.says.forEach((P,E)=>{let[I,A]=mi[E],F=Rt(e,I,I+.014),D=Rt(e,Te.hush,Te.hush+.012),U=Rt(e,I+it(.17,.1,g),I+it(.21,.14,g)),O=_n(F,2.4)*(1-D)*(1-U);if(P.visible=O>.01,!P.visible)return;let W=E/2|0,H=(W*7%5/4-.5)*(h?6:2),V=A?1.55+W%3*.55:-1.35-W%3*.55,K=h?H*1.15+(A?1.2:-1.2):H,st=it(.8,1.35,g)*(h?.95:.92);P.position.set(K,2.2+E*.07,A?V-.25:V+.25),P.rotation.set(0,(A?-.2:.15)+(W*3%5/4-.5)*.7+_*.8,0),P.scale.setScalar(O*st)}),this.balls.forEach((P,E)=>{let[I,A]=Xo[E],F=Rt(e,I,I+.055),D=e>.985;P.visible=e>=I&&!D;let U=A?2.4:-3.6,O=A?-4.6-E%3*.7:4.7+E%3*.6,W=(E*5%7/6-.5)*(h?9:4.6),H=F;P.position.set(it(A?.8:-.7,W,H),it(1.6,-2.7,H*H)+Math.sin(H*Math.PI)*2.6,it(U,O,H)),P.rotation.set(H*9+E,H*6,E),P.scale.setScalar(1.15)});let b=rt(e,0,.09),w=rt(e,.665,.725),M=rt(e,.735,Te.merge),v=rt(e,.66,.74),S=h?3.4:2.95;this.show.value=rt(e,.6,.66),this.dim.value=c?0:1-rt(e,.02,.08)*0-.55*rt(e,.7,.76)*(1-d*0),this.mark.value=Rt(e,.825,.87)*.5,this.glow.value.set(0,0,it(.4,h?2.9:2.75,d),c?0:d);let L=(P,E)=>{let I=E<0?0:1;if(P.material.depthTest=e>.12,e<.12){let W=rt(e,.06,.11);P.visible=E<0&&W<1,P.position.set(it(0,-1.3,b),it(2.4,.3,b),it(0,-2.2,b)),P.rotation.set(0,it(.1,1,b),0);let H=it(6,.9,b)*(1-W);P.scale.set(H,1,H);return}P.visible=e>.655;let A=E*(h?3.3:2.05),F=I?1.9:-2.1,D=E*(h?2.05:1.15)*(1-M),U=(I?.9:-.9)*(1-M)*(h?.25:1);P.position.set(it(A,D,w),it(.3,1.6+(I?.12:0),v),it(F,U,w)),P.rotation.set(0,E*it(-.8,-.16,w)*(1-M),0);let O=S*it(.35,it(.82,1.12,M),v);P.scale.set(O,1,O),P.u.uBend.value=.5*(1-v)};L(this.A,-1),L(this.B,1),this.A.updateMatrixWorld(),this.ainv.value.copy(this.A.matrixWorld).invert(),$e(t,Fx[s](e),l*(1-d)?0:1,n),t.near=.3,t.far=60,t.updateProjectionMatrix(),this.scene.updateMatrixWorld(!0),this.black=c,this.scene.visible=!c}};var jt={slam:.075,same:.4,stop:.475,spit:.505,again:.66,done:.76},zx=108,gi={gap:1.42,hold:.46,lift:.22,ring:1.55},jn={at:null,black:null,pe:0,step(i,t,e,n){i===5?(this.black??=n,this.at===null&&(this.at=this.keep?-99:Math.max(n+.42,this.black+gi.gap))):(this.at=null,this.black=i===4&&t>=Te.dark?this.black??n:null),this.keep=i>5;let s=this.at===null?-9:n-this.at;return this.dt=s,this.pe=i===5?Math.min(e,s<0?0:jt.slam+Math.max(0,s-.8)*.34):e},set(i,t){this.at=t===null?null:i-t,this.dt=t??-9}},kx={tall:{W:3.6,H:13,bed:5.4,pw:2.2,ph:3.1,dy:[2.1,0,-1.2],dz:[-.9,0,-.9],plate:[4.2,6.4],fly:.86,cam:Ee([[0,0,3,.9,3.35,0,0,46,-3],[jt.slam,0,3,.9,3.35,0,0,46,-3],[.115,0,2.95,.8,4.3,0,2,46,-4],[.205,0,5.5,0,16.2,-7,-9,46,4],[.36,0,5.4,0,15.6,-6,7,46,-3],[.435,-1.8,4.2,0,15.8,0,-3,46,-5],[jt.spit,-.3,4.4,0,13.6,0,4,46,-3],[.61,0,5.2,0,15.6,-5,5,46,3],[.75,0,5.2,0,15.2,-5,-5,46,-2],[.86,0,3.7,0,12.6,0,0,46,0],[.93,0,3.6,0,11.6,0,0,46,0],[1,0,3.72,1.4,1.2,0,0,46,0]])},wide:{W:5.6,H:10.6,bed:5,pw:2.6,ph:3.4,dy:[.8,0,-.6],dz:[-.9,0,-.9],plate:[6.4,4.6],fly:.9,cam:Ee([[0,0,3.55,.9,1.95,0,0,46,-3],[jt.slam,0,3.55,.9,1.95,0,0,46,-3],[.115,0,3.4,.8,2.8,0,2,46,-4],[.205,0,4.7,0,13.2,-8,-13,46,4],[.36,0,4.6,0,12.8,-7,11,46,-3],[.435,-2.8,3.8,0,9.6,0,-4,46,-4],[jt.spit,-.6,3.9,0,10.4,0,6,46,-3],[.61,0,4.6,0,12.8,-6,9,46,3],[.75,0,4.6,0,12.6,-6,-9,46,-2],[.86,0,3.4,0,11,0,0,46,0],[.93,0,3.4,0,10.4,0,0,46,0],[1,0,3.4,1.4,1.2,0,0,46,0]])}};function Hx(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),n=Le(77);e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.fillStyle=e.strokeStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.lineCap="round";let s=(l,c,d,u,p)=>{e.lineWidth=p,e.beginPath();for(let g=0;g<=8;g++){let x=g/8;e.lineTo(l+(d-l)*x+(n()-.5)*3,c+(u-c)*x+(n()-.5)*3)}e.stroke()},r=(l,c,d)=>{e.lineWidth=d*.055;let u=p=>{e.beginPath(),p.forEach(([g,x])=>e.lineTo(l+g*d,c-x*d)),e.stroke()};u([[-.16,-.2],[-.16,.4],[-.08,.52],[.08,.52],[.16,.4],[.16,-.2]]),u([[-.16,.02],[-.34,.04],[-.36,.26]]),u([[.16,.12],[.32,.14],[.33,.34]]),u([[-.26,-.2],[.26,-.2],[.18,-.5],[-.18,-.5],[-.26,-.2]])},a=(l,c)=>{e.save(),e.translate(l*341,0),c(341,470),e.restore()};a(0,l=>{e.font="92px Bao",e.fillText("\u53EA\u5F00\u4E86",l/2,84,l-40),e.fillText("\u4E00\u6735",l/2,180),s(24,244,l-24,244,7);for(let c=0;c<7;c++)s(26,280+c*26,c%4===3?190:l-26,280+c*26,7)}),a(1,l=>{e.lineWidth=8,e.strokeRect(24,24,l-48,262),r(l/2,186,230),e.font="58px Bao",e.fillText("\u6D47\u6C34\u7684\u4EBA",l/2,334,l-50);for(let c=0;c<3;c++)s(26,384+c*26,c===2?170:l-26,384+c*26,7)}),a(2,l=>{e.font="50px Bao",e.fillText("\u4E3A\u4EC0\u4E48\u662F\u591C\u91CC",l/2,50,l-44),s(24,88,l-24,88,6);for(let c=0;c<2;c++)for(let d=0;d<13;d++)c&&d>2&&d<8||s(26+c*152,118+d*26,26+c*152+(d%5===4?80:134),118+d*26,7);e.lineWidth=6,e.strokeRect(184,186,128,122),r(248,252,104)}),e.fillRect(8,520,420,210),e.globalCompositeOperation="destination-out",e.lineWidth=9,e.strokeRect(28,540,380,170),e.font="150px Bao",e.fillText("\u4E00\u6837",218,632,340);for(let l=0;l<90;l++)e.beginPath(),e.arc(8+n()*420,520+n()*210,1+n()*3.4,0,7),e.fill();e.globalCompositeOperation="source-over",e.save(),e.translate(740,0),e.scale(-1,1),e.font="150px Bao",e.fillText("\u53EA\u5F00\u4E86",0,610,470),e.fillText("\u4E00\u6735",0,780),e.restore();let o=new xn(t);o.colorSpace=Ue,o.generateMipmaps=!0,o.minFilter=ke,o.anisotropy=4;let h=(l,c,d,u)=>[l/1024,1-u/1024,d/1024,1-c/1024];return{t:o,same:h(6,518,430,732),type:h(490,520,990,870),uv:[0,1,2].map(l=>[(l*341+3)/1024,1-467/1024,(l*341+338)/1024,1-3/1024])}}var Zo=class extends Mn{constructor(t){super(t),this.pg=Hx(),this.cache={};let e=t.figMats(0,0)(),n={...e.u,uDecal:{value:this.pg.t}},s={defines:{DYN:1}},r={defines:{DYN:1,CLIP:1}};this.PC=[0,1,2].map(()=>{let a={value:99},o={...n,uClipY:a};return{clip:a,fill:t.fill({...r,side:me},o),hull:e.solid[1],line:t.line(r,o)}}),this.PM={fill:t.fill({...s,side:me},n),hull:e.solid[1],line:e.line}}build(t){if(this.cache[t])return this.cache[t];let e=kx[t],{W:n,H:s,bed:r,pw:a,ph:o}=e,h=new Yt,l={L:e,G:h,m:[]},c=t==="wide",d=[1,0,0],u=[0,1,0],p=this.E.decal.box,g=2.6,{dy:x,dz:f}=e,m=Math.sqrt(n/2.6),_=(y,b,w,M,v,S,L,P=5)=>{for(let E=0;E<L;E++){let I=M+(v-M)*(E+.5)/L,A=(w-b)*(.55+.45*Math.abs(Math.sin(E*1.7+b)));y.line([[w,I+A*.5,S],[w-A*.5,I+A*.22,S],[w-A,I,S]],P*(.8+.4*y.R()))}};this.kit(81,y=>{y.quad([-40,0,7],[40,0,7],[40,0,-7],[-40,0,-7],C.stone),y.quad([-40,-.5,7],[40,-.5,7],[40,0,7],[-40,0,7],C.dark),y.line([[-40,0,7],[-9,.03,7],[9,-.02,7],[40,0,7]],3.6),y.quad([-44,-1,-6],[44,-1,-6],[44,30,-6],[-44,30,-6],C.dark,{win:1});for(let b=0;b<8;b++)y.tube([[-40,2+b*2.7,-5.4],[40,2.3+b*2.7,-5.4]],.2+b%3*.12,b%2?C.far2:C.sky)},{to:h});for(let y=0;y<3;y++){let b=new Yt,w={g:b,x:(y-1)*n},M=n*.15,v=-.6+g/2;b.position.set(w.x,x[y],f[y]),h.add(b),this.kit(82+y,S=>{S.jit=.02;let L=-Math.max(0,x[y])-.01;S.box(0,L,-.9,n*.86,s*.84-L,g*.6,C.dark,{lw:2.4,cols:{f:C.dark}});for(let A of[-1,1]){let F=A*(n/2-M/2-.05);S.box(F,L,-.6,M,s*.9-L,g,C.paper,{lw:5,cols:{r:C.mid,l:C.mid}});for(let D of A<0?[.06,.34,.6]:[.18,.46,.7])_(S,F-M*.42,F+M*.47,s*D,s*(D+.14),v+.02,5,8);for(let D=0;D<6;D++)S.ball(F-M*.2,1+D*s*.145,v+.04,.085*m,C.mid,{seg:7,n:4})}S.box(0,r-.62,-.45,n*.84,.74,g*1.16,C.wall2,{lw:5,cols:{r:C.mid,l:C.mid}}),_(S,n*.24,n*.41,r-.58,r+.02,-.45+g*.58+.02,4,5),S.panel([0,r-.78,v-.1],d,u,n*.68,.36,C.ink,{lw:3,win:1}),S.panel([-n*.06,r-.25,-.45+g*.58],d,u,c?1.9:1.45,c?.82:.66,C.ink,{lw:3,off:.03}),S.panel([-n*.06,r-.25,-.4+g*.58],d,u,c?1.7:1.3,c?.7:.56,C.paper,{lw:2,win:1,uv:p["pf"+[1,0,2][y]],off:.04}),S.box(0,s*.79,-.6,n*.98,s*.15,g*1.1,C.paper,{lw:5,cols:{r:C.mid,l:C.mid}});let P=-.6+g*.55+.02;_(S,n*.22,n*.47,s*.8,s*.92,P,7,6);for(let A=0;A<6;A++)S.ball(-n*.43+A*n*.1,s*.805,P,.07*m,C.mid,{seg:6,n:4});S.box(0,s*.94,-.6,n*.6,s*.09,g*.8,C.wall2,{lw:5}),_(S,n*.12,n*.29,s*.95,s*1.02,-.6+g*.4+.02,5,5);let E=-n*.22,I=s*.865;S.lathe(E,I,P,[[.02,0],[.44*m,0],[.44*m,.14],[.02,.14]],16,C.tin,{win:1,flip:!0,m:A=>[A[0],A[2],A[1]],rings:[[1,4],[2,3]]});for(let A=0;A<7;A++){let F=-.6+A*.73;S.line([[E+Math.cos(F)*.33*m,I+Math.sin(F)*.33*m,P+.17],[E+Math.cos(F)*.4*m,I+Math.sin(F)*.4*m,P+.17]],3)}S.tube([[n*.36,s*.8,.85],[n*.36,s*.7,1.05],[n*.3,s*.64,1.05],[n*.3,r+.1,.95]],.13*m,C.wallR)},{to:b,dyn:!0,o:1}),w.head=this.kit(86+y,S=>{S.jit=.02;let L=n*.66,P=g*.5;S.box(0,0,0,L,1.7,g*.98,C.wall2,{lw:5.5,cols:{r:C.mid,l:C.mid}}),S.box(0,-.22,0,L+.16,.28,g*1.04,C.ink,{lw:3}),_(S,L*.06,L*.48,.1,1.5,P,8,7),S.box(0,1.7,0,n*.46,.5,g*.6,C.mid,{lw:4});for(let E of[-1,1])S.tube([[E*n*.17,2.1,0],[E*n*.17,s*.5,0]],.2*m,C.tin,{seg:9})},{dyn:!0,to:b,o:2}),w.head.position.set(0,r,-.45),w.needle=this.kit(90+y,S=>{S.line([[0,0,0],[.02,.3*m,0]],6)},{dyn:!0,to:b,o:6}),w.needle.position.set(-n*.22,s*.865,-.6+g*.55+.22),w.wheel=this.kit(93+y,S=>{let L=n*.24;S.lathe(0,0,0,[[L*.8,-.16],[L,-.16],[L,.16],[L*.8,.16],[L*.8,-.16]],24,C.paper,{flip:!0,m:P=>[P[0],P[2],P[1]]}),S.lathe(0,0,0,[[.02,.24],[L*.24,.24],[L*.24,-.2]],10,C.mid,{m:P=>[P[0],P[2],P[1]],flip:!0});for(let P=0;P<5;P++){let E=P/5*6.283;S.tube([[Math.cos(E)*L*.15,Math.sin(E)*L*.15,0],[Math.cos(E)*L*.86,Math.sin(E)*L*.86,0]],.11*m,C.tin)}},{dyn:!0,to:b,o:3}),w.wheel.position.set((y===1?-1:1)*n*.1,s*.665,1.05),w.page=[0,1,2].map(S=>{let L=this.page(S,a,o,!1,this.PC[y]);return b.add(L),L}),this.PC[y].clip.value=x[y]+r-.96,l.m.push(w)}return l.plate=this.kit(98,y=>{let[b,w]=e.plate;y.jit=.01,y.box(0,0,0,b,w,.5,C.mid,{lw:6}),y.box(0,-.16,.02,b+.1,.2,.62,C.paper,{lw:6});let M=.27,v=c?1.05:2.25,S=c?1.12:1.02,L=c?.64:.4,P=c?.36:.86;y.panel([c?-.03:0,v+(c?0:.08),M],d,u,S,S*(c?.7:.98),C.mid,{lw:0,uv:this.pg.type});for(let E of[-1,1])for(let I of[-1,1])y.lathe(E*L,v+I*P,M,[[.001,.06],[.062,.06],[.062,0]],6,C.paper,{flip:!0,m:A=>[A[0],A[2],A[1]],rings:[[1,5]]}),y.line([[E*L-.035,v+I*P-.015,M+.075],[E*L+.035,v+I*P+.02,M+.075]],6);for(let E=0;E<16;E++){let I=.1+.3*y.R(),A=v-P*1.35+E*(c?.032:.052),F=c?.86:.56;y.line([[F,A+I*.5,M+.01],[F-I*.5,A+I*.22,M+.01],[F-I,A,M+.01]],9)}for(let E=0;E<9;E++){let I=.08+.2*y.R(),A=v+P*.62+E*(c?.032:.055),F=c?-.86:-.56;y.line([[F,A-I*.5,M+.01],[F+I*.5,A-I*.22,M+.01],[F+I,A,M+.01]],9)}},{dyn:!0,to:this.scene,o:20,M:this.PM}),l.fly=this.page(0,a,o,!0),h.add(l.fly),l.eq=this.kit(95,y=>{y.lathe(0,0,0,[[.001,0],[.62,0],[.62,.1],[.001,.1]],18,C.paper,{win:1,flip:!0,m:b=>[b[0],b[2],b[1]],rings:[[1,4],[2,2.4]]}),y.line([[-.28,.14,.16],[.28,.16,.16]],9),y.line([[-.27,-.13,.16],[.29,-.11,.16]],9)},{dyn:!0,to:h,o:16}),l.fA=this.fig("runner",-n*.52,0,3.4,.3,c?1.1:.92,h),l.fB=this.fig("shouter",n*.54,0,3.6,-.4,c?1.1:.92,h),l.pile=[0,1,2].map(y=>{let b=this.kit(100+y,w=>{w.jit=.03;for(let M=0;M<6;M++)w.box(w.j(0,.04),M*.1,w.j(0,.04),a*.8,.1,.9,C.trim,{lw:1.8,uvT:p.news})},{dyn:!0,to:h,o:4});return b.position.set((y-1)*n+(c?2.4:1.5),0,2.1),b}),this.scene.add(h),this.cache[t]=l}page(t,e,n,s,r){let a=new Yt,o=new he(120+t),h=this.pg.uv[t],l=s?7:5;o.jit=0;let c=_=>{let y=_/l;return[n*(.5-y),s?Math.sin(y*5.2)*.17:-Math.pow(1-y,3)*.22+y*y*.16]};for(let _=0;_<l;_++){let[y,b]=c(_),[w,M]=c(_+1),v=h[3]+(h[1]-h[3])*_/l,S=h[3]+(h[1]-h[3])*(_+1)/l;o.quad([-e/2,w,M],[e/2,w,M],[e/2,y,b],[-e/2,y,b],C.paper,{win:1,uv:[h[0],S,h[2],v]})}let[d,u,p]=[[.24,.115,.075],[.035,.345,.055],[.225,.03,.036]][t],g=c(l*(.5-u))[1]+.03,x=[];for(let _=0;_<10;_++){let y=_/10*6.283,b=p*(_%2?.62:1.1)*e;x.push([d*e+Math.cos(y)*b,u*n+Math.sin(y)*b,g+.02])}for(let _=0;_<10;_++)o.tri([d*e,u*n,g+.02],x[_],x[(_+1)%10],C.HOT,{win:1,n:[0,0,1]});o.loop(x,1.8);let f=[],m=[];for(let _=0;_<=l;_++){let[y,b]=c(_);f.push([-e/2,y,b+.01]),m.push([e/2,y,b+.01])}if(o.line(f,2.8),o.line(m,2.8),o.line([f[0],m[0]],2.8),o.line([f[l],m[l]],2.8),s){let _=Math.cos(.21),y=Math.sin(.21),b=e*.78;o.panel([-.04*e,-.17*n,.3],[_,y,0],[-y,_,0],b,b*.5,C.paper,{win:1,lw:.01,uv:this.pg.same})}return this.put(o,{to:a,o:s?14:6,M:s?this.PM:r}),a}update(t,e,n,s,r){let a=this.build(s),o=a.L,{W:h,H:l,bed:c,pw:d,ph:u,dy:p}=o,g=s==="wide";this.on!==a&&(this.on&&(this.on.G.visible=!1),a.G.visible=!0,this.on=a);let x=r?9:jn.dt,f=Math.floor(n*8),m=f/8;this.bg=1058346;for(let A in this.cache)this.cache[A].plate.visible=this.cache[A]===a&&x>-.17&&x<gi.hold+gi.lift;a.G.visible=x>=0,x<0&&(this.flashed=!1);let _=x>=0&&x<.5&&(!this.flashed||x<.045);x>=0&&(this.flashed=!0),this.E.u.uFlash.value=_?1:0;{let A=rt(x,gi.hold,gi.hold+gi.lift),F=Math.pow(ee(-x/.17),.62),[,D]=o.plate;a.plate.position.set(0,(g?2.5:.75)+F*D*(g?.55:.75)+A*D*1.05,1.5),a.plate.rotation.z=-.02+.03*F}this.indoor([[0,c,7,40]],.14);let y=n*zx/60,b=rt(e,.15,.19),w=2+(g?0:.5),M=0;if(x>=0&&x<.7)for(let A=0;A<3;A++){let F=x-A*.135;F>=0&&(M=Math.max(M,[1,.62,.34][A]*Math.exp(-F*17)))}let v=M;a.m.forEach((A,F)=>{let D=((y-F)%4+4)%4,U=F===1?rt(e,jt.stop-.01,jt.stop)*(1-rt(e,jt.again-.02,jt.again)):0,O=D<3.72?Gx(D):1-Math.pow((D-3.72)/.28,2.4),W=it(O*b,1,U);A.head.position.y=c+.14+W*w,D<.18&&!U&&b>.5&&(M=Math.max(M,.16*(1-D/.18)));let H=F===1?rt(e,jt.stop,jt.stop+.01)*(1-rt(e,jt.spit+.03,jt.spit+.05)):0;A.needle.rotation.z=-1.1+1.9*Math.exp(-D*1.6)*b-(U?1+.1*Math.sin(n*50):0),A.head.position.x=H*Math.sin(n*60)*.05,A.wheel.rotation.z=(F===1?-1:1)*(U?.3*Math.sin(n*40):y*.52)*1;let V=(bt,X)=>{let lt=ee((e-bt)/(X-bt))*5,St=Math.floor(lt);return(St+rt(lt-St,0,.45))/5},K=c-1.02-u/2,st=(bt,X,et)=>{A.page.forEach((lt,St)=>{St===bt&&(lt.visible=X>.01,lt.position.set(0,K+(1-X)*u+0,it(.4,.86,X)),lt.rotation.set(-.05-.03*Math.sin(m*5+F),0,.02*Math.sin(m*4+F*2)))})};A.page.forEach(bt=>bt.visible=!1),F!==1?st(F===0?0:2,V(.19,.37)):e<jt.spit+.012?st(0,1*(1-rt(e,jt.stop+.006,jt.spit))):st(1,V(jt.again+.005,jt.done))});let S=_n(Rt(e,jt.same,jt.same+.022),2.6)*(1-rt(e,jt.stop+.01,jt.stop+.025));a.eq.visible=S>.01,a.eq.position.set(-h/2,c-2.4+p[0]/2,1.5),a.eq.scale.setScalar(S*(g?1.35:1.15)),a.eq.rotation.z=.05*Math.sin(m*6);let L=Math.abs(Math.sin(y*Math.PI/2)),P=e>jt.stop&&e<jt.again;a.fA.pose({L:[-.5,1+.5*L,.2],R:[.5,1+.5*L,.2],hop:.1*L,nod:-.35,turn:P?.5:-.1,tilt:.05*Math.sin(m*6)}),a.fB.pose(P?{L:[-.36,1.36,.1],R:[.36,1.36,.1],elbow:.3,nod:-.1,sq:.12,turn:-.4}:{L:[-.5,.7,.3],R:[.55,1.5+.1*L,.2],hop:.08*L,nod:-.3,turn:-.3}),a.fA.root.rotation.y=2.7,a.fB.root.rotation.y=-2.5;let E=o.cam(e);if($e(t,E,.7,n),M>.01){let A=M*E[3]*(v>.3?.085:.02);t.position.x+=Math.sin(n*91)*A*.5,t.position.y+=(v>.02?Math.cos(x*46.5):Math.cos(n*83))*A,t.updateMatrixWorld()}let I=Rt(e,jt.spit,jt.spit+.125);if(a.fly.visible=I>0&&I<1,a.fly.visible){let A=1-Math.pow(1-Rt(I,0,.26),2.2),F=Math.pow(Rt(I,.74,1),2),D=Math.tan(E[6]*Math.PI/360),U=g?u/o.fly/2/D:d/o.fly/2/D/t.aspect;Sd.set((g?.06:0)*U+F*U*1.5,(g?0:.02)*U+F*U*.7,-U*(1.1-.12*Rt(I,.2,.8)-.35*F)).applyMatrix4(t.matrixWorld),a.fly.position.set(0,c-1.4,1.2).lerp(Sd,A),a.fly.position.y+=Math.sin(A*Math.PI)*.9,a.fly.quaternion.copy(t.quaternion),a.fly.rotateZ(-.06+(1-A)*5.2+.03*Math.sin(m*9)-F*1.4),a.fly.rotateX((1-A)*1.2-F*1.1),a.fly.rotateY(.1*Math.sin(m*5)+F*1.2),a.fly.scale.setScalar(1)}t.near=.2,t.far=80,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.scene.updateMatrixWorld(!0)}},Sd=new q,Gx=i=>i<.12?0:1-Math.pow(1-ee((i-.12)/1.6),2);var Ke={b:[.17,.29,.41],engine:.5,wait:.66},Vx={tall:{lx:-.62,lz:5.5,cam:Ee([[0,1.55,1,3.2,1.5,76,0,46,-10],[.09,.9,1.5,2,9,34,6,46,-6],[.2,.3,2.6,0,15,14,6,46,3],[.5,.1,3.1,0,15.6,9,-4,46,-2],[Ke.wait,-.05,3.55,0,15.4,5,0,46,0],[1,-.05,3.6,0,15,5,0,46,0]])},wide:{lx:-2.15,lz:5,cam:Ee([[0,1.55,1,3.2,1.5,76,0,46,-10],[.09,.9,1.5,2,8,34,8,46,-6],[.2,-.2,2.4,0,12,12,12,44,3],[.5,-.8,2.9,0,13.4,6,-8,44,-2],[Ke.wait,-1,3.1,0,14,3,0,44,0],[1,-1,3.1,0,13.6,3,0,44,0]])}},$s=2.75,$o=class extends Mn{constructor(t){super(t);let e=t.decal.box,n=[1,0,0],s=[0,1,0];this.bg=1521981,this.hand=new q;let r=(o,h,l,c)=>{for(let d=h;d<l;d++)for(let u of c){let p=5+o.R()*2.5,g=4.4+o.R()*4.5,x=-6-d*8.6-o.R()*2,f=u*(7.2+p/2+o.R()*1.2);o.jit=.1;let m=[C.sky,C.far2,C.dark][o.R()*3|0];if(u<0&&d===h&&h>3)for(let _=0;_<9;_++)o.box(-6.6,0,-2-_*3.2,.22,1.9,.3,C.wall2,{lw:3}),o.box(-6.6,1.25,-3.6-_*3.2,.1,.3,3.2,C.wall2,{lw:3});o.box(f,0,x,p,g,7,m,{lw:2.6,lean:o.j(0,.15)}),o.prism([[f-p/2-.3,g],[f+p/2+.3,g],[f+o.j(0,.6),g+1.6+o.R()]],x-3.6,x+3.7,C.dark,{lw:2.4});for(let _=0;_<4;_++)o.R()>.35&&o.loop([0,1,2,3].map(y=>{let b=f-u*p/2-u*.03,w=1.4+_%2*2.1+(y>1?1:0),M=x-1.8+(_>>1)*2.6+(y===1||y===2?.8:0);return[b,Math.min(w,g-.3),M]}),1.6)}};this.nearL=this.kit(135,o=>r(o,3,6,[-1])),this.kit(131,o=>{o.quad([-60,0,8.6],[60,0,8.6],[60,0,-130],[-60,0,-130],C.snow),o.quad([-60,-.45,8.6],[60,-.45,8.6],[60,0,8.6],[-60,0,8.6],C.stone,{dark:.3}),o.line([[-60,0,8.6],[-6,.04,8.6],[6,0,8.6],[60,0,8.6]],3.2),o.quad([-4.4,.02,8.55],[4.4,.02,8.55],[4.4,.02,-130],[-4.4,.02,-130],C.wall2);for(let h of[-1,1]){o.line([[h*4.4,.05,8.5],[h*4.45,.05,-10],[h*4.4,.05,-40],[h*4.4,.05,-130]],3),o.line([[h*4.75,.05,8.5],[h*4.8,.05,-30],[h*4.75,.05,-130]],1.6);for(let l of[1.15,1.45])o.line([[h*l,.05,8.5],[h*l+.06,.05,0],[h*l,.05,-20],[h*l,.05,-130]],1.5)}r(o,0,11,[1]),r(o,6,11,[-1]),o.jit=.04;for(let h=0;h<8;h++){let l=-3-h*13,c=5.7;o.tube([[c,0,l],[c+.08,4,l],[c,8.4,l]],[.17,.11],C.woodD),o.box(c,7.5,l,2,.14,.14,C.woodD,{lw:2});for(let d of[-.8,0,.8]){let u=[];for(let p=0;p<=8;p++){let g=p/8;u.push([c+d,7.7-Math.sin(g*Math.PI)*.9,l+13*(1-g)-0])}o.line(u,1.6,{chalk:.6})}}o.box(8.3,0,1.4,5.6,9,6,C.wall,{lw:3.8,cols:{l:C.wallR}}),o.panel([5.45,1.75,1.7],[0,0,1],s,1.9,3.3,C.trim,{lw:3}),o.panel([5.42,1.7,1.7],[0,0,1],s,1.55,3,C.lamp,{win:1,lw:2.2}),o.box(5.2,3.9,1.6,.22,1.2,3.2,C.paper,{lw:3.2,uvL:e.sign}),o.panel([5.45,6.6,.9],[0,0,1],s,1.7,1.6,C.lamp,{win:1,lw:2.6}),o.line([[5.38,5.8,.9],[5.38,7.4,.9]],2.2),o.lathe(-5.4,0,-1.5,[[.32,0],[.3,.22],[.12,.42],[.08,5.6]],9,C.dark),o.tube([[-5.4,5.5,-1.5],[-5.1,6.1,-1.5],[-4.3,6.1,-1.5]],.07,C.dark),o.lathe(-4.2,5.5,-1.5,[[.62,0],[.5,.16],[.12,.44],[.05,.6]],12,C.roof,{rings:[[0,2.6]]}),o.ball(-4.2,5.45,-1.5,.22,C.lamp,{win:1,seg:9})}),this.kit(132,o=>{o.jit=.3,[[60,C.sky2],[40,C.door],[27,C.roof],[18,C.mid],[11,C.wallR],[5.5,C.paper]].forEach(([l,c],d)=>{let u=[[-150,-2,-140+d],[150,-2,-140+d]];for(let p=0;p<=26;p++)u.push([150-p*300/26,l*(1+o.j(0,.09)),-140+d]);o.poly(u,c,{win:1,lw:0})});for(let l=0;l<16;l++){let c=2+l*1.5;o.line([[-90+o.R()*40,c,-133],[-20+o.j(0,20),c+o.j(0,.4),-133],[60+o.R()*40,c,-133]],1.8)}let h=[];for(let l=0;l<20;l++){let c=l/20*6.283;h.push([-17+Math.cos(c)*6.5,36+Math.sin(c)*6.5,-132])}o.poly(h,C.lamp,{win:1,lw:4});for(let l=0;l<60;l++){let c=o.j(0,90),d=62+o.R()*60;o.line([[c,d,-132],[c+.5,d+.1,-132]],3,{chalk:1})}}),this.truck=new Yt,this.scene.add(this.truck),this.kit(133,o=>{o.jit=.04;let h=3.5,l=3.5,c=.95,d=2.6,u=-2.6;o.box(0,c-.28,0,h+.1,.3,5.4,C.dark,{lw:3});let p=(x,f,m)=>[x,f,m],g=h/2;o.quad(p(-g,c,u),p(-g,c,d),p(-g,c+l,d),p(-g,c+l,u),C.wall2),o.quad(p(g,c,d),p(g,c,u),p(g,c+l,u),p(g,c+l,d),C.wall2),o.quad(p(-g,c+l,d),p(g,c+l,d),p(g,c+l,u),p(-g,c+l,u),C.wallR),o.quad(p(-g,c,u+.1),p(g,c,u+.1),p(g,c+l,u+.1),p(-g,c+l,u+.1),C.far2),o.quad(p(-g,c+.02,d),p(g,c+.02,d),p(g,c+.02,u),p(-g,c+.02,u),C.woodD),o.quad(p(-g+.05,c,d),p(-g+.05,c,u),p(-g+.05,c+l,u),p(-g+.05,c+l,d),C.far),o.quad(p(g-.05,c,u),p(g-.05,c,d),p(g-.05,c+l,d),p(g-.05,c+l,u),C.far),o.quad(p(-g,c+l-.05,u),p(g,c+l-.05,u),p(g,c+l-.05,d),p(-g,c+l-.05,d),C.far2,{dark:.5});for(let x of[-1,1])o.box(x*g,c,d-.1,.3,l+.1,.3,C.paper,{lw:4.5,win:1});o.box(0,c+l-.1,d-.1,h+.3,.34,.34,C.paper,{lw:4.5}),o.line([p(-g,c+l,d),p(-g,c+l,u),p(g,c+l,u),p(g,c+l,d)],3),o.loop([p(-g+.16,c+.1,d+.01),p(g-.16,c+.1,d+.01),p(g-.16,c+l-.16,d+.01),p(-g+.16,c+l-.16,d+.01)],2),o.box(0,c+l+.2,d-.2,2.7,1,.24,C.paper,{lw:5,uvF:[e.small[0],e.small[1]+.012,e.small[2],e.small[3]-.012]});for(let x of[-1,1]){let f=x*g,m=f+x*.75,_=d+1.35,y=[p(f,c+.05,d),p(m,c+.05,_),p(m,c+l-.1,_),p(f,c+l-.1,d)];o.poly(x>0?y:[...y].reverse(),C.paper,{lw:5,win:1}),o.poly(x>0?[...y].reverse():y,C.paper,{win:1});for(let b=0;b<6;b++){let w=(S,L)=>[it(y[0][0],y[1][0],S),c+L*l,it(y[0][2],y[1][2],S)+.03],M=.08+b*.052,v=.85-b*.12;o.line([w(.97,M+v*.16),w(.97-v*.5,M+v*.07),w(.97-v,M)],7)}o.line([[it(y[0][0],y[1][0],.14),c+.3,it(y[0][2],y[1][2],.14)+.02],[it(y[0][0],y[1][0],.14),c+l-.4,it(y[0][2],y[1][2],.14)+.02]],3),o.ball(x*1.45,c-.1,d+.1,.17,C.trim,{win:.7,seg:9});for(let b of[1.55,-1.7])o.lathe(x*(g-.12),.62,b,[[.02,-.24],[.62,-.24],[.62,.24],[.02,.24]],16,C.ink,{m:w=>[w[1]*1,w[0],w[2]],rings:[[1,3],[2,3]]})}o.box(0,c-.1,-3.7,3,2.5,2.1,C.roof,{lw:3.4}),o.tube([[-1.2,c-.3,d-.2],[-1.2,c-.34,d+.35]],.11,C.tin),o.box(0,c-.42,d+.12,3.4,.22,.18,C.stone,{lw:2.6});for(let x=0;x<4;x++)for(let f=0;f<3;f++)this.bundle(o,-1.15+f*1.14,c+.02+x*.62,-1.7,1,.58)},{dyn:!0,to:this.truck}),this.b=[0,1,2].map(o=>this.kit(140+o,h=>{h.jit=.02,this.bundle(h,0,0,0,1.15,.62,!0)},{dyn:!0,to:this.scene,o:3}));let a=new he(4);a.ball(0,0,0,.5,C.snow,{seg:10,n:7}),this.puff=Array.from({length:9},()=>this.put(a,{dyn:!0})),this.lev=new Yt,this.scene.add(this.lev),this.kit(150,o=>{o.jit=.02,o.box(0,0,0,1.9,.3,1.3,C.ink,{lw:4}),o.box(0,.3,0,1.55,1.75,.95,C.dark,{lw:5,cols:{t:C.mid}}),o.box(0,2.05,0,1.1,.75,.7,C.roof,{lw:5,cols:{t:C.mid}});for(let l of[-1,1])for(let c of[.55,1.85])o.ball(l*.66,c,.49,.06,C.trim,{seg:6,n:4});let h=[];for(let l=0;l<=12;l++){let c=.3+l/12*2.55;h.push([Math.cos(c)*1.05,2.5+Math.sin(c)*1.05,.37])}o.line(h,8);for(let l=0;l<8;l++){let c=.4+l/7*2.35;o.line([[Math.cos(c)*.9,2.5+Math.sin(c)*.9,.38],[Math.cos(c)*1.12,2.5+Math.sin(c)*1.12,.38]],5)}o.panel([0,1.18,.5],n,s,1.78,.86,C.ink,{lw:0}),o.panel([0,1.18,.53],n,s,1.72,.78,C.paper,{lw:5,win:1,uv:e.manual})},{dyn:!0,to:this.lev,o:12}),this.arm=new Yt,this.arm.position.set(0,2.5,0),this.lev.add(this.arm),this.kit(151,o=>{o.jit=0,o.tube([[0,-.1,0],[0,1.3,0],[0,$s-.2,0]],.15,C.ink,{seg:9}),o.line([[-.06,.5,.16],[-.05,1.2,.16],[-.06,1.9,.16]],5,{chalk:1}),o.ball(0,$s,0,.46,C.ink,{seg:16,n:10}),o.line([[-.24,$s+.16,.4],[-.13,$s+.28,.37],[.02,$s+.33,.33]],9,{chalk:1}),o.lathe(0,0,0,[[.001,.42],[.3,.42],[.3,.2]],12,C.paper,{win:1,flip:!0,m:h=>[h[0],h[2],h[1]]})},{dyn:!0,to:this.arm,o:12}),this.boss=this.fig("boss",2.9,0,4.4,-.5,1.15),this.runner=this.fig("runner",1.7,0,3.4,2.6,1.15)}bundle(t,e,n,s,r,a,o){let h=this.E.decal.box;t.box(e,n,s,r,a,r*.8,C.trim,{lw:2.4,uvT:o?h.news:void 0,cols:{t:C.trim}});for(let l=1;l<4;l++)t.line([[e-r/2,n+a*l/4,s+r*.405],[e+r/2,n+a*l/4+.01,s+r*.405]],1.2);if(t.line([[e,n,s+r*.42],[e+.01,n+a+.01,s+r*.41],[e,n+a+.02,s-r*.4]],3.4),o){let l=[];for(let c=0;c<10;c++){let d=c/10*6.283,u=c%2?.05:.095;l.push([e+r*.3+Math.cos(d)*u,n+a+.03,s-.1-Math.sin(d)*u])}for(let c=0;c<10;c++)t.tri([e+r*.3,n+a+.03,s-.1],l[c],l[(c+1)%10],C.HOT,{win:1,n:[0,1,0]})}}update(t,e,n,s,r,a={}){let o=Vx[s],h=Math.floor(n*8)/8,l=s==="wide",c=(a.k||0)*rt(e,.58,.64),d=a.auto,u=_n(Rt(c,.03,.13),1.6),p=Math.max(0,c-.2)/.8,g=-Math.pow(p,2.1)*105,x=rt(e,Ke.engine,Ke.engine+.03);this.indoor([[-4.2,5.2,-1.2,6.2],[4.6,2.2,2.2,4.2],[0,2.6,.2+g,2.2],[o.lx,2.4,o.lz+1.6,6]],.55);let f=x*(p>0?1.4:1),m=f*(Math.sin(n*58)*.028+Math.sin(n*37)*.014),_=0;Ke.b.forEach(E=>{_+=.16*Math.exp(-Math.max(0,e-E)*70)*(e>=E?1:0)}),this.nearL.visible=!l,this.truck.position.set(m*.5,m+Math.abs(m)*.3-_+p*Math.abs(Math.sin(p*40))*.1,g),this.truck.rotation.set(-.03*Math.min(1,p*6)*(1-p),0,m*.22-_*.12),this.b.forEach((E,I)=>{let A=Ke.b[I],F=ee((e-(A-.055))/.055),D=1.55,U=I===0?0:.62*0,O=[D,.02+(2-I)*.63,3.35],W=[-1+I*1.02,.98,.9],H=Math.sin(F*Math.PI)*1.9;E.visible=!0,E.position.set(it(O[0],W[0],F)+(F>=1?this.truck.position.x:0),it(O[1],W[1],F)+H+(F>=1?this.truck.position.y:0),it(O[2],W[2],F)+(F>=1?g:0)),E.rotation.set(F*(1-F)*1.6,F*6.283*.5*(I%2?1:-1),0)}),this.puff.forEach((E,I)=>{let A=(h*.55+I/9)%1,F=p>0&&p<.5,D=x*(.25+A*(F?1.5:.8))*(1-rt(A,.65,1))*(p>.62?0:1);E.visible=D>.02,E.position.set(-1.2-A*.9*(I%2?1:.4),.5+A*1.3,3+g*(F?.5:1)+A*1.2),E.scale.setScalar(D)}),this.lev.position.set(o.lx,0,o.lz),this.lev.scale.setScalar(l?1.12:1),this.arm.rotation.z=it(.34,-1.02,u)+(c>0?0:.025*Math.sin(h*3)*rt(e,Ke.wait,.8));let y=Math.sin(h*6),b=rt(e,Ke.wait-.03,Ke.wait),w=this.hand.set(0,$s,0).applyAxisAngle(new q(0,0,1),this.arm.rotation.z).multiplyScalar(this.lev.scale.x).add(new q(o.lx,2.5*this.lev.scale.x,o.lz)),M=this.boss,v=this.runner,S=l?2.4:1.75;if(d&&c>0&&c<.5){let E=rt(c,0,.03),I=rt(c,.13,.2);M.root.position.set(it(S,w.x+.15,E),it(0,Math.max(0,w.y-2.25),E*(1-I)),it(4.4,o.lz+.35,E)),M.root.rotation.y=0,M.pose({L:[-.22,1.72,.1],R:[.22,1.72,.1],elbow:.06,nod:-.3,fl:[-.2,-.1*(1-I),-.3*(1-I)],fr:[.2,-.05*(1-I),-.4*(1-I)]})}else M.root.position.set(S,0,4.4),M.root.rotation.y=it(-2.6,-.25,b),p>.05?M.pose({L:[-.5,.55,.1],R:[.62,1.55+.16*y,.1],hop:.05*Math.abs(y),turn:-.2,nod:-.05}):M.pose({L:[-.42,.62,.28],R:[it(.45,.4,b),it(.62,.7,b),.3],nod:.02,turn:-.15+.12*Math.sin(h*.8),cock:.08*b*Math.sin(h*1.1),hop:.012*Math.abs(y),tilt:.02});let L=0;Ke.b.forEach(E=>{let I=Rt(e,E-.075,E-.02);I>0&&I<1&&(L=Math.sin(I*Math.PI))}),v.root.position.set(l?3.3:2.35,0,3),v.root.rotation.y=it(-1.9,-.5,b),v.pose({L:[-.42,it(.7,1.7,L),.35],R:[.42,it(.7,1.7,L),.35],hop:.18*L,lean:-.12*L,turn:b*.2,nod:-.1*L});let P=o.cam(e);P[1]-=l?0:Math.max(0,t.aspect-.47)*5.5,$e(t,P,1,n),p>0&&p<.2&&(t.position.x+=Math.sin(n*70)*.05),t.near=.2,t.far=170,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.scene.updateMatrixWorld(!0)}};var Ur=356e3,bd=2965,Xe={on:[.03,.2],off:[.31,.5],push:[.5,.885],drop:.895,hit:.93},Wx={tall:{X:150,z0:120,z1:-520,far:[0,6,-150],d0:640,d1:560,pitch:[21,21,9],yaw:[15,11,-13],fov:42,end:5.6},wide:{X:300,z0:100,z1:-300,far:[0,14,-80],d0:470,d1:410,pitch:[20,20,7],yaw:[15,11,-17],fov:42,end:4.3}},Ko=[2.9,.95,3.1],wd=12.4,Ed=`precision highp float; uniform vec3 uInk,uPaper; uniform float uPx,uFrame; uniform vec2 uRes; ${Ln}
vec3 grain(vec3 c){ vec2 g=gl_FragCoord.xy/uPx; return c*(1.-(texture2D(uNoise,g/300.).b-.5)*.11-(texture2D(uNoise,g/900.).r-.5)*.07); }`,qx=`uniform float uSink; attribute vec4 iA; attribute vec4 iB; varying vec3 vP,vN; varying vec2 vU,vS; varying float vT,vD;
void main(){ vec3 s=vec3(iA.z,iB.x,iA.w); vec3 p=vec3(position.x*s.x,position.y*s.y,position.z*s.z);
 vN=normal; vS=abs(normal.x)>.5?vec2(s.z,s.y):abs(normal.y)>.5?vec2(s.x,s.z):vec2(s.x,s.y); vU=uv*vS; vT=iB.y; vec4 v=viewMatrix*vec4(p.x+iA.x,p.y,p.z+iA.y,1.); vD=-v.z; vP=p; gl_Position=projectionMatrix*v; }`,Xx=`${Ed} uniform float uFar; varying vec3 vP,vN; varying vec2 vU,vS; varying float vT,vD;
uniform vec3 uA,uB,uC2,uH;
void main(){ vec3 c = vN.y>.5 ? uC2 : vN.z>.5 ? uA : uB; c*=.86+vT*.28;
 vec2 fw=max(fwidth(vU),vec2(1e-5)), e=min(vU,vS-vU)/fw; float wob=texture2D(uNoise,vU*.09+vT+uFrame*.13).r; float px=min(vS.x/fw.x,vS.y/fw.y);
 float lw=uPx*(.5+1.5*smoothstep(10.,90.,px))*(.55+wob); float ed=1.-smoothstep(lw-.6,lw+.6,min(e.x,e.y));
 float h=abs(fract((gl_FragCoord.x*.62+gl_FragCoord.y*.78)/(uPx*6.5)+wob*.25)-.5)*2.; float ht=(1.-smoothstep(.22,.36,h))*step(.5,-vN.z*0.+vN.x)*smoothstep(14.,40.,px);
 c=mix(c,uInk,max(ed*smoothstep(3.,14.,px),ht*.75));
 float f=floor(clamp((vD-uFar*.55)/(uFar*.9),0.,1.)*5.)/5.; c=mix(c,uH,f*.72);
 gl_FragColor=vec4(grain(c),1.); }`,Yx=`uniform float uOn,uOff,uFar,uPx,uBigW; uniform vec2 uRes; uniform vec4 uExt; attribute float iS; attribute float iK; varying float vLit,vK,vR,vPz;
void main(){ vec4 iW=vec4(position,iS); vec4 v=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; float pz=projectionMatrix[1][1]*uRes.y*.5/gl_Position.w; float s=iW.w;
 float r=length(iW.xz)/uExt.x+(s-.5)*.16; float on=step(r,uOn*1.25-.08);
 float q=(iW.x*uExt.y+iW.z*uExt.z)+uExt.w+(fract(s*7.31)-.5)*.10; float off=(1.-iK)*step(q,uOff*1.24-.10);
 vLit=on*(1.-off); vK=iK*uOff; vR=fract(s*13.7);
 float sz=pz*.86; float mn=mix(1.15,max(2.4,uBigW*uPx),iK*smoothstep(.0,.6,uOff)); vPz=max(sz,mn); gl_PointSize=vPz*(1.+iK*uOff*.12); gl_Position.z-=.0006*gl_Position.w;
 if(vLit<.5&&sz<2.2) gl_Position=vec4(2.,2.,2.,1.); }`,Zx=`${Ed} uniform vec3 uL,uDk; varying float vLit,vK,vR,vPz;
void main(){ vec2 q=gl_PointCoord-.5; if(vPz>3.&&abs(q.x)>.31) discard; if(vPz>14.){ float g=min(abs(q.x),abs(q.y)); if(g*vPz<uPx*.7) { gl_FragColor=vec4(uInk,1.); return; } if((.31-abs(q.x))*vPz<uPx*1.2||(.5-abs(q.y))*vPz<uPx*1.2){ gl_FragColor=vec4(uInk,1.); return; } }
 vec3 c=vLit>.5?uL*(.90+.12*vR):uDk; gl_FragColor=vec4(c,1.); }`;function $x(i){let t=Le(20261007),e=[],{X:n,z0:s,z1:r}=i;for(let f=s;f>r;f-=wd)for(let m=-n;m<=n;m+=wd){let _=m+(t()-.5)*2.6,y=f+(t()-.5)*2.6,b=6.6+t()*3.2,w=6.4+t()*3;if(Math.max(Math.abs(_)/n,y>0?y/s:y/r)>.8+t()*.24||Math.abs(_-1)<14&&y>-9&&y<26)continue;let v=Math.exp(-(_*_)/(n*n*.3)-Math.pow((y+(s-r)*.3)/((s-r)*.26),2)),S=7+t()*9+v*(10+46*Math.pow(t(),1.7));y>0&&Math.abs(_)<60&&(S=Math.min(S,4.5+t()*3+y*.05)),e.push([_,y,b,w,S,t()])}let a=(f,m)=>{let _=f[4]*m,y=Math.max(1,Math.floor((_-1.4)/1.42));return[Math.max(1,Math.floor((f[2]-.5)/.86)),Math.max(1,Math.floor((f[3]-.5)/.86)),y,_]},o=f=>e.reduce((m,_)=>{let[y,b,w]=a(_,f);return m+(y+b)*w},0),h=.2,l=8;for(let f=0;f<40;f++){let m=(h+l)/2;o(m)>=Ur?l=m:h=m}let c=o(l),d=Ur,u=0,p=bd,g=new Float32Array(Ur*4),x=new Uint8Array(Ur);for(let f of e){let[m,_,y,b]=a(f,l);f[4]=b;for(let w=0;w<2;w++){let M=w?_:m,v=w?f[3]:f[2];for(let S=0;S<M;S++)for(let L=0;L<y;L++){if(t()*c-->=d)continue;d--;let P=(S+.5)/M*(v-.5)-(v-.5)/2,E=1.3+L*1.42;g[u*4]=w?f[0]+f[2]/2+.04:f[0]+P,g[u*4+1]=E,g[u*4+2]=w?f[1]-P:f[1]+f[3]/2+.04,g[u*4+3]=t(),x[u]=t()*(Ur-u)<p?(p--,1):0,u++}}}return{B:e,W:g,K:x,n:u,kept:bd-p}}var Jo=class extends Mn{constructor(t,e){super(t),this.bg=1521981,this.cache={};let n=t.decal.box,s=[1,0,0],r=[0,1,0],a=l=>({value:new q(...l)});this.cu={uFar:{value:1},uBigW:{value:2.1},uOn:{value:0},uOff:{value:0},uExt:{value:new Wt},uA:a(C.far),uB:a(C.dark),uC2:a(C.door),uH:a(C.sky2),uL:a(C.lamp),uDk:a(C.sky)},this.bm=new hn({vertexShader:qx,fragmentShader:Xx,uniforms:{...t.u,...this.cu}}),this.wm=new hn({vertexShader:Yx,fragmentShader:Zx,uniforms:{...t.u,...this.cu}}),this.house=new Yt,this.scene.add(this.house),this.hl={uDraw:{value:1},uRise:{value:1},uLineA:{value:1}},this.hh={uHullShow:{value:1}};let o={fill:t.fill(),hull:t.hull({},this.hh),line:t.line({},this.hl)};this.put(Xs(n),{to:this.house,M:o,o:3}),this.kit(171,l=>{l.quad([-700,-.02,500],[700,-.02,500],[700,-.02,-1300],[-700,-.02,-1300],C.far),l.poly([[-16,.02,14],[-9,.02,20],[6,.02,22],[17,.02,15],[18,.02,-4],[-15,.02,-5]],C.snow,{lw:3});let[c,d,u]=Ko;l.jit=.015,l.box(c,0,u-.05,.22,d-.5,.22,C.woodD,{lw:3.4}),l.box(c,0,u-.05,.7,.12,.6,C.stone,{lw:3});let p=1.25,g=.95,x=.82,f=d-.5;l.box(c,f,u,p,g,x,C.roof,{lw:5,cols:{t:C.ink}}),l.box(c,f-.06,u,p+.1,.1,x+.1,C.dark,{lw:3});for(let m of[-1,1])l.box(c+m*(p/4+.16),f+g,u,p/2-.26,.1,x+.06,C.tin,{lw:4});l.box(c,f+g,u+x/2-.1,.62,.1,.24,C.tin,{lw:3}),l.box(c,f+g,u-x/2+.1,.62,.1,.24,C.tin,{lw:3}),l.panel([c,f+g*.48,u+x/2],s,r,p*.62,g*.42,C.paper,{lw:3.4,win:1,uv:n.sign,off:.03});for(let m of[-1,1])for(let _ of[.12,.88])l.ball(c+m*p*.43,f+g*_,u+x/2+.01,.036,C.trim,{seg:6,n:4});for(let m=0;m<6;m++)l.line([[c+p*.47,f+.08+m*.075+.1,u+x/2+.02],[c+p*.47-.09-m%3*.05,f+.08+m*.075,u+x/2+.02]],4.5)},{to:this.house,M:o,o:3}),this.coin=this.kit(172,l=>{l.jit=0;let c=.29;l.lathe(0,0,0,[[.001,-.04],[c,-.04],[c,.04],[.001,.04]],26,C.paper,{win:1,flip:!0,m:u=>[u[0],u[2],u[1]]}),l.panel([0,0,.045],s,r,.4,.36,C.paper,{win:1,lw:0,uv:n.coin}),l.panel([0,0,-.045],[-1,0,0],r,.4,.36,C.paper,{win:1,lw:0,uv:n.coin});let d=(u,p)=>Array.from({length:22},(g,x)=>[Math.cos(x/22*6.283)*u,Math.sin(x/22*6.283)*u,p]);for(let u of[-1,1])l.loop(d(c,.05*u),6),l.loop(d(c*.84,.07*u),2.4)},{dyn:!0,to:this.scene,o:12}),this.ring=this.kit(173,l=>{for(let c=0;c<9;c++){let d=.25+c/8*2.64;l.line([[Math.cos(d)*.52,Math.sin(d)*.4,0],[Math.cos(d)*(.7+c%2*.12),Math.sin(d)*(.56+c%2*.1),0]],6,{chalk:1})}},{dyn:!0,to:this.scene,o:14});let h=l=>c=>{c.near=l;let d=c.R,u=(x,f,m,_,y,b)=>{let w=[[-1500,f,x]],M=[];w.push([1500,f,x]);let v=1500;for(;v>-1500;){let L=_*(.5+d()),P=m*(.35+d()*.8)*(d()>.93?1.9:1);d()>.55?w.push([v,f+P,x],[v-L*.5,f+P*1.25,x],[v-L,f+P,x]):w.push([v,f+P,x],[v-L,f+P,x]),d()>.4&&M.push(v-L*.5,P),v-=L+(d()>.85?_*.6:0)}let S=w.slice(2);for(let L=0;L<S.length-1;L++)c.quad([S[L+1][0],f-4,x],[S[L][0],f-4,x],S[L],S[L+1],y,{win:1});b&&c.line(S,b)};if(c.near){[[-335,10,20,C.dark],[-385,12,21,C.far2],[-440,13,23,C.dark],[-500,14,24,C.far2]].forEach(([x,f,m,_])=>u(x,0,f,m,_,2.8));return}[[-560,15,26,C.dark],[-640,17,28,C.far2],[-730,18,32,C.far],[-830,20,36,C.door],[-930,21,40,C.roof]].forEach(([x,f,m,_],y)=>u(x,0,f,m,_,2.6-y*.3));let p=(x,f,m,_,y)=>{let b=[];for(let w=0;w<=60;w++){let M=-1900+w*63.3,v=Math.abs(Math.sin(M*m+y))*.6+Math.abs(Math.sin(M*m*2.3+y*2.1))*.3+d()*.07;b.push([M,f*(.25+v),x])}for(let w=0;w<60;w++)c.quad([b[w][0],-10,x],[b[w+1][0],-10,x],b[w+1],b[w],_,{win:1});c.line(b,2.4);for(let w=3;w<58;w+=2)if(b[w][1]>b[w+1][1])for(let M=0;M<3;M++)c.line([[b[w][0]+M*14,b[w][1]-6-M*5,x+2],[b[w][0]+26+M*16,b[w][1]-26-M*8,x+2]],2)};p(-1120,92,.0043,C.mid,.4),p(-1050,58,.0061,C.roof,2.2);let g=(x,f,m,_,y)=>{let w=[];for(let v=0;v<=9;v++){let S=v/9;w.push([x-_/2+S*_,f,m])}let M=[];for(let v=0;v<=18;v++){let S=v/18;M.push([x+_/2-S*_,f+_*.045*Math.sin(S*Math.PI)*(1+.5*Math.abs(Math.sin(v*1.9))),m])}c.poly([...w,...M],y,{win:1,lw:0}),c.line(M.slice(2,16),2.2)};[[-420,34,520],[260,26,620],[-90,52,380],[620,44,420],[-760,24,460]].forEach(([x,f,m],_)=>g(x,f,-1e3-_*22,m,_%2?C.wall2:C.wall))};this.far=this.kit(175,h(!1),{to:this.scene,o:0}),this.farW=this.kit(176,h(!0),{to:this.scene,o:0}),this.sky=this.kit(174,l=>{[[620,C.sky],[330,C.sky2],[210,C.roof],[128,C.mid],[64,C.wallR],[26,C.paper]].forEach(([c,d],u)=>{let p=[[-2400,-20,u*3],[2400,-20,u*3]];for(let g=0;g<=30;g++)p.push([2400-g*160,c*(1+l.j(0,.1)),u*3]);l.poly(p,d,{win:1,lw:0})});for(let c=0;c<12;c++){let d=20+c*15;l.line([[-900+l.R()*300,d,20],[l.j(0,200),d+l.j(0,3),20],[500+l.R()*400,d,20]],1.8)}},{to:this.scene,o:0}),this.sky.position.z=-1250,this.sky.updateMatrixWorld()}build(t){if(this.cache[t])return this.cache[t];let e=Wx[t],n=$x(e),s=new Yt,r=new $n,a=new Bi(1,1,1).translate(0,.5,0);r.index=a.index;for(let m of["position","normal","uv"])r.setAttribute(m,a.attributes[m]);let o=n.B.length,h=new Float32Array(o*4),l=new Float32Array(o*4);n.B.forEach((m,_)=>{h.set([m[0],m[1],m[2],m[3]],_*4),l.set([m[4],m[5],0,0],_*4)}),r.setAttribute("iA",new An(h,4)),r.setAttribute("iB",new An(l,4)),r.instanceCount=o;let c=new Ie,d=new fr(n.W,4);c.setAttribute("position",new Fs(d,3,0)),c.setAttribute("iS",new Fs(d,1,3)),c.setAttribute("iK",new we(n.K,1)),c.setDrawRange(0,n.n);let u=new kt(r,this.bm),p=new rs(c,this.wm);u.frustumCulled=p.frustumCulled=!1,u.renderOrder=1,p.renderOrder=2,s.add(u,p),this.scene.add(s);let g=Math.hypot(e.X,Math.max(e.z0,-e.z1)),x=.3/e.X,f=-.42/(e.z0-e.z1)*2*.5;return this.cache[t]={L:e,g:s,n:n.n,kept:n.kept,ext:[g,x,f,.5+(e.z0+e.z1)/2*-f]}}update(t,e,n,s,r){let a=this.build(s),{L:o}=a;this.on!==a&&(this.on&&(this.on.g.visible=!1),a.g.visible=!0,this.on=a);let h=s==="wide",l=Math.floor(n*8)/8,c=Rt(e,0,Xe.push[0]),d=Rt(e,...Xe.push),u=it(d,rt(e,...Xe.push),.55),p=d>0?Math.exp(it(Math.log(o.d1),Math.log(o.end),u)):it(o.d0,o.d1,c),g=ee((p-o.end)/(o.d1-o.end)),x=Math.pow(Math.min(1,g),.8),f=Rt(e,Xe.push[1],1),m=[0,1,2].map(A=>it(Ko[A]+(A===1?h?.3:.55:0),o.far[A],x)),_=d>0?u:0,y=it(it(o.pitch[0],o.pitch[1],c),o.pitch[2],rt(_,.1,1)),b=it(it(o.yaw[0],o.yaw[1],c),o.yaw[2],rt(_,.1,1));this.indoor([[1.9,2.6,3.4,5.2],[Ko[0],2.2,3.2,3.6]],.8),this.E.u.uPaint.value=200,this.cu.uBigW.value=h?4.3:2.8,this.farW.visible=p>30&&h,this.far.visible=p>30,this.cu.uOn.value=Rt(e,...Xe.on),this.cu.uOff.value=Rt(e,...Xe.off),this.cu.uFar.value=p+60,this.cu.uExt.value.set(...a.ext),this.hl.uLineA.value=1-rt(p,60,170),this.hh.uHullShow.value=p<170?1:0;let w=Rt(e,Xe.drop,Xe.hit),[M,v,S]=Ko,L=v+.55,P=r&&e>.9?.62:w;this.coin.visible=P!==w||e>Xe.drop-.001&&e<Xe.hit+.004,this.coin.position.set(M,it(L+(h?1.35:2.1),v+.02,P*P*.8+P*.2),S),this.coin.rotation.set(0,r?.3:(1-w)*6.283,(1-P)*.5);let E=Rt(e,Xe.hit-.002,Xe.hit+.028);this.ring.visible=E>0&&E<1&&!r,this.ring.position.set(M,L,S+.5),this.ring.scale.setScalar(.8+.5*E),$e(t,[...m,p-f*.5,y,b,o.fov,it(-3,0,_)],.4*Math.min(1,40/p+.2),n);let I=Math.exp(-Math.max(0,e-Xe.hit)*160)*(e>=Xe.hit?1:0);t.position.y+=I*.03*Math.sin(n*60),t.near=Math.max(.15,p*.02),t.far=3600,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.scene.updateMatrixWorld(!0)}};var zc="https://github.com/shangshang21/hotdesk",Rd=`<div class="spread"><div class="next" aria-hidden="true"></div><article class="sheet">
<header><b>\u62A5\u9986</b><span>2026 \u5E74 10 \u6708</span></header>
<div class="fig" aria-hidden="true"></div>
<h2><span>\u660E\u665A</span><span>\u8FD8\u5F00\u95E8\u3002</span></h2>
<ul>
<li><a href="${zc}"><b>\u6E90\u7801</b><span>\u6574\u5EA7\u62A5\u9986\u90FD\u5728 GitHub \u4E0A\u3002</span></a></li>
<li><a href="${zc}#%E5%90%AF%E5%8A%A8%E4%B8%8E%E5%81%9C%E6%AD%A2"><b>\u600E\u4E48\u8DD1</b><span>\u88C5\u597D Node.js 24\uFF0C\u4F9D\u6B21\u6572\uFF1A<code>npm ci</code><code>npm run setup:agents</code><code>npm start</code></span></a></li>
<li><a href="${zc}/tree/main/examples/production-case-2026-10-marriage"><b>\u771F\u5B9E\u6848\u4F8B</b><span>9 \u4E2A\u6765\u6E90\u300123 \u6761\u4E8B\u5B9E\u3001\u4E09\u4E2A\u5E73\u53F0\u7684\u6210\u7A3F\uFF0C\u90FD\u5728\u91CC\u5934\u3002</span></a></li>
</ul></article></div>`;function Kx(i){let t=(e,n)=>(e===0||e===.9||e===-2)&&n>-5.4&&n<6;i.lines=i.lines.filter(e=>e.pts.every(n=>t(e.zb,n[0])&&!(n[1]<.08&&Math.abs(n[2])>1.3)));for(let e of[i.flat,i.round]){let n={p:[],n:[],c:[],k:[],u:[]},s=e.p.length/3;for(let r=0;r<s;r+=3){let a=!0;for(let o=r;o<r+3;o++)a&&=t(e.k[o*4+1],e.p[o*3])&&!(e.p[o*3+1]<.04&&e.p[o*3+2]>1.3);a&&(n.p.push(...e.p.slice(r*3,r*3+9)),n.n.push(...e.n.slice(r*3,r*3+9)),n.c.push(...e.c.slice(r*3,r*3+9)),n.k.push(...e.k.slice(r*4,r*4+12)),n.u.push(...e.u.slice(r*2,r*2+6)))}Object.assign(e,n)}return i.line([[-4.4,.02,.3],[-1,0,.3],[2,.03,.3],[5,0,.3]],3.6),i}var Cd=42,Td=Math.tan(Cd*Math.PI/360),Ad=[-.35,-3.25],jo=class extends Mn{constructor(t){super(t),this.bg=1058346;let e=t.decal.box,n={uRise:{value:1}},s={uDraw:{value:1},uLineA:{value:1},uNight:{value:1},...n};this.flat={fill:t.fill(),hull:t.hull(),line:t.line({},{uDraw:{value:1},uRise:{value:0}})},this.put(Kx(Xs(e)),{to:this.scene,M:this.flat,o:4});let r={defines:{DYN:1}},a={uObj:{value:new Gt}};this.up={fill:t.fill(r,{...n,...a,uPaint:{value:9}}),hull:t.hull(r,{...n,...a}),line:t.line(r,{...s,...a})},this.pen={uDraw:{value:0},uLineA:{value:1},uNight:{value:1},...n},this.penM=t.line({},this.pen),this.key=""}lay(t,e){let n=this.el||=document.querySelector(".spread"),s=V=>{let K=n.querySelector(V),st=0,bt=0,X=K.offsetWidth,et=K.offsetHeight;for(;K&&K!==n;)st+=K.offsetLeft,bt+=K.offsetTop,K=K.offsetParent;return{x:st,y:bt,w:X,h:et}},r=s(".fig"),a=s(".sheet"),o=s(".next"),h=[t,e,r.x,r.y,r.w,r.h,a.w,a.h,o.w,o.h].join();if(h===this.key)return;this.key=h;let l=Math.min(r.h/13,r.w/9.6),c=r.x+r.w/2-.3*l,d=r.y+r.h/2+6*l,u=(V,K)=>[(V-c)/l,(K-d)/l];this.u=l,this.W=u,this.T=u(t/2,e/2),this.D=e/l/2/Td,this.g&&(this.scene.remove(this.g),this.g.traverse(V=>V.geometry?.dispose()));let p=this.g=new Yt;this.scene.add(p);let g=new he(181);g.jit=0;let x=()=>(g.R()-.5)*5,f=u(a.x+x(),a.y+x()),m=u(a.x+a.w+x(),a.y-4+x()),_=u(a.x+a.w+x(),a.y+a.h+x()),y=u(a.x+x(),a.y+a.h+x()),b=([V,K],st=-.6)=>[V,st,K];for(let[V,K]of[[14,C.wallR],[7,C.wall2]]){let st=V/l,bt=[b([f[0]+st*.6,f[1]+st],-1.2),b([y[0]+st*.5,y[1]+st],-1.2),b([_[0]+st,_[1]+st*.9],-1.2),b([m[0]+st,m[1]+st*.7],-1.2)];g.poly(bt,K,{win:1,lw:3})}g.poly([b(f),b(y),b(_),b(m)],C.paper,{win:1,lw:5});let w=t/e>.82,M=w?u(a.x+a.w,a.y+a.h-Math.min(70,a.h*.16)):u(a.x+a.w-34,a.y),v=1/l,S=[[-26,-7],[24,-13],[27,6],[-23,12]].map(([V,K])=>b([M[0]+V*v,M[1]+K*v],.4));g.poly([...S].reverse(),C.HOT,{win:1,lw:3});for(let V of[-12,-3,6])g.line([b([M[0]+V*v,M[1]-5*v],.5),b([M[0]+(V+4)*v,M[1]+5*v],.5)],2.6);this.pp=this.put(g,{to:p,M:this.up,o:1});let L=[],P=Math.min(o.w/11,o.h/10.5),E=o.x+o.w/2,I=o.y+o.h-.6*P,A=(V,K)=>b(u(E+V*P,I-K*P),.3),F=(V,K=8)=>L.push({pts:V,w:K,delay:0,zb:0,chalk:1,rank:0}),D=(V,K,st)=>{let bt=Math.max(1,Math.round(Math.hypot(K[0]-V[0],K[1]-V[1])/1.05));for(let X=0;X<bt;X++){let et=lt=>A(it(V[0],K[0],lt)+(g.R()-.5)*.12,it(V[1],K[1],lt)+(g.R()-.5)*.12);F([et(X/bt),et((X+.3)/bt),et((X+.62)/bt)],st)}},U=A(-5.2,0),O=b([M[0]+22*v,M[1]],.3),W=w?[it(O[0],U[0],.5),.3,it(O[2],U[2],.5)+14*v]:[O[0]+3*v,.3,it(O[2],A(5,0)[2],.5)];F(w?[O,W,U,A(-2,-.1),A(2,.1),A(5.2,0)]:[O,W,A(5,0),A(2,.1),A(-2,-.1),A(-5.2,0)],9),D([-3.4,.1],[-3.4,5.2],7.5),D([-4.1,5],[0,8.8],8.2),D([0,8.8],[4.1,5],8.2),D([3.4,5.2],[3.4,.1],7.5),D([-3.4,5.1],[3.4,5.1],5.1),D([.6,.1],[.6,2.7],6),D([.6,2.7],[2.3,2.7],6),D([2.3,2.7],[2.3,.1],6),D([-2.5,1.2],[-2.5,3.1],5.1),D([-2.5,3.1],[-.6,3.1],5.1),D([-.6,3.1],[-.6,1.2],5.1),D([-.6,1.2],[-2.5,1.2],5.1),D([1.4,7.6],[1.4,9.6],6),D([1.4,9.6],[2.4,9.6],6),D([2.4,9.6],[2.4,6.7],6);let H=new kt(vn(L,{order:!1}),this.penM);H.frustumCulled=!1,H.renderOrder=9,p.add(H)}update(t,e,n,s,r){this.lay(this.E.w,this.E.h),this.indoor([],0);let a=this.E.u;a.uRise.value=0,a.uPaint.value=0,a.uHatch.value=0,a.uHullShow.value=1;let o=s==="wide",h=r?1:rt(e,.03,.4),l=o?18:20.5,c=l/2/Td,d=Math.exp(it(Math.log(c),Math.log(this.D),h)),u=Math.abs(this.D-c)<.01?h:(d-c)/(this.D-c),p=o?[0,-.15*l]:[-.05*.46*l,-.165*l];{let g=1+7*Math.pow(1-h,2.4);this.pp.scale.set(g,1,g),this.pp.position.set(0,0,-6*(1-g))}this.pen.uDraw.value=r?1:Rt(e,.66,.94),$e(t,[it(Ad[0]+p[0],this.T[0],u),0,it(Ad[1]+p[1],this.T[1],u),d,90,0,Cd,it(-1.5,0,h)],0,n),t.near=d*.2,t.far=d+30,t.updateProjectionMatrix(),this.scene.updateMatrixWorld(!0)}};var Jx={tall:{px:-1.05,x0:-6.4,x1:6.4,y0:-3.75,y1:7.6,m:-.32,c:.35,fy:-1.22,fm:.1,W:1476,H:1310,fig:1.12,stove:[1.75,.8],rows:[["\u9694\u58C1\u7684",3.78,1.72,0],["\u4ED9\u4EBA\u638C",2.02,1.72,0],["\u5F00\u82B1\u4E86",.26,1.72,0]],claim:[["\u4E00\u591C",-1.88,.9,-1.6],["\u4E09\u5341\u6735",-2.92,.95,-1.15]],stamp:[-.95,-2.45,2.5],cactus:[2,-1.17,1],say:["\u67E5\u5230 1 \u6735",2,-2,.37],sy:[6,-1.05],cam:Ee([[0,-.2,1.6,0,14.5,1,-7,35,-5],[.1,-.1,1.5,0,14.5,1,-4,35,-3],[.34,0,-.62,0,20,2,5,35,0],[.6,0,-.7,0,20,2,3,35,0],[.685,-.45,-1.35,.6,17.6,5,32,35,-3],[.775,-.35,-1.35,.6,17.2,5,29,35,-2],[.86,0,-.9,0,19.2,3,12,35,0],[1,0,-.62,0,20,2,5,35,0]])},wide:{px:-5,x0:-13,x1:13,y0:-3.75,y1:7.8,m:-.8,c:.55,fy:-1.62,fm:.04,W:2048,H:910,fig:1.25,stove:[1.9,1.05],rows:[["\u9694\u58C1\u7684\u4ED9\u4EBA\u638C",2.95,2.8,0],["\u5F00\u82B1\u4E86",-.02,2.8,.4]],claim:[["\u4E00\u591C\u4E09\u5341\u6735",-2.68,1.5,-5.6]],stamp:[-4.2,-2.65,3.2],cactus:[6.9,-1.35,2.35],say:["\u67E5\u5230 1 \u6735",6.9,-3.12,.72],sy:[6.2,-1.4],cam:Ee([[0,0,2,0,13,1,-8,35,-5],[.1,0,1.9,0,13,1,-5,35,-3],[.34,0,-.4,0,20,2,6,35,0],[.6,0,-.5,0,20,2,3,35,0],[.685,-1.2,-1.5,.4,15,5,34,35,-3],[.775,-1.2,-1.5,.4,14.6,5,31,35,-2],[.86,-.2,-.7,0,18.8,3,12,35,0],[1,0,-.4,0,20,2,6,35,0]])}},Id=`
uniform vec4 uBox; uniform vec4 uCut;       // \u7EB8\u7684\u8303\u56F4\uFF1B\u6495\u53E3\u659C\u7387\u3001\u504F\u79FB\uFF0C\u6389\u843D\u7EBF\u9AD8\u5EA6\u3001\u659C\u7387
uniform float uTearY, uGap, uSewY, uSlit;
uniform sampler2D uNoise2;
float jag(float y){ return (textureLod(uNoise2,vec2(y*.043,.31),0.).r-.5)*1.5+(textureLod(uNoise2,vec2(y*.23,.77),0.).r-.5)*.34+(textureLod(uNoise2,vec2(y*1.1,.13),0.).r-.5)*.10; }
float tearX(float y){ return uCut.x*y+uCut.y+jag(y); }
float flapY(float x){ return uCut.z+uCut.w*x+(textureLod(uNoise2,vec2(x*.09,.55),0.).r-.5)*.7+(textureLod(uNoise2,vec2(x*.6,.2),0.).r-.5)*.16; }
float opened(float y){ return smoothstep(0.,1.,clamp((y-uTearY)/3.4,0.,1.)); }
float gapAt(float y){ float s=smoothstep(0.,1.,clamp((y-uSewY)/1.3,0.,1.)); return opened(y)*mix(uGap, uSlit, s); }
`,jx=`
${dn}
${Id}
uniform float uSide, uPeel, uTick, uTime; uniform float uShrink, uFoldW; uniform vec4 uFall; uniform vec3 uPivot;  // \u9762\uFF1A-1 \u5DE6 1 \u53F3\uFF1B\u6389\u843D\uFF1A\u65CB\u8F6C\u3001x\u3001y\u3001z
varying vec2 vQ; varying float vD, vCurl, vO, vBack; varying vec3 vN;
void main(){
  float y=position.y, tx=tearX(y), far=uSide<0.?uBox.x:uBox.y;
  float x=mix(tx, far, position.x), dT=abs(x-tx);
  vQ=vec2(x,y); vD=dT; float o=opened(y), g=gapAt(y);
  vec3 p=vec3(x+uSide*g*.5*(1.-.9*smoothstep(0.,uFoldW,dT)), y, 0.), n=vec3(0.,0.,1.); vCurl=0.; vBack=0.;
  float lift=o*exp(-dT*1.15)*(g/max(uGap,.01))*min(1.,uGap*.75);
  p.z+=lift*.95; p.x+=uSide*lift*.25; n=normalize(vec3(-uSide*-lift*1.1,0.,1.)); vCurl=lift;
  p.z+=.10*sin(x*.7+y*.5+uTime*.8)*(.4+o*.6)*smoothstep(0.,1.5,dT);
  if(uPeel>.0001){                                   // \u53F3\u534A\u5F20\u9EC4\u7684\u6574\u7247\u5377\u8D70
    float W=uBox.y-uBox.x, k=clamp(uPeel*1.5-(uBox.w-y)/(uBox.w-uBox.z)*.5,0.,1.); float c=k*k*W*1.15, R=mix(.5,1.5,k), a=c-dT;
    p=vec3(x,y,.06); n=vec3(0.,0.,1.);
    if(a>0.){ float th=min(a/R,3.14159); p.x=tx+c-R*sin(th)+max(a-3.14159*R,0.); p.z=R*(1.-cos(th))+.06; n=vec3(sin(th),0.,cos(th)); vCurl=th; vBack=step(1.5708,th); }
  }
  if(uFall.w>-90.){ vec3 q=p-uPivot; float c=cos(uFall.x), s=sin(uFall.x); float b=uFall.w*.5; q.z+=b*q.x*q.x*.10; q=vec3(c*q.x-s*q.y, s*q.x+c*q.y, q.z); float c2=cos(b),s2=sin(b); q=vec3(q.x,c2*q.y-s2*q.z,s2*q.y+c2*q.z); q.z+=sin(q.x*2.3+q.y)*.35*b; q*=1.-uShrink*smoothstep(.05,.80,uFall.w); p=uPivot+q+vec3(uFall.y,uFall.z,smoothstep(0.,.4,uFall.w)*1.7); vCurl=b*.4; }
  vN=n; vO=o;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Qx=`
${dn}
${Ln}
${Id}
uniform sampler2D uText; uniform vec3 uHot, uInk, uPaper; uniform float uSide, uPeel, uKind, uFlap, uStamp, uBurn; uniform float uTime, uPrint;
varying vec2 vQ; varying float vD, vCurl, vO, vBack; varying vec3 vN;
void main(){
  // uKind: 0 \u5DE6\u534A\u9EC4\u7EB8  1 \u53F3\u534A\u539F\u4EF6  2 \u5377\u8D70\u7684\u90A3\u534A\u9EC4\u7EB8  3 \u6389\u4E0B\u53BB\u7684\u4E00\u6761
  float fl=vQ.y-flapY(vQ.x); float bottom=vQ.y-uBox.z-(texture2D(uNoise,vec2(vQ.x*.08,.4)).r-.5)*.5-.2; if(bottom<0.) discard;
  float fe=1e3;
  if(uKind<.5){ if(fl<0.) discard; fe=mix(1e3,fl,uFlap); } if(uKind>2.5){ if(fl>0.) discard; fe=mix(1e3,-fl,uFlap); }
  float n1=texture2D(uNoise,vQ*.33).r-.5, n2=texture2D(uNoise,vQ*1.1+uFrame*.07).g-.5;
  float open=smoothstep(0.,.05,vO);
  float ed=mix(1e3,vD,open); float e=min(ed,fe);
  bool doc=uKind>.5&&uKind<1.5;
  vec3 c=doc?uPaper:uHot;
  vec2 uv=(vQ-uBox.xz)/(uBox.yw-uBox.xz);
  vec4 tx=texture2D(uText,uv);
  float fw=fwidth(vQ.y);
  if(vBack<.5) c=mix(c,uInk,smoothstep(.35,.6,tx.r)*(doc?.93:1.)*smoothstep(0.,.1,uPrint*1.35-(uBox.w-vQ.y)/(uBox.w-uBox.z)+n1*.2)); else c*=vec3(.90,.93,.72);
  if(uKind>2.5&&uStamp>.5){ float wear=step(-.36,n2+n1*.35); c=mix(c,uInk,smoothstep(.35,.6,tx.g)*wear); c=mix(c,uHot,smoothstep(.35,.6,tx.b)); }
  // \u8D77\u7FD8\u5904\u7684\u6392\u7EBF
  float s=(vQ.x*.75+vQ.y*.66)*7.5; float ln=1.-smoothstep(.16,.24,abs(fract(s+n1*.7)-.5));
  float sh=0.;
  if(uPeel>0.) sh=smoothstep(.5,.62,abs(sin(vCurl))*step(.01,vCurl)*.9+n1*.2)*step(vCurl,2.9);
  else sh=smoothstep(.30,.36,vCurl*1.0+n1*.22);
  if(doc) sh=max(sh, open*smoothstep(1.5,1.2,vD+n1*1.2)*smoothstep(.5,1.1,gapAt(vQ.y)));
  c=mix(c,uInk,sh*ln*.8);
  // \u6495\u53E3\uFF1A\u767D\u82AF\u548C\u4E00\u9053\u58A8\u8FB9
  float rim=.13+.10*(texture2D(uNoise,vQ*.9).r)+n2*.05;
  if(doc) rim*=.5;
  c=mix(c,uPaper*1.02,smoothstep(rim+fw,rim-fw,e));
  float lw=uPx*2.3*fw; c=mix(c,uInk,smoothstep(lw+fw*.6,lw-fw*.6,abs(e-lw*.4)));
  c=mix(c,uInk,smoothstep(lw+fw*.6,lw-fw*.6,bottom));
  if(!doc) c=mix(c,uInk,.55*smoothstep(uPx*1.1*fw,uPx*.5*fw,abs(e-rim))*step(-.1,n2));
  if(uBurn>0.){ float b=uBurn*1.4-.2-(vQ.y-uBox.z)*.12+n1*.8; if(b>.5) discard; c=mix(c,uInk,smoothstep(.2,.45,b)); }
  vec2 g=gl_FragCoord.xy/uPx; if(doc) c*=1.-(texture2D(uNoise,g/300.).b-.5)*.11;
  gl_FragColor=vec4(c,1.);
}`;function Pd(i,t){let e=document.createElement("canvas");e.width=i.W,e.height=i.H;let n=e.getContext("2d"),s=Le(t?3:4),r=i.W/(i.x1-i.x0),a=i.H/(i.y1-i.y0),o=p=>(p-i.x0)*r,h=p=>(i.y1-p)*a;n.fillStyle="#000",n.fillRect(0,0,i.W,i.H),n.textAlign="center",n.textBaseline="middle",n.lineCap="round";let l=(p,g,x,f,m,_=0)=>{n.save(),n.translate(o(g),h(x)),n.scale(r/a,1),n.rotate(_),n.font=`${f*a}px ${m}`,n.fillText(p,0,f*a*.04),n.restore()},c=(p,g,x,f,m)=>{n.lineWidth=m*a,n.beginPath();for(let _=0;_<=8;_++){let y=_/8;n[_?"lineTo":"moveTo"](o(p+(x-p)*y+(s()-.5)*.05),h(g+(f-g)*y+(s()-.5)*.05))}n.stroke()};n.fillStyle=n.strokeStyle="#f00";let d=(p,g)=>p.forEach(([x,f,m,_])=>[...x].forEach((y,b)=>l(y,_+(b-(x.length-1)/2)*m,f+(t?(s()-.5)*.12:0),m*(t?1.03:1.06),g,t?(s()-.5)*.08:0)));if(d(i.rows,t?"Shou":"Bao"),t){d(i.claim,"Shou"),i.claim.forEach(([_,y,b,w])=>c(w-_.length*b*.52,y-b*.6,w+_.length*b*.5,y-b*.56,.07));let[p,g,x]=i.stamp;n.save(),n.globalCompositeOperation="lighter",n.fillStyle=n.strokeStyle="#0f0",n.translate(o(p),h(g)),n.scale(r/a,1),n.rotate(-.16);let f=x*a,m=f*.46;n.fillRect(-f/2,-m/2,f,m),n.fillStyle=n.strokeStyle="#00f",n.lineWidth=f*.016,n.strokeRect(-f/2+f*.045,-m/2+f*.045,f*.91,m-f*.09),n.font=`${f*.29}px Bao`,n.fillText("\u5BF9\u4E0D\u4E0A",0,f*.012),n.restore()}else{i.rows.forEach(([,S,L])=>{for(let P=i.x0;P<i.x1;P+=3.2)c(P,S-L*.53,P+3.2,S-L*.53,.035)});let[p,g,x]=i.cactus,f=(S,L)=>{n.lineWidth=L*a,n.beginPath(),S.forEach(([P,E],I)=>n[I?"lineTo":"moveTo"](o(p+P*x),h(g+E*x))),n.stroke()},m=.045*Math.sqrt(x),_=(S,L,P,E,I,A)=>{let F=[];for(let D=0;D<=14;D++){let U=I+(A-I)*D/14;F.push([S+Math.cos(U)*P,L+Math.sin(U)*E])}return F};f([[-.17,-.25],..._(0,.42,.17,.14,Math.PI,0),[.17,-.25]],m*1.3),f([[-.17,0],[-.34,.02],..._(-.38,.22,.07,.08,0,Math.PI).reverse().reverse(),[-.47,0],[-.38,-.12],[-.17,-.13]],m*1.2),f([[.17,.12],[.3,.14],[.3,.28],..._(.36,.3,.06,.07,Math.PI,0),[.43,.08],[.34,0],[.17,0]],m*1.2),f([[-.28,-.26],[.28,-.26],[.2,-.55],[-.2,-.55],[-.28,-.26]],m*1.4);for(let S=0;S<9;S++){let L=-.1+S%3*.1,P=-.12+(S/3|0)*.19;f([[L,P],[L+.02,P+.07]],m*.8)}for(let S=0;S<6;S++)f([[-.2+S*.07,-.5],[-.16+S*.07,-.32]],m*.6);for(let S=0;S<6;S++){let L=S/6*6.283;f(_(Math.cos(L)*.07,.63+Math.sin(L)*.07,.05,.05,0,6.283),m)}let[y,b,w,M]=i.say;n.font=`${M*a}px Bao`,n.save(),n.translate(o(b),h(w)),n.scale(r/a,1);let v=n.measureText(y).width/a;n.fillText(y,0,0),n.restore(),c(b-v/2,w-M*.62,b+v/2,w-M*.62,.05)}let u=new xn(e);return u.colorSpace=Ue,u.generateMipmaps=!0,u.minFilter=ke,u.anisotropy=4,u}var Oe={hit:.705,fall:.815,burn:.915},Qo=class{constructor(t){this.E=t,this.scene=new Ti,this.cache={};let e=t.decal.box,n=this.scene;this.N=23;let s=t.u.uNoise.value.image;this.nz=(c,d)=>{let u=s.width;c=(c%1+1)%1*u-.5,d=(d%1+1)%1*u-.5;let p=Math.floor(c),g=Math.floor(d),x=c-p,f=d-g,m=(_,y)=>s.data[((y+u)%u*u+(_+u)%u)*4]/255;return(m(p,g)*(1-x)+m(p+1,g)*x)*(1-f)+(m(p,g+1)*(1-x)+m(p+1,g+1)*x)*f};let r=0;this.fig=us(t.figMats(0,0),e,{coat:C.mid,trousers:C.dark,glasses:!0,apron:C.trim}),this.sew=new Yt,this.sew.add(this.fig.root),n.add(this.sew),this.boss=us(t.figMats(0,0),e,{coat:C.dark,trousers:C.woodD,scarf:C.trim}),this.sew.traverse(c=>{c.isMesh&&(c.renderOrder=c.material===this.fig.lineMat?12:10)});let a=new he(6);a.jit=.02,a.box(0,-.06,.02,.95,.09,.42,C.wood,{lw:2.2}),this.addKit(a,this.sew,this.fig,10);let o=new he(7);o.lathe(0,0,0,[[.004,-1.05],[.055,-.2],[.06,.55],[.075,.8],[.05,.95],[.005,1]],8,C.trim,{}),o.line([[0,.72,.075],[0,.86,.07]],3),this.needle=new Yt,this.addKit(o,this.needle,this.fig,11),n.add(this.needle);let h=new he(12);h.jit=.03,h.box(0,0,0,2.5,.5,1.3,C.kraft,{lw:3.4}),h.box(0,-.12,0,2.6,.13,1.4,C.ink,{lw:2}),h.lathe(0,.5,0,[[.52,0],[.3,.25],[.24,.9],[.42,1.3],[.46,1.6],[.3,1.86],[.02,1.9]],14,C.wall2,{rings:[[0,2.4],[3,1.8]]}),this.stamp=new Yt,this.addKit(h,this.stamp,this.boss,14),n.add(this.stamp),this.boss.root.position.set(0,1.45,.12),this.boss.root.scale.setScalar(1.15),this.stamp.add(this.boss.root),this.stamp.traverse(c=>{c.isMesh&&(c.renderOrder=14)});let l=[];for(let c=0;c<this.N;c++)l.push({pts:[[0,0,0],[0,0,0]],w:4.4,delay:0,zb:0,chalk:0,rank:0});for(let c=0;c<14;c++)l.push({pts:[[0,0,0],[0,0,0]],w:2.6,delay:0,zb:0,chalk:0,rank:0});this.tg=vn(l,{order:!1}),this.thread=new kt(this.tg,t.line({defines:{CORD:1}},{uDraw:{value:1},uMis:{value:0},uBias:{value:.05}})),this.thread.frustumCulled=!1,this.thread.renderOrder=9,n.add(this.thread)}addKit(t,e,n,s){let r=new kt(t.merged(),n.mats[0]);if(e.add(r),r.frustumCulled=!1,r.renderOrder=s,t.round.p.length){let a=new kt(t.geometry("round"),n.mats[1]);a.frustumCulled=!1,a.renderOrder=s,e.add(a)}if(t.lines.length){let a=new kt(vn(t.lines,{order:!1}),n.lineMat);a.frustumCulled=!1,a.renderOrder=s+1,e.add(a)}}build(t){if(this.cache[t])return this.cache[t];let e=Jx[t],n=this.E,s=new Yt,r={L:e,g:s},a=new Ie,o=[],h=[],l=18,c=80;for(let D=0;D<=c;D++)for(let U=0;U<=l;U++){let O=U/l;o.push(O*O*.6+O*.4,it(e.y0,e.y1,D/c),0)}for(let D=0;D<c;D++)for(let U=0;U<l;U++){let O=D*(l+1)+U;h.push(O,O+1,O+l+2,O,O+l+2,O+l+1)}a.setAttribute("position",new We(o,3)),a.setIndex(h);let d=Pd(e,!0),u=Pd(e,!1);r.u={uBox:{value:new Wt(e.x0,e.x1,e.y0,e.y1)},uCut:{value:new Wt(e.m,e.c,e.fy,e.fm)},uTearY:{value:20},uGap:{value:1.5},uSewY:{value:20},uSlit:{value:-.12},uNoise2:{value:n.u.uNoise.value},uHot:{value:new q(...C.HOT)},uFlap:{value:0},uPrint:{value:1},uFoldW:{value:t==="wide"?5.5:3.2},uShrink:{value:t==="wide"?.92:.86},uStamp:{value:0},uBurn:{value:0},uPivot:{value:new q(e.px,(e.fy+e.y0)/2,0)}};let p=(D,U,O,W={})=>{let H={...r.u,uSide:{value:D},uKind:{value:U},uText:{value:O},uPeel:{value:0},uFall:{value:new Wt(0,0,0,-99)},uBurn:{value:0},...W},V=new kt(a,n.mat(jx,Qx,{side:me},H));return V.frustumCulled=!1,V.renderOrder=3,s.add(V),V.u=H,V};r.doc=p(1,1,u),r.left=p(-1,0,d),r.flap=p(-1,3,d),r.peel=p(1,2,d);let g=new he(31),x=-4.15,f=t==="wide"?13:8,m=n.decal.box;g.jit=.05,g.quad([-f,x,3.2],[f,x,3.2],[f,x,-5],[-f,x,-5],C.snow),g.quad([-f,x-.32,3.2],[f,x-.32,3.2],[f,x,3.2],[-f,x,3.2],C.stone,{dark:.3}),g.line([[-f,x,3.2],[-f/3,x+.03,3.2],[f/3,x-.02,3.2],[f,x,3.2]],3),g.line([[-f,x-.32,3.2],[f/4,x-.29,3.2],[f,x-.33,3.2]],2.4);for(let D=0;D<9;D++){let U=-f+(D+.5)*f*2/9;g.line([[U,x+.01,3.2],[U*.98,x+.01,-4.6]],1.3)}g.quad([-f*1.5,x,-5],[f*1.5,x,-5],[f*1.5,11,-5],[-f*1.5,11,-5],C.far2);for(let D=0;D<12;D++){let U=-f*1.2+D*f*.2;g.line([[U,x,-4.95],[U+.1,11,-4.95]],1.6)}for(let D=0;D<5;D++)for(let U=0;U<(t==="wide"?9:6);U++){let O=t==="wide"?9:6,W=(U-(O-1)/2)*1.75,H=x+.2+D*1.5;g.box(W,H,-4.3,1.6,1.36,.7,C.far,{lw:1.8}),g.box(W,H+.55,-3.9,.5,.2,.12,C.mid,{lw:1.4})}let[_,y]=e.stove,b=2.2,w=b+.62*y,M=[1,0,0],v=[0,1,0];g.jit=.025;for(let[D,U]of[[-1,1],[1,1],[-1,-1],[1,-1]])g.tube([[_+D*.58*y,x+.42*y,b+U*.42*y],[_+D*.74*y,x,b+U*.55*y]],[.09*y,.06*y],C.dark);g.box(_,x+.34*y,b,1.62*y,1.36*y,1.24*y,C.door,{lw:3.6,top:.94}),g.box(_,x+1.7*y,b,1.86*y,.15*y,1.46*y,C.roof,{lw:3.2}),g.box(_,x+.26*y,b,1.78*y,.12*y,1.38*y,C.dark,{lw:2.6}),g.panel([_+.06*y,x+1*y,w],M,v,.98*y,.92*y,C.dark,{lw:3}),g.panel([_+.06*y,x+1*y,w],M,v,.8*y,.74*y,C.mid,{win:1,off:.04,lw:2.4});{let D=_-.45*y,U=-.52*y,O=.6*y,W=x+.54*y,H=x+1.46*y,V=[[D,W,w+.03],[D+U,W,w+O],[D+U,H,w+O],[D,H,w+.03]];g.poly(V,C.roof,{lw:3}),g.poly([...V].reverse(),C.roof,{});for(let K=1;K<4;K++){let st=K/4;g.line([[D+U*st,W+.2*y,w+O*st+.02],[D+U*st,H-.2*y,w+O*st+.02]],2.6)}}for(let D of[-.62,.74])for(let U of[.52,1.5])g.ball(_+D*y,x+U*y,w-.02,.045*y,C.stone,{seg:6,n:4});{let D=_-.4*y,U=x+1.85*y,O=b-.25*y;g.lathe(D,U,O,[[.3*y,0],[.3*y,.1*y],[.2*y,.12*y],[.2*y,.86*y]],12,C.roof,{rings:[[1,2.4]]}),g.lathe(D,U+.5*y,O,[[.235*y,0],[.235*y,.1*y]],12,C.stone,{rings:[[0,2],[1,2]]}),g.lathe(D,U+.98*y,O,[[.38*y,0],[.02,.22*y]],12,C.dark,{rings:[[0,2.6]]}),g.tube([[D,U+.8*y,O],[D,U+1*y,O]],.05*y,C.dark),r.chim=[D,U+1.25*y,O]}r.mouth=[_+.06*y,x+.95*y,w+.1],r.fl=x;let S=(D,U,O)=>{let W=new kt(D,U);return W.frustumCulled=!1,W.renderOrder=O,s.add(W),W},L={uRise:{value:1},uDraw:{value:1}};S(g.merged(),n.fill(),1),S(g.geometry("round"),n.hull(),2),S(vn(g.lines,{order:!1}),n.line({},{uDraw:{value:1}}),6),r.fire=[0,1,2].map(D=>{let U=new he(50+D),O=5,W=new Yt;U.jit=0;for(let H=0;H<O;H++){let V=(H-2)*.155*y,K=(.4+U.R()*.38-Math.abs(H-2)*.07)*y,st=.105*y,bt=(U.R()-.5)*.16*y;if(H)continue;let X=[];for(let et=0;et<=8;et++)X.push([(et/4-1)*.33*y+(et%2?(U.R()-.5)*.08*y:0),(et%2?.4+U.R()*.24-Math.abs(et-4)*.05:.15+.05*U.R())*y,.04]);for(let et=0;et<8;et++)U.quad([X[et][0],0,.04],[X[et+1][0],0,.04],X[et+1],X[et],C.paper,{win:1});U.line([[-.33*y,0,.05],...X,[.33*y,0,.05]],3),U.line([[-.1*y,.06*y,.06],[-.03*y,.2*y,.06],[.04*y,.07*y,.06]],1.8)}return this.addKit(U,W,this.fig,12),W.position.set(_+.06*y,x+.66*y,w+.09),s.add(W),W});let P=new he(4);P.ball(0,0,0,.5,C.snow,{seg:10,n:7}),r.puff=[0,1,2,3].map(()=>{let D=new Yt;return this.addKit(P,D,this.fig,6),s.add(D),D});let E=new he(61);E.jit=.04;let I=t==="wide",A=I?2:1.12,F=I?1.28:.8;for(let D=0;D<9;D++){let U=I?D%5:D%3,O=I?D/5|0:D/3|0,W=I?-9.6+U*2.35+O*1.1:-2.75+U*1.42,H=I?-2.2-O*1.5:-1.6-O*.94,V=(E.R()-.5)*.22,K=[Math.cos(V),Math.sin(V),0],st=[-Math.sin(V),Math.cos(V),0],bt=-3+D*.02;E.panel([W,H,bt],K,st,A,F,C.paper,{lw:2.6,win:1});let X=(et,lt)=>[W+K[0]*et*A+st[0]*lt*F,H+K[1]*et*A+st[1]*lt*F,bt+.05];E.line([X(-.36,.24),X(.1,.25)],5);for(let et=0;et<3;et++)E.line([X(-.36,.02-et*.17),X(.36-(et===2?.3:0),.03-et*.17)],1.7);E.line([X(.14,-.24),X(.24,-.38),X(.46,-.04)],4.4),E.line([X(0,.6),X(.02,.42)],5)}return r.srcG=new Yt,this.addKit(E,r.srcG,this.fig,1),s.add(r.srcG),this.cache[t]=r}jag(t){return(this.nz(t*.043,.31)-.5)*1.5+(this.nz(t*.23,.77)-.5)*.34+(this.nz(t*1.1,.13)-.5)*.1}update(t,e,n,s){let r=this.build(s),a=r.L,o=r.u,h=this.E,l=h.u,c=Math.floor(n*8),d=c/8;this.on!==r&&(this.on&&this.scene.remove(this.on.g),this.scene.add(r.g),this.on=r),l.uRise.value=1,l.uPaint.value=1,l.uNight.value=1,l.uHatch.value=1,l.uShadowOn.value=0,l.uDraw.value=1,l.uDrawn.value=1,l.uHullShow.value=1,l.uHullBack.value=.03,l.uFlood.value=1;let u=rt(e,Oe.burn-.012,Oe.burn+.008)*(1-rt(e,.945,.99)),p=1+c%3*.03;l.uLamp.value[0].set(r.mouth[0],r.mouth[1]+.8,3.4,(4.6+3*u)*p),l.uLamp.value[1].set(-1.5,7,6,11),l.uLamp.value[2].w=l.uLamp.value[3].w=0;let g=Rt(e,.13,.31);o.uTearY.value=it(a.y1+.2,a.y0-4.2,g*g*.35+g*.65),o.uGap.value=s==="wide"?2.1:it(1.35,.55,rt(e,.52,.64));let x=Rt(e,.19,.4);r.peel.u.uPeel.value=x,r.peel.visible=x<1,r.srcG.visible=e>.66,o.uPrint.value=Rt(e,.004,.05);let f=Oe.hit,m=this.N,_=Rt(e,.36,.62)*m,y=Math.floor(_),b=_-y,w=k=>it(a.sy[0],a.sy[1],k/(m-1)),M=_<=0?30:it(w(0)+1.2,a.sy[1]-.3,ee(_/m));o.uSewY.value=M-.3;let v=k=>{let tt=ee((k-o.uTearY.value)/3.4);return tt*tt*(3-2*tt)},S=k=>{let tt=ee((k-o.uSewY.value)/1.3),J=tt*tt*(3-2*tt);return v(k)*it(o.uGap.value,o.uSlit.value,J)},L=k=>a.m*k+a.c+this.jag(k),P=this.tg.attributes.iA.array,E=this.tg.attributes.iB.array,I=this.tg.attributes.iP.array,A=(k,tt,J)=>{P.set(tt,k*3),E.set(J,k*3);let ct=Math.max(.001,Math.hypot(tt[0]-J[0],tt[1]-J[1],tt[2]-J[2]));I[k*4]=0,I[k*4+1]=ct,I[k*4+2]=ct},F=[0,0,-400],D=s==="wide"?.52:.33;for(let k=0;k<m;k++){let tt=w(k);if(k>=y){A(k,F,F);continue}let J=L(tt),ct=S(tt)/2,dt=.22+.75*(ct/o.uGap.value),Q=k%2?.13:-.1;A(k,[J-ct-D,tt+Q,dt],[J+ct+D,tt-Q,dt])}let U=ee(M-.2,a.sy[1]-.5,7.4),O=rt(e,.3,.38),W=s==="wide"?rt(e,.9,.97):0,H=rt(e,.63,.72)*(1-W),V=W>0?it(11,s==="wide"?-1.75:-1.95,_n(W,.6)):it(U+6*(1-O),11,H),K=W>0?s==="wide"?3.7:1:L(ee(V,-3,7))+(s==="wide"?.1:0)+Math.sin(d*1.7)*.06,st=y%2?1:-1,bt=st*it(-1,1,ee(b*1.6));this.sew.position.set(K,V-.55*a.fig,1.55),this.sew.scale.setScalar(a.fig),this.sew.rotation.z=Math.sin(d*2.1)*.05,this.sew.visible=this.needle.visible=O>0&&H<1;let X=bt*.42;this.fig.root.position.set(0,-.44,0),this.fig.pose({L:[X-.3,.86,.48],R:[X+.26,.98,.46],elbow:.12,fl:[-.2,.1,.42],fr:[.2,.1+.05*Math.sin(d*6),.42],flr:-.3,frr:-.3,turn:bt*.35,nod:.12,tilt:-bt*.06,hop:0}),this.needle.position.set(K+X*a.fig,V+(-.55+.5)*a.fig,2.12),this.needle.rotation.set(.1,0,-1.35*1+bt*.22+Math.PI*(st<0?1:0)*0),this.needle.scale.setScalar(a.fig*.82);let et=m;A(et,[K-.42*a.fig,V-.55*a.fig,1.55],[K-.1,V+9,1.4]),A(et+1,[K+.42*a.fig,V-.55*a.fig,1.55],[K+.1,V+9,1.4]);let lt=Math.max(0,y-1),St=w(lt),ft=[L(St)+(lt%2?-1:1)*0+S(St)/2+D,St-(lt%2?.13:-.1),.3],Lt=[K+(X-.75)*a.fig,V-.1,2.1],_e=ft;for(let k=1;k<=10;k++){let tt=k/10,J=[it(ft[0],Lt[0],tt),it(ft[1],Lt[1],tt)-Math.sin(tt*Math.PI)*.55,it(ft[2],Lt[2],tt)];y>0&&this.sew.visible&&H<.02&&!W?A(et+1+k,_e,J):A(et+1+k,F,F),_e=J}this.sew.visible||(A(et,F,F),A(et+1,F,F)),A(et+12,F,F),A(et+13,F,F);for(let k of["iA","iB","iP"])this.tg.attributes[k].needsUpdate=!0;let[Pt,ne]=a.stamp,ie=a.stamp[2]/2.6,Ht=Rt(e,.632,f),be=_n(Rt(e,f+.008,f+.028),1.2),oe=Rt(e,f+.062,f+.1),Ae=e>=f;o.uStamp.value=Ae?1:0;let de=Math.pow(Ht,3.2),pn=s==="wide";this.stamp.visible=Ht>0&&oe<1;let De=pn?4.6:2.6,sn=Ae?Pt-be*(pn?1.5:.72)*ie-oe*De*1.4:Pt-(1-Ht)*De,mn=Ae?ne+be*.35*ie+Math.sin(oe*2.4)*1.2-oe*oe*4.5:ne-(1-Ht)*2.4+Math.sin(Ht*Math.PI)*3.4,gn=Ae?.3+be*1.7*ie+oe*2:.3+(1-de)*4.2*ie,G=Ae?be*.3:(1-de)*.8,Pe=Ae&&be<.4?1-be*2.5:0;this.stamp.position.set(sn,mn,gn),this.stamp.rotation.set(Math.PI/2-G,0,.16*(1-(Ae?oe:1-de)),"ZXY"),this.stamp.scale.set(ie,ie*(1-.16*Pe),ie);let fe=Ae?.25*Math.sin(d*11)*(1-Pe):0,ce=this.boss;ce.root.position.set(0,1.55,-.3+.1*Pe),ce.root.rotation.set(-1.18+.38*Pe-G*.4,0,0),ce.root.scale.setScalar(1.5),ce.pose({L:[-.24,.92,.62],R:[.24,.92,.62],elbow:.34,ez:.1,fl:[-.24,-.05+fe,-.55-.2*Pe],fr:[.24,.1-fe,-.4-.3*Pe],flr:1,frr:.8,hop:0,nod:-.55+.3*Pe,turn:.75,sq:.22*Pe});let ht=Rt(e,Oe.fall,Oe.burn),Re=ht*ht;o.uFlap.value=rt(e,Oe.fall-.04,Oe.fall-.005);let Dt=o.uPivot.value;r.flap.u.uFall.value.set(-Re*2.3-.1*rt(e,Oe.fall-.04,Oe.fall),(r.mouth[0]-Dt.x)*(1-(1-ht)*(1-ht)),Math.sin(ht*Math.PI)*1.1+(r.mouth[1]-Dt.y)*Re,e>Oe.fall-.04?Math.max(1e-4,ht):-99),r.flap.u.uBurn.value=Rt(e,Oe.burn-.02,Oe.burn+.012),r.flap.visible=e<Oe.burn+.012,r.flap.renderOrder=ht>0?11:3;let Nt=rt(e,Oe.burn-.012,Oe.burn+.008)*(1-rt(e,.945,.99));r.fire.forEach((k,tt)=>{k.visible=tt===c%3,k.scale.set(1+Nt*.7,.95+Nt*1.9,1)});let N=a.cam(e);if(s==="tall"){let k=Math.max(0,t.aspect-.46)*rt(e,.2,.34);N[1]+=k*.6,N[3]*=1+k*1.25}r.puff.forEach((k,tt)=>{let J=(d*.16+tt/4)%1;k.position.set(r.chim[0]+J*J*.9*a.stove[1],r.chim[1]+J*1.5*a.stove[1],r.chim[2]),k.scale.setScalar(a.stove[1]*(.18+J*.5+Nt*.35)*(1-rt(J,.7,1))+.001)}),$e(t,N,.6,n),t.near=1,t.far=80;let T=Ae?Math.max(0,1-(e-f)/.03):0;T>0&&(t.position.x+=Math.sin(e*4e3)*.16*T,t.position.y+=Math.cos(e*5300)*.14*T,t.updateMatrixWorld()),t.updateProjectionMatrix(),this.scene.updateMatrixWorld(!0)}};var kc={fold:.33,gulp:.17,stitch:.11,tear:.6,rush:2.1,press:.36,lever:.2},Ld=23,t1=i=>.36+.26*(i+1)/Ld,Dd=[[0,Jn,"fold",null,.8],[0,.595,"ink",null,1],[0,.822,"lamp-on",null,.9],[1,.105,"gulp",0,.8],[1,.2,"slip",null,.6],[1,.28,"slip",null,.8],[1,.36,"slip",null,.7],[1,yn-.035,"slip",0,1.6],[1,yn+.01,"slip",2,1.3],[1,.63,"slip",null,.6],[1,.7,"slip",null,.7],[1,.985,"rush",null,1],[2,.035,"slip",null,1],[2,.13,"slip",null,.6],[2,ue.slam,"sieve",0,1.3],...[.224,.23,.236,.243,.25].map(i=>[2,i,"slip",null,1.1]),...[.275,.287,.3,.315].map(i=>[2,i,"fall",null,.9]),[2,ue.hero+.012,"pass",0,1],...[[.417,.46],[.602,.65]].flatMap(([i,t],e)=>[[2,i,"sieve",e+1,1],[2,t+.012,"pass",e+1,.9],...[.02,.04,.06].slice(0,3-e).map(n=>[2,t+n,"fall",null,.65])]),[2,ue.lamp,"lamp-on",null,1],[2,.9,"slip",null,1],[3,.29,"tear",null,1],...Array.from({length:Ld},(i,t)=>[3,t1(t),"stitch",t,.8]),[3,Oe.hit,"stamp",null,.5],[3,Oe.burn-.012,"burn",null,1],...mi.map(([i,t],e)=>[4,i,t?"shouter":"scholar",null,.35+.0125*e]),[4,.155,"crumple",null,.35],[4,.27,"crumple",null,.35],[4,.385,"crumple",null,.35],...Xo.map(([i])=>[4,i+.012,"toss",null,.28]),[4,Te.hmm,"hmm",null,1],[4,.668,"slip",null,.6],[4,.76,"merge",null,1],[8,.67,"draw",0,.7],[8,.8,"draw",1,.6],[7,Xe.hit,"coin",null,1],...Ke.b.map(i=>[6,i,"bundle",null,1]),[5,jt.same+.004,"slip",null,.7],[5,jt.spit,"spit",null,1.1],[5,jt.done,"slip",null,.6],[5,.93,"slip",null,.8]].map((i,t)=>({id:t,s:i[0],p:i[1],k:i[2],i:i[3],g:i[4],last:-9,armed:!0})),e1=[[.02,0],[.14,1],[.23,0],[.35,1],[.43,2],[.5,1],[.58,2],[.64,2],[.71,1],[.78,2],[.84,2],[.9,2]].map(([i,t])=>({d:i,i:t,last:-9})),Hc=[...new Set(["press","engine","horn","lever","press-loop","draw","night","fire",...Dd.map(i=>i.k)])],Or=class{constructor(t){this.sink=t,this.prev=null,this.kind={},this.idle=2}hit(t,e,n,s){s-(this.kind[t]??-9)<.06||(this.kind[t]=s,this.sink.shot(t,e,n*Math.pow(10,(Math.random()*3-1.5)/20),1+(Math.random()*.06-.03),s))}now(t,e,n){this.hit(t,null,e,n)}pull(t,e){this.pulled=e,setTimeout(()=>this.hit("lever",null,.6,e),0),this.away=e}first(t,e){this.sink.duck(t.black,e);let n=t.slam;n<-kc.press-.05&&(this.arm=!0),this.arm&&n>=-kc.press&&n<.1&&(this.arm=!1,this.sink.shot("press",0,1,1,e,!0))}update(t,e){let n=this.prev;this.prev={p:[...t.p],d:t.d,t:e};let s=t.on<=1?(.22+.78*rt(t.p[0],.5,.8))*(1-.75*rt(t.p[1],.86,1)):t.on===6?.5:t.on>=7?0:.16,r=t.p[5],a=t.p[4],o=t.on===4&&(a>Te.hush&&a<Te.hmm+.01||a>.93);this.sink.loop("night",o||t.on===5&&r<jt.slam?0:s,e,t.on>1&&t.on<6||t.p[1]>.9),this.sink.loop("fire",t.on===3?.3*rt(t.p[3],.08,.3)+.25*rt(t.p[3],.6,.78)+.45*rt(t.p[3],Oe.burn-.02,Oe.burn+.01)*(1-rt(t.p[3],.94,1)):0,e);let h=t.p[5];this.sink.loop("press-loop",t.on===5&&t.slam>gi.ring?.72*rt(t.slam,gi.ring,gi.ring+.5)*(1-.55*rt(h,jt.same-.02,jt.same))*(1+.9*rt(h,jt.again-.02,jt.again))*(1-rt(h,.9,.98)):0,e);let l=this.away?ee((e-this.away-1)/4):0;if(this.sink.loop("engine",t.on===6?.8*rt(t.p[6],Ke.engine,Ke.engine+.04)*(1-l):0,e),this.first(t,e),!n)return;let c=Math.max(.001,e-n.t);for(let d of e1)t.on===0&&n.d<d.d&&t.d>=d.d&&t.d-n.d<.2&&e-d.last>1.5&&(d.last=e,this.hit("draw",d.i,.8,e));for(let d of Dd){let u=n.p[d.s],p=t.p[d.s],g=(p-u)/c;if(p<d.p-.02&&(d.armed=!0),g<=0||p-u>.12){p>=d.p&&(d.armed=!1);continue}d.armed&&p+Math.min(g,.6)*(kc[d.k]||0)>=d.p&&(d.armed=!1,p<=d.p+.05&&e-d.last>1.5&&(d.last=e,this.hit(d.k,d.i,d.g,e)))}t.on===1&&t.p[1]>.22&&t.p[1]<.78&&(this.idle-=c,this.idle<0&&(this.idle=1.6+Math.random()*2.2,this.hit(Math.random()<.72?"slip":"gulp",null,.45,e)))}};function Gc(i){let t=i.createGain(),e=i.createGain(),n=i.createDynamicsCompressor(),s=i.createGain(),r=i.createGain();return n.threshold.value=-12,n.ratio.value=12,n.attack.value=.002,n.release.value=.16,s.gain.value=.76,r.gain.value=1.08,e.connect(n).connect(s).connect(t),r.connect(t),t.connect(i.destination),{out:t,duck:e,top:r}}var tl=class{constructor(){this.buf={},this.loops={},this.lastI={}}async start(t="sound/"){let e=window.AudioContext||window.webkitAudioContext;this.c=new e,this.c.resume();{let n=Gc(this.c);this.out=n.out,this.duckN=n.duck,this.top=n.top}this.out.gain.value=0,this.ix=await(await fetch(t+"index.json")).json(),await Promise.all(Hc.map(async n=>{this.buf[n]=await Promise.all(this.ix[n].files.map(async s=>{let r=await(await fetch(t+s)).arrayBuffer();return new Promise((a,o)=>this.c.decodeAudioData(r,a,o))}))})),this.ready=!0}set(t){this.c&&(this.c.resume(),this.out.gain.setTargetAtTime(t?1:0,this.c.currentTime,.12),this.on=t,t||setTimeout(()=>{this.on||this.c.suspend()},700))}duck(t,e){!this.c||t===this.dk||(this.dk=t,this.duckN?.gain.setTargetAtTime(t?0:1,this.c.currentTime,t?.025:.01))}shot(t,e,n,s,r,a){if(!this.ready||!this.on)return;let o=this.buf[t];if(e==null){do e=Math.random()*o.length|0;while(o.length>1&&e===this.lastI[t]);this.lastI[t]=e}let h=this.c.createBufferSource(),l=this.c.createGain();h.buffer=o[e%o.length],h.playbackRate.value=s,l.gain.value=n,h.connect(l).connect(a?this.top:this.duckN),h.start()}loop(t,e,n,s){if(!this.ready||!this.on)return;let r=this.loops[t];if(!r){if(e<=0)return;let a=this.c.createBufferSource(),o=this.c.createGain(),h=this.c.createBiquadFilter();h.type="lowpass",h.frequency.value=18e3,a.buffer=this.buf[t][0],a.loop=!0,a.loopStart=this.ix[t].loopStart,a.loopEnd=this.ix[t].loopEnd,o.gain.value=0,a.connect(h).connect(o).connect(top?this.top:this.duckN);let l=a.loopEnd-a.loopStart;a.start(0,a.loopStart+(t==="press-loop"?n%l:0)),r=this.loops[t]={v:o,f:h,s:a,skew:n-this.c.currentTime}}if(t==="press-loop"&&Math.abs(n-this.c.currentTime-r.skew)>.06){r.s.stop(),r.v.disconnect(),delete this.loops[t];return}r.v.gain.setTargetAtTime(e,this.c.currentTime,.5),r.f.frequency.setTargetAtTime(s?700:18e3,this.c.currentTime,.4)}};var Be=[{id:0,len:5,pose:[.93],cap:"\u534A\u591C\uFF0C\u62A5\u9986\u5F00\u95E8\u4E86\u3002",alt:"\u591C\u91CC\u4E00\u6761\u8857\uFF0C\u4E00\u5EA7\u6B6A\u6B6A\u7684\u5C0F\u62A5\u9986\u4EAE\u7740\u706F\uFF0C\u5C4B\u9876\u9876\u7740\u4E00\u4E2A\u5927\u6F0F\u6597\uFF0C\u95E8\u53E3\u7AD9\u7740\u6234\u62A5\u7EB8\u5E3D\u7684\u4EBA\uFF0C\u65C1\u8FB9\u505C\u7740\u9001\u62A5\u7684\u4E09\u8F6E\u8F66\u3002"},{id:1,len:5,pose:[.31],cap:"\u767E\u5EA6\u3001B \u7AD9\u3001\u5FAE\u535A\u3001\u77E5\u4E4E\u3001\u6296\u97F3\u3001\u8D34\u5427\uFF0C\u70ED\u641C\u90FD\u5F80\u8FD9\u513F\u6389\u3002",alt:"\u51E0\u767E\u6761\u8367\u5149\u9EC4\u7684\u70ED\u641C\u7EB8\u6761\u5728\u591C\u7A7A\u91CC\u6253\u7740\u65CB\uFF0C\u5F80\u62A5\u9986\u5C4B\u9876\u7684\u6F0F\u6597\u91CC\u704C\u3002"},{id:2,len:7,pose:[.255,.76],cap:"\u5148\u95EE\u4E00\u53E5\uFF1A\u8FD9\u4E8B\u8DDF\u770B\u62A5\u7684\u4EBA\u6709\u4EC0\u4E48\u5173\u7CFB\uFF1F",alt:"\u7EB8\u6761\u7A7F\u8FC7\u4E09\u5C42\u7B5B\u5B50\uFF0C\u4E00\u5C42\u6BD4\u4E00\u5C42\u5BC6\uFF0C\u5927\u591A\u6570\u6389\u4E86\u4E0B\u53BB\uFF0C\u6700\u540E\u53EA\u5269\u4E00\u6761\u3002"},{id:3,len:6,pose:[.62,.84],cap:"9 \u4E2A\u6765\u6E90\uFF0C23 \u6761\u4E8B\u5B9E\u3002\u5BF9\u4E0D\u4E0A\u7684\uFF0C\u4E0D\u8981\u3002",alt:"\u5269\u4E0B\u7684\u90A3\u6761\u70ED\u641C\u4ECE\u4E2D\u95F4\u6495\u5F00\uFF0C\u9732\u51FA\u540E\u9762\u7684\u6863\u6848\u5899\u3002\u5BF9\u4E0A\u7684\u4E00\u6761\u6761\u7F1D\u56DE\u53BB\uFF0C\u5BF9\u4E0D\u4E0A\u7684\u90A3\u6761\u76D6\u4E86\u7AE0\uFF0C\u4E22\u8FDB\u7089\u5B50\u3002"},{id:4,len:6,pose:[.27,.88],cap:"\u4E00\u4E2A\u8BB2\u9053\u7406\uFF0C\u4E00\u4E2A\u8BB2\u4EBA\u8BDD\uFF0C\u4E3B\u7F16\u628A\u4E24\u4EFD\u5408\u6210\u4E00\u4EFD\u3002",alt:"\u4FEF\u770B\u4E00\u5F20\u5706\u684C\uFF0C\u4E24\u4F4D\u5199\u7A3F\u7684\u9694\u7740\u684C\u5B50\u4E89\uFF1B\u4E3B\u7F16\u628A\u4E24\u4EFD\u7F3A\u7B14\u753B\u7684\u7A3F\u5B50\u53E0\u5728\u706F\u524D\uFF0C\u900F\u6210\u4E00\u7BC7\u3002"},{id:5,len:6,pose:[.36,.555],cap:"\u4E09\u4E2A\u5E73\u53F0\u4E09\u79CD\u5199\u6CD5\u3002\u5199\u5F97\u4E00\u6837\uFF1F\u9000\u56DE\u91CD\u5199\u3002",alt:"\u4E09\u53F0\u5370\u5237\u673A\u8F70\u8F70\u5730\u8F6C\u3002\u4E2D\u95F4\u90A3\u53F0\u5370\u5F97\u8DDF\u5DE6\u8FB9\u4E00\u6837\uFF0C\u7A3F\u5B50\u88AB\u5410\u4E86\u56DE\u6765\uFF0C\u76D6\u7740\u201C\u4E00\u6837\u201D\u3002"},{id:6,len:4.2,pose:[.85],cap:"\u6700\u540E\u8FD9\u4E00\u4E0B\uFF0C\u5F97\u4EBA\u6765\u3002",alt:"\u4E00\u8F66\u62A5\u7EB8\u88C5\u597D\u4E86\uFF0C\u8F66\u53D1\u52A8\u7740\u4E0D\u8D70\u3002\u95E8\u53E3\u7ACB\u7740\u4E00\u6839\u5927\u62C9\u6746\uFF0C\u724C\u5B50\u4E0A\u5199\u7740\u201C\u6CA1\u6709\u81EA\u52A8\u53D1\u5E03\u201D\u3002"},{id:7,len:7,pose:[.25,.5,.97],cap:"2026 \u5E74 10 \u6708 7 \u65E5\u300235.6 \u4E07\u6B21\u5C55\u73B0\uFF0C2,965 \u6B21\u9605\u8BFB\uFF0C\u7B2C\u4E00\u7B14\u6536\u5165\uFF0C5 \u5757\u94B1\u3002",alt:"\u4E00\u5EA7\u57CE\u4EAE\u8D77\u4E09\u5341\u4E94\u4E07\u591A\u6247\u7A97\uFF0C\u53C8\u706D\u5230\u53EA\u5269\u4E24\u5343\u4E5D\u767E\u591A\u76CF\uFF1B\u955C\u5934\u63A8\u5230\u62A5\u9986\u95E8\u53E3\u7684\u94C1\u76D2\uFF0C\u6389\u8FDB\u6765\u4E00\u679A\u4E94\u5143\u786C\u5E01\u3002"},{id:8,len:4.4,pose:[1],cap:"\u660E\u665A\u8FD8\u5F00\u95E8\u3002",alt:"\u4E00\u5F20\u644A\u5F00\u7684\u62A5\u7EB8\uFF0C\u7EB8\u89D2\u4F38\u51FA\u4E00\u6839\u7EBF\uFF0C\u5728\u9694\u58C1\u7A7A\u5730\u4E0A\u63CF\u51FA\u4E00\u5EA7\u8FD8\u6CA1\u76D6\u7684\u623F\u5B50\u3002"}];var fn=new URLSearchParams(location.search),xi=i=>document.querySelector(i),ti=document.documentElement,Je=fn.has("still")||matchMedia("(prefers-reduced-motion: reduce)").matches,n1=i=>i.replace(/[^、，。？]+[、，。？]?/g,t=>`<span>${t}</span>`),zd=xi("main"),i1=xi("nav");for(let i of Be){let t=document.createElement("section");t.id="s"+i.id,t.className="stage",t.style.setProperty("--n",Je?i.pose.length*1.1:i.len),t.setAttribute("aria-label",i.alt),t.innerHTML=i.id===8?Rd:`<div class="cap cap${i.id}">${i.id===0?"<h1>":"<p>"}${n1(i.cap)}${i.id===0?"</h1>":"</p>"}</div>`,zd.append(t),i.el=t;let e=document.createElement("a");e.href="#s"+i.id,e.setAttribute("aria-label","\u7B2C "+i.id+" \u7AD9\uFF1A"+i.cap),e.innerHTML="<i></i>",i1.append(e),i.a=e}xi("main").insertAdjacentHTML("beforeend",'<div class="hint" aria-hidden="true"><svg viewBox="0 0 40 60"><path d="M20 4 C18 20 22 34 20 52 M8 40 C13 45 17 50 20 54 C24 49 28 45 33 41"/></svg></div>');var vi=innerHeight,ms=innerWidth,Sn=[],al=()=>{let i=zd.offsetHeight;Sn=Be.map(e=>e.el.offsetHeight?e.el.offsetTop:i),Sn.push(i);let t=xi(".spread");t.style.top=Math.min(0,innerHeight-t.offsetHeight)+"px"},Js=null,Ci=null,Ri=!1,el=xi("#snd");el.addEventListener("click",async()=>{Ri=!Ri,el.setAttribute("aria-pressed",Ri);let i=el.querySelector("b");if(Ri&&!Ci){Ci=new tl,i.textContent="\u53D6\u58F0\u97F3";try{await Ci.start()}catch{Ci=null,Ri=!1,el.setAttribute("aria-pressed",!1),i.textContent="\u6CA1\u53D6\u5230";return}}i.textContent=Ri?"\u6709\u58F0":"\u9759\u97F3",Ci.set(Ri),Js=Ri?new Or(Ci):null});document.addEventListener("visibilitychange",()=>{Ci?.c&&Ri&&(document.hidden?Ci.c.suspend():Ci.c.resume())});var ve,On,Bn,il=-1,s1,ps,Vc=()=>{if(!ti.classList.contains("flat")){ti.classList.add("flat"),fs=!0,Pi();for(let i of Be)i.id<8?i.el.insertAdjacentHTML("afterbegin",`<img src="stills/${i.id}.jpg" alt="${i.alt}" width="1280" height="800" loading="lazy">`):i.el.querySelector(".fig").innerHTML='<img src="stills/8.jpg" alt="" width="640" height="720" loading="lazy">';ti.dataset.tone="ink",window.__ready="flat"}},sl=matchMedia("(pointer: coarse)").matches||Math.min(ms,vi)<600;function Nd(i){let t=innerWidth,e=Math.max(innerHeight,xi("#c").clientHeight||0);!i&&t===ms&&Math.abs(e-vi)<130||(ms=t,vi=e,ve.size(t,e,ps),Bn.aspect=t/e,al())}var jc=()=>ms/vi>.82?"wide":"tall";function Zi(i){let t=0,e=ti.classList.contains("held")?6:8;for(;t<e&&i>=Sn[t+1];)t++;let n=Be[t],s=Sn[t+1]-Sn[t];return[t,ee((i-Sn[t])/s)]}var rl=(i,t)=>ee((t-Sn[i])/Math.max(1,Sn[i+1]-Sn[i])),Fd=(i,t)=>Sn[i]+(Sn[i+1]-Sn[i])*t,Qn=null,ol=performance.now(),Zc=ol,fs=null,Xi=0,Ud=[0,0,()=>new qo(ve,sl),()=>new Qo(ve),()=>new Yo(ve),()=>new Zo(ve),()=>new $o(ve),()=>new Jo(ve,sl),()=>new jo(ve)],kd=[],Qc=i=>kd[i]||=Ud[i]&&Ud[i](),$c=i=>{ve.r.setClearColor(i.bg??1058346,1),ve.r.info.reset(),ve.r.setRenderTarget(null),ve.r.clear(),ve.r.render(i.scene,Bn)};function r1(i,t,e,n){let s=ve.u;if(i<=1){let r=i?1:t,a=i?Math.max(1e-4,t):0,o=Je?1:ee(Math.max(Xi/6.2,r/.09));Wc!==0&&(Wc=0,s.uShadowOn.value=1,On.key="",s.uLineA.value=1),s.uDraw.value=o<1?1-Math.pow(1-o,1.15):1,s.uDrawn.value=o,s.uHullShow.value=o,On.update(Bn,r,a,e,n,Je),$c(On)}else{Wc=1;let r=Qc(i);r&&(r.update(Bn,t,e,n,Je,i===6?{k:Od(e),auto:Dn.auto}:void 0),$c(r),i===6&&c1(r,t,Od(e)))}}var Wc=0,Yi=!1,Dn={on:!1,at:0,auto:!1,k:null},a1=5.2,Ks=0,qc=0,Od=i=>Dn.k??(Dn.on?Je?1:ee((i-Dn.at)/a1):0);function Pi(i,t){Dn.on||(Dn.on=!0,Dn.auto=!!t,Dn.at=i?Kc():-99,ti.classList.remove("held"),al(),_i.setAttribute("aria-pressed","true"),i&&(Js?.pull(t,Kc()),o1(t?"\u4E3B\u7F16\u66FF\u4F60\u62C9\u4E86\u3002\u8F66\u5F00\u8D70\u4E86\uFF0C\u5F80\u4E0B\u8FD8\u6709\u4E24\u7AD9\u3002":"\u8F66\u5F00\u8D70\u4E86\uFF0C\u5F80\u4E0B\u8FD8\u6709\u4E24\u7AD9\u3002")))}var Kc=()=>(performance.now()-ol)/1e3,o1=i=>{xi("#say").textContent=i},_i=document.createElement("button");_i.type="button";_i.id="lever";_i.innerHTML='<span>\u62C9\u4E00\u4E0B<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 2C11 12 13 20 12 31M4 22C7 25 10 28 12 31C14 28 17 25 21 21"/></svg></span>';_i.setAttribute("aria-pressed","false");Be[6].el.append(_i);_i.addEventListener("click",()=>Pi(!0));var l1=new q;function c1(i,t,e){let n=l1.copy(i.hand).project(Bn);_i.style.transform=`translate(${((n.x+1)/2*ms).toFixed(1)}px,${((1-n.y)/2*vi).toFixed(1)}px)`,_i.classList.toggle("on",t>Ke.wait-.02&&!e&&!Je)}function h1(i,t){let[e,n]=Zi(t);if(Dn.on||e!==6||n<Ke.wait){Ks=0,qc=0;return}Ks+=i,Ks>4.2&&qc<1&&(qc=1,Js?.now("horn",.8,Kc())),Ks>8&&Pi(!0,!0)}for(let i of["wheel","touchstart","pointermove","keydown"])addEventListener(i,()=>{Ks=Math.min(Ks,0)},{passive:!0});var Hd=(i,t)=>{let[e]=Zi(i);return jn.step(e,rl(4,i),rl(5,i),t)},Gd=(i,t,e)=>{let[n]=Zi(i),s=Be.map((r,a)=>rl(a,i));return e!==void 0&&Hd(i,e),n===5&&(s[5]=jn.pe),{p:s,on:n,slam:jn.dt,black:jn.black!==null&&jn.dt<0,d:ee(Math.max(t,rl(0,i)/.09))}};function Br(i,t,e){ve.u.uTime.value=t,ve.u.uFrame.value=(Je?0:Math.floor(t*8))%3;let[n,s]=Zi(i);if(Je&&!Yi){let r=Be[n].pose;s=r[Math.min(r.length-1,s*r.length|0)],t=3;let a=n+"|"+s+"|"+ms+"|"+vi;if(a===Jc)return;Jc=a}Yi||Hd(i,t),n===5&&!Yi&&!Je&&(s=jn.pe),n!==6&&_i.classList.remove("on"),r1(n,s,t,jc()),Js&&Js.update(Gd(i,Xi/6.2),t),u1(i,s)}var Jc="",Bd={7:[.05,.07,2,3],6:[.54,.6,2,3],5:[.19,.23,.9,.94],4:[.12,.16,.92,.95],0:[.9,.95,2,3],1:[.22,.28,.4,.44],2:[.1,.16,.78,.84],3:[.3,.35,.97,1]};function u1(i,t){let[e]=Zi(Math.min(i+(Je?0:vi*.5),Sn[9]-1)),[n,s]=Zi(i),r=Je?t:n===5&&!Yi?jn.pe:s;il!==e&&(Be[il]?.a.removeAttribute("aria-current"),Be[e].a.setAttribute("aria-current","true"),il=e);for(let a in Bd){let o=Bd[a],h=Be[a].cap$||=Be[a].el.querySelector(".cap");if(!h)continue;let l=Je?+(+a===n):+a===n?rt(r,o[0],o[1])*(1-rt(r,o[2],o[3])):+a==0&&n===1?1-rt(r,.02,.08):0;h.style.opacity=l.toFixed(3),h.style.visibility=l<.01?"hidden":"visible"}if(n===7){let a=Be[7].span$||=Be[7].el.querySelectorAll(".cap span");[.05,.1,.4,.8,Xe.hit+.012].forEach((o,h)=>{a[h].style.opacity=rt(r,o,o+.02).toFixed(3)})}{let a=n===8?"":"0",o=Be[8].sp$||=xi(".spread");o.style.opacity!==a&&(o.style.opacity=a)}n===8&&(Be[8].in$||=Be[8].el.querySelectorAll("header,h2 span,li")).forEach((o,h)=>{let l=Je?1:rt(r,.36+h*.038,.42+h*.038);o.style.opacity=l.toFixed(3),o.style.visibility=l<.02?"hidden":"visible",o.style.transform=l<1?`translateY(${((1-l)*14).toFixed(1)}px)`:""}),ti.dataset.tone=n===8?"chip":n===0?r<.72?"ink":"chalk":n===1&&r<.14?"chalk":"chip",ti.classList.toggle("started",i>vi*.06)}var nl=0;function d1(i,t){let[e,n]=Zi(Qn),s=-1;for(let o=2;o<=Math.min(ti.classList.contains("held")?7:8,e+2);o++)if(!kd[o]){s=o;break}if(s<0||(nl=t<1?nl+i:0,nl<.35&&!(s<=e+1&&n>.3)))return;nl=0;let r=Qc(s),a=jc();for(let o of Be[s].pose)r.update(Bn,o,1,a,!0,{k:0}),$c(r);Jc=""}function Vd(i){if(requestAnimationFrame(Vd),fs)return;let t=Math.min(.1,(i-Zc)/1e3);Zc=i,Xi+=t;let e=scrollY;Qn=Qn===null||Je||Math.abs(e-Qn)>vi*6?e:Qn+(e-Qn)*(1-Math.exp(-t*7)),Math.abs(e-Qn)<.3&&(Qn=e),il>=0&&d1(t,Math.abs(e-Qn)),Br(Qn,(i-ol)/1e3,t),h1(t,Qn),f1(t)}var Xc=0,Yc=0,ds=0;function f1(i){if(Xc+=i,++Yc<45)return;let t=Yc/Xc;window.__fps=t,Xc=Yc=0,!document.hidden&&(t<42?ds++:ds=Math.max(0,ds-.5),ds>=2&&ps>1?(ps=Math.max(1,ps-.25),ve.size(ms,vi,ps),ds=0):ds>=3&&(ve.u.uHullPx.value=.001,ds=0))}async function p1(){try{let t=document.createElement("canvas");if(fn.has("flat")||!t.getContext("webgl2"))return Vc()}catch{return Vc()}await Promise.all([document.fonts.load("40px Bao","\u62A5\u9986"),document.fonts.load("40px Shou","\u70ED\u641C"),document.fonts.load("800 24px Song","\u62A5\u9986")]).catch(()=>{}),s1=ps=+(fn.get("dpr")||Math.min(devicePixelRatio||1,sl?1.75:2)),xi("#c").addEventListener("webglcontextlost",()=>Vc()),ve=new Go(xi("#c")),Bn=new on(30,1,1,220),On=new Wo(ve,sl),Nd(!0);{let t=jc(),e=n=>{ve.r.clear(),ve.r.render(n,Bn)};On.update(Bn,1,.3,1,t,Je),e(On.scene),On.big.visible=!0,e(On.scene),On.update(Bn,1,0,1,t,Je),On.first.visible=!0,e(On.scene),On.key="";for(let n of[2,3]){let s=Qc(n);s.update(Bn,.5,1,t),e(s.scene),s.update(Bn,.74,1,t),e(s.scene)}ve.u.uShadowOn.value=1,Br(scrollY,0,0),ve.r.getContext().finish()}let i=(t,e,n=3)=>{fs=Yi=!0,jn.set(n,fn.has("hit")?+fn.get("hit"):t===5&&e<.01?null:9),t>6&&Pi(),fn.has("pull")&&(Dn.k=+fn.get("pull"));let s=Fd(t,Math.min(e,.99999));ti.style.scrollBehavior="auto",scrollTo(0,s),Xi=fn.has("draw")?+fn.get("draw")*6.2:99,Br(s,n,0)};window.__bao={rack:Gc,slam:jn,Score:Or,USED:Hc,rec:(t,e,n)=>{fs=!0,Yi=!1,ti.style.scrollBehavior="auto",scrollTo(0,t),Xi=n*6.2,Br(t,e,0)},state:Gd,pullAt:t=>{Pi(),Object.assign(Dn,{on:!0,at:t,k:null,auto:!1})},pull:(t,e)=>{Pi(),Dn.k=t,Dn.auto=!!e},setScore:t=>{Js=t},goto:i,play:()=>{fs=null,Yi=!1},E:ve,info:()=>({...ve.r.info.render,dpr:ps,fps:window.__fps}),tops:()=>Sn,yOf:Fd,draw:t=>{Xi=t*6.2},frame:(t,e,n=99)=>{fs=!0,Xi=n,Br(t,e,0)}},fn.has("s")?(i(+fn.get("s"),+(fn.get("p")||0),+(fn.get("t")||3)),!fn.has("t")&&fn.has("live")&&(fs=null,Yi=!1)):Xi=0,addEventListener("resize",()=>Nd()),document.fonts.ready.then(al),window.__ready="ok",ol=Zc=performance.now(),requestAnimationFrame(Vd)}addEventListener("keydown",i=>{if(i.altKey||i.metaKey||i.ctrlKey||i.key!=="ArrowRight"&&i.key!=="ArrowLeft")return;let[t]=Zi(scrollY+4),e=ee(t+(i.key==="ArrowRight"?1:-1),0,8);i.preventDefault(),e>6&&Pi(),Be[e].el.scrollIntoView({behavior:"auto"})});for(let i of[7,8])Be[i].a.addEventListener("click",()=>Pi());/^#s[78]$/.test(location.hash)||Je?Pi():ti.classList.add("held");al();p1();
/*! For license information please see app.js.LEGAL.txt */
