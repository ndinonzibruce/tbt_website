var CC27Dash=(()=>{var Ha=Object.defineProperty;var uu=Object.getOwnPropertyDescriptor;var fu=Object.getOwnPropertyNames;var du=Object.prototype.hasOwnProperty;var pu=(n,e)=>{for(var t in e)Ha(n,t,{get:e[t],enumerable:!0})},mu=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of fu(e))!du.call(n,s)&&s!==t&&Ha(n,s,{get:()=>e[s],enumerable:!(i=uu(e,s))||i.enumerable});return n};var gu=n=>mu(Ha({},"__esModule",{value:!0}),n);var u_={};pu(u_,{open:()=>h_});var _u=0,_c=1,xu=2;var Th=1,Gl=2,ai=3,Jn=0,un=1,Lt=2,Ai=0,ws=1,xc=2,vc=3,yc=4,vu=5,Wi=100,yu=101,Mu=102,bu=103,Su=104,Eu=200,wu=201,Tu=202,Au=203,Mo=204,bo=205,Ru=206,Cu=207,Iu=208,Pu=209,Lu=210,Du=211,Uu=212,Nu=213,Fu=214,So=0,Eo=1,wo=2,Cs=3,To=4,Ao=5,Ro=6,Co=7,Wl=0,Ou=1,Bu=2,$n=0,zu=1,ku=2,Hu=3,Vu=4,Gu=5,Wu=6,Xu=7;var Ah=300,Is=301,Ps=302,Io=303,Po=304,wa=306,hi=1e3,Yi=1001,Lo=1002,vn=1003,qu=1004;var Mr=1005;var Yn=1006,Va=1007;var Zi=1008;var ui=1009,Rh=1010,Ch=1011,sr=1012,Xl=1013,$i=1014,Zn=1015,dr=1016,ql=1017,Yl=1018,Ls=1020,Ih=35902,Ph=1021,Lh=1022,On=1023,Dh=1024,Uh=1025,Ts=1026,Ds=1027,Zl=1028,$l=1029,Nh=1030,Jl=1031;var Ql=1033,Yr=33776,Zr=33777,$r=33778,Jr=33779,Do=35840,Uo=35841,No=35842,Fo=35843,Oo=36196,Bo=37492,zo=37496,ko=37808,Ho=37809,Vo=37810,Go=37811,Wo=37812,Xo=37813,qo=37814,Yo=37815,Zo=37816,$o=37817,Jo=37818,Qo=37819,jo=37820,Ko=37821,Qr=36492,el=36494,tl=36495,Fh=36283,nl=36284,il=36285,sl=36286;var jr=2300,rl=2301,Ga=2302,Mc=2400,bc=2401,Sc=2402;var Yu=3200,Zu=3201;var jl=0,$u=1,Ti="",Ht="srgb",Fs="srgb-linear",Ta="linear",vt="srgb";var os=7680;var Ec=519,Ju=512,Qu=513,ju=514,Oh=515,Ku=516,ef=517,tf=518,nf=519,wc=35044;var Tc="300 es",li=2e3,Kr=2001,Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ac=1234567,Ks=Math.PI/180,rr=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function qt(n,e,t){return Math.max(e,Math.min(t,n))}function Kl(n,e){return(n%e+e)%e}function sf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function rf(n,e,t){return n!==e?(t-n)/(e-n):0}function er(n,e,t){return(1-t)*n+t*e}function af(n,e,t,i){return er(n,e,1-Math.exp(-t*i))}function of(n,e=1){return e-Math.abs(Kl(n,e*2)-e)}function lf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function cf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function hf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function uf(n,e){return n+Math.random()*(e-n)}function ff(n){return n*(.5-Math.random())}function df(n){n!==void 0&&(Ac=n);let e=Ac+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pf(n){return n*Ks}function mf(n){return n*rr}function gf(n){return(n&n-1)===0&&n!==0}function _f(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function xf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vf(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),u=r((e+i)/2),c=a((e+i)/2),p=r((e-i)/2),m=a((e-i)/2),h=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(o*c,l*p,l*m,o*u);break;case"YZY":n.set(l*m,o*c,l*p,o*u);break;case"ZXZ":n.set(l*p,l*m,o*c,o*u);break;case"XZX":n.set(o*c,l*v,l*h,o*u);break;case"YXY":n.set(l*h,o*c,l*v,o*u);break;case"ZYZ":n.set(l*v,l*h,o*c,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function sn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ec={DEG2RAD:Ks,RAD2DEG:rr,generateUUID:ns,clamp:qt,euclideanModulo:Kl,mapLinear:sf,inverseLerp:rf,lerp:er,damp:af,pingpong:of,smoothstep:lf,smootherstep:cf,randInt:hf,randFloat:uf,randFloatSpread:ff,seededRandom:df,degToRad:pf,radToDeg:mf,isPowerOfTwo:gf,ceilPowerOfTwo:_f,floorPowerOfTwo:xf,setQuaternionFromProperEuler:vf,normalize:sn,denormalize:bs},_e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class n{constructor(e,t,i,s,r,a,o,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,u)}set(e,t,i,s,r,a,o,l,u){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],p=i[7],m=i[2],h=i[5],v=i[8],x=s[0],f=s[3],d=s[6],g=s[1],y=s[4],_=s[7],w=s[2],M=s[5],E=s[8];return r[0]=a*x+o*g+l*w,r[3]=a*f+o*y+l*M,r[6]=a*d+o*_+l*E,r[1]=u*x+c*g+p*w,r[4]=u*f+c*y+p*M,r[7]=u*d+c*_+p*E,r[2]=m*x+h*g+v*w,r[5]=m*f+h*y+v*M,r[8]=m*d+h*_+v*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-i*r*c+i*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],p=c*a-o*u,m=o*l-c*r,h=u*r-a*l,v=t*p+i*m+s*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=p*x,e[1]=(s*u-c*i)*x,e[2]=(o*i-s*a)*x,e[3]=m*x,e[4]=(c*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=h*x,e[7]=(i*l-u*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wa.makeScale(e,t)),this}rotate(e){return this.premultiply(Wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wa=new nt;function Bh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yf(){let n=ea("canvas");return n.style.display="block",n}var Rc={};function Qs(n){n in Rc||(Rc[n]=!0,console.warn(n))}function Mf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function bf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ft={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===vt&&(n.r=ci(n.r),n.g=ci(n.g),n.b=ci(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===vt&&(n.r=As(n.r),n.g=As(n.g),n.b=As(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ti?Ta:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function As(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cc=[.64,.33,.3,.6,.15,.06],Ic=[.2126,.7152,.0722],Pc=[.3127,.329],Lc=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft.define({[Fs]:{primaries:Cc,whitePoint:Pc,transfer:Ta,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:Ic,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:Cc,whitePoint:Pc,transfer:vt,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:Ic,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}});var ls,al=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ls===void 0&&(ls=ea("canvas")),ls.width=e.width,ls.height=e.height;let i=ls.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ci(t[i]/255)*255):t[i]=ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ef=0,ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xa(s[a].image)):r.push(Xa(s[a]))}else r=Xa(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Xa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wf=0,fn=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yi,s=Yi,r=Yn,a=Zi,o=On,l=ui,u=n.DEFAULT_ANISOTROPY,c=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=ns(),this.name="",this.source=new ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Ah;fn.DEFAULT_ANISOTROPY=1;var Dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,u=l[0],c=l[4],p=l[8],m=l[1],h=l[5],v=l[9],x=l[2],f=l[6],d=l[10];if(Math.abs(c-m)<.01&&Math.abs(p-x)<.01&&Math.abs(v-f)<.01){if(Math.abs(c+m)<.1&&Math.abs(p+x)<.1&&Math.abs(v+f)<.1&&Math.abs(u+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(u+1)/2,_=(h+1)/2,w=(d+1)/2,M=(c+m)/4,E=(p+x)/4,R=(v+f)/4;return y>_&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=E/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=E/r,s=R/r),this.set(i,s,r,t),this}let g=Math.sqrt((f-v)*(f-v)+(p-x)*(p-x)+(m-c)*(m-c));return Math.abs(g)<.001&&(g=1),this.x=(f-v)/g,this.y=(p-x)/g,this.z=(m-c)/g,this.w=Math.acos((u+h+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends Ci{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ta(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends ol{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},na=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],u=i[s+1],c=i[s+2],p=i[s+3],m=r[a+0],h=r[a+1],v=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=c,e[t+3]=p;return}if(o===1){e[t+0]=m,e[t+1]=h,e[t+2]=v,e[t+3]=x;return}if(p!==x||l!==m||u!==h||c!==v){let f=1-o,d=l*m+u*h+c*v+p*x,g=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let w=Math.sqrt(y),M=Math.atan2(w,d*g);f=Math.sin(f*M)/w,o=Math.sin(o*M)/w}let _=o*g;if(l=l*f+m*_,u=u*f+h*_,c=c*f+v*_,p=p*f+x*_,f===1-o){let w=1/Math.sqrt(l*l+u*u+c*c+p*p);l*=w,u*=w,c*=w,p*=w}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],u=i[s+2],c=i[s+3],p=r[a],m=r[a+1],h=r[a+2],v=r[a+3];return e[t]=o*v+c*p+l*h-u*m,e[t+1]=l*v+c*m+u*p-o*h,e[t+2]=u*v+c*h+o*m-l*p,e[t+3]=c*v-o*p-l*m-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(s/2),p=o(r/2),m=l(i/2),h=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=m*c*p+u*h*v,this._y=u*h*p-m*c*v,this._z=u*c*v+m*h*p,this._w=u*c*p-m*h*v;break;case"YXZ":this._x=m*c*p+u*h*v,this._y=u*h*p-m*c*v,this._z=u*c*v-m*h*p,this._w=u*c*p+m*h*v;break;case"ZXY":this._x=m*c*p-u*h*v,this._y=u*h*p+m*c*v,this._z=u*c*v+m*h*p,this._w=u*c*p-m*h*v;break;case"ZYX":this._x=m*c*p-u*h*v,this._y=u*h*p+m*c*v,this._z=u*c*v-m*h*p,this._w=u*c*p+m*h*v;break;case"YZX":this._x=m*c*p+u*h*v,this._y=u*h*p+m*c*v,this._z=u*c*v-m*h*p,this._w=u*c*p-m*h*v;break;case"XZY":this._x=m*c*p-u*h*v,this._y=u*h*p-m*c*v,this._z=u*c*v+m*h*p,this._w=u*c*p+m*h*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],c=t[6],p=t[10],m=i+o+p;if(m>0){let h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(c-l)*h,this._y=(r-u)*h,this._z=(a-s)*h}else if(i>o&&i>p){let h=2*Math.sqrt(1+i-o-p);this._w=(c-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-i-p);this._w=(r-u)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+c)/h}else{let h=2*Math.sqrt(1+p-i-o);this._w=(a-s)/h,this._x=(r+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+a*o+s*u-r*l,this._y=s*c+a*l+r*o-i*u,this._z=r*c+a*u+i*l-s*o,this._w=a*c-i*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-t;return this._w=h*a+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),c=Math.atan2(u,o),p=Math.sin((1-t)*c)/u,m=Math.sin(t*c)/u;return this._w=a*p+this._w*m,this._x=i*p+this._x*m,this._y=s*p+this._y*m,this._z=r*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*i),c=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*u+a*p-o*c,this.y=i+l*c+o*u-r*p,this.z=s+l*p+r*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qa.copy(this).projectOnVector(e),this.sub(qa)}reflect(e){return this.sub(qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qa=new O,Uc=new yn,di=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),br.copy(i.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Sr.subVectors(this.max,Xs),cs.subVectors(e.a,Xs),hs.subVectors(e.b,Xs),us.subVectors(e.c,Xs),yi.subVectors(hs,cs),Mi.subVectors(us,hs),Oi.subVectors(cs,us);let t=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Oi.z,Oi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Oi.z,0,-Oi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Oi.y,Oi.x,0];return!Ya(t,cs,hs,us,Sr)||(t=[1,0,0,0,1,0,0,0,1],!Ya(t,cs,hs,us,Sr))?!1:(Er.crossVectors(yi,Mi),t=[Er.x,Er.y,Er.z],Ya(t,cs,hs,us,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ti=[new O,new O,new O,new O,new O,new O,new O,new O],Un=new O,br=new di,cs=new O,hs=new O,us=new O,yi=new O,Mi=new O,Oi=new O,Xs=new O,Sr=new O,Er=new O,Bi=new O;function Ya(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Bi.fromArray(n,r);let o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=e.dot(Bi),u=t.dot(Bi),c=i.dot(Bi);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var Tf=new di,qs=new O,Za=new O,Ji=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(Za)),this.expandByPoint(qs.copy(e.center).sub(Za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new O,$a=new O,wr=new O,bi=new O,Ja=new O,Tr=new O,Qa=new O,cl=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){$a.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),bi.copy(this.origin).sub($a);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wr),o=bi.dot(this.direction),l=-bi.dot(wr),u=bi.lengthSq(),c=Math.abs(1-a*a),p,m,h,v;if(c>0)if(p=a*l-o,m=a*o-l,v=r*c,p>=0)if(m>=-v)if(m<=v){let x=1/c;p*=x,m*=x,h=p*(p+a*m+2*o)+m*(a*p+m+2*l)+u}else m=r,p=Math.max(0,-(a*m+o)),h=-p*p+m*(m+2*l)+u;else m=-r,p=Math.max(0,-(a*m+o)),h=-p*p+m*(m+2*l)+u;else m<=-v?(p=Math.max(0,-(-a*r+o)),m=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+m*(m+2*l)+u):m<=v?(p=0,m=Math.min(Math.max(-r,-l),r),h=m*(m+2*l)+u):(p=Math.max(0,-(a*r+o)),m=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+m*(m+2*l)+u);else m=a>0?-r:r,p=Math.max(0,-(a*m+o)),h=-p*p+m*(m+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy($a).addScaledVector(wr,m),h}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let i=ni.dot(this.direction),s=ni.dot(ni)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,u=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,m=this.origin;return u>=0?(i=(e.min.x-m.x)*u,s=(e.max.x-m.x)*u):(i=(e.max.x-m.x)*u,s=(e.min.x-m.x)*u),c>=0?(r=(e.min.y-m.y)*c,a=(e.max.y-m.y)*c):(r=(e.max.y-m.y)*c,a=(e.min.y-m.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-m.z)*p,l=(e.max.z-m.z)*p):(o=(e.max.z-m.z)*p,l=(e.min.z-m.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,i,s,r){Ja.subVectors(t,e),Tr.subVectors(i,e),Qa.crossVectors(Ja,Tr);let a=this.direction.dot(Qa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,e);let l=o*this.direction.dot(Tr.crossVectors(bi,Tr));if(l<0)return null;let u=o*this.direction.dot(Ja.cross(bi));if(u<0||l+u>a)return null;let c=-o*bi.dot(Qa);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class n{constructor(e,t,i,s,r,a,o,l,u,c,p,m,h,v,x,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,u,c,p,m,h,v,x,f)}set(e,t,i,s,r,a,o,l,u,c,p,m,h,v,x,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=u,d[6]=c,d[10]=p,d[14]=m,d[3]=h,d[7]=v,d[11]=x,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/fs.setFromMatrixColumn(e,0).length(),r=1/fs.setFromMatrixColumn(e,1).length(),a=1/fs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let m=a*c,h=a*p,v=o*c,x=o*p;t[0]=l*c,t[4]=-l*p,t[8]=u,t[1]=h+v*u,t[5]=m-x*u,t[9]=-o*l,t[2]=x-m*u,t[6]=v+h*u,t[10]=a*l}else if(e.order==="YXZ"){let m=l*c,h=l*p,v=u*c,x=u*p;t[0]=m+x*o,t[4]=v*o-h,t[8]=a*u,t[1]=a*p,t[5]=a*c,t[9]=-o,t[2]=h*o-v,t[6]=x+m*o,t[10]=a*l}else if(e.order==="ZXY"){let m=l*c,h=l*p,v=u*c,x=u*p;t[0]=m-x*o,t[4]=-a*p,t[8]=v+h*o,t[1]=h+v*o,t[5]=a*c,t[9]=x-m*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let m=a*c,h=a*p,v=o*c,x=o*p;t[0]=l*c,t[4]=v*u-h,t[8]=m*u+x,t[1]=l*p,t[5]=x*u+m,t[9]=h*u-v,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let m=a*l,h=a*u,v=o*l,x=o*u;t[0]=l*c,t[4]=x-m*p,t[8]=v*p+h,t[1]=p,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=h*p+v,t[10]=m-x*p}else if(e.order==="XZY"){let m=a*l,h=a*u,v=o*l,x=o*u;t[0]=l*c,t[4]=-p,t[8]=u*c,t[1]=m*p+x,t[5]=a*c,t[9]=h*p-v,t[2]=v*p-h,t[6]=o*c,t[10]=x*p+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Af,e,Rf)}lookAt(e,t,i){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Si.crossVectors(i,_n),Si.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Si.crossVectors(i,_n)),Si.normalize(),Ar.crossVectors(_n,Si),s[0]=Si.x,s[4]=Ar.x,s[8]=_n.x,s[1]=Si.y,s[5]=Ar.y,s[9]=_n.y,s[2]=Si.z,s[6]=Ar.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],p=i[5],m=i[9],h=i[13],v=i[2],x=i[6],f=i[10],d=i[14],g=i[3],y=i[7],_=i[11],w=i[15],M=s[0],E=s[4],R=s[8],b=s[12],S=s[1],L=s[5],X=s[9],W=s[13],$=s[2],K=s[6],Z=s[10],de=s[14],V=s[3],ue=s[7],te=s[11],Re=s[15];return r[0]=a*M+o*S+l*$+u*V,r[4]=a*E+o*L+l*K+u*ue,r[8]=a*R+o*X+l*Z+u*te,r[12]=a*b+o*W+l*de+u*Re,r[1]=c*M+p*S+m*$+h*V,r[5]=c*E+p*L+m*K+h*ue,r[9]=c*R+p*X+m*Z+h*te,r[13]=c*b+p*W+m*de+h*Re,r[2]=v*M+x*S+f*$+d*V,r[6]=v*E+x*L+f*K+d*ue,r[10]=v*R+x*X+f*Z+d*te,r[14]=v*b+x*W+f*de+d*Re,r[3]=g*M+y*S+_*$+w*V,r[7]=g*E+y*L+_*K+w*ue,r[11]=g*R+y*X+_*Z+w*te,r[15]=g*b+y*W+_*de+w*Re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],p=e[6],m=e[10],h=e[14],v=e[3],x=e[7],f=e[11],d=e[15];return v*(+r*l*p-s*u*p-r*o*m+i*u*m+s*o*h-i*l*h)+x*(+t*l*h-t*u*m+r*a*m-s*a*h+s*u*c-r*l*c)+f*(+t*u*p-t*o*h-r*a*p+i*a*h+r*o*c-i*u*c)+d*(-s*o*c-t*l*p+t*o*m+s*a*p-i*a*m+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],p=e[9],m=e[10],h=e[11],v=e[12],x=e[13],f=e[14],d=e[15],g=p*f*u-x*m*u+x*l*h-o*f*h-p*l*d+o*m*d,y=v*m*u-c*f*u-v*l*h+a*f*h+c*l*d-a*m*d,_=c*x*u-v*p*u+v*o*h-a*x*h-c*o*d+a*p*d,w=v*p*l-c*x*l-v*o*m+a*x*m+c*o*f-a*p*f,M=t*g+i*y+s*_+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return e[0]=g*E,e[1]=(x*m*r-p*f*r-x*s*h+i*f*h+p*s*d-i*m*d)*E,e[2]=(o*f*r-x*l*r+x*s*u-i*f*u-o*s*d+i*l*d)*E,e[3]=(p*l*r-o*m*r-p*s*u+i*m*u+o*s*h-i*l*h)*E,e[4]=y*E,e[5]=(c*f*r-v*m*r+v*s*h-t*f*h-c*s*d+t*m*d)*E,e[6]=(v*l*r-a*f*r-v*s*u+t*f*u+a*s*d-t*l*d)*E,e[7]=(a*m*r-c*l*r+c*s*u-t*m*u-a*s*h+t*l*h)*E,e[8]=_*E,e[9]=(v*p*r-c*x*r-v*i*h+t*x*h+c*i*d-t*p*d)*E,e[10]=(a*x*r-v*o*r+v*i*u-t*x*u-a*i*d+t*o*d)*E,e[11]=(c*o*r-a*p*r-c*i*u+t*p*u+a*i*h-t*o*h)*E,e[12]=w*E,e[13]=(c*x*s-v*p*s+v*i*m-t*x*m-c*i*f+t*p*f)*E,e[14]=(v*o*s-a*x*s-v*i*l+t*x*l+a*i*f-t*o*f)*E,e[15]=(a*p*s-c*o*s+c*i*l-t*p*l-a*i*m+t*o*m)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,u=r*a,c=r*o;return this.set(u*a+i,u*o-s*l,u*l+s*o,0,u*o+s*l,c*o+i,c*l-s*a,0,u*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,c=a+a,p=o+o,m=r*u,h=r*c,v=r*p,x=a*c,f=a*p,d=o*p,g=l*u,y=l*c,_=l*p,w=i.x,M=i.y,E=i.z;return s[0]=(1-(x+d))*w,s[1]=(h+_)*w,s[2]=(v-y)*w,s[3]=0,s[4]=(h-_)*M,s[5]=(1-(m+d))*M,s[6]=(f+g)*M,s[7]=0,s[8]=(v+y)*E,s[9]=(f-g)*E,s[10]=(1-(m+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=fs.set(s[0],s[1],s[2]).length(),a=fs.set(s[4],s[5],s[6]).length(),o=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let u=1/r,c=1/a,p=1/o;return Nn.elements[0]*=u,Nn.elements[1]*=u,Nn.elements[2]*=u,Nn.elements[4]*=c,Nn.elements[5]*=c,Nn.elements[6]*=c,Nn.elements[8]*=p,Nn.elements[9]*=p,Nn.elements[10]*=p,t.setFromRotationMatrix(Nn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=li){let l=this.elements,u=2*r/(t-e),c=2*r/(i-s),p=(t+e)/(t-e),m=(i+s)/(i-s),h,v;if(o===li)h=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Kr)h=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=c,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=li){let l=this.elements,u=1/(t-e),c=1/(i-s),p=1/(a-r),m=(t+e)*u,h=(i+s)*c,v,x;if(o===li)v=(a+r)*p,x=-2*p;else if(o===Kr)v=r*p,x=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},fs=new O,Nn=new gt,Af=new O(0,0,0),Rf=new O(1,1,1),Si=new O,Ar=new O,_n=new O,Nc=new gt,Fc=new yn,on=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],c=s[9],p=s[2],m=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cf=0,Oc=new O,ds=new yn,ii=new gt,Rr=new O,Ys=new O,If=new O,Pf=new yn,Bc=new O(1,0,0),zc=new O(0,1,0),kc=new O(0,0,1),Hc={type:"added"},Lf={type:"removed"},ps={type:"childadded",child:null},ja={type:"childremoved",child:null},ln=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new on,i=new yn,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new nt}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(zc,e)}rotateZ(e){return this.rotateOnAxis(kc,e)}translateOnAxis(e,t){return Oc.copy(e).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(zc,e)}translateZ(e){return this.translateOnAxis(kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Rr.copy(e):Rr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Ys,Rr,this.up):ii.lookAt(Rr,Ys,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ii),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),ps.child=e,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lf),ja.child=e,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,If),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let p=l[u];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),p=a(e.shapes),m=a(e.skeletons),h=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),p.length>0&&(i.shapes=p),m.length>0&&(i.skeletons=m),h.length>0&&(i.animations=h),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};ln.DEFAULT_UP=new O(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new O,si=new O,Ka=new O,ri=new O,ms=new O,gs=new O,Vc=new O,eo=new O,to=new O,no=new O,io=new Dt,so=new Dt,ro=new Dt,Xi=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fn.subVectors(s,t),si.subVectors(i,t),Ka.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(si),l=Fn.dot(Ka),u=si.dot(si),c=si.dot(Ka),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let m=1/p,h=(u*l-o*c)*m,v=(a*c-o*l)*m;return r.set(1-h-v,v,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return io.setScalar(0),so.setScalar(0),ro.setScalar(0),io.fromBufferAttribute(e,t),so.fromBufferAttribute(e,i),ro.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(io,r.x),a.addScaledVector(so,r.y),a.addScaledVector(ro,r.z),a}static isFrontFacing(e,t,i,s){return Fn.subVectors(i,t),si.subVectors(e,t),Fn.cross(si).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Fn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ms.subVectors(s,i),gs.subVectors(r,i),eo.subVectors(e,i);let l=ms.dot(eo),u=gs.dot(eo);if(l<=0&&u<=0)return t.copy(i);to.subVectors(e,s);let c=ms.dot(to),p=gs.dot(to);if(c>=0&&p<=c)return t.copy(s);let m=l*p-c*u;if(m<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(ms,a);no.subVectors(e,r);let h=ms.dot(no),v=gs.dot(no);if(v>=0&&h<=v)return t.copy(r);let x=h*u-l*v;if(x<=0&&u>=0&&v<=0)return o=u/(u-v),t.copy(i).addScaledVector(gs,o);let f=c*v-h*p;if(f<=0&&p-c>=0&&h-v>=0)return Vc.subVectors(r,s),o=(p-c)/(p-c+(h-v)),t.copy(s).addScaledVector(Vc,o);let d=1/(f+x+m);return a=x*d,o=m*d,t.copy(i).addScaledVector(ms,a).addScaledVector(gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function ao(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=Kl(e,1),t=qt(t,0,1),i=qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ao(a,r,e+1/3),this.g=ao(a,r,e),this.b=ao(a,r,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=zh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return ft.fromWorkingColorSpace(Jt.copy(this),e),Math.round(qt(Jt.r*255,0,255))*65536+Math.round(qt(Jt.g*255,0,255))*256+Math.round(qt(Jt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(Jt.copy(this),t);let i=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,u,c=(o+a)/2;if(o===a)l=0,u=0;else{let p=a-o;switch(u=c<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Ht){ft.fromWorkingColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,s=Jt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(Cr);let i=er(Ei.h,Cr.h,t),s=er(Ei.s,Cr.s,t),r=er(Ei.l,Cr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new $e;$e.NAMES=zh;var Df=0,Ii=class extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=ns(),this.name="",this.blending=ws,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=bo,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(i.blending=this.blending),this.side!==Jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mo&&(i.blendSrc=this.blendSrc),this.blendDst!==bo&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mn=class extends Ii{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new O,Ir=new _e,Yt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=bs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=sn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bs(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bs(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bs(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),i=sn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),i=sn(i,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wc&&(e.usage=this.usage),e}};var sa=class extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ra=class extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Uf=0,Tn=new gt,oo=new ln,_s=new O,xn=new di,Zs=new di,Xt=new O,Ut=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bh(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,i){return Tn.makeTranslation(e,t,i),this.applyMatrix4(Tn),this}scale(e,t,i){return Tn.makeScale(e,t,i),this.applyMatrix4(Tn),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(xn.min,Zs.min),xn.expandByPoint(Xt),Xt.addVectors(xn.max,Zs.max),xn.expandByPoint(Xt)):(xn.expandByPoint(Zs.min),xn.expandByPoint(Zs.max))}xn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)Xt.fromBufferAttribute(o,u),l&&(_s.fromBufferAttribute(e,u),Xt.add(_s)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new O,l[R]=new O;let u=new O,c=new O,p=new O,m=new _e,h=new _e,v=new _e,x=new O,f=new O;function d(R,b,S){u.fromBufferAttribute(i,R),c.fromBufferAttribute(i,b),p.fromBufferAttribute(i,S),m.fromBufferAttribute(r,R),h.fromBufferAttribute(r,b),v.fromBufferAttribute(r,S),c.sub(u),p.sub(u),h.sub(m),v.sub(m);let L=1/(h.x*v.y-v.x*h.y);isFinite(L)&&(x.copy(c).multiplyScalar(v.y).addScaledVector(p,-h.y).multiplyScalar(L),f.copy(p).multiplyScalar(h.x).addScaledVector(c,-v.x).multiplyScalar(L),o[R].add(x),o[b].add(x),o[S].add(x),l[R].add(f),l[b].add(f),l[S].add(f))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let R=0,b=g.length;R<b;++R){let S=g[R],L=S.start,X=S.count;for(let W=L,$=L+X;W<$;W+=3)d(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let y=new O,_=new O,w=new O,M=new O;function E(R){w.fromBufferAttribute(s,R),M.copy(w);let b=o[R];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),_.crossVectors(M,b);let L=_.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,b=g.length;R<b;++R){let S=g[R],L=S.start,X=S.count;for(let W=L,$=L+X;W<$;W+=3)E(e.getX(W+0)),E(e.getX(W+1)),E(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,h=i.count;m<h;m++)i.setXYZ(m,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,u=new O,c=new O,p=new O;if(e)for(let m=0,h=e.count;m<h;m+=3){let v=e.getX(m+0),x=e.getX(m+1),f=e.getX(m+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,f),o.add(c),l.add(c),u.add(c),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,u.x,u.y,u.z)}else for(let m=0,h=t.count;m<h;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),i.setXYZ(m+0,c.x,c.y,c.z),i.setXYZ(m+1,c.x,c.y,c.z),i.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,p=o.normalized,m=new u.constructor(l.length*c),h=0,v=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*c;for(let d=0;d<c;d++)m[v++]=u[h++]}return new Yt(m,c,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,i);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let c=0,p=u.length;c<p;c++){let m=u[c],h=e(m,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let p=0,m=u.length;p<m;p++){let h=u[p];c.push(h.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(t))}let r=e.morphAttributes;for(let u in r){let c=[],p=r[u];for(let m=0,h=p.length;m<h;m++)c.push(p[m].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,c=a.length;u<c;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gc=new gt,zi=new cl,Pr=new Ji,Wc=new O,Lr=new O,Dr=new O,Ur=new O,lo=new O,Nr=new O,Xc=new O,Fr=new O,ht=class extends ln{constructor(e=new Ut,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Nr.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let c=o[l],p=r[l];c!==0&&(lo.fromBufferAttribute(p,e),a?Nr.addScaledVector(lo,c):Nr.addScaledVector(lo.sub(t),c))}t.add(Nr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(Pr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Pr,Wc)===null||zi.origin.distanceToSquared(Wc)>(e.far-e.near)**2))&&(Gc.copy(r).invert(),zi.copy(e.ray).applyMatrix4(Gc),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,p=r.attributes.normal,m=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=m.length;v<x;v++){let f=m[v],d=a[f.materialIndex],g=Math.max(f.start,h.start),y=Math.min(o.count,Math.min(f.start+f.count,h.start+h.count));for(let _=g,w=y;_<w;_+=3){let M=o.getX(_),E=o.getX(_+1),R=o.getX(_+2);s=Or(this,d,e,i,u,c,p,M,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let v=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let f=v,d=x;f<d;f+=3){let g=o.getX(f),y=o.getX(f+1),_=o.getX(f+2);s=Or(this,a,e,i,u,c,p,g,y,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=m.length;v<x;v++){let f=m[v],d=a[f.materialIndex],g=Math.max(f.start,h.start),y=Math.min(l.count,Math.min(f.start+f.count,h.start+h.count));for(let _=g,w=y;_<w;_+=3){let M=_,E=_+1,R=_+2;s=Or(this,d,e,i,u,c,p,M,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let v=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let f=v,d=x;f<d;f+=3){let g=f,y=f+1,_=f+2;s=Or(this,a,e,i,u,c,p,g,y,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Nf(n,e,t,i,s,r,a,o){let l;if(e.side===un?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Jn,o),l===null)return null;Fr.copy(o),Fr.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Fr);return u<t.near||u>t.far?null:{distance:u,point:Fr.clone(),object:n}}function Or(n,e,t,i,s,r,a,o,l,u){n.getVertexPosition(o,Lr),n.getVertexPosition(l,Dr),n.getVertexPosition(u,Ur);let c=Nf(n,e,t,i,Lr,Dr,Ur,Xc);if(c){let p=new O;Xi.getBarycoord(Xc,Lr,Dr,Ur,p),s&&(c.uv=Xi.getInterpolatedAttribute(s,o,l,u,p,new _e)),r&&(c.uv1=Xi.getInterpolatedAttribute(r,o,l,u,p,new _e)),a&&(c.normal=Xi.getInterpolatedAttribute(a,o,l,u,p,new O),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let m={a:o,b:l,c:u,normal:new O,materialIndex:0};Xi.getNormal(Lr,Dr,Ur,m.normal),c.face=m,c.barycoord=p}return c}var cn=class n extends Ut{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],c=[],p=[],m=0,h=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(p,2));function v(x,f,d,g,y,_,w,M,E,R,b){let S=_/E,L=w/R,X=_/2,W=w/2,$=M/2,K=E+1,Z=R+1,de=0,V=0,ue=new O;for(let te=0;te<Z;te++){let Re=te*L-W;for(let Ee=0;Ee<K;Ee++){let it=Ee*S-X;ue[x]=it*g,ue[f]=Re*y,ue[d]=$,u.push(ue.x,ue.y,ue.z),ue[x]=0,ue[f]=0,ue[d]=M>0?1:-1,c.push(ue.x,ue.y,ue.z),p.push(Ee/E),p.push(1-te/R),de+=1}}for(let te=0;te<R;te++)for(let Re=0;Re<E;Re++){let Ee=m+Re+K*te,it=m+Re+K*(te+1),ne=m+(Re+1)+K*(te+1),pe=m+(Re+1)+K*te;l.push(Ee,it,pe),l.push(it,ne,pe),V+=6}o.addGroup(h,V,b),h+=V,m+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Us(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function rn(n){let e={};for(let t=0;t<n.length;t++){let i=Us(n[t]);for(let s in i)e[s]=i[s]}return e}function Ff(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function kh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Of={clone:Us,merge:rn},Bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Ii{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bf,this.fragmentShader=zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=Ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},aa=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=li}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new O,qc=new _e,Yc=new _e,an=class extends aa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,qc,Yc),t.subVectors(Yc,qc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ks*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/u,s*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xs=-90,vs=1,hl=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(xs,vs,e,t);s.layers=this.layers,this.add(s);let r=new an(xs,vs,e,t);r.layers=this.layers,this.add(r);let a=new an(xs,vs,e,t);a.layers=this.layers,this.add(a);let o=new an(xs,vs,e,t);o.layers=this.layers,this.add(o);let l=new an(xs,vs,e,t);l.layers=this.layers,this.add(l);let u=new an(xs,vs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,c]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,u),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(p,m,h),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},oa=class extends fn{constructor(e,t,i,s,r,a,o,l,u,c){e=e!==void 0?e:[],t=t!==void 0?t:Is,super(e,t,i,s,r,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ul=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Ai});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===Zi&&(t.minFilter=Yn),new hl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},co=new O,kf=new O,Hf=new nt,oi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=co.subVectors(i,t).cross(kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(co),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Hf.getNormalMatrix(e),s=this.coplanarPoint(co).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new Ji,Br=new O,ar=class{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],c=s[5],p=s[6],m=s[7],h=s[8],v=s[9],x=s[10],f=s[11],d=s[12],g=s[13],y=s[14],_=s[15];if(i[0].setComponents(l-r,m-u,f-h,_-d).normalize(),i[1].setComponents(l+r,m+u,f+h,_+d).normalize(),i[2].setComponents(l+a,m+c,f+v,_+g).normalize(),i[3].setComponents(l-a,m-c,f-v,_-g).normalize(),i[4].setComponents(l-o,m-p,f-x,_-y).normalize(),t===li)i[5].setComponents(l+o,m+p,f+x,_+y).normalize();else if(t===Kr)i[5].setComponents(o,p,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Vf(n){let e=new WeakMap;function t(o,l){let u=o.array,c=o.usage,p=u.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,u,c),o.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,u){let c=l.array,p=l.updateRanges;if(n.bindBuffer(u,o),p.length===0)n.bufferSubData(u,0,c);else{p.sort((h,v)=>h.start-v.start);let m=0;for(let h=1;h<p.length;h++){let v=p[m],x=p[h];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++m,p[m]=x)}p.length=m+1;for(let h=0,v=p.length;h<v;h++){let x=p[h];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var Qt=class n extends Ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),u=o+1,c=l+1,p=e/o,m=t/l,h=[],v=[],x=[],f=[];for(let d=0;d<c;d++){let g=d*m-a;for(let y=0;y<u;y++){let _=y*p-r;v.push(_,-g,0),x.push(0,0,1),f.push(y/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<o;g++){let y=g+u*d,_=g+u*(d+1),w=g+1+u*(d+1),M=g+1+u*d;h.push(y,_,M),h.push(_,w,M)}this.setIndex(h),this.setAttribute("position",new rt(v,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wf=`#ifdef USE_ALPHAHASH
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
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nd=`#ifdef USE_IRIDESCENCE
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
#endif`,id=`#ifdef USE_BUMPMAP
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
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,dd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Md=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Id=`#ifdef USE_GRADIENTMAP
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
}`,Pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ud=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Nd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Hd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jd=`#if defined( USE_POINTS_UV )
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
#endif`,Kd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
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
#endif`,rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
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
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ap=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,$p=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jp=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`uniform float scale;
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
}`,tm=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,am=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,lm=`#define NORMAL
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
}`,cm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hm=`#define PHONG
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
}`,um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,fm=`#define STANDARD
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
}`,dm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,gm=`uniform float size;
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ym=`uniform float rotation;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Gf,alphahash_pars_fragment:Wf,alphamap_fragment:Xf,alphamap_pars_fragment:qf,alphatest_fragment:Yf,alphatest_pars_fragment:Zf,aomap_fragment:$f,aomap_pars_fragment:Jf,batching_pars_vertex:Qf,batching_vertex:jf,begin_vertex:Kf,beginnormal_vertex:ed,bsdfs:td,iridescence_fragment:nd,bumpmap_pars_fragment:id,clipping_planes_fragment:sd,clipping_planes_pars_fragment:rd,clipping_planes_pars_vertex:ad,clipping_planes_vertex:od,color_fragment:ld,color_pars_fragment:cd,color_pars_vertex:hd,color_vertex:ud,common:fd,cube_uv_reflection_fragment:dd,defaultnormal_vertex:pd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:_d,emissivemap_pars_fragment:xd,colorspace_fragment:vd,colorspace_pars_fragment:yd,envmap_fragment:Md,envmap_common_pars_fragment:bd,envmap_pars_fragment:Sd,envmap_pars_vertex:Ed,envmap_physical_pars_fragment:Nd,envmap_vertex:wd,fog_vertex:Td,fog_pars_vertex:Ad,fog_fragment:Rd,fog_pars_fragment:Cd,gradientmap_pars_fragment:Id,lightmap_pars_fragment:Pd,lights_lambert_fragment:Ld,lights_lambert_pars_fragment:Dd,lights_pars_begin:Ud,lights_toon_fragment:Fd,lights_toon_pars_fragment:Od,lights_phong_fragment:Bd,lights_phong_pars_fragment:zd,lights_physical_fragment:kd,lights_physical_pars_fragment:Hd,lights_fragment_begin:Vd,lights_fragment_maps:Gd,lights_fragment_end:Wd,logdepthbuf_fragment:Xd,logdepthbuf_pars_fragment:qd,logdepthbuf_pars_vertex:Yd,logdepthbuf_vertex:Zd,map_fragment:$d,map_pars_fragment:Jd,map_particle_fragment:Qd,map_particle_pars_fragment:jd,metalnessmap_fragment:Kd,metalnessmap_pars_fragment:ep,morphinstance_vertex:tp,morphcolor_vertex:np,morphnormal_vertex:ip,morphtarget_pars_vertex:sp,morphtarget_vertex:rp,normal_fragment_begin:ap,normal_fragment_maps:op,normal_pars_fragment:lp,normal_pars_vertex:cp,normal_vertex:hp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:dp,clearcoat_pars_fragment:pp,iridescence_pars_fragment:mp,opaque_fragment:gp,packing:_p,premultiplied_alpha_fragment:xp,project_vertex:vp,dithering_fragment:yp,dithering_pars_fragment:Mp,roughnessmap_fragment:bp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:wp,shadowmap_vertex:Tp,shadowmask_pars_fragment:Ap,skinbase_vertex:Rp,skinning_pars_vertex:Cp,skinning_vertex:Ip,skinnormal_vertex:Pp,specularmap_fragment:Lp,specularmap_pars_fragment:Dp,tonemapping_fragment:Up,tonemapping_pars_fragment:Np,transmission_fragment:Fp,transmission_pars_fragment:Op,uv_pars_fragment:Bp,uv_pars_vertex:zp,uv_vertex:kp,worldpos_vertex:Hp,background_vert:Vp,background_frag:Gp,backgroundCube_vert:Wp,backgroundCube_frag:Xp,cube_vert:qp,cube_frag:Yp,depth_vert:Zp,depth_frag:$p,distanceRGBA_vert:Jp,distanceRGBA_frag:Qp,equirect_vert:jp,equirect_frag:Kp,linedashed_vert:em,linedashed_frag:tm,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:sm,meshlambert_frag:rm,meshmatcap_vert:am,meshmatcap_frag:om,meshnormal_vert:lm,meshnormal_frag:cm,meshphong_vert:hm,meshphong_frag:um,meshphysical_vert:fm,meshphysical_frag:dm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:_m,shadow_vert:xm,shadow_frag:vm,sprite_vert:ym,sprite_frag:Mm},Ae={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},qn={basic:{uniforms:rn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:rn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new $e(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:rn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:rn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:rn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new $e(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:rn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:rn([Ae.points,Ae.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:rn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:rn([Ae.common,Ae.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:rn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:rn([Ae.sprite,Ae.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:rn([Ae.common,Ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:rn([Ae.lights,Ae.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};qn.physical={uniforms:rn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var zr={r:0,b:0,g:0},Hi=new on,bm=new gt;function Sm(n,e,t,i,s,r,a){let o=new $e(0),l=r===!0?0:1,u,c,p=null,m=0,h=null;function v(g){let y=g.isScene===!0?g.background:null;return y&&y.isTexture&&(y=(g.backgroundBlurriness>0?t:e).get(y)),y}function x(g){let y=!1,_=v(g);_===null?d(o,l):_&&_.isColor&&(d(_,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(g,y){let _=v(y);_&&(_.isCubeTexture||_.mapping===wa)?(c===void 0&&(c=new ht(new cn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Us(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Hi.copy(y.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(Hi)),c.material.toneMapped=ft.getTransfer(_.colorSpace)!==vt,(p!==_||m!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,p=_,m=_.version,h=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(u===void 0&&(u=new ht(new Qt(2,2),new Qn({name:"BackgroundMaterial",uniforms:Us(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=_,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=ft.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),u.material.uniforms.uvTransform.value.copy(_.matrix),(p!==_||m!==_.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,p=_,m=_.version,h=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null))}function d(g,y){g.getRGB(zr,kh(n)),i.buffers.color.setClear(zr.r,zr.g,zr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(g,y=1){o.set(g),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,d(o,l)},render:x,addToRenderList:f}}function Em(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,a=!1;function o(S,L,X,W,$){let K=!1,Z=p(W,X,L);r!==Z&&(r=Z,u(r.object)),K=h(S,W,X,$),K&&v(S,W,X,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,_(S,L,X,W),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function u(S){return n.bindVertexArray(S)}function c(S){return n.deleteVertexArray(S)}function p(S,L,X){let W=X.wireframe===!0,$=i[S.id];$===void 0&&($={},i[S.id]=$);let K=$[L.id];K===void 0&&(K={},$[L.id]=K);let Z=K[W];return Z===void 0&&(Z=m(l()),K[W]=Z),Z}function m(S){let L=[],X=[],W=[];for(let $=0;$<t;$++)L[$]=0,X[$]=0,W[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:X,attributeDivisors:W,object:S,attributes:{},index:null}}function h(S,L,X,W){let $=r.attributes,K=L.attributes,Z=0,de=X.getAttributes();for(let V in de)if(de[V].location>=0){let te=$[V],Re=K[V];if(Re===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(Re=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(Re=S.instanceColor)),te===void 0||te.attribute!==Re||Re&&te.data!==Re.data)return!0;Z++}return r.attributesNum!==Z||r.index!==W}function v(S,L,X,W){let $={},K=L.attributes,Z=0,de=X.getAttributes();for(let V in de)if(de[V].location>=0){let te=K[V];te===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(te=S.instanceColor));let Re={};Re.attribute=te,te&&te.data&&(Re.data=te.data),$[V]=Re,Z++}r.attributes=$,r.attributesNum=Z,r.index=W}function x(){let S=r.newAttributes;for(let L=0,X=S.length;L<X;L++)S[L]=0}function f(S){d(S,0)}function d(S,L){let X=r.newAttributes,W=r.enabledAttributes,$=r.attributeDivisors;X[S]=1,W[S]===0&&(n.enableVertexAttribArray(S),W[S]=1),$[S]!==L&&(n.vertexAttribDivisor(S,L),$[S]=L)}function g(){let S=r.newAttributes,L=r.enabledAttributes;for(let X=0,W=L.length;X<W;X++)L[X]!==S[X]&&(n.disableVertexAttribArray(X),L[X]=0)}function y(S,L,X,W,$,K,Z){Z===!0?n.vertexAttribIPointer(S,L,X,$,K):n.vertexAttribPointer(S,L,X,W,$,K)}function _(S,L,X,W){x();let $=W.attributes,K=X.getAttributes(),Z=L.defaultAttributeValues;for(let de in K){let V=K[de];if(V.location>=0){let ue=$[de];if(ue===void 0&&(de==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),de==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),ue!==void 0){let te=ue.normalized,Re=ue.itemSize,Ee=e.get(ue);if(Ee===void 0)continue;let it=Ee.buffer,ne=Ee.type,pe=Ee.bytesPerElement,Pe=ne===n.INT||ne===n.UNSIGNED_INT||ue.gpuType===Xl;if(ue.isInterleavedBufferAttribute){let D=ue.data,N=D.stride,Q=ue.offset;if(D.isInstancedInterleavedBuffer){for(let re=0;re<V.locationSize;re++)d(V.location+re,D.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let re=0;re<V.locationSize;re++)f(V.location+re);n.bindBuffer(n.ARRAY_BUFFER,it);for(let re=0;re<V.locationSize;re++)y(V.location+re,Re/V.locationSize,ne,te,N*pe,(Q+Re/V.locationSize*re)*pe,Pe)}else{if(ue.isInstancedBufferAttribute){for(let D=0;D<V.locationSize;D++)d(V.location+D,ue.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let D=0;D<V.locationSize;D++)f(V.location+D);n.bindBuffer(n.ARRAY_BUFFER,it);for(let D=0;D<V.locationSize;D++)y(V.location+D,Re/V.locationSize,ne,te,Re*pe,Re/V.locationSize*D*pe,Pe)}}else if(Z!==void 0){let te=Z[de];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(V.location,te);break;case 3:n.vertexAttrib3fv(V.location,te);break;case 4:n.vertexAttrib4fv(V.location,te);break;default:n.vertexAttrib1fv(V.location,te)}}}}g()}function w(){R();for(let S in i){let L=i[S];for(let X in L){let W=L[X];for(let $ in W)c(W[$].object),delete W[$];delete L[X]}delete i[S]}}function M(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let X in L){let W=L[X];for(let $ in W)c(W[$].object),delete W[$];delete L[X]}delete i[S.id]}function E(S){for(let L in i){let X=i[L];if(X[S.id]===void 0)continue;let W=X[S.id];for(let $ in W)c(W[$].object),delete W[$];delete X[S.id]}}function R(){b(),a=!0,r!==s&&(r=s,u(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:f,disableUnusedAttributes:g}}function wm(n,e,t){let i;function s(u){i=u}function r(u,c){n.drawArrays(i,u,c),t.update(c,i,1)}function a(u,c,p){p!==0&&(n.drawArraysInstanced(i,u,c,p),t.update(c,i,p))}function o(u,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,p);let h=0;for(let v=0;v<p;v++)h+=c[v];t.update(h,i,1)}function l(u,c,p,m){if(p===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let v=0;v<u.length;v++)a(u[v],c[v],m[v]);else{h.multiDrawArraysInstancedWEBGL(i,u,0,c,0,m,0,p);let v=0;for(let x=0;x<p;x++)v+=c[x]*m[x];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Tm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==On&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ui&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zn&&!R)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let p=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=v>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reverseDepthBuffer:m,maxTextures:h,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:M}}function Am(n){let e=this,t=null,i=0,s=!1,r=!1,a=new oi,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let h=p.length!==0||m||i!==0||s;return s=m,i=p.length,h},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){t=c(p,m,0)},this.setState=function(p,m,h){let v=p.clippingPlanes,x=p.clipIntersection,f=p.clipShadows,d=n.get(p);if(!s||v===null||v.length===0||r&&!f)r?c(null):u();else{let g=r?0:i,y=g*4,_=d.clippingState||null;l.value=_,_=c(v,m,y,h);for(let w=0;w!==y;++w)_[w]=t[w];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(p,m,h,v){let x=p!==null?p.length:0,f=null;if(x!==0){if(f=l.value,v!==!0||f===null){let d=h+x*4,g=m.matrixWorldInverse;o.getNormalMatrix(g),(f===null||f.length<d)&&(f=new Float32Array(d));for(let y=0,_=h;y!==x;++y,_+=4)a.copy(p[y]).applyMatrix4(g,o),a.normal.toArray(f,_),f[_+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function Rm(n){let e=new WeakMap;function t(a,o){return o===Io?a.mapping=Is:o===Po&&(a.mapping=Ps),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Io||o===Po)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new ul(l.height);return u.fromEquirectangularTexture(n,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var la=class extends aa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ss=4,Zc=[.125,.215,.35,.446,.526,.582],qi=20,ho=new la,$c=new $e,uo=null,fo=0,po=0,mo=!1,Gi=(1+Math.sqrt(5))/2,ys=1/Gi,Jc=[new O(-Gi,ys,0),new O(Gi,ys,0),new O(-ys,0,Gi),new O(ys,0,Gi),new O(0,Gi,-ys),new O(0,Gi,ys),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ca=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){uo=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uo,fo,po),this._renderer.xr.enabled=mo,e.scissorTest=!1,kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uo=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:dr,format:On,colorSpace:Fs,depthBuffer:!1},s=Qc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qc(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cm(r)),this._blurMaterial=Im(r,e,t)}return s}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,ho)}_sceneToCubeUV(e,t,i,s){let o=new an(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,p=c.autoClear,m=c.toneMapping;c.getClearColor($c),c.toneMapping=$n,c.autoClear=!1;let h=new Mn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),v=new ht(new cn,h),x=!1,f=e.background;f?f.isColor&&(h.color.copy(f),e.background=null,x=!0):(h.color.copy($c),x=!0);for(let d=0;d<6;d++){let g=d%3;g===0?(o.up.set(0,l[d],0),o.lookAt(u[d],0,0)):g===1?(o.up.set(0,0,l[d]),o.lookAt(0,u[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,u[d]));let y=this._cubeSize;kr(s,g*y,d>2?y:0,y,y),c.setRenderTarget(s),x&&c.render(v,o),c.render(e,o)}v.geometry.dispose(),v.material.dispose(),c.toneMapping=m,c.autoClear=p,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Is||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;kr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ho)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Jc[(s-r-1)%Jc.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,p=new ht(this._lodPlanes[s],u),m=u.uniforms,h=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*qi-1),x=r/v,f=isFinite(r)?1+Math.floor(c*x):qi;f>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${qi}`);let d=[],g=0;for(let E=0;E<qi;++E){let R=E/x,b=Math.exp(-R*R/2);d.push(b),E===0?g+=b:E<f&&(g+=2*b)}for(let E=0;E<d.length;E++)d[E]=d[E]/g;m.envMap.value=e.texture,m.samples.value=f,m.weights.value=d,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:y}=this;m.dTheta.value=v,m.mipInt.value=y-i;let _=this._sizeLods[s],w=3*_*(s>y-Ss?s-y+Ss:0),M=4*(this._cubeSize-_);kr(t,w,M,3*_,2*_),l.setRenderTarget(t),l.render(p,ho)}};function Cm(n){let e=[],t=[],i=[],s=n,r=n-Ss+1+Zc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Ss?l=Zc[a-n+Ss-1]:a===0&&(l=0),i.push(l);let u=1/(o-2),c=-u,p=1+u,m=[c,c,p,c,p,p,c,c,p,p,c,p],h=6,v=6,x=3,f=2,d=1,g=new Float32Array(x*v*h),y=new Float32Array(f*v*h),_=new Float32Array(d*v*h);for(let M=0;M<h;M++){let E=M%3*2/3-1,R=M>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];g.set(b,x*v*M),y.set(m,f*v*M);let S=[M,M,M,M,M,M];_.set(S,d*v*M)}let w=new Ut;w.setAttribute("position",new Yt(g,x)),w.setAttribute("uv",new Yt(y,f)),w.setAttribute("faceIndex",new Yt(_,d)),e.push(w),s>Ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Qc(n,e,t){let i=new fi(n,e,t);return i.texture.mapping=wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Im(n,e,t){let i=new Float32Array(qi),s=new O(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function jc(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Kc(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function tc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Pm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,u=l===Io||l===Po,c=l===Is||l===Ps;if(u||c){let p=e.get(o),m=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return t===null&&(t=new ca(n)),p=u?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{let h=o.image;return u&&h&&h.height>0||c&&h&&s(h)?(t===null&&(t=new ca(n)),p=u?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",r),p.texture):null}}}return o}function s(o){let l=0,u=6;for(let c=0;c<u;c++)o[c]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Lm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Dm(n,e,t,i){let s={},r=new WeakMap;function a(p){let m=p.target;m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);for(let v in m.morphAttributes){let x=m.morphAttributes[v];for(let f=0,d=x.length;f<d;f++)e.remove(x[f])}m.removeEventListener("dispose",a),delete s[m.id];let h=r.get(m);h&&(e.remove(h),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(p,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,t.memory.geometries++),m}function l(p){let m=p.attributes;for(let v in m)e.update(m[v],n.ARRAY_BUFFER);let h=p.morphAttributes;for(let v in h){let x=h[v];for(let f=0,d=x.length;f<d;f++)e.update(x[f],n.ARRAY_BUFFER)}}function u(p){let m=[],h=p.index,v=p.attributes.position,x=0;if(h!==null){let g=h.array;x=h.version;for(let y=0,_=g.length;y<_;y+=3){let w=g[y+0],M=g[y+1],E=g[y+2];m.push(w,M,M,E,E,w)}}else if(v!==void 0){let g=v.array;x=v.version;for(let y=0,_=g.length/3-1;y<_;y+=3){let w=y+0,M=y+1,E=y+2;m.push(w,M,M,E,E,w)}}else return;let f=new(Bh(m)?ra:sa)(m,1);f.version=x;let d=r.get(p);d&&e.remove(d),r.set(p,f)}function c(p){let m=r.get(p);if(m){let h=p.index;h!==null&&m.version<h.version&&u(p)}else u(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:c}}function Um(n,e,t){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,h){n.drawElements(i,h,r,m*a),t.update(h,i,1)}function u(m,h,v){v!==0&&(n.drawElementsInstanced(i,h,r,m*a,v),t.update(h,i,v))}function c(m,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,m,0,v);let f=0;for(let d=0;d<v;d++)f+=h[d];t.update(f,i,1)}function p(m,h,v,x){if(v===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<m.length;d++)u(m[d]/a,h[d],x[d]);else{f.multiDrawElementsInstancedWEBGL(i,h,0,r,m,0,x,0,v);let d=0;for(let g=0;g<v;g++)d+=h[g]*x[g];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=p}function Nm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Fm(n,e,t){let i=new WeakMap,s=new Dt;function r(a,o,l){let u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,m=i.get(o);if(m===void 0||m.count!==p){let b=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",b)};m!==void 0&&m.texture.dispose();let h=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],y=0;h===!0&&(y=1),v===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*w*4*p),E=new na(M,_,w,p);E.type=Zn,E.needsUpdate=!0;let R=y*4;for(let S=0;S<p;S++){let L=f[S],X=d[S],W=g[S],$=_*w*4*S;for(let K=0;K<L.count;K++){let Z=K*R;h===!0&&(s.fromBufferAttribute(L,K),M[$+Z+0]=s.x,M[$+Z+1]=s.y,M[$+Z+2]=s.z,M[$+Z+3]=0),v===!0&&(s.fromBufferAttribute(X,K),M[$+Z+4]=s.x,M[$+Z+5]=s.y,M[$+Z+6]=s.z,M[$+Z+7]=0),x===!0&&(s.fromBufferAttribute(W,K),M[$+Z+8]=s.x,M[$+Z+9]=s.y,M[$+Z+10]=s.z,M[$+Z+11]=W.itemSize===4?s.w:1)}}m={count:p,texture:E,size:new _e(_,w)},i.set(o,m),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let x=0;x<u.length;x++)h+=u[x];let v=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function Om(n,e,t,i){let s=new WeakMap;function r(l){let u=i.render.frame,c=l.geometry,p=e.get(l,c);if(s.get(p)!==u&&(e.update(p),s.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return p}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var ha=class extends fn{constructor(e,t,i,s,r,a,o,l,u,c=Ts){if(c!==Ts&&c!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Ts&&(i=$i),i===void 0&&c===Ds&&(i=Ls),super(null,s,r,a,o,l,c,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vh=new fn,eh=new ha(1,1),Gh=new na,Wh=new ll,Xh=new oa,th=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Os(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Aa(n,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Bm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function zm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function km(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function Hm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function Vm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;rh.set(i),n.uniformMatrix2fv(this.addr,!1,rh),Gt(t,i)}}function Gm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;sh.set(i),n.uniformMatrix3fv(this.addr,!1,sh),Gt(t,i)}}function Wm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;ih.set(i),n.uniformMatrix4fv(this.addr,!1,ih),Gt(t,i)}}function Xm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function Ym(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function Zm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function $m(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Jm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function Qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function jm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Km(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(eh.compareFunction=Oh,r=eh):r=Vh,t.setTexture2D(e||r,s)}function e0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Wh,s)}function t0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Xh,s)}function n0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gh,s)}function i0(n){switch(n){case 5126:return Bm;case 35664:return zm;case 35665:return km;case 35666:return Hm;case 35674:return Vm;case 35675:return Gm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return Zm;case 5125:return $m;case 36294:return Jm;case 36295:return Qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return n0}}function s0(n,e){n.uniform1fv(this.addr,e)}function r0(n,e){let t=Os(e,this.size,2);n.uniform2fv(this.addr,t)}function a0(n,e){let t=Os(e,this.size,3);n.uniform3fv(this.addr,t)}function o0(n,e){let t=Os(e,this.size,4);n.uniform4fv(this.addr,t)}function l0(n,e){let t=Os(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function c0(n,e){let t=Os(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function h0(n,e){let t=Os(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function u0(n,e){n.uniform1iv(this.addr,e)}function f0(n,e){n.uniform2iv(this.addr,e)}function d0(n,e){n.uniform3iv(this.addr,e)}function p0(n,e){n.uniform4iv(this.addr,e)}function m0(n,e){n.uniform1uiv(this.addr,e)}function g0(n,e){n.uniform2uiv(this.addr,e)}function _0(n,e){n.uniform3uiv(this.addr,e)}function x0(n,e){n.uniform4uiv(this.addr,e)}function v0(n,e,t){let i=this.cache,s=e.length,r=Aa(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Vh,r[a])}function y0(n,e,t){let i=this.cache,s=e.length,r=Aa(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wh,r[a])}function M0(n,e,t){let i=this.cache,s=e.length,r=Aa(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Xh,r[a])}function b0(n,e,t){let i=this.cache,s=e.length,r=Aa(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gh,r[a])}function S0(n){switch(n){case 5126:return s0;case 35664:return r0;case 35665:return a0;case 35666:return o0;case 35674:return l0;case 35675:return c0;case 35676:return h0;case 5124:case 35670:return u0;case 35667:case 35671:return f0;case 35668:case 35672:return d0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return g0;case 36295:return _0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return y0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return b0}}var fl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=i0(t.type)}},dl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S0(t.type)}},pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},go=/(\w+)(\])?(\[|\.)?/g;function ah(n,e){n.seq.push(e),n.map[e.id]=e}function E0(n,e,t){let i=n.name,s=i.length;for(go.lastIndex=0;;){let r=go.exec(i),a=go.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){ah(t,u===void 0?new fl(o,n,e):new dl(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new pl(o),ah(t,p)),t=p}}}var Rs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);E0(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function oh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var w0=37297,T0=0;function A0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var lh=new nt;function R0(n){ft._getMatrix(lh,ft.workingColorSpace,n);let e=`mat3( ${lh.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case Ta:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ch(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+A0(n.getShaderSource(e),a)}else return s}function C0(n,e){let t=R0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function I0(n,e){let t;switch(e){case zu:t="Linear";break;case ku:t="Reinhard";break;case Hu:t="Cineon";break;case Vu:t="ACESFilmic";break;case Wu:t="AgX";break;case Xu:t="Neutral";break;case Gu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hr=new O;function P0(){ft.getLuminanceCoefficients(Hr);let n=Hr.x.toFixed(4),e=Hr.y.toFixed(4),t=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function D0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function U0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function js(n){return n!==""}function hh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(n){return n.replace(N0,O0)}var F0=new Map;function O0(n,e){let t=st[e];if(t===void 0){let i=F0.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ml(t)}var B0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(n){return n.replace(B0,z0)}function z0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function k0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Th?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function H0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Is:case Ps:e="ENVMAP_TYPE_CUBE";break;case wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function V0(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ps&&(e="ENVMAP_MODE_REFRACTION"),e}function G0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ou:e="ENVMAP_BLENDING_MIX";break;case Bu:e="ENVMAP_BLENDING_ADD";break}return e}function W0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function X0(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=k0(t),u=H0(t),c=V0(t),p=G0(t),m=W0(t),h=L0(t),v=D0(r),x=s.createProgram(),f,d,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(js).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(js).join(`
`),d.length>0&&(d+=`
`)):(f=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),d=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?st.tonemapping_pars_fragment:"",t.toneMapping!==$n?I0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,C0("linearToOutputTexel",t.outputColorSpace),P0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(js).join(`
`)),a=ml(a),a=hh(a,t),a=uh(a,t),o=ml(o),o=hh(o,t),o=uh(o,t),a=fh(a),o=fh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,f=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=g+f+a,_=g+d+o,w=oh(s,s.VERTEX_SHADER,y),M=oh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(L){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(x).trim(),W=s.getShaderInfoLog(w).trim(),$=s.getShaderInfoLog(M).trim(),K=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,M);else{let de=ch(s,w,"vertex"),V=ch(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+X+`
`+de+`
`+V)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(W===""||$==="")&&(Z=!1);Z&&(L.diagnostics={runnable:K,programLog:X,vertexShader:{log:W,prefix:f},fragmentShader:{log:$,prefix:d}})}s.deleteShader(w),s.deleteShader(M),R=new Rs(s,x),b=U0(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,w0)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=M,this}var q0=0,gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _l(e),t.set(e,i)),i}},_l=class{constructor(e){this.id=q0++,this.code=e,this.usedTimes=0}};function Y0(n,e,t,i,s,r,a){let o=new ia,l=new gl,u=new Set,c=[],p=s.logarithmicDepthBuffer,m=s.vertexTextures,h=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return u.add(b),b===0?"uv":`uv${b}`}function f(b,S,L,X,W){let $=X.fog,K=W.geometry,Z=b.isMeshStandardMaterial?X.environment:null,de=(b.isMeshStandardMaterial?t:e).get(b.envMap||Z),V=de&&de.mapping===wa?de.image.height:null,ue=v[b.type];b.precision!==null&&(h=s.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let te=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Re=te!==void 0?te.length:0,Ee=0;K.morphAttributes.position!==void 0&&(Ee=1),K.morphAttributes.normal!==void 0&&(Ee=2),K.morphAttributes.color!==void 0&&(Ee=3);let it,ne,pe,Pe;if(ue){let ut=qn[ue];it=ut.vertexShader,ne=ut.fragmentShader}else it=b.vertexShader,ne=b.fragmentShader,l.update(b),pe=l.getVertexShaderID(b),Pe=l.getFragmentShaderID(b);let D=n.getRenderTarget(),N=n.state.buffers.depth.getReversed(),Q=W.isInstancedMesh===!0,re=W.isBatchedMesh===!0,ie=!!b.map,H=!!b.matcap,j=!!de,I=!!b.aoMap,he=!!b.lightMap,ae=!!b.bumpMap,Ie=!!b.normalMap,ve=!!b.displacementMap,ze=!!b.emissiveMap,Me=!!b.metalnessMap,C=!!b.roughnessMap,T=b.anisotropy>0,q=b.clearcoat>0,se=b.dispersion>0,ce=b.iridescence>0,oe=b.sheen>0,Be=b.transmission>0,we=T&&!!b.anisotropyMap,Le=q&&!!b.clearcoatMap,at=q&&!!b.clearcoatNormalMap,me=q&&!!b.clearcoatRoughnessMap,Ue=ce&&!!b.iridescenceMap,qe=ce&&!!b.iridescenceThicknessMap,Xe=oe&&!!b.sheenColorMap,Ne=oe&&!!b.sheenRoughnessMap,et=!!b.specularMap,Ye=!!b.specularColorMap,_t=!!b.specularIntensityMap,B=Be&&!!b.transmissionMap,be=Be&&!!b.thicknessMap,ee=!!b.gradientMap,le=!!b.alphaMap,Ce=b.alphaTest>0,Te=!!b.alphaHash,Je=!!b.extensions,Et=$n;b.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Et=n.toneMapping);let ct={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:it,fragmentShader:ne,defines:b.defines,customVertexShaderID:pe,customFragmentShaderID:Pe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:re,batchingColor:re&&W._colorsTexture!==null,instancing:Q,instancingColor:Q&&W.instanceColor!==null,instancingMorph:Q&&W.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:D===null?n.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Fs,alphaToCoverage:!!b.alphaToCoverage,map:ie,matcap:H,envMap:j,envMapMode:j&&de.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:he,bumpMap:ae,normalMap:Ie,displacementMap:m&&ve,emissiveMap:ze,normalMapObjectSpace:Ie&&b.normalMapType===$u,normalMapTangentSpace:Ie&&b.normalMapType===jl,metalnessMap:Me,roughnessMap:C,anisotropy:T,anisotropyMap:we,clearcoat:q,clearcoatMap:Le,clearcoatNormalMap:at,clearcoatRoughnessMap:me,dispersion:se,iridescence:ce,iridescenceMap:Ue,iridescenceThicknessMap:qe,sheen:oe,sheenColorMap:Xe,sheenRoughnessMap:Ne,specularMap:et,specularColorMap:Ye,specularIntensityMap:_t,transmission:Be,transmissionMap:B,thicknessMap:be,gradientMap:ee,opaque:b.transparent===!1&&b.blending===ws&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:Ce,alphaHash:Te,combine:b.combine,mapUv:ie&&x(b.map.channel),aoMapUv:I&&x(b.aoMap.channel),lightMapUv:he&&x(b.lightMap.channel),bumpMapUv:ae&&x(b.bumpMap.channel),normalMapUv:Ie&&x(b.normalMap.channel),displacementMapUv:ve&&x(b.displacementMap.channel),emissiveMapUv:ze&&x(b.emissiveMap.channel),metalnessMapUv:Me&&x(b.metalnessMap.channel),roughnessMapUv:C&&x(b.roughnessMap.channel),anisotropyMapUv:we&&x(b.anisotropyMap.channel),clearcoatMapUv:Le&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(b.sheenRoughnessMap.channel),specularMapUv:et&&x(b.specularMap.channel),specularColorMapUv:Ye&&x(b.specularColorMap.channel),specularIntensityMapUv:_t&&x(b.specularIntensityMap.channel),transmissionMapUv:B&&x(b.transmissionMap.channel),thicknessMapUv:be&&x(b.thicknessMap.channel),alphaMapUv:le&&x(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ie||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!K.attributes.uv&&(ie||le),fog:!!$,useFog:b.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:N,skinning:W.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Et,decodeVideoTexture:ie&&b.map.isVideoTexture===!0&&ft.getTransfer(b.map.colorSpace)===vt,decodeVideoTextureEmissive:ze&&b.emissiveMap.isVideoTexture===!0&&ft.getTransfer(b.emissiveMap.colorSpace)===vt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Lt,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Je&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&b.extensions.multiDraw===!0||re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ct.vertexUv1s=u.has(1),ct.vertexUv2s=u.has(2),ct.vertexUv3s=u.has(3),u.clear(),ct}function d(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(g(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let S=v[b.type],L;if(S){let X=qn[S];L=Of.clone(X.uniforms)}else L=b.uniforms;return L}function w(b,S){let L;for(let X=0,W=c.length;X<W;X++){let $=c[X];if($.cacheKey===S){L=$,++L.usedTimes;break}}return L===void 0&&(L=new X0(n,S,b,r),c.push(L)),L}function M(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),b.destroy()}}function E(b){l.remove(b)}function R(){l.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:R}}function Z0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ph(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p,m,h,v,x,f){let d=n[e];return d===void 0?(d={id:p.id,object:p,geometry:m,material:h,groupOrder:v,renderOrder:p.renderOrder,z:x,group:f},n[e]=d):(d.id=p.id,d.object=p,d.geometry=m,d.material=h,d.groupOrder=v,d.renderOrder=p.renderOrder,d.z=x,d.group=f),e++,d}function o(p,m,h,v,x,f){let d=a(p,m,h,v,x,f);h.transmission>0?i.push(d):h.transparent===!0?s.push(d):t.push(d)}function l(p,m,h,v,x,f){let d=a(p,m,h,v,x,f);h.transmission>0?i.unshift(d):h.transparent===!0?s.unshift(d):t.unshift(d)}function u(p,m){t.length>1&&t.sort(p||$0),i.length>1&&i.sort(m||ph),s.length>1&&s.sort(m||ph)}function c(){for(let p=e,m=n.length;p<m;p++){let h=n[p];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:u}}function J0(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new mh,n.set(i,[a])):s>=r.length?(a=new mh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Q0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new $e};break;case"SpotLight":t={position:new O,direction:new O,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function j0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var K0=0;function eg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tg(n){let e=new Q0,t=j0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new O);let s=new O,r=new gt,a=new gt;function o(u){let c=0,p=0,m=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let h=0,v=0,x=0,f=0,d=0,g=0,y=0,_=0,w=0,M=0,E=0;u.sort(eg);for(let b=0,S=u.length;b<S;b++){let L=u[b],X=L.color,W=L.intensity,$=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=X.r*W,p+=X.g*W,m+=X.b*W;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(L.sh.coefficients[Z],W);E++}else if(L.isDirectionalLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let de=L.shadow,V=t.get(L);V.shadowIntensity=de.intensity,V.shadowBias=de.bias,V.shadowNormalBias=de.normalBias,V.shadowRadius=de.radius,V.shadowMapSize=de.mapSize,i.directionalShadow[h]=V,i.directionalShadowMap[h]=K,i.directionalShadowMatrix[h]=L.shadow.matrix,g++}i.directional[h]=Z,h++}else if(L.isSpotLight){let Z=e.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(X).multiplyScalar(W),Z.distance=$,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,i.spot[x]=Z;let de=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,de.updateMatrices(L),L.castShadow&&M++),i.spotLightMatrix[x]=de.matrix,L.castShadow){let V=t.get(L);V.shadowIntensity=de.intensity,V.shadowBias=de.bias,V.shadowNormalBias=de.normalBias,V.shadowRadius=de.radius,V.shadowMapSize=de.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=K,_++}x++}else if(L.isRectAreaLight){let Z=e.get(L);Z.color.copy(X).multiplyScalar(W),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),i.rectArea[f]=Z,f++}else if(L.isPointLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let de=L.shadow,V=t.get(L);V.shadowIntensity=de.intensity,V.shadowBias=de.bias,V.shadowNormalBias=de.normalBias,V.shadowRadius=de.radius,V.shadowMapSize=de.mapSize,V.shadowCameraNear=de.camera.near,V.shadowCameraFar=de.camera.far,i.pointShadow[v]=V,i.pointShadowMap[v]=K,i.pointShadowMatrix[v]=L.shadow.matrix,y++}i.point[v]=Z,v++}else if(L.isHemisphereLight){let Z=e.get(L);Z.skyColor.copy(L.color).multiplyScalar(W),Z.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[d]=Z,d++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=p,i.ambient[2]=m;let R=i.hash;(R.directionalLength!==h||R.pointLength!==v||R.spotLength!==x||R.rectAreaLength!==f||R.hemiLength!==d||R.numDirectionalShadows!==g||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==E)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=f,i.point.length=v,i.hemi.length=d,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,R.directionalLength=h,R.pointLength=v,R.spotLength=x,R.rectAreaLength=f,R.hemiLength=d,R.numDirectionalShadows=g,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=E,i.version=K0++)}function l(u,c){let p=0,m=0,h=0,v=0,x=0,f=c.matrixWorldInverse;for(let d=0,g=u.length;d<g;d++){let y=u[d];if(y.isDirectionalLight){let _=i.directional[p];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),p++}else if(y.isSpotLight){let _=i.spot[h];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),h++}else if(y.isRectAreaLight){let _=i.rectArea[v];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let _=i.point[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(f),x++}}}return{setup:o,setupView:l,state:i}}function gh(n){let e=new tg(n),t=[],i=[];function s(c){u.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function a(c){i.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ng(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new gh(n),e.set(s,[o])):r>=a.length?(o=new gh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var xl=class extends Ii{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends Ii{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function rg(n,e,t){let i=new ar,s=new _e,r=new _e,a=new Dt,o=new xl({depthPacking:Zu}),l=new vl,u={},c=t.maxTextureSize,p={[Jn]:un,[un]:Jn,[Lt]:Lt},m=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:ig,fragmentShader:sg}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let v=new Ut;v.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(v,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let d=this.type;this.render=function(M,E,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Ai),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let W=d!==ai&&this.type===ai,$=d===ai&&this.type!==ai;for(let K=0,Z=M.length;K<Z;K++){let de=M[K],V=de.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ue=V.getFrameExtents();if(s.multiply(ue),r.copy(V.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ue.x),s.x=r.x*ue.x,V.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ue.y),s.y=r.y*ue.y,V.mapSize.y=r.y)),V.map===null||W===!0||$===!0){let Re=this.type!==ai?{minFilter:vn,magFilter:vn}:{};V.map!==null&&V.map.dispose(),V.map=new fi(s.x,s.y,Re),V.map.texture.name=de.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let te=V.getViewportCount();for(let Re=0;Re<te;Re++){let Ee=V.getViewport(Re);a.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),X.viewport(a),V.updateMatrices(de,Re),i=V.getFrustum(),_(E,R,V.camera,de,this.type)}V.isPointLightShadow!==!0&&this.type===ai&&g(V,R),V.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(b,S,L)};function g(M,E){let R=e.update(x);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new fi(s.x,s.y)),m.uniforms.shadow_pass.value=M.map.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,R,m,x,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,R,h,x,null)}function y(M,E,R,b){let S=null,L=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)S=L;else if(S=R.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let X=S.uuid,W=E.uuid,$=u[X];$===void 0&&($={},u[X]=$);let K=$[W];K===void 0&&(K=S.clone(),$[W]=K,E.addEventListener("dispose",w)),S=K}if(S.visible=E.visible,S.wireframe=E.wireframe,b===ai?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:p[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let X=n.properties.get(S);X.light=R}return S}function _(M,E,R,b,S){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===ai)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let W=e.update(M),$=M.material;if(Array.isArray($)){let K=W.groups;for(let Z=0,de=K.length;Z<de;Z++){let V=K[Z],ue=$[V.materialIndex];if(ue&&ue.visible){let te=y(M,ue,b,S);M.onBeforeShadow(n,M,E,R,W,te,V),n.renderBufferDirect(R,null,W,te,M,V),M.onAfterShadow(n,M,E,R,W,te,V)}}}else if($.visible){let K=y(M,$,b,S);M.onBeforeShadow(n,M,E,R,W,K,null),n.renderBufferDirect(R,null,W,K,M,null),M.onAfterShadow(n,M,E,R,W,K,null)}}let X=M.children;for(let W=0,$=X.length;W<$;W++)_(X[W],E,R,b,S)}function w(M){M.target.removeEventListener("dispose",w);for(let R in u){let b=u[R],S=M.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var ag={[So]:Eo,[wo]:Ro,[To]:Co,[Cs]:Ao,[Eo]:So,[Ro]:wo,[Co]:To,[Ao]:Cs};function og(n,e){function t(){let B=!1,be=new Dt,ee=null,le=new Dt(0,0,0,0);return{setMask:function(Ce){ee!==Ce&&!B&&(n.colorMask(Ce,Ce,Ce,Ce),ee=Ce)},setLocked:function(Ce){B=Ce},setClear:function(Ce,Te,Je,Et,ct){ct===!0&&(Ce*=Et,Te*=Et,Je*=Et),be.set(Ce,Te,Je,Et),le.equals(be)===!1&&(n.clearColor(Ce,Te,Je,Et),le.copy(be))},reset:function(){B=!1,ee=null,le.set(-1,0,0,0)}}}function i(){let B=!1,be=!1,ee=null,le=null,Ce=null;return{setReversed:function(Te){if(be!==Te){let Je=e.get("EXT_clip_control");be?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);let Et=Ce;Ce=null,this.setClear(Et)}be=Te},getReversed:function(){return be},setTest:function(Te){Te?D(n.DEPTH_TEST):N(n.DEPTH_TEST)},setMask:function(Te){ee!==Te&&!B&&(n.depthMask(Te),ee=Te)},setFunc:function(Te){if(be&&(Te=ag[Te]),le!==Te){switch(Te){case So:n.depthFunc(n.NEVER);break;case Eo:n.depthFunc(n.ALWAYS);break;case wo:n.depthFunc(n.LESS);break;case Cs:n.depthFunc(n.LEQUAL);break;case To:n.depthFunc(n.EQUAL);break;case Ao:n.depthFunc(n.GEQUAL);break;case Ro:n.depthFunc(n.GREATER);break;case Co:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=Te}},setLocked:function(Te){B=Te},setClear:function(Te){Ce!==Te&&(be&&(Te=1-Te),n.clearDepth(Te),Ce=Te)},reset:function(){B=!1,ee=null,le=null,Ce=null,be=!1}}}function s(){let B=!1,be=null,ee=null,le=null,Ce=null,Te=null,Je=null,Et=null,ct=null;return{setTest:function(ut){B||(ut?D(n.STENCIL_TEST):N(n.STENCIL_TEST))},setMask:function(ut){be!==ut&&!B&&(n.stencilMask(ut),be=ut)},setFunc:function(ut,Wt,mn){(ee!==ut||le!==Wt||Ce!==mn)&&(n.stencilFunc(ut,Wt,mn),ee=ut,le=Wt,Ce=mn)},setOp:function(ut,Wt,mn){(Te!==ut||Je!==Wt||Et!==mn)&&(n.stencilOp(ut,Wt,mn),Te=ut,Je=Wt,Et=mn)},setLocked:function(ut){B=ut},setClear:function(ut){ct!==ut&&(n.clearStencil(ut),ct=ut)},reset:function(){B=!1,be=null,ee=null,le=null,Ce=null,Te=null,Je=null,Et=null,ct=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,u=new WeakMap,c={},p={},m=new WeakMap,h=[],v=null,x=!1,f=null,d=null,g=null,y=null,_=null,w=null,M=null,E=new $e(0,0,0),R=0,b=!1,S=null,L=null,X=null,W=null,$=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,de=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(V)[1]),Z=de>=1):V.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Z=de>=2);let ue=null,te={},Re=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),it=new Dt().fromArray(Re),ne=new Dt().fromArray(Ee);function pe(B,be,ee,le){let Ce=new Uint8Array(4),Te=n.createTexture();n.bindTexture(B,Te),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<ee;Je++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(be+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return Te}let Pe={};Pe[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),D(n.DEPTH_TEST),a.setFunc(Cs),ae(!1),Ie(_c),D(n.CULL_FACE),I(Ai);function D(B){c[B]!==!0&&(n.enable(B),c[B]=!0)}function N(B){c[B]!==!1&&(n.disable(B),c[B]=!1)}function Q(B,be){return p[B]!==be?(n.bindFramebuffer(B,be),p[B]=be,B===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=be),B===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=be),!0):!1}function re(B,be){let ee=h,le=!1;if(B){ee=m.get(be),ee===void 0&&(ee=[],m.set(be,ee));let Ce=B.textures;if(ee.length!==Ce.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,Je=Ce.length;Te<Je;Te++)ee[Te]=n.COLOR_ATTACHMENT0+Te;ee.length=Ce.length,le=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,le=!0);le&&n.drawBuffers(ee)}function ie(B){return v!==B?(n.useProgram(B),v=B,!0):!1}let H={[Wi]:n.FUNC_ADD,[yu]:n.FUNC_SUBTRACT,[Mu]:n.FUNC_REVERSE_SUBTRACT};H[bu]=n.MIN,H[Su]=n.MAX;let j={[Eu]:n.ZERO,[wu]:n.ONE,[Tu]:n.SRC_COLOR,[Mo]:n.SRC_ALPHA,[Lu]:n.SRC_ALPHA_SATURATE,[Iu]:n.DST_COLOR,[Ru]:n.DST_ALPHA,[Au]:n.ONE_MINUS_SRC_COLOR,[bo]:n.ONE_MINUS_SRC_ALPHA,[Pu]:n.ONE_MINUS_DST_COLOR,[Cu]:n.ONE_MINUS_DST_ALPHA,[Du]:n.CONSTANT_COLOR,[Uu]:n.ONE_MINUS_CONSTANT_COLOR,[Nu]:n.CONSTANT_ALPHA,[Fu]:n.ONE_MINUS_CONSTANT_ALPHA};function I(B,be,ee,le,Ce,Te,Je,Et,ct,ut){if(B===Ai){x===!0&&(N(n.BLEND),x=!1);return}if(x===!1&&(D(n.BLEND),x=!0),B!==vu){if(B!==f||ut!==b){if((d!==Wi||_!==Wi)&&(n.blendEquation(n.FUNC_ADD),d=Wi,_=Wi),ut)switch(B){case ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xc:n.blendFunc(n.ONE,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}g=null,y=null,w=null,M=null,E.set(0,0,0),R=0,f=B,b=ut}return}Ce=Ce||be,Te=Te||ee,Je=Je||le,(be!==d||Ce!==_)&&(n.blendEquationSeparate(H[be],H[Ce]),d=be,_=Ce),(ee!==g||le!==y||Te!==w||Je!==M)&&(n.blendFuncSeparate(j[ee],j[le],j[Te],j[Je]),g=ee,y=le,w=Te,M=Je),(Et.equals(E)===!1||ct!==R)&&(n.blendColor(Et.r,Et.g,Et.b,ct),E.copy(Et),R=ct),f=B,b=!1}function he(B,be){B.side===Lt?N(n.CULL_FACE):D(n.CULL_FACE);let ee=B.side===un;be&&(ee=!ee),ae(ee),B.blending===ws&&B.transparent===!1?I(Ai):I(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let le=B.stencilWrite;o.setTest(le),le&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ze(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?D(n.SAMPLE_ALPHA_TO_COVERAGE):N(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(B){S!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),S=B)}function Ie(B){B!==_u?(D(n.CULL_FACE),B!==L&&(B===_c?n.cullFace(n.BACK):B===xu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):N(n.CULL_FACE),L=B}function ve(B){B!==X&&(Z&&n.lineWidth(B),X=B)}function ze(B,be,ee){B?(D(n.POLYGON_OFFSET_FILL),(W!==be||$!==ee)&&(n.polygonOffset(be,ee),W=be,$=ee)):N(n.POLYGON_OFFSET_FILL)}function Me(B){B?D(n.SCISSOR_TEST):N(n.SCISSOR_TEST)}function C(B){B===void 0&&(B=n.TEXTURE0+K-1),ue!==B&&(n.activeTexture(B),ue=B)}function T(B,be,ee){ee===void 0&&(ue===null?ee=n.TEXTURE0+K-1:ee=ue);let le=te[ee];le===void 0&&(le={type:void 0,texture:void 0},te[ee]=le),(le.type!==B||le.texture!==be)&&(ue!==ee&&(n.activeTexture(ee),ue=ee),n.bindTexture(B,be||Pe[B]),le.type=B,le.texture=be)}function q(){let B=te[ue];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function se(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function qe(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xe(B){it.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),it.copy(B))}function Ne(B){ne.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),ne.copy(B))}function et(B,be){let ee=u.get(be);ee===void 0&&(ee=new WeakMap,u.set(be,ee));let le=ee.get(B);le===void 0&&(le=n.getUniformBlockIndex(be,B.name),ee.set(B,le))}function Ye(B,be){let le=u.get(be).get(B);l.get(be)!==le&&(n.uniformBlockBinding(be,le,B.__bindingPointIndex),l.set(be,le))}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},ue=null,te={},p={},m=new WeakMap,h=[],v=null,x=!1,f=null,d=null,g=null,y=null,_=null,w=null,M=null,E=new $e(0,0,0),R=0,b=!1,S=null,L=null,X=null,W=null,$=null,it.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:D,disable:N,bindFramebuffer:Q,drawBuffers:re,useProgram:ie,setBlending:I,setMaterial:he,setFlipSided:ae,setCullFace:Ie,setLineWidth:ve,setPolygonOffset:ze,setScissorTest:Me,activeTexture:C,bindTexture:T,unbindTexture:q,compressedTexImage2D:se,compressedTexImage3D:ce,texImage2D:Ue,texImage3D:qe,updateUBOMapping:et,uniformBlockBinding:Ye,texStorage2D:at,texStorage3D:me,texSubImage2D:oe,texSubImage3D:Be,compressedTexSubImage2D:we,compressedTexSubImage3D:Le,scissor:Xe,viewport:Ne,reset:_t}}function _h(n,e,t,i){let s=lg(i);switch(t){case Ph:return n*e;case Dh:return n*e;case Uh:return n*e*2;case Zl:return n*e/s.components*s.byteLength;case $l:return n*e/s.components*s.byteLength;case Nh:return n*e*2/s.components*s.byteLength;case Jl:return n*e*2/s.components*s.byteLength;case Lh:return n*e*3/s.components*s.byteLength;case On:return n*e*4/s.components*s.byteLength;case Ql:return n*e*4/s.components*s.byteLength;case Yr:case Zr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $r:case Jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uo:case Fo:return Math.max(n,16)*Math.max(e,8)/4;case Do:case No:return Math.max(n,8)*Math.max(e,8)/2;case Oo:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case qo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qr:case el:case tl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fh:case nl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case il:case sl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lg(n){switch(n){case ui:case Rh:return{byteLength:1,components:1};case sr:case Ch:case dr:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case $i:case Xl:case Zn:return{byteLength:4,components:1};case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function cg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new _e,c=new WeakMap,p,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,T){return h?new OffscreenCanvas(C,T):ea("canvas")}function x(C,T,q){let se=1,ce=Me(C);if((ce.width>q||ce.height>q)&&(se=q/Math.max(ce.width,ce.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let oe=Math.floor(se*ce.width),Be=Math.floor(se*ce.height);p===void 0&&(p=v(oe,Be));let we=T?v(oe,Be):p;return we.width=oe,we.height=Be,we.getContext("2d").drawImage(C,0,0,oe,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+oe+"x"+Be+")."),we}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),C;return C}function f(C){return C.generateMipmaps}function d(C){n.generateMipmap(C)}function g(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,T,q,se,ce=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let oe=T;if(T===n.RED&&(q===n.FLOAT&&(oe=n.R32F),q===n.HALF_FLOAT&&(oe=n.R16F),q===n.UNSIGNED_BYTE&&(oe=n.R8)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(oe=n.R8UI),q===n.UNSIGNED_SHORT&&(oe=n.R16UI),q===n.UNSIGNED_INT&&(oe=n.R32UI),q===n.BYTE&&(oe=n.R8I),q===n.SHORT&&(oe=n.R16I),q===n.INT&&(oe=n.R32I)),T===n.RG&&(q===n.FLOAT&&(oe=n.RG32F),q===n.HALF_FLOAT&&(oe=n.RG16F),q===n.UNSIGNED_BYTE&&(oe=n.RG8)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(oe=n.RG8UI),q===n.UNSIGNED_SHORT&&(oe=n.RG16UI),q===n.UNSIGNED_INT&&(oe=n.RG32UI),q===n.BYTE&&(oe=n.RG8I),q===n.SHORT&&(oe=n.RG16I),q===n.INT&&(oe=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),q===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),q===n.UNSIGNED_INT&&(oe=n.RGB32UI),q===n.BYTE&&(oe=n.RGB8I),q===n.SHORT&&(oe=n.RGB16I),q===n.INT&&(oe=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),q===n.UNSIGNED_INT&&(oe=n.RGBA32UI),q===n.BYTE&&(oe=n.RGBA8I),q===n.SHORT&&(oe=n.RGBA16I),q===n.INT&&(oe=n.RGBA32I)),T===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),T===n.RGBA){let Be=ce?Ta:ft.getTransfer(se);q===n.FLOAT&&(oe=n.RGBA32F),q===n.HALF_FLOAT&&(oe=n.RGBA16F),q===n.UNSIGNED_BYTE&&(oe=Be===vt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function _(C,T){let q;return C?T===null||T===$i||T===Ls?q=n.DEPTH24_STENCIL8:T===Zn?q=n.DEPTH32F_STENCIL8:T===sr&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$i||T===Ls?q=n.DEPTH_COMPONENT24:T===Zn?q=n.DEPTH_COMPONENT32F:T===sr&&(q=n.DEPTH_COMPONENT16),q}function w(C,T){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==vn&&C.minFilter!==Yn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function M(C){let T=C.target;T.removeEventListener("dispose",M),R(T),T.isVideoTexture&&c.delete(T)}function E(C){let T=C.target;T.removeEventListener("dispose",E),S(T)}function R(C){let T=i.get(C);if(T.__webglInit===void 0)return;let q=C.source,se=m.get(q);if(se){let ce=se[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(C),Object.keys(se).length===0&&m.delete(q)}i.remove(C)}function b(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let q=C.source,se=m.get(q);delete se[T.__cacheKey],a.memory.textures--}function S(C){let T=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let ce=0;ce<T.__webglFramebuffer[se].length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[se][ce]);else n.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)n.deleteFramebuffer(T.__webglFramebuffer[se]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=C.textures;for(let se=0,ce=q.length;se<ce;se++){let oe=i.get(q[se]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),a.memory.textures--),i.remove(q[se])}i.remove(C)}let L=0;function X(){L=0}function W(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function $(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function K(C,T){let q=i.get(C);if(C.isVideoTexture&&ve(C),C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){let se=C.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(q,C,T);return}}t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function Z(C,T){let q=i.get(C);if(C.version>0&&q.__version!==C.version){ne(q,C,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function de(C,T){let q=i.get(C);if(C.version>0&&q.__version!==C.version){ne(q,C,T);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function V(C,T){let q=i.get(C);if(C.version>0&&q.__version!==C.version){pe(q,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}let ue={[hi]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[Lo]:n.MIRRORED_REPEAT},te={[vn]:n.NEAREST,[qu]:n.NEAREST_MIPMAP_NEAREST,[Mr]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[Va]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},Re={[Ju]:n.NEVER,[nf]:n.ALWAYS,[Qu]:n.LESS,[Oh]:n.LEQUAL,[ju]:n.EQUAL,[tf]:n.GEQUAL,[Ku]:n.GREATER,[ef]:n.NOTEQUAL};function Ee(C,T){if(T.type===Zn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Yn||T.magFilter===Va||T.magFilter===Mr||T.magFilter===Zi||T.minFilter===Yn||T.minFilter===Va||T.minFilter===Mr||T.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ue[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ue[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ue[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,te[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==Mr&&T.minFilter!==Zi||T.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function it(C,T){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",M));let se=T.source,ce=m.get(se);ce===void 0&&(ce={},m.set(se,ce));let oe=$(T);if(oe!==C.__cacheKey){ce[oe]===void 0&&(ce[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ce[oe].usedTimes++;let Be=ce[C.__cacheKey];Be!==void 0&&(ce[C.__cacheKey].usedTimes--,Be.usedTimes===0&&b(T)),C.__cacheKey=oe,C.__webglTexture=ce[oe].texture}return q}function ne(C,T,q){let se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=n.TEXTURE_3D);let ce=it(C,T),oe=T.source;t.bindTexture(se,C.__webglTexture,n.TEXTURE0+q);let Be=i.get(oe);if(oe.version!==Be.__version||ce===!0){t.activeTexture(n.TEXTURE0+q);let we=ft.getPrimaries(ft.workingColorSpace),Le=T.colorSpace===Ti?null:ft.getPrimaries(T.colorSpace),at=T.colorSpace===Ti||we===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let me=x(T.image,!1,s.maxTextureSize);me=ze(T,me);let Ue=r.convert(T.format,T.colorSpace),qe=r.convert(T.type),Xe=y(T.internalFormat,Ue,qe,T.colorSpace,T.isVideoTexture);Ee(se,T);let Ne,et=T.mipmaps,Ye=T.isVideoTexture!==!0,_t=Be.__version===void 0||ce===!0,B=oe.dataReady,be=w(T,me);if(T.isDepthTexture)Xe=_(T.format===Ds,T.type),_t&&(Ye?t.texStorage2D(n.TEXTURE_2D,1,Xe,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Xe,me.width,me.height,0,Ue,qe,null));else if(T.isDataTexture)if(et.length>0){Ye&&_t&&t.texStorage2D(n.TEXTURE_2D,be,Xe,et[0].width,et[0].height);for(let ee=0,le=et.length;ee<le;ee++)Ne=et[ee],Ye?B&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Ne.width,Ne.height,Ue,qe,Ne.data):t.texImage2D(n.TEXTURE_2D,ee,Xe,Ne.width,Ne.height,0,Ue,qe,Ne.data);T.generateMipmaps=!1}else Ye?(_t&&t.texStorage2D(n.TEXTURE_2D,be,Xe,me.width,me.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me.width,me.height,Ue,qe,me.data)):t.texImage2D(n.TEXTURE_2D,0,Xe,me.width,me.height,0,Ue,qe,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ye&&_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Xe,et[0].width,et[0].height,me.depth);for(let ee=0,le=et.length;ee<le;ee++)if(Ne=et[ee],T.format!==On)if(Ue!==null)if(Ye){if(B)if(T.layerUpdates.size>0){let Ce=_h(Ne.width,Ne.height,T.format,T.type);for(let Te of T.layerUpdates){let Je=Ne.data.subarray(Te*Ce/Ne.data.BYTES_PER_ELEMENT,(Te+1)*Ce/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Te,Ne.width,Ne.height,1,Ue,Je)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,Ne.width,Ne.height,me.depth,Ue,Ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Xe,Ne.width,Ne.height,me.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,Ne.width,Ne.height,me.depth,Ue,qe,Ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Xe,Ne.width,Ne.height,me.depth,0,Ue,qe,Ne.data)}else{Ye&&_t&&t.texStorage2D(n.TEXTURE_2D,be,Xe,et[0].width,et[0].height);for(let ee=0,le=et.length;ee<le;ee++)Ne=et[ee],T.format!==On?Ue!==null?Ye?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,Ne.width,Ne.height,Ue,Ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Xe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?B&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Ne.width,Ne.height,Ue,qe,Ne.data):t.texImage2D(n.TEXTURE_2D,ee,Xe,Ne.width,Ne.height,0,Ue,qe,Ne.data)}else if(T.isDataArrayTexture)if(Ye){if(_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Xe,me.width,me.height,me.depth),B)if(T.layerUpdates.size>0){let ee=_h(me.width,me.height,T.format,T.type);for(let le of T.layerUpdates){let Ce=me.data.subarray(le*ee/me.data.BYTES_PER_ELEMENT,(le+1)*ee/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,me.width,me.height,1,Ue,qe,Ce)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ue,qe,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Xe,me.width,me.height,me.depth,0,Ue,qe,me.data);else if(T.isData3DTexture)Ye?(_t&&t.texStorage3D(n.TEXTURE_3D,be,Xe,me.width,me.height,me.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ue,qe,me.data)):t.texImage3D(n.TEXTURE_3D,0,Xe,me.width,me.height,me.depth,0,Ue,qe,me.data);else if(T.isFramebufferTexture){if(_t)if(Ye)t.texStorage2D(n.TEXTURE_2D,be,Xe,me.width,me.height);else{let ee=me.width,le=me.height;for(let Ce=0;Ce<be;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,Xe,ee,le,0,Ue,qe,null),ee>>=1,le>>=1}}else if(et.length>0){if(Ye&&_t){let ee=Me(et[0]);t.texStorage2D(n.TEXTURE_2D,be,Xe,ee.width,ee.height)}for(let ee=0,le=et.length;ee<le;ee++)Ne=et[ee],Ye?B&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Ue,qe,Ne):t.texImage2D(n.TEXTURE_2D,ee,Xe,Ue,qe,Ne);T.generateMipmaps=!1}else if(Ye){if(_t){let ee=Me(me);t.texStorage2D(n.TEXTURE_2D,be,Xe,ee.width,ee.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ue,qe,me)}else t.texImage2D(n.TEXTURE_2D,0,Xe,Ue,qe,me);f(T)&&d(se),Be.__version=oe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function pe(C,T,q){if(T.image.length!==6)return;let se=it(C,T),ce=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+q);let oe=i.get(ce);if(ce.version!==oe.__version||se===!0){t.activeTexture(n.TEXTURE0+q);let Be=ft.getPrimaries(ft.workingColorSpace),we=T.colorSpace===Ti?null:ft.getPrimaries(T.colorSpace),Le=T.colorSpace===Ti||Be===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let at=T.isCompressedTexture||T.image[0].isCompressedTexture,me=T.image[0]&&T.image[0].isDataTexture,Ue=[];for(let le=0;le<6;le++)!at&&!me?Ue[le]=x(T.image[le],!0,s.maxCubemapSize):Ue[le]=me?T.image[le].image:T.image[le],Ue[le]=ze(T,Ue[le]);let qe=Ue[0],Xe=r.convert(T.format,T.colorSpace),Ne=r.convert(T.type),et=y(T.internalFormat,Xe,Ne,T.colorSpace),Ye=T.isVideoTexture!==!0,_t=oe.__version===void 0||se===!0,B=ce.dataReady,be=w(T,qe);Ee(n.TEXTURE_CUBE_MAP,T);let ee;if(at){Ye&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,et,qe.width,qe.height);for(let le=0;le<6;le++){ee=Ue[le].mipmaps;for(let Ce=0;Ce<ee.length;Ce++){let Te=ee[Ce];T.format!==On?Xe!==null?Ye?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce,0,0,Te.width,Te.height,Xe,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce,et,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce,0,0,Te.width,Te.height,Xe,Ne,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce,et,Te.width,Te.height,0,Xe,Ne,Te.data)}}}else{if(ee=T.mipmaps,Ye&&_t){ee.length>0&&be++;let le=Me(Ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,et,le.width,le.height)}for(let le=0;le<6;le++)if(me){Ye?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ue[le].width,Ue[le].height,Xe,Ne,Ue[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,et,Ue[le].width,Ue[le].height,0,Xe,Ne,Ue[le].data);for(let Ce=0;Ce<ee.length;Ce++){let Je=ee[Ce].image[le].image;Ye?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce+1,0,0,Je.width,Je.height,Xe,Ne,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce+1,et,Je.width,Je.height,0,Xe,Ne,Je.data)}}else{Ye?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Xe,Ne,Ue[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,et,Xe,Ne,Ue[le]);for(let Ce=0;Ce<ee.length;Ce++){let Te=ee[Ce];Ye?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce+1,0,0,Xe,Ne,Te.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce+1,et,Xe,Ne,Te.image[le])}}}f(T)&&d(n.TEXTURE_CUBE_MAP),oe.__version=ce.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Pe(C,T,q,se,ce,oe){let Be=r.convert(q.format,q.colorSpace),we=r.convert(q.type),Le=y(q.internalFormat,Be,we,q.colorSpace),at=i.get(T),me=i.get(q);if(me.__renderTarget=T,!at.__hasExternalTextures){let Ue=Math.max(1,T.width>>oe),qe=Math.max(1,T.height>>oe);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,oe,Le,Ue,qe,T.depth,0,Be,we,null):t.texImage2D(ce,oe,Le,Ue,qe,0,Be,we,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Ie(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ce,me.__webglTexture,0,ae(T)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ce,me.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function D(C,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let se=T.depthTexture,ce=se&&se.isDepthTexture?se.type:null,oe=_(T.stencilBuffer,ce),Be=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=ae(T);Ie(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,oe,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,oe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,oe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,C)}else{let se=T.textures;for(let ce=0;ce<se.length;ce++){let oe=se[ce],Be=r.convert(oe.format,oe.colorSpace),we=r.convert(oe.type),Le=y(oe.internalFormat,Be,we,oe.colorSpace),at=ae(T);q&&Ie(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,Le,T.width,T.height):Ie(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,Le,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Le,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function N(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=i.get(T.depthTexture);se.__renderTarget=T,(!se.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),K(T.depthTexture,0);let ce=se.__webglTexture,oe=ae(T);if(T.depthTexture.format===Ts)Ie(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(T.depthTexture.format===Ds)Ie(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Q(C){let T=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let ce=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",ce)};se.addEventListener("dispose",ce),T.__depthDisposeCallback=ce}T.__boundDepthTexture=se}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");N(T.__webglFramebuffer,C)}else if(q){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=n.createRenderbuffer(),D(T.__webglDepthbuffer[se],C,!1);else{let ce=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),D(T.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(C,T,q){let se=i.get(C);T!==void 0&&Pe(se.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Q(C)}function ie(C){let T=C.texture,q=i.get(C),se=i.get(T);C.addEventListener("dispose",E);let ce=C.textures,oe=C.isWebGLCubeRenderTarget===!0,Be=ce.length>1;if(Be||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=T.version,a.memory.textures++),oe){q.__webglFramebuffer=[];for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[we]=[];for(let Le=0;Le<T.mipmaps.length;Le++)q.__webglFramebuffer[we][Le]=n.createFramebuffer()}else q.__webglFramebuffer[we]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let we=0;we<T.mipmaps.length;we++)q.__webglFramebuffer[we]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Be)for(let we=0,Le=ce.length;we<Le;we++){let at=i.get(ce[we]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Ie(C)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let we=0;we<ce.length;we++){let Le=ce[we];q.__webglColorRenderbuffer[we]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[we]);let at=r.convert(Le.format,Le.colorSpace),me=r.convert(Le.type),Ue=y(Le.internalFormat,at,me,Le.colorSpace,C.isXRRenderTarget===!0),qe=ae(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,Ue,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,q.__webglColorRenderbuffer[we])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),D(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,T);for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)Pe(q.__webglFramebuffer[we][Le],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le);else Pe(q.__webglFramebuffer[we],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);f(T)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let we=0,Le=ce.length;we<Le;we++){let at=ce[we],me=i.get(at);t.bindTexture(n.TEXTURE_2D,me.__webglTexture),Ee(n.TEXTURE_2D,at),Pe(q.__webglFramebuffer,C,at,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,0),f(at)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let we=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(we=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,se.__webglTexture),Ee(we,T),T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)Pe(q.__webglFramebuffer[Le],C,T,n.COLOR_ATTACHMENT0,we,Le);else Pe(q.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,we,0);f(T)&&d(we),t.unbindTexture()}C.depthBuffer&&Q(C)}function H(C){let T=C.textures;for(let q=0,se=T.length;q<se;q++){let ce=T[q];if(f(ce)){let oe=g(C),Be=i.get(ce).__webglTexture;t.bindTexture(oe,Be),d(oe),t.unbindTexture()}}}let j=[],I=[];function he(C){if(C.samples>0){if(Ie(C)===!1){let T=C.textures,q=C.width,se=C.height,ce=n.COLOR_BUFFER_BIT,oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=i.get(C),we=T.length>1;if(we)for(let Le=0;Le<T.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Le=0;Le<T.length;Le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),we){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Le]);let at=i.get(T[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,q,se,0,0,q,se,ce,n.NEAREST),l===!0&&(j.length=0,I.length=0,j.push(n.COLOR_ATTACHMENT0+Le),C.depthBuffer&&C.resolveDepthBuffer===!1&&(j.push(oe),I.push(oe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),we)for(let Le=0;Le<T.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Le]);let at=i.get(T[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,at,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ae(C){return Math.min(s.maxSamples,C.samples)}function Ie(C){let T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ve(C){let T=a.render.frame;c.get(C)!==T&&(c.set(C,T),C.update())}function ze(C,T){let q=C.colorSpace,se=C.format,ce=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Fs&&q!==Ti&&(ft.getTransfer(q)===vt?(se!==On||ce!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function Me(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=W,this.resetTextureUnits=X,this.setTexture2D=K,this.setTexture2DArray=Z,this.setTexture3D=de,this.setTextureCube=V,this.rebindTextures=re,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ie}function hg(n,e){function t(i,s=Ti){let r,a=ft.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rh)return n.BYTE;if(i===Ch)return n.SHORT;if(i===sr)return n.UNSIGNED_SHORT;if(i===Xl)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===dr)return n.HALF_FLOAT;if(i===Ph)return n.ALPHA;if(i===Lh)return n.RGB;if(i===On)return n.RGBA;if(i===Dh)return n.LUMINANCE;if(i===Uh)return n.LUMINANCE_ALPHA;if(i===Ts)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===$l)return n.RED_INTEGER;if(i===Nh)return n.RG;if(i===Jl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===Yr||i===Zr||i===$r||i===Jr)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Do||i===Uo||i===No||i===Fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oo||i===Bo||i===zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oo||i===Bo)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ko||i===Ho||i===Vo||i===Go||i===Wo||i===Xo||i===qo||i===Yo||i===Zo||i===$o||i===Jo||i===Qo||i===jo||i===Ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ko)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ho)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Go)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$o)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ko)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qr||i===el||i===tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Qr)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fh||i===nl||i===il||i===sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var yl=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ft=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,i),d=this._getHandJoint(u,x);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let c=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=c.position.distanceTo(p.position),h=.02,v=.005;u.inputState.pinching&&m>h+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&m<=h-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dg=`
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

}`,Ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new fn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qn({vertexShader:fg,fragmentShader:dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bl=class extends Ci{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,c=null,p=null,m=null,h=null,v=null,x=new Ml,f=t.getContextAttributes(),d=null,g=null,y=[],_=[],w=new _e,M=null,E=new an;E.viewport=new Dt;let R=new an;R.viewport=new Dt;let b=[E,R],S=new yl,L=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let pe=y[ne];return pe===void 0&&(pe=new tr,y[ne]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ne){let pe=y[ne];return pe===void 0&&(pe=new tr,y[ne]=pe),pe.getGripSpace()},this.getHand=function(ne){let pe=y[ne];return pe===void 0&&(pe=new tr,y[ne]=pe),pe.getHandSpace()};function W(ne){let pe=_.indexOf(ne.inputSource);if(pe===-1)return;let Pe=y[pe];Pe!==void 0&&(Pe.update(ne.inputSource,ne.frame,u||a),Pe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function $(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",K);for(let ne=0;ne<y.length;ne++){let pe=_[ne];pe!==null&&(_[ne]=null,y[ne].disconnect(pe))}L=null,X=null,x.reset(),e.setRenderTarget(d),h=null,m=null,p=null,s=null,g=null,it.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ne){u=ne},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",$),s.addEventListener("inputsourceschange",K),f.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0){let pe={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),g=new fi(h.framebufferWidth,h.framebufferHeight,{format:On,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let pe=null,Pe=null,D=null;f.depth&&(D=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=f.stencil?Ds:Ts,Pe=f.stencil?Ls:$i);let N={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:r};p=new XRWebGLBinding(s,t),m=p.createProjectionLayer(N),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),g=new fi(m.textureWidth,m.textureHeight,{format:On,type:ui,depthTexture:new ha(m.textureWidth,m.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(ne){for(let pe=0;pe<ne.removed.length;pe++){let Pe=ne.removed[pe],D=_.indexOf(Pe);D>=0&&(_[D]=null,y[D].disconnect(Pe))}for(let pe=0;pe<ne.added.length;pe++){let Pe=ne.added[pe],D=_.indexOf(Pe);if(D===-1){for(let Q=0;Q<y.length;Q++)if(Q>=_.length){_.push(Pe),D=Q;break}else if(_[Q]===null){_[Q]=Pe,D=Q;break}if(D===-1)break}let N=y[D];N&&N.connect(Pe)}}let Z=new O,de=new O;function V(ne,pe,Pe){Z.setFromMatrixPosition(pe.matrixWorld),de.setFromMatrixPosition(Pe.matrixWorld);let D=Z.distanceTo(de),N=pe.projectionMatrix.elements,Q=Pe.projectionMatrix.elements,re=N[14]/(N[10]-1),ie=N[14]/(N[10]+1),H=(N[9]+1)/N[5],j=(N[9]-1)/N[5],I=(N[8]-1)/N[0],he=(Q[8]+1)/Q[0],ae=re*I,Ie=re*he,ve=D/(-I+he),ze=ve*-I;if(pe.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(ze),ne.translateZ(ve),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),N[10]===-1)ne.projectionMatrix.copy(pe.projectionMatrix),ne.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let Me=re+ve,C=ie+ve,T=ae-ze,q=Ie+(D-ze),se=H*ie/C*Me,ce=j*ie/C*Me;ne.projectionMatrix.makePerspective(T,q,se,ce,Me,C),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function ue(ne,pe){pe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(pe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let pe=ne.near,Pe=ne.far;x.texture!==null&&(x.depthNear>0&&(pe=x.depthNear),x.depthFar>0&&(Pe=x.depthFar)),S.near=R.near=E.near=pe,S.far=R.far=E.far=Pe,(L!==S.near||X!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,X=S.far),E.layers.mask=ne.layers.mask|2,R.layers.mask=ne.layers.mask|4,S.layers.mask=E.layers.mask|R.layers.mask;let D=ne.parent,N=S.cameras;ue(S,D);for(let Q=0;Q<N.length;Q++)ue(N[Q],D);N.length===2?V(S,E,R):S.projectionMatrix.copy(E.projectionMatrix),te(ne,S,D)};function te(ne,pe,Pe){Pe===null?ne.matrix.copy(pe.matrixWorld):(ne.matrix.copy(Pe.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(pe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(pe.projectionMatrix),ne.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=rr*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(m===null&&h===null))return l},this.setFoveation=function(ne){l=ne,m!==null&&(m.fixedFoveation=ne),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ne)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let Re=null;function Ee(ne,pe){if(c=pe.getViewerPose(u||a),v=pe,c!==null){let Pe=c.views;h!==null&&(e.setRenderTargetFramebuffer(g,h.framebuffer),e.setRenderTarget(g));let D=!1;Pe.length!==S.cameras.length&&(S.cameras.length=0,D=!0);for(let Q=0;Q<Pe.length;Q++){let re=Pe[Q],ie=null;if(h!==null)ie=h.getViewport(re);else{let j=p.getViewSubImage(m,re);ie=j.viewport,Q===0&&(e.setRenderTargetTextures(g,j.colorTexture,m.ignoreDepthValues?void 0:j.depthStencilTexture),e.setRenderTarget(g))}let H=b[Q];H===void 0&&(H=new an,H.layers.enable(Q),H.viewport=new Dt,b[Q]=H),H.matrix.fromArray(re.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(re.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(ie.x,ie.y,ie.width,ie.height),Q===0&&(S.matrix.copy(H.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),D===!0&&S.cameras.push(H)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")){let Q=p.getDepthInformation(Pe[0]);Q&&Q.isValid&&Q.texture&&x.init(e,Q,s.renderState)}}for(let Pe=0;Pe<y.length;Pe++){let D=_[Pe],N=y[Pe];D!==null&&N!==void 0&&N.update(D,pe,u||a)}Re&&Re(ne,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),v=null}let it=new Hh;it.setAnimationLoop(Ee),this.setAnimationLoop=function(ne){Re=ne},this.dispose=function(){}}},Vi=new on,pg=new gt;function mg(n,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function i(f,d){d.color.getRGB(f.fogColor.value,kh(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,g,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),p(f,d)):d.isMeshPhongMaterial?(r(f,d),c(f,d)):d.isMeshStandardMaterial?(r(f,d),m(f,d),d.isMeshPhysicalMaterial&&h(f,d,_)):d.isMeshMatcapMaterial?(r(f,d),v(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),x(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,g,y):d.isSpriteMaterial?u(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===un&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===un&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let g=e.get(d),y=g.envMap,_=g.envMapRotation;y&&(f.envMap.value=y,Vi.copy(_),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),f.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(Vi)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,g,y){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*g,f.scale.value=y*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function u(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function p(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function m(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function h(f,d,g){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=g.texture,f.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,d){d.matcap&&(f.matcap.value=d.matcap)}function x(f,d){let g=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(g.matrixWorld),f.nearDistance.value=g.shadow.camera.near,f.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gg(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,y){let _=y.program;i.uniformBlockBinding(g,_)}function u(g,y){let _=s[g.id];_===void 0&&(v(g),_=c(g),s[g.id]=_,g.addEventListener("dispose",f));let w=y.program;i.updateUBOMapping(g,w);let M=e.render.frame;r[g.id]!==M&&(m(g),r[g.id]=M)}function c(g){let y=p();g.__bindingPointIndex=y;let _=n.createBuffer(),w=g.__size,M=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function p(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(g){let y=s[g.id],_=g.uniforms,w=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,E=_.length;M<E;M++){let R=Array.isArray(_[M])?_[M]:[_[M]];for(let b=0,S=R.length;b<S;b++){let L=R[b];if(h(L,M,b,w)===!0){let X=L.__offset,W=Array.isArray(L.value)?L.value:[L.value],$=0;for(let K=0;K<W.length;K++){let Z=W[K],de=x(Z);typeof Z=="number"||typeof Z=="boolean"?(L.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,X+$,L.__data)):Z.isMatrix3?(L.__data[0]=Z.elements[0],L.__data[1]=Z.elements[1],L.__data[2]=Z.elements[2],L.__data[3]=0,L.__data[4]=Z.elements[3],L.__data[5]=Z.elements[4],L.__data[6]=Z.elements[5],L.__data[7]=0,L.__data[8]=Z.elements[6],L.__data[9]=Z.elements[7],L.__data[10]=Z.elements[8],L.__data[11]=0):(Z.toArray(L.__data,$),$+=de.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(g,y,_,w){let M=g.value,E=y+"_"+_;if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:w[E]=M.clone(),!0;{let R=w[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return w[E]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function v(g){let y=g.uniforms,_=0,w=16;for(let E=0,R=y.length;E<R;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,L=b.length;S<L;S++){let X=b[S],W=Array.isArray(X.value)?X.value:[X.value];for(let $=0,K=W.length;$<K;$++){let Z=W[$],de=x(Z),V=_%w,ue=V%de.boundary,te=V+ue;_+=ue,te!==0&&w-te<de.storage&&(_+=w-te),X.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=_,_+=de.storage}}}let M=_%w;return M>0&&(_+=w-M),g.__size=_,g.__cache={},this}function x(g){let y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=48,y.storage=48):g.isMatrix4?(y.boundary=64,y.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),y}function f(g){let y=g.target;y.removeEventListener("dispose",f);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let g in s)n.deleteBuffer(s[g]);a=[],s={},r={}}return{bind:l,update:u,dispose:d}}var ua=class{constructor(e={}){let{canvas:t=yf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let v=new Uint32Array(4),x=new Int32Array(4),f=null,d=null,g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=$n,this.toneMappingExposure=1;let _=this,w=!1,M=0,E=0,R=null,b=-1,S=null,L=new Dt,X=new Dt,W=null,$=new $e(0),K=0,Z=t.width,de=t.height,V=1,ue=null,te=null,Re=new Dt(0,0,Z,de),Ee=new Dt(0,0,Z,de),it=!1,ne=new ar,pe=!1,Pe=!1,D=new gt,N=new gt,Q=new O,re=new Dt,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function j(){return R===null?V:1}let I=i;function he(A,F){return t.getContext(A,F)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Te,!1),I===null){let F="webgl2";if(I=he(F,A),I===null)throw he(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ae,Ie,ve,ze,Me,C,T,q,se,ce,oe,Be,we,Le,at,me,Ue,qe,Xe,Ne,et,Ye,_t,B;function be(){ae=new Lm(I),ae.init(),Ye=new hg(I,ae),Ie=new Tm(I,ae,e,Ye),ve=new og(I,ae),Ie.reverseDepthBuffer&&m&&ve.buffers.depth.setReversed(!0),ze=new Nm(I),Me=new Z0,C=new cg(I,ae,ve,Me,Ie,Ye,ze),T=new Rm(_),q=new Pm(_),se=new Vf(I),_t=new Em(I,se),ce=new Dm(I,se,ze,_t),oe=new Om(I,ce,se,ze),Xe=new Fm(I,Ie,C),me=new Am(Me),Be=new Y0(_,T,q,ae,Ie,_t,me),we=new mg(_,Me),Le=new J0,at=new ng(ae),qe=new Sm(_,T,q,ve,oe,h,l),Ue=new rg(_,oe,Ie),B=new gg(I,ze,Ie,ve),Ne=new wm(I,ae,ze),et=new Um(I,ae,ze),ze.programs=Be.programs,_.capabilities=Ie,_.extensions=ae,_.properties=Me,_.renderLists=Le,_.shadowMap=Ue,_.state=ve,_.info=ze}be();let ee=new bl(_,I);this.xr=ee,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(Z,de,!1))},this.getSize=function(A){return A.set(Z,de)},this.setSize=function(A,F,G=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=A,de=F,t.width=Math.floor(A*V),t.height=Math.floor(F*V),G===!0&&(t.style.width=A+"px",t.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Z*V,de*V).floor()},this.setDrawingBufferSize=function(A,F,G){Z=A,de=F,V=G,t.width=Math.floor(A*G),t.height=Math.floor(F*G),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(Re)},this.setViewport=function(A,F,G,J){A.isVector4?Re.set(A.x,A.y,A.z,A.w):Re.set(A,F,G,J),ve.viewport(L.copy(Re).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(Ee)},this.setScissor=function(A,F,G,J){A.isVector4?Ee.set(A.x,A.y,A.z,A.w):Ee.set(A,F,G,J),ve.scissor(X.copy(Ee).multiplyScalar(V).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(A){ve.setScissorTest(it=A)},this.setOpaqueSort=function(A){ue=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(A=!0,F=!0,G=!0){let J=0;if(A){let k=!1;if(R!==null){let ge=R.texture.format;k=ge===Ql||ge===Jl||ge===$l}if(k){let ge=R.texture.type,xe=ge===ui||ge===$i||ge===sr||ge===Ls||ge===ql||ge===Yl,ke=qe.getClearColor(),He=qe.getClearAlpha(),Qe=ke.r,tt=ke.g,Ve=ke.b;xe?(v[0]=Qe,v[1]=tt,v[2]=Ve,v[3]=He,I.clearBufferuiv(I.COLOR,0,v)):(x[0]=Qe,x[1]=tt,x[2]=Ve,x[3]=He,I.clearBufferiv(I.COLOR,0,x))}else J|=I.COLOR_BUFFER_BIT}F&&(J|=I.DEPTH_BUFFER_BIT),G&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Le.dispose(),at.dispose(),Me.dispose(),T.dispose(),q.dispose(),oe.dispose(),_t.dispose(),B.dispose(),Be.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Vs),ee.removeEventListener("sessionend",U),P.stop()};function le(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=ze.autoReset,F=Ue.enabled,G=Ue.autoUpdate,J=Ue.needsUpdate,k=Ue.type;be(),ze.autoReset=A,Ue.enabled=F,Ue.autoUpdate=G,Ue.needsUpdate=J,Ue.type=k}function Te(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Je(A){let F=A.target;F.removeEventListener("dispose",Je),Et(F)}function Et(A){ct(A),Me.remove(A)}function ct(A){let F=Me.get(A).programs;F!==void 0&&(F.forEach(function(G){Be.releaseProgram(G)}),A.isShaderMaterial&&Be.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,G,J,k,ge){F===null&&(F=ie);let xe=k.isMesh&&k.matrixWorld.determinant()<0,ke=At(A,F,G,J,k);ve.setMaterial(J,xe);let He=G.index,Qe=1;if(J.wireframe===!0){if(He=ce.getWireframeAttribute(G),He===void 0)return;Qe=2}let tt=G.drawRange,Ve=G.attributes.position,dt=tt.start*Qe,bt=(tt.start+tt.count)*Qe;ge!==null&&(dt=Math.max(dt,ge.start*Qe),bt=Math.min(bt,(ge.start+ge.count)*Qe)),He!==null?(dt=Math.max(dt,0),bt=Math.min(bt,He.count)):Ve!=null&&(dt=Math.max(dt,0),bt=Math.min(bt,Ve.count));let Rt=bt-dt;if(Rt<0||Rt===1/0)return;_t.setup(k,J,ke,G,He);let hn,pt=Ne;if(He!==null&&(hn=se.get(He),pt=et,pt.setIndex(hn)),k.isMesh)J.wireframe===!0?(ve.setLineWidth(J.wireframeLinewidth*j()),pt.setMode(I.LINES)):pt.setMode(I.TRIANGLES);else if(k.isLine){let Ge=J.linewidth;Ge===void 0&&(Ge=1),ve.setLineWidth(Ge*j()),k.isLineSegments?pt.setMode(I.LINES):k.isLineLoop?pt.setMode(I.LINE_LOOP):pt.setMode(I.LINE_STRIP)}else k.isPoints?pt.setMode(I.POINTS):k.isSprite&&pt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)pt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))pt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ge=k._multiDrawStarts,ei=k._multiDrawCounts,mt=k._multiDrawCount,Dn=He?se.get(He).bytesPerElement:1,as=Me.get(J).currentProgram.getUniforms();for(let gn=0;gn<mt;gn++)as.setValue(I,"_gl_DrawID",gn),pt.render(Ge[gn]/Dn,ei[gn])}else if(k.isInstancedMesh)pt.renderInstances(dt,Rt,k.count);else if(G.isInstancedBufferGeometry){let Ge=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ei=Math.min(G.instanceCount,Ge);pt.renderInstances(dt,Rt,ei)}else pt.render(dt,Rt)};function ut(A,F,G){A.transparent===!0&&A.side===Lt&&A.forceSinglePass===!1?(A.side=un,A.needsUpdate=!0,Tt(A,F,G),A.side=Jn,A.needsUpdate=!0,Tt(A,F,G),A.side=Lt):Tt(A,F,G)}this.compile=function(A,F,G=null){G===null&&(G=A),d=at.get(G),d.init(F),y.push(d),G.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),A!==G&&A.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();let J=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ge=k.material;if(ge)if(Array.isArray(ge))for(let xe=0;xe<ge.length;xe++){let ke=ge[xe];ut(ke,G,k),J.add(ke)}else ut(ge,G,k),J.add(ge)}),y.pop(),d=null,J},this.compileAsync=function(A,F,G=null){let J=this.compile(A,F,G);return new Promise(k=>{function ge(){if(J.forEach(function(xe){Me.get(xe).currentProgram.isReady()&&J.delete(xe)}),J.size===0){k(A);return}setTimeout(ge,10)}ae.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Wt=null;function mn(A){Wt&&Wt(A)}function Vs(){P.stop()}function U(){P.start()}let P=new Hh;P.setAnimationLoop(mn),typeof self<"u"&&P.setContext(self),this.setAnimationLoop=function(A){Wt=A,ee.setAnimationLoop(A),A===null?P.stop():P.start()},ee.addEventListener("sessionstart",Vs),ee.addEventListener("sessionend",U),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(F),F=ee.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,F,R),d=at.get(A,y.length),d.init(F),y.push(d),N.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ne.setFromProjectionMatrix(N),Pe=this.localClippingEnabled,pe=me.init(this.clippingPlanes,Pe),f=Le.get(A,g.length),f.init(),g.push(f),ee.enabled===!0&&ee.isPresenting===!0){let ge=_.xr.getDepthSensingMesh();ge!==null&&De(ge,F,-1/0,_.sortObjects)}De(A,F,0,_.sortObjects),f.finish(),_.sortObjects===!0&&f.sort(ue,te),H=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,H&&qe.addToRenderList(f,A),this.info.render.frame++,pe===!0&&me.beginShadows();let G=d.state.shadowsArray;Ue.render(G,A,F),pe===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=f.opaque,k=f.transmissive;if(d.setupLights(),F.isArrayCamera){let ge=F.cameras;if(k.length>0)for(let xe=0,ke=ge.length;xe<ke;xe++){let He=ge[xe];Oe(J,k,A,He)}H&&qe.render(A);for(let xe=0,ke=ge.length;xe<ke;xe++){let He=ge[xe];Se(f,A,He,He.viewport)}}else k.length>0&&Oe(J,k,A,F),H&&qe.render(A),Se(f,A,F);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,F),_t.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(d=y[y.length-1],pe===!0&&me.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,g.pop(),g.length>0?f=g[g.length-1]:f=null};function De(A,F,G,J){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ne.intersectsSprite(A)){J&&re.setFromMatrixPosition(A.matrixWorld).applyMatrix4(N);let xe=oe.update(A),ke=A.material;ke.visible&&f.push(A,xe,ke,G,re.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ne.intersectsObject(A))){let xe=oe.update(A),ke=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),re.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),re.copy(xe.boundingSphere.center)),re.applyMatrix4(A.matrixWorld).applyMatrix4(N)),Array.isArray(ke)){let He=xe.groups;for(let Qe=0,tt=He.length;Qe<tt;Qe++){let Ve=He[Qe],dt=ke[Ve.materialIndex];dt&&dt.visible&&f.push(A,xe,dt,G,re.z,Ve)}}else ke.visible&&f.push(A,xe,ke,G,re.z,null)}}let ge=A.children;for(let xe=0,ke=ge.length;xe<ke;xe++)De(ge[xe],F,G,J)}function Se(A,F,G,J){let k=A.opaque,ge=A.transmissive,xe=A.transparent;d.setupLightsView(G),pe===!0&&me.setGlobalState(_.clippingPlanes,G),J&&ve.viewport(L.copy(J)),k.length>0&&Ze(k,F,G),ge.length>0&&Ze(ge,F,G),xe.length>0&&Ze(xe,F,G),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Oe(A,F,G,J){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[J.id]===void 0&&(d.state.transmissionRenderTarget[J.id]=new fi(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?dr:ui,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let ge=d.state.transmissionRenderTarget[J.id],xe=J.viewport||L;ge.setSize(xe.z,xe.w);let ke=_.getRenderTarget();_.setRenderTarget(ge),_.getClearColor($),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),H&&qe.render(G);let He=_.toneMapping;_.toneMapping=$n;let Qe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),d.setupLightsView(J),pe===!0&&me.setGlobalState(_.clippingPlanes,J),Ze(A,G,J),C.updateMultisampleRenderTarget(ge),C.updateRenderTargetMipmap(ge),ae.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ve=0,dt=F.length;Ve<dt;Ve++){let bt=F[Ve],Rt=bt.object,hn=bt.geometry,pt=bt.material,Ge=bt.group;if(pt.side===Lt&&Rt.layers.test(J.layers)){let ei=pt.side;pt.side=un,pt.needsUpdate=!0,wt(Rt,G,J,hn,pt,Ge),pt.side=ei,pt.needsUpdate=!0,tt=!0}}tt===!0&&(C.updateMultisampleRenderTarget(ge),C.updateRenderTargetMipmap(ge))}_.setRenderTarget(ke),_.setClearColor($,K),Qe!==void 0&&(J.viewport=Qe),_.toneMapping=He}function Ze(A,F,G){let J=F.isScene===!0?F.overrideMaterial:null;for(let k=0,ge=A.length;k<ge;k++){let xe=A[k],ke=xe.object,He=xe.geometry,Qe=J===null?xe.material:J,tt=xe.group;ke.layers.test(G.layers)&&wt(ke,F,G,He,Qe,tt)}}function wt(A,F,G,J,k,ge){A.onBeforeRender(_,F,G,J,k,ge),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(_,F,G,J,A,ge),k.transparent===!0&&k.side===Lt&&k.forceSinglePass===!1?(k.side=un,k.needsUpdate=!0,_.renderBufferDirect(G,F,J,k,A,ge),k.side=Jn,k.needsUpdate=!0,_.renderBufferDirect(G,F,J,k,A,ge),k.side=Lt):_.renderBufferDirect(G,F,J,k,A,ge),A.onAfterRender(_,F,G,J,k,ge)}function Tt(A,F,G){F.isScene!==!0&&(F=ie);let J=Me.get(A),k=d.state.lights,ge=d.state.shadowsArray,xe=k.state.version,ke=Be.getParameters(A,k.state,ge,F,G),He=Be.getProgramCacheKey(ke),Qe=J.programs;J.environment=A.isMeshStandardMaterial?F.environment:null,J.fog=F.fog,J.envMap=(A.isMeshStandardMaterial?q:T).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Qe===void 0&&(A.addEventListener("dispose",Je),Qe=new Map,J.programs=Qe);let tt=Qe.get(He);if(tt!==void 0){if(J.currentProgram===tt&&J.lightsStateVersion===xe)return Ke(A,ke),tt}else ke.uniforms=Be.getUniforms(A),A.onBeforeCompile(ke,_),tt=Be.acquireProgram(ke,He),Qe.set(He,tt),J.uniforms=ke.uniforms;let Ve=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ve.clippingPlanes=me.uniform),Ke(A,ke),J.needsLights=Fe(A),J.lightsStateVersion=xe,J.needsLights&&(Ve.ambientLightColor.value=k.state.ambient,Ve.lightProbe.value=k.state.probe,Ve.directionalLights.value=k.state.directional,Ve.directionalLightShadows.value=k.state.directionalShadow,Ve.spotLights.value=k.state.spot,Ve.spotLightShadows.value=k.state.spotShadow,Ve.rectAreaLights.value=k.state.rectArea,Ve.ltc_1.value=k.state.rectAreaLTC1,Ve.ltc_2.value=k.state.rectAreaLTC2,Ve.pointLights.value=k.state.point,Ve.pointLightShadows.value=k.state.pointShadow,Ve.hemisphereLights.value=k.state.hemi,Ve.directionalShadowMap.value=k.state.directionalShadowMap,Ve.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ve.spotShadowMap.value=k.state.spotShadowMap,Ve.spotLightMatrix.value=k.state.spotLightMatrix,Ve.spotLightMap.value=k.state.spotLightMap,Ve.pointShadowMap.value=k.state.pointShadowMap,Ve.pointShadowMatrix.value=k.state.pointShadowMatrix),J.currentProgram=tt,J.uniformsList=null,tt}function Y(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Rs.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Ke(A,F){let G=Me.get(A);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function At(A,F,G,J,k){F.isScene!==!0&&(F=ie),C.resetTextureUnits();let ge=F.fog,xe=J.isMeshStandardMaterial?F.environment:null,ke=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Fs,He=(J.isMeshStandardMaterial?q:T).get(J.envMap||xe),Qe=J.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,tt=!!G.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ve=!!G.morphAttributes.position,dt=!!G.morphAttributes.normal,bt=!!G.morphAttributes.color,Rt=$n;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Rt=_.toneMapping);let hn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pt=hn!==void 0?hn.length:0,Ge=Me.get(J),ei=d.state.lights;if(pe===!0&&(Pe===!0||A!==S)){let wn=A===S&&J.id===b;me.setState(J,A,wn)}let mt=!1;J.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==ei.state.version||Ge.outputColorSpace!==ke||k.isBatchedMesh&&Ge.batching===!1||!k.isBatchedMesh&&Ge.batching===!0||k.isBatchedMesh&&Ge.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ge.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ge.instancing===!1||!k.isInstancedMesh&&Ge.instancing===!0||k.isSkinnedMesh&&Ge.skinning===!1||!k.isSkinnedMesh&&Ge.skinning===!0||k.isInstancedMesh&&Ge.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ge.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ge.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ge.instancingMorph===!1&&k.morphTexture!==null||Ge.envMap!==He||J.fog===!0&&Ge.fog!==ge||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==me.numPlanes||Ge.numIntersection!==me.numIntersection)||Ge.vertexAlphas!==Qe||Ge.vertexTangents!==tt||Ge.morphTargets!==Ve||Ge.morphNormals!==dt||Ge.morphColors!==bt||Ge.toneMapping!==Rt||Ge.morphTargetsCount!==pt)&&(mt=!0):(mt=!0,Ge.__version=J.version);let Dn=Ge.currentProgram;mt===!0&&(Dn=Tt(J,F,k));let as=!1,gn=!1,Gs=!1,Ct=Dn.getUniforms(),Xn=Ge.uniforms;if(ve.useProgram(Dn.program)&&(as=!0,gn=!0,Gs=!0),J.id!==b&&(b=J.id,gn=!0),as||S!==A){ve.buffers.depth.getReversed()?(D.copy(A.projectionMatrix),bf(D),Sf(D),Ct.setValue(I,"projectionMatrix",D)):Ct.setValue(I,"projectionMatrix",A.projectionMatrix),Ct.setValue(I,"viewMatrix",A.matrixWorldInverse);let xi=Ct.map.cameraPosition;xi!==void 0&&xi.setValue(I,Q.setFromMatrixPosition(A.matrixWorld)),Ie.logarithmicDepthBuffer&&Ct.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ct.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,gn=!0,Gs=!0)}if(k.isSkinnedMesh){Ct.setOptional(I,k,"bindMatrix"),Ct.setOptional(I,k,"bindMatrixInverse");let wn=k.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Ct.setValue(I,"boneTexture",wn.boneTexture,C))}k.isBatchedMesh&&(Ct.setOptional(I,k,"batchingTexture"),Ct.setValue(I,"batchingTexture",k._matricesTexture,C),Ct.setOptional(I,k,"batchingIdTexture"),Ct.setValue(I,"batchingIdTexture",k._indirectTexture,C),Ct.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Ct.setValue(I,"batchingColorTexture",k._colorsTexture,C));let Ws=G.morphAttributes;if((Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0)&&Xe.update(k,G,Dn),(gn||Ge.receiveShadow!==k.receiveShadow)&&(Ge.receiveShadow=k.receiveShadow,Ct.setValue(I,"receiveShadow",k.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Xn.envMap.value=He,Xn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&F.environment!==null&&(Xn.envMapIntensity.value=F.environmentIntensity),gn&&(Ct.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&Mt(Xn,Gs),ge&&J.fog===!0&&we.refreshFogUniforms(Xn,ge),we.refreshMaterialUniforms(Xn,J,V,de,d.state.transmissionRenderTarget[A.id]),Rs.upload(I,Y(Ge),Xn,C)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Rs.upload(I,Y(Ge),Xn,C),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ct.setValue(I,"center",k.center),Ct.setValue(I,"modelViewMatrix",k.modelViewMatrix),Ct.setValue(I,"normalMatrix",k.normalMatrix),Ct.setValue(I,"modelMatrix",k.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let wn=J.uniformsGroups;for(let xi=0,vi=wn.length;xi<vi;xi++){let gc=wn[xi];B.update(gc,Dn),B.bind(gc,Dn)}}return Dn}function Mt(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Fe(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,G){Me.get(A.texture).__webglTexture=F,Me.get(A.depthTexture).__webglTexture=G;let J=Me.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=G===void 0,J.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){let G=Me.get(A);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,G=0){R=A,M=F,E=G;let J=!0,k=null,ge=!1,xe=!1;if(A){let He=Me.get(A);if(He.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(He.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(He.__hasExternalTextures)C.rebindTextures(A,Me.get(A.texture).__webglTexture,Me.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ve=A.depthTexture;if(He.__boundDepthTexture!==Ve){if(Ve!==null&&Me.has(Ve)&&(A.width!==Ve.image.width||A.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}let Qe=A.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(xe=!0);let tt=Me.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(tt[F])?k=tt[F][G]:k=tt[F],ge=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?k=Me.get(A).__webglMultisampledFramebuffer:Array.isArray(tt)?k=tt[G]:k=tt,L.copy(A.viewport),X.copy(A.scissor),W=A.scissorTest}else L.copy(Re).multiplyScalar(V).floor(),X.copy(Ee).multiplyScalar(V).floor(),W=it;if(ve.bindFramebuffer(I.FRAMEBUFFER,k)&&J&&ve.drawBuffers(A,k),ve.viewport(L),ve.scissor(X),ve.setScissorTest(W),ge){let He=Me.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,He.__webglTexture,G)}else if(xe){let He=Me.get(A.texture),Qe=F||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,He.__webglTexture,G||0,Qe)}b=-1},this.readRenderTargetPixels=function(A,F,G,J,k,ge,xe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(ke=ke[xe]),ke){ve.bindFramebuffer(I.FRAMEBUFFER,ke);try{let He=A.texture,Qe=He.format,tt=He.type;if(!Ie.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-J&&G>=0&&G<=A.height-k&&I.readPixels(F,G,J,k,Ye.convert(Qe),Ye.convert(tt),ge)}finally{let He=R!==null?Me.get(R).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,F,G,J,k,ge,xe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(ke=ke[xe]),ke){let He=A.texture,Qe=He.format,tt=He.type;if(!Ie.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-J&&G>=0&&G<=A.height-k){ve.bindFramebuffer(I.FRAMEBUFFER,ke);let Ve=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ve),I.bufferData(I.PIXEL_PACK_BUFFER,ge.byteLength,I.STREAM_READ),I.readPixels(F,G,J,k,Ye.convert(Qe),Ye.convert(tt),0);let dt=R!==null?Me.get(R).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,dt);let bt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Mf(I,bt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ve),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ge),I.deleteBuffer(Ve),I.deleteSync(bt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,G=0){A.isTexture!==!0&&(Qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);let J=Math.pow(2,-G),k=Math.floor(A.image.width*J),ge=Math.floor(A.image.height*J),xe=F!==null?F.x:0,ke=F!==null?F.y:0;C.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,xe,ke,k,ge),ve.unbindTexture()},this.copyTextureToTexture=function(A,F,G=null,J=null,k=0){A.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],F=arguments[2],k=arguments[3]||0,G=null);let ge,xe,ke,He,Qe,tt,Ve,dt,bt,Rt=A.isCompressedTexture?A.mipmaps[k]:A.image;G!==null?(ge=G.max.x-G.min.x,xe=G.max.y-G.min.y,ke=G.isBox3?G.max.z-G.min.z:1,He=G.min.x,Qe=G.min.y,tt=G.isBox3?G.min.z:0):(ge=Rt.width,xe=Rt.height,ke=Rt.depth||1,He=0,Qe=0,tt=0),J!==null?(Ve=J.x,dt=J.y,bt=J.z):(Ve=0,dt=0,bt=0);let hn=Ye.convert(F.format),pt=Ye.convert(F.type),Ge;F.isData3DTexture?(C.setTexture3D(F,0),Ge=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),Ge=I.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),Ge=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let ei=I.getParameter(I.UNPACK_ROW_LENGTH),mt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Dn=I.getParameter(I.UNPACK_SKIP_PIXELS),as=I.getParameter(I.UNPACK_SKIP_ROWS),gn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Rt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Rt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,He),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,tt);let Gs=A.isDataArrayTexture||A.isData3DTexture,Ct=F.isDataArrayTexture||F.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Xn=Me.get(A),Ws=Me.get(F),wn=Me.get(Xn.__renderTarget),xi=Me.get(Ws.__renderTarget);ve.bindFramebuffer(I.READ_FRAMEBUFFER,wn.__webglFramebuffer),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let vi=0;vi<ke;vi++)Gs&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Me.get(A).__webglTexture,k,tt+vi),A.isDepthTexture?(Ct&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Me.get(F).__webglTexture,k,bt+vi),I.blitFramebuffer(He,Qe,ge,xe,Ve,dt,ge,xe,I.DEPTH_BUFFER_BIT,I.NEAREST)):Ct?I.copyTexSubImage3D(Ge,k,Ve,dt,bt+vi,He,Qe,ge,xe):I.copyTexSubImage2D(Ge,k,Ve,dt,bt+vi,He,Qe,ge,xe);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ct?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Ge,k,Ve,dt,bt,ge,xe,ke,hn,pt,Rt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Ge,k,Ve,dt,bt,ge,xe,ke,hn,Rt.data):I.texSubImage3D(Ge,k,Ve,dt,bt,ge,xe,ke,hn,pt,Rt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,Ve,dt,ge,xe,hn,pt,Rt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,Ve,dt,Rt.width,Rt.height,hn,Rt.data):I.texSubImage2D(I.TEXTURE_2D,k,Ve,dt,ge,xe,hn,pt,Rt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ei),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Dn),I.pixelStorei(I.UNPACK_SKIP_ROWS,as),I.pixelStorei(I.UNPACK_SKIP_IMAGES,gn),k===0&&F.generateMipmaps&&I.generateMipmap(Ge),ve.unbindTexture()},this.copyTextureToTexture3D=function(A,F,G=null,J=null,k=0){return A.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,J=arguments[1]||null,A=arguments[2],F=arguments[3],k=arguments[4]||0),Qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,G,J,k)},this.initRenderTarget=function(A){Me.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),ve.unbindTexture()},this.resetState=function(){M=0,E=0,R=null,ve.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var fa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},da=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Sl=class extends fn{constructor(e=null,t=1,i=1,s,r,a,o,l,u=vn,c=vn,p,m){super(null,a,o,l,u,c,s,r,p,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var or=class extends Yt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ms=new gt,xh=new gt,Vr=[],vh=new di,_g=new gt,$s=new ht,Js=new Ji,Pi=class extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ms),vh.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(vh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ms),Js.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(i),e.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),xh.multiplyMatrices(i,Ms),$s.matrixWorld=xh,$s.raycast(e,Vr);for(let a=0,o=Vr.length;a<o;a++){let l=Vr[a];l.instanceId=r,l.object=this,t.push(l)}Vr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sl(new Float32Array(s*this.count),s,this.count,Zl,Zn));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pi=class extends fn{constructor(e,t,i,s,r,a,o,l,u){super(e,t,i,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=i[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let c=i[s],m=i[s+1]-c,h=(a-c)/m;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new _e:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new O,s=[],r=[],a=[],o=new O,l=new gt;for(let h=0;h<=e;h++){let v=h/e;s[h]=this.getTangentAt(v,new O)}r[0]=new O,a[0]=new O;let u=Number.MAX_VALUE,c=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);c<=u&&(u=c,i.set(1,0,0)),p<=u&&(u=p,i.set(0,1,0)),m<=u&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(qt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,v))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(qt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],h*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},lr=class extends An{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=l-this.aX,h=u-this.aY;l=m*c-h*p+this.aX,u=m*p+h*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},El=class extends lr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,c,p){let m=(a-r)/u-(o-r)/(u+c)+(o-a)/c,h=(o-a)/c-(l-a)/(c+p)+(l-o)/p;m*=c,h*=c,s(a,o,m,h)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Gr=new O,_o=new nc,xo=new nc,vo=new nc,jn=class extends An{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,c;this.closed||o>0?u=s[(o-1)%r]:(Gr.subVectors(s[0],s[1]).add(s[0]),u=Gr);let p=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Gr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Gr),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,v=Math.pow(u.distanceToSquared(p),h),x=Math.pow(p.distanceToSquared(m),h),f=Math.pow(m.distanceToSquared(c),h);x<1e-4&&(x=1),v<1e-4&&(v=x),f<1e-4&&(f=x),_o.initNonuniformCatmullRom(u.x,p.x,m.x,c.x,v,x,f),xo.initNonuniformCatmullRom(u.y,p.y,m.y,c.y,v,x,f),vo.initNonuniformCatmullRom(u.z,p.z,m.z,c.z,v,x,f)}else this.curveType==="catmullrom"&&(_o.initCatmullRom(u.x,p.x,m.x,c.x,this.tension),xo.initCatmullRom(u.y,p.y,m.y,c.y,this.tension),vo.initCatmullRom(u.z,p.z,m.z,c.z,this.tension));return i.set(_o.calc(l),xo.calc(l),vo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function xg(n,e){let t=1-n;return t*t*e}function vg(n,e){return 2*(1-n)*n*e}function yg(n,e){return n*n*e}function nr(n,e,t,i){return xg(n,e)+vg(n,t)+yg(n,i)}function Mg(n,e){let t=1-n;return t*t*t*e}function bg(n,e){let t=1-n;return 3*t*t*n*e}function Sg(n,e){return 3*(1-n)*n*n*e}function Eg(n,e){return n*n*n*e}function ir(n,e,t,i,s){return Mg(n,e)+bg(n,t)+Sg(n,i)+Eg(n,s)}var pa=class extends An{constructor(e=new _e,t=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ir(e,s.x,r.x,a.x,o.x),ir(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wl=class extends An{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ir(e,s.x,r.x,a.x,o.x),ir(e,s.y,r.y,a.y,o.y),ir(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends An{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends An{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends An{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(nr(e,s.x,r.x,a.x),nr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Li=class extends An{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(nr(e,s.x,r.x,a.x),nr(e,s.y,r.y,a.y),nr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qi=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],c=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(yh(o,l.x,u.x,c.x,p.x),yh(o,l.y,u.y,c.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},_a=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:jn,CubicBezierCurve:pa,CubicBezierCurve3:wl,EllipseCurve:lr,LineCurve:ma,LineCurve3:Tl,QuadraticBezierCurve:ga,QuadraticBezierCurve3:Li,SplineCurve:Qi}),Al=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _a[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new _a[s.type]().fromJSON(s))}return this}},ji=class extends Al{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ma(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ga(this.currentPoint.clone(),new _e(e,t),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new pa(this.currentPoint.clone(),new _e(e,t),new _e(i,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Qi(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let u=new lr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mi=class n extends Ut{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=qt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],u=[],c=1/t,p=new O,m=new _e,h=new O,v=new O,x=new O,f=0,d=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,h.x=d*1,h.y=-f,h.z=d*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:f=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,h.x=d*1,h.y=-f,h.z=d*0,v.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(v)}for(let g=0;g<=t;g++){let y=i+g*c*s,_=Math.sin(y),w=Math.cos(y);for(let M=0;M<=e.length-1;M++){p.x=e[M].x*_,p.y=e[M].y,p.z=e[M].x*w,a.push(p.x,p.y,p.z),m.x=g/t,m.y=M/(e.length-1),o.push(m.x,m.y);let E=l[3*M+0]*_,R=l[3*M+1],b=l[3*M+0]*w;u.push(E,R,b)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){let _=y+g*e.length,w=_,M=_+e.length,E=_+e.length+1,R=_+1;r.push(w,M,R),r.push(E,R,M)}this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Bn=class n extends mi{constructor(e=1,t=1,i=4,s=8){let r=new ji;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},xa=class n extends Ut{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],u=new O,c=new _e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,m=3;p<=t;p++,m+=3){let h=i+p/t*s;u.x=e*Math.cos(h),u.y=e*Math.sin(h),a.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(a[m]/e+1)/2,c.y=(a[m+1]/e+1)/2,l.push(c.x,c.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jt=class n extends Ut{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let c=[],p=[],m=[],h=[],v=0,x=[],f=i/2,d=0;g(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(m,3)),this.setAttribute("uv",new rt(h,2));function g(){let _=new O,w=new O,M=0,E=(t-e)/i;for(let R=0;R<=r;R++){let b=[],S=R/r,L=S*(t-e)+e;for(let X=0;X<=s;X++){let W=X/s,$=W*l+o,K=Math.sin($),Z=Math.cos($);w.x=L*K,w.y=-S*i+f,w.z=L*Z,p.push(w.x,w.y,w.z),_.set(K,E,Z).normalize(),m.push(_.x,_.y,_.z),h.push(W,1-S),b.push(v++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let S=x[b][R],L=x[b+1][R],X=x[b+1][R+1],W=x[b][R+1];(e>0||b!==0)&&(c.push(S,L,W),M+=3),(t>0||b!==r-1)&&(c.push(L,X,W),M+=3)}u.addGroup(d,M,0),d+=M}function y(_){let w=v,M=new _e,E=new O,R=0,b=_===!0?e:t,S=_===!0?1:-1;for(let X=1;X<=s;X++)p.push(0,f*S,0),m.push(0,S,0),h.push(.5,.5),v++;let L=v;for(let X=0;X<=s;X++){let $=X/s*l+o,K=Math.cos($),Z=Math.sin($);E.x=b*Z,E.y=f*S,E.z=b*K,p.push(E.x,E.y,E.z),m.push(0,S,0),M.x=K*.5+.5,M.y=Z*.5*S+.5,h.push(M.x,M.y),v++}for(let X=0;X<s;X++){let W=w+X,$=L+X;_===!0?c.push($,$+1,W):c.push($+1,$,W),R+=3}u.addGroup(d,R,_===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kt=class n extends jt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rl=class n extends Ut{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),u(i),c(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(g){let y=new O,_=new O,w=new O;for(let M=0;M<t.length;M+=3)h(t[M+0],y),h(t[M+1],_),h(t[M+2],w),l(y,_,w,g)}function l(g,y,_,w){let M=w+1,E=[];for(let R=0;R<=M;R++){E[R]=[];let b=g.clone().lerp(_,R/M),S=y.clone().lerp(_,R/M),L=M-R;for(let X=0;X<=L;X++)X===0&&R===M?E[R][X]=b:E[R][X]=b.clone().lerp(S,X/L)}for(let R=0;R<M;R++)for(let b=0;b<2*(M-R)-1;b++){let S=Math.floor(b/2);b%2===0?(m(E[R][S+1]),m(E[R+1][S]),m(E[R][S])):(m(E[R][S+1]),m(E[R+1][S+1]),m(E[R+1][S]))}}function u(g){let y=new O;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(g),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function c(){let g=new O;for(let y=0;y<r.length;y+=3){g.x=r[y+0],g.y=r[y+1],g.z=r[y+2];let _=f(g)/2/Math.PI+.5,w=d(g)/Math.PI+.5;a.push(_,1-w)}v(),p()}function p(){for(let g=0;g<a.length;g+=6){let y=a[g+0],_=a[g+2],w=a[g+4],M=Math.max(y,_,w),E=Math.min(y,_,w);M>.9&&E<.1&&(y<.2&&(a[g+0]+=1),_<.2&&(a[g+2]+=1),w<.2&&(a[g+4]+=1))}}function m(g){r.push(g.x,g.y,g.z)}function h(g,y){let _=g*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function v(){let g=new O,y=new O,_=new O,w=new O,M=new _e,E=new _e,R=new _e;for(let b=0,S=0;b<r.length;b+=9,S+=6){g.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),M.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),w.copy(g).add(y).add(_).divideScalar(3);let L=f(w);x(M,S+0,g,L),x(E,S+2,y,L),x(R,S+4,_,L)}}function x(g,y,_,w){w<0&&g.x===1&&(a[y]=g.x-1),_.x===0&&_.z===0&&(a[y]=w/2/Math.PI+.5)}function f(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Rn=class extends ji{constructor(e){super(e),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ji().fromJSON(s))}return this}},wg={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=qh(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,c,p,m,h;if(i&&(r=Ig(n,e,r,t)),n.length>80*t){o=u=n[0],l=c=n[1];for(let v=t;v<s;v+=t)p=n[v],m=n[v+1],p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>c&&(c=m);h=Math.max(u-o,c-l),h=h!==0?32767/h:0}return cr(r,a,t,o,l,h,0),a}};function qh(n,e,t,i,s){let r,a;if(s===Hg(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Mh(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Mh(r,n[r],n[r+1],a);return a&&Ra(a,a.next)&&(ur(a),a=a.next),a}function Ki(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ra(t,t.next)||Pt(t.prev,t,t.next)===0)){if(ur(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function cr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Ng(n,i,s,r);let o=n,l,u;for(;n.prev!==n.next;){if(l=n.prev,u=n.next,r?Ag(n,i,s,r):Tg(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(u.i/t|0),ur(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=Rg(Ki(n),e,t),cr(n,e,t,i,s,r,2)):a===2&&Cg(n,e,t,i,s,r):cr(Ki(n),e,t,i,s,r,1);break}}}function Tg(n){let e=n.prev,t=n,i=n.next;if(Pt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,u=i.y,c=s<r?s<a?s:a:r<a?r:a,p=o<l?o<u?o:u:l<u?l:u,m=s>r?s>a?s:a:r>a?r:a,h=o>l?o>u?o:u:l>u?l:u,v=i.next;for(;v!==e;){if(v.x>=c&&v.x<=m&&v.y>=p&&v.y<=h&&Es(s,o,r,l,a,u,v.x,v.y)&&Pt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Ag(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,c=s.y,p=r.y,m=a.y,h=o<l?o<u?o:u:l<u?l:u,v=c<p?c<m?c:m:p<m?p:m,x=o>l?o>u?o:u:l>u?l:u,f=c>p?c>m?c:m:p>m?p:m,d=Cl(h,v,e,t,i),g=Cl(x,f,e,t,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=d&&_&&_.z<=g;){if(y.x>=h&&y.x<=x&&y.y>=v&&y.y<=f&&y!==s&&y!==a&&Es(o,c,l,p,u,m,y.x,y.y)&&Pt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=h&&_.x<=x&&_.y>=v&&_.y<=f&&_!==s&&_!==a&&Es(o,c,l,p,u,m,_.x,_.y)&&Pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=h&&y.x<=x&&y.y>=v&&y.y<=f&&y!==s&&y!==a&&Es(o,c,l,p,u,m,y.x,y.y)&&Pt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=g;){if(_.x>=h&&_.x<=x&&_.y>=v&&_.y<=f&&_!==s&&_!==a&&Es(o,c,l,p,u,m,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Rg(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ra(s,r)&&Yh(s,i,i.next,r)&&hr(s,r)&&hr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),ur(i),ur(i.next),i=n=r),i=i.next}while(i!==n);return Ki(i)}function Cg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bg(a,o)){let l=Zh(a,o);a=Ki(a,a.next),l=Ki(l,l.next),cr(a,e,t,i,s,r,0),cr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Ig(n,e,t,i){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,u=qh(n,o,l,i,!1),u===u.next&&(u.steiner=!0),s.push(Og(u));for(s.sort(Pg),r=0;r<s.length;r++)t=Lg(s[r],t);return t}function Pg(n,e){return n.x-e.x}function Lg(n,e){let t=Dg(n,e);if(!t)return e;let i=Zh(t,n);return Ki(i,i.next),Ki(t,t.next)}function Dg(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let m=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=r&&m>i&&(i=m,s=t.x<t.next.x?t:t.next,m===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,c=1/0,p;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Es(a<u?r:i,a,l,u,a<u?i:r,a,t.x,t.y)&&(p=Math.abs(a-t.y)/(r-t.x),hr(t,n)&&(p<c||p===c&&(t.x>s.x||t.x===s.x&&Ug(s,t)))&&(s=t,c=p)),t=t.next;while(t!==o);return s}function Ug(n,e){return Pt(n.prev,n,e.prev)<0&&Pt(e.next,n,n.next)<0}function Ng(n,e,t,i){let s=n;do s.z===0&&(s.z=Cl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Fg(s)}function Fg(n){let e,t,i,s,r,a,o,l,u=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<u&&(o++,i=i.nextZ,!!i);e++);for(l=u;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,u*=2}while(a>1);return n}function Cl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Og(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Es(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Bg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zg(n,e)&&(hr(n,e)&&hr(e,n)&&kg(n,e)&&(Pt(n.prev,n,e.prev)||Pt(n,e.prev,e))||Ra(n,e)&&Pt(n.prev,n,n.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ra(n,e){return n.x===e.x&&n.y===e.y}function Yh(n,e,t,i){let s=Xr(Pt(n,e,t)),r=Xr(Pt(n,e,i)),a=Xr(Pt(t,i,n)),o=Xr(Pt(t,i,e));return!!(s!==r&&a!==o||s===0&&Wr(n,t,e)||r===0&&Wr(n,i,e)||a===0&&Wr(t,n,i)||o===0&&Wr(t,e,i))}function Wr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Xr(n){return n>0?1:n<0?-1:0}function zg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Yh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function hr(n,e){return Pt(n.prev,n,n.next)<0?Pt(n,e,n.next)>=0&&Pt(n,n.prev,e)>=0:Pt(n,e,n.prev)<0||Pt(n,n.next,e)<0}function kg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Zh(n,e){let t=new Il(n.i,n.x,n.y),i=new Il(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Mh(n,e,t,i){let s=new Il(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ur(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Il(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ri=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];bh(e),Sh(i,e);let a=e.length;t.forEach(bh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Sh(i,t[l]);let o=wg.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Sh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Di=class n extends Ut{constructor(e=new Rn([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Vg,y,_=!1,w,M,E,R;d&&(y=d.getSpacedPoints(c),_=!0,m=!1,w=d.computeFrenetFrames(c,!1),M=new O,E=new O,R=new O),m||(f=0,h=0,v=0,x=0);let b=o.extractPoints(u),S=b.shape,L=b.holes;if(!Ri.isClockWise(S)){S=S.reverse();for(let H=0,j=L.length;H<j;H++){let I=L[H];Ri.isClockWise(I)&&(L[H]=I.reverse())}}let W=Ri.triangulateShape(S,L),$=S;for(let H=0,j=L.length;H<j;H++){let I=L[H];S=S.concat(I)}function K(H,j,I){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(j,I)}let Z=S.length,de=W.length;function V(H,j,I){let he,ae,Ie,ve=H.x-j.x,ze=H.y-j.y,Me=I.x-H.x,C=I.y-H.y,T=ve*ve+ze*ze,q=ve*C-ze*Me;if(Math.abs(q)>Number.EPSILON){let se=Math.sqrt(T),ce=Math.sqrt(Me*Me+C*C),oe=j.x-ze/se,Be=j.y+ve/se,we=I.x-C/ce,Le=I.y+Me/ce,at=((we-oe)*C-(Le-Be)*Me)/(ve*C-ze*Me);he=oe+ve*at-H.x,ae=Be+ze*at-H.y;let me=he*he+ae*ae;if(me<=2)return new _e(he,ae);Ie=Math.sqrt(me/2)}else{let se=!1;ve>Number.EPSILON?Me>Number.EPSILON&&(se=!0):ve<-Number.EPSILON?Me<-Number.EPSILON&&(se=!0):Math.sign(ze)===Math.sign(C)&&(se=!0),se?(he=-ze,ae=ve,Ie=Math.sqrt(T)):(he=ve,ae=ze,Ie=Math.sqrt(T/2))}return new _e(he/Ie,ae/Ie)}let ue=[];for(let H=0,j=$.length,I=j-1,he=H+1;H<j;H++,I++,he++)I===j&&(I=0),he===j&&(he=0),ue[H]=V($[H],$[I],$[he]);let te=[],Re,Ee=ue.concat();for(let H=0,j=L.length;H<j;H++){let I=L[H];Re=[];for(let he=0,ae=I.length,Ie=ae-1,ve=he+1;he<ae;he++,Ie++,ve++)Ie===ae&&(Ie=0),ve===ae&&(ve=0),Re[he]=V(I[he],I[Ie],I[ve]);te.push(Re),Ee=Ee.concat(Re)}for(let H=0;H<f;H++){let j=H/f,I=h*Math.cos(j*Math.PI/2),he=v*Math.sin(j*Math.PI/2)+x;for(let ae=0,Ie=$.length;ae<Ie;ae++){let ve=K($[ae],ue[ae],he);D(ve.x,ve.y,-I)}for(let ae=0,Ie=L.length;ae<Ie;ae++){let ve=L[ae];Re=te[ae];for(let ze=0,Me=ve.length;ze<Me;ze++){let C=K(ve[ze],Re[ze],he);D(C.x,C.y,-I)}}}let it=v+x;for(let H=0;H<Z;H++){let j=m?K(S[H],Ee[H],it):S[H];_?(E.copy(w.normals[0]).multiplyScalar(j.x),M.copy(w.binormals[0]).multiplyScalar(j.y),R.copy(y[0]).add(E).add(M),D(R.x,R.y,R.z)):D(j.x,j.y,0)}for(let H=1;H<=c;H++)for(let j=0;j<Z;j++){let I=m?K(S[j],Ee[j],it):S[j];_?(E.copy(w.normals[H]).multiplyScalar(I.x),M.copy(w.binormals[H]).multiplyScalar(I.y),R.copy(y[H]).add(E).add(M),D(R.x,R.y,R.z)):D(I.x,I.y,p/c*H)}for(let H=f-1;H>=0;H--){let j=H/f,I=h*Math.cos(j*Math.PI/2),he=v*Math.sin(j*Math.PI/2)+x;for(let ae=0,Ie=$.length;ae<Ie;ae++){let ve=K($[ae],ue[ae],he);D(ve.x,ve.y,p+I)}for(let ae=0,Ie=L.length;ae<Ie;ae++){let ve=L[ae];Re=te[ae];for(let ze=0,Me=ve.length;ze<Me;ze++){let C=K(ve[ze],Re[ze],he);_?D(C.x,C.y+y[c-1].y,y[c-1].x+I):D(C.x,C.y,p+I)}}}ne(),pe();function ne(){let H=s.length/3;if(m){let j=0,I=Z*j;for(let he=0;he<de;he++){let ae=W[he];N(ae[2]+I,ae[1]+I,ae[0]+I)}j=c+f*2,I=Z*j;for(let he=0;he<de;he++){let ae=W[he];N(ae[0]+I,ae[1]+I,ae[2]+I)}}else{for(let j=0;j<de;j++){let I=W[j];N(I[2],I[1],I[0])}for(let j=0;j<de;j++){let I=W[j];N(I[0]+Z*c,I[1]+Z*c,I[2]+Z*c)}}i.addGroup(H,s.length/3-H,0)}function pe(){let H=s.length/3,j=0;Pe($,j),j+=$.length;for(let I=0,he=L.length;I<he;I++){let ae=L[I];Pe(ae,j),j+=ae.length}i.addGroup(H,s.length/3-H,1)}function Pe(H,j){let I=H.length;for(;--I>=0;){let he=I,ae=I-1;ae<0&&(ae=H.length-1);for(let Ie=0,ve=c+f*2;Ie<ve;Ie++){let ze=Z*Ie,Me=Z*(Ie+1),C=j+he+ze,T=j+ae+ze,q=j+ae+Me,se=j+he+Me;Q(C,T,q,se)}}}function D(H,j,I){l.push(H),l.push(j),l.push(I)}function N(H,j,I){re(H),re(j),re(I);let he=s.length/3,ae=g.generateTopUV(i,s,he-3,he-2,he-1);ie(ae[0]),ie(ae[1]),ie(ae[2])}function Q(H,j,I,he){re(H),re(j),re(he),re(j),re(I),re(he);let ae=s.length/3,Ie=g.generateSideWallUV(i,s,ae-6,ae-3,ae-2,ae-1);ie(Ie[0]),ie(Ie[1]),ie(Ie[3]),ie(Ie[1]),ie(Ie[2]),ie(Ie[3])}function re(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function ie(H){r.push(H.x),r.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Gg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _a[s.type]().fromJSON(s)),new n(i,e.options)}},Vg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],u=e[s*3],c=e[s*3+1];return[new _e(r,a),new _e(o,l),new _e(u,c)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],p=e[i*3+2],m=e[s*3],h=e[s*3+1],v=e[s*3+2],x=e[r*3],f=e[r*3+1],d=e[r*3+2];return Math.abs(o-c)<Math.abs(a-u)?[new _e(a,1-l),new _e(u,1-p),new _e(m,1-v),new _e(x,1-d)]:[new _e(o,1-l),new _e(c,1-p),new _e(h,1-v),new _e(f,1-d)]}};function Gg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fr=class n extends Rl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var va=class n extends Ut{constructor(e=new Rn([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(a,2));function u(c){let p=s.length/3,m=c.extractPoints(t),h=m.shape,v=m.holes;Ri.isClockWise(h)===!1&&(h=h.reverse());for(let f=0,d=v.length;f<d;f++){let g=v[f];Ri.isClockWise(g)===!0&&(v[f]=g.reverse())}let x=Ri.triangulateShape(h,v);for(let f=0,d=v.length;f<d;f++){let g=v[f];h=h.concat(g)}for(let f=0,d=h.length;f<d;f++){let g=h[f];s.push(g.x,g.y,0),r.push(0,0,1),a.push(g.x,g.y)}for(let f=0,d=x.length;f<d;f++){let g=x[f],y=g[0]+p,_=g[1]+p,w=g[2]+p;i.push(y,_,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Wg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Wg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Cn=class n extends Ut{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),u=0,c=[],p=new O,m=new O,h=[],v=[],x=[],f=[];for(let d=0;d<=i;d++){let g=[],y=d/i,_=0;d===0&&a===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let M=w/t;p.x=-e*Math.cos(s+M*r)*Math.sin(a+y*o),p.y=e*Math.cos(a+y*o),p.z=e*Math.sin(s+M*r)*Math.sin(a+y*o),v.push(p.x,p.y,p.z),m.copy(p).normalize(),x.push(m.x,m.y,m.z),f.push(M+_,1-y),g.push(u++)}c.push(g)}for(let d=0;d<i;d++)for(let g=0;g<t;g++){let y=c[d][g+1],_=c[d][g],w=c[d+1][g],M=c[d+1][g+1];(d!==0||a>0)&&h.push(y,_,M),(d!==i-1||l<Math.PI)&&h.push(_,w,M)}this.setIndex(h),this.setAttribute("position",new rt(v,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var en=class n extends Ut{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],u=[],c=new O,p=new O,m=new O;for(let h=0;h<=i;h++)for(let v=0;v<=s;v++){let x=v/s*r,f=h/i*Math.PI*2;p.x=(e+t*Math.cos(f))*Math.cos(x),p.y=(e+t*Math.cos(f))*Math.sin(x),p.z=t*Math.sin(f),o.push(p.x,p.y,p.z),c.x=e*Math.cos(x),c.y=e*Math.sin(x),m.subVectors(p,c).normalize(),l.push(m.x,m.y,m.z),u.push(v/s),u.push(h/i)}for(let h=1;h<=i;h++)for(let v=1;v<=s;v++){let x=(s+1)*h+v-1,f=(s+1)*(h-1)+v-1,d=(s+1)*(h-1)+v,g=(s+1)*h+v;a.push(x,f,g),a.push(f,d,g)}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var zn=class n extends Ut{constructor(e=new Li(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,u=new _e,c=new O,p=[],m=[],h=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(m,3)),this.setAttribute("uv",new rt(h,2));function x(){for(let y=0;y<t;y++)f(y);f(r===!1?t:0),g(),d()}function f(y){c=e.getPointAt(y/t,c);let _=a.normals[y],w=a.binormals[y];for(let M=0;M<=s;M++){let E=M/s*Math.PI*2,R=Math.sin(E),b=-Math.cos(E);l.x=b*_.x+R*w.x,l.y=b*_.y+R*w.y,l.z=b*_.z+R*w.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,p.push(o.x,o.y,o.z)}}function d(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let w=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),E=(s+1)*y+_,R=(s+1)*(y-1)+_;v.push(w,M,R),v.push(M,E,R)}}function g(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)u.x=y/t,u.y=_/s,h.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new _a[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ot=class extends Ii{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ya=class extends Ii{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function qr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ns=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pl=class extends Ns{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bc:r=e,o=2*t-i;break;case Sc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:a=e,l=2*i-t;break;case Sc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let u=(i-t)*.5,c=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,h=this._weightNext,v=(i-t)/(s-t),x=v*v,f=x*v,d=-m*f+2*m*x-m*v,g=(1+m)*f+(-1.5-2*m)*x+(-.5+m)*v+1,y=(-1-h)*f+(1.5+h)*x+.5*v,_=h*f-h*x;for(let w=0;w!==o;++w)r[w]=d*a[c+w]+g*a[u+w]+y*a[l+w]+_*a[p+w];return r}},Ll=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(i-t)/(s-t),p=1-c;for(let m=0;m!==o;++m)r[m]=a[u+m]*p+a[l+m]*c;return r}},Dl=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case rl:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Xg(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ga,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(s)l=!0;else{let p=o*i,m=p-i,h=p+i;for(let v=0;v!==i;++v){let x=t[p+v];if(x!==t[m+v]||x!==t[h+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,m=a*i;for(let h=0;h!==i;++h)t[m+h]=t[p+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,u=0;u!==i;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=rl;var es=class extends kn{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=jr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends kn{};Ul.prototype.ValueTypeName="color";var Nl=class extends kn{};Nl.prototype.ValueTypeName="number";var Fl=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),u=e*o;for(let c=u+o;u!==c;u+=4)yn.slerpFlat(r,0,a,u-o,a,u,l);return r}},Ma=class extends kn{InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends kn{constructor(e,t,i){super(e,t,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=jr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends kn{};Ol.prototype.ValueTypeName="vector";var Bl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return u.push(c,p),this},this.removeHandler=function(c){let p=u.indexOf(c);return p!==-1&&u.splice(p,2),this},this.getHandler=function(c){for(let p=0,m=u.length;p<m;p+=2){let h=u[p],v=u[p+1];if(h.global&&(h.lastIndex=0),h.test(c))return v}return null}}},qg=new Bl,zl=class{constructor(e){this.manager=e!==void 0?e:qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=class extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sa=class extends ba{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yo=new gt,Eh=new O,wh=new O,kl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eh),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Hl=class extends kl{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ea=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Hl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ic="\\[\\]\\.:\\/",Yg=new RegExp("["+ic+"]","g"),sc="[^"+ic+"]",Zg="[^"+ic.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",sc),Jg=/(WCOD+)?/.source.replace("WCOD",Zg),Qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),Kg=new RegExp("^"+$g+Jg+Qg+jg+"$"),e_=["material","materials","bones","map"],Vl=class{constructor(e,t,i){let s=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yg,"")}static parseTrackName(e){let t=Kg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Vl;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function tn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ut,u=0;for(let c=0;c<n.length;++c){let p=n[c],m=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in p.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(p.attributes[h]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in p.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(p.morphAttributes[h])}if(e){let h;if(t)h=p.index.count;else if(p.attributes.position!==void 0)h=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,h,c),u+=h}}if(t){let c=0,p=[];for(let m=0;m<n.length;++m){let h=n[m].index;for(let v=0;v<h.count;++v)p.push(h.getX(v)+c);c+=n[m].attributes.position.count}l.setIndex(p)}for(let c in r){let p=$h(r[c]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,p)}for(let c in a){let p=a[c][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let m=0;m<p;++m){let h=[];for(let x=0;x<a[c].length;++x)h.push(a[c][x][m]);let v=$h(h);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(v)}}return l}function $h(n){let e,t,i,s=-1,r=0;for(let u=0;u<n.length;++u){let c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let a=new e(r),o=new Yt(a,t,i),l=0;for(let u=0;u<n.length;++u){let c=n[u];if(c.isInterleavedBufferAttribute){let p=l/t;for(let m=0,h=c.count;m<h;m++)for(let v=0;v<t;v++){let x=c.getComponent(m,v);o.setComponent(m+p,v,x)}}else a.set(c.array,l);l+=c.count*t}return s!==void 0&&(o.gpuType=s),o}var bn=(n,e,t)=>new O(n,e,t),Zt=(n,e=.85)=>new Ot({color:n,roughness:e}),zt={x:.66,y:.74,z:.64},Ca=(n,e,t=0)=>zt.z*Math.sqrt(Math.max(0,1-(n/zt.x)**2-(e/zt.y)**2))+t,xt=(n,e,t=0,i=0,s=0)=>{let r=new ht(n,e);return r.position.set(t,i,s),r.castShadow=r.receiveShadow=!0,r},In=(n,e,t,i,s,r=1,a=1,o=1)=>{let l=xt(new Cn(n,28,20),e,t,i,s);return l.scale.set(r,a,o),l};function Qh(n){n.children.filter(t=>t.isGroup).forEach(Qh);let e=new Map;n.children.filter(t=>t.isMesh&&!t.material.map&&!t.material.transparent).forEach(t=>{e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(t)}),e.forEach((t,i)=>{if(t.length<2)return;let s=t.map(a=>{a.updateMatrix();let o=(a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone()).applyMatrix4(a.matrix);return Object.keys(o.attributes).forEach(l=>{l!=="position"&&l!=="normal"&&o.deleteAttribute(l)}),n.remove(a),o}),r=new ht(tn(s),i);r.castShadow=r.receiveShadow=!0,n.add(r)})}function Hn(n,e,t,i,s=.5,r=0){let a=new jn(n.map(h=>bn(...h))),o=34,l=12,u=[],c=[];for(let h=0;h<=o;h++){let v=h/o,x=a.getPoint(v),f=a.getTangent(v),d=bn(x.x,0,x.z).normalize(),g=bn().crossVectors(f,d).normalize(),y=bn().crossVectors(g,f).normalize(),_=(ec.lerp(e,t,v)+r*Math.sin(v*Math.PI))*(v>.86?Math.sqrt(Math.max(.02,1-((v-.86)/.14)**2)):1);for(let w=0;w<l;w++){let M=w/l*Math.PI*2,E=x.clone().addScaledVector(g,Math.cos(M)*_).addScaledVector(y,Math.sin(M)*_*s);if(u.push(E.x,E.y,E.z),h<o){let R=h*l+w,b=h*l+(w+1)%l;c.push(R,b,R+l,b,b+l,R+l)}}}let p=new Ut;p.setAttribute("position",new rt(u,3)),p.setIndex(c),p.computeVertexNormals();let m=xt(p,i);return i.side=Lt,m}function pr(n,e,t){let i=new Cn(1,128,96),s=i.attributes.position,r=[];for(let l=0;l<s.count;l++){let u=s.getX(l),c=s.getY(l),p=s.getZ(l),m=Math.abs(Math.atan2(u,p)),h=t(m),v=Math.max(c,h),x=c<h?.97:1+e*Math.min(1,(c-h)*9+.3),f=Math.sqrt(Math.max(0,1-v*v))/Math.max(1e-4,Math.hypot(u,p));s.setXYZ(l,u*f*x*zt.x,v*x*zt.y,p*f*x*zt.z),r.push(c>=h-.16)}let a=i.index.array,o=[];for(let l=0;l<a.length;l+=3)r[a[l]]&&r[a[l+1]]&&r[a[l+2]]&&o.push(a[l],a[l+1],a[l+2]);return i.setIndex(o),i.computeVertexNormals(),n.side=Lt,xt(i,n)}function mr(n){let t=document.createElement("canvas");t.width=t.height=1024;let i=t.getContext("2d");i.translate(1024/2,1024/2),i.scale(1024/1.24,-1024/1.24),i.lineCap=i.lineJoin="round",n(i);let s=new pi(t);s.colorSpace=Ht,s.anisotropy=8;let r=new Qt(1.24,1.24,48,48),a=r.attributes.position;for(let l=0;l<a.count;l++){let u=a.getX(l),c=a.getY(l),p=1-(u/zt.x)**2-(c/zt.y)**2;if(p>.02)a.setZ(l,zt.z*Math.sqrt(p)+.006);else{let m=.985/Math.hypot(u/zt.x,c/zt.y);a.setXYZ(l,u*m,c*m,zt.z*.17)}}r.computeVertexNormals();let o=xt(r,new Ot({map:s,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-1}));return o.castShadow=!1,o}var Ui=(n,e,t,i,s,r,a=0)=>{n.fillStyle=r,n.beginPath(),n.ellipse(e,t,i,s,a,0,7),n.fill()},Bs=(n,e,t,i)=>{n.strokeStyle=t,n.lineWidth=e,n.beginPath(),i(n),n.stroke()};function gr(n,e){for(let s of[-1,1]){if(e.blush){n.save(),n.translate(s*.34,-.12),n.scale(1,.7);let o=n.createRadialGradient(0,0,0,0,0,.14);o.addColorStop(0,e.blush),o.addColorStop(1,e.blush.replace(/[\d.]+\)$/,"0)")),n.fillStyle=o,n.fillRect(-.14,-.14,.28,.28),n.restore()}let r=s*.215,a=e.eyeH||.1;Ui(n,r,.05,.083,a,"#fffaf2"),n.save(),n.beginPath(),n.ellipse(r,.05,.083,a,0,0,7),n.clip(),Ui(n,r-s*.008,.046,.067,.082,e.iris),Ui(n,r-s*.008,.02,.05,.045,e.glow),Ui(n,r-s*.008,.05,.042,.053,"#1c1310"),Ui(n,r+.012,.082,.021,.024,"#fff"),Ui(n,r-.028,.02,.01,.011,"rgba(255,255,255,.85)"),Ui(n,r,.05+a*1.02,.1,a*.36,e.lid),n.restore(),Bs(n,.023,e.lash,o=>{o.moveTo(r-.085,.072),o.quadraticCurveTo(r,.05+a*1.42,r+.085,.072)}),e.lashes&&Bs(n,.017,e.lash,o=>{o.moveTo(s*.294,.088),o.quadraticCurveTo(s*.32,.1,s*.335,.128)}),Bs(n,e.browW,e.brow,o=>{o.moveTo(s*.115,.232),o.quadraticCurveTo(s*.22,.3+(e.browUp||0),s*.33,.222)})}let t=e.mouthW||.16,i=-.235;Bs(n,.026,e.lip,s=>{s.moveTo(-t,i),s.quadraticCurveTo(0,i-.15,t,i)});for(let s of[-1,1])Bs(n,.02,e.lip,r=>{r.moveTo(s*(t-.012),i+.022),r.quadraticCurveTo(s*(t+.012),i+.004,s*(t+.02),i-.02)});Bs(n,.016,e.crease,s=>{s.moveTo(-.045,i-.125),s.quadraticCurveTo(0,i-.142,.045,i-.125)})}function Jh(n,e,t=1){let i=new Ft,s=new Ot({color:n,roughness:.35,transparent:t<1,opacity:t}),r=new Ot({color:16777215,transparent:!0,opacity:.1,roughness:.05});for(let o of[-1,1]){let l=Ca(.215,.05,.085),u=xt(new en(.168,e,12,40),s,o*.222,.045,l);u.rotation.y=o*.2,u.scale.y=.95,i.add(u);let c=new ht(new xa(.165,32),r);c.position.copy(u.position),c.rotation.y=o*.2,i.add(c);let p=new jn([bn(o*.385,.08,l-.03),bn(o*.6,.08,.32),bn(o*.69,.05,-.04)]);i.add(xt(new zn(p,14,e*.9,8),s))}let a=new jn([bn(-.065,.06,Ca(0,.05,.1)),bn(0,.09,Ca(0,.05,.125)),bn(.065,.06,Ca(0,.05,.1))]);return i.add(xt(new zn(a,10,e,8),s)),i}var zs={bruce:{skin:8014382,top:2441327,legs:4869975,shoes:15921128,tall:1.03,wide:1.1,sleeve:1},olivia:{skin:14262908,top:16184302,legs:11901572,shoes:15921128,tall:.96,wide:.94,sleeve:.36},caleb:{skin:15778984,top:9067060,legs:3820131,shoes:7031347,tall:1.06,wide:1.02,sleeve:.82},ashleigh:{skin:15977394,top:8135219,legs:3752013,shoes:5913132,tall:.98,wide:.94,sleeve:1}},Vn=Object.keys(zs);zs.f1={top:14262315,legs:3095122,shoes:15921128,tall:.94,wide:.94,sleeve:1};zs.f2={top:11614772,legs:3817287,shoes:15921128,tall:1.02,wide:1.04,sleeve:.82};zs.f3={top:3112838,legs:3095122,shoes:7031347,tall:.96,wide:.94,sleeve:.36};zs.f4={top:5800026,legs:5722175,shoes:15921128,tall:1.04,wide:1.02,sleeve:1};var _r=["f1","f2","f3","f4"],jh=[8014382,6175528,15778984,14262908];function ac(n,e,t){let i={...zs[n]};i.skin===void 0&&(i.skin=e);let s=new Ft,r=new Ft,a=Zt(i.skin,.7),o=Zt(i.top,.95),l=Zt(i.legs,.95),u=Zt(i.shoes,.8);s.add(r);let c=[[0,0],[.4,.01],[.45,.1],[.44,.4],[.47,.72],[.43,.95],[.27,1.09],[.17,1.14],[0,1.15]].map(f=>new _e(f[0],f[1])),p=xt(new mi(new Qi(c).getPoints(40),40),o,0,.92,0);p.scale.set(i.wide,1,.74),r.add(p),r.add(xt(new jt(.155,.17,.3,20),a,0,2.06,0));let m={};for(let f of[-1,1]){let d=new Ft;d.position.set(f*.2*i.wide,1,0);let g=xt(new Bn(.165,.3,6,16),l,0,-.2,0);d.add(g);let y=new Ft;y.position.y=-.42,y.add(xt(new Bn(.145,.26,6,16),l,0,-.18,0));let _=In(.2,u,0,-.47,.08,.82,.56,1.35);y.add(_),d.add(y),r.add(d);let w=new Ft;w.position.set(f*.47*i.wide,1.8,0);let M=xt(new Bn(.13,.26,6,16),i.sleeve>.4?o:a,0,-.17,0);w.add(M),i.sleeve<=.4&&w.add(xt(new Bn(.165,.07,6,16),o,0,-.03,0));let E=new Ft;E.position.y=-.38;let R=xt(new Bn(.112,.22,6,16),i.sleeve>.8?o:a,0,-.13,0);E.add(R),i.sleeve===.82&&(R.material=a,E.add(xt(new jt(.135,.13,.2,18),o,0,-.03,0))),E.add(In(.125,i.sleeve>.8?i.sleeve===.82?a:o:a,0,0,0)),E.add(In(.125,a,0,-.36,0,.9,1.1,.75)),E.add(In(.05,a,-f*.09,-.33,.06)),w.add(E),w.rotation.z=f*.16,r.add(w),m[f]={L:d,kn:y,A:w,el:E}}let h=new Ft;h.position.y=2.75,h.scale.setScalar(.95),r.add(h);let v=In(1,a,0,0,0,zt.x,zt.y,zt.z);h.add(v),h.add(In(.075,a,0,-.06,zt.z+.035,1.05,.85,.85));for(let f of[-1,1])h.add(In(.13,a,f*(zt.x-.005),-.02,-.02,.55,1,.8));let x=(f,d,g)=>xt(new zn(new jn(f.map(y=>bn(...y))),30,d,10),g);if(n==="bruce"){let f=Zt(1511951,1),d="#19120e";h.add(mr(M=>{M.fillStyle=d,M.beginPath(),M.moveTo(-.62,.06),M.quadraticCurveTo(-.5,-.02,-.44,-.14),M.quadraticCurveTo(-.36,-.2,-.27,-.14),M.quadraticCurveTo(-.12,-.1,0,-.155),M.quadraticCurveTo(.12,-.1,.27,-.14),M.quadraticCurveTo(.36,-.2,.44,-.14),M.quadraticCurveTo(.5,-.02,.62,.06),M.lineTo(.62,-.62),M.lineTo(-.62,-.62),M.closePath(),M.fill(),Ui(M,0,-.3,.2,.092,"#7a4a2e"),gr(M,{iris:"#4a2a18",glow:"#8a5230",lid:"#6b3f27",lash:"#120c09",brow:"#17100c",browW:.045,lip:"#4a211a",crease:"rgba(0,0,0,0)"})})),h.add(In(1,f,0,-.5,.2,.4,.3,.36));for(let M of[-1,1])h.add(In(1,f,M*.3,-.4,.2,.25,.26,.3));h.add(pr(f,.05,M=>M<.75?.6:M<1.35?.6-(M-.75)*.85:M<1.75?-.02:-.5));let g=new Bn(.05,.085,3,7);for(let M=0;M<210;M++){let E=1-(M+.5)/210*1.45,R=M*2.39996,b=Math.sqrt(Math.max(0,1-E*E)),S=Math.abs(Math.atan2(Math.sin(R),Math.cos(R)));if(E<(S<.8?.62:S<1.5?.26:-.42))continue;let L=bn(Math.sin(R)*b,E,Math.cos(R)*b),X=xt(g,f,L.x*zt.x*1.08,L.y*zt.y*1.08,L.z*zt.z*1.08);L.x+=Math.sin(M*7.3)*.45,L.z+=Math.cos(M*5.1)*.45,X.quaternion.setFromUnitVectors(bn(0,1,0),L.normalize()),h.add(X)}let y=(()=>{let M=document.createElement("canvas");M.width=128,M.height=8;let E=M.getContext("2d");for(let b=0;b<16;b++)E.fillStyle=b%2?"#e9edf4":"#3b5480",E.fillRect(b*8,0,8,8);let R=new pi(M);return R.wrapS=hi,R.repeat.x=2.4,R.colorSpace=Ht,new Ot({map:R,side:Lt,roughness:.9})})(),_=xt(new jt(.27,.235,.24,32,1,!0,.42,Math.PI*2-.84),y,0,2.07,0);r.add(_);let w=xt(new jt(.29,.255,.25,32,1,!0,.5,Math.PI*2-1),new Ot({color:i.top,side:Lt,roughness:.95}),0,2.05,-.012);r.add(w),r.add(x([[0,1.99,.235],[0,1.85,.315],[0,1.68,.345],[0,1.55,.345]],.02,Zt(1319743))),r.add(xt(new cn(.055,.12,.03),Zt(10902068),0,1.76,.36)),r.add(xt(new cn(.09,.035,.01),Zt(14673648),.24,1.6,.325))}if(n[0]==="f"){let f=new $e(i.skin).getHSL({}).l<.22,d=Zt(t,.85),g=(y,_)=>"#"+new $e(i.skin).multiplyScalar(_).getHexString();if(h.add(mr(y=>gr(y,{blush:f?"":"rgba(226,115,98,.5)",iris:"#4a2a18",glow:"#8a5230",lid:g(i.skin,.88),lash:"#17100c",lashes:n==="f1"||n==="f3",brow:"#"+d.color.clone().multiplyScalar(.8).getHexString(),browW:.036,lip:f?"#4a211a":"#a4564b",crease:"rgba(120,60,45,.35)"}))),h.add(pr(d,.09,y=>y<.7?.58:y<1.3?.58-(y-.7)*.8:y<1.7?.06:n==="f1"||n==="f3"?-.5:-.34)),n==="f1")for(let y of[-1,1])h.add(In(.32,d,y*.5,.62,-.18));if(n==="f3"&&(h.add(In(.17,d,0,.42,-.68)),h.add(Hn([[0,.45,-.7],[0,.1,-.98],[0,-.4,-.95],[.04,-.8,-.78]],.16,.08,d,.8,.05))),n==="f4")for(let y=0;y<9;y++){let _=y/8-.5;h.add(Hn([[_*.9,.5,.5-Math.abs(_)*.2],[_*.85,.7,.32],[_*.7,.78,0]],.09,.06,d,.6))}}if(n==="caleb"){let f=Zt(6965808,.9);h.add(mr(g=>gr(g,{blush:"rgba(235,120,105,.6)",iris:"#48708c",glow:"#86b3c9",lid:"#e2ae92",lash:"#4a3222",brow:"#76553a",browW:.034,lip:"#a4564b",crease:"rgba(150,80,60,.5)"}))),h.add(pr(f,.09,g=>g<.7?.6-g*.06:g<1.25?.56-(g-.7)*.75:g<1.7?.08:-.36));for(let g=0;g<11;g++){let y=g/10-.5,_=1-(y*1.7)**2;h.add(Hn([[y*.92,.44+.1*_,.4+.1*_],[y*.9+.04,.56+.1*_,.36+.08*_],[y*.78+.1,.62+.13*_,.14],[y*.62+.1,.62+.13*_,-.14]],.07,.05,f,.55))}r.add((()=>{let g=xt(new en(.19,.04,12,32),Zt(8015404),0,2.02,.005);return g.rotation.x=Math.PI/2-.1,g})());let d=xt(new en(.43,.035,10,40),Zt(8015404),0,.97,0);d.rotation.x=Math.PI/2,d.scale.set(i.wide,.74,1),r.add(d)}if(n==="olivia"){let f=Zt(2168595,.55);h.add(mr(R=>gr(R,{blush:"rgba(222,110,90,.6)",iris:"#59351d",glow:"#a0663a",lid:"#c78d68",lash:"#1c120e",lashes:1,brow:"#2a1b14",browW:.032,lip:"#a84a45",crease:"rgba(150,80,55,.4)"}))),h.add(pr(f,.07,R=>R<.2?.7:R<1.1?.7-(R-.2)*.66:R<1.5?.1-(R-1.1)*.9:-.75));for(let R of[-1,1])for(let b=0;b<4;b++)h.add(Hn([[-.1+R*.05,.765,.17-b*.1],[R*(.45+b*.02),.58,.32-b*.15],[R*.69,.1,.16-b*.15],[R*.69,-.5,.12-b*.15],[R*(.6-b*.03),-1.02,.2-b*.17],[R*(.53-b*.04),-1.32+b*.04,.24-b*.19]],.09,.1,f,.55,.035));for(let R=0;R<7;R++){let b=R/6-.5;h.add(Hn([[b*.5,.6,-.42],[b*1.05,.1,-.63],[b*1.1,-.6,-.52],[b*.98,-1.3,-.42]],.13,.12,f,.5,.03))}h.add(Jh(9142408,.021,.82));let d=Zt(i.legs,.95),g=[[0,-.02],[.43,0],[.475,.1],[.465,.4],[.48,.56]].map(R=>new _e(...R)),y=xt(new mi(new Qi(g).getPoints(24),40),d,0,.92,0);y.scale.set(i.wide*1.02,1,.765),r.add(y);let _=new jt(.39,.482,.36,30,1,!0,-.82,1.64),w=xt(_,d,0,1.64,0);d.side=Lt,w.scale.set(i.wide*1.02,1,.79),r.add(w);for(let R of[-1,1])r.add(Hn([[R*.24,1.76,.3],[R*.25,1.92,.235],[R*.245,2.03,.05],[R*.22,1.9,-.22],[R*.18,1.5,-.36]],.05,.05,d,.35));let M=new Ot({color:14265157,roughness:.3,metalness:.5});r.add(x([[-.17,2.04,.08],[-.12,1.93,.235],[0,1.83,.325],[.12,1.93,.235],[.17,2.04,.08]],.011,M));let E=xt(new jt(.045,.045,.02,20),M,0,1.79,.35);E.rotation.x=1.4,r.add(E)}if(n==="ashleigh"){let f=Zt(9069632,.65),d=Zt(12618316,.65);h.add(mr(M=>gr(M,{blush:"rgba(238,125,115,.6)",iris:"#4d7c98",glow:"#8fc0d6",lid:"#e6b59b",lash:"#4b3527",lashes:1,brow:"#8a6748",browW:.028,lip:"#b2504f",crease:"rgba(170,90,75,.4)"}))),h.add(pr(f,.06,M=>M<1.05?.76-M*.6:M<1.5?.13-(M-1.05)*.9:-.7));for(let M of[-1,1])for(let E=0;E<5;E++){let R=.2-E*.14,b=L=>Math.sin(L*2.1+E*1.7)*.06,S=[[M*.01,.765,.2-E*.1],[M*.42,.56,.36-E*.15],[M*.66,.12,R],[M*(.69+b(1)),-.38,R+.03+b(2)],[M*(.6+b(2)),-.78,R+.16-E*.04],[M*(.68+b(3)),-1.08,R+.14-E*.05],[M*(.55+b(4)),-1.4+E*.03,R+.2-E*.06]];h.add(Hn(S.slice(0,5),.08,.115,f,.6,.02)),h.add(Hn([S[3],S[4],S[5],S[6]].map(L=>[L[0]*1.012,L[1],L[2]+.012]),.1,.07,d,.7,.045))}for(let M=0;M<6;M++){let E=M/5-.5;h.add(Hn([[E*.5,.6,-.42],[E*1.05,.1,-.63],[E*1.14,-.6,-.52]],.14,.14,f,.5)),h.add(Hn([[E*1.12,-.5,-.53],[E*1.2,-.9,-.43],[E*.98,-1.38,-.47]],.14,.08,d,.6,.03))}h.add(Jh(3095100,.015));let g=new Rn;g.moveTo(-.15,.2),g.lineTo(.15,.2),g.lineTo(0,-.12);let y=new va(g,1),_=xt(y,a,0,1.86,.318);_.rotation.x=-.42,r.add(_);for(let M of[-1,1])r.add(Hn([[M*.2,2.05,.06],[M*.15,2,.215],[M*.07,1.86,.3],[0,1.72,.352]],.045,.03,o,.5));let w=new Ot({color:14265157,roughness:.3,metalness:.5});r.add(x([[-.15,2.04,.1],[-.08,1.95,.27],[0,1.88,.335],[.08,1.95,.27],[.15,2.04,.1]],.009,w)),r.add(xt(new cn(.018,.085,.015),w,0,1.835,.362)),r.add(xt(new cn(.055,.018,.015),w,0,1.848,.362)),r.add(In(.022,Zt(3805208),0,1.66,.365))}return Qh(r),s.scale.setScalar(i.tall),s.name=n,s.pose=(f,{run:d=0,wave:g=0}={})=>{let y=f*11;r.position.y=d*Math.abs(Math.sin(y))*.13+(1-d)*Math.sin(f*2)*.012,r.rotation.x=d*.12,h.rotation.set(-d*.06,(1-d)*Math.sin(f*.8)*.06,(1-d)*Math.sin(f*1.3)*.03);for(let _ of[-1,1]){let w=m[_],M=Math.sin(y)*_;w.L.rotation.x=-d*M*.95,w.kn.rotation.x=d*(Math.max(0,-Math.cos(y)*_)*1.25+.15),w.A.rotation.x=d*M*.95,w.el.rotation.x=-d*1.35-(1-d)*.15,w.A.rotation.z=_*.16,w.el.rotation.z=0,_===1&&g&&(w.A.rotation.z=ec.lerp(.16,2.1,g),w.el.rotation.z=g*(.35+Math.sin(f*9)*.3))}},s.pose(0),s}var Pn=n=>440*2**((n-69)/12),dn=Math.random;function Kh(n,e){let t=n.createDynamicsCompressor(),i=n.createGain(),s=n.createGain(),r=n.createGain(),a=n.createDelay(.5),o=n.createGain(),l=n.createGain();t.threshold.value=-14,t.ratio.value=5,i.gain.value={stl:1.8,ysu:1.75,byo:1.5,leb:.85}[e],s.gain.value=.5,r.gain.value=.6,s.connect(i),r.connect(i),i.connect(t),t.connect(n.destination),a.delayTime.value=.17,o.gain.value=.32,l.gain.value=.2,s.connect(a),a.connect(o),o.connect(a),a.connect(l),l.connect(i);let u=n.createBuffer(1,n.sampleRate*3,n.sampleRate);{let D=u.getChannelData(0);for(let N=0;N<D.length;N++)D[N]=dn()*2-1}let c=(D,N,Q,re,ie)=>{let H=n.createGain();return H.gain.setValueAtTime(1e-4,D),H.gain.linearRampToValueAtTime(Q,D+N),H.gain.exponentialRampToValueAtTime(1e-4,D+N+re),H.connect(ie),H},p=(D,N,Q,re,ie,H)=>{let j=n.createOscillator();return j.type=D,j.frequency.setValueAtTime(N,Q),H&&j.frequency.exponentialRampToValueAtTime(H,Q+re),j.connect(ie),j.start(Q),j.stop(Q+re+.05),j},m=(D,N,Q,re)=>{let ie=n.createBiquadFilter();return ie.type=D,ie.frequency.value=N,ie.Q.value=Q,ie.connect(re),ie},h=(D,N,Q,re,ie,H,j=s,I=.002)=>{let he=n.createBufferSource();he.buffer=u,he.connect(m(re,ie,H,c(D,I,Q,N,j))),he.start(D,dn()*2),he.stop(D+I+N+.05)},v={},x=(D,N,Q,re=.994,ie=s)=>{let H=D+"/"+re;if(!v[H]){let he=Math.round(n.sampleRate/Pn(D)),ae=Math.floor(n.sampleRate*1.3),Ie=n.createBuffer(1,ae,n.sampleRate),ve=Ie.getChannelData(0),ze=0;for(let Me=0;Me<ae;Me++)Me<he?(ze=ze*.5+(dn()*2-1)*.5,ve[Me]=ze*1.6):ve[Me]=re*.5*(ve[Me-he]+ve[Math.max(0,Me-he-1)]);for(let Me=0;Me<800;Me++)ve[ae-1-Me]*=Me/800;v[H]={b:Ie,r:Pn(D)*(he+.5)/n.sampleRate}}let j=n.createBufferSource(),I=n.createGain();j.buffer=v[H].b,j.playbackRate.value=v[H].r,I.gain.value=Q,j.connect(I),I.connect(ie),j.start(N)},f=(D,N,Q)=>{let re=Pn(D);p("sine",re,N,.5,c(N,.003,Q,.45,s)),p("sine",re*3.93,N,.12,c(N,.002,Q*.35,.1,s))},d=(D,N,Q,re)=>{let ie=c(N,.03,re,Q,s),H=m("lowpass",500,1,ie);H.frequency.setValueAtTime(400,N),H.frequency.linearRampToValueAtTime(1900,N+.06),H.frequency.linearRampToValueAtTime(800,N+Q),p("sawtooth",Pn(D),N,Q,H),p("sawtooth",Pn(D)*1.005,N,Q,H)},g=(D,N,Q,re)=>{let ie=n.createGain();ie.gain.setValueAtTime(1e-4,N),ie.gain.linearRampToValueAtTime(re,N+.12),ie.gain.setValueAtTime(re,N+Q*.7),ie.gain.linearRampToValueAtTime(1e-4,N+Q),ie.connect(s);let H=m("bandpass",480,2.2,ie),j=m("bandpass",860,3,ie);for(let I of[.994,1,1.007])p("sawtooth",Pn(D)*I,N,Q,H).connect(j)},y=(D,N,Q,re)=>{let ie=c(N,.01,re,Q,s);for(let[H,j]of[[1,1],[2,.5],[3,.3]]){let I=n.createGain();I.gain.value=j,I.connect(ie),p("sine",Pn(D)*H,N,Q,I)}},_=(D,N,Q,re)=>{let ie=c(N,.04,re,Q,s),H=m("bandpass",1300,.8,ie),j=p("square",Pn(D),N,Q,H),I=n.createOscillator(),he=n.createGain();I.frequency.value=5.6,he.gain.value=Pn(D)*.012,I.connect(he),he.connect(j.frequency),I.start(N),I.stop(N+Q+.05)},w=(D,N,Q,re)=>{p("triangle",Pn(D),N,Q,c(N,.008,re,Q,s))},M=(D,N=.5)=>p("sine",130,D,.18,c(D,.002,N,.18,s),45),E=(D,N=.2)=>{h(D,.12,N,"highpass",1500,.7),p("triangle",190,D,.07,c(D,.001,N*.8,.07,s))},R=(D,N=.07,Q=.04)=>h(D,Q,N,"highpass",7e3,.7),b=(D,N=.5)=>p("sine",160,D,.22,c(D,.002,N,.24,s),72),S=(D,N=.22)=>{h(D,.035,N,"bandpass",3200,1.4),p("triangle",540,D,.03,c(D,.001,N*.5,.035,s))},L=(D,N,Q,re=2.4,ie=r)=>{for(let[H,j]of[[1,1],[2,.6],[2.4,.4],[3,.3],[4.5,.16]])p("sine",Pn(D)*H,N,re/Math.sqrt(H),c(N,.003,Q*j,re/Math.sqrt(H),ie))},X={stl:{step:60/124/3,bar:12,play(D,N,Q){let re=Math.floor(D/12)%12,ie=D%12,H=[0,0,0,0,5,5,0,0,7,5,0,7][re];if(ie%3===0&&(w(31+H+[0,4,7,9][ie/3],N,Q*2.6,.5),R(N,.08,.06)),ie%3===2&&R(N,.05),(ie===3||ie===9)&&E(N,.17),(ie===0||ie===6)&&M(N,.42),ie===2||ie===8)for(let I of[55,59,65])y(I+H,N,.17,.045);let j={0:[[0,74,3],[3,77,2],[5,74,1],[6,72,3],[9,70,3]],1:[[0,67,6]],4:[[0,79,3],[3,77,2],[5,74,1],[6,77,5]],5:[[2,74,1],[3,72,3],[6,70,2],[8,67,4]],8:[[0,74,2],[2,77,1],[3,79,5]],9:[[0,77,2],[2,74,1],[3,72,5]],10:[[0,70,2],[2,72,1],[3,70,2],[5,67,6]]}[re];if(j)for(let[I,he,ae]of j)I===ie&&_(he,N,ae*Q*.95,.15)}},ysu:{step:60/122/4,bar:16,play(D,N,Q){let re=Math.floor(D/16)%8,ie=D%16,H=[[58,62,65],[58,62,65],[63,67,70],[58,62,65],[55,58,62],[60,63,67],[57,60,65],[58,62,65]][re];ie%8===0&&M(N,.6),ie===6&&re%2&&M(N,.4);let j=re%4===3?[.2,.05,.1,.1,.2,.05,.1,.1,.2,.1,.1,.2,.2,.12,.16,.2]:[.05,0,.08,.05,.2,0,.08,.08,.05,.08,.08,0,.2,0,.1,.06];j[ie]&&E(N,j[ie]),ie%4===0&&(w(H[0]-24+(ie%8?7:0),N,Q*3,.4),R(N,.06,.12)),(ie===4||ie===12||ie===14)&&H.forEach(he=>d(he,N,.16,.04));let I=[[[0,70,3],[4,74,3],[8,77,6]],[[0,77,2],[3,75,1],[4,74,3],[8,70,6]],[[0,75,3],[4,79,3],[8,82,6]],[[0,77,8]],[[0,74,3],[4,74,2],[6,72,2],[8,70,6]],[[0,72,3],[4,72,2],[6,74,2],[8,75,6]],[[0,77,3],[4,75,3],[8,72,3],[12,69,3]],[[0,70,10]]][re];for(let[he,ae,Ie]of I)he===ie&&d(ae,N,Ie*Q*1.05,.11)}},byo:{step:60/116/3,bar:12,play(D,N,Q){let re=Math.floor(D/12)%4,ie=D%12,H=[[55,59,62],[60,64,67],[55,59,62],[62,66,69]][re];f([H[0],H[2],H[1]+12,H[0]+12,H[2],H[1]][ie%6]+12,N,ie%3?.1:.16),ie%2===1&&f([H[2],H[1]+12,H[0]+12][(ie-1)/2%3]+24,N,.055),[0,3,5,6,9,10].includes(ie)&&f(H[ie===5||ie===10?2:0]-12,N,.3),h(N,.035,ie%3?.04:.1,"highpass",5200,.8),(ie===0||ie===6)&&M(N,.38),Math.floor(D/48)%2?(ie===0&&H.forEach((j,I)=>g(j-(I?0:12),N,Q*8,.12)),ie===9&&H.forEach((j,I)=>g(j-(I?0:12),N,Q*2.8,.1))):ie===0&&g(H[0]-12,N,Q*5,.15)}},leb:{step:60/106/4,bar:16,play(D,N,Q){let re=Math.floor(D/16)%8,ie=D%16;({0:b,2:S,6:S,8:b,12:S}[ie]||(()=>{}))(N),ie%2&&dn()<.55&&S(N,.06),ie%4===2&&R(N,.06,.07),ie===14&&re%2&&(S(N,.16),S(N+Q,.12)),ie%8===0&&x(re===3||re===6?43:38,N,.5,.996);let H=[[[0,62],[2,63],[4,66],[6,67],[8,69,1],[12,67],[14,66]],[[0,67],[2,66],[4,63],[6,66],[8,62,1]],[[0,69],[2,70],[4,69],[6,67],[8,66,1],[12,67],[14,69]],[[0,70],[2,69],[4,67],[6,70],[8,67,1]],[[0,74,1],[4,72],[6,70],[8,69,1],[12,70],[14,72]],[[0,74],[2,72],[4,70],[6,72],[8,69,1]],[[0,70],[2,69],[4,67],[6,66],[8,67,1],[12,66],[14,63]],[[0,66],[2,63],[4,66],[6,63],[8,62,1]]][re];for(let[j,I,he]of H)if(j===ie&&(x(I,N,.5,.993),he))for(let ae=1;ae<6;ae++)x(I,N+ae*Q*.5,.2,.99)}}},W=(D,N,Q=.05)=>{for(let re=0;re<3+dn()*3;re++)p("sine",N*(1+dn()*.2),D+re*.11,.07,c(D+re*.11,.01,Q,.06,r),N*1.35)},$=(D,N,Q,re=.12)=>Q.forEach(([ie,H,j])=>p("sine",N*j,D+ie,H,c(D+ie,.05,re,H,r),N*j*.94)),K=(D,N,Q,re)=>{let ie=m("lowpass",1300,.7,c(D,.06,re,Q,r));N.forEach(H=>p("sawtooth",Pn(H),D,Q,ie))},Z=D=>{for(let N=0;N<4;N++){let Q=D+N*.3,re=m("bandpass",1700,2,c(Q,.03,.17,.22,r));p("sawtooth",1350-N*60,Q,.24,re,820)}},de=D=>{for(let N=0;N<14;N++)h(D+N*.24,.13,.13+.06*(N%4===0),"bandpass",520,.8,r,.02)},V=(D,N,Q,re,ie=0,H=0)=>{let j=n.createBufferSource(),I=n.createGain();if(j.buffer=u,j.loop=!0,I.gain.value=re,j.connect(m(D,N,Q,I)),I.connect(r),j.start(),ue.push(j),ie){let he=n.createOscillator(),ae=n.createGain();he.frequency.value=ie,ae.gain.value=H,he.connect(ae),ae.connect(I.gain),he.start(),ue.push(he)}},ue=[],te={stl:{bed(){V("lowpass",230,.5,.3,.07,.1),V("bandpass",650,.6,.03,.19,.02)},calls:[[5,9,D=>$(D,330,[[0,.25,1],[.3,.5,1.12],[.9,.3,.96]])],[9,14,D=>K(D,[57,61],.28,.07)],[15,24,D=>K(D,[51,54,58,63],2,.09)],[7,12,D=>W(D,2900,.03)]]},ysu:{bed(){V("highpass",2600,.5,.03,.13,.022),V("lowpass",260,.5,.14,.05,.05)},calls:[[4,8,D=>W(D,3200)],[12,18,D=>[68,64,66,59].forEach((N,Q)=>L(N,D+Q*.62,.1))],[11,17,D=>{for(let N of[0,.3])p("square",2350,D+N,.16,m("bandpass",2350,6,c(D+N,.01,.1,.17,r)))}]]},byo:{bed(){V("bandpass",5200,7,.05,8,.035),V("lowpass",260,.5,.14,.06,.05)},calls:[[4,7,D=>$(D,520,[[0,.16,1],[.26,.36,1.2],[.72,.22,.95],[1.3,.16,1],[1.56,.36,1.2],[2.02,.22,.95]],.1)],[7,12,D=>{K(D,[69,73],.13,.1),K(D+.22,[69,73],.2,.1)}],[14,22,D=>{K(D,[62,66,69],1.1,.08),de(D+1.2)}],[6,10,D=>W(D,2300,.045)]]},leb:{bed(){V("lowpass",620,.4,.26,.13,.2),V("highpass",3e3,.4,.03,.11,.025)},calls:[[4,8,Z],[9,14,D=>{K(D,[65,69],.1,.08),K(D+.16,[65,69],.1,.08)}],[15,22,D=>{for(let N=0;N<4;N++)L(N%2?62:67,D+N*.85,.12)}],[20,30,D=>K(D,[38,45],2.2,.13)]]}},Re=X[e],Ee=te[e],it=0,ne=n.currentTime+.08,pe=!1,Pe=Ee.calls.map((D,N)=>n.currentTime+1.2+N*2.6+dn()*2);return Ee.bed(),{pump(D=.3){if(pe)return;let N=n.currentTime;for(ne<N&&(ne=N+.03);ne<N+D;)Re.play(it++,ne,Re.step),ne+=Re.step;Ee.calls.forEach((Q,re)=>{Pe[re]<N+D&&(Q[2](Math.max(N,Pe[re])),Pe[re]=Math.max(N,Pe[re])+Q[0]+dn()*(Q[1]-Q[0]))})},level(D,N){let Q=n.currentTime;s.gain.setTargetAtTime(D,Q,.25),r.gain.setTargetAtTime(N,Q,.25)},step(D){h(n.currentTime,.045,D?.05:.09,"lowpass",480,.8,i)},land(){p("sine",110,n.currentTime,.1,c(n.currentTime,.002,.22,.1,i),55)},crash(){let D=n.currentTime;h(D,.3,.32,"bandpass",900,.6,i),p("sine",120,D,.25,c(D,.002,.4,.25,i),45)},cheer(D){let N=n.currentTime+.02,Q=D?2.8:.7;for(let re=0;re<(D?90:16);re++)h(N+dn()*Q,.02,.05+dn()*.09,"bandpass",1100+dn()*1500,1.2,i);for(let re=0;re<(D?7:2);re++){let ie=260+dn()*330,H=N+dn()*.3,j=Q*(.5+dn()*.4),I=m("bandpass",1e3,1.1,c(H,.15,.05,j,i));p("sawtooth",ie,H,j,I,ie*1.4)}},bells(){let D=n.currentTime+.3;e!=="stl"&&[0,1,2].forEach(N=>L([67,62,64][N],D+N*.6,.13,2,i))},stop(){if(pe)return;pe=!0;let D=n.currentTime;i.gain.setTargetAtTime(0,D,.08),ue.forEach(N=>{try{N.stop(D+.5)}catch{}}),setTimeout(()=>{try{t.disconnect()}catch{}},700)}}}var nn=2.35,ye=960,Kn=O,We=Math.PI;function pc(n,e,t){let i=new $e(e),s=t&&new $e(t);n=n.index?n.toNonIndexed():n;let r=n.attributes.position,a=r.count,o=new Float32Array(a*3);n.computeBoundingBox();let l=n.boundingBox.min.y,u=n.boundingBox.max.y-l||1,c=new $e;for(let p=0;p<a;p++)c.copy(i),s&&c.lerp(s,(r.getY(p)-l)/u),o.set([c.r,c.g,c.b],p*3);return n.setAttribute("color",new Yt(o,3)),n.deleteAttribute("uv"),n}var je=(n,e,t,i,s,r,a)=>(r&&r(n),n=pc(n,s,a),n.translate(e,t,i),n),z=(n,e,t,i,s,r,a,o,l)=>je(new cn(n,e,t),i,s,r,a,o,l),fe=(n,e,t,i,s,r,a,o,l=18)=>je(new jt(n,e,t,l),i,s,r,a,o),ot=(n,e,t,i,s,r)=>je(new Cn(n,14,10),e,t,i,s,r),_i=new Ot({vertexColors:!0,roughness:.85}),ss=(n,e,t,i)=>{let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new pi(s);return r.colorSpace=Ht,r.anisotropy=4,i&&(r.wrapS=r.wrapT=hi),r},dc=5,lt=()=>(dc=dc*16807%2147483647)/2147483647,gi=n=>n[Math.floor(lt()*n.length)],oc="Montserrat, sans-serif",Nt=(n,e,t,i,s,r,a=1)=>{let o=new fr(n,2),l=o.attributes.position;for(let u=0;u<l.count;u++){let c=1+.12*Math.sin(l.getX(u)*9/n+e)*Math.cos(l.getY(u)*8/n+i)*Math.sin(l.getZ(u)*7/n);l.setXYZ(u,l.getX(u)*c,l.getY(u)*c*a,l.getZ(u)*c)}return o.computeVertexNormals(),je(o,e,t,i,s,null,r)},Oa=["#c8553d","#3d6fa3","#e0a83a","#58805a","#7d5a8c","#d9d3c7","#2f3b4c"],t_=["#f0c4a8","#d9a27c","#8a5a3c","#5e3b28"],n_=["#2a1c14","#6a4a30","#c08a4c","#17120f"],pn=(n,e,t,i)=>{let s=Oa[t%7],r=i?i[t%i.length]:t_[t*3%4],a=i?"#17120f":n_[t*5%4],o=l=>[ot(.055,n+l*.1,1.8,e+.25,"#fffaf2"),ot(.035,n+l*.1,1.8,e+.285,"#2a1a12")];return[fe(.1,.1,.75,n-.13,.38,e,"#39404d"),fe(.1,.1,.75,n+.13,.38,e,"#39404d"),ot(.13,n-.13,.07,e+.06,"#efe9dc",l=>l.scale(.9,.6,1.4)),ot(.13,n+.13,.07,e+.06,"#efe9dc",l=>l.scale(.9,.6,1.4)),je(new Bn(.27,.5,4,14),n,1.05,e,s),fe(.08,.075,.56,n-.34,1.08,e,s,l=>l.rotateZ(-.14)),fe(.08,.075,.56,n+.34,1.08,e,s,l=>l.rotateZ(.14)),ot(.085,n-.385,.78,e,r),ot(.085,n+.385,.78,e,r),ot(.31,n,1.78,e,r),ot(.33,n,1.86,e-.08,a),...t%2?[ot(.2,n,1.6,e-.22,a,l=>l.scale(1.3,1.7,.7))]:[],...o(-1),...o(1),je(new en(.07,.014,6,12,We),n,1.7,e+.285,"#8a3f36",l=>l.rotateZ(We)),ot(.035,n,1.74,e+.31,r)]},Ia=n=>[0,5,11].map(e=>()=>[...pn(-.55,0,e,n),...pn(.1,.35,e+1,n),...pn(.68,-.1,e+2,n),...pn(.1,-.55,e+4,n)]),Pa=(n,e,t,i=.85)=>[z(.62,i,.34,n,i/2+.06,e,t),z(.64,.05,.36,n,i*.35,e,"#2b2b30"),z(.64,.05,.36,n,i*.75,e,"#2b2b30"),fe(.02,.02,.3,n-.14,i+.2,e,"#8b8f96"),fe(.02,.02,.3,n+.14,i+.2,e,"#8b8f96"),z(.34,.05,.05,n,i+.35,e,"#2b2b30")],lc=(n,e)=>[z(.5,.06,.5,n,.03,e,"#d9541e"),fe(.05,.2,.8,n,.45,e,"#ee6a28"),fe(.1,.14,.16,n,.5,e,"#fff7ea")],eu=(n,e,t=.28)=>[fe(t,t,.16,n,t,e,"#26282c",i=>i.rotateX(We/2)),fe(t*.45,t*.45,.18,n,t,e,"#c9c4b8",i=>i.rotateX(We/2))],ru=(n,e,t,i=1.15)=>Array.from({length:8},(s,r)=>je(new Kt(i,.5,3,1,!0,r*We/4,We/4),0,n,0,r%2?e:t)),La=(n,e,t,i)=>()=>[z(1.7,.85,1.1,0,.82,0,n),z(1.76,.1,1.16,0,1.28,0,"#e9e3d6"),...eu(-.5,.55),...eu(.5,.55),fe(.04,.04,1.4,0,1.95,0,"#8b8f96"),...ru(2.7,e,t),...i||[]],Da=(n,e,t=1,i="#b5633a")=>[je(new mi([[0,0],[.2,0],[.34,.25],[.3,.5],[.16,.62],[.22,.7]].map(s=>new _e(s[0]*t,s[1]*t)),18),n,0,e,i),je(new en(.33*t,.02,6,20),n,.28*t,e,"#f0e2c4",s=>s.rotateX(We/2))],Ua=(n,e,t,i)=>{let s=[z(.8,.42,.6,n,.24,e,t),z(.84,.06,.64,n,.16,e,"#8a5f38"),z(.84,.06,.64,n,.38,e,"#8a5f38")];for(let r=0;r<12;r++)s.push(ot(.13,n-.27+r%4*.18,.5+(r%3?0:.06),e-.18+Math.floor(r/4)*.18,i));return s},cc=()=>{let n=[z(1.95,1.25,3.7,0,1,0,"#f7f4ec"),z(1.8,.75,3,0,1.95,-.15,"#2f4250"),z(1.88,.16,3.2,0,2.38,-.15,"#f7f4ec"),z(1.99,.2,3.74,0,.95,0,"#2c7a4b"),z(1.4,.32,.06,0,.62,1.86,"#2b2b30")];for(let e of[-1,1]){n.push(ot(.16,e*.68,1.12,1.84,"#ffeeb0"));for(let t of[-1.15,1.2])n.push(fe(.36,.36,.28,e*.85,.36,t,"#1f2124",i=>i.rotateZ(We/2)));for(let t of[-1.1,-.1,.9])n.push(z(.06,.75,.1,e*.9,1.95,t,"#f7f4ec"))}return n},tu=(n=1,e=1)=>{let t=[];e&&t.push(fe(.75,.85,.5,0,.25,0,"#cfc7b8"),fe(.7,.7,.06,0,.53,0,"#e7e0d1"));let i=e?.55:0,s=(r,a,o,l,u,c)=>ot(r*n,a*n,i+o*n,l*n,u,c);return t.concat([s(.5,0,.68,0,"#20262e",r=>r.scale(1,1.3,.92)),s(.42,0,.62,.13,"#fbf8f0",r=>r.scale(.95,1.25,.85)),s(.36,0,1.5,0,"#20262e"),s(.2,-.12,1.5,.2,"#fbf8f0"),s(.2,.12,1.5,.2,"#fbf8f0"),s(.055,-.12,1.55,.38,"#17110e"),s(.055,.12,1.55,.38,"#17110e"),s(.1,0,1.43,.42,"#f0a52e",r=>r.scale(1,.6,1.6)),s(.17,-.2,.06,.2,"#f0a52e",r=>r.scale(1,.45,1.5)),s(.17,.2,.06,.2,"#f0a52e",r=>r.scale(1,.45,1.5)),s(.32,-.52,.78,0,"#20262e",r=>{r.scale(.35,1.2,.7),r.rotateZ(-.3)}),s(.32,.52,.78,0,"#20262e",r=>{r.scale(.35,1.2,.7),r.rotateZ(.3)}),je(new en(.33*n,.085*n,8,20),0,i+1.22*n,0,"#c8202f",r=>r.rotateX(We/2)),z(.16*n,.45*n,.08*n,.2*n,i+.98*n,.42*n,"#c8202f")])},St=(n,e)=>({low:n,m:[].concat(e)}),hc=()=>[z(1.8,.1,.55,0,.55,0,"#a8703f"),z(.12,.55,.5,-.7,.27,0,"#2f3338"),z(.12,.55,.5,.7,.27,0,"#2f3338")],nu=()=>[...lc(-.65,0),...lc(0,.15),...lc(.65,0)],i_=[()=>[...Pa(-.5,0,"#c0392b"),...Pa(.35,.1,"#2f7f86",.7)],()=>[...Pa(-.4,.1,"#e0a83a",.7),...Pa(.42,0,"#3d5a8a")]],s_=()=>[z(.9,.26,.6,-.3,.13,0,"#8a3a2f"),z(.8,.2,.55,-.28,.36,.02,"#2f5f7f"),z(.85,.22,.6,.4,.11,.05,"#58805a"),z(.7,.2,.5,.42,.32,.03,"#e0a83a"),z(.6,.18,.5,0,.55,0,"#c8202f")],r_=()=>[fe(.5,.5,.06,0,.74,0,"#f7f4ec"),fe(.05,.05,.7,0,.37,0,"#3a4a52"),fe(.3,.32,.05,0,.03,0,"#3a4a52"),fe(.09,.07,.12,.15,.83,0,"#c0392b"),...[-1,1].flatMap(n=>[z(.4,.06,.4,n*.78,.45,0,"#2f7f9a"),z(.05,.5,.4,n*.97,.68,0,"#2f7f9a"),fe(.025,.025,.45,n*.65,.22,.15,"#3a4a52"),fe(.025,.025,.45,n*.92,.22,-.15,"#3a4a52")])],iu=(n,e)=>()=>[fe(.06,.08,2.5,-1.08,1.25,0,"#f5f2ea",null,8),fe(.06,.08,2.5,1.08,1.25,0,"#f5f2ea",null,8),z(2.2,.5,.12,0,2.05,0,n),...[-.8,-.27,.27,.8].map(t=>z(.24,.5,.14,t,2.05,0,e)),...[-.9,-.54,-.18,.18,.54,.9].map((t,i)=>je(new Kt(.17,.42,3),t,1.6,0,i%2?e:n,s=>{s.rotateX(We),s.scale(1,1,.3)}))],su=n=>()=>[fe(.06,.08,2.6,-1.08,1.3,0,"#7a5a3c",null,8),fe(.06,.08,2.6,1.08,1.3,0,"#7a5a3c",null,8),z(2.2,.035,.035,0,2.5,0,"#f5f2ea"),...[-.68,0,.68].flatMap((e,t)=>[z(.44,.72,.1,e,2.08,0,n[t]),z(.72,.24,.1,e,2.32,0,n[t])])];function a_(n,e){let t={root:n},i=x=>(n.add(x),x);t.add=i,t.V=Kn;let s=(x,f)=>{let d={};return x.forEach(g=>{let[y,_]=f(g),w=_-y>150?"all":Math.floor((y+_)/2/120);(d[w]=d[w]||{l:[],a:1e9,b:-1e9}).l.push(g),d[w].a=Math.min(d[w].a,y),d[w].b=Math.max(d[w].b,_)}),Object.values(d)},r=x=>(x.computeBoundingBox(),[x.boundingBox.min.z,x.boundingBox.max.z]),a=(x,f)=>(x.userData.z=[f.a,f.b],x);t.solid=x=>s(x,r).forEach(f=>{a(i(new ht(tn(f.l),_i)),f).receiveShadow=!0}),t.plane=(x,f,d,g,y,_,w={})=>{let M=i(new ht(new Qt(x,f),new Ot({roughness:1,...typeof _=="object"?{map:_}:{color:_},...w})));return M.rotation.x=-We/2,M.position.set(d,y,g),M.receiveShadow=!0,M},t.sign=(x,f,d,g,y,_,w,M={})=>{let E=M.h||160,R=i(new ht(new Qt(f,f*E/1024),new Mn({map:ss(1024,E,b=>{b.fillStyle=_,b.fillRect(0,0,1024,E),b.fillStyle=w,b.textAlign="center",b.textBaseline="middle",[].concat(x).forEach((S,L,X)=>{let W=E/X.length*.66;do b.font=`800 ${W}px ${oc}`,W-=2;while(b.measureText(S).width>960);b.fillText(S,512,E/X.length*(L+.53))})}),fog:M.fog!==!1,side:M.two?Lt:Jn})));return R.position.set(d,g,y),R},t.face=x=>new Ot({roughness:.95,map:ss(512,512,f=>{if(f.fillStyle=x.wall,f.fillRect(0,0,512,512),x.brick)for(let g=0;g<64;g++)for(let y=0;y<17;y++){let _=(y*7+g*13)%5;f.fillStyle=_<2?"rgba(255,235,210,.09)":_<3?"rgba(40,10,0,.12)":"rgba(0,0,0,0)",f.fillRect(y*32-g%2*16+1,g*8+1,30,6)}if(x.stone)for(let g=0;g<16;g++)for(let y=0;y<9;y++)f.fillStyle=["rgba(255,250,235,.22)","rgba(120,90,50,.10)","rgba(120,90,50,.04)"][(y*5+g*3)%3],f.fillRect(y*64-g%2*32+1,g*32+1,62,30);let d=512/x.n;for(let g=0;g<4;g++){x.band&&(f.fillStyle=x.trim,f.fillRect(0,g*128+118,512,7));for(let y=0;y<x.n;y++){let _=y*d+d*.2,w=d*.6,M=g*128+22,E=84,R=(b,S)=>{f.fillStyle=S,f.beginPath(),x.arch?(f.moveTo(_-b,M+E+b),f.lineTo(_-b,M+w/2),f.arc(_+w/2,M+w/2,w/2+b,We,0),f.lineTo(_+w+b,M+E+b)):f.rect(_-b,M-b,w+b*2,E+b*2),f.fill()};R(8,x.trim),R(0,(y*5+g*3)%5?x.glass:"#ffe2a0"),f.save(),f.clip(),f.fillStyle="rgba(255,255,255,.2)",f.beginPath(),f.moveTo(_,M+E),f.lineTo(_+w*.6,M),f.lineTo(_+w,M),f.lineTo(_+w*.3,M+E),f.fill(),f.restore(),f.fillStyle=x.trim,f.fillRect(_+w/2-2,M,4,E),f.fillRect(_,M+E*.45,w,4),x.shut&&(f.fillStyle=x.shut,f.fillRect(_-w*.34,M+8,w*.28,E-4),f.fillRect(_+w*1.06,M+8,w*.28,E-4)),f.fillStyle="rgba(0,0,0,.18)",f.fillRect(_-8,M+E+8,w+16,4)}}},!0)}),t.block=(x,f,d,g,y,_,w=11)=>{let M=new cn(g,d,f),E=M.attributes.uv,R=M.attributes.normal;for(let b=0;b<E.count;b++)E.setXY(b,E.getX(b)*Math.max(1,Math.round((Math.abs(R.getX(b))>.5?f:g)/w*4)/4),Math.abs(R.getY(b))>.5?.004:E.getY(b)*d/w);M.translate(y,d/2,_),(x.list=x.list||[]).push(M)},t.flush=x=>x.forEach(f=>{f.list&&(s(f.list,r).forEach(d=>{a(i(new ht(tn(d.l),f)),d).receiveShadow=!0}),f.list=null)}),t.trees=(x,f)=>x.forEach((d,g)=>{let y=tn(d);s(f.filter((_,w)=>w%x.length===g),_=>[_[1]-3,_[1]+3]).forEach(_=>{let w=_.l,M=a(i(new Pi(y,_i,w.length)),_),E=new yn,R=new gt;w.forEach((b,S)=>{E.setFromAxisAngle(new Kn(0,1,0),lt()*6.3);let L=(b[2]||1)*(.88+lt()*.28);M.setMatrixAt(S,R.compose(new Kn(b[0],b[3]||0,b[1]),E,new Kn(L,L,L)))}),M.frustumCulled=!1})}),t.pave=(x,f,d={})=>{let g=ss(384,256,y=>{y.fillStyle=x[0],y.fillRect(0,0,384,256);let _=d.bw||32,w=d.bh||32;for(let M=0;M<256/w;M++)for(let E=-1;E<384/_;E++)y.fillStyle=x[(E*7+M*3+70)%x.length],y.fillRect(E*_+M%2*_/2+1,M*w+1,_-2,w-2);if(d.dots)for(let M=0;M<160;M++)y.fillStyle=d.dots[M%d.dots.length],y.beginPath(),y.ellipse(M*97%384,M*61%256,3.4,2.1,M,0,7),y.fill();y.fillStyle=f;for(let M of[128,256])for(let E=0;E<256;E+=128)y.fillRect(M-3,E,6,70)},!0);g.repeat.set(1,(ye+200)/7),t.plane(nn*3+.3,ye+200,0,-ye/2+60,.01,g)},t.curb=x=>t.solid([-1,1].map(f=>z(.3,.16,ye+200,f*(nn*1.5+.3),.04,-ye/2+60,x))),t.lamps=(x,f,d,g,y=5.7)=>{let _=[],w=[],M=ss(128,256,E=>{E.fillStyle=f,E.fillRect(0,0,128,256),E.fillStyle=d,E.translate(64,128),E.rotate(-We/2),E.textAlign="center",E.font=`800 ${g.length<6?74:38}px ${oc}`,E.fillText(g,0,g.length<6?26:14,236)});for(let E=6;E>-ye+14;E-=x)for(let R of t.right===0?[-1]:[-1,1]){let b=R*y;_.push(fe(.07,.11,5.4,b,2.7,E,"#2f3b3a",null,8),ot(.26,b,5.55,E,"#fff4cf"),z(.9,.05,.05,b+R*.45,4.9,E,"#2f3b3a"));let S=new Qt(.8,1.6);S.translate(b+R*.5,4.05,E),w.push(S)}t.solid(_),i(new ht(tn(w),new Ot({map:M,side:Lt,roughness:.9})))},t.anim=[],t.marks=[],t.place=(x,f,d,g,y=0)=>{x.forEach(_=>{_.rotateY(f*(y-We/2)),_.translate(f*d,0,g)}),t.solid(x)},t.guide=(x,f,d)=>{let g=t.o.gap,y=6-g*Math.round((6-d)/g)+g/2,_=t.sign(x,3.1,f*5.45,3.5,y+.06,t.o.a,t.o.b,{h:330});_.userData.z=[y,y],t.solid([z(3.3,1.2,.08,f*5.45,3.5,y,"#f5f2ea"),fe(.06,.06,3,f*5.45-1.2,1.5,y,"#8b8f96",null,6),fe(.06,.06,3,f*5.45+1.2,1.5,y,"#8b8f96",null,6)])},t.mark=(x,f,d,g,y,_,w=.62)=>{let M=t.o.names[t.marks.length],E=g-t.o.near;t.marks.push({s:x,z:-ye*f,w:d+5,go(R){if(t.at=R,t.place(y(R),x,E,R,w),M&&t.guide(M,x,R+d/2+16),_){let[b,S,L,X,W,$,K]=_,Z=x*(w-We/2),de=t.sign(b,S,x*E+Math.sin(Z)*X,L,R+Math.cos(Z)*X,W,$,K?{h:K}:{});de.rotation.y=Z,de.userData.z=[R-10,R+10]}}})},t.land=(x,f)=>{let d=t.marks.find(g=>!g.done&&g.s===x&&f<=g.z);return d?(d.done=1,d.go(f-d.w/2),d.w+1):0};let o=new gt,l=new yn,u=new on,c=new Kn,p=new Kn,m=236,h=(x,f)=>{let d=f+14;return d-((d-x)%m+m)%m},v=(x,f,d=_i)=>{let g=i(new Pi(x,d,f));return g.frustumCulled=!1,g};return t.movers=(x,f)=>x.forEach((d,g)=>{let y=v(tn(d),f.n),_=Array.from({length:f.n},(w,M)=>({x:f.x[(M+g)%f.x.length]+(lt()-.5)*(f.wide||0),z:-(M+g/x.length)*m/f.n+lt()*6,v:f.v*(.85+lt()*.3)*(f.both&&(M+g)%2?-1:1)}));f.both||_.forEach(w=>{w.v=f.v*(w.x>0?-1:1)*(f.flip||1)}),t.anim.push((w,M)=>{_.forEach((E,R)=>{u.set(0,E.v>0?0:We,f.bob?Math.sin(w*7+R)*.05:0),y.setMatrixAt(R,o.compose(c.set(E.x,f.bob?Math.abs(Math.sin(w*7+R))*.07:0,h(E.z+E.v*w,M)),l.setFromEuler(u),p.setScalar(1)))}),y.instanceMatrix.needsUpdate=!0})}),t.birds=(x,f,d={})=>{let g=new Ut;g.setAttribute("position",new rt([0,0,.3,-1,.5,-.1,0,0,-.25,0,0,.3,0,0,-.25,1,.5,-.1],3));let y=v(g,x,new Mn({color:f,side:Lt})),_=d.y||13,w=d.r||15;t.anim.push((M,E)=>{for(let R=0;R<x;R++){let b=M*.32+R*.5+R%3*1.9;o.compose(c.set((d.x||0)+Math.cos(b)*(w+R%4*2),_+R%5*1.1+Math.sin(M+R),E-52+Math.sin(b)*w),l.setFromEuler(u.set(0,-b,0)),p.set(.62,Math.sin(M*9+R*1.7)*.62,.62)),y.setMatrixAt(R,o)}y.instanceMatrix.needsUpdate=!0})},t.smoke=(x,f,d=1,g=16)=>{let _=v(new fr(1,1),x.length*9,new ya({color:f,transparent:!0,opacity:.55,depthWrite:!1}));t.anim.push((w,M)=>{x.forEach((E,R)=>{for(let b=0;b<9;b++){let S=(w*.11+b/9+R*.37)%1,L=E[2]<M-280||E[2]>M+20?0:d*(.5+S*1.9)*Math.min(1,(1-S)*3);_.setMatrixAt(R*9+b,o.compose(c.set(E[0]+S*S*g*.5,E[1]+S*g,E[2]+Math.sin(b*2+S*3)*d*.5),l.identity(),p.setScalar(L)))}}),_.instanceMatrix.needsUpdate=!0})},t.spin=(x,f,d,g,y,_="z",w=0)=>{let M=new Ft,E=new ht(tn(x),_i);M.position.set(f,d,g),M.rotation.y=w,M.add(E),i(M),M.userData.z=[g-14,g+14],t.anim.push(R=>{E.rotation[_]=R*y})},t.shops=(x,f)=>{let d=x.length,g=72,y=ss(512,g*d,M=>x.forEach(([E,R,b],S)=>{M.fillStyle=R,M.fillRect(0,S*g,512,g),M.strokeStyle=b,M.lineWidth=5,M.strokeRect(6,S*g+6,500,g-12),M.fillStyle=b,M.textAlign="center",M.textBaseline="middle";let L=46;do M.font=`800 ${L}px ${oc}`,L-=2;while(M.measureText(E).width>460);M.fillText(E,256,S*g+g/2+2)})),_=f.map(([M,E,R],b)=>{let S=new Qt(3.7,.62),L=S.attributes.uv,X=b%d;for(let W=0;W<4;W++)L.setY(W,1-(X+1-L.getY(W))/d);return S.translate(M,E,R),S}),w=new Mn({map:y,side:Lt});s(_,r).forEach(M=>a(i(new ht(tn(M.l),w)),M))},t.car=(x,f,d)=>{let g=[z(1.9,.6,4.2,x,.62,f,d),z(1.6,.58,2.2,x,1.2,f+.1,"#2f4250"),z(1.55,.1,2,x,1.52,f+.1,d)];for(let y of[-1,1])for(let _ of[-1.3,1.3])g.push(fe(.34,.34,.25,x+y*.85,.34,f+_,"#1f2124",w=>w.rotateZ(We/2),12));return g},t}var Ba=(n,e,t)=>fe(e*.6,e,n,0,n/2,0,t,null,9),vr=(n,e,t,i)=>fe(.05,.12,t,Math.cos(n)*t*.32,e,Math.sin(n)*t*.32,i,s=>{s.rotateZ(-.75),s.rotateY(-n)},6),uc=(n,e)=>[fe(.2,.26,1.5,n,.75,e,"#7a6248",null,8),...Array.from({length:11},(t,i)=>je(new Kt(.16,1.5,5),n,1.5,e,"#6f9478",s=>{s.translate(0,.75,0),s.rotateX(1.15),s.rotateY(i*.571)})),...[-.22,0,.22].map(t=>je(new Kt(.14,1.1,6),n+t,2.6+(t?0:.25),e,"#d8512a"))],o_=n=>n.flatMap(([e,t])=>[fe(.2,.28,2.4,e,1.2,t,"#5d4433",null,8),Nt(1.9,e,3.6,t,"#4f8a4c","#86b867")]),l_=n=>[z(2.3,2.3,8.4,0,1.6,0,n),z(2.34,.8,7.6,0,2.1,0,"#26333d"),z(2.34,.18,8.42,0,1.2,0,"#fff4e0"),z(2,.9,.1,0,2.1,4.2,"#26333d"),...[-.85,.85].map(e=>ot(.15,e,.9,4.2,"#fff1b8")),...[-1,1].flatMap(e=>[-2.8,2.8].map(t=>fe(.45,.45,.3,e,.45,t,"#1f2124",i=>i.rotateZ(We/2),14)))],Na=(n,e,t,i=3.6,s=1.35)=>[Ba(i,.22,t),vr(.5,i-.4,1.6,t),vr(2.6,i-.5,1.6,t),vr(4.6,i-.3,1.6,t),...[[0,.9,0,1.15],[.95,.2,.2,.9],[-.9,.25,.35,.95],[.1,.15,-.95,.95],[.05,.2,.95,.85]].map(([r,a,o,l])=>Nt(s*l,r*s*.85,i+a*s,o*s*.85,n,e,.86))],ks=(n,e,t,i=0,s=.42,r="#f6efe0")=>[fe(s*.86,s,e,n,i+e/2,t,r,null,14),z(s*2.6,.24,s*2.6,n,i+e-.1,t,r),z(s*2.6,.24,s*2.6,n,i+.12,t,r)],Ni=(n,e,t,i,s,r)=>{let a=new Rn;return a.moveTo(-n/2,0),a.lineTo(n/2,0),a.lineTo(0,e),je(new Di(a,{depth:t,bevelEnabled:!1}),0,i,s,r)},Fi=(n,e,t,i,s,r=1)=>je(new Cn(n,24,10,0,7,0,We/2),e,t,i,s,a=>a.scale(1,r,1)),yt=(n,e,t)=>Array.from({length:n},(i,s)=>t((s-(n-1)/2)*e,s)).flat(),Sn=(n,e,t,i,s,r="#4b6f82")=>[z(i+.4,s+.4,.12,n,e,t,"#fffaf0"),z(i,s,.2,n,e,t,r)],En=(n,e,t,i,s,r)=>[z(i*2,s,.24,n,e+s/2,t,r),fe(i,i,.24,n,e+s,t,r,a=>a.rotateX(We/2),20)],fc=(n,e,t,i)=>[fe(i*1.15,i*1.15,.2,n,e,t,"#3a3330",s=>s.rotateX(We/2),24),fe(i,i,.28,n,e,t,"#fffaf0",s=>s.rotateX(We/2),24),z(i*.1,i*.75,.1,n,e+i*.34,t+.2,"#2a2320"),z(i*.55,i*.1,.1,n+i*.25,e,t+.2,"#2a2320")],is=(n,e,t)=>z(n,.22,e,0,.05,e/2-7,t),Fa=(n,e,t,i)=>yt(t,0,(s,r)=>[z(n-r*.6,.3,2.4-r*.4,0,.15+r*.3,e-r*.4,i)]),xr=(n,e,t)=>[fe(.18,.3,t,n,t/2,e,"#8b9298"),z(3.4,1.8,.3,n,t+.6,e,"#6d757c"),...yt(4,.8,i=>[ot(.28,n+i,t+1,e+.2,"#fffbe0"),ot(.28,n+i,t+.3,e+.2,"#fffbe0")])],rs={stl:{name:"St. Louis",goal:"Get to the Dome before Session 1 starts at 2:00.",clock:[1,48,"PM"],made:"You made it to Session 1",late:"You slipped in late",staff:1,friend:n=>`High five, ${n}!`,friends:"High fives",fall:["#ffffff",.05],verses:[["We must all appear before the judgment seat of ___",["Caesar","Christ","Pilate"],1,"2 Corinthians 5:10"],["Our citizenship is in ___",["heaven","Rome","Ohio"],0,"Philippians 3:20"]],sky:["#4f9fd0","#cfe6ee"],sun:["#fff0d8",2,-9],amb:["#ffffff","#d8b890",1.75],low:["cases","cones","bench"],tall:["crowd","cart"],things:{cases:St(1,i_),cones:St(1,nu),bench:St(1,hc),crowd:St(0,Ia()),cart:St(0,La("#c0392b","#fff7ea","#e0a83a")),over:St(0,iu("#ffc400","#1c1600"))},build(n){n.plane(300,ye+460,0,-ye/2,-.06,"#e9edf0"),n.plane(26,ye+60,0,-ye/2+40,-.02,"#8b8c8f"),n.pave(["#d9b48c","#dcb890","#d2a87e","#e0c09b"],"rgba(255,247,234,.75)"),n.curb("#f0e6d6"),n.lamps(24,"#ffc400","#1c1600","CROSSCON27");let e=[["#a5523c","#efe0c8","#50708a",4,1],["#d3bd9c","#fff4e0","#4b7285",4],["#8a4436","#d9b48c","#405a70",3,1],["#5f8f9b","#c9e2e6","#386472",5],["#e4d8c4","#b59a7c","#557e92",4]].map(([c,p,m,h,v])=>n.face({wall:c,trim:p,glass:m,n:h,brick:v,stone:!v,band:1})),t=[z(6,.14,ye+40,-15.5,.02,-ye/2+40,"#cfc6b8"),z(6,.14,ye+40,15.5,.02,-ye/2+40,"#cfc6b8")],i=[];n.o={near:4,gap:24,a:"#5b3a22",b:"#ffffff",names:["Old Courthouse","Busch Stadium","Union Station",["Cathedral","Basilica"],"Kiener Plaza"]},n.mark(-1,.07,34,27,()=>[z(30,9,12,0,4.5,-2,"#ece2cc"),z(31,.7,13,0,9.2,-2,"#fffaf0"),...Fa(14,8,5,"#f3ead8"),...yt(6,2.1,c=>ks(c,7,5.6,1.4,.5)),z(13,1,3.2,0,8.9,5,"#fffaf0"),Ni(13.4,2.6,3.4,9.4,3.4,"#f3ead8"),...yt(8,3.7,c=>Math.abs(c)>6.6?[...Sn(c,6.6,4.05,1.1,2),...Sn(c,2.9,4.05,1.1,2)]:[]),fe(5,5.4,5,0,12,-2,"#ece2cc",null,28),...Array.from({length:14},(c,p)=>fe(.24,.24,4,Math.cos(p*.449)*5.5,12.4,-2+Math.sin(p*.449)*5.5,"#fffaf0",null,8)),fe(5.9,5.9,.6,0,14.7,-2,"#fffaf0",null,28),Fi(5.2,0,15,-2,"#5f9d86",1.05),fe(.9,1.1,2.2,0,21.2,-2,"#fffaf0"),Fi(1,0,22.3,-2,"#5f9d86"),fe(.05,.05,3,0,24.4,-2,"#e0a83a")]),n.mark(1,.27,46,27,()=>[z(44,11,10,0,5.5,-1,"#9c4632"),z(45,.8,11,0,11.2,-1,"#efe0c8"),z(44.4,.5,10.4,0,6.3,-1,"#efe0c8"),...yt(9,4.6,c=>[...En(c,.2,4.06,1.5,2.6,"#33211c"),...En(c,7,4.06,1.1,1.4,"#4b6f82")]),...xr(-17,-4,19),...xr(0,-5,19),...xr(17,-4,19),...yt(7,6,(c,p)=>[fe(.05,.05,3,c,13,3.6,"#d8d2c4"),z(1.5,.85,.06,c+.8,14,3.6,p%2?"#c8202f":"#ffffff")])],["PLAY BALL",13,12.9,4.6,"#1f3a63","#ffffff"]),n.mark(-1,.46,32,27,()=>[z(28,9,11,0,4.5,-2,"#cfb893"),Ni(8,5,10,9,-6,"#b0573d"),z(28.6,3.2,8,0,10,-2.5,"#a94f37"),...yt(6,4.4,c=>En(c,.3,3.56,1.3,3,"#55402f")),...yt(9,3,c=>Sn(c,7,3.55,1,1.6)),z(5.4,26,5.4,10.6,13,1.4,"#d6c09c"),...fc(10.6,21,4.15,1.9),je(new Kt(4.2,7,4),10.6,30,1.4,"#a94f37",c=>c.rotateY(We/4)),...[-1,1].flatMap(c=>[je(new Kt(.7,2.6,8),10.6+c*2.6,27.4,4,"#a94f37")])]),n.mark(1,.63,34,27,()=>[z(24,11,11,0,5.5,-2,"#c9c2b4"),Ni(12,5,11,11,-7,"#5f9d86"),z(12,.6,.6,0,11,3.8,"#fffaf0"),...En(0,.4,3.6,2,4,"#5a3a28"),...yt(2,7,c=>En(c,.4,3.6,1.2,3,"#5a3a28")),fe(3,3,.3,0,10.4,3.7,"#6f9fc0",c=>c.rotateX(We/2),28),...[-1,1].flatMap(c=>[z(5,17,5,c*11,8.5,1,"#d3ccbe"),...En(c*11,11,3.55,.9,2.4,"#5a4a3c"),Fi(2.7,c*11,17,1,"#5f9d86",1.2),z(.2,1.8,.2,c*11,21,1,"#e0a83a"),z(1,.2,.2,c*11,21.2,1,"#e0a83a")]),fe(5.4,5.6,4,0,14,-4,"#d3ccbe",null,28),Fi(5.6,0,16,-4,"#5f9d86",1.05)]),n.mark(-1,.8,26,27,()=>[is(26,16,"#d9ccb6"),fe(6.4,6.6,1,0,.6,2,"#efe6d4",null,32),fe(5.9,5.9,.1,0,1.1,2,"#6fb4cf",null,32),fe(.5,.8,2.6,0,1.8,2,"#efe6d4"),fe(2.4,1.2,.6,0,3,2,"#efe6d4",null,24),...Array.from({length:16},(c,p)=>je(new en(1.5,.09,5,12,We),Math.cos(p*.393)*3.2,1.2,2+Math.sin(p*.393)*3.2,"#e4f6fc",m=>{m.scale(1,1.5,1),m.rotateY(-p*.393)})),...o_([[-10,4],[10,4],[-10,-3],[10,-3]])]);let s=[];n.movers([0,3,5,8].map(c=>pn(0,0,c)),{n:9,x:[-15.4,15.4,-14.6,14.8],wide:1,v:1.6,both:1,bob:1}),n.movers([n.car(0,0,"#c8553d"),n.car(0,0,"#f0c030"),n.car(0,0,"#e9e6de"),l_("#2f5f8f")],{n:4,x:[-7.7,7.7],v:11}),n.birds(14,"#5d6670",{y:15});for(let c of[-1,1])for(let p=30;p>-ye+30;){let m=n.land(c,p);if(m){p-=m;continue}let h=12+lt()*10,v=9+lt()*22,x=p-h/2;if(n.block(gi(e),h,v,14,c*26,x),t.push(z(14.6,.5,h+.3,c*26,v+.2,x,"#efe3cf"),z(14.2,.18,h,c*26,v+.53,x,"#ffffff")),lt()<.75)for(let f=-1;f<2;f++)t.push(z(1.8,.14,h*.28,c*18.3,3,x+f*h*.3,gi(["#c0392b","#e0a83a","#2f7f86","#58805a"]),d=>d.rotateZ(c*-.25)));lt()<.45&&t.push(...n.car(c*10.4,x,gi(Oa))),s.push([c*16.6,4.7,x+2]),lt()<.4?t.push(fe(.3,.36,.8,c*12.9,.5,x,"#c0392b",null,10),ot(.32,c*12.9,.95,x,"#c0392b")):t.push(z(1.6,.1,.5,c*14,.5,x+3,"#a8703f"),z(.1,.5,.5,c*14-.6,.25,x+3,"#2f3338"),z(.1,.5,.5,c*14+.6,.25,x+3,"#2f3338")),v>20&&lt()<.5&&t.push(fe(1.7,1.7,2.6,c*26,v+3,x,"#8a5f42"),je(new Kt(2,1.3,14),c*26,v+4.9,x,"#5b4334"),...[-1,1].flatMap(f=>[fe(.1,.1,1.6,c*26+f,v+1,x+f,"#4a4a4a",null,6)])),i.push([c*13.4,x+h/2-2]),p-=h+(lt()<.2?7:.8)}n.shops([["Toasted Ravioli","#7b2230","#ffe9c8"],["Blues Tonight","#1b2f55","#8fd0ff"],["Gooey Butter Cake","#f2c14e","#4a2a12"],["Coffee","#3b2a20","#fff4e0"],["BBQ Ribs","#b5371f","#fff4e0"],["Frozen Custard","#e9f2f0","#2f6f86"],["Books","#245a46","#fff4e0"],["Barber","#f7f2e6","#a82a2a"]],s),n.flush(e),n.solid(t),n.trees([[Ba(2.6,.18,"#6d5442"),...[0,1,2,3,4,5].flatMap(c=>[vr(c*1.05,2.8+c%3*.35,2,"#7a5f4b"),ot(.16,Math.cos(c*1.05)*1.1,3.6+c%3*.35,Math.sin(c*1.05)*1.1,"#ffffff",p=>p.scale(1.5,.5,1.5))])]],i);let r=[];for(let c=-30;c<=30;c++){let p=c/30;r.push(new Kn(p*95,190*(1-(Math.cosh(p*2.2)-1)/(Math.cosh(2.2)-1)),0))}n.add(new ht(new zn(new jn(r),80,5,3),new Ot({color:"#e4edf0",roughness:.4,metalness:.15,emissive:"#7f97a3",emissiveIntensity:.45,fog:!1}))).position.set(34,0,-ye-260);let o=-ye-26,l=[fe(30,31,10,0,5,o-12,"#e9e3d6",null,48),fe(30.6,30.6,.8,0,10,o-12,"#c9a56a",null,48)],u=new Cn(30,48,14,0,7,0,We/2);u.scale(1,.38,1),l.push(je(u,0,10.2,o-12,"#f7f3ea"));for(let c=-5;c<=5;c++){let p=c*.13;l.push(z(2.6,6,.4,Math.sin(p)*31,4.2,o-12+Math.cos(p)*31,c?"#5f97a8":"#ffe2a0",m=>m.rotateY(p)),z(.5,9.6,.8,Math.sin(p+.065)*31,4.8,o-12+Math.cos(p+.065)*31,"#fff7ea",m=>m.rotateY(p+.065)))}n.solid(l),n.sign("THE DOME",15,0,9.3,-ye-6.4,"#1c1600","#ffc400"),n.plane(80,60,0,-ye-22,.03,"#e0c9a8")}},ysu:{name:"Youngstown",goal:"Bring students to TBT in Williamson 2212 by 3:55 on Monday.",clock:[3,43,"PM"],made:"You made it to TBT",late:"You slipped in late",friend:()=>"\u201CSure, I\u2019ll come!\u201D",friends:"Students you brought",fall:["#e0782a",.09],verses:[["I am not ashamed of the ___",["weather","gospel","penguins"],1,"Romans 1:16"],["Philip said to him, \u201CCome and ___\u201D",["see","eat","wait"],0,"John 1:46"]],sky:["#5a9fcf","#f4e4c4"],sun:["#ffe2b4",2.2,-11],amb:["#fff8ea","#c89a68",1.6],low:["books","cones","bench"],tall:["crowd","cart","penguin"],things:{books:St(1,s_),cones:St(1,nu),bench:St(1,hc),crowd:St(0,Ia()),cart:St(0,La("#c8202f","#fff7ea","#c8202f")),penguin:St(0,()=>tu(1)),over:St(0,iu("#c8202f","#ffffff"))},build(n){let e=-ye*.53,t=-ye*.44;n.plane(300,60-t+40,0,(90+t)/2,-.06,"#8fae5a"),n.plane(300,ye+e+260,0,(e-ye-260)/2,-.06,"#8fae5a");let i=ss(256,256,h=>{h.fillStyle="#5b8ea0",h.fillRect(0,0,256,256),h.strokeStyle="rgba(255,255,255,.28)",h.lineWidth=3;for(let v=0;v<26;v++){let x=v*71%256,f=v*41%256;h.beginPath(),h.moveTo(x,f),h.quadraticCurveTo(x+18,f-7,x+38,f),h.stroke()}},!0);i.repeat.set(24,9),n.water=n.plane(300,t-e+10,0,(e+t)/2,-7,i,{roughness:.4}),n.pave(["#b4634a","#a85a43","#bd6f54","#9f523d"],"rgba(255,240,220,.6)",{bw:24,bh:16,dots:["#e0782a","#d9a02b","#b8402a"]}),n.curb("#e8dcc6"),n.lamps(24,"#c8202f","#ffffff","YSU");let s=[["#9c4a38","#f0e4cf","#486a80",4,1],["#b05c46","#f3e8d4","#40617a",3,1],["#dccfb4","#fff8ea","#4f7488",4,0,1]].map(([h,v,x,f,d,g])=>n.face({wall:h,trim:v,glass:x,n:f,brick:d,arch:g,stone:!d,band:1})),r=[],a=[];n.o={near:3,gap:24,a:"#0f5c3b",b:"#ffffff",names:["Jones Hall",["Stambaugh","Stadium"],["Butler Institute","of American Art"],["Stambaugh","Auditorium"],["Lanterman\u2019s Mill","Mill Creek Park"]]},n.mark(-1,.06,32,26,()=>[z(28,9,11,0,4.5,-2,"#c9b48e"),Ni(9,5,11,9,-7,"#c9b48e"),z(28.6,2.6,8,0,9.9,-2.6,"#4d555b"),...yt(8,3.3,h=>[...Sn(h,6.6,3.55,1.2,1.9),...Sn(h,2.8,3.55,1.2,1.9)]),z(6,21,6,0,10.5,1.8,"#d8c49e"),...En(0,.3,4.9,1.4,3,"#4a3024"),...fc(0,16.6,4.85,1.6),...yt(4,1.8,h=>[z(.9,1.4,6.2,h,21.6,1.8,"#d8c49e")]),fe(.06,.06,6,0,25,1.8,"#d8d2c4"),z(2.2,1.3,.06,1.2,27,1.8,"#c8202f")]),n.mark(1,.24,48,30,()=>[...yt(9,0,(h,v)=>[z(44,.7,1.4,0,1+v*.95,1-v*1.4,v%2?"#c8202f":"#dfe3e6")]),z(44,5,3,0,12,-13,"#7d8790"),...yt(8,5.2,h=>Sn(h,12,-11.4,3.6,2.2)),...xr(-20,2,20),...xr(20,2,20),...yt(60,.7,(h,v)=>[ot(.34,h,2.2+v*7%8*.95,.8-v*7%8*1.4,["#c8202f","#ffffff","#2b2f36","#e0a83a"][v%4])]),z(44,1.2,.3,0,.6,2.4,"#c8202f")],["GO GUINS",16,15.7,-11.4,"#c8202f","#ffffff"]),n.mark(-1,.33,32,25,()=>[z(28,9,10,0,4.5,-2,"#f2eee4"),z(29,.9,11,0,9.3,-2,"#ffffff"),z(12,1.4,11,0,10.4,-2,"#f2eee4"),...yt(3,3.6,h=>En(h,.8,3.1,1.35,4,"#3d4a55")),...yt(4,3.6,h=>ks(h,7.2,3.6,.8,.34,"#ffffff")),...[-10,10].flatMap(h=>[...En(h,2,3.1,1.3,3,"#d8d2c4"),ot(.45,h,5,3.4,"#b9b2a4"),fe(.6,.8,2.4,h,3.2,3.4,"#b9b2a4")]),...Fa(13,6,3,"#e6e0d2")],["ART MUSEUM",9,8.2,3.2,"#f2eee4","#4a4238"]),n.mark(1,.62,34,26,()=>[z(28,12,14,0,6,-4,"#d6c6a4"),...Fa(20,8,6,"#e9dec6"),...yt(8,2.5,h=>ks(h,8.4,5.4,1.7,.55)),z(20,1.4,3.6,0,10.8,4.6,"#efe5cd"),Ni(20.6,3.6,3.8,11.5,2.8,"#e4d7b9"),...yt(4,4.6,h=>Sn(h,4.6,3.05,1.7,5,"#6b3f27"))]),n.mark(-1,.74,26,23,h=>(n.mill=h,[z(9,9,8,1,6,0,"#8d4a2f"),Ni(10,4,9,10.5,-4.5,"#5b4a3d"),z(9.6,3,8.6,1,1.5,0,"#8f8a80"),...Sn(-1,8,4.05,1.1,1.5),...Sn(3,8,4.05,1.1,1.5),...Sn(1,4.8,4.05,1.4,1.8),Nt(3,10,.6,-2,"#77736b","#a19b90",.6),Nt(2.4,-11,.4,3,"#77736b","#a19b90",.6),z(12,.3,4,-5,.1,3,"#6fa9bb"),z(5,7,.5,9,3.2,-4,"#d6edf3")]),null,0);let o=()=>{let h=[-.7,.7].map(v=>je(new en(3.3,.24,6,24),0,0,v,"#5a3d2a"));for(let v=0;v<12;v++)h.push(z(.16,6.8,.16,0,0,0,"#6b4a33",x=>x.rotateZ(v*We/6)),z(.7,.1,1.5,0,0,0,"#7a5539",x=>{x.translate(0,3.3,0),x.rotateZ(v*We/6)}));return h};{let h=[],v=[];for(let x of[-1,1]){let f=x*58,d=(e+t)/2;h.push(z(36,13,54,f,0,d,"#6a4438"),...[0,1,2,3].map(g=>z(36.4,3,7,f,7.6,d-20+g*13,"#4c3a35")),z(.4,3,50,f-x*18.1,3,d,"#ffb45a"));for(let g=0;g<4;g++){let y=d-20+g*13;h.push(fe(1.3,1.8,32,f-x*12,10,y,g%2?"#8a4a3a":"#59524e"),fe(1.36,1.36,1.4,f-x*12,25,y,"#efe0c8")),v.push([f-x*12,27,y])}}n.solid(h),n.smoke(v,"#efe6de",2.2,24)}let l=[];n.movers([1,3,4,6,9].map(h=>pn(0,0,h)),{n:8,x:[-6.6,6.6],wide:.5,v:1.5,both:1,bob:1}),n.birds(12,"#3c4148",{y:14});for(let h of[-1,1])for(let v=26;v>-ye+34;){let x=v>e-4&&v<t+52?0:n.land(h,v);if(x){v-=x+4;continue}let f=20+lt()*14,d=v-f/2;if(v>e-4&&d-f/2<t+4){if(v=v>t+4&&v-12>t+4?t+3:e-6,d>t)continue;continue}let g=8+lt()*8,y=h*(24+lt()*4);n.block(gi(s),f,g,14,y,d),r.push(z(15,.6,f+1,y,g+.3,d,"#f0e4cf"),je(new jt(.01,8.6,4,4,1),y,g+2.6,d,"#5b6268",_=>{_.rotateY(We/4),_.scale(1.2,1,(f+1)/12.2)}),z(1.2,4.2,5,y-h*7.4,2.1,d,"#f0e4cf"),z(.2,3,2.2,y-h*8.05,1.5,d,"#5a3a28"));for(let _ of[-1.9,1.9])r.push(fe(.25,.28,4,y-h*8.8,2,d+_,"#fff8ea"));r.push(z(2.6,.5,5.4,y-h*8.2,4.4,d,"#fff8ea"));for(let _=0;_<f;_+=8)a.push([h*(9.6+lt()*3),v-_-2,.95+lt()*.5]);lt()<.5&&l.push([h*13.2,3.4,v-4]),lt()<.5&&r.push(...[0,1,2,3].flatMap(_=>[Nt(.5,h*(11+_*.7),.2,v-f-1-_*.8,"#c0692a","#e8a03c",.5)])),lt()<.5&&r.push(z(1.8,.1,.55,h*8.6,.55,d,"#a8703f"),z(1.8,.5,.08,h*8.6,.95,d-.3,"#a8703f"),z(.12,.55,.5,h*8.6-.7,.27,d,"#2f3338"),z(.12,.55,.5,h*8.6+.7,.27,d,"#2f3338")),lt()<.6&&tu(1.2).forEach(_=>{_.rotateY(h*-.9),_.translate(h*7.6,0,v-5),r.push(_)}),v-=f+7}let u="#8f2f2a";for(let h of[-1,1]){let v=h*4.9;r.push(z(.5,.9,t-e+8,v,.3,(e+t)/2,u),z(.4,.4,t-e,v,7.4,(e+t)/2,u));for(let x=t,f=0;x>=e-.1;x-=(t-e)/10,f++)r.push(z(.35,7.4,.35,v,3.7,x,u)),x>e+2&&r.push(z(.24,11.1,.24,v,3.8,x-(t-e)/20,"#a63d33",d=>d.rotateX((f%2?1:-1)*.86))),h>0&&r.push(z(10,.35,.35,0,7.4,x,u))}n.mill&&n.spin(o(),-19,3.4,n.mill+5.2,-.7,"z",We/2),n.shops([["Brier Hill Pizza","#a82a2a","#fff4e0"],["Free Coffee","#3b2a20","#fff4e0"],["Cookie Table","#f2c14e","#4a2a12"],["Library","#22333f","#ffffff"],["Pierogi Today","#245a46","#fff4e0"],["The Bible Talks","#1c1600","#ffc400"]],l),l.forEach(([h,,v])=>r.push(fe(.07,.07,3.4,h-1.6,1.7,v,"#2f3338",null,6),fe(.07,.07,3.4,h+1.6,1.7,v,"#2f3338",null,6))),r.push(z(11,.6,t-e+6,0,-.36,(e+t)/2,"#6f6a63")),n.flush(s),n.solid(r),n.trees([Na("#b8471f","#f0a03a","#5d4433"),Na("#a83224","#e8652e","#5d4433"),Na("#c98a1e","#ffd35c","#5d4433")],a);let c=-ye-18,p=n.face({wall:"#6d97a6",trim:"#dfeaec",glass:"#33596b",n:5,band:1}),m=[z(15,14,16,-22,7,c-6,"#a5523c"),z(15,14,16,22,7,c-6,"#a5523c"),z(62,.8,18,0,14.3,c-6,"#f0e4cf"),z(12,.5,7,0,4.7,c+4,"#f0e4cf"),z(5,3.8,.3,0,1.9,c+2.2,"#ffe2a0"),z(.14,3.8,.4,0,1.9,c+2.25,"#3a4a52")];for(let h of[-5.4,5.4])m.push(fe(.3,.3,4.6,h,2.3,c+7,"#fff8ea"));for(let h of[-22,22])for(let v=0;v<12;v++)m.push(z(3,2.5,.2,h-4.5+v%3*4.5,2.6+Math.floor(v/3)*3.3,c+2.05,"#4f7488"));n.block(p,16,14,30,0,c-6,9),n.flush([p]),n.solid(m),n.sign("WILLIAMSON",17,0,12.4,c+2.3,"#c8202f","#ffffff"),n.sign(["TBT  \xB7  ROOM 2212","MONDAY 3:55"],9.5,0,5.9,c+7.6,"#1c1600","#ffc400",{h:230}),n.plane(80,34,0,-ye-12,.03,"#d9cbb2"),n.trees([Na("#b8471f","#f0a03a","#5d4433")],[[-12,-ye-6,1.1],[12,-ye-6,1.1]])}},byo:{name:"Bulawayo",goal:"Carry Bibles to church before the Sunday service at 9:00.",clock:[8,48,"AM"],made:"You made it to church",late:"You slipped in during the first song",friend:()=>"\u201CSalibonani!\u201D A Bible for a friend",friends:"Bibles handed out",fall:["#a07ad6",.08],skins:["#8a5a3c","#6d432c","#5e3b28","#7a4c32"],verses:[["Go therefore and make ___ of all nations",["maps","disciples","money"],1,"Matthew 28:19"],["Declare his ___ among the nations",["rules","travels","glory"],2,"Psalm 96:3"]],sky:["#3f97d6","#fbe3bd"],sun:["#ffe6b8",2.3,-10],amb:["#fff6e6","#d08a58",1.65],low:["pots","fruit","bench"],tall:["crowd","stall","kombi"],things:{pots:St(1,()=>[...Da(-.6,0),...Da(.1,.15,1.15,"#a4532f"),...Da(.75,-.05,.9,"#c0764a")]),fruit:St(1,()=>[...Ua(-.45,0,"#b98350","#f08a24"),...Ua(.45,.05,"#b98350","#d8392b")]),bench:St(1,hc),crowd:St(0,Ia(["#8a5a3c","#6d432c","#5e3b28","#7a4c32"])),stall:St(0,La("#2c7a4b","#ffd34a","#2c7a4b",[...Array(10)].map((n,e)=>ot(.15,-.65+e%5*.32,1.44,e<5?.3:-.05,e%2?"#f08a24":"#d8392b")))),kombi:St(0,cc),over:St(0,su(["#e0a82a","#2f6fb0","#c0392b"]))},build(n){n.plane(400,ye+500,0,-ye/2,-.06,"#c98a55"),n.plane(36,ye+60,0,-ye/2+40,-.02,"#8d837b"),n.pave(["#d8b794","#cfa985","#e0c2a0","#d3b08b"],"rgba(255,247,234,.7)",{bw:48,bh:48,dots:["#a07ad6","#8a63c4","#b996e6"]}),n.curb("#f3e8d4"),n.lamps(32,"#1f7a4a","#ffe08a","BULAWAYO");let e=[["#f0dfba","#fffaf0","#5a7f8c",4,1],["#e3b47c","#fff4e0","#4f7482",4],["#c9785a","#fff0dc","#4f7482",3],["#d8d9c4","#ffffff","#54808c",4,1]].map(([h,v,x,f,d])=>n.face({wall:h,trim:v,glass:x,n:f,arch:d,band:1})),t=[z(8,.16,ye+40,-22,.03,-ye/2+40,"#c47a4a"),z(8,.16,ye+40,22,.03,-ye/2+40,"#c47a4a")],i=[];n.o={near:7,gap:32,a:"#0f5c3b",b:"#ffffff",names:[["Siyalemukela","City Hall"],["Izitimela","Railway Museum"],["KoBulawayo","Old Bulawayo"],["Imakethe","Market"],["Amatshe eMatobo","Matobo Hills"]]},n.mark(-1,.06,40,34,()=>[z(34,8,11,0,4,-2,"#f3ead6"),z(35,.8,12,0,8.2,-2,"#ffffff"),...Fa(13,7.6,4,"#e6dac0"),...yt(6,2.1,h=>ks(h,6.6,5,1.2,.42,"#ffffff")),z(13,1.1,3,0,8.2,4.4,"#ffffff"),Ni(13,2.4,3,8.7,2.9,"#f3ead6"),...yt(10,3.3,h=>Math.abs(h)>6.6?[...Sn(h,5.8,3.55,1.1,1.7),...Sn(h,2.4,3.55,1.1,1.7)]:[]),z(5,13,5,0,14,-1,"#f3ead6"),...fc(0,17.6,1.55,1.5),z(5.8,.6,5.8,0,20.6,-1,"#ffffff"),...[-1,1].flatMap(h=>[-1,1].flatMap(v=>ks(h*1.7,3,-1+v*1.7,20.8,.28,"#ffffff"))),z(4.6,.5,4.6,0,24,-1,"#ffffff"),Fi(1.9,0,24.2,-1,"#3f7a5a",1.2)],["CITY HALL",7,8.25,6,"#ffffff","#7a3b26"]),n.mark(1,.2,40,27,h=>{n.engine=h;let v=[];for(let x=0;x<6;x++)v.push(fe(x<4?1.15:.7,x<4?1.15:.7,.3,-8+x*2.5,x<4?1.35:.9,1.7,"#a82a2a",f=>f.rotateX(We/2),22),fe(.3,.3,.4,-8+x*2.5,x<4?1.35:.9,1.75,"#e8e2d2",f=>f.rotateX(We/2)));return[z(40,.3,5,0,.1,0,"#8f8273"),...[-1,1].map(x=>z(40,.2,.2,0,.4,x*1.5,"#5a5a5e")),...v,z(8,.25,.2,-4.3,1.35,1.95,"#d8d2c4"),fe(1.6,1.6,13,1,3.5,0,"#23282b",x=>x.rotateZ(We/2),24),...yt(5,2.8,x=>[fe(1.65,1.65,.18,x+1,3.5,0,"#c9a24a",f=>f.rotateZ(We/2),24)]),fe(1.35,1.35,.3,7.6,3.5,0,"#3a4146",x=>x.rotateZ(We/2),24),fe(.62,.5,1.6,5.8,5.6,0,"#23282b"),Fi(.8,2,5,0,"#c9a24a"),Fi(.7,-1,5,0,"#c9a24a"),z(4.6,4.4,3.6,-7.4,4,0,"#2c6b4a"),z(5.2,.3,4.2,-7.4,6.3,0,"#23282b"),...Sn(-7.4,4.9,1.85,1.6,1.2),ot(.4,8,4.6,0,"#fff1b8"),z(7,3,3.4,-14.2,2.8,0,"#2c6b4a"),z(6,.8,2.6,-14.2,4.5,0,"#1c1c1e"),z(1.4,1,3.4,8.6,.9,0,"#a82a2a")]},null,0),n.mark(1,.4,38,30,()=>[is(36,18,"#d49a66"),...[[-10,0,1],[0,-2,1.25],[10,1,1]].flatMap(([h,v,x],f)=>[fe(3.4*x,3.4*x,3.2,h,1.6,v,"#f7efe0",null,28),...Array.from({length:22},(d,g)=>{let y=g/22*We*2,_=[["#2f6fb0","#e0a82a","#c0392b"],["#c0392b","#2c7a4b","#e0a82a"],["#2c7a4b","#2f6fb0","#c0392b"]][f][g%3];return[z(.72,.72,.1,0,0,0,_,w=>{w.rotateZ(We/4),w.translate(0,1.75,3.42*x),w.rotateY(y),w.translate(h,0,v)}),z(.95*x,.22,.1,0,0,0,"#241c18",w=>{w.translate(0,.5,3.42*x),w.rotateY(y),w.translate(h,0,v)})]}).flat(),je(new Kt(4.5*x,3.4*x,24),h,3.2+1.7*x,v,"#a8824e",null,"#d2ad72"),z(1.3,2.3,.3,h,1.2,v+3.4*x,"#4a2e20")]),...[-16,-5,5,16].flatMap(h=>uc(h,6)),...pn(-4,6.5,0,["#5e3b28"]),...pn(5.6,7,6,["#6d432c"])]),n.mark(-1,.52,40,26,()=>[is(38,14,"#d49a66"),...yt(6,6,(h,v)=>[z(4.4,.9,1.8,h,.7,2,"#a8743f"),...[-2,2].flatMap(x=>[fe(.06,.06,3,h+x,1.5,3,"#6a4a30",null,6),fe(.06,.06,3.4,h+x,1.7,.4,"#6a4a30",null,6)]),z(5,.1,3.6,h,3.3,1.8,["#c0392b","#e0a82a","#2f6fb0","#2c7a4b","#d8683a","#7d4a9c"][v],x=>x.rotateX(.12)),...yt(9,.45,(x,f)=>[ot(.24,h+x,1.3,2.3+f%2*.4,["#f08a24","#58905a","#d8392b","#f2d03c","#8a4a9c","#c98a3f"][v])]),...pn(h+.4,.4,v*2+1,["#8a5a3c","#6d432c","#5e3b28"])])],["FRESH MARKET",11,5,3,"#2c7a4b","#fff4d0"]),n.mark(1,.72,34,34,()=>[Nt(8,-4,2.4,-3,"#8f8273","#b3a796",.8),Nt(6,7,1.8,-2,"#978a7a","#b8ac9a",.8),Nt(4.6,-3,9.6,-3,"#9c8f7e","#c0b4a2",.72),Nt(3,-1.6,14.4,-3,"#8f8273","#bdb1a0",1.1),Nt(2.2,-2.4,19,-3,"#9c8f7e","#c9beac",.8),Nt(3,8,7.4,-2,"#8f8273","#bdb1a0",1.2),...[-13,-9,3,12].flatMap((h,v)=>uc(h,5+v%2*2)),Nt(1.6,13,.6,4,"#6f7d45","#96a35c")]);{let h=[],v=[[0,7],[.3,5.6],[.6,4.7],[.78,4.6],[1,5]].map(([f,d])=>new _e(d*1.7,f*34)),x=[];for(let f of[.3,.34,.38,.8]){let d=-ye*f,g=-78;h.push(je(new mi(v,30),g,0,d,"#cfc6b6",null,"#ebe4d6"));for(let y=0;y<1;y++)x.push([g,34,d])}n.solid(h),n.smoke(x,"#ffffff",5,26)}let s=[],r=["#8a5a3c","#6d432c","#5e3b28","#7a4c32"];n.movers([0,2,5,7,9].map(h=>pn(0,0,h,r)),{n:7,x:[-20,20,-19,19.4],wide:1.6,v:1.4,both:1,bob:1}),n.movers([cc(),n.car(0,0,"#3d6fa3"),n.car(0,0,"#e9e6de")],{n:4,x:[-11.6,11.6],v:10,flip:-1}),n.birds(12,"#4a3a34",{y:14});for(let h of[-1,1]){for(let v=28;v>-ye+34;){let x=n.land(h,v);if(x){v-=x;continue}let f=14+lt()*12,d=v-f/2;if(lt()<.14){let w="#a39a8c",M=h*33;t.push(Nt(4.6,M,2,d,"#8f8577",w,.7),Nt(3.2,M+1.4,6,d+.6,"#978d7f","#b5ab9b",.85),Nt(2.1,M+.6,9.6,d,"#8f8577","#bdb3a3",1.1),Nt(2.6,M-h*5.4,1.4,d+4.5,"#8f8577",w,.8)),v-=16;continue}let g=5.6+lt()*5.8,y=h*33,_=gi(["#a8452f","#3f7a5a","#7d5a48","#b5633a"]);n.block(gi(e),f,g,13,y,d),t.push(z(13.8,.9,f+.4,y,g+.3,d,"#fffaf0")),t.push(z(4.6,.16,f,h*24.4,3.7,d,_,w=>w.rotateZ(h*-.16)),z(.1,.3,f,h*22.2,3.3,d,"#fffaf0"));for(let w=1;w<f;w+=3.2)t.push(fe(.1,.12,3.3,h*22.4,1.65,v-w,"#fffaf0",null,8));s.push([h*20.4,4.6,d+1]),lt()<.4&&t.push(...uc(0,0).map(w=>w.translate(h*18.8,0,d+4))),lt()<.35?cc().forEach(w=>{w.translate(h*14.4,0,d),t.push(w)}):lt()<.4&&t.push(...n.car(h*14.4,d,gi(Oa))),v-=f+1.2}for(let v=14;v>-ye+20;v-=13){let x=v-(h>0?6:0);n.marks.some(f=>f.s===h&&f.done&&x<f.z+46&&x>f.z-f.w)||i.push([h*(8.4+lt()*.9),x,1.25])}}n.engine&&n.smoke([[20,6.6,n.engine+5.8]],"#f4f0ea",.9,11),n.shops([["Isitshwala lenyama","#7a3b26","#ffe9c8"],["Umbila \xB7 Mealies","#2c7a4b","#ffe08a"],["Isitolo \xB7 Shop","#1f3a63","#ffffff"],["Isinkwa \xB7 Bakery","#f2c14e","#4a2a12"],["Izingwalo \xB7 Books","#5c2f6e","#ffe9ff"],["Salibonani","#a82a2a","#fff4e0"],["Itiye \xB7 Tea Room","#f3ead6","#2c6b4a"]],s),n.flush(e),n.solid(t);let a=(h,v)=>[Ba(3.4,.3,"#6a5344"),...[.4,1.7,2.9,4.2,5.4].map(x=>vr(x,3.6,2.6,"#6a5344")),...[[0,5.6,0,1.7],[1.7,5,.3,1.35],[-1.6,5.1,.7,1.4],[.3,5,-1.8,1.4],[-.4,4.9,1.8,1.3],[1.3,5.5,-1.1,1.1]].map(([x,f,d,g])=>Nt(g,x,f,d,h,v,.68))];n.trees([a("#7a55bd","#b796ee"),a("#6c49ad","#a583e0")],i);let o=[];for(let h=0;h<9;h++)o.push(Nt(40+h*17%34,-230+h*58,-6,-ye-190-h*37%60,"#a58f7d","#c9b09a",.75));let l=n.add(new ht(tn(o),new Ot({vertexColors:!0,fog:!1,roughness:1})));l.castShadow=!1;let u=-ye-20,c=n.face({wall:"#a8573f",trim:"#fff4e0",glass:"#e8b04a",n:4,brick:1,arch:1}),p=new Rn;p.moveTo(-8,0),p.lineTo(8,0),p.lineTo(8,8),p.lineTo(0,15),p.lineTo(-8,8);let m=[je(new Di(p,{depth:22,bevelEnabled:!1}),0,0,u-22,"#f6e9cf")];for(let h of[-1,1])m.push(z(11.6,.4,23.4,h*4.4,11.6,u-11,"#a8452f",v=>v.rotateZ(h*-.719))),m.push(z(1.1,9,1.1,h*7.6,4.5,u+.3,"#a8573f")),m.push(je(new jt(1.05,1.05,.3,24,1),h*4.8,5.2,u+.05,"#e8b04a",v=>v.rotateX(We/2)),z(2.1,3.2,.3,h*4.8,3.6,u+.05,"#e8b04a"));m.push(z(4,4.6,.4,0,2.3,u+.1,"#6b3f27"),fe(2,2,.4,0,4.6,u+.1,"#6b3f27",h=>h.rotateX(We/2)),z(.12,6.4,.5,0,3.2,u+.12,"#e8b04a"),z(.5,4.4,.5,0,16.6,u-.5,"#fffaf0"),z(2.6,.5,.5,0,17.2,u-.5,"#fffaf0"),fe(1.3,1.3,.3,0,10.6,u+.05,"#4f8fa8",h=>h.rotateX(We/2),28)),n.solid(m),n.sign("ISONTO \xB7 SUNDAY 9:00",7.4,0,8,u+.32,"#1f7a4a","#ffffff"),n.plane(70,40,0,-ye-16,.03,"#d9a673"),n.trees([a("#7a55bd","#b796ee")],[[-13,-ye-11,1.3],[13,-ye-11,1.3]])}},leb:{name:"Lebanon",goal:"Bring friends to dinner and Bible study by 7:00.",clock:[6,48,"PM"],made:"You made it to dinner",late:"They saved you a plate",friend:()=>"\u201CAhla w sahla!\u201D Come to dinner",friends:"Friends you brought",skins:["#d9a27c","#c98f68","#e6b592"],fall:["#e8558f",.07],verses:[["The righteous grow like a cedar in ___",["Lebanon","Ohio","Egypt"],0,"Psalm 92:12"],["Jesus went to the district of Tyre and ___",["Rome","Akron","Sidon"],2,"Matthew 15:21"]],sky:["#4a7fb8","#ffc890"],sun:["#ffc68a",2.5,12],amb:["#fff0e2","#c98f78",1.6],low:["cafe","fruit","pots"],tall:["crowd","kaak","crowd"],things:{cafe:St(1,r_),fruit:St(1,()=>[...Ua(-.45,0,"#b98350","#e8c02a"),...Ua(.45,.05,"#b98350","#f08a24")]),pots:St(1,()=>[-.6,.1,.75].flatMap((n,e)=>[...Da(n,e%2*.15,.9,"#4f86a8"),...[0,1,2].map(t=>ot(.13,n+(t-1)*.12,.72,e%2*.15,t%2?"#e8558f":"#58905a"))])),crowd:St(0,Ia(["#d9a27c","#c98f68","#e6b592"])),over:St(0,su(["#fbf8f0","#d43f7d","#2f7f9a"])),kaak:St(0,La("#2f7f9a","#fff7ea","#2f9ab0",[...Array(4)].map((n,e)=>je(new en(.17,.065,8,16),-.55+e*.37,1.52,.35,"#c98a3f"))))},build(n){n.right=0,n.plane(170,ye+500,-76.6,-ye/2,-.06,"#d9c39a");let e=ss(256,256,g=>{let y=g.createLinearGradient(0,0,0,256);y.addColorStop(0,"#2f86a8"),y.addColorStop(.5,"#3b98b5"),y.addColorStop(1,"#2f86a8"),g.fillStyle=y,g.fillRect(0,0,256,256);for(let _=0;_<40;_++){g.strokeStyle=_%3?"rgba(255,255,255,.22)":"rgba(255,205,150,.5)",g.lineWidth=3;let w=_*71%256,M=_*41%256;g.beginPath(),g.moveTo(w,M),g.quadraticCurveTo(w+16,M-7,w+34,M),g.stroke()}},!0);e.repeat.set(40,110),n.water=n.plane(560,ye+700,288,-ye/2-60,-4,e,{roughness:.35}),n.pave(["#e8d9bd","#dfcdae","#f0e4cc","#c98a6a"],"rgba(255,255,255,.75)",{bw:32,bh:32}),n.curb("#fff8ea"),n.plane(18,ye+60,-13.6,-ye/2+40,-.02,"#87868a"),n.lamps(24,"#2f7f9a","#ffffff","\u0628\u064A\u0631\u0648\u062A  BEIRUT");let t=[["#ecd9b0","#fffaf0","#57808f",4,"#3f7f8c"],["#f3e6cc","#d8b98a","#4f7482",3,"#4f8a5e"],["#e0c496","#fff4e0","#57808f",4,"#a8553f"],["#f0cfae","#fffaf0","#4f7482",3,"#3f6f9c"]].map(([g,y,_,w,M])=>n.face({wall:g,trim:y,glass:_,n:w,shut:M,stone:1,arch:1})),i=[z(5,.16,ye+40,-25,.03,-ye/2+40,"#e8d9bd"),z(1.6,4.6,ye+120,7.6,-2.25,-ye/2+20,"#e3cda3"),z(.1,.1,ye+100,7.9,1.12,-ye/2+20,"#f7fbfb"),z(.07,.07,ye+100,7.9,.62,-ye/2+20,"#f7fbfb")],s=[],r=[],a=[];for(let g=60;g>-ye-50;g-=3)i.push(fe(.05,.05,1.1,7.9,.58,g,"#f7fbfb",null,6));n.o={near:5,gap:24,a:"#1f4f8f",b:"#ffffff",names:[["\u0627\u0644\u0645\u0646\u0627\u0631\u0629","Manara"],["\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u0644\u0627\u0647\u064A","Luna Park"],["\u0643\u0646\u064A\u0633\u0629","\xC9glise"],["\u0622\u062B\u0627\u0631 \u0631\u0648\u0645\u0627\u0646\u064A\u0629","Ruines romaines"],["\u0643\u0648\u0631\u0646\u064A\u0634 \u0628\u064A\u0631\u0648\u062A","Corniche Beyrouth"]]};for(let g of[.3,.74])n.guide(["\u0627\u0644\u0631\u0648\u0634\u0629","Raouch\xE9"],1,-ye*g+62);n.mark(-1,.07,22,32,()=>[is(20,14,"#e8d9bd"),...yt(8,0,(g,y)=>[fe(2.3-(y+1)*.13,2.3-y*.13,3.4,0,1.7+y*3.4,0,y%2?"#2b2f36":"#fbf8f0",null,28)]),fe(2.1,1.8,.6,0,27.5,0,"#2b2f36"),fe(1,1,2.2,0,28.8,0,"#ffe9a0"),Fi(1.3,0,29.9,0,"#c0392b"),z(1.2,2.2,.3,0,1.2,2.3,"#2f7f9a"),z(7,3.4,5,7,1.7,-1,"#ecd9b0"),z(7.6,.4,5.6,7,3.5,-1,"#c4553a")]),n.mark(-1,.26,34,30,g=>(n.ferris=g,[is(24,16,"#e3cda3"),...[-1,1].flatMap(y=>[fe(.22,.32,18,y*3.4,8,-.9,"#fbf8f0",_=>_.rotateZ(y*.4),10)]),...yt(4,5,(y,_)=>[fe(1.4,1.4,1.8,y,.9,5,["#c0392b","#2f7f9a","#e0a82a","#58905a"][_],null,12),je(new Kt(1.9,1.6,12),y,2.8,5,"#fbf8f0")])]),null,We/2),n.mark(-1,.46,32,31,()=>[z(20,11,13,2,5.5,-2,"#ecd9b0"),Ni(20,5,14,11,-8,"#c4553a"),...En(2,.3,4.6,1.8,4,"#5a3a28"),...[-5,9].flatMap(g=>En(g,3,4.6,.9,3,"#6fa0b8")),fe(2,2,.3,2,10.6,4.6,"#6fa0b8",g=>g.rotateX(We/2),24),z(5.4,22,5.4,-11,11,1,"#f3e6cc"),...En(-11,15.4,3.75,1.1,2.8,"#4a3a30"),ot(.8,-11,17,3.7,"#c9a24a",g=>g.scale(1,1.2,1)),je(new Kt(4,5,4),-11,24.5,1,"#c4553a",g=>g.rotateY(We/4)),z(.25,2.6,.25,-11,28,1,"#fbf8f0"),z(1.6,.25,.25,-11,28.4,1,"#fbf8f0")]),n.mark(-1,.62,34,30,()=>[is(32,16,"#d9c39a"),...yt(6,4,g=>ks(g,13,0,1,.95,"#e6cd9c")),z(22.6,1.6,2.6,0,14.6,0,"#e6cd9c"),z(23.4,.7,3.2,0,15.7,0,"#f0dcb2"),z(26,1,5,0,.5,0,"#d9bd88"),...[[-13,5,.4],[-7,7,0],[9,6,.9]].flatMap(([g,y,_])=>[fe(.9,.9,2.4,g,.9,y,"#e0c692",w=>{w.rotateZ(We/2),w.rotateY(_)}),Nt(.8,g+2,.4,y+1,"#cbb079","#e6cd9c",.7)])]),n.mark(-1,.8,30,28,()=>[is(30,15,"#e8d9bd"),...yt(5,5.6,(g,y)=>[fe(1,1,.1,g,.95,3,"#fbf8f0",null,18),fe(.07,.07,.9,g,.5,3,"#3a4a52"),...[-1,1].flatMap(_=>pn(g+_*1.5,3,y*2+(_+1),["#d9a27c","#c98f68","#e6b592"])),fe(.05,.05,3.4,g,1.7,3,"#8b8f96"),...ru(3.5,y%2?"#c0392b":"#2f7f9a","#fff7ea",2.1).map(_=>_.translate(g,0,3)),fe(.12,.16,.32,g+.3,1.15,3.2,"#c9a24a")]),z(26,7,7,0,3.5,-4,"#f0cfae"),z(27,.5,8,0,7.1,-4,"#c4553a"),...yt(5,5,g=>En(g,.4,-.4,1.4,2.4,"#ffdf9a"))],["\u0642\u0647\u0648\u0629  CAFE",8,5.6,-.3,"#5a3323","#ffe9c8"]);let o=[],l=["#d9a27c","#c98f68","#e6b592"];n.movers([0,3,4,7].map(g=>pn(0,0,g,l)),{n:5,x:[5.1],wide:.3,v:1.5,both:1,bob:1}),n.movers([2,5,9].map(g=>pn(0,0,g,l)),{n:6,x:[-24.4],wide:1.4,v:1.4,both:1,bob:1}),n.movers([n.car(0,0,"#c0392b"),n.car(0,0,"#e9e6de"),n.car(0,0,"#e0a82a")],{n:4,x:[-10.4,-14.8],v:11,both:1}),n.birds(18,"#ffffff",{y:11,x:16,r:13});for(let g=0;g<16;g++){let y=-34-g*57,_=pn(0,0,g*3+1,l);_.forEach(w=>{w.rotateY(We/2),w.translate(7.1,0,y)}),i.push(..._,fe(.02,.04,5,9.2,2.6,y,"#6a4a30",w=>w.rotateZ(-.95),6),fe(.3,.24,.5,6.9,.25,y+.9,g%2?"#2f7f9a":"#e0a82a",null,12))}for(let g=28;g>-ye+34;){let y=n.land(-1,g);if(y){g-=y;continue}let _=12+lt()*9,w=8+lt()*10,M=g-_/2,E=-35;if(lt()<.12){r.push([-31,M,1.5],[-37,M-5,1.8]),g-=14;continue}n.block(gi(t),_,w,13,E,M,10),i.push(z(14,.4,_+.8,E,w+.2,M,"#fff4e0"),je(new jt(.01,9.4,3.4,4,1),E,w+2.1,M,"#c4553a",R=>{R.rotateY(We/4),R.scale(1.06,1,(_+.8)/13.3)},"#e07a50"));for(let R=3.6;R<w-2;R+=3.2)if(lt()<.75){let b=_*.4,S=M+(lt()-.5)*_*.4;i.push(z(1.5,.16,b,-27.8,R,S,"#fff4e0"),z(.06,.06,b,-27.1,R+.85,S,"#3a4a52"));for(let L=0;L<=b;L+=.5)i.push(fe(.02,.02,.85,-27.1,R+.42,S-b/2+L,"#3a4a52",null,4));if(lt()<.6)for(let L=0;L<4;L++)a.push(Nt(.42,-27.1,R+.1-L*.2,S-1+L*.6,"#d43f7d","#f58ab5"))}o.push([-25.4,4.6,M+1]),lt()<.4&&i.push(...n.car(-20,M,gi(Oa))),g-=_+(lt()<.3?3:.6)}for(let g=4;g>-ye+20;g-=20)s.push([6.3,g,1.05],[-6.8,g-10,1]);let u=[],c=new Li(new Kn(0,0,0),new Kn(.15,3,0),new Kn(.7,6,0));u.push(je(new zn(c,12,.17,8),0,0,0,"#8d6b4c"));for(let g=0;g<11;g++){let y=g/11*We*2,_=new Qt(3,.75,8,2),w=_.attributes.position;for(let E=0;E<w.count;E++){let R=(w.getX(E)+1.5)/3,b=w.getY(E)*Math.sin(Math.min(1,R*1.1+.12)*We)*1.1;w.setXYZ(E,R*2.7,.75*Math.sin(R*2.3)-R*R*1.5-Math.abs(b)*.5,b)}_.rotateY(y);let M=_.clone();{let E=M.index.array;for(let R=0;R<E.length;R+=3){let b=E[R];E[R]=E[R+1],E[R+1]=b}}_.computeVertexNormals(),M.computeVertexNormals(),u.push(je(_,.7,6,0,g%2?"#4f9150":"#6aa850"),je(M,.7,6,0,"#3f7a45"))}u.push(ot(.3,.7,5.9,0,"#a8703f"));let p=[Ba(4.4,.3,"#6a5344"),...[[1.7,2.5],[2.7,2.2],[3.6,1.7],[4.4,1.15],[5,.6]].flatMap(([g,y],_)=>[0,1,2,3,4].map(w=>Nt(y*.62,Math.cos(w*1.26+_)*y*.6,g,Math.sin(w*1.26+_)*y*.6,"#2f5f45","#5a9068",.3)))];if(n.ferris){let g=[je(new en(10,.16,6,40),0,0,0,"#fbf8f0"),je(new en(7,.1,6,40),0,0,0,"#fbf8f0"),fe(.7,.7,1.4,0,0,0,"#c0392b",y=>y.rotateX(We/2))];for(let y=0;y<12;y++){let _=y*We/6;y<6&&g.push(z(20,.12,.12,0,0,0,"#fbf8f0",w=>w.rotateZ(_))),g.push(ot(.95,Math.cos(_)*10,Math.sin(_)*10,0,["#c0392b","#2f7f9a","#e0a82a","#58905a"][y%4]))}n.spin(g,-25,15.4,n.ferris,.25,"z",0)}n.shops([["\u0645\u0646\u0627\u0642\u064A\u0634  Manakish","#7a3b26","#ffe9c8"],["\u0643\u0639\u0643  Kaak","#e0a82a","#3a2412"],["\u0643\u0646\u0627\u0641\u0629  Knafeh","#d8683a","#fff4e0"],["\u0641\u0644\u0627\u0641\u0644  Falafel","#2c6b4a","#fff4e0"],["\u0643\u062A\u0628  Librairie","#1f3a63","#ffffff"],["\u0632\u0647\u0648\u0631  Fleurs","#a83a6e","#ffffff"]],o),n.flush(t),n.solid(i),n.solid(a),n.trees([u],s),r.length&&n.trees([p],r);let m=(g,y,_,w,M)=>{let E=new Rn;if(E.moveTo(-_,-8),E.lineTo(-_*1.02,w*.3),E.lineTo(-_*.86,w*.8),E.lineTo(-_*.4,w),E.lineTo(_*.5,w*.94),E.lineTo(_*.95,w*.7),E.lineTo(_,-8),M){let b=new ji;b.moveTo(-_*.34,-7),b.lineTo(-_*.32,w*.25),b.quadraticCurveTo(0,w*.62,_*.34,w*.22),b.lineTo(_*.36,-7),E.holes.push(b)}let R=new Di(E,{depth:_*.8,bevelEnabled:!0,bevelSize:1.4,bevelThickness:1.4,bevelSegments:3});return R.rotateY(-.75),[je(R,g,-4,y,"#c79a68",null,"#ecd6a4"),Nt(_*.55,g+_*.1,w-4,y+_*.3,"#6f9a55","#94b86c",.18)]};for(let g of[.3,.74])n.solid([...m(46,-ye*g-40,15,25,1),...m(74,-ye*g-62,8,21)]);let h=[];for(let g=0;g<9;g++){let y=40+g*53%90,_=-60-g*105;h.push(z(1.7,.8,5,y,-3.6,_,g%2?"#c0392b":"#2f7f9a"),z(1.75,.16,5.1,y,-3.15,_,"#fffaf0"),fe(.07,.07,5,y,-1,_,"#8d6b4c",null,6),je(new Kt(1.9,4,3),y,-.8,_+1,"#fffaf0",w=>w.scale(.08,1,1)))}n.solid(h);let v=[];for(let g=0;g<2;g++){let y=new Qt(620,1,90,1),_=y.attributes.position,w=_.count,M=new Float32Array(w*3),E=new $e(g?"#7f86ab":"#9a86a0"),R=new $e("#fff6f0");for(let b=0;b<w;b++){let S=_.getX(b),L=_.getY(b)>0,X=L?(g?74:44)+24*Math.sin(S*.021+g)+11*Math.sin(S*.067+g*2)+5*Math.sin(S*.17):-20;_.setY(b,X);let W=L&&g?.95:0,$=E.clone().lerp(R,W);M.set([$.r,$.g,$.b],b*3)}y.setAttribute("color",new Yt(M,3)),y.deleteAttribute("uv"),y.translate(-215,0,g?-ye-330:-ye-290),v.push(y)}n.add(new ht(tn(v),new Mn({vertexColors:!0,fog:!1})));let x=-ye-18,f=n.face({wall:"#ecd9b0",trim:"#fffaf0",glass:"#ffdf9a",n:4,stone:1,arch:1,shut:"#3f7f8c"}),d=[z(25,.5,13,-1,10.2,x-6,"#fff4e0"),je(new jt(.01,17,4.4,4,1),-1,12.6,x-6,"#c4553a",g=>{g.rotateY(We/4),g.scale(1.06,1,.56)},"#e07a50")];n.block(f,11,10,24,-1,x-6,10),n.flush([f]);for(let g of[-8,-3,2,7])d.push(fe(.28,.32,3.6,g,1.8,x+2.6,"#fffaf0"));d.push(z(17,.5,3.6,-.5,5.2,x+1.6,"#fff4e0"));for(let g of[-5.5,-.5,4.5])d.push(je(new en(2.4,.24,8,20,We),g,3.4,x+2.6,"#fffaf0",y=>y.scale(1,.7,1)));for(let g of[-1,1])d.push(z(3.4,.12,1.3,g*7.4,.95,x+9,"#fffaf0"),z(.12,.9,1,g*7.4-1.5,.45,x+9,"#8d6b4c"),z(.12,.9,1,g*7.4+1.5,.45,x+9,"#8d6b4c")),["#d8392b","#e8c02a","#58905a","#c98a3f","#f7f0dc"].forEach((y,_)=>d.push(fe(.26,.18,.12,g*7.4-1.2+_*.6,1.07,x+9+(_%2?.25:-.25),"#4f86a8"),ot(.2,g*7.4-1.2+_*.6,1.12,x+9+(_%2?.25:-.25),y,w=>w.scale(1,.55,1))));for(let g=0;g<=24;g++){let y=-12+g;d.push(ot(.13,y,5.9-Math.sin(g%8/8*We)*.8,x+7,"#fff1b8"))}n.solid(d),n.sign("\u0623\u0647\u0644\u0627\u064B \u0648\u0633\u0647\u0644\u0627\u064B",7,-.5,7.6,x+.1-.3,"#2f7f9a","#ffffff",{h:220}),n.plane(40,40,-8,-ye-16,.03,"#e3d2ae"),n.solid([z(24,4,60,18,-2.02,-ye-24,"#e3cda3")]),n.trees([p],[[-15,-ye-12,1.4]])}}};function au(n){dc=5;let e=rs[n],t=new Ft,i=a_(t);return e.build(i),e.staff||i.solid([z(6.4,.62,2.2,0,.31,-ye-4.3,"#d8c6a4"),z(6.4,1.25,1.1,0,.625,-ye-4.85,"#efe3cf")]),t.userData.water=i.water,t.userData.anim=i.anim,t}function mc(n){n.traverse(e=>{e.geometry&&e.geometry.dispose(),[].concat(e.material||[]).forEach(t=>{t!==_i&&(t.map&&t.map.dispose(),t.dispose())})})}var Wn=O,ou=.62,za=12,ka=66,lu=6.5,kt=(n,e,t)=>n+(e-n)*t,yr=(n,e,t)=>Math.max(e,Math.min(t,n)),Ln=Math.random,Hs=n=>n[Math.floor(Ln()*n.length)],Gn={bruce:{name:"Itai",food:"Steak",many:"steaks",fav:"Steak is",power:"Steak rush",does:"Top speed. Nothing can stop him."},olivia:{name:"Rose",food:"Pickles",many:"pickles",fav:"Pickles are",power:"Pickle leap",does:"One giant dance leap over everything."},caleb:{name:"Andrew",food:"Salad",many:"salads",fav:"Salad is",power:"Salad shield",does:"He runs like an Eagle and knocks it all away."},ashleigh:{name:"Jane",food:"Taco soup",many:"bowls",fav:"Taco soup is",power:"Soup\u2019s on",does:"Food flies to her, and the crowd joins in."}},cu=(n,e)=>{let t=new Cn(n,24,10,0,7,Math.PI/2,Math.PI/2);return t.scale(1,.85,1),pc(t,e)},c_={bruce:()=>{let n=(t,i)=>{let s=new Rn;return s.moveTo(-.1*t,-.52*t),s.bezierCurveTo(-.5*t,-.42*t,-.66*t,.1*t,-.5*t,.36*t),s.bezierCurveTo(-.36*t,.56*t,.3*t,.58*t,.5*t,.34*t),s.bezierCurveTo(.66*t,.1*t,.36*t,-.16*t,.16*t,-.4*t),s.quadraticCurveTo(.06*t,-.56*t,-.1*t,-.52*t),new Di(s,{depth:i,curveSegments:14,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2})},e=[je(n(1,.16),0,0,-.08,"#f3dcb8"),je(n(.88,.22),0,0,-.11,"#8f3f27")];for(let t of[-.15,.15]){e.push(z(.74,.09,.04,0,.27,t,"#fbf3e2"),z(.09,.62,.04,.02,-.03,t,"#fbf3e2"));for(let[i,s,r]of[[-.32,.1,.24],[-.28,-.06,.3],[-.21,-.22,.26],[.26,.1,.26],[.2,-.05,.2]])e.push(z(r,.045,.035,i,s,t,"#3d190f",a=>a.rotateZ(.5)))}return e},olivia:()=>{let n=[],e=new Li(new Wn(-.42,-.3,0),new Wn(-.02,.22,0),new Wn(.42,.34,0));n.push(je(new zn(e,14,.2,14),0,0,0,"#5f9a35"),ot(.2,-.42,-.3,0,"#5f9a35"),ot(.2,.42,.34,0,"#5f9a35"));for(let t=0;t<20;t++){let i=e.getPoint((t+.5)/20),s=t*2.4;n.push(ot(.042,i.x,i.y+Math.sin(s)*.19,Math.cos(s)*.19,t%2?"#87bd4f":"#447a26"))}return n},caleb:()=>{let n=[cu(.52,"#a8703f"),fe(.52,.52,.05,0,0,0,"#c08a55")];for(let e=0;e<15;e++){let t=e*2.4,i=.4*Math.sqrt(e/15);n.push(ot(.17,Math.cos(t)*i,.2-i*.25,Math.sin(t)*i,["#5fae3c","#83c94f","#3f8a2e"][e%3],s=>{s.scale(1,.55,1),s.rotateX(t)}))}for(let e=0;e<4;e++)n.push(ot(.1,Math.cos(e*1.7)*.25,.27,Math.sin(e*1.7)*.25,"#dd3b2b"));return n},ashleigh:()=>{let n=[cu(.52,"#1f7f86"),fe(.52,.52,.05,0,0,0,"#2b9ba2"),fe(.46,.46,.06,0,.01,0,"#c4491f"),ot(.15,.05,.07,.05,"#fff7ea",e=>e.scale(1,.6,1))];for(let e=0;e<9;e++)n.push(ot(.055,Math.cos(e*2.4)*.3,.05,Math.sin(e*2.4)*.3,["#f2c230","#3b2a22","#5fae3c"][e%3]));for(let e of[.4,1.2,2.3])n.push(je(new Kt(.24,.5,3),Math.cos(e)*.32,.24,-Math.sin(e)*.3,"#f0b541",t=>{t.scale(1,1,.16),t.rotateY(e),t.rotateZ(-.3*Math.cos(e))}));return n}},hu=(n,e,t,i)=>{let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new pi(s);return r.colorSpace=Ht,r.anisotropy=4,i&&(r.wrapS=r.wrapT=hi),r};function h_(n){let e=!!n.calm,t=document.createElement("div");t.className="d3 is-game is-dash",t.tabIndex=-1,t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","Staff Dash");let i=Object.keys(rs),s=null;try{s=localStorage.getItem("cc27-dash-world")}catch{}rs[s]||(s="stl");let r=rs[s];t.innerHTML=`<canvas class="d3-view" aria-hidden="true"></canvas>
    <div class="d3-top"><button type="button" class="d3-btn d3-exit">Back to the guide</button><button type="button" class="d3-btn d3-sound"></button></div>
    <div class="d3-score" hidden><p class="d3-pts"><b>0</b> points<span></span></p></div>
    <div class="sd-meter" hidden><p></p><div><i></i></div></div>
    <div class="d3-ask" aria-live="polite" hidden><h2></h2><div><p></p><p></p><p></p></div></div>
    <p class="d3-toast" aria-live="polite" hidden></p><p class="d3-hint is-gone"></p>
    <div class="d3-steer" hidden><button type="button" class="d3-btn" data-go="left"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>Left</button><button type="button" class="d3-btn sd-jump" data-go="jump"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 15 8-8 8 8"/></svg>Jump</button><button type="button" class="d3-btn" data-go="right">Right<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button><button type="button" class="d3-btn sd-halt" data-go="stop" aria-pressed="false">Stop</button><button type="button" class="d3-btn sd-slide" data-go="slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 9 8 8 8-8"/></svg>Slide</button></div>
    <div class="sd-pick"><h2 tabindex="-1">Staff Dash</h2><div class="sd-who sd-people" role="radiogroup" aria-label="Who is running?"></div><div class="sd-who sd-where" role="radiogroup" aria-label="Which world?"></div><p class="sd-line" aria-live="polite"></p><button type="button" class="d3-btn sd-go"></button></div>
    <div class="d3-end" role="group" aria-labelledby="sdendh" hidden><h2 id="sdendh" tabindex="-1"></h2><p class="d3-big"><b></b> points</p><p class="d3-best"></p><ul></ul><button type="button" class="d3-btn d3-again">Run again</button><button type="button" class="d3-btn d3-look">Change runner or world</button></div>`;let a=U=>t.querySelector(U),o=a("canvas"),l;try{l=new ua({canvas:o,antialias:!0,powerPreference:"high-performance"})}catch{return null}document.body.appendChild(t);let u=document.body.style.overflow;document.body.style.overflow="hidden";let c=Math.min(devicePixelRatio||1,1.75);l.shadowMap.enabled=!0,l.shadowMap.type=Gl,l.toneMapping=$n;let p=new da;p.background=null,p.fog=new fa(16777215,80,250);let m=new an(60,1,.2,1600),h=new Sa(16777215,14203024,1.75);p.add(h);let v=new Ea(16773336,2.1);v.castShadow=!0,v.shadow.mapSize.set(1024,1024),Object.assign(v.shadow.camera,{left:-9,right:9,top:16,bottom:-16,near:1,far:60}),v.shadow.bias=-8e-4,v.shadow.normalBias=.03,p.add(v,v.target);let x=null,f={},d=-9,g=70,y=new Pi(new Qt(1,1),new Mn({side:Lt}),g);y.frustumCulled=!1,y.visible=!e,p.add(y);let _=new yn,w=new on,M=new Wn,E=new Wn;function R(U){x&&(p.remove(x),mc(x),Object.values(f).flat().forEach(P=>P.dispose())),s=U,r=rs[U];try{localStorage.setItem("cc27-dash-world",U)}catch{}x=au(U),p.add(x),f={},Object.keys(r.things).forEach(P=>{f[P]=r.things[P].m.map(De=>tn(De()))}),p.background&&p.background.dispose(),p.background=hu(4,512,(P,De,Se)=>{let Oe=P.createLinearGradient(0,0,0,Se);Oe.addColorStop(0,r.sky[0]),Oe.addColorStop(.5,r.sky[1]),Oe.addColorStop(1,r.sky[1]),P.fillStyle=Oe,P.fillRect(0,0,De,Se)}),p.fog.color.set(r.sky[1]),h.color.set(r.amb[0]),h.groundColor.set(r.amb[1]),h.intensity=r.amb[2],v.color.set(r.sun[0]),v.intensity=r.sun[1],d=r.sun[2],y.material.color.set(r.fall[0]),_r.forEach((P,De)=>{L[P]&&(p.remove(L[P]),mc(L[P]));let Se=ac(P,r.skins?parseInt(r.skins[De%r.skins.length].slice(1),16):jh[De],r.skins?1511951:[1511951,1511951,6965808,2759700][De]);Se.scale.multiplyScalar(ou),Se.visible=!1,Se.userData.s=Se.scale.x,L[P]=Se,p.add(Se)})}let b=U=>hu(512,200,P=>{P.fillStyle="#0f5c3b",P.fillRect(0,0,512,200),P.strokeStyle="#f5f2ea",P.lineWidth=12,P.strokeRect(12,12,488,176),P.fillStyle="#ffffff",P.textAlign="center",P.textBaseline="middle";let De=104;do P.font=`800 ${De}px Montserrat, sans-serif`,De-=4;while(P.measureText(U).width>440);P.fillText(U,256,106)}),S={},L={};Vn.forEach(U=>{let P=ac(U);P.scale.multiplyScalar(ou),P.visible=!1,p.add(P),S[U]=P});let X={},W=U=>{X[U]=X[U]||tn(c_[U]());let P=new ht(X[U],_i);return P.castShadow=!0,P},$={};Vn.forEach(U=>{let P=W(U);P.visible=!1,p.add(P),$[U]=P});let K=new Ft;{let U=new Cn(.3,10,8);U.scale(1,.3,.6);let P=new Ot({color:6270524,roughness:.7}),De=new Ot({color:10212958,roughness:.7});for(let Se=0;Se<16;Se++){let Oe=new ht(U,Se%2?P:De),Ze=Se/16*Math.PI*2;Oe.position.set(Math.cos(Ze)*1.35,1.1+Math.sin(Ze*3)*.65,Math.sin(Ze)*1.35),Oe.rotation.set(Ze,Ze*2,0),K.add(Oe)}K.visible=!1,p.add(K)}let Z=new Pi(new cn(.05,.05,3),new Mn({color:16775146,transparent:!0,opacity:.75}),26);Z.visible=!1,Z.frustumCulled=!1,p.add(Z);let de=new gt,V=null;try{V=localStorage.getItem("cc27-dash-who")}catch{}Gn[V]||(V="bruce");let ue="pick",te=null,Re=new Ft,Ee=0,it=0,ne=0,pe=!1,Pe=!1;p.add(Re);let D=null,N=!0,Q=null,re="",ie=0;try{N=localStorage.getItem("cc27-dash-sound")!=="0"}catch{}let H=()=>{if(!(!N||pe))try{D=D||new(window.AudioContext||window.webkitAudioContext),D.resume(),re!==s&&(Q&&Q.stop(),Q=Kh(D,s),re=s,I())}catch{}},j=()=>{Q&&Q.stop(),Q=null,re=""},I=()=>{Q&&Q.level(...ue==="run"?[.5,.6]:ue==="end"?[.28,.5]:[.34,.8])},he=(U,P=.09,De="triangle",Se=.12,Oe)=>{if(N)try{D=D||new(window.AudioContext||window.webkitAudioContext),D.resume();let Ze=D.createOscillator(),wt=D.createGain(),Tt=D.currentTime;Ze.type=De,Ze.frequency.setValueAtTime(U,Tt),Oe&&Ze.frequency.exponentialRampToValueAtTime(Oe,Tt+P),wt.gain.setValueAtTime(Se,Tt),wt.gain.exponentialRampToValueAtTime(.001,Tt+P),Ze.connect(wt).connect(D.destination),Ze.start(Tt),Ze.stop(Tt+P)}catch{}},ae=(U,P)=>{let De=a(".d3-toast");De.hidden=!0,De.offsetWidth,De.textContent=U,De.classList.toggle("is-bad",!!P),De.hidden=!1,clearTimeout(ae.t),ae.t=setTimeout(()=>{De.hidden=!0},P?700:1300)};function Ie(){Re.traverse(U=>{U.userData.own&&(U.geometry.dispose(),U.material.map.dispose(),U.material.dispose())}),Re.clear()}function ve(){Ie();let U=[],P=[],De=[],Se=[],Oe=(Fe,A,F=.95)=>{let G=W(V);G.scale.setScalar(.82),G.position.set(Fe*nn,F,-A),G.visible=!1,Re.add(G),U.push({m:G,l:Fe,s:A,y:F,on:1})},Ze=(Fe,A,F)=>{let G=new ht(Hs(f[Fe]),_i);G.castShadow=G.receiveShadow=!0,G.position.set(A*nn,0,-F),G.visible=!1,Re.add(G),P.push({m:G,k:Fe,l:A,s:F,low:!!r.things[Fe].low,over:Fe==="over",on:1,v:null})},wt=(Fe,A,F=4)=>{for(let G=0;G<F;G++)Oe(Fe,A+(G-(F-1)/2)*1.9)},Tt=(Fe,A)=>{for(let F=-1;F<=1;F++)Oe(Fe,A+F*2.1,2.45-F*F*.55)},Y=r.staff?Vn.filter(Fe=>Fe!==V).sort(()=>Ln()-.5):_r,Ke=(r.staff?[.16,.5,.82]:[.14,.47,.74,.88]).map(Fe=>Math.round(Fe*ye)),At=[.32,.65].map(Fe=>Math.round(Fe*ye)),Mt=0;Y.forEach((Fe,A)=>De.push({n:Fe,o:S[Fe]||L[Fe],l:Hs([-1,1]),s:Ke[A],on:1,t:0,side:A%2?-1:1,back:1.2+Math.floor(A/2)*2.2})),De.forEach(Fe=>wt(Fe.l,Fe.s-7,3)),r.verses.forEach((Fe,A)=>{let F=At[A],G=new ht(tn([...[-1.5,-.5,.5,1.5].map(k=>fe(.09,.09,5.2,k*nn,2.6,0,"#f5f2ea")),z(nn*3+.4,.16,.16,0,5.2,0,"#f5f2ea")]),_i);G.position.z=-F,G.userData.own=0,Re.add(G);let J=Fe[1].map((k,ge)=>{let xe=new ht(new Qt(nn-.24,.84),new Mn({map:b(k),fog:!1}));return xe.position.set((ge-1)*nn,4.66,-F+.05),xe.userData.own=1,Re.add(xe),xe});Se.push({s:F,v:Fe,ms:J,frame:G,on:1})});for(let Fe=34;Fe<ye-34;){let A=Fe/ye;if(Ke.some(xe=>Math.abs(xe-Fe)<15)||At.some(xe=>Fe>xe-52&&Fe<xe+14)){Fe+=5;continue}let F=Hs([-1,0,1]),G=[-1,0,1].filter(xe=>xe!==F),J=()=>Hs(r.tall),k=()=>Hs(r.low),ge=Ln();if(ge<.2)Ln()<.45?(Ze("over",Mt,Fe),wt(Mt,Fe,3)):(Ze(k(),Mt,Fe),Tt(Mt,Fe)),Ln()<A&&Ze(J(),Hs([-1,0,1].filter(xe=>xe!==Mt)),Fe);else if(ge<.55)G.forEach(xe=>Ln()<.55+A*.4&&Ze(Ln()<.7?J():k(),xe,Fe)),wt(F,Fe),Mt=F;else if(ge<.75){let xe=Ln()<.45;[-1,0,1].forEach(ke=>Ze(xe?"over":k(),ke,Fe)),xe?wt(F,Fe,3):Tt(F,Fe),Mt=F}else ge<.9?(Ze(J(),G[0],Fe),Ze(k(),G[1],Fe),wt(F,Fe,3),Tt(G[1],Fe)):wt(F,Fe,5);Fe+=kt(21,17.5,A)+Ln()*3}te={s:0,lane:0,x:0,y:0,vy:0,v:0,t:0,pts:0,food:0,fill:0,pw:0,powers:0,met:0,right:0,bumps:0,joined:0,slow:0,sl:0,duck:0,halt:!1,spin:0,squash:0,items:U,blocks:P,meets:De,gates:Se,done:!1}}let ze=U=>{let P=a(".d3-hint");P.textContent=U,P.classList.toggle("is-gone",!U)};function Me(){ve(),ue="run",it=e?1:0,Ee=0,Vn.forEach(U=>{S[U].visible=U===V,S[U].rotation.set(0,Math.PI,0),$[U].visible=!1}),_r.forEach(U=>{L[U].visible=!1}),te.meets.forEach(U=>{U.o.position.set(U.l*(nn+.9),0,-U.s),U.o.rotation.set(0,U.l*-.45,0)}),a(".d3-ask").hidden=!0,a(".sd-pick").hidden=a(".d3-end").hidden=!0,a(".d3-steer").hidden=a(".d3-score").hidden=a(".sd-meter").hidden=!1,ze("Swipe left or right to switch lanes, up to jump, down to slide."),K.visible=Z.visible=!1,se(),q(),he(520,.12),H(),I(),oe(),t.focus({preventScroll:!0})}let C=()=>{let U=r.clock,P=U[1]+Math.floor(te.t/ka*12);return P<60?U[0]+":"+P:U[0]+1+":"+String(P-60).padStart(2,"0")},T="",q=()=>{let U=te.pts+C();if(U===T)return;T=U,a(".d3-pts b").textContent=Math.round(te.pts).toLocaleString("en-US");let P=a(".d3-pts span");P.textContent=C()+" "+r.clock[2],P.classList.toggle("is-late",te.t>ka)},se=()=>{let U=Gn[V];a(".sd-meter p").textContent=te.pw>0?U.power:`${U.food} ${te.fill} of ${za}`,a(".sd-meter i").style.transform=`scaleX(${te.pw>0?te.pw/lu:te.fill/za})`,a(".sd-meter").classList.toggle("is-on",te.pw>0)};function ce(U){if(!(ue!=="run"||!te||te.done)){if(U==="stop"){te.halt=!te.halt,oe(),he(te.halt?300:520,.1),te.halt&&ae("Stopped. The clock is still running");return}if(U==="slide"){if(V==="olivia"&&te.pw>0)return;te.y>.02&&(te.vy=Math.min(te.vy,-20)),te.sl=.8,te.slid||(te.slid=1,ze("")),he(360,.18,"sine",.1,170);return}if(U==="jump")te.sl=0,te.y<=.02&&te.vy<=0&&!(V==="olivia"&&te.pw>0)&&(te.vy=11.8,he(300,.16,"sine",.12,620));else{let P=yr(te.lane+(U==="left"?-1:1),-1,1);P!==te.lane&&(te.lane=P,he(420,.05))}te.s>25&&ze("")}}let oe=()=>{let U=a(".sd-halt"),P=!!(te&&te.halt);U.textContent=P?"Go":"Stop",U.setAttribute("aria-pressed",P)};function Be(U){let P=te,De=S[V],Se=P.pw>0;P.t+=U,P.slow=Math.max(0,P.slow-U),P.sl=Math.max(0,P.sl-U),P.duck=kt(P.duck,P.sl>0&&P.y<.4?1:0,1-Math.exp(-U*18));let Oe=P.halt?0:(P.slow>0?7:kt(14.5,19,P.s/ye))*(Se?V==="bruce"?1.75:1.12:1);if(P.v=kt(P.v,Oe,1-Math.exp(-U*(P.halt?9:P.slow>0?12:3.2))),P.s+=P.v*U,P.x=kt(P.x,P.lane*nn,1-Math.exp(-U*13)),Se&&V==="olivia"){let Y=P.pw>.7?2.9:0;P.y=kt(P.y,Y,1-Math.exp(-U*6)),P.vy=0,P.spin+=U*(e?0:5.5)}else(P.y>0||P.vy>0)&&(P.vy-=31*U,P.y=Math.max(0,P.y+P.vy*U),P.y||(P.vy=0,P.squash=1,Q&&Q.land())),P.spin=kt(P.spin,0,.2);Se&&(P.pw-=U,P.pw<=0&&(P.pw=0,P.slow=0,K.visible=Z.visible=!1,V==="olivia"&&(P.y=Math.max(0,P.y)),P.safe=.8),se()),P.safe=Math.max(0,(P.safe||0)-U);for(let Y of P.items){if(!Y.on)continue;let Ke=Y.s-P.s;if(Y.m.visible=Ke<95&&Ke>-4,!Y.m.visible)continue;Y.m.rotation.y=Ee*2.4+Y.s;let At=Se&&V==="ashleigh"&&Ke<17,Mt=Se&&V==="olivia";if(At){let Fe=1-Math.exp(-U*9);Y.m.position.x=kt(Y.m.position.x,P.x,Fe),Y.m.position.z=kt(Y.m.position.z,-P.s,Fe),Y.m.position.y=kt(Y.m.position.y,1,Fe)}else Y.m.position.y=Y.y+(Mt?2.6:0)+(e?0:Math.sin(Ee*3+Y.s)*.07);Math.abs(Y.m.position.z+P.s)<1.1&&Math.abs(Y.m.position.x-P.x)<1.05&&Math.abs(Y.m.position.y-P.y-1)<1.35&&(Y.on=0,Y.m.visible=!1,P.food++,P.pts+=Se?100:50,he(640+P.fill*40,.08),Se||(P.fill++,P.fill>=za&&(P.fill=0,P.pw=lu,P.powers++,ae(Gn[V].power+"!"),he(440,.35,"sawtooth",.08,1320),K.visible=V==="caleb",Z.visible=V==="bruce"&&!e)),se())}for(let Y of P.blocks){let Ke=Y.s-P.s;if(Y.v){Y.v.y-=22*U,Y.m.position.addScaledVector(Y.v,U),Y.join||(Y.m.rotation.x+=U*5,Y.m.rotation.z+=U*Y.v.x*.6),Y.m.visible=Y.m.position.y>-4;continue}if(Y.join){let At=1-Math.exp(-U*4);Y.m.position.x=kt(Y.m.position.x,P.x+Y.dx,At),Y.m.position.z=kt(Y.m.position.z,-P.s+Y.dz,At),Y.m.position.y=Math.abs(Math.sin(Ee*9+Y.s))*.22,Y.m.visible=!0,Se||(Y.join=0,Y.on=0,Y.v=new Wn(0,0,0),Y.m.position.y=0,Y.m.visible=!1);continue}if(Y.m.visible=Ke<170&&Ke>-6,Y.over&&!P.slid&&Y.on===1&&Ke<38&&Ke>0&&Y.l===P.lane&&ze("Swipe down to slide under it."),!(!Y.on||Math.abs(Ke)>.95||Math.abs(Y.l*nn-P.x)>1.45)){if(Se&&V==="ashleigh"&&Y.k==="crowd"){Y.on=0,Y.join=1,Y.m.castShadow=!1,Y.dx=(P.joined%2?1:-1)*1.2,Y.dz=1.7+P.joined%3*1.3,P.joined++,P.pts+=150,he(780,.12),ae("They\u2019re coming with you");continue}if(Se&&V!=="olivia"){Y.on=0,Y.v=new Wn((Y.l*nn-P.x)*3+(Ln()-.5)*12,9+Ln()*4,-P.v*1.3),P.pts+=100,he(150,.16,"square",.08,60);continue}if(Y.over&&P.sl>0&&P.y<.4||P.y>(Y.low?.75:2.35)){Y.on===1&&(Y.on=2,P.pts+=25);continue}P.safe>0||P.slow>0||(Y.on=0,Y.v=new Wn((Ln()-.5)*5,5,-5),Y.k==="crowd"&&(Y.v=null),P.slow=.75,P.t+=2,P.bumps++,Q&&Q.crash(),P.safe=1.3,P.v=3,ae(Y.k==="crowd"?"Excuse me! Lost time":"Oof! Lost time",1),he(130,.25,"square",.1,55),navigator.vibrate&&navigator.vibrate(60))}}for(let Y of P.meets){let Ke=Y.o,At=Y.s-P.s;if(Y.run){Y.run+=U;let Mt=1-Math.exp(-U*3);Ke.position.x=kt(Ke.position.x,Y.side*(nn*1.5+.85),Mt),Ke.position.z=-P.s+Math.min(Y.back,Y.run*4-1),Ke.rotation.y=kt(Ke.rotation.y,Math.PI,Mt),Ke.pose(Ee+Y.back,{run:1});continue}Ke.visible=At<130&&At>-8,Ke.visible&&(Ke.pose(Ee,{wave:1}),Y.on&&Math.abs(At)<1.2&&(Y.on=0,P.lane===Y.l&&(P.met++,P.pts+=250,ae(r.friend(Gn[Y.n]&&Gn[Y.n].name)),he(880,.2,"triangle",.14,1320),Q&&Q.cheer(),r.staff?Y.t=1:Y.run=.01)),Ke.position.y=Y.t>0?Math.abs(Math.sin((Y.t-=U)*6))*.5:0)}for(let Y of P.gates){let Ke=Y.s-P.s,At=Ke<170&&Ke>-5;if(Y.frame.visible=At,Y.ms.forEach(Mt=>{Mt.visible=At}),!Y.on){Y.ask&&Ke<-16&&(Y.ask=0,a(".d3-ask").hidden=!0);continue}if(Ke<78&&!Y.ask){Y.ask=1;let Mt=a(".d3-ask");Mt.classList.remove("is-no"),Mt.querySelector("h2").textContent=Y.v[0],Mt.querySelectorAll("p").forEach((Fe,A)=>{Fe.textContent=Y.v[1][A],Fe.className=""}),Mt.hidden=!1,he(520,.15)}if(Y.ask&&a(".d3-ask").querySelectorAll("p").forEach((Mt,Fe)=>Mt.classList.toggle("is-on",Fe===P.lane+1)),Ke<0){Y.on=0;let Mt=P.lane+1===Y.v[2],Fe=a(".d3-ask");Fe.querySelector("h2").textContent=Y.v[0].replace("___",Y.v[1][Y.v[2]])+(/[.?!\u201d]$/.test(Y.v[0])?" ":". ")+Y.v[3],Fe.querySelectorAll("p").forEach((A,F)=>{A.className=F===Y.v[2]?"is-ok":"is-off"}),Fe.classList.toggle("is-no",!Mt),Mt?(P.right++,P.pts+=500,ae("Yes! +500"),he(784,.3,"triangle",.14,1568)):he(220,.25)}}De.position.set(P.x,P.y,-P.s);let Ze=P.y>.05;De.rotation.y=Math.PI-(P.lane*nn-P.x)*.22+P.spin,De.rotation.z=(P.lane*nn-P.x)*-.07,P.ph=(P.ph||0)+U*yr(P.v/16,.6,1.35),De.pose(P.ph,{run:yr(P.v/7,0,1)}),P.squash=Math.max(0,P.squash-U*6);let wt=1+P.squash*.1,Tt=De.userData.s;if(De.scale.set(Tt*wt*(1+P.duck*.1),Tt*(1-P.squash*.14)*(1-P.duck*.46),Tt*wt*(1+P.duck*.1)),P.slow>0?De.rotation.x=Math.sin(P.slow*12)*.12:De.rotation.x=(Ze?.06:0)+P.duck*.34,K.visible&&(K.position.set(P.x,P.y,-P.s),K.rotation.y=Ee*(e?1:5)),Z.visible){for(let Y=0;Y<26;Y++){let Ke=Y*2.4,At=2+Y%5*.5;de.makeTranslation(P.x*.7+Math.cos(Ke)*At,1.8+Math.sin(Ke)*At*.8,-P.s+5-((Y*3.7+Ee*-60)%28+28)%28),Z.setMatrixAt(Y,de)}Z.instanceMatrix.needsUpdate=!0}P.s>45&&!P.blocks.some(Y=>Y.over&&!P.slid&&Y.on===1&&Y.l===P.lane&&Y.s>P.s&&Y.s-P.s<38)&&ze(""),q(),P.s>=ye&&we()}function we(){let U=te;U.done=!0,ue="end",I(),Q&&(Q.cheer(!0),Q.bells()),ne=0;let P=Math.max(0,Math.round(ka-U.t)),De=U.t>ka,Se=P*30;U.pts=Math.round(U.pts+Se),K.visible=Z.visible=!1,U.blocks.forEach(Y=>{Y.m.visible=!1}),U.items.forEach(Y=>{Y.m.visible=!1}),a(".d3-ask").hidden=!0,U.gates.forEach(Y=>{Y.frame.visible=!1,Y.ms.forEach(Ke=>{Ke.visible=!1})}),U.meets.forEach((Y,Ke)=>{r.staff||(Y.o.visible=!!Y.run,Y.o.rotation.set(0,0,0),Y.o.position.set([-2,2,-.7,.7][Ke],1.25,-ye-4.6))});let Oe=Vn.filter(Y=>Y!==V);Oe.splice(1,0,V),Oe.forEach((Y,Ke)=>{let At=S[Y];At.visible=!0,At.scale.setScalar(At.userData.s),At.rotation.set(0,(1.5-Ke)*.12,0),At.position.set((Ke-1.5)*1.22,0,-ye-2.4-(Ke%3?0:.35))}),a(".d3-steer").hidden=a(".d3-score").hidden=a(".sd-meter").hidden=!0,ze("");let Ze=0,wt="cc27-dash-best-"+V+"-"+s;try{Ze=+localStorage.getItem(wt)||0,U.pts>Ze&&localStorage.setItem(wt,U.pts)}catch{}a("#sdendh").textContent=De?r.late:r.made,a(".d3-big b").textContent=U.pts.toLocaleString("en-US"),a(".d3-best").textContent=U.pts>Ze?Ze?`Your best yet here as ${Gn[V].name}.`:`That\u2019s the score to beat here as ${Gn[V].name}.`:`Your best here as ${Gn[V].name} is ${Ze.toLocaleString("en-US")}.`;let Tt=Gn[V];a(".d3-end ul").innerHTML=[["Got there at",C()+" "+r.clock[2]],[r.friends,U.met+" of "+U.meets.length],["Verses",U.right+" of 2"],[Tt.food,U.food],["Bumps",U.bumps]].map(Y=>`<li>${Y[0]}<b>${Y[1]}</b></li>`).join(""),he(523,.2),setTimeout(()=>!pe&&he(784,.35),180),setTimeout(()=>{pe||ue!=="end"||(a(".d3-end").hidden=!1,a("#sdendh").focus({preventScroll:!0}))},e?200:900)}let Le=(U,P,De)=>t.querySelectorAll(U+" button").forEach(Se=>{let Oe=Se.dataset.v===P;Se.setAttribute("aria-checked",Oe),Se.tabIndex=Oe?0:-1,Oe&&De&&Se.focus()}),at=()=>{let U=Gn[V];a(".sd-line").innerHTML=`${r.goal} <b>${U.fav} ${U.name}\u2019s favorite food.</b> Grab ${za} ${U.many} for ${U.power}: ${U.does[0].toLowerCase()+U.does.slice(1)}`,a(".sd-go").textContent=`Run as ${U.name}`};function me(U,P){V=U;try{localStorage.setItem("cc27-dash-who",U)}catch{}Le(".sd-people",U,P),at(),Vn.forEach(De=>{S[De].visible=$[De].visible=De===U}),Ee=0}function Ue(U,P){(U!==s||!x)&&R(U),Le(".sd-where",U,P),at(),Ee=0}function qe(){ue="pick",I(),Ie(),te=null,_r.forEach(U=>{L[U]&&(L[U].visible=!1)}),Z.visible=K.visible=!1,Vn.forEach(U=>{let P=S[U];P.scale.setScalar(P.userData.s),P.position.set(0,0,-6),P.rotation.set(0,0,0)}),a(".d3-end").hidden=a(".d3-steer").hidden=a(".d3-score").hidden=a(".sd-meter").hidden=!0,a(".sd-pick").hidden=!1,ze(""),Ue(s),me(V)}Vn.forEach(U=>{S[U].userData.s=S[U].scale.x;let P=document.createElement("button");P.type="button",P.className="d3-btn",P.dataset.v=U,P.setAttribute("role","radio"),P.textContent=Gn[U].name,a(".sd-people").appendChild(P)}),i.forEach(U=>{let P=document.createElement("button");P.type="button",P.className="d3-btn",P.dataset.v=U,P.setAttribute("role","radio"),P.textContent=rs[U].name,a(".sd-where").appendChild(P)});let Xe=new Wn,Ne=new Wn,et=1,Ye=1,_t=new Wn,B=()=>Ye>et;function be(){et=t.clientWidth,Ye=t.clientHeight,l.setPixelRatio(c),l.setSize(et,Ye,!1),m.aspect=et/Ye,m.fov=B()?62:48,m.updateProjectionMatrix()}function ee(U){Ee+=U;let P=0;if(ue==="pick"){let Se=S[V];Se.pose(Ee,{wave:Ee<2.2?Math.min(1,Ee*4)*Math.min(1,(2.2-Ee)*4):0}),Se.rotation.y=e?.1:Math.sin(Ee*.7)*.3;let Oe=$[V];Oe.position.set(-1.05,1.55+(e?0:Math.sin(Ee*2)*.08),-5.6),Oe.rotation.y=e?.4:Ee*1.2,Oe.scale.setScalar(.85);let Ze=a(".sd-pick").offsetHeight/Ye;B()?(m.position.set(0,1.75,-.9+Ze*1.2),Xe.set(0,1.35,-6),P=Ze/2-.04):(m.position.set(0,1.7,-.9),Xe.set(0,1.2,-6),P=0)}if(ue==="run"&&(Be(U),ue==="run")){it=Math.min(1,it+U/1.5);let Se=it*it*(3-2*it),Oe=(1-Se)*Math.PI,Ze=kt(4.6,B()?7.4:7,Se);Ne.set(te.x*.62*Se+Math.sin(Oe)*Ze,kt(1.8,4.7,Se)+te.y*.25,-te.s+Math.cos(Oe)*Ze),_t.set(te.x*.68,kt(1.4,1.55,Se)+te.y*.25,-te.s-6*Se),m.position.copy(Ne),Xe.copy(_t),te.slow>.4&&!e&&(m.position.x+=Math.sin(Ee*60)*.06),m.fov=kt(m.fov,(B()?62:48)+(te.pw>0&&V==="bruce"&&!e?12:0),.08),m.updateProjectionMatrix()}if(ue==="end"){ne+=U;let Se=e?1:yr(ne/1.1,0,1),Oe=Se*Se*(3-2*Se);Vn.forEach((wt,Tt)=>{S[wt].pose(Ee+Tt*.4,{wave:1}),S[wt].position.y=wt===V&&!e?Math.abs(Math.sin(Ee*5))*.35:0}),m.position.set(0,kt(4.6,1.9,Oe),-ye+kt(9,B()?6.4:5.4,Oe)),Xe.set(0,1.5,-ye-2.4);let Ze=a(".d3-end");P=B()?.3*Oe:0,B()||(Xe.x=m.position.x=1.6*Oe),m.fov=B()?62:48,m.updateProjectionMatrix()}m.lookAt(Xe),P?m.setViewOffset(et,Ye,0,P*Ye,et,Ye):m.clearViewOffset();let De=ue==="run"?-te.s:ue==="end"?-ye-2:-6;if(v.target.position.set(0,0,De-5),v.position.set(d,20,De+9),x.userData.water&&!e&&(x.userData.water.material.map.offset.y=Ee*.012),Q&&(Q.pump(),ue==="run"&&U&&te.y<.05&&!te.halt)){let Se=Math.floor(te.s/2.6);Se!==ie&&(ie=Se,Q.step(Se%2))}if(x.userData.anim.forEach(Se=>Se(e?0:Ee,m.position.z)),x.children.forEach(Se=>{let Oe=Se.userData.z;Oe&&(Se.visible=Oe[1]>m.position.z-262&&Oe[0]<m.position.z+12)}),y.visible){let Se=r.fall[1];for(let Oe=0;Oe<g;Oe++){let Ze=Oe*7.31%9,wt=Oe*5.77%22-11,Tt=m.position.z-4-((Oe*3.9-m.position.z)%46+46)%46,Y=9-(Ze+Ee*(.9+Oe%5*.16))%9;w.set(Ee*1.3+Oe,Oe,Ee+Oe*2),de.compose(E.set(wt+Math.sin(Ee+Oe)*.5,Y,Tt),_.setFromEuler(w),M.setScalar(Se*(1+Oe%3*.4))),y.setMatrixAt(Oe,de)}y.instanceMatrix.needsUpdate=!0}l.render(p,m)}let le=0,Ce=0,Te=0,Je=U=>{if(le=requestAnimationFrame(Je),Pe){Ce=U;return}let P=(U-Ce)/1e3;Ce=U,P>.034&&P<.3&&ue==="run"&&c>.8?++Te>40&&(Te=0,c=Math.max(.8,c*.8),be()):Te&&(Te-=.5),ee(yr(P,0,.05))},Et=[],ct=(U,P,De,Se)=>{U.addEventListener(P,De,Se),Et.push(()=>U.removeEventListener(P,De,Se))};function ut(){pe||(pe=!0,cancelAnimationFrame(le),clearTimeout(ae.t),Et.forEach(U=>U()),j(),D&&D.close(),p.traverse(U=>{U.geometry&&U.geometry.dispose(),[].concat(U.material||[]).forEach(P=>{P.map&&P.map.dispose(),P.dispose()})}),p.background&&p.background.dispose(),Object.values(f).flat().concat(Object.values(X)).forEach(U=>U.dispose()),l.dispose(),l.forceContextLoss(),t.remove(),document.body.style.overflow=u,n.onClose&&n.onClose())}ct(window,"resize",be),ct(a(".d3-exit"),"click",()=>n.back?n.back():ut()),ct(a(".sd-go"),"click",Me),ct(a(".d3-again"),"click",Me),ct(a(".d3-look"),"click",()=>{qe(),a(".sd-people [aria-checked=true]").focus({preventScroll:!0})}),[[".sd-people",Vn,me,()=>V],[".sd-where",i,Ue,()=>s]].forEach(([U,P,De,Se])=>{ct(a(U),"click",Oe=>{let Ze=Oe.target.closest("button");Ze&&(De(Ze.dataset.v),he(560,.08))}),ct(a(U),"keydown",Oe=>{let Ze={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[Oe.key];Ze&&(Oe.preventDefault(),Oe.stopPropagation(),De(P[(P.indexOf(Se())+Ze+P.length)%P.length],!0))})}),t.querySelectorAll("[data-go]").forEach(U=>{ct(U,"pointerdown",P=>{P.preventDefault(),ce(U.dataset.go)}),ct(U,"click",P=>{P.detail||ce(U.dataset.go)})});let Wt=null;ct(o,"pointerdown",U=>{Wt={x:U.clientX,y:U.clientY}}),ct(o,"pointermove",U=>{if(!Wt)return;let P=U.clientX-Wt.x,De=U.clientY-Wt.y;Math.max(Math.abs(P),Math.abs(De))<26||(Math.abs(P)>Math.abs(De)?ce(P<0?"left":"right"):ce(De<0?"jump":"slide"),Wt=null)}),ct(window,"pointerup",()=>{Wt=null}),ct(t,"keydown",U=>{let P={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right",ArrowUp:"jump",w:"jump"," ":"jump",ArrowDown:"slide",s:"slide",x:"stop",Enter:"stop"}[U.key];if(U.key==="Escape")return U.preventDefault(),n.back?n.back():ut();if(P&&ue==="run"&&!((U.key===" "||U.key==="Enter")&&U.target.closest("button"))&&(U.preventDefault(),U.repeat||ce(P)),U.key==="Tab"){let De=[...t.querySelectorAll("button")].filter(Oe=>Oe.offsetParent&&Oe.tabIndex>=0),Se=De.indexOf(document.activeElement);(U.shiftKey?Se<=0:Se===De.length-1)&&(U.preventDefault(),De[U.shiftKey?De.length-1:0].focus())}}),ct(document,"visibilitychange",()=>{Pe=document.hidden,D&&(document.hidden?D.suspend():N&&D.resume())});let mn=a(".d3-sound"),Vs=()=>{mn.textContent=N?"Sound on":"Sound off",mn.setAttribute("aria-pressed",N)};return Vs(),ct(mn,"click",()=>{N=!N;try{localStorage.setItem("cc27-dash-sound",N?1:0)}catch{}Vs(),N?H():j(),he(660,.15)}),ct(t,"pointerdown",U=>{U.target.closest(".d3-sound")||H()}),ct(t,"click",U=>{U.target.closest(".d3-sound")||H()}),ct(t,"keydown",H),be(),qe(),a(".sd-pick h2").focus({preventScroll:!0}),le=requestAnimationFrame(U=>{Ce=U,Je(U)}),{close:ut,isReading:()=>!1,closePanel(){},get g(){return te},get mode(){return ue},get place(){return x},go:ce,info:l.info,hold(U){Pe=U},tick(U,P=1/60,De){for(let Se=0;Se<U&&ue==="run"&&!(De&&De(te,ce)===!0);Se++)Ee+=P,Be(P);it=1,ee(0)}}}return gu(u_);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
