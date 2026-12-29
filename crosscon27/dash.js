var CC27Dash=(()=>{var Va=Object.defineProperty;var _u=Object.getOwnPropertyDescriptor;var xu=Object.getOwnPropertyNames;var vu=Object.prototype.hasOwnProperty;var yu=(n,e)=>{for(var t in e)Va(n,t,{get:e[t],enumerable:!0})},Mu=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of xu(e))!vu.call(n,s)&&s!==t&&Va(n,s,{get:()=>e[s],enumerable:!(i=_u(e,s))||i.enumerable});return n};var bu=n=>Mu(Va({},"__esModule",{value:!0}),n);var v_={};yu(v_,{open:()=>x_});var Su=0,yc=1,Eu=2;var Ch=1,Wl=2,ai=3,Zn=0,un=1,Ct=2,Ti=0,As=1,Mc=2,bc=3,Sc=4,wu=5,Gi=100,Tu=101,Au=102,Ru=103,Cu=104,Iu=200,Pu=201,Lu=202,Du=203,bo=204,So=205,Uu=206,Nu=207,Fu=208,Ou=209,Bu=210,zu=211,ku=212,Hu=213,Vu=214,Eo=0,wo=1,To=2,Ps=3,Ao=4,Ro=5,Co=6,Io=7,Xl=0,Gu=1,Wu=2,Yn=0,Xu=1,qu=2,Yu=3,Zu=4,$u=5,Ju=6,Qu=7;var Ih=300,Ls=301,Ds=302,Po=303,Lo=304,Ta=306,hi=1e3,qi=1001,Do=1002,xn=1003,ju=1004;var br=1005;var Xn=1006,Ga=1007;var Yi=1008;var ui=1009,Ph=1010,Lh=1011,sr=1012,ql=1013,Zi=1014,qn=1015,dr=1016,Yl=1017,Zl=1018,Us=1020,Dh=35902,Uh=1021,Nh=1022,Nn=1023,Fh=1024,Oh=1025,Rs=1026,Ns=1027,$l=1028,Jl=1029,Bh=1030,Ql=1031;var jl=1033,Zr=33776,$r=33777,Jr=33778,Qr=33779,Uo=35840,No=35841,Fo=35842,Oo=35843,Bo=36196,zo=37492,ko=37496,Ho=37808,Vo=37809,Go=37810,Wo=37811,Xo=37812,qo=37813,Yo=37814,Zo=37815,$o=37816,Jo=37817,Qo=37818,jo=37819,Ko=37820,el=37821,jr=36492,tl=36494,nl=36495,zh=36283,il=36284,sl=36285,rl=36286;var Kr=2300,al=2301,Wa=2302,Ec=2400,wc=2401,Tc=2402;var Ku=3200,ef=3201;var Kl=0,tf=1,wi="",zt="srgb",Bs="srgb-linear",Aa="linear",vt="srgb";var cs=7680;var Ac=519,nf=512,sf=513,rf=514,kh=515,af=516,of=517,lf=518,cf=519,Rc=35044;var Cc="300 es",li=2e3,ea=2001,Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ic=1234567,Ks=Math.PI/180,rr=180/Math.PI;function ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function Gt(n,e,t){return Math.max(e,Math.min(t,n))}function ec(n,e){return(n%e+e)%e}function hf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function uf(n,e,t){return n!==e?(t-n)/(e-n):0}function er(n,e,t){return(1-t)*n+t*e}function ff(n,e,t,i){return er(n,e,1-Math.exp(-t*i))}function df(n,e=1){return e-Math.abs(ec(n,e*2)-e)}function pf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function mf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function gf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function _f(n,e){return n+Math.random()*(e-n)}function xf(n){return n*(.5-Math.random())}function vf(n){n!==void 0&&(Ic=n);let e=Ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yf(n){return n*Ks}function Mf(n){return n*rr}function bf(n){return(n&n-1)===0&&n!==0}function Sf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ef(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wf(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),u=r((e+i)/2),c=a((e+i)/2),p=r((e-i)/2),m=a((e-i)/2),h=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(o*c,l*p,l*m,o*u);break;case"YZY":n.set(l*m,o*c,l*p,o*u);break;case"ZXZ":n.set(l*p,l*m,o*c,o*u);break;case"XZX":n.set(o*c,l*v,l*h,o*u);break;case"YXY":n.set(l*h,o*c,l*v,o*u);break;case"ZYZ":n.set(l*v,l*h,o*c,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Es(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var tc={DEG2RAD:Ks,RAD2DEG:rr,generateUUID:ts,clamp:Gt,euclideanModulo:ec,mapLinear:hf,inverseLerp:uf,lerp:er,damp:ff,pingpong:df,smoothstep:pf,smootherstep:mf,randInt:gf,randFloat:_f,randFloatSpread:xf,seededRandom:vf,degToRad:yf,radToDeg:Mf,isPowerOfTwo:bf,ceilPowerOfTwo:Sf,floorPowerOfTwo:Ef,setQuaternionFromProperEuler:wf,normalize:tn,denormalize:Es},xe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class n{constructor(e,t,i,s,r,a,o,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,u)}set(e,t,i,s,r,a,o,l,u){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],p=i[7],m=i[2],h=i[5],v=i[8],_=s[0],f=s[3],d=s[6],x=s[1],y=s[4],g=s[7],w=s[2],M=s[5],E=s[8];return r[0]=a*_+o*x+l*w,r[3]=a*f+o*y+l*M,r[6]=a*d+o*g+l*E,r[1]=u*_+c*x+p*w,r[4]=u*f+c*y+p*M,r[7]=u*d+c*g+p*E,r[2]=m*_+h*x+v*w,r[5]=m*f+h*y+v*M,r[8]=m*d+h*g+v*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-i*r*c+i*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],p=c*a-o*u,m=o*l-c*r,h=u*r-a*l,v=t*p+i*m+s*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=p*_,e[1]=(s*u-c*i)*_,e[2]=(o*i-s*a)*_,e[3]=m*_,e[4]=(c*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=h*_,e[7]=(i*l-u*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xa.makeScale(e,t)),this}rotate(e){return this.premultiply(Xa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xa=new tt;function Hh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tf(){let n=ta("canvas");return n.style.display="block",n}var Pc={};function Qs(n){n in Pc||(Pc[n]=!0,console.warn(n))}function Af(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Rf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Cf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ht={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===vt&&(n.r=ci(n.r),n.g=ci(n.g),n.b=ci(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===vt&&(n.r=Cs(n.r),n.g=Cs(n.g),n.b=Cs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===wi?Aa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Lc=[.64,.33,.3,.6,.15,.06],Dc=[.2126,.7152,.0722],Uc=[.3127,.329],Nc=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht.define({[Bs]:{primaries:Lc,whitePoint:Uc,transfer:Aa,toXYZ:Nc,fromXYZ:Fc,luminanceCoefficients:Dc,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:Lc,whitePoint:Uc,transfer:vt,toXYZ:Nc,fromXYZ:Fc,luminanceCoefficients:Dc,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}});var hs,ol=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hs===void 0&&(hs=ta("canvas")),hs.width=e.width,hs.height=e.height;let i=hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ci(t[i]/255)*255):t[i]=ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},If=0,na=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qa(s[a].image)):r.push(qa(s[a]))}else r=qa(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function qa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ol.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pf=0,fn=class n extends Ri{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,s=qi,r=Xn,a=Yi,o=Nn,l=ui,u=n.DEFAULT_ANISOTROPY,c=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=ts(),this.name="",this.source=new na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Ih;fn.DEFAULT_ANISOTROPY=1;var It=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,u=l[0],c=l[4],p=l[8],m=l[1],h=l[5],v=l[9],_=l[2],f=l[6],d=l[10];if(Math.abs(c-m)<.01&&Math.abs(p-_)<.01&&Math.abs(v-f)<.01){if(Math.abs(c+m)<.1&&Math.abs(p+_)<.1&&Math.abs(v+f)<.1&&Math.abs(u+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(u+1)/2,g=(h+1)/2,w=(d+1)/2,M=(c+m)/4,E=(p+_)/4,R=(v+f)/4;return y>g&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=E/i):g>w?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=M/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=E/r,s=R/r),this.set(i,s,r,t),this}let x=Math.sqrt((f-v)*(f-v)+(p-_)*(p-_)+(m-c)*(m-c));return Math.abs(x)<.001&&(x=1),this.x=(f-v)/x,this.y=(p-_)/x,this.z=(m-c)/x,this.w=Math.acos((u+h+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends Ri{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new na(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends ll{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ia=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],u=i[s+1],c=i[s+2],p=i[s+3],m=r[a+0],h=r[a+1],v=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=c,e[t+3]=p;return}if(o===1){e[t+0]=m,e[t+1]=h,e[t+2]=v,e[t+3]=_;return}if(p!==_||l!==m||u!==h||c!==v){let f=1-o,d=l*m+u*h+c*v+p*_,x=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let w=Math.sqrt(y),M=Math.atan2(w,d*x);f=Math.sin(f*M)/w,o=Math.sin(o*M)/w}let g=o*x;if(l=l*f+m*g,u=u*f+h*g,c=c*f+v*g,p=p*f+_*g,f===1-o){let w=1/Math.sqrt(l*l+u*u+c*c+p*p);l*=w,u*=w,c*=w,p*=w}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],u=i[s+2],c=i[s+3],p=r[a],m=r[a+1],h=r[a+2],v=r[a+3];return e[t]=o*v+c*p+l*h-u*m,e[t+1]=l*v+c*m+u*p-o*h,e[t+2]=u*v+c*h+o*m-l*p,e[t+3]=c*v-o*p-l*m-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(s/2),p=o(r/2),m=l(i/2),h=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=m*c*p+u*h*v,this._y=u*h*p-m*c*v,this._z=u*c*v+m*h*p,this._w=u*c*p-m*h*v;break;case"YXZ":this._x=m*c*p+u*h*v,this._y=u*h*p-m*c*v,this._z=u*c*v-m*h*p,this._w=u*c*p+m*h*v;break;case"ZXY":this._x=m*c*p-u*h*v,this._y=u*h*p+m*c*v,this._z=u*c*v+m*h*p,this._w=u*c*p-m*h*v;break;case"ZYX":this._x=m*c*p-u*h*v,this._y=u*h*p+m*c*v,this._z=u*c*v-m*h*p,this._w=u*c*p+m*h*v;break;case"YZX":this._x=m*c*p+u*h*v,this._y=u*h*p+m*c*v,this._z=u*c*v-m*h*p,this._w=u*c*p-m*h*v;break;case"XZY":this._x=m*c*p-u*h*v,this._y=u*h*p-m*c*v,this._z=u*c*v+m*h*p,this._w=u*c*p+m*h*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],c=t[6],p=t[10],m=i+o+p;if(m>0){let h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(c-l)*h,this._y=(r-u)*h,this._z=(a-s)*h}else if(i>o&&i>p){let h=2*Math.sqrt(1+i-o-p);this._w=(c-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-i-p);this._w=(r-u)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+c)/h}else{let h=2*Math.sqrt(1+p-i-o);this._w=(a-s)/h,this._x=(r+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+a*o+s*u-r*l,this._y=s*c+a*l+r*o-i*u,this._z=r*c+a*u+i*l-s*o,this._w=a*c-i*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-t;return this._w=h*a+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),c=Math.atan2(u,o),p=Math.sin((1-t)*c)/u,m=Math.sin(t*c)/u;return this._w=a*p+this._w*m,this._x=i*p+this._x*m,this._y=s*p+this._y*m,this._z=r*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*i),c=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*u+a*p-o*c,this.y=i+l*c+o*u-r*p,this.z=s+l*p+r*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ya.copy(this).projectOnVector(e),this.sub(Ya)}reflect(e){return this.sub(Ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ya=new B,Oc=new vn,di=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sr.copy(i.boundingBox)),Sr.applyMatrix4(e.matrixWorld),this.union(Sr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Er.subVectors(this.max,Xs),us.subVectors(e.a,Xs),fs.subVectors(e.b,Xs),ds.subVectors(e.c,Xs),vi.subVectors(fs,us),yi.subVectors(ds,fs),Fi.subVectors(us,ds);let t=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Fi.z,Fi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Fi.z,0,-Fi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Fi.y,Fi.x,0];return!Za(t,us,fs,ds,Er)||(t=[1,0,0,0,1,0,0,0,1],!Za(t,us,fs,ds,Er))?!1:(wr.crossVectors(vi,yi),t=[wr.x,wr.y,wr.z],Za(t,us,fs,ds,Er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ti=[new B,new B,new B,new B,new B,new B,new B,new B],Ln=new B,Sr=new di,us=new B,fs=new B,ds=new B,vi=new B,yi=new B,Fi=new B,Xs=new B,Er=new B,wr=new B,Oi=new B;function Za(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Oi.fromArray(n,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=e.dot(Oi),u=t.dot(Oi),c=i.dot(Oi);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var Lf=new di,qs=new B,$a=new B,$i=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add($a)),this.expandByPoint(qs.copy(e.center).sub($a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new B,Ja=new B,Tr=new B,Mi=new B,Qa=new B,Ar=new B,ja=new B,hl=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ja.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(Ja);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Tr),o=Mi.dot(this.direction),l=-Mi.dot(Tr),u=Mi.lengthSq(),c=Math.abs(1-a*a),p,m,h,v;if(c>0)if(p=a*l-o,m=a*o-l,v=r*c,p>=0)if(m>=-v)if(m<=v){let _=1/c;p*=_,m*=_,h=p*(p+a*m+2*o)+m*(a*p+m+2*l)+u}else m=r,p=Math.max(0,-(a*m+o)),h=-p*p+m*(m+2*l)+u;else m=-r,p=Math.max(0,-(a*m+o)),h=-p*p+m*(m+2*l)+u;else m<=-v?(p=Math.max(0,-(-a*r+o)),m=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+m*(m+2*l)+u):m<=v?(p=0,m=Math.min(Math.max(-r,-l),r),h=m*(m+2*l)+u):(p=Math.max(0,-(a*r+o)),m=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+m*(m+2*l)+u);else m=a>0?-r:r,p=Math.max(0,-(a*m+o)),h=-p*p+m*(m+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ja).addScaledVector(Tr,m),h}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let i=ni.dot(this.direction),s=ni.dot(ni)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,u=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,m=this.origin;return u>=0?(i=(e.min.x-m.x)*u,s=(e.max.x-m.x)*u):(i=(e.max.x-m.x)*u,s=(e.min.x-m.x)*u),c>=0?(r=(e.min.y-m.y)*c,a=(e.max.y-m.y)*c):(r=(e.max.y-m.y)*c,a=(e.min.y-m.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-m.z)*p,l=(e.max.z-m.z)*p):(o=(e.max.z-m.z)*p,l=(e.min.z-m.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,i,s,r){Qa.subVectors(t,e),Ar.subVectors(i,e),ja.crossVectors(Qa,Ar);let a=this.direction.dot(ja),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mi.subVectors(this.origin,e);let l=o*this.direction.dot(Ar.crossVectors(Mi,Ar));if(l<0)return null;let u=o*this.direction.dot(Qa.cross(Mi));if(u<0||l+u>a)return null;let c=-o*Mi.dot(ja);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class n{constructor(e,t,i,s,r,a,o,l,u,c,p,m,h,v,_,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,u,c,p,m,h,v,_,f)}set(e,t,i,s,r,a,o,l,u,c,p,m,h,v,_,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=u,d[6]=c,d[10]=p,d[14]=m,d[3]=h,d[7]=v,d[11]=_,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let m=a*c,h=a*p,v=o*c,_=o*p;t[0]=l*c,t[4]=-l*p,t[8]=u,t[1]=h+v*u,t[5]=m-_*u,t[9]=-o*l,t[2]=_-m*u,t[6]=v+h*u,t[10]=a*l}else if(e.order==="YXZ"){let m=l*c,h=l*p,v=u*c,_=u*p;t[0]=m+_*o,t[4]=v*o-h,t[8]=a*u,t[1]=a*p,t[5]=a*c,t[9]=-o,t[2]=h*o-v,t[6]=_+m*o,t[10]=a*l}else if(e.order==="ZXY"){let m=l*c,h=l*p,v=u*c,_=u*p;t[0]=m-_*o,t[4]=-a*p,t[8]=v+h*o,t[1]=h+v*o,t[5]=a*c,t[9]=_-m*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let m=a*c,h=a*p,v=o*c,_=o*p;t[0]=l*c,t[4]=v*u-h,t[8]=m*u+_,t[1]=l*p,t[5]=_*u+m,t[9]=h*u-v,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let m=a*l,h=a*u,v=o*l,_=o*u;t[0]=l*c,t[4]=_-m*p,t[8]=v*p+h,t[1]=p,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=h*p+v,t[10]=m-_*p}else if(e.order==="XZY"){let m=a*l,h=a*u,v=o*l,_=o*u;t[0]=l*c,t[4]=-p,t[8]=u*c,t[1]=m*p+_,t[5]=a*c,t[9]=h*p-v,t[2]=v*p-h,t[6]=o*c,t[10]=_*p+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Df,e,Uf)}lookAt(e,t,i){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),bi.crossVectors(i,gn),bi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),bi.crossVectors(i,gn)),bi.normalize(),Rr.crossVectors(gn,bi),s[0]=bi.x,s[4]=Rr.x,s[8]=gn.x,s[1]=bi.y,s[5]=Rr.y,s[9]=gn.y,s[2]=bi.z,s[6]=Rr.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],p=i[5],m=i[9],h=i[13],v=i[2],_=i[6],f=i[10],d=i[14],x=i[3],y=i[7],g=i[11],w=i[15],M=s[0],E=s[4],R=s[8],b=s[12],S=s[1],L=s[5],W=s[9],G=s[13],J=s[2],re=s[6],Q=s[10],pe=s[14],j=s[3],me=s[7],Ce=s[11],fe=s[15];return r[0]=a*M+o*S+l*J+u*j,r[4]=a*E+o*L+l*re+u*me,r[8]=a*R+o*W+l*Q+u*Ce,r[12]=a*b+o*G+l*pe+u*fe,r[1]=c*M+p*S+m*J+h*j,r[5]=c*E+p*L+m*re+h*me,r[9]=c*R+p*W+m*Q+h*Ce,r[13]=c*b+p*G+m*pe+h*fe,r[2]=v*M+_*S+f*J+d*j,r[6]=v*E+_*L+f*re+d*me,r[10]=v*R+_*W+f*Q+d*Ce,r[14]=v*b+_*G+f*pe+d*fe,r[3]=x*M+y*S+g*J+w*j,r[7]=x*E+y*L+g*re+w*me,r[11]=x*R+y*W+g*Q+w*Ce,r[15]=x*b+y*G+g*pe+w*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],p=e[6],m=e[10],h=e[14],v=e[3],_=e[7],f=e[11],d=e[15];return v*(+r*l*p-s*u*p-r*o*m+i*u*m+s*o*h-i*l*h)+_*(+t*l*h-t*u*m+r*a*m-s*a*h+s*u*c-r*l*c)+f*(+t*u*p-t*o*h-r*a*p+i*a*h+r*o*c-i*u*c)+d*(-s*o*c-t*l*p+t*o*m+s*a*p-i*a*m+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],p=e[9],m=e[10],h=e[11],v=e[12],_=e[13],f=e[14],d=e[15],x=p*f*u-_*m*u+_*l*h-o*f*h-p*l*d+o*m*d,y=v*m*u-c*f*u-v*l*h+a*f*h+c*l*d-a*m*d,g=c*_*u-v*p*u+v*o*h-a*_*h-c*o*d+a*p*d,w=v*p*l-c*_*l-v*o*m+a*_*m+c*o*f-a*p*f,M=t*x+i*y+s*g+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return e[0]=x*E,e[1]=(_*m*r-p*f*r-_*s*h+i*f*h+p*s*d-i*m*d)*E,e[2]=(o*f*r-_*l*r+_*s*u-i*f*u-o*s*d+i*l*d)*E,e[3]=(p*l*r-o*m*r-p*s*u+i*m*u+o*s*h-i*l*h)*E,e[4]=y*E,e[5]=(c*f*r-v*m*r+v*s*h-t*f*h-c*s*d+t*m*d)*E,e[6]=(v*l*r-a*f*r-v*s*u+t*f*u+a*s*d-t*l*d)*E,e[7]=(a*m*r-c*l*r+c*s*u-t*m*u-a*s*h+t*l*h)*E,e[8]=g*E,e[9]=(v*p*r-c*_*r-v*i*h+t*_*h+c*i*d-t*p*d)*E,e[10]=(a*_*r-v*o*r+v*i*u-t*_*u-a*i*d+t*o*d)*E,e[11]=(c*o*r-a*p*r-c*i*u+t*p*u+a*i*h-t*o*h)*E,e[12]=w*E,e[13]=(c*_*s-v*p*s+v*i*m-t*_*m-c*i*f+t*p*f)*E,e[14]=(v*o*s-a*_*s-v*i*l+t*_*l+a*i*f-t*o*f)*E,e[15]=(a*p*s-c*o*s+c*i*l-t*p*l-a*i*m+t*o*m)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,u=r*a,c=r*o;return this.set(u*a+i,u*o-s*l,u*l+s*o,0,u*o+s*l,c*o+i,c*l-s*a,0,u*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,c=a+a,p=o+o,m=r*u,h=r*c,v=r*p,_=a*c,f=a*p,d=o*p,x=l*u,y=l*c,g=l*p,w=i.x,M=i.y,E=i.z;return s[0]=(1-(_+d))*w,s[1]=(h+g)*w,s[2]=(v-y)*w,s[3]=0,s[4]=(h-g)*M,s[5]=(1-(m+d))*M,s[6]=(f+x)*M,s[7]=0,s[8]=(v+y)*E,s[9]=(f-x)*E,s[10]=(1-(m+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),o=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);let u=1/r,c=1/a,p=1/o;return Dn.elements[0]*=u,Dn.elements[1]*=u,Dn.elements[2]*=u,Dn.elements[4]*=c,Dn.elements[5]*=c,Dn.elements[6]*=c,Dn.elements[8]*=p,Dn.elements[9]*=p,Dn.elements[10]*=p,t.setFromRotationMatrix(Dn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=li){let l=this.elements,u=2*r/(t-e),c=2*r/(i-s),p=(t+e)/(t-e),m=(i+s)/(i-s),h,v;if(o===li)h=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ea)h=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=c,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=li){let l=this.elements,u=1/(t-e),c=1/(i-s),p=1/(a-r),m=(t+e)*u,h=(i+s)*c,v,_;if(o===li)v=(a+r)*p,_=-2*p;else if(o===ea)v=r*p,_=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ps=new B,Dn=new pt,Df=new B(0,0,0),Uf=new B(1,1,1),bi=new B,Rr=new B,gn=new B,Bc=new pt,zc=new vn,rn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],c=s[9],p=s[2],m=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nf=0,kc=new B,ms=new vn,ii=new pt,Cr=new B,Ys=new B,Ff=new B,Of=new vn,Hc=new B(1,0,0),Vc=new B(0,1,0),Gc=new B(0,0,1),Wc={type:"added"},Bf={type:"removed"},gs={type:"childadded",child:null},Ka={type:"childremoved",child:null},an=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new rn,i=new vn,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new tt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Cr.copy(e):Cr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Ys,Cr,this.up):ii.lookAt(Cr,Ys,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ii),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wc),gs.child=e,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bf),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wc),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,Ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Of,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let p=l[u];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),p=a(e.shapes),m=a(e.skeletons),h=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),p.length>0&&(i.shapes=p),m.length>0&&(i.skeletons=m),h.length>0&&(i.animations=h),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};an.DEFAULT_UP=new B(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new B,si=new B,eo=new B,ri=new B,_s=new B,xs=new B,Xc=new B,to=new B,no=new B,io=new B,so=new It,ro=new It,ao=new It,Wi=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Un.subVectors(s,t),si.subVectors(i,t),eo.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(si),l=Un.dot(eo),u=si.dot(si),c=si.dot(eo),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let m=1/p,h=(u*l-o*c)*m,v=(a*c-o*l)*m;return r.set(1-h-v,v,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return so.setScalar(0),ro.setScalar(0),ao.setScalar(0),so.fromBufferAttribute(e,t),ro.fromBufferAttribute(e,i),ao.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(so,r.x),a.addScaledVector(ro,r.y),a.addScaledVector(ao,r.z),a}static isFrontFacing(e,t,i,s){return Un.subVectors(i,t),si.subVectors(e,t),Un.cross(si).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Un.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,i),xs.subVectors(r,i),to.subVectors(e,i);let l=_s.dot(to),u=xs.dot(to);if(l<=0&&u<=0)return t.copy(i);no.subVectors(e,s);let c=_s.dot(no),p=xs.dot(no);if(c>=0&&p<=c)return t.copy(s);let m=l*p-c*u;if(m<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(_s,a);io.subVectors(e,r);let h=_s.dot(io),v=xs.dot(io);if(v>=0&&h<=v)return t.copy(r);let _=h*u-l*v;if(_<=0&&u>=0&&v<=0)return o=u/(u-v),t.copy(i).addScaledVector(xs,o);let f=c*v-h*p;if(f<=0&&p-c>=0&&h-v>=0)return Xc.subVectors(r,s),o=(p-c)/(p-c+(h-v)),t.copy(s).addScaledVector(Xc,o);let d=1/(f+_+m);return a=_*d,o=m*d,t.copy(i).addScaledVector(_s,a).addScaledVector(xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function oo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=ec(e,1),t=Gt(t,0,1),i=Gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=oo(a,r,e+1/3),this.g=oo(a,r,e),this.b=oo(a,r,e-1/3)}return ht.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=Vh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ht.fromWorkingColorSpace(Jt.copy(this),e),Math.round(Gt(Jt.r*255,0,255))*65536+Math.round(Gt(Jt.g*255,0,255))*256+Math.round(Gt(Jt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(Jt.copy(this),t);let i=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,u,c=(o+a)/2;if(o===a)l=0,u=0;else{let p=a-o;switch(u=c<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=zt){ht.fromWorkingColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,s=Jt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Ir);let i=er(Si.h,Ir.h,t),s=er(Si.s,Ir.s,t),r=er(Si.l,Ir.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new je;je.NAMES=Vh;var zf=0,Ci=class extends Ri{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=ts(),this.name="",this.blending=As,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=So,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bo&&(i.blendSrc=this.blendSrc),this.blendDst!==So&&(i.blendDst=this.blendDst),this.blendEquation!==Gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yn=class extends Ci{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new B,Pr=new xe,Wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rc,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Es(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Es(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Es(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Es(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Es(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}};var ra=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var aa=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var it=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},kf=0,wn=new pt,lo=new an,vs=new B,_n=new di,Zs=new di,Vt=new B,Pt=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hh(e)?aa:ra)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(_n.min,Zs.min),_n.expandByPoint(Vt),Vt.addVectors(_n.max,Zs.max),_n.expandByPoint(Vt)):(_n.expandByPoint(Zs.min),_n.expandByPoint(Zs.max))}_n.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)Vt.fromBufferAttribute(o,u),l&&(vs.fromBufferAttribute(e,u),Vt.add(vs)),s=Math.max(s,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new B,l[R]=new B;let u=new B,c=new B,p=new B,m=new xe,h=new xe,v=new xe,_=new B,f=new B;function d(R,b,S){u.fromBufferAttribute(i,R),c.fromBufferAttribute(i,b),p.fromBufferAttribute(i,S),m.fromBufferAttribute(r,R),h.fromBufferAttribute(r,b),v.fromBufferAttribute(r,S),c.sub(u),p.sub(u),h.sub(m),v.sub(m);let L=1/(h.x*v.y-v.x*h.y);isFinite(L)&&(_.copy(c).multiplyScalar(v.y).addScaledVector(p,-h.y).multiplyScalar(L),f.copy(p).multiplyScalar(h.x).addScaledVector(c,-v.x).multiplyScalar(L),o[R].add(_),o[b].add(_),o[S].add(_),l[R].add(f),l[b].add(f),l[S].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,b=x.length;R<b;++R){let S=x[R],L=S.start,W=S.count;for(let G=L,J=L+W;G<J;G+=3)d(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new B,g=new B,w=new B,M=new B;function E(R){w.fromBufferAttribute(s,R),M.copy(w);let b=o[R];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),g.crossVectors(M,b);let L=g.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,b=x.length;R<b;++R){let S=x[R],L=S.start,W=S.count;for(let G=L,J=L+W;G<J;G+=3)E(e.getX(G+0)),E(e.getX(G+1)),E(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,h=i.count;m<h;m++)i.setXYZ(m,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,u=new B,c=new B,p=new B;if(e)for(let m=0,h=e.count;m<h;m+=3){let v=e.getX(m+0),_=e.getX(m+1),f=e.getX(m+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,f),o.add(c),l.add(c),u.add(c),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,u.x,u.y,u.z)}else for(let m=0,h=t.count;m<h;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),i.setXYZ(m+0,c.x,c.y,c.z),i.setXYZ(m+1,c.x,c.y,c.z),i.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,p=o.normalized,m=new u.constructor(l.length*c),h=0,v=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*c;for(let d=0;d<c;d++)m[v++]=u[h++]}return new Wt(m,c,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,i);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let c=0,p=u.length;c<p;c++){let m=u[c],h=e(m,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let p=0,m=u.length;p<m;p++){let h=u[p];c.push(h.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(t))}let r=e.morphAttributes;for(let u in r){let c=[],p=r[u];for(let m=0,h=p.length;m<h;m++)c.push(p[m].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,c=a.length;u<c;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qc=new pt,Bi=new hl,Lr=new $i,Yc=new B,Dr=new B,Ur=new B,Nr=new B,co=new B,Fr=new B,Zc=new B,Or=new B,lt=class extends an{constructor(e=new Pt,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Fr.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let c=o[l],p=r[l];c!==0&&(co.fromBufferAttribute(p,e),a?Fr.addScaledVector(co,c):Fr.addScaledVector(co.sub(t),c))}t.add(Fr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(Lr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Lr,Yc)===null||Bi.origin.distanceToSquared(Yc)>(e.far-e.near)**2))&&(qc.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(qc),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,p=r.attributes.normal,m=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=m.length;v<_;v++){let f=m[v],d=a[f.materialIndex],x=Math.max(f.start,h.start),y=Math.min(o.count,Math.min(f.start+f.count,h.start+h.count));for(let g=x,w=y;g<w;g+=3){let M=o.getX(g),E=o.getX(g+1),R=o.getX(g+2);s=Br(this,d,e,i,u,c,p,M,E,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let v=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let f=v,d=_;f<d;f+=3){let x=o.getX(f),y=o.getX(f+1),g=o.getX(f+2);s=Br(this,a,e,i,u,c,p,x,y,g),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=m.length;v<_;v++){let f=m[v],d=a[f.materialIndex],x=Math.max(f.start,h.start),y=Math.min(l.count,Math.min(f.start+f.count,h.start+h.count));for(let g=x,w=y;g<w;g+=3){let M=g,E=g+1,R=g+2;s=Br(this,d,e,i,u,c,p,M,E,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let v=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let f=v,d=_;f<d;f+=3){let x=f,y=f+1,g=f+2;s=Br(this,a,e,i,u,c,p,x,y,g),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Hf(n,e,t,i,s,r,a,o){let l;if(e.side===un?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Zn,o),l===null)return null;Or.copy(o),Or.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Or);return u<t.near||u>t.far?null:{distance:u,point:Or.clone(),object:n}}function Br(n,e,t,i,s,r,a,o,l,u){n.getVertexPosition(o,Dr),n.getVertexPosition(l,Ur),n.getVertexPosition(u,Nr);let c=Hf(n,e,t,i,Dr,Ur,Nr,Zc);if(c){let p=new B;Wi.getBarycoord(Zc,Dr,Ur,Nr,p),s&&(c.uv=Wi.getInterpolatedAttribute(s,o,l,u,p,new xe)),r&&(c.uv1=Wi.getInterpolatedAttribute(r,o,l,u,p,new xe)),a&&(c.normal=Wi.getInterpolatedAttribute(a,o,l,u,p,new B),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let m={a:o,b:l,c:u,normal:new B,materialIndex:0};Wi.getNormal(Dr,Ur,Nr,m.normal),c.face=m,c.barycoord=p}return c}var on=class n extends Pt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],c=[],p=[],m=0,h=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(p,2));function v(_,f,d,x,y,g,w,M,E,R,b){let S=g/E,L=w/R,W=g/2,G=w/2,J=M/2,re=E+1,Q=R+1,pe=0,j=0,me=new B;for(let Ce=0;Ce<Q;Ce++){let fe=Ce*L-G;for(let He=0;He<re;He++){let Me=He*S-W;me[_]=Me*x,me[f]=fe*y,me[d]=J,u.push(me.x,me.y,me.z),me[_]=0,me[f]=0,me[d]=M>0?1:-1,c.push(me.x,me.y,me.z),p.push(He/E),p.push(1-Ce/R),pe+=1}}for(let Ce=0;Ce<R;Ce++)for(let fe=0;fe<E;fe++){let He=m+fe+re*Ce,Me=m+fe+re*(Ce+1),te=m+(fe+1)+re*(Ce+1),ie=m+(fe+1)+re*Ce;l.push(He,Me,ie),l.push(Me,te,ie),j+=6}o.addGroup(h,j,b),h+=j,m+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=Fs(n[t]);for(let s in i)e[s]=i[s]}return e}function Vf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Gf={clone:Fs,merge:nn},Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Ci{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},oa=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=li}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new B,$c=new xe,Jc=new xe,sn=class extends oa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,$c,Jc),t.subVectors(Jc,$c)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ks*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/u,s*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=-90,Ms=1,ul=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(ys,Ms,e,t);s.layers=this.layers,this.add(s);let r=new sn(ys,Ms,e,t);r.layers=this.layers,this.add(r);let a=new sn(ys,Ms,e,t);a.layers=this.layers,this.add(a);let o=new sn(ys,Ms,e,t);o.layers=this.layers,this.add(o);let l=new sn(ys,Ms,e,t);l.layers=this.layers,this.add(l);let u=new sn(ys,Ms,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,c]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,u),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(p,m,h),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},la=class extends fn{constructor(e,t,i,s,r,a,o,l,u,c){e=e!==void 0?e:[],t=t!==void 0?t:Ls,super(e,t,i,s,r,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fl=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new la(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Ti});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Xn),new ul(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ho=new B,qf=new B,Yf=new tt,oi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ho.subVectors(i,t).cross(qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ho),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Yf.getNormalMatrix(e),s=this.coplanarPoint(ho).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new $i,zr=new B,ar=class{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],c=s[5],p=s[6],m=s[7],h=s[8],v=s[9],_=s[10],f=s[11],d=s[12],x=s[13],y=s[14],g=s[15];if(i[0].setComponents(l-r,m-u,f-h,g-d).normalize(),i[1].setComponents(l+r,m+u,f+h,g+d).normalize(),i[2].setComponents(l+a,m+c,f+v,g+x).normalize(),i[3].setComponents(l-a,m-c,f-v,g-x).normalize(),i[4].setComponents(l-o,m-p,f-_,g-y).normalize(),t===li)i[5].setComponents(l+o,m+p,f+_,g+y).normalize();else if(t===ea)i[5].setComponents(o,p,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(zr.x=s.normal.x>0?e.max.x:e.min.x,zr.y=s.normal.y>0?e.max.y:e.min.y,zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Zf(n){let e=new WeakMap;function t(o,l){let u=o.array,c=o.usage,p=u.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,u,c),o.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,u){let c=l.array,p=l.updateRanges;if(n.bindBuffer(u,o),p.length===0)n.bufferSubData(u,0,c);else{p.sort((h,v)=>h.start-v.start);let m=0;for(let h=1;h<p.length;h++){let v=p[m],_=p[h];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++m,p[m]=_)}p.length=m+1;for(let h=0,v=p.length;h<v;h++){let _=p[h];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var Qt=class n extends Pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),u=o+1,c=l+1,p=e/o,m=t/l,h=[],v=[],_=[],f=[];for(let d=0;d<c;d++){let x=d*m-a;for(let y=0;y<u;y++){let g=y*p-r;v.push(g,-x,0),_.push(0,0,1),f.push(y/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){let y=x+u*d,g=x+u*(d+1),w=x+1+u*(d+1),M=x+1+u*d;h.push(y,g,M),h.push(g,w,M)}this.setIndex(h),this.setAttribute("position",new it(v,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},$f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,td=`#ifdef USE_AOMAP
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
#endif`,nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,id=`#ifdef USE_BATCHING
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
#endif`,sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ld=`#ifdef USE_IRIDESCENCE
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
#endif`,cd=`#ifdef USE_BUMPMAP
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
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xd=`#define PI 3.141592653589793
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
} // validated`,vd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yd=`vec3 transformedNormal = objectNormal;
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
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ud=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fd=`#ifdef USE_GRADIENTMAP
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
}`,Od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kd=`uniform bool receiveShadow;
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
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qd=`PhysicalMaterial material;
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
#endif`,Yd=`struct PhysicalMaterial {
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
}`,Zd=`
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$p=`uniform sampler2D t2D;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,nm=`#define DISTANCE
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
}`,im=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,dm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,_m=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,vm=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,Mm=`#define TOON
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
}`,bm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,wm=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:$f,alphahash_pars_fragment:Jf,alphamap_fragment:Qf,alphamap_pars_fragment:jf,alphatest_fragment:Kf,alphatest_pars_fragment:ed,aomap_fragment:td,aomap_pars_fragment:nd,batching_pars_vertex:id,batching_vertex:sd,begin_vertex:rd,beginnormal_vertex:ad,bsdfs:od,iridescence_fragment:ld,bumpmap_pars_fragment:cd,clipping_planes_fragment:hd,clipping_planes_pars_fragment:ud,clipping_planes_pars_vertex:fd,clipping_planes_vertex:dd,color_fragment:pd,color_pars_fragment:md,color_pars_vertex:gd,color_vertex:_d,common:xd,cube_uv_reflection_fragment:vd,defaultnormal_vertex:yd,displacementmap_pars_vertex:Md,displacementmap_vertex:bd,emissivemap_fragment:Sd,emissivemap_pars_fragment:Ed,colorspace_fragment:wd,colorspace_pars_fragment:Td,envmap_fragment:Ad,envmap_common_pars_fragment:Rd,envmap_pars_fragment:Cd,envmap_pars_vertex:Id,envmap_physical_pars_fragment:Hd,envmap_vertex:Pd,fog_vertex:Ld,fog_pars_vertex:Dd,fog_fragment:Ud,fog_pars_fragment:Nd,gradientmap_pars_fragment:Fd,lightmap_pars_fragment:Od,lights_lambert_fragment:Bd,lights_lambert_pars_fragment:zd,lights_pars_begin:kd,lights_toon_fragment:Vd,lights_toon_pars_fragment:Gd,lights_phong_fragment:Wd,lights_phong_pars_fragment:Xd,lights_physical_fragment:qd,lights_physical_pars_fragment:Yd,lights_fragment_begin:Zd,lights_fragment_maps:$d,lights_fragment_end:Jd,logdepthbuf_fragment:Qd,logdepthbuf_pars_fragment:jd,logdepthbuf_pars_vertex:Kd,logdepthbuf_vertex:ep,map_fragment:tp,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphinstance_vertex:op,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:hp,morphtarget_vertex:up,normal_fragment_begin:fp,normal_fragment_maps:dp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:vp,clearcoat_pars_fragment:yp,iridescence_pars_fragment:Mp,opaque_fragment:bp,packing:Sp,premultiplied_alpha_fragment:Ep,project_vertex:wp,dithering_fragment:Tp,dithering_pars_fragment:Ap,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Ip,shadowmap_pars_vertex:Pp,shadowmap_vertex:Lp,shadowmask_pars_fragment:Dp,skinbase_vertex:Up,skinning_pars_vertex:Np,skinning_vertex:Fp,skinnormal_vertex:Op,specularmap_fragment:Bp,specularmap_pars_fragment:zp,tonemapping_fragment:kp,tonemapping_pars_fragment:Hp,transmission_fragment:Vp,transmission_pars_fragment:Gp,uv_pars_fragment:Wp,uv_pars_vertex:Xp,uv_vertex:qp,worldpos_vertex:Yp,background_vert:Zp,background_frag:$p,backgroundCube_vert:Jp,backgroundCube_frag:Qp,cube_vert:jp,cube_frag:Kp,depth_vert:em,depth_frag:tm,distanceRGBA_vert:nm,distanceRGBA_frag:im,equirect_vert:sm,equirect_frag:rm,linedashed_vert:am,linedashed_frag:om,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:fm,meshmatcap_frag:dm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:_m,meshphysical_vert:xm,meshphysical_frag:vm,meshtoon_vert:ym,meshtoon_frag:Mm,points_vert:bm,points_frag:Sm,shadow_vert:Em,shadow_frag:wm,sprite_vert:Tm,sprite_frag:Am},Pe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Wn={basic:{uniforms:nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:nn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:nn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:nn([Pe.points,Pe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:nn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:nn([Pe.common,Pe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:nn([Pe.sprite,Pe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:nn([Pe.common,Pe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:nn([Pe.lights,Pe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Wn.physical={uniforms:nn([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var kr={r:0,b:0,g:0},ki=new rn,Rm=new pt;function Cm(n,e,t,i,s,r,a){let o=new je(0),l=r===!0?0:1,u,c,p=null,m=0,h=null;function v(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function _(x){let y=!1,g=v(x);g===null?d(o,l):g&&g.isColor&&(d(g,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(x,y){let g=v(y);g&&(g.isCubeTexture||g.mapping===Ta)?(c===void 0&&(c=new lt(new on(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Fs(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ki.copy(y.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(ki)),c.material.toneMapped=ht.getTransfer(g.colorSpace)!==vt,(p!==g||m!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,p=g,m=g.version,h=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(u===void 0&&(u=new lt(new Qt(2,2),new $n({name:"BackgroundMaterial",uniforms:Fs(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=g,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=ht.getTransfer(g.colorSpace)!==vt,g.matrixAutoUpdate===!0&&g.updateMatrix(),u.material.uniforms.uvTransform.value.copy(g.matrix),(p!==g||m!==g.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,p=g,m=g.version,h=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null))}function d(x,y){x.getRGB(kr,Gh(n)),i.buffers.color.setClear(kr.r,kr.g,kr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:_,addToRenderList:f}}function Im(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,a=!1;function o(S,L,W,G,J){let re=!1,Q=p(G,W,L);r!==Q&&(r=Q,u(r.object)),re=h(S,G,W,J),re&&v(S,G,W,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,g(S,L,W,G),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return n.createVertexArray()}function u(S){return n.bindVertexArray(S)}function c(S){return n.deleteVertexArray(S)}function p(S,L,W){let G=W.wireframe===!0,J=i[S.id];J===void 0&&(J={},i[S.id]=J);let re=J[L.id];re===void 0&&(re={},J[L.id]=re);let Q=re[G];return Q===void 0&&(Q=m(l()),re[G]=Q),Q}function m(S){let L=[],W=[],G=[];for(let J=0;J<t;J++)L[J]=0,W[J]=0,G[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:W,attributeDivisors:G,object:S,attributes:{},index:null}}function h(S,L,W,G){let J=r.attributes,re=L.attributes,Q=0,pe=W.getAttributes();for(let j in pe)if(pe[j].location>=0){let Ce=J[j],fe=re[j];if(fe===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),Ce===void 0||Ce.attribute!==fe||fe&&Ce.data!==fe.data)return!0;Q++}return r.attributesNum!==Q||r.index!==G}function v(S,L,W,G){let J={},re=L.attributes,Q=0,pe=W.getAttributes();for(let j in pe)if(pe[j].location>=0){let Ce=re[j];Ce===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(Ce=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(Ce=S.instanceColor));let fe={};fe.attribute=Ce,Ce&&Ce.data&&(fe.data=Ce.data),J[j]=fe,Q++}r.attributes=J,r.attributesNum=Q,r.index=G}function _(){let S=r.newAttributes;for(let L=0,W=S.length;L<W;L++)S[L]=0}function f(S){d(S,0)}function d(S,L){let W=r.newAttributes,G=r.enabledAttributes,J=r.attributeDivisors;W[S]=1,G[S]===0&&(n.enableVertexAttribArray(S),G[S]=1),J[S]!==L&&(n.vertexAttribDivisor(S,L),J[S]=L)}function x(){let S=r.newAttributes,L=r.enabledAttributes;for(let W=0,G=L.length;W<G;W++)L[W]!==S[W]&&(n.disableVertexAttribArray(W),L[W]=0)}function y(S,L,W,G,J,re,Q){Q===!0?n.vertexAttribIPointer(S,L,W,J,re):n.vertexAttribPointer(S,L,W,G,J,re)}function g(S,L,W,G){_();let J=G.attributes,re=W.getAttributes(),Q=L.defaultAttributeValues;for(let pe in re){let j=re[pe];if(j.location>=0){let me=J[pe];if(me===void 0&&(pe==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),pe==="instanceColor"&&S.instanceColor&&(me=S.instanceColor)),me!==void 0){let Ce=me.normalized,fe=me.itemSize,He=e.get(me);if(He===void 0)continue;let Me=He.buffer,te=He.type,ie=He.bytesPerElement,Fe=te===n.INT||te===n.UNSIGNED_INT||me.gpuType===ql;if(me.isInterleavedBufferAttribute){let ve=me.data,z=ve.stride,O=me.offset;if(ve.isInstancedInterleavedBuffer){for(let $=0;$<j.locationSize;$++)d(j.location+$,ve.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let $=0;$<j.locationSize;$++)f(j.location+$);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let $=0;$<j.locationSize;$++)y(j.location+$,fe/j.locationSize,te,Ce,z*ie,(O+fe/j.locationSize*$)*ie,Fe)}else{if(me.isInstancedBufferAttribute){for(let ve=0;ve<j.locationSize;ve++)d(j.location+ve,me.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ve=0;ve<j.locationSize;ve++)f(j.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let ve=0;ve<j.locationSize;ve++)y(j.location+ve,fe/j.locationSize,te,Ce,fe*ie,fe/j.locationSize*ve*ie,Fe)}}else if(Q!==void 0){let Ce=Q[pe];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv(j.location,Ce);break;case 3:n.vertexAttrib3fv(j.location,Ce);break;case 4:n.vertexAttrib4fv(j.location,Ce);break;default:n.vertexAttrib1fv(j.location,Ce)}}}}x()}function w(){R();for(let S in i){let L=i[S];for(let W in L){let G=L[W];for(let J in G)c(G[J].object),delete G[J];delete L[W]}delete i[S]}}function M(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let W in L){let G=L[W];for(let J in G)c(G[J].object),delete G[J];delete L[W]}delete i[S.id]}function E(S){for(let L in i){let W=i[L];if(W[S.id]===void 0)continue;let G=W[S.id];for(let J in G)c(G[J].object),delete G[J];delete W[S.id]}}function R(){b(),a=!0,r!==s&&(r=s,u(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:f,disableUnusedAttributes:x}}function Pm(n,e,t){let i;function s(u){i=u}function r(u,c){n.drawArrays(i,u,c),t.update(c,i,1)}function a(u,c,p){p!==0&&(n.drawArraysInstanced(i,u,c,p),t.update(c,i,p))}function o(u,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,p);let h=0;for(let v=0;v<p;v++)h+=c[v];t.update(h,i,1)}function l(u,c,p,m){if(p===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let v=0;v<u.length;v++)a(u[v],c[v],m[v]);else{h.multiDrawArraysInstancedWEBGL(i,u,0,c,0,m,0,p);let v=0;for(let _=0;_<p;_++)v+=c[_]*m[_];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Lm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Nn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ui&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==qn&&!R)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let p=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=v>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reverseDepthBuffer:m,maxTextures:h,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:w,maxSamples:M}}function Dm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new oi,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let h=p.length!==0||m||i!==0||s;return s=m,i=p.length,h},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){t=c(p,m,0)},this.setState=function(p,m,h){let v=p.clippingPlanes,_=p.clipIntersection,f=p.clipShadows,d=n.get(p);if(!s||v===null||v.length===0||r&&!f)r?c(null):u();else{let x=r?0:i,y=x*4,g=d.clippingState||null;l.value=g,g=c(v,m,y,h);for(let w=0;w!==y;++w)g[w]=t[w];d.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(p,m,h,v){let _=p!==null?p.length:0,f=null;if(_!==0){if(f=l.value,v!==!0||f===null){let d=h+_*4,x=m.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<d)&&(f=new Float32Array(d));for(let y=0,g=h;y!==_;++y,g+=4)a.copy(p[y]).applyMatrix4(x,o),a.normal.toArray(f,g),f[g+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}function Um(n){let e=new WeakMap;function t(a,o){return o===Po?a.mapping=Ls:o===Lo&&(a.mapping=Ds),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Po||o===Lo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new fl(l.height);return u.fromEquirectangularTexture(n,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ca=class extends oa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ws=4,Qc=[.125,.215,.35,.446,.526,.582],Xi=20,uo=new ca,jc=new je,fo=null,po=0,mo=0,go=!1,Vi=(1+Math.sqrt(5))/2,bs=1/Vi,Kc=[new B(-Vi,bs,0),new B(Vi,bs,0),new B(-bs,0,Vi),new B(bs,0,Vi),new B(0,Vi,-bs),new B(0,Vi,bs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],ha=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fo,po,mo),this._renderer.xr.enabled=go,e.scissorTest=!1,Hr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ls||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:dr,format:Nn,colorSpace:Bs,depthBuffer:!1},s=eh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nm(r)),this._blurMaterial=Fm(r,e,t)}return s}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,uo)}_sceneToCubeUV(e,t,i,s){let o=new sn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,p=c.autoClear,m=c.toneMapping;c.getClearColor(jc),c.toneMapping=Yn,c.autoClear=!1;let h=new yn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),v=new lt(new on,h),_=!1,f=e.background;f?f.isColor&&(h.color.copy(f),e.background=null,_=!0):(h.color.copy(jc),_=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(o.up.set(0,l[d],0),o.lookAt(u[d],0,0)):x===1?(o.up.set(0,0,l[d]),o.lookAt(0,u[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,u[d]));let y=this._cubeSize;Hr(s,x*y,d>2?y:0,y,y),c.setRenderTarget(s),_&&c.render(v,o),c.render(e,o)}v.geometry.dispose(),v.material.dispose(),c.toneMapping=m,c.autoClear=p,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ls||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=th());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Hr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,uo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kc[(s-r-1)%Kc.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,p=new lt(this._lodPlanes[s],u),m=u.uniforms,h=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Xi-1),_=r/v,f=isFinite(r)?1+Math.floor(c*_):Xi;f>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Xi}`);let d=[],x=0;for(let E=0;E<Xi;++E){let R=E/_,b=Math.exp(-R*R/2);d.push(b),E===0?x+=b:E<f&&(x+=2*b)}for(let E=0;E<d.length;E++)d[E]=d[E]/x;m.envMap.value=e.texture,m.samples.value=f,m.weights.value=d,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:y}=this;m.dTheta.value=v,m.mipInt.value=y-i;let g=this._sizeLods[s],w=3*g*(s>y-ws?s-y+ws:0),M=4*(this._cubeSize-g);Hr(t,w,M,3*g,2*g),l.setRenderTarget(t),l.render(p,uo)}};function Nm(n){let e=[],t=[],i=[],s=n,r=n-ws+1+Qc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-ws?l=Qc[a-n+ws-1]:a===0&&(l=0),i.push(l);let u=1/(o-2),c=-u,p=1+u,m=[c,c,p,c,p,p,c,c,p,p,c,p],h=6,v=6,_=3,f=2,d=1,x=new Float32Array(_*v*h),y=new Float32Array(f*v*h),g=new Float32Array(d*v*h);for(let M=0;M<h;M++){let E=M%3*2/3-1,R=M>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];x.set(b,_*v*M),y.set(m,f*v*M);let S=[M,M,M,M,M,M];g.set(S,d*v*M)}let w=new Pt;w.setAttribute("position",new Wt(x,_)),w.setAttribute("uv",new Wt(y,f)),w.setAttribute("faceIndex",new Wt(g,d)),e.push(w),s>ws&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function eh(n,e,t){let i=new fi(n,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Fm(n,e,t){let i=new Float32Array(Xi),s=new B(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function th(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function nh(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}function Om(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,u=l===Po||l===Lo,c=l===Ls||l===Ds;if(u||c){let p=e.get(o),m=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return t===null&&(t=new ha(n)),p=u?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{let h=o.image;return u&&h&&h.height>0||c&&h&&s(h)?(t===null&&(t=new ha(n)),p=u?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",r),p.texture):null}}}return o}function s(o){let l=0,u=6;for(let c=0;c<u;c++)o[c]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Bm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function zm(n,e,t,i){let s={},r=new WeakMap;function a(p){let m=p.target;m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);for(let v in m.morphAttributes){let _=m.morphAttributes[v];for(let f=0,d=_.length;f<d;f++)e.remove(_[f])}m.removeEventListener("dispose",a),delete s[m.id];let h=r.get(m);h&&(e.remove(h),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(p,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,t.memory.geometries++),m}function l(p){let m=p.attributes;for(let v in m)e.update(m[v],n.ARRAY_BUFFER);let h=p.morphAttributes;for(let v in h){let _=h[v];for(let f=0,d=_.length;f<d;f++)e.update(_[f],n.ARRAY_BUFFER)}}function u(p){let m=[],h=p.index,v=p.attributes.position,_=0;if(h!==null){let x=h.array;_=h.version;for(let y=0,g=x.length;y<g;y+=3){let w=x[y+0],M=x[y+1],E=x[y+2];m.push(w,M,M,E,E,w)}}else if(v!==void 0){let x=v.array;_=v.version;for(let y=0,g=x.length/3-1;y<g;y+=3){let w=y+0,M=y+1,E=y+2;m.push(w,M,M,E,E,w)}}else return;let f=new(Hh(m)?aa:ra)(m,1);f.version=_;let d=r.get(p);d&&e.remove(d),r.set(p,f)}function c(p){let m=r.get(p);if(m){let h=p.index;h!==null&&m.version<h.version&&u(p)}else u(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:c}}function km(n,e,t){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,h){n.drawElements(i,h,r,m*a),t.update(h,i,1)}function u(m,h,v){v!==0&&(n.drawElementsInstanced(i,h,r,m*a,v),t.update(h,i,v))}function c(m,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,m,0,v);let f=0;for(let d=0;d<v;d++)f+=h[d];t.update(f,i,1)}function p(m,h,v,_){if(v===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<m.length;d++)u(m[d]/a,h[d],_[d]);else{f.multiDrawElementsInstancedWEBGL(i,h,0,r,m,0,_,0,v);let d=0;for(let x=0;x<v;x++)d+=h[x]*_[x];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=p}function Hm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Vm(n,e,t){let i=new WeakMap,s=new It;function r(a,o,l){let u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,m=i.get(o);if(m===void 0||m.count!==p){let b=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",b)};m!==void 0&&m.texture.dispose();let h=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;h===!0&&(y=1),v===!0&&(y=2),_===!0&&(y=3);let g=o.attributes.position.count*y,w=1;g>e.maxTextureSize&&(w=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let M=new Float32Array(g*w*4*p),E=new ia(M,g,w,p);E.type=qn,E.needsUpdate=!0;let R=y*4;for(let S=0;S<p;S++){let L=f[S],W=d[S],G=x[S],J=g*w*4*S;for(let re=0;re<L.count;re++){let Q=re*R;h===!0&&(s.fromBufferAttribute(L,re),M[J+Q+0]=s.x,M[J+Q+1]=s.y,M[J+Q+2]=s.z,M[J+Q+3]=0),v===!0&&(s.fromBufferAttribute(W,re),M[J+Q+4]=s.x,M[J+Q+5]=s.y,M[J+Q+6]=s.z,M[J+Q+7]=0),_===!0&&(s.fromBufferAttribute(G,re),M[J+Q+8]=s.x,M[J+Q+9]=s.y,M[J+Q+10]=s.z,M[J+Q+11]=G.itemSize===4?s.w:1)}}m={count:p,texture:E,size:new xe(g,w)},i.set(o,m),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<u.length;_++)h+=u[_];let v=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function Gm(n,e,t,i){let s=new WeakMap;function r(l){let u=i.render.frame,c=l.geometry,p=e.get(l,c);if(s.get(p)!==u&&(e.update(p),s.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return p}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var ua=class extends fn{constructor(e,t,i,s,r,a,o,l,u,c=Rs){if(c!==Rs&&c!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Rs&&(i=Zi),i===void 0&&c===Ns&&(i=Us),super(null,s,r,a,o,l,c,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xh=new fn,ih=new ua(1,1),qh=new ia,Yh=new cl,Zh=new la,sh=[],rh=[],ah=new Float32Array(16),oh=new Float32Array(9),lh=new Float32Array(4);function zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=sh[s];if(r===void 0&&(r=new Float32Array(s),sh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ra(n,e){let t=rh[e];t===void 0&&(t=new Int32Array(e),rh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function Ym(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function Zm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,i))return;lh.set(i),n.uniformMatrix2fv(this.addr,!1,lh),Ht(t,i)}}function $m(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,i))return;oh.set(i),n.uniformMatrix3fv(this.addr,!1,oh),Ht(t,i)}}function Jm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,i))return;ah.set(i),n.uniformMatrix4fv(this.addr,!1,ah),Ht(t,i)}}function Qm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function Km(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function t0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function i0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function s0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function r0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ih.compareFunction=kh,r=ih):r=Xh,t.setTexture2D(e||r,s)}function a0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Yh,s)}function o0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Zh,s)}function l0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qh,s)}function c0(n){switch(n){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return Zm;case 35675:return $m;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return jm;case 35668:case 35672:return Km;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}function h0(n,e){n.uniform1fv(this.addr,e)}function u0(n,e){let t=zs(e,this.size,2);n.uniform2fv(this.addr,t)}function f0(n,e){let t=zs(e,this.size,3);n.uniform3fv(this.addr,t)}function d0(n,e){let t=zs(e,this.size,4);n.uniform4fv(this.addr,t)}function p0(n,e){let t=zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function m0(n,e){let t=zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g0(n,e){let t=zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _0(n,e){n.uniform1iv(this.addr,e)}function x0(n,e){n.uniform2iv(this.addr,e)}function v0(n,e){n.uniform3iv(this.addr,e)}function y0(n,e){n.uniform4iv(this.addr,e)}function M0(n,e){n.uniform1uiv(this.addr,e)}function b0(n,e){n.uniform2uiv(this.addr,e)}function S0(n,e){n.uniform3uiv(this.addr,e)}function E0(n,e){n.uniform4uiv(this.addr,e)}function w0(n,e,t){let i=this.cache,s=e.length,r=Ra(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Xh,r[a])}function T0(n,e,t){let i=this.cache,s=e.length,r=Ra(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yh,r[a])}function A0(n,e,t){let i=this.cache,s=e.length,r=Ra(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Zh,r[a])}function R0(n,e,t){let i=this.cache,s=e.length,r=Ra(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qh,r[a])}function C0(n){switch(n){case 5126:return h0;case 35664:return u0;case 35665:return f0;case 35666:return d0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return _0;case 35667:case 35671:return x0;case 35668:case 35672:return v0;case 35669:case 35673:return y0;case 5125:return M0;case 36294:return b0;case 36295:return S0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return R0}}var dl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c0(t.type)}},pl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C0(t.type)}},ml=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},_o=/(\w+)(\])?(\[|\.)?/g;function ch(n,e){n.seq.push(e),n.map[e.id]=e}function I0(n,e,t){let i=n.name,s=i.length;for(_o.lastIndex=0;;){let r=_o.exec(i),a=_o.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){ch(t,u===void 0?new dl(o,n,e):new pl(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new ml(o),ch(t,p)),t=p}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);I0(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function hh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var P0=37297,L0=0;function D0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var uh=new tt;function U0(n){ht._getMatrix(uh,ht.workingColorSpace,n);let e=`mat3( ${uh.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case Aa:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+D0(n.getShaderSource(e),a)}else return s}function N0(n,e){let t=U0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F0(n,e){let t;switch(e){case Xu:t="Linear";break;case qu:t="Reinhard";break;case Yu:t="Cineon";break;case Zu:t="ACESFilmic";break;case Ju:t="AgX";break;case Qu:t="Neutral";break;case $u:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vr=new B;function O0(){ht.getLuminanceCoefficients(Vr);let n=Vr.x.toFixed(4),e=Vr.y.toFixed(4),t=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function z0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function k0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function js(n){return n!==""}function dh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ph(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H0=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(n){return n.replace(H0,G0)}var V0=new Map;function G0(n,e){let t=nt[e];if(t===void 0){let i=V0.get(e);if(i!==void 0)t=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return gl(t)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(n){return n.replace(W0,X0)}function X0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function q0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ch?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Y0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ls:case Ds:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Z0(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ds&&(e="ENVMAP_MODE_REFRACTION"),e}function $0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xl:e="ENVMAP_BLENDING_MULTIPLY";break;case Gu:e="ENVMAP_BLENDING_MIX";break;case Wu:e="ENVMAP_BLENDING_ADD";break}return e}function J0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Q0(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=q0(t),u=Y0(t),c=Z0(t),p=$0(t),m=J0(t),h=B0(t),v=z0(r),_=s.createProgram(),f,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(js).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(js).join(`
`),d.length>0&&(d+=`
`)):(f=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),d=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?nt.tonemapping_pars_fragment:"",t.toneMapping!==Yn?F0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,N0("linearToOutputTexel",t.outputColorSpace),O0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(js).join(`
`)),a=gl(a),a=dh(a,t),a=ph(a,t),o=gl(o),o=dh(o,t),o=ph(o,t),a=mh(a),o=mh(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=x+f+a,g=x+d+o,w=hh(s,s.VERTEX_SHADER,y),M=hh(s,s.FRAGMENT_SHADER,g);s.attachShader(_,w),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(L){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(_).trim(),G=s.getShaderInfoLog(w).trim(),J=s.getShaderInfoLog(M).trim(),re=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(re=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,M);else{let pe=fh(s,w,"vertex"),j=fh(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+pe+`
`+j)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||J==="")&&(Q=!1);Q&&(L.diagnostics={runnable:re,programLog:W,vertexShader:{log:G,prefix:f},fragmentShader:{log:J,prefix:d}})}s.deleteShader(w),s.deleteShader(M),R=new Is(s,_),b=k0(s,_)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,P0)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=M,this}var j0=0,_l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xl(e),t.set(e,i)),i}},xl=class{constructor(e){this.id=j0++,this.code=e,this.usedTimes=0}};function K0(n,e,t,i,s,r,a){let o=new sa,l=new _l,u=new Set,c=[],p=s.logarithmicDepthBuffer,m=s.vertexTextures,h=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return u.add(b),b===0?"uv":`uv${b}`}function f(b,S,L,W,G){let J=W.fog,re=G.geometry,Q=b.isMeshStandardMaterial?W.environment:null,pe=(b.isMeshStandardMaterial?t:e).get(b.envMap||Q),j=pe&&pe.mapping===Ta?pe.image.height:null,me=v[b.type];b.precision!==null&&(h=s.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let Ce=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,fe=Ce!==void 0?Ce.length:0,He=0;re.morphAttributes.position!==void 0&&(He=1),re.morphAttributes.normal!==void 0&&(He=2),re.morphAttributes.color!==void 0&&(He=3);let Me,te,ie,Fe;if(me){let ut=Wn[me];Me=ut.vertexShader,te=ut.fragmentShader}else Me=b.vertexShader,te=b.fragmentShader,l.update(b),ie=l.getVertexShaderID(b),Fe=l.getFragmentShaderID(b);let ve=n.getRenderTarget(),z=n.state.buffers.depth.getReversed(),O=G.isInstancedMesh===!0,$=G.isBatchedMesh===!0,ne=!!b.map,N=!!b.matcap,Y=!!pe,P=!!b.aoMap,ge=!!b.lightMap,K=!!b.bumpMap,ye=!!b.normalMap,ce=!!b.displacementMap,Le=!!b.emissiveMap,Re=!!b.metalnessMap,I=!!b.roughnessMap,T=b.anisotropy>0,X=b.clearcoat>0,se=b.dispersion>0,ue=b.iridescence>0,ae=b.sheen>0,Ve=b.transmission>0,Te=T&&!!b.anisotropyMap,Be=X&&!!b.clearcoatMap,st=X&&!!b.clearcoatNormalMap,_e=X&&!!b.clearcoatRoughnessMap,ze=ue&&!!b.iridescenceMap,Ze=ue&&!!b.iridescenceThicknessMap,$e=ae&&!!b.sheenColorMap,ke=ae&&!!b.sheenRoughnessMap,at=!!b.specularMap,Qe=!!b.specularColorMap,mt=!!b.specularIntensityMap,k=Ve&&!!b.transmissionMap,Ae=Ve&&!!b.thicknessMap,ee=!!b.gradientMap,oe=!!b.alphaMap,De=b.alphaTest>0,Ue=!!b.alphaHash,Ke=!!b.extensions,Mt=Yn;b.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let Ut={shaderID:me,shaderType:b.type,shaderName:b.name,vertexShader:Me,fragmentShader:te,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:Fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:$,batchingColor:$&&G._colorsTexture!==null,instancing:O,instancingColor:O&&G.instanceColor!==null,instancingMorph:O&&G.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Bs,alphaToCoverage:!!b.alphaToCoverage,map:ne,matcap:N,envMap:Y,envMapMode:Y&&pe.mapping,envMapCubeUVHeight:j,aoMap:P,lightMap:ge,bumpMap:K,normalMap:ye,displacementMap:m&&ce,emissiveMap:Le,normalMapObjectSpace:ye&&b.normalMapType===tf,normalMapTangentSpace:ye&&b.normalMapType===Kl,metalnessMap:Re,roughnessMap:I,anisotropy:T,anisotropyMap:Te,clearcoat:X,clearcoatMap:Be,clearcoatNormalMap:st,clearcoatRoughnessMap:_e,dispersion:se,iridescence:ue,iridescenceMap:ze,iridescenceThicknessMap:Ze,sheen:ae,sheenColorMap:$e,sheenRoughnessMap:ke,specularMap:at,specularColorMap:Qe,specularIntensityMap:mt,transmission:Ve,transmissionMap:k,thicknessMap:Ae,gradientMap:ee,opaque:b.transparent===!1&&b.blending===As&&b.alphaToCoverage===!1,alphaMap:oe,alphaTest:De,alphaHash:Ue,combine:b.combine,mapUv:ne&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:ge&&_(b.lightMap.channel),bumpMapUv:K&&_(b.bumpMap.channel),normalMapUv:ye&&_(b.normalMap.channel),displacementMapUv:ce&&_(b.displacementMap.channel),emissiveMapUv:Le&&_(b.emissiveMap.channel),metalnessMapUv:Re&&_(b.metalnessMap.channel),roughnessMapUv:I&&_(b.roughnessMap.channel),anisotropyMapUv:Te&&_(b.anisotropyMap.channel),clearcoatMapUv:Be&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:st&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ke&&_(b.sheenRoughnessMap.channel),specularMapUv:at&&_(b.specularMap.channel),specularColorMapUv:Qe&&_(b.specularColorMap.channel),specularIntensityMapUv:mt&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:Ae&&_(b.thicknessMap.channel),alphaMapUv:oe&&_(b.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(ye||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!re.attributes.uv&&(ne||oe),fog:!!J,useFog:b.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:z,skinning:G.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:He,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:ne&&b.map.isVideoTexture===!0&&ht.getTransfer(b.map.colorSpace)===vt,decodeVideoTextureEmissive:Le&&b.emissiveMap.isVideoTexture===!0&&ht.getTransfer(b.emissiveMap.colorSpace)===vt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ct,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ke&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&b.extensions.multiDraw===!0||$)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ut.vertexUv1s=u.has(1),Ut.vertexUv2s=u.has(2),Ut.vertexUv3s=u.has(3),u.clear(),Ut}function d(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(x(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function g(b){let S=v[b.type],L;if(S){let W=Wn[S];L=Gf.clone(W.uniforms)}else L=b.uniforms;return L}function w(b,S){let L;for(let W=0,G=c.length;W<G;W++){let J=c[W];if(J.cacheKey===S){L=J,++L.usedTimes;break}}return L===void 0&&(L=new Q0(n,S,b,r),c.push(L)),L}function M(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),b.destroy()}}function E(b){l.remove(b)}function R(){l.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:g,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:R}}function eg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function tg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function _h(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p,m,h,v,_,f){let d=n[e];return d===void 0?(d={id:p.id,object:p,geometry:m,material:h,groupOrder:v,renderOrder:p.renderOrder,z:_,group:f},n[e]=d):(d.id=p.id,d.object=p,d.geometry=m,d.material=h,d.groupOrder=v,d.renderOrder=p.renderOrder,d.z=_,d.group=f),e++,d}function o(p,m,h,v,_,f){let d=a(p,m,h,v,_,f);h.transmission>0?i.push(d):h.transparent===!0?s.push(d):t.push(d)}function l(p,m,h,v,_,f){let d=a(p,m,h,v,_,f);h.transmission>0?i.unshift(d):h.transparent===!0?s.unshift(d):t.unshift(d)}function u(p,m){t.length>1&&t.sort(p||tg),i.length>1&&i.sort(m||_h),s.length>1&&s.sort(m||_h)}function c(){for(let p=e,m=n.length;p<m;p++){let h=n[p];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:u}}function ng(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new xh,n.set(i,[a])):s>=r.length?(a=new xh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ig(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new je};break;case"SpotLight":t={position:new B,direction:new B,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function sg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rg=0;function ag(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function og(n){let e=new ig,t=sg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new B);let s=new B,r=new pt,a=new pt;function o(u){let c=0,p=0,m=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let h=0,v=0,_=0,f=0,d=0,x=0,y=0,g=0,w=0,M=0,E=0;u.sort(ag);for(let b=0,S=u.length;b<S;b++){let L=u[b],W=L.color,G=L.intensity,J=L.distance,re=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=W.r*G,p+=W.g*G,m+=W.b*G;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(L.sh.coefficients[Q],G);E++}else if(L.isDirectionalLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let pe=L.shadow,j=t.get(L);j.shadowIntensity=pe.intensity,j.shadowBias=pe.bias,j.shadowNormalBias=pe.normalBias,j.shadowRadius=pe.radius,j.shadowMapSize=pe.mapSize,i.directionalShadow[h]=j,i.directionalShadowMap[h]=re,i.directionalShadowMatrix[h]=L.shadow.matrix,x++}i.directional[h]=Q,h++}else if(L.isSpotLight){let Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(W).multiplyScalar(G),Q.distance=J,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,i.spot[_]=Q;let pe=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,pe.updateMatrices(L),L.castShadow&&M++),i.spotLightMatrix[_]=pe.matrix,L.castShadow){let j=t.get(L);j.shadowIntensity=pe.intensity,j.shadowBias=pe.bias,j.shadowNormalBias=pe.normalBias,j.shadowRadius=pe.radius,j.shadowMapSize=pe.mapSize,i.spotShadow[_]=j,i.spotShadowMap[_]=re,g++}_++}else if(L.isRectAreaLight){let Q=e.get(L);Q.color.copy(W).multiplyScalar(G),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),i.rectArea[f]=Q,f++}else if(L.isPointLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let pe=L.shadow,j=t.get(L);j.shadowIntensity=pe.intensity,j.shadowBias=pe.bias,j.shadowNormalBias=pe.normalBias,j.shadowRadius=pe.radius,j.shadowMapSize=pe.mapSize,j.shadowCameraNear=pe.camera.near,j.shadowCameraFar=pe.camera.far,i.pointShadow[v]=j,i.pointShadowMap[v]=re,i.pointShadowMatrix[v]=L.shadow.matrix,y++}i.point[v]=Q,v++}else if(L.isHemisphereLight){let Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(G),Q.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[d]=Q,d++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=p,i.ambient[2]=m;let R=i.hash;(R.directionalLength!==h||R.pointLength!==v||R.spotLength!==_||R.rectAreaLength!==f||R.hemiLength!==d||R.numDirectionalShadows!==x||R.numPointShadows!==y||R.numSpotShadows!==g||R.numSpotMaps!==w||R.numLightProbes!==E)&&(i.directional.length=h,i.spot.length=_,i.rectArea.length=f,i.point.length=v,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=g+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,R.directionalLength=h,R.pointLength=v,R.spotLength=_,R.rectAreaLength=f,R.hemiLength=d,R.numDirectionalShadows=x,R.numPointShadows=y,R.numSpotShadows=g,R.numSpotMaps=w,R.numLightProbes=E,i.version=rg++)}function l(u,c){let p=0,m=0,h=0,v=0,_=0,f=c.matrixWorldInverse;for(let d=0,x=u.length;d<x;d++){let y=u[d];if(y.isDirectionalLight){let g=i.directional[p];g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(f),p++}else if(y.isSpotLight){let g=i.spot[h];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(f),g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(f),h++}else if(y.isRectAreaLight){let g=i.rectArea[v];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let g=i.point[m];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){let g=i.hemi[_];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function vh(n){let e=new og(n),t=[],i=[];function s(c){u.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function a(c){i.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function lg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new vh(n),e.set(s,[o])):r>=a.length?(o=new vh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var vl=class extends Ci{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yl=class extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hg=`uniform sampler2D shadow_pass;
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
}`;function ug(n,e,t){let i=new ar,s=new xe,r=new xe,a=new It,o=new vl({depthPacking:ef}),l=new yl,u={},c=t.maxTextureSize,p={[Zn]:un,[un]:Zn,[Ct]:Ct},m=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:cg,fragmentShader:hg}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let v=new Pt;v.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new lt(v,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let d=this.type;this.render=function(M,E,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Ti),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let G=d!==ai&&this.type===ai,J=d===ai&&this.type!==ai;for(let re=0,Q=M.length;re<Q;re++){let pe=M[re],j=pe.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let me=j.getFrameExtents();if(s.multiply(me),r.copy(j.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/me.x),s.x=r.x*me.x,j.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/me.y),s.y=r.y*me.y,j.mapSize.y=r.y)),j.map===null||G===!0||J===!0){let fe=this.type!==ai?{minFilter:xn,magFilter:xn}:{};j.map!==null&&j.map.dispose(),j.map=new fi(s.x,s.y,fe),j.map.texture.name=pe.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let Ce=j.getViewportCount();for(let fe=0;fe<Ce;fe++){let He=j.getViewport(fe);a.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),W.viewport(a),j.updateMatrices(pe,fe),i=j.getFrustum(),g(E,R,j.camera,pe,this.type)}j.isPointLightShadow!==!0&&this.type===ai&&x(j,R),j.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(b,S,L)};function x(M,E){let R=e.update(_);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new fi(s.x,s.y)),m.uniforms.shadow_pass.value=M.map.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,R,m,_,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,R,h,_,null)}function y(M,E,R,b){let S=null,L=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)S=L;else if(S=R.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let W=S.uuid,G=E.uuid,J=u[W];J===void 0&&(J={},u[W]=J);let re=J[G];re===void 0&&(re=S.clone(),J[G]=re,E.addEventListener("dispose",w)),S=re}if(S.visible=E.visible,S.wireframe=E.wireframe,b===ai?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:p[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let W=n.properties.get(S);W.light=R}return S}function g(M,E,R,b,S){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===ai)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let G=e.update(M),J=M.material;if(Array.isArray(J)){let re=G.groups;for(let Q=0,pe=re.length;Q<pe;Q++){let j=re[Q],me=J[j.materialIndex];if(me&&me.visible){let Ce=y(M,me,b,S);M.onBeforeShadow(n,M,E,R,G,Ce,j),n.renderBufferDirect(R,null,G,Ce,M,j),M.onAfterShadow(n,M,E,R,G,Ce,j)}}}else if(J.visible){let re=y(M,J,b,S);M.onBeforeShadow(n,M,E,R,G,re,null),n.renderBufferDirect(R,null,G,re,M,null),M.onAfterShadow(n,M,E,R,G,re,null)}}let W=M.children;for(let G=0,J=W.length;G<J;G++)g(W[G],E,R,b,S)}function w(M){M.target.removeEventListener("dispose",w);for(let R in u){let b=u[R],S=M.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var fg={[Eo]:wo,[To]:Co,[Ao]:Io,[Ps]:Ro,[wo]:Eo,[Co]:To,[Io]:Ao,[Ro]:Ps};function dg(n,e){function t(){let k=!1,Ae=new It,ee=null,oe=new It(0,0,0,0);return{setMask:function(De){ee!==De&&!k&&(n.colorMask(De,De,De,De),ee=De)},setLocked:function(De){k=De},setClear:function(De,Ue,Ke,Mt,Ut){Ut===!0&&(De*=Mt,Ue*=Mt,Ke*=Mt),Ae.set(De,Ue,Ke,Mt),oe.equals(Ae)===!1&&(n.clearColor(De,Ue,Ke,Mt),oe.copy(Ae))},reset:function(){k=!1,ee=null,oe.set(-1,0,0,0)}}}function i(){let k=!1,Ae=!1,ee=null,oe=null,De=null;return{setReversed:function(Ue){if(Ae!==Ue){let Ke=e.get("EXT_clip_control");Ae?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let Mt=De;De=null,this.setClear(Mt)}Ae=Ue},getReversed:function(){return Ae},setTest:function(Ue){Ue?ve(n.DEPTH_TEST):z(n.DEPTH_TEST)},setMask:function(Ue){ee!==Ue&&!k&&(n.depthMask(Ue),ee=Ue)},setFunc:function(Ue){if(Ae&&(Ue=fg[Ue]),oe!==Ue){switch(Ue){case Eo:n.depthFunc(n.NEVER);break;case wo:n.depthFunc(n.ALWAYS);break;case To:n.depthFunc(n.LESS);break;case Ps:n.depthFunc(n.LEQUAL);break;case Ao:n.depthFunc(n.EQUAL);break;case Ro:n.depthFunc(n.GEQUAL);break;case Co:n.depthFunc(n.GREATER);break;case Io:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=Ue}},setLocked:function(Ue){k=Ue},setClear:function(Ue){De!==Ue&&(Ae&&(Ue=1-Ue),n.clearDepth(Ue),De=Ue)},reset:function(){k=!1,ee=null,oe=null,De=null,Ae=!1}}}function s(){let k=!1,Ae=null,ee=null,oe=null,De=null,Ue=null,Ke=null,Mt=null,Ut=null;return{setTest:function(ut){k||(ut?ve(n.STENCIL_TEST):z(n.STENCIL_TEST))},setMask:function(ut){Ae!==ut&&!k&&(n.stencilMask(ut),Ae=ut)},setFunc:function(ut,cn,_t){(ee!==ut||oe!==cn||De!==_t)&&(n.stencilFunc(ut,cn,_t),ee=ut,oe=cn,De=_t)},setOp:function(ut,cn,_t){(Ue!==ut||Ke!==cn||Mt!==_t)&&(n.stencilOp(ut,cn,_t),Ue=ut,Ke=cn,Mt=_t)},setLocked:function(ut){k=ut},setClear:function(ut){Ut!==ut&&(n.clearStencil(ut),Ut=ut)},reset:function(){k=!1,Ae=null,ee=null,oe=null,De=null,Ue=null,Ke=null,Mt=null,Ut=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,u=new WeakMap,c={},p={},m=new WeakMap,h=[],v=null,_=!1,f=null,d=null,x=null,y=null,g=null,w=null,M=null,E=new je(0,0,0),R=0,b=!1,S=null,L=null,W=null,G=null,J=null,re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,pe=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(j)[1]),Q=pe>=1):j.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Q=pe>=2);let me=null,Ce={},fe=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),Me=new It().fromArray(fe),te=new It().fromArray(He);function ie(k,Ae,ee,oe){let De=new Uint8Array(4),Ue=n.createTexture();n.bindTexture(k,Ue),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<ee;Ke++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(Ae+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return Ue}let Fe={};Fe[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(Ps),K(!1),ye(yc),ve(n.CULL_FACE),P(Ti);function ve(k){c[k]!==!0&&(n.enable(k),c[k]=!0)}function z(k){c[k]!==!1&&(n.disable(k),c[k]=!1)}function O(k,Ae){return p[k]!==Ae?(n.bindFramebuffer(k,Ae),p[k]=Ae,k===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Ae),k===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function $(k,Ae){let ee=h,oe=!1;if(k){ee=m.get(Ae),ee===void 0&&(ee=[],m.set(Ae,ee));let De=k.textures;if(ee.length!==De.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let Ue=0,Ke=De.length;Ue<Ke;Ue++)ee[Ue]=n.COLOR_ATTACHMENT0+Ue;ee.length=De.length,oe=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,oe=!0);oe&&n.drawBuffers(ee)}function ne(k){return v!==k?(n.useProgram(k),v=k,!0):!1}let N={[Gi]:n.FUNC_ADD,[Tu]:n.FUNC_SUBTRACT,[Au]:n.FUNC_REVERSE_SUBTRACT};N[Ru]=n.MIN,N[Cu]=n.MAX;let Y={[Iu]:n.ZERO,[Pu]:n.ONE,[Lu]:n.SRC_COLOR,[bo]:n.SRC_ALPHA,[Bu]:n.SRC_ALPHA_SATURATE,[Fu]:n.DST_COLOR,[Uu]:n.DST_ALPHA,[Du]:n.ONE_MINUS_SRC_COLOR,[So]:n.ONE_MINUS_SRC_ALPHA,[Ou]:n.ONE_MINUS_DST_COLOR,[Nu]:n.ONE_MINUS_DST_ALPHA,[zu]:n.CONSTANT_COLOR,[ku]:n.ONE_MINUS_CONSTANT_COLOR,[Hu]:n.CONSTANT_ALPHA,[Vu]:n.ONE_MINUS_CONSTANT_ALPHA};function P(k,Ae,ee,oe,De,Ue,Ke,Mt,Ut,ut){if(k===Ti){_===!0&&(z(n.BLEND),_=!1);return}if(_===!1&&(ve(n.BLEND),_=!0),k!==wu){if(k!==f||ut!==b){if((d!==Gi||g!==Gi)&&(n.blendEquation(n.FUNC_ADD),d=Gi,g=Gi),ut)switch(k){case As:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mc:n.blendFunc(n.ONE,n.ONE);break;case bc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case bc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}x=null,y=null,w=null,M=null,E.set(0,0,0),R=0,f=k,b=ut}return}De=De||Ae,Ue=Ue||ee,Ke=Ke||oe,(Ae!==d||De!==g)&&(n.blendEquationSeparate(N[Ae],N[De]),d=Ae,g=De),(ee!==x||oe!==y||Ue!==w||Ke!==M)&&(n.blendFuncSeparate(Y[ee],Y[oe],Y[Ue],Y[Ke]),x=ee,y=oe,w=Ue,M=Ke),(Mt.equals(E)===!1||Ut!==R)&&(n.blendColor(Mt.r,Mt.g,Mt.b,Ut),E.copy(Mt),R=Ut),f=k,b=!1}function ge(k,Ae){k.side===Ct?z(n.CULL_FACE):ve(n.CULL_FACE);let ee=k.side===un;Ae&&(ee=!ee),K(ee),k.blending===As&&k.transparent===!1?P(Ti):P(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let oe=k.stencilWrite;o.setTest(oe),oe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Le(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):z(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(k){S!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),S=k)}function ye(k){k!==Su?(ve(n.CULL_FACE),k!==L&&(k===yc?n.cullFace(n.BACK):k===Eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):z(n.CULL_FACE),L=k}function ce(k){k!==W&&(Q&&n.lineWidth(k),W=k)}function Le(k,Ae,ee){k?(ve(n.POLYGON_OFFSET_FILL),(G!==Ae||J!==ee)&&(n.polygonOffset(Ae,ee),G=Ae,J=ee)):z(n.POLYGON_OFFSET_FILL)}function Re(k){k?ve(n.SCISSOR_TEST):z(n.SCISSOR_TEST)}function I(k){k===void 0&&(k=n.TEXTURE0+re-1),me!==k&&(n.activeTexture(k),me=k)}function T(k,Ae,ee){ee===void 0&&(me===null?ee=n.TEXTURE0+re-1:ee=me);let oe=Ce[ee];oe===void 0&&(oe={type:void 0,texture:void 0},Ce[ee]=oe),(oe.type!==k||oe.texture!==Ae)&&(me!==ee&&(n.activeTexture(ee),me=ee),n.bindTexture(k,Ae||Fe[k]),oe.type=k,oe.texture=Ae)}function X(){let k=Ce[me];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function se(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ve(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ze(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ze(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $e(k){Me.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Me.copy(k))}function ke(k){te.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),te.copy(k))}function at(k,Ae){let ee=u.get(Ae);ee===void 0&&(ee=new WeakMap,u.set(Ae,ee));let oe=ee.get(k);oe===void 0&&(oe=n.getUniformBlockIndex(Ae,k.name),ee.set(k,oe))}function Qe(k,Ae){let oe=u.get(Ae).get(k);l.get(Ae)!==oe&&(n.uniformBlockBinding(Ae,oe,k.__bindingPointIndex),l.set(Ae,oe))}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},me=null,Ce={},p={},m=new WeakMap,h=[],v=null,_=!1,f=null,d=null,x=null,y=null,g=null,w=null,M=null,E=new je(0,0,0),R=0,b=!1,S=null,L=null,W=null,G=null,J=null,Me.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:z,bindFramebuffer:O,drawBuffers:$,useProgram:ne,setBlending:P,setMaterial:ge,setFlipSided:K,setCullFace:ye,setLineWidth:ce,setPolygonOffset:Le,setScissorTest:Re,activeTexture:I,bindTexture:T,unbindTexture:X,compressedTexImage2D:se,compressedTexImage3D:ue,texImage2D:ze,texImage3D:Ze,updateUBOMapping:at,uniformBlockBinding:Qe,texStorage2D:st,texStorage3D:_e,texSubImage2D:ae,texSubImage3D:Ve,compressedTexSubImage2D:Te,compressedTexSubImage3D:Be,scissor:$e,viewport:ke,reset:mt}}function yh(n,e,t,i){let s=pg(i);switch(t){case Uh:return n*e;case Fh:return n*e;case Oh:return n*e*2;case $l:return n*e/s.components*s.byteLength;case Jl:return n*e/s.components*s.byteLength;case Bh:return n*e*2/s.components*s.byteLength;case Ql:return n*e*2/s.components*s.byteLength;case Nh:return n*e*3/s.components*s.byteLength;case Nn:return n*e*4/s.components*s.byteLength;case jl:return n*e*4/s.components*s.byteLength;case Zr:case $r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jr:case Qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case No:case Oo:return Math.max(n,16)*Math.max(e,8)/4;case Uo:case Fo:return Math.max(n,8)*Math.max(e,8)/2;case Bo:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Go:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case jr:case tl:case nl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zh:case il:return Math.ceil(n/4)*Math.ceil(e/4)*8;case sl:case rl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pg(n){switch(n){case ui:case Ph:return{byteLength:1,components:1};case sr:case Lh:case dr:return{byteLength:2,components:1};case Yl:case Zl:return{byteLength:2,components:4};case Zi:case ql:case qn:return{byteLength:4,components:1};case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function mg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new xe,c=new WeakMap,p,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,T){return h?new OffscreenCanvas(I,T):ta("canvas")}function _(I,T,X){let se=1,ue=Re(I);if((ue.width>X||ue.height>X)&&(se=X/Math.max(ue.width,ue.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ae=Math.floor(se*ue.width),Ve=Math.floor(se*ue.height);p===void 0&&(p=v(ae,Ve));let Te=T?v(ae,Ve):p;return Te.width=ae,Te.height=Ve,Te.getContext("2d").drawImage(I,0,0,ae,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ae+"x"+Ve+")."),Te}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),I;return I}function f(I){return I.generateMipmaps}function d(I){n.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,T,X,se,ue=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ae=T;if(T===n.RED&&(X===n.FLOAT&&(ae=n.R32F),X===n.HALF_FLOAT&&(ae=n.R16F),X===n.UNSIGNED_BYTE&&(ae=n.R8)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ae=n.R8UI),X===n.UNSIGNED_SHORT&&(ae=n.R16UI),X===n.UNSIGNED_INT&&(ae=n.R32UI),X===n.BYTE&&(ae=n.R8I),X===n.SHORT&&(ae=n.R16I),X===n.INT&&(ae=n.R32I)),T===n.RG&&(X===n.FLOAT&&(ae=n.RG32F),X===n.HALF_FLOAT&&(ae=n.RG16F),X===n.UNSIGNED_BYTE&&(ae=n.RG8)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ae=n.RG8UI),X===n.UNSIGNED_SHORT&&(ae=n.RG16UI),X===n.UNSIGNED_INT&&(ae=n.RG32UI),X===n.BYTE&&(ae=n.RG8I),X===n.SHORT&&(ae=n.RG16I),X===n.INT&&(ae=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),X===n.UNSIGNED_INT&&(ae=n.RGB32UI),X===n.BYTE&&(ae=n.RGB8I),X===n.SHORT&&(ae=n.RGB16I),X===n.INT&&(ae=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),X===n.UNSIGNED_INT&&(ae=n.RGBA32UI),X===n.BYTE&&(ae=n.RGBA8I),X===n.SHORT&&(ae=n.RGBA16I),X===n.INT&&(ae=n.RGBA32I)),T===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),T===n.RGBA){let Ve=ue?Aa:ht.getTransfer(se);X===n.FLOAT&&(ae=n.RGBA32F),X===n.HALF_FLOAT&&(ae=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ae=Ve===vt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function g(I,T){let X;return I?T===null||T===Zi||T===Us?X=n.DEPTH24_STENCIL8:T===qn?X=n.DEPTH32F_STENCIL8:T===sr&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zi||T===Us?X=n.DEPTH_COMPONENT24:T===qn?X=n.DEPTH_COMPONENT32F:T===sr&&(X=n.DEPTH_COMPONENT16),X}function w(I,T){return f(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function M(I){let T=I.target;T.removeEventListener("dispose",M),R(T),T.isVideoTexture&&c.delete(T)}function E(I){let T=I.target;T.removeEventListener("dispose",E),S(T)}function R(I){let T=i.get(I);if(T.__webglInit===void 0)return;let X=I.source,se=m.get(X);if(se){let ue=se[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&b(I),Object.keys(se).length===0&&m.delete(X)}i.remove(I)}function b(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let X=I.source,se=m.get(X);delete se[T.__cacheKey],a.memory.textures--}function S(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let ue=0;ue<T.__webglFramebuffer[se].length;ue++)n.deleteFramebuffer(T.__webglFramebuffer[se][ue]);else n.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)n.deleteFramebuffer(T.__webglFramebuffer[se]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let X=I.textures;for(let se=0,ue=X.length;se<ue;se++){let ae=i.get(X[se]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(X[se])}i.remove(I)}let L=0;function W(){L=0}function G(){let I=L;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function J(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function re(I,T){let X=i.get(I);if(I.isVideoTexture&&ce(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){let se=I.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(X,I,T);return}}t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function Q(I,T){let X=i.get(I);if(I.version>0&&X.__version!==I.version){te(X,I,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function pe(I,T){let X=i.get(I);if(I.version>0&&X.__version!==I.version){te(X,I,T);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function j(I,T){let X=i.get(I);if(I.version>0&&X.__version!==I.version){ie(X,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}let me={[hi]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[Do]:n.MIRRORED_REPEAT},Ce={[xn]:n.NEAREST,[ju]:n.NEAREST_MIPMAP_NEAREST,[br]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[Ga]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},fe={[nf]:n.NEVER,[cf]:n.ALWAYS,[sf]:n.LESS,[kh]:n.LEQUAL,[rf]:n.EQUAL,[lf]:n.GEQUAL,[af]:n.GREATER,[of]:n.NOTEQUAL};function He(I,T){if(T.type===qn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Xn||T.magFilter===Ga||T.magFilter===br||T.magFilter===Yi||T.minFilter===Xn||T.minFilter===Ga||T.minFilter===br||T.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,me[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,me[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,me[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ce[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ce[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xn||T.minFilter!==br&&T.minFilter!==Yi||T.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Me(I,T){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",M));let se=T.source,ue=m.get(se);ue===void 0&&(ue={},m.set(se,ue));let ae=J(T);if(ae!==I.__cacheKey){ue[ae]===void 0&&(ue[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ue[ae].usedTimes++;let Ve=ue[I.__cacheKey];Ve!==void 0&&(ue[I.__cacheKey].usedTimes--,Ve.usedTimes===0&&b(T)),I.__cacheKey=ae,I.__webglTexture=ue[ae].texture}return X}function te(I,T,X){let se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=n.TEXTURE_3D);let ue=Me(I,T),ae=T.source;t.bindTexture(se,I.__webglTexture,n.TEXTURE0+X);let Ve=i.get(ae);if(ae.version!==Ve.__version||ue===!0){t.activeTexture(n.TEXTURE0+X);let Te=ht.getPrimaries(ht.workingColorSpace),Be=T.colorSpace===wi?null:ht.getPrimaries(T.colorSpace),st=T.colorSpace===wi||Te===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let _e=_(T.image,!1,s.maxTextureSize);_e=Le(T,_e);let ze=r.convert(T.format,T.colorSpace),Ze=r.convert(T.type),$e=y(T.internalFormat,ze,Ze,T.colorSpace,T.isVideoTexture);He(se,T);let ke,at=T.mipmaps,Qe=T.isVideoTexture!==!0,mt=Ve.__version===void 0||ue===!0,k=ae.dataReady,Ae=w(T,_e);if(T.isDepthTexture)$e=g(T.format===Ns,T.type),mt&&(Qe?t.texStorage2D(n.TEXTURE_2D,1,$e,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,$e,_e.width,_e.height,0,ze,Ze,null));else if(T.isDataTexture)if(at.length>0){Qe&&mt&&t.texStorage2D(n.TEXTURE_2D,Ae,$e,at[0].width,at[0].height);for(let ee=0,oe=at.length;ee<oe;ee++)ke=at[ee],Qe?k&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ke.width,ke.height,ze,Ze,ke.data):t.texImage2D(n.TEXTURE_2D,ee,$e,ke.width,ke.height,0,ze,Ze,ke.data);T.generateMipmaps=!1}else Qe?(mt&&t.texStorage2D(n.TEXTURE_2D,Ae,$e,_e.width,_e.height),k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e.width,_e.height,ze,Ze,_e.data)):t.texImage2D(n.TEXTURE_2D,0,$e,_e.width,_e.height,0,ze,Ze,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Qe&&mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,$e,at[0].width,at[0].height,_e.depth);for(let ee=0,oe=at.length;ee<oe;ee++)if(ke=at[ee],T.format!==Nn)if(ze!==null)if(Qe){if(k)if(T.layerUpdates.size>0){let De=yh(ke.width,ke.height,T.format,T.type);for(let Ue of T.layerUpdates){let Ke=ke.data.subarray(Ue*De/ke.data.BYTES_PER_ELEMENT,(Ue+1)*De/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Ue,ke.width,ke.height,1,ze,Ke)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,ke.width,ke.height,_e.depth,ze,ke.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,$e,ke.width,ke.height,_e.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,ke.width,ke.height,_e.depth,ze,Ze,ke.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,$e,ke.width,ke.height,_e.depth,0,ze,Ze,ke.data)}else{Qe&&mt&&t.texStorage2D(n.TEXTURE_2D,Ae,$e,at[0].width,at[0].height);for(let ee=0,oe=at.length;ee<oe;ee++)ke=at[ee],T.format!==Nn?ze!==null?Qe?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,ke.width,ke.height,ze,ke.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,$e,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?k&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ke.width,ke.height,ze,Ze,ke.data):t.texImage2D(n.TEXTURE_2D,ee,$e,ke.width,ke.height,0,ze,Ze,ke.data)}else if(T.isDataArrayTexture)if(Qe){if(mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,$e,_e.width,_e.height,_e.depth),k)if(T.layerUpdates.size>0){let ee=yh(_e.width,_e.height,T.format,T.type);for(let oe of T.layerUpdates){let De=_e.data.subarray(oe*ee/_e.data.BYTES_PER_ELEMENT,(oe+1)*ee/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,_e.width,_e.height,1,ze,Ze,De)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,ze,Ze,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$e,_e.width,_e.height,_e.depth,0,ze,Ze,_e.data);else if(T.isData3DTexture)Qe?(mt&&t.texStorage3D(n.TEXTURE_3D,Ae,$e,_e.width,_e.height,_e.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,ze,Ze,_e.data)):t.texImage3D(n.TEXTURE_3D,0,$e,_e.width,_e.height,_e.depth,0,ze,Ze,_e.data);else if(T.isFramebufferTexture){if(mt)if(Qe)t.texStorage2D(n.TEXTURE_2D,Ae,$e,_e.width,_e.height);else{let ee=_e.width,oe=_e.height;for(let De=0;De<Ae;De++)t.texImage2D(n.TEXTURE_2D,De,$e,ee,oe,0,ze,Ze,null),ee>>=1,oe>>=1}}else if(at.length>0){if(Qe&&mt){let ee=Re(at[0]);t.texStorage2D(n.TEXTURE_2D,Ae,$e,ee.width,ee.height)}for(let ee=0,oe=at.length;ee<oe;ee++)ke=at[ee],Qe?k&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ze,Ze,ke):t.texImage2D(n.TEXTURE_2D,ee,$e,ze,Ze,ke);T.generateMipmaps=!1}else if(Qe){if(mt){let ee=Re(_e);t.texStorage2D(n.TEXTURE_2D,Ae,$e,ee.width,ee.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ze,Ze,_e)}else t.texImage2D(n.TEXTURE_2D,0,$e,ze,Ze,_e);f(T)&&d(se),Ve.__version=ae.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ie(I,T,X){if(T.image.length!==6)return;let se=Me(I,T),ue=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+X);let ae=i.get(ue);if(ue.version!==ae.__version||se===!0){t.activeTexture(n.TEXTURE0+X);let Ve=ht.getPrimaries(ht.workingColorSpace),Te=T.colorSpace===wi?null:ht.getPrimaries(T.colorSpace),Be=T.colorSpace===wi||Ve===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let st=T.isCompressedTexture||T.image[0].isCompressedTexture,_e=T.image[0]&&T.image[0].isDataTexture,ze=[];for(let oe=0;oe<6;oe++)!st&&!_e?ze[oe]=_(T.image[oe],!0,s.maxCubemapSize):ze[oe]=_e?T.image[oe].image:T.image[oe],ze[oe]=Le(T,ze[oe]);let Ze=ze[0],$e=r.convert(T.format,T.colorSpace),ke=r.convert(T.type),at=y(T.internalFormat,$e,ke,T.colorSpace),Qe=T.isVideoTexture!==!0,mt=ae.__version===void 0||se===!0,k=ue.dataReady,Ae=w(T,Ze);He(n.TEXTURE_CUBE_MAP,T);let ee;if(st){Qe&&mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,at,Ze.width,Ze.height);for(let oe=0;oe<6;oe++){ee=ze[oe].mipmaps;for(let De=0;De<ee.length;De++){let Ue=ee[De];T.format!==Nn?$e!==null?Qe?k&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,0,0,Ue.width,Ue.height,$e,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,at,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,0,0,Ue.width,Ue.height,$e,ke,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,at,Ue.width,Ue.height,0,$e,ke,Ue.data)}}}else{if(ee=T.mipmaps,Qe&&mt){ee.length>0&&Ae++;let oe=Re(ze[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,at,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(_e){Qe?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ze[oe].width,ze[oe].height,$e,ke,ze[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,at,ze[oe].width,ze[oe].height,0,$e,ke,ze[oe].data);for(let De=0;De<ee.length;De++){let Ke=ee[De].image[oe].image;Qe?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,0,0,Ke.width,Ke.height,$e,ke,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,at,Ke.width,Ke.height,0,$e,ke,Ke.data)}}else{Qe?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,$e,ke,ze[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,at,$e,ke,ze[oe]);for(let De=0;De<ee.length;De++){let Ue=ee[De];Qe?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,0,0,$e,ke,Ue.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,at,$e,ke,Ue.image[oe])}}}f(T)&&d(n.TEXTURE_CUBE_MAP),ae.__version=ue.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Fe(I,T,X,se,ue,ae){let Ve=r.convert(X.format,X.colorSpace),Te=r.convert(X.type),Be=y(X.internalFormat,Ve,Te,X.colorSpace),st=i.get(T),_e=i.get(X);if(_e.__renderTarget=T,!st.__hasExternalTextures){let ze=Math.max(1,T.width>>ae),Ze=Math.max(1,T.height>>ae);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,ae,Be,ze,Ze,T.depth,0,Ve,Te,null):t.texImage2D(ue,ae,Be,ze,Ze,0,Ve,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ye(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ue,_e.__webglTexture,0,K(T)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ue,_e.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(I,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let se=T.depthTexture,ue=se&&se.isDepthTexture?se.type:null,ae=g(T.stencilBuffer,ue),Ve=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=K(T);ye(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,ae,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,ae,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ae,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ve,n.RENDERBUFFER,I)}else{let se=T.textures;for(let ue=0;ue<se.length;ue++){let ae=se[ue],Ve=r.convert(ae.format,ae.colorSpace),Te=r.convert(ae.type),Be=y(ae.internalFormat,Ve,Te,ae.colorSpace),st=K(T);X&&ye(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,Be,T.width,T.height):ye(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,Be,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Be,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function z(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=i.get(T.depthTexture);se.__renderTarget=T,(!se.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),re(T.depthTexture,0);let ue=se.__webglTexture,ae=K(T);if(T.depthTexture.format===Rs)ye(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(T.depthTexture.format===Ns)ye(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function O(I){let T=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let se=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",ue)};se.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=se}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");z(T.__webglFramebuffer,I)}else if(X){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=n.createRenderbuffer(),ve(T.__webglDepthbuffer[se],I,!1);else{let ue=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ve(T.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $(I,T,X){let se=i.get(I);T!==void 0&&Fe(se.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&O(I)}function ne(I){let T=I.texture,X=i.get(I),se=i.get(T);I.addEventListener("dispose",E);let ue=I.textures,ae=I.isWebGLCubeRenderTarget===!0,Ve=ue.length>1;if(Ve||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=T.version,a.memory.textures++),ae){X.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[Te]=[];for(let Be=0;Be<T.mipmaps.length;Be++)X.__webglFramebuffer[Te][Be]=n.createFramebuffer()}else X.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let Te=0;Te<T.mipmaps.length;Te++)X.__webglFramebuffer[Te]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ve)for(let Te=0,Be=ue.length;Te<Be;Te++){let st=i.get(ue[Te]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ye(I)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Te=0;Te<ue.length;Te++){let Be=ue[Te];X.__webglColorRenderbuffer[Te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Te]);let st=r.convert(Be.format,Be.colorSpace),_e=r.convert(Be.type),ze=y(Be.internalFormat,st,_e,Be.colorSpace,I.isXRRenderTarget===!0),Ze=K(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,ze,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,X.__webglColorRenderbuffer[Te])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),He(n.TEXTURE_CUBE_MAP,T);for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0)for(let Be=0;Be<T.mipmaps.length;Be++)Fe(X.__webglFramebuffer[Te][Be],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Be);else Fe(X.__webglFramebuffer[Te],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);f(T)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let Te=0,Be=ue.length;Te<Be;Te++){let st=ue[Te],_e=i.get(st);t.bindTexture(n.TEXTURE_2D,_e.__webglTexture),He(n.TEXTURE_2D,st),Fe(X.__webglFramebuffer,I,st,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,0),f(st)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Te=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,se.__webglTexture),He(Te,T),T.mipmaps&&T.mipmaps.length>0)for(let Be=0;Be<T.mipmaps.length;Be++)Fe(X.__webglFramebuffer[Be],I,T,n.COLOR_ATTACHMENT0,Te,Be);else Fe(X.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,Te,0);f(T)&&d(Te),t.unbindTexture()}I.depthBuffer&&O(I)}function N(I){let T=I.textures;for(let X=0,se=T.length;X<se;X++){let ue=T[X];if(f(ue)){let ae=x(I),Ve=i.get(ue).__webglTexture;t.bindTexture(ae,Ve),d(ae),t.unbindTexture()}}}let Y=[],P=[];function ge(I){if(I.samples>0){if(ye(I)===!1){let T=I.textures,X=I.width,se=I.height,ue=n.COLOR_BUFFER_BIT,ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ve=i.get(I),Te=T.length>1;if(Te)for(let Be=0;Be<T.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Be=0;Be<T.length;Be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),Te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[Be]);let st=i.get(T[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,X,se,0,0,X,se,ue,n.NEAREST),l===!0&&(Y.length=0,P.length=0,Y.push(n.COLOR_ATTACHMENT0+Be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Y.push(ae),P.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Te)for(let Be=0;Be<T.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[Be]);let st=i.get(T[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function K(I){return Math.min(s.maxSamples,I.samples)}function ye(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ce(I){let T=a.render.frame;c.get(I)!==T&&(c.set(I,T),I.update())}function Le(I,T){let X=I.colorSpace,se=I.format,ue=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Bs&&X!==wi&&(ht.getTransfer(X)===vt?(se!==Nn||ue!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function Re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=G,this.resetTextureUnits=W,this.setTexture2D=re,this.setTexture2DArray=Q,this.setTexture3D=pe,this.setTextureCube=j,this.rebindTextures=$,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=ye}function gg(n,e){function t(i,s=wi){let r,a=ht.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ph)return n.BYTE;if(i===Lh)return n.SHORT;if(i===sr)return n.UNSIGNED_SHORT;if(i===ql)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===dr)return n.HALF_FLOAT;if(i===Uh)return n.ALPHA;if(i===Nh)return n.RGB;if(i===Nn)return n.RGBA;if(i===Fh)return n.LUMINANCE;if(i===Oh)return n.LUMINANCE_ALPHA;if(i===Rs)return n.DEPTH_COMPONENT;if(i===Ns)return n.DEPTH_STENCIL;if(i===$l)return n.RED;if(i===Jl)return n.RED_INTEGER;if(i===Bh)return n.RG;if(i===Ql)return n.RG_INTEGER;if(i===jl)return n.RGBA_INTEGER;if(i===Zr||i===$r||i===Jr||i===Qr)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uo||i===No||i===Fo||i===Oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bo||i===zo||i===ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bo||i===zo)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ko)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ho||i===Vo||i===Go||i===Wo||i===Xo||i===qo||i===Yo||i===Zo||i===$o||i===Jo||i===Qo||i===jo||i===Ko||i===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ho)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Go)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$o)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ko)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===el)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jr||i===tl||i===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===jr)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zh||i===il||i===sl||i===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ml=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Nt=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,i),d=this._getHandJoint(u,_);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let c=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=c.position.distanceTo(p.position),h=.02,v=.005;u.inputState.pinching&&m>h+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&m<=h-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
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

}`,bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new fn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $n({vertexShader:xg,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sl=class extends Ri{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,c=null,p=null,m=null,h=null,v=null,_=new bl,f=t.getContextAttributes(),d=null,x=null,y=[],g=[],w=new xe,M=null,E=new sn;E.viewport=new It;let R=new sn;R.viewport=new It;let b=[E,R],S=new Ml,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ie=y[te];return ie===void 0&&(ie=new tr,y[te]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(te){let ie=y[te];return ie===void 0&&(ie=new tr,y[te]=ie),ie.getGripSpace()},this.getHand=function(te){let ie=y[te];return ie===void 0&&(ie=new tr,y[te]=ie),ie.getHandSpace()};function G(te){let ie=g.indexOf(te.inputSource);if(ie===-1)return;let Fe=y[ie];Fe!==void 0&&(Fe.update(te.inputSource,te.frame,u||a),Fe.dispatchEvent({type:te.type,data:te.inputSource}))}function J(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",re);for(let te=0;te<y.length;te++){let ie=g[te];ie!==null&&(g[te]=null,y[te].disconnect(ie))}L=null,W=null,_.reset(),e.setRenderTarget(d),h=null,m=null,p=null,s=null,x=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(te){u=te},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",J),s.addEventListener("inputsourceschange",re),f.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0){let ie={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new fi(h.framebufferWidth,h.framebufferHeight,{format:Nn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let ie=null,Fe=null,ve=null;f.depth&&(ve=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=f.stencil?Ns:Rs,Fe=f.stencil?Us:Zi);let z={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};p=new XRWebGLBinding(s,t),m=p.createProjectionLayer(z),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),x=new fi(m.textureWidth,m.textureHeight,{format:Nn,type:ui,depthTexture:new ua(m.textureWidth,m.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(te){for(let ie=0;ie<te.removed.length;ie++){let Fe=te.removed[ie],ve=g.indexOf(Fe);ve>=0&&(g[ve]=null,y[ve].disconnect(Fe))}for(let ie=0;ie<te.added.length;ie++){let Fe=te.added[ie],ve=g.indexOf(Fe);if(ve===-1){for(let O=0;O<y.length;O++)if(O>=g.length){g.push(Fe),ve=O;break}else if(g[O]===null){g[O]=Fe,ve=O;break}if(ve===-1)break}let z=y[ve];z&&z.connect(Fe)}}let Q=new B,pe=new B;function j(te,ie,Fe){Q.setFromMatrixPosition(ie.matrixWorld),pe.setFromMatrixPosition(Fe.matrixWorld);let ve=Q.distanceTo(pe),z=ie.projectionMatrix.elements,O=Fe.projectionMatrix.elements,$=z[14]/(z[10]-1),ne=z[14]/(z[10]+1),N=(z[9]+1)/z[5],Y=(z[9]-1)/z[5],P=(z[8]-1)/z[0],ge=(O[8]+1)/O[0],K=$*P,ye=$*ge,ce=ve/(-P+ge),Le=ce*-P;if(ie.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Le),te.translateZ(ce),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),z[10]===-1)te.projectionMatrix.copy(ie.projectionMatrix),te.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Re=$+ce,I=ne+ce,T=K-Le,X=ye+(ve-Le),se=N*ne/I*Re,ue=Y*ne/I*Re;te.projectionMatrix.makePerspective(T,X,se,ue,Re,I),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function me(te,ie){ie===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ie.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ie=te.near,Fe=te.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(Fe=_.depthFar)),S.near=R.near=E.near=ie,S.far=R.far=E.far=Fe,(L!==S.near||W!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,W=S.far),E.layers.mask=te.layers.mask|2,R.layers.mask=te.layers.mask|4,S.layers.mask=E.layers.mask|R.layers.mask;let ve=te.parent,z=S.cameras;me(S,ve);for(let O=0;O<z.length;O++)me(z[O],ve);z.length===2?j(S,E,R):S.projectionMatrix.copy(E.projectionMatrix),Ce(te,S,ve)};function Ce(te,ie,Fe){Fe===null?te.matrix.copy(ie.matrixWorld):(te.matrix.copy(Fe.matrixWorld),te.matrix.invert(),te.matrix.multiply(ie.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ie.projectionMatrix),te.projectionMatrixInverse.copy(ie.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=rr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(m===null&&h===null))return l},this.setFoveation=function(te){l=te,m!==null&&(m.fixedFoveation=te),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=te)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let fe=null;function He(te,ie){if(c=ie.getViewerPose(u||a),v=ie,c!==null){let Fe=c.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let ve=!1;Fe.length!==S.cameras.length&&(S.cameras.length=0,ve=!0);for(let O=0;O<Fe.length;O++){let $=Fe[O],ne=null;if(h!==null)ne=h.getViewport($);else{let Y=p.getViewSubImage(m,$);ne=Y.viewport,O===0&&(e.setRenderTargetTextures(x,Y.colorTexture,m.ignoreDepthValues?void 0:Y.depthStencilTexture),e.setRenderTarget(x))}let N=b[O];N===void 0&&(N=new sn,N.layers.enable(O),N.viewport=new It,b[O]=N),N.matrix.fromArray($.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray($.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(ne.x,ne.y,ne.width,ne.height),O===0&&(S.matrix.copy(N.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ve===!0&&S.cameras.push(N)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")){let O=p.getDepthInformation(Fe[0]);O&&O.isValid&&O.texture&&_.init(e,O,s.renderState)}}for(let Fe=0;Fe<y.length;Fe++){let ve=g[Fe],z=y[Fe];ve!==null&&z!==void 0&&z.update(ve,ie,u||a)}fe&&fe(te,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),v=null}let Me=new Wh;Me.setAnimationLoop(He),this.setAnimationLoop=function(te){fe=te},this.dispose=function(){}}},Hi=new rn,yg=new pt;function Mg(n,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function i(f,d){d.color.getRGB(f.fogColor.value,Gh(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,x,y,g){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),p(f,d)):d.isMeshPhongMaterial?(r(f,d),c(f,d)):d.isMeshStandardMaterial?(r(f,d),m(f,d),d.isMeshPhysicalMaterial&&h(f,d,g)):d.isMeshMatcapMaterial?(r(f,d),v(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),_(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,x,y):d.isSpriteMaterial?u(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===un&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===un&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let x=e.get(d),y=x.envMap,g=x.envMapRotation;y&&(f.envMap.value=y,Hi.copy(g),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),f.envMapRotation.value.setFromMatrix4(yg.makeRotationFromEuler(Hi)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,x,y){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*x,f.scale.value=y*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function u(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function p(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function m(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function h(f,d,x){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,d){d.matcap&&(f.matcap.value=d.matcap)}function _(f,d){let x=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bg(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let g=y.program;i.uniformBlockBinding(x,g)}function u(x,y){let g=s[x.id];g===void 0&&(v(x),g=c(x),s[x.id]=g,x.addEventListener("dispose",f));let w=y.program;i.updateUBOMapping(x,w);let M=e.render.frame;r[x.id]!==M&&(m(x),r[x.id]=M)}function c(x){let y=p();x.__bindingPointIndex=y;let g=n.createBuffer(),w=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,g),g}function p(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(x){let y=s[x.id],g=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,E=g.length;M<E;M++){let R=Array.isArray(g[M])?g[M]:[g[M]];for(let b=0,S=R.length;b<S;b++){let L=R[b];if(h(L,M,b,w)===!0){let W=L.__offset,G=Array.isArray(L.value)?L.value:[L.value],J=0;for(let re=0;re<G.length;re++){let Q=G[re],pe=_(Q);typeof Q=="number"||typeof Q=="boolean"?(L.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,W+J,L.__data)):Q.isMatrix3?(L.__data[0]=Q.elements[0],L.__data[1]=Q.elements[1],L.__data[2]=Q.elements[2],L.__data[3]=0,L.__data[4]=Q.elements[3],L.__data[5]=Q.elements[4],L.__data[6]=Q.elements[5],L.__data[7]=0,L.__data[8]=Q.elements[6],L.__data[9]=Q.elements[7],L.__data[10]=Q.elements[8],L.__data[11]=0):(Q.toArray(L.__data,J),J+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,y,g,w){let M=x.value,E=y+"_"+g;if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:w[E]=M.clone(),!0;{let R=w[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return w[E]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function v(x){let y=x.uniforms,g=0,w=16;for(let E=0,R=y.length;E<R;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,L=b.length;S<L;S++){let W=b[S],G=Array.isArray(W.value)?W.value:[W.value];for(let J=0,re=G.length;J<re;J++){let Q=G[J],pe=_(Q),j=g%w,me=j%pe.boundary,Ce=j+me;g+=me,Ce!==0&&w-Ce<pe.storage&&(g+=w-Ce),W.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=g,g+=pe.storage}}}let M=g%w;return M>0&&(g+=w-M),x.__size=g,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function f(x){let y=x.target;y.removeEventListener("dispose",f);let g=a.indexOf(y.__bindingPointIndex);a.splice(g,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:u,dispose:d}}var fa=class{constructor(e={}){let{canvas:t=Tf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let v=new Uint32Array(4),_=new Int32Array(4),f=null,d=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=Yn,this.toneMappingExposure=1;let g=this,w=!1,M=0,E=0,R=null,b=-1,S=null,L=new It,W=new It,G=null,J=new je(0),re=0,Q=t.width,pe=t.height,j=1,me=null,Ce=null,fe=new It(0,0,Q,pe),He=new It(0,0,Q,pe),Me=!1,te=new ar,ie=!1,Fe=!1,ve=new pt,z=new pt,O=new B,$=new It,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function Y(){return R===null?j:1}let P=i;function ge(A,F){return t.getContext(A,F)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),P===null){let F="webgl2";if(P=ge(F,A),P===null)throw ge(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let K,ye,ce,Le,Re,I,T,X,se,ue,ae,Ve,Te,Be,st,_e,ze,Ze,$e,ke,at,Qe,mt,k;function Ae(){K=new Bm(P),K.init(),Qe=new gg(P,K),ye=new Lm(P,K,e,Qe),ce=new dg(P,K),ye.reverseDepthBuffer&&m&&ce.buffers.depth.setReversed(!0),Le=new Hm(P),Re=new eg,I=new mg(P,K,ce,Re,ye,Qe,Le),T=new Um(g),X=new Om(g),se=new Zf(P),mt=new Im(P,se),ue=new zm(P,se,Le,mt),ae=new Gm(P,ue,se,Le),$e=new Vm(P,ye,I),_e=new Dm(Re),Ve=new K0(g,T,X,K,ye,mt,_e),Te=new Mg(g,Re),Be=new ng,st=new lg(K),Ze=new Cm(g,T,X,ce,ae,h,l),ze=new ug(g,ae,ye),k=new bg(P,Le,ye,ce),ke=new Pm(P,K,Le),at=new km(P,K,Le),Le.programs=Ve.programs,g.capabilities=ye,g.extensions=K,g.properties=Re,g.renderLists=Be,g.shadowMap=ze,g.state=ce,g.info=Le}Ae();let ee=new Sl(g,P);this.xr=ee,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=K.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=K.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(Q,pe,!1))},this.getSize=function(A){return A.set(Q,pe)},this.setSize=function(A,F,q=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=A,pe=F,t.width=Math.floor(A*j),t.height=Math.floor(F*j),q===!0&&(t.style.width=A+"px",t.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Q*j,pe*j).floor()},this.setDrawingBufferSize=function(A,F,q){Q=A,pe=F,j=q,t.width=Math.floor(A*q),t.height=Math.floor(F*q),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(fe)},this.setViewport=function(A,F,q,Z){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,F,q,Z),ce.viewport(L.copy(fe).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(He)},this.setScissor=function(A,F,q,Z){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,F,q,Z),ce.scissor(W.copy(He).multiplyScalar(j).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(A){ce.setScissorTest(Me=A)},this.setOpaqueSort=function(A){me=A},this.setTransparentSort=function(A){Ce=A},this.getClearColor=function(A){return A.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(A=!0,F=!0,q=!0){let Z=0;if(A){let U=!1;if(R!==null){let he=R.texture.format;U=he===jl||he===Ql||he===Jl}if(U){let he=R.texture.type,de=he===ui||he===Zi||he===sr||he===Us||he===Yl||he===Zl,be=Ze.getClearColor(),Oe=Ze.getClearAlpha(),Ge=be.r,qe=be.g,Se=be.b;de?(v[0]=Ge,v[1]=qe,v[2]=Se,v[3]=Oe,P.clearBufferuiv(P.COLOR,0,v)):(_[0]=Ge,_[1]=qe,_[2]=Se,_[3]=Oe,P.clearBufferiv(P.COLOR,0,_))}else Z|=P.COLOR_BUFFER_BIT}F&&(Z|=P.DEPTH_BUFFER_BIT),q&&(Z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Be.dispose(),st.dispose(),Re.dispose(),T.dispose(),X.dispose(),ae.dispose(),mt.dispose(),k.dispose(),Ve.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",as),ee.removeEventListener("sessionend",Kn),In.stop()};function oe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=Le.autoReset,F=ze.enabled,q=ze.autoUpdate,Z=ze.needsUpdate,U=ze.type;Ae(),Le.autoReset=A,ze.enabled=F,ze.autoUpdate=q,ze.needsUpdate=Z,ze.type=U}function Ue(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ke(A){let F=A.target;F.removeEventListener("dispose",Ke),Mt(F)}function Mt(A){Ut(A),Re.remove(A)}function Ut(A){let F=Re.get(A).programs;F!==void 0&&(F.forEach(function(q){Ve.releaseProgram(q)}),A.isShaderMaterial&&Ve.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,q,Z,U,he){F===null&&(F=ne);let de=U.isMesh&&U.matrixWorld.determinant()<0,be=Tt(A,F,q,Z,U);ce.setMaterial(Z,de);let Oe=q.index,Ge=1;if(Z.wireframe===!0){if(Oe=ue.getWireframeAttribute(q),Oe===void 0)return;Ge=2}let qe=q.drawRange,Se=q.attributes.position,ct=qe.start*Ge,bt=(qe.start+qe.count)*Ge;he!==null&&(ct=Math.max(ct,he.start*Ge),bt=Math.min(bt,(he.start+he.count)*Ge)),Oe!==null?(ct=Math.max(ct,0),bt=Math.min(bt,Oe.count)):Se!=null&&(ct=Math.max(ct,0),bt=Math.min(bt,Se.count));let Et=bt-ct;if(Et<0||Et===1/0)return;mt.setup(U,Z,be,q,Oe);let hn,ft=ke;if(Oe!==null&&(hn=se.get(Oe),ft=at,ft.setIndex(hn)),U.isMesh)Z.wireframe===!0?(ce.setLineWidth(Z.wireframeLinewidth*Y()),ft.setMode(P.LINES)):ft.setMode(P.TRIANGLES);else if(U.isLine){let We=Z.linewidth;We===void 0&&(We=1),ce.setLineWidth(We*Y()),U.isLineSegments?ft.setMode(P.LINES):U.isLineLoop?ft.setMode(P.LINE_LOOP):ft.setMode(P.LINE_STRIP)}else U.isPoints?ft.setMode(P.POINTS):U.isSprite&&ft.setMode(P.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ft.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))ft.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let We=U._multiDrawStarts,ei=U._multiDrawCounts,dt=U._multiDrawCount,Pn=Oe?se.get(Oe).bytesPerElement:1,ls=Re.get(Z).currentProgram.getUniforms();for(let mn=0;mn<dt;mn++)ls.setValue(P,"_gl_DrawID",mn),ft.render(We[mn]/Pn,ei[mn])}else if(U.isInstancedMesh)ft.renderInstances(ct,Et,U.count);else if(q.isInstancedBufferGeometry){let We=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ei=Math.min(q.instanceCount,We);ft.renderInstances(ct,Et,ei)}else ft.render(ct,Et)};function ut(A,F,q){A.transparent===!0&&A.side===Ct&&A.forceSinglePass===!1?(A.side=un,A.needsUpdate=!0,Ne(A,F,q),A.side=Zn,A.needsUpdate=!0,Ne(A,F,q),A.side=Ct):Ne(A,F,q)}this.compile=function(A,F,q=null){q===null&&(q=A),d=st.get(q),d.init(F),y.push(d),q.traverseVisible(function(U){U.isLight&&U.layers.test(F.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),A!==q&&A.traverseVisible(function(U){U.isLight&&U.layers.test(F.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();let Z=new Set;return A.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let he=U.material;if(he)if(Array.isArray(he))for(let de=0;de<he.length;de++){let be=he[de];ut(be,q,U),Z.add(be)}else ut(he,q,U),Z.add(he)}),y.pop(),d=null,Z},this.compileAsync=function(A,F,q=null){let Z=this.compile(A,F,q);return new Promise(U=>{function he(){if(Z.forEach(function(de){Re.get(de).currentProgram.isReady()&&Z.delete(de)}),Z.size===0){U(A);return}setTimeout(he,10)}K.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let cn=null;function _t(A){cn&&cn(A)}function as(){In.stop()}function Kn(){In.start()}let In=new Wh;In.setAnimationLoop(_t),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(A){cn=A,ee.setAnimationLoop(A),A===null?In.stop():In.start()},ee.addEventListener("sessionstart",as),ee.addEventListener("sessionend",Kn),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(F),F=ee.getCamera()),A.isScene===!0&&A.onBeforeRender(g,A,F,R),d=st.get(A,y.length),d.init(F),y.push(d),z.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),te.setFromProjectionMatrix(z),Fe=this.localClippingEnabled,ie=_e.init(this.clippingPlanes,Fe),f=Be.get(A,x.length),f.init(),x.push(f),ee.enabled===!0&&ee.isPresenting===!0){let he=g.xr.getDepthSensingMesh();he!==null&&os(he,F,-1/0,g.sortObjects)}os(A,F,0,g.sortObjects),f.finish(),g.sortObjects===!0&&f.sort(me,Ce),N=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,N&&Ze.addToRenderList(f,A),this.info.render.frame++,ie===!0&&_e.beginShadows();let q=d.state.shadowsArray;ze.render(q,A,F),ie===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=f.opaque,U=f.transmissive;if(d.setupLights(),F.isArrayCamera){let he=F.cameras;if(U.length>0)for(let de=0,be=he.length;de<be;de++){let Oe=he[de];C(Z,U,A,Oe)}N&&Ze.render(A);for(let de=0,be=he.length;de<be;de++){let Oe=he[de];D(f,A,Oe,Oe.viewport)}}else U.length>0&&C(Z,U,A,F),N&&Ze.render(A),D(f,A,F);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(g,A,F),mt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(d=y[y.length-1],ie===!0&&_e.setGlobalState(g.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?f=x[x.length-1]:f=null};function os(A,F,q,Z){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||te.intersectsSprite(A)){Z&&$.setFromMatrixPosition(A.matrixWorld).applyMatrix4(z);let de=ae.update(A),be=A.material;be.visible&&f.push(A,de,be,q,$.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||te.intersectsObject(A))){let de=ae.update(A),be=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$.copy(A.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),$.copy(de.boundingSphere.center)),$.applyMatrix4(A.matrixWorld).applyMatrix4(z)),Array.isArray(be)){let Oe=de.groups;for(let Ge=0,qe=Oe.length;Ge<qe;Ge++){let Se=Oe[Ge],ct=be[Se.materialIndex];ct&&ct.visible&&f.push(A,de,ct,q,$.z,Se)}}else be.visible&&f.push(A,de,be,q,$.z,null)}}let he=A.children;for(let de=0,be=he.length;de<be;de++)os(he[de],F,q,Z)}function D(A,F,q,Z){let U=A.opaque,he=A.transmissive,de=A.transparent;d.setupLightsView(q),ie===!0&&_e.setGlobalState(g.clippingPlanes,q),Z&&ce.viewport(L.copy(Z)),U.length>0&&Ie(U,F,q),he.length>0&&Ie(he,F,q),de.length>0&&Ie(de,F,q),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function C(A,F,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new fi(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?dr:ui,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let he=d.state.transmissionRenderTarget[Z.id],de=Z.viewport||L;he.setSize(de.z,de.w);let be=g.getRenderTarget();g.setRenderTarget(he),g.getClearColor(J),re=g.getClearAlpha(),re<1&&g.setClearColor(16777215,.5),g.clear(),N&&Ze.render(q);let Oe=g.toneMapping;g.toneMapping=Yn;let Ge=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),ie===!0&&_e.setGlobalState(g.clippingPlanes,Z),Ie(A,q,Z),I.updateMultisampleRenderTarget(he),I.updateRenderTargetMipmap(he),K.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Se=0,ct=F.length;Se<ct;Se++){let bt=F[Se],Et=bt.object,hn=bt.geometry,ft=bt.material,We=bt.group;if(ft.side===Ct&&Et.layers.test(Z.layers)){let ei=ft.side;ft.side=un,ft.needsUpdate=!0,we(Et,q,Z,hn,ft,We),ft.side=ei,ft.needsUpdate=!0,qe=!0}}qe===!0&&(I.updateMultisampleRenderTarget(he),I.updateRenderTargetMipmap(he))}g.setRenderTarget(be),g.setClearColor(J,re),Ge!==void 0&&(Z.viewport=Ge),g.toneMapping=Oe}function Ie(A,F,q){let Z=F.isScene===!0?F.overrideMaterial:null;for(let U=0,he=A.length;U<he;U++){let de=A[U],be=de.object,Oe=de.geometry,Ge=Z===null?de.material:Z,qe=de.group;be.layers.test(q.layers)&&we(be,F,q,Oe,Ge,qe)}}function we(A,F,q,Z,U,he){A.onBeforeRender(g,F,q,Z,U,he),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),U.onBeforeRender(g,F,q,Z,A,he),U.transparent===!0&&U.side===Ct&&U.forceSinglePass===!1?(U.side=un,U.needsUpdate=!0,g.renderBufferDirect(q,F,Z,U,A,he),U.side=Zn,U.needsUpdate=!0,g.renderBufferDirect(q,F,Z,U,A,he),U.side=Ct):g.renderBufferDirect(q,F,Z,U,A,he),A.onAfterRender(g,F,q,Z,U,he)}function Ne(A,F,q){F.isScene!==!0&&(F=ne);let Z=Re.get(A),U=d.state.lights,he=d.state.shadowsArray,de=U.state.version,be=Ve.getParameters(A,U.state,he,F,q),Oe=Ve.getProgramCacheKey(be),Ge=Z.programs;Z.environment=A.isMeshStandardMaterial?F.environment:null,Z.fog=F.fog,Z.envMap=(A.isMeshStandardMaterial?X:T).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Ke),Ge=new Map,Z.programs=Ge);let qe=Ge.get(Oe);if(qe!==void 0){if(Z.currentProgram===qe&&Z.lightsStateVersion===de)return xt(A,be),qe}else be.uniforms=Ve.getUniforms(A),A.onBeforeCompile(be,g),qe=Ve.acquireProgram(be,Oe),Ge.set(Oe,qe),Z.uniforms=be.uniforms;let Se=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Se.clippingPlanes=_e.uniform),xt(A,be),Z.needsLights=Je(A),Z.lightsStateVersion=de,Z.needsLights&&(Se.ambientLightColor.value=U.state.ambient,Se.lightProbe.value=U.state.probe,Se.directionalLights.value=U.state.directional,Se.directionalLightShadows.value=U.state.directionalShadow,Se.spotLights.value=U.state.spot,Se.spotLightShadows.value=U.state.spotShadow,Se.rectAreaLights.value=U.state.rectArea,Se.ltc_1.value=U.state.rectAreaLTC1,Se.ltc_2.value=U.state.rectAreaLTC2,Se.pointLights.value=U.state.point,Se.pointLightShadows.value=U.state.pointShadow,Se.hemisphereLights.value=U.state.hemi,Se.directionalShadowMap.value=U.state.directionalShadowMap,Se.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Se.spotShadowMap.value=U.state.spotShadowMap,Se.spotLightMatrix.value=U.state.spotLightMatrix,Se.spotLightMap.value=U.state.spotLightMap,Se.pointShadowMap.value=U.state.pointShadowMap,Se.pointShadowMatrix.value=U.state.pointShadowMatrix),Z.currentProgram=qe,Z.uniformsList=null,qe}function Xe(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Is.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function xt(A,F){let q=Re.get(A);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Tt(A,F,q,Z,U){F.isScene!==!0&&(F=ne),I.resetTextureUnits();let he=F.fog,de=Z.isMeshStandardMaterial?F.environment:null,be=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Bs,Oe=(Z.isMeshStandardMaterial?X:T).get(Z.envMap||de),Ge=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qe=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Se=!!q.morphAttributes.position,ct=!!q.morphAttributes.normal,bt=!!q.morphAttributes.color,Et=Yn;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Et=g.toneMapping);let hn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ft=hn!==void 0?hn.length:0,We=Re.get(Z),ei=d.state.lights;if(ie===!0&&(Fe===!0||A!==S)){let En=A===S&&Z.id===b;_e.setState(Z,A,En)}let dt=!1;Z.version===We.__version?(We.needsLights&&We.lightsStateVersion!==ei.state.version||We.outputColorSpace!==be||U.isBatchedMesh&&We.batching===!1||!U.isBatchedMesh&&We.batching===!0||U.isBatchedMesh&&We.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&We.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&We.instancing===!1||!U.isInstancedMesh&&We.instancing===!0||U.isSkinnedMesh&&We.skinning===!1||!U.isSkinnedMesh&&We.skinning===!0||U.isInstancedMesh&&We.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&We.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&We.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&We.instancingMorph===!1&&U.morphTexture!==null||We.envMap!==Oe||Z.fog===!0&&We.fog!==he||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==_e.numPlanes||We.numIntersection!==_e.numIntersection)||We.vertexAlphas!==Ge||We.vertexTangents!==qe||We.morphTargets!==Se||We.morphNormals!==ct||We.morphColors!==bt||We.toneMapping!==Et||We.morphTargetsCount!==ft)&&(dt=!0):(dt=!0,We.__version=Z.version);let Pn=We.currentProgram;dt===!0&&(Pn=Ne(Z,F,U));let ls=!1,mn=!1,Gs=!1,wt=Pn.getUniforms(),Gn=We.uniforms;if(ce.useProgram(Pn.program)&&(ls=!0,mn=!0,Gs=!0),Z.id!==b&&(b=Z.id,mn=!0),ls||S!==A){ce.buffers.depth.getReversed()?(ve.copy(A.projectionMatrix),Rf(ve),Cf(ve),wt.setValue(P,"projectionMatrix",ve)):wt.setValue(P,"projectionMatrix",A.projectionMatrix),wt.setValue(P,"viewMatrix",A.matrixWorldInverse);let _i=wt.map.cameraPosition;_i!==void 0&&_i.setValue(P,O.setFromMatrixPosition(A.matrixWorld)),ye.logarithmicDepthBuffer&&wt.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&wt.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,mn=!0,Gs=!0)}if(U.isSkinnedMesh){wt.setOptional(P,U,"bindMatrix"),wt.setOptional(P,U,"bindMatrixInverse");let En=U.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),wt.setValue(P,"boneTexture",En.boneTexture,I))}U.isBatchedMesh&&(wt.setOptional(P,U,"batchingTexture"),wt.setValue(P,"batchingTexture",U._matricesTexture,I),wt.setOptional(P,U,"batchingIdTexture"),wt.setValue(P,"batchingIdTexture",U._indirectTexture,I),wt.setOptional(P,U,"batchingColorTexture"),U._colorsTexture!==null&&wt.setValue(P,"batchingColorTexture",U._colorsTexture,I));let Ws=q.morphAttributes;if((Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0)&&$e.update(U,q,Pn),(mn||We.receiveShadow!==U.receiveShadow)&&(We.receiveShadow=U.receiveShadow,wt.setValue(P,"receiveShadow",U.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Gn.envMap.value=Oe,Gn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&F.environment!==null&&(Gn.envMapIntensity.value=F.environmentIntensity),mn&&(wt.setValue(P,"toneMappingExposure",g.toneMappingExposure),We.needsLights&&V(Gn,Gs),he&&Z.fog===!0&&Te.refreshFogUniforms(Gn,he),Te.refreshMaterialUniforms(Gn,Z,j,pe,d.state.transmissionRenderTarget[A.id]),Is.upload(P,Xe(We),Gn,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Is.upload(P,Xe(We),Gn,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&wt.setValue(P,"center",U.center),wt.setValue(P,"modelViewMatrix",U.modelViewMatrix),wt.setValue(P,"normalMatrix",U.normalMatrix),wt.setValue(P,"modelMatrix",U.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let En=Z.uniformsGroups;for(let _i=0,xi=En.length;_i<xi;_i++){let vc=En[_i];k.update(vc,Pn),k.bind(vc,Pn)}}return Pn}function V(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Je(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,q){Re.get(A.texture).__webglTexture=F,Re.get(A.depthTexture).__webglTexture=q;let Z=Re.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=q===void 0,Z.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){let q=Re.get(A);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,q=0){R=A,M=F,E=q;let Z=!0,U=null,he=!1,de=!1;if(A){let Oe=Re.get(A);if(Oe.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(P.FRAMEBUFFER,null),Z=!1;else if(Oe.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(Oe.__hasExternalTextures)I.rebindTextures(A,Re.get(A.texture).__webglTexture,Re.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Se=A.depthTexture;if(Oe.__boundDepthTexture!==Se){if(Se!==null&&Re.has(Se)&&(A.width!==Se.image.width||A.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}let Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(de=!0);let qe=Re.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[F])?U=qe[F][q]:U=qe[F],he=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?U=Re.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?U=qe[q]:U=qe,L.copy(A.viewport),W.copy(A.scissor),G=A.scissorTest}else L.copy(fe).multiplyScalar(j).floor(),W.copy(He).multiplyScalar(j).floor(),G=Me;if(ce.bindFramebuffer(P.FRAMEBUFFER,U)&&Z&&ce.drawBuffers(A,U),ce.viewport(L),ce.scissor(W),ce.setScissorTest(G),he){let Oe=Re.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Oe.__webglTexture,q)}else if(de){let Oe=Re.get(A.texture),Ge=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.__webglTexture,q||0,Ge)}b=-1},this.readRenderTargetPixels=function(A,F,q,Z,U,he,de){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&de!==void 0&&(be=be[de]),be){ce.bindFramebuffer(P.FRAMEBUFFER,be);try{let Oe=A.texture,Ge=Oe.format,qe=Oe.type;if(!ye.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-Z&&q>=0&&q<=A.height-U&&P.readPixels(F,q,Z,U,Qe.convert(Ge),Qe.convert(qe),he)}finally{let Oe=R!==null?Re.get(R).__webglFramebuffer:null;ce.bindFramebuffer(P.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(A,F,q,Z,U,he,de){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&de!==void 0&&(be=be[de]),be){let Oe=A.texture,Ge=Oe.format,qe=Oe.type;if(!ye.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-Z&&q>=0&&q<=A.height-U){ce.bindFramebuffer(P.FRAMEBUFFER,be);let Se=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Se),P.bufferData(P.PIXEL_PACK_BUFFER,he.byteLength,P.STREAM_READ),P.readPixels(F,q,Z,U,Qe.convert(Ge),Qe.convert(qe),0);let ct=R!==null?Re.get(R).__webglFramebuffer:null;ce.bindFramebuffer(P.FRAMEBUFFER,ct);let bt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Af(P,bt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Se),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,he),P.deleteBuffer(Se),P.deleteSync(bt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,q=0){A.isTexture!==!0&&(Qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);let Z=Math.pow(2,-q),U=Math.floor(A.image.width*Z),he=Math.floor(A.image.height*Z),de=F!==null?F.x:0,be=F!==null?F.y:0;I.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,de,be,U,he),ce.unbindTexture()},this.copyTextureToTexture=function(A,F,q=null,Z=null,U=0){A.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],F=arguments[2],U=arguments[3]||0,q=null);let he,de,be,Oe,Ge,qe,Se,ct,bt,Et=A.isCompressedTexture?A.mipmaps[U]:A.image;q!==null?(he=q.max.x-q.min.x,de=q.max.y-q.min.y,be=q.isBox3?q.max.z-q.min.z:1,Oe=q.min.x,Ge=q.min.y,qe=q.isBox3?q.min.z:0):(he=Et.width,de=Et.height,be=Et.depth||1,Oe=0,Ge=0,qe=0),Z!==null?(Se=Z.x,ct=Z.y,bt=Z.z):(Se=0,ct=0,bt=0);let hn=Qe.convert(F.format),ft=Qe.convert(F.type),We;F.isData3DTexture?(I.setTexture3D(F,0),We=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(I.setTexture2DArray(F,0),We=P.TEXTURE_2D_ARRAY):(I.setTexture2D(F,0),We=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let ei=P.getParameter(P.UNPACK_ROW_LENGTH),dt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Pn=P.getParameter(P.UNPACK_SKIP_PIXELS),ls=P.getParameter(P.UNPACK_SKIP_ROWS),mn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Et.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Et.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ge),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qe);let Gs=A.isDataArrayTexture||A.isData3DTexture,wt=F.isDataArrayTexture||F.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Gn=Re.get(A),Ws=Re.get(F),En=Re.get(Gn.__renderTarget),_i=Re.get(Ws.__renderTarget);ce.bindFramebuffer(P.READ_FRAMEBUFFER,En.__webglFramebuffer),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let xi=0;xi<be;xi++)Gs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Re.get(A).__webglTexture,U,qe+xi),A.isDepthTexture?(wt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Re.get(F).__webglTexture,U,bt+xi),P.blitFramebuffer(Oe,Ge,he,de,Se,ct,he,de,P.DEPTH_BUFFER_BIT,P.NEAREST)):wt?P.copyTexSubImage3D(We,U,Se,ct,bt+xi,Oe,Ge,he,de):P.copyTexSubImage2D(We,U,Se,ct,bt+xi,Oe,Ge,he,de);ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else wt?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(We,U,Se,ct,bt,he,de,be,hn,ft,Et.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(We,U,Se,ct,bt,he,de,be,hn,Et.data):P.texSubImage3D(We,U,Se,ct,bt,he,de,be,hn,ft,Et):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,U,Se,ct,he,de,hn,ft,Et.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,U,Se,ct,Et.width,Et.height,hn,Et.data):P.texSubImage2D(P.TEXTURE_2D,U,Se,ct,he,de,hn,ft,Et);P.pixelStorei(P.UNPACK_ROW_LENGTH,ei),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pn),P.pixelStorei(P.UNPACK_SKIP_ROWS,ls),P.pixelStorei(P.UNPACK_SKIP_IMAGES,mn),U===0&&F.generateMipmaps&&P.generateMipmap(We),ce.unbindTexture()},this.copyTextureToTexture3D=function(A,F,q=null,Z=null,U=0){return A.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],F=arguments[3],U=arguments[4]||0),Qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,q,Z,U)},this.initRenderTarget=function(A){Re.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),ce.unbindTexture()},this.resetState=function(){M=0,E=0,R=null,ce.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var da=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pa=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var El=class extends fn{constructor(e=null,t=1,i=1,s,r,a,o,l,u=xn,c=xn,p,m){super(null,a,o,l,u,c,s,r,p,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var or=class extends Wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ss=new pt,Mh=new pt,Gr=[],bh=new di,Sg=new pt,$s=new lt,Js=new $i,Ii=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ss),bh.copy(e.boundingBox).applyMatrix4(Ss),this.boundingBox.union(bh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ss),Js.copy(e.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(i),e.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),Mh.multiplyMatrices(i,Ss),$s.matrixWorld=Mh,$s.raycast(e,Gr);for(let a=0,o=Gr.length;a<o;a++){let l=Gr[a];l.instanceId=r,l.object=this,t.push(l)}Gr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new El(new Float32Array(s*this.count),s,this.count,$l,qn));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pi=class extends fn{constructor(e,t,i,s,r,a,o,l,u){super(e,t,i,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=i[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let c=i[s],m=i[s+1]-c,h=(a-c)/m;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new xe:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new B,s=[],r=[],a=[],o=new B,l=new pt;for(let h=0;h<=e;h++){let v=h/e;s[h]=this.getTangentAt(v,new B)}r[0]=new B,a[0]=new B;let u=Number.MAX_VALUE,c=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);c<=u&&(u=c,i.set(1,0,0)),p<=u&&(u=p,i.set(0,1,0)),m<=u&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Gt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,v))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(Gt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],h*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},lr=class extends Tn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=l-this.aX,h=u-this.aY;l=m*c-h*p+this.aX,u=m*p+h*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wl=class extends lr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ic(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,c,p){let m=(a-r)/u-(o-r)/(u+c)+(o-a)/c,h=(o-a)/c-(l-a)/(c+p)+(l-o)/p;m*=c,h*=c,s(a,o,m,h)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Wr=new B,xo=new ic,vo=new ic,yo=new ic,Jn=class extends Tn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,c;this.closed||o>0?u=s[(o-1)%r]:(Wr.subVectors(s[0],s[1]).add(s[0]),u=Wr);let p=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,v=Math.pow(u.distanceToSquared(p),h),_=Math.pow(p.distanceToSquared(m),h),f=Math.pow(m.distanceToSquared(c),h);_<1e-4&&(_=1),v<1e-4&&(v=_),f<1e-4&&(f=_),xo.initNonuniformCatmullRom(u.x,p.x,m.x,c.x,v,_,f),vo.initNonuniformCatmullRom(u.y,p.y,m.y,c.y,v,_,f),yo.initNonuniformCatmullRom(u.z,p.z,m.z,c.z,v,_,f)}else this.curveType==="catmullrom"&&(xo.initCatmullRom(u.x,p.x,m.x,c.x,this.tension),vo.initCatmullRom(u.y,p.y,m.y,c.y,this.tension),yo.initCatmullRom(u.z,p.z,m.z,c.z,this.tension));return i.set(xo.calc(l),vo.calc(l),yo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Eg(n,e){let t=1-n;return t*t*e}function wg(n,e){return 2*(1-n)*n*e}function Tg(n,e){return n*n*e}function nr(n,e,t,i){return Eg(n,e)+wg(n,t)+Tg(n,i)}function Ag(n,e){let t=1-n;return t*t*t*e}function Rg(n,e){let t=1-n;return 3*t*t*n*e}function Cg(n,e){return 3*(1-n)*n*n*e}function Ig(n,e){return n*n*n*e}function ir(n,e,t,i,s){return Ag(n,e)+Rg(n,t)+Cg(n,i)+Ig(n,s)}var ma=class extends Tn{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ir(e,s.x,r.x,a.x,o.x),ir(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends Tn{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ir(e,s.x,r.x,a.x,o.x),ir(e,s.y,r.y,a.y,o.y),ir(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends Tn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends Tn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Tn{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(nr(e,s.x,r.x,a.x),nr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pi=class extends Tn{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(nr(e,s.x,r.x,a.x),nr(e,s.y,r.y,a.y),nr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ji=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],c=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Sh(o,l.x,u.x,c.x,p.x),Sh(o,l.y,u.y,c.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},xa=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:Jn,CubicBezierCurve:ma,CubicBezierCurve3:Tl,EllipseCurve:lr,LineCurve:ga,LineCurve3:Al,QuadraticBezierCurve:_a,QuadraticBezierCurve3:Pi,SplineCurve:Ji}),Rl=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xa[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new xa[s.type]().fromJSON(s))}return this}},Qi=class extends Rl{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ga(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new _a(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ma(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ji(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let u=new lr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mi=class n extends Pt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Gt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],u=[],c=1/t,p=new B,m=new xe,h=new B,v=new B,_=new B,f=0,d=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,d=e[x+1].y-e[x].y,h.x=d*1,h.y=-f,h.z=d*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:f=e[x+1].x-e[x].x,d=e[x+1].y-e[x].y,h.x=d*1,h.y=-f,h.z=d*0,v.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(v)}for(let x=0;x<=t;x++){let y=i+x*c*s,g=Math.sin(y),w=Math.cos(y);for(let M=0;M<=e.length-1;M++){p.x=e[M].x*g,p.y=e[M].y,p.z=e[M].x*w,a.push(p.x,p.y,p.z),m.x=x/t,m.y=M/(e.length-1),o.push(m.x,m.y);let E=l[3*M+0]*g,R=l[3*M+1],b=l[3*M+0]*w;u.push(E,R,b)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let g=y+x*e.length,w=g,M=g+e.length,E=g+e.length+1,R=g+1;r.push(w,M,R),r.push(E,R,M)}this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Fn=class n extends mi{constructor(e=1,t=1,i=4,s=8){let r=new Qi;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},va=class n extends Pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],u=new B,c=new xe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,m=3;p<=t;p++,m+=3){let h=i+p/t*s;u.x=e*Math.cos(h),u.y=e*Math.sin(h),a.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(a[m]/e+1)/2,c.y=(a[m+1]/e+1)/2,l.push(c.x,c.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xt=class n extends Pt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let c=[],p=[],m=[],h=[],v=0,_=[],f=i/2,d=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(m,3)),this.setAttribute("uv",new it(h,2));function x(){let g=new B,w=new B,M=0,E=(t-e)/i;for(let R=0;R<=r;R++){let b=[],S=R/r,L=S*(t-e)+e;for(let W=0;W<=s;W++){let G=W/s,J=G*l+o,re=Math.sin(J),Q=Math.cos(J);w.x=L*re,w.y=-S*i+f,w.z=L*Q,p.push(w.x,w.y,w.z),g.set(re,E,Q).normalize(),m.push(g.x,g.y,g.z),h.push(G,1-S),b.push(v++)}_.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let S=_[b][R],L=_[b+1][R],W=_[b+1][R+1],G=_[b][R+1];(e>0||b!==0)&&(c.push(S,L,G),M+=3),(t>0||b!==r-1)&&(c.push(L,W,G),M+=3)}u.addGroup(d,M,0),d+=M}function y(g){let w=v,M=new xe,E=new B,R=0,b=g===!0?e:t,S=g===!0?1:-1;for(let W=1;W<=s;W++)p.push(0,f*S,0),m.push(0,S,0),h.push(.5,.5),v++;let L=v;for(let W=0;W<=s;W++){let J=W/s*l+o,re=Math.cos(J),Q=Math.sin(J);E.x=b*Q,E.y=f*S,E.z=b*re,p.push(E.x,E.y,E.z),m.push(0,S,0),M.x=re*.5+.5,M.y=Q*.5*S+.5,h.push(M.x,M.y),v++}for(let W=0;W<s;W++){let G=w+W,J=L+W;g===!0?c.push(J,J+1,G):c.push(J+1,J,G),R+=3}u.addGroup(d,R,g===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jt=class n extends Xt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cl=class n extends Pt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),u(i),c(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new B,g=new B,w=new B;for(let M=0;M<t.length;M+=3)h(t[M+0],y),h(t[M+1],g),h(t[M+2],w),l(y,g,w,x)}function l(x,y,g,w){let M=w+1,E=[];for(let R=0;R<=M;R++){E[R]=[];let b=x.clone().lerp(g,R/M),S=y.clone().lerp(g,R/M),L=M-R;for(let W=0;W<=L;W++)W===0&&R===M?E[R][W]=b:E[R][W]=b.clone().lerp(S,W/L)}for(let R=0;R<M;R++)for(let b=0;b<2*(M-R)-1;b++){let S=Math.floor(b/2);b%2===0?(m(E[R][S+1]),m(E[R+1][S]),m(E[R][S])):(m(E[R][S+1]),m(E[R+1][S+1]),m(E[R+1][S]))}}function u(x){let y=new B;for(let g=0;g<r.length;g+=3)y.x=r[g+0],y.y=r[g+1],y.z=r[g+2],y.normalize().multiplyScalar(x),r[g+0]=y.x,r[g+1]=y.y,r[g+2]=y.z}function c(){let x=new B;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let g=f(x)/2/Math.PI+.5,w=d(x)/Math.PI+.5;a.push(g,1-w)}v(),p()}function p(){for(let x=0;x<a.length;x+=6){let y=a[x+0],g=a[x+2],w=a[x+4],M=Math.max(y,g,w),E=Math.min(y,g,w);M>.9&&E<.1&&(y<.2&&(a[x+0]+=1),g<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function m(x){r.push(x.x,x.y,x.z)}function h(x,y){let g=x*3;y.x=e[g+0],y.y=e[g+1],y.z=e[g+2]}function v(){let x=new B,y=new B,g=new B,w=new B,M=new xe,E=new xe,R=new xe;for(let b=0,S=0;b<r.length;b+=9,S+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),g.set(r[b+6],r[b+7],r[b+8]),M.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),w.copy(x).add(y).add(g).divideScalar(3);let L=f(w);_(M,S+0,x,L),_(E,S+2,y,L),_(R,S+4,g,L)}}function _(x,y,g,w){w<0&&x.x===1&&(a[y]=x.x-1),g.x===0&&g.z===0&&(a[y]=w/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var An=class extends Qi{constructor(e){super(e),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Qi().fromJSON(s))}return this}},Pg={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=$h(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,c,p,m,h;if(i&&(r=Fg(n,e,r,t)),n.length>80*t){o=u=n[0],l=c=n[1];for(let v=t;v<s;v+=t)p=n[v],m=n[v+1],p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>c&&(c=m);h=Math.max(u-o,c-l),h=h!==0?32767/h:0}return cr(r,a,t,o,l,h,0),a}};function $h(n,e,t,i,s){let r,a;if(s===Yg(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Eh(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Eh(r,n[r],n[r+1],a);return a&&Ca(a,a.next)&&(ur(a),a=a.next),a}function ji(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ca(t,t.next)||Rt(t.prev,t,t.next)===0)){if(ur(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function cr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Hg(n,i,s,r);let o=n,l,u;for(;n.prev!==n.next;){if(l=n.prev,u=n.next,r?Dg(n,i,s,r):Lg(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(u.i/t|0),ur(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=Ug(ji(n),e,t),cr(n,e,t,i,s,r,2)):a===2&&Ng(n,e,t,i,s,r):cr(ji(n),e,t,i,s,r,1);break}}}function Lg(n){let e=n.prev,t=n,i=n.next;if(Rt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,u=i.y,c=s<r?s<a?s:a:r<a?r:a,p=o<l?o<u?o:u:l<u?l:u,m=s>r?s>a?s:a:r>a?r:a,h=o>l?o>u?o:u:l>u?l:u,v=i.next;for(;v!==e;){if(v.x>=c&&v.x<=m&&v.y>=p&&v.y<=h&&Ts(s,o,r,l,a,u,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Dg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,c=s.y,p=r.y,m=a.y,h=o<l?o<u?o:u:l<u?l:u,v=c<p?c<m?c:m:p<m?p:m,_=o>l?o>u?o:u:l>u?l:u,f=c>p?c>m?c:m:p>m?p:m,d=Il(h,v,e,t,i),x=Il(_,f,e,t,i),y=n.prevZ,g=n.nextZ;for(;y&&y.z>=d&&g&&g.z<=x;){if(y.x>=h&&y.x<=_&&y.y>=v&&y.y<=f&&y!==s&&y!==a&&Ts(o,c,l,p,u,m,y.x,y.y)&&Rt(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=h&&g.x<=_&&g.y>=v&&g.y<=f&&g!==s&&g!==a&&Ts(o,c,l,p,u,m,g.x,g.y)&&Rt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=d;){if(y.x>=h&&y.x<=_&&y.y>=v&&y.y<=f&&y!==s&&y!==a&&Ts(o,c,l,p,u,m,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=x;){if(g.x>=h&&g.x<=_&&g.y>=v&&g.y<=f&&g!==s&&g!==a&&Ts(o,c,l,p,u,m,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Ug(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ca(s,r)&&Jh(s,i,i.next,r)&&hr(s,r)&&hr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),ur(i),ur(i.next),i=n=r),i=i.next}while(i!==n);return ji(i)}function Ng(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wg(a,o)){let l=Qh(a,o);a=ji(a,a.next),l=ji(l,l.next),cr(a,e,t,i,s,r,0),cr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Fg(n,e,t,i){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,u=$h(n,o,l,i,!1),u===u.next&&(u.steiner=!0),s.push(Gg(u));for(s.sort(Og),r=0;r<s.length;r++)t=Bg(s[r],t);return t}function Og(n,e){return n.x-e.x}function Bg(n,e){let t=zg(n,e);if(!t)return e;let i=Qh(t,n);return ji(i,i.next),ji(t,t.next)}function zg(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let m=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=r&&m>i&&(i=m,s=t.x<t.next.x?t:t.next,m===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,c=1/0,p;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ts(a<u?r:i,a,l,u,a<u?i:r,a,t.x,t.y)&&(p=Math.abs(a-t.y)/(r-t.x),hr(t,n)&&(p<c||p===c&&(t.x>s.x||t.x===s.x&&kg(s,t)))&&(s=t,c=p)),t=t.next;while(t!==o);return s}function kg(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}function Hg(n,e,t,i){let s=n;do s.z===0&&(s.z=Il(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Vg(s)}function Vg(n){let e,t,i,s,r,a,o,l,u=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<u&&(o++,i=i.nextZ,!!i);e++);for(l=u;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,u*=2}while(a>1);return n}function Il(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Gg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ts(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Wg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Xg(n,e)&&(hr(n,e)&&hr(e,n)&&qg(n,e)&&(Rt(n.prev,n,e.prev)||Rt(n,e.prev,e))||Ca(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ca(n,e){return n.x===e.x&&n.y===e.y}function Jh(n,e,t,i){let s=qr(Rt(n,e,t)),r=qr(Rt(n,e,i)),a=qr(Rt(t,i,n)),o=qr(Rt(t,i,e));return!!(s!==r&&a!==o||s===0&&Xr(n,t,e)||r===0&&Xr(n,i,e)||a===0&&Xr(t,n,i)||o===0&&Xr(t,e,i))}function Xr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function qr(n){return n>0?1:n<0?-1:0}function Xg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Jh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function hr(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function qg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Qh(n,e){let t=new Pl(n.i,n.x,n.y),i=new Pl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Eh(n,e,t,i){let s=new Pl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ur(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ai=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];wh(e),Th(i,e);let a=e.length;t.forEach(wh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Th(i,t[l]);let o=Pg.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Th(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Li=class n extends Pt{constructor(e=new An([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Zg,y,g=!1,w,M,E,R;d&&(y=d.getSpacedPoints(c),g=!0,m=!1,w=d.computeFrenetFrames(c,!1),M=new B,E=new B,R=new B),m||(f=0,h=0,v=0,_=0);let b=o.extractPoints(u),S=b.shape,L=b.holes;if(!Ai.isClockWise(S)){S=S.reverse();for(let N=0,Y=L.length;N<Y;N++){let P=L[N];Ai.isClockWise(P)&&(L[N]=P.reverse())}}let G=Ai.triangulateShape(S,L),J=S;for(let N=0,Y=L.length;N<Y;N++){let P=L[N];S=S.concat(P)}function re(N,Y,P){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(Y,P)}let Q=S.length,pe=G.length;function j(N,Y,P){let ge,K,ye,ce=N.x-Y.x,Le=N.y-Y.y,Re=P.x-N.x,I=P.y-N.y,T=ce*ce+Le*Le,X=ce*I-Le*Re;if(Math.abs(X)>Number.EPSILON){let se=Math.sqrt(T),ue=Math.sqrt(Re*Re+I*I),ae=Y.x-Le/se,Ve=Y.y+ce/se,Te=P.x-I/ue,Be=P.y+Re/ue,st=((Te-ae)*I-(Be-Ve)*Re)/(ce*I-Le*Re);ge=ae+ce*st-N.x,K=Ve+Le*st-N.y;let _e=ge*ge+K*K;if(_e<=2)return new xe(ge,K);ye=Math.sqrt(_e/2)}else{let se=!1;ce>Number.EPSILON?Re>Number.EPSILON&&(se=!0):ce<-Number.EPSILON?Re<-Number.EPSILON&&(se=!0):Math.sign(Le)===Math.sign(I)&&(se=!0),se?(ge=-Le,K=ce,ye=Math.sqrt(T)):(ge=ce,K=Le,ye=Math.sqrt(T/2))}return new xe(ge/ye,K/ye)}let me=[];for(let N=0,Y=J.length,P=Y-1,ge=N+1;N<Y;N++,P++,ge++)P===Y&&(P=0),ge===Y&&(ge=0),me[N]=j(J[N],J[P],J[ge]);let Ce=[],fe,He=me.concat();for(let N=0,Y=L.length;N<Y;N++){let P=L[N];fe=[];for(let ge=0,K=P.length,ye=K-1,ce=ge+1;ge<K;ge++,ye++,ce++)ye===K&&(ye=0),ce===K&&(ce=0),fe[ge]=j(P[ge],P[ye],P[ce]);Ce.push(fe),He=He.concat(fe)}for(let N=0;N<f;N++){let Y=N/f,P=h*Math.cos(Y*Math.PI/2),ge=v*Math.sin(Y*Math.PI/2)+_;for(let K=0,ye=J.length;K<ye;K++){let ce=re(J[K],me[K],ge);ve(ce.x,ce.y,-P)}for(let K=0,ye=L.length;K<ye;K++){let ce=L[K];fe=Ce[K];for(let Le=0,Re=ce.length;Le<Re;Le++){let I=re(ce[Le],fe[Le],ge);ve(I.x,I.y,-P)}}}let Me=v+_;for(let N=0;N<Q;N++){let Y=m?re(S[N],He[N],Me):S[N];g?(E.copy(w.normals[0]).multiplyScalar(Y.x),M.copy(w.binormals[0]).multiplyScalar(Y.y),R.copy(y[0]).add(E).add(M),ve(R.x,R.y,R.z)):ve(Y.x,Y.y,0)}for(let N=1;N<=c;N++)for(let Y=0;Y<Q;Y++){let P=m?re(S[Y],He[Y],Me):S[Y];g?(E.copy(w.normals[N]).multiplyScalar(P.x),M.copy(w.binormals[N]).multiplyScalar(P.y),R.copy(y[N]).add(E).add(M),ve(R.x,R.y,R.z)):ve(P.x,P.y,p/c*N)}for(let N=f-1;N>=0;N--){let Y=N/f,P=h*Math.cos(Y*Math.PI/2),ge=v*Math.sin(Y*Math.PI/2)+_;for(let K=0,ye=J.length;K<ye;K++){let ce=re(J[K],me[K],ge);ve(ce.x,ce.y,p+P)}for(let K=0,ye=L.length;K<ye;K++){let ce=L[K];fe=Ce[K];for(let Le=0,Re=ce.length;Le<Re;Le++){let I=re(ce[Le],fe[Le],ge);g?ve(I.x,I.y+y[c-1].y,y[c-1].x+P):ve(I.x,I.y,p+P)}}}te(),ie();function te(){let N=s.length/3;if(m){let Y=0,P=Q*Y;for(let ge=0;ge<pe;ge++){let K=G[ge];z(K[2]+P,K[1]+P,K[0]+P)}Y=c+f*2,P=Q*Y;for(let ge=0;ge<pe;ge++){let K=G[ge];z(K[0]+P,K[1]+P,K[2]+P)}}else{for(let Y=0;Y<pe;Y++){let P=G[Y];z(P[2],P[1],P[0])}for(let Y=0;Y<pe;Y++){let P=G[Y];z(P[0]+Q*c,P[1]+Q*c,P[2]+Q*c)}}i.addGroup(N,s.length/3-N,0)}function ie(){let N=s.length/3,Y=0;Fe(J,Y),Y+=J.length;for(let P=0,ge=L.length;P<ge;P++){let K=L[P];Fe(K,Y),Y+=K.length}i.addGroup(N,s.length/3-N,1)}function Fe(N,Y){let P=N.length;for(;--P>=0;){let ge=P,K=P-1;K<0&&(K=N.length-1);for(let ye=0,ce=c+f*2;ye<ce;ye++){let Le=Q*ye,Re=Q*(ye+1),I=Y+ge+Le,T=Y+K+Le,X=Y+K+Re,se=Y+ge+Re;O(I,T,X,se)}}}function ve(N,Y,P){l.push(N),l.push(Y),l.push(P)}function z(N,Y,P){$(N),$(Y),$(P);let ge=s.length/3,K=x.generateTopUV(i,s,ge-3,ge-2,ge-1);ne(K[0]),ne(K[1]),ne(K[2])}function O(N,Y,P,ge){$(N),$(Y),$(ge),$(Y),$(P),$(ge);let K=s.length/3,ye=x.generateSideWallUV(i,s,K-6,K-3,K-2,K-1);ne(ye[0]),ne(ye[1]),ne(ye[3]),ne(ye[1]),ne(ye[2]),ne(ye[3])}function $(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function ne(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $g(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xa[s.type]().fromJSON(s)),new n(i,e.options)}},Zg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],u=e[s*3],c=e[s*3+1];return[new xe(r,a),new xe(o,l),new xe(u,c)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],p=e[i*3+2],m=e[s*3],h=e[s*3+1],v=e[s*3+2],_=e[r*3],f=e[r*3+1],d=e[r*3+2];return Math.abs(o-c)<Math.abs(a-u)?[new xe(a,1-l),new xe(u,1-p),new xe(m,1-v),new xe(_,1-d)]:[new xe(o,1-l),new xe(c,1-p),new xe(h,1-v),new xe(f,1-d)]}};function $g(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fr=class n extends Cl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ya=class n extends Pt{constructor(e=new An([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(r,3)),this.setAttribute("uv",new it(a,2));function u(c){let p=s.length/3,m=c.extractPoints(t),h=m.shape,v=m.holes;Ai.isClockWise(h)===!1&&(h=h.reverse());for(let f=0,d=v.length;f<d;f++){let x=v[f];Ai.isClockWise(x)===!0&&(v[f]=x.reverse())}let _=Ai.triangulateShape(h,v);for(let f=0,d=v.length;f<d;f++){let x=v[f];h=h.concat(x)}for(let f=0,d=h.length;f<d;f++){let x=h[f];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let f=0,d=_.length;f<d;f++){let x=_[f],y=x[0]+p,g=x[1]+p,w=x[2]+p;i.push(y,g,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Jg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Jg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Rn=class n extends Pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),u=0,c=[],p=new B,m=new B,h=[],v=[],_=[],f=[];for(let d=0;d<=i;d++){let x=[],y=d/i,g=0;d===0&&a===0?g=.5/t:d===i&&l===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let M=w/t;p.x=-e*Math.cos(s+M*r)*Math.sin(a+y*o),p.y=e*Math.cos(a+y*o),p.z=e*Math.sin(s+M*r)*Math.sin(a+y*o),v.push(p.x,p.y,p.z),m.copy(p).normalize(),_.push(m.x,m.y,m.z),f.push(M+g,1-y),x.push(u++)}c.push(x)}for(let d=0;d<i;d++)for(let x=0;x<t;x++){let y=c[d][x+1],g=c[d][x],w=c[d+1][x],M=c[d+1][x+1];(d!==0||a>0)&&h.push(y,g,M),(d!==i-1||l<Math.PI)&&h.push(g,w,M)}this.setIndex(h),this.setAttribute("position",new it(v,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kt=class n extends Pt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],u=[],c=new B,p=new B,m=new B;for(let h=0;h<=i;h++)for(let v=0;v<=s;v++){let _=v/s*r,f=h/i*Math.PI*2;p.x=(e+t*Math.cos(f))*Math.cos(_),p.y=(e+t*Math.cos(f))*Math.sin(_),p.z=t*Math.sin(f),o.push(p.x,p.y,p.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),m.subVectors(p,c).normalize(),l.push(m.x,m.y,m.z),u.push(v/s),u.push(h/i)}for(let h=1;h<=i;h++)for(let v=1;v<=s;v++){let _=(s+1)*h+v-1,f=(s+1)*(h-1)+v-1,d=(s+1)*(h-1)+v,x=(s+1)*h+v;a.push(_,f,x),a.push(f,d,x)}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var On=class n extends Pt{constructor(e=new Pi(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,u=new xe,c=new B,p=[],m=[],h=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(m,3)),this.setAttribute("uv",new it(h,2));function _(){for(let y=0;y<t;y++)f(y);f(r===!1?t:0),x(),d()}function f(y){c=e.getPointAt(y/t,c);let g=a.normals[y],w=a.binormals[y];for(let M=0;M<=s;M++){let E=M/s*Math.PI*2,R=Math.sin(E),b=-Math.cos(E);l.x=b*g.x+R*w.x,l.y=b*g.y+R*w.y,l.z=b*g.z+R*w.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,p.push(o.x,o.y,o.z)}}function d(){for(let y=1;y<=t;y++)for(let g=1;g<=s;g++){let w=(s+1)*(y-1)+(g-1),M=(s+1)*y+(g-1),E=(s+1)*y+g,R=(s+1)*(y-1)+g;v.push(w,M,R),v.push(M,E,R)}}function x(){for(let y=0;y<=t;y++)for(let g=0;g<=s;g++)u.x=y/t,u.y=g/s,h.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new xa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Lt=class extends Ci{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ma=class extends Ci{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Yr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Qg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Os=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ll=class extends Os{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wc:r=e,o=2*t-i;break;case Tc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wc:a=e,l=2*i-t;break;case Tc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let u=(i-t)*.5,c=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,h=this._weightNext,v=(i-t)/(s-t),_=v*v,f=_*v,d=-m*f+2*m*_-m*v,x=(1+m)*f+(-1.5-2*m)*_+(-.5+m)*v+1,y=(-1-h)*f+(1.5+h)*_+.5*v,g=h*f-h*_;for(let w=0;w!==o;++w)r[w]=d*a[c+w]+x*a[u+w]+y*a[l+w]+g*a[p+w];return r}},Dl=class extends Os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(i-t)/(s-t),p=1-c;for(let m=0;m!==o;++m)r[m]=a[u+m]*p+a[l+m]*c;return r}},Ul=class extends Os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yr(t,this.TimeBufferType),this.values=Yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yr(e.times,Array),values:Yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ll(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case al:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return al;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Qg(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(s)l=!0;else{let p=o*i,m=p-i,h=p+i;for(let v=0;v!==i;++v){let _=t[p+v];if(_!==t[m+v]||_!==t[h+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,m=a*i;for(let h=0;h!==i;++h)t[m+h]=t[p+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,u=0;u!==i;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=al;var Ki=class extends Bn{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Kr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Bn{};Nl.prototype.ValueTypeName="color";var Fl=class extends Bn{};Fl.prototype.ValueTypeName="number";var Ol=class extends Os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),u=e*o;for(let c=u+o;u!==c;u+=4)vn.slerpFlat(r,0,a,u-o,a,u,l);return r}},ba=class extends Bn{InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Bn{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Kr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Bn{};Bl.prototype.ValueTypeName="vector";var zl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return u.push(c,p),this},this.removeHandler=function(c){let p=u.indexOf(c);return p!==-1&&u.splice(p,2),this},this.getHandler=function(c){for(let p=0,m=u.length;p<m;p+=2){let h=u[p],v=u[p+1];if(h.global&&(h.lastIndex=0),h.test(c))return v}return null}}},jg=new zl,kl=class{constructor(e){this.manager=e!==void 0?e:jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ea=class extends Sa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mo=new pt,Ah=new B,Rh=new B,Hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),Mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Vl=class extends Hl{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wa=class extends Sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Vl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var sc="\\[\\]\\.:\\/",Kg=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",e_="[^"+sc.replace("\\.","")+"]",t_=/((?:WC+[\/:])*)/.source.replace("WC",rc),n_=/(WCOD+)?/.source.replace("WCOD",e_),i_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),r_=new RegExp("^"+t_+n_+i_+s_+"$"),a_=["material","materials","bones","map"],Gl=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kg,"")}static parseTrackName(e){let t=r_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);a_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Gl;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Yt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Pt,u=0;for(let c=0;c<n.length;++c){let p=n[c],m=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in p.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(p.attributes[h]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in p.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(p.morphAttributes[h])}if(e){let h;if(t)h=p.index.count;else if(p.attributes.position!==void 0)h=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,h,c),u+=h}}if(t){let c=0,p=[];for(let m=0;m<n.length;++m){let h=n[m].index;for(let v=0;v<h.count;++v)p.push(h.getX(v)+c);c+=n[m].attributes.position.count}l.setIndex(p)}for(let c in r){let p=jh(r[c]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,p)}for(let c in a){let p=a[c][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let m=0;m<p;++m){let h=[];for(let _=0;_<a[c].length;++_)h.push(a[c][_][m]);let v=jh(h);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(v)}}return l}function jh(n){let e,t,i,s=-1,r=0;for(let u=0;u<n.length;++u){let c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let a=new e(r),o=new Wt(a,t,i),l=0;for(let u=0;u<n.length;++u){let c=n[u];if(c.isInterleavedBufferAttribute){let p=l/t;for(let m=0,h=c.count;m<h;m++)for(let v=0;v<t;v++){let _=c.getComponent(m,v);o.setComponent(m+p,v,_)}}else a.set(c.array,l);l+=c.count*t}return s!==void 0&&(o.gpuType=s),o}var Mn=(n,e,t)=>new B(n,e,t),Zt=(n,e=.85)=>new Lt({color:n,roughness:e}),Ot={x:.66,y:.74,z:.64},Ia=(n,e,t=0)=>Ot.z*Math.sqrt(Math.max(0,1-(n/Ot.x)**2-(e/Ot.y)**2))+t,gt=(n,e,t=0,i=0,s=0)=>{let r=new lt(n,e);return r.position.set(t,i,s),r.castShadow=r.receiveShadow=!0,r},Cn=(n,e,t,i,s,r=1,a=1,o=1)=>{let l=gt(new Rn(n,28,20),e,t,i,s);return l.scale.set(r,a,o),l};function eu(n){n.children.filter(t=>t.isGroup).forEach(eu);let e=new Map;n.children.filter(t=>t.isMesh&&!t.material.map&&!t.material.transparent).forEach(t=>{e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(t)}),e.forEach((t,i)=>{if(t.length<2)return;let s=t.map(a=>{a.updateMatrix();let o=(a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone()).applyMatrix4(a.matrix);return Object.keys(o.attributes).forEach(l=>{l!=="position"&&l!=="normal"&&o.deleteAttribute(l)}),n.remove(a),o}),r=new lt(Yt(s),i);r.castShadow=r.receiveShadow=!0,n.add(r)})}function zn(n,e,t,i,s=.5,r=0){let a=new Jn(n.map(h=>Mn(...h))),o=34,l=12,u=[],c=[];for(let h=0;h<=o;h++){let v=h/o,_=a.getPoint(v),f=a.getTangent(v),d=Mn(_.x,0,_.z).normalize(),x=Mn().crossVectors(f,d).normalize(),y=Mn().crossVectors(x,f).normalize(),g=(tc.lerp(e,t,v)+r*Math.sin(v*Math.PI))*(v>.86?Math.sqrt(Math.max(.02,1-((v-.86)/.14)**2)):1);for(let w=0;w<l;w++){let M=w/l*Math.PI*2,E=_.clone().addScaledVector(x,Math.cos(M)*g).addScaledVector(y,Math.sin(M)*g*s);if(u.push(E.x,E.y,E.z),h<o){let R=h*l+w,b=h*l+(w+1)%l;c.push(R,b,R+l,b,b+l,R+l)}}}let p=new Pt;p.setAttribute("position",new it(u,3)),p.setIndex(c),p.computeVertexNormals();let m=gt(p,i);return i.side=Ct,m}function pr(n,e,t){let i=new Rn(1,128,96),s=i.attributes.position,r=[];for(let l=0;l<s.count;l++){let u=s.getX(l),c=s.getY(l),p=s.getZ(l),m=Math.abs(Math.atan2(u,p)),h=t(m),v=Math.max(c,h),_=c<h?.97:1+e*Math.min(1,(c-h)*9+.3),f=Math.sqrt(Math.max(0,1-v*v))/Math.max(1e-4,Math.hypot(u,p));s.setXYZ(l,u*f*_*Ot.x,v*_*Ot.y,p*f*_*Ot.z),r.push(c>=h-.16)}let a=i.index.array,o=[];for(let l=0;l<a.length;l+=3)r[a[l]]&&r[a[l+1]]&&r[a[l+2]]&&o.push(a[l],a[l+1],a[l+2]);return i.setIndex(o),i.computeVertexNormals(),n.side=Ct,gt(i,n)}function mr(n){let t=document.createElement("canvas");t.width=t.height=1024;let i=t.getContext("2d");i.translate(1024/2,1024/2),i.scale(1024/1.24,-1024/1.24),i.lineCap=i.lineJoin="round",n(i);let s=new pi(t);s.colorSpace=zt,s.anisotropy=8;let r=new Qt(1.24,1.24,48,48),a=r.attributes.position;for(let l=0;l<a.count;l++){let u=a.getX(l),c=a.getY(l),p=1-(u/Ot.x)**2-(c/Ot.y)**2;if(p>.02)a.setZ(l,Ot.z*Math.sqrt(p)+.006);else{let m=.985/Math.hypot(u/Ot.x,c/Ot.y);a.setXYZ(l,u*m,c*m,Ot.z*.17)}}r.computeVertexNormals();let o=gt(r,new Lt({map:s,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-1}));return o.castShadow=!1,o}var Di=(n,e,t,i,s,r,a=0)=>{n.fillStyle=r,n.beginPath(),n.ellipse(e,t,i,s,a,0,7),n.fill()},ks=(n,e,t,i)=>{n.strokeStyle=t,n.lineWidth=e,n.beginPath(),i(n),n.stroke()};function gr(n,e){for(let s of[-1,1]){if(e.blush){n.save(),n.translate(s*.34,-.12),n.scale(1,.7);let o=n.createRadialGradient(0,0,0,0,0,.14);o.addColorStop(0,e.blush),o.addColorStop(1,e.blush.replace(/[\d.]+\)$/,"0)")),n.fillStyle=o,n.fillRect(-.14,-.14,.28,.28),n.restore()}let r=s*.215,a=e.eyeH||.1;Di(n,r,.05,.083,a,"#fffaf2"),n.save(),n.beginPath(),n.ellipse(r,.05,.083,a,0,0,7),n.clip(),Di(n,r-s*.008,.046,.067,.082,e.iris),Di(n,r-s*.008,.02,.05,.045,e.glow),Di(n,r-s*.008,.05,.042,.053,"#1c1310"),Di(n,r+.012,.082,.021,.024,"#fff"),Di(n,r-.028,.02,.01,.011,"rgba(255,255,255,.85)"),Di(n,r,.05+a*1.02,.1,a*.36,e.lid),n.restore(),ks(n,.023,e.lash,o=>{o.moveTo(r-.085,.072),o.quadraticCurveTo(r,.05+a*1.42,r+.085,.072)}),e.lashes&&ks(n,.017,e.lash,o=>{o.moveTo(s*.294,.088),o.quadraticCurveTo(s*.32,.1,s*.335,.128)}),ks(n,e.browW,e.brow,o=>{o.moveTo(s*.115,.232),o.quadraticCurveTo(s*.22,.3+(e.browUp||0),s*.33,.222)})}let t=e.mouthW||.16,i=-.235;ks(n,.026,e.lip,s=>{s.moveTo(-t,i),s.quadraticCurveTo(0,i-.15,t,i)});for(let s of[-1,1])ks(n,.02,e.lip,r=>{r.moveTo(s*(t-.012),i+.022),r.quadraticCurveTo(s*(t+.012),i+.004,s*(t+.02),i-.02)});ks(n,.016,e.crease,s=>{s.moveTo(-.045,i-.125),s.quadraticCurveTo(0,i-.142,.045,i-.125)})}function Kh(n,e,t=1){let i=new Nt,s=new Lt({color:n,roughness:.35,transparent:t<1,opacity:t}),r=new Lt({color:16777215,transparent:!0,opacity:.1,roughness:.05});for(let o of[-1,1]){let l=Ia(.215,.05,.085),u=gt(new Kt(.168,e,12,40),s,o*.222,.045,l);u.rotation.y=o*.2,u.scale.y=.95,i.add(u);let c=new lt(new va(.165,32),r);c.position.copy(u.position),c.rotation.y=o*.2,i.add(c);let p=new Jn([Mn(o*.385,.08,l-.03),Mn(o*.6,.08,.32),Mn(o*.69,.05,-.04)]);i.add(gt(new On(p,14,e*.9,8),s))}let a=new Jn([Mn(-.065,.06,Ia(0,.05,.1)),Mn(0,.09,Ia(0,.05,.125)),Mn(.065,.06,Ia(0,.05,.1))]);return i.add(gt(new On(a,10,e,8),s)),i}var Hs={bruce:{skin:8014382,top:2441327,legs:4869975,shoes:15921128,tall:1.03,wide:1.1,sleeve:1},olivia:{skin:14262908,top:16184302,legs:11901572,shoes:15921128,tall:.96,wide:.94,sleeve:.36},caleb:{skin:15778984,top:9067060,legs:3820131,shoes:7031347,tall:1.06,wide:1.02,sleeve:.82},ashleigh:{skin:15977394,top:8135219,legs:3752013,shoes:5913132,tall:.98,wide:.94,sleeve:1}},kn=Object.keys(Hs);Hs.f1={top:14262315,legs:3095122,shoes:15921128,tall:.94,wide:.94,sleeve:1};Hs.f2={top:11614772,legs:3817287,shoes:15921128,tall:1.02,wide:1.04,sleeve:.82};Hs.f3={top:3112838,legs:3095122,shoes:7031347,tall:.96,wide:.94,sleeve:.36};Hs.f4={top:5800026,legs:5722175,shoes:15921128,tall:1.04,wide:1.02,sleeve:1};var _r=["f1","f2","f3","f4"],tu=[8014382,6175528,15778984,14262908];function oc(n,e,t){let i={...Hs[n]};i.skin===void 0&&(i.skin=e);let s=new Nt,r=new Nt,a=Zt(i.skin,.7),o=Zt(i.top,.95),l=Zt(i.legs,.95),u=Zt(i.shoes,.8);s.add(r);let c=[[0,0],[.4,.01],[.45,.1],[.44,.4],[.47,.72],[.43,.95],[.27,1.09],[.17,1.14],[0,1.15]].map(f=>new xe(f[0],f[1])),p=gt(new mi(new Ji(c).getPoints(40),40),o,0,.92,0);p.scale.set(i.wide,1,.74),r.add(p),r.add(gt(new Xt(.155,.17,.3,20),a,0,2.06,0));let m={};for(let f of[-1,1]){let d=new Nt;d.position.set(f*.2*i.wide,1,0);let x=gt(new Fn(.165,.3,6,16),l,0,-.2,0);d.add(x);let y=new Nt;y.position.y=-.42,y.add(gt(new Fn(.145,.26,6,16),l,0,-.18,0));let g=Cn(.2,u,0,-.47,.08,.82,.56,1.35);y.add(g),d.add(y),r.add(d);let w=new Nt;w.position.set(f*.47*i.wide,1.8,0);let M=gt(new Fn(.13,.26,6,16),i.sleeve>.4?o:a,0,-.17,0);w.add(M),i.sleeve<=.4&&w.add(gt(new Fn(.165,.07,6,16),o,0,-.03,0));let E=new Nt;E.position.y=-.38;let R=gt(new Fn(.112,.22,6,16),i.sleeve>.8?o:a,0,-.13,0);E.add(R),i.sleeve===.82&&(R.material=a,E.add(gt(new Xt(.135,.13,.2,18),o,0,-.03,0))),E.add(Cn(.125,i.sleeve>.8?i.sleeve===.82?a:o:a,0,0,0)),E.add(Cn(.125,a,0,-.36,0,.9,1.1,.75)),E.add(Cn(.05,a,-f*.09,-.33,.06)),w.add(E),w.rotation.z=f*.16,r.add(w),m[f]={L:d,kn:y,A:w,el:E}}let h=new Nt;h.position.y=2.75,h.scale.setScalar(.95),r.add(h);let v=Cn(1,a,0,0,0,Ot.x,Ot.y,Ot.z);h.add(v),h.add(Cn(.075,a,0,-.06,Ot.z+.035,1.05,.85,.85));for(let f of[-1,1])h.add(Cn(.13,a,f*(Ot.x-.005),-.02,-.02,.55,1,.8));let _=(f,d,x)=>gt(new On(new Jn(f.map(y=>Mn(...y))),30,d,10),x);if(n==="bruce"){let f=Zt(1511951,1),d="#19120e";h.add(mr(M=>{M.fillStyle=d,M.beginPath(),M.moveTo(-.62,.06),M.quadraticCurveTo(-.5,-.02,-.44,-.14),M.quadraticCurveTo(-.36,-.2,-.27,-.14),M.quadraticCurveTo(-.12,-.1,0,-.155),M.quadraticCurveTo(.12,-.1,.27,-.14),M.quadraticCurveTo(.36,-.2,.44,-.14),M.quadraticCurveTo(.5,-.02,.62,.06),M.lineTo(.62,-.62),M.lineTo(-.62,-.62),M.closePath(),M.fill(),Di(M,0,-.3,.2,.092,"#7a4a2e"),gr(M,{iris:"#4a2a18",glow:"#8a5230",lid:"#6b3f27",lash:"#120c09",brow:"#17100c",browW:.045,lip:"#4a211a",crease:"rgba(0,0,0,0)"})})),h.add(Cn(1,f,0,-.5,.2,.4,.3,.36));for(let M of[-1,1])h.add(Cn(1,f,M*.3,-.4,.2,.25,.26,.3));h.add(pr(f,.05,M=>M<.75?.6:M<1.35?.6-(M-.75)*.85:M<1.75?-.02:-.5));let x=new Fn(.05,.085,3,7);for(let M=0;M<210;M++){let E=1-(M+.5)/210*1.45,R=M*2.39996,b=Math.sqrt(Math.max(0,1-E*E)),S=Math.abs(Math.atan2(Math.sin(R),Math.cos(R)));if(E<(S<.8?.62:S<1.5?.26:-.42))continue;let L=Mn(Math.sin(R)*b,E,Math.cos(R)*b),W=gt(x,f,L.x*Ot.x*1.08,L.y*Ot.y*1.08,L.z*Ot.z*1.08);L.x+=Math.sin(M*7.3)*.45,L.z+=Math.cos(M*5.1)*.45,W.quaternion.setFromUnitVectors(Mn(0,1,0),L.normalize()),h.add(W)}let y=(()=>{let M=document.createElement("canvas");M.width=128,M.height=8;let E=M.getContext("2d");for(let b=0;b<16;b++)E.fillStyle=b%2?"#e9edf4":"#3b5480",E.fillRect(b*8,0,8,8);let R=new pi(M);return R.wrapS=hi,R.repeat.x=2.4,R.colorSpace=zt,new Lt({map:R,side:Ct,roughness:.9})})(),g=gt(new Xt(.27,.235,.24,32,1,!0,.42,Math.PI*2-.84),y,0,2.07,0);r.add(g);let w=gt(new Xt(.29,.255,.25,32,1,!0,.5,Math.PI*2-1),new Lt({color:i.top,side:Ct,roughness:.95}),0,2.05,-.012);r.add(w),r.add(_([[0,1.99,.235],[0,1.85,.315],[0,1.68,.345],[0,1.55,.345]],.02,Zt(1319743))),r.add(gt(new on(.055,.12,.03),Zt(10902068),0,1.76,.36)),r.add(gt(new on(.09,.035,.01),Zt(14673648),.24,1.6,.325))}if(n[0]==="f"){let f=new je(i.skin).getHSL({}).l<.22,d=Zt(t,.85),x=(y,g)=>"#"+new je(i.skin).multiplyScalar(g).getHexString();if(h.add(mr(y=>gr(y,{blush:f?"":"rgba(226,115,98,.5)",iris:"#4a2a18",glow:"#8a5230",lid:x(i.skin,.88),lash:"#17100c",lashes:n==="f1"||n==="f3",brow:"#"+d.color.clone().multiplyScalar(.8).getHexString(),browW:.036,lip:f?"#4a211a":"#a4564b",crease:"rgba(120,60,45,.35)"}))),h.add(pr(d,.09,y=>y<.7?.58:y<1.3?.58-(y-.7)*.8:y<1.7?.06:n==="f1"||n==="f3"?-.5:-.34)),n==="f1")for(let y of[-1,1])h.add(Cn(.32,d,y*.5,.62,-.18));if(n==="f3"&&(h.add(Cn(.17,d,0,.42,-.68)),h.add(zn([[0,.45,-.7],[0,.1,-.98],[0,-.4,-.95],[.04,-.8,-.78]],.16,.08,d,.8,.05))),n==="f4")for(let y=0;y<9;y++){let g=y/8-.5;h.add(zn([[g*.9,.5,.5-Math.abs(g)*.2],[g*.85,.7,.32],[g*.7,.78,0]],.09,.06,d,.6))}}if(n==="caleb"){let f=Zt(6965808,.9);h.add(mr(x=>gr(x,{blush:"rgba(235,120,105,.6)",iris:"#48708c",glow:"#86b3c9",lid:"#e2ae92",lash:"#4a3222",brow:"#76553a",browW:.034,lip:"#a4564b",crease:"rgba(150,80,60,.5)"}))),h.add(pr(f,.09,x=>x<.7?.6-x*.06:x<1.25?.56-(x-.7)*.75:x<1.7?.08:-.36));for(let x=0;x<11;x++){let y=x/10-.5,g=1-(y*1.7)**2;h.add(zn([[y*.92,.44+.1*g,.4+.1*g],[y*.9+.04,.56+.1*g,.36+.08*g],[y*.78+.1,.62+.13*g,.14],[y*.62+.1,.62+.13*g,-.14]],.07,.05,f,.55))}r.add((()=>{let x=gt(new Kt(.19,.04,12,32),Zt(8015404),0,2.02,.005);return x.rotation.x=Math.PI/2-.1,x})());let d=gt(new Kt(.43,.035,10,40),Zt(8015404),0,.97,0);d.rotation.x=Math.PI/2,d.scale.set(i.wide,.74,1),r.add(d)}if(n==="olivia"){let f=Zt(2168595,.55);h.add(mr(R=>gr(R,{blush:"rgba(222,110,90,.6)",iris:"#59351d",glow:"#a0663a",lid:"#c78d68",lash:"#1c120e",lashes:1,brow:"#2a1b14",browW:.032,lip:"#a84a45",crease:"rgba(150,80,55,.4)"}))),h.add(pr(f,.07,R=>R<.2?.7:R<1.1?.7-(R-.2)*.66:R<1.5?.1-(R-1.1)*.9:-.75));for(let R of[-1,1])for(let b=0;b<4;b++)h.add(zn([[-.1+R*.05,.765,.17-b*.1],[R*(.45+b*.02),.58,.32-b*.15],[R*.69,.1,.16-b*.15],[R*.69,-.5,.12-b*.15],[R*(.6-b*.03),-1.02,.2-b*.17],[R*(.53-b*.04),-1.32+b*.04,.24-b*.19]],.09,.1,f,.55,.035));for(let R=0;R<7;R++){let b=R/6-.5;h.add(zn([[b*.5,.6,-.42],[b*1.05,.1,-.63],[b*1.1,-.6,-.52],[b*.98,-1.3,-.42]],.13,.12,f,.5,.03))}h.add(Kh(9142408,.021,.82));let d=Zt(i.legs,.95),x=[[0,-.02],[.43,0],[.475,.1],[.465,.4],[.48,.56]].map(R=>new xe(...R)),y=gt(new mi(new Ji(x).getPoints(24),40),d,0,.92,0);y.scale.set(i.wide*1.02,1,.765),r.add(y);let g=new Xt(.39,.482,.36,30,1,!0,-.82,1.64),w=gt(g,d,0,1.64,0);d.side=Ct,w.scale.set(i.wide*1.02,1,.79),r.add(w);for(let R of[-1,1])r.add(zn([[R*.24,1.76,.3],[R*.25,1.92,.235],[R*.245,2.03,.05],[R*.22,1.9,-.22],[R*.18,1.5,-.36]],.05,.05,d,.35));let M=new Lt({color:14265157,roughness:.3,metalness:.5});r.add(_([[-.17,2.04,.08],[-.12,1.93,.235],[0,1.83,.325],[.12,1.93,.235],[.17,2.04,.08]],.011,M));let E=gt(new Xt(.045,.045,.02,20),M,0,1.79,.35);E.rotation.x=1.4,r.add(E)}if(n==="ashleigh"){let f=Zt(9069632,.65),d=Zt(12618316,.65);h.add(mr(M=>gr(M,{blush:"rgba(238,125,115,.6)",iris:"#4d7c98",glow:"#8fc0d6",lid:"#e6b59b",lash:"#4b3527",lashes:1,brow:"#8a6748",browW:.028,lip:"#b2504f",crease:"rgba(170,90,75,.4)"}))),h.add(pr(f,.06,M=>M<1.05?.76-M*.6:M<1.5?.13-(M-1.05)*.9:-.7));for(let M of[-1,1])for(let E=0;E<5;E++){let R=.2-E*.14,b=L=>Math.sin(L*2.1+E*1.7)*.06,S=[[M*.01,.765,.2-E*.1],[M*.42,.56,.36-E*.15],[M*.66,.12,R],[M*(.69+b(1)),-.38,R+.03+b(2)],[M*(.6+b(2)),-.78,R+.16-E*.04],[M*(.68+b(3)),-1.08,R+.14-E*.05],[M*(.55+b(4)),-1.4+E*.03,R+.2-E*.06]];h.add(zn(S.slice(0,5),.08,.115,f,.6,.02)),h.add(zn([S[3],S[4],S[5],S[6]].map(L=>[L[0]*1.012,L[1],L[2]+.012]),.1,.07,d,.7,.045))}for(let M=0;M<6;M++){let E=M/5-.5;h.add(zn([[E*.5,.6,-.42],[E*1.05,.1,-.63],[E*1.14,-.6,-.52]],.14,.14,f,.5)),h.add(zn([[E*1.12,-.5,-.53],[E*1.2,-.9,-.43],[E*.98,-1.38,-.47]],.14,.08,d,.6,.03))}h.add(Kh(3095100,.015));let x=new An;x.moveTo(-.15,.2),x.lineTo(.15,.2),x.lineTo(0,-.12);let y=new ya(x,1),g=gt(y,a,0,1.86,.318);g.rotation.x=-.42,r.add(g);for(let M of[-1,1])r.add(zn([[M*.2,2.05,.06],[M*.15,2,.215],[M*.07,1.86,.3],[0,1.72,.352]],.045,.03,o,.5));let w=new Lt({color:14265157,roughness:.3,metalness:.5});r.add(_([[-.15,2.04,.1],[-.08,1.95,.27],[0,1.88,.335],[.08,1.95,.27],[.15,2.04,.1]],.009,w)),r.add(gt(new on(.018,.085,.015),w,0,1.835,.362)),r.add(gt(new on(.055,.018,.015),w,0,1.848,.362)),r.add(Cn(.022,Zt(3805208),0,1.66,.365))}return eu(r),s.scale.setScalar(i.tall),s.name=n,s.pose=(f,{run:d=0,wave:x=0}={})=>{let y=f*11;r.position.y=d*Math.abs(Math.sin(y))*.13+(1-d)*Math.sin(f*2)*.012,r.rotation.x=d*.12,h.rotation.set(-d*.06,(1-d)*Math.sin(f*.8)*.06,(1-d)*Math.sin(f*1.3)*.03);for(let g of[-1,1]){let w=m[g],M=Math.sin(y)*g;w.L.rotation.x=-d*M*.95,w.kn.rotation.x=d*(Math.max(0,-Math.cos(y)*g)*1.25+.15),w.A.rotation.x=d*M*.95,w.el.rotation.x=-d*1.35-(1-d)*.15,w.A.rotation.z=g*.16,w.el.rotation.z=0,g===1&&x&&(w.A.rotation.z=tc.lerp(.16,2.1,x),w.el.rotation.z=x*(.35+Math.sin(f*9)*.3))}},s.pose(0),s}var en=n=>440*2**((n-69)/12),dn=Math.random;function nu(n,e){let t=n.createDynamicsCompressor(),i=n.createGain(),s=n.createGain(),r=n.createGain(),a=n.createDelay(.5),o=n.createGain(),l=n.createGain();t.threshold.value=-14,t.ratio.value=5,i.gain.value={stl:1.8,ysu:1.75,byo:1.5,leb:.85}[e],s.gain.value=.5,r.gain.value=.6,s.connect(i),r.connect(i),i.connect(t),t.connect(n.destination),a.delayTime.value=.17,o.gain.value=.32,l.gain.value=.2,s.connect(a),a.connect(o),o.connect(a),a.connect(l),l.connect(i);let u=n.createBuffer(1,n.sampleRate*3,n.sampleRate);{let z=u.getChannelData(0);for(let O=0;O<z.length;O++)z[O]=dn()*2-1}let c=(z,O,$,ne,N)=>{let Y=n.createGain();return Y.gain.setValueAtTime(1e-4,z),Y.gain.linearRampToValueAtTime($,z+O),Y.gain.exponentialRampToValueAtTime(1e-4,z+O+ne),Y.connect(N),Y},p=(z,O,$,ne,N,Y)=>{let P=n.createOscillator();return P.type=z,P.frequency.setValueAtTime(O,$),Y&&P.frequency.exponentialRampToValueAtTime(Y,$+ne),P.connect(N),P.start($),P.stop($+ne+.05),P},m=(z,O,$,ne)=>{let N=n.createBiquadFilter();return N.type=z,N.frequency.value=O,N.Q.value=$,N.connect(ne),N},h=(z,O,$,ne,N,Y,P=s,ge=.002)=>{let K=n.createBufferSource();K.buffer=u,K.connect(m(ne,N,Y,c(z,ge,$,O,P))),K.start(z,dn()*2),K.stop(z+ge+O+.05)},v={},_=(z,O,$,ne=.994,N=s)=>{let Y=z+"/"+ne;if(!v[Y]){let K=Math.round(n.sampleRate/en(z)),ye=Math.floor(n.sampleRate*1.3),ce=n.createBuffer(1,ye,n.sampleRate),Le=ce.getChannelData(0),Re=0;for(let I=0;I<ye;I++)I<K?(Re=Re*.5+(dn()*2-1)*.5,Le[I]=Re*1.6):Le[I]=ne*.5*(Le[I-K]+Le[Math.max(0,I-K-1)]);for(let I=0;I<800;I++)Le[ye-1-I]*=I/800;v[Y]={b:ce,r:en(z)*(K+.5)/n.sampleRate}}let P=n.createBufferSource(),ge=n.createGain();P.buffer=v[Y].b,P.playbackRate.value=v[Y].r,ge.gain.value=$,P.connect(ge),ge.connect(N),P.start(O)},f=(z,O,$)=>{let ne=en(z);p("sine",ne,O,.5,c(O,.003,$,.45,s)),p("sine",ne*3.93,O,.12,c(O,.002,$*.35,.1,s))},d=(z,O,$,ne)=>{let N=c(O,.03,ne,$,s),Y=m("lowpass",500,1,N);Y.frequency.setValueAtTime(400,O),Y.frequency.linearRampToValueAtTime(1900,O+.06),Y.frequency.linearRampToValueAtTime(800,O+$),p("sawtooth",en(z),O,$,Y),p("sawtooth",en(z)*1.005,O,$,Y)},x=(z,O,$,ne)=>{let N=n.createGain();N.gain.setValueAtTime(1e-4,O),N.gain.linearRampToValueAtTime(ne,O+.12),N.gain.setValueAtTime(ne,O+$*.7),N.gain.linearRampToValueAtTime(1e-4,O+$),N.connect(s);let Y=m("bandpass",480,2.2,N),P=m("bandpass",860,3,N);for(let ge of[.994,1,1.007])p("sawtooth",en(z)*ge,O,$,Y).connect(P)},y=(z,O,$,ne)=>{let N=c(O,.025,ne,$,s),Y=m("bandpass",1500,1.6,N),P=p("sawtooth",en(z)*.985,O,$,Y),ge=n.createOscillator(),K=n.createGain();P.frequency.linearRampToValueAtTime(en(z),O+.05),ge.frequency.value=5.2,K.gain.setValueAtTime(0,O),K.gain.linearRampToValueAtTime(en(z)*.009,O+Math.max(.12,$)),ge.connect(K),K.connect(P.frequency),ge.start(O),ge.stop(O+$+.05)},g=(z,O,$,ne)=>{p("triangle",en(z),O,$,c(O,.008,ne,$,s))},w=(z,O=.5)=>p("sine",130,z,.18,c(z,.002,O,.18,s),45),M=(z,O=.2)=>{h(z,.12,O,"highpass",1500,.7),p("triangle",190,z,.07,c(z,.001,O*.8,.07,s))},E=(z,O=.07,$=.04)=>h(z,$,O,"highpass",7e3,.7),R=(z,O,$,ne)=>{p("sine",en(z),O,$,c(O,.006,ne,$,s)),p("sine",en(z)*2,O,$*.5,c(O,.004,ne*.3,$*.5,s)),p("sine",en(z)*7,O,.09,c(O,.001,ne*.16,.08,s))},b=(z,O,$)=>{let ne=c(O,.004,$,.34,s),N=en(z);p("sine",N*1.7,O,.34,ne).frequency.exponentialRampToValueAtTime(N,O+.06),p("triangle",N*2,O,.16,c(O,.003,$*.45,.16,s)),h(O,.012,$*.3,"bandpass",900,1)},S=(z,O=.5)=>p("sine",160,z,.22,c(z,.002,O,.24,s),72),L=(z,O=.22)=>{h(z,.035,O,"bandpass",3200,1.4),p("triangle",540,z,.03,c(z,.001,O*.5,.035,s))},W=(z,O,$,ne=2.4,N=r)=>{for(let[Y,P]of[[1,1],[2,.6],[2.4,.4],[3,.3],[4.5,.16]])p("sine",en(z)*Y,O,ne/Math.sqrt(Y),c(O,.003,$*P,ne/Math.sqrt(Y),N))},G={stl:{step:60/142/3,bar:12,play(z,O,$){let ne=Math.floor(z/12)%12,N=z%12,Y=[57,63,67],P=[56,62,67],ge=[58,62,65],K=[58,64,69],ye=[54,60,65],ce=[Y,P,Y,Y,P,P,Y,ye,ge,K,Y,K][ne],Le=[[41,45,48,45],[46,50,53,47],[41,43,45,48],[41,39,45,45],[46,44,50,53],[46,50,47,47],[48,45,41,40],[38,42,45,44],[43,46,50,49],[48,46,43,40],[41,45,50,44],[43,46,48,40]][ne];N%3===0&&g(Le[N/3],O,$*2.7,.5),[0,3,5,6,9,11].includes(N)&&h(O,N%6===3?.3:.2,N%6===3?.075:.05,"highpass",7600,.9),(N===3||N===9)&&E(O,.08,.03),N===0&&w(O,.2),(N===8&&ne%2||N===11&&ne%4===3)&&M(O,.08);let Re=[[0,5],[3,8],[2,6],[5,11]][ne%4];Re.includes(N)&&ce.forEach(T=>R(T,O,N===Re[0]?.5:.22,.055));let I={0:[[0,72,2],[2,75,1],[3,77,3],[6,75,2],[8,72,4]],1:[[3,74,2],[5,72,1],[6,68,5]],2:[[2,69,1],[3,72,2],[5,74,1],[6,75,2],[8,77,4]],4:[[0,80,4],[5,77,1],[6,74,2],[8,72,3]],6:[[2,72,1],[3,69,2],[5,65,1],[6,68,1],[7,69,5]],8:[[0,74,2],[2,77,1],[3,81,2],[5,79,1],[6,77,2],[8,74,3]],9:[[0,76,2],[2,73,1],[3,70,5]],10:[[0,69,2],[2,72,1],[3,65,7]]}[ne];if(I&&Math.floor(z/144)%3<2)for(let[T,X,se]of I)T===N&&y(X,O,se*$*.92,.15)}},ysu:{step:60/122/4,bar:16,play(z,O,$){let ne=Math.floor(z/16)%8,N=z%16,Y=[[58,62,65],[58,62,65],[63,67,70],[58,62,65],[55,58,62],[60,63,67],[57,60,65],[58,62,65]][ne];N%8===0&&w(O,.6),N===6&&ne%2&&w(O,.4);let P=ne%4===3?[.2,.05,.1,.1,.2,.05,.1,.1,.2,.1,.1,.2,.2,.12,.16,.2]:[.05,0,.08,.05,.2,0,.08,.08,.05,.08,.08,0,.2,0,.1,.06];P[N]&&M(O,P[N]),N%4===0&&(g(Y[0]-24+(N%8?7:0),O,$*3,.4),E(O,.06,.12)),(N===4||N===12||N===14)&&Y.forEach(K=>d(K,O,.16,.04));let ge=[[[0,70,3],[4,74,3],[8,77,6]],[[0,77,2],[3,75,1],[4,74,3],[8,70,6]],[[0,75,3],[4,79,3],[8,82,6]],[[0,77,8]],[[0,74,3],[4,74,2],[6,72,2],[8,70,6]],[[0,72,3],[4,72,2],[6,74,2],[8,75,6]],[[0,77,3],[4,75,3],[8,72,3],[12,69,3]],[[0,70,10]]][ne];for(let[K,ye,ce]of ge)K===N&&d(ye,O,ce*$*1.05,.11)}},byo:{step:60/112/4,bar:16,play(z,O,$){let ne=Math.floor(z/16)%8,N=z%16,Y=O+(N%2?$*.14:0),P=ne>3,[ge,K]=[[45,[60,64,67,71]],[41,[60,64,65,69]],[38,[60,65,69,76]],[40,[59,62,67,71]]][ne%4];N%4===0&&w(Y,.3),h(Y,.04,[.05,.03,.1,.04][N%4],"highpass",6200,.8),(N===4||N===12)&&h(Y,.09,.1,"bandpass",1900,.9),(N===7||N===10||N===15&&ne%2)&&L(Y,.09);let ye=(ne%2?{0:0,3:0,6:7,8:12,10:7,11:0,13:3,14:0}:{3:0,6:0,7:12,10:0,11:7,14:0})[N];ye!==void 0&&b(ge+ye,Y,N%4===3?.42:.34),(N===0||N===6||N===11&&P)&&K.forEach((Le,Re)=>R(Le,Y+Re*.012,N?.5:1.3,.06));let ce=[[[2,76],[5,79],[8,76],[11,74]],[[2,72],[5,76],[9,74]],[[2,77],[5,76],[8,72],[11,69]],[[2,71],[6,74],[10,71]]][ne%4];for(let[Le,Re]of ce)Le===N&&f(Re,Y,P?.1:.13);P&&N===0&&[K[0]-12,K[1]-12,K[2]-12].forEach(Le=>x(Le,Y,$*10,.09))}},leb:{step:60/106/4,bar:16,play(z,O,$){let ne=Math.floor(z/16)%8,N=z%16;({0:S,2:L,6:L,8:S,12:L}[N]||(()=>{}))(O),N%2&&dn()<.55&&L(O,.06),N%4===2&&E(O,.06,.07),N===14&&ne%2&&(L(O,.16),L(O+$,.12)),N%8===0&&_(ne===3||ne===6?43:38,O,.5,.996);let Y=[[[0,62],[2,63],[4,66],[6,67],[8,69,1],[12,67],[14,66]],[[0,67],[2,66],[4,63],[6,66],[8,62,1]],[[0,69],[2,70],[4,69],[6,67],[8,66,1],[12,67],[14,69]],[[0,70],[2,69],[4,67],[6,70],[8,67,1]],[[0,74,1],[4,72],[6,70],[8,69,1],[12,70],[14,72]],[[0,74],[2,72],[4,70],[6,72],[8,69,1]],[[0,70],[2,69],[4,67],[6,66],[8,67,1],[12,66],[14,63]],[[0,66],[2,63],[4,66],[6,63],[8,62,1]]][ne];for(let[P,ge,K]of Y)if(P===N&&(_(ge,O,.5,.993),K))for(let ye=1;ye<6;ye++)_(ge,O+ye*$*.5,.2,.99)}}},J=(z,O,$=.05)=>{for(let ne=0;ne<3+dn()*3;ne++)p("sine",O*(1+dn()*.2),z+ne*.11,.07,c(z+ne*.11,.01,$,.06,r),O*1.35)},re=(z,O,$,ne=.12)=>$.forEach(([N,Y,P])=>p("sine",O*P,z+N,Y,c(z+N,.05,ne,Y,r),O*P*.94)),Q=(z,O,$,ne)=>{let N=m("lowpass",1300,.7,c(z,.06,ne,$,r));O.forEach(Y=>p("sawtooth",en(Y),z,$,N))},pe=z=>{for(let O=0;O<4;O++){let $=z+O*.3,ne=m("bandpass",1700,2,c($,.03,.17,.22,r));p("sawtooth",1350-O*60,$,.24,ne,820)}},j=z=>{for(let O=0;O<14;O++)h(z+O*.24,.13,.13+.06*(O%4===0),"bandpass",520,.8,r,.02)},me=(z,O,$,ne,N=0,Y=0)=>{let P=n.createBufferSource(),ge=n.createGain();if(P.buffer=u,P.loop=!0,ge.gain.value=ne,P.connect(m(z,O,$,ge)),ge.connect(r),P.start(),Ce.push(P),N){let K=n.createOscillator(),ye=n.createGain();K.frequency.value=N,ye.gain.value=Y,K.connect(ye),ye.connect(ge.gain),K.start(),Ce.push(K)}},Ce=[],fe={stl:{bed(){me("lowpass",230,.5,.3,.07,.1),me("bandpass",650,.6,.03,.19,.02)},calls:[[5,9,z=>re(z,330,[[0,.25,1],[.3,.5,1.12],[.9,.3,.96]])],[9,14,z=>Q(z,[57,61],.28,.07)],[15,24,z=>Q(z,[51,54,58,63],2,.09)],[7,12,z=>J(z,2900,.03)]]},ysu:{bed(){me("highpass",2600,.5,.03,.13,.022),me("lowpass",260,.5,.14,.05,.05)},calls:[[4,8,z=>J(z,3200)],[12,18,z=>[68,64,66,59].forEach((O,$)=>W(O,z+$*.62,.1))],[11,17,z=>{for(let O of[0,.3])p("square",2350,z+O,.16,m("bandpass",2350,6,c(z+O,.01,.1,.17,r)))}]]},byo:{bed(){me("bandpass",5200,7,.05,8,.035),me("lowpass",260,.5,.14,.06,.05)},calls:[[4,7,z=>re(z,520,[[0,.16,1],[.26,.36,1.2],[.72,.22,.95],[1.3,.16,1],[1.56,.36,1.2],[2.02,.22,.95]],.1)],[7,12,z=>{Q(z,[69,73],.13,.1),Q(z+.22,[69,73],.2,.1)}],[14,22,z=>{Q(z,[62,66,69],1.1,.08),j(z+1.2)}],[6,10,z=>J(z,2300,.045)]]},leb:{bed(){me("lowpass",620,.4,.26,.13,.2),me("highpass",3e3,.4,.03,.11,.025)},calls:[[4,8,pe],[9,14,z=>{Q(z,[65,69],.1,.08),Q(z+.16,[65,69],.1,.08)}],[15,22,z=>{for(let O=0;O<4;O++)W(O%2?62:67,z+O*.85,.12)}],[20,30,z=>Q(z,[38,45],2.2,.13)]]}},He=G[e],Me=fe[e],te=0,ie=n.currentTime+.08,Fe=!1,ve=Me.calls.map((z,O)=>n.currentTime+1.2+O*2.6+dn()*2);return Me.bed(),{pump(z=.3){if(Fe)return;let O=n.currentTime;for(ie<O&&(ie=O+.03);ie<O+z;)He.play(te++,ie,He.step),ie+=He.step;Me.calls.forEach(($,ne)=>{ve[ne]<O+z&&($[2](Math.max(O,ve[ne])),ve[ne]=Math.max(O,ve[ne])+$[0]+dn()*($[1]-$[0]))})},level(z,O){let $=n.currentTime;s.gain.setTargetAtTime(z,$,.25),r.gain.setTargetAtTime(O,$,.25)},step(z){h(n.currentTime,.045,z?.05:.09,"lowpass",480,.8,i)},land(){p("sine",110,n.currentTime,.1,c(n.currentTime,.002,.22,.1,i),55)},crash(){let z=n.currentTime;h(z,.3,.32,"bandpass",900,.6,i),p("sine",120,z,.25,c(z,.002,.4,.25,i),45)},sip(){let z=n.currentTime;h(z,.05,.3,"highpass",2500,.7,i),h(z+.06,.55,.1,"highpass",5200,.7,i,.02)},cheer(z){let O=n.currentTime+.02,$=z?2.8:.7;for(let ne=0;ne<(z?90:16);ne++)h(O+dn()*$,.02,.05+dn()*.09,"bandpass",1100+dn()*1500,1.2,i);for(let ne=0;ne<(z?7:2);ne++){let N=260+dn()*330,Y=O+dn()*.3,P=$*(.5+dn()*.4),ge=m("bandpass",1e3,1.1,c(Y,.15,.05,P,i));p("sawtooth",N,Y,P,ge,N*1.4)}},bells(){let z=n.currentTime+.3;e!=="stl"&&[0,1,2].forEach(O=>W([67,62,64][O],z+O*.6,.13,2,i))},stop(){if(Fe)return;Fe=!0;let z=n.currentTime;i.gain.setTargetAtTime(0,z,.08),Ce.forEach(O=>{try{O.stop(z+.5)}catch{}}),setTimeout(()=>{try{t.disconnect()}catch{}},700)}}}var qt=2.35,Ee=960,Qn=B,Ye=Math.PI;function mc(n,e,t){let i=new je(e),s=t&&new je(t);n=n.index?n.toNonIndexed():n;let r=n.attributes.position,a=r.count,o=new Float32Array(a*3);n.computeBoundingBox();let l=n.boundingBox.min.y,u=n.boundingBox.max.y-l||1,c=new je;for(let p=0;p<a;p++)c.copy(i),s&&c.lerp(s,(r.getY(p)-l)/u),o.set([c.r,c.g,c.b],p*3);return n.setAttribute("color",new Wt(o,3)),n.deleteAttribute("uv"),n}var et=(n,e,t,i,s,r,a)=>(r&&r(n),n=mc(n,s,a),n.translate(e,t,i),n),H=(n,e,t,i,s,r,a,o,l)=>et(new on(n,e,t),i,s,r,a,o,l),le=(n,e,t,i,s,r,a,o,l=18)=>et(new Xt(n,e,t,l),i,s,r,a,o),rt=(n,e,t,i,s,r)=>et(new Rn(n,14,10),e,t,i,s,r),jn=new Lt({vertexColors:!0,roughness:.85}),is=(n,e,t,i)=>{let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new pi(s);return r.colorSpace=zt,r.anisotropy=4,i&&(r.wrapS=r.wrapT=hi),r},pc=5,ot=()=>(pc=pc*16807%2147483647)/2147483647,gi=n=>n[Math.floor(ot()*n.length)],lc="Montserrat, sans-serif",Dt=(n,e,t,i,s,r,a=1)=>{let o=new fr(n,2),l=o.attributes.position;for(let u=0;u<l.count;u++){let c=1+.12*Math.sin(l.getX(u)*9/n+e)*Math.cos(l.getY(u)*8/n+i)*Math.sin(l.getZ(u)*7/n);l.setXYZ(u,l.getX(u)*c,l.getY(u)*c*a,l.getZ(u)*c)}return o.computeVertexNormals(),et(o,e,t,i,s,null,r)},Ba=["#c8553d","#3d6fa3","#e0a83a","#58805a","#7d5a8c","#d9d3c7","#2f3b4c"],o_=["#f0c4a8","#d9a27c","#8a5a3c","#5e3b28"],l_=["#2a1c14","#6a4a30","#c08a4c","#17120f"],pn=(n,e,t,i)=>{let s=Ba[t%7],r=i?i[t%i.length]:o_[t*3%4],a=i?"#17120f":l_[t*5%4],o=l=>[rt(.055,n+l*.1,1.8,e+.25,"#fffaf2"),rt(.035,n+l*.1,1.8,e+.285,"#2a1a12")];return[le(.1,.1,.75,n-.13,.38,e,"#39404d"),le(.1,.1,.75,n+.13,.38,e,"#39404d"),rt(.13,n-.13,.07,e+.06,"#efe9dc",l=>l.scale(.9,.6,1.4)),rt(.13,n+.13,.07,e+.06,"#efe9dc",l=>l.scale(.9,.6,1.4)),et(new Fn(.27,.5,4,14),n,1.05,e,s),le(.08,.075,.56,n-.34,1.08,e,s,l=>l.rotateZ(-.14)),le(.08,.075,.56,n+.34,1.08,e,s,l=>l.rotateZ(.14)),rt(.085,n-.385,.78,e,r),rt(.085,n+.385,.78,e,r),rt(.31,n,1.78,e,r),rt(.33,n,1.86,e-.08,a),...t%2?[rt(.2,n,1.6,e-.22,a,l=>l.scale(1.3,1.7,.7))]:[],...o(-1),...o(1),et(new Kt(.07,.014,6,12,Ye),n,1.7,e+.285,"#8a3f36",l=>l.rotateZ(Ye)),rt(.035,n,1.74,e+.31,r)]},Pa=n=>[0,5,11].map(e=>()=>[...pn(-.55,0,e,n),...pn(.1,.35,e+1,n),...pn(.68,-.1,e+2,n),...pn(.1,-.55,e+4,n)]),La=(n,e,t,i=.85)=>[H(.62,i,.34,n,i/2+.06,e,t),H(.64,.05,.36,n,i*.35,e,"#2b2b30"),H(.64,.05,.36,n,i*.75,e,"#2b2b30"),le(.02,.02,.3,n-.14,i+.2,e,"#8b8f96"),le(.02,.02,.3,n+.14,i+.2,e,"#8b8f96"),H(.34,.05,.05,n,i+.35,e,"#2b2b30")],cc=(n,e)=>[H(.5,.06,.5,n,.03,e,"#d9541e"),le(.05,.2,.8,n,.45,e,"#ee6a28"),le(.1,.14,.16,n,.5,e,"#fff7ea")],iu=(n,e,t=.28)=>[le(t,t,.16,n,t,e,"#26282c",i=>i.rotateX(Ye/2)),le(t*.45,t*.45,.18,n,t,e,"#c9c4b8",i=>i.rotateX(Ye/2))],lu=(n,e,t,i=1.15)=>Array.from({length:8},(s,r)=>et(new jt(i,.5,3,1,!0,r*Ye/4,Ye/4),0,n,0,r%2?e:t)),Da=(n,e,t,i)=>()=>[H(1.7,.85,1.1,0,.82,0,n),H(1.76,.1,1.16,0,1.28,0,"#e9e3d6"),...iu(-.5,.55),...iu(.5,.55),le(.04,.04,1.4,0,1.95,0,"#8b8f96"),...lu(2.7,e,t),...i||[]],Ua=(n,e,t=1,i="#b5633a")=>[et(new mi([[0,0],[.2,0],[.34,.25],[.3,.5],[.16,.62],[.22,.7]].map(s=>new xe(s[0]*t,s[1]*t)),18),n,0,e,i),et(new Kt(.33*t,.02,6,20),n,.28*t,e,"#f0e2c4",s=>s.rotateX(Ye/2))],Na=(n,e,t,i)=>{let s=[H(.8,.42,.6,n,.24,e,t),H(.84,.06,.64,n,.16,e,"#8a5f38"),H(.84,.06,.64,n,.38,e,"#8a5f38")];for(let r=0;r<12;r++)s.push(rt(.13,n-.27+r%4*.18,.5+(r%3?0:.06),e-.18+Math.floor(r/4)*.18,i));return s},hc=()=>{let n=[H(1.95,1.25,3.7,0,1,0,"#f7f4ec"),H(1.8,.75,3,0,1.95,-.15,"#2f4250"),H(1.88,.16,3.2,0,2.38,-.15,"#f7f4ec"),H(1.99,.2,3.74,0,.95,0,"#2c7a4b"),H(1.4,.32,.06,0,.62,1.86,"#2b2b30")];for(let e of[-1,1]){n.push(rt(.16,e*.68,1.12,1.84,"#ffeeb0"));for(let t of[-1.15,1.2])n.push(le(.36,.36,.28,e*.85,.36,t,"#1f2124",i=>i.rotateZ(Ye/2)));for(let t of[-1.1,-.1,.9])n.push(H(.06,.75,.1,e*.9,1.95,t,"#f7f4ec"))}return n},su=(n=1,e=1)=>{let t=[];e&&t.push(le(.75,.85,.5,0,.25,0,"#cfc7b8"),le(.7,.7,.06,0,.53,0,"#e7e0d1"));let i=e?.55:0,s=(r,a,o,l,u,c)=>rt(r*n,a*n,i+o*n,l*n,u,c);return t.concat([s(.5,0,.68,0,"#20262e",r=>r.scale(1,1.3,.92)),s(.42,0,.62,.13,"#fbf8f0",r=>r.scale(.95,1.25,.85)),s(.36,0,1.5,0,"#20262e"),s(.2,-.12,1.5,.2,"#fbf8f0"),s(.2,.12,1.5,.2,"#fbf8f0"),s(.055,-.12,1.55,.38,"#17110e"),s(.055,.12,1.55,.38,"#17110e"),s(.1,0,1.43,.42,"#f0a52e",r=>r.scale(1,.6,1.6)),s(.17,-.2,.06,.2,"#f0a52e",r=>r.scale(1,.45,1.5)),s(.17,.2,.06,.2,"#f0a52e",r=>r.scale(1,.45,1.5)),s(.32,-.52,.78,0,"#20262e",r=>{r.scale(.35,1.2,.7),r.rotateZ(-.3)}),s(.32,.52,.78,0,"#20262e",r=>{r.scale(.35,1.2,.7),r.rotateZ(.3)}),et(new Kt(.33*n,.085*n,8,20),0,i+1.22*n,0,"#c8202f",r=>r.rotateX(Ye/2)),H(.16*n,.45*n,.08*n,.2*n,i+.98*n,.42*n,"#c8202f")])},St=(n,e)=>({low:n,m:[].concat(e)}),uc=()=>[H(1.8,.1,.55,0,.55,0,"#a8703f"),H(.12,.55,.5,-.7,.27,0,"#2f3338"),H(.12,.55,.5,.7,.27,0,"#2f3338")],ru=()=>[...cc(-.65,0),...cc(0,.15),...cc(.65,0)],c_=[()=>[...La(-.5,0,"#c0392b"),...La(.35,.1,"#2f7f86",.7)],()=>[...La(-.4,.1,"#e0a83a",.7),...La(.42,0,"#3d5a8a")]],h_=()=>[H(.9,.26,.6,-.3,.13,0,"#8a3a2f"),H(.8,.2,.55,-.28,.36,.02,"#2f5f7f"),H(.85,.22,.6,.4,.11,.05,"#58805a"),H(.7,.2,.5,.42,.32,.03,"#e0a83a"),H(.6,.18,.5,0,.55,0,"#c8202f")],u_=()=>[le(.5,.5,.06,0,.74,0,"#f7f4ec"),le(.05,.05,.7,0,.37,0,"#3a4a52"),le(.3,.32,.05,0,.03,0,"#3a4a52"),le(.09,.07,.12,.15,.83,0,"#c0392b"),...[-1,1].flatMap(n=>[H(.4,.06,.4,n*.78,.45,0,"#2f7f9a"),H(.05,.5,.4,n*.97,.68,0,"#2f7f9a"),le(.025,.025,.45,n*.65,.22,.15,"#3a4a52"),le(.025,.025,.45,n*.92,.22,-.15,"#3a4a52")])],au=(n,e)=>()=>[le(.06,.08,2.5,-1.08,1.25,0,"#f5f2ea",null,8),le(.06,.08,2.5,1.08,1.25,0,"#f5f2ea",null,8),H(2.2,.5,.12,0,2.05,0,n),...[-.8,-.27,.27,.8].map(t=>H(.24,.5,.14,t,2.05,0,e)),...[-.9,-.54,-.18,.18,.54,.9].map((t,i)=>et(new jt(.17,.42,3),t,1.6,0,i%2?e:n,s=>{s.rotateX(Ye),s.scale(1,1,.3)}))],ou=n=>()=>[le(.06,.08,2.6,-1.08,1.3,0,"#7a5a3c",null,8),le(.06,.08,2.6,1.08,1.3,0,"#7a5a3c",null,8),H(2.2,.035,.035,0,2.5,0,"#f5f2ea"),...[-.68,0,.68].flatMap((e,t)=>[H(.44,.72,.1,e,2.08,0,n[t]),H(.72,.24,.1,e,2.32,0,n[t])])];function f_(n,e){let t={root:n},i=_=>(n.add(_),_);t.add=i,t.V=Qn;let s=(_,f)=>{let d={};return _.forEach(x=>{let[y,g]=f(x),w=g-y>150?"all":Math.floor((y+g)/2/120);(d[w]=d[w]||{l:[],a:1e9,b:-1e9}).l.push(x),d[w].a=Math.min(d[w].a,y),d[w].b=Math.max(d[w].b,g)}),Object.values(d)},r=_=>(_.computeBoundingBox(),[_.boundingBox.min.z,_.boundingBox.max.z]),a=(_,f)=>(_.userData.z=[f.a,f.b],_);t.solid=_=>s(_,r).forEach(f=>{a(i(new lt(Yt(f.l),jn)),f).receiveShadow=!0}),t.plane=(_,f,d,x,y,g,w={})=>{let M=i(new lt(new Qt(_,f),new Lt({roughness:1,...typeof g=="object"?{map:g}:{color:g},...w})));return M.rotation.x=-Ye/2,M.position.set(d,y,x),M.receiveShadow=!0,M},t.sign=(_,f,d,x,y,g,w,M={})=>{let E=M.h||160,R=i(new lt(new Qt(f,f*E/1024),new yn({map:is(1024,E,b=>{b.fillStyle=g,b.fillRect(0,0,1024,E),b.fillStyle=w,b.textAlign="center",b.textBaseline="middle",[].concat(_).forEach((S,L,W)=>{let G=E/W.length*.66;do b.font=`800 ${G}px ${lc}`,G-=2;while(b.measureText(S).width>960);b.fillText(S,512,E/W.length*(L+.53))})}),fog:M.fog!==!1,side:M.two?Ct:Zn})));return R.position.set(d,x,y),R},t.face=_=>new Lt({roughness:.95,map:is(512,512,f=>{if(f.fillStyle=_.wall,f.fillRect(0,0,512,512),_.brick)for(let x=0;x<64;x++)for(let y=0;y<17;y++){let g=(y*7+x*13)%5;f.fillStyle=g<2?"rgba(255,235,210,.09)":g<3?"rgba(40,10,0,.12)":"rgba(0,0,0,0)",f.fillRect(y*32-x%2*16+1,x*8+1,30,6)}if(_.stone)for(let x=0;x<16;x++)for(let y=0;y<9;y++)f.fillStyle=["rgba(255,250,235,.22)","rgba(120,90,50,.10)","rgba(120,90,50,.04)"][(y*5+x*3)%3],f.fillRect(y*64-x%2*32+1,x*32+1,62,30);let d=512/_.n;for(let x=0;x<4;x++){_.band&&(f.fillStyle=_.trim,f.fillRect(0,x*128+118,512,7));for(let y=0;y<_.n;y++){let g=y*d+d*.2,w=d*.6,M=x*128+22,E=84,R=(b,S)=>{f.fillStyle=S,f.beginPath(),_.arch?(f.moveTo(g-b,M+E+b),f.lineTo(g-b,M+w/2),f.arc(g+w/2,M+w/2,w/2+b,Ye,0),f.lineTo(g+w+b,M+E+b)):f.rect(g-b,M-b,w+b*2,E+b*2),f.fill()};R(8,_.trim),R(0,(y*5+x*3)%5?_.glass:"#ffe2a0"),f.save(),f.clip(),f.fillStyle="rgba(255,255,255,.2)",f.beginPath(),f.moveTo(g,M+E),f.lineTo(g+w*.6,M),f.lineTo(g+w,M),f.lineTo(g+w*.3,M+E),f.fill(),f.restore(),f.fillStyle=_.trim,f.fillRect(g+w/2-2,M,4,E),f.fillRect(g,M+E*.45,w,4),_.shut&&(f.fillStyle=_.shut,f.fillRect(g-w*.34,M+8,w*.28,E-4),f.fillRect(g+w*1.06,M+8,w*.28,E-4)),f.fillStyle="rgba(0,0,0,.18)",f.fillRect(g-8,M+E+8,w+16,4)}}},!0)}),t.block=(_,f,d,x,y,g,w=11)=>{let M=new on(x,d,f),E=M.attributes.uv,R=M.attributes.normal;for(let b=0;b<E.count;b++)E.setXY(b,E.getX(b)*Math.max(1,Math.round((Math.abs(R.getX(b))>.5?f:x)/w*4)/4),Math.abs(R.getY(b))>.5?.004:E.getY(b)*d/w);M.translate(y,d/2,g),(_.list=_.list||[]).push(M)},t.flush=_=>_.forEach(f=>{f.list&&(s(f.list,r).forEach(d=>{a(i(new lt(Yt(d.l),f)),d).receiveShadow=!0}),f.list=null)}),t.trees=(_,f)=>_.forEach((d,x)=>{let y=Yt(d);s(f.filter((g,w)=>w%_.length===x),g=>[g[1]-3,g[1]+3]).forEach(g=>{let w=g.l,M=a(i(new Ii(y,jn,w.length)),g),E=new vn,R=new pt;w.forEach((b,S)=>{E.setFromAxisAngle(new Qn(0,1,0),ot()*6.3);let L=(b[2]||1)*(.88+ot()*.28);M.setMatrixAt(S,R.compose(new Qn(b[0],b[3]||0,b[1]),E,new Qn(L,L,L)))}),M.frustumCulled=!1})}),t.pave=(_,f,d={})=>{let x=is(384,256,y=>{y.fillStyle=_[0],y.fillRect(0,0,384,256);let g=d.bw||32,w=d.bh||32;for(let M=0;M<256/w;M++)for(let E=-1;E<384/g;E++)y.fillStyle=_[(E*7+M*3+70)%_.length],y.fillRect(E*g+M%2*g/2+1,M*w+1,g-2,w-2);if(d.dots)for(let M=0;M<160;M++)y.fillStyle=d.dots[M%d.dots.length],y.beginPath(),y.ellipse(M*97%384,M*61%256,3.4,2.1,M,0,7),y.fill();y.fillStyle=f;for(let M of[128,256])for(let E=0;E<256;E+=128)y.fillRect(M-3,E,6,70)},!0);x.repeat.set(1,(Ee+200)/7),t.plane(qt*3+.3,Ee+200,0,-Ee/2+60,.01,x)},t.curb=_=>t.solid([-1,1].map(f=>H(.3,.16,Ee+200,f*(qt*1.5+.3),.04,-Ee/2+60,_))),t.lamps=(_,f,d,x,y=5.7)=>{let g=[],w=[],M=is(128,256,E=>{E.fillStyle=f,E.fillRect(0,0,128,256),E.fillStyle=d,E.translate(64,128),E.rotate(-Ye/2),E.textAlign="center",E.font=`800 ${x.length<6?74:38}px ${lc}`,E.fillText(x,0,x.length<6?26:14,236)});for(let E=6;E>-Ee+14;E-=_)for(let R of t.right===0?[-1]:[-1,1]){let b=R*y;g.push(le(.07,.11,5.4,b,2.7,E,"#2f3b3a",null,8),rt(.26,b,5.55,E,"#fff4cf"),H(.9,.05,.05,b+R*.45,4.9,E,"#2f3b3a"));let S=new Qt(.8,1.6);S.translate(b+R*.5,4.05,E),w.push(S)}t.solid(g),i(new lt(Yt(w),new Lt({map:M,side:Ct,roughness:.9})))},t.anim=[],t.marks=[],t.place=(_,f,d,x,y=0)=>{_.forEach(g=>{g.rotateY(f*(y-Ye/2)),g.translate(f*d,0,x)}),t.solid(_)},t.guide=(_,f,d)=>{let x=t.o.gap,y=6-x*Math.round((6-d)/x)+x/2,g=t.sign(_,3.1,f*5.45,3.5,y+.06,t.o.a,t.o.b,{h:330});g.userData.z=[y,y],t.solid([H(3.3,1.2,.08,f*5.45,3.5,y,"#f5f2ea"),le(.06,.06,3,f*5.45-1.2,1.5,y,"#8b8f96",null,6),le(.06,.06,3,f*5.45+1.2,1.5,y,"#8b8f96",null,6)])},t.mark=(_,f,d,x,y,g,w=.62)=>{let M=t.o.names[t.marks.length],E=x-t.o.near;t.marks.push({s:_,z:-Ee*f,w:d+5,go(R){if(t.at=R,t.place(y(R),_,E,R,w),M&&t.guide(M,_,R+d/2+16),g){let[b,S,L,W,G,J,re]=g,Q=_*(w-Ye/2),pe=t.sign(b,S,_*E+Math.sin(Q)*W,L,R+Math.cos(Q)*W,G,J,re?{h:re}:{});pe.rotation.y=Q,pe.userData.z=[R-10,R+10]}}})},t.land=(_,f)=>{let d=t.marks.find(x=>!x.done&&x.s===_&&f<=x.z);return d?(d.done=1,d.go(f-d.w/2),d.w+1):0};let o=new pt,l=new vn,u=new rn,c=new Qn,p=new Qn,m=236,h=(_,f)=>{let d=f+14;return d-((d-_)%m+m)%m},v=(_,f,d=jn)=>{let x=i(new Ii(_,d,f));return x.frustumCulled=!1,x};return t.movers=(_,f)=>_.forEach((d,x)=>{let y=v(Yt(d),f.n),g=Array.from({length:f.n},(w,M)=>({x:f.x[(M+x)%f.x.length]+(ot()-.5)*(f.wide||0),z:-(M+x/_.length)*m/f.n+ot()*6,v:f.v*(.85+ot()*.3)*(f.both&&(M+x)%2?-1:1)}));f.both||g.forEach(w=>{w.v=f.v*(w.x>0?-1:1)*(f.flip||1)}),t.anim.push((w,M)=>{g.forEach((E,R)=>{u.set(0,E.v>0?0:Ye,f.bob?Math.sin(w*7+R)*.05:0),y.setMatrixAt(R,o.compose(c.set(E.x,f.bob?Math.abs(Math.sin(w*7+R))*.07:0,h(E.z+E.v*w,M)),l.setFromEuler(u),p.setScalar(1)))}),y.instanceMatrix.needsUpdate=!0})}),t.birds=(_,f,d={})=>{let x=new Pt;x.setAttribute("position",new it([0,0,.3,-1,.5,-.1,0,0,-.25,0,0,.3,0,0,-.25,1,.5,-.1],3));let y=v(x,_,new yn({color:f,side:Ct})),g=d.y||13,w=d.r||15;t.anim.push((M,E)=>{for(let R=0;R<_;R++){let b=M*.32+R*.5+R%3*1.9;o.compose(c.set((d.x||0)+Math.cos(b)*(w+R%4*2),g+R%5*1.1+Math.sin(M+R),E-52+Math.sin(b)*w),l.setFromEuler(u.set(0,-b,0)),p.set(.62,Math.sin(M*9+R*1.7)*.62,.62)),y.setMatrixAt(R,o)}y.instanceMatrix.needsUpdate=!0})},t.smoke=(_,f,d=1,x=16)=>{let g=v(new fr(1,1),_.length*9,new Ma({color:f,transparent:!0,opacity:.55,depthWrite:!1}));t.anim.push((w,M)=>{_.forEach((E,R)=>{for(let b=0;b<9;b++){let S=(w*.11+b/9+R*.37)%1,L=E[2]<M-280||E[2]>M+20?0:d*(.5+S*1.9)*Math.min(1,(1-S)*3);g.setMatrixAt(R*9+b,o.compose(c.set(E[0]+S*S*x*.5,E[1]+S*x,E[2]+Math.sin(b*2+S*3)*d*.5),l.identity(),p.setScalar(L)))}}),g.instanceMatrix.needsUpdate=!0})},t.spin=(_,f,d,x,y,g="z",w=0)=>{let M=new Nt,E=new lt(Yt(_),jn);M.position.set(f,d,x),M.rotation.y=w,M.add(E),i(M),M.userData.z=[x-14,x+14],t.anim.push(R=>{E.rotation[g]=R*y})},t.shops=(_,f)=>{let d=_.length,x=72,y=is(512,x*d,M=>_.forEach(([E,R,b],S)=>{M.fillStyle=R,M.fillRect(0,S*x,512,x),M.strokeStyle=b,M.lineWidth=5,M.strokeRect(6,S*x+6,500,x-12),M.fillStyle=b,M.textAlign="center",M.textBaseline="middle";let L=46;do M.font=`800 ${L}px ${lc}`,L-=2;while(M.measureText(E).width>460);M.fillText(E,256,S*x+x/2+2)})),g=f.map(([M,E,R],b)=>{let S=new Qt(3.7,.62),L=S.attributes.uv,W=b%d;for(let G=0;G<4;G++)L.setY(G,1-(W+1-L.getY(G))/d);return S.translate(M,E,R),S}),w=new yn({map:y,side:Ct});s(g,r).forEach(M=>a(i(new lt(Yt(M.l),w)),M))},t.car=(_,f,d)=>{let x=[H(1.9,.6,4.2,_,.62,f,d),H(1.6,.58,2.2,_,1.2,f+.1,"#2f4250"),H(1.55,.1,2,_,1.52,f+.1,d)];for(let y of[-1,1])for(let g of[-1.3,1.3])x.push(le(.34,.34,.25,_+y*.85,.34,f+g,"#1f2124",w=>w.rotateZ(Ye/2),12));return x},t}var za=(n,e,t)=>le(e*.6,e,n,0,n/2,0,t,null,9),vr=(n,e,t,i)=>le(.05,.12,t,Math.cos(n)*t*.32,e,Math.sin(n)*t*.32,i,s=>{s.rotateZ(-.75),s.rotateY(-n)},6),fc=(n,e)=>[le(.2,.26,1.5,n,.75,e,"#7a6248",null,8),...Array.from({length:11},(t,i)=>et(new jt(.16,1.5,5),n,1.5,e,"#6f9478",s=>{s.translate(0,.75,0),s.rotateX(1.15),s.rotateY(i*.571)})),...[-.22,0,.22].map(t=>et(new jt(.14,1.1,6),n+t,2.6+(t?0:.25),e,"#d8512a"))],d_=n=>n.flatMap(([e,t])=>[le(.2,.28,2.4,e,1.2,t,"#5d4433",null,8),Dt(1.9,e,3.6,t,"#4f8a4c","#86b867")]),p_=n=>[H(2.3,2.3,8.4,0,1.6,0,n),H(2.34,.8,7.6,0,2.1,0,"#26333d"),H(2.34,.18,8.42,0,1.2,0,"#fff4e0"),H(2,.9,.1,0,2.1,4.2,"#26333d"),...[-.85,.85].map(e=>rt(.15,e,.9,4.2,"#fff1b8")),...[-1,1].flatMap(e=>[-2.8,2.8].map(t=>le(.45,.45,.3,e,.45,t,"#1f2124",i=>i.rotateZ(Ye/2),14)))],Fa=(n,e,t,i=3.6,s=1.35)=>[za(i,.22,t),vr(.5,i-.4,1.6,t),vr(2.6,i-.5,1.6,t),vr(4.6,i-.3,1.6,t),...[[0,.9,0,1.15],[.95,.2,.2,.9],[-.9,.25,.35,.95],[.1,.15,-.95,.95],[.05,.2,.95,.85]].map(([r,a,o,l])=>Dt(s*l,r*s*.85,i+a*s,o*s*.85,n,e,.86))],Vs=(n,e,t,i=0,s=.42,r="#f6efe0")=>[le(s*.86,s,e,n,i+e/2,t,r,null,14),H(s*2.6,.24,s*2.6,n,i+e-.1,t,r),H(s*2.6,.24,s*2.6,n,i+.12,t,r)],Ui=(n,e,t,i,s,r)=>{let a=new An;return a.moveTo(-n/2,0),a.lineTo(n/2,0),a.lineTo(0,e),et(new Li(a,{depth:t,bevelEnabled:!1}),0,i,s,r)},Ni=(n,e,t,i,s,r=1)=>et(new Rn(n,24,10,0,7,0,Ye/2),e,t,i,s,a=>a.scale(1,r,1)),yt=(n,e,t)=>Array.from({length:n},(i,s)=>t((s-(n-1)/2)*e,s)).flat(),bn=(n,e,t,i,s,r="#4b6f82")=>[H(i+.4,s+.4,.12,n,e,t,"#fffaf0"),H(i,s,.2,n,e,t,r)],Sn=(n,e,t,i,s,r)=>[H(i*2,s,.24,n,e+s/2,t,r),le(i,i,.24,n,e+s,t,r,a=>a.rotateX(Ye/2),20)],dc=(n,e,t,i)=>[le(i*1.15,i*1.15,.2,n,e,t,"#3a3330",s=>s.rotateX(Ye/2),24),le(i,i,.28,n,e,t,"#fffaf0",s=>s.rotateX(Ye/2),24),H(i*.1,i*.75,.1,n,e+i*.34,t+.2,"#2a2320"),H(i*.55,i*.1,.1,n+i*.25,e,t+.2,"#2a2320")],ns=(n,e,t)=>H(n,.22,e,0,.05,e/2-7,t),Oa=(n,e,t,i)=>yt(t,0,(s,r)=>[H(n-r*.6,.3,2.4-r*.4,0,.15+r*.3,e-r*.4,i)]),xr=(n,e,t)=>[le(.18,.3,t,n,t/2,e,"#8b9298"),H(3.4,1.8,.3,n,t+.6,e,"#6d757c"),...yt(4,.8,i=>[rt(.28,n+i,t+1,e+.2,"#fffbe0"),rt(.28,n+i,t+.3,e+.2,"#fffbe0")])],ss={stl:{name:"St. Louis",goal:"Get to the Dome before Session 1 starts at 2:00.",clock:[1,48,"PM"],made:"You made it to Session 1",late:"You slipped in late",staff:1,friend:n=>`High five, ${n}!`,friends:"High fives",fall:["#ffffff",.05],verses:[["We must all appear before the judgment seat of ___",["Caesar","Christ","Pilate"],1,"2 Corinthians 5:10"],["Our citizenship is in ___",["heaven","Rome","Ohio"],0,"Philippians 3:20"]],sky:["#4f9fd0","#cfe6ee"],sun:["#fff0d8",2,-9],amb:["#ffffff","#d8b890",1.75],low:["cases","cones","bench"],tall:["crowd","cart"],things:{cases:St(1,c_),cones:St(1,ru),bench:St(1,uc),crowd:St(0,Pa()),cart:St(0,Da("#c0392b","#fff7ea","#e0a83a")),over:St(0,au("#ffc400","#1c1600"))},build(n){n.plane(300,Ee+460,0,-Ee/2,-.06,"#e9edf0"),n.plane(26,Ee+60,0,-Ee/2+40,-.02,"#8b8c8f"),n.pave(["#d9b48c","#dcb890","#d2a87e","#e0c09b"],"rgba(255,247,234,.75)"),n.curb("#f0e6d6"),n.lamps(24,"#ffc400","#1c1600","CROSSCON27");let e=[["#a5523c","#efe0c8","#50708a",4,1],["#d3bd9c","#fff4e0","#4b7285",4],["#8a4436","#d9b48c","#405a70",3,1],["#5f8f9b","#c9e2e6","#386472",5],["#e4d8c4","#b59a7c","#557e92",4]].map(([c,p,m,h,v])=>n.face({wall:c,trim:p,glass:m,n:h,brick:v,stone:!v,band:1})),t=[H(6,.14,Ee+40,-15.5,.02,-Ee/2+40,"#cfc6b8"),H(6,.14,Ee+40,15.5,.02,-Ee/2+40,"#cfc6b8")],i=[];n.o={near:4,gap:24,a:"#5b3a22",b:"#ffffff",names:["Old Courthouse","Busch Stadium","Union Station",["Cathedral","Basilica"],"Kiener Plaza"]},n.mark(-1,.07,34,27,()=>[H(30,9,12,0,4.5,-2,"#ece2cc"),H(31,.7,13,0,9.2,-2,"#fffaf0"),...Oa(14,8,5,"#f3ead8"),...yt(6,2.1,c=>Vs(c,7,5.6,1.4,.5)),H(13,1,3.2,0,8.9,5,"#fffaf0"),Ui(13.4,2.6,3.4,9.4,3.4,"#f3ead8"),...yt(8,3.7,c=>Math.abs(c)>6.6?[...bn(c,6.6,4.05,1.1,2),...bn(c,2.9,4.05,1.1,2)]:[]),le(5,5.4,5,0,12,-2,"#ece2cc",null,28),...Array.from({length:14},(c,p)=>le(.24,.24,4,Math.cos(p*.449)*5.5,12.4,-2+Math.sin(p*.449)*5.5,"#fffaf0",null,8)),le(5.9,5.9,.6,0,14.7,-2,"#fffaf0",null,28),Ni(5.2,0,15,-2,"#5f9d86",1.05),le(.9,1.1,2.2,0,21.2,-2,"#fffaf0"),Ni(1,0,22.3,-2,"#5f9d86"),le(.05,.05,3,0,24.4,-2,"#e0a83a")]),n.mark(1,.27,46,27,()=>[H(44,11,10,0,5.5,-1,"#9c4632"),H(45,.8,11,0,11.2,-1,"#efe0c8"),H(44.4,.5,10.4,0,6.3,-1,"#efe0c8"),...yt(9,4.6,c=>[...Sn(c,.2,4.06,1.5,2.6,"#33211c"),...Sn(c,7,4.06,1.1,1.4,"#4b6f82")]),...xr(-17,-4,19),...xr(0,-5,19),...xr(17,-4,19),...yt(7,6,(c,p)=>[le(.05,.05,3,c,13,3.6,"#d8d2c4"),H(1.5,.85,.06,c+.8,14,3.6,p%2?"#c8202f":"#ffffff")])],["PLAY BALL",13,12.9,4.6,"#1f3a63","#ffffff"]),n.mark(-1,.46,32,27,()=>[H(28,9,11,0,4.5,-2,"#cfb893"),Ui(8,5,10,9,-6,"#b0573d"),H(28.6,3.2,8,0,10,-2.5,"#a94f37"),...yt(6,4.4,c=>Sn(c,.3,3.56,1.3,3,"#55402f")),...yt(9,3,c=>bn(c,7,3.55,1,1.6)),H(5.4,26,5.4,10.6,13,1.4,"#d6c09c"),...dc(10.6,21,4.15,1.9),et(new jt(4.2,7,4),10.6,30,1.4,"#a94f37",c=>c.rotateY(Ye/4)),...[-1,1].flatMap(c=>[et(new jt(.7,2.6,8),10.6+c*2.6,27.4,4,"#a94f37")])]),n.mark(1,.63,34,27,()=>[H(24,11,11,0,5.5,-2,"#c9c2b4"),Ui(12,5,11,11,-7,"#5f9d86"),H(12,.6,.6,0,11,3.8,"#fffaf0"),...Sn(0,.4,3.6,2,4,"#5a3a28"),...yt(2,7,c=>Sn(c,.4,3.6,1.2,3,"#5a3a28")),le(3,3,.3,0,10.4,3.7,"#6f9fc0",c=>c.rotateX(Ye/2),28),...[-1,1].flatMap(c=>[H(5,17,5,c*11,8.5,1,"#d3ccbe"),...Sn(c*11,11,3.55,.9,2.4,"#5a4a3c"),Ni(2.7,c*11,17,1,"#5f9d86",1.2),H(.2,1.8,.2,c*11,21,1,"#e0a83a"),H(1,.2,.2,c*11,21.2,1,"#e0a83a")]),le(5.4,5.6,4,0,14,-4,"#d3ccbe",null,28),Ni(5.6,0,16,-4,"#5f9d86",1.05)]),n.mark(-1,.8,26,27,()=>[ns(26,16,"#d9ccb6"),le(6.4,6.6,1,0,.6,2,"#efe6d4",null,32),le(5.9,5.9,.1,0,1.1,2,"#6fb4cf",null,32),le(.5,.8,2.6,0,1.8,2,"#efe6d4"),le(2.4,1.2,.6,0,3,2,"#efe6d4",null,24),...Array.from({length:16},(c,p)=>et(new Kt(1.5,.09,5,12,Ye),Math.cos(p*.393)*3.2,1.2,2+Math.sin(p*.393)*3.2,"#e4f6fc",m=>{m.scale(1,1.5,1),m.rotateY(-p*.393)})),...d_([[-10,4],[10,4],[-10,-3],[10,-3]])]);let s=[];n.movers([0,3,5,8].map(c=>pn(0,0,c)),{n:9,x:[-15.4,15.4,-14.6,14.8],wide:1,v:1.6,both:1,bob:1}),n.movers([n.car(0,0,"#c8553d"),n.car(0,0,"#f0c030"),n.car(0,0,"#e9e6de"),p_("#2f5f8f")],{n:4,x:[-7.7,7.7],v:11}),n.birds(14,"#5d6670",{y:15});for(let c of[-1,1])for(let p=30;p>-Ee+30;){let m=n.land(c,p);if(m){p-=m;continue}let h=12+ot()*10,v=9+ot()*22,_=p-h/2;if(n.block(gi(e),h,v,14,c*26,_),t.push(H(14.6,.5,h+.3,c*26,v+.2,_,"#efe3cf"),H(14.2,.18,h,c*26,v+.53,_,"#ffffff")),ot()<.75)for(let f=-1;f<2;f++)t.push(H(1.8,.14,h*.28,c*18.3,3,_+f*h*.3,gi(["#c0392b","#e0a83a","#2f7f86","#58805a"]),d=>d.rotateZ(c*-.25)));ot()<.45&&t.push(...n.car(c*10.4,_,gi(Ba))),s.push([c*16.6,4.7,_+2]),ot()<.4?t.push(le(.3,.36,.8,c*12.9,.5,_,"#c0392b",null,10),rt(.32,c*12.9,.95,_,"#c0392b")):t.push(H(1.6,.1,.5,c*14,.5,_+3,"#a8703f"),H(.1,.5,.5,c*14-.6,.25,_+3,"#2f3338"),H(.1,.5,.5,c*14+.6,.25,_+3,"#2f3338")),v>20&&ot()<.5&&t.push(le(1.7,1.7,2.6,c*26,v+3,_,"#8a5f42"),et(new jt(2,1.3,14),c*26,v+4.9,_,"#5b4334"),...[-1,1].flatMap(f=>[le(.1,.1,1.6,c*26+f,v+1,_+f,"#4a4a4a",null,6)])),i.push([c*13.4,_+h/2-2]),p-=h+(ot()<.2?7:.8)}n.shops([["Toasted Ravioli","#7b2230","#ffe9c8"],["Blues Tonight","#1b2f55","#8fd0ff"],["Gooey Butter Cake","#f2c14e","#4a2a12"],["Coffee","#3b2a20","#fff4e0"],["BBQ Ribs","#b5371f","#fff4e0"],["Frozen Custard","#e9f2f0","#2f6f86"],["Books","#245a46","#fff4e0"],["Barber","#f7f2e6","#a82a2a"]],s),n.flush(e),n.solid(t),n.trees([[za(2.6,.18,"#6d5442"),...[0,1,2,3,4,5].flatMap(c=>[vr(c*1.05,2.8+c%3*.35,2,"#7a5f4b"),rt(.16,Math.cos(c*1.05)*1.1,3.6+c%3*.35,Math.sin(c*1.05)*1.1,"#ffffff",p=>p.scale(1.5,.5,1.5))])]],i);let r=[];for(let c=-30;c<=30;c++){let p=c/30;r.push(new Qn(p*95,190*(1-(Math.cosh(p*2.2)-1)/(Math.cosh(2.2)-1)),0))}n.add(new lt(new On(new Jn(r),80,5,3),new Lt({color:"#e4edf0",roughness:.4,metalness:.15,emissive:"#7f97a3",emissiveIntensity:.45,fog:!1}))).position.set(34,0,-Ee-260);let o=-Ee-26,l=[le(30,31,10,0,5,o-12,"#e9e3d6",null,48),le(30.6,30.6,.8,0,10,o-12,"#c9a56a",null,48)],u=new Rn(30,48,14,0,7,0,Ye/2);u.scale(1,.38,1),l.push(et(u,0,10.2,o-12,"#f7f3ea"));for(let c=-5;c<=5;c++){let p=c*.13;l.push(H(2.6,6,.4,Math.sin(p)*31,4.2,o-12+Math.cos(p)*31,c?"#5f97a8":"#ffe2a0",m=>m.rotateY(p)),H(.5,9.6,.8,Math.sin(p+.065)*31,4.8,o-12+Math.cos(p+.065)*31,"#fff7ea",m=>m.rotateY(p+.065)))}n.solid(l),n.sign("THE DOME",15,0,9.3,-Ee-6.4,"#1c1600","#ffc400"),n.plane(80,60,0,-Ee-22,.03,"#e0c9a8")}},ysu:{name:"Youngstown",goal:"Bring students to TBT in Williamson 2212 by 3:55 on Monday.",clock:[3,43,"PM"],made:"You made it to TBT",late:"You slipped in late",friend:()=>"\u201CSure, I\u2019ll come!\u201D",friends:"Students you brought",fall:["#e0782a",.09],verses:[["I am not ashamed of the ___",["weather","gospel","penguins"],1,"Romans 1:16"],["Philip said to him, \u201CCome and ___\u201D",["see","eat","wait"],0,"John 1:46"]],sky:["#5a9fcf","#f4e4c4"],sun:["#ffe2b4",2.2,-11],amb:["#fff8ea","#c89a68",1.6],low:["books","cones","bench"],tall:["crowd","cart","penguin"],things:{books:St(1,h_),cones:St(1,ru),bench:St(1,uc),crowd:St(0,Pa()),cart:St(0,Da("#c8202f","#fff7ea","#c8202f")),penguin:St(0,()=>su(1)),over:St(0,au("#c8202f","#ffffff"))},build(n){let e=-Ee*.53,t=-Ee*.44;n.plane(300,60-t+40,0,(90+t)/2,-.06,"#8fae5a"),n.plane(300,Ee+e+260,0,(e-Ee-260)/2,-.06,"#8fae5a");let i=is(256,256,h=>{h.fillStyle="#5b8ea0",h.fillRect(0,0,256,256),h.strokeStyle="rgba(255,255,255,.28)",h.lineWidth=3;for(let v=0;v<26;v++){let _=v*71%256,f=v*41%256;h.beginPath(),h.moveTo(_,f),h.quadraticCurveTo(_+18,f-7,_+38,f),h.stroke()}},!0);i.repeat.set(24,9),n.water=n.plane(300,t-e+10,0,(e+t)/2,-7,i,{roughness:.4}),n.pave(["#b4634a","#a85a43","#bd6f54","#9f523d"],"rgba(255,240,220,.6)",{bw:24,bh:16,dots:["#e0782a","#d9a02b","#b8402a"]}),n.curb("#e8dcc6"),n.lamps(24,"#c8202f","#ffffff","YSU");let s=[["#9c4a38","#f0e4cf","#486a80",4,1],["#b05c46","#f3e8d4","#40617a",3,1],["#dccfb4","#fff8ea","#4f7488",4,0,1]].map(([h,v,_,f,d,x])=>n.face({wall:h,trim:v,glass:_,n:f,brick:d,arch:x,stone:!d,band:1})),r=[],a=[];n.o={near:3,gap:24,a:"#0f5c3b",b:"#ffffff",names:["Jones Hall",["Stambaugh","Stadium"],["Butler Institute","of American Art"],["Stambaugh","Auditorium"],["Lanterman\u2019s Mill","Mill Creek Park"]]},n.mark(-1,.06,32,26,()=>[H(28,9,11,0,4.5,-2,"#c9b48e"),Ui(9,5,11,9,-7,"#c9b48e"),H(28.6,2.6,8,0,9.9,-2.6,"#4d555b"),...yt(8,3.3,h=>[...bn(h,6.6,3.55,1.2,1.9),...bn(h,2.8,3.55,1.2,1.9)]),H(6,21,6,0,10.5,1.8,"#d8c49e"),...Sn(0,.3,4.9,1.4,3,"#4a3024"),...dc(0,16.6,4.85,1.6),...yt(4,1.8,h=>[H(.9,1.4,6.2,h,21.6,1.8,"#d8c49e")]),le(.06,.06,6,0,25,1.8,"#d8d2c4"),H(2.2,1.3,.06,1.2,27,1.8,"#c8202f")]),n.mark(1,.24,48,30,()=>[...yt(9,0,(h,v)=>[H(44,.7,1.4,0,1+v*.95,1-v*1.4,v%2?"#c8202f":"#dfe3e6")]),H(44,5,3,0,12,-13,"#7d8790"),...yt(8,5.2,h=>bn(h,12,-11.4,3.6,2.2)),...xr(-20,2,20),...xr(20,2,20),...yt(60,.7,(h,v)=>[rt(.34,h,2.2+v*7%8*.95,.8-v*7%8*1.4,["#c8202f","#ffffff","#2b2f36","#e0a83a"][v%4])]),H(44,1.2,.3,0,.6,2.4,"#c8202f")],["GO GUINS",16,15.7,-11.4,"#c8202f","#ffffff"]),n.mark(-1,.33,32,25,()=>[H(28,9,10,0,4.5,-2,"#f2eee4"),H(29,.9,11,0,9.3,-2,"#ffffff"),H(12,1.4,11,0,10.4,-2,"#f2eee4"),...yt(3,3.6,h=>Sn(h,.8,3.1,1.35,4,"#3d4a55")),...yt(4,3.6,h=>Vs(h,7.2,3.6,.8,.34,"#ffffff")),...[-10,10].flatMap(h=>[...Sn(h,2,3.1,1.3,3,"#d8d2c4"),rt(.45,h,5,3.4,"#b9b2a4"),le(.6,.8,2.4,h,3.2,3.4,"#b9b2a4")]),...Oa(13,6,3,"#e6e0d2")],["ART MUSEUM",9,8.2,3.2,"#f2eee4","#4a4238"]),n.mark(1,.62,34,26,()=>[H(28,12,14,0,6,-4,"#d6c6a4"),...Oa(20,8,6,"#e9dec6"),...yt(8,2.5,h=>Vs(h,8.4,5.4,1.7,.55)),H(20,1.4,3.6,0,10.8,4.6,"#efe5cd"),Ui(20.6,3.6,3.8,11.5,2.8,"#e4d7b9"),...yt(4,4.6,h=>bn(h,4.6,3.05,1.7,5,"#6b3f27"))]),n.mark(-1,.74,26,23,h=>(n.mill=h,[H(9,9,8,1,6,0,"#8d4a2f"),Ui(10,4,9,10.5,-4.5,"#5b4a3d"),H(9.6,3,8.6,1,1.5,0,"#8f8a80"),...bn(-1,8,4.05,1.1,1.5),...bn(3,8,4.05,1.1,1.5),...bn(1,4.8,4.05,1.4,1.8),Dt(3,10,.6,-2,"#77736b","#a19b90",.6),Dt(2.4,-11,.4,3,"#77736b","#a19b90",.6),H(12,.3,4,-5,.1,3,"#6fa9bb"),H(5,7,.5,9,3.2,-4,"#d6edf3")]),null,0);let o=()=>{let h=[-.7,.7].map(v=>et(new Kt(3.3,.24,6,24),0,0,v,"#5a3d2a"));for(let v=0;v<12;v++)h.push(H(.16,6.8,.16,0,0,0,"#6b4a33",_=>_.rotateZ(v*Ye/6)),H(.7,.1,1.5,0,0,0,"#7a5539",_=>{_.translate(0,3.3,0),_.rotateZ(v*Ye/6)}));return h};{let h=[],v=[];for(let _ of[-1,1]){let f=_*58,d=(e+t)/2;h.push(H(36,13,54,f,0,d,"#6a4438"),...[0,1,2,3].map(x=>H(36.4,3,7,f,7.6,d-20+x*13,"#4c3a35")),H(.4,3,50,f-_*18.1,3,d,"#ffb45a"));for(let x=0;x<4;x++){let y=d-20+x*13;h.push(le(1.3,1.8,32,f-_*12,10,y,x%2?"#8a4a3a":"#59524e"),le(1.36,1.36,1.4,f-_*12,25,y,"#efe0c8")),v.push([f-_*12,27,y])}}n.solid(h),n.smoke(v,"#efe6de",2.2,24)}let l=[];n.movers([1,3,4,6,9].map(h=>pn(0,0,h)),{n:8,x:[-6.6,6.6],wide:.5,v:1.5,both:1,bob:1}),n.birds(12,"#3c4148",{y:14});for(let h of[-1,1])for(let v=26;v>-Ee+34;){let _=v>e-4&&v<t+52?0:n.land(h,v);if(_){v-=_+4;continue}let f=20+ot()*14,d=v-f/2;if(v>e-4&&d-f/2<t+4){if(v=v>t+4&&v-12>t+4?t+3:e-6,d>t)continue;continue}let x=8+ot()*8,y=h*(24+ot()*4);n.block(gi(s),f,x,14,y,d),r.push(H(15,.6,f+1,y,x+.3,d,"#f0e4cf"),et(new Xt(.01,8.6,4,4,1),y,x+2.6,d,"#5b6268",g=>{g.rotateY(Ye/4),g.scale(1.2,1,(f+1)/12.2)}),H(1.2,4.2,5,y-h*7.4,2.1,d,"#f0e4cf"),H(.2,3,2.2,y-h*8.05,1.5,d,"#5a3a28"));for(let g of[-1.9,1.9])r.push(le(.25,.28,4,y-h*8.8,2,d+g,"#fff8ea"));r.push(H(2.6,.5,5.4,y-h*8.2,4.4,d,"#fff8ea"));for(let g=0;g<f;g+=8)a.push([h*(9.6+ot()*3),v-g-2,.95+ot()*.5]);ot()<.5&&l.push([h*13.2,3.4,v-4]),ot()<.5&&r.push(...[0,1,2,3].flatMap(g=>[Dt(.5,h*(11+g*.7),.2,v-f-1-g*.8,"#c0692a","#e8a03c",.5)])),ot()<.5&&r.push(H(1.8,.1,.55,h*8.6,.55,d,"#a8703f"),H(1.8,.5,.08,h*8.6,.95,d-.3,"#a8703f"),H(.12,.55,.5,h*8.6-.7,.27,d,"#2f3338"),H(.12,.55,.5,h*8.6+.7,.27,d,"#2f3338")),ot()<.6&&su(1.2).forEach(g=>{g.rotateY(h*-.9),g.translate(h*7.6,0,v-5),r.push(g)}),v-=f+7}let u="#8f2f2a";for(let h of[-1,1]){let v=h*4.9;r.push(H(.5,.9,t-e+8,v,.3,(e+t)/2,u),H(.4,.4,t-e,v,7.4,(e+t)/2,u));for(let _=t,f=0;_>=e-.1;_-=(t-e)/10,f++)r.push(H(.35,7.4,.35,v,3.7,_,u)),_>e+2&&r.push(H(.24,11.1,.24,v,3.8,_-(t-e)/20,"#a63d33",d=>d.rotateX((f%2?1:-1)*.86))),h>0&&r.push(H(10,.35,.35,0,7.4,_,u))}n.mill&&n.spin(o(),-19,3.4,n.mill+5.2,-.7,"z",Ye/2),n.shops([["Brier Hill Pizza","#a82a2a","#fff4e0"],["Free Coffee","#3b2a20","#fff4e0"],["Cookie Table","#f2c14e","#4a2a12"],["Library","#22333f","#ffffff"],["Pierogi Today","#245a46","#fff4e0"],["The Bible Talks","#1c1600","#ffc400"]],l),l.forEach(([h,,v])=>r.push(le(.07,.07,3.4,h-1.6,1.7,v,"#2f3338",null,6),le(.07,.07,3.4,h+1.6,1.7,v,"#2f3338",null,6))),r.push(H(11,.6,t-e+6,0,-.36,(e+t)/2,"#6f6a63")),n.flush(s),n.solid(r),n.trees([Fa("#b8471f","#f0a03a","#5d4433"),Fa("#a83224","#e8652e","#5d4433"),Fa("#c98a1e","#ffd35c","#5d4433")],a);let c=-Ee-18,p=n.face({wall:"#6d97a6",trim:"#dfeaec",glass:"#33596b",n:5,band:1}),m=[H(15,14,16,-22,7,c-6,"#a5523c"),H(15,14,16,22,7,c-6,"#a5523c"),H(62,.8,18,0,14.3,c-6,"#f0e4cf"),H(12,.5,7,0,4.7,c+4,"#f0e4cf"),H(5,3.8,.3,0,1.9,c+2.2,"#ffe2a0"),H(.14,3.8,.4,0,1.9,c+2.25,"#3a4a52")];for(let h of[-5.4,5.4])m.push(le(.3,.3,4.6,h,2.3,c+7,"#fff8ea"));for(let h of[-22,22])for(let v=0;v<12;v++)m.push(H(3,2.5,.2,h-4.5+v%3*4.5,2.6+Math.floor(v/3)*3.3,c+2.05,"#4f7488"));n.block(p,16,14,30,0,c-6,9),n.flush([p]),n.solid(m),n.sign("WILLIAMSON",17,0,12.4,c+2.3,"#c8202f","#ffffff"),n.sign(["TBT  \xB7  ROOM 2212","MONDAY 3:55"],9.5,0,5.9,c+7.6,"#1c1600","#ffc400",{h:230}),n.plane(80,34,0,-Ee-12,.03,"#d9cbb2"),n.trees([Fa("#b8471f","#f0a03a","#5d4433")],[[-12,-Ee-6,1.1],[12,-Ee-6,1.1]])}},byo:{name:"Bulawayo",goal:"Carry Bibles to church before the Sunday service at 9:00.",clock:[8,48,"AM"],made:"You made it to church",late:"You slipped in during the first song",friend:()=>"\u201CSalibonani!\u201D A Bible for a friend",friends:"Bibles handed out",fall:["#a07ad6",.08],skins:["#8a5a3c","#6d432c","#5e3b28","#7a4c32"],verses:[["Go therefore and make ___ of all nations",["maps","disciples","money"],1,"Matthew 28:19"],["Declare his ___ among the nations",["rules","travels","glory"],2,"Psalm 96:3"]],sky:["#3f97d6","#fbe3bd"],sun:["#ffe6b8",2.3,-10],amb:["#fff6e6","#d08a58",1.65],low:["pots","fruit","bench"],tall:["crowd","stall","kombi"],things:{pots:St(1,()=>[...Ua(-.6,0),...Ua(.1,.15,1.15,"#a4532f"),...Ua(.75,-.05,.9,"#c0764a")]),fruit:St(1,()=>[...Na(-.45,0,"#b98350","#f08a24"),...Na(.45,.05,"#b98350","#d8392b")]),bench:St(1,uc),crowd:St(0,Pa(["#8a5a3c","#6d432c","#5e3b28","#7a4c32"])),stall:St(0,Da("#2c7a4b","#ffd34a","#2c7a4b",[...Array(10)].map((n,e)=>rt(.15,-.65+e%5*.32,1.44,e<5?.3:-.05,e%2?"#f08a24":"#d8392b")))),kombi:St(0,hc),over:St(0,ou(["#e0a82a","#2f6fb0","#c0392b"]))},build(n){n.plane(400,Ee+500,0,-Ee/2,-.06,"#c98a55"),n.plane(36,Ee+60,0,-Ee/2+40,-.02,"#8d837b"),n.pave(["#d8b794","#cfa985","#e0c2a0","#d3b08b"],"rgba(255,247,234,.7)",{bw:48,bh:48,dots:["#a07ad6","#8a63c4","#b996e6"]}),n.curb("#f3e8d4"),n.lamps(32,"#1f7a4a","#ffe08a","BULAWAYO");let e=[["#f0dfba","#fffaf0","#5a7f8c",4,1],["#e3b47c","#fff4e0","#4f7482",4],["#c9785a","#fff0dc","#4f7482",3],["#d8d9c4","#ffffff","#54808c",4,1]].map(([h,v,_,f,d])=>n.face({wall:h,trim:v,glass:_,n:f,arch:d,band:1})),t=[H(8,.16,Ee+40,-22,.03,-Ee/2+40,"#c47a4a"),H(8,.16,Ee+40,22,.03,-Ee/2+40,"#c47a4a")],i=[];n.o={near:7,gap:32,a:"#0f5c3b",b:"#ffffff",names:[["Siyalemukela","City Hall"],["Izitimela","Railway Museum"],["KoBulawayo","Old Bulawayo"],["Imakethe","Market"],["Amatshe eMatobo","Matobo Hills"]]},n.mark(-1,.06,40,34,()=>[H(34,8,11,0,4,-2,"#f3ead6"),H(35,.8,12,0,8.2,-2,"#ffffff"),...Oa(13,7.6,4,"#e6dac0"),...yt(6,2.1,h=>Vs(h,6.6,5,1.2,.42,"#ffffff")),H(13,1.1,3,0,8.2,4.4,"#ffffff"),Ui(13,2.4,3,8.7,2.9,"#f3ead6"),...yt(10,3.3,h=>Math.abs(h)>6.6?[...bn(h,5.8,3.55,1.1,1.7),...bn(h,2.4,3.55,1.1,1.7)]:[]),H(5,13,5,0,14,-1,"#f3ead6"),...dc(0,17.6,1.55,1.5),H(5.8,.6,5.8,0,20.6,-1,"#ffffff"),...[-1,1].flatMap(h=>[-1,1].flatMap(v=>Vs(h*1.7,3,-1+v*1.7,20.8,.28,"#ffffff"))),H(4.6,.5,4.6,0,24,-1,"#ffffff"),Ni(1.9,0,24.2,-1,"#3f7a5a",1.2)],["CITY HALL",7,8.25,6,"#ffffff","#7a3b26"]),n.mark(1,.2,40,27,h=>{n.engine=h;let v=[];for(let _=0;_<6;_++)v.push(le(_<4?1.15:.7,_<4?1.15:.7,.3,-8+_*2.5,_<4?1.35:.9,1.7,"#a82a2a",f=>f.rotateX(Ye/2),22),le(.3,.3,.4,-8+_*2.5,_<4?1.35:.9,1.75,"#e8e2d2",f=>f.rotateX(Ye/2)));return[H(40,.3,5,0,.1,0,"#8f8273"),...[-1,1].map(_=>H(40,.2,.2,0,.4,_*1.5,"#5a5a5e")),...v,H(8,.25,.2,-4.3,1.35,1.95,"#d8d2c4"),le(1.6,1.6,13,1,3.5,0,"#23282b",_=>_.rotateZ(Ye/2),24),...yt(5,2.8,_=>[le(1.65,1.65,.18,_+1,3.5,0,"#c9a24a",f=>f.rotateZ(Ye/2),24)]),le(1.35,1.35,.3,7.6,3.5,0,"#3a4146",_=>_.rotateZ(Ye/2),24),le(.62,.5,1.6,5.8,5.6,0,"#23282b"),Ni(.8,2,5,0,"#c9a24a"),Ni(.7,-1,5,0,"#c9a24a"),H(4.6,4.4,3.6,-7.4,4,0,"#2c6b4a"),H(5.2,.3,4.2,-7.4,6.3,0,"#23282b"),...bn(-7.4,4.9,1.85,1.6,1.2),rt(.4,8,4.6,0,"#fff1b8"),H(7,3,3.4,-14.2,2.8,0,"#2c6b4a"),H(6,.8,2.6,-14.2,4.5,0,"#1c1c1e"),H(1.4,1,3.4,8.6,.9,0,"#a82a2a")]},null,0),n.mark(1,.4,38,30,()=>[ns(36,18,"#d49a66"),...[[-10,0,1],[0,-2,1.25],[10,1,1]].flatMap(([h,v,_],f)=>[le(3.4*_,3.4*_,3.2,h,1.6,v,"#f7efe0",null,28),...Array.from({length:22},(d,x)=>{let y=x/22*Ye*2,g=[["#2f6fb0","#e0a82a","#c0392b"],["#c0392b","#2c7a4b","#e0a82a"],["#2c7a4b","#2f6fb0","#c0392b"]][f][x%3];return[H(.72,.72,.1,0,0,0,g,w=>{w.rotateZ(Ye/4),w.translate(0,1.75,3.42*_),w.rotateY(y),w.translate(h,0,v)}),H(.95*_,.22,.1,0,0,0,"#241c18",w=>{w.translate(0,.5,3.42*_),w.rotateY(y),w.translate(h,0,v)})]}).flat(),et(new jt(4.5*_,3.4*_,24),h,3.2+1.7*_,v,"#a8824e",null,"#d2ad72"),H(1.3,2.3,.3,h,1.2,v+3.4*_,"#4a2e20")]),...[-16,-5,5,16].flatMap(h=>fc(h,6)),...pn(-4,6.5,0,["#5e3b28"]),...pn(5.6,7,6,["#6d432c"])]),n.mark(-1,.52,40,26,()=>[ns(38,14,"#d49a66"),...yt(6,6,(h,v)=>[H(4.4,.9,1.8,h,.7,2,"#a8743f"),...[-2,2].flatMap(_=>[le(.06,.06,3,h+_,1.5,3,"#6a4a30",null,6),le(.06,.06,3.4,h+_,1.7,.4,"#6a4a30",null,6)]),H(5,.1,3.6,h,3.3,1.8,["#c0392b","#e0a82a","#2f6fb0","#2c7a4b","#d8683a","#7d4a9c"][v],_=>_.rotateX(.12)),...yt(9,.45,(_,f)=>[rt(.24,h+_,1.3,2.3+f%2*.4,["#f08a24","#58905a","#d8392b","#f2d03c","#8a4a9c","#c98a3f"][v])]),...pn(h+.4,.4,v*2+1,["#8a5a3c","#6d432c","#5e3b28"])])],["FRESH MARKET",11,5,3,"#2c7a4b","#fff4d0"]),n.mark(1,.72,34,34,()=>[Dt(8,-4,2.4,-3,"#8f8273","#b3a796",.8),Dt(6,7,1.8,-2,"#978a7a","#b8ac9a",.8),Dt(4.6,-3,9.6,-3,"#9c8f7e","#c0b4a2",.72),Dt(3,-1.6,14.4,-3,"#8f8273","#bdb1a0",1.1),Dt(2.2,-2.4,19,-3,"#9c8f7e","#c9beac",.8),Dt(3,8,7.4,-2,"#8f8273","#bdb1a0",1.2),...[-13,-9,3,12].flatMap((h,v)=>fc(h,5+v%2*2)),Dt(1.6,13,.6,4,"#6f7d45","#96a35c")]);{let h=[],v=[[0,7],[.3,5.6],[.6,4.7],[.78,4.6],[1,5]].map(([f,d])=>new xe(d*1.7,f*34)),_=[];for(let f of[.3,.34,.38,.8]){let d=-Ee*f,x=-78;h.push(et(new mi(v,30),x,0,d,"#cfc6b6",null,"#ebe4d6"));for(let y=0;y<1;y++)_.push([x,34,d])}n.solid(h),n.smoke(_,"#ffffff",5,26)}let s=[],r=["#8a5a3c","#6d432c","#5e3b28","#7a4c32"];n.movers([0,2,5,7,9].map(h=>pn(0,0,h,r)),{n:7,x:[-20,20,-19,19.4],wide:1.6,v:1.4,both:1,bob:1}),n.movers([hc(),n.car(0,0,"#3d6fa3"),n.car(0,0,"#e9e6de")],{n:4,x:[-11.6,11.6],v:10,flip:-1}),n.birds(12,"#4a3a34",{y:14});for(let h of[-1,1]){for(let v=28;v>-Ee+34;){let _=n.land(h,v);if(_){v-=_;continue}let f=14+ot()*12,d=v-f/2;if(ot()<.14){let w="#a39a8c",M=h*33;t.push(Dt(4.6,M,2,d,"#8f8577",w,.7),Dt(3.2,M+1.4,6,d+.6,"#978d7f","#b5ab9b",.85),Dt(2.1,M+.6,9.6,d,"#8f8577","#bdb3a3",1.1),Dt(2.6,M-h*5.4,1.4,d+4.5,"#8f8577",w,.8)),v-=16;continue}let x=5.6+ot()*5.8,y=h*33,g=gi(["#a8452f","#3f7a5a","#7d5a48","#b5633a"]);n.block(gi(e),f,x,13,y,d),t.push(H(13.8,.9,f+.4,y,x+.3,d,"#fffaf0")),t.push(H(4.6,.16,f,h*24.4,3.7,d,g,w=>w.rotateZ(h*-.16)),H(.1,.3,f,h*22.2,3.3,d,"#fffaf0"));for(let w=1;w<f;w+=3.2)t.push(le(.1,.12,3.3,h*22.4,1.65,v-w,"#fffaf0",null,8));s.push([h*20.4,4.6,d+1]),ot()<.4&&t.push(...fc(0,0).map(w=>w.translate(h*18.8,0,d+4))),ot()<.35?hc().forEach(w=>{w.translate(h*14.4,0,d),t.push(w)}):ot()<.4&&t.push(...n.car(h*14.4,d,gi(Ba))),v-=f+1.2}for(let v=14;v>-Ee+20;v-=13){let _=v-(h>0?6:0);n.marks.some(f=>f.s===h&&f.done&&_<f.z+46&&_>f.z-f.w)||i.push([h*(8.4+ot()*.9),_,1.25])}}n.engine&&n.smoke([[20,6.6,n.engine+5.8]],"#f4f0ea",.9,11),n.shops([["Isitshwala lenyama","#7a3b26","#ffe9c8"],["Umbila \xB7 Mealies","#2c7a4b","#ffe08a"],["Isitolo \xB7 Shop","#1f3a63","#ffffff"],["Isinkwa \xB7 Bakery","#f2c14e","#4a2a12"],["Izingwalo \xB7 Books","#5c2f6e","#ffe9ff"],["Salibonani","#a82a2a","#fff4e0"],["Itiye \xB7 Tea Room","#f3ead6","#2c6b4a"]],s),n.flush(e),n.solid(t);let a=(h,v)=>[za(3.4,.3,"#6a5344"),...[.4,1.7,2.9,4.2,5.4].map(_=>vr(_,3.6,2.6,"#6a5344")),...[[0,5.6,0,1.7],[1.7,5,.3,1.35],[-1.6,5.1,.7,1.4],[.3,5,-1.8,1.4],[-.4,4.9,1.8,1.3],[1.3,5.5,-1.1,1.1]].map(([_,f,d,x])=>Dt(x,_,f,d,h,v,.68))];n.trees([a("#7a55bd","#b796ee"),a("#6c49ad","#a583e0")],i);let o=[];for(let h=0;h<9;h++)o.push(Dt(40+h*17%34,-230+h*58,-6,-Ee-190-h*37%60,"#a58f7d","#c9b09a",.75));let l=n.add(new lt(Yt(o),new Lt({vertexColors:!0,fog:!1,roughness:1})));l.castShadow=!1;let u=-Ee-20,c=n.face({wall:"#a8573f",trim:"#fff4e0",glass:"#e8b04a",n:4,brick:1,arch:1}),p=new An;p.moveTo(-8,0),p.lineTo(8,0),p.lineTo(8,8),p.lineTo(0,15),p.lineTo(-8,8);let m=[et(new Li(p,{depth:22,bevelEnabled:!1}),0,0,u-22,"#f6e9cf")];for(let h of[-1,1])m.push(H(11.6,.4,23.4,h*4.4,11.6,u-11,"#a8452f",v=>v.rotateZ(h*-.719))),m.push(H(1.1,9,1.1,h*7.6,4.5,u+.3,"#a8573f")),m.push(et(new Xt(1.05,1.05,.3,24,1),h*4.8,5.2,u+.05,"#e8b04a",v=>v.rotateX(Ye/2)),H(2.1,3.2,.3,h*4.8,3.6,u+.05,"#e8b04a"));m.push(H(4,4.6,.4,0,2.3,u+.1,"#6b3f27"),le(2,2,.4,0,4.6,u+.1,"#6b3f27",h=>h.rotateX(Ye/2)),H(.12,6.4,.5,0,3.2,u+.12,"#e8b04a"),H(.5,4.4,.5,0,16.6,u-.5,"#fffaf0"),H(2.6,.5,.5,0,17.2,u-.5,"#fffaf0"),le(1.3,1.3,.3,0,10.6,u+.05,"#4f8fa8",h=>h.rotateX(Ye/2),28)),n.solid(m),n.sign("ISONTO \xB7 SUNDAY 9:00",7.4,0,8,u+.32,"#1f7a4a","#ffffff"),n.plane(70,40,0,-Ee-16,.03,"#d9a673"),n.trees([a("#7a55bd","#b796ee")],[[-13,-Ee-11,1.3],[13,-Ee-11,1.3]])}},leb:{name:"Lebanon",goal:"Bring friends to dinner and Bible study by 7:00.",clock:[6,48,"PM"],made:"You made it to dinner",late:"They saved you a plate",friend:()=>"\u201CAhla w sahla!\u201D Come to dinner",friends:"Friends you brought",skins:["#d9a27c","#c98f68","#e6b592"],fall:["#e8558f",.07],verses:[["The righteous grow like a cedar in ___",["Lebanon","Ohio","Egypt"],0,"Psalm 92:12"],["Jesus went to the district of Tyre and ___",["Rome","Akron","Sidon"],2,"Matthew 15:21"]],sky:["#4a7fb8","#ffc890"],sun:["#ffc68a",2.5,12],amb:["#fff0e2","#c98f78",1.6],low:["cafe","fruit","pots"],tall:["crowd","kaak","crowd"],things:{cafe:St(1,u_),fruit:St(1,()=>[...Na(-.45,0,"#b98350","#e8c02a"),...Na(.45,.05,"#b98350","#f08a24")]),pots:St(1,()=>[-.6,.1,.75].flatMap((n,e)=>[...Ua(n,e%2*.15,.9,"#4f86a8"),...[0,1,2].map(t=>rt(.13,n+(t-1)*.12,.72,e%2*.15,t%2?"#e8558f":"#58905a"))])),crowd:St(0,Pa(["#d9a27c","#c98f68","#e6b592"])),over:St(0,ou(["#fbf8f0","#d43f7d","#2f7f9a"])),kaak:St(0,Da("#2f7f9a","#fff7ea","#2f9ab0",[...Array(4)].map((n,e)=>et(new Kt(.17,.065,8,16),-.55+e*.37,1.52,.35,"#c98a3f"))))},build(n){n.right=0,n.plane(170,Ee+500,-76.6,-Ee/2,-.06,"#d9c39a");let e=is(256,256,x=>{let y=x.createLinearGradient(0,0,0,256);y.addColorStop(0,"#2f86a8"),y.addColorStop(.5,"#3b98b5"),y.addColorStop(1,"#2f86a8"),x.fillStyle=y,x.fillRect(0,0,256,256);for(let g=0;g<40;g++){x.strokeStyle=g%3?"rgba(255,255,255,.22)":"rgba(255,205,150,.5)",x.lineWidth=3;let w=g*71%256,M=g*41%256;x.beginPath(),x.moveTo(w,M),x.quadraticCurveTo(w+16,M-7,w+34,M),x.stroke()}},!0);e.repeat.set(40,110),n.water=n.plane(560,Ee+700,288,-Ee/2-60,-4,e,{roughness:.35}),n.pave(["#e8d9bd","#dfcdae","#f0e4cc","#c98a6a"],"rgba(255,255,255,.75)",{bw:32,bh:32}),n.curb("#fff8ea"),n.plane(18,Ee+60,-13.6,-Ee/2+40,-.02,"#87868a"),n.lamps(24,"#2f7f9a","#ffffff","\u0628\u064A\u0631\u0648\u062A  BEIRUT");let t=[["#ecd9b0","#fffaf0","#57808f",4,"#3f7f8c"],["#f3e6cc","#d8b98a","#4f7482",3,"#4f8a5e"],["#e0c496","#fff4e0","#57808f",4,"#a8553f"],["#f0cfae","#fffaf0","#4f7482",3,"#3f6f9c"]].map(([x,y,g,w,M])=>n.face({wall:x,trim:y,glass:g,n:w,shut:M,stone:1,arch:1})),i=[H(5,.16,Ee+40,-25,.03,-Ee/2+40,"#e8d9bd"),H(1.6,4.6,Ee+120,7.6,-2.25,-Ee/2+20,"#e3cda3"),H(.1,.1,Ee+100,7.9,1.12,-Ee/2+20,"#f7fbfb"),H(.07,.07,Ee+100,7.9,.62,-Ee/2+20,"#f7fbfb")],s=[],r=[],a=[];for(let x=60;x>-Ee-50;x-=3)i.push(le(.05,.05,1.1,7.9,.58,x,"#f7fbfb",null,6));n.o={near:5,gap:24,a:"#1f4f8f",b:"#ffffff",names:[["\u0627\u0644\u0645\u0646\u0627\u0631\u0629","Manara"],["\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u0644\u0627\u0647\u064A","Luna Park"],["\u0643\u0646\u064A\u0633\u0629","\xC9glise"],["\u0622\u062B\u0627\u0631 \u0631\u0648\u0645\u0627\u0646\u064A\u0629","Ruines romaines"],["\u0643\u0648\u0631\u0646\u064A\u0634 \u0628\u064A\u0631\u0648\u062A","Corniche Beyrouth"]]};for(let x of[.3,.74])n.guide(["\u0627\u0644\u0631\u0648\u0634\u0629","Raouch\xE9"],1,-Ee*x+62);n.mark(-1,.07,22,32,()=>[ns(20,14,"#e8d9bd"),...yt(8,0,(x,y)=>[le(2.3-(y+1)*.13,2.3-y*.13,3.4,0,1.7+y*3.4,0,y%2?"#2b2f36":"#fbf8f0",null,28)]),le(2.1,1.8,.6,0,27.5,0,"#2b2f36"),le(1,1,2.2,0,28.8,0,"#ffe9a0"),Ni(1.3,0,29.9,0,"#c0392b"),H(1.2,2.2,.3,0,1.2,2.3,"#2f7f9a"),H(7,3.4,5,7,1.7,-1,"#ecd9b0"),H(7.6,.4,5.6,7,3.5,-1,"#c4553a")]),n.mark(-1,.26,34,30,x=>(n.ferris=x,[ns(24,16,"#e3cda3"),...[-1,1].flatMap(y=>[le(.22,.32,18,y*3.4,8,-.9,"#fbf8f0",g=>g.rotateZ(y*.4),10)]),...yt(4,5,(y,g)=>[le(1.4,1.4,1.8,y,.9,5,["#c0392b","#2f7f9a","#e0a82a","#58905a"][g],null,12),et(new jt(1.9,1.6,12),y,2.8,5,"#fbf8f0")])]),null,Ye/2),n.mark(-1,.46,32,31,()=>[H(20,11,13,2,5.5,-2,"#ecd9b0"),Ui(20,5,14,11,-8,"#c4553a"),...Sn(2,.3,4.6,1.8,4,"#5a3a28"),...[-5,9].flatMap(x=>Sn(x,3,4.6,.9,3,"#6fa0b8")),le(2,2,.3,2,10.6,4.6,"#6fa0b8",x=>x.rotateX(Ye/2),24),H(5.4,22,5.4,-11,11,1,"#f3e6cc"),...Sn(-11,15.4,3.75,1.1,2.8,"#4a3a30"),rt(.8,-11,17,3.7,"#c9a24a",x=>x.scale(1,1.2,1)),et(new jt(4,5,4),-11,24.5,1,"#c4553a",x=>x.rotateY(Ye/4)),H(.25,2.6,.25,-11,28,1,"#fbf8f0"),H(1.6,.25,.25,-11,28.4,1,"#fbf8f0")]),n.mark(-1,.62,34,30,()=>[ns(32,16,"#d9c39a"),...yt(6,4,x=>Vs(x,13,0,1,.95,"#e6cd9c")),H(22.6,1.6,2.6,0,14.6,0,"#e6cd9c"),H(23.4,.7,3.2,0,15.7,0,"#f0dcb2"),H(26,1,5,0,.5,0,"#d9bd88"),...[[-13,5,.4],[-7,7,0],[9,6,.9]].flatMap(([x,y,g])=>[le(.9,.9,2.4,x,.9,y,"#e0c692",w=>{w.rotateZ(Ye/2),w.rotateY(g)}),Dt(.8,x+2,.4,y+1,"#cbb079","#e6cd9c",.7)])]),n.mark(-1,.8,30,28,()=>[ns(30,15,"#e8d9bd"),...yt(5,5.6,(x,y)=>[le(1,1,.1,x,.95,3,"#fbf8f0",null,18),le(.07,.07,.9,x,.5,3,"#3a4a52"),...[-1,1].flatMap(g=>pn(x+g*1.5,3,y*2+(g+1),["#d9a27c","#c98f68","#e6b592"])),le(.05,.05,3.4,x,1.7,3,"#8b8f96"),...lu(3.5,y%2?"#c0392b":"#2f7f9a","#fff7ea",2.1).map(g=>g.translate(x,0,3)),le(.12,.16,.32,x+.3,1.15,3.2,"#c9a24a")]),H(26,7,7,0,3.5,-4,"#f0cfae"),H(27,.5,8,0,7.1,-4,"#c4553a"),...yt(5,5,x=>Sn(x,.4,-.4,1.4,2.4,"#ffdf9a"))],["\u0642\u0647\u0648\u0629  CAFE",8,5.6,-.3,"#5a3323","#ffe9c8"]);let o=[],l=["#d9a27c","#c98f68","#e6b592"];n.movers([0,3,4,7].map(x=>pn(0,0,x,l)),{n:5,x:[5.1],wide:.3,v:1.5,both:1,bob:1}),n.movers([2,5,9].map(x=>pn(0,0,x,l)),{n:6,x:[-24.4],wide:1.4,v:1.4,both:1,bob:1}),n.movers([n.car(0,0,"#c0392b"),n.car(0,0,"#e9e6de"),n.car(0,0,"#e0a82a")],{n:4,x:[-10.4,-14.8],v:11,both:1}),n.birds(18,"#ffffff",{y:11,x:16,r:13});for(let x=0;x<16;x++){let y=-34-x*57,g=pn(0,0,x*3+1,l);g.forEach(w=>{w.rotateY(Ye/2),w.translate(7.1,0,y)}),i.push(...g,le(.02,.04,5,9.2,2.6,y,"#6a4a30",w=>w.rotateZ(-.95),6),le(.3,.24,.5,6.9,.25,y+.9,x%2?"#2f7f9a":"#e0a82a",null,12))}for(let x=28;x>-Ee+34;){let y=n.land(-1,x);if(y){x-=y;continue}let g=12+ot()*9,w=8+ot()*10,M=x-g/2,E=-35;if(ot()<.12){r.push([-31,M,1.5],[-37,M-5,1.8]),x-=14;continue}n.block(gi(t),g,w,13,E,M,10),i.push(H(14,.4,g+.8,E,w+.2,M,"#fff4e0"),et(new Xt(.01,9.4,3.4,4,1),E,w+2.1,M,"#c4553a",R=>{R.rotateY(Ye/4),R.scale(1.06,1,(g+.8)/13.3)},"#e07a50"));for(let R=3.6;R<w-2;R+=3.2)if(ot()<.75){let b=g*.4,S=M+(ot()-.5)*g*.4;i.push(H(1.5,.16,b,-27.8,R,S,"#fff4e0"),H(.06,.06,b,-27.1,R+.85,S,"#3a4a52"));for(let L=0;L<=b;L+=.5)i.push(le(.02,.02,.85,-27.1,R+.42,S-b/2+L,"#3a4a52",null,4));if(ot()<.6)for(let L=0;L<4;L++)a.push(Dt(.42,-27.1,R+.1-L*.2,S-1+L*.6,"#d43f7d","#f58ab5"))}o.push([-25.4,4.6,M+1]),ot()<.4&&i.push(...n.car(-20,M,gi(Ba))),x-=g+(ot()<.3?3:.6)}for(let x=4;x>-Ee+20;x-=20)s.push([6.3,x,1.05],[-6.8,x-10,1]);let u=[],c=new Pi(new Qn(0,0,0),new Qn(.15,3,0),new Qn(.7,6,0));u.push(et(new On(c,12,.17,8),0,0,0,"#8d6b4c"));for(let x=0;x<11;x++){let y=x/11*Ye*2,g=new Qt(3,.75,8,2),w=g.attributes.position;for(let E=0;E<w.count;E++){let R=(w.getX(E)+1.5)/3,b=w.getY(E)*Math.sin(Math.min(1,R*1.1+.12)*Ye)*1.1;w.setXYZ(E,R*2.7,.75*Math.sin(R*2.3)-R*R*1.5-Math.abs(b)*.5,b)}g.rotateY(y);let M=g.clone();{let E=M.index.array;for(let R=0;R<E.length;R+=3){let b=E[R];E[R]=E[R+1],E[R+1]=b}}g.computeVertexNormals(),M.computeVertexNormals(),u.push(et(g,.7,6,0,x%2?"#4f9150":"#6aa850"),et(M,.7,6,0,"#3f7a45"))}u.push(rt(.3,.7,5.9,0,"#a8703f"));let p=[za(4.4,.3,"#6a5344"),...[[1.7,2.5],[2.7,2.2],[3.6,1.7],[4.4,1.15],[5,.6]].flatMap(([x,y],g)=>[0,1,2,3,4].map(w=>Dt(y*.62,Math.cos(w*1.26+g)*y*.6,x,Math.sin(w*1.26+g)*y*.6,"#2f5f45","#5a9068",.3)))];if(n.ferris){let x=[et(new Kt(10,.16,6,40),0,0,0,"#fbf8f0"),et(new Kt(7,.1,6,40),0,0,0,"#fbf8f0"),le(.7,.7,1.4,0,0,0,"#c0392b",y=>y.rotateX(Ye/2))];for(let y=0;y<12;y++){let g=y*Ye/6;y<6&&x.push(H(20,.12,.12,0,0,0,"#fbf8f0",w=>w.rotateZ(g))),x.push(rt(.95,Math.cos(g)*10,Math.sin(g)*10,0,["#c0392b","#2f7f9a","#e0a82a","#58905a"][y%4]))}n.spin(x,-25,15.4,n.ferris,.25,"z",0)}n.shops([["\u0645\u0646\u0627\u0642\u064A\u0634  Manakish","#7a3b26","#ffe9c8"],["\u0643\u0639\u0643  Kaak","#e0a82a","#3a2412"],["\u0643\u0646\u0627\u0641\u0629  Knafeh","#d8683a","#fff4e0"],["\u0641\u0644\u0627\u0641\u0644  Falafel","#2c6b4a","#fff4e0"],["\u0643\u062A\u0628  Librairie","#1f3a63","#ffffff"],["\u0632\u0647\u0648\u0631  Fleurs","#a83a6e","#ffffff"]],o),n.flush(t),n.solid(i),n.solid(a),n.trees([u],s),r.length&&n.trees([p],r);let m=(x,y,g,w,M)=>{let E=new An;if(E.moveTo(-g,-8),E.lineTo(-g*1.02,w*.3),E.lineTo(-g*.86,w*.8),E.lineTo(-g*.4,w),E.lineTo(g*.5,w*.94),E.lineTo(g*.95,w*.7),E.lineTo(g,-8),M){let b=new Qi;b.moveTo(-g*.34,-7),b.lineTo(-g*.32,w*.25),b.quadraticCurveTo(0,w*.62,g*.34,w*.22),b.lineTo(g*.36,-7),E.holes.push(b)}let R=new Li(E,{depth:g*.8,bevelEnabled:!0,bevelSize:1.4,bevelThickness:1.4,bevelSegments:3});return R.rotateY(-.75),[et(R,x,-4,y,"#c79a68",null,"#ecd6a4"),Dt(g*.55,x+g*.1,w-4,y+g*.3,"#6f9a55","#94b86c",.18)]};for(let x of[.3,.74])n.solid([...m(46,-Ee*x-40,15,25,1),...m(74,-Ee*x-62,8,21)]);let h=[];for(let x=0;x<9;x++){let y=40+x*53%90,g=-60-x*105;h.push(H(1.7,.8,5,y,-3.6,g,x%2?"#c0392b":"#2f7f9a"),H(1.75,.16,5.1,y,-3.15,g,"#fffaf0"),le(.07,.07,5,y,-1,g,"#8d6b4c",null,6),et(new jt(1.9,4,3),y,-.8,g+1,"#fffaf0",w=>w.scale(.08,1,1)))}n.solid(h);let v=[];for(let x=0;x<2;x++){let y=new Qt(620,1,90,1),g=y.attributes.position,w=g.count,M=new Float32Array(w*3),E=new je(x?"#7f86ab":"#9a86a0"),R=new je("#fff6f0");for(let b=0;b<w;b++){let S=g.getX(b),L=g.getY(b)>0,W=L?(x?74:44)+24*Math.sin(S*.021+x)+11*Math.sin(S*.067+x*2)+5*Math.sin(S*.17):-20;g.setY(b,W);let G=L&&x?.95:0,J=E.clone().lerp(R,G);M.set([J.r,J.g,J.b],b*3)}y.setAttribute("color",new Wt(M,3)),y.deleteAttribute("uv"),y.translate(-215,0,x?-Ee-330:-Ee-290),v.push(y)}n.add(new lt(Yt(v),new yn({vertexColors:!0,fog:!1})));let _=-Ee-18,f=n.face({wall:"#ecd9b0",trim:"#fffaf0",glass:"#ffdf9a",n:4,stone:1,arch:1,shut:"#3f7f8c"}),d=[H(25,.5,13,-1,10.2,_-6,"#fff4e0"),et(new Xt(.01,17,4.4,4,1),-1,12.6,_-6,"#c4553a",x=>{x.rotateY(Ye/4),x.scale(1.06,1,.56)},"#e07a50")];n.block(f,11,10,24,-1,_-6,10),n.flush([f]);for(let x of[-8,-3,2,7])d.push(le(.28,.32,3.6,x,1.8,_+2.6,"#fffaf0"));d.push(H(17,.5,3.6,-.5,5.2,_+1.6,"#fff4e0"));for(let x of[-5.5,-.5,4.5])d.push(et(new Kt(2.4,.24,8,20,Ye),x,3.4,_+2.6,"#fffaf0",y=>y.scale(1,.7,1)));for(let x of[-1,1])d.push(H(3.4,.12,1.3,x*7.4,.95,_+9,"#fffaf0"),H(.12,.9,1,x*7.4-1.5,.45,_+9,"#8d6b4c"),H(.12,.9,1,x*7.4+1.5,.45,_+9,"#8d6b4c")),["#d8392b","#e8c02a","#58905a","#c98a3f","#f7f0dc"].forEach((y,g)=>d.push(le(.26,.18,.12,x*7.4-1.2+g*.6,1.07,_+9+(g%2?.25:-.25),"#4f86a8"),rt(.2,x*7.4-1.2+g*.6,1.12,_+9+(g%2?.25:-.25),y,w=>w.scale(1,.55,1))));for(let x=0;x<=24;x++){let y=-12+x;d.push(rt(.13,y,5.9-Math.sin(x%8/8*Ye)*.8,_+7,"#fff1b8"))}n.solid(d),n.sign("\u0623\u0647\u0644\u0627\u064B \u0648\u0633\u0647\u0644\u0627\u064B",7,-.5,7.6,_+.1-.3,"#2f7f9a","#ffffff",{h:220}),n.plane(40,40,-8,-Ee-16,.03,"#e3d2ae"),n.solid([H(24,4,60,18,-2.02,-Ee-24,"#e3cda3")]),n.trees([p],[[-15,-Ee-12,1.4]])}}};function cu(n){pc=5;let e=ss[n],t=new Nt,i=f_(t);return e.build(i),e.staff||i.solid([H(6.4,.62,2.2,0,.31,-Ee-4.3,"#d8c6a4"),H(6.4,1.25,1.1,0,.625,-Ee-4.85,"#efe3cf")]),t.userData.water=i.water,t.userData.anim=i.anim,t}function gc(n){n.traverse(e=>{e.geometry&&e.geometry.dispose(),[].concat(e.material||[]).forEach(t=>{t!==jn&&(t.map&&t.map.dispose(),t.dispose())})})}var Vn=B,hu=.62,ka=12,Ha=66,uu=6.5,Bt=(n,e,t)=>n+(e-n)*t,yr=(n,e,t)=>Math.max(e,Math.min(t,n)),ln=Math.random,rs=n=>n[Math.floor(ln()*n.length)],Hn={bruce:{name:"Itai",food:"Steak",many:"steaks",fav:"Steak is",power:"Steak rush",does:"Top speed. Nothing can stop him."},olivia:{name:"Rose",food:"Pickles",many:"pickles",fav:"Pickles are",power:"Pickle leap",does:"One giant dance leap over everything."},caleb:{name:"Andrew",food:"Salad",many:"salads",fav:"Salad is",power:"Salad shield",does:"He runs like an Eagle and knocks it all away."},ashleigh:{name:"Jane",food:"Taco soup",many:"bowls",fav:"Taco soup is",power:"Soup\u2019s on",does:"Food flies to her, and the crowd joins in."}},fu=(n,e)=>{let t=new Rn(n,24,10,0,7,Math.PI/2,Math.PI/2);return t.scale(1,.85,1),mc(t,e)},m_={bruce:()=>{let n=(t,i)=>{let s=new An;return s.moveTo(-.1*t,-.52*t),s.bezierCurveTo(-.5*t,-.42*t,-.66*t,.1*t,-.5*t,.36*t),s.bezierCurveTo(-.36*t,.56*t,.3*t,.58*t,.5*t,.34*t),s.bezierCurveTo(.66*t,.1*t,.36*t,-.16*t,.16*t,-.4*t),s.quadraticCurveTo(.06*t,-.56*t,-.1*t,-.52*t),new Li(s,{depth:i,curveSegments:14,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2})},e=[et(n(1,.16),0,0,-.08,"#f3dcb8"),et(n(.88,.22),0,0,-.11,"#8f3f27")];for(let t of[-.15,.15]){e.push(H(.74,.09,.04,0,.27,t,"#fbf3e2"),H(.09,.62,.04,.02,-.03,t,"#fbf3e2"));for(let[i,s,r]of[[-.32,.1,.24],[-.28,-.06,.3],[-.21,-.22,.26],[.26,.1,.26],[.2,-.05,.2]])e.push(H(r,.045,.035,i,s,t,"#3d190f",a=>a.rotateZ(.5)))}return e},olivia:()=>{let n=[],e=new Pi(new Vn(-.42,-.3,0),new Vn(-.02,.22,0),new Vn(.42,.34,0));n.push(et(new On(e,14,.2,14),0,0,0,"#5f9a35"),rt(.2,-.42,-.3,0,"#5f9a35"),rt(.2,.42,.34,0,"#5f9a35"));for(let t=0;t<20;t++){let i=e.getPoint((t+.5)/20),s=t*2.4;n.push(rt(.042,i.x,i.y+Math.sin(s)*.19,Math.cos(s)*.19,t%2?"#87bd4f":"#447a26"))}return n},caleb:()=>{let n=[fu(.52,"#a8703f"),le(.52,.52,.05,0,0,0,"#c08a55")];for(let e=0;e<15;e++){let t=e*2.4,i=.4*Math.sqrt(e/15);n.push(rt(.17,Math.cos(t)*i,.2-i*.25,Math.sin(t)*i,["#5fae3c","#83c94f","#3f8a2e"][e%3],s=>{s.scale(1,.55,1),s.rotateX(t)}))}for(let e=0;e<4;e++)n.push(rt(.1,Math.cos(e*1.7)*.25,.27,Math.sin(e*1.7)*.25,"#dd3b2b"));return n},ashleigh:()=>{let n=[fu(.52,"#1f7f86"),le(.52,.52,.05,0,0,0,"#2b9ba2"),le(.46,.46,.06,0,.01,0,"#c4491f"),rt(.15,.05,.07,.05,"#fff7ea",e=>e.scale(1,.6,1))];for(let e=0;e<9;e++)n.push(rt(.055,Math.cos(e*2.4)*.3,.05,Math.sin(e*2.4)*.3,["#f2c230","#3b2a22","#5fae3c"][e%3]));for(let e of[.4,1.2,2.3])n.push(et(new jt(.24,.5,3),Math.cos(e)*.32,.24,-Math.sin(e)*.3,"#f0b541",t=>{t.scale(1,1,.16),t.rotateY(e),t.rotateZ(-.3*Math.cos(e))}));return n}},mu=[["Coffee","cup","#4b2f1e","#fbf7ee","#4b2f1e"],["Raspberry Tea","glass","#c2304f","#ffe3ea","#8f1d3a"],["Water","bottle","#a9dcf0","#2f7fc0","#ffffff"],["Brisk","can","#b5561f","#f2c230","#8a1f1a"],["London Fog","cup","#cbb08e","#8f9bb0","#ffffff"],["Monster","can","#1b1b1d","#17181a","#8fe04a"]],xc={stl:[["Vess Soda","bottle","#e23a4c","#ffffff","#c0202f"],["Fitz\u2019s Root Beer","bottle","#5a2e1a","#f3e2c0","#5a2e1a"]],ysu:[["Handel\u2019s Shake","glass","#f6dcc4","#c8202f","#ffffff"],["Apple Cider","bottle","#c9781f","#fff1d0","#8a3a14"]],byo:[["Mazoe Orange","bottle","#f28a1c","#1f7a3a","#ffffff"],["Maheu","bottle","#ead7ae","#e0b02a","#5a2e1a"],["Tanganda Tea","cup","#a8521f","#c0302a","#ffe08a"]],leb:[["Jallab","glass","#6b2030","#fff1d8","#6b2030","\u062C\u0644\u0627\u0628"],["Ayran","bottle","#fbfaf4","#2f7fb0","#ffffff","\u0639\u064A\u0631\u0627\u0646"],["Mint Lemonade","glass","#d9e27a","#2f7f4a","#ffffff","\u0644\u064A\u0645\u0648\u0646\u0627\u0636\u0629"]]},Mr=[...mu,...Object.values(xc).flat()];function g_(n){let[,e,t,i]=n,s=(r,a,o,l)=>{let u=new Xt(r,a,o,26,1,!0);return u.translate(0,l,0),u};return e==="can"?[[le(.27,.27,.78,0,0,0,i),le(.23,.27,.07,0,.42,0,"#cfd4d8"),le(.27,.23,.07,0,-.42,0,"#cfd4d8"),le(.2,.2,.02,0,.46,0,"#a9b0b5")],s(.275,.275,.7,0)]:e==="bottle"?[[le(.25,.25,.72,0,-.14,0,t),le(.1,.25,.24,0,.34,0,t),le(.1,.1,.14,0,.52,0,t),le(.12,.12,.1,0,.62,0,i)],s(.258,.258,.44,-.14)]:e==="cup"?[[le(.33,.24,.84,0,0,0,"#fbf7ee"),le(.36,.36,.07,0,.45,0,"#ffffff"),le(.29,.33,.06,0,.51,0,"#f1ece0"),le(.05,.05,.02,.16,.55,0,t)],s(.318,.262,.54,-.02)]:[[le(.31,.24,.84,0,0,0,t),le(.32,.31,.08,0,.45,0,"#e8f4f6"),H(.15,.15,.15,.1,.5,.06,"#f2fbfd",r=>r.rotateY(.5)),H(.14,.14,.14,-.1,.5,-.05,"#e3f3f7",r=>r.rotateY(1)),le(.025,.025,.6,.12,.68,-.1,"#e23a4c",r=>r.rotateZ(-.2))],s(.302,.254,.46,0)]}var __=(n,e,t)=>Array.from({length:10},(i,s)=>{let r=s*Math.PI/5-Math.PI/2,a=s%2?t*.4:t;return(n+Math.cos(r)*a).toFixed(2)+","+(e+Math.sin(r)*a).toFixed(2)}).join(" "),gu=n=>n.map((e,t)=>`<path fill="${e}" d="M0 ${(20*t/n.length).toFixed(2)}h30v${(20/n.length+.05).toFixed(2)}H0z"/>`).join(""),du=gu(Array.from({length:13},(n,e)=>e%2?"#ffffff":"#b22234"))+'<path fill="#3c3b6e" d="M0 0h13v10.77H0z"/>'+[5,4,5,4].map((n,e)=>Array.from({length:n},(t,i)=>`<circle fill="#fff" r=".62" cx="${1.5+i*2.5+(e%2?1.25:0)}" cy="${1.6+e*2.5}"/>`).join("")).join(""),pu={stl:["United States",du],ysu:["United States",du],byo:["Zimbabwe",gu(["#319208","#ffd200","#de2010","#000000","#de2010","#ffd200","#319208"])+`<path fill="#fff" stroke="#000" stroke-width=".7" d="M-1-.7 14 10-1 20.7z"/><polygon fill="#de2010" points="${__(4.7,10,3.9)}"/><path fill="#ffd200" stroke="#7a5a00" stroke-width=".2" d="M3.2 12.6h3v-.8h-.7l.5-2.2c.2-1-.4-1.7-1.1-1.9l.1-.9-1.2-.3-.8.6.8.2-.2 1.6c-.3 1 0 2.100.5 2.900h-.9z"/>`],leb:["Lebanon",'<path fill="#ed1c24" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 5h30v10H0z"/><path fill="#00a651" d="M15 5.4 17 7.300h-1l2.200 1.700h-1.200l2.600 1.900h-1.500l2.200 1.900h-4.500v1.700h-1.600v-1.700H9.700l2.200-1.900h-1.500L13 9h-1.200L14 7.300h-1z"/>']},_c=(n,e,t,i)=>{let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new pi(s);return r.colorSpace=zt,r.anisotropy=4,i&&(r.wrapS=r.wrapT=hi),r};function x_(n){let e=!!n.calm,t=document.createElement("div");t.className="d3 is-game is-dash",t.tabIndex=-1,t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","Staff Dash");let i=Object.keys(ss),s=null;try{s=localStorage.getItem("cc27-dash-world")}catch{}ss[s]||(s="stl");let r=ss[s];t.innerHTML=`<canvas class="d3-view" aria-hidden="true"></canvas>
    <div class="d3-top"><button type="button" class="d3-btn d3-exit">Back to the guide</button><button type="button" class="d3-btn d3-sound"></button></div>
    <div class="d3-score" hidden><p class="d3-pts"><b>0</b> points<span></span></p></div>
    <div class="sd-meter" hidden><p></p><div><i></i></div></div>
    <div class="d3-ask" aria-live="polite" hidden><h2></h2><div><p></p><p></p><p></p></div></div>
    <p class="d3-toast" aria-live="polite" hidden></p><p class="d3-hint is-gone"></p>
    <div class="d3-steer" hidden><button type="button" class="d3-btn" data-go="left"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>Left</button><button type="button" class="d3-btn sd-jump" data-go="jump"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 15 8-8 8 8"/></svg>Jump</button><button type="button" class="d3-btn" data-go="right">Right<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button><button type="button" class="d3-btn sd-halt" data-go="stop" aria-pressed="false">Stop</button><button type="button" class="d3-btn sd-slide" data-go="slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 9 8 8 8-8"/></svg>Slide</button></div>
    <div class="sd-pick"><h2 tabindex="-1">Staff Dash</h2><div class="sd-who sd-people" role="radiogroup" aria-label="Who is running?"></div><div class="sd-who sd-where" role="radiogroup" aria-label="Which world?"></div><p class="sd-line" aria-live="polite"></p><button type="button" class="d3-btn sd-go"></button></div>
    <div class="d3-end" role="group" aria-labelledby="sdendh" hidden><h2 id="sdendh" tabindex="-1"></h2><p class="d3-big"><b></b> points</p><p class="d3-best"></p><ul></ul><button type="button" class="d3-btn d3-again">Run again</button><button type="button" class="d3-btn d3-look">Change runner or world</button></div>`;let a=D=>t.querySelector(D),o=a("canvas"),l;try{l=new fa({canvas:o,antialias:!0,powerPreference:"high-performance"})}catch{return null}document.body.appendChild(t);let u=document.body.style.overflow;document.body.style.overflow="hidden";let c=Math.min(devicePixelRatio||1,1.75);l.shadowMap.enabled=!0,l.shadowMap.type=Wl,l.toneMapping=Yn;let p=new pa;p.background=null,p.fog=new da(16777215,80,250);let m=new sn(60,1,.2,1600),h=new Ea(16777215,14203024,1.75);p.add(h);let v=new wa(16773336,2.1);v.castShadow=!0,v.shadow.mapSize.set(1024,1024),Object.assign(v.shadow.camera,{left:-9,right:9,top:16,bottom:-16,near:1,far:60}),v.shadow.bias=-8e-4,v.shadow.normalBias=.03,p.add(v,v.target);let _=null,f={},d=-9,x=70,y=new Ii(new Qt(1,1),new yn({side:Ct}),x);y.frustumCulled=!1,y.visible=!e,p.add(y);let g=new vn,w=new rn,M=new Vn,E=new Vn;function R(D){_&&(p.remove(_),gc(_),Object.values(f).flat().forEach(C=>C.dispose())),s=D,r=ss[D];try{localStorage.setItem("cc27-dash-world",D)}catch{}_=cu(D),p.add(_),f={},Object.keys(r.things).forEach(C=>{f[C]=r.things[C].m.map(Ie=>Yt(Ie()))}),p.background&&p.background.dispose(),p.background=_c(4,512,(C,Ie,we)=>{let Ne=C.createLinearGradient(0,0,0,we);Ne.addColorStop(0,r.sky[0]),Ne.addColorStop(.5,r.sky[1]),Ne.addColorStop(1,r.sky[1]),C.fillStyle=Ne,C.fillRect(0,0,Ie,we)}),p.fog.color.set(r.sky[1]),h.color.set(r.amb[0]),h.groundColor.set(r.amb[1]),h.intensity=r.amb[2],v.color.set(r.sun[0]),v.intensity=r.sun[1],d=r.sun[2],y.material.color.set(r.fall[0]),_r.forEach((C,Ie)=>{L[C]&&(p.remove(L[C]),gc(L[C]));let we=oc(C,r.skins?parseInt(r.skins[Ie%r.skins.length].slice(1),16):tu[Ie],r.skins?1511951:[1511951,1511951,6965808,2759700][Ie]);we.scale.multiplyScalar(hu),we.visible=!1,we.userData.s=we.scale.x,L[C]=we,p.add(we)})}let b=D=>_c(512,200,C=>{C.fillStyle="#0f5c3b",C.fillRect(0,0,512,200),C.strokeStyle="#f5f2ea",C.lineWidth=12,C.strokeRect(12,12,488,176),C.fillStyle="#ffffff",C.textAlign="center",C.textBaseline="middle";let Ie=104;do C.font=`800 ${Ie}px Montserrat, sans-serif`,Ie-=4;while(C.measureText(D).width>440);C.fillText(D,256,106)}),S={},L={};kn.forEach(D=>{let C=oc(D);C.scale.multiplyScalar(hu),C.visible=!1,p.add(C),S[D]=C});let W={},G=D=>{W[D]=W[D]||Yt(m_[D]());let C=new lt(W[D],jn);return C.castShadow=!0,C},J=new Lt({roughness:.6,map:_c(1024,128*Mr.length,D=>Mr.forEach((C,Ie)=>{D.fillStyle=C[3],D.fillRect(0,Ie*128,1024,128),D.fillStyle=C[4],D.fillRect(0,Ie*128+6,1024,5),D.fillRect(0,Ie*128+117,1024,5),D.textAlign="center",D.textBaseline="middle";let we=C[5]?[C[5],C[0]]:C[0].length>8&&C[0].includes(" ")?[C[0].slice(0,C[0].lastIndexOf(" ")),C[0].slice(C[0].lastIndexOf(" ")+1)]:[C[0]];we.forEach((Ne,Xe)=>{let xt=we.length>1?52:78;do D.font=`800 ${xt}px Montserrat, sans-serif`,xt-=3;while(D.measureText(Ne).width>300);for(let Tt of[0,256,512,768,1024].filter((V,Je)=>Je%2))D.fillText(Ne,Tt,Ie*128+(we.length>1?39+Xe*50:67))})}))}),re={},Q=D=>{if(!re[D]){let[Ie,we]=g_(Mr[D]),Ne=we.attributes.uv;for(let Xe=0;Xe<Ne.count;Xe++)Ne.setY(Xe,1-(D+1-Ne.getY(Xe))/Mr.length);re[D]=[Yt(Ie),we]}let C=new lt(re[D][0],jn);return C.castShadow=!0,C.add(new lt(re[D][1],J)),C},pe={};kn.forEach(D=>{let C=G(D);C.visible=!1,p.add(C),pe[D]=C});let j=new Nt;{let D=new Rn(.3,10,8);D.scale(1,.3,.6);let C=new Lt({color:6270524,roughness:.7}),Ie=new Lt({color:10212958,roughness:.7});for(let we=0;we<16;we++){let Ne=new lt(D,we%2?C:Ie),Xe=we/16*Math.PI*2;Ne.position.set(Math.cos(Xe)*1.35,1.1+Math.sin(Xe*3)*.65,Math.sin(Xe)*1.35),Ne.rotation.set(Xe,Xe*2,0),j.add(Ne)}j.visible=!1,p.add(j)}let me=new Ii(new on(.05,.05,3),new yn({color:16775146,transparent:!0,opacity:.75}),26);me.visible=!1,me.frustumCulled=!1,p.add(me);let Ce=new pt,fe=null;try{fe=localStorage.getItem("cc27-dash-who")}catch{}Hn[fe]||(fe="bruce");let He="pick",Me=null,te=new Nt,ie=0,Fe=0,ve=0,z=!1,O=!1;p.add(te);let $=null,ne=!0,N=null,Y="",P=0;try{ne=localStorage.getItem("cc27-dash-sound")!=="0"}catch{}let ge=()=>{if(!(!ne||z))try{$=$||new(window.AudioContext||window.webkitAudioContext),$.resume(),Y!==s&&(N&&N.stop(),N=nu($,s),Y=s,ye())}catch{}},K=()=>{N&&N.stop(),N=null,Y=""},ye=()=>{N&&N.level(...He==="run"?[.5,.6]:He==="end"?[.28,.5]:[.34,.8])},ce=(D,C=.09,Ie="triangle",we=.12,Ne)=>{if(ne)try{$=$||new(window.AudioContext||window.webkitAudioContext),$.resume();let Xe=$.createOscillator(),xt=$.createGain(),Tt=$.currentTime;Xe.type=Ie,Xe.frequency.setValueAtTime(D,Tt),Ne&&Xe.frequency.exponentialRampToValueAtTime(Ne,Tt+C),xt.gain.setValueAtTime(we,Tt),xt.gain.exponentialRampToValueAtTime(.001,Tt+C),Xe.connect(xt).connect($.destination),Xe.start(Tt),Xe.stop(Tt+C)}catch{}},Le=(D,C)=>{let Ie=a(".d3-toast");Ie.hidden=!0,Ie.offsetWidth,Ie.textContent=D,Ie.classList.toggle("is-bad",!!C),Ie.hidden=!1,clearTimeout(Le.t),Le.t=setTimeout(()=>{Ie.hidden=!0},C?700:1300)};function Re(){te.traverse(D=>{D.userData.own&&(D.geometry.dispose(),D.material.map.dispose(),D.material.dispose())}),te.clear()}function I(){Re();let D=[],C=[],Ie=[],we=[],Ne=(U,he,de=.95)=>{let be=G(fe);be.scale.setScalar(.82),be.position.set(U*qt,de,-he),be.visible=!1,te.add(be),D.push({m:be,l:U,s:he,y:de,on:1})},Xe=(U,he,de)=>{let be=new lt(rs(f[U]),jn);be.castShadow=be.receiveShadow=!0,be.position.set(he*qt,0,-de),be.visible=!1,te.add(be),C.push({m:be,k:U,l:he,s:de,low:!!r.things[U].low,over:U==="over",on:1,v:null})},xt=(U,he,de=4)=>{for(let be=0;be<de;be++)Ne(U,he+(be-(de-1)/2)*1.9)},Tt=(U,he)=>{for(let de=-1;de<=1;de++)Ne(U,he+de*2.1,2.45-de*de*.55)},V=r.staff?kn.filter(U=>U!==fe).sort(()=>ln()-.5):_r,Je=(r.staff?[.16,.5,.82]:[.14,.47,.74,.88]).map(U=>Math.round(U*Ee)),A=[.32,.65].map(U=>Math.round(U*Ee)),F=0;V.forEach((U,he)=>Ie.push({n:U,o:S[U]||L[U],l:rs([-1,1]),s:Je[he],on:1,t:0,side:he%2?-1:1,back:1.2+Math.floor(he/2)*2.2})),Ie.forEach(U=>xt(U.l,U.s-7,3)),r.verses.forEach((U,he)=>{let de=A[he],be=new lt(Yt([...[-1.5,-.5,.5,1.5].map(Ge=>le(.09,.09,5.2,Ge*qt,2.6,0,"#f5f2ea")),H(qt*3+.4,.16,.16,0,5.2,0,"#f5f2ea")]),jn);be.position.z=-de,be.userData.own=0,te.add(be);let Oe=U[1].map((Ge,qe)=>{let Se=new lt(new Qt(qt-.24,.84),new yn({map:b(Ge),fog:!1}));return Se.position.set((qe-1)*qt,4.66,-de+.05),Se.userData.own=1,te.add(Se),Se});we.push({s:de,v:U,ms:Oe,frame:be,on:1})});for(let U=34;U<Ee-34;){let he=U/Ee;if(Je.some(Se=>Math.abs(Se-U)<15)||A.some(Se=>U>Se-52&&U<Se+14)){U+=5;continue}let de=rs([-1,0,1]),be=[-1,0,1].filter(Se=>Se!==de),Oe=()=>rs(r.tall),Ge=()=>rs(r.low),qe=ln();if(qe<.2)ln()<.45?(Xe("over",F,U),xt(F,U,3)):(Xe(Ge(),F,U),Tt(F,U)),ln()<he&&Xe(Oe(),rs([-1,0,1].filter(Se=>Se!==F)),U);else if(qe<.55)be.forEach(Se=>ln()<.55+he*.4&&Xe(ln()<.7?Oe():Ge(),Se,U)),xt(de,U),F=de;else if(qe<.75){let Se=ln()<.45;[-1,0,1].forEach(ct=>Xe(Se?"over":Ge(),ct,U)),Se?xt(de,U,3):Tt(de,U),F=de}else qe<.9?(Xe(Oe(),be[0],U),Xe(Ge(),be[1],U),xt(de,U,3),Tt(be[1],U)):xt(de,U,5);U+=Bt(21,17.5,he)+ln()*3}let q=[],Z=[...xc[s],...mu.slice().sort(()=>ln()-.5).slice(0,7-xc[s].length)].sort(()=>ln()-.5);Z.forEach((U,he)=>{let de=50+(Ee-130)*he/Z.length;for(let be=0;be<40;be++){let Oe=de+ln()*(Ee-130)/Z.length,Ge=rs([-1,0,1]);if(C.some(Se=>Se.l===Ge&&Math.abs(Se.s-Oe)<6)||D.some(Se=>Se.l===Ge&&Math.abs(Se.s-Oe)<2.6)||Ie.some(Se=>Math.abs(Se.s-Oe)<4)||we.some(Se=>Math.abs(Se.s-Oe)<5))continue;let qe=Q(Mr.indexOf(U));qe.position.set(Ge*qt,1,-Oe),qe.visible=!1,te.add(qe),q.push({m:qe,l:Ge,s:Oe,n:U[0],on:1});break}}),Me={drinks:q,sips:0,zip:0,s:0,lane:0,x:0,y:0,vy:0,v:0,t:0,pts:0,food:0,fill:0,pw:0,powers:0,met:0,right:0,bumps:0,joined:0,slow:0,sl:0,duck:0,halt:!1,spin:0,squash:0,items:D,blocks:C,meets:Ie,gates:we,done:!1}}let T=D=>{let C=a(".d3-hint");C.textContent=D,C.classList.toggle("is-gone",!D)};function X(){I(),He="run",Fe=e?1:0,ie=0,kn.forEach(D=>{S[D].visible=D===fe,S[D].rotation.set(0,Math.PI,0),pe[D].visible=!1}),_r.forEach(D=>{L[D].visible=!1}),Me.meets.forEach(D=>{D.o.position.set(D.l*(qt+.9),0,-D.s),D.o.rotation.set(0,D.l*-.45,0)}),a(".d3-ask").hidden=!0,a(".sd-pick").hidden=a(".d3-end").hidden=!0,a(".d3-steer").hidden=a(".d3-score").hidden=a(".sd-meter").hidden=!1,T("Swipe left or right to switch lanes, up to jump, down to slide."),j.visible=me.visible=!1,Ve(),ae(),ce(520,.12),ge(),ye(),Be(),t.focus({preventScroll:!0})}let se=()=>{let D=r.clock,C=D[1]+Math.floor(Me.t/Ha*12);return C<60?D[0]+":"+C:D[0]+1+":"+String(C-60).padStart(2,"0")},ue="",ae=()=>{let D=Me.pts+se();if(D===ue)return;ue=D,a(".d3-pts b").textContent=Math.round(Me.pts).toLocaleString("en-US");let C=a(".d3-pts span");C.textContent=se()+" "+r.clock[2],C.classList.toggle("is-late",Me.t>Ha)},Ve=()=>{let D=Hn[fe];a(".sd-meter p").textContent=Me.pw>0?D.power:`${D.food} ${Me.fill} of ${ka}`,a(".sd-meter i").style.transform=`scaleX(${Me.pw>0?Me.pw/uu:Me.fill/ka})`,a(".sd-meter").classList.toggle("is-on",Me.pw>0)};function Te(D){if(!(He!=="run"||!Me||Me.done)){if(D==="stop"){Me.halt=!Me.halt,Be(),ce(Me.halt?300:520,.1),Me.halt&&Le("Stopped. The clock is still running");return}if(D==="slide"){if(fe==="olivia"&&Me.pw>0)return;Me.y>.02&&(Me.vy=Math.min(Me.vy,-20)),Me.sl=.8,Me.slid||(Me.slid=1,T("")),ce(360,.18,"sine",.1,170);return}if(D==="jump")Me.sl=0,Me.y<=.02&&Me.vy<=0&&!(fe==="olivia"&&Me.pw>0)&&(Me.vy=11.8,ce(300,.16,"sine",.12,620));else{let C=yr(Me.lane+(D==="left"?-1:1),-1,1);C!==Me.lane&&(Me.lane=C,ce(420,.05))}Me.s>25&&T("")}}let Be=()=>{let D=a(".sd-halt"),C=!!(Me&&Me.halt);D.textContent=C?"Go":"Stop",D.setAttribute("aria-pressed",C)};function st(D){let C=Me,Ie=S[fe],we=C.pw>0;C.t+=D,C.slow=Math.max(0,C.slow-D),C.sl=Math.max(0,C.sl-D),C.duck=Bt(C.duck,C.sl>0&&C.y<.4?1:0,1-Math.exp(-D*18));let Ne=C.halt?0:(C.slow>0?7:Bt(14.5,19,C.s/Ee))*(we?fe==="bruce"?1.75:1.12:C.zip>0?1.3:1);if(C.v=Bt(C.v,Ne,1-Math.exp(-D*(C.halt?9:C.slow>0?12:3.2))),C.s+=C.v*D,C.x=Bt(C.x,C.lane*qt,1-Math.exp(-D*13)),we&&fe==="olivia"){let V=C.pw>.7?2.9:0;C.y=Bt(C.y,V,1-Math.exp(-D*6)),C.vy=0,C.spin+=D*(e?0:5.5)}else(C.y>0||C.vy>0)&&(C.vy-=31*D,C.y=Math.max(0,C.y+C.vy*D),C.y||(C.vy=0,C.squash=1,N&&N.land())),C.spin=Bt(C.spin,0,.2);we&&(C.pw-=D,C.pw<=0&&(C.pw=0,C.slow=0,j.visible=me.visible=!1,fe==="olivia"&&(C.y=Math.max(0,C.y)),C.safe=.8),Ve()),C.safe=Math.max(0,(C.safe||0)-D);for(let V of C.items){if(!V.on)continue;let Je=V.s-C.s;if(V.m.visible=Je<95&&Je>-4,!V.m.visible)continue;V.m.rotation.y=ie*2.4+V.s;let A=we&&fe==="ashleigh"&&Je<17,F=we&&fe==="olivia";if(A){let q=1-Math.exp(-D*9);V.m.position.x=Bt(V.m.position.x,C.x,q),V.m.position.z=Bt(V.m.position.z,-C.s,q),V.m.position.y=Bt(V.m.position.y,1,q)}else V.m.position.y=V.y+(F?2.6:0)+(e?0:Math.sin(ie*3+V.s)*.07);Math.abs(V.m.position.z+C.s)<1.1&&Math.abs(V.m.position.x-C.x)<1.05&&Math.abs(V.m.position.y-C.y-1)<1.35&&(V.on=0,V.m.visible=!1,C.food++,C.pts+=we?100:50,ce(640+C.fill*40,.08),we||(C.fill++,C.fill>=ka&&(C.fill=0,C.pw=uu,C.powers++,Le(Hn[fe].power+"!"),ce(440,.35,"sawtooth",.08,1320),j.visible=fe==="caleb",me.visible=fe==="bruce"&&!e)),Ve())}C.zip=Math.max(0,C.zip-D);for(let V of C.drinks){if(!V.on)continue;let Je=V.s-C.s;V.m.visible=Je<95&&Je>-4,V.m.visible&&(V.m.rotation.y=ie*1.6+V.s,V.m.position.y=1+(we&&fe==="olivia"?2.6:0)+(e?0:Math.sin(ie*3+V.s)*.07),Math.abs(Je)<1.1&&Math.abs(V.l*qt-C.x)<1.05&&Math.abs(V.m.position.y-C.y-1)<1.35&&(V.on=0,V.m.visible=!1,C.sips++,C.pts+=100,C.zip=1.6,Le(V.n+"! Quick boost"),N&&N.sip(),ce(700,.22,"triangle",.12,1250)))}for(let V of C.blocks){let Je=V.s-C.s;if(V.v){V.v.y-=22*D,V.m.position.addScaledVector(V.v,D),V.join||(V.m.rotation.x+=D*5,V.m.rotation.z+=D*V.v.x*.6),V.m.visible=V.m.position.y>-4;continue}if(V.join){let A=1-Math.exp(-D*4);V.m.position.x=Bt(V.m.position.x,C.x+V.dx,A),V.m.position.z=Bt(V.m.position.z,-C.s+V.dz,A),V.m.position.y=Math.abs(Math.sin(ie*9+V.s))*.22,V.m.visible=!0,we||(V.join=0,V.on=0,V.v=new Vn(0,0,0),V.m.position.y=0,V.m.visible=!1);continue}if(V.m.visible=Je<170&&Je>-6,V.over&&!C.slid&&V.on===1&&Je<38&&Je>0&&V.l===C.lane&&T("Swipe down to slide under it."),!(!V.on||Math.abs(Je)>.95||Math.abs(V.l*qt-C.x)>1.45)){if(we&&fe==="ashleigh"&&V.k==="crowd"){V.on=0,V.join=1,V.m.castShadow=!1,V.dx=(C.joined%2?1:-1)*1.2,V.dz=1.7+C.joined%3*1.3,C.joined++,C.pts+=150,ce(780,.12),Le("They\u2019re coming with you");continue}if(we&&fe!=="olivia"){V.on=0,V.v=new Vn((V.l*qt-C.x)*3+(ln()-.5)*12,9+ln()*4,-C.v*1.3),C.pts+=100,ce(150,.16,"square",.08,60);continue}if(V.over&&C.sl>0&&C.y<.4||C.y>(V.low?.75:2.35)){V.on===1&&(V.on=2,C.pts+=25);continue}C.safe>0||C.slow>0||(V.on=0,V.v=new Vn((ln()-.5)*5,5,-5),V.k==="crowd"&&(V.v=null),C.slow=.75,C.t+=2,C.bumps++,N&&N.crash(),C.safe=1.3,C.v=3,Le(V.k==="crowd"?"Excuse me! Lost time":"Oof! Lost time",1),ce(130,.25,"square",.1,55),navigator.vibrate&&navigator.vibrate(60))}}for(let V of C.meets){let Je=V.o,A=V.s-C.s;if(V.run){V.run+=D;let F=1-Math.exp(-D*3);Je.position.x=Bt(Je.position.x,V.side*(qt*1.5+.85),F),Je.position.z=-C.s+Math.min(V.back,V.run*4-1),Je.rotation.y=Bt(Je.rotation.y,Math.PI,F),Je.pose(ie+V.back,{run:1});continue}Je.visible=A<130&&A>-8,Je.visible&&(Je.pose(ie,{wave:1}),V.on&&Math.abs(A)<1.2&&(V.on=0,C.lane===V.l&&(C.met++,C.pts+=250,Le(r.friend(Hn[V.n]&&Hn[V.n].name)),ce(880,.2,"triangle",.14,1320),N&&N.cheer(),r.staff?V.t=1:V.run=.01)),Je.position.y=V.t>0?Math.abs(Math.sin((V.t-=D)*6))*.5:0)}for(let V of C.gates){let Je=V.s-C.s,A=Je<170&&Je>-5;if(V.frame.visible=A,V.ms.forEach(F=>{F.visible=A}),!V.on){V.ask&&Je<-16&&(V.ask=0,a(".d3-ask").hidden=!0);continue}if(Je<78&&!V.ask){V.ask=1;let F=a(".d3-ask");F.classList.remove("is-no"),F.querySelector("h2").textContent=V.v[0],F.querySelectorAll("p").forEach((q,Z)=>{q.textContent=V.v[1][Z],q.className=""}),F.hidden=!1,ce(520,.15)}if(V.ask&&a(".d3-ask").querySelectorAll("p").forEach((F,q)=>F.classList.toggle("is-on",q===C.lane+1)),Je<0){V.on=0;let F=C.lane+1===V.v[2],q=a(".d3-ask");q.querySelector("h2").textContent=V.v[0].replace("___",V.v[1][V.v[2]])+(/[.?!\u201d]$/.test(V.v[0])?" ":". ")+V.v[3],q.querySelectorAll("p").forEach((Z,U)=>{Z.className=U===V.v[2]?"is-ok":"is-off"}),q.classList.toggle("is-no",!F),F?(C.right++,C.pts+=500,Le("Yes! +500"),ce(784,.3,"triangle",.14,1568)):ce(220,.25)}}Ie.position.set(C.x,C.y,-C.s);let Xe=C.y>.05;Ie.rotation.y=Math.PI-(C.lane*qt-C.x)*.22+C.spin,Ie.rotation.z=(C.lane*qt-C.x)*-.07,C.ph=(C.ph||0)+D*yr(C.v/16,.6,1.35),Ie.pose(C.ph,{run:yr(C.v/7,0,1)}),C.squash=Math.max(0,C.squash-D*6);let xt=1+C.squash*.1,Tt=Ie.userData.s;if(Ie.scale.set(Tt*xt*(1+C.duck*.1),Tt*(1-C.squash*.14)*(1-C.duck*.46),Tt*xt*(1+C.duck*.1)),C.slow>0?Ie.rotation.x=Math.sin(C.slow*12)*.12:Ie.rotation.x=(Xe?.06:0)+C.duck*.34,j.visible&&(j.position.set(C.x,C.y,-C.s),j.rotation.y=ie*(e?1:5)),me.visible){for(let V=0;V<26;V++){let Je=V*2.4,A=2+V%5*.5;Ce.makeTranslation(C.x*.7+Math.cos(Je)*A,1.8+Math.sin(Je)*A*.8,-C.s+5-((V*3.7+ie*-60)%28+28)%28),me.setMatrixAt(V,Ce)}me.instanceMatrix.needsUpdate=!0}C.s>45&&!C.blocks.some(V=>V.over&&!C.slid&&V.on===1&&V.l===C.lane&&V.s>C.s&&V.s-C.s<38)&&T(""),ae(),C.s>=Ee&&_e()}function _e(){let D=Me;D.done=!0,He="end",ye(),N&&(N.cheer(!0),N.bells()),ve=0;let C=Math.max(0,Math.round(Ha-D.t)),Ie=D.t>Ha,we=C*30;D.pts=Math.round(D.pts+we),j.visible=me.visible=!1,D.blocks.forEach(V=>{V.m.visible=!1}),D.items.forEach(V=>{V.m.visible=!1}),a(".d3-ask").hidden=!0,D.gates.forEach(V=>{V.frame.visible=!1,V.ms.forEach(Je=>{Je.visible=!1})}),D.meets.forEach((V,Je)=>{r.staff||(V.o.visible=!!V.run,V.o.rotation.set(0,0,0),V.o.position.set([-2,2,-.7,.7][Je],1.25,-Ee-4.6))});let Ne=kn.filter(V=>V!==fe);Ne.splice(1,0,fe),Ne.forEach((V,Je)=>{let A=S[V];A.visible=!0,A.scale.setScalar(A.userData.s),A.rotation.set(0,(1.5-Je)*.12,0),A.position.set((Je-1.5)*1.22,0,-Ee-2.4-(Je%3?0:.35))}),a(".d3-steer").hidden=a(".d3-score").hidden=a(".sd-meter").hidden=!0,T("");let Xe=0,xt="cc27-dash-best-"+fe+"-"+s;try{Xe=+localStorage.getItem(xt)||0,D.pts>Xe&&localStorage.setItem(xt,D.pts)}catch{}a("#sdendh").textContent=Ie?r.late:r.made,a(".d3-big b").textContent=D.pts.toLocaleString("en-US"),a(".d3-best").textContent=D.pts>Xe?Xe?`Your best yet here as ${Hn[fe].name}.`:`That\u2019s the score to beat here as ${Hn[fe].name}.`:`Your best here as ${Hn[fe].name} is ${Xe.toLocaleString("en-US")}.`;let Tt=Hn[fe];a(".d3-end ul").innerHTML=[["Got there at",se()+" "+r.clock[2]],[r.friends,D.met+" of "+D.meets.length],["Verses",D.right+" of 2"],[Tt.food,D.food],["Drinks",D.sips+" of "+D.drinks.length],["Bumps",D.bumps]].map(V=>`<li>${V[0]}<b>${V[1]}</b></li>`).join(""),ce(523,.2),setTimeout(()=>!z&&ce(784,.35),180),setTimeout(()=>{z||He!=="end"||(a(".d3-end").hidden=!1,a("#sdendh").focus({preventScroll:!0}))},e?200:900)}let ze=(D,C,Ie)=>t.querySelectorAll(D+" button").forEach(we=>{let Ne=we.dataset.v===C;we.setAttribute("aria-checked",Ne),we.tabIndex=Ne?0:-1,Ne&&Ie&&we.focus()}),Ze=()=>{let D=Hn[fe];a(".sd-line").innerHTML=`${r.goal} <b>${D.fav} ${D.name}\u2019s favorite food.</b> Grab ${ka} ${D.many} for ${D.power}: ${D.does[0].toLowerCase()+D.does.slice(1)}`,a(".sd-go").textContent=`Run as ${D.name}`};function $e(D,C){fe=D;try{localStorage.setItem("cc27-dash-who",D)}catch{}ze(".sd-people",D,C),Ze(),kn.forEach(Ie=>{S[Ie].visible=pe[Ie].visible=Ie===D}),ie=0}function ke(D,C){(D!==s||!_)&&R(D),ze(".sd-where",D,C),Ze(),ie=0}function at(){He="pick",ye(),Re(),Me=null,_r.forEach(D=>{L[D]&&(L[D].visible=!1)}),me.visible=j.visible=!1,kn.forEach(D=>{let C=S[D];C.scale.setScalar(C.userData.s),C.position.set(0,0,-6),C.rotation.set(0,0,0)}),a(".d3-end").hidden=a(".d3-steer").hidden=a(".d3-score").hidden=a(".sd-meter").hidden=!0,a(".sd-pick").hidden=!1,T(""),ke(s),$e(fe)}kn.forEach(D=>{S[D].userData.s=S[D].scale.x;let C=document.createElement("button");C.type="button",C.className="d3-btn",C.dataset.v=D,C.setAttribute("role","radio"),C.textContent=Hn[D].name,a(".sd-people").appendChild(C)}),i.forEach(D=>{let C=document.createElement("button");C.type="button",C.className="d3-btn",C.dataset.v=D,C.setAttribute("role","radio"),C.innerHTML=`<svg viewBox="0 0 30 20" width="30" height="20" role="img" aria-label="${pu[D][0]}">${pu[D][1]}</svg><span>${ss[D].name}</span>`,a(".sd-where").appendChild(C)});let Qe=new Vn,mt=new Vn,k=1,Ae=1,ee=new Vn,oe=()=>Ae>k;function De(){k=t.clientWidth,Ae=t.clientHeight,l.setPixelRatio(c),l.setSize(k,Ae,!1),m.aspect=k/Ae,m.fov=oe()?62:48,m.updateProjectionMatrix()}function Ue(D){ie+=D;let C=0;if(He==="pick"){let we=S[fe];we.pose(ie,{wave:ie<2.2?Math.min(1,ie*4)*Math.min(1,(2.2-ie)*4):0}),we.rotation.y=e?.1:Math.sin(ie*.7)*.3;let Ne=pe[fe];Ne.position.set(-1.05,1.55+(e?0:Math.sin(ie*2)*.08),-5.6),Ne.rotation.y=e?.4:ie*1.2,Ne.scale.setScalar(.85);let Xe=a(".sd-pick").offsetHeight/Ae;oe()?(m.position.set(0,1.75,-.9+Xe*1.2),Qe.set(0,1.35,-6),C=Xe/2-.04):(m.position.set(0,1.7,-.9),Qe.set(0,1.2,-6),C=0)}if(He==="run"&&(st(D),He==="run")){Fe=Math.min(1,Fe+D/1.5);let we=Fe*Fe*(3-2*Fe),Ne=(1-we)*Math.PI,Xe=Bt(4.6,oe()?7.4:7,we);mt.set(Me.x*.62*we+Math.sin(Ne)*Xe,Bt(1.8,4.7,we)+Me.y*.25,-Me.s+Math.cos(Ne)*Xe),ee.set(Me.x*.68,Bt(1.4,1.55,we)+Me.y*.25,-Me.s-6*we),m.position.copy(mt),Qe.copy(ee),Me.slow>.4&&!e&&(m.position.x+=Math.sin(ie*60)*.06),m.fov=Bt(m.fov,(oe()?62:48)+(Me.pw>0&&fe==="bruce"&&!e?12:0),.08),m.updateProjectionMatrix()}if(He==="end"){ve+=D;let we=e?1:yr(ve/1.1,0,1),Ne=we*we*(3-2*we);kn.forEach((xt,Tt)=>{S[xt].pose(ie+Tt*.4,{wave:1}),S[xt].position.y=xt===fe&&!e?Math.abs(Math.sin(ie*5))*.35:0}),m.position.set(0,Bt(4.6,1.9,Ne),-Ee+Bt(9,oe()?6.4:5.4,Ne)),Qe.set(0,1.5,-Ee-2.4);let Xe=a(".d3-end");C=oe()?.3*Ne:0,oe()||(Qe.x=m.position.x=1.6*Ne),m.fov=oe()?62:48,m.updateProjectionMatrix()}m.lookAt(Qe),C?m.setViewOffset(k,Ae,0,C*Ae,k,Ae):m.clearViewOffset();let Ie=He==="run"?-Me.s:He==="end"?-Ee-2:-6;if(v.target.position.set(0,0,Ie-5),v.position.set(d,20,Ie+9),_.userData.water&&!e&&(_.userData.water.material.map.offset.y=ie*.012),N&&(N.pump(),He==="run"&&D&&Me.y<.05&&!Me.halt)){let we=Math.floor(Me.s/2.6);we!==P&&(P=we,N.step(we%2))}if(_.userData.anim.forEach(we=>we(e?0:ie,m.position.z)),_.children.forEach(we=>{let Ne=we.userData.z;Ne&&(we.visible=Ne[1]>m.position.z-262&&Ne[0]<m.position.z+12)}),y.visible){let we=r.fall[1];for(let Ne=0;Ne<x;Ne++){let Xe=Ne*7.31%9,xt=Ne*5.77%22-11,Tt=m.position.z-4-((Ne*3.9-m.position.z)%46+46)%46,V=9-(Xe+ie*(.9+Ne%5*.16))%9;w.set(ie*1.3+Ne,Ne,ie+Ne*2),Ce.compose(E.set(xt+Math.sin(ie+Ne)*.5,V,Tt),g.setFromEuler(w),M.setScalar(we*(1+Ne%3*.4))),y.setMatrixAt(Ne,Ce)}y.instanceMatrix.needsUpdate=!0}l.render(p,m)}let Ke=0,Mt=0,Ut=0,ut=D=>{if(Ke=requestAnimationFrame(ut),O){Mt=D;return}let C=(D-Mt)/1e3;Mt=D,C>.034&&C<.3&&He==="run"&&c>.8?++Ut>40&&(Ut=0,c=Math.max(.8,c*.8),De()):Ut&&(Ut-=.5),Ue(yr(C,0,.05))},cn=[],_t=(D,C,Ie,we)=>{D.addEventListener(C,Ie,we),cn.push(()=>D.removeEventListener(C,Ie,we))};function as(){z||(z=!0,cancelAnimationFrame(Ke),clearTimeout(Le.t),cn.forEach(D=>D()),K(),$&&$.close(),p.traverse(D=>{D.geometry&&D.geometry.dispose(),[].concat(D.material||[]).forEach(C=>{C.map&&C.map.dispose(),C.dispose()})}),p.background&&p.background.dispose(),Object.values(f).flat().concat(Object.values(W),Object.values(re).flat()).forEach(D=>D.dispose()),l.dispose(),l.forceContextLoss(),t.remove(),document.body.style.overflow=u,n.onClose&&n.onClose())}_t(window,"resize",De),_t(a(".d3-exit"),"click",()=>n.back?n.back():as()),_t(a(".sd-go"),"click",X),_t(a(".d3-again"),"click",X),_t(a(".d3-look"),"click",()=>{at(),a(".sd-people [aria-checked=true]").focus({preventScroll:!0})}),[[".sd-people",kn,$e,()=>fe],[".sd-where",i,ke,()=>s]].forEach(([D,C,Ie,we])=>{_t(a(D),"click",Ne=>{let Xe=Ne.target.closest("button");Xe&&(Ie(Xe.dataset.v),ce(560,.08))}),_t(a(D),"keydown",Ne=>{let Xe={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[Ne.key];Xe&&(Ne.preventDefault(),Ne.stopPropagation(),Ie(C[(C.indexOf(we())+Xe+C.length)%C.length],!0))})}),t.querySelectorAll("[data-go]").forEach(D=>{_t(D,"pointerdown",C=>{C.preventDefault(),Te(D.dataset.go)}),_t(D,"click",C=>{C.detail||Te(D.dataset.go)})});let Kn=null;_t(o,"pointerdown",D=>{Kn={x:D.clientX,y:D.clientY}}),_t(o,"pointermove",D=>{if(!Kn)return;let C=D.clientX-Kn.x,Ie=D.clientY-Kn.y;Math.max(Math.abs(C),Math.abs(Ie))<26||(Math.abs(C)>Math.abs(Ie)?Te(C<0?"left":"right"):Te(Ie<0?"jump":"slide"),Kn=null)}),_t(window,"pointerup",()=>{Kn=null}),_t(t,"keydown",D=>{let C={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right",ArrowUp:"jump",w:"jump"," ":"jump",ArrowDown:"slide",s:"slide",x:"stop",Enter:"stop"}[D.key];if(D.key==="Escape")return D.preventDefault(),n.back?n.back():as();if(C&&He==="run"&&!((D.key===" "||D.key==="Enter")&&D.target.closest("button"))&&(D.preventDefault(),D.repeat||Te(C)),D.key==="Tab"){let Ie=[...t.querySelectorAll("button")].filter(Ne=>Ne.offsetParent&&Ne.tabIndex>=0),we=Ie.indexOf(document.activeElement);(D.shiftKey?we<=0:we===Ie.length-1)&&(D.preventDefault(),Ie[D.shiftKey?Ie.length-1:0].focus())}}),_t(document,"visibilitychange",()=>{O=document.hidden,$&&(document.hidden?$.suspend():ne&&$.resume())});let In=a(".d3-sound"),os=()=>{In.textContent=ne?"Sound on":"Sound off",In.setAttribute("aria-pressed",ne)};return os(),_t(In,"click",()=>{ne=!ne;try{localStorage.setItem("cc27-dash-sound",ne?1:0)}catch{}os(),ne?ge():K(),ce(660,.15)}),_t(t,"pointerdown",D=>{D.target.closest(".d3-sound")||ge()}),_t(t,"click",D=>{D.target.closest(".d3-sound")||ge()}),_t(t,"keydown",ge),De(),at(),a(".sd-pick h2").focus({preventScroll:!0}),Ke=requestAnimationFrame(D=>{Mt=D,ut(D)}),{close:as,isReading:()=>!1,closePanel(){},get g(){return Me},get mode(){return He},get place(){return _},go:Te,info:l.info,hold(D){O=D},tick(D,C=1/60,Ie){for(let we=0;we<D&&He==="run"&&!(Ie&&Ie(Me,Te)===!0);we++)ie+=C,st(C);Fe=1,Ue(0)}}}return bu(v_);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
