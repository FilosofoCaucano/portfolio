var Hc="188";var Wc=0,Ka=1,kc=2;var rn=1,Vc=2,Dn=3,Un=0,Ie=1,Pe=2,sn=0,dr=1,Qa=2,to=3,eo=4,Xc=5;var On=100,jc=101,qc=102,Yc=103,Zc=104,Jc=200,$c=201,Kc=202,Qc=203,th=204,eh=205,ih=206,nh=207,rh=208,sh=209,ah=210,oh=211,lh=212,ch=213,hh=214,uh=0,dh=1,ph=2,io=3,mh=4,fh=5,gh=6,_h=7,vh=0,xh=1,yh=2,di=0,no=1,ro=2,so=3,ao=4,oo=5,lo=6,co=7;var an=301,Wi=302,pr=303,mr=304,Mh=1e3,fs=1001,Sh=1002,He=1003,gs=1004;var ho=1005;var Ye=1006,bh=1007;var Fn=1008;var si=1009,Th=1010,wh=1011,fr=1012,uo=1013,ki=1014,pi=1015,mi=1016,po=1017,mo=1018,on=1020,Eh=35902,Ah=35899,Rh=1021,Ch=1022,Ii=1023,ln=1026,Pi=1027,Ih=1028,fo=1029,cn=1030,go=1031;var _o=1033,_s=33776,vs=33777,xs=33778,ys=33779,vo=35840,xo=35841,yo=35842,Mo=35843,So=36196,bo=37492,To=37496,wo=37488,Eo=37489,Ms=37490,Ao=37491,Ro=37808,Co=37809,Io=37810,Po=37811,Lo=37812,No=37813,Do=37814,Uo=37815,Oo=37816,Fo=37817,Bo=37818,zo=37819,Go=37820,Ho=37821,Wo=36492,ko=36494,Vo=36495,Xo=36283,jo=36284,Ss=36285,qo=36286;var Yo=0,Ph=1,hn="",Lh="srgb",Zo="srgb-linear",Jo="linear",se="srgb";var Nh=512,Dh=513,Uh=514,$o=515,Oh=516,Fh=517,Ko=518,Qo=519;var tl="300 es",el=2e3;function $u(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Ku={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Qu(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function lr(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Bh(){let t=lr("canvas");return t.style.display="block",t}typeof Float16Array<"u"&&(Ku.Float16Array=Float16Array);var lc={},Ln=null;function il(...t){let e="THREE."+t.shift();Ln?Ln("log",e,...t):console.log(e,...t)}function zh(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let i=t[1];i&&i.isStackTrace?t[0]+=" "+i.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Lt(...t){let e="THREE."+(t=zh(t)).shift();if(Ln)Ln("warn",e,...t);else{let i=t[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...t)}}function It(...t){let e="THREE."+(t=zh(t)).shift();if(Ln)Ln("error",e,...t);else{let i=t[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...t)}}function ui(...t){let e=t.join(" ");e in lc||(lc[e]=!0,Lt(...t))}function Gh(t,e,i){return new Promise(function(n,r){setTimeout(function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:n()}},i)})}var Hh={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Li{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i!==void 0&&(i[t]!==void 0&&i[t].indexOf(e)!==-1)}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,t);t.target=null}}}var Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hs=Math.PI/180,us=180/Math.PI;function Bn(){let t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,i=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Te[255&t]+Te[t>>8&255]+Te[t>>16&255]+Te[t>>24&255]+"-"+Te[255&e]+Te[e>>8&255]+"-"+Te[e>>16&15|64]+Te[e>>24&255]+"-"+Te[63&i|128]+Te[i>>8&255]+"-"+Te[i>>16&255]+Te[i>>24&255]+Te[255&n]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Ht(t,e,i){return Math.max(e,Math.min(i,t))}function td(t,e){return(t%e+e)%e}function ba(t,e,i){return(1-i)*t+i*e}function bs(t){return Math.pow(2,Math.floor(Math.log2(t)))}function nl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ed(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let i=nl(e);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/i,-1)}function id(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let i=nl(e);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*i)}class rt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*i-s*n+t.x,this.y=r*n+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Re{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,s,a){let o=i[n+0],l=i[n+1],c=i[n+2],h=i[n+3],d=r[s+0],u=r[s+1],p=r[s+2],m=r[s+3];if(h!==m||o!==d||l!==u||c!==p){let v=o*d+l*u+c*p+h*m;v<0&&(d=-d,u=-u,p=-p,m=-m,v=-v);let _=1-a;if(v<.9995){let g=Math.acos(v),S=Math.sin(g);_=Math.sin(_*g)/S,o=o*_+d*(a=Math.sin(a*g)/S),l=l*_+u*a,c=c*_+p*a,h=h*_+m*a}else{o=o*_+d*a,l=l*_+u*a,c=c*_+p*a,h=h*_+m*a;let g=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=g,l*=g,c*=g,h*=g}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,r,s){let a=i[n],o=i[n+1],l=i[n+2],c=i[n+3],h=r[s],d=r[s+1],u=r[s+2],p=r[s+3];return t[e]=a*p+c*h+o*u-l*d,t[e+1]=o*p+c*d+l*h-a*u,t[e+2]=l*p+c*u+a*d-o*h,t[e+3]=c*p-a*h-o*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:i,_y:n,_z:r,_order:s}=t,{cos:a,sin:o}=Math,l=a(i/2),c=a(n/2),h=a(r/2),d=o(i/2),u=o(n/2),p=o(r/2);switch(s){case"XYZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"YXZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"ZXY":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"ZYX":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"YZX":this._x=d*c*h+l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h-d*u*p;break;case"XZY":this._x=d*c*h-l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h+d*u*p;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],d=i+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-o)*u,this._y=(r-l)*u,this._z=(s-n)*u}else if(i>a&&i>h){let u=2*Math.sqrt(1+i-a-h);this._w=(c-o)/u,this._x=.25*u,this._y=(n+s)/u,this._z=(r+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-i-h);this._w=(r-l)/u,this._x=(n+s)/u,this._y=.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-i-a);this._w=(s-n)/u,this._x=(r+l)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:i,_y:n,_z:r,_w:s}=t,{_x:a,_y:o,_z:l,_w:c}=e;return this._x=i*c+s*a+n*l-r*o,this._y=n*c+s*o+r*a-i*l,this._z=r*c+s*l+i*o-n*a,this._w=s*c-i*a-n*o-r*l,this._onChangeCallback(),this}slerp(t,e){let{_x:i,_y:n,_z:r,_w:s}=t,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,s=-s,a=-a);let o=1-e;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+i*e,this._y=this._y*o+n*e,this._z=this._z*o+r*e,this._w=this._w*o+s*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+n*e,this._z=this._z*o+r*e,this._w=this._w*o+s*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,s=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*s,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*s,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*s,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,{x:r,y:s,z:a,w:o}=t,l=2*(s*n-a*i),c=2*(a*e-r*n),h=2*(r*i-s*e);return this.x=e+o*l+s*h-a*c,this.y=i+o*c+a*l-r*h,this.z=n+o*h+r*c-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:i,y:n,z:r}=t,{x:s,y:a,z:o}=e;return this.x=n*o-r*a,this.y=r*s-i*o,this.z=i*a-n*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ta=new A,cc=new Re;class Ft{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,s,a,o,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,s,a,o,l)}set(t,e,i,n,r,s,a,o,l){let c=this.elements;return c[0]=t,c[1]=n,c[2]=a,c[3]=e,c[4]=r,c[5]=o,c[6]=i,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,s=i[0],a=i[3],o=i[6],l=i[1],c=i[4],h=i[7],d=i[2],u=i[5],p=i[8],m=n[0],v=n[3],_=n[6],g=n[1],S=n[4],x=n[7],b=n[2],E=n[5],w=n[8];return r[0]=s*m+a*g+o*b,r[3]=s*v+a*S+o*E,r[6]=s*_+a*x+o*w,r[1]=l*m+c*g+h*b,r[4]=l*v+c*S+h*E,r[7]=l*_+c*x+h*w,r[2]=d*m+u*g+p*b,r[5]=d*v+u*S+p*E,r[8]=d*_+u*x+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*s*c-e*a*l-i*r*c+i*a*o+n*r*l-n*s*o}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*s-a*l,d=a*o-c*r,u=l*r-s*o,p=e*h+i*d+n*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(n*l-c*i)*m,t[2]=(a*i-n*s)*m,t[3]=d*m,t[4]=(c*e-n*o)*m,t[5]=(n*r-a*e)*m,t[6]=u*m,t[7]=(i*o-l*e)*m,t[8]=(s*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,s,a){let o=Math.cos(r),l=Math.sin(r);return this.set(i*o,i*l,-i*(o*s+l*a)+s+t,-n*l,n*o,-n*(-l*s+o*a)+a+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wa.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wa.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var wa=new Ft,hc=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uc=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nd(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a?(this.spaces[s].transfer==="srgb"&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer==="srgb"&&(r.r=Pn(r.r),r.g=Pn(r.g),r.b=Pn(r.b)),r):r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],n=[.3127,.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:hc,fromXYZ:uc,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:hc,fromXYZ:uc,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var Zt=nd();function Ri(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function Pn(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}var yn;class rl{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{yn===void 0&&(yn=lr("canvas")),yn.width=t.width,yn.height=t.height;let n=yn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=yn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let s=0;s<r.length;s++)r[s]=255*Ri(r[s]/255);return i.putImageData(n,0,0),e}if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(255*Ri(e[i]/255)):e[i]=Ri(e[i]);return{data:e,width:t.width,height:t.height}}return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var rd=0;class gr{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let s=0,a=n.length;s<a;s++)n[s].isDataTexture?r.push(Ea(n[s].image)):r.push(Ea(n[s]))}else r=Ea(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ea(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?rl.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var sd=0,Aa=new A;class Ee extends Li{constructor(t=Ee.DEFAULT_IMAGE,e=Ee.DEFAULT_MAPPING,i=1001,n=1001,r=1006,s=1008,a=1023,o=1009,l=Ee.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Bn(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Aa).x}get height(){return this.source.getSize(Aa).y}get depth(){return this.source.getSize(Aa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i:Lt(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ee.DEFAULT_IMAGE=null,Ee.DEFAULT_MAPPING=300,Ee.DEFAULT_ANISOTROPY=1;class Qt{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n+s[12]*r,this.y=s[1]*e+s[5]*i+s[9]*n+s[13]*r,this.z=s[2]*e+s[6]*i+s[10]*n+s[14]*r,this.w=s[3]*e+s[7]*i+s[11]*n+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ht(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,s=.01,a=.1,o=t.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],p=o[9],m=o[2],v=o[6],_=o[10];if(Math.abs(c-d)<.01&&Math.abs(h-m)<.01&&Math.abs(p-v)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+m)<.1&&Math.abs(p+v)<.1&&Math.abs(l+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,x=(u+1)/2,b=(_+1)/2,E=(c+d)/4,w=(h+m)/4,L=(p+v)/4;return S>x&&S>b?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=E/i,r=w/i):x>b?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=E/n,r=L/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=w/r,n=L/r),this.set(i,n,r,e),this}let g=Math.sqrt((v-p)*(v-p)+(h-m)*(h-m)+(d-c)*(d-c));return Math.abs(g)<.001&&(g=1),this.x=(v-p)/g,this.y=(h-m)/g,this.z=(d-c)/g,this.w=Math.acos((l+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sl extends Li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ee({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++){let a=this.textures[r],o=a.images?a.images[0]:a.image;o.width=t,o.height=e,o.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=o.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ze extends sl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ts extends Ee{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class al extends Ee{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ot{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,s,a,o,l,c,h,d,u,p,m,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,s,a,o,l,c,h,d,u,p,m,v)}set(t,e,i,n,r,s,a,o,l,c,h,d,u,p,m,v){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=n,_[1]=r,_[5]=s,_[9]=a,_[13]=o,_[2]=l,_[6]=c,_[10]=h,_[14]=d,_[3]=u,_[7]=p,_[11]=m,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ot().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Mn.setFromMatrixColumn(t,0).length(),r=1/Mn.setFromMatrixColumn(t,1).length(),s=1/Mn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*s,e[9]=i[9]*s,e[10]=i[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:i,y:n,z:r}=t,s=Math.cos(i),a=Math.sin(i),o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=s*c,u=s*h,p=a*c,m=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=u+p*l,e[5]=d-m*l,e[9]=-a*o,e[2]=m-d*l,e[6]=p+u*l,e[10]=s*o}else if(t.order==="YXZ"){let d=o*c,u=o*h,p=l*c,m=l*h;e[0]=d+m*a,e[4]=p*a-u,e[8]=s*l,e[1]=s*h,e[5]=s*c,e[9]=-a,e[2]=u*a-p,e[6]=m+d*a,e[10]=s*o}else if(t.order==="ZXY"){let d=o*c,u=o*h,p=l*c,m=l*h;e[0]=d-m*a,e[4]=-s*h,e[8]=p+u*a,e[1]=u+p*a,e[5]=s*c,e[9]=m-d*a,e[2]=-s*l,e[6]=a,e[10]=s*o}else if(t.order==="ZYX"){let d=s*c,u=s*h,p=a*c,m=a*h;e[0]=o*c,e[4]=p*l-u,e[8]=d*l+m,e[1]=o*h,e[5]=m*l+d,e[9]=u*l-p,e[2]=-l,e[6]=a*o,e[10]=s*o}else if(t.order==="YZX"){let d=s*o,u=s*l,p=a*o,m=a*l;e[0]=o*c,e[4]=m-d*h,e[8]=p*h+u,e[1]=h,e[5]=s*c,e[9]=-a*c,e[2]=-l*c,e[6]=u*h+p,e[10]=d-m*h}else if(t.order==="XZY"){let d=s*o,u=s*l,p=a*o,m=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=d*h+m,e[5]=s*c,e[9]=u*h-p,e[2]=p*h-u,e[6]=a*c,e[10]=m*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,od)}lookAt(t,e,i){let n=this.elements;return Fe.subVectors(t,e),Fe.lengthSq()===0&&(Fe.z=1),Fe.normalize(),Oi.crossVectors(i,Fe),Oi.lengthSq()===0&&(Math.abs(i.z)===1?Fe.x+=1e-4:Fe.z+=1e-4,Fe.normalize(),Oi.crossVectors(i,Fe)),Oi.normalize(),Dr.crossVectors(Fe,Oi),n[0]=Oi.x,n[4]=Dr.x,n[8]=Fe.x,n[1]=Oi.y,n[5]=Dr.y,n[9]=Fe.y,n[2]=Oi.z,n[6]=Dr.z,n[10]=Fe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,s=i[0],a=i[4],o=i[8],l=i[12],c=i[1],h=i[5],d=i[9],u=i[13],p=i[2],m=i[6],v=i[10],_=i[14],g=i[3],S=i[7],x=i[11],b=i[15],E=n[0],w=n[4],L=n[8],R=n[12],N=n[1],G=n[5],O=n[9],H=n[13],Q=n[2],q=n[6],nt=n[10],k=n[14],D=n[3],J=n[7],vt=n[11],pt=n[15];return r[0]=s*E+a*N+o*Q+l*D,r[4]=s*w+a*G+o*q+l*J,r[8]=s*L+a*O+o*nt+l*vt,r[12]=s*R+a*H+o*k+l*pt,r[1]=c*E+h*N+d*Q+u*D,r[5]=c*w+h*G+d*q+u*J,r[9]=c*L+h*O+d*nt+u*vt,r[13]=c*R+h*H+d*k+u*pt,r[2]=p*E+m*N+v*Q+_*D,r[6]=p*w+m*G+v*q+_*J,r[10]=p*L+m*O+v*nt+_*vt,r[14]=p*R+m*H+v*k+_*pt,r[3]=g*E+S*N+x*Q+b*D,r[7]=g*w+S*G+x*q+b*J,r[11]=g*L+S*O+x*nt+b*vt,r[15]=g*R+S*H+x*k+b*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],s=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],d=t[10],u=t[14],p=t[3],m=t[7],v=t[11],_=t[15],g=o*u-l*d,S=a*u-l*h,x=a*d-o*h,b=s*u-l*c,E=s*d-o*c,w=s*h-a*c;return e*(m*g-v*S+_*x)-i*(p*g-v*b+_*E)+n*(p*S-m*b+_*w)-r*(p*x-m*E+v*w)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],s=t[5],a=t[9],o=t[2],l=t[6],c=t[10];return e*(s*c-a*l)-i*(r*c-a*o)+n*(r*l-s*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],d=t[10],u=t[11],p=t[12],m=t[13],v=t[14],_=t[15],g=e*a-i*s,S=e*o-n*s,x=e*l-r*s,b=i*o-n*a,E=i*l-r*a,w=n*l-r*o,L=c*m-h*p,R=c*v-d*p,N=c*_-u*p,G=h*v-d*m,O=h*_-u*m,H=d*_-u*v,Q=g*H-S*O+x*G+b*N-E*R+w*L;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/Q;return t[0]=(a*H-o*O+l*G)*q,t[1]=(n*O-i*H-r*G)*q,t[2]=(m*w-v*E+_*b)*q,t[3]=(d*E-h*w-u*b)*q,t[4]=(o*N-s*H-l*R)*q,t[5]=(e*H-n*N+r*R)*q,t[6]=(v*x-p*w-_*S)*q,t[7]=(c*w-d*x+u*S)*q,t[8]=(s*O-a*N+l*L)*q,t[9]=(i*N-e*O-r*L)*q,t[10]=(p*E-m*x+_*g)*q,t[11]=(h*x-c*E-u*g)*q,t[12]=(a*R-s*G-o*L)*q,t[13]=(e*G-i*R+n*L)*q,t[14]=(m*S-p*b-v*g)*q,t[15]=(c*b-h*S+d*g)*q,this}scale(t){let e=this.elements,{x:i,y:n,z:r}=t;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,{x:s,y:a,z:o}=t,l=r*s,c=r*a;return this.set(l*s+i,l*a-n*o,l*o+n*a,0,l*a+n*o,c*a+i,c*o-n*s,0,l*o-n*a,c*o+n*s,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,s){return this.set(1,i,r,0,t,1,s,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,{_x:r,_y:s,_z:a,_w:o}=e,l=r+r,c=s+s,h=a+a,d=r*l,u=r*c,p=r*h,m=s*c,v=s*h,_=a*h,g=o*l,S=o*c,x=o*h,{x:b,y:E,z:w}=i;return n[0]=(1-(m+_))*b,n[1]=(u+x)*b,n[2]=(p-S)*b,n[3]=0,n[4]=(u-x)*E,n[5]=(1-(d+_))*E,n[6]=(v+g)*E,n[7]=0,n[8]=(p+S)*w,n[9]=(v-g)*w,n[10]=(1-(d+m))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let s=Mn.set(n[0],n[1],n[2]).length(),a=Mn.set(n[4],n[5],n[6]).length(),o=Mn.set(n[8],n[9],n[10]).length();r<0&&(s=-s),ei.copy(this);let l=1/s,c=1/a,h=1/o;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=c,ei.elements[5]*=c,ei.elements[6]*=c,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,e.setFromRotationMatrix(ei),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,s,a=2e3,o=!1){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n),p,m;if(o)p=r/(s-r),m=s*r/(s-r);else if(a===2e3)p=-(s+r)/(s-r),m=-2*s*r/(s-r);else{if(a!==2001)throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);p=-s/(s-r),m=-s*r/(s-r)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,s,a=2e3,o=!1){let l=this.elements,c=2/(e-t),h=2/(i-n),d=-(e+t)/(e-t),u=-(i+n)/(i-n),p,m;if(o)p=1/(s-r),m=s/(s-r);else if(a===2e3)p=-2/(s-r),m=-(s+r)/(s-r);else{if(a!==2001)throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);p=-1/(s-r),m=-r/(s-r)}return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}var Mn=new A,ei=new Ot,ad=new A(0,0,0),od=new A(1,1,1),Oi=new A,Dr=new A,Fe=new A,dc=new Ot,pc=new Re;class qe{constructor(t=0,e=0,i=0,n=qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],s=n[4],a=n[8],o=n[1],l=n[5],c=n[9],h=n[2],d=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pc.setFromEuler(this),this.setFromQuaternion(pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qe.DEFAULT_ORDER="XYZ";class ws{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}}var ld=0,mc=new A,Sn=new Re,bi=new Ot,Ur=new A,er=new A,cd=new A,hd=new Re,fc=new A(1,0,0),gc=new A(0,1,0),_c=new A(0,0,1),vc={type:"added"},ud={type:"removed"},bn={type:"childadded",child:null},Ra={type:"childremoved",child:null},Ca=!0,Ia=!0;class Ce extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();let t=new A,e=new qe,i=new Re,n=new A(1,1,1);e._onChange(function(){i.setFromEuler(e,!1)}),i._onChange(function(){e.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Ft}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Ca,this.matrixWorldAutoUpdate=Ia,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sn.setFromAxisAngle(t,e),this.quaternion.multiply(Sn),this}rotateOnWorldAxis(t,e){return Sn.setFromAxisAngle(t,e),this.quaternion.premultiply(Sn),this}rotateX(t){return this.rotateOnAxis(fc,t)}rotateY(t){return this.rotateOnAxis(gc,t)}rotateZ(t){return this.rotateOnAxis(_c,t)}translateOnAxis(t,e){return mc.copy(t).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fc,t)}translateY(t){return this.translateOnAxis(gc,t)}translateZ(t){return this.translateOnAxis(_c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ur.copy(t):Ur.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(er,Ur,this.up):bi.lookAt(Ur,er,this.up),this.quaternion.setFromRotationMatrix(bi),n&&(bi.extractRotation(n.matrixWorld),Sn.setFromRotationMatrix(bi),this.quaternion.premultiply(Sn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vc),bn.child=t,this.dispatchEvent(bn),bn.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ud),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vc),bn.child=t,this.dispatchEvent(bn),bn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,s=n.length;r<s;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:i,z:n}=t,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function r(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(t)),o.uuid}if(n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map((a)=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];r(t.shapes,h)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(r(t.materials,this.material[o]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];n.animations.push(r(t.animations,o))}}if(e){let a=s(t.geometries),o=s(t.materials),l=s(t.textures),c=s(t.images),h=s(t.shapes),d=s(t.skeletons),u=s(t.animations),p=s(t.nodes);a.length>0&&(i.geometries=a),o.length>0&&(i.materials=o),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=n,i;function s(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ca}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ca=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ia}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ia=t}}Ce.DEFAULT_UP=new A(0,1,0);class Gi extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}var dd={type:"move"};class _r{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,s=null,a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){s=!0;for(let m of t.hand.values()){let v=e.getJointPose(m,i),_=this._getHandJoint(l,m);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dd)))}return a!==null&&(a.visible=n!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Gi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}var Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function Pa(t,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<.16666666666666666?t+6*(e-t)*i:i<.5?e:i<.6666666666666666?t+6*(e-t)*(.6666666666666666-i):t}class Dt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Zt.workingColorSpace){if(t=td(t,1),e=Ht(e,0,1),i=Ht(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,s=2*i-r;this.r=Pa(s,r,t+.3333333333333333),this.g=Pa(s,r,t),this.b=Pa(s,r,t-.3333333333333333)}return Zt.colorSpaceToWorking(this,n),this}setStyle(t,e="srgb"){function i(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,s=n[1],a=n[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let i=Wh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Zt.workingToColorSpace(we.copy(this),t),65536*Math.round(Ht(255*we.r,0,255))+256*Math.round(Ht(255*we.g,0,255))+Math.round(Ht(255*we.b,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(we.copy(this),e);let{r:i,g:n,b:r}=we,s=Math.max(i,n,r),a=Math.min(i,n,r),o,l,c=(a+s)/2;if(a===s)o=0,l=0;else{let h=s-a;switch(l=c<=.5?h/(s+a):h/(2-s-a),s){case i:o=(n-r)/h+(n<r?6:0);break;case n:o=(r-i)/h+2;break;case r:o=(i-n)/h+4}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t="srgb"){Zt.workingToColorSpace(we.copy(this),t);let{r:e,g:i,b:n}=we;return t!=="srgb"?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(t,e,i){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Zi),ii.s===0&&(ii.h=Zi.h),Zi.s===0&&(Zi.h=ii.h);let i=ba(ii.h,Zi.h,e),n=ba(ii.s,Zi.s,e),r=ba(ii.l,Zi.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var we=new Dt;Dt.NAMES=Wh;class Es extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var ni=new A,Ti=new A,La=new A,wi=new A,Tn=new A,wn=new A,xc=new A,Na=new A,Da=new A,Ua=new A,Oa=new Qt,Fa=new Qt,Ba=new Qt;class hi{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ni.subVectors(t,e),n.cross(ni);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ni.subVectors(n,e),Ti.subVectors(i,e),La.subVectors(t,e);let s=ni.dot(ni),a=ni.dot(Ti),o=ni.dot(La),l=Ti.dot(Ti),c=Ti.dot(La),h=s*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,p=(s*c-a*o)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,wi)!==null&&(wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1)}static getInterpolation(t,e,i,n,r,s,a,o){return this.getBarycoord(t,e,i,n,wi)===null?(o.x=0,o.y=0,("z"in o)&&(o.z=0),("w"in o)&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,wi.x),o.addScaledVector(s,wi.y),o.addScaledVector(a,wi.z),o)}static getInterpolatedAttribute(t,e,i,n,r,s){return Oa.setScalar(0),Fa.setScalar(0),Ba.setScalar(0),Oa.fromBufferAttribute(t,e),Fa.fromBufferAttribute(t,i),Ba.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(Oa,r.x),s.addScaledVector(Fa,r.y),s.addScaledVector(Ba,r.z),s}static isFrontFacing(t,e,i,n){return ni.subVectors(i,e),Ti.subVectors(t,e),ni.cross(Ti).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),.5*ni.cross(Ti).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(t){return hi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return hi.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return hi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,s,a;Tn.subVectors(n,i),wn.subVectors(r,i),Na.subVectors(t,i);let o=Tn.dot(Na),l=wn.dot(Na);if(o<=0&&l<=0)return e.copy(i);Da.subVectors(t,n);let c=Tn.dot(Da),h=wn.dot(Da);if(c>=0&&h<=c)return e.copy(n);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return s=o/(o-c),e.copy(i).addScaledVector(Tn,s);Ua.subVectors(t,r);let u=Tn.dot(Ua),p=wn.dot(Ua);if(p>=0&&u<=p)return e.copy(r);let m=u*l-o*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(wn,a);let v=c*p-u*h;if(v<=0&&h-c>=0&&u-p>=0)return xc.subVectors(r,n),a=(h-c)/(h-c+(u-p)),e.copy(n).addScaledVector(xc,a);let _=1/(v+m+d);return s=m*_,a=d*_,e.copy(i).addScaledVector(Tn,s).addScaledVector(wn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class fi{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let s=0,a=r.count;s<a;s++)t.isMesh===!0?t.getVertexPosition(s,ri):ri.fromBufferAttribute(r,s),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Or.copy(i.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let n=t.children;for(let r=0,s=n.length;r<s;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return!t.isEmpty()&&(this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(ir),Fr.subVectors(this.max,ir),En.subVectors(t.a,ir),An.subVectors(t.b,ir),Rn.subVectors(t.c,ir),!za(pd,En,An,Rn,Fr))return!1;Fi.subVectors(An,En),Bi.subVectors(Rn,An),Ji.subVectors(En,Rn);let e=[0,-Fi.z,Fi.y,0,-Bi.z,Bi.y,0,-Ji.z,Ji.y,Fi.z,0,-Fi.x,Bi.z,0,-Bi.x,Ji.z,0,-Ji.x,-Fi.y,Fi.x,0,-Bi.y,Bi.x,0,-Ji.y,Ji.x,0];return!!za(e,En,An,Rn,Fr)&&(Br.crossVectors(Fi,Bi),e=[Br.x,Br.y,Br.z],za(e,En,An,Rn,Fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(ri).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Ei=[new A,new A,new A,new A,new A,new A,new A,new A],ri=new A,Or=new fi,En=new A,An=new A,Rn=new A,Fi=new A,Bi=new A,Ji=new A,ir=new A,Fr=new A,Br=new A,$i=new A,pd=[1,0,0,0,1,0,0,0,1];function za(t,e,i,n,r){for(let s=0,a=t.length-3;s<=a;s+=3){$i.fromArray(t,s);let o=r.x*Math.abs($i.x)+r.y*Math.abs($i.y)+r.z*Math.abs($i.z),l=e.dot($i),c=i.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xe=new A,zr=new rt,md=0;class Ci extends Li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:md++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?nl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ed(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):id(t,this.array)}}class As extends Ci{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Rs extends Ci{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ct extends Ci{constructor(t,e,i){super(new Float32Array(t),e,i)}}var fd=new fi,nr=new A,Ga=new A;class gi{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):fd.setFromPoints(t).getCenter(i);let n=0;for(let r=0,s=t.length;r<s;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=.5*(i-this.radius);this.center.addScaledVector(nr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Ga)),this.expandByPoint(nr.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var gd=0,Xe=new Ot,Ha=new Ce,Cn=new A,Be=new fi,rr=new fi,oi=new A,Gr=new A,Hr=new A;class he extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($u(t)?Rs:As)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,i){return Xe.makeTranslation(t,e,i),this.applyMatrix4(Xe),this}scale(t,e,i){return Xe.makeScale(t,e,i),this.applyMatrix4(Xe),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cn).negate(),this.translate(Cn.x,Cn.y,Cn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let s=t[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ct(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(Gr.addVectors(this.boundingBox.min,Be.min),Hr.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(Gr),this.boundingBox.expandByPoint(Hr)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(t){let i=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){let a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gr.addVectors(Be.min,rr.min),Hr.addVectors(Be.max,rr.max),Be.expandByPoint(Gr),Be.expandByPoint(Hr)):(Be.expandByPoint(rr.min),Be.expandByPoint(rr.max))}Be.getCenter(i);let n=0;for(let r=0,s=t.count;r<s;r++)oi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(oi));if(e)for(let r=0,s=e.length;r<s;r++){let a=e[r],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)oi.fromBufferAttribute(a,l),o&&(Cn.fromBufferAttribute(t,l),oi.add(Cn)),n=Math.max(n,i.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let{position:i,normal:n,uv:r}=e,s=this.getAttribute("tangent");s!==void 0&&s.count===i.count||(s=new Ci(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let a=[],o=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new A,o[R]=new A;let c=new A,h=new A,d=new A,u=new rt,p=new rt,m=new rt,v=new A,_=new A;function g(R,N,G){l[R]=l[N]=l[G]=1,c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,N),d.fromBufferAttribute(i,G),u.fromBufferAttribute(r,R),p.fromBufferAttribute(r,N),m.fromBufferAttribute(r,G),h.sub(c),d.sub(c),p.sub(u),m.sub(u);let O=1/(p.x*m.y-m.x*p.y);isFinite(O)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(O),_.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(O),a[R].add(v),a[N].add(v),a[G].add(v),o[R].add(_),o[N].add(_),o[G].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,N=S.length;R<N;++R){let G=S[R],{start:O,count:H}=G;for(let Q=O,q=Math.min(t.count,O+H);Q<q;Q+=3)g(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let x=new A,b=new A,E=new A,w=new A;function L(R){E.fromBufferAttribute(n,R),w.copy(E);let N=a[R];x.copy(N),x.sub(E.multiplyScalar(E.dot(N))).normalize(),x.lengthSq()===0&&(Math.abs(w.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(w,x).normalize()),b.crossVectors(w,N);let G=b.dot(o[R])<0?-1:1;s.setXYZW(R,x.x,x.y,x.z,G)}for(let R=0,N=i.count;R<N;++R)l[R]&&L(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ci(new Float32Array(3*e.count),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let n=new A,r=new A,s=new A,a=new A,o=new A,l=new A,c=new A,h=new A;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),m=t.getX(d+1),v=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),c.subVectors(s,r),h.subVectors(n,r),c.cross(h),a.fromBufferAttribute(i,p),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),a.add(c),o.add(c),l.add(c),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),s.fromBufferAttribute(e,d+2),c.subVectors(s,r),h.subVectors(n,r),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,p=0;for(let m=0,v=o.length;m<v;m++){u=a.isInterleavedBufferAttribute?o[m]*a.data.stride+a.offset:o[m]*c;for(let _=0;_<c;_++)d[p++]=l[u++]}return new Ci(d,c,h)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new he,i=this.index.array,n=this.attributes;for(let a in n){let o=t(n[a],i);e.setAttribute(a,o)}let r=this.morphAttributes;for(let a in r){let o=[],l=r[a];for(let c=0,h=l.length;c<h;c++){let d=t(l[c],i);o.push(d)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,o=s.length;a<o;a++){let l=s[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(t[l]=o[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let l=i[o];t.data.attributes[o]=l.toJSON(t.data)}let n={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(t.data))}c.length>0&&(n[o]=c,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],h=r[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let l=0,c=s.length;l<c;l++){let h=s[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var n_=new A;var Wa=new A,_d=new A,vd=new Ft;class ci{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Wa.subVectors(i,e).cross(_d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Wa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(s<0||s>1)?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||vd.getNormalMatrix(t),n=this.coplanarPoint(Wa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var xd=0;class un extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i:Lt(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(r){let s=[];for(let a in r){let o=r[a];delete o.metadata,s.push(o)}return s}if(i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map((r)=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData),e){let r=n(t.textures),s=n(t.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map((i)=>new ci().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}var r_=new A,s_=new A,a_=new A,o_=new rt,l_=new rt,c_=new Ot,h_=new A,u_=new A,d_=new A,p_=new rt,m_=new rt,f_=new rt;var g_=new A,__=new A;var Ai=new A,ka=new A,Wr=new A,kr=new A;class zn{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ka.copy(t).add(e).multiplyScalar(.5),Wr.copy(e).sub(t).normalize(),kr.copy(this.origin).sub(ka);let r=.5*t.distanceTo(e),s=-this.direction.dot(Wr),a=kr.dot(this.direction),o=-kr.dot(Wr),l=kr.lengthSq(),c=Math.abs(1-s*s),h,d,u,p;if(c>0)if(h=s*o-a,d=s*a-o,p=r*c,h>=0)if(d>=-p)if(d<=p){let m=1/c;h*=m,d*=m,u=h*(h+s*d+2*a)+d*(s*h+d+2*o)+l}else d=r,h=Math.max(0,-(s*d+a)),u=-h*h+d*(d+2*o)+l;else d=-r,h=Math.max(0,-(s*d+a)),u=-h*h+d*(d+2*o)+l;else d<=-p?(h=Math.max(0,-(-s*r+a)),d=h>0?-r:Math.min(Math.max(-r,-o),r),u=-h*h+d*(d+2*o)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-o),r),u=d*(d+2*o)+l):(h=Math.max(0,-(s*r+a)),d=h>0?r:Math.min(Math.max(-r,-o),r),u=-h*h+d*(d+2*o)+l);else d=s>0?-r:r,h=Math.max(0,-(s*d+a)),u=-h*h+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(ka).addScaledVector(Wr,d),u}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let i=Ai.dot(this.direction),n=Ai.dot(Ai)-i*i,r=t.radius*t.radius;if(n>r)return null;let s=Math.sqrt(r-n),a=i-s,o=i+s;return o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;return t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,s,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),c>=0?(r=(t.min.y-d.y)*c,s=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,s=(t.min.y-d.y)*c),i>s||r>n?null:((r>i||isNaN(i))&&(i=r),(s<n||isNaN(n))&&(n=s),h>=0?(a=(t.min.z-d.z)*h,o=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,o=(t.min.z-d.z)*h),i>o||a>n?null:((a>i||i!=i)&&(i=a),(o<n||n!=n)&&(n=o),n<0?null:this.at(i>=0?i:n,e)))}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,i,n,r){let s=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=t.x-s.x,d=t.y-s.y,u=t.z-s.z,p=e.x-s.x,m=e.y-s.y,v=e.z-s.z,_=i.x-s.x,g=i.y-s.y,S=i.z-s.z,x=Math.abs(o),b=Math.abs(l),E=Math.abs(c),w,L,R,N,G,O,H,Q,q,nt,k,D;if(x>=b&&x>=E?(R=o,O=h,q=p,D=_,o>=0?(w=l,L=c,N=d,G=u,H=m,Q=v,nt=g,k=S):(w=c,L=l,N=u,G=d,H=v,Q=m,nt=S,k=g)):b>=E?(R=l,O=d,q=m,D=g,l>=0?(w=c,L=o,N=u,G=h,H=v,Q=p,nt=S,k=_):(w=o,L=c,N=h,G=u,H=p,Q=v,nt=_,k=S)):(R=c,O=u,q=v,D=S,c>=0?(w=o,L=l,N=h,G=d,H=p,Q=m,nt=_,k=g):(w=l,L=o,N=d,G=h,H=m,Q=p,nt=g,k=_)),R===0)return null;let J=w/R,vt=L/R,pt=N-J*O,et=G-vt*O,st=H-J*q,wt=Q-vt*q,ft=nt-J*D,ct=k-vt*D,at=ft*wt-ct*st,Pt=pt*ct-et*ft,bt=st*et-wt*pt;if(n){if(at<0||Pt<0||bt<0)return null}else if((at<0||Pt<0||bt<0)&&(at>0||Pt>0||bt>0))return null;let Rt=at+Pt+bt;if(Rt===0)return null;let it=1/R*(at*O+Pt*q+bt*D);return(Rt>0?it<0:it>0)?null:this.at(it/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gn extends un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var yc=new Ot,Ki=new zn,Vr=new gi,Mc=new A,Xr=new A,jr=new A,qr=new A,Sc=new A,bc=new A,Tc=new A,Yr=new rt,Zr=new rt,Jr=new rt,Va=new Qt,$r=new Qt,wc=new A,Kr=new A;class Le extends Ce{constructor(t=new he,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],s=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){$r.setScalar(0);for(let l=0,c=s.length;l<c;l++){let h=o[l];h!==0&&(Va.fromBufferAttribute(s[l],e),a?$r.addScaledVector(Va,h):$r.addScaledVector(Va.sub(i),h))}i.add($r)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),Vr.containsPoint(Ki.origin)===!1){if(Ki.intersectSphere(Vr,Mc)===null)return;if(Ki.origin.distanceToSquared(Mc)>(t.far-t.near)**2)return}yc.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(yc),i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1||this._computeIntersections(t,e,Ki)}}_computeIntersections(t,e,i){let n,r=this.geometry,s=this.material,a=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,{groups:d,drawRange:u}=r;if(a!==null)if(Array.isArray(s))for(let p=0,m=d.length;p<m;p++){let v=d[p],_=s[v.materialIndex];for(let g=Math.max(v.start,u.start),S=Math.min(a.count,Math.min(v.start+v.count,u.start+u.count));g<S;g+=3)n=Qr(this,_,t,i,l,c,h,a.getX(g),a.getX(g+1),a.getX(g+2)),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=v.materialIndex,e.push(n))}else for(let p=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);p<m;p+=3)n=Qr(this,s,t,i,l,c,h,a.getX(p),a.getX(p+1),a.getX(p+2)),n&&(n.faceIndex=Math.floor(p/3),e.push(n));else if(o!==void 0)if(Array.isArray(s))for(let p=0,m=d.length;p<m;p++){let v=d[p],_=s[v.materialIndex];for(let g=Math.max(v.start,u.start),S=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));g<S;g+=3)n=Qr(this,_,t,i,l,c,h,g,g+1,g+2),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=v.materialIndex,e.push(n))}else for(let p=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);p<m;p+=3)n=Qr(this,s,t,i,l,c,h,p,p+1,p+2),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}function yd(t,e,i,n,r,s,a,o){let l;if(l=e.side===1?n.intersectTriangle(a,s,r,!0,o):n.intersectTriangle(r,s,a,e.side===0,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(t.matrixWorld);let c=i.ray.origin.distanceTo(Kr);return c<i.near||c>i.far?null:{distance:c,point:Kr.clone(),object:t}}function Qr(t,e,i,n,r,s,a,o,l,c){t.getVertexAttribute("position",o,Xr),t.getVertexAttribute("position",l,jr),t.getVertexAttribute("position",c,qr);let h=yd(t,e,i,n,Xr,jr,qr,wc);if(h){let d=new A;hi.getBarycoord(wc,Xr,jr,qr,d),r&&(t.getVertexAttribute("uv",o,Yr),t.getVertexAttribute("uv",l,Zr),t.getVertexAttribute("uv",c,Jr),h.uv=new rt().addScaledVector(Yr,d.x).addScaledVector(Zr,d.y).addScaledVector(Jr,d.z)),s&&(t.getVertexAttribute("uv1",o,Yr),t.getVertexAttribute("uv1",l,Zr),t.getVertexAttribute("uv1",c,Jr),h.uv1=new rt().addScaledVector(Yr,d.x).addScaledVector(Zr,d.y).addScaledVector(Jr,d.z)),a&&(t.getVertexAttribute("normal",o,Sc),t.getVertexAttribute("normal",l,bc),t.getVertexAttribute("normal",c,Tc),h.normal=new A().addScaledVector(Sc,d.x).addScaledVector(bc,d.y).addScaledVector(Tc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new A,materialIndex:0};hi.getNormal(Xr,jr,qr,u.normal),h.face=u,h.barycoord=d}return h}var v_=new Qt,x_=new Qt,y_=new Qt,M_=new Qt,S_=new Qt,b_=new A,T_=new gi,w_=new Ot,E_=new zn;class ol extends Ee{constructor(t=null,e=1,i=1,n,r,s,a,o,l=1003,c=1003,h,d){super(null,s,a,o,l,c,n,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var A_=new Ot,R_=new Ot;var C_=new Ot,I_=new Ot;var P_=new fi,L_=new Ot,N_=new Le,D_=new gi;var Qi=new gi,Md=new rt(.5,.5),ts=new A;class Hi{constructor(t=new ci,e=new ci,i=new ci,n=new ci,r=new ci,s=new ci){this.planes=[t,e,i,n,r,s]}set(t,e,i,n,r,s){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(s),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){let n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],p=r[8],m=r[9],v=r[10],_=r[11],g=r[12],S=r[13],x=r[14],b=r[15];if(n[0].setComponents(l-s,u-c,_-p,b-g).normalize(),n[1].setComponents(l+s,u+c,_+p,b+g).normalize(),n[2].setComponents(l+a,u+h,_+m,b+S).normalize(),n[3].setComponents(l-a,u-h,_-m,b-S).normalize(),i)n[4].setComponents(o,d,v,x).normalize(),n[5].setComponents(l-o,u-d,_-v,b-x).normalize();else if(n[4].setComponents(l-o,u-d,_-v,b-x).normalize(),e===2e3)n[5].setComponents(l+o,u+d,_+v,b+x).normalize();else{if(e!==2001)throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);n[5].setComponents(o,d,v,x).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=Md.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ts.x=n.normal.x>0?t.max.x:t.min.x,ts.y=n.normal.y>0?t.max.y:t.min.y,ts.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ts)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Ec=new Ot;class vr{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Ec.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Hi),i[n].setFromProjectionMatrix(Ec,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Hi),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new vr().copy(this)}}class kh{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,n){let r=this.pool,s=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];s.push(a),this.index++,a.start=t,a.count=e,a.z=i,a.index=n}reset(){this.list.length=0,this.index=0}}var U_=new Ot,O_=new Dt(1,1,1),F_=new Hi,B_=new vr,z_=new fi,G_=new gi,H_=new A,W_=new A,k_=new A,V_=new A,X_=new kh,j_=new Le;var q_=new A,Y_=new A,Z_=new Ot,J_=new zn,$_=new gi,K_=new A,Q_=new A;var tv=new A,ev=new A;var iv=new Ot,nv=new zn,rv=new gi,sv=new A;class Cs extends Ee{constructor(t=[],e=301,i,n,r,s,a,o,l,c){super(t,e,i,n,r,s,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vi extends Ee{constructor(t,e,i=1014,n,r,s,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:h},n,r,s,a,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Is extends Vi{constructor(t,e=1014,i=301,n,r,s=1003,a=1003,o,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,n,r,s,a,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Ps extends Ee{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class dn extends he{constructor(t=1,e=1,i=1,n=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:s};let a=this;n=Math.floor(n),r=Math.floor(r),s=Math.floor(s);let o=[],l=[],c=[],h=[],d=0,u=0;function p(m,v,_,g,S,x,b,E,w,L,R){let N=x/w,G=b/L,O=x/2,H=b/2,Q=E/2,q=w+1,nt=L+1,k=0,D=0,J=new A;for(let vt=0;vt<nt;vt++){let pt=vt*G-H;for(let et=0;et<q;et++){let st=et*N-O;J[m]=st*g,J[v]=pt*S,J[_]=Q,l.push(J.x,J.y,J.z),J[m]=0,J[v]=0,J[_]=E>0?1:-1,c.push(J.x,J.y,J.z),h.push(et/w),h.push(1-vt/L),k+=1}}for(let vt=0;vt<L;vt++)for(let pt=0;pt<w;pt++){let et=d+pt+q*vt,st=d+pt+q*(vt+1),wt=d+(pt+1)+q*(vt+1),ft=d+(pt+1)+q*vt;o.push(et,st,ft),o.push(st,wt,ft),D+=6}a.addGroup(u,D,R),u+=D,d+=k}p("z","y","x",-1,-1,i,e,t,s,r,0),p("z","y","x",1,-1,i,e,-t,s,r,1),p("x","z","y",1,1,t,i,e,n,s,2),p("x","z","y",1,-1,t,i,-e,n,s,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(o),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ls extends he{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let s=[],a=[],o=[],l=[],c=e/2,h=Math.PI/2*t,d=e,u=2*h+d,p=2*i+r,m=n+1,v=new A,_=new A;for(let g=0;g<=p;g++){let S=0,x=0,b=0,E=0;if(g<=i){let R=g/i,N=R*Math.PI/2;x=-c-t*Math.cos(N),b=t*Math.sin(N),E=-t*Math.cos(N),S=R*h}else if(g<=i+r){let R=(g-i)/r;x=R*e-c,b=t,E=0,S=h+R*d}else{let R=(g-i-r)/i,N=R*Math.PI/2;x=c+t*Math.sin(N),b=t*Math.cos(N),E=t*Math.sin(N),S=h+d+R*h}let w=Math.max(0,Math.min(1,S/u)),L=0;g===0?L=-.5/n:g===p&&(L=.5/n);for(let R=0;R<=n;R++){let N=R/n,G=N*Math.PI*2,O=Math.sin(G),H=Math.cos(G);_.x=-b*H,_.y=x,_.z=b*O,a.push(_.x,_.y,_.z),v.set(-b*H,E,b*O),v.normalize(),o.push(v.x,v.y,v.z),l.push(N+L,w)}if(g>0){let R=(g-1)*m;for(let N=0;N<n;N++){let G=R+N,O=R+N+1,H=g*m+N,Q=g*m+N+1;s.push(G,O,H),s.push(O,Q,H)}}}this.setIndex(s),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(o,3)),this.setAttribute("uv",new Ct(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class xr extends he{constructor(t=1,e=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],s=[],a=[],o=[],l=new A,c=new rt;s.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let u=i+h/e*n;l.x=t*Math.cos(u),l.y=t*Math.sin(u),s.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,o.push(c.x,c.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class yr extends he{constructor(t=1,e=1,i=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o};let l=this;n=Math.floor(n),r=Math.floor(r);let c=[],h=[],d=[],u=[],p=0,m=[],v=i/2,_=0;function g(S){let x=p,b=new rt,E=new A,w=0,L=S===!0?t:e,R=S===!0?1:-1;for(let G=1;G<=n;G++)h.push(0,v*R,0),d.push(0,R,0),u.push(.5,.5),p++;let N=p;for(let G=0;G<=n;G++){let O=G/n*o+a,H=Math.cos(O),Q=Math.sin(O);E.x=L*Q,E.y=v*R,E.z=L*H,h.push(E.x,E.y,E.z),d.push(0,R,0),b.x=.5*H+.5,b.y=.5*Q*R+.5,u.push(b.x,b.y),p++}for(let G=0;G<n;G++){let O=x+G,H=N+G;S===!0?c.push(H,H+1,O):c.push(H+1,H,O),w+=3}l.addGroup(_,w,S===!0?1:2),_+=w}(function(){let S=new A,x=new A,b=0,E=(e-t)/i;for(let w=0;w<=r;w++){let L=[],R=w/r,N=R*(e-t)+t;for(let G=0;G<=n;G++){let O=G/n,H=O*o+a,Q=Math.sin(H),q=Math.cos(H);x.x=N*Q,x.y=-R*i+v,x.z=N*q,h.push(x.x,x.y,x.z),S.set(Q,E,q).normalize(),d.push(S.x,S.y,S.z),u.push(O,1-R),L.push(p++)}m.push(L)}for(let w=0;w<n;w++)for(let L=0;L<r;L++){let R=m[L][w],N=m[L+1][w],G=m[L+1][w+1],O=m[L][w+1];(t>0||L!==0)&&(c.push(R,N,O),b+=3),(e>0||L!==r-1)&&(c.push(N,G,O),b+=3)}l.addGroup(_,b,0),_+=b})(),s===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(c),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ns extends yr{constructor(t=1,e=1,i=32,n=1,r=!1,s=0,a=2*Math.PI){super(0,t,e,i,n,r,s,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(t){return new Ns(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xi extends he{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],s=[];function a(u,p,m,v){let _=v+1,g=[];for(let S=0;S<=_;S++){g[S]=[];let x=u.clone().lerp(m,S/_),b=p.clone().lerp(m,S/_),E=_-S;for(let w=0;w<=E;w++)g[S][w]=w===0&&S===_?x:x.clone().lerp(b,w/E)}for(let S=0;S<_;S++)for(let x=0;x<2*(_-S)-1;x++){let b=Math.floor(x/2);x%2==0?(o(g[S][b+1]),o(g[S+1][b]),o(g[S][b])):(o(g[S][b+1]),o(g[S+1][b+1]),o(g[S+1][b]))}}function o(u){r.push(u.x,u.y,u.z)}function l(u,p){let m=3*u;p.x=t[m+0],p.y=t[m+1],p.z=t[m+2]}function c(u,p,m,v){v<0&&u.x===1&&(s[p]=u.x-1),m.x===0&&m.z===0&&(s[p]=v/2/Math.PI+.5)}function h(u){return Math.atan2(u.z,-u.x)}function d(u){return Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))}(function(u){let p=new A,m=new A,v=new A;for(let _=0;_<e.length;_+=3)l(e[_+0],p),l(e[_+1],m),l(e[_+2],v),a(p,m,v,u)})(n),function(u){let p=new A;for(let m=0;m<r.length;m+=3)p.x=r[m+0],p.y=r[m+1],p.z=r[m+2],p.normalize().multiplyScalar(u),r[m+0]=p.x,r[m+1]=p.y,r[m+2]=p.z}(i),function(){let u=new A;for(let p=0;p<r.length;p+=3){u.x=r[p+0],u.y=r[p+1],u.z=r[p+2];let m=h(u)/2/Math.PI+.5,v=d(u)/Math.PI+.5;s.push(m,1-v)}(function(){let p=new A,m=new A,v=new A,_=new A,g=new rt,S=new rt,x=new rt;for(let b=0,E=0;b<r.length;b+=9,E+=6){p.set(r[b+0],r[b+1],r[b+2]),m.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),g.set(s[E+0],s[E+1]),S.set(s[E+2],s[E+3]),x.set(s[E+4],s[E+5]),_.copy(p).add(m).add(v).divideScalar(3);let w=h(_);c(g,E+0,p,w),c(S,E+2,m,w),c(x,E+4,v,w)}})(),function(){for(let p=0;p<s.length;p+=6){let m=s[p+0],v=s[p+2],_=s[p+4],g=Math.max(m,v,_),S=Math.min(m,v,_);g>.9&&S<.1&&(m<.2&&(s[p+0]+=1),v<.2&&(s[p+2]+=1),_<.2&&(s[p+4]+=1))}}()}(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.vertices,t.indices,t.radius,t.detail)}}class Ds extends Xi{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ds(t.radius,t.detail)}}var es=new A,is=new A,Xa=new A,ns=new hi;class ll extends he{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(hs*e),s=t.getIndex(),a=t.getAttribute("position"),o=s?s.count:a.count,l=[0,0,0],c=["a","b","c"],h=[,,,],d=new Map,u=[];for(let p=0;p<o;p+=3){s?(l[0]=s.getX(p),l[1]=s.getX(p+1),l[2]=s.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:m,b:v,c:_}=ns;if(m.fromBufferAttribute(a,l[0]),v.fromBufferAttribute(a,l[1]),_.fromBufferAttribute(a,l[2]),ns.getNormal(Xa),h[0]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,h[1]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,h[2]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let g=0;g<3;g++){let S=(g+1)%3,x=h[g],b=h[S],E=ns[c[g]],w=ns[c[S]],L=`${x}_${b}`,R=`${b}_${x}`,N=d.get(R);N?(Xa.dot(N.normal)<=r&&(u.push(E.x,E.y,E.z),u.push(w.x,w.y,w.z)),d.set(R,null)):d.has(L)||d.set(L,{index0:l[g],index1:l[S],normal:Xa.clone()})}}for(let p of d.values())if(p){let{index0:m,index1:v}=p;es.fromBufferAttribute(a,m),is.fromBufferAttribute(a,v),u.push(es.x,es.y,es.z),u.push(is.x,is.y,is.z)}this.setAttribute("position",new Ct(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Je{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Lt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)i=this.getPoint(s/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,s;s=e||t*i[r-1];let a,o=0,l=r-1;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),a=i[n]-s,a<0)o=n+1;else{if(!(a>0)){l=n;break}l=n-1}if(n=l,i[n]===s)return n/(r-1);let c=i[n];return(n+(s-c)/(i[n+1]-c))/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let s=this.getPoint(n),a=this.getPoint(r),o=e||(s.isVector2?new rt:new A);return o.copy(a).sub(s).normalize(),o}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new A,n=[],r=[],s=[],a=new A,o=new Ot;for(let u=0;u<=t;u++){let p=u/t;n[u]=this.getTangentAt(p,new A)}r[0]=new A,s[0]=new A;let l=Number.MAX_VALUE,c=Math.abs(n[0].x),h=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),s[0].crossVectors(n[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),s[u]=s[u-1].clone(),a.crossVectors(n[u-1],n[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ht(n[u-1].dot(n[u]),-1,1));r[u].applyMatrix4(o.makeRotationAxis(a,p))}s[u].crossVectors(n[u],r[u])}if(e===!0){let u=Math.acos(Ht(r[0].dot(r[t]),-1,1));u/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(n[p],u*p)),s[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Mr extends Je{constructor(t=0,e=0,i=1,n=1,r=0,s=2*Math.PI,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(t,e=new rt){let i=e,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=s?0:n),this.aClockwise!==!0||s||(r===n?r=-n:r-=n);let a=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return i.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class cl extends Mr{constructor(t,e,i,n,r,s){super(t,e,i,i,n,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function hl(){let t=0,e=0,i=0,n=0;function r(s,a,o,l){t=s,e=o,i=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,r(a,o,u,p)},calc:function(s){let a=s*s;return t+e*s+i*a+n*(a*s)}}}var Ac=new A,Rc=new A,ja=new hl,qa=new hl,Ya=new hl;class Us extends Je{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){let i=e,n=this.points,r=n.length,s=(r-(this.closed?0:1))*t,a,o,l=Math.floor(s),c=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1),this.closed||l>0?a=n[(l-1)%r]:(Rc.subVectors(n[0],n[1]).add(n[0]),a=Rc);let h=n[l%r],d=n[(l+1)%r];if(this.closed||l+2<r?o=n[(l+2)%r]:(Ac.subVectors(n[r-1],n[r-2]).add(n[r-1]),o=Ac),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(a.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(o),u);m<1e-4&&(m=1),p<1e-4&&(p=m),v<1e-4&&(v=m),ja.initNonuniformCatmullRom(a.x,h.x,d.x,o.x,p,m,v),qa.initNonuniformCatmullRom(a.y,h.y,d.y,o.y,p,m,v),Ya.initNonuniformCatmullRom(a.z,h.z,d.z,o.z,p,m,v)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(a.x,h.x,d.x,o.x,this.tension),qa.initCatmullRom(a.y,h.y,d.y,o.y,this.tension),Ya.initCatmullRom(a.z,h.z,d.z,o.z,this.tension));return i.set(ja.calc(c),qa.calc(c),Ya.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Cc(t,e,i,n,r){let s=.5*(n-e),a=.5*(r-i),o=t*t;return(2*i-2*n+s+a)*(t*o)+(-3*i+3*n-2*s-a)*o+s*t+i}function Sd(t,e){let i=1-t;return i*i*e}function bd(t,e){return 2*(1-t)*t*e}function Td(t,e){return t*t*e}function ar(t,e,i,n){return Sd(t,e)+bd(t,i)+Td(t,n)}function wd(t,e){let i=1-t;return i*i*i*e}function Ed(t,e){let i=1-t;return 3*i*i*t*e}function Ad(t,e){return 3*(1-t)*t*t*e}function Rd(t,e){return t*t*t*e}function or(t,e,i,n,r){return wd(t,e)+Ed(t,i)+Ad(t,n)+Rd(t,r)}class Os extends Je{constructor(t=new rt,e=new rt,i=new rt,n=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new rt){let i=e,n=this.v0,r=this.v1,s=this.v2,a=this.v3;return i.set(or(t,n.x,r.x,s.x,a.x),or(t,n.y,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ul extends Je{constructor(t=new A,e=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new A){let i=e,n=this.v0,r=this.v1,s=this.v2,a=this.v3;return i.set(or(t,n.x,r.x,s.x,a.x),or(t,n.y,r.y,s.y,a.y),or(t,n.z,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fs extends Je{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dl extends Je{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bs extends Je{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,n=this.v0,r=this.v1,s=this.v2;return i.set(ar(t,n.x,r.x,s.x),ar(t,n.y,r.y,s.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zs extends Je{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,n=this.v0,r=this.v1,s=this.v2;return i.set(ar(t,n.x,r.x,s.x),ar(t,n.y,r.y,s.y),ar(t,n.z,r.z,s.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gs extends Je{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,n=this.points,r=(n.length-1)*t,s=Math.floor(r),a=r-s,o=n[s===0?s:s-1],l=n[s],c=n[s>n.length-2?n.length-1:s+1],h=n[s>n.length-3?n.length-1:s+2];return i.set(Cc(a,o.x,l.x,c.x,h.x),Cc(a,o.y,l.y,c.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new rt().fromArray(n))}return this}}var ds=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:Us,CubicBezierCurve:Os,CubicBezierCurve3:ul,EllipseCurve:Mr,LineCurve:Fs,LineCurve3:dl,QuadraticBezierCurve:Bs,QuadraticBezierCurve3:zs,SplineCurve:Gs});class pl extends Je{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ds[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let s=n[r]-i,a=this.curves[r],o=a.getLength(),l=o===0?0:1-s/o;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let s=r[n],a=s.isEllipseCurve?2*t:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,o=s.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new ds[n.type]().fromJSON(n))}return this.cacheLengths=null,this}}class ps extends pl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Fs(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Bs(this.currentPoint.clone(),new rt(t,e),new rt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,s){let a=new Os(this.currentPoint.clone(),new rt(t,e),new rt(i,n),new rt(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Gs(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,s){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,i,n,r,s),this}absarc(t,e,i,n,r,s){return this.absellipse(t,e,i,i,n,r,s),this}ellipse(t,e,i,n,r,s,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,i,n,r,s,a,o),this}absellipse(t,e,i,n,r,s,a,o){let l=new Mr(t,e,i,n,r,s,a,o);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Hs extends ps{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new ps().fromJSON(n))}return this}}function Cd(t,e,i=2){let n=e&&e.length,r=n?e[0]*i:t.length,s=Vh(t,0,r,i,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Dd(t,e,s,i)),t.length>80*i){o=t[0],l=t[1];let h=o,d=l;for(let u=i;u<r;u+=i){let p=t[u],m=t[u+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return cr(s,a,i,o,l,c,0),a}function Vh(t,e,i,n,r){let s;if(r===Xd(t,e,i,n)>0)for(let a=e;a<i;a+=n)s=Ic(a/n|0,t[a],t[a+1],s);else for(let a=i-n;a>=e;a-=n)s=Ic(a/n|0,t[a],t[a+1],s);return s&&Nn(s,s.next)&&(ur(s),s=s.next),s}function nn(t,e){if(!t)return t;e||(e=t);let i,n=t;do if(i=!1,n.steiner||!Nn(n,n.next)&&me(n.prev,n,n.next)!==0)n=n.next;else{if(ur(n),n=e=n.prev,n===n.next)break;i=!0}while(i||n!==e);return e}function cr(t,e,i,n,r,s,a){if(!t)return;!a&&s&&zd(t,n,r,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?Pd(t,n,r,s):Id(t))e.push(l.i,t.i,c.i),ur(t),t=c.next,o=c.next;else if((t=c)===o){a?a===1?cr(t=Ld(nn(t),e),e,i,n,r,s,2):a===2&&Nd(t,e,i,n,r,s):cr(nn(t),e,i,n,r,s,1);break}}}function Id(t){let e=t.prev,i=t,n=t.next;if(me(e,i,n)>=0)return!1;let r=e.x,s=i.x,a=n.x,o=e.y,l=i.y,c=n.y,h=Math.min(r,s,a),d=Math.min(o,l,c),u=Math.max(r,s,a),p=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&sr(r,o,s,l,a,c,m.x,m.y)&&me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pd(t,e,i,n){let r=t.prev,s=t,a=t.next;if(me(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,u=a.y,p=Math.min(o,l,c),m=Math.min(h,d,u),v=Math.max(o,l,c),_=Math.max(h,d,u),g=Ja(p,m,e,i,n),S=Ja(v,_,e,i,n),{prevZ:x,nextZ:b}=t;for(;x&&x.z>=g&&b&&b.z<=S;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=_&&x!==r&&x!==a&&sr(o,h,l,d,c,u,x.x,x.y)&&me(x.prev,x,x.next)>=0)return!1;if(x=x.prevZ,b.x>=p&&b.x<=v&&b.y>=m&&b.y<=_&&b!==r&&b!==a&&sr(o,h,l,d,c,u,b.x,b.y)&&me(b.prev,b,b.next)>=0)return!1;b=b.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=_&&x!==r&&x!==a&&sr(o,h,l,d,c,u,x.x,x.y)&&me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=S;){if(b.x>=p&&b.x<=v&&b.y>=m&&b.y<=_&&b!==r&&b!==a&&sr(o,h,l,d,c,u,b.x,b.y)&&me(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ld(t,e){let i=t;do{let n=i.prev,r=i.next.next;!Nn(n,r)&&jh(n,i,i.next,r)&&hr(n,r)&&hr(r,n)&&(e.push(n.i,i.i,r.i),ur(i),ur(i.next),i=t=r),i=i.next}while(i!==t);return nn(i)}function Nd(t,e,i,n,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wd(a,o)){let l=qh(a,o);return a=nn(a,a.next),l=nn(l,l.next),cr(a,e,i,n,r,s,0),void cr(l,e,i,n,r,s,0)}o=o.next}a=a.next}while(a!==t)}function Dd(t,e,i,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=Vh(t,e[s]*n,s<a-1?e[s+1]*n:t.length,n,!1);o===o.next&&(o.steiner=!0),r.push(Hd(o))}r.sort(Ud);for(let s=0;s<r.length;s++)i=Od(r[s],i);return i}function Ud(t,e){let i=t.x-e.x;if(i===0&&(i=t.y-e.y,i===0))i=(t.next.y-t.y)/(t.next.x-t.x)-(e.next.y-e.y)/(e.next.x-e.x);return i}function Od(t,e){let i=Fd(t,e);if(!i)return e;let n=qh(i,t);return nn(n,n.next),nn(i,i.next)}function Fd(t,e){let i=e,{x:n,y:r}=t,s,a=-1/0;if(Nn(t,i))return i;do{if(Nn(t,i.next))return i.next;if(r<=i.y&&r>=i.next.y&&i.next.y!==i.y){let d=i.x+(r-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=n&&d>a&&(a=d,s=i.x<i.next.x?i:i.next,d===n))return s}i=i.next}while(i!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;i=s;do{if(n>=i.x&&i.x>=l&&n!==i.x&&Xh(r<c?n:a,r,l,c,r<c?a:n,r,i.x,i.y)){let d=Math.abs(r-i.y)/(n-i.x);hr(i,t)&&(d<h||d===h&&(i.x>s.x||i.x===s.x&&Bd(s,i)))&&(s=i,h=d)}i=i.next}while(i!==o);return s}function Bd(t,e){return me(t.prev,t,e.prev)<0&&me(e.next,t,t.next)<0}function zd(t,e,i,n){let r=t;do r.z===0&&(r.z=Ja(r.x,r.y,e,i,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,Gd(r)}function Gd(t){let e,i=1;do{let n,r=t;t=null;let s=null;for(e=0;r;){e++;let a=r,o=0;for(let c=0;c<i&&(o++,a=a.nextZ,a);c++);let l=i;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||r.z<=a.z)?(n=r,r=r.nextZ,o--):(n=a,a=a.nextZ,l--),s?s.nextZ=n:t=n,n.prevZ=s,s=n;r=a}s.nextZ=null,i*=2}while(e>1);return t}function Ja(t,e,i,n,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-i)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Hd(t){let e=t,i=t;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==t);return i}function Xh(t,e,i,n,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(n-o)>=(i-a)*(e-o)&&(i-a)*(s-o)>=(r-a)*(n-o)}function sr(t,e,i,n,r,s,a,o){return!(t===a&&e===o)&&Xh(t,e,i,n,r,s,a,o)}function Wd(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!kd(t,e)&&(hr(t,e)&&hr(e,t)&&Vd(t,e)&&(me(t.prev,t,e.prev)||me(t,e.prev,e))||Nn(t,e)&&me(t.prev,t,t.next)>0&&me(e.prev,e,e.next)>0)}function me(t,e,i){return(e.y-t.y)*(i.x-e.x)-(e.x-t.x)*(i.y-e.y)}function Nn(t,e){return t.x===e.x&&t.y===e.y}function jh(t,e,i,n){let r=ss(me(t,e,i)),s=ss(me(t,e,n)),a=ss(me(i,n,t)),o=ss(me(i,n,e));return r!==s&&a!==o||(!(r!==0||!rs(t,i,e))||(!(s!==0||!rs(t,n,e))||(!(a!==0||!rs(i,t,n))||!(o!==0||!rs(i,e,n)))))}function rs(t,e,i){return e.x<=Math.max(t.x,i.x)&&e.x>=Math.min(t.x,i.x)&&e.y<=Math.max(t.y,i.y)&&e.y>=Math.min(t.y,i.y)}function ss(t){return t>0?1:t<0?-1:0}function kd(t,e){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==e.i&&i.next.i!==e.i&&jh(i,i.next,t,e))return!0;i=i.next}while(i!==t);return!1}function hr(t,e){return me(t.prev,t,t.next)<0?me(t,e,t.next)>=0&&me(t,t.prev,e)>=0:me(t,e,t.prev)<0||me(t,t.next,e)<0}function Vd(t,e){let i=t,n=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do i.y>s!=i.next.y>s&&i.next.y!==i.y&&r<(i.next.x-i.x)*(s-i.y)/(i.next.y-i.y)+i.x&&(n=!n),i=i.next;while(i!==t);return n}function qh(t,e){let i=$a(t.i,t.x,t.y),n=$a(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,i.next=r,r.prev=i,n.next=i,i.prev=n,s.next=n,n.prev=s,n}function Ic(t,e,i,n){let r=$a(t,e,i);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ur(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function $a(t,e,i){return{i:t,x:e,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xd(t,e,i,n){let r=0;for(let s=e,a=i-n;s<i;s+=n)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}class Yh{static triangulate(t,e,i=2){return Cd(t,e,i)}}class Ge{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return .5*i}static isClockWise(t){return Ge.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Pc(t),Lc(i,t);let s=t.length;e.forEach(Pc);for(let o=0;o<e.length;o++)n.push(s),s+=e[o].length,Lc(i,e[o]);let a=Yh.triangulate(i,n);for(let o=0;o<a.length;o+=3)r.push(a.slice(o,o+3));return r}}function Pc(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Lc(t,e){for(let i=0;i<e.length;i++)t.push(e[i].x),t.push(e[i].y)}class Ws extends he{constructor(t=new Hs([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,o=t.length;a<o;a++)s(t[a]);function s(a){let o=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled===void 0||e.bevelEnabled,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:jd,S,x,b,E,w,L=!1;if(_){S=_.getSpacedPoints(c),L=!0,d=!1;let it=!!_.isCatmullRomCurve3&&_.closed;x=_.computeFrenetFrames(c,it),b=new A,E=new A,w=new A}d||(v=0,u=0,p=0,m=0);let R=a.extractPoints(l),{shape:N,holes:G}=R;!Ge.isClockWise(N)&&(N=N.reverse());for(let it=0,lt=G.length;it<lt;it++){let ot=G[it];Ge.isClockWise(ot)&&(G[it]=ot.reverse())}function O(it){let ot=it[0];for(let P=1;P<=it.length;P++){let j=P%it.length,M=it[j],y=M.x-ot.x,I=M.y-ot.y,z=y*y+I*I,F=Math.max(Math.abs(M.x),Math.abs(M.y),Math.abs(ot.x),Math.abs(ot.y));z<=10000000000000001e-36*F*F?(it.splice(j,1),P--):ot=M}}O(N),G.forEach(O);let H=G.length,Q=N;for(let it=0;it<H;it++){let lt=G[it];N=N.concat(lt)}function q(it,lt,ot){return lt||It("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(lt,ot)}let nt=N.length;function k(it,lt,ot){let P,j,M,y=it.x-lt.x,I=it.y-lt.y,z=ot.x-it.x,F=ot.y-it.y,K=y*y+I*I,tt=y*F-I*z;if(Math.abs(tt)>Number.EPSILON){let C=Math.sqrt(K),Y=Math.sqrt(z*z+F*F),gt=lt.x-I/C,V=lt.y+y/C,At=((ot.x-F/Y-gt)*F-(ot.y+z/Y-V)*z)/(y*F-I*z);P=gt+y*At-it.x,j=V+I*At-it.y;let mt=P*P+j*j;if(mt<=2)return new rt(P,j);M=Math.sqrt(mt/2)}else{let C=!1;y>Number.EPSILON?z>Number.EPSILON&&(C=!0):y<-Number.EPSILON?z<-Number.EPSILON&&(C=!0):Math.sign(I)===Math.sign(F)&&(C=!0),C?(P=-I,j=y,M=Math.sqrt(K)):(P=y,j=I,M=Math.sqrt(K/2))}return new rt(P/M,j/M)}let D=[];for(let it=0,lt=Q.length,ot=lt-1,P=it+1;it<lt;it++,ot++,P++)ot===lt&&(ot=0),P===lt&&(P=0),D[it]=k(Q[it],Q[ot],Q[P]);let J=[],vt,pt,et=D.concat();for(let it=0,lt=H;it<lt;it++){let ot=G[it];vt=[];for(let P=0,j=ot.length,M=j-1,y=P+1;P<j;P++,M++,y++)M===j&&(M=0),y===j&&(y=0),vt[P]=k(ot[P],ot[M],ot[y]);J.push(vt),et=et.concat(vt)}if(v===0)pt=Ge.triangulateShape(Q,G);else{let it=[],lt=[];for(let ot=0;ot<v;ot++){let P=ot/v,j=u*Math.cos(P*Math.PI/2),M=p*Math.sin(P*Math.PI/2)+m;for(let y=0,I=Q.length;y<I;y++){let z=q(Q[y],D[y],M);ct(z.x,z.y,-j),P===0&&it.push(z)}for(let y=0,I=H;y<I;y++){let z=G[y];vt=J[y];let F=[];for(let K=0,tt=z.length;K<tt;K++){let C=q(z[K],vt[K],M);ct(C.x,C.y,-j),P===0&&F.push(C)}P===0&&lt.push(F)}}pt=Ge.triangulateShape(it,lt)}let st=pt.length,wt=p+m;for(let it=0;it<nt;it++){let lt=d?q(N[it],et[it],wt):N[it];L?(E.copy(x.normals[0]).multiplyScalar(lt.x),b.copy(x.binormals[0]).multiplyScalar(lt.y),w.copy(S[0]).add(E).add(b),ct(w.x,w.y,w.z)):ct(lt.x,lt.y,0)}for(let it=1;it<=c;it++)for(let lt=0;lt<nt;lt++){let ot=d?q(N[lt],et[lt],wt):N[lt];L?(E.copy(x.normals[it]).multiplyScalar(ot.x),b.copy(x.binormals[it]).multiplyScalar(ot.y),w.copy(S[it]).add(E).add(b),ct(w.x,w.y,w.z)):ct(ot.x,ot.y,h/c*it)}for(let it=v-1;it>=0;it--){let lt=it/v,ot=u*Math.cos(lt*Math.PI/2),P=p*Math.sin(lt*Math.PI/2)+m;for(let j=0,M=Q.length;j<M;j++){let y=q(Q[j],D[j],P);ct(y.x,y.y,h+ot)}for(let j=0,M=G.length;j<M;j++){let y=G[j];vt=J[j];for(let I=0,z=y.length;I<z;I++){let F=q(y[I],vt[I],P);L?ct(F.x,F.y+S[c-1].y,S[c-1].x+ot):ct(F.x,F.y,h+ot)}}}function ft(it,lt){let ot=it.length;for(;--ot>=0;){let P=ot,j=ot-1;j<0&&(j=it.length-1);for(let M=0,y=c+2*v;M<y;M++){let I=nt*M,z=nt*(M+1);Pt(lt+P+I,lt+j+I,lt+j+z,lt+P+z)}}}function ct(it,lt,ot){o.push(it),o.push(lt),o.push(ot)}function at(it,lt,ot){bt(it),bt(lt),bt(ot);let P=n.length/3,j=g.generateTopUV(i,n,P-3,P-2,P-1);Rt(j[0]),Rt(j[1]),Rt(j[2])}function Pt(it,lt,ot,P){bt(it),bt(lt),bt(P),bt(lt),bt(ot),bt(P);let j=n.length/3,M=g.generateSideWallUV(i,n,j-6,j-3,j-2,j-1);Rt(M[0]),Rt(M[1]),Rt(M[3]),Rt(M[1]),Rt(M[2]),Rt(M[3])}function bt(it){n.push(o[3*it+0]),n.push(o[3*it+1]),n.push(o[3*it+2])}function Rt(it){r.push(it.x),r.push(it.y)}(function(){let it=n.length/3;if(d){let lt=0,ot=nt*lt;for(let P=0;P<st;P++){let j=pt[P];at(j[2]+ot,j[1]+ot,j[0]+ot)}lt=c+2*v,ot=nt*lt;for(let P=0;P<st;P++){let j=pt[P];at(j[0]+ot,j[1]+ot,j[2]+ot)}}else{for(let lt=0;lt<st;lt++){let ot=pt[lt];at(ot[2],ot[1],ot[0])}for(let lt=0;lt<st;lt++){let ot=pt[lt];at(ot[0]+nt*c,ot[1]+nt*c,ot[2]+nt*c)}}i.addGroup(it,n.length/3-it,0)})(),function(){let it=n.length/3,lt=0;ft(Q,lt),lt+=Q.length;for(let ot=0,P=G.length;ot<P;ot++){let j=G[ot];ft(j,lt),lt+=j.length}i.addGroup(it,n.length/3-it,1)}()}this.setAttribute("position",new Ct(n,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return qd(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let i=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ds[n.type]().fromJSON(n)),new Ws(i,t.options)}}var jd={generateTopUV:function(t,e,i,n,r){let s=e[3*i],a=e[3*i+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new rt(s,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(t,e,i,n,r,s){let a=e[3*i],o=e[3*i+1],l=e[3*i+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*r],p=e[3*r+1],m=e[3*r+2],v=e[3*s],_=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-d),new rt(u,1-m),new rt(v,1-g)]:[new rt(o,1-l),new rt(h,1-d),new rt(p,1-m),new rt(_,1-g)]}};function qd(t,e,i){if(i.shapes=[],Array.isArray(t))for(let n=0,r=t.length;n<r;n++){let s=t[n];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},e),e.extrudePath!==void 0&&(i.options.extrudePath=e.extrudePath.toJSON()),i}class Hn extends Xi{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hn(t.radius,t.detail)}}class ks extends he{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ht(n,0,2*Math.PI);let r=[],s=[],a=[],o=[],l=[],c=1/e,h=new A,d=new rt,u=new A,p=new A,m=new A,v=0,_=0;for(let g=0;g<=t.length-1;g++)switch(g){case 0:v=t[g+1].x-t[g].x,_=t[g+1].y-t[g].y,u.x=1*_,u.y=-v,u.z=0*_,m.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case t.length-1:m.normalize(),o.push(m.x,m.y,m.z);break;default:v=t[g+1].x-t[g].x,_=t[g+1].y-t[g].y,u.x=1*_,u.y=-v,u.z=0*_,p.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),o.push(u.x,u.y,u.z),m.copy(p)}for(let g=0;g<=e;g++){let S=i+g*c*n,x=Math.sin(S),b=Math.cos(S);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*x,h.y=t[E].y,h.z=t[E].x*b,s.push(h.x,h.y,h.z),d.x=g/e,d.y=E/(t.length-1),a.push(d.x,d.y);let w=o[3*E+0]*x,L=o[3*E+1],R=o[3*E+0]*b;l.push(w,L,R)}}for(let g=0;g<e;g++)for(let S=0;S<t.length-1;S++){let x=S+g*t.length,b=x,E=x+t.length,w=x+t.length+1,L=x+1;r.push(b,E,L),r.push(w,L,E)}this.setIndex(r),this.setAttribute("position",new Ct(s,3)),this.setAttribute("uv",new Ct(a,2)),this.setAttribute("normal",new Ct(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.points,t.segments,t.phiStart,t.phiLength)}}class Vs extends Xi{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vs(t.radius,t.detail)}}class Wn extends he{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,s=e/2,a=Math.floor(i),o=Math.floor(n),l=a+1,c=o+1,h=t/a,d=e/o,u=[],p=[],m=[],v=[];for(let _=0;_<c;_++){let g=_*d-s;for(let S=0;S<l;S++){let x=S*h-r;p.push(x,-g,0),m.push(0,0,1),v.push(S/a),v.push(1-_/o)}}for(let _=0;_<o;_++)for(let g=0;g<a;g++){let S=g+l*_,x=g+l*(_+1),b=g+1+l*(_+1),E=g+1+l*_;u.push(S,x,E),u.push(x,b,E)}this.setIndex(u),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(m,3)),this.setAttribute("uv",new Ct(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xs extends he{constructor(t=.5,e=1,i=32,n=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:s},i=Math.max(3,i);let a=[],o=[],l=[],c=[],h=t,d=(e-t)/(n=Math.max(1,n)),u=new A,p=new rt;for(let m=0;m<=n;m++){for(let v=0;v<=i;v++){let _=r+v/i*s;u.x=h*Math.cos(_),u.y=h*Math.sin(_),o.push(u.x,u.y,u.z),l.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,c.push(p.x,p.y)}h+=d}for(let m=0;m<n;m++){let v=m*(i+1);for(let _=0;_<i;_++){let g=_+v,S=g,x=g+i+1,b=g+i+2,E=g+1;a.push(S,x,E),a.push(x,b,E)}}this.setIndex(a),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class js extends he{constructor(t=new Hs([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],s=[],a=0,o=0;if(Array.isArray(t)===!1)l(t);else for(let c=0;c<t.length;c++)l(t[c]),this.addGroup(a,o,c),a+=o,o=0;function l(c){let h=n.length/3,d=c.extractPoints(e),{shape:u,holes:p}=d;Ge.isClockWise(u)===!1&&(u=u.reverse());for(let v=0,_=p.length;v<_;v++){let g=p[v];Ge.isClockWise(g)===!0&&(p[v]=g.reverse())}let m=Ge.triangulateShape(u,p);for(let v=0,_=p.length;v<_;v++){let g=p[v];u=u.concat(g)}for(let v=0,_=u.length;v<_;v++){let g=u[v];n.push(g.x,g.y,0),r.push(0,0,1),s.push(g.x,g.y)}for(let v=0,_=m.length;v<_;v++){let g=m[v],S=g[0]+h,x=g[1]+h,b=g[2]+h;i.push(S,x,b),o+=3}}this.setIndex(i),this.setAttribute("position",new Ct(n,3)),this.setAttribute("normal",new Ct(r,3)),this.setAttribute("uv",new Ct(s,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return Yd(this.parameters.shapes,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let s=e[t.shapes[n]];i.push(s)}return new js(i,t.curveSegments)}}function Yd(t,e){if(e.shapes=[],Array.isArray(t))for(let i=0,n=t.length;i<n;i++){let r=t[i];e.shapes.push(r.uuid)}else e.shapes.push(t.uuid);return e}class qs extends he{constructor(t=1,e=32,i=16,n=0,r=2*Math.PI,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let o=Math.min(s+a,Math.PI),l=0,c=[],h=new A,d=new A,u=[],p=[],m=[],v=[];for(let _=0;_<=i;_++){let g=[],S=_/i,x=s+S*a,b=t*Math.cos(x),E=Math.sqrt(t*t-b*b),w=0;_===0&&s===0?w=.5/e:_===i&&o===Math.PI&&(w=-.5/e);for(let L=0;L<=e;L++){let R=L/e,N=n+R*r;h.x=-E*Math.cos(N),h.y=b,h.z=E*Math.sin(N),p.push(h.x,h.y,h.z),d.copy(h).normalize(),m.push(d.x,d.y,d.z),v.push(R+w,1-S),g.push(l++)}c.push(g)}for(let _=0;_<i;_++)for(let g=0;g<e;g++){let S=c[_][g+1],x=c[_][g],b=c[_+1][g],E=c[_+1][g+1];(_!==0||s>0)&&u.push(S,x,E),(_!==i-1||o<Math.PI)&&u.push(x,b,E)}this.setIndex(u),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(m,3)),this.setAttribute("uv",new Ct(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ys extends Xi{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ys(t.radius,t.detail)}}class Zs extends he{constructor(t=1,e=.4,i=12,n=48,r=2*Math.PI,s=0,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:s,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],d=new A,u=new A,p=new A;for(let m=0;m<=i;m++){let v=s+m/i*a;for(let _=0;_<=n;_++){let g=_/n*r;u.x=(t+e*Math.cos(v))*Math.cos(g),u.y=(t+e*Math.cos(v))*Math.sin(g),u.z=e*Math.sin(v),l.push(u.x,u.y,u.z),d.x=t*Math.cos(g),d.y=t*Math.sin(g),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(_/n),h.push(m/i)}}for(let m=1;m<=i;m++)for(let v=1;v<=n;v++){let _=(n+1)*m+v-1,g=(n+1)*(m-1)+v-1,S=(n+1)*(m-1)+v,x=(n+1)*m+v;o.push(_,g,x),o.push(g,S,x)}this.setIndex(o),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Js extends he{constructor(t=1,e=.4,i=64,n=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:r,q:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new A,d=new A,u=new A,p=new A,m=new A,v=new A,_=new A;for(let S=0;S<=i;++S){let x=S/i*r*Math.PI*2;g(x,r,s,t,u),g(x+.01,r,s,t,p),v.subVectors(p,u),_.addVectors(p,u),m.crossVectors(v,_),_.crossVectors(m,v),m.normalize(),_.normalize();for(let b=0;b<=n;++b){let E=b/n*Math.PI*2,w=-e*Math.cos(E),L=e*Math.sin(E);h.x=u.x+(w*_.x+L*m.x),h.y=u.y+(w*_.y+L*m.y),h.z=u.z+(w*_.z+L*m.z),o.push(h.x,h.y,h.z),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(S/i),c.push(b/n)}}for(let S=1;S<=i;S++)for(let x=1;x<=n;x++){let b=(n+1)*(S-1)+(x-1),E=(n+1)*S+(x-1),w=(n+1)*S+x,L=(n+1)*(S-1)+x;a.push(b,E,L),a.push(E,w,L)}function g(S,x,b,E,w){let L=Math.cos(S),R=Math.sin(S),N=b/x*S,G=Math.cos(N);w.x=E*(2+G)*.5*L,w.y=E*(2+G)*R*.5,w.z=E*Math.sin(N)*.5}this.setIndex(a),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class $s extends he{constructor(t=new zs(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new A,o=new A,l=new rt,c=new A,h=[],d=[],u=[],p=[];function m(v){c=t.getPointAt(v/e,c);let _=s.normals[v],g=s.binormals[v];for(let S=0;S<=n;S++){let x=S/n*Math.PI*2,b=Math.sin(x),E=-Math.cos(x);o.x=E*_.x+b*g.x,o.y=E*_.y+b*g.y,o.z=E*_.z+b*g.z,o.normalize(),d.push(o.x,o.y,o.z),a.x=c.x+i*o.x,a.y=c.y+i*o.y,a.z=c.z+i*o.z,h.push(a.x,a.y,a.z)}}(function(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),function(){for(let v=0;v<=e;v++)for(let _=0;_<=n;_++)l.x=v/e,l.y=_/n,u.push(l.x,l.y)}(),function(){for(let v=1;v<=e;v++)for(let _=1;_<=n;_++){let g=(n+1)*(v-1)+(_-1),S=(n+1)*v+(_-1),x=(n+1)*v+_,b=(n+1)*(v-1)+_;p.push(g,S,b),p.push(S,x,b)}}()})(),this.setIndex(p),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new $s(new ds[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ml extends he{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,n=new A,r=new A;if(t.index!==null){let s=t.attributes.position,{index:a,groups:o}=t;o.length===0&&(o=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,c=o.length;l<c;++l){let h=o[l],{start:d,count:u}=h;for(let p=d,m=Math.min(a.count,d+u);p<m;p+=3)for(let v=0;v<3;v++){let _=a.getX(p+v),g=a.getX(p+(v+1)%3);n.fromBufferAttribute(s,_),r.fromBufferAttribute(s,g),Nc(n,r,i)===!0&&(e.push(n.x,n.y,n.z),e.push(r.x,r.y,r.z))}}}else{let s=t.attributes.position;for(let a=0,o=s.count/3;a<o;a++)for(let l=0;l<3;l++){let c=3*a+l,h=3*a+(l+1)%3;n.fromBufferAttribute(s,c),r.fromBufferAttribute(s,h),Nc(n,r,i)===!0&&(e.push(n.x,n.y,n.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ct(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Nc(t,e,i){let n=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return i.has(n)!==!0&&i.has(r)!==!0&&(i.add(n),i.add(r),!0)}var av=Object.freeze({__proto__:null,BoxGeometry:dn,CapsuleGeometry:Ls,CircleGeometry:xr,ConeGeometry:Ns,CylinderGeometry:yr,DodecahedronGeometry:Ds,EdgesGeometry:ll,ExtrudeGeometry:Ws,IcosahedronGeometry:Hn,LatheGeometry:ks,OctahedronGeometry:Vs,PlaneGeometry:Wn,PolyhedronGeometry:Xi,RingGeometry:Xs,ShapeGeometry:js,SphereGeometry:qs,TetrahedronGeometry:Ys,TorusGeometry:Zs,TorusKnotGeometry:Js,TubeGeometry:$s,WireframeGeometry:ml});function pn(t){let e={};for(let i in t){e[i]={};for(let n in t[i]){let r=t[i][n];if(Dc(r))r.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][n]=null):e[i][n]=r.clone();else if(Array.isArray(r))if(Dc(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[i][n]=s}else e[i][n]=r.slice();else e[i][n]=r}}return e}function Ae(t){let e={};for(let i=0;i<t.length;i++){let n=pn(t[i]);for(let r in n)e[r]=n[r]}return e}function Dc(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Zd(t){let e=[];for(let i=0;i<t.length;i++)e.push(t[i].clone());return e}function fl(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Zt.workingColorSpace}var Zh={clone:pn,merge:Ae},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ni extends un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pn(t.uniforms),this.uniformsGroups=Zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Dt().setHex(n.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new A().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class gl extends Ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ks extends un{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _l extends un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vl extends un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function In(t,e){return t&&t.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t):t}function as(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class mn{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let s;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}s=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(n=r,r=e[--i-1],t>=r)break t}s=i,i=0;break e}break i}for(;i<s;){let a=i+s>>>1;t<e[a]?s=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let s=0;s!==n;++s)e[s]=i[r+s];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class xl extends mn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,s=t+1,a=n[r],o=n[s];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:r=t,a=2*e-i;break;case 2402:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:s=t,o=2*i-e;break;case 2402:s=1,o=i+n[1]-n[0];break;default:s=t-1,o=e}let l=.5*(i-e),c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-i),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(t,e,i,n){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(n-e),m=p*p,v=m*p,_=-d*v+2*d*m-d*p,g=(1+d)*v+(-1.5-2*d)*m+(-.5+d)*p+1,S=(-1-u)*v+(1.5+u)*m+.5*p,x=u*v-u*m;for(let b=0;b!==a;++b)r[b]=_*s[c+b]+g*s[l+b]+S*s[o+b]+x*s[h+b];return r}}class yl extends mn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(i-e)/(n-e),h=1-c;for(let d=0;d!==a;++d)r[d]=s[l+d]*h+s[o+d]*c;return r}}class Ml extends mn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}}class Sl extends mn{interpolate_(t,e,i,n){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(i-e)/(n-e),m=1-p;for(let v=0;v!==a;++v)r[v]=s[l+v]*m+s[o+v]*p;return r}let d=2*a,u=t-1;for(let p=0;p!==a;++p){let m=s[l+p],v=s[o+p],_=u*d+2*p,g=h[_],S=h[_+1],x=t*d+2*p,b=c[x],E=c[x+1],w=Qd(i,e,g,b,n);r[p]=Jh(w,m,S,E,v)}return r}}function Jh(t,e,i,n,r){let s=1-t;return s*s*s*e+3*s*s*t*i+3*s*t*t*n+t*t*t*r}function Kd(t,e,i,n,r){let s=1-t;return 3*s*s*(i-e)+6*s*t*(n-i)+3*t*t*(r-n)}function Qd(t,e,i,n,r){let s=(t-e)/(r-e);for(let a=0;a<8;a++){let o=Jh(s,e,i,n,r)-t;if(Math.abs(o)<1e-10)break;let l=Kd(s,e,i,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}class je{constructor(t,e,i,n){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=In(e,this.TimeBufferType),this.values=In(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:In(t.times,Array),values:In(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),as(t.settings)&&(i.settings={inTangents:In(t.settings.inTangents,Array),outTangents:In(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw Error(i);this.setInterpolation(this.DefaultInterpolation)}return Lt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;as(this.settings)&&(Uc(this.settings.inTangents,t),Uc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;as(this.settings)&&(Oc(this.settings.inTangents,t),Oc(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,s=n-1;for(;r!==n&&i[r]<t;)++r;for(;s!==-1&&i[s]>e;)--s;if(++s,r!==0||s!==n){r>=s&&(s=Math.max(s,1),r=s-1);let a=this.getValueSize();this.times=i.slice(r,s),this.values=this.values.slice(r*a,s*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let a=0;a!==r;a++){let o=i[a];if(typeof o=="number"&&isNaN(o)){It("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(s!==null&&s>o){It("KeyframeTrack: Out of order keys.",this,a,o,s),t=!1;break}s=o}if(n!==void 0&&Qu(n))for(let a=0,o=n.length;a!==o;++a){let l=n[a];if(isNaN(l)){It("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===2302,r=t.length-1,s=1;for(let a=1;a<r;++a){let o=!1,l=t[a];if(l!==t[a+1]&&(a!==1||l!==t[0]))if(n)o=!0;else{let c=a*i,h=c-i,d=c+i;for(let u=0;u!==i;++u){let p=e[c+u];if(p!==e[h+u]||p!==e[d+u]){o=!0;break}}}if(o){if(a!==s){t[s]=t[a];let c=a*i,h=s*i;for(let d=0;d!==i;++d)e[h+d]=e[c+d]}++s}}if(r>0){t[s]=t[r];for(let a=r*i,o=s*i,l=0;l!==i;++l)e[o+l]=e[a+l];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);return i.createInterpolant=this.createInterpolant,as(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Uc(t,e){for(let i=0,n=t.length;i!==n;i+=2)t[i]+=e}function Oc(t,e){for(let i=0,n=t.length;i!==n;i+=2)t[i]*=e}je.prototype.ValueTypeName="",je.prototype.TimeBufferType=Float32Array,je.prototype.ValueBufferType=Float32Array,je.prototype.DefaultInterpolation=2301;class tn extends je{constructor(t,e,i){super(t,e,i)}}tn.prototype.ValueTypeName="bool",tn.prototype.ValueBufferType=Array,tn.prototype.DefaultInterpolation=2300,tn.prototype.InterpolantFactoryMethodLinear=void 0,tn.prototype.InterpolantFactoryMethodSmooth=void 0;class bl extends je{constructor(t,e,i,n){super(t,e,i,n)}}bl.prototype.ValueTypeName="color";class Tl extends je{constructor(t,e,i,n){super(t,e,i,n)}}Tl.prototype.ValueTypeName="number";class wl extends mn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=(i-e)/(n-e),l=t*a;for(let c=l+a;l!==c;l+=4)Re.slerpFlat(r,0,s,l-a,s,l,o);return r}}class ms extends je{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}}ms.prototype.ValueTypeName="quaternion",ms.prototype.InterpolantFactoryMethodSmooth=void 0;class en extends je{constructor(t,e,i){super(t,e,i)}}en.prototype.ValueTypeName="string",en.prototype.ValueBufferType=Array,en.prototype.DefaultInterpolation=2300,en.prototype.InterpolantFactoryMethodLinear=void 0,en.prototype.InterpolantFactoryMethodSmooth=void 0;class El extends je{constructor(t,e,i,n){super(t,e,i,n)}}El.prototype.ValueTypeName="vector";class Al{constructor(t,e,i){let n=this,r,s=!1,a=0,o=0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,s===!1&&n.onStart!==void 0&&n.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),r?r(c):c},this.setURLModifier=function(c){return r=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],p=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}var $h=new Al;class Rl{constructor(t){this.manager=t!==void 0?t:$h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Qs extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class ta extends Qs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var Za=new Ot,Fc=new A,Bc=new A;class Cl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fc),Bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Za.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Za,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,s=n?n.z/r.x:1,a=n?n.w/r.y:1,o=n?n.x/r.x:0,l=n?n.y/r.y:0;t.coordinateSystem===2001||t.reversedDepth?e.set(.5*s,0,0,.5*s+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*s,0,0,.5*s+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var os=new A,ls=new Re,li=new A;class Sr extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(os,ls,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(os,ls,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(os,ls,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(os,ls,li.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}}var zi=new A,zc=new rt,Gc=new rt;class ze extends Sr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*us*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*hs*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*us*Math.atan(Math.tan(.5*hs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,zc,Gc),e.subVectors(Gc,zc)}setViewOffset(t,e,i,n,r,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*hs*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=s;r+=s.offsetX*n/o,e-=s.offsetY*i/l,n*=s.width/o,i*=s.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class br extends Sr{constructor(t=-1,e=1,i=1,n=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,s=i+t,a=n+e,o=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kh extends Cl{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tr extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Kh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var ov=new Ot,lv=new Ot,cv=new Ot;class wr extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ze(-90,1,t,e);n.layers=this.layers,this.add(n);let r=new ze(-90,1,t,e);r.layers=this.layers,this.add(r);let s=new ze(-90,1,t,e);s.layers=this.layers,this.add(s);let a=new ze(-90,1,t,e);a.layers=this.layers,this.add(a);let o=new ze(-90,1,t,e);o.layers=this.layers,this.add(o);let l=new ze(-90,1,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,s,a,o]=e;for(let l of e)this.remove(l);if(t===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(t!==2001)throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,s,a,o,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(i,0,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,2,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=m,t.setRenderTarget(i,5,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Il extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var hv=new A,uv=new Re,dv=new A,pv=new A,mv=new A;var fv=new A,gv=new Re,_v=new A,vv=new A;var tp=new RegExp("[\\[\\]\\.:\\/]","g"),Pl="[^\\[\\]\\.:\\/]",ep="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",ip=/((?:WC+[\/:])*)/.source.replace("WC",Pl),np=/(WCOD+)?/.source.replace("WCOD",ep),rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pl),sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pl),ap=new RegExp("^"+ip+np+rp+sp+"$"),op=["material","materials","bones","map"],cs=["__proto__","constructor","prototype"];class Qh{constructor(t,e,i){let n=i||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class ee{constructor(t,e,i){this.path=e,this.parsedPath=i||ee.parseTrackName(e),this.node=ee.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new ee.Composite(t,e,i):new ee(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tp,"")}static parseTrackName(t){let e=ap.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);op.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let s=0;s<r.length;s++){let a=r[s];if(a.name===e||a.uuid===e)return a;let o=i(a.children);if(o)return o}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:i,propertyName:n,propertyIndex:r}=e;if(t||(t=ee.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void Lt("PropertyBinding: No target node found for track: "+this.path+".");if(cs.includes(i)||cs.includes(e.objectIndex)||cs.includes(n)||cs.includes(r))return void It("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material)return void It("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void It("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[i]===void 0)return void It("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[i]}if(l!==void 0){if(t[l]===void 0)return void It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[l]}}let s=t[n];if(s===void 0)return void It("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+n+" but it wasn't found.",t);let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry)return void It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(s[r]===void 0)return void It("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ee.Composite=Qh,ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray],ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xv=new Float32Array(1);var yv=new Ot;class tu{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}}var Mv=new rt;var Sv=new A,bv=new A,Tv=new A,wv=new A,Ev=new A,Av=new A,Rv=new A;var Cv=new A;var Iv=new A,Pv=new Ot,Lv=new Ot;var Nv=new A,Dv=new Dt,Uv=new Dt;var Ov=new A,Fv=new A,Bv=new A;var zv=new A,Gv=new Sr;var Hv=new fi;var Wv=new A;var kv=lp();function lp(){let t=new ArrayBuffer(4),e=new Float32Array(t),i=new Uint32Array(t),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:i,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Ll(t,e,i,n){let r=cp(n);switch(i){case 1021:return t*e;case 1028:case 1029:return t*e/r.components*r.byteLength;case 1030:case 1031:return t*e*2/r.components*r.byteLength;case 1022:return t*e*3/r.components*r.byteLength;case 1023:case 1033:return t*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8}throw Error(`Unable to determine texture byte length for ${i} format.`)}function cp(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yu(){let t=null,e=!1,i=null,n=null;function r(s,a){n=t.requestAnimationFrame(r),i(s,a)}return{start:function(){e!==!0&&i!==null&&t!==null&&(n=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){i=s},setContext:function(s){t=s}}}function hp(t){let e=new WeakMap;function i(n,r){return n.start-r.start}return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),e.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=e.get(n);r&&(t.deleteBuffer(r.buffer),e.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let a=e.get(n);return void((!a||a.version<n.version)&&e.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}let s=e.get(n);if(s===void 0)e.set(n,function(a,o){let{array:l,usage:c}=a,h=l.byteLength,d=t.createBuffer(),u;if(t.bindBuffer(o,d),t.bufferData(o,l,c),a.onUploadCallback(),l instanceof Float32Array)u=t.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=t.HALF_FLOAT;else if(l instanceof Uint16Array)u=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=t.SHORT;else if(l instanceof Uint32Array)u=t.UNSIGNED_INT;else if(l instanceof Int32Array)u=t.INT;else if(l instanceof Int8Array)u=t.BYTE;else if(l instanceof Uint8Array)u=t.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);u=t.UNSIGNED_BYTE}return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}(n,r));else if(s.version<n.version){if(s.size!==n.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,o,l){let{array:c,updateRanges:h}=o;if(t.bindBuffer(l,a),h.length===0)t.bufferSubData(l,0,c);else{h.sort(i);let d=0;for(let u=1;u<h.length;u++){let p=h[d],m=h[u];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++d,h[d]=m)}h.length=d+1;for(let u=0,p=h.length;u<p;u++){let m=h[u];t.bufferSubData(l,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}o.clearUpdateRanges()}o.onUploadCallback()})(s.buffer,n,r),s.version=n.version}}}}var up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_p=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,wp=`#ifdef USE_BUMPMAP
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dp=`#define PI 3.141592653589793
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
} // validated`,Up=`vec3 transformedNormal = objectNormal;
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
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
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
}`,Kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,em=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,im=`#ifdef USE_ANISOTROPY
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
#endif`,nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,om=`PhysicalMaterial material;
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
#endif`,lm=`uniform sampler2D dfgLUT;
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
}`,cm=`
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,Mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tm=`#if defined( USE_MORPHCOLORS )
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
#endif`,wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zm=`float getShadowMask() {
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,tf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ef=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sf=`#ifdef USE_TRANSMISSION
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
#endif`,af=`#ifdef USE_TRANSMISSION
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
#endif`,of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,df=`uniform sampler2D t2D;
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
}`,pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mf=`uniform float backgroundBlurriness;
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
}`,ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`#include <common>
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
}`,vf=`#if DEPTH_PACKING == 3200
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
}`,xf=`#define DISTANCE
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
}`,yf=`#define DISTANCE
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
}`,Mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bf=`uniform float scale;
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
}`,Tf=`uniform vec3 diffuse;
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
}`,wf=`#include <common>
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
}`,Ef=`uniform vec3 diffuse;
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
}`,Af=`#define LAMBERT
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
}`,Rf=`#define LAMBERT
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
}`,Cf=`#define MATCAP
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
}`,If=`#define MATCAP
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
}`,Pf=`#define NORMAL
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
}`,Lf=`#define NORMAL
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
}`,Nf=`#define PHONG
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
}`,Df=`#define PHONG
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
}`,Uf=`#define STANDARD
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
}`,Of=`#define STANDARD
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
}`,Ff=`#define TOON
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
}`,Bf=`#define TOON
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
}`,zf=`uniform float size;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Hf=`#include <common>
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
}`,Wf=`uniform vec3 color;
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
}`,kf=`uniform float rotation;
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
}`,Vf=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:up,alphahash_pars_fragment:dp,alphamap_fragment:pp,alphamap_pars_fragment:mp,alphatest_fragment:fp,alphatest_pars_fragment:gp,aomap_fragment:_p,aomap_pars_fragment:vp,batching_pars_vertex:xp,batching_vertex:yp,begin_vertex:Mp,beginnormal_vertex:Sp,bsdfs:bp,iridescence_fragment:Tp,bumpmap_pars_fragment:wp,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Rp,clipping_planes_vertex:Cp,color_fragment:Ip,color_pars_fragment:Pp,color_pars_vertex:Lp,color_vertex:Np,common:Dp,defaultnormal_vertex:Up,displacementmap_pars_vertex:Op,displacementmap_vertex:Fp,emissivemap_fragment:Bp,emissivemap_pars_fragment:zp,colorspace_fragment:Gp,colorspace_pars_fragment:Hp,envmap_fragment:Wp,envmap_common_pars_fragment:kp,envmap_pars_fragment:Vp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:im,envmap_vertex:jp,fog_vertex:qp,fog_pars_vertex:Yp,fog_fragment:Zp,fog_pars_fragment:Jp,gradientmap_pars_fragment:$p,lightmap_pars_fragment:Kp,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:tm,lights_pars_begin:em,lights_toon_fragment:nm,lights_toon_pars_fragment:rm,lights_phong_fragment:sm,lights_phong_pars_fragment:am,lights_physical_fragment:om,lights_physical_pars_fragment:lm,lights_fragment_begin:cm,lights_fragment_maps:hm,lights_fragment_end:um,lightprobes_pars_fragment:dm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:fm,logdepthbuf_vertex:gm,map_fragment:_m,map_pars_fragment:vm,map_particle_fragment:xm,map_particle_pars_fragment:ym,metalnessmap_fragment:Mm,metalnessmap_pars_fragment:Sm,morphinstance_vertex:bm,morphcolor_vertex:Tm,morphnormal_vertex:wm,morphtarget_pars_vertex:Em,morphtarget_vertex:Am,normal_fragment_begin:Rm,normal_fragment_maps:Cm,normal_pars_fragment:Im,normal_pars_vertex:Pm,normal_vertex:Lm,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Um,clearcoat_pars_fragment:Om,iridescence_pars_fragment:Fm,opaque_fragment:Bm,packing:zm,premultiplied_alpha_fragment:Gm,project_vertex:Hm,dithering_fragment:Wm,dithering_pars_fragment:km,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Xm,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:qm,shadowmap_vertex:Ym,shadowmask_pars_fragment:Zm,skinbase_vertex:Jm,skinning_pars_vertex:$m,skinning_vertex:Km,skinnormal_vertex:Qm,specularmap_fragment:tf,specularmap_pars_fragment:ef,tonemapping_fragment:nf,tonemapping_pars_fragment:rf,transmission_fragment:sf,transmission_pars_fragment:af,uv_pars_fragment:of,uv_pars_vertex:lf,uv_vertex:cf,worldpos_vertex:hf,background_vert:uf,background_frag:df,backgroundCube_vert:pf,backgroundCube_frag:mf,cube_vert:ff,cube_frag:gf,depth_vert:_f,depth_frag:vf,distance_vert:xf,distance_frag:yf,equirect_vert:Mf,equirect_frag:Sf,linedashed_vert:bf,linedashed_frag:Tf,meshbasic_vert:wf,meshbasic_frag:Ef,meshlambert_vert:Af,meshlambert_frag:Rf,meshmatcap_vert:Cf,meshmatcap_frag:If,meshnormal_vert:Pf,meshnormal_frag:Lf,meshphong_vert:Nf,meshphong_frag:Df,meshphysical_vert:Uf,meshphysical_frag:Of,meshtoon_vert:Ff,meshtoon_frag:Bf,points_vert:zf,points_frag:Gf,shadow_vert:Hf,shadow_frag:Wf,sprite_vert:kf,sprite_frag:Vf};class sa extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Cs(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new dn(5,5,5),r=new Ni({name:"CubemapFromEquirect",uniforms:pn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ie,blending:sn});r.uniforms.tEquirect.value=e;let s=new Le(n,r),a=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Ye),new wr(1,10,this).update(t,s),e.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,i,n);t.setRenderTarget(r)}}class Ol{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wr(1,10,null),this._boxMesh=new Le(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===an||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let s=t.width>>e;t.viewport.set(0,0,s,s),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function na(t,e,i){return new sa(t,{minFilter:Fn,generateMipmaps:e,type:mi,colorSpace:Zo,depthBuffer:i})}function kn(t,e,i){return new Ni({name:t,uniforms:e,vertexShader:Gt.cube_vert,fragmentShader:i,side:Ie,blending:sn,depthTest:!1,depthWrite:!1})}function eu(t){return kn(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function iu(t){return kn(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}class Mu{constructor(t){this._cubeMapGenerator=new Ol(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=9*e-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,s=Math.min(Math.max(bs(6/r),16),256),a=Math.min(2*s,256),o=2/a,l=2/s,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&((i=na(s,!1,!1)).texture.minFilter=Ye);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xf());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=s>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===an||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,n=Math.min(Math.max(bs(i),256),512);return this._sourceTarget!==null&&this._sourceTarget.width!==n&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=na(n,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Xf(){return kn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var dt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},vi={basic:{uniforms:Ae([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ae([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ae([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ae([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ae([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ae([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ae([dt.points,dt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ae([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ae([dt.common,dt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ae([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ae([dt.sprite,dt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:Ae([dt.common,dt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:Ae([dt.lights,dt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};vi.physical={uniforms:Ae([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var ea={r:0,b:0,g:0},jf=new Ot,Su=new Ft;function qf(t,e,i,n,r,s){let a=new Dt(0),o,l,c=r===!0?0:1,h=null,d=0,u=null,p=new WeakMap,m=null;function v(g){let S=g.isScene===!0?g.background:null;if(S&&S.isTexture){let x=S.mapping;S=(x===an||x===Wi||x===pr||x===mr)&&g.backgroundBlurriness>0&&S.isPMREMTexture===!1?function(b){let E=b.background,w=p.get(b);w===void 0&&(w={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){w.texture.removeEventListener("dispose",w.onTextureDispose),w.texture=null,w.renderTarget.dispose(),w.renderTarget=null}},p.set(b,w));let L=b.backgroundBlurriness;if(w.texture!==E||w.version!==E.pmremVersion||w.blurriness!==L){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Mu(t)),w.renderTarget=m.fromTexture(E,L,w.renderTarget),w.texture!==E&&(w.texture!==null&&w.texture.removeEventListener("dispose",w.onTextureDispose),E.addEventListener("dispose",w.onTextureDispose),w.texture=E),w.version=E.pmremVersion,w.blurriness=L}return w.renderTarget.texture}(g):e.get(S)}return S}function _(g,S){g.getRGB(ea,fl(t)),i.buffers.color.setClear(ea.r,ea.g,ea.b,S,s)}return{getClearColor:function(){return a},setClearColor:function(g,S=1){a.set(g),c=S,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,_(a,c)},render:function(g){let S=!1,x=v(g);x===null?_(a,c):x&&x.isColor&&(_(x,1),S=!0);let b=t.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))},addToRenderList:function(g,S){let x=v(S);x&&x.isCubeTexture?(l===void 0&&(l=new Le(new dn(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:pn(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jf.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Su),l.material.toneMapped=Zt.getTransfer(x.colorSpace)!==se,h===x&&d===x.version&&u===t.toneMapping||(l.material.needsUpdate=!0,h=x,d=x.version,u=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new Le(new Wn(2,2),new Ni({name:"BackgroundMaterial",uniforms:pn(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=Zt.getTransfer(x.colorSpace)!==se,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),h===x&&d===x.version&&u===t.toneMapping||(o.material.needsUpdate=!0,h=x,d=x.version,u=t.toneMapping),o.layers.enableAll(),g.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Yf(t,e){let i=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(g){return t.bindVertexArray(g)}function l(g){return t.deleteVertexArray(g)}function c(g){let S=[],x=[],b=[];for(let E=0;E<i;E++)S[E]=0,x[E]=0,b[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:x,attributeDivisors:b,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let S=0,x=g.length;S<x;S++)g[S]=0}function d(g){u(g,0)}function u(g,S){let x=s.newAttributes,b=s.enabledAttributes,E=s.attributeDivisors;x[g]=1,b[g]===0&&(t.enableVertexAttribArray(g),b[g]=1),E[g]!==S&&(t.vertexAttribDivisor(g,S),E[g]=S)}function p(){let g=s.newAttributes,S=s.enabledAttributes;for(let x=0,b=S.length;x<b;x++)S[x]!==g[x]&&(t.disableVertexAttribArray(x),S[x]=0)}function m(g,S,x,b,E,w,L){L===!0?t.vertexAttribIPointer(g,S,x,E,w):t.vertexAttribPointer(g,S,x,b,E,w)}function v(){_(),a=!0,s!==r&&(s=r,o(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,S,x,b,E){let w=!1,L=function(R,N,G,O){let H=O.wireframe===!0,Q=n[N.id];Q===void 0&&(Q={},n[N.id]=Q);let q=R.isInstancedMesh===!0?R.id:0,nt=Q[q];nt===void 0&&(nt={},Q[q]=nt);let k=nt[G.id];k===void 0&&(k={},nt[G.id]=k);let D=k[H];return D===void 0&&(D=c(t.createVertexArray()),k[H]=D),D}(g,b,x,S);s!==L&&(s=L,o(s.object)),w=function(R,N,G,O){let H=s.attributes,Q=N.attributes,q=0,nt=G.getAttributes();for(let k in nt)if(nt[k].location>=0){let D=H[k],J=Q[k];if(J===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(J=R.instanceColor)),D===void 0)return!0;if(D.attribute!==J)return!0;if(J&&D.data!==J.data)return!0;q++}return s.attributesNum!==q||s.index!==O}(g,b,x,E),w&&function(R,N,G,O){let H={},Q=N.attributes,q=0,nt=G.getAttributes();for(let k in nt)if(nt[k].location>=0){let D=Q[k];D===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(D=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(D=R.instanceColor));let J={};J.attribute=D,D&&D.data&&(J.data=D.data),H[k]=J,q++}s.attributes=H,s.attributesNum=q,s.index=O}(g,b,x,E),E!==null&&e.update(E,t.ELEMENT_ARRAY_BUFFER),(w||a)&&(a=!1,function(R,N,G,O){h();let H=O.attributes,Q=G.getAttributes(),q=N.defaultAttributeValues;for(let nt in Q){let k=Q[nt];if(k.location>=0){let D=H[nt];if(D===void 0&&(nt==="instanceMatrix"&&R.instanceMatrix&&(D=R.instanceMatrix),nt==="instanceColor"&&R.instanceColor&&(D=R.instanceColor)),D!==void 0){let J=D.normalized,vt=D.itemSize,pt=e.get(D);if(pt===void 0)continue;let{buffer:et,type:st,bytesPerElement:wt}=pt,ft=st===t.INT||st===t.UNSIGNED_INT||D.gpuType===uo;if(D.isInterleavedBufferAttribute){let ct=D.data,at=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Pt=D.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let bt=0;bt<k.locationSize;bt++)u(k.location+bt,ct.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let bt=0;bt<k.locationSize;bt++)d(k.location+bt);t.bindBuffer(t.ARRAY_BUFFER,et);for(let bt=0;bt<k.locationSize;bt++)m(k.location+bt,vt/k.locationSize,st,J,at*wt,(Pt+vt/k.locationSize*bt)*wt,ft)}else{if(D.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)u(k.location+ct,D.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let ct=0;ct<k.locationSize;ct++)d(k.location+ct);t.bindBuffer(t.ARRAY_BUFFER,et);for(let ct=0;ct<k.locationSize;ct++)m(k.location+ct,vt/k.locationSize,st,J,vt*wt,vt/k.locationSize*ct*wt,ft)}}else if(q!==void 0){let J=q[nt];if(J!==void 0)switch(J.length){case 2:t.vertexAttrib2fv(k.location,J);break;case 3:t.vertexAttrib3fv(k.location,J);break;case 4:t.vertexAttrib4fv(k.location,J);break;default:t.vertexAttrib1fv(k.location,J)}}}}p()}(g,S,x,b),E!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))},reset:v,resetDefaultState:_,dispose:function(){v();for(let g in n){let S=n[g];for(let x in S){let b=S[x];for(let E in b){let w=b[E];for(let L in w)l(w[L].object),delete w[L];delete b[E]}}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let S=n[g.id];for(let x in S){let b=S[x];for(let E in b){let w=b[E];for(let L in w)l(w[L].object),delete w[L];delete b[E]}}delete n[g.id]},releaseStatesOfObject:function(g){for(let S in n){let x=n[S],b=g.isInstancedMesh===!0?g.id:0,E=x[b];if(E!==void 0){for(let w in E){let L=E[w];for(let R in L)l(L[R].object),delete L[R];delete E[w]}delete x[b],Object.keys(x).length===0&&delete n[S]}}},releaseStatesOfProgram:function(g){for(let S in n){let x=n[S];for(let b in x){let E=x[b];if(E[g.id]===void 0)continue;let w=E[g.id];for(let L in w)l(w[L].object),delete w[L];delete E[g.id]}}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function Zf(t,e,i){let n;this.setMode=function(r){n=r},this.render=function(r,s){t.drawArrays(n,r,s),i.update(s,n,1)},this.renderInstances=function(r,s,a){a!==0&&(t.drawArraysInstanced(n,r,s,a),i.update(s,n,a))},this.renderMultiDraw=function(r,s,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,s,0,a);let o=0;for(let l=0;l<a;l++)o+=s[l];i.update(o,n,1)}}function Jf(t,e,i,n){let r;function s(h){if(h==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=i.precision!==void 0?i.precision:"highp",o=s(a);o!==a&&(Lt("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=i.logarithmicDepthBuffer===!0&&l===!1;return i.reversedDepthBuffer===!0&&l===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&l===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(h){return h===Ii||n.convert(h)===t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let d=h===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==si&&h!==pi&&!d&&n.convert(h)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:t.getParameter(t.MAX_TEXTURE_SIZE),maxCubemapSize:t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:t.getParameter(t.MAX_VERTEX_ATTRIBS),maxVertexUniforms:t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:t.getParameter(t.MAX_VARYING_VECTORS),maxFragmentUniforms:t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:t.getParameter(t.MAX_SAMPLES),samples:t.getParameter(t.SAMPLES)}}function $f(t){let e=this,i=null,n=0,r=!1,s=!1,a=new ci,o=new Ft,l={value:null,needsUpdate:!1};function c(h,d,u,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=l.value,p!==!0||v===null){let _=u+4*m,g=d.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<_)&&(v=new Float32Array(_));for(let S=0,x=u;S!==m;++S,x+=4)a.copy(h[S]).applyMatrix4(g,o),a.normal.toArray(v,x),v[x+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||r;return r=d,n=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){i=c(h,d,0)},this.setState=function(h,d,u){let{clippingPlanes:p,clipIntersection:m,clipShadows:v}=h,_=t.get(h);if(!r||p===null||p.length===0||s&&!v)s?c(null):function(){l.value!==i&&(l.value=i,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let g=s?0:n,S=4*g,x=_.clippingState||null;l.value=x,x=c(p,d,S,u);for(let b=0;b!==S;++b)x[b]=i[b];_.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}Su.set(-1,0,0,0,1,0,0,0,1);var Kf=new A,Qf=new Dt;class ra{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ol(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:s=256,position:a=Kf}=r,o=this._renderer;this._setSize(s);let l=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:p}=o,m=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,m===null&&(t.background=o.getClearColor(Qf));let v=new wr(i,n,c);return v.position.copy(a),v.update(o,t),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=p,t.background=m,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(256,bs(t))}_fromTexture(t,e){t.mapping===an||t.mapping===Wi?this._setSize(t.image.length===0?256:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=na(t,!1,!1),i=Math.log2(t)-3;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=na(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tg(),this._integrationMaterial=eg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/16);for(let s=0;s<=i;s++){let a=ra.lodToRoughness(s,i);if(s>i-3)r.roughness.value=a,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let o=a>0?Math.log2(e)+.5*Math.log2(6/(256*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=o,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ig());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}}function tg(){return kn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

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
	`)}function eg(){return kn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function ig(){return kn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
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
	`)}function ng(t){let e=new WeakMap,i=new WeakMap,n=null;function r(o,l){return l===pr?o.mapping=an:l===mr&&(o.mapping=Wi),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=i.get(l);c!==void 0&&(i.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,d=h===pr||h===mr,u=h===an||h===Wi;if(d||u){let p=i.get(c),m=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return n===null&&(n=new ra(t)),p=d?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,i.set(c,p),p.texture;if(p!==void 0)return p.texture;{let v=c.image;return d&&v&&v.height>0||u&&v&&function(_){let g=0,S=6;for(let x=0;x<S;x++)_[x]!==void 0&&g++;return g===S}(v)?(n===null&&(n=new ra(t)),p=d?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,i.set(c,p),c.addEventListener("dispose",a),p.texture):null}}}return c}(o):function(c){if(c&&c.isTexture){let h=c.mapping;if(h===pr||h===mr){if(e.has(c))return r(e.get(c).texture,c.mapping);{let d=c.image;if(d&&d.height>0){let u=new sa(d.height);return u.fromEquirectangularTexture(t,c),e.set(c,u),c.addEventListener("dispose",s),r(u.texture,c.mapping)}return null}}}return c}(o)},dispose:function(){e=new WeakMap,i=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function rg(t){let e={};function i(n){if(e[n]!==void 0)return e[n];let r=t.getExtension(n);return e[n]=r,r}return{has:function(n){return i(n)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(n){let r=i(n);return r===null&&ui("WebGLRenderer: "+n+" extension not supported."),r}}}function sg(t,e,i,n){let r={},s=new WeakMap,a=new FinalizationRegistry((h)=>delete r[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let u in h.attributes)e.remove(h.attributes[u]);h.removeEventListener("dispose",o),delete r[h.id],a.unregister(h);let d=s.get(h);d&&(e.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,i.memory.geometries--}function c(h){let d=h.index,u=h.attributes.position,p=0;if(u===void 0)return;let m=d!==null?d.count:u.count-1,v=new(u.count>=65535?Rs:As)(6*Math.ceil(m/3),1),_=v.array;if(d!==null){let S=d.array;p=d.version;for(let x=0,b=0;x<m;x+=3){let E=S[x+0],w=S[x+1],L=S[x+2];_[b++]=E,_[b++]=w,_[b++]=w,_[b++]=L,_[b++]=L,_[b++]=E}}else{p=u.version;for(let S=0,x=0;S<m;S+=3){let b=S+0,E=S+1,w=S+2;_[x++]=b,_[x++]=E,_[x++]=E,_[x++]=w,_[x++]=w,_[x++]=b}}v.version=p;let g=s.get(h);g&&e.remove(g),s.set(h,v)}return{get:function(h,d){return r[d.id]!==void 0||(d.addEventListener("dispose",o),r[d.id]=new WeakRef(d),a.register(d,d.id,d),i.memory.geometries++),d},update:function(h){let d=h.attributes;for(let u in d)e.update(d[u],t.ARRAY_BUFFER)},getWireframeAttribute:function(h){let d=s.get(h);if(d){let u=h.index;u!==null&&d.version<u.version&&c(h)}else c(h);return s.get(h)},dispose:function(){for(let h in r){let d=r[h].deref();d!==void 0&&l(d)}}}}function ag(t,e,i){let n,r,s;this.setMode=function(a){n=a},this.setIndex=function(a){r=a.type,s=a.bytesPerElement},this.render=function(a,o){t.drawElements(n,o,r,a*s),i.update(o,n,1)},this.renderInstances=function(a,o,l){l!==0&&(t.drawElementsInstanced(n,o,r,a*s,l),i.update(o,n,l))},this.renderMultiDraw=function(a,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,a,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];i.update(c,n,1)}}function og(t){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(i,n,r){switch(e.calls++,n){case t.TRIANGLES:e.triangles+=r*(i/3);break;case t.LINES:e.lines+=r*(i/2);break;case t.LINE_STRIP:e.lines+=r*(i-1);break;case t.LINE_LOOP:e.lines+=r*i;break;case t.POINTS:e.points+=r*i;break;default:It("WebGLInfo: Unknown draw mode:",n)}}}}function lg(t,e,i){let n=new WeakMap,r=new Qt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==h){d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),m===!0&&(S=3);let x=a.attributes.position.count*S,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*b*4*h),w=new Ts(E,x,b,h);w.type=pi,w.needsUpdate=!0;let L=4*S;for(let R=0;R<h;R++){let N=v[R],G=_[R],O=g[R],H=x*b*4*R;for(let Q=0;Q<N.count;Q++){let q=Q*L;u===!0&&(r.fromBufferAttribute(N,Q),E[H+q+0]=r.x,E[H+q+1]=r.y,E[H+q+2]=r.z,E[H+q+3]=0),p===!0&&(r.fromBufferAttribute(G,Q),E[H+q+4]=r.x,E[H+q+5]=r.y,E[H+q+6]=r.z,E[H+q+7]=0),m===!0&&(r.fromBufferAttribute(O,Q),E[H+q+8]=r.x,E[H+q+9]=r.y,E[H+q+10]=r.z,E[H+q+11]=O.itemSize===4?r.w:1)}}d={count:h,texture:w,size:new rt(x,b)},n.set(a,d),a.addEventListener("dispose",function R(){w.dispose(),n.delete(a),a.removeEventListener("dispose",R)})}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",s.morphTexture,i);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(t,"morphTargetBaseInfluence",p),o.getUniforms().setValue(t,"morphTargetInfluences",l)}o.getUniforms().setValue(t,"morphTargetsTexture",d.texture,i),o.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}}}function cg(t,e,i,n,r){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),i.remove(l.instanceMatrix),l.instanceColor!==null&&i.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=e.get(o,c);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(i.update(o.instanceMatrix,t.ARRAY_BUFFER),o.instanceColor!==null&&i.update(o.instanceColor,t.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let d=o.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h},dispose:function(){s=new WeakMap}}}var hg={[no]:"LINEAR_TONE_MAPPING",[ro]:"REINHARD_TONE_MAPPING",[so]:"CINEON_TONE_MAPPING",[ao]:"ACES_FILMIC_TONE_MAPPING",[lo]:"AGX_TONE_MAPPING",[co]:"NEUTRAL_TONE_MAPPING",[oo]:"CUSTOM_TONE_MAPPING"};function ug(t,e,i,n,r,s){let a=new Ze(e,i,{type:t,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new he;h.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let d=new gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Le(h,d),p=new br(-1,1,1,-1,0,1),m,v=null,_=null,g=!1,S=null,x=[],b=!1,E=performance.now();this.setSize=function(w,L){a.setSize(w,L),o!==null&&o.setSize(w,L),l!==null&&l.setSize(w,L);for(let R=0;R<x.length;R++){let N=x[R];N.setSize&&N.setSize(w,L)}},this.setEffects=function(w){x=w,b=x.length>0&&x[0].isRenderPass===!0;let{width:L,height:R}=a;x.length>0&&o===null&&(o=new Ze(L,R,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(L,R,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let N=r===!0&&x.some((G)=>G.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Vi(L,R),s===!0&&(c.format=Pi,c.type=on)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let G=0;G<x.length;G++){let O=x[G];O.setSize&&O.setSize(L,R),N&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(w,L){if(g)return!1;if(w.toneMapping===di&&x.length===0)return!1;if(S=L,L!==null){let{width:R,height:N}=L;a.width===R&&a.height===N||this.setSize(R,N)}return b===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=di,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=m,g=!0;let L=performance.now(),R=(L-E)/1e3;E=L;let N=a,G=o;for(let O=0;O<x.length;O++){let H=x[O];H.enabled!==!1&&(H.render(w,G,N,R),H.needsSwap!==!1&&(N=G,G=G===o?l:o))}if(v!==w.outputColorSpace||_!==w.toneMapping){v=w.outputColorSpace,_=w.toneMapping,d.defines={},Zt.getTransfer(v)===se&&(d.defines.SRGB_TRANSFER="");let O=hg[_];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,w.setRenderTarget(S),w.render(u,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var bu=new Ee,Tu=new Vi(1,1),wu=new Is(1),Eu=new Ts,Au=new al,Ru=new Cs,nu=[],ru=[],su=new Float32Array(16),au=new Float32Array(9),ou=new Float32Array(4);function Vn(t,e,i){let n=t[0];if(n<=0||n>0)return t;let r=e*i,s=nu[r];if(s===void 0&&(s=new Float32Array(r),nu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=i,t[a].toArray(s,o)}return s}function ye(t,e){if(t.length!==e.length)return!1;for(let i=0,n=t.length;i<n;i++)if(t[i]!==e[i])return!1;return!0}function Me(t,e){for(let i=0,n=e.length;i<n;i++)t[i]=e[i]}function aa(t,e){let i=ru[e];i===void 0&&(i=new Int32Array(e),ru[e]=i);for(let n=0;n!==e;++n)i[n]=t.allocateTextureUnit();return i}function dg(t,e){let i=this.cache;i[0]!==e&&(t.uniform1f(this.addr,e),i[0]=e)}function pg(t,e){let i=this.cache;if(e.x!==void 0)i[0]===e.x&&i[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ye(i,e))return;t.uniform2fv(this.addr,e),Me(i,e)}}function mg(t,e){let i=this.cache;if(e.x!==void 0)i[0]===e.x&&i[1]===e.y&&i[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)i[0]===e.r&&i[1]===e.g&&i[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(ye(i,e))return;t.uniform3fv(this.addr,e),Me(i,e)}}function fg(t,e){let i=this.cache;if(e.x!==void 0)i[0]===e.x&&i[1]===e.y&&i[2]===e.z&&i[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ye(i,e))return;t.uniform4fv(this.addr,e),Me(i,e)}}function gg(t,e){let i=this.cache,n=e.elements;if(n===void 0){if(ye(i,e))return;t.uniformMatrix2fv(this.addr,!1,e),Me(i,e)}else{if(ye(i,n))return;ou.set(n),t.uniformMatrix2fv(this.addr,!1,ou),Me(i,n)}}function _g(t,e){let i=this.cache,n=e.elements;if(n===void 0){if(ye(i,e))return;t.uniformMatrix3fv(this.addr,!1,e),Me(i,e)}else{if(ye(i,n))return;au.set(n),t.uniformMatrix3fv(this.addr,!1,au),Me(i,n)}}function vg(t,e){let i=this.cache,n=e.elements;if(n===void 0){if(ye(i,e))return;t.uniformMatrix4fv(this.addr,!1,e),Me(i,e)}else{if(ye(i,n))return;su.set(n),t.uniformMatrix4fv(this.addr,!1,su),Me(i,n)}}function xg(t,e){let i=this.cache;e=Number(e),i[0]!==e&&(t.uniform1i(this.addr,e),i[0]=e)}function yg(t,e){let i=this.cache;if(e.x!==void 0)i[0]===e.x&&i[1]===e.y||(t.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ye(i,e))return;t.uniform2iv(this.addr,e),Me(i,e)}}function Mg(t,e){let i=this.cache;if(e.x!==void 0)i[0]===e.x&&i[1]===e.y&&i[2]===e.z||(t.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ye(i,e))return;t.uniform3iv(this.addr,e),Me(i,e)}}function Sg(t,e){let i=this.cache;if(e.x!==void 0)i[0]===e.x&&i[1]===e.y&&i[2]===e.z&&i[3]===e.w||(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ye(i,e))return;t.uniform4iv(this.addr,e),Me(i,e)}}function bg(t,e){let i=this.cache;i[0]!==e&&(t.uniform1ui(this.addr,e),i[0]=e)}function Tg(t,e){let i=this.cache;if(e.x!==void 0)i[0]===e.x&&i[1]===e.y||(t.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ye(i,e))return;t.uniform2uiv(this.addr,e),Me(i,e)}}function wg(t,e){let i=this.cache;if(e.x!==void 0)i[0]===e.x&&i[1]===e.y&&i[2]===e.z||(t.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ye(i,e))return;t.uniform3uiv(this.addr,e),Me(i,e)}}function Eg(t,e){let i=this.cache;if(e.x!==void 0)i[0]===e.x&&i[1]===e.y&&i[2]===e.z&&i[3]===e.w||(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ye(i,e))return;t.uniform4uiv(this.addr,e),Me(i,e)}}function oa(t){return t.version===0&&(t.compareFunction=Qo,t.needsUpdate=!0),t}function Ag(t,e,i){let n=this.cache,r=i.allocateTextureUnit(),s;n[0]!==r&&(t.uniform1i(this.addr,r),n[0]=r),s=this.type===t.SAMPLER_2D_SHADOW?oa(Tu):bu,i.setTexture2D(e||s,r)}function Rg(t,e,i){let n=this.cache,r=i.allocateTextureUnit();n[0]!==r&&(t.uniform1i(this.addr,r),n[0]=r),i.setTexture3D(e||Au,r)}function Cg(t,e,i){let n=this.cache,r=i.allocateTextureUnit(),s;n[0]!==r&&(t.uniform1i(this.addr,r),n[0]=r),s=this.type===t.SAMPLER_CUBE_SHADOW?oa(wu):Ru,i.setTextureCube(e||s,r)}function Ig(t,e,i){let n=this.cache,r=i.allocateTextureUnit();n[0]!==r&&(t.uniform1i(this.addr,r),n[0]=r),i.setTexture2DArray(e||Eu,r)}function Pg(t){switch(t){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return fg;case 35674:return gg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return Tg;case 36295:return wg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Lg(t,e){t.uniform1fv(this.addr,e)}function Ng(t,e){let i=Vn(e,this.size,2);t.uniform2fv(this.addr,i)}function Dg(t,e){let i=Vn(e,this.size,3);t.uniform3fv(this.addr,i)}function Ug(t,e){let i=Vn(e,this.size,4);t.uniform4fv(this.addr,i)}function Og(t,e){let i=Vn(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,i)}function Fg(t,e){let i=Vn(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,i)}function Bg(t,e){let i=Vn(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,i)}function zg(t,e){t.uniform1iv(this.addr,e)}function Gg(t,e){t.uniform2iv(this.addr,e)}function Hg(t,e){t.uniform3iv(this.addr,e)}function Wg(t,e){t.uniform4iv(this.addr,e)}function kg(t,e){t.uniform1uiv(this.addr,e)}function Vg(t,e){t.uniform2uiv(this.addr,e)}function Xg(t,e){t.uniform3uiv(this.addr,e)}function jg(t,e){t.uniform4uiv(this.addr,e)}function qg(t,e,i){let n=this.cache,r=e.length,s=aa(i,r),a;ye(n,s)||(t.uniform1iv(this.addr,s),Me(n,s)),a=this.type===t.SAMPLER_2D_SHADOW?oa(Tu):bu;for(let o=0;o!==r;++o)i.setTexture2D(e[o]||a,s[o])}function Yg(t,e,i){let n=this.cache,r=e.length,s=aa(i,r);ye(n,s)||(t.uniform1iv(this.addr,s),Me(n,s));for(let a=0;a!==r;++a)i.setTexture3D(e[a]||Au,s[a])}function Zg(t,e,i){let n=this.cache,r=e.length,s=aa(i,r),a;ye(n,s)||(t.uniform1iv(this.addr,s),Me(n,s)),a=this.type===t.SAMPLER_CUBE_SHADOW?oa(wu):Ru;for(let o=0;o!==r;++o)i.setTextureCube(e[o]||a,s[o])}function Jg(t,e,i){let n=this.cache,r=e.length,s=aa(i,r);ye(n,s)||(t.uniform1iv(this.addr,s),Me(n,s));for(let a=0;a!==r;++a)i.setTexture2DArray(e[a]||Eu,s[a])}function $g(t){switch(t){case 5126:return Lg;case 35664:return Ng;case 35665:return Dg;case 35666:return Ug;case 35674:return Og;case 35675:return Fg;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return Gg;case 35668:case 35672:return Hg;case 35669:case 35673:return Wg;case 5125:return kg;case 36294:return Vg;case 36295:return Xg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}class Cu{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}}class Iu{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$g(e.type)}}class Pu{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,s=n.length;r!==s;++r){let a=n[r];a.setValue(t,e[a.id],i)}}}var Nl=/(\w+)(\])?(\[|\.)?/g;function lu(t,e){t.seq.push(e),t.map[e.id]=e}function Kg(t,e,i){let n=t.name,r=n.length;for(Nl.lastIndex=0;;){let s=Nl.exec(n),a=Nl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){lu(i,c===void 0?new Cu(o,t,e):new Iu(o,t,e));break}{let h=i.map[o];h===void 0&&(h=new Pu(o),lu(i,h)),i=h}}}class Rr{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=t.getActiveUniform(e,s);Kg(a,t.getUniformLocation(e,a.name),this)}let n=[],r=[];for(let s of this.seq)s.type===t.SAMPLER_2D_SHADOW||s.type===t.SAMPLER_CUBE_SHADOW||s.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(s):r.push(s);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,s=e.length;r!==s;++r){let a=e[r],o=i[a.id];o.needsUpdate!==!1&&a.setValue(t,o.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.id in e&&i.push(s)}return i}}function cu(t,e,i){let n=t.createShader(e);return t.shaderSource(n,i),t.compileShader(n),n}var Qg=0;function t0(t,e){let i=t.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,i.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${i[a]}`)}return n.join(`
`)}var hu=new Ft;function e0(t){Zt._getMatrix(hu,Zt.workingColorSpace,t);let e=`mat3( ${hu.elements.map((i)=>i.toFixed(4))} )`;switch(Zt.getTransfer(t)){case Jo:return[e,"LinearTransferOETF"];case se:return[e,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function uu(t,e,i){let n=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return i.toUpperCase()+`

`+r+`

`+t0(t.getShaderSource(e),a)}return r}function i0(t,e){let i=e0(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var n0={[no]:"Linear",[ro]:"Reinhard",[so]:"Cineon",[ao]:"ACESFilmic",[lo]:"AgX",[co]:"Neutral",[oo]:"Custom"};function r0(t,e){let i=n0[e];return i===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var ia=new A;function s0(){return Zt.getLuminanceCoefficients(ia),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ia.x.toFixed(4)}, ${ia.y.toFixed(4)}, ${ia.z.toFixed(4)} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function a0(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function o0(t){let e=[];for(let i in t){let n=t[i];n!==!1&&e.push("#define "+i+" "+n)}return e.join(`
`)}function l0(t,e){let i={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=t.getActiveAttrib(e,r),a=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),i[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return i}function Ar(t){return t!==""}function du(t,e){let i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pu(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(t){return t.replace(c0,h0)}function h0(t,e){let i=Gt[e];if(i===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ul(i)}var u0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(t){return t.replace(u0,d0)}function d0(t,e,i,n){let r="";for(let s=parseInt(e);s<parseInt(i);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fu(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}var p0={[rn]:"SHADOWMAP_TYPE_PCF",[Dn]:"SHADOWMAP_TYPE_VSM"};function m0(t){return p0[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f0={[Wi]:"ENVMAP_MODE_REFRACTION"};function g0(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":f0[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _0={[vh]:"ENVMAP_BLENDING_MULTIPLY",[xh]:"ENVMAP_BLENDING_MIX",[yh]:"ENVMAP_BLENDING_ADD"};function v0(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":_0[t.combine]||"ENVMAP_BLENDING_NONE"}function x0(t,e,i,n){let r=t.getContext(),{defines:s,vertexShader:a,fragmentShader:o}=i,l=m0(i),c=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g0(i),d=v0(i),u=a0(i),p=o0(s),m=r.createProgram(),v,_,g=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Ar).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Ar).join(`
`),_.length>0&&(_+=`
`)):(v=[fu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),_=[fu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==di?"#define TONE_MAPPING":"",i.toneMapping!==di?Gt.tonemapping_pars_fragment:"",i.toneMapping!==di?r0("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,i0("linearToOutputTexel",i.outputColorSpace),s0(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ar).join(`
`)),a=Ul(a),a=du(a,i),a=pu(a,i),o=Ul(o),o=du(o,i),o=pu(o,i),a=mu(a),o=mu(o),i.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",i.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let S=g+v+a,x=g+_+o,b=cu(r,r.VERTEX_SHADER,S),E=cu(r,r.FRAGMENT_SHADER,x);function w(G){if(t.debug.checkShaderErrors){let O=r.getProgramInfoLog(m)||"",H=r.getShaderInfoLog(b)||"",Q=r.getShaderInfoLog(E)||"",q=O.trim(),nt=H.trim(),k=Q.trim(),D=!0,J=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(D=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,b,E);else{let vt=uu(r,b,"vertex"),pt=uu(r,E,"fragment");It("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+q+`
`+vt+`
`+pt)}else q!==""?Lt("WebGLProgram: Program Info Log:",q):nt!==""&&k!==""||(J=!1);J&&(G.diagnostics={runnable:D,programLog:q,vertexShader:{log:nt,prefix:v},fragmentShader:{log:k,prefix:_}})}r.deleteShader(b),r.deleteShader(E),L=new Rr(r,m),R=l0(r,m)}let L,R;r.attachShader(m,b),r.attachShader(m,E),i.index0AttributeName!==void 0?r.bindAttribLocation(m,0,i.index0AttributeName):i.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m),this.getUniforms=function(){return L===void 0&&w(this),L},this.getAttributes=function(){return R===void 0&&w(this),R};let N=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(m,37297)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Qg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=E,this}var y0=0;class Lu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nu(t),e.set(t,i)),i}}class Nu{constructor(t){this.id=y0++,this.code=t,this.usedTimes=0}}function M0(t){return t===cn||t===Ms||t===Ss}function S0(t,e,i,n,r,s){let a=new ws,o=new Lu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,_,g,S,x){let b=g.fog,E=S.geometry,w=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?g.environment:null,L=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,R=e.get(m.envMap||w,L),N=u[m.type],G=n.precision;m.precision!==null&&(G=n.getMaxPrecision(m.precision),G!==m.precision&&Lt("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let O=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,H=O!==void 0?O.length:0,Q,q,nt,k,D=0;if(E.morphAttributes.position!==void 0&&(D=1),E.morphAttributes.normal!==void 0&&(D=2),E.morphAttributes.color!==void 0&&(D=3),N){let fe=vi[N];Q=fe.vertexShader,q=fe.fragmentShader}else{Q=m.vertexShader,q=m.fragmentShader;let fe=o.getVertexShaderStage(m),We=o.getFragmentShaderStage(m);o.update(m,fe,We),nt=fe.id,k=We.id}let J=t.getRenderTarget(),vt=t.state.buffers.depth.getReversed(),pt=S.isInstancedMesh===!0,et=S.isBatchedMesh===!0,st=!!m.map,wt=!!m.matcap,ft=!!R,ct=ft&&R.isPMREMTexture===!0,at=!!m.aoMap,Pt=!!m.lightMap,bt=!!m.bumpMap&&m.wireframe===!1,Rt=!!m.normalMap,it=!!m.displacementMap,lt=!!m.emissiveMap,ot=!!m.metalnessMap,P=!!m.roughnessMap,j=m.anisotropy>0,M=m.clearcoat>0,y=m.diffuseRoughness>0,I=m.dispersion>0,z=m.retroreflectivity>0,F=m.iridescence>0,K=m.sheen>0,tt=m.transmission>0,C=j&&!!m.anisotropyMap,Y=M&&!!m.clearcoatMap,gt=M&&!!m.clearcoatNormalMap,V=M&&!!m.clearcoatRoughnessMap,At=y&&!!m.diffuseRoughnessMap,mt=F&&!!m.iridescenceMap,St=F&&!!m.iridescenceThicknessMap,Xt=K&&!!m.sheenColorMap,ie=K&&!!m.sheenRoughnessMap,Jt=!!m.specularMap,ht=!!m.specularColorMap,Et=!!m.specularIntensityMap,jt=tt&&!!m.transmissionMap,oe=tt&&!!m.thicknessMap,Kt=!!m.gradientMap,qt=!!m.alphaMap,ue=m.alphaTest>0,Mt=!!m.alphaHash,re=!!m.extensions,Wt=di;m.toneMapped&&(J!==null&&J.isXRRenderTarget!==!0||(Wt=t.toneMapping));let be=ct?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,ae={shaderID:N,shaderType:m.type,shaderName:m.name,vertexShader:Q,fragmentShader:q,defines:m.defines,customVertexShaderID:nt,customFragmentShaderID:k,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:et,batchingColor:et&&S._colorsTexture!==null,instancing:pt,instancingColor:pt&&S.instanceColor!==null,instancingMorph:pt&&S.morphTexture!==null,outputColorSpace:J===null?t.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:st,matcap:wt,envMap:ft,envMapMode:ft&&R.mapping,envMapPMREM:ct,envMapMaxLod:ct?be.length-1:null,envMapSize:ct?be[0].width:null,aoMap:at,lightMap:Pt,bumpMap:bt,normalMap:Rt,displacementMap:it,emissiveMap:lt,normalMapObjectSpace:Rt&&m.normalMapType===Ph,normalMapTangentSpace:Rt&&m.normalMapType===Yo,packedNormalMap:Rt&&m.normalMapType===Yo&&M0(m.normalMap.format),metalnessMap:ot,roughnessMap:P,anisotropy:j,anisotropyMap:C,clearcoat:M,clearcoatMap:Y,clearcoatNormalMap:gt,clearcoatRoughnessMap:V,diffuseRoughness:y,diffuseRoughnessMap:At,dispersion:I,retroreflection:z,iridescence:F,iridescenceMap:mt,iridescenceThicknessMap:St,sheen:K,sheenColorMap:Xt,sheenRoughnessMap:ie,specularMap:Jt,specularColorMap:ht,specularIntensityMap:Et,transmission:tt,transmissionMap:jt,thicknessMap:oe,gradientMap:Kt,opaque:m.transparent===!1&&m.blending===dr&&m.alphaToCoverage===!1,alphaMap:qt,alphaTest:ue,alphaHash:Mt,combine:m.combine,mapUv:st&&p(m.map.channel),aoMapUv:at&&p(m.aoMap.channel),lightMapUv:Pt&&p(m.lightMap.channel),bumpMapUv:bt&&p(m.bumpMap.channel),normalMapUv:Rt&&p(m.normalMap.channel),displacementMapUv:it&&p(m.displacementMap.channel),emissiveMapUv:lt&&p(m.emissiveMap.channel),metalnessMapUv:ot&&p(m.metalnessMap.channel),roughnessMapUv:P&&p(m.roughnessMap.channel),anisotropyMapUv:C&&p(m.anisotropyMap.channel),clearcoatMapUv:Y&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:gt&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:St&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(m.sheenRoughnessMap.channel),specularMapUv:Jt&&p(m.specularMap.channel),specularColorMapUv:ht&&p(m.specularColorMap.channel),specularIntensityMapUv:Et&&p(m.specularIntensityMap.channel),transmissionMapUv:jt&&p(m.transmissionMap.channel),thicknessMapUv:oe&&p(m.thicknessMap.channel),alphaMapUv:qt&&p(m.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Rt||j),vertexNormals:!!E.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!E.attributes.uv&&(st||qt),fog:!!b,useFog:m.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||E.attributes.normal===void 0&&Rt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:D,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:x.filter((fe)=>fe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&_.length>0,shadowMapType:t.shadowMap.type,toneMapping:Wt,decodeVideoTexture:st&&m.map.isVideoTexture===!0&&Zt.getTransfer(m.map.colorSpace)===se,decodeVideoTextureEmissive:lt&&m.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(m.emissiveMap.colorSpace)===se,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Pe,flipSided:m.side===Ie,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:re&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&m.extensions.multiDraw===!0||et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)v.push(_),v.push(m.defines[_]);return m.isRawShaderMaterial===!1&&(function(_,g){_.push(g.precision),_.push(g.outputColorSpace),_.push(g.envMapMode),_.push(g.envMapPMREM),_.push(g.envMapMaxLod),_.push(g.envMapSize),_.push(g.mapUv),_.push(g.alphaMapUv),_.push(g.lightMapUv),_.push(g.aoMapUv),_.push(g.bumpMapUv),_.push(g.normalMapUv),_.push(g.displacementMapUv),_.push(g.emissiveMapUv),_.push(g.metalnessMapUv),_.push(g.roughnessMapUv),_.push(g.anisotropyMapUv),_.push(g.clearcoatMapUv),_.push(g.clearcoatNormalMapUv),_.push(g.clearcoatRoughnessMapUv),_.push(g.diffuseRoughnessMapUv),_.push(g.iridescenceMapUv),_.push(g.iridescenceThicknessMapUv),_.push(g.sheenColorMapUv),_.push(g.sheenRoughnessMapUv),_.push(g.specularMapUv),_.push(g.specularColorMapUv),_.push(g.specularIntensityMapUv),_.push(g.transmissionMapUv),_.push(g.thicknessMapUv),_.push(g.combine),_.push(g.fogExp2),_.push(g.sizeAttenuation),_.push(g.morphTargetsCount),_.push(g.numSunLights),_.push(g.numDirLights),_.push(g.numPointLights),_.push(g.numSpotLights),_.push(g.numSpotLightMaps),_.push(g.numHemiLights),_.push(g.numRectAreaLights),_.push(g.numSunLightShadows),_.push(g.numDirLightShadows),_.push(g.numPointLightShadows),_.push(g.numSpotLightShadows),_.push(g.numSpotLightShadowsWithMaps),_.push(g.numLightProbeGrids),_.push(g.shadowMapType),_.push(g.toneMapping),_.push(g.numClippingPlanes),_.push(g.numClipIntersection),_.push(g.depthPacking)}(v,m),function(_,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.retroreflection&&a.enable(24),g.diffuseRoughness&&a.enable(25),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),g.packedNormalMap&&a.enable(22),g.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),g.numLightProbeGrids>0&&a.enable(22),g.hasPositionAttribute&&a.enable(23),_.push(a.mask)}(v,m)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=u[m.type],_;if(v){let g=vi[v];_=Zh.clone(g.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,v){let _=h.get(v);return _!==void 0?++_.usedTimes:(_=new x0(t,v,m,r),c.push(_),h.set(v,_)),_},releaseProgram:function(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}},releaseShaderCache:function(m){o.remove(m)},programs:c,dispose:function(){o.dispose()}}}function b0(){let t=new WeakMap;return{has:function(e){return t.has(e)},get:function(e){let i=t.get(e);return i===void 0&&(i={},t.set(e,i)),i},remove:function(e){t.delete(e)},update:function(e,i,n){t.get(e)[i]=n},dispose:function(){t=new WeakMap}}}function T0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function gu(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function _u(){let t=[],e=0,i=[],n=[],r=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,d,u){let p=t[e];return p===void 0?(p={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:d,group:u},t[e]=p):(p.id=o.id,p.object=o,p.geometry=l,p.material=c,p.materialVariant=s(o),p.groupOrder=h,p.renderOrder=o.renderOrder,p.z=d,p.group=u),e++,p}return{opaque:i,transmissive:n,transparent:r,init:function(){e=0,i.length=0,n.length=0,r.length=0},push:function(o,l,c,h,d,u,p){p.reversedDepth===!0&&(d=-d);let m=a(o,l,c,h,d,u);c.transmission>0?n.push(m):c.transparent===!0?r.push(m):i.push(m)},unshift:function(o,l,c,h,d,u){let p=a(o,l,c,h,d,u);c.transmission>0?n.unshift(p):c.transparent===!0?r.unshift(p):i.unshift(p)},finish:function(){for(let o=e,l=t.length;o<l;o++){let c=t[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){i.length>1&&i.sort(o||T0),n.length>1&&n.sort(l||gu),r.length>1&&r.sort(l||gu)}}}function w0(){let t=new WeakMap;return{get:function(e,i){let n=t.get(e),r;return n===void 0?(r=new _u,t.set(e,[r])):i>=n.length?(r=new _u,n.push(r)):r=n[i],r},dispose:function(){t=new WeakMap}}}function E0(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new A,color:new Dt};break;case"SpotLight":i={position:new A,direction:new A,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new A,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new A,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":i={color:new Dt,position:new A,halfWidth:new A,halfHeight:new A}}return t[e.id]=i,i}}}function A0(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3}}return t[e.id]=i,i}}}var R0=0;function C0(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function I0(t){let e=new E0,i=A0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new A,s=new Ot,a=new Ot;return{setup:function(o){let l=0,c=0,h=0,d=0,u=0,p=0,m=0,v=0,_=0,g=0,S=0,x=0,b=0,E=0,w=0,L=0;o.sort(C0);for(let N=0,G=o.length;N<G;N++){let O=o[N],{color:H,intensity:Q,distance:q}=O,nt=null;if(O.shadow&&O.shadow.map&&(nt=O.shadow.map.texture.format===cn?O.shadow.map.texture:O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)l+=H.r*Q,c+=H.g*Q,h+=H.b*Q;else if(O.isSunLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let D=O.shadow,J=i.get(O);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[u]=J,n.sunShadowMap[u]=nt;let vt=D.getViewportCount();for(let pt=0;pt<vt;pt++)n.sunShadowMatrix[p+pt]=D.getMatrix(pt),n.sunShadowCascade[p+pt]=D._cascadeData[pt];p+=vt,u++}n.sun[d]=k,d++}else if(O.isDirectionalLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let D=O.shadow,J=i.get(O);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=nt,n.directionalShadowMatrix[m]=O.shadow.matrix,x++}n.directional[m]=k,m++}else if(O.isSpotLight){let k=e.get(O);k.position.setFromMatrixPosition(O.matrixWorld),k.color.copy(H).multiplyScalar(Q),k.distance=q,k.coneCos=Math.cos(O.angle),k.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),k.decay=O.decay,n.spot[_]=k;let D=O.shadow;if(O.map&&(n.spotLightMap[w]=O.map,w++,D.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[_]=D.matrix,O.castShadow){let J=i.get(O);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=nt,E++}_++}else if(O.isRectAreaLight){let k=e.get(O);k.color.copy(H).multiplyScalar(Q),k.halfWidth.set(.5*O.width,0,0),k.halfHeight.set(0,.5*O.height,0),n.rectArea[g]=k,g++}else if(O.isPointLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),k.distance=O.distance,k.decay=O.decay,O.castShadow){let D=O.shadow,J=i.get(O);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,J.shadowCameraNear=D.camera.near,J.shadowCameraFar=D.camera.far,n.pointShadow[v]=J,n.pointShadowMap[v]=nt,n.pointShadowMatrix[v]=O.shadow.matrix,b++}n.point[v]=k,v++}else if(O.isHemisphereLight){let k=e.get(O);k.skyColor.copy(O.color).multiplyScalar(Q),k.groundColor.copy(O.groundColor).multiplyScalar(Q),n.hemi[S]=k,S++}}g>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let R=n.hash;R.sunLength===d&&R.directionalLength===m&&R.pointLength===v&&R.spotLength===_&&R.rectAreaLength===g&&R.hemiLength===S&&R.numSunShadows===u&&R.numDirectionalShadows===x&&R.numPointShadows===b&&R.numSpotShadows===E&&R.numSpotMaps===w||(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=g,n.point.length=v,n.hemi.length=S,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.directionalShadowMatrix.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,R.sunLength=d,R.directionalLength=m,R.pointLength=v,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=S,R.numSunShadows=u,R.numDirectionalShadows=x,R.numPointShadows=b,R.numSpotShadows=E,R.numSpotMaps=w,n.version=R0++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,m=0,v=l.matrixWorldInverse;for(let _=0,g=o.length;_<g;_++){let S=o[_];if(S.isSunLight){let x=n.sun[c];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(v),c++}else if(S.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(v),h++}else if(S.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(v),u++}else if(S.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(v),a.identity(),s.copy(S.matrixWorld),s.premultiply(v),a.extractRotation(s),x.halfWidth.set(.5*S.width,0,0),x.halfHeight.set(0,.5*S.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(S.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(v),d++}else if(S.isHemisphereLight){let x=n.hemi[m];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(v),m++}}},state:n}}function vu(t){let e=new I0(t),i=[],n=[],r=[],s={lightsArray:i,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(a){s.camera=a,i.length=0,n.length=0,r.length=0},state:s,setupLights:function(){e.setup(i),r.sort((a,o)=>a.priority-o.priority||a.id-o.id)},setupLightsView:function(a){e.setupView(i,a)},pushLight:function(a){a.isLightProbeGrid?r.push(a):i.push(a)},pushShadow:function(a){n.push(a)}}}function P0(t){let e=new WeakMap;return{get:function(i,n=0){let r=e.get(i),s;return r===void 0?(s=new vu(t),e.set(i,[s])):n>=r.length?(s=new vu(t),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}var L0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N0=`uniform sampler2D shadow_pass;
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
}`,D0=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],U0=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],xu=new Ot,Er=new A,Dl=new A;function O0(t,e,i){let n=new Hi,r=new rt,s=new rt,a=new Qt,o=new _l,l=new vl,c={},h=i.maxTextureSize,d={[Un]:Ie,[Ie]:Un,[Pe]:Pe},u=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:L0,fragmentShader:N0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new he;m.setAttribute("position",new Ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Le(m,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rn;let g=this.type;function S(w,L){let R=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ze(r.x,r.y,{format:cn,type:mi}):w.mapPass.width===w.map.width&&w.mapPass.height===w.map.height||w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(L,null,R,u,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(L,null,R,p,v,null)}function x(w,L,R,N){let G=null,O=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)G=O;else if(G=R.isPointLight===!0?l:o,t.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let H=G.uuid,Q=L.uuid,q=c[H];q===void 0&&(q={},c[H]=q);let nt=q[Q];nt===void 0&&(nt=G.clone(),q[Q]=nt,L.addEventListener("dispose",E)),G=nt}if(G.visible=L.visible,G.wireframe=L.wireframe,G.side=N===Dn?L.shadowSide!==null?L.shadowSide:L.side:L.shadowSide!==null?L.shadowSide:d[L.side],G.alphaMap=L.alphaMap,G.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,G.map=L.map,G.clipShadows=L.clipShadows,G.clippingPlanes=L.clippingPlanes,G.clipIntersection=L.clipIntersection,G.displacementMap=L.displacementMap,G.displacementScale=L.displacementScale,G.displacementBias=L.displacementBias,G.wireframeLinewidth=L.wireframeLinewidth,G.linewidth=L.linewidth,R.isPointLight===!0&&G.isMeshDistanceMaterial===!0)t.properties.get(G).light=R;return G}function b(w,L,R,N,G,O){if(w.visible===!1)return;if(w.layers.test(G)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===Dn)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let Q=e.update(w),q=w.material;if(Array.isArray(q)){let nt=Q.groups;for(let k=0,D=nt.length;k<D;k++){let J=nt[k],vt=q[J.materialIndex];if(vt&&vt.visible){let pt=x(w,vt,N,O);w.onBeforeShadow(t,w,L,R,Q,pt,J),t.renderBufferDirect(R,null,Q,pt,w,J),w.onAfterShadow(t,w,L,R,Q,pt,J)}}}else if(q.visible){let nt=x(w,q,N,O);w.onBeforeShadow(t,w,L,R,Q,nt,null),t.renderBufferDirect(R,null,Q,nt,w,null),w.onAfterShadow(t,w,L,R,Q,nt,null)}}let H=w.children;for(let Q=0,q=H.length;Q<q;Q++)b(H[Q],L,R,N,G,O)}function E(w){w.target.removeEventListener("dispose",E);for(let L in c){let R=c[L],N=w.target.uuid;if(N in R)R[N].dispose(),delete R[N]}}this.render=function(w,L,R){if(_.enabled===!1)return;if(_.autoUpdate===!1&&_.needsUpdate===!1)return;if(w.length===0)return;this.type===Vc&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rn);let N=t.getRenderTarget(),G=t.getActiveCubeFace(),O=t.getActiveMipmapLevel(),H=t.state;H.setBlending(sn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Q=g!==this.type;Q&&L.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach((nt)=>nt.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,nt=w.length;q<nt;q++){let k=w[q],D=k.shadow;if(D===void 0){Lt("WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let J=D.getFrameExtents();r.multiply(J),s.copy(D.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/J.x),r.x=s.x*J.x,D.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/J.y),r.y=s.y*J.y,D.mapSize.y=s.y));let vt=t.state.buffers.depth.getReversed();if(D.camera._reversedDepth=vt,D.map===null||Q===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Dn){if(k.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Ze(r.x,r.y,{format:cn,type:mi,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),D.map.texture.name=k.name+".shadowMap",D.map.depthTexture=new Vi(r.x,r.y,pi),D.map.depthTexture.name=k.name+".shadowMapDepth",D.map.depthTexture.format=ln,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=He,D.map.depthTexture.magFilter=He}else k.isPointLight?(D.map=new sa(r.x),D.map.depthTexture=new Is(r.x,ki)):(D.map=new Ze(r.x,r.y),D.map.depthTexture=new Vi(r.x,r.y,ki)),D.map.depthTexture.name=k.name+".shadowMap",D.map.depthTexture.format=ln,this.type===rn?(D.map.depthTexture.compareFunction=vt?Ko:$o,D.map.depthTexture.minFilter=Ye,D.map.depthTexture.magFilter=Ye):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=He,D.map.depthTexture.magFilter=He);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget===!0||D.map.width===r.x&&D.map.height===r.y||D.map.setSize(r.x,r.y);let pt=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();k.isPointLight!==!0&&D.updateMatrices(k,R);let et=4294967294&D.camera.layers.mask?D.camera.layers:R.layers;for(let st=0;st<pt;st++){let wt=D.getCamera(st);if(k.isPointLight){let{camera:ft,matrix:ct}=D,at=k.distance||ft.far;at!==ft.far&&(ft.far=at,ft.updateProjectionMatrix()),Er.setFromMatrixPosition(k.matrixWorld),ft.position.copy(Er),Dl.copy(ft.position),Dl.add(D0[st]),ft.up.copy(U0[st]),ft.lookAt(Dl),ft.updateMatrixWorld(),ct.makeTranslation(-Er.x,-Er.y,-Er.z),xu.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),D._frustum.setFromProjectionMatrix(xu,ft.coordinateSystem,ft.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)t.setRenderTarget(D.map,st),t.clear();else{st===0&&(t.setRenderTarget(D.map),t.clear());let ft=D.getViewport(st);a.set(s.x*ft.x,s.y*ft.y,s.x*ft.z,s.y*ft.w),H.viewport(a)}n=D.getFrustum(st),b(L,R,wt,k,et,this.type)}D.isPointLightShadow!==!0&&this.type===Dn&&S(D,R),D.needsUpdate=!1}g=this.type,_.needsUpdate=!1,t.setRenderTarget(N,G,O)}}function F0(t,e){let i=new function(){let P=!1,j=new Qt,M=null,y=new Qt(0,0,0,0);return{setMask:function(I){M===I||P||(t.colorMask(I,I,I,I),M=I)},setLocked:function(I){P=I},setClear:function(I,z,F,K,tt){tt===!0&&(I*=K,z*=K,F*=K),j.set(I,z,F,K),y.equals(j)===!1&&(t.clearColor(I,z,F,K),y.copy(j))},reset:function(){P=!1,M=null,y.set(-1,0,0,0)}}},n=new function(){let P=!1,j=!1,M=null,y=null,I=null;return{setReversed:function(z){if(j!==z){let F=e.get("EXT_clip_control");z?F.clipControlEXT(F.LOWER_LEFT_EXT,F.ZERO_TO_ONE_EXT):F.clipControlEXT(F.LOWER_LEFT_EXT,F.NEGATIVE_ONE_TO_ONE_EXT),j=z;let K=I;I=null,this.setClear(K)}},getReversed:function(){return j},setTest:function(z){z?ct(t.DEPTH_TEST):at(t.DEPTH_TEST)},setMask:function(z){M===z||P||(t.depthMask(z),M=z)},setFunc:function(z){if(j&&(z=Hh[z]),y!==z){switch(z){case uh:t.depthFunc(t.NEVER);break;case dh:t.depthFunc(t.ALWAYS);break;case ph:t.depthFunc(t.LESS);break;case io:t.depthFunc(t.LEQUAL);break;case mh:t.depthFunc(t.EQUAL);break;case fh:t.depthFunc(t.GEQUAL);break;case gh:t.depthFunc(t.GREATER);break;case _h:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}y=z}},setLocked:function(z){P=z},setClear:function(z){I!==z&&(I=z,j&&(z=1-z),t.clearDepth(z))},reset:function(){P=!1,M=null,y=null,I=null,j=!1}}},r=new function(){let P=!1,j=null,M=null,y=null,I=null,z=null,F=null,K=null,tt=null;return{setTest:function(C){P||(C?ct(t.STENCIL_TEST):at(t.STENCIL_TEST))},setMask:function(C){j===C||P||(t.stencilMask(C),j=C)},setFunc:function(C,Y,gt){M===C&&y===Y&&I===gt||(t.stencilFunc(C,Y,gt),M=C,y=Y,I=gt)},setOp:function(C,Y,gt){z===C&&F===Y&&K===gt||(t.stencilOp(C,Y,gt),z=C,F=Y,K=gt)},setLocked:function(C){P=C},setClear:function(C){tt!==C&&(t.clearStencil(C),tt=C)},reset:function(){P=!1,j=null,M=null,y=null,I=null,z=null,F=null,K=null,tt=null}}},s={},a=new WeakMap,o={},l={},c={},h=new WeakMap,d=[],u=null,p=!1,m=null,v=null,_=null,g=null,S=null,x=null,b=null,E=new Dt(0,0,0),w=0,L=!1,R=null,N=null,G=null,O=null,H=null,Q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,k=t.getParameter(t.VERSION);k.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(k)[1]),q=nt>=1):k.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),q=nt>=2);let D=null,J={},vt=t.getParameter(t.SCISSOR_BOX),pt=t.getParameter(t.VIEWPORT),et=new Qt().fromArray(vt),st=new Qt().fromArray(pt);function wt(P,j,M,y){let I=new Uint8Array(4),z=t.createTexture();t.bindTexture(P,z),t.texParameteri(P,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(P,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let F=0;F<M;F++)P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY?t.texImage3D(j,0,t.RGBA,1,1,y,0,t.RGBA,t.UNSIGNED_BYTE,I):t.texImage2D(j+F,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,I);return z}let ft={};function ct(P){o[P]!==!0&&(t.enable(P),o[P]=!0)}function at(P){o[P]!==!1&&(t.disable(P),o[P]=!1)}ft[t.TEXTURE_2D]=wt(t.TEXTURE_2D,t.TEXTURE_2D,1),ft[t.TEXTURE_CUBE_MAP]=wt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[t.TEXTURE_2D_ARRAY]=wt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ft[t.TEXTURE_3D]=wt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),i.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ct(t.DEPTH_TEST),n.setFunc(io),it(!1),lt(Ka),ct(t.CULL_FACE),Rt(sn);let Pt={[On]:t.FUNC_ADD,[jc]:t.FUNC_SUBTRACT,[qc]:t.FUNC_REVERSE_SUBTRACT};Pt[Yc]=t.MIN,Pt[Zc]=t.MAX;let bt={[Jc]:t.ZERO,[$c]:t.ONE,[Kc]:t.SRC_COLOR,[th]:t.SRC_ALPHA,[ah]:t.SRC_ALPHA_SATURATE,[rh]:t.DST_COLOR,[ih]:t.DST_ALPHA,[Qc]:t.ONE_MINUS_SRC_COLOR,[eh]:t.ONE_MINUS_SRC_ALPHA,[sh]:t.ONE_MINUS_DST_COLOR,[nh]:t.ONE_MINUS_DST_ALPHA,[oh]:t.CONSTANT_COLOR,[lh]:t.ONE_MINUS_CONSTANT_COLOR,[ch]:t.CONSTANT_ALPHA,[hh]:t.ONE_MINUS_CONSTANT_ALPHA};function Rt(P,j,M,y,I,z,F,K,tt,C){if(P!==sn){if(p===!1&&(ct(t.BLEND),p=!0),P===Xc)I=I||j,z=z||M,F=F||y,j===v&&I===S||(t.blendEquationSeparate(Pt[j],Pt[I]),v=j,S=I),M===_&&y===g&&z===x&&F===b||(t.blendFuncSeparate(bt[M],bt[y],bt[z],bt[F]),_=M,g=y,x=z,b=F),K.equals(E)!==!1&&tt===w||(t.blendColor(K.r,K.g,K.b,tt),E.copy(K),w=tt),m=P,L=!1;else if(P!==m||C!==L){if(v===On&&S===On||(t.blendEquation(t.FUNC_ADD),v=On,S=On),C)switch(P){case dr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Qa:t.blendFunc(t.ONE,t.ONE);break;case to:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case eo:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:It("WebGLState: Invalid blending: ",P)}else switch(P){case dr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Qa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case to:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eo:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",P)}_=null,g=null,x=null,b=null,E.set(0,0,0),w=0,m=P,L=C}}else p===!0&&(at(t.BLEND),p=!1)}function it(P){R!==P&&(P?t.frontFace(t.CW):t.frontFace(t.CCW),R=P)}function lt(P){P!==Wc?(ct(t.CULL_FACE),P!==N&&(P===Ka?t.cullFace(t.BACK):P===kc?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):at(t.CULL_FACE),N=P}function ot(P,j,M){P?(ct(t.POLYGON_OFFSET_FILL),O===j&&H===M||(O=j,H=M,n.getReversed()&&(j=-j,M=-M),t.polygonOffset(j,M))):at(t.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:n,stencil:r},enable:ct,disable:at,bindFramebuffer:function(P,j){return P===t.FRAMEBUFFER?(c[t.DRAW_FRAMEBUFFER]!==j||c[t.READ_FRAMEBUFFER]!==j)&&(t.bindFramebuffer(t.FRAMEBUFFER,j),c[t.DRAW_FRAMEBUFFER]=j,c[t.READ_FRAMEBUFFER]=j,!0):c[P]!==j&&(t.bindFramebuffer(P,j),c[P]=j,!0)},getBoundFramebuffer:function(P){return P===t.FRAMEBUFFER&&(P=t.DRAW_FRAMEBUFFER),c[P]||null},drawBuffers:function(P,j){let M=d,y=!1;if(P){M=h.get(j),M===void 0&&(M=[],h.set(j,M));let I=P.textures;if(M.length!==I.length||M[0]!==t.COLOR_ATTACHMENT0){for(let z=0,F=I.length;z<F;z++)M[z]=t.COLOR_ATTACHMENT0+z;M.length=I.length,y=!0}}else M[0]!==t.BACK&&(M[0]=t.BACK,y=!0);y&&t.drawBuffers(M)},useProgram:function(P){return u!==P&&(t.useProgram(P),u=P,!0)},setBlending:Rt,setMaterial:function(P,j){P.side===Pe?at(t.CULL_FACE):ct(t.CULL_FACE);let M=P.side===Ie;j&&(M=!M),it(M),P.blending===dr&&P.transparent===!1?Rt(sn):Rt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),n.setFunc(P.depthFunc),n.setTest(P.depthTest),n.setMask(P.depthWrite),i.setMask(P.colorWrite);let y=P.stencilWrite;r.setTest(y),y&&(r.setMask(P.stencilWriteMask),r.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),r.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ot(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ct(t.SAMPLE_ALPHA_TO_COVERAGE):at(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:it,setCullFace:lt,setLineWidth:function(P){P!==G&&(q&&t.lineWidth(P),G=P)},setPolygonOffset:ot,setScissorTest:function(P){P?ct(t.SCISSOR_TEST):at(t.SCISSOR_TEST)},activeTexture:function(P){P===void 0&&(P=t.TEXTURE0+Q-1),D!==P&&(t.activeTexture(P),D=P)},bindTexture:function(P,j,M){M===void 0&&(M=D===null?t.TEXTURE0+Q-1:D);let y=J[M];y===void 0&&(y={type:void 0,texture:void 0},J[M]=y),y.type===P&&y.texture===j||(D!==M&&(t.activeTexture(M),D=M),t.bindTexture(P,j||ft[P]),y.type=P,y.texture=j)},unbindTexture:function(){let P=J[D];P!==void 0&&P.type!==void 0&&(t.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D(...arguments)}catch(P){It("WebGLState:",P)}},compressedTexImage3D:function(){try{t.compressedTexImage3D(...arguments)}catch(P){It("WebGLState:",P)}},texImage2D:function(){try{t.texImage2D(...arguments)}catch(P){It("WebGLState:",P)}},texImage3D:function(){try{t.texImage3D(...arguments)}catch(P){It("WebGLState:",P)}},pixelStorei:function(P,j){l[P]!==j&&(t.pixelStorei(P,j),l[P]=j)},getParameter:function(P){return l[P]!==void 0?l[P]:t.getParameter(P)},updateUBOMapping:function(P,j){let M=a.get(j);M===void 0&&(M=new WeakMap,a.set(j,M));let y=M.get(P);y===void 0&&(y=t.getUniformBlockIndex(j,P.name),t.uniformBlockBinding(j,y,y),M.set(P,y))},uniformBlockBinding:function(P,j,M){let y=a.get(j).get(P);s[y]!==M&&(t.bindBufferBase(t.UNIFORM_BUFFER,y,M),s[y]=M)},texStorage2D:function(){try{t.texStorage2D(...arguments)}catch(P){It("WebGLState:",P)}},texStorage3D:function(){try{t.texStorage3D(...arguments)}catch(P){It("WebGLState:",P)}},texSubImage2D:function(){try{t.texSubImage2D(...arguments)}catch(P){It("WebGLState:",P)}},texSubImage3D:function(){try{t.texSubImage3D(...arguments)}catch(P){It("WebGLState:",P)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D(...arguments)}catch(P){It("WebGLState:",P)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D(...arguments)}catch(P){It("WebGLState:",P)}},scissor:function(P){et.equals(P)===!1&&(t.scissor(P.x,P.y,P.z,P.w),et.copy(P))},viewport:function(P){st.equals(P)===!1&&(t.viewport(P.x,P.y,P.z,P.w),st.copy(P))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),n.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),o={},l={},D=null,J={},c={},s={},h=new WeakMap,d=[],u=null,p=!1,m=null,v=null,_=null,g=null,S=null,x=null,b=null,E=new Dt(0,0,0),w=0,L=!1,R=null,N=null,G=null,O=null,H=null,et.set(0,0,t.canvas.width,t.canvas.height),st.set(0,0,t.canvas.width,t.canvas.height),i.reset(),n.reset(),r.reset()}}}function B0(t,e,i,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,v=new FinalizationRegistry((M)=>m.delete(M)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(M){}function g(M,y){return _?new OffscreenCanvas(M,y):lr("canvas")}function S(M,y,I){let z=1,F=j(M);if((F.width>I||F.height>I)&&(z=I/Math.max(F.width,F.height)),z<1){if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let K=Math.floor(z*F.width),tt=Math.floor(z*F.height);u===void 0&&(u=g(K,tt));let C=y?g(K,tt):u;return C.width=K,C.height=tt,C.getContext("2d").drawImage(M,0,0,K,tt),Lt("WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+K+"x"+tt+")."),C}return"data"in M&&Lt("WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),M}return M}function x(M){return(M.type!==pi||e.has("OES_texture_float_linear")!==!1&&e.has("EXT_color_buffer_float")!==!1)&&M.generateMipmaps}function b(M){t.generateMipmap(M)}function E(M){return M.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?t.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(M,y,I,z,F,K=!1){if(M!==null){if(t[M]!==void 0)return t[M];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let tt;z&&(tt=e.get("EXT_texture_norm16"),tt||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let C=y;if(y===t.RED&&(I===t.FLOAT&&(C=t.R32F),I===t.HALF_FLOAT&&(C=t.R16F),I===t.UNSIGNED_BYTE&&(C=t.R8),I===t.UNSIGNED_SHORT&&tt&&(C=tt.R16_EXT),I===t.SHORT&&tt&&(C=tt.R16_SNORM_EXT)),y===t.RED_INTEGER&&(I===t.UNSIGNED_BYTE&&(C=t.R8UI),I===t.UNSIGNED_SHORT&&(C=t.R16UI),I===t.UNSIGNED_INT&&(C=t.R32UI),I===t.BYTE&&(C=t.R8I),I===t.SHORT&&(C=t.R16I),I===t.INT&&(C=t.R32I)),y===t.RG&&(I===t.FLOAT&&(C=t.RG32F),I===t.HALF_FLOAT&&(C=t.RG16F),I===t.UNSIGNED_BYTE&&(C=t.RG8),I===t.UNSIGNED_SHORT&&tt&&(C=tt.RG16_EXT),I===t.SHORT&&tt&&(C=tt.RG16_SNORM_EXT)),y===t.RG_INTEGER&&(I===t.UNSIGNED_BYTE&&(C=t.RG8UI),I===t.UNSIGNED_SHORT&&(C=t.RG16UI),I===t.UNSIGNED_INT&&(C=t.RG32UI),I===t.BYTE&&(C=t.RG8I),I===t.SHORT&&(C=t.RG16I),I===t.INT&&(C=t.RG32I)),y===t.RGB_INTEGER&&(I===t.UNSIGNED_BYTE&&(C=t.RGB8UI),I===t.UNSIGNED_SHORT&&(C=t.RGB16UI),I===t.UNSIGNED_INT&&(C=t.RGB32UI),I===t.BYTE&&(C=t.RGB8I),I===t.SHORT&&(C=t.RGB16I),I===t.INT&&(C=t.RGB32I)),y===t.RGBA_INTEGER&&(I===t.UNSIGNED_BYTE&&(C=t.RGBA8UI),I===t.UNSIGNED_SHORT&&(C=t.RGBA16UI),I===t.UNSIGNED_INT&&(C=t.RGBA32UI),I===t.BYTE&&(C=t.RGBA8I),I===t.SHORT&&(C=t.RGBA16I),I===t.INT&&(C=t.RGBA32I)),y===t.RGB&&(I===t.UNSIGNED_SHORT&&tt&&(C=tt.RGB16_EXT),I===t.SHORT&&tt&&(C=tt.RGB16_SNORM_EXT),I===t.UNSIGNED_INT_5_9_9_9_REV&&(C=t.RGB9_E5),I===t.UNSIGNED_INT_10F_11F_11F_REV&&(C=t.R11F_G11F_B10F)),y===t.RGBA){let Y=K?Jo:Zt.getTransfer(F);I===t.FLOAT&&(C=t.RGBA32F),I===t.HALF_FLOAT&&(C=t.RGBA16F),I===t.UNSIGNED_BYTE&&(C=Y===se?t.SRGB8_ALPHA8:t.RGBA8),I===t.UNSIGNED_SHORT&&tt&&(C=tt.RGBA16_EXT),I===t.SHORT&&tt&&(C=tt.RGBA16_SNORM_EXT),I===t.UNSIGNED_SHORT_4_4_4_4&&(C=t.RGBA4),I===t.UNSIGNED_SHORT_5_5_5_1&&(C=t.RGB5_A1)}return C!==t.R16F&&C!==t.R32F&&C!==t.RG16F&&C!==t.RG32F&&C!==t.RGBA16F&&C!==t.RGBA32F||e.get("EXT_color_buffer_float"),C}function L(M,y){let I;return M?y===null||y===ki||y===on?I=t.DEPTH24_STENCIL8:y===pi?I=t.DEPTH32F_STENCIL8:y===fr&&(I=t.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ki||y===on?I=t.DEPTH_COMPONENT24:y===pi?I=t.DEPTH_COMPONENT32F:y===fr&&(I=t.DEPTH_COMPONENT16),I}function R(M,y){return x(M)===!0||M.isFramebufferTexture&&M.minFilter!==He&&M.minFilter!==Ye?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function N(M){let y=new WeakRef(M);n.get(M).__ref=y,m.add(y),v.register(M,y,y)}function G(M){let y=n.get(M).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function O(M){Q(M.target)}function H(M){q(M.target)}function Q(M){M.removeEventListener("dispose",O),G(M),function(y){let I=n.get(y);if(I.__webglInit===void 0)return;let z=y.source,F=p.get(z);if(F){let K=F[I.__cacheKey];K.usedTimes--,K.usedTimes===0&&nt(y),Object.keys(F).length===0&&p.delete(z)}n.remove(y)}(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function q(M){M.removeEventListener("dispose",H),G(M),function(y){let I=n.get(y);I.__depthDisposeCallback&&I.__depthDisposeCallback();let z=y.depthTexture;if(z&&z.renderTarget===y&&Q(z),y.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(I.__webglFramebuffer[K]))for(let tt=0;tt<I.__webglFramebuffer[K].length;tt++)t.deleteFramebuffer(I.__webglFramebuffer[K][tt]);else t.deleteFramebuffer(I.__webglFramebuffer[K]);I.__webglDepthbuffer&&t.deleteRenderbuffer(I.__webglDepthbuffer[K])}else{if(Array.isArray(I.__webglFramebuffer))for(let K=0;K<I.__webglFramebuffer.length;K++)t.deleteFramebuffer(I.__webglFramebuffer[K]);else t.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&t.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&t.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let K=0;K<I.__webglColorRenderbuffer.length;K++)I.__webglColorRenderbuffer[K]&&t.deleteRenderbuffer(I.__webglColorRenderbuffer[K]);I.__webglDepthRenderbuffer&&t.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let F=y.textures;for(let K=0,tt=F.length;K<tt;K++){let C=n.get(F[K]);C.__webglTexture&&(t.deleteTexture(C.__webglTexture),a.memory.textures--),n.remove(F[K])}n.remove(y)}(M)}function nt(M){let y=n.get(M);t.deleteTexture(y.__webglTexture);let I=M.source;delete p.get(I)[y.__cacheKey],a.memory.textures--}let k=0;function D(M,y){let I=n.get(M);if(M.isVideoTexture&&function(z){let F=a.render.frame;h.get(z)!==F&&(h.set(z,F),z.update())}(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&I.__version!==M.version){let z=M.image;if(z===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void ct(I,M,y);Lt("WebGLRenderer: Texture marked for update but image is incomplete")}}else M.isExternalTexture&&(I.__webglTexture=M.sourceTexture?M.sourceTexture:null);i.bindTexture(t.TEXTURE_2D,I.__webglTexture,t.TEXTURE0+y)}function J(M,y){let I=n.get(M);M.version>0&&I.__version!==M.version?function(z,F,K){if(F.image.length!==6)return;let tt=wt(z,F),C=F.source;i.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+K);let Y=n.get(C);if(C.version!==Y.__version||tt===!0){i.activeTexture(t.TEXTURE0+K);let gt=Zt.getPrimaries(Zt.workingColorSpace),V=F.colorSpace===hn?null:Zt.getPrimaries(F.colorSpace),At=F.colorSpace===hn||gt===V?t.NONE:t.BROWSER_DEFAULT_WEBGL;i.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(t.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let mt=F.isCompressedTexture||F.image[0].isCompressedTexture,St=F.image[0]&&F.image[0].isDataTexture,Xt=[];for(let Mt=0;Mt<6;Mt++)Xt[Mt]=mt||St?St?F.image[Mt].image:F.image[Mt]:S(F.image[Mt],!0,r.maxCubemapSize),Xt[Mt]=P(F,Xt[Mt]);let ie=Xt[0],Jt=s.convert(F.format,F.colorSpace),ht=s.convert(F.type),Et=w(F.internalFormat,Jt,ht,F.normalized,F.colorSpace),jt=F.isVideoTexture!==!0,oe=Y.__version===void 0||tt===!0,Kt=C.dataReady,qt,ue=R(F,ie);if(st(t.TEXTURE_CUBE_MAP,F),F.isDepthTexture){if(Et=L(F.format===Pi,F.type),oe)if(jt)i.texStorage2D(t.TEXTURE_CUBE_MAP,1,Et,ie.width,ie.height);else for(let Mt=0;Mt<6;Mt++)i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Et,ie.width,ie.height,0,Jt,ht,null)}else if(mt){jt&&oe&&i.texStorage2D(t.TEXTURE_CUBE_MAP,ue,Et,ie.width,ie.height);for(let Mt=0;Mt<6;Mt++){qt=Xt[Mt].mipmaps;for(let re=0;re<qt.length;re++){let Wt=qt[re];F.format!==Ii?Jt!==null?jt?Kt&&i.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re,0,0,Wt.width,Wt.height,Jt,Wt.data):i.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re,Et,Wt.width,Wt.height,0,Wt.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?Kt&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re,0,0,Wt.width,Wt.height,Jt,ht,Wt.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re,Et,Wt.width,Wt.height,0,Jt,ht,Wt.data)}}}else{if(qt=F.mipmaps,jt&&oe){qt.length>0&&ue++;let Mt=j(Xt[0]);i.texStorage2D(t.TEXTURE_CUBE_MAP,ue,Et,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(St){jt?Kt&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Xt[Mt].width,Xt[Mt].height,Jt,ht,Xt[Mt].data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Et,Xt[Mt].width,Xt[Mt].height,0,Jt,ht,Xt[Mt].data);for(let re=0;re<qt.length;re++){let Wt=qt[re].image[Mt].image;jt?Kt&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re+1,0,0,Wt.width,Wt.height,Jt,ht,Wt.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re+1,Et,Wt.width,Wt.height,0,Jt,ht,Wt.data)}}else{jt?Kt&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Jt,ht,Xt[Mt]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Et,Jt,ht,Xt[Mt]);for(let re=0;re<qt.length;re++){let Wt=qt[re];jt?Kt&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re+1,0,0,Jt,ht,Wt.image[Mt]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re+1,Et,Jt,ht,Wt.image[Mt])}}}x(F)&&F.mipmapsAutoUpdate===!0&&b(t.TEXTURE_CUBE_MAP),Y.__version=C.version,F.onUpdate&&F.onUpdate(F)}z.__version=F.version}(I,M,y):i.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+y)}let vt={[Mh]:t.REPEAT,[fs]:t.CLAMP_TO_EDGE,[Sh]:t.MIRRORED_REPEAT},pt={[He]:t.NEAREST,[gs]:t.NEAREST_MIPMAP_NEAREST,[ho]:t.NEAREST_MIPMAP_LINEAR,[Ye]:t.LINEAR,[bh]:t.LINEAR_MIPMAP_NEAREST,[Fn]:t.LINEAR_MIPMAP_LINEAR},et={[Nh]:t.NEVER,[Qo]:t.ALWAYS,[Dh]:t.LESS,[$o]:t.LEQUAL,[Uh]:t.EQUAL,[Ko]:t.GEQUAL,[Oh]:t.GREATER,[Fh]:t.NOTEQUAL};function st(M,y){let{magFilter:I,minFilter:z}=y;if(y.type===pi&&y.format!==ln&&y.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((I!==He||z!==He&&z!==gs)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=He,z=z!==He&&z!==Ye&&y.mipmaps.length>0?gs:He),t.texParameteri(M,t.TEXTURE_WRAP_S,vt[y.wrapS]),t.texParameteri(M,t.TEXTURE_WRAP_T,vt[y.wrapT]),M!==t.TEXTURE_3D&&M!==t.TEXTURE_2D_ARRAY||t.texParameteri(M,t.TEXTURE_WRAP_R,vt[y.wrapR]),t.texParameteri(M,t.TEXTURE_MAG_FILTER,pt[I]),t.texParameteri(M,t.TEXTURE_MIN_FILTER,pt[z]),y.compareFunction&&(t.texParameteri(M,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(M,t.TEXTURE_COMPARE_FUNC,et[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===He)return;if(y.minFilter!==ho&&y.minFilter!==Fn)return;if(y.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");t.texParameterf(M,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function wt(M,y){let I=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",O),N(y));let z=y.source,F=p.get(z);F===void 0&&(F={},p.set(z,F));let K=function(tt){let C=[];return C.push(tt.wrapS),C.push(tt.wrapT),C.push(tt.wrapR||0),C.push(tt.magFilter),C.push(tt.minFilter),C.push(tt.anisotropy),C.push(tt.internalFormat),C.push(tt.format),C.push(tt.type),C.push(tt.generateMipmaps),C.push(tt.mipmapsAutoUpdate),C.push(tt.premultiplyAlpha),C.push(tt.flipY),C.push(tt.unpackAlignment),C.push(tt.colorSpace),C.join()}(y);if(K!==M.__cacheKey){F[K]===void 0&&(F[K]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,I=!0),F[K].usedTimes++;let tt=F[M.__cacheKey];tt!==void 0&&(F[M.__cacheKey].usedTimes--,tt.usedTimes===0&&nt(y)),M.__cacheKey=K,M.__webglTexture=F[K].texture}return I}function ft(M,y,I){return Math.floor(Math.floor(M/I)/y)}function ct(M,y,I){let z=t.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(z=t.TEXTURE_2D_ARRAY),y.isData3DTexture&&(z=t.TEXTURE_3D);let F=wt(M,y),K=y.source;i.bindTexture(z,M.__webglTexture,t.TEXTURE0+I);let tt=n.get(K);if(K.version!==tt.__version||F===!0){if(i.activeTexture(t.TEXTURE0+I),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ht=Zt.getPrimaries(Zt.workingColorSpace),Et=y.colorSpace===hn?null:Zt.getPrimaries(y.colorSpace),jt=y.colorSpace===hn||ht===Et?t.NONE:t.BROWSER_DEFAULT_WEBGL;i.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}i.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment);let C=S(y.image,!1,r.maxTextureSize);C=P(y,C);let Y=s.convert(y.format,y.colorSpace),gt=s.convert(y.type),V,At=w(y.internalFormat,Y,gt,y.normalized,y.colorSpace,y.isVideoTexture);st(z,y);let mt=y.mipmaps,St=y.isVideoTexture!==!0,Xt=tt.__version===void 0||F===!0,ie=K.dataReady,Jt=R(y,C);if(y.isDepthTexture)At=L(y.format===Pi,y.type),Xt&&(St?i.texStorage2D(t.TEXTURE_2D,1,At,C.width,C.height):i.texImage2D(t.TEXTURE_2D,0,At,C.width,C.height,0,Y,gt,null));else if(y.isDataTexture)if(mt.length>0){St&&Xt&&i.texStorage2D(t.TEXTURE_2D,Jt,At,mt[0].width,mt[0].height);for(let ht=0,Et=mt.length;ht<Et;ht++)V=mt[ht],St?ie&&i.texSubImage2D(t.TEXTURE_2D,ht,0,0,V.width,V.height,Y,gt,V.data):i.texImage2D(t.TEXTURE_2D,ht,At,V.width,V.height,0,Y,gt,V.data);y.generateMipmaps=!1}else St?(Xt&&i.texStorage2D(t.TEXTURE_2D,Jt,At,C.width,C.height),ie&&function(ht,Et,jt,oe){let Kt=ht.updateRanges;if(Kt.length===0)i.texSubImage2D(t.TEXTURE_2D,0,0,0,Et.width,Et.height,jt,oe,Et.data);else{Kt.sort((Wt,be)=>Wt.start-be.start);let qt=0;for(let Wt=1;Wt<Kt.length;Wt++){let be=Kt[qt],ae=Kt[Wt],fe=be.start+be.count,We=ft(ae.start,Et.width,4),U=ft(be.start,Et.width,4);ae.start<=fe+1&&We===U&&ft(ae.start+ae.count-1,Et.width,4)===We?be.count=Math.max(be.count,ae.start+ae.count-be.start):(++qt,Kt[qt]=ae)}Kt.length=qt+1;let ue=i.getParameter(t.UNPACK_ROW_LENGTH),Mt=i.getParameter(t.UNPACK_SKIP_PIXELS),re=i.getParameter(t.UNPACK_SKIP_ROWS);i.pixelStorei(t.UNPACK_ROW_LENGTH,Et.width);for(let Wt=0,be=Kt.length;Wt<be;Wt++){let ae=Kt[Wt],fe=Math.floor(ae.start/4),We=Math.ceil(ae.count/4),U=fe%Et.width,Yn=Math.floor(fe/Et.width),Lr=We;i.pixelStorei(t.UNPACK_SKIP_PIXELS,U),i.pixelStorei(t.UNPACK_SKIP_ROWS,Yn),i.texSubImage2D(t.TEXTURE_2D,0,U,Yn,Lr,1,jt,oe,Et.data)}ht.clearUpdateRanges(),i.pixelStorei(t.UNPACK_ROW_LENGTH,ue),i.pixelStorei(t.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(t.UNPACK_SKIP_ROWS,re)}}(y,C,Y,gt)):i.texImage2D(t.TEXTURE_2D,0,At,C.width,C.height,0,Y,gt,C.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){St&&Xt&&i.texStorage3D(t.TEXTURE_2D_ARRAY,Jt,At,mt[0].width,mt[0].height,C.depth);for(let ht=0,Et=mt.length;ht<Et;ht++)if(V=mt[ht],y.format!==Ii)if(Y!==null)if(St){if(ie)if(y.layerUpdates.size>0){let jt=Ll(V.width,V.height,y.format,y.type);for(let oe of y.layerUpdates){let Kt=V.data.subarray(oe*jt/V.data.BYTES_PER_ELEMENT,(oe+1)*jt/V.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ht,0,0,oe,V.width,V.height,1,Y,Kt)}}else i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ht,0,0,0,V.width,V.height,C.depth,Y,V.data)}else i.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ht,At,V.width,V.height,C.depth,0,V.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?ie&&i.texSubImage3D(t.TEXTURE_2D_ARRAY,ht,0,0,0,V.width,V.height,C.depth,Y,gt,V.data):i.texImage3D(t.TEXTURE_2D_ARRAY,ht,At,V.width,V.height,C.depth,0,Y,gt,V.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{St&&Xt&&i.texStorage2D(t.TEXTURE_2D,Jt,At,mt[0].width,mt[0].height);for(let ht=0,Et=mt.length;ht<Et;ht++)V=mt[ht],y.format!==Ii?Y!==null?St?ie&&i.compressedTexSubImage2D(t.TEXTURE_2D,ht,0,0,V.width,V.height,Y,V.data):i.compressedTexImage2D(t.TEXTURE_2D,ht,At,V.width,V.height,0,V.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?ie&&i.texSubImage2D(t.TEXTURE_2D,ht,0,0,V.width,V.height,Y,gt,V.data):i.texImage2D(t.TEXTURE_2D,ht,At,V.width,V.height,0,Y,gt,V.data)}else if(y.isDataArrayTexture)if(St){if(Xt&&i.texStorage3D(t.TEXTURE_2D_ARRAY,Jt,At,C.width,C.height,C.depth),ie)if(y.layerUpdates.size>0){let ht=Ll(C.width,C.height,y.format,y.type);for(let Et of y.layerUpdates){let jt=C.data.subarray(Et*ht/C.data.BYTES_PER_ELEMENT,(Et+1)*ht/C.data.BYTES_PER_ELEMENT);i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Et,C.width,C.height,1,Y,gt,jt)}y.clearLayerUpdates()}else i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,Y,gt,C.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,0,At,C.width,C.height,C.depth,0,Y,gt,C.data);else if(y.isData3DTexture)St?(Xt&&i.texStorage3D(t.TEXTURE_3D,Jt,At,C.width,C.height,C.depth),ie&&i.texSubImage3D(t.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,Y,gt,C.data)):i.texImage3D(t.TEXTURE_3D,0,At,C.width,C.height,C.depth,0,Y,gt,C.data);else if(y.isFramebufferTexture){if(Xt)if(St)i.texStorage2D(t.TEXTURE_2D,Jt,At,C.width,C.height);else{let ht=C.width,Et=C.height;for(let jt=0;jt<Jt;jt++)i.texImage2D(t.TEXTURE_2D,jt,At,ht,Et,0,Y,gt,null),ht>>=1,Et>>=1}}else if(y.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let ht=t.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),C.hasAttribute("drawable")||C.setAttribute("drawable",""),C.parentNode!==ht)return ht.appendChild(C),d.add(y),ht.onpaint=(Kt)=>{let qt=Kt.changedElements;for(let ue of d)qt.includes(ue.image)&&(ue.needsUpdate=!0)},void ht.requestPaint();let Et;try{Et=ht.getElementImageDefaultSize(C)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;return void ht.requestPaint()}let jt=Math.ceil(Et.width),oe=Math.ceil(Et.height);if(jt===0||oe===0)return;(Xt||M.__width!==jt||M.__height!==oe)&&(i.texImage2D(t.TEXTURE_2D,0,t.RGBA8,jt,oe,0,t.RGBA,t.UNSIGNED_BYTE,null),M.__width=jt,M.__height=oe),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,C,{width:jt,height:oe}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(mt.length>0){if(St&&Xt){let ht=j(mt[0]);i.texStorage2D(t.TEXTURE_2D,Jt,At,ht.width,ht.height)}for(let ht=0,Et=mt.length;ht<Et;ht++)V=mt[ht],St?ie&&i.texSubImage2D(t.TEXTURE_2D,ht,0,0,Y,gt,V):i.texImage2D(t.TEXTURE_2D,ht,At,Y,gt,V);y.generateMipmaps=!1}else if(St){if(Xt){let ht=j(C);i.texStorage2D(t.TEXTURE_2D,Jt,At,ht.width,ht.height)}ie&&i.texSubImage2D(t.TEXTURE_2D,0,0,0,Y,gt,C)}else i.texImage2D(t.TEXTURE_2D,0,At,Y,gt,C);x(y)&&y.mipmapsAutoUpdate===!0&&b(z),tt.__version=K.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function at(M,y,I,z,F,K){let tt=s.convert(I.format,I.colorSpace),C=s.convert(I.type),Y=w(I.internalFormat,tt,C,I.normalized,I.colorSpace),gt=n.get(y),V=n.get(I);if(V.__renderTarget=y,!gt.__hasExternalTextures){let At=Math.max(1,y.width>>K),mt=Math.max(1,y.height>>K);F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?i.texImage3D(F,K,Y,At,mt,y.depth,0,tt,C,null):i.texImage2D(F,K,Y,At,mt,0,tt,C,null)}i.bindFramebuffer(t.FRAMEBUFFER,M),ot(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,z,F,V.__webglTexture,0,lt(y)):(F===t.TEXTURE_2D||F>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,z,F,V.__webglTexture,K),i.bindFramebuffer(t.FRAMEBUFFER,null)}function Pt(M,y,I){if(t.bindRenderbuffer(t.RENDERBUFFER,M),y.depthBuffer){let z=y.depthTexture,F=z&&z.isDepthTexture?z.type:null,K=L(y.stencilBuffer,F),tt=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ot(y)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,lt(y),K,y.width,y.height):I?t.renderbufferStorageMultisample(t.RENDERBUFFER,lt(y),K,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,K,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,tt,t.RENDERBUFFER,M)}else{let z=y.textures;for(let F=0;F<z.length;F++){let K=z[F],tt=s.convert(K.format,K.colorSpace),C=s.convert(K.type),Y=w(K.internalFormat,tt,C,K.normalized,K.colorSpace);ot(y)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,lt(y),Y,y.width,y.height):I?t.renderbufferStorageMultisample(t.RENDERBUFFER,lt(y),Y,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,Y,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function bt(M,y,I){let z=y.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(t.FRAMEBUFFER,M),!y.depthTexture||!y.depthTexture.isDepthTexture)throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let F=n.get(y.depthTexture);F.__renderTarget=y;let K=z?y.depthTexture.image[0]:y.depthTexture.image;F.__webglTexture&&K.width===y.width&&K.height===y.height||(K.width=y.width,K.height=y.height,y.depthTexture.needsUpdate=!0),z?J(y.depthTexture,0):D(y.depthTexture,0);let tt=F.__webglTexture,C=lt(y),Y=z?t.TEXTURE_CUBE_MAP_POSITIVE_X+I:t.TEXTURE_2D,gt=y.depthTexture.format===Pi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(y.depthTexture.format===ln)ot(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,gt,Y,tt,0,C):t.framebufferTexture2D(t.FRAMEBUFFER,gt,Y,tt,0);else{if(y.depthTexture.format!==Pi)throw Error("THREE.WebGLTextures: Unknown depthTexture format.");ot(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,gt,Y,tt,0,C):t.framebufferTexture2D(t.FRAMEBUFFER,gt,Y,tt,0)}}function Rt(M){let y=n.get(M),I=M.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==M.depthTexture){let z=M.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),z){let F=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,z.removeEventListener("dispose",F)};z.addEventListener("dispose",F),y.__depthDisposeCallback=F}y.__boundDepthTexture=z}if(M.depthTexture&&!y.__autoAllocateDepthBuffer)if(I)for(let z=0;z<6;z++)bt(y.__webglFramebuffer[z],M,z);else M.texture.mipmaps.length>0?bt(y.__webglFramebuffer[0],M,0):bt(y.__webglFramebuffer,M,0);else if(I){y.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(i.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[z]),y.__webglDepthbuffer[z]===void 0)y.__webglDepthbuffer[z]=t.createRenderbuffer(),Pt(y.__webglDepthbuffer[z],M,!1);else{let F=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[z];t.bindRenderbuffer(t.RENDERBUFFER,K),t.framebufferRenderbuffer(t.FRAMEBUFFER,F,t.RENDERBUFFER,K)}}else if(M.texture.mipmaps.length>0?i.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[0]):i.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),Pt(y.__webglDepthbuffer,M,!1);else{let z=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,F=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,F),t.framebufferRenderbuffer(t.FRAMEBUFFER,z,t.RENDERBUFFER,F)}i.bindFramebuffer(t.FRAMEBUFFER,null)}let it=[];function lt(M){return Math.min(r.maxSamples,M.samples)}function ot(M){let y=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function P(M,y){let{colorSpace:I,format:z,type:F}=M;return M.isCompressedTexture===!0||M.isVideoTexture===!0||I!==Zo&&I!==hn&&(Zt.getTransfer(I)===se?z===Ii&&F===si||Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",I)),y}function j(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=function(){let M=k;return M>=r.maxTextures&&Lt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,M},this.resetTextureUnits=function(){k=0},this.getTextureUnits=function(){return k},this.setTextureUnits=function(M){k=M},this.setTexture2D=D,this.setTexture2DArray=function(M,y){let I=n.get(M);M.isRenderTargetTexture===!1&&M.version>0&&I.__version!==M.version?ct(I,M,y):(M.isExternalTexture&&(I.__webglTexture=M.sourceTexture?M.sourceTexture:null),i.bindTexture(t.TEXTURE_2D_ARRAY,I.__webglTexture,t.TEXTURE0+y))},this.setTexture3D=function(M,y){let I=n.get(M);M.isRenderTargetTexture===!1&&M.version>0&&I.__version!==M.version?ct(I,M,y):i.bindTexture(t.TEXTURE_3D,I.__webglTexture,t.TEXTURE0+y)},this.setTextureCube=J,this.rebindTextures=function(M,y,I){let z=n.get(M);y!==void 0&&at(z.__webglFramebuffer,M,M.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),I!==void 0&&Rt(M)},this.setupRenderTarget=function(M){let y=M.texture,I=n.get(M),z=n.get(y);M.addEventListener("dispose",H),N(M);let F=M.textures,K=M.isWebGLCubeRenderTarget===!0,tt=F.length>1;if(tt||(z.__webglTexture===void 0&&(z.__webglTexture=t.createTexture()),z.__version=y.version,a.memory.textures++),K){I.__webglFramebuffer=[];for(let C=0;C<6;C++)if(y.mipmaps.length>0){I.__webglFramebuffer[C]=[];for(let Y=0;Y<y.mipmaps.length;Y++)I.__webglFramebuffer[C][Y]=t.createFramebuffer()}else I.__webglFramebuffer[C]=t.createFramebuffer()}else{if(y.mipmaps.length>0){I.__webglFramebuffer=[];for(let C=0;C<y.mipmaps.length;C++)I.__webglFramebuffer[C]=t.createFramebuffer()}else I.__webglFramebuffer=t.createFramebuffer();if(tt)for(let C=0,Y=F.length;C<Y;C++){let gt=n.get(F[C]);gt.__webglTexture===void 0&&(gt.__webglTexture=t.createTexture(),a.memory.textures++)}if(M.samples>0&&ot(M)===!1){I.__webglMultisampledFramebuffer=t.createFramebuffer(),I.__webglColorRenderbuffer=[],i.bindFramebuffer(t.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let C=0;C<F.length;C++){let Y=F[C];I.__webglColorRenderbuffer[C]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,I.__webglColorRenderbuffer[C]);let gt=s.convert(Y.format,Y.colorSpace),V=s.convert(Y.type),At=w(Y.internalFormat,gt,V,Y.normalized,Y.colorSpace,M.isXRRenderTarget===!0),mt=lt(M);t.renderbufferStorageMultisample(t.RENDERBUFFER,mt,At,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+C,t.RENDERBUFFER,I.__webglColorRenderbuffer[C])}t.bindRenderbuffer(t.RENDERBUFFER,null),M.depthBuffer&&(I.__webglDepthRenderbuffer=t.createRenderbuffer(),Pt(I.__webglDepthRenderbuffer,M,!0)),i.bindFramebuffer(t.FRAMEBUFFER,null)}}if(K){i.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture),st(t.TEXTURE_CUBE_MAP,y);for(let C=0;C<6;C++)if(y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)at(I.__webglFramebuffer[C][Y],M,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+C,Y);else at(I.__webglFramebuffer[C],M,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+C,0);x(y)?b(t.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),i.unbindTexture()}else if(tt){for(let C=0,Y=F.length;C<Y;C++){let gt=F[C],V=n.get(gt),At=t.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(At=M.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(At,V.__webglTexture),st(At,gt),at(I.__webglFramebuffer,M,gt,t.COLOR_ATTACHMENT0+C,At,0),x(gt)&&b(At)}i.unbindTexture()}else{let C=t.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(C=M.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(C,z.__webglTexture),st(C,y),y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)at(I.__webglFramebuffer[Y],M,y,t.COLOR_ATTACHMENT0,C,Y);else at(I.__webglFramebuffer,M,y,t.COLOR_ATTACHMENT0,C,0);x(y)?b(C):y.mipmaps.length>0&&t.texParameteri(C,t.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),i.unbindTexture()}M.depthBuffer&&Rt(M)},this.updateRenderTargetMipmap=function(M){let y=M.textures;for(let I=0,z=y.length;I<z;I++){let F=y[I];if(x(F)&&F.mipmapsAutoUpdate===!0){let K=E(M),tt=n.get(F).__webglTexture;i.bindTexture(K,tt),b(K),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(M){if(M.samples>0){if(ot(M)===!1){let{textures:y,width:I,height:z}=M,F=t.COLOR_BUFFER_BIT,K=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,tt=n.get(M),C=y.length>1;if(C)for(let Y=0;Y<y.length;Y++)i.bindFramebuffer(t.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,null),i.bindFramebuffer(t.FRAMEBUFFER,tt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.TEXTURE_2D,null,0);i.bindFramebuffer(t.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?i.bindFramebuffer(t.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):i.bindFramebuffer(t.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let Y=0;Y<y.length;Y++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(F|=t.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(F|=t.STENCIL_BUFFER_BIT)),C){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,tt.__webglColorRenderbuffer[Y]);let gt=n.get(y[Y]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,gt,0)}t.blitFramebuffer(0,0,I,z,0,0,I,z,F,t.NEAREST),l===!0&&(it.length=0,it.push(t.COLOR_ATTACHMENT0+Y),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&it.push(K),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,it))}if(i.bindFramebuffer(t.READ_FRAMEBUFFER,null),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),C)for(let Y=0;Y<y.length;Y++){i.bindFramebuffer(t.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,tt.__webglColorRenderbuffer[Y]);let gt=n.get(y[Y]).__webglTexture;i.bindFramebuffer(t.FRAMEBUFFER,tt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.TEXTURE_2D,gt,0)}i.bindFramebuffer(t.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let y=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}},this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=ot,this.dispose=function(){for(let M of m){let y=M.deref();y!==void 0&&(y.isRenderTarget===!0?q(y):Q(y))}m.clear(),d.clear()}}function z0(t,e){return{convert:function(i,n=hn){let r,s=Zt.getTransfer(n);if(i===si)return t.UNSIGNED_BYTE;if(i===po)return t.UNSIGNED_SHORT_4_4_4_4;if(i===mo)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Eh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Ah)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Th)return t.BYTE;if(i===wh)return t.SHORT;if(i===fr)return t.UNSIGNED_SHORT;if(i===uo)return t.INT;if(i===ki)return t.UNSIGNED_INT;if(i===pi)return t.FLOAT;if(i===mi)return t.HALF_FLOAT;if(i===Rh)return t.ALPHA;if(i===Ch)return t.RGB;if(i===Ii)return t.RGBA;if(i===ln)return t.DEPTH_COMPONENT;if(i===Pi)return t.DEPTH_STENCIL;if(i===Ih)return t.RED;if(i===fo)return t.RED_INTEGER;if(i===cn)return t.RG;if(i===go)return t.RG_INTEGER;if(i===_o)return t.RGBA_INTEGER;if(i===_s||i===vs||i===xs||i===ys)if(s===se){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(i===_s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(i===_s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===vo||i===xo||i===yo||i===Mo){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(i===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===So||i===bo||i===To||i===wo||i===Eo||i===Ms||i===Ao){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(i===So||i===bo)return s===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===To)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wo)return r.COMPRESSED_R11_EAC;if(i===Eo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ms)return r.COMPRESSED_RG11_EAC;if(i===Ao)return r.COMPRESSED_SIGNED_RG11_EAC}if(i===Ro||i===Co||i===Io||i===Po||i===Lo||i===No||i===Do||i===Uo||i===Oo||i===Fo||i===Bo||i===zo||i===Go||i===Ho){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(i===Ro)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Co)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Io)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Po)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lo)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===No)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Do)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uo)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oo)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fo)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bo)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zo)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Go)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ho)return s===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===Wo||i===ko||i===Vo){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(i===Wo)return s===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===Xo||i===jo||i===Ss||i===qo){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(i===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ss)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===on?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}}}var G0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H0=`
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

}`;class Du{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ps(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ni({vertexShader:G0,fragmentShader:H0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Uu extends Li{constructor(t,e){super();let i=this,n=null,r=1,s=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,p=null,m=typeof XRWebGLBinding<"u",v=new Du,_={},g=e.getContextAttributes(),S=null,x=null,b=[],E=[],w=new rt,L=null,R=null,N=new ze;N.viewport=new Qt;let G=new ze;G.viewport=new Qt;let O=[N,G],H=new Il,Q=null,q=null;function nt(et){let st=E.indexOf(et.inputSource);if(st===-1)return;let wt=b[st];wt!==void 0&&(wt.update(et.inputSource,et.frame,l||s),wt.dispatchEvent({type:et.type,data:et.inputSource}))}function k(){n.removeEventListener("select",nt),n.removeEventListener("selectstart",nt),n.removeEventListener("selectend",nt),n.removeEventListener("squeeze",nt),n.removeEventListener("squeezestart",nt),n.removeEventListener("squeezeend",nt),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",D);for(let et=0;et<b.length;et++){let st=E[et];st!==null&&(E[et]=null,b[et].disconnect(st))}Q=null,q=null,v.reset();for(let et in _)delete _[et];if(t.setRenderTarget(S),u=null,d=null,h=null,n=null,x=null,pt.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(w.width,w.height,!1),R!==null){let et=R.camera;et.fov=R.fov,et.zoom=R.zoom,et.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}function D(et){for(let st=0;st<et.removed.length;st++){let wt=et.removed[st],ft=E.indexOf(wt);ft>=0&&(E[ft]=null,b[ft].disconnect(wt))}for(let st=0;st<et.added.length;st++){let wt=et.added[st],ft=E.indexOf(wt);if(ft===-1){for(let at=0;at<b.length;at++){if(at>=E.length){E.push(wt),ft=at;break}if(E[at]===null){E[at]=wt,ft=at;break}}if(ft===-1)break}let ct=b[ft];ct&&ct.connect(wt)}}function J(et,st){st===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(st.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let st=b[et];return st===void 0&&(st=new _r,b[et]=st),st.getTargetRaySpace()},this.getControllerGrip=function(et){let st=b[et];return st===void 0&&(st=new _r,b[et]=st),st.getGripSpace()},this.getHand=function(et){let st=b[et];return st===void 0&&(st=new _r,b[et]=st),st.getHandSpace()},this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,i.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(n,e)),h},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(et){if(n=et,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",nt),n.addEventListener("selectstart",nt),n.addEventListener("selectend",nt),n.addEventListener("squeeze",nt),n.addEventListener("squeezestart",nt),n.addEventListener("squeezeend",nt),n.addEventListener("end",k),n.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(w),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,wt=null,ft=null;g.depth&&(ft=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?Pi:ln,wt=g.stencil?on:ki);let ct={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ct),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ze(d.textureWidth,d.textureHeight,{format:Ii,type:si,depthTexture:new Vi(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(n,e,st),n.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Ze(u.framebufferWidth,u.framebufferHeight,{format:Ii,type:si,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await n.requestReferenceSpace(a),pt.setContext(n),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()},this.updateCamera=function(et){if(n===null)return;let{near:st,far:wt}=et;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(wt=v.depthFar)),H.near=G.near=N.near=st,H.far=G.far=N.far=wt,Q===H.near&&q===H.far||(n.updateRenderState({depthNear:H.near,depthFar:H.far}),Q=H.near,q=H.far),H.layers.mask=6|et.layers.mask,N.layers.mask=-5&H.layers.mask,G.layers.mask=-3&H.layers.mask;let ft=et.parent,ct=H.cameras;J(H,ft);for(let at=0;at<ct.length;at++)J(ct[at],ft);H.projectionMatrix.copy(N.projectionMatrix),H.projectionMatrixInverse.copy(N.projectionMatrixInverse),R===null&&et.isPerspectiveCamera&&(R={camera:et,fov:et.fov,zoom:et.zoom}),function(at,Pt,bt){bt===null?at.matrix.copy(Pt.matrixWorld):(at.matrix.copy(bt.matrixWorld),at.matrix.invert(),at.matrix.multiply(Pt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(Pt.projectionMatrix),at.projectionMatrixInverse.copy(Pt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=2*us*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}(et,H,ft)},this.getCamera=function(){return H},this.getFoveation=function(){if(d!==null||u!==null)return o},this.setFoveation=function(et){o=et,d!==null&&(d.fixedFoveation=et),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=et)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)},this.getCameraTexture=function(et){return _[et]};let vt=null,pt=new yu;pt.setAnimationLoop(function(et,st){if(c=st.getViewerPose(l||s),p=st,c!==null){let wt=c.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let ft=!1;wt.length!==H.cameras.length&&(H.cameras.length=0,ft=!0);for(let at=0;at<wt.length;at++){let Pt=wt[at],bt=null;if(u!==null)bt=u.getViewport(Pt);else{let it=h.getViewSubImage(d,Pt);bt=it.viewport,at===0&&(t.setRenderTargetTextures(x,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(x))}let Rt=O[at];Rt===void 0&&(Rt=new ze,Rt.layers.enable(at),Rt.viewport=new Qt,O[at]=Rt),Rt.matrix.fromArray(Pt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Pt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(bt.x,bt.y,bt.width,bt.height),at===0&&(H.matrix.copy(Rt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ft===!0&&H.cameras.push(Rt)}let ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&m){h=i.getBinding();let at=h.getDepthInformation(wt[0]);at&&at.isValid&&at.texture&&v.init(at,n.renderState)}if(ct&&ct.includes("camera-access")&&m){t.state.unbindTexture(),h=i.getBinding();for(let at=0;at<wt.length;at++){let Pt=wt[at].camera;if(Pt){let bt=_[Pt];bt||(bt=new Ps,_[Pt]=bt);let Rt=h.getCameraImage(Pt);bt.sourceTexture=Rt}}}}for(let wt=0;wt<b.length;wt++){let ft=E[wt],ct=b[wt];ft!==null&&ct!==void 0&&ct.update(ft,st,l||s)}vt&&vt(et,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),p=null}),this.setAnimationLoop=function(et){vt=et},this.dispose=function(){}}}var W0=new Ot,Ou=new Ft;function k0(t,e){function i(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,i(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,i(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,i(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===Ie&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,i(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===Ie&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,i(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,i(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,i(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),{envMap:o,envMapRotation:l}=a;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(Ou),r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,i(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,i(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,fl(t)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isNodeMaterial?s.uniformsNeedUpdate=!1:s.isMeshBasicMaterial?n(r,s):s.isMeshLambertMaterial?(n(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(r,s),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(r,s)):s.isMeshPhongMaterial?(n(r,s),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(r,s),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,i(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,i(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(r,s),s.isMeshPhysicalMaterial&&function(c,h,d){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,i(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,i(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,i(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,i(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,i(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,i(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ie&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,i(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,i(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,i(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,i(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,i(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,i(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,i(h.specularIntensityMap,c.specularIntensityMapTransform))}(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far}(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,i(h.map,c.mapTransform))}(r,s),s.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(r,s)):s.isPointsMaterial?function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,i(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,i(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(r,s,a,o):s.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,i(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,i(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function V0(t,e,i,n){let r={},s={};function a(d,u,p,m){if(function(v,_,g,S){let x=v.value,b=_+"_"+g;if(Array.isArray(x)){S[b]===void 0&&(S[b]=[]);let E=S[b],w=!1;for(let L=0;L<x.length;L++)l(x[L],E,L)===!0&&(w=!0);return w}return l(x,S,b)}(d,u,p,m)===!0){let{__offset:v,value:_}=d;if(Array.isArray(_)){let g=0;for(let S=0;S<_.length;S++){let x=_[S],b=c(x,!0);o(x,d.__data,g),g+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else o(_,d.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,v,d.__data)}}function o(d,u,p){typeof d=="number"||typeof d=="boolean"?u[p]=d:d.isMatrix3?(u[p]=d.elements[0],u[p+1]=d.elements[1],u[p+2]=d.elements[2],u[p+3]=0,u[p+4]=d.elements[3],u[p+5]=d.elements[4],u[p+6]=d.elements[5],u[p+7]=0,u[p+8]=d.elements[6],u[p+9]=d.elements[7],u[p+10]=d.elements[8],u[p+11]=0):ArrayBuffer.isView(d)?u.set(d.subarray(0,u.length-p),p):d.toArray(u,p)}function l(d,u,p){if(u[p]===void 0)return typeof d=="number"||typeof d=="boolean"?u[p]=d:ArrayBuffer.isView(d)?u[p]=d.slice():u[p]=d.clone(),!0;{let m=u[p];if(typeof d=="number"||typeof d=="boolean"){if(m!==d)return u[p]=d,!0}else{if(ArrayBuffer.isView(d))return!0;if(m.equals(d)===!1)return m.copy(d),!0}}return!1}function c(d,u){let p={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(p.boundary=4,p.storage=4):d.isVector2?(p.boundary=8,p.storage=8):d.isVector3||d.isColor?(p.boundary=16,p.storage=12):d.isVector4?(p.boundary=16,p.storage=16):d.isMatrix3?(p.boundary=16,p.storage=48):d.isMatrix4?(p.boundary=16,p.storage=64):d.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(d)?(p.boundary=16,p.storage=d.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",d),u===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function h(d){let u=d.target;u.removeEventListener("dispose",h),t.deleteBuffer(r[u.id]),delete r[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p,r[d.id])},update:function(d,u){let p=r[d.id];p===void 0&&(function(_){let g=_.uniforms,S=0,x=16;for(let E=0,w=g.length;E<w;E++){let L=Array.isArray(g[E])?g[E]:[g[E]];for(let R=0,N=L.length;R<N;R++){let G=L[R],O=Array.isArray(G.value)?G.value:[G.value],H=Array.isArray(g[E])||Array.isArray(G.value),Q=S;for(let nt=0,k=O.length;nt<k;nt++){let D=c(O[nt],H),J=S%x,vt=J%D.boundary,pt=J+vt;S+=vt,pt!==0&&x-pt<D.storage&&(S+=x-pt),nt===0&&(Q=S),S+=D.storage}let q=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new q((S-Q)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Q}}let b=S%x;b>0&&(S+=x-b),_.__size=S,_.__cache={}}(d),p=function(_){let g=t.createBuffer(),{__size:S,usage:x}=_;return t.bindBuffer(t.UNIFORM_BUFFER,g),t.bufferData(t.UNIFORM_BUFFER,S,x),t.bindBuffer(t.UNIFORM_BUFFER,null),g}(d),r[d.id]=p,d.addEventListener("dispose",h));let m=u.program;n.updateUBOMapping(d,m);let v=e.render.frame;s[d.id]!==v&&(function(_){let g=r[_.id],{uniforms:S,__cache:x}=_;t.bindBuffer(t.UNIFORM_BUFFER,g);for(let b=0,E=S.length;b<E;b++){let w=S[b];if(Array.isArray(w))for(let L=0,R=w.length;L<R;L++)a(w[L],b,L,x);else a(w,b,0,x)}t.bindBuffer(t.UNIFORM_BUFFER,null)}(d),s[d.id]=v)},dispose:function(){for(let d in r)t.deleteBuffer(r[d]);r={},s={}}}}Ou.set(-1,0,0,0,1,0,0,0,1);var X0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function j0(){return _i===null&&(_i=new ol(X0,16,16,cn,mi),_i.name="DFG_LUT",_i.minFilter=Ye,_i.magFilter=Ye,_i.wrapS=fs,_i.wrapT=fs,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}class Fl{constructor(t={}){let{canvas:e=Bh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=si}=t,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=u,v=new Set([_o,go,fo]),_=new Set([si,ki,fr,on,po,mo]),g=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,E=null,w=[],L=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,G=!1,O=null,H=null,Q=null,q=null;this._outputColorSpace=Lh;let nt=0,k=0,D=null,J=-1,vt=null,pt=new Qt,et=new Qt,st=null,wt=new Dt(0),ft=0,{width:ct,height:at}=e,Pt=1,bt=null,Rt=null,it=new Qt(0,0,ct,at),lt=new Qt(0,0,ct,at),ot=!1,P=new Hi,j=new vr,M=!1,y=!1,I=new Ot,z=new A,F=new Qt,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function C(){return D===null?Pt:1}let Y,gt,V,At,mt,St,Xt,ie,Jt,ht,Et,jt,oe,Kt,qt,ue,Mt,re,Wt,be,ae,fe,We,U=i;function Yn(T,B){return e.getContext(T,B)}try{let T={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hc}`),e.addEventListener("webglcontextlost",da,!1),e.addEventListener("webglcontextrestored",pa,!1),e.addEventListener("webglcontextcreationerror",ma,!1),U===null){if(U=Yn("webgl2",T),U===null)throw Yn("webgl2")?Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lr()}catch(T){throw e.removeEventListener("webglcontextlost",da,!1),e.removeEventListener("webglcontextrestored",pa,!1),e.removeEventListener("webglcontextcreationerror",ma,!1),It("WebGLRenderer: "+T.message),T}function Lr(){Y=new rg(U),Y.init(),ae=new z0(U,Y),gt=new Jf(U,Y,t,ae),V=new F0(U,Y),gt.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),H=U.createFramebuffer(),Q=U.createFramebuffer(),q=U.createFramebuffer(),At=new og(U),mt=new b0,St=new B0(U,Y,V,mt,gt,ae,At),Xt=new ng(N),ie=new hp(U),fe=new Yf(U,ie),Jt=new sg(U,ie,At,fe),ht=new cg(U,Jt,ie,fe,At),re=new lg(U,gt,St),qt=new $f(mt),Et=new S0(N,Xt,Y,gt,fe,qt),jt=new k0(N,mt),oe=new w0,Kt=new P0(Y),Mt=new qf(N,Xt,V,ht,p,o),ue=new O0(N,ht,gt),We=new V0(U,At,gt,V),Wt=new Zf(U,Y,At),be=new ag(U,Y,At),At.programs=Et.programs,N.capabilities=gt,N.extensions=Y,N.properties=mt,N.renderLists=oe,N.shadowMap=ue,N.state=V,N.info=At}m!==si&&(R=new ug(m,e.width,e.height,a,n,r));let ge=new Uu(N,U);function da(T){T.preventDefault(),il("WebGLRenderer: Context Lost."),G=!0}function pa(){il("WebGLRenderer: Context Restored."),G=!1;let T=At.autoReset,B=ue.enabled,W=ue.autoUpdate,Z=ue.needsUpdate,X=ue.type;Lr(),At.autoReset=T,ue.enabled=B,ue.autoUpdate=W,ue.needsUpdate=Z,ue.type=X}function ma(T){It("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ql(T){let B=T.target;B.removeEventListener("dispose",ql),function(W){(function(Z){let X=mt.get(Z).programs;X!==void 0&&(X.forEach(function(ut){Et.releaseProgram(ut)}),(Z.isShaderMaterial||Z.isNodeMaterial)&&Et.releaseShaderCache(Z))})(W),mt.remove(W)}(B)}function Yl(T,B,W,Z){O!==null&&T.isNodeMaterial&&O.setObject(Z,T),M===!0&&qt.setState(T,W,!1),T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=Ie,T.needsUpdate=!0,Zn(T,B,Z),T.side=Un,T.needsUpdate=!0,Zn(T,B,Z),T.side=Pe):Zn(T,B,Z)}this.xr=ge,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=Y.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Y.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Pt},this.setPixelRatio=function(T){T!==void 0&&T!==Pt&&(Pt=T,this.setSize(ct,at,!1))},this.getSize=function(T){return T.set(ct,at)},this.setSize=function(T,B,W=!0){ge.isPresenting?Lt("WebGLRenderer: Can't change size while VR device is presenting."):(ct=T,at=B,e.width=Math.floor(T*Pt),e.height=Math.floor(B*Pt),W===!0&&(e.style.width=T+"px",e.style.height=B+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,B))},this.getDrawingBufferSize=function(T){return T.set(ct*Pt,at*Pt).floor()},this.setDrawingBufferSize=function(T,B,W){ct=T,at=B,Pt=W,e.width=Math.floor(T*W),e.height=Math.floor(B*W),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(m!==si){if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])}else It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(T){return T.copy(pt)},this.getViewport=function(T){return T.copy(it)},this.setViewport=function(T,B,W,Z){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,B,W,Z),V.viewport(pt.copy(it).multiplyScalar(C()).round())},this.getScissor=function(T){return T.copy(lt)},this.setScissor=function(T,B,W,Z){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,B,W,Z),V.scissor(et.copy(lt).multiplyScalar(C()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(T){V.setScissorTest(ot=T)},this.setOpaqueSort=function(T){bt=T},this.setTransparentSort=function(T){Rt=T},this.getClearColor=function(T){return T.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,W=!0){let Z=0;if(T){let X=!1;if(D!==null){let ut=D.texture.format;X=v.has(ut)}if(X){let ut=D.texture.type,_t=_.has(ut),xt=Mt.getClearColor(),yt=Mt.getClearAlpha(),{r:Ut,g:kt,b:$t}=xt;_t?(g[0]=Ut,g[1]=kt,g[2]=$t,g[3]=yt,U.clearBufferuiv(U.COLOR,0,g)):(S[0]=Ut,S[1]=kt,S[2]=$t,S[3]=yt,U.clearBufferiv(U.COLOR,0,S))}else Z|=U.COLOR_BUFFER_BIT}B&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",da,!1),e.removeEventListener("webglcontextrestored",pa,!1),e.removeEventListener("webglcontextcreationerror",ma,!1),R!==null&&R.dispose(),Mt.dispose(),oe.dispose(),Kt.dispose(),St.dispose(),mt.dispose(),Xt.dispose(),ht.dispose(),Jt.dispose(),fe.dispose(),We.dispose(),Et.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Zl),ge.removeEventListener("sessionend",Jl),qi.stop()},this.renderBufferDirect=function(T,B,W,Z,X,ut){B===null&&(B=K);let _t=X.isMesh&&X.matrixWorld.determinantAffine()<0,xt=function(Yt,le,Se,Nt,Bt){le.isScene!==!0&&(le=K),St.resetTextureUnits();let Ke=le.fog,_a=Nt.isMeshStandardMaterial||Nt.isMeshLambertMaterial||Nt.isMeshPhongMaterial?le.environment:null,Jn=D===null?N.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Zt.workingColorSpace,$n=Nt.isMeshStandardMaterial||Nt.isMeshLambertMaterial&&!Nt.envMap||Nt.isMeshPhongMaterial&&!Nt.envMap,ai=Xt.get(Nt.envMap||_a,$n),vn=Nt.vertexColors===!0&&!!Se.attributes.color&&Se.attributes.color.itemSize===4,Mi=!!Se.attributes.tangent&&(!!Nt.normalMap||Nt.anisotropy>0),va=!!Se.morphAttributes.position,xn=!!Se.morphAttributes.normal,Zu=!!Se.morphAttributes.color,xa=di;Nt.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(xa=N.toneMapping));let rc=Se.morphAttributes.position||Se.morphAttributes.normal||Se.morphAttributes.color,Ju=rc!==void 0?rc.length:0,zt=mt.get(Nt),Si=E.state.lights;if(M===!0&&(y===!0||Yt!==vt)){let ne=Yt===vt&&Nt.id===J;qt.setState(Nt,Yt,ne)}let Qe=!1,ya=!1;Nt.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Si.state.version||Bt.isBatchedMesh&&zt.batching===!1?Qe=!0:Bt.isBatchedMesh||zt.batching!==!0?Bt.isBatchedMesh&&zt.batchingColor===!0&&Bt._colorsTexture===null||Bt.isBatchedMesh&&zt.batchingColor===!1&&Bt._colorsTexture!==null||Bt.isInstancedMesh&&zt.instancing===!1?Qe=!0:Bt.isInstancedMesh||zt.instancing!==!0?Bt.isSkinnedMesh&&zt.skinning===!1?Qe=!0:Bt.isSkinnedMesh||zt.skinning!==!0?Bt.isInstancedMesh&&zt.instancingColor===!0&&Bt.instanceColor===null||Bt.isInstancedMesh&&zt.instancingColor===!1&&Bt.instanceColor!==null||Bt.isInstancedMesh&&zt.instancingMorph===!0&&Bt.morphTexture===null||Bt.isInstancedMesh&&zt.instancingMorph===!1&&Bt.morphTexture!==null||zt.envMap!==ai||Nt.fog===!0&&zt.fog!==Ke?Qe=!0:zt.numClippingPlanes===void 0||zt.numClippingPlanes===qt.numPlanes&&zt.numIntersection===qt.numIntersection?zt.vertexAlphas!==vn||zt.vertexTangents!==Mi||zt.morphTargets!==va||zt.morphNormals!==xn||zt.morphColors!==Zu||zt.morphTargetsCount!==Ju||zt.numLightProbeGrids!==tc(E.state.lightProbeGridArray)?Qe=!0:zt.outputColorSpace===Jn&&zt.toneMapping===xa||(ya=!0):Qe=!0:Qe=!0:Qe=!0:Qe=!0:(Qe=!0,zt.__version=Nt.version);let Ui=zt.currentProgram;Qe!==!0&&ya!==!0||(Ui=ya===!0?function(ne,Oe,Ve,Qn,ac){let Yi=mt.get(ne),oc=Yi.currentProgram.id+","+Qn+","+ac,tr=Yi.programVariants.get(oc);return tr===void 0?(tr=Zn(ne,Oe,Ve),Yi.programVariants.set(oc,tr)):(Yi.currentProgram=tr,Yi.uniformsList=null,Yi.outputColorSpace=Qn,Yi.toneMapping=ac),tr}(Nt,le,Bt,Jn,xa):Zn(Nt,le,Bt),O&&Nt.isNodeMaterial&&O.onUpdateProgram(Nt,Ui,zt));let sc=!1,Kn=!1,Ma=!1,ce=Ui.getUniforms(),Ue=zt.uniforms;if(V.useProgram(Ui.program)&&(sc=!0,Kn=!0,Ma=!0),Nt.id!==J&&(J=Nt.id,Kn=!0),sc||vt!==Yt){V.buffers.depth.getReversed()&&Yt.reversedDepth!==!0&&(Yt._reversedDepth=!0,Yt.updateProjectionMatrix()),ce.setValue(U,"projectionMatrix",Yt.projectionMatrix),ce.setValue(U,"viewMatrix",Yt.matrixWorldInverse);let ne=ce.map.cameraPosition;ne!==void 0&&ne.setValue(U,z.setFromMatrixPosition(Yt.matrixWorld)),gt.logarithmicDepthBuffer&&ce.setValue(U,"logDepthBufFC",2/(Math.log(Yt.far+1)/Math.LN2)),(Nt.isMeshPhongMaterial||Nt.isMeshToonMaterial||Nt.isMeshLambertMaterial||Nt.isMeshBasicMaterial||Nt.isMeshStandardMaterial||Nt.isShaderMaterial)&&ce.setValue(U,"isOrthographic",Yt.isOrthographicCamera===!0),vt!==Yt&&(vt=Yt,Kn=!0,Ma=!0)}if(zt.needsLights&&(Si.state.sunShadowMap.length>0&&ce.setValue(U,"sunShadowMap",Si.state.sunShadowMap,St),Si.state.directionalShadowMap.length>0&&ce.setValue(U,"directionalShadowMap",Si.state.directionalShadowMap,St),Si.state.spotShadowMap.length>0&&ce.setValue(U,"spotShadowMap",Si.state.spotShadowMap,St),Si.state.pointShadowMap.length>0&&ce.setValue(U,"pointShadowMap",Si.state.pointShadowMap,St)),Bt.isSkinnedMesh){ce.setOptional(U,Bt,"bindMatrix"),ce.setOptional(U,Bt,"bindMatrixInverse");let ne=Bt.skeleton;ne&&(ne.boneTexture===null&&ne.computeBoneTexture(),ce.setValue(U,"boneTexture",ne.boneTexture,St))}Bt.isBatchedMesh&&(ce.setOptional(U,Bt,"batchingTexture"),ce.setValue(U,"batchingTexture",Bt._matricesTexture,St),ce.setOptional(U,Bt,"batchingIdTexture"),ce.setValue(U,"batchingIdTexture",Bt._indirectTexture,St),ce.setOptional(U,Bt,"batchingColorTexture"),Bt._colorsTexture!==null&&ce.setValue(U,"batchingColorTexture",Bt._colorsTexture,St));let Sa=Se.morphAttributes;if(Sa.position===void 0&&Sa.normal===void 0&&Sa.color===void 0||re.update(Bt,Se,Ui),(Kn||zt.receiveShadow!==Bt.receiveShadow)&&(zt.receiveShadow=Bt.receiveShadow,ce.setValue(U,"receiveShadow",Bt.receiveShadow)),(Nt.isMeshStandardMaterial||Nt.isMeshLambertMaterial||Nt.isMeshPhongMaterial)&&Nt.envMap===null&&le.environment!==null&&(Ue.envMapIntensity.value=le.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=j0()),Kn){if(ce.setValue(U,"toneMappingExposure",N.toneMappingExposure),zt.needsLights&&(ke=Ma,(ti=Ue).ambientLightColor.needsUpdate=ke,ti.sunLights.needsUpdate=ke,ti.sunLightShadows.needsUpdate=ke,ti.directionalLights.needsUpdate=ke,ti.directionalLightShadows.needsUpdate=ke,ti.pointLights.needsUpdate=ke,ti.pointLightShadows.needsUpdate=ke,ti.spotLights.needsUpdate=ke,ti.spotLightShadows.needsUpdate=ke,ti.rectAreaLights.needsUpdate=ke,ti.hemisphereLights.needsUpdate=ke),Ke&&Nt.fog===!0&&jt.refreshFogUniforms(Ue,Ke),jt.refreshMaterialUniforms(Ue,Nt,Pt,at,E.state.transmissionRenderTarget[Yt.id]),zt.needsLights&&zt.numLightProbeGrids>0){let ne=x,Oe=0;for(let Ve of E.state.lightProbeGridArray)Ve.texture!==null&&(ne.textures[Oe]=Ve.texture,ne.min[Oe]=Ve.boundingBox.min,ne.max[Oe]=Ve.boundingBox.max,ne.resolution[Oe]=Ve.resolution,ne.intensity[Oe]=Ve.intensity,Oe++);for(let Ve in ne)ne[Ve].length=Oe;Ue.probesSH.value=ne.textures,Ue.probesMin.value=ne.min,Ue.probesMax.value=ne.max,Ue.probesResolution.value=ne.resolution,Ue.probesIntensity.value=ne.intensity}Rr.upload(U,ec(zt),Ue,St)}var ti,ke;if(Nt.isShaderMaterial&&Nt.uniformsNeedUpdate===!0&&(Rr.upload(U,ec(zt),Ue,St),Nt.uniformsNeedUpdate=!1),Nt.isSpriteMaterial&&ce.setValue(U,"center",Bt.center),ce.setValue(U,"modelViewMatrix",Bt.modelViewMatrix),ce.setValue(U,"normalMatrix",Bt.normalMatrix),ce.setValue(U,"modelMatrix",Bt.matrixWorld),Nt.uniformsGroups!==void 0){let ne=Nt.uniformsGroups;for(let Oe=0,Ve=ne.length;Oe<Ve;Oe++){let Qn=ne[Oe];We.update(Qn,Ui),We.bind(Qn,Ui)}}return Ui}(T,B,W,Z,X);V.setMaterial(Z,_t);let yt=W.index,Ut=1;if(Z.wireframe===!0){if(yt=Jt.getWireframeAttribute(W),yt===void 0)return;Ut=2}let kt=W.drawRange,$t=W.attributes.position,Tt=kt.start*Ut,Vt=(kt.start+kt.count)*Ut;ut!==null&&(Tt=Math.max(Tt,ut.start*Ut),Vt=Math.min(Vt,(ut.start+ut.count)*Ut)),yt!==null?(Tt=Math.max(Tt,0),Vt=Math.min(Vt,yt.count)):$t!=null&&(Tt=Math.max(Tt,0),Vt=Math.min(Vt,$t.count));let ve=Vt-Tt;if(ve<0||ve===1/0)return;let de;fe.setup(X,Z,xt,W,yt);let pe=Wt;if(yt!==null&&(de=ie.get(yt),pe=be,pe.setIndex(de)),X.isMesh)Z.wireframe===!0?(V.setLineWidth(Z.wireframeLinewidth*C()),pe.setMode(U.LINES)):pe.setMode(U.TRIANGLES);else if(X.isLine){let Yt=Z.linewidth;Yt===void 0&&(Yt=1),V.setLineWidth(Yt*C()),X.isLineSegments?pe.setMode(U.LINES):X.isLineLoop?pe.setMode(U.LINE_LOOP):pe.setMode(U.LINE_STRIP)}else X.isPoints?pe.setMode(U.POINTS):X.isSprite&&pe.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(Y.get("WEBGL_multi_draw"))pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let{_multiDrawStarts:Yt,_multiDrawCounts:le,_multiDrawCount:Se}=X,Nt=yt?ie.get(yt).bytesPerElement:1,Bt=mt.get(Z).currentProgram.getUniforms();for(let Ke=0;Ke<Se;Ke++)Bt.setValue(U,"_gl_DrawID",Ke),pe.render(Yt[Ke]/Nt,le[Ke])}else if(X.isInstancedMesh)pe.renderInstances(Tt,ve,X.count);else if(W.isInstancedBufferGeometry){let Yt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,le=Math.min(W.instanceCount,Yt);pe.renderInstances(Tt,ve,le)}else pe.render(Tt,ve)},this.compile=function(T,B,W=null){W===null&&(W=T),O!==null&&O.renderStart(T,B,W),E=Kt.get(W),E.init(B),L.push(E),W.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),T!==W&&T.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),y=this.localClippingEnabled,M=qt.init(this.clippingPlanes,y),M===!0&&qt.setGlobalState(this.clippingPlanes,B),O!==null&&ue.render(E.state.shadowsArray,W,B);let Z=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ut=X.material;if(ut)if(Array.isArray(ut))for(let _t=0;_t<ut.length;_t++){let xt=ut[_t];Yl(xt,W,B,X),Z.add(xt)}else Yl(ut,W,B,X),Z.add(ut)}),E=L.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(T,B,W=null){let Z=this.compile(T,B,W);return new Promise((X)=>{function ut(){Z.forEach(function(_t){let xt=mt.get(_t).currentProgram;(xt===void 0||xt.isReady())&&Z.delete(_t)}),Z.size!==0?setTimeout(ut,10):X(T)}Y.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let fa=null;function Zl(){qi.stop()}function Jl(){qi.start()}let qi=new yu;function ga(T,B,W,Z){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let ut=B.isArrayCamera?j:P;if(!T.frustumCulled||T.intersectsFrustum(ut)){Z&&F.setFromMatrixPosition(T.matrixWorld).applyMatrix4(I);let _t=ht.update(T),xt=T.material;xt.visible&&b.push(T,_t,xt,W,F.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let ut=B.isArrayCamera?j:P;if(!T.frustumCulled||T.intersectsFrustum(ut)){let _t=ht.update(T),xt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),F.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),F.copy(_t.boundingSphere.center)),F.applyMatrix4(T.matrixWorld).applyMatrix4(I)),Array.isArray(xt)){let yt=_t.groups;for(let Ut=0,kt=yt.length;Ut<kt;Ut++){let $t=yt[Ut],Tt=xt[$t.materialIndex];Tt&&Tt.visible&&b.push(T,_t,Tt,W,F.z,$t,B)}}else xt.visible&&b.push(T,_t,xt,W,F.z,null,B)}}}let X=T.children;for(let ut=0,_t=X.length;ut<_t;ut++)ga(X[ut],B,W,Z)}function $l(T,B,W,Z){let{opaque:X,transmissive:ut,transparent:_t}=T;E.setupLightsView(W),M===!0&&qt.setGlobalState(N.clippingPlanes,W),Z&&V.viewport(pt.copy(Z)),X.length>0&&Nr(X,B,W),ut.length>0&&Nr(ut,B,W),_t.length>0&&Nr(_t,B,W),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Kl(T,B,W,Z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){let $t=Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new Ze(1,1,{generateMipmaps:!0,type:$t?mi:si,minFilter:Fn,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let X=E.state.transmissionRenderTarget[Z.id],ut=Z.viewport||pt;X.setSize(ut.z*N.transmissionResolutionScale,ut.w*N.transmissionResolutionScale);let _t=N.getRenderTarget(),xt=N.getActiveCubeFace(),yt=N.getActiveMipmapLevel();N.setRenderTarget(X),N.getClearColor(wt),ft=N.getClearAlpha(),ft<1&&N.setClearColor(16777215,.5),N.clear(),tt&&Mt.render(W);let Ut=N.toneMapping;N.toneMapping=di;let kt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),M===!0&&qt.setGlobalState(N.clippingPlanes,Z),Nr(T,W,Z),St.updateMultisampleRenderTarget(X),St.updateRenderTargetMipmap(X),Y.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Tt=0,Vt=B.length;Tt<Vt;Tt++){let ve=B[Tt],{object:de,geometry:pe,material:Yt,group:le}=ve;if(Yt.side===Pe&&de.layers.test(Z.layers)){let Se=Yt.side;Yt.side=Ie,Yt.needsUpdate=!0,Ql(de,W,Z,pe,Yt,le),Yt.side=Se,Yt.needsUpdate=!0,$t=!0}}$t===!0&&(St.updateMultisampleRenderTarget(X),St.updateRenderTargetMipmap(X))}N.setRenderTarget(_t,xt,yt),N.setClearColor(wt,ft),kt!==void 0&&(Z.viewport=kt),N.toneMapping=Ut}function Nr(T,B,W){let Z=B.isScene===!0?B.overrideMaterial:null;for(let X=0,ut=T.length;X<ut;X++){let _t=T[X],{object:xt,geometry:yt,group:Ut}=_t,kt=_t.material;kt.allowOverride===!0&&Z!==null&&(kt=Z),xt.layers.test(W.layers)&&Ql(xt,B,W,yt,kt,Ut)}}function Ql(T,B,W,Z,X,ut){O!==null&&X.isNodeMaterial&&O.setObject(T,X),T.onBeforeRender(N,B,W,Z,X,ut),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(N,B,W,Z,T,ut),X.transparent===!0&&X.side===Pe&&X.forceSinglePass===!1?(X.side=Ie,X.needsUpdate=!0,N.renderBufferDirect(W,B,Z,X,T,ut),X.side=Un,X.needsUpdate=!0,N.renderBufferDirect(W,B,Z,X,T,ut),X.side=Pe):N.renderBufferDirect(W,B,Z,X,T,ut),T.onAfterRender(N,B,W,Z,X,ut)}function tc(T){let B=0;for(let W of T)W.texture!==null&&B++;return B}function Zn(T,B,W){B.isScene!==!0&&(B=K);let Z=mt.get(T),X=E.state.lights,ut=E.state.shadowsArray,_t=X.state.version,xt=Et.getParameters(T,X.state,ut,B,W,E.state.lightProbeGridArray),yt=Et.getProgramCacheKey(xt),Ut=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;let kt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=Xt.get(T.envMap||Z.environment,kt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",ql),Ut=new Map,Z.programs=Ut,Z.programVariants=new Map);let $t=Ut.get(yt);if($t!==void 0){if(Z.currentProgram===$t&&Z.lightsStateVersion===_t)return ic(T,xt),$t}else xt.uniforms=Et.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,W,xt),T.onBeforeCompile(xt,N),$t=Et.acquireProgram(xt,yt),Ut.set(yt,$t),Z.uniforms=xt.uniforms;let Tt=Z.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(Tt.clippingPlanes=qt.uniform),ic(T,xt),Z.needsLights=function(Vt){return Vt.isMeshLambertMaterial||Vt.isMeshToonMaterial||Vt.isMeshPhongMaterial||Vt.isMeshStandardMaterial||Vt.isShadowMaterial||Vt.isShaderMaterial&&Vt.lights===!0}(T),Z.lightsStateVersion=_t,Z.needsLights&&(Tt.ambientLightColor.value=X.state.ambient,Tt.sunLights.value=X.state.sun,Tt.sunLightShadows.value=X.state.sunShadow,Tt.directionalLights.value=X.state.directional,Tt.directionalLightShadows.value=X.state.directionalShadow,Tt.spotLights.value=X.state.spot,Tt.spotLightShadows.value=X.state.spotShadow,Tt.rectAreaLights.value=X.state.rectArea,Tt.ltc_1.value=X.state.rectAreaLTC1,Tt.ltc_2.value=X.state.rectAreaLTC2,Tt.pointLights.value=X.state.point,Tt.pointLightShadows.value=X.state.pointShadow,Tt.hemisphereLights.value=X.state.hemi,Tt.sunShadowMatrix.value=X.state.sunShadowMatrix,Tt.sunShadowCascade.value=X.state.sunShadowCascade,Tt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Tt.spotLightMatrix.value=X.state.spotLightMatrix,Tt.spotLightMap.value=X.state.spotLightMap,Tt.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.numLightProbeGrids=tc(E.state.lightProbeGridArray),Z.currentProgram=$t,Z.uniformsList=null,$t}function ec(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Rr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function ic(T,B){let W=mt.get(T);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function nc(T){let B=mt.get(T);return B.__readFormat===T.format&&B.__readType===T.type||(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=gt.textureFormatReadable(T.format),B.__typeReadable=gt.textureTypeReadable(T.type)),B}qi.setAnimationLoop(function(T){fa&&fa(T)}),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(T){fa=T,ge.setAnimationLoop(T),T===null?qi.stop():qi.start()},ge.addEventListener("sessionstart",Zl),ge.addEventListener("sessionend",Jl),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0)return void It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(G===!0)return;O!==null&&O.renderStart(T,B);let W=ge.enabled===!0&&ge.isPresenting===!0,Z=R!==null&&(D===null||W)&&R.begin(N,D);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ge.enabled!==!0||ge.isPresenting!==!0||R!==null&&R.isCompositing()!==!1||(ge.cameraAutoUpdate===!0&&ge.updateCamera(B),B=ge.getCamera()),T.isScene===!0&&T.onBeforeRender(N,T,B,D),E=Kt.get(T,L.length),E.init(B),E.state.textureUnits=St.getTextureUnits(),L.push(E),I.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?j.setFromArrayCamera(B):P.setFromProjectionMatrix(I,el,B.reversedDepth),y=this.localClippingEnabled,M=qt.init(this.clippingPlanes,y),b=oe.get(T,w.length),b.init(),w.push(b),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let ut=N.xr.getDepthSensingMesh();ut!==null&&ga(ut,B,-1/0,N.sortObjects)}ga(T,B,0,N.sortObjects),b.finish(),O!==null&&O.updateLights(E.state.lightsArray),N.sortObjects===!0&&b.sort(bt,Rt),tt=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,tt&&Mt.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),M===!0&&qt.beginShadows();let X=E.state.shadowsArray;if(ue.render(X,T,B),M===!0&&qt.endShadows(),(Z&&R.hasRenderPass())===!1){let ut=b.opaque,_t=b.transmissive;if(E.setupLights(),B.isArrayCamera){let xt=B.cameras;if(_t.length>0)for(let yt=0,Ut=xt.length;yt<Ut;yt++)Kl(ut,_t,T,xt[yt]);tt&&Mt.render(T);for(let yt=0,Ut=xt.length;yt<Ut;yt++){let kt=xt[yt];$l(b,T,kt,kt.viewport)}}else _t.length>0&&Kl(ut,_t,T,B),tt&&Mt.render(T),$l(b,T,B)}D!==null&&k===0&&(St.updateMultisampleRenderTarget(D),St.updateRenderTargetMipmap(D)),Z&&R.end(N),T.isScene===!0&&T.onAfterRender(N,T,B),fe.resetDefaultState(),J=-1,vt=null,L.pop(),L.length>0?(E=L[L.length-1],St.setTextureUnits(E.state.textureUnits),M===!0&&qt.setGlobalState(N.clippingPlanes,E.state.camera)):E=null,w.pop(),b=w.length>0?w[w.length-1]:null,O!==null&&O.renderEnd()},this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,B,W){let Z=mt.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),mt.get(T.texture).__webglTexture=B,mt.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:W,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let W=mt.get(T);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,W=0){D=T,nt=B,k=W;let Z=null,X=!1,ut=!1;if(T){let _t=mt.get(T);if(_t.__useDefaultFramebuffer!==void 0)return V.bindFramebuffer(U.FRAMEBUFFER,_t.__webglFramebuffer),pt.copy(T.viewport),et.copy(T.scissor),st=T.scissorTest,V.viewport(pt),V.scissor(et),V.setScissorTest(st),void(J=-1);if(_t.__webglFramebuffer===void 0)St.setupRenderTarget(T);else if(_t.__hasExternalTextures)St.rebindTextures(T,mt.get(T.texture).__webglTexture,mt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ut=T.depthTexture;if(_t.__boundDepthTexture!==Ut){if(Ut!==null&&mt.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(T)}}let xt=T.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ut=!0);let yt=mt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Z=Array.isArray(yt[B])?yt[B][W]:yt[B],X=!0):Z=T.samples>0&&St.useMultisampledRTT(T)===!1?mt.get(T).__webglMultisampledFramebuffer:Array.isArray(yt)?yt[W]:yt,pt.copy(T.viewport),et.copy(T.scissor),st=T.scissorTest}else pt.copy(it).multiplyScalar(Pt).round(),et.copy(lt).multiplyScalar(Pt).round(),st=ot;if(W!==0&&(Z=H),V.bindFramebuffer(U.FRAMEBUFFER,Z)&&V.drawBuffers(T,Z),V.viewport(pt),V.scissor(et),V.setScissorTest(st),X){let _t=mt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,W)}else if(ut){let _t=B;for(let xt=0;xt<T.textures.length;xt++){let yt=mt.get(T.textures[xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xt,yt.__webglTexture,W,_t)}}else if(T!==null&&W!==0){let _t=mt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_t.__webglTexture,W)}J=-1},this.readRenderTargetPixels=function(T,B,W,Z,X,ut,_t,xt=0){if(!T||!T.isWebGLRenderTarget)return void It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(yt=yt[_t]),Array.isArray(yt)&&(yt=yt[0]),yt){let Ut=V.getBoundFramebuffer(U.READ_FRAMEBUFFER);V.bindFramebuffer(U.READ_FRAMEBUFFER,yt);try{let kt=T.textures[xt],{format:$t,type:Tt}=kt;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt);let Vt=nc(kt);if(Vt.__formatReadable===!1)return void It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)return void It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");B>=0&&B<=T.width-Z&&W>=0&&W<=T.height-X&&U.readPixels(B,W,Z,X,ae.convert($t),ae.convert(Tt),ut)}finally{V.bindFramebuffer(U.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,B,W,Z,X,ut,_t,xt=0){if(!T||!T.isWebGLRenderTarget)throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(yt=yt[_t]),Array.isArray(yt)&&(yt=yt[0]),yt){if(B>=0&&B<=T.width-Z&&W>=0&&W<=T.height-X){let Ut=V.getBoundFramebuffer(U.READ_FRAMEBUFFER);V.bindFramebuffer(U.READ_FRAMEBUFFER,yt);let kt=T.textures[xt],{format:$t,type:Tt}=kt;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt);let Vt=nc(kt);if(Vt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ve),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),U.readPixels(B,W,Z,X,ae.convert($t),ae.convert(Tt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);let de=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Gh(U,de,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ve),U.deleteSync(de),ut}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,W=0){let Z=Math.pow(2,-W),X=Math.floor(T.image.width*Z),ut=Math.floor(T.image.height*Z),_t=B!==null?B.x:0,xt=B!==null?B.y:0;St.setTexture2D(T,0),V.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,_t,xt,X,ut),V.unbindTexture()},this.copyTextureToTexture=function(T,B,W=null,Z=null,X=0,ut=0){let _t,xt,yt,Ut,kt,$t,Tt,Vt,ve,de=T.isCompressedTexture?T.mipmaps[ut]:T.image;if(W!==null)_t=W.max.x-W.min.x,xt=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,kt=W.min.y,$t=W.isBox3?W.min.z:0;else{let ai=Math.pow(2,-X);_t=Math.floor(T.width*ai),xt=Math.floor(T.height*ai),yt=T.isDataArrayTexture?de.depth:T.isData3DTexture?Math.floor(de.depth*ai):1,Ut=0,kt=0,$t=0}Z!==null?(Tt=Z.x,Vt=Z.y,ve=Z.z):(Tt=0,Vt=0,ve=0);let pe=ae.convert(B.format),Yt=ae.convert(B.type),le;B.isData3DTexture?(St.setTexture3D(B,0),le=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(St.setTexture2DArray(B,0),le=U.TEXTURE_2D_ARRAY):(St.setTexture2D(B,0),le=U.TEXTURE_2D),V.activeTexture(U.TEXTURE0),V.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),V.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),V.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let Se=V.getParameter(U.UNPACK_ROW_LENGTH),Nt=V.getParameter(U.UNPACK_IMAGE_HEIGHT),Bt=V.getParameter(U.UNPACK_SKIP_PIXELS),Ke=V.getParameter(U.UNPACK_SKIP_ROWS),_a=V.getParameter(U.UNPACK_SKIP_IMAGES);V.pixelStorei(U.UNPACK_ROW_LENGTH,de.width),V.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de.height),V.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),V.pixelStorei(U.UNPACK_SKIP_ROWS,kt),V.pixelStorei(U.UNPACK_SKIP_IMAGES,$t);let Jn=T.isDataArrayTexture||T.isData3DTexture,$n=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let ai=mt.get(T),vn=mt.get(B),Mi=mt.get(ai.__renderTarget),va=mt.get(vn.__renderTarget);V.bindFramebuffer(U.READ_FRAMEBUFFER,Mi.__webglFramebuffer),V.bindFramebuffer(U.DRAW_FRAMEBUFFER,va.__webglFramebuffer);for(let xn=0;xn<yt;xn++)Jn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.get(T).__webglTexture,X,$t+xn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.get(B).__webglTexture,ut,ve+xn)),U.blitFramebuffer(Ut,kt,Ut+_t,kt+xt,Tt,Vt,Tt+_t,Vt+xt,U.DEPTH_BUFFER_BIT,U.NEAREST);V.bindFramebuffer(U.READ_FRAMEBUFFER,null),V.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||mt.has(T)){let ai=mt.get(T),vn=mt.get(B);V.bindFramebuffer(U.READ_FRAMEBUFFER,Q),V.bindFramebuffer(U.DRAW_FRAMEBUFFER,q);for(let Mi=0;Mi<yt;Mi++)Jn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ai.__webglTexture,X,$t+Mi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ai.__webglTexture,X),$n?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vn.__webglTexture,ut,ve+Mi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vn.__webglTexture,ut),X!==0?U.blitFramebuffer(Ut,kt,Ut+_t,kt+xt,Tt,Vt,Tt+_t,Vt+xt,U.COLOR_BUFFER_BIT,U.NEAREST):$n?U.copyTexSubImage3D(le,ut,Tt,Vt,ve+Mi,Ut,kt,_t,xt):U.copyTexSubImage2D(le,ut,Tt,Vt,Ut,kt,_t,xt);V.bindFramebuffer(U.READ_FRAMEBUFFER,null),V.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else $n?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(le,ut,Tt,Vt,ve,_t,xt,yt,pe,Yt,de.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(le,ut,Tt,Vt,ve,de.width,de.height,yt,pe,de.data):U.texSubImage3D(le,ut,Tt,Vt,ve,_t,xt,yt,pe,Yt,de):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ut,Tt,Vt,_t,xt,pe,Yt,de.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ut,Tt,Vt,de.width,de.height,pe,de.data):U.texSubImage2D(U.TEXTURE_2D,ut,Tt,Vt,_t,xt,pe,Yt,de);V.pixelStorei(U.UNPACK_ROW_LENGTH,Se),V.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Nt),V.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),V.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),V.pixelStorei(U.UNPACK_SKIP_IMAGES,_a),ut===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&U.generateMipmap(le),V.unbindTexture()},this.initRenderTarget=function(T){mt.get(T).__webglFramebuffer===void 0&&St.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?St.setTextureCube(T,0):T.isData3DTexture?St.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?St.setTexture2DArray(T,0):St.setTexture2D(T,0),V.unbindTexture()},this.resetState=function(){nt=0,k=0,D=null,V.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return el}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}var f={sky:1525718,sky2:1921247,sky3:1327816,far:3108419,far2:3899472,mid:5217874,mid2:6140252,near:8176746,near2:9359994,leaf:4099655,leaf2:3042871,cane:11127115,cane2:8826426,bone:16052194,bone2:14867141,bone3:13221798,gold:14856764,gold2:11896607,wood:8016432,wood2:10120002,wood3:5715999,teja:13194799,teja2:11092767,red:14040876,red2:11021342,pink:14704766,teal:3122074,blue:2776023,blue2:1522326,soil:9395772,soil2:7423017,soil3:5583133,stone:10068131,stone2:7568256,road:4936025,road2:3883079,water:3972064,water2:3113928,snow:16777215,ice:14082807,ice2:11848684,ink:1319708,tyre:2238251,glass:10275310,glow:16767352};function Bl(t){return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var $e=(t,e,i)=>new A(t,e,i);class fn{constructor(t=7){this.main={p:[],c:[]},this.lit={p:[],c:[]},this.ch=this.main,this.m=new Ot,this.r=Bl(t),this.shake=.035}at(t,e,i,n,r,s){if(typeof n==="function")s=n,n=0,r=1;else if(typeof r==="function")s=r,r=1;let a=Array.isArray(r)?$e(...r):$e(r,r,r);return this.tf(new Ot().compose($e(t,e,i),new Re().setFromEuler(new qe(0,n,0)),a),s)}rot(t,e,i,n,r,s,a){return this.tf(new Ot().compose($e(t,e,i),new Re().setFromEuler(new qe(n,r,s)),$e(1,1,1)),a)}tf(t,e){let i=this.m;return this.m=i.clone().multiply(t),e(this),this.m=i,this}glow(t){let e=this.ch;return this.ch=this.lit,t(this),this.ch=e,this}tri(t,e,i,n){let r=new Dt(n),s=this.ch===this.lit?1:1+(this.r()-.5)*2*this.shake;r.multiplyScalar(s);for(let a of[t,e,i]){let o=$e(a[0],a[1],a[2]).applyMatrix4(this.m);this.ch.p.push(o.x,o.y,o.z),this.ch.c.push(r.r,r.g,r.b)}}quad(t,e,i,n,r){let s=this.shake,a=this.r;if(s>0)this.tri(t,e,i,r),this.tri(t,i,n,r);else this.tri(t,e,i,r),this.tri(t,i,n,r)}box(t,e,i,n,r,s,a,o=a){let l=this.shake,c=t-n/2,h=t+n/2,d=i-s/2,u=i+s/2,p=e+r;return this.shake=0,this.quad([c,e,u],[h,e,u],[h,p,u],[c,p,u],a),this.quad([h,e,u],[h,e,d],[h,p,d],[h,p,u],a),this.quad([h,e,d],[c,e,d],[c,p,d],[h,p,d],a),this.quad([c,e,d],[c,e,u],[c,p,u],[c,p,d],a),this.quad([c,p,u],[h,p,u],[h,p,d],[c,p,d],o),this.quad([c,e,d],[h,e,d],[h,e,u],[c,e,u],a),this.shake=l,this}gable(t,e,i,n,r,s,a,o=a){let l=t-n/2,c=t+n/2,h=i-s/2,d=i+s/2,u=e+r;return this.quad([l,e,d],[c,e,d],[c,u,i],[l,u,i],a),this.quad([c,e,h],[l,e,h],[l,u,i],[c,u,i],a),this.tri([c,e,d],[c,e,h],[c,u,i],o),this.tri([l,e,h],[l,e,d],[l,u,i],o),this.quad([l,e,h],[c,e,h],[c,e,d],[l,e,d],o),this}cyl(t,e,i,n,r,s,a,o,l=o,c=0){let h=(d,u,p)=>{let m=c+u/a*Math.PI*2;return[t+Math.sin(m)*d,p,i+Math.cos(m)*d]};for(let d=0;d<a;d++){let u=h(n,d,e),p=h(n,d+1,e),m=h(r,d+1,e+s),v=h(r,d,e+s),_=this.shake,g=1+(this.r()-.5)*2*_,S=new Dt(o).multiplyScalar(g);if(this.shake=0,r>0)this.quad(u,p,m,v,S);else this.tri(u,p,[t,e+s,i],S);if(r>0)this.tri(v,m,[t,e+s,i],l);this.tri(p,u,[t,e,i],o),this.shake=_}return this}ico(t,e,i,n,r,{d:s=0,rough:a=.12,sy:o=1}={}){let l=new Hn(1,s),c=l.attributes.position,h=new Map,d=[];for(let u=0;u<c.count;u++){let p=[c.getX(u),c.getY(u),c.getZ(u)].map((m)=>m.toFixed(3)).join();if(!h.has(p)){let m=n*(1+(this.r()-.5)*2*a);h.set(p,[t+c.getX(u)*m,e+c.getY(u)*m*o,i+c.getZ(u)*m])}d.push(h.get(p))}for(let u=0;u<d.length;u+=3)this.tri(d[u],d[u+1],d[u+2],r);return this}slab(t,e,i,n,r=n){let s=t.map((c)=>new rt(c[0],c[1]));if(Ge.area(s)<0)s.reverse();let a=this.shake;this.shake=0;let o=e+i/2,l=e-i/2;for(let[c,h,d]of Ge.triangulateShape(s,[]))this.tri([s[c].x,s[c].y,o],[s[h].x,s[h].y,o],[s[d].x,s[d].y,o],n),this.tri([s[d].x,s[d].y,l],[s[h].x,s[h].y,l],[s[c].x,s[c].y,l],r);return s.forEach((c,h)=>{let d=s[(h+1)%s.length];this.quad([c.x,c.y,l],[d.x,d.y,l],[d.x,d.y,o],[c.x,c.y,o],r)}),this.shake=a,this}bar(t,e,i,n,r=4){let s=$e(...t),a=$e(...e).sub(s),o=a.length(),l=new Re().setFromUnitVectors($e(0,1,0),a.normalize());return this.tf(new Ot().compose(s,l,$e(1,1,1)),(c)=>c.cyl(0,0,0,i,i,o,r,n,n,Math.PI/4))}field(t,e,i,n,r,s,a,o,l=.3){let c=[],h=(e-t)/i,d=(r-n)/s;for(let p=0;p<=i;p++){c.push([]);for(let m=0;m<=s;m++){let v=p===0||m===0||p===i||m===s?0:l,_=t+(p+(this.r()-.5)*v)*h,g=n+(m+(this.r()-.5)*v)*d;c[p].push([_,a(_,g),g])}}let u=(p,m,v)=>{let _=$e(m[0]-p[0],m[1]-p[1],m[2]-p[2]).cross($e(v[0]-p[0],v[1]-p[1],v[2]-p[2])).normalize();this.tri(p,m,v,o((p[0]+m[0]+v[0])/3,(p[1]+m[1]+v[1])/3,(p[2]+m[2]+v[2])/3,_))};for(let p=0;p<i;p++)for(let m=0;m<s;m++){let v=c[p][m],_=c[p][m+1],g=c[p+1][m+1],S=c[p+1][m];if((p+m)%2)u(v,_,g),u(v,g,S);else u(v,_,S),u(_,g,S)}return this}mesh(){let t=new Gi,e=(r,s)=>{if(!r.p.length)return null;let a=new he;a.setAttribute("position",new Ct(r.p,3)),a.setAttribute("color",new Ct(r.c,3)),a.computeVertexNormals();let o=new Le(a,s);return t.add(o),o},i=e(this.main,new Ks({vertexColors:!0,flatShading:!0,side:Pe,shadowSide:Pe}));if(i)i.castShadow=i.receiveShadow=!0;let n=e(this.lit,new Gn({vertexColors:!0,side:Pe}));if(n)n.name="lit";return t}}var Fu=[[16,2,"4040"],[15,0,"2040"],[14,-3,"20000030"],[13,-4,"10204121"],[12,-4,"00302111"],[11,-5,"0020204020"],[10,-5,"403000104133"],[9,-7,"0020402040301542"],[8,-7,"404040401010123321"],[7,-8,"003041410141304325"],[6,-8,"30403225350340340726....20"],[5,-8,"4042353805312335262511412000"],[4,-7,"4023262731360538281211410040404040"],[3,-8,"4040043634140809071241414140404040"],[2,-7,"4051453703190744414121414140404040"],[1,-8,"3002043601260742313131414141404040"],[0,-7,"4303462232373221414141414140404040"],[-1,-7,"4433222244424101414141615050404040"],[-2,-8,"413433441233424141414141616050504040"],[-3,-9,"20140646223232414141414161616060303060"],[-4,-10,"003043451703323241413141414161616060306060"],[-5,-11,"10103536074441423131313141416161..........60"],[-6,-9,"343747444142313131314141414141"],[-7,-8,"084242414141414141414161416161"],[-8,-5,"4141414141414161616161"],[-9,-3,"4141414161616141"],[-10,-2,"4141416160414141"],[-11,-1,"41406060614141"],[-12,0,"41406060614141"],[-13,0,"404060..4040"],[-14,5,"40"],[-15,4,"4030"],[-16,5,"30"]];var Bu=[[f.blue,f.gold],[f.red,f.teal],[f.teal,f.gold],[f.gold,f.blue],[f.pink,f.blue],[4099655,f.red]];function xi(t,{w:e=2.4,d:i=2,h:n=1.5,floors:r=1,c:s=0,wall:a=f.bone,lit:o=!0}={}){let[l,c]=Bu[s%Bu.length],h=n*r;t.box(0,0,0,e,h,i,a),t.box(0,0,0,e+.06,.42,i+.06,l),t.gable(0,h,0,e+.5,.55+i*.24,i+.6,f.teja,a),t.box(0,h+.5+i*.24,0,e+.54,.1,.18,f.teja2);let d=Math.max(2,Math.round(e/.9));for(let u=0;u<r;u++)for(let p=0;p<d;p++){let m=(p+.5)/d*e-e/2;if(u===0&&p===s%d){t.box(m,0,i/2+.03,.46,1.02,.08,c);continue}t.box(m,u*n+.52,i/2+.03,.5,.6,.07,l),(o?t.glow.bind(t):(_)=>_(t))((_)=>_.box(m,u*n+.59,i/2+.06,.34,.46,.05,f.blue2))}for(let u=0;u<r;u++)t.box(e/2+.03,u*n+.52,0,.07,.6,.5,l),t.glow((p)=>p.box(e/2+.06,u*n+.59,0,.05,.46,.34,f.blue2));if(r>1){t.box(0,n-.04,i/2+.3,e,.08,.56,f.wood);for(let u=0;u<=d*2;u++)t.box(u/(d*2)*(e-.1)-e/2+.05,n,i/2+.54,.05,.4,.05,c);t.box(0,n+.4,i/2+.54,e,.06,.08,l)}}function la(t){let e=f.bone;t.box(0,0,-1.6,3,3,5,e),t.gable(0,0,0,0,0,0,e),t.rot(0,3,-1.6,0,Math.PI/2,0,(i)=>i.gable(0,0,0,5.4,1.5,3.6,f.teja,e)),t.box(0,0,1.1,3.3,3.5,.5,e),t.slab([[-1.65,3.5],[1.65,3.5],[0,4.8]],1.1,.5,e,f.bone2);for(let i of[-1,1])t.box(i*1.9,0,1.2,1.2,5.2,1.2,e),t.box(i*1.9,3.3,1.2,1.36,.16,1.36,f.gold),t.box(i*1.9,5.2,1.2,1.4,.18,1.4,f.gold),t.cyl(i*1.9,5.38,1.2,.82,0,1.7,4,f.teja,f.teja,Math.PI/4),t.box(i*1.9,7,1.2,.07,.6,.07,f.gold2),t.box(i*1.9,7.26,1.2,.3,.07,.07,f.gold2),t.glow((n)=>{n.box(i*1.9,4,1.82,.5,.8,.05,f.blue2),n.box(i*1.9+(i>0?.62:-.62),4,1.2,.05,.8,.5,f.blue2)});t.box(0,0,1.4,1,1.7,.12,f.wood),t.slab([[-.5,1.7],[.5,1.7],[.3,2.1],[-.3,2.1]],1.4,.12,f.wood),t.glow((i)=>i.cyl(0,0,0,0,0,0,3,f.blue2)),t.rot(0,2.95,1.36,Math.PI/2,0,0,(i)=>i.glow((n)=>n.cyl(0,0,0,.42,.42,.06,8,f.blue2)))}function ji(t,e=9){let i=Math.round(e/1.1),n=0;for(let r=0;r<i;r++){let s=r*e/i;t.cyl(n,s,0,.17-r*.004,.15-r*.004,e/i,6,r%2?f.bone2:f.bone3),n+=.02}for(let r=0;r<11;r++){let s=r/11*Math.PI*2+.2,a=r%3===0?.75:.3,o=1.5+r%2*.35,l=r%2?f.leaf:f.leaf2,c=Math.cos(s),h=Math.sin(s),d=-h*.22,u=c*.22,p=[n+c*o*.55,e+a,h*o*.55],m=[n+c*o,e+a-.85-r%3*.1,h*o];t.tri([n,e,0],[p[0]+d,p[1],p[2]+u],[p[0]-d,p[1],p[2]-u],l),t.tri([p[0]+d,p[1],p[2]+u],m,[p[0]-d,p[1],p[2]-u],l)}t.ico(n,e,0,.22,f.gold2,{rough:.2})}function zl(t,e=1){t.cyl(0,0,0,.3*e,.2*e,1.5*e,6,f.wood);for(let[i,n]of[[.3,1.4],[2.2,1.5],[4.3,1.3]])t.bar([0,1.3*e,0],[Math.cos(i)*n*e,2.3*e,Math.sin(i)*n*e],.1*e,f.wood);t.ico(0,2.75*e,0,1.9*e,f.leaf,{d:1,sy:.38,rough:.1}),t.ico(1.3*e,2.5*e,.5*e,1.15*e,f.mid,{d:1,sy:.4}),t.ico(-1.3*e,2.55*e,-.2*e,1.2*e,f.leaf2,{d:1,sy:.4})}function _e(t,e=1,i=f.leaf){t.cyl(0,0,0,.13*e,.1*e,.8*e,5,f.wood),t.ico(0,1.35*e,0,.75*e,i,{rough:.16}),t.ico(.2*e,1.9*e,.1*e,.5*e,i===f.leaf?f.mid:f.leaf,{rough:.16})}function gn(t,e=1){t.cyl(0,0,0,.1*e,.1*e,.5*e,5,f.wood);for(let i=0;i<3;i++)t.cyl(0,(.4+i*.55)*e,0,(.75-i*.18)*e,0,.95*e,6,i%2?f.far2:f.far)}function jn(t,e=1,i=f.leaf,n){if(t.ico(0,.32*e,0,.45*e,i,{rough:.18,sy:.9}),n)for(let r=0;r<5;r++){let s=r*1.3+t.r();t.box(Math.cos(s)*.4*e,(.25+r%3*.16)*e,Math.sin(s)*.4*e,.1*e,.1*e,.1*e,n)}}function Gl(t,e=1.4){for(let i=0;i<6;i++){let n=i*1.05+t.r(),r=e*(.75+t.r()*.4),s=.2+t.r()*.28,a=Math.cos(n),o=Math.sin(n),l=i%2?f.cane:f.cane2;t.tri([-o*.09,0,a*.09],[o*.09,0,-a*.09],[a*s,r,o*s],l),t.tri([a*s*.5-o*.06,r*.6,o*s*.5+a*.06],[a*s*.5+o*.06,r*.6,o*s*.5-a*.06],[a*s*2.1,r*.78,o*s*2.1],l)}}function ca(t,e=.4,i=f.stone){t.ico(0,e*.4,0,e,i,{rough:.25,sy:.7})}function ha(t,e=1){t.box(0,0,0,4*e,.8*e,1.5*e,f.snow),t.box(-.3*e,.8*e,0,2.2*e,.75*e,1.2*e,f.snow),t.box(1.1*e,.3*e,.2*e,1.4*e,.85*e,1.4*e,f.snow),t.box(0,-.12*e,0,4*e,.12*e,1.5*e,f.ice)}var Hl=(t,e,i,n,r=.36,s=.26)=>t.rot(e,i,n,Math.PI/2,0,0,(a)=>{a.cyl(0,-s/2,0,r,r,s,9,f.tyre),a.cyl(0,s/2,0,r*.5,r*.5,.03,7,f.bone3),a.cyl(0,-s/2-.03,0,r*.5,r*.5,.03,7,f.bone3)});function Cr(t,{cab:e=f.red,bed:i=f.wood,load:n="coffee",roof:r=f.bone}={}){t.box(0,.5,0,5,.2,1.1,f.road2),t.box(1.75,.55,0,1.3,1,1.5,e),t.box(1.45,1.55,0,.95,.72,1.4,e),t.box(1.45,2.27,0,1.05,.1,1.5,r),t.box(2.44,.72,0,.08,.5,1.1,f.bone3),t.box(2.5,.5,0,.16,.18,1.6,f.bone),t.glow((s)=>{s.box(2.46,.95,.55,.06,.22,.22,f.bone),s.box(2.46,.95,-.55,.06,.22,.22,f.bone),s.box(1.94,1.68,0,.04,.46,1.16,f.glass),s.box(1.5,1.68,.71,.6,.44,.04,f.glass),s.box(1.5,1.68,-.71,.6,.44,.04,f.glass)}),t.box(-.95,.7,0,3.2,.16,1.7,f.wood3);for(let s of[-1,1]){for(let a=0;a<3;a++)t.box(-.95,.95+a*.34,s*.82,3.2,.2,.07,a%2?f.wood2:i);for(let a=0;a<5;a++)t.box(-2.5+a*.775,.8,s*.87,.1,1.2,.07,a%2?f.gold:f.leaf)}for(let s=0;s<3;s++)t.box(-2.53,.95+s*.34,0,.07,.2,1.66,s%2?f.wood2:i);if(n==="coffee")for(let s=0;s<12;s++)t.at(-2.1+s%4*.72,.86+(s>7?.56:0),s>7?0:s>3?.38:-.38,.2*(s%3),(a)=>a.box(0,0,0,.66,.54,.68,s%3?f.bone3:f.bone2));if(n==="cane")for(let s=0;s<26;s++){let a=(s%7-3)*.22,o=.95+Math.floor(s/7)*.28;t.bar([-2.5,o,a],[.6,o+(t.r()-.5)*.1,a],.09,s%3?f.cane:f.cane2,5)}if(n==="boxes")for(let[s,a,o]of[[-2,.4,f.gold],[-1.2,-.35,f.teal],[-.3,.3,f.pink],[-1.6,-.4,f.blue]])t.box(s,.86,a,.7,.75,.7,o);for(let s of[1.75,-1.2,-2])for(let a of[.72,-.72])Hl(t,s,.38,a)}function Wl(t){t.box(-.4,.5,0,5.2,.55,1.8,f.red),t.box(2.5,.5,0,1,.8,1.5,f.red),t.box(2.6,1.3,0,.8,.08,1.4,f.gold),t.box(3.05,.6,0,.08,.55,1.1,f.bone3),t.box(3.12,.45,0,.16,.18,1.8,f.bone),t.box(-.4,1.05,0,5.2,.14,1.86,f.gold),t.box(-.4,1.19,0,5.2,.14,1.86,f.blue);for(let e=0;e<7;e++)for(let i of[-.88,.88])t.box(-2.9+e*.82,1.3,i,.12,1,.12,e%2?f.gold:f.teal);for(let e=0;e<6;e++)t.box(-2.5+e*.82,1.3,0,.3,.45,1.5,f.wood2);t.box(-.4,2.3,0,5.4,.16,2,f.blue),t.box(-.4,2.46,0,5.2,.1,1.8,f.gold);for(let e=0;e<6;e++)t.at(-2.5+e*.82,.56,.92,(i)=>i.slab([[-.3,.2],[0,0],[.3,.2],[0,.42]],0,.05,e%2?f.gold:f.bone));for(let[e,i,n]of[[-2.2,f.wood2,.5],[-1.3,f.near,.4],[-.5,f.gold,.55],[.4,f.wood,.4],[1.2,f.teal,.5]])t.box(e,2.56,e*7%3*.12,.7,n,.8,i);t.glow((e)=>{e.box(3.08,1,.55,.05,.2,.2,f.bone),e.box(3.08,1,-.55,.05,.2,.2,f.bone),e.box(2.18,1.4,0,.04,.8,1.5,f.glass)});for(let e of[2.4,-2])for(let i of[.85,-.85])Hl(t,e,.42,i,.42)}function qn(t,e=f.teal){t.box(0,.3,0,2.6,.5,1.25,e),t.slab([[-1,.8],[.75,.8],[.4,1.32],[-.7,1.32]],0,1.1,e),t.glow((i)=>{i.slab([[-.85,.84],[-.18,.84],[-.18,1.24],[-.62,1.24]],0,1.14,f.glass),i.slab([[-.08,.84],[.58,.84],[.34,1.24],[-.08,1.24]],0,1.14,f.glass),i.box(1.3,.5,.42,.04,.16,.22,f.bone),i.box(1.3,.5,-.42,.04,.16,.22,f.bone)}),t.box(1.32,.32,0,.08,.14,1.2,f.bone3),t.box(-1.32,.32,0,.08,.14,1.2,f.bone3);for(let i of[.8,-.8])for(let n of[.56,-.56])Hl(t,i,.3,n,.28,.22)}function Ne(t,{ruana:e=f.red,hat:i=f.bone,s:n=1}={}){t.at(0,0,0,0,n,(r)=>{r.box(-.1,0,0,.13,.4,.16,f.ink),r.box(.1,0,0,.13,.4,.16,f.ink),r.cyl(0,.35,0,.36,.16,.62,4,e,e,Math.PI/4),r.box(0,.97,0,.26,.28,.26,13209442),r.cyl(0,1.2,0,.36,.36,.05,8,i),r.cyl(0,1.25,0,.2,.15,.18,6,i),r.cyl(0,1.24,0,.21,.21,.05,6,f.ink)})}function De(t,{top:e=f.near,side:i=f.mid,size:n=10,layers:r=[[.55,f.soil],[.75,f.soil2],[.5,f.soil3]],stones:s=[f.stone2,f.soil3]}={}){t.box(0,-.35,0,n,.35,n,i,e);let a=-.35;r.forEach(([o,l],c)=>{a-=o;let h=n-.12-c*.1;t.box(0,a,0,h,o,h,l)});for(let o=0;o<12;o++){let l=(t.r()-.5)*(n-1.4),c=-.7-t.r()*1,h=.25+t.r()*.4;t.box(l,c,n/2-.06,h,h*.55,.1,t.r()>.5?s[0]:s[1]);let d=(t.r()-.5)*(n-1.4);t.box(n/2-.06,c,d,.1,h*.55,h,t.r()>.5?s[0]:s[1])}}function zu(t,e,i,n){t.at(0,0,0,0,e,(r)=>r.slab([[-1.35,4],[-.55,4],[1.55,0],[.7,0],[-.05,1.55],[-.85,0],[-1.7,0],[-.48,2.4],[-.98,3.35],[-1.35,3.35]],0,.8,i,n))}var te=Math.PI;function Gu(t,e){let i=[];for(let n=0;n<=e;n++){let r=n/e*(t.length-1),s=Math.min(t.length-2,Math.floor(r)),a=r-s,o=(u)=>t[Math.max(0,Math.min(t.length-1,u))],[l,c,h,d]=[o(s-1),o(s),o(s+1),o(s+2)];i.push([0,1,2].map((u)=>.5*(2*c[u]+(h[u]-l[u])*a+(2*l[u]-5*c[u]+4*h[u]-d[u])*a*a+(3*c[u]-l[u]-3*h[u]+d[u])*a*a*a)))}return i}function Hu(t,e=1.1,i=1.9){t.cyl(0,0,0,e,e,i,12,f.wood2);for(let n of[-.02,i-.2])t.cyl(0,n,0,e+.1,e+.1,.22,12,f.red);t.cyl(0,i+.02,0,e-.06,e-.06,.06,12,f.bone);for(let n=0;n<12;n++){let r=n/12*te*2,s=(n+.5)/12*te*2,a=e+.06;t.bar([Math.sin(r)*a,.2,Math.cos(r)*a],[Math.sin(s)*a,i-.2,Math.cos(s)*a],.035,f.bone),t.bar([Math.sin(s)*a,i-.2,Math.cos(s)*a],[Math.sin(r+te/6)*a,.2,Math.cos(r+te/6)*a],.035,f.bone)}}function Wu(t){for(let e=0;e<8;e++){let i=3.3-e*.29,n=e*.4-1.4;t.cyl(n,3.4-i,0,.19,.19,i,7,e%2?f.cane:f.gold),t.cyl(n,3.4,0,.13,.13,.02,7,f.wood3)}t.box(0,2.45,.2,3.3,.22,.1,f.red),t.box(0,2.45,-.2,3.3,.22,.1,f.red),t.box(0,2.72,.2,3.3,.1,.09,f.teal)}function q0(t){let e=[];for(let i=0;i<20;i++){let n=i/20*te*2,r=Math.sin(n)>0?.82-.1*Math.sin(n):1.05,s=Math.exp(-Math.pow((Math.sin(n)-.12)/.22,2))*.2;e.push([Math.cos(n)*(r-s),1.35+Math.sin(n)*1.35])}t.slab(e,0,.62,f.gold,f.wood),t.box(0,2.5,.1,.42,2.3,.34,f.wood3),t.box(0,4.8,.06,.66,.9,.26,f.wood);for(let i of[-1,1])for(let n=0;n<4;n++)t.box(i*.4,4.92+n*.19,.06,.2,.09,.12,f.bone);t.rot(0,1.62,.3,te/2,0,0,(i)=>{i.cyl(0,0,0,.4,.4,.03,10,f.red),i.cyl(0,.02,0,.3,.3,.03,10,f.wood3)}),t.box(0,.72,.34,.72,.13,.08,f.wood3);for(let i=0;i<5;i++)t.box(-.14+i*.07,.8,.37,.022,4.2,.02,f.bone)}function Y0(t){t.cyl(0,0,0,.17,.17,4,8,f.gold),t.cyl(0,.5,0,.185,.185,.16,8,f.red),t.cyl(0,3.4,0,.185,.185,.16,8,f.teal);for(let e=0;e<6;e++)t.box(0,1.1+e*.33,.16,.1,.1,.04,f.wood3)}var ku={"soil-telemetry-node":{bg:f.near,scene(t){De(t,{top:10250820,side:f.soil});for(let e=0;e<6;e++){let i=-4+e*1.6;t.box(0,0,i,9.3,.2,.8,f.soil2,8277808);for(let n=0;n<8;n++){let r=-4.1+n*1.18;if(Math.abs(r-.6)<1.5&&Math.abs(i-.8)<1.3)continue;t.at(r,.2,i,n,.8+t.r()*.35,(s)=>{for(let a=0;a<6;a++){let o=a*1.05;s.tri([-Math.sin(o)*.16,.05,Math.cos(o)*.16],[Math.sin(o)*.16,.05,-Math.cos(o)*.16],[Math.cos(o)*.72,.62+a%2*.22,Math.sin(o)*.72],a%2?f.near:f.mid2)}s.ico(0,.25,0,.2,f.near2)})}}t.box(.6,0,.8,.26,2.6,.26,f.wood),t.box(.6,2.3,.8,1.9,1.35,.7,f.bone,16776695),t.box(.6,2.44,1.17,1.6,1.06,.06,2062924),t.box(.35,2.72,1.23,.72,.5,.08,f.ink);for(let e=0;e<6;e++)t.box(-.06+e*.12+.1,2.62,1.22,.05,.1,.05,f.gold),t.box(-.06+e*.12+.1,3.22,1.22,.05,.1,.05,f.gold);t.glow((e)=>{e.box(1.15,3.12,1.22,.18,.18,.07,8191898),e.box(1.15,2.8,1.22,.18,.18,.07,f.gold)}),t.bar([1.35,3.6,.8],[1.35,5.1,.8],.05,f.ink),t.ico(1.35,5.2,.8,.16,f.red,{rough:0}),t.bar([.1,2.4,1.1],[-.9,1.1,1.8],.05,f.ink),t.bar([-.9,1.1,1.8],[-.9,.3,2.1],.05,f.ink),t.box(-.9,.1,2.1,.3,.75,.12,f.gold),t.box(-.9,.8,2.1,.36,.22,.18,f.ink);for(let e=0;e<4;e++)t.at(1.2-e*.45,5.75+e*.62,.4-e*.4,.5,(i)=>i.box(0,0,0,.3,.3,.3,e%2?f.gold:f.bone));t.at(-1.2,8.1,-1.2,0,.95,ha),t.at(3.9,.1,4.1,.4,1.5,(e)=>Ne(e,{ruana:f.blue}))}},"music-machine-learning-backend":{bg:f.gold,scene(t){De(t,{top:f.bone,side:f.bone3}),t.cyl(0,0,-.8,4,4,.3,12,f.teja,f.gold,te/12),t.cyl(0,.3,-.8,3.4,3.4,.25,12,f.teja2,f.bone,te/12),t.rot(-.2,.6,-1.2,-.08,.55,.06,q0),t.at(-2.5,.55,1,.5,.98,Wu),t.at(2.35,.55,-.3,.2,1,Hu),t.rot(1.2,.5,-2.9,.1,.3,-.18,Y0);let e=[.5,.8,.4,.7,.3,2.7,.6,.45,.9,.35,.6,.4],i=[f.blue,f.teal,f.red,f.pink];e.forEach((n,r)=>{let s=-4.3+r*.78;if((r===5?t.glow.bind(t):(a)=>a(t))((a)=>a.box(s,0,4.2,.56,n,.56,r===5?f.gold:i[r%4])),r===5)t.box(s,n,4.2,.56,.02,.56,16174947)})}},"carga-brava":{bg:f.sky,scene(t){let e=[[5.2,.2,3.4],[1.5,.5,3.6],[-2,.8,3.5],[-3.7,1.15,2.4],[-2.6,1.6,1],[.4,2.1,.5],[2.9,2.55,.1],[3.8,2.95,-1.3],[2.3,3.4,-2.6],[-1,3.85,-3],[-5.2,4.5,-3.2]],i=Gu(e,40),n=(h,d)=>{let u=[1e9,0];for(let p=0;p<i.length-1;p++){let[m,v,_]=i[p],[g,S,x]=i[p+1],b=g-m,E=x-_,w=Math.max(0,Math.min(1,((h-m)*b+(d-_)*E)/(b*b+E*E))),L=Math.hypot(h-m-b*w,d-_-E*w);if(L<u[0])u=[L,v+(S-v)*w]}return u},r=(h,d)=>.15+Math.pow(Math.max(0,(5-d)/10),1.15)*5.1+Math.max(0,-h)*.16+Math.sin(h*1.7+d)*.22,s=(h,d)=>{let[u,p]=n(h,d),m=Math.max(0,Math.min(1,(u-.8)/1.3));return p*(1-m)+r(h,d)*m},a=30;t.field(-5,5,30,-5,5,30,s,(h,d,u,p)=>p.y<.6?f.soil:Math.floor((d+h*.1)*1.7)%2?f.mid2:f.near,0);let o=Gu(e,90),l=.62;for(let h=0;h<o.length-1;h++){let d=(E)=>{let w=o[Math.max(0,E-1)],L=o[Math.min(o.length-1,E+1)],R=L[0]-w[0],N=L[2]-w[2],G=Math.hypot(R,N);return[-N/G*l,R/G*l]},[u,p]=d(h),[m,v]=d(h+1),_=o[h],g=o[h+1],x=(E)=>Math.max(-5,Math.min(5,E)),b=t.shake;t.shake=0,t.quad([x(_[0]+u),_[1]+.07,x(_[2]+p)],[x(_[0]-u),_[1]+.07,x(_[2]-p)],[x(g[0]-m),g[1]+.07,x(g[2]-v)],[x(g[0]+m),g[1]+.07,x(g[2]+v)],f.road),t.shake=b}let c=[[.25,f.mid],[1.2,f.soil],[2.6,f.soil2],[9,f.soil3]];for(let h=0;h<30;h++){let d=-5+h*10/30,u=d+.3333333333333333,p=(m,v,_,g)=>{let S=0;for(let[x,b]of c){let E=Math.max(-2.1,_-S),w=Math.max(-2.1,g-S),L=Math.max(-2.1,_-x),R=Math.max(-2.1,g-x),N=t.shake;t.shake=0,t.quad([m[0],L,m[1]],[v[0],R,v[1]],[v[0],w,v[1]],[m[0],E,m[1]],b),t.shake=N,S=x}};p([d,5],[u,5],s(d,5),s(u,5)),p([5,u],[5,d],s(5,u),s(5,d)),p([u,-5],[d,-5],s(u,-5),s(d,-5)),p([-5,d],[-5,u],s(-5,d),s(-5,u))}for(let h=1;h<o.length-3;h+=4)t.bar([o[h][0],o[h][1]+.08,o[h][2]],[o[h+2][0],o[h+2][1]+.08,o[h+2][2]],.05,f.gold);t.rot(.1,2.18,.38,0,.11,.185,(h)=>h.at(0,0,0,0,.56,(d)=>Cr(d)));for(let h=0;h<70;h++){let d=(t.r()-.5)*9,u=(t.r()-.5)*9;if(n(d,u)[0]>1.15)t.at(d,s(d,u)-.05,u,0,.55+t.r()*.4,(p)=>jn(p,1,t.r()>.5?f.leaf:f.leaf2,f.red))}t.at(-3.6,s(-3.6,-1.2),-1.2,0,.5,(h)=>ji(h,9)),t.at(-2.6,s(-2.6,-1.5),-1.5,1,.42,(h)=>ji(h,9)),t.at(3.9,s(3.9,-4),-4,0,.8,_e),t.at(-.6,s(-.6,-4.3),-4.3,.3,.62,(h)=>xi(h,{c:1})),t.at(4.2,s(4.2,1.6),1.6,.78,1,(h)=>{h.box(0,0,0,.12,1.3,.12,f.bone3),h.rot(0,1.6,.06,0,0,te/4,(d)=>d.box(0,-.45,0,.9,.9,.08,f.gold)),h.slab([[-.32,1.4],[.32,1.4],[.32,1.85]],.13,.05,f.ink)})}},TallerTech:{bg:f.teja,scene(t){De(t,{top:13091768,side:f.stone2}),t.box(-.2,0,-.4,8.4,.14,7.8,f.stone,14341835),t.box(-.2,.14,-4.1,8.4,4.6,.3,f.bone),t.box(-4.3,.14,-.4,.3,4.6,7.8,f.bone2),t.box(-.2,.14,-3.93,8.4,1,.06,f.blue),t.box(-4.13,.14,-.4,.06,1,7.8,f.blue),t.box(-.2,4.7,-3.4,8.8,.22,1.9,f.teja),t.box(-3.7,4.7,-.4,1.8,.22,8,f.teja);for(let e=0;e<9;e++)t.box(-4.2+e,4.9,-3.4,.14,.1,1.9,f.teja2);for(let e of[-1.5,2.3])t.box(e,.14,-.6,.42,3.6,.5,f.gold),t.box(e,1.7,-.2,.5,.2,1.2,f.ink);t.box(.4,3.55,-.6,4.2,.22,.4,f.gold2),t.at(.4,1.75,.1,0,1.25,(e)=>qn(e,f.red)),t.box(-1.6,2.2,-3.9,2.6,1.5,.1,f.wood2);for(let e=0;e<6;e++)t.box(-2.6+e*.4,2.45+e%2*.2,-3.8,.12,.8-e%3*.18,.08,e%2?f.stone2:f.red);t.box(2.2,2.2,-3.9,1.7,1.6,.1,f.bone,f.bone),t.box(2.2,3.5,-3.82,1.7,.3,.06,f.red);for(let e=0;e<12;e++)t.box(1.58+e%4*.41,2.4+Math.floor(e/4)*.36,-3.82,.26,.22,.05,e===6?f.gold:e%5?f.bone3:f.teal);for(let e=0;e<4;e++)t.cyl(-3.2,.14+e*.4,2.6,.68,.68,.36,10,f.tyre,f.road2);t.cyl(-3.2,1.74,2.6,.34,.34,.02,8,f.stone),t.box(-3.45,.14,-.6,1.1,1.5,1.6,f.red);for(let e=0;e<3;e++)t.box(-2.88,.35+e*.42,-.6,.06,.1,1.1,f.bone);t.box(2.9,.14,3,2.2,1.15,.9,f.wood,f.wood2),t.box(2.9,1.29,2.95,.2,.22,.2,f.ink),t.box(2.9,1.48,2.95,1.3,.84,.1,f.ink),t.glow((e)=>{e.box(2.9,1.55,3.02,1.16,.7,.02,f.sky),e.box(2.62,2.02,3.04,.45,.1,.02,f.gold),e.box(2.8,1.86,3.04,.8,.07,.02,f.bone),e.box(2.7,1.72,3.04,.6,.07,.02,f.bone)}),t.at(-1.3,.14,3.3,.3,1.35,(e)=>Ne(e,{ruana:f.blue,hat:f.gold}))}},cenit:{bg:f.sky2,zenith:!0,scene(t){De(t,{top:f.near,side:f.mid}),t.cyl(0,0,0,4.5,4.5,.22,24,f.bone3,f.bone),t.cyl(0,.22,0,3.5,3.5,.05,24,f.teja,f.teja),t.cyl(0,.27,0,3.3,3.3,.05,24,f.bone2,f.bone);for(let e=0;e<12;e++){let i=e/12*te*2;t.at(Math.sin(i)*2.8,.32,Math.cos(i)*2.8,i,(n)=>n.box(0,0,0,e%3?.16:.34,.1,e%3?.5:.85,e%3?f.gold:f.blue))}t.box(0,.3,0,1.5,.4,1.5,f.bone3),t.box(0,.7,0,1.1,.3,1.1,f.bone2),t.cyl(0,1,0,.56,.34,3.6,4,f.bone,f.bone,te/4),t.cyl(0,4.6,0,.34,0,.55,4,f.gold,f.gold,te/4),t.glow((e)=>{e.ico(0,9.1,0,1.15,f.gold,{d:1,rough:0});for(let i=0;i<12;i++){let n=i/12*te*2;e.rot(Math.sin(n)*1.85,9.1,0,0,0,0,(r)=>r.at(0,Math.cos(n)*1.85,0,0,(s)=>s.rot(0,0,0,0,0,-n,(a)=>a.box(0,-.25,0,.16,.5,.16,16174947))))}for(let i=0;i<6;i++)e.box(0,5.55+i*.37,0,.09,.18,.09,16174947)}),t.at(2.2,.3,1.9,.5,1.25,(e)=>Ne(e,{ruana:f.red})),t.at(-1.6,.3,2.3,.2,1.2,(e)=>Ne(e,{ruana:f.teal,hat:f.gold}));for(let[e,i]of[[-4.2,-4.2],[4.2,-4.2],[-4.2,4.2],[4.3,4.3]])t.at(e,0,i,0,.8,_e)}},"colombia-se-puebla":{bg:7020319,scene(t){let e=[2378127,7159686,11022394,f.teja,f.gold,15913847,10722187],i=new Dt,s=[0,1,2,3,4,5].map((a)=>[Math.sin(a*te/3)*.15180000000000002,Math.cos(a*te/3)*.15180000000000002]);De(t,{top:f.near,side:f.mid}),t.rot(0,0,0,0,te/4,0,(a)=>{a.cyl(0,0,1.2,4.6,4.6,.1,14,f.bone3,f.bone2);for(let o of[-1.5,1.5])a.bar([o,6.2,-4.6],[o*.8,0,-5.9],.1,f.wood3);a.rot(0,.45,-1.1,-te/6,0,0,(o)=>{o.box(0,0,-.2,7.3,8.7,.3,f.wood,f.wood2),o.box(0,-.12,.1,7.7,.26,.75,f.wood2),o.box(0,.3,0,6.7,8.15,.12,f.bone,f.bone);for(let l of[-3.12,3.12])o.box(l,.5,.05,.06,7.75,.05,7020319);for(let l of[.5,8.19])o.box(0,l,.05,6.3,.06,.05,7020319);for(let[l,c,h]of Fu)for(let d=0;d<h.length;d+=2){if(h[d]===".")continue;let u=(c+d/2+(l&1)*.5)*Math.sqrt(3)*.15180000000000002+.1,p=4.42+l*1.5*.15180000000000002,m=.1+h[d+1]*.075,v=new Dt(e[h[d]]).multiplyScalar(.95+t.r()*.1);o.slab(s.map(([_,g])=>[u+_,p+g]),.06+m/2,m,v,i.copy(v).multiplyScalar(.72).clone())}}),[213,143,235,294,223].forEach((o,l)=>a.box(-2+l,.1,3.5,.8,o/294*2.1,.8,e[l])),a.at(-5.15,0,.15,.3,.44,la),a.at(5.05,0,.1,-.3,.66,(o)=>xi(o,{c:1,w:2.4})),a.at(6.3,0,-.1,0,.42,(o)=>ji(o,9)),a.at(-4.2,0,-2.2,0,.7,_e),a.at(4.3,0,-2.1,0,.7,_e),a.at(3.6,.1,1.7,-.5,1.3,(o)=>Ne(o,{ruana:f.teal})),a.at(-3.4,.1,2,.5,1.2,(o)=>Ne(o,{ruana:f.red,hat:f.gold}))})}},"camiones-del-sur":{bg:f.teal,scene(t){De(t,{top:f.near,side:f.mid}),t.box(0,.01,1.7,9.96,.1,2.6,f.road);for(let i=0;i<7;i++)t.box(-4.3+i*1.45,.11,1.7,.8,.03,.13,f.gold);for(let i of[.5,2.9])t.box(0,.11,i,9.96,.03,.09,f.bone);let e=(i,n,r)=>r.forEach(([s,a,o,l,c])=>{t.box(i+s,0,n+a,o,l,o,c),t.box(i+s,l,n+a,o+.12,.12,o+.12,f.bone2);let h=Math.floor(l/.62);t.glow((d)=>{for(let u=0;u<h;u++)for(let p=0;p<2;p++)d.box(i+s-o*.22+p*o*.44,.3+u*.6,n+a+o/2,o*.24,.28,.05,(u+p)%3?f.glass:f.glow),d.box(i+s+o/2,.3+u*.6,n+a-o*.22+p*o*.44,.05,.28,o*.24,u*p%2?f.glass:f.glow)})});e(-2.9,-2.6,[[-1,-1,1.3,4.4,f.blue],[.5,-1.2,1.2,3,f.bone],[-.9,.6,1.2,2.2,f.teja],[.6,.5,1.1,1.5,f.gold]]),e(3.1,-2.8,[[0,-.8,1.4,3.4,f.bone],[-1.5,-.9,1,1.9,f.pink],[1.1,.7,1,1.4,f.teal]]),t.at(-.4,.1,2.25,0,.74,(i)=>Cr(i,{cab:f.bone,bed:f.wood2,load:"boxes"})),t.at(3.2,.1,1.1,te,.72,(i)=>qn(i,f.gold)),t.at(-3.7,0,4.2,0,.75,_e),t.at(3.9,0,4.1,0,.85,_e),t.at(.2,0,-1.2,0,.85,_e),t.at(.8,0,-3.8,0,1,gn),t.at(2.3,0,3.9,0,1,(i)=>{i.box(0,0,0,.7,1.4,.5,f.red),i.box(0,.75,.26,.45,.4,.05,f.bone),i.box(0,1.4,0,.8,.14,.6,f.bone)}),t.at(-2.9,6.4,-2.6,te/4,1,(i)=>{i.cyl(0,-.9,0,.02,.62,1.1,8,f.red,f.red),i.ico(0,.62,0,.8,f.red,{d:1,rough:0}),i.ico(0,.7,.5,.42,f.bone,{rough:0})})}},rackituq:{bg:f.sky3,scene(t){De(t,{top:f.snow,side:f.ice,layers:[[.7,f.ice2],[.8,8365792],[.5,5998284]],stones:[f.ice,5998284]}),t.at(-.5,0,-1.7,.5,1.3,(e)=>zu(e,1,f.teal,2062964)),[[f.gold,1.7],[f.red,1.15],[f.blue,1.15],[f.pink,1.15],[f.teal,1.15],[f.bone,1.15]].reduce((e,[i,n],r)=>{if(t.box(e+n/2,0,3,n-.08,r?1.05:1.35,1.25,i),r<5)t.box(e+n+.06,.35,3,.34,.36,.5,i);for(let s=0;s<(r?1:3);s++)t.box(e+n/2+(s-(r?0:1))*.45,r?1.05:1.35,3,.26,.16,.5,i);return e+n},-4.1),t.at(3.4,0,-2.2,0,1.25,gn),t.at(4,0,.3,0,.8,gn),t.at(-4,0,-3.8,0,1.1,gn),t.at(-4,0,.4,0,.8,(e)=>{for(let i=0;i<4;i++)e.cyl(0,i*.36,0,1.35-i*i*.1,1.35-(i+1)*(i+1)*.1,.38,10,i%2?f.ice:f.snow);e.box(.4,0,1.2,.9,.8,.9,f.ice),e.box(.4,0,1.66,.55,.55,.05,f.ink)});for(let[e,i,n]of[[2,-4,.6],[1.9,.9,.4],[-1.9,-4.2,.5]])t.at(e,0,i,0,(r)=>ca(r,n,f.ice))}},"fruta-tienda":{bg:f.pink,scene(t){De(t,{top:f.bone2,side:f.bone3});for(let i=0;i<5;i++)for(let n=0;n<5;n++)if((i+n)%2)t.box(-4+i*2,0,-4+n*2,2,.02,2,f.bone);for(let i of[-3.4,3.4])for(let n of[-2.4,1.6])t.box(i,0,n,.22,n<0?4.9:4,.22,f.wood);for(let i=0;i<8;i++){let n=-3.5+i,r=i%2?f.bone:f.red;t.quad([n-.5,3.75,2.3],[n+.5,3.75,2.3],[n+.5,4.95,-2.8],[n-.5,4.95,-2.8],r),t.quad([n-.5,3.3,2.32],[n+.5,3.3,2.32],[n+.5,3.75,2.32],[n-.5,3.75,2.32],r),t.tri([n-.5,3.3,2.32],[n,3.05,2.32],[n+.5,3.3,2.32],r)}t.quad([4.02,3.75,2.3],[4.02,3.3,2.32],[4.02,4.5,-2.8],[4.02,4.95,-2.8],f.red2),t.box(0,0,-2.5,7,1.5,.2,f.wood2);let e=(i,n,r,s)=>{t.box(i,0,n,1.9,r,1.5,f.wood,f.wood3),t.box(i,r,n+.75,2,.45,.12,f.wood2),t.box(i,r,n-.75,2,.45,.12,f.wood2),t.box(i+.97,r,n,.12,.45,1.5,f.wood2),t.box(i-.97,r,n,.12,.45,1.5,f.wood2);for(let a=0;a<12;a++)t.at(i-.66+a%4*.44,r+.3+(a>7?.2:0),n-.42+Math.floor(a/4)*.42,a,s)};e(-2.3,1.2,.9,(i)=>i.ico(0,0,0,.27,f.gold,{rough:.05})),e(0,1.2,.9,(i)=>i.ico(0,0,0,.27,f.red,{rough:.05})),e(2.3,1.2,.9,(i)=>i.ico(0,0,0,.27,f.near,{rough:.05,sy:1.25})),e(-2.3,-.5,1.6,(i)=>i.ico(0,0,0,.26,f.teja,{rough:.05})),e(0,-.5,1.6,(i)=>{i.ico(0,.05,0,.24,f.gold2,{sy:1.4,rough:.05}),i.cyl(0,.32,0,.16,0,.34,5,f.leaf)}),e(2.3,-.5,1.6,(i)=>i.ico(0,0,0,.26,8077196,{rough:.05})),t.at(-3.2,0,3.7,.4,1,(i)=>{i.rot(0,.62,0,te/2,.3,0,(n)=>{n.cyl(0,-.12,0,.85,.85,.3,12,f.leaf2,f.red)})}),t.at(3.5,0,3.6,-.3,1,(i)=>{i.box(0,0,0,1.1,.16,.8,f.ink),i.box(0,.16,0,.5,.6,.4,f.bone),i.box(0,.76,0,1.2,.1,.8,f.stone),i.ico(0,1.05,0,.26,f.gold,{rough:.05})}),t.at(.3,0,-1.7,0,1.75,(i)=>Ne(i,{ruana:f.teal,hat:f.gold})),t.at(.4,0,3.8,te*.9,1.3,(i)=>Ne(i,{ruana:f.blue}))}},"weather-image-classifier":{bg:8368880,scene(t){De(t,{top:f.near,side:f.mid}),t.box(-2.5,0,-2.5,4.98,.12,4.98,f.ice,f.snow),t.box(2.5,0,2.5,4.98,.12,4.98,14264655,f.gold),t.box(2.5,0,-2.5,4.98,.12,4.98,f.water2,f.water),t.box(-2.5,0,2.5,4.98,.12,4.98,f.mid,f.near),t.at(-3.6,.12,-3.4,0,1.4,gn),t.at(-1.5,.12,-3.9,0,1.05,gn),t.at(-2.5,.12,-1.2,.6,1.25,(e)=>{e.ico(0,.55,0,.68,f.snow,{d:1,rough:.03}),e.ico(0,1.45,0,.48,f.snow,{d:1,rough:.03}),e.cyl(0,1.45,.4,.09,0,.45,5,f.teja),e.cyl(0,1.85,0,.42,.42,.06,8,f.ink),e.cyl(0,1.9,0,.27,.27,.4,8,f.ink)}),t.at(2.5,5,-2.6,0,.92,(e)=>{e.box(0,0,0,4,.8,1.6,f.stone2),e.box(-.3,.8,0,2.3,.75,1.3,f.stone),e.box(1,.3,.1,1.5,.8,1.5,f.stone)});for(let e=0;e<14;e++)t.box(1+e%5*.75,1.1+e*7%6*.6,-3.6+e%3*.9,.09,.45,.09,f.sky);t.at(2.4,.12,-1.35,.78,1,(e)=>e.slab([[.25,4.6],[-.75,2.3],[-.05,2.3],[-.4,0],[.95,2.85],[.2,2.85],[.95,4.6]],0,.3,16767055,f.gold2)),[f.red,f.teja,f.gold,f.mid2,f.blue].forEach((e,i)=>{let n=3.7-i*.36,r=n-.36,s=[];for(let a=0;a<=14;a++){let o=a/14*te;s.push([Math.cos(o)*n,Math.sin(o)*n])}for(let a=14;a>=0;a--){let o=a/14*te;s.push([Math.cos(o)*r,Math.sin(o)*r])}t.at(-2.3,.1,3.3,0,.62,(a)=>a.slab(s,0,.8,e))}),t.at(3.4,.12,1.6,0,1,(e)=>{e.box(0,0,0,.5,2.2,.5,f.leaf),e.box(.55,.9,0,.7,.3,.34,f.leaf),e.box(.8,.9,0,.3,.9,.34,f.leaf),e.box(-.5,1.2,0,.6,.3,.34,f.leaf),e.box(-.7,1.2,0,.3,.7,.34,f.leaf)}),t.at(1.6,.12,3.8,0,1,(e)=>ca(e,.6,f.soil)),t.at(-4.1,.12,1.1,0,.8,_e),t.at(3.5,.12,3.9,.75,1,(e)=>{e.box(0,0,0,1.4,1,.7,f.ink),e.box(0,1,0,.5,.2,.4,f.ink),e.rot(0,.5,.35,te/2,0,0,(i)=>{i.cyl(0,0,0,.4,.4,.35,10,f.stone),i.glow((n)=>n.cyl(0,.35,0,.28,.28,.02,10,f.sky))})})}},"customer-loyalty-desktop":{bg:f.blue2,scene(t){De(t,{top:13091768,side:f.stone2}),t.box(0,0,3.3,9.96,.04,2.9,f.road,f.road);for(let e=0;e<5;e++)t.box(-4+e*2,.04,3.3,.1,.03,2.6,f.bone);t.at(-1,0,-1.7,.35,1,(e)=>{e.box(0,.2,0,6.6,4.2,.4,f.bone,16776695),e.box(0,3.4,.22,6.6,1,.06,f.blue),e.box(-1.9,3.72,.28,2.2,.3,.05,f.gold);for(let n=0;n<5;n++)e.box(-2.5+n*1.25,1.75,.22,1,1,.08,f.bone3),e.box(-2.5+n*1.25,1.88,.3,.74,.74,.34,f.gold);e.box(-1.2,.75,.22,3.6,.2,.06,f.bone3),e.box(-1.8,1.1,.22,2.4,.2,.06,f.bone3);let i=[];for(let n=0;n<10;n++){let r=n/10*te*2,s=n%2?.42:.95;i.push([Math.sin(r)*s,Math.cos(r)*s])}e.at(2.8,4.7,.2,0,1.15,(n)=>n.slab(i,0,.4,f.gold,f.gold2))}),t.at(-2.95,.04,3.3,te/2,1,(e)=>qn(e,f.red)),t.at(1,.04,3.3,te/2,1,(e)=>qn(e,f.teal));for(let e=0;e<5;e++)t.cyl(3.6,0+e*.22,.4,.62,.62,.19,10,e%2?f.gold:f.gold2,f.gold);for(let e=0;e<3;e++)t.cyl(4.2,e*.22,-1,.62,.62,.19,10,e%2?f.gold:f.gold2,f.gold);t.at(3.3,.04,3.4,-.3,1.4,(e)=>Ne(e,{ruana:f.gold})),t.at(-4.2,0,-4,0,.9,_e),t.at(4,0,-4,0,.9,_e)}},"music-machine-learning-frontend":{bg:f.teja2,scene(t){De(t,{top:f.wood2,side:f.wood,layers:[[.55,f.wood3],[.75,4401423],[.4,3481611]]});for(let e=0;e<5;e++)t.box(0,0,-4+e*2,9.98,.02,.08,f.wood);t.at(-.4,0,-1.4,.3,1,(e)=>{e.box(0,0,0,2.6,.25,1.6,f.stone2),e.box(0,.25,-.1,.6,1.2,.3,f.stone),e.box(0,1.2,0,7,4.6,.4,f.ink),e.glow((i)=>{i.box(0,1.45,.21,6.6,4.1,.02,f.sky),[.4,.7,1.1,.6,1.5,1.9,1.2,.8,1.6,1,.5,.9,1.3,.6,.35].forEach((r,s)=>i.box(-2.8+s*.4,4.35-r/2,.24,.22,r,.02,s%4===1?f.gold:f.bone));for(let r=0;r<16;r++)for(let s=0;s<4;s++)i.box(-2.85+r*.38,1.7+s*.34,.24,.34,.3,.02,[f.blue2,f.pink,f.teja,f.gold][Math.floor(Math.abs(Math.sin(r*1.7+s*2.3))*3.99)])})}),t.at(3.1,0,2.3,-.35,.85,Wu),t.at(-3.3,0,3,.3,1,(e)=>{e.box(0,0,0,2.6,.18,1.3,f.bone,f.bone2);for(let i=0;i<24;i++)e.box(-1.05+i%8*.3,.18,-.4+Math.floor(i/8)*.38,.22,.1,.26,i===9?f.gold:f.bone)}),t.at(.4,0,3.2,.4,.55,(e)=>Hu(e))}},creciente:{bg:1007229,scene(t){De(t,{top:f.near,side:f.mid});let e=1.5,i=(l)=>-2.15+Math.sin(l*.75)*.5+Math.sin(l*2.1)*.16,n=(l)=>1.35+Math.sin(l*.6+1.2)*.55+Math.sin(l*1.9)*.18;t.box(e,.01,0,1.5,.08,9.96,f.road);for(let l=0;l<8;l++)t.box(e,.09,-4.4+l*1.26,.11,.02,.62,f.gold);let r=26,s=.3,a=(l,c)=>i(l)+(n(l)-i(l))*c,o=(l,c)=>s+Math.sin(l*2.3+c*1.7)*.035;for(let l=0;l<r;l++){let c=-5+l*10/r,h=c+10/r;for(let d=0;d<6;d++){let u=d/6,p=(d+1)/6,m=d===2||d===3?f.water2:f.water,v=(_,g)=>[_,o(_,a(_,g)),a(_,g)];t.quad(v(c,p),v(h,p),v(h,u),v(c,u),m)}t.quad([c,0,n(c)+.12],[h,0,n(h)+.12],[h,o(h,n(h)),n(h)],[c,o(c,n(c)),n(c)],f.ice2),t.quad([h,0,i(h)-.12],[c,0,i(c)-.12],[c,o(c,i(c)),i(c)],[h,o(h,i(h)),i(h)],f.ice2)}t.quad([5,0,n(5)],[5,0,i(5)],[5,o(5,i(5)),i(5)],[5,o(5,n(5)),n(5)],f.water2),t.at(-2.7,-.62,-.35,.12,.95,(l)=>xi(l,{c:0})),t.at(-4.2,-.5,.5,0,.85,_e),t.at(4.05,-.55,-.7,0,.8,_e),t.at(-.45,.02,-1.2,.5,.5,(l)=>{l.box(0,.5,0,1.5,.16,.16,f.wood),l.box(.3,.48,.24,1.1,.14,.14,f.wood2)}),t.box(e-.1,0,-3.72,3.5,1.75,1.85,f.bone),t.box(e-.1,1.75,-3.72,3.7,.16,2.05,f.bone3,f.bone2),t.box(e-.1,0,-2.77,.72,1,.06,f.blue2),t.box(e-.1,1.08,-2.62,1.3,.1,.42,f.red),t.glow((l)=>{for(let c of[-1.25,1.05])l.box(e+c,.62,-2.78,.55,.55,.05,f.glow);for(let c of[-4.2,-3.3])l.box(e+1.66,.62,c,.05,.55,.5,f.glow)}),t.at(e-.1,1.9,-3.72,te/4,1,(l)=>{l.box(0,0,0,.16,.5,.16,f.bone3),l.box(0,.45,0,1.9,1.9,.3,f.bone),l.box(0,.75,.17,.46,1.3,.08,f.red),l.box(0,1.17,.17,1.3,.46,.08,f.red)}),t.at(e,0,2.35,0,1,(l)=>{for(let c of[-.75,.75])l.box(c,0,0,.1,.8,.1,f.ink);for(let c=0;c<7;c++)l.box(-.9+c*.3,.55,0,.3,.3,.1,c%2?f.bone:f.red)}),t.at(e,.09,3.95,te/2,.82,(l)=>qn(l,f.gold)),t.at(-.45,0,3.35,.9,1.15,(l)=>Ne(l,{ruana:f.blue,hat:f.bone})),t.glow((l)=>{for(let c=1;c<10;c++){let h=c/10;l.box(e,1.35+Math.sin(h*te)*2.7+h*1.2,3.4-h*6.4,.24,.24,.24,c%2?16747100:f.gold)}}),t.at(-2.6,0,3.4,.5,.92,(l)=>xi(l,{c:3})),t.at(-4.2,0,4.1,0,.55,(l)=>ji(l,8)),t.at(4.1,0,3.9,0,.95,_e),t.at(-3.6,0,-4,0,.95,_e),t.at(-1.9,0,-3.8,0,.7,_e);for(let[l,c]of[[-.8,4.3],[3.2,2.7],[4.4,-3.4],[-4.5,-2.9],[-1,-3.1]])t.at(l,0,c,0,.8,(h)=>jn(h,1,f.leaf,l>0?f.red:0))}},portfolio:{bg:f.sky,scene(t){De(t,{top:f.near,side:f.mid}),t.cyl(-.8,0,-1.2,4,3.7,.5,14,f.gold2,f.gold),t.cyl(-.8,.5,-1.2,2.25,2.05,.75,10,f.red,f.red),t.cyl(-.8,1.25,-1.2,2.05,1.35,2.2,10,f.gold,15779674),t.cyl(-.8,.72,-1.2,2.24,2.17,.28,10,f.blue,f.blue);for(let[e,i,n,r]of[[2.9,-3.3,.55,9],[3.9,-1.8,.45,9],[-4.2,2.9,.5,9]])t.at(e,0,i,e,n,(s)=>ji(s,r));t.at(1.9,0,2.7,.15,.95,(e)=>xi(e,{c:0,w:2.6})),t.at(-1.6,0,3.5,0,.85,(e)=>xi(e,{c:1,w:2.2})),t.box(3.9,.01,1.4,1.2,.06,7,f.water2,f.water),t.at(-3.4,0,1.5,0,.7,_e),t.at(.2,0,4.3,0,.8,(e)=>jn(e,1,f.leaf,f.red))}}};var Z0=8.3,J0=2.6;function Vu(t=Z0,e=J0){let i=new br(-t,t,t,-t,.1,200);return i.position.set(40,33+e,40),i.lookAt(0,e,0),i}function Xu(t){let e=ku[t],i=new fn(11);e.scene(i);let n=new Es;n.add(i.mesh()),n.add(new ta(16777215,14208443,e.zenith?2.3:1.7));let r=new Tr(16771535,e.zenith?.7:.55);r.position.set(20,6,4),n.add(r);let s=new Tr(16774886,e.zenith?1.5:2.1);return s.position.set(...e.zenith?[.01,30,.01]:[-9,22,13]),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),s.shadow.mapSize.set(2048,2048),s.shadow.bias=-6e-4,s.shadow.normalBias=.02,n.add(s),{scene:n,bg:e.bg}}var Vl=(()=>{let t=Bl(42),e=Array.from({length:4096},()=>t()),i=(n,r)=>e[((n*73+r*179)%4096+4096)%4096];return(n,r)=>{let s=Math.floor(n),a=Math.floor(r),o=n-s,l=r-a,c=o*o*(3-2*o),h=l*l*(3-2*l);return(i(s,a)*(1-c)+i(s+1,a)*c)*(1-h)+(i(s,a+1)*(1-c)+i(s+1,a+1)*c)*h}})(),$0=(t,e)=>{let i=0,n=1,r=1;for(let s=0;s<4;s++)i+=n*(1-Math.abs(Vl(t*r+s*9,e*r)*2-1)),n*=.48,r*=2.05;return i/1.9},yi=(t,e,i)=>{let n=Math.max(0,Math.min(1,(i-t)/(e-t)));return n*n*(3-2*n)},Xl=(t)=>new Us(t.map((e)=>new A(...e))),_n=Xl([[46,.12,13],[30,.12,9.5],[18,.12,5],[6,.12,3.4],[-6,.12,4.4],[-20,.12,2],[-36,.12,-3],[-58,.12,-6]]),ju=Xl([[8,.12,3.4],[11,.12,-4],[15,.12,-12],[17,.12,-22]]),kl=Xl([[-62,.1,13],[-40,.1,8.6],[-27,.1,9.4],[-15,.1,-5],[-20,.1,-14],[-4,.1,-21],[-8,.1,-30],[2,.1,-38]]),ua=(t,e)=>t.getSpacedPoints(e),Di=(t,e,i)=>{let n=1e9;for(let r of t)n=Math.min(n,Math.hypot(r.x-e,r.z-i));return n};function Ir(t,e,i,n,r,s=0){let a=ua(e,i),o=(l)=>{let c=e.getTangentAt(l/i);return[-c.z*n,c.x*n]};for(let l=0;l<i;l++){let[c,h]=o(l),[d,u]=o(l+1),p=a[l],m=a[l+1];t.quad([p.x+c,p.y+s,p.z+h],[p.x-c,p.y+s,p.z-h],[m.x-d,m.y+s,m.z-u],[m.x+d,m.y+s,m.z+u],r)}}function K0(){let t=new fn(5),e=t.r,i=ua(_n,120),n=ua(ju,40),r=ua(kl,120),s=(u,p)=>{let v=u*Math.cos(.32)-p*Math.sin(.32),_=u*Math.sin(.32)+p*Math.cos(.32);return[Math.floor(v/9.5),Math.floor(_/6.5)]},a=[f.near,f.near2,f.cane,f.mid2,f.cane2,f.near,12165722,f.mid2],o=(u,p)=>{let m=Math.min(Di(i,u,p),Di(r,u,p),Di(n,u,p));return(Vl(u*.12,p*.12)-.5)*1.1*yi(2,6,m)*yi(-34,-12,p)+yi(-24,-40,p)*(1.2+Vl(u*.1,p*.1)*3)};t.shake=.045,t.field(-72,72,74,-40,18,32,o,(u,p,m)=>{let[v,_]=s(u,m);return m<-33?f.mid:a[((v*5+_*3)%8+8)%8]},.5),Ir(t,kl,70,1.7,f.water,.12),Ir(t,kl,70,2.3,15260072,.06),t.shake=.02,Ir(t,_n,80,1.35,f.road,.1),Ir(t,_n,80,1.75,13351308,.05),Ir(t,ju,30,1.1,13351308,.08);for(let u=0;u<70;u+=1){let p=_n.getPointAt((u+.2)/70),m=_n.getPointAt((u+.62)/70);t.bar([p.x,p.y+.13,p.z],[m.x,m.y+.13,m.z],.06,f.gold)}let l=(u,p,m,v,_,g,S,x,b)=>{t.shake=.05,t.field(-120,120,m,u,p,v,(E,w)=>{let L=(w-u)/(p-u);return-2+_*b(E)*Math.pow(Math.sin(Math.PI*Math.min(1,.04+L*.96)*.5+(L>.5?0:0)),1)*(1-yi(.55,1,L))*(.35+$0(E*g+S,w*g))},(E,w,L,R)=>{let N=w/_;if(x.snow&&w>x.snow+R.x*3)return R.x<.1?f.snow:f.ice;if(R.y<.58&&x.bare)return x.bare;return R.x<0?x.a:x.b},.7)};l(-150,-112,60,12,52,.021,3.3,{a:5014238,b:3828939,snow:37},(u)=>.32+.95*Math.exp(-Math.pow((u-52)/30,2))+.18*Math.exp(-Math.pow((u+60)/40,2))),l(-112,-80,72,12,30,.03,11,{a:3110056,b:2514834},(u)=>.45+.55*yi(-30,60,u)+.25*yi(-40,-90,u)),l(-84,-54,80,13,22,.042,24,{a:f.far2,b:f.far,bare:2776901},(u)=>.3+.8*yi(-10,55,u)+.5*yi(-35,-80,u)),l(-58,-30,84,14,13,.06,37,{a:f.mid2,b:f.mid,bare:f.far2},(u)=>.22+.85*yi(6,50,u)+.55*yi(-28,-75,u)),t.shake=.035;let c=[],h=(u,p,m)=>{if(Di(i,u,p)<m+1.5||Di(r,u,p)<m+1.9||Di(n,u,p)<m+.9)return!1;for(let v of c)if(Math.hypot(v[0]-u,v[1]-p)<m+v[2])return!1;return c.push([u,p,m]),!0};c.push([22.5,-11,6]),t.at(22.5,0,-12.5,-.32,1.35,la);for(let u=0;u<4;u++)t.at(19+u*2.6,0,-6.2+u%2*.5,0,.8,_e);let d=0;for(let u=0;u<7;u++)for(let p=0;p<13;p++){let m=0-u*3.6,v=4+p*3.4+u%2*1.5+(e()-.5)*.8;if(v<1+u*.8&&u<5)continue;if(h(v,m,1.55))t.at(v,0,m,(e()-.5)*.22-.1,1.12+e()*.2,(_)=>xi(_,{c:d++,w:2.1+e()*.8,floors:e()>.68?2:1}))}for(let[u,p,m]of[[-33,-9,.3],[-29,-20,.1],[-47,-14,.4],[-9,-13,-.2]])c.push([u,p,3]),t.at(u,0,p,m,1.25,(v)=>xi(v,{c:d++,w:3})),t.at(u+3.4,0,p+.6,0,1.1,_e);for(let u=0;u<26;u++){let p=2+e()*46,m=-27+e()*4;if(h(p,m,1.1))t.at(p,.4,m,0,1.2+e()*.5,(v)=>_e(v,1,e()>.5?f.leaf:f.leaf2))}for(let[u,p,m,v]of[[24.6,12.6,10,1.5],[21.2,11.4,9,1.3],[27.6,11.2,9.4,1.55],[38,3,9.6,1.5],[33.6,.5,9,1.35],[44,-3,9,1.5],[-31.5,-1,9,1.2],[-34.5,-4.5,9.4,1.3]])c.push([u,p,1]),t.at(u,0,p,u,v,(_)=>ji(_,m));for(let[u,p,m]of[[-24,-3.4,1.7],[-38,2,1.35],[-12,-26,1.5],[1.2,8.4,1.25],[44,-6,1.7]])c.push([u,p,3*m]),t.at(u,0,p,u,1,(v)=>zl(v,m));for(let u=0;u<1500;u++){let p=Math.floor(u/75),m=u%75,v=-56+m*.95+p%2*.4+(e()-.5)*.25,_=14.6-p*.92,[g,S]=s(v,_),x=a[((g*5+S*3)%8+8)%8];if(v>5||x!==f.cane&&x!==f.cane2&&_<9)continue;if(Di(i,v,_)<2.3||Di(r,v,_)<3||c.some((b)=>Math.hypot(b[0]-v,b[1]-_)<b[2]))continue;t.at(v,o(v,_)-.05,_,e()*3,.95+e()*.5,(b)=>Gl(b,1.55))}for(let u=0;u<260;u++){let p=12+u%26*1.25+(e()-.5)*.3,m=15.4-Math.floor(u/26)*1.15;if(Di(i,p,m)<2.4||c.some((v)=>Math.hypot(v[0]-p,v[1]-m)<v[2]))continue;t.at(p,o(p,m),m,e()*3,.85+e()*.3,(v)=>jn(v,1,e()>.5?f.leaf:f.leaf2,f.red))}return t.at(8.6,0,7,.2,1.4,(u)=>Ne(u,{ruana:f.red})),t.at(-9.5,0,7.3,.5,1.4,(u)=>Ne(u,{ruana:f.blue,hat:f.gold})),t}var Pr=(t,e=3)=>{let i=new fn(e);return t(i),i.mesh()};function Q0(){let t=(i,n)=>Pr((r)=>{r.glow((s)=>{if(s.field(-190,190,13,-40,330,12,()=>0,()=>i[Math.floor(r.r()*i.length)],.7),n)for(let a=0;a<330;a++){let o=(r.r()-.5)*300,l=30+r.r()*290,c=.18+r.r()*.34;s.tri([o-c,1,l],[o+c,1,l-c*.3],[o,1,l+c*1.2],f.bone)}})},9),e=(i)=>(i.rotation.x=-Math.PI/2,i.scale.z=1,i.position.z=-172,i.rotation.x=Math.PI/2,i.scale.z=-1,i);return{day:e(t([f.sky,f.sky,f.sky2,f.sky3,1657821])),night:e(t([728412,728412,860518,596306],!0))}}var t_=new Map([[f.blue2,f.glow],[f.glass,f.glow],[f.bone,16773572]]);class jl{constructor(t,{quality:e=1}={}){this.scene=new Es,this.camera=new ze(33,1.7777777777777777,1,400),this.camera.position.set(0,12.6,60),this.look=new A(0,16.2,0),this.r=new Fl({canvas:t,antialias:!0,alpha:!0,preserveDrawingBuffer:e>1,powerPreference:"low-power"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=rn,this.r.shadowMap.autoUpdate=!1,this.scene.add(K0().mesh()),this.sky=Q0(),this.scene.add(this.sky.day,this.sky.night),this.truck=Pr((i)=>i.at(0,0,0,0,.95,(n)=>Cr(n,{load:"cane"}))),this.chiva=Pr(Wl),this.scene.add(this.truck,this.chiva),this.clouds=[[19,25.5,-74,1.5],[21,40,-92,2.2],[66,30,-86,2.5],[40,47,-96,1.7]].map(([i,n,r,s],a)=>{let o=Pr((l)=>ha(l,s),a);return o.position.set(i,n,r),o.userData={x:i,v:.05+a*.013,i:a},o.traverse((l)=>{l.castShadow=!1,l.receiveShadow=!1}),this.scene.add(o),o}),this.birds=[0,1,2,3,4].map((i)=>{let n=Pr((r)=>{r.tri([0,0,.3],[0,0,-.3],[1.2,.45,-.1],f.ink),r.tri([0,0,.3],[0,0,-.3],[-1.2,.45,-.1],f.ink)});return n.userData={i},this.scene.add(n),n}),this.hemi=new ta(16777215,14931636,1.65),this.sun=new Tr(16775402,2.2),this.sun.position.set(-50,62,46),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-62,right:62,top:46,bottom:-40,near:1,far:190}),this.sun.shadow.mapSize.set(2048*e,2048*e),this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.05,this.scene.add(this.hemi,this.sun),this.disc=new Le(new xr(1,12),new Gn({color:f.gold})),this.scene.add(this.disc),this.lit=[],this.scene.traverse((i)=>{if(i.name==="lit"){let n=i.geometry.attributes.color,r=n.clone(),s=new Dt;for(let[a,o]of t_){let l=new Dt(a),c=new Dt(o);for(let h=0;h<n.count;h++)if(s.fromBufferAttribute(n,h),Math.abs(s.r-l.r)+Math.abs(s.g-l.g)+Math.abs(s.b-l.b)<.004)r.setXYZ(h,c.r,c.g,c.b)}this.lit.push([i.geometry,n,r])}}),this.setNight(!1),this.pointer=[0,0],this.eye=[0,0],this.pose(6)}setNight(t){this.night=t,this.hemi.color.set(t?8362984:16777215),this.hemi.groundColor.set(t?2372703:14931636),this.hemi.intensity=t?.85:1.6,this.sun.color.set(t?10336511:16775402),this.sun.intensity=t?.75:2.2,this.disc.material.color.set(t?f.bone:f.gold),this.disc.scale.setScalar(t?3.4:5.2),this.disc.position.set(t?12:8,t?62:57,-160),this.lit.forEach(([e,i,n])=>e.setAttribute("color",t?n:i)),this.sky.day.visible=!t,this.sky.night.visible=t,this.clouds.forEach((e)=>e.visible=!t),this.birds.forEach((e)=>e.visible=!t),this.r.shadowMap.needsUpdate=!0}resize(t,e,i){this.r.setPixelRatio(i),this.r.setSize(t,e,!1);let n=1.7777777777777777,r=t/e<1,s=r?Math.min(e*(t>620?.7:.55),t*1.3):e,a=Math.max(t,s*n),o=a/n;this.camera.aspect=n,this.camera.setViewOffset(a,o,(a-t)*(r?.84:.5),o-e,t,e)}pose(t){let e=(i,n,r)=>{n=(n%1+1)%1;let s=_n.getPointAt(n),a=_n.getTangentAt(n),o=r?-1:1;i.position.set(s.x+a.z*.62*-o,s.y+.12,s.z-a.x*.62*-o),i.rotation.y=Math.atan2(-a.z*o,a.x*o)};if(e(this.truck,.36+t*.006,!0),e(this.chiva,.52-t*.005+.1,!1),this.truck)this.truck.position.y=.22;this.clouds.forEach((i)=>{i.position.x=i.userData.x+Math.sin(t*i.userData.v+i.userData.i)*5}),this.birds.forEach((i)=>{let n=i.userData.i,r=t*.05+n*.35;i.position.set(-4+Math.sin(r)*16+n*2.6,30+Math.sin(r*1.7+n)*1.8,-30+Math.cos(r)*8),i.rotation.y=r+Math.PI/2,i.scale.set(1,.4+Math.abs(Math.sin(t*3+n))*1.4,1)})}draw(t,e=0){this.pose(t);for(let i of[0,1])this.eye[i]+=(this.pointer[i]-this.eye[i])*Math.min(1,e*2.5);this.camera.position.set(this.eye[0]*2.4,12.6-this.eye[1]*.9,60),this.camera.lookAt(this.look),this.r.shadowMap.needsUpdate=e===0||(this.f=(this.f|0)+1)%6===0,this.r.render(this.scene,this.camera)}}var e_=matchMedia("(prefers-reduced-motion: reduce)"),qu=()=>{let t=document.documentElement.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches},i_=(t)=>{new MutationObserver(t).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",t)};function Yu(t,e){let i=!1,n=0,r=0,s=(o)=>{n=requestAnimationFrame(s);let l=Math.min(.1,(o-r)/1e3);if(l<.013129032258064516)return;r=o,e(l)},a=()=>{let o=i&&!document.hidden;if(o&&!n)r=performance.now(),n=requestAnimationFrame(s);if(!o&&n)cancelAnimationFrame(n),n=0};new IntersectionObserver((o)=>{i=o[0].isIntersecting,a()}).observe(t),document.addEventListener("visibilitychange",a)}function TM(t){let e=document.createElement("canvas");e.setAttribute("aria-hidden","true");let i=new jl(e),n=6,r=()=>{i.resize(t.clientWidth,t.clientHeight,Math.min(devicePixelRatio,matchMedia("(pointer: coarse)").matches?1.25:1.75)),i.draw(n)};i.setNight(qu()),r(),t.append(e),requestAnimationFrame(()=>e.classList.add("on")),new ResizeObserver(r).observe(t),i_(()=>{i.setNight(qu()),i.draw(n)}),addEventListener("pointermove",(s)=>{if(s.pointerType==="mouse")i.pointer=[s.clientX/innerWidth*2-1,s.clientY/innerHeight*2-1]},{passive:!0}),Yu(t,(s)=>{n+=s,i.draw(n,s)})}function wM(t,e){let i=document.createElement("canvas");i.setAttribute("aria-hidden","true");let{scene:n}=Xu(e),r=new Fl({canvas:i,antialias:!0,alpha:!0}),s=Vu();r.shadowMap.enabled=!0,r.shadowMap.type=rn;let a=n.children[0],o=0,l=0,c=null,h=!0,d=()=>{r.setPixelRatio(Math.min(devicePixelRatio,2)),r.setSize(t.clientWidth,t.clientHeight,!1),h=!0};d(),r.render(n,s),t.append(i),t.classList.add("live"),requestAnimationFrame(()=>i.classList.add("on")),new ResizeObserver(d).observe(t),i.addEventListener("pointerdown",(u)=>{c=u.clientX,i.setPointerCapture(u.pointerId)}),i.addEventListener("pointermove",(u)=>{if(c===null)return;l=(u.clientX-c)*.009,o+=l,c=u.clientX,h=!0});for(let u of["pointerup","pointercancel"])i.addEventListener(u,()=>{if(c=null,e_.matches)l=0});t.querySelectorAll("button").forEach((u)=>u.addEventListener("click",()=>{l=Number(u.dataset.turn)*.085,h=!0})),Yu(t,()=>{if(c===null&&Math.abs(l)>4e-4)o+=l,l*=.93,h=!0;if(!h)return;h=!1,a.rotation.y=o,r.render(n,s)})}export{wM as turntable,TM as valley};
