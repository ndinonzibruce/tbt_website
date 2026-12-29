var CC27Dash=(()=>{var Xa=Object.defineProperty;var Tu=Object.getOwnPropertyDescriptor;var Au=Object.getOwnPropertyNames;var Ru=Object.prototype.hasOwnProperty;var Cu=(n,e)=>{for(var t in e)Xa(n,t,{get:e[t],enumerable:!0})},Iu=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Au(e))!Ru.call(n,s)&&s!==t&&Xa(n,s,{get:()=>e[s],enumerable:!(i=Tu(e,s))||i.enumerable});return n};var Pu=n=>Iu(Xa({},"__esModule",{value:!0}),n);var I_={};Cu(I_,{open:()=>C_});var Lu=0,Sc=1,Du=2;var Lh=1,Yl=2,ti=3,qn=0,on=1,Et=2,bi=0,Ts=1,Ec=2,wc=3,Tc=4,Uu=5,Hi=100,Nu=101,Fu=102,Ou=103,Bu=104,zu=200,ku=201,Hu=202,Vu=203,wo=204,To=205,Gu=206,Wu=207,Xu=208,qu=209,Yu=210,Zu=211,$u=212,Ju=213,Qu=214,Ao=0,Ro=1,Co=2,Is=3,Io=4,Po=5,Lo=6,Do=7,Zl=0,ju=1,Ku=2,Xn=0,ef=1,tf=2,nf=3,sf=4,rf=5,af=6,of=7;var Dh=300,Ps=301,Ls=302,Uo=303,No=304,Ia=306,ri=1e3,Wi=1001,Fo=1002,gn=1003,lf=1004;var Tr=1005;var Gn=1006,qa=1007;var Xi=1008;var ai=1009,Uh=1010,Nh=1011,lr=1012,$l=1013,qi=1014,Wn=1015,_r=1016,Jl=1017,Ql=1018,Ds=1020,Fh=35902,Oh=1021,Bh=1022,Un=1023,zh=1024,kh=1025,As=1026,Us=1027,jl=1028,Kl=1029,Hh=1030,ec=1031;var tc=1033,jr=33776,Kr=33777,ea=33778,ta=33779,Oo=35840,Bo=35841,zo=35842,ko=35843,Ho=36196,Vo=37492,Go=37496,Wo=37808,Xo=37809,qo=37810,Yo=37811,Zo=37812,$o=37813,Jo=37814,Qo=37815,jo=37816,Ko=37817,el=37818,tl=37819,nl=37820,il=37821,na=36492,sl=36494,rl=36495,Vh=36283,al=36284,ol=36285,ll=36286;var ia=2300,cl=2301,Ya=2302,Ac=2400,Rc=2401,Cc=2402;var cf=3200,hf=3201;var nc=0,uf=1,Mi="",Ft="srgb",Os="srgb-linear",Pa="linear",_t="srgb";var ls=7680;var Ic=519,ff=512,df=513,pf=514,Gh=515,mf=516,gf=517,_f=518,xf=519,Pc=35044;var Lc="300 es",ii=2e3,sa=2001,Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=1234567,ir=Math.PI/180,cr=180/Math.PI;function Ki(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function Ht(n,e,t){return Math.max(e,Math.min(t,n))}function ic(n,e){return(n%e+e)%e}function vf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function yf(n,e,t){return n!==e?(t-n)/(e-n):0}function sr(n,e,t){return(1-t)*n+t*e}function Mf(n,e,t,i){return sr(n,e,1-Math.exp(-t*i))}function bf(n,e=1){return e-Math.abs(ic(n,e*2)-e)}function Sf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ef(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function wf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Tf(n,e){return n+Math.random()*(e-n)}function Af(n){return n*(.5-Math.random())}function Rf(n){n!==void 0&&(Dc=n);let e=Dc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cf(n){return n*ir}function If(n){return n*cr}function Pf(n){return(n&n-1)===0&&n!==0}function Lf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Df(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Uf(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),u=r((e+i)/2),c=a((e+i)/2),p=r((e-i)/2),m=a((e-i)/2),h=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*c,l*p,l*m,o*u);break;case"YZY":n.set(l*m,o*c,l*p,o*u);break;case"ZXZ":n.set(l*p,l*m,o*c,o*u);break;case"XZX":n.set(o*c,l*x,l*h,o*u);break;case"YXY":n.set(l*h,o*c,l*x,o*u);break;case"ZYZ":n.set(l*x,l*h,o*c,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var sc={DEG2RAD:ir,RAD2DEG:cr,generateUUID:Ki,clamp:Ht,euclideanModulo:ic,mapLinear:vf,inverseLerp:yf,lerp:sr,damp:Mf,pingpong:bf,smoothstep:Sf,smootherstep:Ef,randInt:wf,randFloat:Tf,randFloatSpread:Af,seededRandom:Rf,degToRad:Cf,radToDeg:If,isPowerOfTwo:Pf,ceilPowerOfTwo:Lf,floorPowerOfTwo:Df,setQuaternionFromProperEuler:Uf,normalize:tn,denormalize:Ss},ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class n{constructor(e,t,i,s,r,a,o,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,u)}set(e,t,i,s,r,a,o,l,u){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],p=i[7],m=i[2],h=i[5],x=i[8],_=s[0],f=s[3],d=s[6],v=s[1],y=s[4],g=s[7],A=s[2],M=s[5],w=s[8];return r[0]=a*_+o*v+l*A,r[3]=a*f+o*y+l*M,r[6]=a*d+o*g+l*w,r[1]=u*_+c*v+p*A,r[4]=u*f+c*y+p*M,r[7]=u*d+c*g+p*w,r[2]=m*_+h*v+x*A,r[5]=m*f+h*y+x*M,r[8]=m*d+h*g+x*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-i*r*c+i*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],p=c*a-o*u,m=o*l-c*r,h=u*r-a*l,x=t*p+i*m+s*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=p*_,e[1]=(s*u-c*i)*_,e[2]=(o*i-s*a)*_,e[3]=m*_,e[4]=(c*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=h*_,e[7]=(i*l-u*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Za.makeScale(e,t)),this}rotate(e){return this.premultiply(Za.makeRotation(-e)),this}translate(e,t){return this.premultiply(Za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Za=new et;function Wh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nf(){let n=ra("canvas");return n.style.display="block",n}var Uc={};function tr(n){n in Uc||(Uc[n]=!0,console.warn(n))}function Ff(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Of(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ut={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(n.r=si(n.r),n.g=si(n.g),n.b=si(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(n.r=Rs(n.r),n.g=Rs(n.g),n.b=Rs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Mi?Pa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Nc=[.64,.33,.3,.6,.15,.06],Fc=[.2126,.7152,.0722],Oc=[.3127,.329],Bc=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut.define({[Os]:{primaries:Nc,whitePoint:Oc,transfer:Pa,toXYZ:Bc,fromXYZ:zc,luminanceCoefficients:Fc,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:Nc,whitePoint:Oc,transfer:_t,toXYZ:Bc,fromXYZ:zc,luminanceCoefficients:Fc,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}});var cs,hl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cs===void 0&&(cs=ra("canvas")),cs.width=e.width,cs.height=e.height;let i=cs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(si(t[i]/255)*255):t[i]=si(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zf=0,aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($a(s[a].image)):r.push($a(s[a]))}else r=$a(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function $a(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kf=0,ln=class n extends Ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wi,s=Wi,r=Gn,a=Xi,o=Un,l=ai,u=n.DEFAULT_ANISOTROPY,c=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Ki(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Dh;ln.DEFAULT_ANISOTROPY=1;var At=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,u=l[0],c=l[4],p=l[8],m=l[1],h=l[5],x=l[9],_=l[2],f=l[6],d=l[10];if(Math.abs(c-m)<.01&&Math.abs(p-_)<.01&&Math.abs(x-f)<.01){if(Math.abs(c+m)<.1&&Math.abs(p+_)<.1&&Math.abs(x+f)<.1&&Math.abs(u+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(u+1)/2,g=(h+1)/2,A=(d+1)/2,M=(c+m)/4,w=(p+_)/4,R=(x+f)/4;return y>g&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=w/i):g>A?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=M/s,r=R/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=w/r,s=R/r),this.set(i,s,r,t),this}let v=Math.sqrt((f-x)*(f-x)+(p-_)*(p-_)+(m-c)*(m-c));return Math.abs(v)<.001&&(v=1),this.x=(f-x)/v,this.y=(p-_)/v,this.z=(m-c)/v,this.w=Math.acos((u+h+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends Ei{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new aa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],u=i[s+1],c=i[s+2],p=i[s+3],m=r[a+0],h=r[a+1],x=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=c,e[t+3]=p;return}if(o===1){e[t+0]=m,e[t+1]=h,e[t+2]=x,e[t+3]=_;return}if(p!==_||l!==m||u!==h||c!==x){let f=1-o,d=l*m+u*h+c*x+p*_,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let A=Math.sqrt(y),M=Math.atan2(A,d*v);f=Math.sin(f*M)/A,o=Math.sin(o*M)/A}let g=o*v;if(l=l*f+m*g,u=u*f+h*g,c=c*f+x*g,p=p*f+_*g,f===1-o){let A=1/Math.sqrt(l*l+u*u+c*c+p*p);l*=A,u*=A,c*=A,p*=A}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],u=i[s+2],c=i[s+3],p=r[a],m=r[a+1],h=r[a+2],x=r[a+3];return e[t]=o*x+c*p+l*h-u*m,e[t+1]=l*x+c*m+u*p-o*h,e[t+2]=u*x+c*h+o*m-l*p,e[t+3]=c*x-o*p-l*m-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(s/2),p=o(r/2),m=l(i/2),h=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=m*c*p+u*h*x,this._y=u*h*p-m*c*x,this._z=u*c*x+m*h*p,this._w=u*c*p-m*h*x;break;case"YXZ":this._x=m*c*p+u*h*x,this._y=u*h*p-m*c*x,this._z=u*c*x-m*h*p,this._w=u*c*p+m*h*x;break;case"ZXY":this._x=m*c*p-u*h*x,this._y=u*h*p+m*c*x,this._z=u*c*x+m*h*p,this._w=u*c*p-m*h*x;break;case"ZYX":this._x=m*c*p-u*h*x,this._y=u*h*p+m*c*x,this._z=u*c*x-m*h*p,this._w=u*c*p+m*h*x;break;case"YZX":this._x=m*c*p+u*h*x,this._y=u*h*p+m*c*x,this._z=u*c*x-m*h*p,this._w=u*c*p-m*h*x;break;case"XZY":this._x=m*c*p-u*h*x,this._y=u*h*p-m*c*x,this._z=u*c*x+m*h*p,this._w=u*c*p+m*h*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],c=t[6],p=t[10],m=i+o+p;if(m>0){let h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(c-l)*h,this._y=(r-u)*h,this._z=(a-s)*h}else if(i>o&&i>p){let h=2*Math.sqrt(1+i-o-p);this._w=(c-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-i-p);this._w=(r-u)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+c)/h}else{let h=2*Math.sqrt(1+p-i-o);this._w=(a-s)/h,this._x=(r+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+a*o+s*u-r*l,this._y=s*c+a*l+r*o-i*u,this._z=r*c+a*u+i*l-s*o,this._w=a*c-i*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-t;return this._w=h*a+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),c=Math.atan2(u,o),p=Math.sin((1-t)*c)/u,m=Math.sin(t*c)/u;return this._w=a*p+this._w*m,this._x=i*p+this._x*m,this._y=s*p+this._y*m,this._z=r*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*i),c=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*u+a*p-o*c,this.y=i+l*c+o*u-r*p,this.z=s+l*p+r*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new H,kc=new _n,li=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ar.copy(i.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),Rr.subVectors(this.max,$s),hs.subVectors(e.a,$s),us.subVectors(e.b,$s),fs.subVectors(e.c,$s),mi.subVectors(us,hs),gi.subVectors(fs,us),Ui.subVectors(hs,fs);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Ui.z,Ui.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Ui.z,0,-Ui.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Ui.y,Ui.x,0];return!Qa(t,hs,us,fs,Rr)||(t=[1,0,0,0,1,0,0,0,1],!Qa(t,hs,us,fs,Rr))?!1:(Cr.crossVectors(mi,gi),t=[Cr.x,Cr.y,Cr.z],Qa(t,hs,us,fs,Rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Jn=[new H,new H,new H,new H,new H,new H,new H,new H],Pn=new H,Ar=new li,hs=new H,us=new H,fs=new H,mi=new H,gi=new H,Ui=new H,$s=new H,Rr=new H,Cr=new H,Ni=new H;function Qa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ni.fromArray(n,r);let o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),u=t.dot(Ni),c=i.dot(Ni);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var Hf=new li,Js=new H,ja=new H,Yi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Js,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(ja)),this.expandByPoint(Js.copy(e.center).sub(ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new H,Ka=new H,Ir=new H,_i=new H,eo=new H,Pr=new H,to=new H,dl=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ka.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(Ka);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ir),o=_i.dot(this.direction),l=-_i.dot(Ir),u=_i.lengthSq(),c=Math.abs(1-a*a),p,m,h,x;if(c>0)if(p=a*l-o,m=a*o-l,x=r*c,p>=0)if(m>=-x)if(m<=x){let _=1/c;p*=_,m*=_,h=p*(p+a*m+2*o)+m*(a*p+m+2*l)+u}else m=r,p=Math.max(0,-(a*m+o)),h=-p*p+m*(m+2*l)+u;else m=-r,p=Math.max(0,-(a*m+o)),h=-p*p+m*(m+2*l)+u;else m<=-x?(p=Math.max(0,-(-a*r+o)),m=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+m*(m+2*l)+u):m<=x?(p=0,m=Math.min(Math.max(-r,-l),r),h=m*(m+2*l)+u):(p=Math.max(0,-(a*r+o)),m=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+m*(m+2*l)+u);else m=a>0?-r:r,p=Math.max(0,-(a*m+o)),h=-p*p+m*(m+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ka).addScaledVector(Ir,m),h}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let i=Qn.dot(this.direction),s=Qn.dot(Qn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,u=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,m=this.origin;return u>=0?(i=(e.min.x-m.x)*u,s=(e.max.x-m.x)*u):(i=(e.max.x-m.x)*u,s=(e.min.x-m.x)*u),c>=0?(r=(e.min.y-m.y)*c,a=(e.max.y-m.y)*c):(r=(e.max.y-m.y)*c,a=(e.min.y-m.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-m.z)*p,l=(e.max.z-m.z)*p):(o=(e.max.z-m.z)*p,l=(e.min.z-m.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,i,s,r){eo.subVectors(t,e),Pr.subVectors(i,e),to.crossVectors(eo,Pr);let a=this.direction.dot(to),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_i.subVectors(this.origin,e);let l=o*this.direction.dot(Pr.crossVectors(_i,Pr));if(l<0)return null;let u=o*this.direction.dot(eo.cross(_i));if(u<0||l+u>a)return null;let c=-o*_i.dot(to);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class n{constructor(e,t,i,s,r,a,o,l,u,c,p,m,h,x,_,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,u,c,p,m,h,x,_,f)}set(e,t,i,s,r,a,o,l,u,c,p,m,h,x,_,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=u,d[6]=c,d[10]=p,d[14]=m,d[3]=h,d[7]=x,d[11]=_,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ds.setFromMatrixColumn(e,0).length(),r=1/ds.setFromMatrixColumn(e,1).length(),a=1/ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let m=a*c,h=a*p,x=o*c,_=o*p;t[0]=l*c,t[4]=-l*p,t[8]=u,t[1]=h+x*u,t[5]=m-_*u,t[9]=-o*l,t[2]=_-m*u,t[6]=x+h*u,t[10]=a*l}else if(e.order==="YXZ"){let m=l*c,h=l*p,x=u*c,_=u*p;t[0]=m+_*o,t[4]=x*o-h,t[8]=a*u,t[1]=a*p,t[5]=a*c,t[9]=-o,t[2]=h*o-x,t[6]=_+m*o,t[10]=a*l}else if(e.order==="ZXY"){let m=l*c,h=l*p,x=u*c,_=u*p;t[0]=m-_*o,t[4]=-a*p,t[8]=x+h*o,t[1]=h+x*o,t[5]=a*c,t[9]=_-m*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let m=a*c,h=a*p,x=o*c,_=o*p;t[0]=l*c,t[4]=x*u-h,t[8]=m*u+_,t[1]=l*p,t[5]=_*u+m,t[9]=h*u-x,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let m=a*l,h=a*u,x=o*l,_=o*u;t[0]=l*c,t[4]=_-m*p,t[8]=x*p+h,t[1]=p,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=h*p+x,t[10]=m-_*p}else if(e.order==="XZY"){let m=a*l,h=a*u,x=o*l,_=o*u;t[0]=l*c,t[4]=-p,t[8]=u*c,t[1]=m*p+_,t[5]=a*c,t[9]=h*p-x,t[2]=x*p-h,t[6]=o*c,t[10]=_*p+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vf,e,Gf)}lookAt(e,t,i){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),xi.crossVectors(i,pn),xi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),xi.crossVectors(i,pn)),xi.normalize(),Lr.crossVectors(pn,xi),s[0]=xi.x,s[4]=Lr.x,s[8]=pn.x,s[1]=xi.y,s[5]=Lr.y,s[9]=pn.y,s[2]=xi.z,s[6]=Lr.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],p=i[5],m=i[9],h=i[13],x=i[2],_=i[6],f=i[10],d=i[14],v=i[3],y=i[7],g=i[11],A=i[15],M=s[0],w=s[4],R=s[8],b=s[12],E=s[1],D=s[5],Y=s[9],q=s[13],J=s[2],oe=s[6],Q=s[10],pe=s[14],j=s[3],me=s[7],Ae=s[11],de=s[15];return r[0]=a*M+o*E+l*J+u*j,r[4]=a*w+o*D+l*oe+u*me,r[8]=a*R+o*Y+l*Q+u*Ae,r[12]=a*b+o*q+l*pe+u*de,r[1]=c*M+p*E+m*J+h*j,r[5]=c*w+p*D+m*oe+h*me,r[9]=c*R+p*Y+m*Q+h*Ae,r[13]=c*b+p*q+m*pe+h*de,r[2]=x*M+_*E+f*J+d*j,r[6]=x*w+_*D+f*oe+d*me,r[10]=x*R+_*Y+f*Q+d*Ae,r[14]=x*b+_*q+f*pe+d*de,r[3]=v*M+y*E+g*J+A*j,r[7]=v*w+y*D+g*oe+A*me,r[11]=v*R+y*Y+g*Q+A*Ae,r[15]=v*b+y*q+g*pe+A*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],p=e[6],m=e[10],h=e[14],x=e[3],_=e[7],f=e[11],d=e[15];return x*(+r*l*p-s*u*p-r*o*m+i*u*m+s*o*h-i*l*h)+_*(+t*l*h-t*u*m+r*a*m-s*a*h+s*u*c-r*l*c)+f*(+t*u*p-t*o*h-r*a*p+i*a*h+r*o*c-i*u*c)+d*(-s*o*c-t*l*p+t*o*m+s*a*p-i*a*m+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],p=e[9],m=e[10],h=e[11],x=e[12],_=e[13],f=e[14],d=e[15],v=p*f*u-_*m*u+_*l*h-o*f*h-p*l*d+o*m*d,y=x*m*u-c*f*u-x*l*h+a*f*h+c*l*d-a*m*d,g=c*_*u-x*p*u+x*o*h-a*_*h-c*o*d+a*p*d,A=x*p*l-c*_*l-x*o*m+a*_*m+c*o*f-a*p*f,M=t*v+i*y+s*g+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return e[0]=v*w,e[1]=(_*m*r-p*f*r-_*s*h+i*f*h+p*s*d-i*m*d)*w,e[2]=(o*f*r-_*l*r+_*s*u-i*f*u-o*s*d+i*l*d)*w,e[3]=(p*l*r-o*m*r-p*s*u+i*m*u+o*s*h-i*l*h)*w,e[4]=y*w,e[5]=(c*f*r-x*m*r+x*s*h-t*f*h-c*s*d+t*m*d)*w,e[6]=(x*l*r-a*f*r-x*s*u+t*f*u+a*s*d-t*l*d)*w,e[7]=(a*m*r-c*l*r+c*s*u-t*m*u-a*s*h+t*l*h)*w,e[8]=g*w,e[9]=(x*p*r-c*_*r-x*i*h+t*_*h+c*i*d-t*p*d)*w,e[10]=(a*_*r-x*o*r+x*i*u-t*_*u-a*i*d+t*o*d)*w,e[11]=(c*o*r-a*p*r-c*i*u+t*p*u+a*i*h-t*o*h)*w,e[12]=A*w,e[13]=(c*_*s-x*p*s+x*i*m-t*_*m-c*i*f+t*p*f)*w,e[14]=(x*o*s-a*_*s-x*i*l+t*_*l+a*i*f-t*o*f)*w,e[15]=(a*p*s-c*o*s+c*i*l-t*p*l-a*i*m+t*o*m)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,u=r*a,c=r*o;return this.set(u*a+i,u*o-s*l,u*l+s*o,0,u*o+s*l,c*o+i,c*l-s*a,0,u*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,c=a+a,p=o+o,m=r*u,h=r*c,x=r*p,_=a*c,f=a*p,d=o*p,v=l*u,y=l*c,g=l*p,A=i.x,M=i.y,w=i.z;return s[0]=(1-(_+d))*A,s[1]=(h+g)*A,s[2]=(x-y)*A,s[3]=0,s[4]=(h-g)*M,s[5]=(1-(m+d))*M,s[6]=(f+v)*M,s[7]=0,s[8]=(x+y)*w,s[9]=(f-v)*w,s[10]=(1-(m+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ds.set(s[0],s[1],s[2]).length(),a=ds.set(s[4],s[5],s[6]).length(),o=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ln.copy(this);let u=1/r,c=1/a,p=1/o;return Ln.elements[0]*=u,Ln.elements[1]*=u,Ln.elements[2]*=u,Ln.elements[4]*=c,Ln.elements[5]*=c,Ln.elements[6]*=c,Ln.elements[8]*=p,Ln.elements[9]*=p,Ln.elements[10]*=p,t.setFromRotationMatrix(Ln),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ii){let l=this.elements,u=2*r/(t-e),c=2*r/(i-s),p=(t+e)/(t-e),m=(i+s)/(i-s),h,x;if(o===ii)h=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===sa)h=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=c,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ii){let l=this.elements,u=1/(t-e),c=1/(i-s),p=1/(a-r),m=(t+e)*u,h=(i+s)*c,x,_;if(o===ii)x=(a+r)*p,_=-2*p;else if(o===sa)x=r*p,_=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=_,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ds=new H,Ln=new mt,Vf=new H(0,0,0),Gf=new H(1,1,1),xi=new H,Lr=new H,pn=new H,Hc=new mt,Vc=new _n,rn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],c=s[9],p=s[2],m=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wf=0,Gc=new H,ps=new _n,jn=new mt,Dr=new H,Qs=new H,Xf=new H,qf=new _n,Wc=new H(1,0,0),Xc=new H(0,1,0),qc=new H(0,0,1),Yc={type:"added"},Yf={type:"removed"},ms={type:"childadded",child:null},no={type:"childremoved",child:null},an=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new rn,i=new _n,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new et}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(Xc,e)}rotateZ(e){return this.rotateOnAxis(qc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(Xc,e)}translateZ(e){return this.translateOnAxis(qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dr.copy(e):Dr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Qs,Dr,this.up):jn.lookAt(Dr,Qs,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(jn),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),ms.child=e,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yf),no.child=e,this.dispatchEvent(no),no.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let p=l[u];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),p=a(e.shapes),m=a(e.skeletons),h=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),p.length>0&&(i.shapes=p),m.length>0&&(i.skeletons=m),h.length>0&&(i.animations=h),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};an.DEFAULT_UP=new H(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new H,Kn=new H,io=new H,ei=new H,gs=new H,_s=new H,Zc=new H,so=new H,ro=new H,ao=new H,oo=new At,lo=new At,co=new At,Vi=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Dn.subVectors(e,t),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Dn.subVectors(s,t),Kn.subVectors(i,t),io.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(Kn),l=Dn.dot(io),u=Kn.dot(Kn),c=Kn.dot(io),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let m=1/p,h=(u*l-o*c)*m,x=(a*c-o*l)*m;return r.set(1-h-x,x,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(a,ei.y),l.addScaledVector(o,ei.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return oo.setScalar(0),lo.setScalar(0),co.setScalar(0),oo.fromBufferAttribute(e,t),lo.fromBufferAttribute(e,i),co.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(oo,r.x),a.addScaledVector(lo,r.y),a.addScaledVector(co,r.z),a}static isFrontFacing(e,t,i,s){return Dn.subVectors(i,t),Kn.subVectors(e,t),Dn.cross(Kn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Dn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;gs.subVectors(s,i),_s.subVectors(r,i),so.subVectors(e,i);let l=gs.dot(so),u=_s.dot(so);if(l<=0&&u<=0)return t.copy(i);ro.subVectors(e,s);let c=gs.dot(ro),p=_s.dot(ro);if(c>=0&&p<=c)return t.copy(s);let m=l*p-c*u;if(m<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(gs,a);ao.subVectors(e,r);let h=gs.dot(ao),x=_s.dot(ao);if(x>=0&&h<=x)return t.copy(r);let _=h*u-l*x;if(_<=0&&u>=0&&x<=0)return o=u/(u-x),t.copy(i).addScaledVector(_s,o);let f=c*x-h*p;if(f<=0&&p-c>=0&&h-x>=0)return Zc.subVectors(r,s),o=(p-c)/(p-c+(h-x)),t.copy(s).addScaledVector(Zc,o);let d=1/(f+_+m);return a=_*d,o=m*d,t.copy(i).addScaledVector(gs,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function ho(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=ic(e,1),t=Ht(t,0,1),i=Ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ho(a,r,e+1/3),this.g=ho(a,r,e),this.b=ho(a,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=Xh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ut.fromWorkingColorSpace(Jt.copy(this),e),Math.round(Ht(Jt.r*255,0,255))*65536+Math.round(Ht(Jt.g*255,0,255))*256+Math.round(Ht(Jt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(Jt.copy(this),t);let i=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,u,c=(o+a)/2;if(o===a)l=0,u=0;else{let p=a-o;switch(u=c<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Ft){ut.fromWorkingColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,s=Jt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Ur);let i=sr(vi.h,Ur.h,t),s=sr(vi.s,Ur.s,t),r=sr(vi.l,Ur.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new $e;$e.NAMES=Xh;var Zf=0,wi=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Ki(),this.name="",this.blending=Ts,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=To,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wo&&(i.blendSrc=this.blendSrc),this.blendDst!==To&&(i.blendDst=this.blendDst),this.blendEquation!==Hi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xn=class extends wi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new H,Nr=new ve,Vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pc,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pc&&(e.usage=this.usage),e}};var ca=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ha=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tt=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},$f=0,Sn=new mt,uo=new an,xs=new H,mn=new li,js=new li,kt=new H,Tt=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wh(e)?ha:ca)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(mn.min,js.min),mn.expandByPoint(kt),kt.addVectors(mn.max,js.max),mn.expandByPoint(kt)):(mn.expandByPoint(js.min),mn.expandByPoint(js.max))}mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)kt.fromBufferAttribute(o,u),l&&(xs.fromBufferAttribute(e,u),kt.add(xs)),s=Math.max(s,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new H,l[R]=new H;let u=new H,c=new H,p=new H,m=new ve,h=new ve,x=new ve,_=new H,f=new H;function d(R,b,E){u.fromBufferAttribute(i,R),c.fromBufferAttribute(i,b),p.fromBufferAttribute(i,E),m.fromBufferAttribute(r,R),h.fromBufferAttribute(r,b),x.fromBufferAttribute(r,E),c.sub(u),p.sub(u),h.sub(m),x.sub(m);let D=1/(h.x*x.y-x.x*h.y);isFinite(D)&&(_.copy(c).multiplyScalar(x.y).addScaledVector(p,-h.y).multiplyScalar(D),f.copy(p).multiplyScalar(h.x).addScaledVector(c,-x.x).multiplyScalar(D),o[R].add(_),o[b].add(_),o[E].add(_),l[R].add(f),l[b].add(f),l[E].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,b=v.length;R<b;++R){let E=v[R],D=E.start,Y=E.count;for(let q=D,J=D+Y;q<J;q+=3)d(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let y=new H,g=new H,A=new H,M=new H;function w(R){A.fromBufferAttribute(s,R),M.copy(A);let b=o[R];y.copy(b),y.sub(A.multiplyScalar(A.dot(b))).normalize(),g.crossVectors(M,b);let D=g.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,D)}for(let R=0,b=v.length;R<b;++R){let E=v[R],D=E.start,Y=E.count;for(let q=D,J=D+Y;q<J;q+=3)w(e.getX(q+0)),w(e.getX(q+1)),w(e.getX(q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,h=i.count;m<h;m++)i.setXYZ(m,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,u=new H,c=new H,p=new H;if(e)for(let m=0,h=e.count;m<h;m+=3){let x=e.getX(m+0),_=e.getX(m+1),f=e.getX(m+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,f),o.add(c),l.add(c),u.add(c),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,u.x,u.y,u.z)}else for(let m=0,h=t.count;m<h;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),i.setXYZ(m+0,c.x,c.y,c.z),i.setXYZ(m+1,c.x,c.y,c.z),i.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,p=o.normalized,m=new u.constructor(l.length*c),h=0,x=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*c;for(let d=0;d<c;d++)m[x++]=u[h++]}return new Vt(m,c,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,i);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let c=0,p=u.length;c<p;c++){let m=u[c],h=e(m,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let p=0,m=u.length;p<m;p++){let h=u[p];c.push(h.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(t))}let r=e.morphAttributes;for(let u in r){let c=[],p=r[u];for(let m=0,h=p.length;m<h;m++)c.push(p[m].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,c=a.length;u<c;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$c=new mt,Fi=new dl,Fr=new Yi,Jc=new H,Or=new H,Br=new H,zr=new H,fo=new H,kr=new H,Qc=new H,Hr=new H,lt=class extends an{constructor(e=new Tt,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){kr.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let c=o[l],p=r[l];c!==0&&(fo.fromBufferAttribute(p,e),a?kr.addScaledVector(fo,c):kr.addScaledVector(fo.sub(t),c))}t.add(kr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(Fr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Fr,Jc)===null||Fi.origin.distanceToSquared(Jc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Fi.copy(e.ray).applyMatrix4($c),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,p=r.attributes.normal,m=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=m.length;x<_;x++){let f=m[x],d=a[f.materialIndex],v=Math.max(f.start,h.start),y=Math.min(o.count,Math.min(f.start+f.count,h.start+h.count));for(let g=v,A=y;g<A;g+=3){let M=o.getX(g),w=o.getX(g+1),R=o.getX(g+2);s=Vr(this,d,e,i,u,c,p,M,w,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let f=x,d=_;f<d;f+=3){let v=o.getX(f),y=o.getX(f+1),g=o.getX(f+2);s=Vr(this,a,e,i,u,c,p,v,y,g),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=m.length;x<_;x++){let f=m[x],d=a[f.materialIndex],v=Math.max(f.start,h.start),y=Math.min(l.count,Math.min(f.start+f.count,h.start+h.count));for(let g=v,A=y;g<A;g+=3){let M=g,w=g+1,R=g+2;s=Vr(this,d,e,i,u,c,p,M,w,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let f=x,d=_;f<d;f+=3){let v=f,y=f+1,g=f+2;s=Vr(this,a,e,i,u,c,p,v,y,g),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Jf(n,e,t,i,s,r,a,o){let l;if(e.side===on?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===qn,o),l===null)return null;Hr.copy(o),Hr.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Hr);return u<t.near||u>t.far?null:{distance:u,point:Hr.clone(),object:n}}function Vr(n,e,t,i,s,r,a,o,l,u){n.getVertexPosition(o,Or),n.getVertexPosition(l,Br),n.getVertexPosition(u,zr);let c=Jf(n,e,t,i,Or,Br,zr,Qc);if(c){let p=new H;Vi.getBarycoord(Qc,Or,Br,zr,p),s&&(c.uv=Vi.getInterpolatedAttribute(s,o,l,u,p,new ve)),r&&(c.uv1=Vi.getInterpolatedAttribute(r,o,l,u,p,new ve)),a&&(c.normal=Vi.getInterpolatedAttribute(a,o,l,u,p,new H),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let m={a:o,b:l,c:u,normal:new H,materialIndex:0};Vi.getNormal(Or,Br,zr,m.normal),c.face=m,c.barycoord=p}return c}var Xt=class n extends Tt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],c=[],p=[],m=0,h=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(p,2));function x(_,f,d,v,y,g,A,M,w,R,b){let E=g/w,D=A/R,Y=g/2,q=A/2,J=M/2,oe=w+1,Q=R+1,pe=0,j=0,me=new H;for(let Ae=0;Ae<Q;Ae++){let de=Ae*D-q;for(let Oe=0;Oe<oe;Oe++){let Me=Oe*E-Y;me[_]=Me*v,me[f]=de*y,me[d]=J,u.push(me.x,me.y,me.z),me[_]=0,me[f]=0,me[d]=M>0?1:-1,c.push(me.x,me.y,me.z),p.push(Oe/w),p.push(1-Ae/R),pe+=1}}for(let Ae=0;Ae<R;Ae++)for(let de=0;de<w;de++){let Oe=m+de+oe*Ae,Me=m+de+oe*(Ae+1),ie=m+(de+1)+oe*(Ae+1),re=m+(de+1)+oe*Ae;l.push(Oe,Me,re),l.push(Me,ie,re),j+=6}o.addGroup(h,j,b),h+=j,m+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=Ns(n[t]);for(let s in i)e[s]=i[s]}return e}function Qf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var jf={clone:Ns,merge:nn},Kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends wi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kf,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=Qf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ua=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new H,jc=new ve,Kc=new ve,sn=class extends ua{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,jc,Kc),t.subVectors(Kc,jc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ir*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/u,s*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vs=-90,ys=1,pl=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(vs,ys,e,t);s.layers=this.layers,this.add(s);let r=new sn(vs,ys,e,t);r.layers=this.layers,this.add(r);let a=new sn(vs,ys,e,t);a.layers=this.layers,this.add(a);let o=new sn(vs,ys,e,t);o.layers=this.layers,this.add(o);let l=new sn(vs,ys,e,t);l.layers=this.layers,this.add(l);let u=new sn(vs,ys,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,c]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,u),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(p,m,h),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},fa=class extends ln{constructor(e,t,i,s,r,a,o,l,u,c){e=e!==void 0?e:[],t=t!==void 0?t:Ps,super(e,t,i,s,r,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xt(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:bi});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Gn),new pl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},po=new H,td=new H,nd=new et,ni=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=po.subVectors(i,t).cross(td.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(po),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||nd.getNormalMatrix(e),s=this.coplanarPoint(po).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new Yi,Gr=new H,hr=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,a=new ni){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],c=s[5],p=s[6],m=s[7],h=s[8],x=s[9],_=s[10],f=s[11],d=s[12],v=s[13],y=s[14],g=s[15];if(i[0].setComponents(l-r,m-u,f-h,g-d).normalize(),i[1].setComponents(l+r,m+u,f+h,g+d).normalize(),i[2].setComponents(l+a,m+c,f+x,g+v).normalize(),i[3].setComponents(l-a,m-c,f-x,g-v).normalize(),i[4].setComponents(l-o,m-p,f-_,g-y).normalize(),t===ii)i[5].setComponents(l+o,m+p,f+_,g+y).normalize();else if(t===sa)i[5].setComponents(o,p,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Gr.x=s.normal.x>0?e.max.x:e.min.x,Gr.y=s.normal.y>0?e.max.y:e.min.y,Gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function id(n){let e=new WeakMap;function t(o,l){let u=o.array,c=o.usage,p=u.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,u,c),o.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,u){let c=l.array,p=l.updateRanges;if(n.bindBuffer(u,o),p.length===0)n.bufferSubData(u,0,c);else{p.sort((h,x)=>h.start-x.start);let m=0;for(let h=1;h<p.length;h++){let x=p[m],_=p[h];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++m,p[m]=_)}p.length=m+1;for(let h=0,x=p.length;h<x;h++){let _=p[h];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var Qt=class n extends Tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),u=o+1,c=l+1,p=e/o,m=t/l,h=[],x=[],_=[],f=[];for(let d=0;d<c;d++){let v=d*m-a;for(let y=0;y<u;y++){let g=y*p-r;x.push(g,-v,0),_.push(0,0,1),f.push(y/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let y=v+u*d,g=v+u*(d+1),A=v+1+u*(d+1),M=v+1+u*d;h.push(y,g,M),h.push(g,A,M)}this.setIndex(h),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rd=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hd=`#ifdef USE_AOMAP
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
#endif`,ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fd=`#ifdef USE_BATCHING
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_d=`#ifdef USE_IRIDESCENCE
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
#endif`,xd=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ad=`#define PI 3.141592653589793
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
} // validated`,Rd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xd=`#ifdef USE_GRADIENTMAP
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
}`,qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,np=`struct PhysicalMaterial {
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
}`,ip=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`#ifdef USE_MORPHTARGETS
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
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tp=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vp=`float getShadowMask() {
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
}`,Gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
}`,um=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,xm=`uniform vec3 diffuse;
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
}`,vm=`#define LAMBERT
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
}`,ym=`#define LAMBERT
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
}`,Mm=`#define MATCAP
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
}`,bm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,Em=`#define NORMAL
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
}`,wm=`#define PHONG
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
}`,Tm=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:sd,alphahash_pars_fragment:rd,alphamap_fragment:ad,alphamap_pars_fragment:od,alphatest_fragment:ld,alphatest_pars_fragment:cd,aomap_fragment:hd,aomap_pars_fragment:ud,batching_pars_vertex:fd,batching_vertex:dd,begin_vertex:pd,beginnormal_vertex:md,bsdfs:gd,iridescence_fragment:_d,bumpmap_pars_fragment:xd,clipping_planes_fragment:vd,clipping_planes_pars_fragment:yd,clipping_planes_pars_vertex:Md,clipping_planes_vertex:bd,color_fragment:Sd,color_pars_fragment:Ed,color_pars_vertex:wd,color_vertex:Td,common:Ad,cube_uv_reflection_fragment:Rd,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Id,displacementmap_vertex:Pd,emissivemap_fragment:Ld,emissivemap_pars_fragment:Dd,colorspace_fragment:Ud,colorspace_pars_fragment:Nd,envmap_fragment:Fd,envmap_common_pars_fragment:Od,envmap_pars_fragment:Bd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:Jd,envmap_vertex:kd,fog_vertex:Hd,fog_pars_vertex:Vd,fog_fragment:Gd,fog_pars_fragment:Wd,gradientmap_pars_fragment:Xd,lightmap_pars_fragment:qd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:Zd,lights_pars_begin:$d,lights_toon_fragment:Qd,lights_toon_pars_fragment:jd,lights_phong_fragment:Kd,lights_phong_pars_fragment:ep,lights_physical_fragment:tp,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:rp,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:hp,map_pars_fragment:up,map_particle_fragment:fp,map_particle_pars_fragment:dp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:_p,morphnormal_vertex:xp,morphtarget_pars_vertex:vp,morphtarget_vertex:yp,normal_fragment_begin:Mp,normal_fragment_maps:bp,normal_pars_fragment:Sp,normal_pars_vertex:Ep,normal_vertex:wp,normalmap_pars_fragment:Tp,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Ip,opaque_fragment:Pp,packing:Lp,premultiplied_alpha_fragment:Dp,project_vertex:Up,dithering_fragment:Np,dithering_pars_fragment:Fp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:kp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Vp,skinbase_vertex:Gp,skinning_pars_vertex:Wp,skinning_vertex:Xp,skinnormal_vertex:qp,specularmap_fragment:Yp,specularmap_pars_fragment:Zp,tonemapping_fragment:$p,tonemapping_pars_fragment:Jp,transmission_fragment:Qp,transmission_pars_fragment:jp,uv_pars_fragment:Kp,uv_pars_vertex:em,uv_vertex:tm,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:am,cube_vert:om,cube_frag:lm,depth_vert:cm,depth_frag:hm,distanceRGBA_vert:um,distanceRGBA_frag:fm,equirect_vert:dm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:_m,meshbasic_frag:xm,meshlambert_vert:vm,meshlambert_frag:ym,meshmatcap_vert:Mm,meshmatcap_frag:bm,meshnormal_vert:Sm,meshnormal_frag:Em,meshphong_vert:wm,meshphong_frag:Tm,meshphysical_vert:Am,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Im,points_vert:Pm,points_frag:Lm,shadow_vert:Dm,shadow_frag:Um,sprite_vert:Nm,sprite_frag:Fm},Le={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Vn={basic:{uniforms:nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new $e(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:nn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:nn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new $e(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:nn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:nn([Le.points,Le.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:nn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:nn([Le.common,Le.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:nn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:nn([Le.sprite,Le.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:nn([Le.common,Le.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:nn([Le.lights,Le.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Vn.physical={uniforms:nn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Wr={r:0,b:0,g:0},Bi=new rn,Om=new mt;function Bm(n,e,t,i,s,r,a){let o=new $e(0),l=r===!0?0:1,u,c,p=null,m=0,h=null;function x(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function _(v){let y=!1,g=x(v);g===null?d(o,l):g&&g.isColor&&(d(g,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(v,y){let g=x(y);g&&(g.isCubeTexture||g.mapping===Ia)?(c===void 0&&(c=new lt(new Xt(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Ns(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Bi.copy(y.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(Bi)),c.material.toneMapped=ut.getTransfer(g.colorSpace)!==_t,(p!==g||m!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,p=g,m=g.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(u===void 0&&(u=new lt(new Qt(2,2),new Yn({name:"BackgroundMaterial",uniforms:Ns(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=g,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=ut.getTransfer(g.colorSpace)!==_t,g.matrixAutoUpdate===!0&&g.updateMatrix(),u.material.uniforms.uvTransform.value.copy(g.matrix),(p!==g||m!==g.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,p=g,m=g.version,h=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null))}function d(v,y){v.getRGB(Wr,qh(n)),i.buffers.color.setClear(Wr.r,Wr.g,Wr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:_,addToRenderList:f}}function zm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,a=!1;function o(E,D,Y,q,J){let oe=!1,Q=p(q,Y,D);r!==Q&&(r=Q,u(r.object)),oe=h(E,q,Y,J),oe&&x(E,q,Y,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(oe||a)&&(a=!1,g(E,D,Y,q),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return n.createVertexArray()}function u(E){return n.bindVertexArray(E)}function c(E){return n.deleteVertexArray(E)}function p(E,D,Y){let q=Y.wireframe===!0,J=i[E.id];J===void 0&&(J={},i[E.id]=J);let oe=J[D.id];oe===void 0&&(oe={},J[D.id]=oe);let Q=oe[q];return Q===void 0&&(Q=m(l()),oe[q]=Q),Q}function m(E){let D=[],Y=[],q=[];for(let J=0;J<t;J++)D[J]=0,Y[J]=0,q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Y,attributeDivisors:q,object:E,attributes:{},index:null}}function h(E,D,Y,q){let J=r.attributes,oe=D.attributes,Q=0,pe=Y.getAttributes();for(let j in pe)if(pe[j].location>=0){let Ae=J[j],de=oe[j];if(de===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(de=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(de=E.instanceColor)),Ae===void 0||Ae.attribute!==de||de&&Ae.data!==de.data)return!0;Q++}return r.attributesNum!==Q||r.index!==q}function x(E,D,Y,q){let J={},oe=D.attributes,Q=0,pe=Y.getAttributes();for(let j in pe)if(pe[j].location>=0){let Ae=oe[j];Ae===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(Ae=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(Ae=E.instanceColor));let de={};de.attribute=Ae,Ae&&Ae.data&&(de.data=Ae.data),J[j]=de,Q++}r.attributes=J,r.attributesNum=Q,r.index=q}function _(){let E=r.newAttributes;for(let D=0,Y=E.length;D<Y;D++)E[D]=0}function f(E){d(E,0)}function d(E,D){let Y=r.newAttributes,q=r.enabledAttributes,J=r.attributeDivisors;Y[E]=1,q[E]===0&&(n.enableVertexAttribArray(E),q[E]=1),J[E]!==D&&(n.vertexAttribDivisor(E,D),J[E]=D)}function v(){let E=r.newAttributes,D=r.enabledAttributes;for(let Y=0,q=D.length;Y<q;Y++)D[Y]!==E[Y]&&(n.disableVertexAttribArray(Y),D[Y]=0)}function y(E,D,Y,q,J,oe,Q){Q===!0?n.vertexAttribIPointer(E,D,Y,J,oe):n.vertexAttribPointer(E,D,Y,q,J,oe)}function g(E,D,Y,q){_();let J=q.attributes,oe=Y.getAttributes(),Q=D.defaultAttributeValues;for(let pe in oe){let j=oe[pe];if(j.location>=0){let me=J[pe];if(me===void 0&&(pe==="instanceMatrix"&&E.instanceMatrix&&(me=E.instanceMatrix),pe==="instanceColor"&&E.instanceColor&&(me=E.instanceColor)),me!==void 0){let Ae=me.normalized,de=me.itemSize,Oe=e.get(me);if(Oe===void 0)continue;let Me=Oe.buffer,ie=Oe.type,re=Oe.bytesPerElement,De=ie===n.INT||ie===n.UNSIGNED_INT||me.gpuType===$l;if(me.isInterleavedBufferAttribute){let ye=me.data,k=ye.stride,B=me.offset;if(ye.isInstancedInterleavedBuffer){for(let $=0;$<j.locationSize;$++)d(j.location+$,ye.meshPerAttribute);E.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let $=0;$<j.locationSize;$++)f(j.location+$);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let $=0;$<j.locationSize;$++)y(j.location+$,de/j.locationSize,ie,Ae,k*re,(B+de/j.locationSize*$)*re,De)}else{if(me.isInstancedBufferAttribute){for(let ye=0;ye<j.locationSize;ye++)d(j.location+ye,me.meshPerAttribute);E.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ye=0;ye<j.locationSize;ye++)f(j.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let ye=0;ye<j.locationSize;ye++)y(j.location+ye,de/j.locationSize,ie,Ae,de*re,de/j.locationSize*ye*re,De)}}else if(Q!==void 0){let Ae=Q[pe];if(Ae!==void 0)switch(Ae.length){case 2:n.vertexAttrib2fv(j.location,Ae);break;case 3:n.vertexAttrib3fv(j.location,Ae);break;case 4:n.vertexAttrib4fv(j.location,Ae);break;default:n.vertexAttrib1fv(j.location,Ae)}}}}v()}function A(){R();for(let E in i){let D=i[E];for(let Y in D){let q=D[Y];for(let J in q)c(q[J].object),delete q[J];delete D[Y]}delete i[E]}}function M(E){if(i[E.id]===void 0)return;let D=i[E.id];for(let Y in D){let q=D[Y];for(let J in q)c(q[J].object),delete q[J];delete D[Y]}delete i[E.id]}function w(E){for(let D in i){let Y=i[D];if(Y[E.id]===void 0)continue;let q=Y[E.id];for(let J in q)c(q[J].object),delete q[J];delete Y[E.id]}}function R(){b(),a=!0,r!==s&&(r=s,u(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function km(n,e,t){let i;function s(u){i=u}function r(u,c){n.drawArrays(i,u,c),t.update(c,i,1)}function a(u,c,p){p!==0&&(n.drawArraysInstanced(i,u,c,p),t.update(c,i,p))}function o(u,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,p);let h=0;for(let x=0;x<p;x++)h+=c[x];t.update(h,i,1)}function l(u,c,p,m){if(p===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let x=0;x<u.length;x++)a(u[x],c[x],m[x]);else{h.multiDrawArraysInstancedWEBGL(i,u,0,c,0,m,0,p);let x=0;for(let _=0;_<p;_++)x+=c[_]*m[_];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Hm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Un&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let R=w===_r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ai&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Wn&&!R)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let p=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reverseDepthBuffer:m,maxTextures:h,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:A,maxSamples:M}}function Vm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ni,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let h=p.length!==0||m||i!==0||s;return s=m,i=p.length,h},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){t=c(p,m,0)},this.setState=function(p,m,h){let x=p.clippingPlanes,_=p.clipIntersection,f=p.clipShadows,d=n.get(p);if(!s||x===null||x.length===0||r&&!f)r?c(null):u();else{let v=r?0:i,y=v*4,g=d.clippingState||null;l.value=g,g=c(x,m,y,h);for(let A=0;A!==y;++A)g[A]=t[A];d.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(p,m,h,x){let _=p!==null?p.length:0,f=null;if(_!==0){if(f=l.value,x!==!0||f===null){let d=h+_*4,v=m.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<d)&&(f=new Float32Array(d));for(let y=0,g=h;y!==_;++y,g+=4)a.copy(p[y]).applyMatrix4(v,o),a.normal.toArray(f,g),f[g+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}function Gm(n){let e=new WeakMap;function t(a,o){return o===Uo?a.mapping=Ps:o===No&&(a.mapping=Ls),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Uo||o===No)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new ml(l.height);return u.fromEquirectangularTexture(n,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var da=class extends ua{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Es=4,eh=[.125,.215,.35,.446,.526,.582],Gi=20,mo=new da,th=new $e,go=null,_o=0,xo=0,vo=!1,ki=(1+Math.sqrt(5))/2,Ms=1/ki,nh=[new H(-ki,Ms,0),new H(ki,Ms,0),new H(-Ms,0,ki),new H(Ms,0,ki),new H(0,ki,-Ms),new H(0,ki,Ms),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],pa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(go,_o,xo),this._renderer.xr.enabled=vo,e.scissorTest=!1,Xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:_r,format:Un,colorSpace:Os,depthBuffer:!1},s=ih(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wm(r)),this._blurMaterial=Xm(r,e,t)}return s}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,mo)}_sceneToCubeUV(e,t,i,s){let o=new sn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,p=c.autoClear,m=c.toneMapping;c.getClearColor(th),c.toneMapping=Xn,c.autoClear=!1;let h=new xn({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),x=new lt(new Xt,h),_=!1,f=e.background;f?f.isColor&&(h.color.copy(f),e.background=null,_=!0):(h.color.copy(th),_=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(o.up.set(0,l[d],0),o.lookAt(u[d],0,0)):v===1?(o.up.set(0,0,l[d]),o.lookAt(0,u[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,u[d]));let y=this._cubeSize;Xr(s,v*y,d>2?y:0,y,y),c.setRenderTarget(s),_&&c.render(x,o),c.render(e,o)}x.geometry.dispose(),x.material.dispose(),c.toneMapping=m,c.autoClear=p,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ps||e.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Xr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,mo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nh[(s-r-1)%nh.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,p=new lt(this._lodPlanes[s],u),m=u.uniforms,h=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Gi-1),_=r/x,f=isFinite(r)?1+Math.floor(c*_):Gi;f>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Gi}`);let d=[],v=0;for(let w=0;w<Gi;++w){let R=w/_,b=Math.exp(-R*R/2);d.push(b),w===0?v+=b:w<f&&(v+=2*b)}for(let w=0;w<d.length;w++)d[w]=d[w]/v;m.envMap.value=e.texture,m.samples.value=f,m.weights.value=d,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:y}=this;m.dTheta.value=x,m.mipInt.value=y-i;let g=this._sizeLods[s],A=3*g*(s>y-Es?s-y+Es:0),M=4*(this._cubeSize-g);Xr(t,A,M,3*g,2*g),l.setRenderTarget(t),l.render(p,mo)}};function Wm(n){let e=[],t=[],i=[],s=n,r=n-Es+1+eh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Es?l=eh[a-n+Es-1]:a===0&&(l=0),i.push(l);let u=1/(o-2),c=-u,p=1+u,m=[c,c,p,c,p,p,c,c,p,p,c,p],h=6,x=6,_=3,f=2,d=1,v=new Float32Array(_*x*h),y=new Float32Array(f*x*h),g=new Float32Array(d*x*h);for(let M=0;M<h;M++){let w=M%3*2/3-1,R=M>2?0:-1,b=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(b,_*x*M),y.set(m,f*x*M);let E=[M,M,M,M,M,M];g.set(E,d*x*M)}let A=new Tt;A.setAttribute("position",new Vt(v,_)),A.setAttribute("uv",new Vt(y,f)),A.setAttribute("faceIndex",new Vt(g,d)),e.push(A),s>Es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ih(n,e,t){let i=new oi(n,e,t);return i.texture.mapping=Ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Xm(n,e,t){let i=new Float32Array(Gi),s=new H(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function sh(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function rh(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function rc(){return`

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
	`}function qm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,u=l===Uo||l===No,c=l===Ps||l===Ls;if(u||c){let p=e.get(o),m=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return t===null&&(t=new pa(n)),p=u?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{let h=o.image;return u&&h&&h.height>0||c&&h&&s(h)?(t===null&&(t=new pa(n)),p=u?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",r),p.texture):null}}}return o}function s(o){let l=0,u=6;for(let c=0;c<u;c++)o[c]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Ym(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&tr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Zm(n,e,t,i){let s={},r=new WeakMap;function a(p){let m=p.target;m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);for(let x in m.morphAttributes){let _=m.morphAttributes[x];for(let f=0,d=_.length;f<d;f++)e.remove(_[f])}m.removeEventListener("dispose",a),delete s[m.id];let h=r.get(m);h&&(e.remove(h),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(p,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,t.memory.geometries++),m}function l(p){let m=p.attributes;for(let x in m)e.update(m[x],n.ARRAY_BUFFER);let h=p.morphAttributes;for(let x in h){let _=h[x];for(let f=0,d=_.length;f<d;f++)e.update(_[f],n.ARRAY_BUFFER)}}function u(p){let m=[],h=p.index,x=p.attributes.position,_=0;if(h!==null){let v=h.array;_=h.version;for(let y=0,g=v.length;y<g;y+=3){let A=v[y+0],M=v[y+1],w=v[y+2];m.push(A,M,M,w,w,A)}}else if(x!==void 0){let v=x.array;_=x.version;for(let y=0,g=v.length/3-1;y<g;y+=3){let A=y+0,M=y+1,w=y+2;m.push(A,M,M,w,w,A)}}else return;let f=new(Wh(m)?ha:ca)(m,1);f.version=_;let d=r.get(p);d&&e.remove(d),r.set(p,f)}function c(p){let m=r.get(p);if(m){let h=p.index;h!==null&&m.version<h.version&&u(p)}else u(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:c}}function $m(n,e,t){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,h){n.drawElements(i,h,r,m*a),t.update(h,i,1)}function u(m,h,x){x!==0&&(n.drawElementsInstanced(i,h,r,m*a,x),t.update(h,i,x))}function c(m,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,m,0,x);let f=0;for(let d=0;d<x;d++)f+=h[d];t.update(f,i,1)}function p(m,h,x,_){if(x===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<m.length;d++)u(m[d]/a,h[d],_[d]);else{f.multiDrawElementsInstancedWEBGL(i,h,0,r,m,0,_,0,x);let d=0;for(let v=0;v<x;v++)d+=h[v]*_[v];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=p}function Jm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Qm(n,e,t){let i=new WeakMap,s=new At;function r(a,o,l){let u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,m=i.get(o);if(m===void 0||m.count!==p){let b=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",b)};m!==void 0&&m.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;h===!0&&(y=1),x===!0&&(y=2),_===!0&&(y=3);let g=o.attributes.position.count*y,A=1;g>e.maxTextureSize&&(A=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let M=new Float32Array(g*A*4*p),w=new oa(M,g,A,p);w.type=Wn,w.needsUpdate=!0;let R=y*4;for(let E=0;E<p;E++){let D=f[E],Y=d[E],q=v[E],J=g*A*4*E;for(let oe=0;oe<D.count;oe++){let Q=oe*R;h===!0&&(s.fromBufferAttribute(D,oe),M[J+Q+0]=s.x,M[J+Q+1]=s.y,M[J+Q+2]=s.z,M[J+Q+3]=0),x===!0&&(s.fromBufferAttribute(Y,oe),M[J+Q+4]=s.x,M[J+Q+5]=s.y,M[J+Q+6]=s.z,M[J+Q+7]=0),_===!0&&(s.fromBufferAttribute(q,oe),M[J+Q+8]=s.x,M[J+Q+9]=s.y,M[J+Q+10]=s.z,M[J+Q+11]=q.itemSize===4?s.w:1)}}m={count:p,texture:w,size:new ve(g,A)},i.set(o,m),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<u.length;_++)h+=u[_];let x=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function jm(n,e,t,i){let s=new WeakMap;function r(l){let u=i.render.frame,c=l.geometry,p=e.get(l,c);if(s.get(p)!==u&&(e.update(p),s.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return p}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var ma=class extends ln{constructor(e,t,i,s,r,a,o,l,u,c=As){if(c!==As&&c!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===As&&(i=qi),i===void 0&&c===Us&&(i=Ds),super(null,s,r,a,o,l,c,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zh=new ln,ah=new ma(1,1),$h=new oa,Jh=new fl,Qh=new fa,oh=[],lh=[],ch=new Float32Array(16),hh=new Float32Array(9),uh=new Float32Array(4);function Bs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=oh[s];if(r===void 0&&(r=new Float32Array(s),oh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function La(n,e){let t=lh[e];t===void 0&&(t=new Int32Array(e),lh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Km(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function t0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function i0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;uh.set(i),n.uniformMatrix2fv(this.addr,!1,uh),Bt(t,i)}}function s0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;hh.set(i),n.uniformMatrix3fv(this.addr,!1,hh),Bt(t,i)}}function r0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;ch.set(i),n.uniformMatrix4fv(this.addr,!1,ch),Bt(t,i)}}function a0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function o0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function l0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function c0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function h0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function u0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function f0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function d0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function p0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ah.compareFunction=Gh,r=ah):r=Zh,t.setTexture2D(e||r,s)}function m0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jh,s)}function g0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Qh,s)}function _0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||$h,s)}function x0(n){switch(n){case 5126:return Km;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return u0;case 36295:return f0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}function v0(n,e){n.uniform1fv(this.addr,e)}function y0(n,e){let t=Bs(e,this.size,2);n.uniform2fv(this.addr,t)}function M0(n,e){let t=Bs(e,this.size,3);n.uniform3fv(this.addr,t)}function b0(n,e){let t=Bs(e,this.size,4);n.uniform4fv(this.addr,t)}function S0(n,e){let t=Bs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function E0(n,e){let t=Bs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function w0(n,e){let t=Bs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function T0(n,e){n.uniform1iv(this.addr,e)}function A0(n,e){n.uniform2iv(this.addr,e)}function R0(n,e){n.uniform3iv(this.addr,e)}function C0(n,e){n.uniform4iv(this.addr,e)}function I0(n,e){n.uniform1uiv(this.addr,e)}function P0(n,e){n.uniform2uiv(this.addr,e)}function L0(n,e){n.uniform3uiv(this.addr,e)}function D0(n,e){n.uniform4uiv(this.addr,e)}function U0(n,e,t){let i=this.cache,s=e.length,r=La(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Zh,r[a])}function N0(n,e,t){let i=this.cache,s=e.length,r=La(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jh,r[a])}function F0(n,e,t){let i=this.cache,s=e.length,r=La(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Qh,r[a])}function O0(n,e,t){let i=this.cache,s=e.length,r=La(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$h,r[a])}function B0(n){switch(n){case 5126:return v0;case 35664:return y0;case 35665:return M0;case 35666:return b0;case 35674:return S0;case 35675:return E0;case 35676:return w0;case 5124:case 35670:return T0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return I0;case 36294:return P0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}var gl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=x0(t.type)}},_l=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B0(t.type)}},xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},yo=/(\w+)(\])?(\[|\.)?/g;function fh(n,e){n.seq.push(e),n.map[e.id]=e}function z0(n,e,t){let i=n.name,s=i.length;for(yo.lastIndex=0;;){let r=yo.exec(i),a=yo.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){fh(t,u===void 0?new gl(o,n,e):new _l(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new xl(o),fh(t,p)),t=p}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);z0(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function dh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var k0=37297,H0=0;function V0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ph=new et;function G0(n){ut._getMatrix(ph,ut.workingColorSpace,n);let e=`mat3( ${ph.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Pa:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+V0(n.getShaderSource(e),a)}else return s}function W0(n,e){let t=G0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function X0(n,e){let t;switch(e){case ef:t="Linear";break;case tf:t="Reinhard";break;case nf:t="Cineon";break;case sf:t="ACESFilmic";break;case af:t="AgX";break;case of:t="Neutral";break;case rf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qr=new H;function q0(){ut.getLuminanceCoefficients(qr);let n=qr.x.toFixed(4),e=qr.y.toFixed(4),t=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function Z0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function nr(n){return n!==""}function gh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _h(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(n){return n.replace(J0,j0)}var Q0=new Map;function j0(n,e){let t=it[e];if(t===void 0){let i=Q0.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vl(t)}var K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(n){return n.replace(K0,eg)}function eg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function tg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(e="SHADOWMAP_TYPE_VSM"),e}function ng(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ps:case Ls:e="ENVMAP_TYPE_CUBE";break;case Ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ig(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ls&&(e="ENVMAP_MODE_REFRACTION"),e}function sg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zl:e="ENVMAP_BLENDING_MULTIPLY";break;case ju:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function rg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ag(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=tg(t),u=ng(t),c=ig(t),p=sg(t),m=rg(t),h=Y0(t),x=Z0(r),_=s.createProgram(),f,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(nr).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(nr).join(`
`),d.length>0&&(d+=`
`)):(f=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),d=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?it.tonemapping_pars_fragment:"",t.toneMapping!==Xn?X0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,W0("linearToOutputTexel",t.outputColorSpace),q0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nr).join(`
`)),a=vl(a),a=gh(a,t),a=_h(a,t),o=vl(o),o=gh(o,t),o=_h(o,t),a=xh(a),o=xh(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",t.glslVersion===Lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+f+a,g=v+d+o,A=dh(s,s.VERTEX_SHADER,y),M=dh(s,s.FRAGMENT_SHADER,g);s.attachShader(_,A),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(D){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(_).trim(),q=s.getShaderInfoLog(A).trim(),J=s.getShaderInfoLog(M).trim(),oe=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(oe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,M);else{let pe=mh(s,A,"vertex"),j=mh(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+pe+`
`+j)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(q===""||J==="")&&(Q=!1);Q&&(D.diagnostics={runnable:oe,programLog:Y,vertexShader:{log:q,prefix:f},fragmentShader:{log:J,prefix:d}})}s.deleteShader(A),s.deleteShader(M),R=new Cs(s,_),b=$0(s,_)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,k0)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=M,this}var og=0,yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ml(e),t.set(e,i)),i}},Ml=class{constructor(e){this.id=og++,this.code=e,this.usedTimes=0}};function lg(n,e,t,i,s,r,a){let o=new la,l=new yl,u=new Set,c=[],p=s.logarithmicDepthBuffer,m=s.vertexTextures,h=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return u.add(b),b===0?"uv":`uv${b}`}function f(b,E,D,Y,q){let J=Y.fog,oe=q.geometry,Q=b.isMeshStandardMaterial?Y.environment:null,pe=(b.isMeshStandardMaterial?t:e).get(b.envMap||Q),j=pe&&pe.mapping===Ia?pe.image.height:null,me=x[b.type];b.precision!==null&&(h=s.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let Ae=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,de=Ae!==void 0?Ae.length:0,Oe=0;oe.morphAttributes.position!==void 0&&(Oe=1),oe.morphAttributes.normal!==void 0&&(Oe=2),oe.morphAttributes.color!==void 0&&(Oe=3);let Me,ie,re,De;if(me){let ft=Vn[me];Me=ft.vertexShader,ie=ft.fragmentShader}else Me=b.vertexShader,ie=b.fragmentShader,l.update(b),re=l.getVertexShaderID(b),De=l.getFragmentShaderID(b);let ye=n.getRenderTarget(),k=n.state.buffers.depth.getReversed(),B=q.isInstancedMesh===!0,$=q.isBatchedMesh===!0,K=!!b.map,F=!!b.matcap,Z=!!pe,P=!!b.aoMap,ge=!!b.lightMap,ee=!!b.bumpMap,xe=!!b.normalMap,ue=!!b.displacementMap,Ie=!!b.emissiveMap,be=!!b.metalnessMap,I=!!b.roughnessMap,T=b.anisotropy>0,X=b.clearcoat>0,ne=b.dispersion>0,le=b.iridescence>0,ae=b.sheen>0,ke=b.transmission>0,Ce=T&&!!b.anisotropyMap,Ne=X&&!!b.clearcoatMap,nt=X&&!!b.clearcoatNormalMap,_e=X&&!!b.clearcoatRoughnessMap,Be=le&&!!b.iridescenceMap,qe=le&&!!b.iridescenceThicknessMap,Ze=ae&&!!b.sheenColorMap,ze=ae&&!!b.sheenRoughnessMap,at=!!b.specularMap,Je=!!b.specularColorMap,ht=!!b.specularIntensityMap,G=ke&&!!b.transmissionMap,Pe=ke&&!!b.thicknessMap,te=!!b.gradientMap,fe=!!b.alphaMap,Ue=b.alphaTest>0,Re=!!b.alphaHash,Qe=!!b.extensions,pt=Xn;b.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(pt=n.toneMapping);let gt={shaderID:me,shaderType:b.type,shaderName:b.name,vertexShader:Me,fragmentShader:ie,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:De,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:$,batchingColor:$&&q._colorsTexture!==null,instancing:B,instancingColor:B&&q.instanceColor!==null,instancingMorph:B&&q.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Os,alphaToCoverage:!!b.alphaToCoverage,map:K,matcap:F,envMap:Z,envMapMode:Z&&pe.mapping,envMapCubeUVHeight:j,aoMap:P,lightMap:ge,bumpMap:ee,normalMap:xe,displacementMap:m&&ue,emissiveMap:Ie,normalMapObjectSpace:xe&&b.normalMapType===uf,normalMapTangentSpace:xe&&b.normalMapType===nc,metalnessMap:be,roughnessMap:I,anisotropy:T,anisotropyMap:Ce,clearcoat:X,clearcoatMap:Ne,clearcoatNormalMap:nt,clearcoatRoughnessMap:_e,dispersion:ne,iridescence:le,iridescenceMap:Be,iridescenceThicknessMap:qe,sheen:ae,sheenColorMap:Ze,sheenRoughnessMap:ze,specularMap:at,specularColorMap:Je,specularIntensityMap:ht,transmission:ke,transmissionMap:G,thicknessMap:Pe,gradientMap:te,opaque:b.transparent===!1&&b.blending===Ts&&b.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ue,alphaHash:Re,combine:b.combine,mapUv:K&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:ge&&_(b.lightMap.channel),bumpMapUv:ee&&_(b.bumpMap.channel),normalMapUv:xe&&_(b.normalMap.channel),displacementMapUv:ue&&_(b.displacementMap.channel),emissiveMapUv:Ie&&_(b.emissiveMap.channel),metalnessMapUv:be&&_(b.metalnessMap.channel),roughnessMapUv:I&&_(b.roughnessMap.channel),anisotropyMapUv:Ce&&_(b.anisotropyMap.channel),clearcoatMapUv:Ne&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:nt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ze&&_(b.sheenRoughnessMap.channel),specularMapUv:at&&_(b.specularMap.channel),specularColorMapUv:Je&&_(b.specularColorMap.channel),specularIntensityMapUv:ht&&_(b.specularIntensityMap.channel),transmissionMapUv:G&&_(b.transmissionMap.channel),thicknessMapUv:Pe&&_(b.thicknessMap.channel),alphaMapUv:fe&&_(b.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(xe||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!oe.attributes.uv&&(K||fe),fog:!!J,useFog:b.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:k,skinning:q.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Oe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:K&&b.map.isVideoTexture===!0&&ut.getTransfer(b.map.colorSpace)===_t,decodeVideoTextureEmissive:Ie&&b.emissiveMap.isVideoTexture===!0&&ut.getTransfer(b.emissiveMap.colorSpace)===_t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Et,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Qe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&b.extensions.multiDraw===!0||$)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return gt.vertexUv1s=u.has(1),gt.vertexUv2s=u.has(2),gt.vertexUv3s=u.has(3),u.clear(),gt}function d(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)E.push(D),E.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(v(E,b),y(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function v(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function y(b,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),b.push(o.mask)}function g(b){let E=x[b.type],D;if(E){let Y=Vn[E];D=jf.clone(Y.uniforms)}else D=b.uniforms;return D}function A(b,E){let D;for(let Y=0,q=c.length;Y<q;Y++){let J=c[Y];if(J.cacheKey===E){D=J,++D.usedTimes;break}}return D===void 0&&(D=new ag(n,E,b,r),c.push(D)),D}function M(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),b.destroy()}}function w(b){l.remove(b)}function R(){l.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:g,acquireProgram:A,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:R}}function cg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function hg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function yh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p,m,h,x,_,f){let d=n[e];return d===void 0?(d={id:p.id,object:p,geometry:m,material:h,groupOrder:x,renderOrder:p.renderOrder,z:_,group:f},n[e]=d):(d.id=p.id,d.object=p,d.geometry=m,d.material=h,d.groupOrder=x,d.renderOrder=p.renderOrder,d.z=_,d.group=f),e++,d}function o(p,m,h,x,_,f){let d=a(p,m,h,x,_,f);h.transmission>0?i.push(d):h.transparent===!0?s.push(d):t.push(d)}function l(p,m,h,x,_,f){let d=a(p,m,h,x,_,f);h.transmission>0?i.unshift(d):h.transparent===!0?s.unshift(d):t.unshift(d)}function u(p,m){t.length>1&&t.sort(p||hg),i.length>1&&i.sort(m||yh),s.length>1&&s.sort(m||yh)}function c(){for(let p=e,m=n.length;p<m;p++){let h=n[p];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:u}}function ug(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Mh,n.set(i,[a])):s>=r.length?(a=new Mh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function fg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new $e};break;case"SpotLight":t={position:new H,direction:new H,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function dg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var pg=0;function mg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gg(n){let e=new fg,t=dg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new H);let s=new H,r=new mt,a=new mt;function o(u){let c=0,p=0,m=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let h=0,x=0,_=0,f=0,d=0,v=0,y=0,g=0,A=0,M=0,w=0;u.sort(mg);for(let b=0,E=u.length;b<E;b++){let D=u[b],Y=D.color,q=D.intensity,J=D.distance,oe=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=Y.r*q,p+=Y.g*q,m+=Y.b*q;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(D.sh.coefficients[Q],q);w++}else if(D.isDirectionalLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let pe=D.shadow,j=t.get(D);j.shadowIntensity=pe.intensity,j.shadowBias=pe.bias,j.shadowNormalBias=pe.normalBias,j.shadowRadius=pe.radius,j.shadowMapSize=pe.mapSize,i.directionalShadow[h]=j,i.directionalShadowMap[h]=oe,i.directionalShadowMatrix[h]=D.shadow.matrix,v++}i.directional[h]=Q,h++}else if(D.isSpotLight){let Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(Y).multiplyScalar(q),Q.distance=J,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,i.spot[_]=Q;let pe=D.shadow;if(D.map&&(i.spotLightMap[A]=D.map,A++,pe.updateMatrices(D),D.castShadow&&M++),i.spotLightMatrix[_]=pe.matrix,D.castShadow){let j=t.get(D);j.shadowIntensity=pe.intensity,j.shadowBias=pe.bias,j.shadowNormalBias=pe.normalBias,j.shadowRadius=pe.radius,j.shadowMapSize=pe.mapSize,i.spotShadow[_]=j,i.spotShadowMap[_]=oe,g++}_++}else if(D.isRectAreaLight){let Q=e.get(D);Q.color.copy(Y).multiplyScalar(q),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),i.rectArea[f]=Q,f++}else if(D.isPointLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let pe=D.shadow,j=t.get(D);j.shadowIntensity=pe.intensity,j.shadowBias=pe.bias,j.shadowNormalBias=pe.normalBias,j.shadowRadius=pe.radius,j.shadowMapSize=pe.mapSize,j.shadowCameraNear=pe.camera.near,j.shadowCameraFar=pe.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=oe,i.pointShadowMatrix[x]=D.shadow.matrix,y++}i.point[x]=Q,x++}else if(D.isHemisphereLight){let Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(q),Q.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[d]=Q,d++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=p,i.ambient[2]=m;let R=i.hash;(R.directionalLength!==h||R.pointLength!==x||R.spotLength!==_||R.rectAreaLength!==f||R.hemiLength!==d||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==g||R.numSpotMaps!==A||R.numLightProbes!==w)&&(i.directional.length=h,i.spot.length=_,i.rectArea.length=f,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=g+A-M,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=w,R.directionalLength=h,R.pointLength=x,R.spotLength=_,R.rectAreaLength=f,R.hemiLength=d,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=g,R.numSpotMaps=A,R.numLightProbes=w,i.version=pg++)}function l(u,c){let p=0,m=0,h=0,x=0,_=0,f=c.matrixWorldInverse;for(let d=0,v=u.length;d<v;d++){let y=u[d];if(y.isDirectionalLight){let g=i.directional[p];g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(f),p++}else if(y.isSpotLight){let g=i.spot[h];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(f),g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(f),h++}else if(y.isRectAreaLight){let g=i.rectArea[x];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let g=i.point[m];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){let g=i.hemi[_];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function bh(n){let e=new gg(n),t=[],i=[];function s(c){u.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function a(c){i.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function _g(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bh(n),e.set(s,[o])):r>=a.length?(o=new bh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var bl=class extends wi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends wi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vg=`uniform sampler2D shadow_pass;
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
}`;function yg(n,e,t){let i=new hr,s=new ve,r=new ve,a=new At,o=new bl({depthPacking:hf}),l=new Sl,u={},c=t.maxTextureSize,p={[qn]:on,[on]:qn,[Et]:Et},m=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:xg,fragmentShader:vg}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let x=new Tt;x.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new lt(x,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let d=this.type;this.render=function(M,w,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let b=n.getRenderTarget(),E=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(bi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let q=d!==ti&&this.type===ti,J=d===ti&&this.type!==ti;for(let oe=0,Q=M.length;oe<Q;oe++){let pe=M[oe],j=pe.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let me=j.getFrameExtents();if(s.multiply(me),r.copy(j.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/me.x),s.x=r.x*me.x,j.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/me.y),s.y=r.y*me.y,j.mapSize.y=r.y)),j.map===null||q===!0||J===!0){let de=this.type!==ti?{minFilter:gn,magFilter:gn}:{};j.map!==null&&j.map.dispose(),j.map=new oi(s.x,s.y,de),j.map.texture.name=pe.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let Ae=j.getViewportCount();for(let de=0;de<Ae;de++){let Oe=j.getViewport(de);a.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),Y.viewport(a),j.updateMatrices(pe,de),i=j.getFrustum(),g(w,R,j.camera,pe,this.type)}j.isPointLightShadow!==!0&&this.type===ti&&v(j,R),j.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(b,E,D)};function v(M,w){let R=e.update(_);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new oi(s.x,s.y)),m.uniforms.shadow_pass.value=M.map.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(w,null,R,m,_,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(w,null,R,h,_,null)}function y(M,w,R,b){let E=null,D=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)E=D;else if(E=R.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let Y=E.uuid,q=w.uuid,J=u[Y];J===void 0&&(J={},u[Y]=J);let oe=J[q];oe===void 0&&(oe=E.clone(),J[q]=oe,w.addEventListener("dispose",A)),E=oe}if(E.visible=w.visible,E.wireframe=w.wireframe,b===ti?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:p[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let Y=n.properties.get(E);Y.light=R}return E}function g(M,w,R,b,E){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===ti)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let q=e.update(M),J=M.material;if(Array.isArray(J)){let oe=q.groups;for(let Q=0,pe=oe.length;Q<pe;Q++){let j=oe[Q],me=J[j.materialIndex];if(me&&me.visible){let Ae=y(M,me,b,E);M.onBeforeShadow(n,M,w,R,q,Ae,j),n.renderBufferDirect(R,null,q,Ae,M,j),M.onAfterShadow(n,M,w,R,q,Ae,j)}}}else if(J.visible){let oe=y(M,J,b,E);M.onBeforeShadow(n,M,w,R,q,oe,null),n.renderBufferDirect(R,null,q,oe,M,null),M.onAfterShadow(n,M,w,R,q,oe,null)}}let Y=M.children;for(let q=0,J=Y.length;q<J;q++)g(Y[q],w,R,b,E)}function A(M){M.target.removeEventListener("dispose",A);for(let R in u){let b=u[R],E=M.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}var Mg={[Ao]:Ro,[Co]:Lo,[Io]:Do,[Is]:Po,[Ro]:Ao,[Lo]:Co,[Do]:Io,[Po]:Is};function bg(n,e){function t(){let G=!1,Pe=new At,te=null,fe=new At(0,0,0,0);return{setMask:function(Ue){te!==Ue&&!G&&(n.colorMask(Ue,Ue,Ue,Ue),te=Ue)},setLocked:function(Ue){G=Ue},setClear:function(Ue,Re,Qe,pt,gt){gt===!0&&(Ue*=pt,Re*=pt,Qe*=pt),Pe.set(Ue,Re,Qe,pt),fe.equals(Pe)===!1&&(n.clearColor(Ue,Re,Qe,pt),fe.copy(Pe))},reset:function(){G=!1,te=null,fe.set(-1,0,0,0)}}}function i(){let G=!1,Pe=!1,te=null,fe=null,Ue=null;return{setReversed:function(Re){if(Pe!==Re){let Qe=e.get("EXT_clip_control");Pe?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);let pt=Ue;Ue=null,this.setClear(pt)}Pe=Re},getReversed:function(){return Pe},setTest:function(Re){Re?ye(n.DEPTH_TEST):k(n.DEPTH_TEST)},setMask:function(Re){te!==Re&&!G&&(n.depthMask(Re),te=Re)},setFunc:function(Re){if(Pe&&(Re=Mg[Re]),fe!==Re){switch(Re){case Ao:n.depthFunc(n.NEVER);break;case Ro:n.depthFunc(n.ALWAYS);break;case Co:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case Io:n.depthFunc(n.EQUAL);break;case Po:n.depthFunc(n.GEQUAL);break;case Lo:n.depthFunc(n.GREATER);break;case Do:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Re}},setLocked:function(Re){G=Re},setClear:function(Re){Ue!==Re&&(Pe&&(Re=1-Re),n.clearDepth(Re),Ue=Re)},reset:function(){G=!1,te=null,fe=null,Ue=null,Pe=!1}}}function s(){let G=!1,Pe=null,te=null,fe=null,Ue=null,Re=null,Qe=null,pt=null,gt=null;return{setTest:function(ft){G||(ft?ye(n.STENCIL_TEST):k(n.STENCIL_TEST))},setMask:function(ft){Pe!==ft&&!G&&(n.stencilMask(ft),Pe=ft)},setFunc:function(ft,Dt,fn){(te!==ft||fe!==Dt||Ue!==fn)&&(n.stencilFunc(ft,Dt,fn),te=ft,fe=Dt,Ue=fn)},setOp:function(ft,Dt,fn){(Re!==ft||Qe!==Dt||pt!==fn)&&(n.stencilOp(ft,Dt,fn),Re=ft,Qe=Dt,pt=fn)},setLocked:function(ft){G=ft},setClear:function(ft){gt!==ft&&(n.clearStencil(ft),gt=ft)},reset:function(){G=!1,Pe=null,te=null,fe=null,Ue=null,Re=null,Qe=null,pt=null,gt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,u=new WeakMap,c={},p={},m=new WeakMap,h=[],x=null,_=!1,f=null,d=null,v=null,y=null,g=null,A=null,M=null,w=new $e(0,0,0),R=0,b=!1,E=null,D=null,Y=null,q=null,J=null,oe=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,pe=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(j)[1]),Q=pe>=1):j.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Q=pe>=2);let me=null,Ae={},de=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),Me=new At().fromArray(de),ie=new At().fromArray(Oe);function re(G,Pe,te,fe){let Ue=new Uint8Array(4),Re=n.createTexture();n.bindTexture(G,Re),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<te;Qe++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Pe,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(Pe+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return Re}let De={};De[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(n.DEPTH_TEST),a.setFunc(Is),ee(!1),xe(Sc),ye(n.CULL_FACE),P(bi);function ye(G){c[G]!==!0&&(n.enable(G),c[G]=!0)}function k(G){c[G]!==!1&&(n.disable(G),c[G]=!1)}function B(G,Pe){return p[G]!==Pe?(n.bindFramebuffer(G,Pe),p[G]=Pe,G===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Pe),G===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Pe),!0):!1}function $(G,Pe){let te=h,fe=!1;if(G){te=m.get(Pe),te===void 0&&(te=[],m.set(Pe,te));let Ue=G.textures;if(te.length!==Ue.length||te[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Qe=Ue.length;Re<Qe;Re++)te[Re]=n.COLOR_ATTACHMENT0+Re;te.length=Ue.length,fe=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,fe=!0);fe&&n.drawBuffers(te)}function K(G){return x!==G?(n.useProgram(G),x=G,!0):!1}let F={[Hi]:n.FUNC_ADD,[Nu]:n.FUNC_SUBTRACT,[Fu]:n.FUNC_REVERSE_SUBTRACT};F[Ou]=n.MIN,F[Bu]=n.MAX;let Z={[zu]:n.ZERO,[ku]:n.ONE,[Hu]:n.SRC_COLOR,[wo]:n.SRC_ALPHA,[Yu]:n.SRC_ALPHA_SATURATE,[Xu]:n.DST_COLOR,[Gu]:n.DST_ALPHA,[Vu]:n.ONE_MINUS_SRC_COLOR,[To]:n.ONE_MINUS_SRC_ALPHA,[qu]:n.ONE_MINUS_DST_COLOR,[Wu]:n.ONE_MINUS_DST_ALPHA,[Zu]:n.CONSTANT_COLOR,[$u]:n.ONE_MINUS_CONSTANT_COLOR,[Ju]:n.CONSTANT_ALPHA,[Qu]:n.ONE_MINUS_CONSTANT_ALPHA};function P(G,Pe,te,fe,Ue,Re,Qe,pt,gt,ft){if(G===bi){_===!0&&(k(n.BLEND),_=!1);return}if(_===!1&&(ye(n.BLEND),_=!0),G!==Uu){if(G!==f||ft!==b){if((d!==Hi||g!==Hi)&&(n.blendEquation(n.FUNC_ADD),d=Hi,g=Hi),ft)switch(G){case Ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ec:n.blendFunc(n.ONE,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ec:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,y=null,A=null,M=null,w.set(0,0,0),R=0,f=G,b=ft}return}Ue=Ue||Pe,Re=Re||te,Qe=Qe||fe,(Pe!==d||Ue!==g)&&(n.blendEquationSeparate(F[Pe],F[Ue]),d=Pe,g=Ue),(te!==v||fe!==y||Re!==A||Qe!==M)&&(n.blendFuncSeparate(Z[te],Z[fe],Z[Re],Z[Qe]),v=te,y=fe,A=Re,M=Qe),(pt.equals(w)===!1||gt!==R)&&(n.blendColor(pt.r,pt.g,pt.b,gt),w.copy(pt),R=gt),f=G,b=!1}function ge(G,Pe){G.side===Et?k(n.CULL_FACE):ye(n.CULL_FACE);let te=G.side===on;Pe&&(te=!te),ee(te),G.blending===Ts&&G.transparent===!1?P(bi):P(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let fe=G.stencilWrite;o.setTest(fe),fe&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ie(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):k(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(G){E!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),E=G)}function xe(G){G!==Lu?(ye(n.CULL_FACE),G!==D&&(G===Sc?n.cullFace(n.BACK):G===Du?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):k(n.CULL_FACE),D=G}function ue(G){G!==Y&&(Q&&n.lineWidth(G),Y=G)}function Ie(G,Pe,te){G?(ye(n.POLYGON_OFFSET_FILL),(q!==Pe||J!==te)&&(n.polygonOffset(Pe,te),q=Pe,J=te)):k(n.POLYGON_OFFSET_FILL)}function be(G){G?ye(n.SCISSOR_TEST):k(n.SCISSOR_TEST)}function I(G){G===void 0&&(G=n.TEXTURE0+oe-1),me!==G&&(n.activeTexture(G),me=G)}function T(G,Pe,te){te===void 0&&(me===null?te=n.TEXTURE0+oe-1:te=me);let fe=Ae[te];fe===void 0&&(fe={type:void 0,texture:void 0},Ae[te]=fe),(fe.type!==G||fe.texture!==Pe)&&(me!==te&&(n.activeTexture(te),me=te),n.bindTexture(G,Pe||De[G]),fe.type=G,fe.texture=Pe)}function X(){let G=Ae[me];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ne(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ze(G){Me.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Me.copy(G))}function ze(G){ie.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ie.copy(G))}function at(G,Pe){let te=u.get(Pe);te===void 0&&(te=new WeakMap,u.set(Pe,te));let fe=te.get(G);fe===void 0&&(fe=n.getUniformBlockIndex(Pe,G.name),te.set(G,fe))}function Je(G,Pe){let fe=u.get(Pe).get(G);l.get(Pe)!==fe&&(n.uniformBlockBinding(Pe,fe,G.__bindingPointIndex),l.set(Pe,fe))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},me=null,Ae={},p={},m=new WeakMap,h=[],x=null,_=!1,f=null,d=null,v=null,y=null,g=null,A=null,M=null,w=new $e(0,0,0),R=0,b=!1,E=null,D=null,Y=null,q=null,J=null,Me.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:k,bindFramebuffer:B,drawBuffers:$,useProgram:K,setBlending:P,setMaterial:ge,setFlipSided:ee,setCullFace:xe,setLineWidth:ue,setPolygonOffset:Ie,setScissorTest:be,activeTexture:I,bindTexture:T,unbindTexture:X,compressedTexImage2D:ne,compressedTexImage3D:le,texImage2D:Be,texImage3D:qe,updateUBOMapping:at,uniformBlockBinding:Je,texStorage2D:nt,texStorage3D:_e,texSubImage2D:ae,texSubImage3D:ke,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Ne,scissor:Ze,viewport:ze,reset:ht}}function Sh(n,e,t,i){let s=Sg(i);switch(t){case Oh:return n*e;case zh:return n*e;case kh:return n*e*2;case jl:return n*e/s.components*s.byteLength;case Kl:return n*e/s.components*s.byteLength;case Hh:return n*e*2/s.components*s.byteLength;case ec:return n*e*2/s.components*s.byteLength;case Bh:return n*e*3/s.components*s.byteLength;case Un:return n*e*4/s.components*s.byteLength;case tc:return n*e*4/s.components*s.byteLength;case jr:case Kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bo:case ko:return Math.max(n,16)*Math.max(e,8)/4;case Oo:case zo:return Math.max(n,8)*Math.max(e,8)/2;case Ho:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case na:case sl:case rl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vh:case al:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ol:case ll:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sg(n){switch(n){case ai:case Uh:return{byteLength:1,components:1};case lr:case Nh:case _r:return{byteLength:2,components:1};case Jl:case Ql:return{byteLength:2,components:4};case qi:case $l:case Wn:return{byteLength:4,components:1};case Fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Eg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ve,c=new WeakMap,p,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return h?new OffscreenCanvas(I,T):ra("canvas")}function _(I,T,X){let ne=1,le=be(I);if((le.width>X||le.height>X)&&(ne=X/Math.max(le.width,le.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ae=Math.floor(ne*le.width),ke=Math.floor(ne*le.height);p===void 0&&(p=x(ae,ke));let Ce=T?x(ae,ke):p;return Ce.width=ae,Ce.height=ke,Ce.getContext("2d").drawImage(I,0,0,ae,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ae+"x"+ke+")."),Ce}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function f(I){return I.generateMipmaps}function d(I){n.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,T,X,ne,le=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ae=T;if(T===n.RED&&(X===n.FLOAT&&(ae=n.R32F),X===n.HALF_FLOAT&&(ae=n.R16F),X===n.UNSIGNED_BYTE&&(ae=n.R8)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ae=n.R8UI),X===n.UNSIGNED_SHORT&&(ae=n.R16UI),X===n.UNSIGNED_INT&&(ae=n.R32UI),X===n.BYTE&&(ae=n.R8I),X===n.SHORT&&(ae=n.R16I),X===n.INT&&(ae=n.R32I)),T===n.RG&&(X===n.FLOAT&&(ae=n.RG32F),X===n.HALF_FLOAT&&(ae=n.RG16F),X===n.UNSIGNED_BYTE&&(ae=n.RG8)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ae=n.RG8UI),X===n.UNSIGNED_SHORT&&(ae=n.RG16UI),X===n.UNSIGNED_INT&&(ae=n.RG32UI),X===n.BYTE&&(ae=n.RG8I),X===n.SHORT&&(ae=n.RG16I),X===n.INT&&(ae=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),X===n.UNSIGNED_INT&&(ae=n.RGB32UI),X===n.BYTE&&(ae=n.RGB8I),X===n.SHORT&&(ae=n.RGB16I),X===n.INT&&(ae=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),X===n.UNSIGNED_INT&&(ae=n.RGBA32UI),X===n.BYTE&&(ae=n.RGBA8I),X===n.SHORT&&(ae=n.RGBA16I),X===n.INT&&(ae=n.RGBA32I)),T===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),T===n.RGBA){let ke=le?Pa:ut.getTransfer(ne);X===n.FLOAT&&(ae=n.RGBA32F),X===n.HALF_FLOAT&&(ae=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ae=ke===_t?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function g(I,T){let X;return I?T===null||T===qi||T===Ds?X=n.DEPTH24_STENCIL8:T===Wn?X=n.DEPTH32F_STENCIL8:T===lr&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===Ds?X=n.DEPTH_COMPONENT24:T===Wn?X=n.DEPTH_COMPONENT32F:T===lr&&(X=n.DEPTH_COMPONENT16),X}function A(I,T){return f(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==Gn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function M(I){let T=I.target;T.removeEventListener("dispose",M),R(T),T.isVideoTexture&&c.delete(T)}function w(I){let T=I.target;T.removeEventListener("dispose",w),E(T)}function R(I){let T=i.get(I);if(T.__webglInit===void 0)return;let X=I.source,ne=m.get(X);if(ne){let le=ne[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&b(I),Object.keys(ne).length===0&&m.delete(X)}i.remove(I)}function b(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let X=I.source,ne=m.get(X);delete ne[T.__cacheKey],a.memory.textures--}function E(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let le=0;le<T.__webglFramebuffer[ne].length;le++)n.deleteFramebuffer(T.__webglFramebuffer[ne][le]);else n.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)n.deleteFramebuffer(T.__webglFramebuffer[ne]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let X=I.textures;for(let ne=0,le=X.length;ne<le;ne++){let ae=i.get(X[ne]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(X[ne])}i.remove(I)}let D=0;function Y(){D=0}function q(){let I=D;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function J(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function oe(I,T){let X=i.get(I);if(I.isVideoTexture&&ue(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){let ne=I.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(X,I,T);return}}t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function Q(I,T){let X=i.get(I);if(I.version>0&&X.__version!==I.version){ie(X,I,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function pe(I,T){let X=i.get(I);if(I.version>0&&X.__version!==I.version){ie(X,I,T);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function j(I,T){let X=i.get(I);if(I.version>0&&X.__version!==I.version){re(X,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}let me={[ri]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[Fo]:n.MIRRORED_REPEAT},Ae={[gn]:n.NEAREST,[lf]:n.NEAREST_MIPMAP_NEAREST,[Tr]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[qa]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},de={[ff]:n.NEVER,[xf]:n.ALWAYS,[df]:n.LESS,[Gh]:n.LEQUAL,[pf]:n.EQUAL,[_f]:n.GEQUAL,[mf]:n.GREATER,[gf]:n.NOTEQUAL};function Oe(I,T){if(T.type===Wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Gn||T.magFilter===qa||T.magFilter===Tr||T.magFilter===Xi||T.minFilter===Gn||T.minFilter===qa||T.minFilter===Tr||T.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,me[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,me[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,me[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ae[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ae[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,de[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==Tr&&T.minFilter!==Xi||T.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Me(I,T){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",M));let ne=T.source,le=m.get(ne);le===void 0&&(le={},m.set(ne,le));let ae=J(T);if(ae!==I.__cacheKey){le[ae]===void 0&&(le[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),le[ae].usedTimes++;let ke=le[I.__cacheKey];ke!==void 0&&(le[I.__cacheKey].usedTimes--,ke.usedTimes===0&&b(T)),I.__cacheKey=ae,I.__webglTexture=le[ae].texture}return X}function ie(I,T,X){let ne=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=n.TEXTURE_3D);let le=Me(I,T),ae=T.source;t.bindTexture(ne,I.__webglTexture,n.TEXTURE0+X);let ke=i.get(ae);if(ae.version!==ke.__version||le===!0){t.activeTexture(n.TEXTURE0+X);let Ce=ut.getPrimaries(ut.workingColorSpace),Ne=T.colorSpace===Mi?null:ut.getPrimaries(T.colorSpace),nt=T.colorSpace===Mi||Ce===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let _e=_(T.image,!1,s.maxTextureSize);_e=Ie(T,_e);let Be=r.convert(T.format,T.colorSpace),qe=r.convert(T.type),Ze=y(T.internalFormat,Be,qe,T.colorSpace,T.isVideoTexture);Oe(ne,T);let ze,at=T.mipmaps,Je=T.isVideoTexture!==!0,ht=ke.__version===void 0||le===!0,G=ae.dataReady,Pe=A(T,_e);if(T.isDepthTexture)Ze=g(T.format===Us,T.type),ht&&(Je?t.texStorage2D(n.TEXTURE_2D,1,Ze,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,Ze,_e.width,_e.height,0,Be,qe,null));else if(T.isDataTexture)if(at.length>0){Je&&ht&&t.texStorage2D(n.TEXTURE_2D,Pe,Ze,at[0].width,at[0].height);for(let te=0,fe=at.length;te<fe;te++)ze=at[te],Je?G&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ze.width,ze.height,Be,qe,ze.data):t.texImage2D(n.TEXTURE_2D,te,Ze,ze.width,ze.height,0,Be,qe,ze.data);T.generateMipmaps=!1}else Je?(ht&&t.texStorage2D(n.TEXTURE_2D,Pe,Ze,_e.width,_e.height),G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e.width,_e.height,Be,qe,_e.data)):t.texImage2D(n.TEXTURE_2D,0,Ze,_e.width,_e.height,0,Be,qe,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Je&&ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Ze,at[0].width,at[0].height,_e.depth);for(let te=0,fe=at.length;te<fe;te++)if(ze=at[te],T.format!==Un)if(Be!==null)if(Je){if(G)if(T.layerUpdates.size>0){let Ue=Sh(ze.width,ze.height,T.format,T.type);for(let Re of T.layerUpdates){let Qe=ze.data.subarray(Re*Ue/ze.data.BYTES_PER_ELEMENT,(Re+1)*Ue/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Re,ze.width,ze.height,1,Be,Qe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ze.width,ze.height,_e.depth,Be,ze.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Ze,ze.width,ze.height,_e.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?G&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ze.width,ze.height,_e.depth,Be,qe,ze.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Ze,ze.width,ze.height,_e.depth,0,Be,qe,ze.data)}else{Je&&ht&&t.texStorage2D(n.TEXTURE_2D,Pe,Ze,at[0].width,at[0].height);for(let te=0,fe=at.length;te<fe;te++)ze=at[te],T.format!==Un?Be!==null?Je?G&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,ze.width,ze.height,Be,ze.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Ze,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?G&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ze.width,ze.height,Be,qe,ze.data):t.texImage2D(n.TEXTURE_2D,te,Ze,ze.width,ze.height,0,Be,qe,ze.data)}else if(T.isDataArrayTexture)if(Je){if(ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Ze,_e.width,_e.height,_e.depth),G)if(T.layerUpdates.size>0){let te=Sh(_e.width,_e.height,T.format,T.type);for(let fe of T.layerUpdates){let Ue=_e.data.subarray(fe*te/_e.data.BYTES_PER_ELEMENT,(fe+1)*te/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,_e.width,_e.height,1,Be,qe,Ue)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Be,qe,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ze,_e.width,_e.height,_e.depth,0,Be,qe,_e.data);else if(T.isData3DTexture)Je?(ht&&t.texStorage3D(n.TEXTURE_3D,Pe,Ze,_e.width,_e.height,_e.depth),G&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Be,qe,_e.data)):t.texImage3D(n.TEXTURE_3D,0,Ze,_e.width,_e.height,_e.depth,0,Be,qe,_e.data);else if(T.isFramebufferTexture){if(ht)if(Je)t.texStorage2D(n.TEXTURE_2D,Pe,Ze,_e.width,_e.height);else{let te=_e.width,fe=_e.height;for(let Ue=0;Ue<Pe;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,Ze,te,fe,0,Be,qe,null),te>>=1,fe>>=1}}else if(at.length>0){if(Je&&ht){let te=be(at[0]);t.texStorage2D(n.TEXTURE_2D,Pe,Ze,te.width,te.height)}for(let te=0,fe=at.length;te<fe;te++)ze=at[te],Je?G&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Be,qe,ze):t.texImage2D(n.TEXTURE_2D,te,Ze,Be,qe,ze);T.generateMipmaps=!1}else if(Je){if(ht){let te=be(_e);t.texStorage2D(n.TEXTURE_2D,Pe,Ze,te.width,te.height)}G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Be,qe,_e)}else t.texImage2D(n.TEXTURE_2D,0,Ze,Be,qe,_e);f(T)&&d(ne),ke.__version=ae.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function re(I,T,X){if(T.image.length!==6)return;let ne=Me(I,T),le=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+X);let ae=i.get(le);if(le.version!==ae.__version||ne===!0){t.activeTexture(n.TEXTURE0+X);let ke=ut.getPrimaries(ut.workingColorSpace),Ce=T.colorSpace===Mi?null:ut.getPrimaries(T.colorSpace),Ne=T.colorSpace===Mi||ke===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let nt=T.isCompressedTexture||T.image[0].isCompressedTexture,_e=T.image[0]&&T.image[0].isDataTexture,Be=[];for(let fe=0;fe<6;fe++)!nt&&!_e?Be[fe]=_(T.image[fe],!0,s.maxCubemapSize):Be[fe]=_e?T.image[fe].image:T.image[fe],Be[fe]=Ie(T,Be[fe]);let qe=Be[0],Ze=r.convert(T.format,T.colorSpace),ze=r.convert(T.type),at=y(T.internalFormat,Ze,ze,T.colorSpace),Je=T.isVideoTexture!==!0,ht=ae.__version===void 0||ne===!0,G=le.dataReady,Pe=A(T,qe);Oe(n.TEXTURE_CUBE_MAP,T);let te;if(nt){Je&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,at,qe.width,qe.height);for(let fe=0;fe<6;fe++){te=Be[fe].mipmaps;for(let Ue=0;Ue<te.length;Ue++){let Re=te[Ue];T.format!==Un?Ze!==null?Je?G&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue,0,0,Re.width,Re.height,Ze,Re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue,at,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue,0,0,Re.width,Re.height,Ze,ze,Re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue,at,Re.width,Re.height,0,Ze,ze,Re.data)}}}else{if(te=T.mipmaps,Je&&ht){te.length>0&&Pe++;let fe=be(Be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,at,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(_e){Je?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Be[fe].width,Be[fe].height,Ze,ze,Be[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,at,Be[fe].width,Be[fe].height,0,Ze,ze,Be[fe].data);for(let Ue=0;Ue<te.length;Ue++){let Qe=te[Ue].image[fe].image;Je?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue+1,0,0,Qe.width,Qe.height,Ze,ze,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue+1,at,Qe.width,Qe.height,0,Ze,ze,Qe.data)}}else{Je?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ze,ze,Be[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,at,Ze,ze,Be[fe]);for(let Ue=0;Ue<te.length;Ue++){let Re=te[Ue];Je?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue+1,0,0,Ze,ze,Re.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue+1,at,Ze,ze,Re.image[fe])}}}f(T)&&d(n.TEXTURE_CUBE_MAP),ae.__version=le.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function De(I,T,X,ne,le,ae){let ke=r.convert(X.format,X.colorSpace),Ce=r.convert(X.type),Ne=y(X.internalFormat,ke,Ce,X.colorSpace),nt=i.get(T),_e=i.get(X);if(_e.__renderTarget=T,!nt.__hasExternalTextures){let Be=Math.max(1,T.width>>ae),qe=Math.max(1,T.height>>ae);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,ae,Ne,Be,qe,T.depth,0,ke,Ce,null):t.texImage2D(le,ae,Ne,Be,qe,0,ke,Ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),xe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,le,_e.__webglTexture,0,ee(T)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,le,_e.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(I,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let ne=T.depthTexture,le=ne&&ne.isDepthTexture?ne.type:null,ae=g(T.stencilBuffer,le),ke=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=ee(T);xe(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,ae,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,ae,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ae,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,I)}else{let ne=T.textures;for(let le=0;le<ne.length;le++){let ae=ne[le],ke=r.convert(ae.format,ae.colorSpace),Ce=r.convert(ae.type),Ne=y(ae.internalFormat,ke,Ce,ae.colorSpace),nt=ee(T);X&&xe(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,Ne,T.width,T.height):xe(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,Ne,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function k(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=i.get(T.depthTexture);ne.__renderTarget=T,(!ne.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),oe(T.depthTexture,0);let le=ne.__webglTexture,ae=ee(T);if(T.depthTexture.format===As)xe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(T.depthTexture.format===Us)xe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function B(I){let T=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",le)};ne.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=ne}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");k(T.__webglFramebuffer,I)}else if(X){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=n.createRenderbuffer(),ye(T.__webglDepthbuffer[ne],I,!1);else{let le=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ye(T.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $(I,T,X){let ne=i.get(I);T!==void 0&&De(ne.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&B(I)}function K(I){let T=I.texture,X=i.get(I),ne=i.get(T);I.addEventListener("dispose",w);let le=I.textures,ae=I.isWebGLCubeRenderTarget===!0,ke=le.length>1;if(ke||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=T.version,a.memory.textures++),ae){X.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[Ce]=[];for(let Ne=0;Ne<T.mipmaps.length;Ne++)X.__webglFramebuffer[Ce][Ne]=n.createFramebuffer()}else X.__webglFramebuffer[Ce]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)X.__webglFramebuffer[Ce]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ke)for(let Ce=0,Ne=le.length;Ce<Ne;Ce++){let nt=i.get(le[Ce]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&xe(I)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Ce=0;Ce<le.length;Ce++){let Ne=le[Ce];X.__webglColorRenderbuffer[Ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Ce]);let nt=r.convert(Ne.format,Ne.colorSpace),_e=r.convert(Ne.type),Be=y(Ne.internalFormat,nt,_e,Ne.colorSpace,I.isXRRenderTarget===!0),qe=ee(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,Be,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,X.__webglColorRenderbuffer[Ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,T);for(let Ce=0;Ce<6;Ce++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)De(X.__webglFramebuffer[Ce][Ne],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ne);else De(X.__webglFramebuffer[Ce],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);f(T)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let Ce=0,Ne=le.length;Ce<Ne;Ce++){let nt=le[Ce],_e=i.get(nt);t.bindTexture(n.TEXTURE_2D,_e.__webglTexture),Oe(n.TEXTURE_2D,nt),De(X.__webglFramebuffer,I,nt,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,0),f(nt)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let Ce=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ce=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ne.__webglTexture),Oe(Ce,T),T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)De(X.__webglFramebuffer[Ne],I,T,n.COLOR_ATTACHMENT0,Ce,Ne);else De(X.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,Ce,0);f(T)&&d(Ce),t.unbindTexture()}I.depthBuffer&&B(I)}function F(I){let T=I.textures;for(let X=0,ne=T.length;X<ne;X++){let le=T[X];if(f(le)){let ae=v(I),ke=i.get(le).__webglTexture;t.bindTexture(ae,ke),d(ae),t.unbindTexture()}}}let Z=[],P=[];function ge(I){if(I.samples>0){if(xe(I)===!1){let T=I.textures,X=I.width,ne=I.height,le=n.COLOR_BUFFER_BIT,ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(I),Ce=T.length>1;if(Ce)for(let Ne=0;Ne<T.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ne=0;Ne<T.length;Ne++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),Ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);let nt=i.get(T[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,nt,0)}n.blitFramebuffer(0,0,X,ne,0,0,X,ne,le,n.NEAREST),l===!0&&(Z.length=0,P.length=0,Z.push(n.COLOR_ATTACHMENT0+Ne),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Z.push(ae),P.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ce)for(let Ne=0;Ne<T.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);let nt=i.get(T[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,nt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ee(I){return Math.min(s.maxSamples,I.samples)}function xe(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ue(I){let T=a.render.frame;c.get(I)!==T&&(c.set(I,T),I.update())}function Ie(I,T){let X=I.colorSpace,ne=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Os&&X!==Mi&&(ut.getTransfer(X)===_t?(ne!==Un||le!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function be(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=q,this.resetTextureUnits=Y,this.setTexture2D=oe,this.setTexture2DArray=Q,this.setTexture3D=pe,this.setTextureCube=j,this.rebindTextures=$,this.setupRenderTarget=K,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=De,this.useMultisampledRTT=xe}function wg(n,e){function t(i,s=Mi){let r,a=ut.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===Jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uh)return n.BYTE;if(i===Nh)return n.SHORT;if(i===lr)return n.UNSIGNED_SHORT;if(i===$l)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===_r)return n.HALF_FLOAT;if(i===Oh)return n.ALPHA;if(i===Bh)return n.RGB;if(i===Un)return n.RGBA;if(i===zh)return n.LUMINANCE;if(i===kh)return n.LUMINANCE_ALPHA;if(i===As)return n.DEPTH_COMPONENT;if(i===Us)return n.DEPTH_STENCIL;if(i===jl)return n.RED;if(i===Kl)return n.RED_INTEGER;if(i===Hh)return n.RG;if(i===ec)return n.RG_INTEGER;if(i===tc)return n.RGBA_INTEGER;if(i===jr||i===Kr||i===ea||i===ta)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oo||i===Bo||i===zo||i===ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ho||i===Vo||i===Go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ho||i===Vo)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Go)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wo||i===Xo||i===qo||i===Yo||i===Zo||i===$o||i===Jo||i===Qo||i===jo||i===Ko||i===el||i===tl||i===nl||i===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ko)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===el)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===na||i===sl||i===rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===na)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vh||i===al||i===ol||i===ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===na)return r.COMPRESSED_RED_RGTC1_EXT;if(i===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var El=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},It=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tg={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,i),d=this._getHandJoint(u,_);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let c=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=c.position.distanceTo(p.position),h=.02,x=.005;u.inputState.pinching&&m>h+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&m<=h-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`,wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new ln,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Yn({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tl=class extends Ei{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,c=null,p=null,m=null,h=null,x=null,_=new wl,f=t.getContextAttributes(),d=null,v=null,y=[],g=[],A=new ve,M=null,w=new sn;w.viewport=new At;let R=new sn;R.viewport=new At;let b=[w,R],E=new El,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let re=y[ie];return re===void 0&&(re=new rr,y[ie]=re),re.getTargetRaySpace()},this.getControllerGrip=function(ie){let re=y[ie];return re===void 0&&(re=new rr,y[ie]=re),re.getGripSpace()},this.getHand=function(ie){let re=y[ie];return re===void 0&&(re=new rr,y[ie]=re),re.getHandSpace()};function q(ie){let re=g.indexOf(ie.inputSource);if(re===-1)return;let De=y[re];De!==void 0&&(De.update(ie.inputSource,ie.frame,u||a),De.dispatchEvent({type:ie.type,data:ie.inputSource}))}function J(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",oe);for(let ie=0;ie<y.length;ie++){let re=g[ie];re!==null&&(g[ie]=null,y[ie].disconnect(re))}D=null,Y=null,_.reset(),e.setRenderTarget(d),h=null,m=null,p=null,s=null,v=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ie){u=ie},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",J),s.addEventListener("inputsourceschange",oe),f.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let re={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new oi(h.framebufferWidth,h.framebufferHeight,{format:Un,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let re=null,De=null,ye=null;f.depth&&(ye=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=f.stencil?Us:As,De=f.stencil?Ds:qi);let k={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};p=new XRWebGLBinding(s,t),m=p.createProjectionLayer(k),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),v=new oi(m.textureWidth,m.textureHeight,{format:Un,type:ai,depthTexture:new ma(m.textureWidth,m.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(ie){for(let re=0;re<ie.removed.length;re++){let De=ie.removed[re],ye=g.indexOf(De);ye>=0&&(g[ye]=null,y[ye].disconnect(De))}for(let re=0;re<ie.added.length;re++){let De=ie.added[re],ye=g.indexOf(De);if(ye===-1){for(let B=0;B<y.length;B++)if(B>=g.length){g.push(De),ye=B;break}else if(g[B]===null){g[B]=De,ye=B;break}if(ye===-1)break}let k=y[ye];k&&k.connect(De)}}let Q=new H,pe=new H;function j(ie,re,De){Q.setFromMatrixPosition(re.matrixWorld),pe.setFromMatrixPosition(De.matrixWorld);let ye=Q.distanceTo(pe),k=re.projectionMatrix.elements,B=De.projectionMatrix.elements,$=k[14]/(k[10]-1),K=k[14]/(k[10]+1),F=(k[9]+1)/k[5],Z=(k[9]-1)/k[5],P=(k[8]-1)/k[0],ge=(B[8]+1)/B[0],ee=$*P,xe=$*ge,ue=ye/(-P+ge),Ie=ue*-P;if(re.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Ie),ie.translateZ(ue),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),k[10]===-1)ie.projectionMatrix.copy(re.projectionMatrix),ie.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let be=$+ue,I=K+ue,T=ee-Ie,X=xe+(ye-Ie),ne=F*K/I*be,le=Z*K/I*be;ie.projectionMatrix.makePerspective(T,X,ne,le,be,I),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function me(ie,re){re===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(re.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let re=ie.near,De=ie.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(De=_.depthFar)),E.near=R.near=w.near=re,E.far=R.far=w.far=De,(D!==E.near||Y!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,Y=E.far),w.layers.mask=ie.layers.mask|2,R.layers.mask=ie.layers.mask|4,E.layers.mask=w.layers.mask|R.layers.mask;let ye=ie.parent,k=E.cameras;me(E,ye);for(let B=0;B<k.length;B++)me(k[B],ye);k.length===2?j(E,w,R):E.projectionMatrix.copy(w.projectionMatrix),Ae(ie,E,ye)};function Ae(ie,re,De){De===null?ie.matrix.copy(re.matrixWorld):(ie.matrix.copy(De.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(re.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(re.projectionMatrix),ie.projectionMatrixInverse.copy(re.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=cr*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(m===null&&h===null))return l},this.setFoveation=function(ie){l=ie,m!==null&&(m.fixedFoveation=ie),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ie)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)};let de=null;function Oe(ie,re){if(c=re.getViewerPose(u||a),x=re,c!==null){let De=c.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let ye=!1;De.length!==E.cameras.length&&(E.cameras.length=0,ye=!0);for(let B=0;B<De.length;B++){let $=De[B],K=null;if(h!==null)K=h.getViewport($);else{let Z=p.getViewSubImage(m,$);K=Z.viewport,B===0&&(e.setRenderTargetTextures(v,Z.colorTexture,m.ignoreDepthValues?void 0:Z.depthStencilTexture),e.setRenderTarget(v))}let F=b[B];F===void 0&&(F=new sn,F.layers.enable(B),F.viewport=new At,b[B]=F),F.matrix.fromArray($.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray($.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(K.x,K.y,K.width,K.height),B===0&&(E.matrix.copy(F.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ye===!0&&E.cameras.push(F)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")){let B=p.getDepthInformation(De[0]);B&&B.isValid&&B.texture&&_.init(e,B,s.renderState)}}for(let De=0;De<y.length;De++){let ye=g[De],k=y[De];ye!==null&&k!==void 0&&k.update(ye,re,u||a)}de&&de(ie,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),x=null}let Me=new Yh;Me.setAnimationLoop(Oe),this.setAnimationLoop=function(ie){de=ie},this.dispose=function(){}}},zi=new rn,Cg=new mt;function Ig(n,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function i(f,d){d.color.getRGB(f.fogColor.value,qh(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,v,y,g){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),p(f,d)):d.isMeshPhongMaterial?(r(f,d),c(f,d)):d.isMeshStandardMaterial?(r(f,d),m(f,d),d.isMeshPhysicalMaterial&&h(f,d,g)):d.isMeshMatcapMaterial?(r(f,d),x(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),_(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,v,y):d.isSpriteMaterial?u(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===on&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===on&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let v=e.get(d),y=v.envMap,g=v.envMapRotation;y&&(f.envMap.value=y,zi.copy(g),zi.x*=-1,zi.y*=-1,zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),f.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(zi)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,v,y){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*v,f.scale.value=y*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function u(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function p(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function m(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function h(f,d,v){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===on&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,d){d.matcap&&(f.matcap.value=d.matcap)}function _(f,d){let v=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Pg(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let g=y.program;i.uniformBlockBinding(v,g)}function u(v,y){let g=s[v.id];g===void 0&&(x(v),g=c(v),s[v.id]=g,v.addEventListener("dispose",f));let A=y.program;i.updateUBOMapping(v,A);let M=e.render.frame;r[v.id]!==M&&(m(v),r[v.id]=M)}function c(v){let y=p();v.__bindingPointIndex=y;let g=n.createBuffer(),A=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,A,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,g),g}function p(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(v){let y=s[v.id],g=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,w=g.length;M<w;M++){let R=Array.isArray(g[M])?g[M]:[g[M]];for(let b=0,E=R.length;b<E;b++){let D=R[b];if(h(D,M,b,A)===!0){let Y=D.__offset,q=Array.isArray(D.value)?D.value:[D.value],J=0;for(let oe=0;oe<q.length;oe++){let Q=q[oe],pe=_(Q);typeof Q=="number"||typeof Q=="boolean"?(D.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,Y+J,D.__data)):Q.isMatrix3?(D.__data[0]=Q.elements[0],D.__data[1]=Q.elements[1],D.__data[2]=Q.elements[2],D.__data[3]=0,D.__data[4]=Q.elements[3],D.__data[5]=Q.elements[4],D.__data[6]=Q.elements[5],D.__data[7]=0,D.__data[8]=Q.elements[6],D.__data[9]=Q.elements[7],D.__data[10]=Q.elements[8],D.__data[11]=0):(Q.toArray(D.__data,J),J+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,y,g,A){let M=v.value,w=y+"_"+g;if(A[w]===void 0)return typeof M=="number"||typeof M=="boolean"?A[w]=M:A[w]=M.clone(),!0;{let R=A[w];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return A[w]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function x(v){let y=v.uniforms,g=0,A=16;for(let w=0,R=y.length;w<R;w++){let b=Array.isArray(y[w])?y[w]:[y[w]];for(let E=0,D=b.length;E<D;E++){let Y=b[E],q=Array.isArray(Y.value)?Y.value:[Y.value];for(let J=0,oe=q.length;J<oe;J++){let Q=q[J],pe=_(Q),j=g%A,me=j%pe.boundary,Ae=j+me;g+=me,Ae!==0&&A-Ae<pe.storage&&(g+=A-Ae),Y.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=g,g+=pe.storage}}}let M=g%A;return M>0&&(g+=A-M),v.__size=g,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function f(v){let y=v.target;y.removeEventListener("dispose",f);let g=a.indexOf(y.__bindingPointIndex);a.splice(g,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:u,dispose:d}}var ga=class{constructor(e={}){let{canvas:t=Nf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let x=new Uint32Array(4),_=new Int32Array(4),f=null,d=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=Xn,this.toneMappingExposure=1;let g=this,A=!1,M=0,w=0,R=null,b=-1,E=null,D=new At,Y=new At,q=null,J=new $e(0),oe=0,Q=t.width,pe=t.height,j=1,me=null,Ae=null,de=new At(0,0,Q,pe),Oe=new At(0,0,Q,pe),Me=!1,ie=new hr,re=!1,De=!1,ye=new mt,k=new mt,B=new H,$=new At,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function Z(){return R===null?j:1}let P=i;function ge(S,U){return t.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Re,!1),P===null){let U="webgl2";if(P=ge(U,S),P===null)throw ge(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ee,xe,ue,Ie,be,I,T,X,ne,le,ae,ke,Ce,Ne,nt,_e,Be,qe,Ze,ze,at,Je,ht,G;function Pe(){ee=new Ym(P),ee.init(),Je=new wg(P,ee),xe=new Hm(P,ee,e,Je),ue=new bg(P,ee),xe.reverseDepthBuffer&&m&&ue.buffers.depth.setReversed(!0),Ie=new Jm(P),be=new cg,I=new Eg(P,ee,ue,be,xe,Je,Ie),T=new Gm(g),X=new qm(g),ne=new id(P),ht=new zm(P,ne),le=new Zm(P,ne,Ie,ht),ae=new jm(P,le,ne,Ie),Ze=new Qm(P,xe,I),_e=new Vm(be),ke=new lg(g,T,X,ee,xe,ht,_e),Ce=new Ig(g,be),Ne=new ug,nt=new _g(ee),qe=new Bm(g,T,X,ue,ae,h,l),Be=new yg(g,ae,xe),G=new Pg(P,Ie,xe,ue),ze=new km(P,ee,Ie),at=new $m(P,ee,Ie),Ie.programs=ke.programs,g.capabilities=xe,g.extensions=ee,g.properties=be,g.renderLists=Ne,g.shadowMap=Be,g.state=ue,g.info=Ie}Pe();let te=new Tl(g,P);this.xr=te,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=ee.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ee.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(S){S!==void 0&&(j=S,this.setSize(Q,pe,!1))},this.getSize=function(S){return S.set(Q,pe)},this.setSize=function(S,U,z=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=S,pe=U,t.width=Math.floor(S*j),t.height=Math.floor(U*j),z===!0&&(t.style.width=S+"px",t.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Q*j,pe*j).floor()},this.setDrawingBufferSize=function(S,U,z){Q=S,pe=U,j=z,t.width=Math.floor(S*z),t.height=Math.floor(U*z),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(de)},this.setViewport=function(S,U,z,W){S.isVector4?de.set(S.x,S.y,S.z,S.w):de.set(S,U,z,W),ue.viewport(D.copy(de).multiplyScalar(j).round())},this.getScissor=function(S){return S.copy(Oe)},this.setScissor=function(S,U,z,W){S.isVector4?Oe.set(S.x,S.y,S.z,S.w):Oe.set(S,U,z,W),ue.scissor(Y.copy(Oe).multiplyScalar(j).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(S){ue.setScissorTest(Me=S)},this.setOpaqueSort=function(S){me=S},this.setTransparentSort=function(S){Ae=S},this.getClearColor=function(S){return S.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(S=!0,U=!0,z=!0){let W=0;if(S){let O=!1;if(R!==null){let L=R.texture.format;O=L===tc||L===ec||L===Kl}if(O){let L=R.texture.type,se=L===ai||L===qi||L===lr||L===Ds||L===Jl||L===Ql,Te=qe.getClearColor(),we=qe.getClearAlpha(),He=Te.r,Ye=Te.g,ce=Te.b;se?(x[0]=He,x[1]=Ye,x[2]=ce,x[3]=we,P.clearBufferuiv(P.COLOR,0,x)):(_[0]=He,_[1]=Ye,_[2]=ce,_[3]=we,P.clearBufferiv(P.COLOR,0,_))}else W|=P.COLOR_BUFFER_BIT}U&&(W|=P.DEPTH_BUFFER_BIT),z&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ne.dispose(),nt.dispose(),be.dispose(),T.dispose(),X.dispose(),ae.dispose(),ht.dispose(),G.dispose(),ke.dispose(),te.dispose(),te.removeEventListener("sessionstart",Gs),te.removeEventListener("sessionend",ss),Mn.stop()};function fe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=Ie.autoReset,U=Be.enabled,z=Be.autoUpdate,W=Be.needsUpdate,O=Be.type;Pe(),Ie.autoReset=S,Be.enabled=U,Be.autoUpdate=z,Be.needsUpdate=W,Be.type=O}function Re(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Qe(S){let U=S.target;U.removeEventListener("dispose",Qe),pt(U)}function pt(S){gt(S),be.remove(S)}function gt(S){let U=be.get(S).programs;U!==void 0&&(U.forEach(function(z){ke.releaseProgram(z)}),S.isShaderMaterial&&ke.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,z,W,O,L){U===null&&(U=K);let se=O.isMesh&&O.matrixWorld.determinant()<0,Te=N(S,U,z,W,O);ue.setMaterial(W,se);let we=z.index,He=1;if(W.wireframe===!0){if(we=le.getWireframeAttribute(z),we===void 0)return;He=2}let Ye=z.drawRange,ce=z.attributes.position,We=Ye.start*He,Ve=(Ye.start+Ye.count)*He;L!==null&&(We=Math.max(We,L.start*He),Ve=Math.min(Ve,(L.start+L.count)*He)),we!==null?(We=Math.max(We,0),Ve=Math.min(Ve,we.count)):ce!=null&&(We=Math.max(We,0),Ve=Math.min(Ve,ce.count));let Ge=Ve-We;if(Ge<0||Ge===1/0)return;ht.setup(O,W,Te,z,we);let vt,je=ze;if(we!==null&&(vt=ne.get(we),je=at,je.setIndex(vt)),O.isMesh)W.wireframe===!0?(ue.setLineWidth(W.wireframeLinewidth*Z()),je.setMode(P.LINES)):je.setMode(P.TRIANGLES);else if(O.isLine){let Fe=W.linewidth;Fe===void 0&&(Fe=1),ue.setLineWidth(Fe*Z()),O.isLineSegments?je.setMode(P.LINES):O.isLineLoop?je.setMode(P.LINE_LOOP):je.setMode(P.LINE_STRIP)}else O.isPoints?je.setMode(P.POINTS):O.isSprite&&je.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)je.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))je.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Fe=O._multiDrawStarts,st=O._multiDrawCounts,dt=O._multiDrawCount,In=we?ne.get(we).bytesPerElement:1,os=be.get(W).currentProgram.getUniforms();for(let dn=0;dn<dt;dn++)os.setValue(P,"_gl_DrawID",dn),je.render(Fe[dn]/In,st[dn])}else if(O.isInstancedMesh)je.renderInstances(We,Ge,O.count);else if(z.isInstancedBufferGeometry){let Fe=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,st=Math.min(z.instanceCount,Fe);je.renderInstances(We,Ge,st)}else je.render(We,Ge)};function ft(S,U,z){S.transparent===!0&&S.side===Et&&S.forceSinglePass===!1?(S.side=on,S.needsUpdate=!0,Cn(S,U,z),S.side=qn,S.needsUpdate=!0,Cn(S,U,z),S.side=Et):Cn(S,U,z)}this.compile=function(S,U,z=null){z===null&&(z=S),d=nt.get(z),d.init(U),y.push(d),z.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),S!==z&&S.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let W=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let L=O.material;if(L)if(Array.isArray(L))for(let se=0;se<L.length;se++){let Te=L[se];ft(Te,z,O),W.add(Te)}else ft(L,z,O),W.add(L)}),y.pop(),d=null,W},this.compileAsync=function(S,U,z=null){let W=this.compile(S,U,z);return new Promise(O=>{function L(){if(W.forEach(function(se){be.get(se).currentProgram.isReady()&&W.delete(se)}),W.size===0){O(S);return}setTimeout(L,10)}ee.get("KHR_parallel_shader_compile")!==null?L():setTimeout(L,10)})};let Dt=null;function fn(S){Dt&&Dt(S)}function Gs(){Mn.stop()}function ss(){Mn.start()}let Mn=new Yh;Mn.setAnimationLoop(fn),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(S){Dt=S,te.setAnimationLoop(S),S===null?Mn.stop():Mn.start()},te.addEventListener("sessionstart",Gs),te.addEventListener("sessionend",ss),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(U),U=te.getCamera()),S.isScene===!0&&S.onBeforeRender(g,S,U,R),d=nt.get(S,y.length),d.init(U),y.push(d),k.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ie.setFromProjectionMatrix(k),De=this.localClippingEnabled,re=_e.init(this.clippingPlanes,De),f=Ne.get(S,v.length),f.init(),v.push(f),te.enabled===!0&&te.isPresenting===!0){let L=g.xr.getDepthSensingMesh();L!==null&&fi(L,U,-1/0,g.sortObjects)}fi(S,U,0,g.sortObjects),f.finish(),g.sortObjects===!0&&f.sort(me,Ae),F=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,F&&qe.addToRenderList(f,S),this.info.render.frame++,re===!0&&_e.beginShadows();let z=d.state.shadowsArray;Be.render(z,S,U),re===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=f.opaque,O=f.transmissive;if(d.setupLights(),U.isArrayCamera){let L=U.cameras;if(O.length>0)for(let se=0,Te=L.length;se<Te;se++){let we=L[se];Xs(W,O,S,we)}F&&qe.render(S);for(let se=0,Te=L.length;se<Te;se++){let we=L[se];Ws(f,S,we,we.viewport)}}else O.length>0&&Xs(W,O,S,U),F&&qe.render(S),Ws(f,S,U);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(g,S,U),ht.resetDefaultState(),b=-1,E=null,y.pop(),y.length>0?(d=y[y.length-1],re===!0&&_e.setGlobalState(g.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?f=v[v.length-1]:f=null};function fi(S,U,z,W){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ie.intersectsSprite(S)){W&&$.setFromMatrixPosition(S.matrixWorld).applyMatrix4(k);let se=ae.update(S),Te=S.material;Te.visible&&f.push(S,se,Te,z,$.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ie.intersectsObject(S))){let se=ae.update(S),Te=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),$.copy(S.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),$.copy(se.boundingSphere.center)),$.applyMatrix4(S.matrixWorld).applyMatrix4(k)),Array.isArray(Te)){let we=se.groups;for(let He=0,Ye=we.length;He<Ye;He++){let ce=we[He],We=Te[ce.materialIndex];We&&We.visible&&f.push(S,se,We,z,$.z,ce)}}else Te.visible&&f.push(S,se,Te,z,$.z,null)}}let L=S.children;for(let se=0,Te=L.length;se<Te;se++)fi(L[se],U,z,W)}function Ws(S,U,z,W){let O=S.opaque,L=S.transmissive,se=S.transparent;d.setupLightsView(z),re===!0&&_e.setGlobalState(g.clippingPlanes,z),W&&ue.viewport(D.copy(W)),O.length>0&&yt(O,U,z),L.length>0&&yt(L,U,z),se.length>0&&yt(se,U,z),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Xs(S,U,z,W){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new oi(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?_r:ai,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let L=d.state.transmissionRenderTarget[W.id],se=W.viewport||D;L.setSize(se.z,se.w);let Te=g.getRenderTarget();g.setRenderTarget(L),g.getClearColor(J),oe=g.getClearAlpha(),oe<1&&g.setClearColor(16777215,.5),g.clear(),F&&qe.render(z);let we=g.toneMapping;g.toneMapping=Xn;let He=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),re===!0&&_e.setGlobalState(g.clippingPlanes,W),yt(S,z,W),I.updateMultisampleRenderTarget(L),I.updateRenderTargetMipmap(L),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ce=0,We=U.length;ce<We;ce++){let Ve=U[ce],Ge=Ve.object,vt=Ve.geometry,je=Ve.material,Fe=Ve.group;if(je.side===Et&&Ge.layers.test(W.layers)){let st=je.side;je.side=on,je.needsUpdate=!0,rs(Ge,z,W,vt,je,Fe),je.side=st,je.needsUpdate=!0,Ye=!0}}Ye===!0&&(I.updateMultisampleRenderTarget(L),I.updateRenderTargetMipmap(L))}g.setRenderTarget(Te),g.setClearColor(J,oe),He!==void 0&&(W.viewport=He),g.toneMapping=we}function yt(S,U,z){let W=U.isScene===!0?U.overrideMaterial:null;for(let O=0,L=S.length;O<L;O++){let se=S[O],Te=se.object,we=se.geometry,He=W===null?se.material:W,Ye=se.group;Te.layers.test(z.layers)&&rs(Te,U,z,we,He,Ye)}}function rs(S,U,z,W,O,L){S.onBeforeRender(g,U,z,W,O,L),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(g,U,z,W,S,L),O.transparent===!0&&O.side===Et&&O.forceSinglePass===!1?(O.side=on,O.needsUpdate=!0,g.renderBufferDirect(z,U,W,O,S,L),O.side=qn,O.needsUpdate=!0,g.renderBufferDirect(z,U,W,O,S,L),O.side=Et):g.renderBufferDirect(z,U,W,O,S,L),S.onAfterRender(g,U,z,W,O,L)}function Cn(S,U,z){U.isScene!==!0&&(U=K);let W=be.get(S),O=d.state.lights,L=d.state.shadowsArray,se=O.state.version,Te=ke.getParameters(S,O.state,L,U,z),we=ke.getProgramCacheKey(Te),He=W.programs;W.environment=S.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(S.isMeshStandardMaterial?X:T).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",Qe),He=new Map,W.programs=He);let Ye=He.get(we);if(Ye!==void 0){if(W.currentProgram===Ye&&W.lightsStateVersion===se)return qs(S,Te),Ye}else Te.uniforms=ke.getUniforms(S),S.onBeforeCompile(Te,g),Ye=ke.acquireProgram(Te,we),He.set(we,Ye),W.uniforms=Te.uniforms;let ce=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ce.clippingPlanes=_e.uniform),qs(S,Te),W.needsLights=Se(S),W.lightsStateVersion=se,W.needsLights&&(ce.ambientLightColor.value=O.state.ambient,ce.lightProbe.value=O.state.probe,ce.directionalLights.value=O.state.directional,ce.directionalLightShadows.value=O.state.directionalShadow,ce.spotLights.value=O.state.spot,ce.spotLightShadows.value=O.state.spotShadow,ce.rectAreaLights.value=O.state.rectArea,ce.ltc_1.value=O.state.rectAreaLTC1,ce.ltc_2.value=O.state.rectAreaLTC2,ce.pointLights.value=O.state.point,ce.pointLightShadows.value=O.state.pointShadow,ce.hemisphereLights.value=O.state.hemi,ce.directionalShadowMap.value=O.state.directionalShadowMap,ce.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ce.spotShadowMap.value=O.state.spotShadowMap,ce.spotLightMatrix.value=O.state.spotLightMatrix,ce.spotLightMap.value=O.state.spotLightMap,ce.pointShadowMap.value=O.state.pointShadowMap,ce.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Ye,W.uniformsList=null,Ye}function as(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Cs.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function qs(S,U){let z=be.get(S);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function N(S,U,z,W,O){U.isScene!==!0&&(U=K),I.resetTextureUnits();let L=U.fog,se=W.isMeshStandardMaterial?U.environment:null,Te=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Os,we=(W.isMeshStandardMaterial?X:T).get(W.envMap||se),He=W.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ye=!!z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ce=!!z.morphAttributes.position,We=!!z.morphAttributes.normal,Ve=!!z.morphAttributes.color,Ge=Xn;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ge=g.toneMapping);let vt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,je=vt!==void 0?vt.length:0,Fe=be.get(W),st=d.state.lights;if(re===!0&&(De===!0||S!==E)){let bn=S===E&&W.id===b;_e.setState(W,S,bn)}let dt=!1;W.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==st.state.version||Fe.outputColorSpace!==Te||O.isBatchedMesh&&Fe.batching===!1||!O.isBatchedMesh&&Fe.batching===!0||O.isBatchedMesh&&Fe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Fe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Fe.instancing===!1||!O.isInstancedMesh&&Fe.instancing===!0||O.isSkinnedMesh&&Fe.skinning===!1||!O.isSkinnedMesh&&Fe.skinning===!0||O.isInstancedMesh&&Fe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Fe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Fe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Fe.instancingMorph===!1&&O.morphTexture!==null||Fe.envMap!==we||W.fog===!0&&Fe.fog!==L||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==_e.numPlanes||Fe.numIntersection!==_e.numIntersection)||Fe.vertexAlphas!==He||Fe.vertexTangents!==Ye||Fe.morphTargets!==ce||Fe.morphNormals!==We||Fe.morphColors!==Ve||Fe.toneMapping!==Ge||Fe.morphTargetsCount!==je)&&(dt=!0):(dt=!0,Fe.__version=W.version);let In=Fe.currentProgram;dt===!0&&(In=Cn(W,U,O));let os=!1,dn=!1,Ys=!1,bt=In.getUniforms(),Hn=Fe.uniforms;if(ue.useProgram(In.program)&&(os=!0,dn=!0,Ys=!0),W.id!==b&&(b=W.id,dn=!0),os||E!==S){ue.buffers.depth.getReversed()?(ye.copy(S.projectionMatrix),Of(ye),Bf(ye),bt.setValue(P,"projectionMatrix",ye)):bt.setValue(P,"projectionMatrix",S.projectionMatrix),bt.setValue(P,"viewMatrix",S.matrixWorldInverse);let di=bt.map.cameraPosition;di!==void 0&&di.setValue(P,B.setFromMatrixPosition(S.matrixWorld)),xe.logarithmicDepthBuffer&&bt.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&bt.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),E!==S&&(E=S,dn=!0,Ys=!0)}if(O.isSkinnedMesh){bt.setOptional(P,O,"bindMatrix"),bt.setOptional(P,O,"bindMatrixInverse");let bn=O.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),bt.setValue(P,"boneTexture",bn.boneTexture,I))}O.isBatchedMesh&&(bt.setOptional(P,O,"batchingTexture"),bt.setValue(P,"batchingTexture",O._matricesTexture,I),bt.setOptional(P,O,"batchingIdTexture"),bt.setValue(P,"batchingIdTexture",O._indirectTexture,I),bt.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&bt.setValue(P,"batchingColorTexture",O._colorsTexture,I));let Zs=z.morphAttributes;if((Zs.position!==void 0||Zs.normal!==void 0||Zs.color!==void 0)&&Ze.update(O,z,In),(dn||Fe.receiveShadow!==O.receiveShadow)&&(Fe.receiveShadow=O.receiveShadow,bt.setValue(P,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Hn.envMap.value=we,Hn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(Hn.envMapIntensity.value=U.environmentIntensity),dn&&(bt.setValue(P,"toneMappingExposure",g.toneMappingExposure),Fe.needsLights&&C(Hn,Ys),L&&W.fog===!0&&Ce.refreshFogUniforms(Hn,L),Ce.refreshMaterialUniforms(Hn,W,j,pe,d.state.transmissionRenderTarget[S.id]),Cs.upload(P,as(Fe),Hn,I)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Cs.upload(P,as(Fe),Hn,I),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&bt.setValue(P,"center",O.center),bt.setValue(P,"modelViewMatrix",O.modelViewMatrix),bt.setValue(P,"normalMatrix",O.normalMatrix),bt.setValue(P,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let bn=W.uniformsGroups;for(let di=0,pi=bn.length;di<pi;di++){let bc=bn[di];G.update(bc,In),G.bind(bc,In)}}return In}function C(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Se(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,U,z){be.get(S.texture).__webglTexture=U,be.get(S.depthTexture).__webglTexture=z;let W=be.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=z===void 0,W.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){let z=be.get(S);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,z=0){R=S,M=U,w=z;let W=!0,O=null,L=!1,se=!1;if(S){let we=be.get(S);if(we.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(we.__webglFramebuffer===void 0)I.setupRenderTarget(S);else if(we.__hasExternalTextures)I.rebindTextures(S,be.get(S.texture).__webglTexture,be.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ce=S.depthTexture;if(we.__boundDepthTexture!==ce){if(ce!==null&&be.has(ce)&&(S.width!==ce.image.width||S.height!==ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(S)}}let He=S.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(se=!0);let Ye=be.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ye[U])?O=Ye[U][z]:O=Ye[U],L=!0):S.samples>0&&I.useMultisampledRTT(S)===!1?O=be.get(S).__webglMultisampledFramebuffer:Array.isArray(Ye)?O=Ye[z]:O=Ye,D.copy(S.viewport),Y.copy(S.scissor),q=S.scissorTest}else D.copy(de).multiplyScalar(j).floor(),Y.copy(Oe).multiplyScalar(j).floor(),q=Me;if(ue.bindFramebuffer(P.FRAMEBUFFER,O)&&W&&ue.drawBuffers(S,O),ue.viewport(D),ue.scissor(Y),ue.setScissorTest(q),L){let we=be.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,we.__webglTexture,z)}else if(se){let we=be.get(S.texture),He=U||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,we.__webglTexture,z||0,He)}b=-1},this.readRenderTargetPixels=function(S,U,z,W,O,L,se){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&se!==void 0&&(Te=Te[se]),Te){ue.bindFramebuffer(P.FRAMEBUFFER,Te);try{let we=S.texture,He=we.format,Ye=we.type;if(!xe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-W&&z>=0&&z<=S.height-O&&P.readPixels(U,z,W,O,Je.convert(He),Je.convert(Ye),L)}finally{let we=R!==null?be.get(R).__webglFramebuffer:null;ue.bindFramebuffer(P.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(S,U,z,W,O,L,se){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&se!==void 0&&(Te=Te[se]),Te){let we=S.texture,He=we.format,Ye=we.type;if(!xe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-W&&z>=0&&z<=S.height-O){ue.bindFramebuffer(P.FRAMEBUFFER,Te);let ce=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ce),P.bufferData(P.PIXEL_PACK_BUFFER,L.byteLength,P.STREAM_READ),P.readPixels(U,z,W,O,Je.convert(He),Je.convert(Ye),0);let We=R!==null?be.get(R).__webglFramebuffer:null;ue.bindFramebuffer(P.FRAMEBUFFER,We);let Ve=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ff(P,Ve,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ce),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,L),P.deleteBuffer(ce),P.deleteSync(Ve),L}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,z=0){S.isTexture!==!0&&(tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);let W=Math.pow(2,-z),O=Math.floor(S.image.width*W),L=Math.floor(S.image.height*W),se=U!==null?U.x:0,Te=U!==null?U.y:0;I.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,se,Te,O,L),ue.unbindTexture()},this.copyTextureToTexture=function(S,U,z=null,W=null,O=0){S.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],U=arguments[2],O=arguments[3]||0,z=null);let L,se,Te,we,He,Ye,ce,We,Ve,Ge=S.isCompressedTexture?S.mipmaps[O]:S.image;z!==null?(L=z.max.x-z.min.x,se=z.max.y-z.min.y,Te=z.isBox3?z.max.z-z.min.z:1,we=z.min.x,He=z.min.y,Ye=z.isBox3?z.min.z:0):(L=Ge.width,se=Ge.height,Te=Ge.depth||1,we=0,He=0,Ye=0),W!==null?(ce=W.x,We=W.y,Ve=W.z):(ce=0,We=0,Ve=0);let vt=Je.convert(U.format),je=Je.convert(U.type),Fe;U.isData3DTexture?(I.setTexture3D(U,0),Fe=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(I.setTexture2DArray(U,0),Fe=P.TEXTURE_2D_ARRAY):(I.setTexture2D(U,0),Fe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let st=P.getParameter(P.UNPACK_ROW_LENGTH),dt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),In=P.getParameter(P.UNPACK_SKIP_PIXELS),os=P.getParameter(P.UNPACK_SKIP_ROWS),dn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ge.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ge.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,we),P.pixelStorei(P.UNPACK_SKIP_ROWS,He),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ye);let Ys=S.isDataArrayTexture||S.isData3DTexture,bt=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Hn=be.get(S),Zs=be.get(U),bn=be.get(Hn.__renderTarget),di=be.get(Zs.__renderTarget);ue.bindFramebuffer(P.READ_FRAMEBUFFER,bn.__webglFramebuffer),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let pi=0;pi<Te;pi++)Ys&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,be.get(S).__webglTexture,O,Ye+pi),S.isDepthTexture?(bt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,be.get(U).__webglTexture,O,Ve+pi),P.blitFramebuffer(we,He,L,se,ce,We,L,se,P.DEPTH_BUFFER_BIT,P.NEAREST)):bt?P.copyTexSubImage3D(Fe,O,ce,We,Ve+pi,we,He,L,se):P.copyTexSubImage2D(Fe,O,ce,We,Ve+pi,we,He,L,se);ue.bindFramebuffer(P.READ_FRAMEBUFFER,null),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else bt?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Fe,O,ce,We,Ve,L,se,Te,vt,je,Ge.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Fe,O,ce,We,Ve,L,se,Te,vt,Ge.data):P.texSubImage3D(Fe,O,ce,We,Ve,L,se,Te,vt,je,Ge):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,O,ce,We,L,se,vt,je,Ge.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,O,ce,We,Ge.width,Ge.height,vt,Ge.data):P.texSubImage2D(P.TEXTURE_2D,O,ce,We,L,se,vt,je,Ge);P.pixelStorei(P.UNPACK_ROW_LENGTH,st),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,In),P.pixelStorei(P.UNPACK_SKIP_ROWS,os),P.pixelStorei(P.UNPACK_SKIP_IMAGES,dn),O===0&&U.generateMipmaps&&P.generateMipmap(Fe),ue.unbindTexture()},this.copyTextureToTexture3D=function(S,U,z=null,W=null,O=0){return S.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,W=arguments[1]||null,S=arguments[2],U=arguments[3],O=arguments[4]||0),tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,z,W,O)},this.initRenderTarget=function(S){be.get(S).__webglFramebuffer===void 0&&I.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?I.setTextureCube(S,0):S.isData3DTexture?I.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?I.setTexture2DArray(S,0):I.setTexture2D(S,0),ue.unbindTexture()},this.resetState=function(){M=0,w=0,R=null,ue.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var _a=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xa=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Al=class extends ln{constructor(e=null,t=1,i=1,s,r,a,o,l,u=gn,c=gn,p,m){super(null,a,o,l,u,c,s,r,p,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends Vt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new mt,Eh=new mt,Yr=[],wh=new li,Lg=new mt,Ks=new lt,er=new Yi,Ti=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Lg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bs),wh.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bs),er.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),e.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),Eh.multiplyMatrices(i,bs),Ks.matrixWorld=Eh,Ks.raycast(e,Yr);for(let a=0,o=Yr.length;a<o;a++){let l=Yr[a];l.instanceId=r,l.object=this,t.push(l)}Yr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Al(new Float32Array(s*this.count),s,this.count,jl,Wn));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ci=class extends ln{constructor(e,t,i,s,r,a,o,l,u){super(e,t,i,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=i[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let c=i[s],m=i[s+1]-c,h=(a-c)/m;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ve:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new H,s=[],r=[],a=[],o=new H,l=new mt;for(let h=0;h<=e;h++){let x=h/e;s[h]=this.getTangentAt(x,new H)}r[0]=new H,a[0]=new H;let u=Number.MAX_VALUE,c=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);c<=u&&(u=c,i.set(1,0,0)),p<=u&&(u=p,i.set(0,1,0)),m<=u&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Ht(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,x))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(Ht(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],h*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fr=class extends En{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=l-this.aX,h=u-this.aY;l=m*c-h*p+this.aX,u=m*p+h*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends fr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ac(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,c,p){let m=(a-r)/u-(o-r)/(u+c)+(o-a)/c,h=(o-a)/c-(l-a)/(c+p)+(l-o)/p;m*=c,h*=c,s(a,o,m,h)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Zr=new H,Mo=new ac,bo=new ac,So=new ac,Nn=class extends En{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new H){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,c;this.closed||o>0?u=s[(o-1)%r]:(Zr.subVectors(s[0],s[1]).add(s[0]),u=Zr);let p=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,x=Math.pow(u.distanceToSquared(p),h),_=Math.pow(p.distanceToSquared(m),h),f=Math.pow(m.distanceToSquared(c),h);_<1e-4&&(_=1),x<1e-4&&(x=_),f<1e-4&&(f=_),Mo.initNonuniformCatmullRom(u.x,p.x,m.x,c.x,x,_,f),bo.initNonuniformCatmullRom(u.y,p.y,m.y,c.y,x,_,f),So.initNonuniformCatmullRom(u.z,p.z,m.z,c.z,x,_,f)}else this.curveType==="catmullrom"&&(Mo.initCatmullRom(u.x,p.x,m.x,c.x,this.tension),bo.initCatmullRom(u.y,p.y,m.y,c.y,this.tension),So.initCatmullRom(u.z,p.z,m.z,c.z,this.tension));return i.set(Mo.calc(l),bo.calc(l),So.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Th(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Dg(n,e){let t=1-n;return t*t*e}function Ug(n,e){return 2*(1-n)*n*e}function Ng(n,e){return n*n*e}function ar(n,e,t,i){return Dg(n,e)+Ug(n,t)+Ng(n,i)}function Fg(n,e){let t=1-n;return t*t*t*e}function Og(n,e){let t=1-n;return 3*t*t*n*e}function Bg(n,e){return 3*(1-n)*n*n*e}function zg(n,e){return n*n*n*e}function or(n,e,t,i,s){return Fg(n,e)+Og(n,t)+Bg(n,i)+zg(n,s)}var va=class extends En{constructor(e=new ve,t=new ve,i=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(or(e,s.x,r.x,a.x,o.x),or(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends En{constructor(e=new H,t=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new H){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(or(e,s.x,r.x,a.x,o.x),or(e,s.y,r.y,a.y,o.y),or(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends En{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends En{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends En{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ai=class extends En{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y),ar(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zi=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],c=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Th(o,l.x,u.x,c.x,p.x),Th(o,l.y,u.y,c.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Nn,CubicBezierCurve:va,CubicBezierCurve3:Cl,EllipseCurve:fr,LineCurve:ya,LineCurve3:Il,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:Ai,SplineCurve:Zi}),Pl=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ba[s.type]().fromJSON(s))}return this}},$i=class extends Pl{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ya(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ma(this.currentPoint.clone(),new ve(e,t),new ve(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new va(this.currentPoint.clone(),new ve(e,t),new ve(i,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Zi(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let u=new fr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hi=class n extends Tt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ht(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],u=[],c=1/t,p=new H,m=new ve,h=new H,x=new H,_=new H,f=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,h.x=d*1,h.y=-f,h.z=d*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:f=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,h.x=d*1,h.y=-f,h.z=d*0,x.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(x)}for(let v=0;v<=t;v++){let y=i+v*c*s,g=Math.sin(y),A=Math.cos(y);for(let M=0;M<=e.length-1;M++){p.x=e[M].x*g,p.y=e[M].y,p.z=e[M].x*A,a.push(p.x,p.y,p.z),m.x=v/t,m.y=M/(e.length-1),o.push(m.x,m.y);let w=l[3*M+0]*g,R=l[3*M+1],b=l[3*M+0]*A;u.push(w,R,b)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let g=y+v*e.length,A=g,M=g+e.length,w=g+e.length+1,R=g+1;r.push(A,M,R),r.push(w,R,M)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Fn=class n extends hi{constructor(e=1,t=1,i=4,s=8){let r=new $i;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Sa=class n extends Tt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],u=new H,c=new ve;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,m=3;p<=t;p++,m+=3){let h=i+p/t*s;u.x=e*Math.cos(h),u.y=e*Math.sin(h),a.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(a[m]/e+1)/2,c.y=(a[m+1]/e+1)/2,l.push(c.x,c.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zt=class n extends Tt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let c=[],p=[],m=[],h=[],x=0,_=[],f=i/2,d=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(h,2));function v(){let g=new H,A=new H,M=0,w=(t-e)/i;for(let R=0;R<=r;R++){let b=[],E=R/r,D=E*(t-e)+e;for(let Y=0;Y<=s;Y++){let q=Y/s,J=q*l+o,oe=Math.sin(J),Q=Math.cos(J);A.x=D*oe,A.y=-E*i+f,A.z=D*Q,p.push(A.x,A.y,A.z),g.set(oe,w,Q).normalize(),m.push(g.x,g.y,g.z),h.push(q,1-E),b.push(x++)}_.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let E=_[b][R],D=_[b+1][R],Y=_[b+1][R+1],q=_[b][R+1];(e>0||b!==0)&&(c.push(E,D,q),M+=3),(t>0||b!==r-1)&&(c.push(D,Y,q),M+=3)}u.addGroup(d,M,0),d+=M}function y(g){let A=x,M=new ve,w=new H,R=0,b=g===!0?e:t,E=g===!0?1:-1;for(let Y=1;Y<=s;Y++)p.push(0,f*E,0),m.push(0,E,0),h.push(.5,.5),x++;let D=x;for(let Y=0;Y<=s;Y++){let J=Y/s*l+o,oe=Math.cos(J),Q=Math.sin(J);w.x=b*Q,w.y=f*E,w.z=b*oe,p.push(w.x,w.y,w.z),m.push(0,E,0),M.x=oe*.5+.5,M.y=Q*.5*E+.5,h.push(M.x,M.y),x++}for(let Y=0;Y<s;Y++){let q=A+Y,J=D+Y;g===!0?c.push(J,J+1,q):c.push(J+1,J,q),R+=3}u.addGroup(d,R,g===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jt=class n extends zt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ll=class n extends Tt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),u(i),c(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new H,g=new H,A=new H;for(let M=0;M<t.length;M+=3)h(t[M+0],y),h(t[M+1],g),h(t[M+2],A),l(y,g,A,v)}function l(v,y,g,A){let M=A+1,w=[];for(let R=0;R<=M;R++){w[R]=[];let b=v.clone().lerp(g,R/M),E=y.clone().lerp(g,R/M),D=M-R;for(let Y=0;Y<=D;Y++)Y===0&&R===M?w[R][Y]=b:w[R][Y]=b.clone().lerp(E,Y/D)}for(let R=0;R<M;R++)for(let b=0;b<2*(M-R)-1;b++){let E=Math.floor(b/2);b%2===0?(m(w[R][E+1]),m(w[R+1][E]),m(w[R][E])):(m(w[R][E+1]),m(w[R+1][E+1]),m(w[R+1][E]))}}function u(v){let y=new H;for(let g=0;g<r.length;g+=3)y.x=r[g+0],y.y=r[g+1],y.z=r[g+2],y.normalize().multiplyScalar(v),r[g+0]=y.x,r[g+1]=y.y,r[g+2]=y.z}function c(){let v=new H;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let g=f(v)/2/Math.PI+.5,A=d(v)/Math.PI+.5;a.push(g,1-A)}x(),p()}function p(){for(let v=0;v<a.length;v+=6){let y=a[v+0],g=a[v+2],A=a[v+4],M=Math.max(y,g,A),w=Math.min(y,g,A);M>.9&&w<.1&&(y<.2&&(a[v+0]+=1),g<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function m(v){r.push(v.x,v.y,v.z)}function h(v,y){let g=v*3;y.x=e[g+0],y.y=e[g+1],y.z=e[g+2]}function x(){let v=new H,y=new H,g=new H,A=new H,M=new ve,w=new ve,R=new ve;for(let b=0,E=0;b<r.length;b+=9,E+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),g.set(r[b+6],r[b+7],r[b+8]),M.set(a[E+0],a[E+1]),w.set(a[E+2],a[E+3]),R.set(a[E+4],a[E+5]),A.copy(v).add(y).add(g).divideScalar(3);let D=f(A);_(M,E+0,v,D),_(w,E+2,y,D),_(R,E+4,g,D)}}function _(v,y,g,A){A<0&&v.x===1&&(a[y]=v.x-1),g.x===0&&g.z===0&&(a[y]=A/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var wn=class extends $i{constructor(e){super(e),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new $i().fromJSON(s))}return this}},kg={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=jh(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,c,p,m,h;if(i&&(r=Xg(n,e,r,t)),n.length>80*t){o=u=n[0],l=c=n[1];for(let x=t;x<s;x+=t)p=n[x],m=n[x+1],p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>c&&(c=m);h=Math.max(u-o,c-l),h=h!==0?32767/h:0}return dr(r,a,t,o,l,h,0),a}};function jh(n,e,t,i,s){let r,a;if(s===n_(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Ah(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Ah(r,n[r],n[r+1],a);return a&&Da(a,a.next)&&(mr(a),a=a.next),a}function Ji(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Da(t,t.next)||wt(t.prev,t,t.next)===0)){if(mr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function dr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Jg(n,i,s,r);let o=n,l,u;for(;n.prev!==n.next;){if(l=n.prev,u=n.next,r?Vg(n,i,s,r):Hg(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(u.i/t|0),mr(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=Gg(Ji(n),e,t),dr(n,e,t,i,s,r,2)):a===2&&Wg(n,e,t,i,s,r):dr(Ji(n),e,t,i,s,r,1);break}}}function Hg(n){let e=n.prev,t=n,i=n.next;if(wt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,u=i.y,c=s<r?s<a?s:a:r<a?r:a,p=o<l?o<u?o:u:l<u?l:u,m=s>r?s>a?s:a:r>a?r:a,h=o>l?o>u?o:u:l>u?l:u,x=i.next;for(;x!==e;){if(x.x>=c&&x.x<=m&&x.y>=p&&x.y<=h&&ws(s,o,r,l,a,u,x.x,x.y)&&wt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Vg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(wt(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,c=s.y,p=r.y,m=a.y,h=o<l?o<u?o:u:l<u?l:u,x=c<p?c<m?c:m:p<m?p:m,_=o>l?o>u?o:u:l>u?l:u,f=c>p?c>m?c:m:p>m?p:m,d=Dl(h,x,e,t,i),v=Dl(_,f,e,t,i),y=n.prevZ,g=n.nextZ;for(;y&&y.z>=d&&g&&g.z<=v;){if(y.x>=h&&y.x<=_&&y.y>=x&&y.y<=f&&y!==s&&y!==a&&ws(o,c,l,p,u,m,y.x,y.y)&&wt(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=h&&g.x<=_&&g.y>=x&&g.y<=f&&g!==s&&g!==a&&ws(o,c,l,p,u,m,g.x,g.y)&&wt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=d;){if(y.x>=h&&y.x<=_&&y.y>=x&&y.y<=f&&y!==s&&y!==a&&ws(o,c,l,p,u,m,y.x,y.y)&&wt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=v;){if(g.x>=h&&g.x<=_&&g.y>=x&&g.y<=f&&g!==s&&g!==a&&ws(o,c,l,p,u,m,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Gg(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Da(s,r)&&Kh(s,i,i.next,r)&&pr(s,r)&&pr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),mr(i),mr(i.next),i=n=r),i=i.next}while(i!==n);return Ji(i)}function Wg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kg(a,o)){let l=eu(a,o);a=Ji(a,a.next),l=Ji(l,l.next),dr(a,e,t,i,s,r,0),dr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Xg(n,e,t,i){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,u=jh(n,o,l,i,!1),u===u.next&&(u.steiner=!0),s.push(jg(u));for(s.sort(qg),r=0;r<s.length;r++)t=Yg(s[r],t);return t}function qg(n,e){return n.x-e.x}function Yg(n,e){let t=Zg(n,e);if(!t)return e;let i=eu(t,n);return Ji(i,i.next),Ji(t,t.next)}function Zg(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let m=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=r&&m>i&&(i=m,s=t.x<t.next.x?t:t.next,m===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,c=1/0,p;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ws(a<u?r:i,a,l,u,a<u?i:r,a,t.x,t.y)&&(p=Math.abs(a-t.y)/(r-t.x),pr(t,n)&&(p<c||p===c&&(t.x>s.x||t.x===s.x&&$g(s,t)))&&(s=t,c=p)),t=t.next;while(t!==o);return s}function $g(n,e){return wt(n.prev,n,e.prev)<0&&wt(e.next,n,n.next)<0}function Jg(n,e,t,i){let s=n;do s.z===0&&(s.z=Dl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Qg(s)}function Qg(n){let e,t,i,s,r,a,o,l,u=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<u&&(o++,i=i.nextZ,!!i);e++);for(l=u;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,u*=2}while(a>1);return n}function Dl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function jg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ws(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Kg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!e_(n,e)&&(pr(n,e)&&pr(e,n)&&t_(n,e)&&(wt(n.prev,n,e.prev)||wt(n,e.prev,e))||Da(n,e)&&wt(n.prev,n,n.next)>0&&wt(e.prev,e,e.next)>0)}function wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Da(n,e){return n.x===e.x&&n.y===e.y}function Kh(n,e,t,i){let s=Jr(wt(n,e,t)),r=Jr(wt(n,e,i)),a=Jr(wt(t,i,n)),o=Jr(wt(t,i,e));return!!(s!==r&&a!==o||s===0&&$r(n,t,e)||r===0&&$r(n,i,e)||a===0&&$r(t,n,i)||o===0&&$r(t,e,i))}function $r(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Jr(n){return n>0?1:n<0?-1:0}function e_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Kh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function pr(n,e){return wt(n.prev,n,n.next)<0?wt(n,e,n.next)>=0&&wt(n,n.prev,e)>=0:wt(n,e,n.prev)<0||wt(n,n.next,e)<0}function t_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function eu(n,e){let t=new Ul(n.i,n.x,n.y),i=new Ul(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ah(n,e,t,i){let s=new Ul(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function mr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ul(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function n_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Si=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Rh(e),Ch(i,e);let a=e.length;t.forEach(Rh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ch(i,t[l]);let o=kg.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Rh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ch(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ri=class n extends Tt{constructor(e=new wn([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:i_,y,g=!1,A,M,w,R;d&&(y=d.getSpacedPoints(c),g=!0,m=!1,A=d.computeFrenetFrames(c,!1),M=new H,w=new H,R=new H),m||(f=0,h=0,x=0,_=0);let b=o.extractPoints(u),E=b.shape,D=b.holes;if(!Si.isClockWise(E)){E=E.reverse();for(let F=0,Z=D.length;F<Z;F++){let P=D[F];Si.isClockWise(P)&&(D[F]=P.reverse())}}let q=Si.triangulateShape(E,D),J=E;for(let F=0,Z=D.length;F<Z;F++){let P=D[F];E=E.concat(P)}function oe(F,Z,P){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(Z,P)}let Q=E.length,pe=q.length;function j(F,Z,P){let ge,ee,xe,ue=F.x-Z.x,Ie=F.y-Z.y,be=P.x-F.x,I=P.y-F.y,T=ue*ue+Ie*Ie,X=ue*I-Ie*be;if(Math.abs(X)>Number.EPSILON){let ne=Math.sqrt(T),le=Math.sqrt(be*be+I*I),ae=Z.x-Ie/ne,ke=Z.y+ue/ne,Ce=P.x-I/le,Ne=P.y+be/le,nt=((Ce-ae)*I-(Ne-ke)*be)/(ue*I-Ie*be);ge=ae+ue*nt-F.x,ee=ke+Ie*nt-F.y;let _e=ge*ge+ee*ee;if(_e<=2)return new ve(ge,ee);xe=Math.sqrt(_e/2)}else{let ne=!1;ue>Number.EPSILON?be>Number.EPSILON&&(ne=!0):ue<-Number.EPSILON?be<-Number.EPSILON&&(ne=!0):Math.sign(Ie)===Math.sign(I)&&(ne=!0),ne?(ge=-Ie,ee=ue,xe=Math.sqrt(T)):(ge=ue,ee=Ie,xe=Math.sqrt(T/2))}return new ve(ge/xe,ee/xe)}let me=[];for(let F=0,Z=J.length,P=Z-1,ge=F+1;F<Z;F++,P++,ge++)P===Z&&(P=0),ge===Z&&(ge=0),me[F]=j(J[F],J[P],J[ge]);let Ae=[],de,Oe=me.concat();for(let F=0,Z=D.length;F<Z;F++){let P=D[F];de=[];for(let ge=0,ee=P.length,xe=ee-1,ue=ge+1;ge<ee;ge++,xe++,ue++)xe===ee&&(xe=0),ue===ee&&(ue=0),de[ge]=j(P[ge],P[xe],P[ue]);Ae.push(de),Oe=Oe.concat(de)}for(let F=0;F<f;F++){let Z=F/f,P=h*Math.cos(Z*Math.PI/2),ge=x*Math.sin(Z*Math.PI/2)+_;for(let ee=0,xe=J.length;ee<xe;ee++){let ue=oe(J[ee],me[ee],ge);ye(ue.x,ue.y,-P)}for(let ee=0,xe=D.length;ee<xe;ee++){let ue=D[ee];de=Ae[ee];for(let Ie=0,be=ue.length;Ie<be;Ie++){let I=oe(ue[Ie],de[Ie],ge);ye(I.x,I.y,-P)}}}let Me=x+_;for(let F=0;F<Q;F++){let Z=m?oe(E[F],Oe[F],Me):E[F];g?(w.copy(A.normals[0]).multiplyScalar(Z.x),M.copy(A.binormals[0]).multiplyScalar(Z.y),R.copy(y[0]).add(w).add(M),ye(R.x,R.y,R.z)):ye(Z.x,Z.y,0)}for(let F=1;F<=c;F++)for(let Z=0;Z<Q;Z++){let P=m?oe(E[Z],Oe[Z],Me):E[Z];g?(w.copy(A.normals[F]).multiplyScalar(P.x),M.copy(A.binormals[F]).multiplyScalar(P.y),R.copy(y[F]).add(w).add(M),ye(R.x,R.y,R.z)):ye(P.x,P.y,p/c*F)}for(let F=f-1;F>=0;F--){let Z=F/f,P=h*Math.cos(Z*Math.PI/2),ge=x*Math.sin(Z*Math.PI/2)+_;for(let ee=0,xe=J.length;ee<xe;ee++){let ue=oe(J[ee],me[ee],ge);ye(ue.x,ue.y,p+P)}for(let ee=0,xe=D.length;ee<xe;ee++){let ue=D[ee];de=Ae[ee];for(let Ie=0,be=ue.length;Ie<be;Ie++){let I=oe(ue[Ie],de[Ie],ge);g?ye(I.x,I.y+y[c-1].y,y[c-1].x+P):ye(I.x,I.y,p+P)}}}ie(),re();function ie(){let F=s.length/3;if(m){let Z=0,P=Q*Z;for(let ge=0;ge<pe;ge++){let ee=q[ge];k(ee[2]+P,ee[1]+P,ee[0]+P)}Z=c+f*2,P=Q*Z;for(let ge=0;ge<pe;ge++){let ee=q[ge];k(ee[0]+P,ee[1]+P,ee[2]+P)}}else{for(let Z=0;Z<pe;Z++){let P=q[Z];k(P[2],P[1],P[0])}for(let Z=0;Z<pe;Z++){let P=q[Z];k(P[0]+Q*c,P[1]+Q*c,P[2]+Q*c)}}i.addGroup(F,s.length/3-F,0)}function re(){let F=s.length/3,Z=0;De(J,Z),Z+=J.length;for(let P=0,ge=D.length;P<ge;P++){let ee=D[P];De(ee,Z),Z+=ee.length}i.addGroup(F,s.length/3-F,1)}function De(F,Z){let P=F.length;for(;--P>=0;){let ge=P,ee=P-1;ee<0&&(ee=F.length-1);for(let xe=0,ue=c+f*2;xe<ue;xe++){let Ie=Q*xe,be=Q*(xe+1),I=Z+ge+Ie,T=Z+ee+Ie,X=Z+ee+be,ne=Z+ge+be;B(I,T,X,ne)}}}function ye(F,Z,P){l.push(F),l.push(Z),l.push(P)}function k(F,Z,P){$(F),$(Z),$(P);let ge=s.length/3,ee=v.generateTopUV(i,s,ge-3,ge-2,ge-1);K(ee[0]),K(ee[1]),K(ee[2])}function B(F,Z,P,ge){$(F),$(Z),$(ge),$(Z),$(P),$(ge);let ee=s.length/3,xe=v.generateSideWallUV(i,s,ee-6,ee-3,ee-2,ee-1);K(xe[0]),K(xe[1]),K(xe[3]),K(xe[1]),K(xe[2]),K(xe[3])}function $(F){s.push(l[F*3+0]),s.push(l[F*3+1]),s.push(l[F*3+2])}function K(F){r.push(F.x),r.push(F.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return s_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ba[s.type]().fromJSON(s)),new n(i,e.options)}},i_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],u=e[s*3],c=e[s*3+1];return[new ve(r,a),new ve(o,l),new ve(u,c)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],p=e[i*3+2],m=e[s*3],h=e[s*3+1],x=e[s*3+2],_=e[r*3],f=e[r*3+1],d=e[r*3+2];return Math.abs(o-c)<Math.abs(a-u)?[new ve(a,1-l),new ve(u,1-p),new ve(m,1-x),new ve(_,1-d)]:[new ve(o,1-l),new ve(c,1-p),new ve(h,1-x),new ve(f,1-d)]}};function s_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var gr=class n extends Ll{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ea=class n extends Tt{constructor(e=new wn([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2));function u(c){let p=s.length/3,m=c.extractPoints(t),h=m.shape,x=m.holes;Si.isClockWise(h)===!1&&(h=h.reverse());for(let f=0,d=x.length;f<d;f++){let v=x[f];Si.isClockWise(v)===!0&&(x[f]=v.reverse())}let _=Si.triangulateShape(h,x);for(let f=0,d=x.length;f<d;f++){let v=x[f];h=h.concat(v)}for(let f=0,d=h.length;f<d;f++){let v=h[f];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let f=0,d=_.length;f<d;f++){let v=_[f],y=v[0]+p,g=v[1]+p,A=v[2]+p;i.push(y,g,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return r_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function r_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Tn=class n extends Tt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),u=0,c=[],p=new H,m=new H,h=[],x=[],_=[],f=[];for(let d=0;d<=i;d++){let v=[],y=d/i,g=0;d===0&&a===0?g=.5/t:d===i&&l===Math.PI&&(g=-.5/t);for(let A=0;A<=t;A++){let M=A/t;p.x=-e*Math.cos(s+M*r)*Math.sin(a+y*o),p.y=e*Math.cos(a+y*o),p.z=e*Math.sin(s+M*r)*Math.sin(a+y*o),x.push(p.x,p.y,p.z),m.copy(p).normalize(),_.push(m.x,m.y,m.z),f.push(M+g,1-y),v.push(u++)}c.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){let y=c[d][v+1],g=c[d][v],A=c[d+1][v],M=c[d+1][v+1];(d!==0||a>0)&&h.push(y,g,M),(d!==i-1||l<Math.PI)&&h.push(g,A,M)}this.setIndex(h),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qt=class n extends Tt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],u=[],c=new H,p=new H,m=new H;for(let h=0;h<=i;h++)for(let x=0;x<=s;x++){let _=x/s*r,f=h/i*Math.PI*2;p.x=(e+t*Math.cos(f))*Math.cos(_),p.y=(e+t*Math.cos(f))*Math.sin(_),p.z=t*Math.sin(f),o.push(p.x,p.y,p.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),m.subVectors(p,c).normalize(),l.push(m.x,m.y,m.z),u.push(x/s),u.push(h/i)}for(let h=1;h<=i;h++)for(let x=1;x<=s;x++){let _=(s+1)*h+x-1,f=(s+1)*(h-1)+x-1,d=(s+1)*(h-1)+x,v=(s+1)*h+x;a.push(_,f,v),a.push(f,d,v)}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var On=class n extends Tt{constructor(e=new Ai(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,l=new H,u=new ve,c=new H,p=[],m=[],h=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(h,2));function _(){for(let y=0;y<t;y++)f(y);f(r===!1?t:0),v(),d()}function f(y){c=e.getPointAt(y/t,c);let g=a.normals[y],A=a.binormals[y];for(let M=0;M<=s;M++){let w=M/s*Math.PI*2,R=Math.sin(w),b=-Math.cos(w);l.x=b*g.x+R*A.x,l.y=b*g.y+R*A.y,l.z=b*g.z+R*A.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,p.push(o.x,o.y,o.z)}}function d(){for(let y=1;y<=t;y++)for(let g=1;g<=s;g++){let A=(s+1)*(y-1)+(g-1),M=(s+1)*y+(g-1),w=(s+1)*y+g,R=(s+1)*(y-1)+g;x.push(A,M,R),x.push(M,w,R)}}function v(){for(let y=0;y<=t;y++)for(let g=0;g<=s;g++)u.x=y/t,u.y=g/s,h.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Rt=class extends wi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var wa=class extends wi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Qr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function a_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends Fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rc:r=e,o=2*t-i;break;case Cc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:a=e,l=2*i-t;break;case Cc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let u=(i-t)*.5,c=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,h=this._weightNext,x=(i-t)/(s-t),_=x*x,f=_*x,d=-m*f+2*m*_-m*x,v=(1+m)*f+(-1.5-2*m)*_+(-.5+m)*x+1,y=(-1-h)*f+(1.5+h)*_+.5*x,g=h*f-h*_;for(let A=0;A!==o;++A)r[A]=d*a[c+A]+v*a[u+A]+y*a[l+A]+g*a[p+A];return r}},Fl=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(i-t)/(s-t),p=1-c;for(let m=0;m!==o;++m)r[m]=a[u+m]*p+a[l+m]*c;return r}},Ol=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qr(t,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Qr(e.times,Array),values:Qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case cl:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&a_(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ya,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(s)l=!0;else{let p=o*i,m=p-i,h=p+i;for(let x=0;x!==i;++x){let _=t[p+x];if(_!==t[m+x]||_!==t[h+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,m=a*i;for(let h=0;h!==i;++h)t[m+h]=t[p+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,u=0;u!==i;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=cl;var Qi=class extends Bn{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=ia;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Bn{};Bl.prototype.ValueTypeName="color";var zl=class extends Bn{};zl.prototype.ValueTypeName="number";var kl=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),u=e*o;for(let c=u+o;u!==c;u+=4)_n.slerpFlat(r,0,a,u-o,a,u,l);return r}},Ta=class extends Bn{InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Bn{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=ia;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Bn{};Hl.prototype.ValueTypeName="vector";var Vl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return u.push(c,p),this},this.removeHandler=function(c){let p=u.indexOf(c);return p!==-1&&u.splice(p,2),this},this.getHandler=function(c){for(let p=0,m=u.length;p<m;p+=2){let h=u[p],x=u[p+1];if(h.global&&(h.lastIndex=0),h.test(c))return x}return null}}},o_=new Vl,Gl=class{constructor(e){this.manager=e!==void 0?e:o_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Aa=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ra=class extends Aa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eo=new mt,Ih=new H,Ph=new H,Wl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ih),Ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ph),t.updateMatrixWorld(),Eo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xl=class extends Wl{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var oc="\\[\\]\\.:\\/",l_=new RegExp("["+oc+"]","g"),lc="[^"+oc+"]",c_="[^"+oc.replace("\\.","")+"]",h_=/((?:WC+[\/:])*)/.source.replace("WC",lc),u_=/(WCOD+)?/.source.replace("WCOD",c_),f_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),d_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),p_=new RegExp("^"+h_+u_+f_+d_+"$"),m_=["material","materials","bones","map"],ql=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l_,"")}static parseTrackName(e){let t=p_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);m_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=ql;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Yt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Tt,u=0;for(let c=0;c<n.length;++c){let p=n[c],m=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in p.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(p.attributes[h]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in p.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(p.morphAttributes[h])}if(e){let h;if(t)h=p.index.count;else if(p.attributes.position!==void 0)h=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,h,c),u+=h}}if(t){let c=0,p=[];for(let m=0;m<n.length;++m){let h=n[m].index;for(let x=0;x<h.count;++x)p.push(h.getX(x)+c);c+=n[m].attributes.position.count}l.setIndex(p)}for(let c in r){let p=tu(r[c]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,p)}for(let c in a){let p=a[c][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let m=0;m<p;++m){let h=[];for(let _=0;_<a[c].length;++_)h.push(a[c][_][m]);let x=tu(h);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(x)}}return l}function tu(n){let e,t,i,s=-1,r=0;for(let u=0;u<n.length;++u){let c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let a=new e(r),o=new Vt(a,t,i),l=0;for(let u=0;u<n.length;++u){let c=n[u];if(c.isInterleavedBufferAttribute){let p=l/t;for(let m=0,h=c.count;m<h;m++)for(let x=0;x<t;x++){let _=c.getComponent(m,x);o.setComponent(m+p,x,_)}}else a.set(c.array,l);l+=c.count*t}return s!==void 0&&(o.gpuType=s),o}var cn=(n,e,t)=>new H(n,e,t),Gt=(n,e=.85)=>new Rt({color:n,roughness:e}),Nt={x:.66,y:.74,z:.64},Ua=(n,e,t=0)=>Nt.z*Math.sqrt(Math.max(0,1-(n/Nt.x)**2-(e/Nt.y)**2))+t,ct=(n,e,t=0,i=0,s=0)=>{let r=new lt(n,e);return r.position.set(t,i,s),r.castShadow=r.receiveShadow=!0,r},Zt=(n,e,t,i,s,r=1,a=1,o=1)=>{let l=ct(new Tn(n,28,20),e,t,i,s);return l.scale.set(r,a,o),l},Wt={x:.185,y:.155,z:.31,cy:-.425,cz:.09},nu={},zs=(n,e,t)=>{let i=nu[n]=nu[n]||Gt(e,t);return i.side=Et,i};function Ci(n,e,t){let i=[],s=[],r=new Nn(n.map(([c,p,m])=>cn(c,p,m)),!1,"centripetal"),a=n.length===2?8:26,o=(c,p)=>e?[e*(Wt.x*Math.sqrt(Math.max(.02,1-(c/Wt.z)**2-(p/Wt.y)**2))+.007),p+Wt.cy,c+Wt.cz]:[c,p+Wt.cy,Wt.cz-Wt.z*Math.sqrt(Math.max(.02,1-(c/Wt.x)**2-(p/Wt.y)**2))-.007];for(let c=0;c<=a;c++){let p=r.getPoint(c/a),m=r.getTangent(c/a),h=Math.hypot(m.x,m.y)||1;for(let x=0;x<4;x++){let _=(x/3*2-1)*p.z;if(i.push(...o(p.x-m.y/h*_,p.y+m.x/h*_)),c<a&&x<3){let f=c*4+x;s.push(f,f+1,f+4,f+1,f+5,f+4)}}}let l=new Tt;l.setAttribute("position",new tt(i,3)),l.setIndex(s),l.computeVertexNormals();let u=ct(l,t);return u.castShadow=!1,u}function g_(n,e){let t=[];if(n==="boot"){let i=zs("fur",15984338,1),s=zs("tread",14271392,.9);t.push(Zt(1,e,0,-.44,.07,.2,.14,.3),Zt(1,s,0,-.545,.07,.205,.058,.31),ct(new zt(.205,.19,.32,24),e,0,-.3,0));let r=ct(new qt(.185,.055,10,24),i,0,-.135,0);r.rotation.x=Math.PI/2,t.push(r);for(let a=0;a<12;a++){let o=a/12*Math.PI*2;t.push(Zt(.058,i,Math.cos(o)*.2,-.13+a%2*.02,Math.sin(o)*.2))}return t.push(ct(new Xt(.018,.26,.02),s,0,-.3,-.198)),t}t.push(Zt(1,e,0,Wt.cy,Wt.cz,Wt.x,Wt.y,Wt.z),Zt(1,zs("sole",16777215,.7),0,-.54,Wt.cz,Wt.x*1.06,.06,Wt.z*1.05));for(let i of[0,1,2])t.push(ct(new Xt(.13,.018,.03),zs("lace",n==="n"?16777215:1710620,.8),0,-.28-i*.024,.15+i*.055));if(n==="n"){let i=zs("n",1517901,.7);for(let s of[1,-1])t.push(Ci([[-.01+.085*s,-.062,.021],[-.01+.085*s,.082,.021]],s,i),Ci([[-.01+.085*s,.075,.024],[-.01-.085*s,-.055,.024]],s,i),Ci([[-.01-.085*s,-.062,.021],[-.01-.085*s,.082,.021]],s,i));t.push(Ci([[-.055,-.05,.016],[-.055,.07,.016]],0,i),Ci([[-.055,.065,.018],[.055,-.045,.018]],0,i),Ci([[.055,-.05,.016],[.055,.07,.016]],0,i))}else{let i=zs("swoosh",1118483,.6);for(let s of[1,-1])t.push(Ci([[.15,.058,.003],[.125,.005,.024],[.075,-.035,.034],[0,-.018,.024],[-.09,.03,.013],[-.19,.088,.002]],s,i));t.push(Ci([[.08,.05,.002],[.06,.01,.014],[.03,-.01,.02],[-.02,.008,.013],[-.095,.06,.002]],0,i))}return t}function su(n){n.children.filter(t=>t.isGroup).forEach(su);let e=new Map;n.children.filter(t=>t.isMesh&&!t.material.map&&!t.material.transparent).forEach(t=>{e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(t)}),e.forEach((t,i)=>{if(t.length<2)return;let s=t.map(a=>{a.updateMatrix();let o=(a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone()).applyMatrix4(a.matrix);return Object.keys(o.attributes).forEach(l=>{l!=="position"&&l!=="normal"&&o.deleteAttribute(l)}),n.remove(a),o}),r=new lt(Yt(s),i);r.castShadow=r.receiveShadow=!0,n.add(r)})}function zn(n,e,t,i,s=.5,r=0){let a=new Nn(n.map(h=>cn(...h))),o=34,l=12,u=[],c=[];for(let h=0;h<=o;h++){let x=h/o,_=a.getPoint(x),f=a.getTangent(x),d=cn(_.x,0,_.z).normalize(),v=cn().crossVectors(f,d).normalize(),y=cn().crossVectors(v,f).normalize(),g=(sc.lerp(e,t,x)+r*Math.sin(x*Math.PI))*(x>.86?Math.sqrt(Math.max(.02,1-((x-.86)/.14)**2)):1);for(let A=0;A<l;A++){let M=A/l*Math.PI*2,w=_.clone().addScaledVector(v,Math.cos(M)*g).addScaledVector(y,Math.sin(M)*g*s);if(u.push(w.x,w.y,w.z),h<o){let R=h*l+A,b=h*l+(A+1)%l;c.push(R,b,R+l,b,b+l,R+l)}}}let p=new Tt;p.setAttribute("position",new tt(u,3)),p.setIndex(c),p.computeVertexNormals();let m=ct(p,i);return i.side=Et,m}function xr(n,e,t){let i=new Tn(1,128,96),s=i.attributes.position,r=[];for(let l=0;l<s.count;l++){let u=s.getX(l),c=s.getY(l),p=s.getZ(l),m=Math.abs(Math.atan2(u,p)),h=t(m),x=Math.max(c,h),_=c<h?.97:1+e*Math.min(1,(c-h)*9+.3),f=Math.sqrt(Math.max(0,1-x*x))/Math.max(1e-4,Math.hypot(u,p));s.setXYZ(l,u*f*_*Nt.x,x*_*Nt.y,p*f*_*Nt.z),r.push(c>=h-.16)}let a=i.index.array,o=[];for(let l=0;l<a.length;l+=3)r[a[l]]&&r[a[l+1]]&&r[a[l+2]]&&o.push(a[l],a[l+1],a[l+2]);return i.setIndex(o),i.computeVertexNormals(),n.side=Et,ct(i,n)}function vr(n){let t=document.createElement("canvas");t.width=t.height=1024;let i=t.getContext("2d");i.translate(1024/2,1024/2),i.scale(1024/1.24,-1024/1.24),i.lineCap=i.lineJoin="round",n(i);let s=new ci(t);s.colorSpace=Ft,s.anisotropy=8;let r=new Qt(1.24,1.24,48,48),a=r.attributes.position;for(let l=0;l<a.count;l++){let u=a.getX(l),c=a.getY(l),p=1-(u/Nt.x)**2-(c/Nt.y)**2;if(p>.02)a.setZ(l,Nt.z*Math.sqrt(p)+.006);else{let m=.985/Math.hypot(u/Nt.x,c/Nt.y);a.setXYZ(l,u*m,c*m,Nt.z*.17)}}r.computeVertexNormals();let o=ct(r,new Rt({map:s,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-1}));return o.castShadow=!1,o}var Ii=(n,e,t,i,s,r,a=0)=>{n.fillStyle=r,n.beginPath(),n.ellipse(e,t,i,s,a,0,7),n.fill()},ks=(n,e,t,i)=>{n.strokeStyle=t,n.lineWidth=e,n.beginPath(),i(n),n.stroke()};function yr(n,e){for(let s of[-1,1]){if(e.blush){n.save(),n.translate(s*.34,-.12),n.scale(1,.7);let o=n.createRadialGradient(0,0,0,0,0,.14);o.addColorStop(0,e.blush),o.addColorStop(1,e.blush.replace(/[\d.]+\)$/,"0)")),n.fillStyle=o,n.fillRect(-.14,-.14,.28,.28),n.restore()}let r=s*.215,a=e.eyeH||.1;Ii(n,r,.05,.083,a,"#fffaf2"),n.save(),n.beginPath(),n.ellipse(r,.05,.083,a,0,0,7),n.clip(),Ii(n,r-s*.008,.046,.067,.082,e.iris),Ii(n,r-s*.008,.02,.05,.045,e.glow),Ii(n,r-s*.008,.05,.042,.053,"#1c1310"),Ii(n,r+.012,.082,.021,.024,"#fff"),Ii(n,r-.028,.02,.01,.011,"rgba(255,255,255,.85)"),Ii(n,r,.05+a*1.02,.1,a*.36,e.lid),n.restore(),ks(n,.023,e.lash,o=>{o.moveTo(r-.085,.072),o.quadraticCurveTo(r,.05+a*1.42,r+.085,.072)}),e.lashes&&ks(n,.017,e.lash,o=>{o.moveTo(s*.294,.088),o.quadraticCurveTo(s*.32,.1,s*.335,.128)}),ks(n,e.browW,e.brow,o=>{o.moveTo(s*.115,.232),o.quadraticCurveTo(s*.22,.3+(e.browUp||0),s*.33,.222)})}let t=e.mouthW||.16,i=-.235;ks(n,.026,e.lip,s=>{s.moveTo(-t,i),s.quadraticCurveTo(0,i-.15,t,i)});for(let s of[-1,1])ks(n,.02,e.lip,r=>{r.moveTo(s*(t-.012),i+.022),r.quadraticCurveTo(s*(t+.012),i+.004,s*(t+.02),i-.02)});ks(n,.016,e.crease,s=>{s.moveTo(-.045,i-.125),s.quadraticCurveTo(0,i-.142,.045,i-.125)})}function iu(n,e,t=1){let i=new It,s=new Rt({color:n,roughness:.35,transparent:t<1,opacity:t}),r=new Rt({color:16777215,transparent:!0,opacity:.1,roughness:.05});for(let o of[-1,1]){let l=Ua(.215,.05,.085),u=ct(new qt(.168,e,12,40),s,o*.222,.045,l);u.rotation.y=o*.2,u.scale.y=.95,i.add(u);let c=new lt(new Sa(.165,32),r);c.position.copy(u.position),c.rotation.y=o*.2,i.add(c);let p=new Nn([cn(o*.385,.08,l-.03),cn(o*.6,.08,.32),cn(o*.69,.05,-.04)]);i.add(ct(new On(p,14,e*.9,8),s))}let a=new Nn([cn(-.065,.06,Ua(0,.05,.1)),cn(0,.09,Ua(0,.05,.125)),cn(.065,.06,Ua(0,.05,.1))]);return i.add(ct(new On(a,10,e,8),s)),i}var Hs={bruce:{skin:8014382,top:2441327,legs:4869975,shoes:11186357,kicks:"n",tall:1.03,wide:1.1,sleeve:1},olivia:{skin:14262908,top:16184302,legs:11901572,shoes:11038524,kicks:"boot",tall:.96,wide:.94,sleeve:.36},caleb:{skin:15778984,top:9067060,legs:3820131,shoes:16250610,kicks:"swoosh",tall:1.06,wide:1.02,sleeve:.82},ashleigh:{skin:15977394,top:8135219,legs:3752013,shoes:5913132,tall:.98,wide:.94,sleeve:1}},kn=Object.keys(Hs);Hs.f1={top:14262315,legs:3095122,shoes:15921128,tall:.94,wide:.94,sleeve:1};Hs.f2={top:11614772,legs:3817287,shoes:15921128,tall:1.02,wide:1.04,sleeve:.82};Hs.f3={top:3112838,legs:3095122,shoes:7031347,tall:.96,wide:.94,sleeve:.36};Hs.f4={top:5800026,legs:5722175,shoes:15921128,tall:1.04,wide:1.02,sleeve:1};var Mr=["f1","f2","f3","f4"],ru=[8014382,6175528,15778984,14262908];function hc(n,e,t){let i={...Hs[n]};i.skin===void 0&&(i.skin=e);let s=new It,r=new It,a=Gt(i.skin,.7),o=Gt(i.top,.95),l=Gt(i.legs,.95),u=Gt(i.shoes,.8);s.add(r);let c=[[0,0],[.4,.01],[.45,.1],[.44,.4],[.47,.72],[.43,.95],[.27,1.09],[.17,1.14],[0,1.15]].map(f=>new ve(f[0],f[1])),p=ct(new hi(new Zi(c).getPoints(40),40),o,0,.92,0);p.scale.set(i.wide,1,.74),r.add(p),r.add(ct(new zt(.155,.17,.3,20),a,0,2.06,0));let m={};for(let f of[-1,1]){let d=new It;d.position.set(f*.2*i.wide,1,0);let v=ct(new Fn(.165,.3,6,16),l,0,-.2,0);d.add(v);let y=new It;y.position.y=-.42,y.add(ct(new Fn(.145,.26,6,16),l,0,-.18,0)),i.kicks?g_(i.kicks,u).forEach(R=>y.add(R)):y.add(Zt(.2,u,0,-.47,.08,.82,.56,1.35)),d.add(y),r.add(d);let g=new It;g.position.set(f*.47*i.wide,1.8,0);let A=ct(new Fn(.13,.26,6,16),i.sleeve>.4?o:a,0,-.17,0);g.add(A),i.sleeve<=.4&&g.add(ct(new Fn(.165,.07,6,16),o,0,-.03,0));let M=new It;M.position.y=-.38;let w=ct(new Fn(.112,.22,6,16),i.sleeve>.8?o:a,0,-.13,0);M.add(w),i.sleeve===.82&&(w.material=a,M.add(ct(new zt(.135,.13,.2,18),o,0,-.03,0))),M.add(Zt(.125,i.sleeve>.8?i.sleeve===.82?a:o:a,0,0,0)),M.add(Zt(.125,a,0,-.36,0,.9,1.1,.75)),M.add(Zt(.05,a,-f*.09,-.33,.06)),g.add(M),g.rotation.z=f*.16,r.add(g),m[f]={L:d,kn:y,A:g,el:M}}let h=new It;h.position.y=2.75,h.scale.setScalar(.95),r.add(h);let x=Zt(1,a,0,0,0,Nt.x,Nt.y,Nt.z);h.add(x),h.add(Zt(.075,a,0,-.06,Nt.z+.035,1.05,.85,.85));for(let f of[-1,1])h.add(Zt(.13,a,f*(Nt.x-.005),-.02,-.02,.55,1,.8));let _=(f,d,v)=>ct(new On(new Nn(f.map(y=>cn(...y))),30,d,10),v);if(n==="bruce"){let f=Gt(1511951,1),d="#19120e";h.add(vr(M=>{M.fillStyle=d,M.beginPath(),M.moveTo(-.62,.06),M.quadraticCurveTo(-.5,-.02,-.44,-.14),M.quadraticCurveTo(-.36,-.2,-.27,-.14),M.quadraticCurveTo(-.12,-.1,0,-.155),M.quadraticCurveTo(.12,-.1,.27,-.14),M.quadraticCurveTo(.36,-.2,.44,-.14),M.quadraticCurveTo(.5,-.02,.62,.06),M.lineTo(.62,-.62),M.lineTo(-.62,-.62),M.closePath(),M.fill(),Ii(M,0,-.3,.2,.092,"#7a4a2e"),yr(M,{iris:"#4a2a18",glow:"#8a5230",lid:"#6b3f27",lash:"#120c09",brow:"#17100c",browW:.045,lip:"#4a211a",crease:"rgba(0,0,0,0)"})})),h.add(Zt(1,f,0,-.5,.2,.4,.3,.36));for(let M of[-1,1])h.add(Zt(1,f,M*.3,-.4,.2,.25,.26,.3));h.add(xr(f,.05,M=>M<.75?.6:M<1.35?.6-(M-.75)*.85:M<1.75?-.02:-.5));let v=new Fn(.05,.085,3,7);for(let M=0;M<210;M++){let w=1-(M+.5)/210*1.45,R=M*2.39996,b=Math.sqrt(Math.max(0,1-w*w)),E=Math.abs(Math.atan2(Math.sin(R),Math.cos(R)));if(w<(E<.8?.62:E<1.5?.26:-.42))continue;let D=cn(Math.sin(R)*b,w,Math.cos(R)*b),Y=ct(v,f,D.x*Nt.x*1.08,D.y*Nt.y*1.08,D.z*Nt.z*1.08);D.x+=Math.sin(M*7.3)*.45,D.z+=Math.cos(M*5.1)*.45,Y.quaternion.setFromUnitVectors(cn(0,1,0),D.normalize()),h.add(Y)}let y=(()=>{let M=document.createElement("canvas");M.width=128,M.height=8;let w=M.getContext("2d");for(let b=0;b<16;b++)w.fillStyle=b%2?"#e9edf4":"#3b5480",w.fillRect(b*8,0,8,8);let R=new ci(M);return R.wrapS=ri,R.repeat.x=2.4,R.colorSpace=Ft,new Rt({map:R,side:Et,roughness:.9})})(),g=ct(new zt(.27,.235,.24,32,1,!0,.42,Math.PI*2-.84),y,0,2.07,0);r.add(g);let A=ct(new zt(.29,.255,.25,32,1,!0,.5,Math.PI*2-1),new Rt({color:i.top,side:Et,roughness:.95}),0,2.05,-.012);r.add(A),r.add(_([[0,1.99,.235],[0,1.85,.315],[0,1.68,.345],[0,1.55,.345]],.02,Gt(1319743))),r.add(ct(new Xt(.055,.12,.03),Gt(10902068),0,1.76,.36)),r.add(ct(new Xt(.09,.035,.01),Gt(14673648),.24,1.6,.325))}if(n[0]==="f"){let f=new $e(i.skin).getHSL({}).l<.22,d=Gt(t,.85),v=(y,g)=>"#"+new $e(i.skin).multiplyScalar(g).getHexString();if(h.add(vr(y=>yr(y,{blush:f?"":"rgba(226,115,98,.5)",iris:"#4a2a18",glow:"#8a5230",lid:v(i.skin,.88),lash:"#17100c",lashes:n==="f1"||n==="f3",brow:"#"+d.color.clone().multiplyScalar(.8).getHexString(),browW:.036,lip:f?"#4a211a":"#a4564b",crease:"rgba(120,60,45,.35)"}))),h.add(xr(d,.09,y=>y<.7?.58:y<1.3?.58-(y-.7)*.8:y<1.7?.06:n==="f1"||n==="f3"?-.5:-.34)),n==="f1")for(let y of[-1,1])h.add(Zt(.32,d,y*.5,.62,-.18));if(n==="f3"&&(h.add(Zt(.17,d,0,.42,-.68)),h.add(zn([[0,.45,-.7],[0,.1,-.98],[0,-.4,-.95],[.04,-.8,-.78]],.16,.08,d,.8,.05))),n==="f4")for(let y=0;y<9;y++){let g=y/8-.5;h.add(zn([[g*.9,.5,.5-Math.abs(g)*.2],[g*.85,.7,.32],[g*.7,.78,0]],.09,.06,d,.6))}}if(n==="caleb"){let f=Gt(6965808,.9);h.add(vr(v=>yr(v,{blush:"rgba(235,120,105,.6)",iris:"#48708c",glow:"#86b3c9",lid:"#e2ae92",lash:"#4a3222",brow:"#76553a",browW:.034,lip:"#a4564b",crease:"rgba(150,80,60,.5)"}))),h.add(xr(f,.09,v=>v<.7?.6-v*.06:v<1.25?.56-(v-.7)*.75:v<1.7?.08:-.36));for(let v=0;v<11;v++){let y=v/10-.5,g=1-(y*1.7)**2;h.add(zn([[y*.92,.44+.1*g,.4+.1*g],[y*.9+.04,.56+.1*g,.36+.08*g],[y*.78+.1,.62+.13*g,.14],[y*.62+.1,.62+.13*g,-.14]],.07,.05,f,.55))}r.add((()=>{let v=ct(new qt(.19,.04,12,32),Gt(8015404),0,2.02,.005);return v.rotation.x=Math.PI/2-.1,v})());let d=ct(new qt(.43,.035,10,40),Gt(8015404),0,.97,0);d.rotation.x=Math.PI/2,d.scale.set(i.wide,.74,1),r.add(d)}if(n==="olivia"){let f=Gt(2168595,.55);h.add(vr(R=>yr(R,{blush:"rgba(222,110,90,.6)",iris:"#59351d",glow:"#a0663a",lid:"#c78d68",lash:"#1c120e",lashes:1,brow:"#2a1b14",browW:.032,lip:"#a84a45",crease:"rgba(150,80,55,.4)"}))),h.add(xr(f,.07,R=>R<.2?.7:R<1.1?.7-(R-.2)*.66:R<1.5?.1-(R-1.1)*.9:-.75));for(let R of[-1,1])for(let b=0;b<4;b++)h.add(zn([[-.1+R*.05,.765,.17-b*.1],[R*(.45+b*.02),.58,.32-b*.15],[R*.69,.1,.16-b*.15],[R*.69,-.5,.12-b*.15],[R*(.6-b*.03),-1.02,.2-b*.17],[R*(.53-b*.04),-1.32+b*.04,.24-b*.19]],.09,.1,f,.55,.035));for(let R=0;R<7;R++){let b=R/6-.5;h.add(zn([[b*.5,.6,-.42],[b*1.05,.1,-.63],[b*1.1,-.6,-.52],[b*.98,-1.3,-.42]],.13,.12,f,.5,.03))}h.add(iu(9142408,.021,.82));let d=Gt(i.legs,.95),v=[[0,-.02],[.43,0],[.475,.1],[.465,.4],[.48,.56]].map(R=>new ve(...R)),y=ct(new hi(new Zi(v).getPoints(24),40),d,0,.92,0);y.scale.set(i.wide*1.02,1,.765),r.add(y);let g=new zt(.39,.482,.36,30,1,!0,-.82,1.64),A=ct(g,d,0,1.64,0);d.side=Et,A.scale.set(i.wide*1.02,1,.79),r.add(A);for(let R of[-1,1])r.add(zn([[R*.24,1.76,.3],[R*.25,1.92,.235],[R*.245,2.03,.05],[R*.22,1.9,-.22],[R*.18,1.5,-.36]],.05,.05,d,.35));let M=new Rt({color:14265157,roughness:.3,metalness:.5});r.add(_([[-.17,2.04,.08],[-.12,1.93,.235],[0,1.83,.325],[.12,1.93,.235],[.17,2.04,.08]],.011,M));let w=ct(new zt(.045,.045,.02,20),M,0,1.79,.35);w.rotation.x=1.4,r.add(w)}if(n==="ashleigh"){let f=Gt(9069632,.65),d=Gt(12618316,.65);h.add(vr(M=>yr(M,{blush:"rgba(238,125,115,.6)",iris:"#4d7c98",glow:"#8fc0d6",lid:"#e6b59b",lash:"#4b3527",lashes:1,brow:"#8a6748",browW:.028,lip:"#b2504f",crease:"rgba(170,90,75,.4)"}))),h.add(xr(f,.06,M=>M<1.05?.76-M*.6:M<1.5?.13-(M-1.05)*.9:-.7));for(let M of[-1,1])for(let w=0;w<5;w++){let R=.2-w*.14,b=D=>Math.sin(D*2.1+w*1.7)*.06,E=[[M*.01,.765,.2-w*.1],[M*.42,.56,.36-w*.15],[M*.66,.12,R],[M*(.69+b(1)),-.38,R+.03+b(2)],[M*(.6+b(2)),-.78,R+.16-w*.04],[M*(.68+b(3)),-1.08,R+.14-w*.05],[M*(.55+b(4)),-1.4+w*.03,R+.2-w*.06]];h.add(zn(E.slice(0,5),.08,.115,f,.6,.02)),h.add(zn([E[3],E[4],E[5],E[6]].map(D=>[D[0]*1.012,D[1],D[2]+.012]),.1,.07,d,.7,.045))}for(let M=0;M<6;M++){let w=M/5-.5;h.add(zn([[w*.5,.6,-.42],[w*1.05,.1,-.63],[w*1.14,-.6,-.52]],.14,.14,f,.5)),h.add(zn([[w*1.12,-.5,-.53],[w*1.2,-.9,-.43],[w*.98,-1.38,-.47]],.14,.08,d,.6,.03))}h.add(iu(3095100,.015));let v=new wn;v.moveTo(-.15,.2),v.lineTo(.15,.2),v.lineTo(0,-.12);let y=new Ea(v,1),g=ct(y,a,0,1.86,.318);g.rotation.x=-.42,r.add(g);for(let M of[-1,1])r.add(zn([[M*.2,2.05,.06],[M*.15,2,.215],[M*.07,1.86,.3],[0,1.72,.352]],.045,.03,o,.5));let A=new Rt({color:14265157,roughness:.3,metalness:.5});r.add(_([[-.15,2.04,.1],[-.08,1.95,.27],[0,1.88,.335],[.08,1.95,.27],[.15,2.04,.1]],.009,A)),r.add(ct(new Xt(.018,.085,.015),A,0,1.835,.362)),r.add(ct(new Xt(.055,.018,.015),A,0,1.848,.362)),r.add(Zt(.022,Gt(3805208),0,1.66,.365))}return su(r),s.scale.setScalar(i.tall),s.name=n,s.pose=(f,{run:d=0,wave:v=0}={})=>{let y=f*11;r.position.y=d*Math.abs(Math.sin(y))*.13+(1-d)*Math.sin(f*2)*.012,r.rotation.x=d*.12,h.rotation.set(-d*.06,(1-d)*Math.sin(f*.8)*.06,(1-d)*Math.sin(f*1.3)*.03);for(let g of[-1,1]){let A=m[g],M=Math.sin(y)*g;A.L.rotation.x=-d*M*.95,A.kn.rotation.x=d*(Math.max(0,-Math.cos(y)*g)*1.25+.15),A.A.rotation.x=d*M*.95,A.el.rotation.x=-d*1.35-(1-d)*.15,A.A.rotation.z=g*.16,A.el.rotation.z=0,g===1&&v&&(A.A.rotation.z=sc.lerp(.16,2.1,v),A.el.rotation.z=v*(.35+Math.sin(f*9)*.3))}},s.pose(0),s}var Kt=n=>440*2**((n-69)/12),hn=Math.random,au={a:[760,1220,2550],o:[490,880,2400],u:[330,800,2250],e:[540,1820,2550],i:[310,2250,3e3]},ou={h:["bandpass",1500,.8,.25],ch:["highpass",2800,.8,.55],f:["bandpass",5200,.6,.3],sh:["bandpass",3e3,1.2,.6],t:["highpass",3800,.7,.5],p:["bandpass",900,1,.4],kh:["bandpass",1350,2,.8]},lu=[[128,1],[225,1.16],[152,1.03],[255,1.2],[112,.97],[300,1.28]],cu={ouch:[["a","u",.27,1.3,.92],["ch",.12]],ow:[["a","u",.42,1.4,.78]],oof:[["u","u",.17,1.15,.82],["f",.14]],hey:[["h",.06],["e","i",.32,1.05,1.4]],whoa:[["u","o",.1,.95,1.2],["o","a",.3,1.3,.8]],watch:[["u","a",.17,1,1.25],["ch",.08],["i","i",.11,1.3,1.05],["t",.04]],ay:[["a","i",.34,1.4,.88]],ope:[["o","u",.15,1.3,1.15],["p",.05]],eish:[["e","i",.26,1.2,.85],["sh",.26]],yoh:[["i","o",.09,1.1,1.35],["o","o",.34,1.35,.8]],akh:[["a","a",.22,1.3,.95],["kh",.2]]};function hu(n,e){let t=n.createDynamicsCompressor(),i=n.createGain(),s=n.createGain(),r=n.createGain(),a=n.createDelay(.5),o=n.createGain(),l=n.createGain();t.threshold.value=-14,t.ratio.value=5,i.gain.value={stl:1.8,ysu:1.75,byo:1.5,leb:.85}[e],s.gain.value=.5,r.gain.value=.6,s.connect(i),r.connect(i),i.connect(t),t.connect(n.destination),a.delayTime.value=.17,o.gain.value=.32,l.gain.value=.2,s.connect(a),a.connect(o),o.connect(a),a.connect(l),l.connect(i);let u=n.createBuffer(1,n.sampleRate*3,n.sampleRate);{let k=u.getChannelData(0);for(let B=0;B<k.length;B++)k[B]=hn()*2-1}let c=(k,B,$,K,F)=>{let Z=n.createGain();return Z.gain.setValueAtTime(1e-4,k),Z.gain.linearRampToValueAtTime($,k+B),Z.gain.exponentialRampToValueAtTime(1e-4,k+B+K),Z.connect(F),Z},p=(k,B,$,K,F,Z)=>{let P=n.createOscillator();return P.type=k,P.frequency.setValueAtTime(B,$),Z&&P.frequency.exponentialRampToValueAtTime(Z,$+K),P.connect(F),P.start($),P.stop($+K+.05),P},m=(k,B,$,K)=>{let F=n.createBiquadFilter();return F.type=k,F.frequency.value=B,F.Q.value=$,F.connect(K),F},h=(k,B,$,K,F,Z,P=s,ge=.002)=>{let ee=n.createBufferSource();ee.buffer=u,ee.connect(m(K,F,Z,c(k,ge,$,B,P))),ee.start(k,hn()*2),ee.stop(k+ge+B+.05)},x={},_=(k,B,$,K=.994,F=s)=>{let Z=k+"/"+K;if(!x[Z]){let ee=Math.round(n.sampleRate/Kt(k)),xe=Math.floor(n.sampleRate*1.3),ue=n.createBuffer(1,xe,n.sampleRate),Ie=ue.getChannelData(0),be=0;for(let I=0;I<xe;I++)I<ee?(be=be*.5+(hn()*2-1)*.5,Ie[I]=be*1.6):Ie[I]=K*.5*(Ie[I-ee]+Ie[Math.max(0,I-ee-1)]);for(let I=0;I<800;I++)Ie[xe-1-I]*=I/800;x[Z]={b:ue,r:Kt(k)*(ee+.5)/n.sampleRate}}let P=n.createBufferSource(),ge=n.createGain();P.buffer=x[Z].b,P.playbackRate.value=x[Z].r,ge.gain.value=$,P.connect(ge),ge.connect(F),P.start(B)},f=(k,B,$)=>{let K=Kt(k);p("sine",K,B,.5,c(B,.003,$,.45,s)),p("sine",K*3.93,B,.12,c(B,.002,$*.35,.1,s))},d=(k,B,$,K)=>{let F=c(B,.03,K,$,s),Z=m("lowpass",500,1,F);Z.frequency.setValueAtTime(400,B),Z.frequency.linearRampToValueAtTime(1900,B+.06),Z.frequency.linearRampToValueAtTime(800,B+$),p("sawtooth",Kt(k),B,$,Z),p("sawtooth",Kt(k)*1.005,B,$,Z)},v=(k,B,$,K)=>{let F=n.createGain();F.gain.setValueAtTime(1e-4,B),F.gain.linearRampToValueAtTime(K,B+.12),F.gain.setValueAtTime(K,B+$*.7),F.gain.linearRampToValueAtTime(1e-4,B+$),F.connect(s);let Z=m("bandpass",480,2.2,F),P=m("bandpass",860,3,F);for(let ge of[.994,1,1.007])p("sawtooth",Kt(k)*ge,B,$,Z).connect(P)},y=(k,B,$,K)=>{let F=c(B,.025,K,$,s),Z=m("bandpass",1500,1.6,F),P=p("sawtooth",Kt(k)*.985,B,$,Z),ge=n.createOscillator(),ee=n.createGain();P.frequency.linearRampToValueAtTime(Kt(k),B+.05),ge.frequency.value=5.2,ee.gain.setValueAtTime(0,B),ee.gain.linearRampToValueAtTime(Kt(k)*.009,B+Math.max(.12,$)),ge.connect(ee),ee.connect(P.frequency),ge.start(B),ge.stop(B+$+.05)},g=(k,B,$,K)=>{p("triangle",Kt(k),B,$,c(B,.008,K,$,s))},A=(k,B=.5)=>p("sine",130,k,.18,c(k,.002,B,.18,s),45),M=(k,B=.2)=>{h(k,.12,B,"highpass",1500,.7),p("triangle",190,k,.07,c(k,.001,B*.8,.07,s))},w=(k,B=.07,$=.04)=>h(k,$,B,"highpass",7e3,.7),R=(k,B,$,K)=>{p("sine",Kt(k),B,$,c(B,.006,K,$,s)),p("sine",Kt(k)*2,B,$*.5,c(B,.004,K*.3,$*.5,s)),p("sine",Kt(k)*7,B,.09,c(B,.001,K*.16,.08,s))},b=(k,B,$)=>{let K=c(B,.004,$,.34,s),F=Kt(k);p("sine",F*1.7,B,.34,K).frequency.exponentialRampToValueAtTime(F,B+.06),p("triangle",F*2,B,.16,c(B,.003,$*.45,.16,s)),h(B,.012,$*.3,"bandpass",900,1)},E=(k,B=.5)=>p("sine",160,k,.22,c(k,.002,B,.24,s),72),D=(k,B=.22)=>{h(k,.035,B,"bandpass",3200,1.4),p("triangle",540,k,.03,c(k,.001,B*.5,.035,s))},Y=(k,B,$,K=2.4,F=r)=>{for(let[Z,P]of[[1,1],[2,.6],[2.4,.4],[3,.3],[4.5,.16]])p("sine",Kt(k)*Z,B,K/Math.sqrt(Z),c(B,.003,$*P,K/Math.sqrt(Z),F))},q={stl:{step:60/142/3,bar:12,play(k,B,$){let K=Math.floor(k/12)%12,F=k%12,Z=[57,63,67],P=[56,62,67],ge=[58,62,65],ee=[58,64,69],xe=[54,60,65],ue=[Z,P,Z,Z,P,P,Z,xe,ge,ee,Z,ee][K],Ie=[[41,45,48,45],[46,50,53,47],[41,43,45,48],[41,39,45,45],[46,44,50,53],[46,50,47,47],[48,45,41,40],[38,42,45,44],[43,46,50,49],[48,46,43,40],[41,45,50,44],[43,46,48,40]][K];F%3===0&&g(Ie[F/3],B,$*2.7,.5),[0,3,5,6,9,11].includes(F)&&h(B,F%6===3?.3:.2,F%6===3?.075:.05,"highpass",7600,.9),(F===3||F===9)&&w(B,.08,.03),F===0&&A(B,.2),(F===8&&K%2||F===11&&K%4===3)&&M(B,.08);let be=[[0,5],[3,8],[2,6],[5,11]][K%4];be.includes(F)&&ue.forEach(T=>R(T,B,F===be[0]?.5:.22,.055));let I={0:[[0,72,2],[2,75,1],[3,77,3],[6,75,2],[8,72,4]],1:[[3,74,2],[5,72,1],[6,68,5]],2:[[2,69,1],[3,72,2],[5,74,1],[6,75,2],[8,77,4]],4:[[0,80,4],[5,77,1],[6,74,2],[8,72,3]],6:[[2,72,1],[3,69,2],[5,65,1],[6,68,1],[7,69,5]],8:[[0,74,2],[2,77,1],[3,81,2],[5,79,1],[6,77,2],[8,74,3]],9:[[0,76,2],[2,73,1],[3,70,5]],10:[[0,69,2],[2,72,1],[3,65,7]]}[K];if(I&&Math.floor(k/144)%3<2)for(let[T,X,ne]of I)T===F&&y(X,B,ne*$*.92,.15)}},ysu:{step:60/122/4,bar:16,play(k,B,$){let K=Math.floor(k/16)%8,F=k%16,Z=[[58,62,65],[58,62,65],[63,67,70],[58,62,65],[55,58,62],[60,63,67],[57,60,65],[58,62,65]][K];F%8===0&&A(B,.6),F===6&&K%2&&A(B,.4);let P=K%4===3?[.2,.05,.1,.1,.2,.05,.1,.1,.2,.1,.1,.2,.2,.12,.16,.2]:[.05,0,.08,.05,.2,0,.08,.08,.05,.08,.08,0,.2,0,.1,.06];P[F]&&M(B,P[F]),F%4===0&&(g(Z[0]-24+(F%8?7:0),B,$*3,.4),w(B,.06,.12)),(F===4||F===12||F===14)&&Z.forEach(ee=>d(ee,B,.16,.04));let ge=[[[0,70,3],[4,74,3],[8,77,6]],[[0,77,2],[3,75,1],[4,74,3],[8,70,6]],[[0,75,3],[4,79,3],[8,82,6]],[[0,77,8]],[[0,74,3],[4,74,2],[6,72,2],[8,70,6]],[[0,72,3],[4,72,2],[6,74,2],[8,75,6]],[[0,77,3],[4,75,3],[8,72,3],[12,69,3]],[[0,70,10]]][K];for(let[ee,xe,ue]of ge)ee===F&&d(xe,B,ue*$*1.05,.11)}},byo:{step:60/112/4,bar:16,play(k,B,$){let K=Math.floor(k/16)%8,F=k%16,Z=B+(F%2?$*.14:0),P=K>3,[ge,ee]=[[45,[60,64,67,71]],[41,[60,64,65,69]],[38,[60,65,69,76]],[40,[59,62,67,71]]][K%4];F%4===0&&A(Z,.3),h(Z,.04,[.05,.03,.1,.04][F%4],"highpass",6200,.8),(F===4||F===12)&&h(Z,.09,.1,"bandpass",1900,.9),(F===7||F===10||F===15&&K%2)&&D(Z,.09);let xe=(K%2?{0:0,3:0,6:7,8:12,10:7,11:0,13:3,14:0}:{3:0,6:0,7:12,10:0,11:7,14:0})[F];xe!==void 0&&b(ge+xe,Z,F%4===3?.42:.34),(F===0||F===6||F===11&&P)&&ee.forEach((Ie,be)=>R(Ie,Z+be*.012,F?.5:1.3,.06));let ue=[[[2,76],[5,79],[8,76],[11,74]],[[2,72],[5,76],[9,74]],[[2,77],[5,76],[8,72],[11,69]],[[2,71],[6,74],[10,71]]][K%4];for(let[Ie,be]of ue)Ie===F&&f(be,Z,P?.1:.13);P&&F===0&&[ee[0]-12,ee[1]-12,ee[2]-12].forEach(Ie=>v(Ie,Z,$*10,.09))}},leb:{step:60/106/4,bar:16,play(k,B,$){let K=Math.floor(k/16)%8,F=k%16;({0:E,2:D,6:D,8:E,12:D}[F]||(()=>{}))(B),F%2&&hn()<.55&&D(B,.06),F%4===2&&w(B,.06,.07),F===14&&K%2&&(D(B,.16),D(B+$,.12)),F%8===0&&_(K===3||K===6?43:38,B,.5,.996);let Z=[[[0,62],[2,63],[4,66],[6,67],[8,69,1],[12,67],[14,66]],[[0,67],[2,66],[4,63],[6,66],[8,62,1]],[[0,69],[2,70],[4,69],[6,67],[8,66,1],[12,67],[14,69]],[[0,70],[2,69],[4,67],[6,70],[8,67,1]],[[0,74,1],[4,72],[6,70],[8,69,1],[12,70],[14,72]],[[0,74],[2,72],[4,70],[6,72],[8,69,1]],[[0,70],[2,69],[4,67],[6,66],[8,67,1],[12,66],[14,63]],[[0,66],[2,63],[4,66],[6,63],[8,62,1]]][K];for(let[P,ge,ee]of Z)if(P===F&&(_(ge,B,.5,.993),ee))for(let xe=1;xe<6;xe++)_(ge,B+xe*$*.5,.2,.99)}}},J=(k,B,$=.05)=>{for(let K=0;K<3+hn()*3;K++)p("sine",B*(1+hn()*.2),k+K*.11,.07,c(k+K*.11,.01,$,.06,r),B*1.35)},oe=(k,B,$,K=.12)=>$.forEach(([F,Z,P])=>p("sine",B*P,k+F,Z,c(k+F,.05,K,Z,r),B*P*.94)),Q=(k,B,$,K)=>{let F=m("lowpass",1300,.7,c(k,.06,K,$,r));B.forEach(Z=>p("sawtooth",Kt(Z),k,$,F))},pe=k=>{for(let B=0;B<4;B++){let $=k+B*.3,K=m("bandpass",1700,2,c($,.03,.17,.22,r));p("sawtooth",1350-B*60,$,.24,K,820)}},j=k=>{for(let B=0;B<14;B++)h(k+B*.24,.13,.13+.06*(B%4===0),"bandpass",520,.8,r,.02)},me=(k,B,$,K,F=0,Z=0)=>{let P=n.createBufferSource(),ge=n.createGain();if(P.buffer=u,P.loop=!0,ge.gain.value=K,P.connect(m(k,B,$,ge)),ge.connect(r),P.start(),Ae.push(P),F){let ee=n.createOscillator(),xe=n.createGain();ee.frequency.value=F,xe.gain.value=Z,ee.connect(xe),xe.connect(ge.gain),ee.start(),Ae.push(ee)}},Ae=[],de={stl:{bed(){me("lowpass",230,.5,.3,.07,.1),me("bandpass",650,.6,.03,.19,.02)},calls:[[5,9,k=>oe(k,330,[[0,.25,1],[.3,.5,1.12],[.9,.3,.96]])],[9,14,k=>Q(k,[57,61],.28,.07)],[15,24,k=>Q(k,[51,54,58,63],2,.09)],[7,12,k=>J(k,2900,.03)]]},ysu:{bed(){me("highpass",2600,.5,.03,.13,.022),me("lowpass",260,.5,.14,.05,.05)},calls:[[4,8,k=>J(k,3200)],[12,18,k=>[68,64,66,59].forEach((B,$)=>Y(B,k+$*.62,.1))],[11,17,k=>{for(let B of[0,.3])p("square",2350,k+B,.16,m("bandpass",2350,6,c(k+B,.01,.1,.17,r)))}]]},byo:{bed(){me("bandpass",5200,7,.05,8,.035),me("lowpass",260,.5,.14,.06,.05)},calls:[[4,7,k=>oe(k,520,[[0,.16,1],[.26,.36,1.2],[.72,.22,.95],[1.3,.16,1],[1.56,.36,1.2],[2.02,.22,.95]],.1)],[7,12,k=>{Q(k,[69,73],.13,.1),Q(k+.22,[69,73],.2,.1)}],[14,22,k=>{Q(k,[62,66,69],1.1,.08),j(k+1.2)}],[6,10,k=>J(k,2300,.045)]]},leb:{bed(){me("lowpass",620,.4,.26,.13,.2),me("highpass",3e3,.4,.03,.11,.025)},calls:[[4,8,pe],[9,14,k=>{Q(k,[65,69],.1,.08),Q(k+.16,[65,69],.1,.08)}],[15,22,k=>{for(let B=0;B<4;B++)Y(B%2?62:67,k+B*.85,.12)}],[20,30,k=>Q(k,[38,45],2.2,.13)]]}},Oe=q[e],Me=de[e],ie=0,re=n.currentTime+.08,De=!1,ye=Me.calls.map((k,B)=>n.currentTime+1.2+B*2.6+hn()*2);return Me.bed(),{pump(k=.3){if(De)return;let B=n.currentTime;for(re<B&&(re=B+.03);re<B+k;)Oe.play(ie++,re,Oe.step),re+=Oe.step;Me.calls.forEach(($,K)=>{ye[K]<B+k&&($[2](Math.max(B,ye[K])),ye[K]=Math.max(B,ye[K])+$[0]+hn()*($[1]-$[0]))})},level(k,B){let $=n.currentTime;s.gain.setTargetAtTime(k,$,.25),r.gain.setTargetAtTime(B,$,.25)},step(k){h(n.currentTime,.045,k?.05:.09,"lowpass",480,.8,i)},land(){p("sine",110,n.currentTime,.1,c(n.currentTime,.002,.22,.1,i),55)},crash(){let k=n.currentTime;h(k,.3,.32,"bandpass",900,.6,i),p("sine",120,k,.25,c(k,.002,.4,.25,i),45)},say(k,B,$=0){let K=n.currentTime+.03+$,[F,Z]=lu[B%lu.length],P=.62/i.gain.value;for(let[ge,ee,xe,ue,Ie]of cu[k]||cu.ouch){if(ou[ge]){let[T,X,ne,le]=ou[ge];h(K,ee,le*P,T,X,ne,i,.01),K+=ee*.8;continue}let be=n.createGain(),I=n.createOscillator();be.gain.setValueAtTime(1e-4,K),be.gain.linearRampToValueAtTime(P,K+.018),be.gain.setValueAtTime(P,K+xe*.55),be.gain.linearRampToValueAtTime(1e-4,K+xe+.03),be.connect(i),I.type="sawtooth",I.frequency.setValueAtTime(F*ue,K),I.frequency.linearRampToValueAtTime(F*Ie,K+xe),au[ge].forEach((T,X)=>{let ne=m("bandpass",T*Z,[6,9,11][X],n.createGain()),le=n.createGain();ne.disconnect(),ne.connect(le),le.gain.value=[1.5,1,.4][X],le.connect(be),ne.frequency.setValueAtTime(T*Z,K),ne.frequency.linearRampToValueAtTime(au[ee][X]*Z,K+xe),I.connect(ne)}),I.start(K),I.stop(K+xe+.06),K+=xe}},sip(){let k=n.currentTime;h(k,.05,.3,"highpass",2500,.7,i),h(k+.06,.55,.1,"highpass",5200,.7,i,.02)},cheer(k){let B=n.currentTime+.02,$=k?2.8:.7;for(let K=0;K<(k?90:16);K++)h(B+hn()*$,.02,.05+hn()*.09,"bandpass",1100+hn()*1500,1.2,i);for(let K=0;K<(k?7:2);K++){let F=260+hn()*330,Z=B+hn()*.3,P=$*(.5+hn()*.4),ge=m("bandpass",1e3,1.1,c(Z,.15,.05,P,i));p("sawtooth",F,Z,P,ge,F*1.4)}},bells(){let k=n.currentTime+.3;e!=="stl"&&[0,1,2].forEach(B=>Y([67,62,64][B],k+B*.6,.13,2,i))},stop(){if(De)return;De=!0;let k=n.currentTime;i.gain.setTargetAtTime(0,k,.08),Ae.forEach(B=>{try{B.stop(k+.5)}catch{}}),setTimeout(()=>{try{t.disconnect()}catch{}},700)}}}var Pt=2.35,Ee=960,Zn=H,Xe=Math.PI;function xc(n,e,t){let i=new $e(e),s=t&&new $e(t);n=n.index?n.toNonIndexed():n;let r=n.attributes.position,a=r.count,o=new Float32Array(a*3);n.computeBoundingBox();let l=n.boundingBox.min.y,u=n.boundingBox.max.y-l||1,c=new $e;for(let p=0;p<a;p++)c.copy(i),s&&c.lerp(s,(r.getY(p)-l)/u),o.set([c.r,c.g,c.b],p*3);return n.setAttribute("color",new Vt(o,3)),n.deleteAttribute("uv"),n}var Ke=(n,e,t,i,s,r,a)=>(r&&r(n),n=xc(n,s,a),n.translate(e,t,i),n),V=(n,e,t,i,s,r,a,o,l)=>Ke(new Xt(n,e,t),i,s,r,a,o,l),he=(n,e,t,i,s,r,a,o,l=18)=>Ke(new zt(n,e,t,l),i,s,r,a,o),rt=(n,e,t,i,s,r)=>Ke(new Tn(n,14,10),e,t,i,s,r),$n=new Rt({vertexColors:!0,roughness:.85}),ts=(n,e,t,i)=>{let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new ci(s);return r.colorSpace=Ft,r.anisotropy=4,i&&(r.wrapS=r.wrapT=ri),r},_c=5,ot=()=>(_c=_c*16807%2147483647)/2147483647,ui=n=>n[Math.floor(ot()*n.length)],uc="Montserrat, sans-serif",Ct=(n,e,t,i,s,r,a=1)=>{let o=new gr(n,2),l=o.attributes.position;for(let u=0;u<l.count;u++){let c=1+.12*Math.sin(l.getX(u)*9/n+e)*Math.cos(l.getY(u)*8/n+i)*Math.sin(l.getZ(u)*7/n);l.setXYZ(u,l.getX(u)*c,l.getY(u)*c*a,l.getZ(u)*c)}return o.computeVertexNormals(),Ke(o,e,t,i,s,null,r)},Va=["#c8553d","#3d6fa3","#e0a83a","#58805a","#7d5a8c","#d9d3c7","#2f3b4c"],__=["#f0c4a8","#d9a27c","#8a5a3c","#5e3b28"],x_=["#2a1c14","#6a4a30","#c08a4c","#17120f"],un=(n,e,t,i)=>{let s=Va[t%7],r=i?i[t%i.length]:__[t*3%4],a=i?"#17120f":x_[t*5%4],o=l=>[rt(.055,n+l*.1,1.8,e+.25,"#fffaf2"),rt(.035,n+l*.1,1.8,e+.285,"#2a1a12")];return[he(.1,.1,.75,n-.13,.38,e,"#39404d"),he(.1,.1,.75,n+.13,.38,e,"#39404d"),rt(.13,n-.13,.07,e+.06,"#efe9dc",l=>l.scale(.9,.6,1.4)),rt(.13,n+.13,.07,e+.06,"#efe9dc",l=>l.scale(.9,.6,1.4)),Ke(new Fn(.27,.5,4,14),n,1.05,e,s),he(.08,.075,.56,n-.34,1.08,e,s,l=>l.rotateZ(-.14)),he(.08,.075,.56,n+.34,1.08,e,s,l=>l.rotateZ(.14)),rt(.085,n-.385,.78,e,r),rt(.085,n+.385,.78,e,r),rt(.31,n,1.78,e,r),rt(.33,n,1.86,e-.08,a),...t%2?[rt(.2,n,1.6,e-.22,a,l=>l.scale(1.3,1.7,.7))]:[],...o(-1),...o(1),Ke(new qt(.07,.014,6,12,Xe),n,1.7,e+.285,"#8a3f36",l=>l.rotateZ(Xe)),rt(.035,n,1.74,e+.31,r)]},Na=n=>[0,5,11].map(e=>()=>[...un(-.55,0,e,n),...un(.1,.35,e+1,n),...un(.68,-.1,e+2,n),...un(.1,-.55,e+4,n)]),Fa=(n,e,t,i=.85)=>[V(.62,i,.34,n,i/2+.06,e,t),V(.64,.05,.36,n,i*.35,e,"#2b2b30"),V(.64,.05,.36,n,i*.75,e,"#2b2b30"),he(.02,.02,.3,n-.14,i+.2,e,"#8b8f96"),he(.02,.02,.3,n+.14,i+.2,e,"#8b8f96"),V(.34,.05,.05,n,i+.35,e,"#2b2b30")],fc=(n,e)=>[V(.5,.06,.5,n,.03,e,"#d9541e"),he(.05,.2,.8,n,.45,e,"#ee6a28"),he(.1,.14,.16,n,.5,e,"#fff7ea")],uu=(n,e,t=.28)=>[he(t,t,.16,n,t,e,"#26282c",i=>i.rotateX(Xe/2)),he(t*.45,t*.45,.18,n,t,e,"#c9c4b8",i=>i.rotateX(Xe/2))],gu=(n,e,t,i=1.15)=>Array.from({length:8},(s,r)=>Ke(new jt(i,.5,3,1,!0,r*Xe/4,Xe/4),0,n,0,r%2?e:t)),Oa=(n,e,t,i)=>()=>[V(1.7,.85,1.1,0,.82,0,n),V(1.76,.1,1.16,0,1.28,0,"#e9e3d6"),...uu(-.5,.55),...uu(.5,.55),he(.04,.04,1.4,0,1.95,0,"#8b8f96"),...gu(2.7,e,t),...i||[]],Ba=(n,e,t=1,i="#b5633a")=>[Ke(new hi([[0,0],[.2,0],[.34,.25],[.3,.5],[.16,.62],[.22,.7]].map(s=>new ve(s[0]*t,s[1]*t)),18),n,0,e,i),Ke(new qt(.33*t,.02,6,20),n,.28*t,e,"#f0e2c4",s=>s.rotateX(Xe/2))],za=(n,e,t,i)=>{let s=[V(.8,.42,.6,n,.24,e,t),V(.84,.06,.64,n,.16,e,"#8a5f38"),V(.84,.06,.64,n,.38,e,"#8a5f38")];for(let r=0;r<12;r++)s.push(rt(.13,n-.27+r%4*.18,.5+(r%3?0:.06),e-.18+Math.floor(r/4)*.18,i));return s},dc=()=>{let n=[V(1.95,1.25,3.7,0,1,0,"#f7f4ec"),V(1.8,.75,3,0,1.95,-.15,"#2f4250"),V(1.88,.16,3.2,0,2.38,-.15,"#f7f4ec"),V(1.99,.2,3.74,0,.95,0,"#2c7a4b"),V(1.4,.32,.06,0,.62,1.86,"#2b2b30")];for(let e of[-1,1]){n.push(rt(.16,e*.68,1.12,1.84,"#ffeeb0"));for(let t of[-1.15,1.2])n.push(he(.36,.36,.28,e*.85,.36,t,"#1f2124",i=>i.rotateZ(Xe/2)));for(let t of[-1.1,-.1,.9])n.push(V(.06,.75,.1,e*.9,1.95,t,"#f7f4ec"))}return n},fu=(n=1,e=1)=>{let t=[];e&&t.push(he(.75,.85,.5,0,.25,0,"#cfc7b8"),he(.7,.7,.06,0,.53,0,"#e7e0d1"));let i=e?.55:0,s=(r,a,o,l,u,c)=>rt(r*n,a*n,i+o*n,l*n,u,c);return t.concat([s(.5,0,.68,0,"#20262e",r=>r.scale(1,1.3,.92)),s(.42,0,.62,.13,"#fbf8f0",r=>r.scale(.95,1.25,.85)),s(.36,0,1.5,0,"#20262e"),s(.2,-.12,1.5,.2,"#fbf8f0"),s(.2,.12,1.5,.2,"#fbf8f0"),s(.055,-.12,1.55,.38,"#17110e"),s(.055,.12,1.55,.38,"#17110e"),s(.1,0,1.43,.42,"#f0a52e",r=>r.scale(1,.6,1.6)),s(.17,-.2,.06,.2,"#f0a52e",r=>r.scale(1,.45,1.5)),s(.17,.2,.06,.2,"#f0a52e",r=>r.scale(1,.45,1.5)),s(.32,-.52,.78,0,"#20262e",r=>{r.scale(.35,1.2,.7),r.rotateZ(-.3)}),s(.32,.52,.78,0,"#20262e",r=>{r.scale(.35,1.2,.7),r.rotateZ(.3)}),Ke(new qt(.33*n,.085*n,8,20),0,i+1.22*n,0,"#c8202f",r=>r.rotateX(Xe/2)),V(.16*n,.45*n,.08*n,.2*n,i+.98*n,.42*n,"#c8202f")])},Mt=(n,e)=>({low:n,m:[].concat(e)}),pc=()=>[V(1.8,.1,.55,0,.55,0,"#a8703f"),V(.12,.55,.5,-.7,.27,0,"#2f3338"),V(.12,.55,.5,.7,.27,0,"#2f3338")],du=()=>[...fc(-.65,0),...fc(0,.15),...fc(.65,0)],v_=[()=>[...Fa(-.5,0,"#c0392b"),...Fa(.35,.1,"#2f7f86",.7)],()=>[...Fa(-.4,.1,"#e0a83a",.7),...Fa(.42,0,"#3d5a8a")]],y_=()=>[V(.9,.26,.6,-.3,.13,0,"#8a3a2f"),V(.8,.2,.55,-.28,.36,.02,"#2f5f7f"),V(.85,.22,.6,.4,.11,.05,"#58805a"),V(.7,.2,.5,.42,.32,.03,"#e0a83a"),V(.6,.18,.5,0,.55,0,"#c8202f")],M_=()=>[he(.5,.5,.06,0,.74,0,"#f7f4ec"),he(.05,.05,.7,0,.37,0,"#3a4a52"),he(.3,.32,.05,0,.03,0,"#3a4a52"),he(.09,.07,.12,.15,.83,0,"#c0392b"),...[-1,1].flatMap(n=>[V(.4,.06,.4,n*.78,.45,0,"#2f7f9a"),V(.05,.5,.4,n*.97,.68,0,"#2f7f9a"),he(.025,.025,.45,n*.65,.22,.15,"#3a4a52"),he(.025,.025,.45,n*.92,.22,-.15,"#3a4a52")])],pu=(n,e)=>()=>[he(.06,.08,2.5,-1.08,1.25,0,"#f5f2ea",null,8),he(.06,.08,2.5,1.08,1.25,0,"#f5f2ea",null,8),V(2.2,.5,.12,0,2.05,0,n),...[-.8,-.27,.27,.8].map(t=>V(.24,.5,.14,t,2.05,0,e)),...[-.9,-.54,-.18,.18,.54,.9].map((t,i)=>Ke(new jt(.17,.42,3),t,1.6,0,i%2?e:n,s=>{s.rotateX(Xe),s.scale(1,1,.3)}))],mu=n=>()=>[he(.06,.08,2.6,-1.08,1.3,0,"#7a5a3c",null,8),he(.06,.08,2.6,1.08,1.3,0,"#7a5a3c",null,8),V(2.2,.035,.035,0,2.5,0,"#f5f2ea"),...[-.68,0,.68].flatMap((e,t)=>[V(.44,.72,.1,e,2.08,0,n[t]),V(.72,.24,.1,e,2.32,0,n[t])])];function b_(n,e){let t={root:n},i=_=>(n.add(_),_);t.add=i,t.V=Zn;let s=(_,f)=>{let d={};return _.forEach(v=>{let[y,g]=f(v),A=g-y>150?"all":Math.floor((y+g)/2/120);(d[A]=d[A]||{l:[],a:1e9,b:-1e9}).l.push(v),d[A].a=Math.min(d[A].a,y),d[A].b=Math.max(d[A].b,g)}),Object.values(d)},r=_=>(_.computeBoundingBox(),[_.boundingBox.min.z,_.boundingBox.max.z]),a=(_,f)=>(_.userData.z=[f.a,f.b],_);t.solid=_=>s(_,r).forEach(f=>{a(i(new lt(Yt(f.l),$n)),f).receiveShadow=!0}),t.plane=(_,f,d,v,y,g,A={})=>{let M=i(new lt(new Qt(_,f),new Rt({roughness:1,...typeof g=="object"?{map:g}:{color:g},...A})));return M.rotation.x=-Xe/2,M.position.set(d,y,v),M.receiveShadow=!0,M},t.sign=(_,f,d,v,y,g,A,M={})=>{let w=M.h||160,R=i(new lt(new Qt(f,f*w/1024),new xn({map:ts(1024,w,b=>{b.fillStyle=g,b.fillRect(0,0,1024,w),b.fillStyle=A,b.textAlign="center",b.textBaseline="middle",[].concat(_).forEach((E,D,Y)=>{let q=w/Y.length*.66;do b.font=`800 ${q}px ${uc}`,q-=2;while(b.measureText(E).width>960);b.fillText(E,512,w/Y.length*(D+.53))})}),fog:M.fog!==!1,side:M.two?Et:qn})));return R.position.set(d,v,y),R},t.face=_=>new Rt({roughness:.95,map:ts(512,512,f=>{if(f.fillStyle=_.wall,f.fillRect(0,0,512,512),_.brick)for(let v=0;v<64;v++)for(let y=0;y<17;y++){let g=(y*7+v*13)%5;f.fillStyle=g<2?"rgba(255,235,210,.09)":g<3?"rgba(40,10,0,.12)":"rgba(0,0,0,0)",f.fillRect(y*32-v%2*16+1,v*8+1,30,6)}if(_.stone)for(let v=0;v<16;v++)for(let y=0;y<9;y++)f.fillStyle=["rgba(255,250,235,.22)","rgba(120,90,50,.10)","rgba(120,90,50,.04)"][(y*5+v*3)%3],f.fillRect(y*64-v%2*32+1,v*32+1,62,30);let d=512/_.n;for(let v=0;v<4;v++){_.band&&(f.fillStyle=_.trim,f.fillRect(0,v*128+118,512,7));for(let y=0;y<_.n;y++){let g=y*d+d*.2,A=d*.6,M=v*128+22,w=84,R=(b,E)=>{f.fillStyle=E,f.beginPath(),_.arch?(f.moveTo(g-b,M+w+b),f.lineTo(g-b,M+A/2),f.arc(g+A/2,M+A/2,A/2+b,Xe,0),f.lineTo(g+A+b,M+w+b)):f.rect(g-b,M-b,A+b*2,w+b*2),f.fill()};R(8,_.trim),R(0,(y*5+v*3)%5?_.glass:"#ffe2a0"),f.save(),f.clip(),f.fillStyle="rgba(255,255,255,.2)",f.beginPath(),f.moveTo(g,M+w),f.lineTo(g+A*.6,M),f.lineTo(g+A,M),f.lineTo(g+A*.3,M+w),f.fill(),f.restore(),f.fillStyle=_.trim,f.fillRect(g+A/2-2,M,4,w),f.fillRect(g,M+w*.45,A,4),_.shut&&(f.fillStyle=_.shut,f.fillRect(g-A*.34,M+8,A*.28,w-4),f.fillRect(g+A*1.06,M+8,A*.28,w-4)),f.fillStyle="rgba(0,0,0,.18)",f.fillRect(g-8,M+w+8,A+16,4)}}},!0)}),t.block=(_,f,d,v,y,g,A=11)=>{let M=new Xt(v,d,f),w=M.attributes.uv,R=M.attributes.normal;for(let b=0;b<w.count;b++)w.setXY(b,w.getX(b)*Math.max(1,Math.round((Math.abs(R.getX(b))>.5?f:v)/A*4)/4),Math.abs(R.getY(b))>.5?.004:w.getY(b)*d/A);M.translate(y,d/2,g),(_.list=_.list||[]).push(M)},t.flush=_=>_.forEach(f=>{f.list&&(s(f.list,r).forEach(d=>{a(i(new lt(Yt(d.l),f)),d).receiveShadow=!0}),f.list=null)}),t.trees=(_,f)=>_.forEach((d,v)=>{let y=Yt(d);s(f.filter((g,A)=>A%_.length===v),g=>[g[1]-3,g[1]+3]).forEach(g=>{let A=g.l,M=a(i(new Ti(y,$n,A.length)),g),w=new _n,R=new mt;A.forEach((b,E)=>{w.setFromAxisAngle(new Zn(0,1,0),ot()*6.3);let D=(b[2]||1)*(.88+ot()*.28);M.setMatrixAt(E,R.compose(new Zn(b[0],b[3]||0,b[1]),w,new Zn(D,D,D)))}),M.frustumCulled=!1})}),t.pave=(_,f,d={})=>{let v=ts(384,256,y=>{y.fillStyle=_[0],y.fillRect(0,0,384,256);let g=d.bw||32,A=d.bh||32;for(let M=0;M<256/A;M++)for(let w=-1;w<384/g;w++)y.fillStyle=_[(w*7+M*3+70)%_.length],y.fillRect(w*g+M%2*g/2+1,M*A+1,g-2,A-2);if(d.dots)for(let M=0;M<160;M++)y.fillStyle=d.dots[M%d.dots.length],y.beginPath(),y.ellipse(M*97%384,M*61%256,3.4,2.1,M,0,7),y.fill();y.fillStyle=f;for(let M of[128,256])for(let w=0;w<256;w+=128)y.fillRect(M-3,w,6,70)},!0);v.repeat.set(1,(Ee+200)/7),t.plane(Pt*3+.3,Ee+200,0,-Ee/2+60,.01,v)},t.curb=_=>t.solid([-1,1].map(f=>V(.3,.16,Ee+200,f*(Pt*1.5+.3),.04,-Ee/2+60,_))),t.lamps=(_,f,d,v,y=5.7)=>{let g=[],A=[],M=ts(128,256,w=>{w.fillStyle=f,w.fillRect(0,0,128,256),w.fillStyle=d,w.translate(64,128),w.rotate(-Xe/2),w.textAlign="center",w.font=`800 ${v.length<6?74:38}px ${uc}`,w.fillText(v,0,v.length<6?26:14,236)});for(let w=6;w>-Ee+14;w-=_)for(let R of t.right===0?[-1]:[-1,1]){let b=R*y;g.push(he(.07,.11,5.4,b,2.7,w,"#2f3b3a",null,8),rt(.26,b,5.55,w,"#fff4cf"),V(.9,.05,.05,b+R*.45,4.9,w,"#2f3b3a"));let E=new Qt(.8,1.6);E.translate(b+R*.5,4.05,w),A.push(E)}t.solid(g),i(new lt(Yt(A),new Rt({map:M,side:Et,roughness:.9})))},t.anim=[],t.marks=[],t.place=(_,f,d,v,y=0)=>{_.forEach(g=>{g.rotateY(f*(y-Xe/2)),g.translate(f*d,0,v)}),t.solid(_)},t.guide=(_,f,d)=>{let v=t.o.gap,y=6-v*Math.round((6-d)/v)+v/2,g=t.sign(_,3.1,f*5.45,3.5,y+.06,t.o.a,t.o.b,{h:330});g.userData.z=[y,y],t.solid([V(3.3,1.2,.08,f*5.45,3.5,y,"#f5f2ea"),he(.06,.06,3,f*5.45-1.2,1.5,y,"#8b8f96",null,6),he(.06,.06,3,f*5.45+1.2,1.5,y,"#8b8f96",null,6)])},t.mark=(_,f,d,v,y,g,A=.62)=>{let M=t.o.names[t.marks.length],w=v-t.o.near;t.marks.push({s:_,z:-Ee*f,w:d+5,go(R){if(t.at=R,t.place(y(R),_,w,R,A),M&&t.guide(M,_,R+d/2+16),g){let[b,E,D,Y,q,J,oe]=g,Q=_*(A-Xe/2),pe=t.sign(b,E,_*w+Math.sin(Q)*Y,D,R+Math.cos(Q)*Y,q,J,oe?{h:oe}:{});pe.rotation.y=Q,pe.userData.z=[R-10,R+10]}}})},t.land=(_,f)=>{let d=t.marks.find(v=>!v.done&&v.s===_&&f<=v.z);return d?(d.done=1,d.go(f-d.w/2),d.w+1):0};let o=new mt,l=new _n,u=new rn,c=new Zn,p=new Zn,m=236,h=(_,f)=>{let d=f+14;return d-((d-_)%m+m)%m},x=(_,f,d=$n)=>{let v=i(new Ti(_,d,f));return v.frustumCulled=!1,v};return t.movers=(_,f)=>_.forEach((d,v)=>{let y=x(Yt(d),f.n),g=Array.from({length:f.n},(A,M)=>({x:f.x[(M+v)%f.x.length]+(ot()-.5)*(f.wide||0),z:-(M+v/_.length)*m/f.n+ot()*6,v:f.v*(.85+ot()*.3)*(f.both&&(M+v)%2?-1:1)}));f.both||g.forEach(A=>{A.v=f.v*(A.x>0?-1:1)*(f.flip||1)}),t.anim.push((A,M)=>{g.forEach((w,R)=>{u.set(0,w.v>0?0:Xe,f.bob?Math.sin(A*7+R)*.05:0),y.setMatrixAt(R,o.compose(c.set(w.x,f.bob?Math.abs(Math.sin(A*7+R))*.07:0,h(w.z+w.v*A,M)),l.setFromEuler(u),p.setScalar(1)))}),y.instanceMatrix.needsUpdate=!0})}),t.birds=(_,f,d={})=>{let v=new Tt;v.setAttribute("position",new tt([0,0,.3,-1,.5,-.1,0,0,-.25,0,0,.3,0,0,-.25,1,.5,-.1],3));let y=x(v,_,new xn({color:f,side:Et})),g=d.y||13,A=d.r||15;t.anim.push((M,w)=>{for(let R=0;R<_;R++){let b=M*.32+R*.5+R%3*1.9;o.compose(c.set((d.x||0)+Math.cos(b)*(A+R%4*2),g+R%5*1.1+Math.sin(M+R),w-52+Math.sin(b)*A),l.setFromEuler(u.set(0,-b,0)),p.set(.62,Math.sin(M*9+R*1.7)*.62,.62)),y.setMatrixAt(R,o)}y.instanceMatrix.needsUpdate=!0})},t.smoke=(_,f,d=1,v=16)=>{let g=x(new gr(1,1),_.length*9,new wa({color:f,transparent:!0,opacity:.55,depthWrite:!1}));t.anim.push((A,M)=>{_.forEach((w,R)=>{for(let b=0;b<9;b++){let E=(A*.11+b/9+R*.37)%1,D=w[2]<M-280||w[2]>M+20?0:d*(.5+E*1.9)*Math.min(1,(1-E)*3);g.setMatrixAt(R*9+b,o.compose(c.set(w[0]+E*E*v*.5,w[1]+E*v,w[2]+Math.sin(b*2+E*3)*d*.5),l.identity(),p.setScalar(D)))}}),g.instanceMatrix.needsUpdate=!0})},t.spin=(_,f,d,v,y,g="z",A=0)=>{let M=new It,w=new lt(Yt(_),$n);M.position.set(f,d,v),M.rotation.y=A,M.add(w),i(M),M.userData.z=[v-14,v+14],t.anim.push(R=>{w.rotation[g]=R*y})},t.shops=(_,f)=>{let d=_.length,v=72,y=ts(512,v*d,M=>_.forEach(([w,R,b],E)=>{M.fillStyle=R,M.fillRect(0,E*v,512,v),M.strokeStyle=b,M.lineWidth=5,M.strokeRect(6,E*v+6,500,v-12),M.fillStyle=b,M.textAlign="center",M.textBaseline="middle";let D=46;do M.font=`800 ${D}px ${uc}`,D-=2;while(M.measureText(w).width>460);M.fillText(w,256,E*v+v/2+2)})),g=f.map(([M,w,R],b)=>{let E=new Qt(3.7,.62),D=E.attributes.uv,Y=b%d;for(let q=0;q<4;q++)D.setY(q,1-(Y+1-D.getY(q))/d);return E.translate(M,w,R),E}),A=new xn({map:y,side:Et});s(g,r).forEach(M=>a(i(new lt(Yt(M.l),A)),M))},t.car=(_,f,d)=>{let v=[V(1.9,.6,4.2,_,.62,f,d),V(1.6,.58,2.2,_,1.2,f+.1,"#2f4250"),V(1.55,.1,2,_,1.52,f+.1,d)];for(let y of[-1,1])for(let g of[-1.3,1.3])v.push(he(.34,.34,.25,_+y*.85,.34,f+g,"#1f2124",A=>A.rotateZ(Xe/2),12));return v},t}var Ga=(n,e,t)=>he(e*.6,e,n,0,n/2,0,t,null,9),Sr=(n,e,t,i)=>he(.05,.12,t,Math.cos(n)*t*.32,e,Math.sin(n)*t*.32,i,s=>{s.rotateZ(-.75),s.rotateY(-n)},6),mc=(n,e)=>[he(.2,.26,1.5,n,.75,e,"#7a6248",null,8),...Array.from({length:11},(t,i)=>Ke(new jt(.16,1.5,5),n,1.5,e,"#6f9478",s=>{s.translate(0,.75,0),s.rotateX(1.15),s.rotateY(i*.571)})),...[-.22,0,.22].map(t=>Ke(new jt(.14,1.1,6),n+t,2.6+(t?0:.25),e,"#d8512a"))],S_=n=>n.flatMap(([e,t])=>[he(.2,.28,2.4,e,1.2,t,"#5d4433",null,8),Ct(1.9,e,3.6,t,"#4f8a4c","#86b867")]),E_=n=>[V(2.3,2.3,8.4,0,1.6,0,n),V(2.34,.8,7.6,0,2.1,0,"#26333d"),V(2.34,.18,8.42,0,1.2,0,"#fff4e0"),V(2,.9,.1,0,2.1,4.2,"#26333d"),...[-.85,.85].map(e=>rt(.15,e,.9,4.2,"#fff1b8")),...[-1,1].flatMap(e=>[-2.8,2.8].map(t=>he(.45,.45,.3,e,.45,t,"#1f2124",i=>i.rotateZ(Xe/2),14)))],ka=(n,e,t,i=3.6,s=1.35)=>[Ga(i,.22,t),Sr(.5,i-.4,1.6,t),Sr(2.6,i-.5,1.6,t),Sr(4.6,i-.3,1.6,t),...[[0,.9,0,1.15],[.95,.2,.2,.9],[-.9,.25,.35,.95],[.1,.15,-.95,.95],[.05,.2,.95,.85]].map(([r,a,o,l])=>Ct(s*l,r*s*.85,i+a*s,o*s*.85,n,e,.86))],Vs=(n,e,t,i=0,s=.42,r="#f6efe0")=>[he(s*.86,s,e,n,i+e/2,t,r,null,14),V(s*2.6,.24,s*2.6,n,i+e-.1,t,r),V(s*2.6,.24,s*2.6,n,i+.12,t,r)],Pi=(n,e,t,i,s,r)=>{let a=new wn;return a.moveTo(-n/2,0),a.lineTo(n/2,0),a.lineTo(0,e),Ke(new Ri(a,{depth:t,bevelEnabled:!1}),0,i,s,r)},Li=(n,e,t,i,s,r=1)=>Ke(new Tn(n,24,10,0,7,0,Xe/2),e,t,i,s,a=>a.scale(1,r,1)),xt=(n,e,t)=>Array.from({length:n},(i,s)=>t((s-(n-1)/2)*e,s)).flat(),vn=(n,e,t,i,s,r="#4b6f82")=>[V(i+.4,s+.4,.12,n,e,t,"#fffaf0"),V(i,s,.2,n,e,t,r)],yn=(n,e,t,i,s,r)=>[V(i*2,s,.24,n,e+s/2,t,r),he(i,i,.24,n,e+s,t,r,a=>a.rotateX(Xe/2),20)],gc=(n,e,t,i)=>[he(i*1.15,i*1.15,.2,n,e,t,"#3a3330",s=>s.rotateX(Xe/2),24),he(i,i,.28,n,e,t,"#fffaf0",s=>s.rotateX(Xe/2),24),V(i*.1,i*.75,.1,n,e+i*.34,t+.2,"#2a2320"),V(i*.55,i*.1,.1,n+i*.25,e,t+.2,"#2a2320")],es=(n,e,t)=>V(n,.22,e,0,.05,e/2-7,t),Ha=(n,e,t,i)=>xt(t,0,(s,r)=>[V(n-r*.6,.3,2.4-r*.4,0,.15+r*.3,e-r*.4,i)]),br=(n,e,t)=>[he(.18,.3,t,n,t/2,e,"#8b9298"),V(3.4,1.8,.3,n,t+.6,e,"#6d757c"),...xt(4,.8,i=>[rt(.28,n+i,t+1,e+.2,"#fffbe0"),rt(.28,n+i,t+.3,e+.2,"#fffbe0")])],ns={stl:{name:"St. Louis",goal:"Get to the Dome before Session 1 starts at 2:00.",clock:[1,48,"PM"],made:"You made it to Session 1",late:"You slipped in late",staff:1,friend:n=>`High five, ${n}!`,friends:"High fives",fall:["#ffffff",.05],verses:[["We must all appear before the judgment seat of ___",["Caesar","Christ","Pilate"],1,"2 Corinthians 5:10"],["Our citizenship is in ___",["heaven","Rome","Ohio"],0,"Philippians 3:20"]],sky:["#4f9fd0","#cfe6ee"],sun:["#fff0d8",2,-9],amb:["#ffffff","#d8b890",1.75],low:["cases","cones","bench"],tall:["crowd","cart"],things:{cases:Mt(1,v_),cones:Mt(1,du),bench:Mt(1,pc),crowd:Mt(0,Na()),cart:Mt(0,Oa("#c0392b","#fff7ea","#e0a83a")),over:Mt(0,pu("#ffc400","#1c1600"))},build(n){n.plane(300,Ee+460,0,-Ee/2,-.06,"#e9edf0"),n.plane(26,Ee+60,0,-Ee/2+40,-.02,"#8b8c8f"),n.pave(["#d9b48c","#dcb890","#d2a87e","#e0c09b"],"rgba(255,247,234,.75)"),n.curb("#f0e6d6"),n.lamps(24,"#ffc400","#1c1600","CROSSCON27");let e=[["#a5523c","#efe0c8","#50708a",4,1],["#d3bd9c","#fff4e0","#4b7285",4],["#8a4436","#d9b48c","#405a70",3,1],["#5f8f9b","#c9e2e6","#386472",5],["#e4d8c4","#b59a7c","#557e92",4]].map(([c,p,m,h,x])=>n.face({wall:c,trim:p,glass:m,n:h,brick:x,stone:!x,band:1})),t=[V(6,.14,Ee+40,-15.5,.02,-Ee/2+40,"#cfc6b8"),V(6,.14,Ee+40,15.5,.02,-Ee/2+40,"#cfc6b8")],i=[];n.o={near:4,gap:24,a:"#5b3a22",b:"#ffffff",names:["Old Courthouse","Busch Stadium","Union Station",["Cathedral","Basilica"],"Kiener Plaza"]},n.mark(-1,.07,34,27,()=>[V(30,9,12,0,4.5,-2,"#ece2cc"),V(31,.7,13,0,9.2,-2,"#fffaf0"),...Ha(14,8,5,"#f3ead8"),...xt(6,2.1,c=>Vs(c,7,5.6,1.4,.5)),V(13,1,3.2,0,8.9,5,"#fffaf0"),Pi(13.4,2.6,3.4,9.4,3.4,"#f3ead8"),...xt(8,3.7,c=>Math.abs(c)>6.6?[...vn(c,6.6,4.05,1.1,2),...vn(c,2.9,4.05,1.1,2)]:[]),he(5,5.4,5,0,12,-2,"#ece2cc",null,28),...Array.from({length:14},(c,p)=>he(.24,.24,4,Math.cos(p*.449)*5.5,12.4,-2+Math.sin(p*.449)*5.5,"#fffaf0",null,8)),he(5.9,5.9,.6,0,14.7,-2,"#fffaf0",null,28),Li(5.2,0,15,-2,"#5f9d86",1.05),he(.9,1.1,2.2,0,21.2,-2,"#fffaf0"),Li(1,0,22.3,-2,"#5f9d86"),he(.05,.05,3,0,24.4,-2,"#e0a83a")]),n.mark(1,.27,46,27,()=>[V(44,11,10,0,5.5,-1,"#9c4632"),V(45,.8,11,0,11.2,-1,"#efe0c8"),V(44.4,.5,10.4,0,6.3,-1,"#efe0c8"),...xt(9,4.6,c=>[...yn(c,.2,4.06,1.5,2.6,"#33211c"),...yn(c,7,4.06,1.1,1.4,"#4b6f82")]),...br(-17,-4,19),...br(0,-5,19),...br(17,-4,19),...xt(7,6,(c,p)=>[he(.05,.05,3,c,13,3.6,"#d8d2c4"),V(1.5,.85,.06,c+.8,14,3.6,p%2?"#c8202f":"#ffffff")])],["PLAY BALL",13,12.9,4.6,"#1f3a63","#ffffff"]),n.mark(-1,.46,32,27,()=>[V(28,9,11,0,4.5,-2,"#cfb893"),Pi(8,5,10,9,-6,"#b0573d"),V(28.6,3.2,8,0,10,-2.5,"#a94f37"),...xt(6,4.4,c=>yn(c,.3,3.56,1.3,3,"#55402f")),...xt(9,3,c=>vn(c,7,3.55,1,1.6)),V(5.4,26,5.4,10.6,13,1.4,"#d6c09c"),...gc(10.6,21,4.15,1.9),Ke(new jt(4.2,7,4),10.6,30,1.4,"#a94f37",c=>c.rotateY(Xe/4)),...[-1,1].flatMap(c=>[Ke(new jt(.7,2.6,8),10.6+c*2.6,27.4,4,"#a94f37")])]),n.mark(1,.63,34,27,()=>[V(24,11,11,0,5.5,-2,"#c9c2b4"),Pi(12,5,11,11,-7,"#5f9d86"),V(12,.6,.6,0,11,3.8,"#fffaf0"),...yn(0,.4,3.6,2,4,"#5a3a28"),...xt(2,7,c=>yn(c,.4,3.6,1.2,3,"#5a3a28")),he(3,3,.3,0,10.4,3.7,"#6f9fc0",c=>c.rotateX(Xe/2),28),...[-1,1].flatMap(c=>[V(5,17,5,c*11,8.5,1,"#d3ccbe"),...yn(c*11,11,3.55,.9,2.4,"#5a4a3c"),Li(2.7,c*11,17,1,"#5f9d86",1.2),V(.2,1.8,.2,c*11,21,1,"#e0a83a"),V(1,.2,.2,c*11,21.2,1,"#e0a83a")]),he(5.4,5.6,4,0,14,-4,"#d3ccbe",null,28),Li(5.6,0,16,-4,"#5f9d86",1.05)]),n.mark(-1,.8,26,27,()=>[es(26,16,"#d9ccb6"),he(6.4,6.6,1,0,.6,2,"#efe6d4",null,32),he(5.9,5.9,.1,0,1.1,2,"#6fb4cf",null,32),he(.5,.8,2.6,0,1.8,2,"#efe6d4"),he(2.4,1.2,.6,0,3,2,"#efe6d4",null,24),...Array.from({length:16},(c,p)=>Ke(new qt(1.5,.09,5,12,Xe),Math.cos(p*.393)*3.2,1.2,2+Math.sin(p*.393)*3.2,"#e4f6fc",m=>{m.scale(1,1.5,1),m.rotateY(-p*.393)})),...S_([[-10,4],[10,4],[-10,-3],[10,-3]])]);let s=[];n.movers([0,3,5,8].map(c=>un(0,0,c)),{n:9,x:[-15.4,15.4,-14.6,14.8],wide:1,v:1.6,both:1,bob:1}),n.movers([n.car(0,0,"#c8553d"),n.car(0,0,"#f0c030"),n.car(0,0,"#e9e6de"),E_("#2f5f8f")],{n:4,x:[-7.7,7.7],v:11}),n.birds(14,"#5d6670",{y:15});for(let c of[-1,1])for(let p=30;p>-Ee+30;){let m=n.land(c,p);if(m){p-=m;continue}let h=12+ot()*10,x=9+ot()*22,_=p-h/2;if(n.block(ui(e),h,x,14,c*26,_),t.push(V(14.6,.5,h+.3,c*26,x+.2,_,"#efe3cf"),V(14.2,.18,h,c*26,x+.53,_,"#ffffff")),ot()<.75)for(let f=-1;f<2;f++)t.push(V(1.8,.14,h*.28,c*18.3,3,_+f*h*.3,ui(["#c0392b","#e0a83a","#2f7f86","#58805a"]),d=>d.rotateZ(c*-.25)));ot()<.45&&t.push(...n.car(c*10.4,_,ui(Va))),s.push([c*16.6,4.7,_+2]),ot()<.4?t.push(he(.3,.36,.8,c*12.9,.5,_,"#c0392b",null,10),rt(.32,c*12.9,.95,_,"#c0392b")):t.push(V(1.6,.1,.5,c*14,.5,_+3,"#a8703f"),V(.1,.5,.5,c*14-.6,.25,_+3,"#2f3338"),V(.1,.5,.5,c*14+.6,.25,_+3,"#2f3338")),x>20&&ot()<.5&&t.push(he(1.7,1.7,2.6,c*26,x+3,_,"#8a5f42"),Ke(new jt(2,1.3,14),c*26,x+4.9,_,"#5b4334"),...[-1,1].flatMap(f=>[he(.1,.1,1.6,c*26+f,x+1,_+f,"#4a4a4a",null,6)])),i.push([c*13.4,_+h/2-2]),p-=h+(ot()<.2?7:.8)}n.shops([["Toasted Ravioli","#7b2230","#ffe9c8"],["Blues Tonight","#1b2f55","#8fd0ff"],["Gooey Butter Cake","#f2c14e","#4a2a12"],["Coffee","#3b2a20","#fff4e0"],["BBQ Ribs","#b5371f","#fff4e0"],["Frozen Custard","#e9f2f0","#2f6f86"],["Books","#245a46","#fff4e0"],["Barber","#f7f2e6","#a82a2a"]],s),n.flush(e),n.solid(t),n.trees([[Ga(2.6,.18,"#6d5442"),...[0,1,2,3,4,5].flatMap(c=>[Sr(c*1.05,2.8+c%3*.35,2,"#7a5f4b"),rt(.16,Math.cos(c*1.05)*1.1,3.6+c%3*.35,Math.sin(c*1.05)*1.1,"#ffffff",p=>p.scale(1.5,.5,1.5))])]],i);let r=[];for(let c=-30;c<=30;c++){let p=c/30;r.push(new Zn(p*95,190*(1-(Math.cosh(p*2.2)-1)/(Math.cosh(2.2)-1)),0))}n.add(new lt(new On(new Nn(r),80,5,3),new Rt({color:"#e4edf0",roughness:.4,metalness:.15,emissive:"#7f97a3",emissiveIntensity:.45,fog:!1}))).position.set(34,0,-Ee-260);let o=-Ee-26,l=[he(30,31,10,0,5,o-12,"#e9e3d6",null,48),he(30.6,30.6,.8,0,10,o-12,"#c9a56a",null,48)],u=new Tn(30,48,14,0,7,0,Xe/2);u.scale(1,.38,1),l.push(Ke(u,0,10.2,o-12,"#f7f3ea"));for(let c=-5;c<=5;c++){let p=c*.13;l.push(V(2.6,6,.4,Math.sin(p)*31,4.2,o-12+Math.cos(p)*31,c?"#5f97a8":"#ffe2a0",m=>m.rotateY(p)),V(.5,9.6,.8,Math.sin(p+.065)*31,4.8,o-12+Math.cos(p+.065)*31,"#fff7ea",m=>m.rotateY(p+.065)))}n.solid(l),n.sign("THE DOME",15,0,9.3,-Ee-6.4,"#1c1600","#ffc400"),n.plane(80,60,0,-Ee-22,.03,"#e0c9a8")}},ysu:{name:"Youngstown",goal:"Bring students to TBT in Williamson 2212 by 3:55 on Monday.",clock:[3,43,"PM"],made:"You made it to TBT",late:"You slipped in late",friend:()=>"\u201CSure, I\u2019ll come!\u201D",friends:"Students you brought",fall:["#e0782a",.09],verses:[["I am not ashamed of the ___",["weather","gospel","penguins"],1,"Romans 1:16"],["Philip said to him, \u201CCome and ___\u201D",["see","eat","wait"],0,"John 1:46"]],sky:["#5a9fcf","#f4e4c4"],sun:["#ffe2b4",2.2,-11],amb:["#fff8ea","#c89a68",1.6],low:["books","cones","bench"],tall:["crowd","cart","penguin"],things:{books:Mt(1,y_),cones:Mt(1,du),bench:Mt(1,pc),crowd:Mt(0,Na()),cart:Mt(0,Oa("#c8202f","#fff7ea","#c8202f")),penguin:Mt(0,()=>fu(1)),over:Mt(0,pu("#c8202f","#ffffff"))},build(n){let e=-Ee*.53,t=-Ee*.44;n.plane(300,60-t+40,0,(90+t)/2,-.06,"#8fae5a"),n.plane(300,Ee+e+260,0,(e-Ee-260)/2,-.06,"#8fae5a");let i=ts(256,256,h=>{h.fillStyle="#5b8ea0",h.fillRect(0,0,256,256),h.strokeStyle="rgba(255,255,255,.28)",h.lineWidth=3;for(let x=0;x<26;x++){let _=x*71%256,f=x*41%256;h.beginPath(),h.moveTo(_,f),h.quadraticCurveTo(_+18,f-7,_+38,f),h.stroke()}},!0);i.repeat.set(24,9),n.water=n.plane(300,t-e+10,0,(e+t)/2,-7,i,{roughness:.4}),n.pave(["#b4634a","#a85a43","#bd6f54","#9f523d"],"rgba(255,240,220,.6)",{bw:24,bh:16,dots:["#e0782a","#d9a02b","#b8402a"]}),n.curb("#e8dcc6"),n.lamps(24,"#c8202f","#ffffff","YSU");let s=[["#9c4a38","#f0e4cf","#486a80",4,1],["#b05c46","#f3e8d4","#40617a",3,1],["#dccfb4","#fff8ea","#4f7488",4,0,1]].map(([h,x,_,f,d,v])=>n.face({wall:h,trim:x,glass:_,n:f,brick:d,arch:v,stone:!d,band:1})),r=[],a=[];n.o={near:3,gap:24,a:"#0f5c3b",b:"#ffffff",names:["Jones Hall",["Stambaugh","Stadium"],["Butler Institute","of American Art"],["Stambaugh","Auditorium"],["Lanterman\u2019s Mill","Mill Creek Park"]]},n.mark(-1,.06,32,26,()=>[V(28,9,11,0,4.5,-2,"#c9b48e"),Pi(9,5,11,9,-7,"#c9b48e"),V(28.6,2.6,8,0,9.9,-2.6,"#4d555b"),...xt(8,3.3,h=>[...vn(h,6.6,3.55,1.2,1.9),...vn(h,2.8,3.55,1.2,1.9)]),V(6,21,6,0,10.5,1.8,"#d8c49e"),...yn(0,.3,4.9,1.4,3,"#4a3024"),...gc(0,16.6,4.85,1.6),...xt(4,1.8,h=>[V(.9,1.4,6.2,h,21.6,1.8,"#d8c49e")]),he(.06,.06,6,0,25,1.8,"#d8d2c4"),V(2.2,1.3,.06,1.2,27,1.8,"#c8202f")]),n.mark(1,.24,48,30,()=>[...xt(9,0,(h,x)=>[V(44,.7,1.4,0,1+x*.95,1-x*1.4,x%2?"#c8202f":"#dfe3e6")]),V(44,5,3,0,12,-13,"#7d8790"),...xt(8,5.2,h=>vn(h,12,-11.4,3.6,2.2)),...br(-20,2,20),...br(20,2,20),...xt(60,.7,(h,x)=>[rt(.34,h,2.2+x*7%8*.95,.8-x*7%8*1.4,["#c8202f","#ffffff","#2b2f36","#e0a83a"][x%4])]),V(44,1.2,.3,0,.6,2.4,"#c8202f")],["GO GUINS",16,15.7,-11.4,"#c8202f","#ffffff"]),n.mark(-1,.33,32,25,()=>[V(28,9,10,0,4.5,-2,"#f2eee4"),V(29,.9,11,0,9.3,-2,"#ffffff"),V(12,1.4,11,0,10.4,-2,"#f2eee4"),...xt(3,3.6,h=>yn(h,.8,3.1,1.35,4,"#3d4a55")),...xt(4,3.6,h=>Vs(h,7.2,3.6,.8,.34,"#ffffff")),...[-10,10].flatMap(h=>[...yn(h,2,3.1,1.3,3,"#d8d2c4"),rt(.45,h,5,3.4,"#b9b2a4"),he(.6,.8,2.4,h,3.2,3.4,"#b9b2a4")]),...Ha(13,6,3,"#e6e0d2")],["ART MUSEUM",9,8.2,3.2,"#f2eee4","#4a4238"]),n.mark(1,.62,34,26,()=>[V(28,12,14,0,6,-4,"#d6c6a4"),...Ha(20,8,6,"#e9dec6"),...xt(8,2.5,h=>Vs(h,8.4,5.4,1.7,.55)),V(20,1.4,3.6,0,10.8,4.6,"#efe5cd"),Pi(20.6,3.6,3.8,11.5,2.8,"#e4d7b9"),...xt(4,4.6,h=>vn(h,4.6,3.05,1.7,5,"#6b3f27"))]),n.mark(-1,.74,26,23,h=>(n.mill=h,[V(9,9,8,1,6,0,"#8d4a2f"),Pi(10,4,9,10.5,-4.5,"#5b4a3d"),V(9.6,3,8.6,1,1.5,0,"#8f8a80"),...vn(-1,8,4.05,1.1,1.5),...vn(3,8,4.05,1.1,1.5),...vn(1,4.8,4.05,1.4,1.8),Ct(3,10,.6,-2,"#77736b","#a19b90",.6),Ct(2.4,-11,.4,3,"#77736b","#a19b90",.6),V(12,.3,4,-5,.1,3,"#6fa9bb"),V(5,7,.5,9,3.2,-4,"#d6edf3")]),null,0);let o=()=>{let h=[-.7,.7].map(x=>Ke(new qt(3.3,.24,6,24),0,0,x,"#5a3d2a"));for(let x=0;x<12;x++)h.push(V(.16,6.8,.16,0,0,0,"#6b4a33",_=>_.rotateZ(x*Xe/6)),V(.7,.1,1.5,0,0,0,"#7a5539",_=>{_.translate(0,3.3,0),_.rotateZ(x*Xe/6)}));return h};{let h=[],x=[];for(let _ of[-1,1]){let f=_*58,d=(e+t)/2;h.push(V(36,13,54,f,0,d,"#6a4438"),...[0,1,2,3].map(v=>V(36.4,3,7,f,7.6,d-20+v*13,"#4c3a35")),V(.4,3,50,f-_*18.1,3,d,"#ffb45a"));for(let v=0;v<4;v++){let y=d-20+v*13;h.push(he(1.3,1.8,32,f-_*12,10,y,v%2?"#8a4a3a":"#59524e"),he(1.36,1.36,1.4,f-_*12,25,y,"#efe0c8")),x.push([f-_*12,27,y])}}n.solid(h),n.smoke(x,"#efe6de",2.2,24)}let l=[];n.movers([1,3,4,6,9].map(h=>un(0,0,h)),{n:8,x:[-6.6,6.6],wide:.5,v:1.5,both:1,bob:1}),n.birds(12,"#3c4148",{y:14});for(let h of[-1,1])for(let x=26;x>-Ee+34;){let _=x>e-4&&x<t+52?0:n.land(h,x);if(_){x-=_+4;continue}let f=20+ot()*14,d=x-f/2;if(x>e-4&&d-f/2<t+4){if(x=x>t+4&&x-12>t+4?t+3:e-6,d>t)continue;continue}let v=8+ot()*8,y=h*(24+ot()*4);n.block(ui(s),f,v,14,y,d),r.push(V(15,.6,f+1,y,v+.3,d,"#f0e4cf"),Ke(new zt(.01,8.6,4,4,1),y,v+2.6,d,"#5b6268",g=>{g.rotateY(Xe/4),g.scale(1.2,1,(f+1)/12.2)}),V(1.2,4.2,5,y-h*7.4,2.1,d,"#f0e4cf"),V(.2,3,2.2,y-h*8.05,1.5,d,"#5a3a28"));for(let g of[-1.9,1.9])r.push(he(.25,.28,4,y-h*8.8,2,d+g,"#fff8ea"));r.push(V(2.6,.5,5.4,y-h*8.2,4.4,d,"#fff8ea"));for(let g=0;g<f;g+=8)a.push([h*(9.6+ot()*3),x-g-2,.95+ot()*.5]);ot()<.5&&l.push([h*13.2,3.4,x-4]),ot()<.5&&r.push(...[0,1,2,3].flatMap(g=>[Ct(.5,h*(11+g*.7),.2,x-f-1-g*.8,"#c0692a","#e8a03c",.5)])),ot()<.5&&r.push(V(1.8,.1,.55,h*8.6,.55,d,"#a8703f"),V(1.8,.5,.08,h*8.6,.95,d-.3,"#a8703f"),V(.12,.55,.5,h*8.6-.7,.27,d,"#2f3338"),V(.12,.55,.5,h*8.6+.7,.27,d,"#2f3338")),ot()<.6&&fu(1.2).forEach(g=>{g.rotateY(h*-.9),g.translate(h*7.6,0,x-5),r.push(g)}),x-=f+7}let u="#8f2f2a";for(let h of[-1,1]){let x=h*4.9;r.push(V(.5,.9,t-e+8,x,.3,(e+t)/2,u),V(.4,.4,t-e,x,7.4,(e+t)/2,u));for(let _=t,f=0;_>=e-.1;_-=(t-e)/10,f++)r.push(V(.35,7.4,.35,x,3.7,_,u)),_>e+2&&r.push(V(.24,11.1,.24,x,3.8,_-(t-e)/20,"#a63d33",d=>d.rotateX((f%2?1:-1)*.86))),h>0&&r.push(V(10,.35,.35,0,7.4,_,u))}n.mill&&n.spin(o(),-19,3.4,n.mill+5.2,-.7,"z",Xe/2),n.shops([["Brier Hill Pizza","#a82a2a","#fff4e0"],["Free Coffee","#3b2a20","#fff4e0"],["Cookie Table","#f2c14e","#4a2a12"],["Library","#22333f","#ffffff"],["Pierogi Today","#245a46","#fff4e0"],["The Bible Talks","#1c1600","#ffc400"]],l),l.forEach(([h,,x])=>r.push(he(.07,.07,3.4,h-1.6,1.7,x,"#2f3338",null,6),he(.07,.07,3.4,h+1.6,1.7,x,"#2f3338",null,6))),r.push(V(11,.6,t-e+6,0,-.36,(e+t)/2,"#6f6a63")),n.flush(s),n.solid(r),n.trees([ka("#b8471f","#f0a03a","#5d4433"),ka("#a83224","#e8652e","#5d4433"),ka("#c98a1e","#ffd35c","#5d4433")],a);let c=-Ee-18,p=n.face({wall:"#6d97a6",trim:"#dfeaec",glass:"#33596b",n:5,band:1}),m=[V(15,14,16,-22,7,c-6,"#a5523c"),V(15,14,16,22,7,c-6,"#a5523c"),V(62,.8,18,0,14.3,c-6,"#f0e4cf"),V(12,.5,7,0,4.7,c+4,"#f0e4cf"),V(5,3.8,.3,0,1.9,c+2.2,"#ffe2a0"),V(.14,3.8,.4,0,1.9,c+2.25,"#3a4a52")];for(let h of[-5.4,5.4])m.push(he(.3,.3,4.6,h,2.3,c+7,"#fff8ea"));for(let h of[-22,22])for(let x=0;x<12;x++)m.push(V(3,2.5,.2,h-4.5+x%3*4.5,2.6+Math.floor(x/3)*3.3,c+2.05,"#4f7488"));n.block(p,16,14,30,0,c-6,9),n.flush([p]),n.solid(m),n.sign("WILLIAMSON",17,0,12.4,c+2.3,"#c8202f","#ffffff"),n.sign(["TBT  \xB7  ROOM 2212","MONDAY 3:55"],9.5,0,5.9,c+7.6,"#1c1600","#ffc400",{h:230}),n.plane(80,34,0,-Ee-12,.03,"#d9cbb2"),n.trees([ka("#b8471f","#f0a03a","#5d4433")],[[-12,-Ee-6,1.1],[12,-Ee-6,1.1]])}},byo:{name:"Bulawayo",goal:"Carry Bibles to church before the Sunday service at 9:00.",clock:[8,48,"AM"],made:"You made it to church",late:"You slipped in during the first song",friend:()=>"\u201CSalibonani!\u201D A Bible for a friend",friends:"Bibles handed out",fall:["#a07ad6",.08],skins:["#8a5a3c","#6d432c","#5e3b28","#7a4c32"],verses:[["Go therefore and make ___ of all nations",["maps","disciples","money"],1,"Matthew 28:19"],["Declare his ___ among the nations",["rules","travels","glory"],2,"Psalm 96:3"]],sky:["#3f97d6","#fbe3bd"],sun:["#ffe6b8",2.3,-10],amb:["#fff6e6","#d08a58",1.65],low:["pots","fruit","bench"],tall:["crowd","stall","kombi"],things:{pots:Mt(1,()=>[...Ba(-.6,0),...Ba(.1,.15,1.15,"#a4532f"),...Ba(.75,-.05,.9,"#c0764a")]),fruit:Mt(1,()=>[...za(-.45,0,"#b98350","#f08a24"),...za(.45,.05,"#b98350","#d8392b")]),bench:Mt(1,pc),crowd:Mt(0,Na(["#8a5a3c","#6d432c","#5e3b28","#7a4c32"])),stall:Mt(0,Oa("#2c7a4b","#ffd34a","#2c7a4b",[...Array(10)].map((n,e)=>rt(.15,-.65+e%5*.32,1.44,e<5?.3:-.05,e%2?"#f08a24":"#d8392b")))),kombi:Mt(0,dc),over:Mt(0,mu(["#e0a82a","#2f6fb0","#c0392b"]))},build(n){n.plane(400,Ee+500,0,-Ee/2,-.06,"#c98a55"),n.plane(36,Ee+60,0,-Ee/2+40,-.02,"#8d837b"),n.pave(["#d8b794","#cfa985","#e0c2a0","#d3b08b"],"rgba(255,247,234,.7)",{bw:48,bh:48,dots:["#a07ad6","#8a63c4","#b996e6"]}),n.curb("#f3e8d4"),n.lamps(32,"#1f7a4a","#ffe08a","BULAWAYO");let e=[["#f0dfba","#fffaf0","#5a7f8c",4,1],["#e3b47c","#fff4e0","#4f7482",4],["#c9785a","#fff0dc","#4f7482",3],["#d8d9c4","#ffffff","#54808c",4,1]].map(([h,x,_,f,d])=>n.face({wall:h,trim:x,glass:_,n:f,arch:d,band:1})),t=[V(8,.16,Ee+40,-22,.03,-Ee/2+40,"#c47a4a"),V(8,.16,Ee+40,22,.03,-Ee/2+40,"#c47a4a")],i=[];n.o={near:7,gap:32,a:"#0f5c3b",b:"#ffffff",names:[["Siyalemukela","City Hall"],["Izitimela","Railway Museum"],["KoBulawayo","Old Bulawayo"],["Imakethe","Market"],["Amatshe eMatobo","Matobo Hills"]]},n.mark(-1,.06,40,34,()=>[V(34,8,11,0,4,-2,"#f3ead6"),V(35,.8,12,0,8.2,-2,"#ffffff"),...Ha(13,7.6,4,"#e6dac0"),...xt(6,2.1,h=>Vs(h,6.6,5,1.2,.42,"#ffffff")),V(13,1.1,3,0,8.2,4.4,"#ffffff"),Pi(13,2.4,3,8.7,2.9,"#f3ead6"),...xt(10,3.3,h=>Math.abs(h)>6.6?[...vn(h,5.8,3.55,1.1,1.7),...vn(h,2.4,3.55,1.1,1.7)]:[]),V(5,13,5,0,14,-1,"#f3ead6"),...gc(0,17.6,1.55,1.5),V(5.8,.6,5.8,0,20.6,-1,"#ffffff"),...[-1,1].flatMap(h=>[-1,1].flatMap(x=>Vs(h*1.7,3,-1+x*1.7,20.8,.28,"#ffffff"))),V(4.6,.5,4.6,0,24,-1,"#ffffff"),Li(1.9,0,24.2,-1,"#3f7a5a",1.2)],["CITY HALL",7,8.25,6,"#ffffff","#7a3b26"]),n.mark(1,.2,40,27,h=>{n.engine=h;let x=[];for(let _=0;_<6;_++)x.push(he(_<4?1.15:.7,_<4?1.15:.7,.3,-8+_*2.5,_<4?1.35:.9,1.7,"#a82a2a",f=>f.rotateX(Xe/2),22),he(.3,.3,.4,-8+_*2.5,_<4?1.35:.9,1.75,"#e8e2d2",f=>f.rotateX(Xe/2)));return[V(40,.3,5,0,.1,0,"#8f8273"),...[-1,1].map(_=>V(40,.2,.2,0,.4,_*1.5,"#5a5a5e")),...x,V(8,.25,.2,-4.3,1.35,1.95,"#d8d2c4"),he(1.6,1.6,13,1,3.5,0,"#23282b",_=>_.rotateZ(Xe/2),24),...xt(5,2.8,_=>[he(1.65,1.65,.18,_+1,3.5,0,"#c9a24a",f=>f.rotateZ(Xe/2),24)]),he(1.35,1.35,.3,7.6,3.5,0,"#3a4146",_=>_.rotateZ(Xe/2),24),he(.62,.5,1.6,5.8,5.6,0,"#23282b"),Li(.8,2,5,0,"#c9a24a"),Li(.7,-1,5,0,"#c9a24a"),V(4.6,4.4,3.6,-7.4,4,0,"#2c6b4a"),V(5.2,.3,4.2,-7.4,6.3,0,"#23282b"),...vn(-7.4,4.9,1.85,1.6,1.2),rt(.4,8,4.6,0,"#fff1b8"),V(7,3,3.4,-14.2,2.8,0,"#2c6b4a"),V(6,.8,2.6,-14.2,4.5,0,"#1c1c1e"),V(1.4,1,3.4,8.6,.9,0,"#a82a2a")]},null,0),n.mark(1,.4,38,30,()=>[es(36,18,"#d49a66"),...[[-10,0,1],[0,-2,1.25],[10,1,1]].flatMap(([h,x,_],f)=>[he(3.4*_,3.4*_,3.2,h,1.6,x,"#f7efe0",null,28),...Array.from({length:22},(d,v)=>{let y=v/22*Xe*2,g=[["#2f6fb0","#e0a82a","#c0392b"],["#c0392b","#2c7a4b","#e0a82a"],["#2c7a4b","#2f6fb0","#c0392b"]][f][v%3];return[V(.72,.72,.1,0,0,0,g,A=>{A.rotateZ(Xe/4),A.translate(0,1.75,3.42*_),A.rotateY(y),A.translate(h,0,x)}),V(.95*_,.22,.1,0,0,0,"#241c18",A=>{A.translate(0,.5,3.42*_),A.rotateY(y),A.translate(h,0,x)})]}).flat(),Ke(new jt(4.5*_,3.4*_,24),h,3.2+1.7*_,x,"#a8824e",null,"#d2ad72"),V(1.3,2.3,.3,h,1.2,x+3.4*_,"#4a2e20")]),...[-16,-5,5,16].flatMap(h=>mc(h,6)),...un(-4,6.5,0,["#5e3b28"]),...un(5.6,7,6,["#6d432c"])]),n.mark(-1,.52,40,26,()=>[es(38,14,"#d49a66"),...xt(6,6,(h,x)=>[V(4.4,.9,1.8,h,.7,2,"#a8743f"),...[-2,2].flatMap(_=>[he(.06,.06,3,h+_,1.5,3,"#6a4a30",null,6),he(.06,.06,3.4,h+_,1.7,.4,"#6a4a30",null,6)]),V(5,.1,3.6,h,3.3,1.8,["#c0392b","#e0a82a","#2f6fb0","#2c7a4b","#d8683a","#7d4a9c"][x],_=>_.rotateX(.12)),...xt(9,.45,(_,f)=>[rt(.24,h+_,1.3,2.3+f%2*.4,["#f08a24","#58905a","#d8392b","#f2d03c","#8a4a9c","#c98a3f"][x])]),...un(h+.4,.4,x*2+1,["#8a5a3c","#6d432c","#5e3b28"])])],["FRESH MARKET",11,5,3,"#2c7a4b","#fff4d0"]),n.mark(1,.72,34,34,()=>[Ct(8,-4,2.4,-3,"#8f8273","#b3a796",.8),Ct(6,7,1.8,-2,"#978a7a","#b8ac9a",.8),Ct(4.6,-3,9.6,-3,"#9c8f7e","#c0b4a2",.72),Ct(3,-1.6,14.4,-3,"#8f8273","#bdb1a0",1.1),Ct(2.2,-2.4,19,-3,"#9c8f7e","#c9beac",.8),Ct(3,8,7.4,-2,"#8f8273","#bdb1a0",1.2),...[-13,-9,3,12].flatMap((h,x)=>mc(h,5+x%2*2)),Ct(1.6,13,.6,4,"#6f7d45","#96a35c")]);{let h=[],x=[[0,7],[.3,5.6],[.6,4.7],[.78,4.6],[1,5]].map(([f,d])=>new ve(d*1.7,f*34)),_=[];for(let f of[.3,.34,.38,.8]){let d=-Ee*f,v=-78;h.push(Ke(new hi(x,30),v,0,d,"#cfc6b6",null,"#ebe4d6"));for(let y=0;y<1;y++)_.push([v,34,d])}n.solid(h),n.smoke(_,"#ffffff",5,26)}let s=[],r=["#8a5a3c","#6d432c","#5e3b28","#7a4c32"];n.movers([0,2,5,7,9].map(h=>un(0,0,h,r)),{n:7,x:[-20,20,-19,19.4],wide:1.6,v:1.4,both:1,bob:1}),n.movers([dc(),n.car(0,0,"#3d6fa3"),n.car(0,0,"#e9e6de")],{n:4,x:[-11.6,11.6],v:10,flip:-1}),n.birds(12,"#4a3a34",{y:14});for(let h of[-1,1]){for(let x=28;x>-Ee+34;){let _=n.land(h,x);if(_){x-=_;continue}let f=14+ot()*12,d=x-f/2;if(ot()<.14){let A="#a39a8c",M=h*33;t.push(Ct(4.6,M,2,d,"#8f8577",A,.7),Ct(3.2,M+1.4,6,d+.6,"#978d7f","#b5ab9b",.85),Ct(2.1,M+.6,9.6,d,"#8f8577","#bdb3a3",1.1),Ct(2.6,M-h*5.4,1.4,d+4.5,"#8f8577",A,.8)),x-=16;continue}let v=5.6+ot()*5.8,y=h*33,g=ui(["#a8452f","#3f7a5a","#7d5a48","#b5633a"]);n.block(ui(e),f,v,13,y,d),t.push(V(13.8,.9,f+.4,y,v+.3,d,"#fffaf0")),t.push(V(4.6,.16,f,h*24.4,3.7,d,g,A=>A.rotateZ(h*-.16)),V(.1,.3,f,h*22.2,3.3,d,"#fffaf0"));for(let A=1;A<f;A+=3.2)t.push(he(.1,.12,3.3,h*22.4,1.65,x-A,"#fffaf0",null,8));s.push([h*20.4,4.6,d+1]),ot()<.4&&t.push(...mc(0,0).map(A=>A.translate(h*18.8,0,d+4))),ot()<.35?dc().forEach(A=>{A.translate(h*14.4,0,d),t.push(A)}):ot()<.4&&t.push(...n.car(h*14.4,d,ui(Va))),x-=f+1.2}for(let x=14;x>-Ee+20;x-=13){let _=x-(h>0?6:0);n.marks.some(f=>f.s===h&&f.done&&_<f.z+46&&_>f.z-f.w)||i.push([h*(8.4+ot()*.9),_,1.25])}}n.engine&&n.smoke([[20,6.6,n.engine+5.8]],"#f4f0ea",.9,11),n.shops([["Isitshwala lenyama","#7a3b26","#ffe9c8"],["Umbila \xB7 Mealies","#2c7a4b","#ffe08a"],["Isitolo \xB7 Shop","#1f3a63","#ffffff"],["Isinkwa \xB7 Bakery","#f2c14e","#4a2a12"],["Izingwalo \xB7 Books","#5c2f6e","#ffe9ff"],["Salibonani","#a82a2a","#fff4e0"],["Itiye \xB7 Tea Room","#f3ead6","#2c6b4a"]],s),n.flush(e),n.solid(t);let a=(h,x)=>[Ga(3.4,.3,"#6a5344"),...[.4,1.7,2.9,4.2,5.4].map(_=>Sr(_,3.6,2.6,"#6a5344")),...[[0,5.6,0,1.7],[1.7,5,.3,1.35],[-1.6,5.1,.7,1.4],[.3,5,-1.8,1.4],[-.4,4.9,1.8,1.3],[1.3,5.5,-1.1,1.1]].map(([_,f,d,v])=>Ct(v,_,f,d,h,x,.68))];n.trees([a("#7a55bd","#b796ee"),a("#6c49ad","#a583e0")],i);let o=[];for(let h=0;h<9;h++)o.push(Ct(40+h*17%34,-230+h*58,-6,-Ee-190-h*37%60,"#a58f7d","#c9b09a",.75));let l=n.add(new lt(Yt(o),new Rt({vertexColors:!0,fog:!1,roughness:1})));l.castShadow=!1;let u=-Ee-20,c=n.face({wall:"#a8573f",trim:"#fff4e0",glass:"#e8b04a",n:4,brick:1,arch:1}),p=new wn;p.moveTo(-8,0),p.lineTo(8,0),p.lineTo(8,8),p.lineTo(0,15),p.lineTo(-8,8);let m=[Ke(new Ri(p,{depth:22,bevelEnabled:!1}),0,0,u-22,"#f6e9cf")];for(let h of[-1,1])m.push(V(11.6,.4,23.4,h*4.4,11.6,u-11,"#a8452f",x=>x.rotateZ(h*-.719))),m.push(V(1.1,9,1.1,h*7.6,4.5,u+.3,"#a8573f")),m.push(Ke(new zt(1.05,1.05,.3,24,1),h*4.8,5.2,u+.05,"#e8b04a",x=>x.rotateX(Xe/2)),V(2.1,3.2,.3,h*4.8,3.6,u+.05,"#e8b04a"));m.push(V(4,4.6,.4,0,2.3,u+.1,"#6b3f27"),he(2,2,.4,0,4.6,u+.1,"#6b3f27",h=>h.rotateX(Xe/2)),V(.12,6.4,.5,0,3.2,u+.12,"#e8b04a"),V(.5,4.4,.5,0,16.6,u-.5,"#fffaf0"),V(2.6,.5,.5,0,17.2,u-.5,"#fffaf0"),he(1.3,1.3,.3,0,10.6,u+.05,"#4f8fa8",h=>h.rotateX(Xe/2),28)),n.solid(m),n.sign("ISONTO \xB7 SUNDAY 9:00",7.4,0,8,u+.32,"#1f7a4a","#ffffff"),n.plane(70,40,0,-Ee-16,.03,"#d9a673"),n.trees([a("#7a55bd","#b796ee")],[[-13,-Ee-11,1.3],[13,-Ee-11,1.3]])}},leb:{name:"Lebanon",goal:"Bring friends to dinner and Bible study by 7:00.",clock:[6,48,"PM"],made:"You made it to dinner",late:"They saved you a plate",friend:()=>"\u201CAhla w sahla!\u201D Come to dinner",friends:"Friends you brought",skins:["#d9a27c","#c98f68","#e6b592"],fall:["#e8558f",.07],verses:[["The righteous grow like a cedar in ___",["Lebanon","Ohio","Egypt"],0,"Psalm 92:12"],["Jesus went to the district of Tyre and ___",["Rome","Akron","Sidon"],2,"Matthew 15:21"]],sky:["#4a7fb8","#ffc890"],sun:["#ffc68a",2.5,12],amb:["#fff0e2","#c98f78",1.6],low:["cafe","fruit","pots"],tall:["crowd","kaak","crowd"],things:{cafe:Mt(1,M_),fruit:Mt(1,()=>[...za(-.45,0,"#b98350","#e8c02a"),...za(.45,.05,"#b98350","#f08a24")]),pots:Mt(1,()=>[-.6,.1,.75].flatMap((n,e)=>[...Ba(n,e%2*.15,.9,"#4f86a8"),...[0,1,2].map(t=>rt(.13,n+(t-1)*.12,.72,e%2*.15,t%2?"#e8558f":"#58905a"))])),crowd:Mt(0,Na(["#d9a27c","#c98f68","#e6b592"])),over:Mt(0,mu(["#fbf8f0","#d43f7d","#2f7f9a"])),kaak:Mt(0,Oa("#2f7f9a","#fff7ea","#2f9ab0",[...Array(4)].map((n,e)=>Ke(new qt(.17,.065,8,16),-.55+e*.37,1.52,.35,"#c98a3f"))))},build(n){n.right=0,n.plane(170,Ee+500,-76.6,-Ee/2,-.06,"#d9c39a");let e=ts(256,256,v=>{let y=v.createLinearGradient(0,0,0,256);y.addColorStop(0,"#2f86a8"),y.addColorStop(.5,"#3b98b5"),y.addColorStop(1,"#2f86a8"),v.fillStyle=y,v.fillRect(0,0,256,256);for(let g=0;g<40;g++){v.strokeStyle=g%3?"rgba(255,255,255,.22)":"rgba(255,205,150,.5)",v.lineWidth=3;let A=g*71%256,M=g*41%256;v.beginPath(),v.moveTo(A,M),v.quadraticCurveTo(A+16,M-7,A+34,M),v.stroke()}},!0);e.repeat.set(40,110),n.water=n.plane(560,Ee+700,288,-Ee/2-60,-4,e,{roughness:.35}),n.pave(["#e8d9bd","#dfcdae","#f0e4cc","#c98a6a"],"rgba(255,255,255,.75)",{bw:32,bh:32}),n.curb("#fff8ea"),n.plane(18,Ee+60,-13.6,-Ee/2+40,-.02,"#87868a"),n.lamps(24,"#2f7f9a","#ffffff","\u0628\u064A\u0631\u0648\u062A  BEIRUT");let t=[["#ecd9b0","#fffaf0","#57808f",4,"#3f7f8c"],["#f3e6cc","#d8b98a","#4f7482",3,"#4f8a5e"],["#e0c496","#fff4e0","#57808f",4,"#a8553f"],["#f0cfae","#fffaf0","#4f7482",3,"#3f6f9c"]].map(([v,y,g,A,M])=>n.face({wall:v,trim:y,glass:g,n:A,shut:M,stone:1,arch:1})),i=[V(5,.16,Ee+40,-25,.03,-Ee/2+40,"#e8d9bd"),V(1.6,4.6,Ee+120,7.6,-2.25,-Ee/2+20,"#e3cda3"),V(.1,.1,Ee+100,7.9,1.12,-Ee/2+20,"#f7fbfb"),V(.07,.07,Ee+100,7.9,.62,-Ee/2+20,"#f7fbfb")],s=[],r=[],a=[];for(let v=60;v>-Ee-50;v-=3)i.push(he(.05,.05,1.1,7.9,.58,v,"#f7fbfb",null,6));n.o={near:5,gap:24,a:"#1f4f8f",b:"#ffffff",names:[["\u0627\u0644\u0645\u0646\u0627\u0631\u0629","Manara"],["\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u0644\u0627\u0647\u064A","Luna Park"],["\u0643\u0646\u064A\u0633\u0629","\xC9glise"],["\u0622\u062B\u0627\u0631 \u0631\u0648\u0645\u0627\u0646\u064A\u0629","Ruines romaines"],["\u0643\u0648\u0631\u0646\u064A\u0634 \u0628\u064A\u0631\u0648\u062A","Corniche Beyrouth"]]};for(let v of[.3,.74])n.guide(["\u0627\u0644\u0631\u0648\u0634\u0629","Raouch\xE9"],1,-Ee*v+62);n.mark(-1,.07,22,32,()=>[es(20,14,"#e8d9bd"),...xt(8,0,(v,y)=>[he(2.3-(y+1)*.13,2.3-y*.13,3.4,0,1.7+y*3.4,0,y%2?"#2b2f36":"#fbf8f0",null,28)]),he(2.1,1.8,.6,0,27.5,0,"#2b2f36"),he(1,1,2.2,0,28.8,0,"#ffe9a0"),Li(1.3,0,29.9,0,"#c0392b"),V(1.2,2.2,.3,0,1.2,2.3,"#2f7f9a"),V(7,3.4,5,7,1.7,-1,"#ecd9b0"),V(7.6,.4,5.6,7,3.5,-1,"#c4553a")]),n.mark(-1,.26,34,30,v=>(n.ferris=v,[es(24,16,"#e3cda3"),...[-1,1].flatMap(y=>[he(.22,.32,18,y*3.4,8,-.9,"#fbf8f0",g=>g.rotateZ(y*.4),10)]),...xt(4,5,(y,g)=>[he(1.4,1.4,1.8,y,.9,5,["#c0392b","#2f7f9a","#e0a82a","#58905a"][g],null,12),Ke(new jt(1.9,1.6,12),y,2.8,5,"#fbf8f0")])]),null,Xe/2),n.mark(-1,.46,32,31,()=>[V(20,11,13,2,5.5,-2,"#ecd9b0"),Pi(20,5,14,11,-8,"#c4553a"),...yn(2,.3,4.6,1.8,4,"#5a3a28"),...[-5,9].flatMap(v=>yn(v,3,4.6,.9,3,"#6fa0b8")),he(2,2,.3,2,10.6,4.6,"#6fa0b8",v=>v.rotateX(Xe/2),24),V(5.4,22,5.4,-11,11,1,"#f3e6cc"),...yn(-11,15.4,3.75,1.1,2.8,"#4a3a30"),rt(.8,-11,17,3.7,"#c9a24a",v=>v.scale(1,1.2,1)),Ke(new jt(4,5,4),-11,24.5,1,"#c4553a",v=>v.rotateY(Xe/4)),V(.25,2.6,.25,-11,28,1,"#fbf8f0"),V(1.6,.25,.25,-11,28.4,1,"#fbf8f0")]),n.mark(-1,.62,34,30,()=>[es(32,16,"#d9c39a"),...xt(6,4,v=>Vs(v,13,0,1,.95,"#e6cd9c")),V(22.6,1.6,2.6,0,14.6,0,"#e6cd9c"),V(23.4,.7,3.2,0,15.7,0,"#f0dcb2"),V(26,1,5,0,.5,0,"#d9bd88"),...[[-13,5,.4],[-7,7,0],[9,6,.9]].flatMap(([v,y,g])=>[he(.9,.9,2.4,v,.9,y,"#e0c692",A=>{A.rotateZ(Xe/2),A.rotateY(g)}),Ct(.8,v+2,.4,y+1,"#cbb079","#e6cd9c",.7)])]),n.mark(-1,.8,30,28,()=>[es(30,15,"#e8d9bd"),...xt(5,5.6,(v,y)=>[he(1,1,.1,v,.95,3,"#fbf8f0",null,18),he(.07,.07,.9,v,.5,3,"#3a4a52"),...[-1,1].flatMap(g=>un(v+g*1.5,3,y*2+(g+1),["#d9a27c","#c98f68","#e6b592"])),he(.05,.05,3.4,v,1.7,3,"#8b8f96"),...gu(3.5,y%2?"#c0392b":"#2f7f9a","#fff7ea",2.1).map(g=>g.translate(v,0,3)),he(.12,.16,.32,v+.3,1.15,3.2,"#c9a24a")]),V(26,7,7,0,3.5,-4,"#f0cfae"),V(27,.5,8,0,7.1,-4,"#c4553a"),...xt(5,5,v=>yn(v,.4,-.4,1.4,2.4,"#ffdf9a"))],["\u0642\u0647\u0648\u0629  CAFE",8,5.6,-.3,"#5a3323","#ffe9c8"]);let o=[],l=["#d9a27c","#c98f68","#e6b592"];n.movers([0,3,4,7].map(v=>un(0,0,v,l)),{n:5,x:[5.1],wide:.3,v:1.5,both:1,bob:1}),n.movers([2,5,9].map(v=>un(0,0,v,l)),{n:6,x:[-24.4],wide:1.4,v:1.4,both:1,bob:1}),n.movers([n.car(0,0,"#c0392b"),n.car(0,0,"#e9e6de"),n.car(0,0,"#e0a82a")],{n:4,x:[-10.4,-14.8],v:11,both:1}),n.birds(18,"#ffffff",{y:11,x:16,r:13});for(let v=0;v<16;v++){let y=-34-v*57,g=un(0,0,v*3+1,l);g.forEach(A=>{A.rotateY(Xe/2),A.translate(7.1,0,y)}),i.push(...g,he(.02,.04,5,9.2,2.6,y,"#6a4a30",A=>A.rotateZ(-.95),6),he(.3,.24,.5,6.9,.25,y+.9,v%2?"#2f7f9a":"#e0a82a",null,12))}for(let v=28;v>-Ee+34;){let y=n.land(-1,v);if(y){v-=y;continue}let g=12+ot()*9,A=8+ot()*10,M=v-g/2,w=-35;if(ot()<.12){r.push([-31,M,1.5],[-37,M-5,1.8]),v-=14;continue}n.block(ui(t),g,A,13,w,M,10),i.push(V(14,.4,g+.8,w,A+.2,M,"#fff4e0"),Ke(new zt(.01,9.4,3.4,4,1),w,A+2.1,M,"#c4553a",R=>{R.rotateY(Xe/4),R.scale(1.06,1,(g+.8)/13.3)},"#e07a50"));for(let R=3.6;R<A-2;R+=3.2)if(ot()<.75){let b=g*.4,E=M+(ot()-.5)*g*.4;i.push(V(1.5,.16,b,-27.8,R,E,"#fff4e0"),V(.06,.06,b,-27.1,R+.85,E,"#3a4a52"));for(let D=0;D<=b;D+=.5)i.push(he(.02,.02,.85,-27.1,R+.42,E-b/2+D,"#3a4a52",null,4));if(ot()<.6)for(let D=0;D<4;D++)a.push(Ct(.42,-27.1,R+.1-D*.2,E-1+D*.6,"#d43f7d","#f58ab5"))}o.push([-25.4,4.6,M+1]),ot()<.4&&i.push(...n.car(-20,M,ui(Va))),v-=g+(ot()<.3?3:.6)}for(let v=4;v>-Ee+20;v-=20)s.push([6.3,v,1.05],[-6.8,v-10,1]);let u=[],c=new Ai(new Zn(0,0,0),new Zn(.15,3,0),new Zn(.7,6,0));u.push(Ke(new On(c,12,.17,8),0,0,0,"#8d6b4c"));for(let v=0;v<11;v++){let y=v/11*Xe*2,g=new Qt(3,.75,8,2),A=g.attributes.position;for(let w=0;w<A.count;w++){let R=(A.getX(w)+1.5)/3,b=A.getY(w)*Math.sin(Math.min(1,R*1.1+.12)*Xe)*1.1;A.setXYZ(w,R*2.7,.75*Math.sin(R*2.3)-R*R*1.5-Math.abs(b)*.5,b)}g.rotateY(y);let M=g.clone();{let w=M.index.array;for(let R=0;R<w.length;R+=3){let b=w[R];w[R]=w[R+1],w[R+1]=b}}g.computeVertexNormals(),M.computeVertexNormals(),u.push(Ke(g,.7,6,0,v%2?"#4f9150":"#6aa850"),Ke(M,.7,6,0,"#3f7a45"))}u.push(rt(.3,.7,5.9,0,"#a8703f"));let p=[Ga(4.4,.3,"#6a5344"),...[[1.7,2.5],[2.7,2.2],[3.6,1.7],[4.4,1.15],[5,.6]].flatMap(([v,y],g)=>[0,1,2,3,4].map(A=>Ct(y*.62,Math.cos(A*1.26+g)*y*.6,v,Math.sin(A*1.26+g)*y*.6,"#2f5f45","#5a9068",.3)))];if(n.ferris){let v=[Ke(new qt(10,.16,6,40),0,0,0,"#fbf8f0"),Ke(new qt(7,.1,6,40),0,0,0,"#fbf8f0"),he(.7,.7,1.4,0,0,0,"#c0392b",y=>y.rotateX(Xe/2))];for(let y=0;y<12;y++){let g=y*Xe/6;y<6&&v.push(V(20,.12,.12,0,0,0,"#fbf8f0",A=>A.rotateZ(g))),v.push(rt(.95,Math.cos(g)*10,Math.sin(g)*10,0,["#c0392b","#2f7f9a","#e0a82a","#58905a"][y%4]))}n.spin(v,-25,15.4,n.ferris,.25,"z",0)}n.shops([["\u0645\u0646\u0627\u0642\u064A\u0634  Manakish","#7a3b26","#ffe9c8"],["\u0643\u0639\u0643  Kaak","#e0a82a","#3a2412"],["\u0643\u0646\u0627\u0641\u0629  Knafeh","#d8683a","#fff4e0"],["\u0641\u0644\u0627\u0641\u0644  Falafel","#2c6b4a","#fff4e0"],["\u0643\u062A\u0628  Librairie","#1f3a63","#ffffff"],["\u0632\u0647\u0648\u0631  Fleurs","#a83a6e","#ffffff"]],o),n.flush(t),n.solid(i),n.solid(a),n.trees([u],s),r.length&&n.trees([p],r);let m=(v,y,g,A,M)=>{let w=new wn;if(w.moveTo(-g,-8),w.lineTo(-g*1.02,A*.3),w.lineTo(-g*.86,A*.8),w.lineTo(-g*.4,A),w.lineTo(g*.5,A*.94),w.lineTo(g*.95,A*.7),w.lineTo(g,-8),M){let b=new $i;b.moveTo(-g*.34,-7),b.lineTo(-g*.32,A*.25),b.quadraticCurveTo(0,A*.62,g*.34,A*.22),b.lineTo(g*.36,-7),w.holes.push(b)}let R=new Ri(w,{depth:g*.8,bevelEnabled:!0,bevelSize:1.4,bevelThickness:1.4,bevelSegments:3});return R.rotateY(-.75),[Ke(R,v,-4,y,"#c79a68",null,"#ecd6a4"),Ct(g*.55,v+g*.1,A-4,y+g*.3,"#6f9a55","#94b86c",.18)]};for(let v of[.3,.74])n.solid([...m(46,-Ee*v-40,15,25,1),...m(74,-Ee*v-62,8,21)]);let h=[];for(let v=0;v<9;v++){let y=40+v*53%90,g=-60-v*105;h.push(V(1.7,.8,5,y,-3.6,g,v%2?"#c0392b":"#2f7f9a"),V(1.75,.16,5.1,y,-3.15,g,"#fffaf0"),he(.07,.07,5,y,-1,g,"#8d6b4c",null,6),Ke(new jt(1.9,4,3),y,-.8,g+1,"#fffaf0",A=>A.scale(.08,1,1)))}n.solid(h);let x=[];for(let v=0;v<2;v++){let y=new Qt(620,1,90,1),g=y.attributes.position,A=g.count,M=new Float32Array(A*3),w=new $e(v?"#7f86ab":"#9a86a0"),R=new $e("#fff6f0");for(let b=0;b<A;b++){let E=g.getX(b),D=g.getY(b)>0,Y=D?(v?74:44)+24*Math.sin(E*.021+v)+11*Math.sin(E*.067+v*2)+5*Math.sin(E*.17):-20;g.setY(b,Y);let q=D&&v?.95:0,J=w.clone().lerp(R,q);M.set([J.r,J.g,J.b],b*3)}y.setAttribute("color",new Vt(M,3)),y.deleteAttribute("uv"),y.translate(-215,0,v?-Ee-330:-Ee-290),x.push(y)}n.add(new lt(Yt(x),new xn({vertexColors:!0,fog:!1})));let _=-Ee-18,f=n.face({wall:"#ecd9b0",trim:"#fffaf0",glass:"#ffdf9a",n:4,stone:1,arch:1,shut:"#3f7f8c"}),d=[V(25,.5,13,-1,10.2,_-6,"#fff4e0"),Ke(new zt(.01,17,4.4,4,1),-1,12.6,_-6,"#c4553a",v=>{v.rotateY(Xe/4),v.scale(1.06,1,.56)},"#e07a50")];n.block(f,11,10,24,-1,_-6,10),n.flush([f]);for(let v of[-8,-3,2,7])d.push(he(.28,.32,3.6,v,1.8,_+2.6,"#fffaf0"));d.push(V(17,.5,3.6,-.5,5.2,_+1.6,"#fff4e0"));for(let v of[-5.5,-.5,4.5])d.push(Ke(new qt(2.4,.24,8,20,Xe),v,3.4,_+2.6,"#fffaf0",y=>y.scale(1,.7,1)));for(let v of[-1,1])d.push(V(3.4,.12,1.3,v*7.4,.95,_+9,"#fffaf0"),V(.12,.9,1,v*7.4-1.5,.45,_+9,"#8d6b4c"),V(.12,.9,1,v*7.4+1.5,.45,_+9,"#8d6b4c")),["#d8392b","#e8c02a","#58905a","#c98a3f","#f7f0dc"].forEach((y,g)=>d.push(he(.26,.18,.12,v*7.4-1.2+g*.6,1.07,_+9+(g%2?.25:-.25),"#4f86a8"),rt(.2,v*7.4-1.2+g*.6,1.12,_+9+(g%2?.25:-.25),y,A=>A.scale(1,.55,1))));for(let v=0;v<=24;v++){let y=-12+v;d.push(rt(.13,y,5.9-Math.sin(v%8/8*Xe)*.8,_+7,"#fff1b8"))}n.solid(d),n.sign("\u0623\u0647\u0644\u0627\u064B \u0648\u0633\u0647\u0644\u0627\u064B",7,-.5,7.6,_+.1-.3,"#2f7f9a","#ffffff",{h:220}),n.plane(40,40,-8,-Ee-16,.03,"#e3d2ae"),n.solid([V(24,4,60,18,-2.02,-Ee-24,"#e3cda3")]),n.trees([p],[[-15,-Ee-12,1.4]])}}};function _u(n){_c=5;let e=ns[n],t=new It,i=b_(t);return e.build(i),e.staff||i.solid([V(6.4,.62,2.2,0,.31,-Ee-4.3,"#d8c6a4"),V(6.4,1.25,1.1,0,.625,-Ee-4.85,"#efe3cf")]),t.userData.water=i.water,t.userData.anim=i.anim,t}function vc(n){n.traverse(e=>{e.geometry&&e.geometry.dispose(),[].concat(e.material||[]).forEach(t=>{t!==$n&&(t.map&&t.map.dispose(),t.dispose())})})}var Rn=H,xu=.62,Er=12,Wa=66,vu=6.5,Lt=(n,e,t)=>n+(e-n)*t,is=(n,e,t)=>Math.max(e,Math.min(t,n)),en=Math.random,Di=n=>n[Math.floor(en()*n.length)],An={bruce:{name:"Itai",food:"Steak",many:"steaks",fav:"Steak is",power:"Steak rush",does:"Top speed. Nothing can stop him."},olivia:{name:"Rose",food:"Pickles",many:"pickles",fav:"Pickles are",power:"Pickle leap",does:"One giant dance leap over everything."},caleb:{name:"Andrew",food:"Salad",many:"salads",fav:"Salad is",power:"Salad shield",does:"He runs like an Eagle and knocks it all away."},ashleigh:{name:"Jane",food:"Taco soup",many:"bowls",fav:"Taco soup is",power:"Soup\u2019s on",does:"Food flies to her, and the crowd joins in."}},yu=(n,e)=>{let t=new Tn(n,24,10,0,7,Math.PI/2,Math.PI/2);return t.scale(1,.85,1),xc(t,e)},w_={bruce:()=>{let n=(t,i)=>{let s=new wn;return s.moveTo(-.1*t,-.52*t),s.bezierCurveTo(-.5*t,-.42*t,-.66*t,.1*t,-.5*t,.36*t),s.bezierCurveTo(-.36*t,.56*t,.3*t,.58*t,.5*t,.34*t),s.bezierCurveTo(.66*t,.1*t,.36*t,-.16*t,.16*t,-.4*t),s.quadraticCurveTo(.06*t,-.56*t,-.1*t,-.52*t),new Ri(s,{depth:i,curveSegments:14,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2})},e=[Ke(n(1,.16),0,0,-.08,"#f3dcb8"),Ke(n(.88,.22),0,0,-.11,"#8f3f27")];for(let t of[-.15,.15]){e.push(V(.74,.09,.04,0,.27,t,"#fbf3e2"),V(.09,.62,.04,.02,-.03,t,"#fbf3e2"));for(let[i,s,r]of[[-.32,.1,.24],[-.28,-.06,.3],[-.21,-.22,.26],[.26,.1,.26],[.2,-.05,.2]])e.push(V(r,.045,.035,i,s,t,"#3d190f",a=>a.rotateZ(.5)))}return e},olivia:()=>{let n=[],e=new Ai(new Rn(-.42,-.3,0),new Rn(-.02,.22,0),new Rn(.42,.34,0));n.push(Ke(new On(e,14,.2,14),0,0,0,"#5f9a35"),rt(.2,-.42,-.3,0,"#5f9a35"),rt(.2,.42,.34,0,"#5f9a35"));for(let t=0;t<20;t++){let i=e.getPoint((t+.5)/20),s=t*2.4;n.push(rt(.042,i.x,i.y+Math.sin(s)*.19,Math.cos(s)*.19,t%2?"#87bd4f":"#447a26"))}return n},caleb:()=>{let n=[yu(.52,"#a8703f"),he(.52,.52,.05,0,0,0,"#c08a55")];for(let e=0;e<15;e++){let t=e*2.4,i=.4*Math.sqrt(e/15);n.push(rt(.17,Math.cos(t)*i,.2-i*.25,Math.sin(t)*i,["#5fae3c","#83c94f","#3f8a2e"][e%3],s=>{s.scale(1,.55,1),s.rotateX(t)}))}for(let e=0;e<4;e++)n.push(rt(.1,Math.cos(e*1.7)*.25,.27,Math.sin(e*1.7)*.25,"#dd3b2b"));return n},ashleigh:()=>{let n=[yu(.52,"#1f7f86"),he(.52,.52,.05,0,0,0,"#2b9ba2"),he(.46,.46,.06,0,.01,0,"#c4491f"),rt(.15,.05,.07,.05,"#fff7ea",e=>e.scale(1,.6,1))];for(let e=0;e<9;e++)n.push(rt(.055,Math.cos(e*2.4)*.3,.05,Math.sin(e*2.4)*.3,["#f2c230","#3b2a22","#5fae3c"][e%3]));for(let e of[.4,1.2,2.3])n.push(Ke(new jt(.24,.5,3),Math.cos(e)*.32,.24,-Math.sin(e)*.3,"#f0b541",t=>{t.scale(1,1,.16),t.rotateY(e),t.rotateZ(-.3*Math.cos(e))}));return n}},Eu=[["Coffee","cup","#4b2f1e","#fbf7ee","#4b2f1e"],["Raspberry Tea","glass","#c2304f","#ffe3ea","#8f1d3a"],["Water","bottle","#a9dcf0","#2f7fc0","#ffffff"],["Brisk","can","#b5561f","#f2c230","#8a1f1a"],["London Fog","cup","#cbb08e","#8f9bb0","#ffffff"],["Monster","can","#1b1b1d","#17181a","#8fe04a"]],Mc={stl:[["Vess Soda","bottle","#e23a4c","#ffffff","#c0202f"],["Fitz\u2019s Root Beer","bottle","#5a2e1a","#f3e2c0","#5a2e1a"]],ysu:[["Handel\u2019s Shake","glass","#f6dcc4","#c8202f","#ffffff"],["Apple Cider","bottle","#c9781f","#fff1d0","#8a3a14"]],byo:[["Mazoe Orange","bottle","#f28a1c","#1f7a3a","#ffffff"],["Maheu","bottle","#ead7ae","#e0b02a","#5a2e1a"],["Tanganda Tea","cup","#a8521f","#c0302a","#ffe08a"]],leb:[["Jallab","glass","#6b2030","#fff1d8","#6b2030","\u062C\u0644\u0627\u0628"],["Ayran","bottle","#fbfaf4","#2f7fb0","#ffffff","\u0639\u064A\u0631\u0627\u0646"],["Mint Lemonade","glass","#d9e27a","#2f7f4a","#ffffff","\u0644\u064A\u0645\u0648\u0646\u0627\u0636\u0629"]]},wr=[...Eu,...Object.values(Mc).flat()];function T_(n){let[,e,t,i]=n,s=(r,a,o,l)=>{let u=new zt(r,a,o,26,1,!0);return u.translate(0,l,0),u};return e==="can"?[[he(.27,.27,.78,0,0,0,i),he(.23,.27,.07,0,.42,0,"#cfd4d8"),he(.27,.23,.07,0,-.42,0,"#cfd4d8"),he(.2,.2,.02,0,.46,0,"#a9b0b5")],s(.275,.275,.7,0)]:e==="bottle"?[[he(.25,.25,.72,0,-.14,0,t),he(.1,.25,.24,0,.34,0,t),he(.1,.1,.14,0,.52,0,t),he(.12,.12,.1,0,.62,0,i)],s(.258,.258,.44,-.14)]:e==="cup"?[[he(.33,.24,.84,0,0,0,"#fbf7ee"),he(.36,.36,.07,0,.45,0,"#ffffff"),he(.29,.33,.06,0,.51,0,"#f1ece0"),he(.05,.05,.02,.16,.55,0,t)],s(.318,.262,.54,-.02)]:[[he(.31,.24,.84,0,0,0,t),he(.32,.31,.08,0,.45,0,"#e8f4f6"),V(.15,.15,.15,.1,.5,.06,"#f2fbfd",r=>r.rotateY(.5)),V(.14,.14,.14,-.1,.5,-.05,"#e3f3f7",r=>r.rotateY(1)),he(.025,.025,.6,.12,.68,-.1,"#e23a4c",r=>r.rotateZ(-.2))],s(.302,.254,.46,0)]}var A_=[["Ouch!","ouch"],["Ow!","ow"],["Oof!","oof"],["Hey!","hey"],["Whoa!","whoa"],["Watch it!","watch"]],Mu={stl:[["Ope!","ope"]],ysu:[["Ope!","ope"]],byo:[["Eish!","eish"],["Yoh!","yoh"]],leb:[["Akh!","akh"],["Ay!","ay"]]},R_=(n,e,t)=>Array.from({length:10},(i,s)=>{let r=s*Math.PI/5-Math.PI/2,a=s%2?t*.4:t;return(n+Math.cos(r)*a).toFixed(2)+","+(e+Math.sin(r)*a).toFixed(2)}).join(" "),wu=n=>n.map((e,t)=>`<path fill="${e}" d="M0 ${(20*t/n.length).toFixed(2)}h30v${(20/n.length+.05).toFixed(2)}H0z"/>`).join(""),bu=wu(Array.from({length:13},(n,e)=>e%2?"#ffffff":"#b22234"))+'<path fill="#3c3b6e" d="M0 0h13v10.77H0z"/>'+[5,4,5,4].map((n,e)=>Array.from({length:n},(t,i)=>`<circle fill="#fff" r=".62" cx="${1.5+i*2.5+(e%2?1.25:0)}" cy="${1.6+e*2.5}"/>`).join("")).join(""),Su={stl:["United States",bu],ysu:["United States",bu],byo:["Zimbabwe",wu(["#319208","#ffd200","#de2010","#000000","#de2010","#ffd200","#319208"])+`<path fill="#fff" stroke="#000" stroke-width=".7" d="M-1-.7 14 10-1 20.7z"/><polygon fill="#de2010" points="${R_(4.7,10,3.9)}"/><path fill="#ffd200" stroke="#7a5a00" stroke-width=".2" d="M3.2 12.6h3v-.8h-.7l.5-2.2c.2-1-.4-1.7-1.1-1.9l.1-.9-1.2-.3-.8.6.8.2-.2 1.6c-.3 1 0 2.100.5 2.900h-.9z"/>`],leb:["Lebanon",'<path fill="#ed1c24" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 5h30v10H0z"/><path fill="#00a651" d="M15 5.4 17 7.300h-1l2.200 1.700h-1.200l2.600 1.900h-1.500l2.200 1.900h-4.500v1.700h-1.600v-1.700H9.700l2.200-1.900h-1.500L13 9h-1.200L14 7.300h-1z"/>']},yc=(n,e,t,i)=>{let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new ci(s);return r.colorSpace=Ft,r.anisotropy=4,i&&(r.wrapS=r.wrapT=ri),r};function C_(n){let e=!!n.calm,t=document.createElement("div");t.className="d3 is-game is-dash",t.tabIndex=-1,t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","Staff Dash");let i=Object.keys(ns),s=null;try{s=localStorage.getItem("cc27-dash-world")}catch{}ns[s]||(s="stl");let r=ns[s];t.innerHTML=`<canvas class="d3-view" aria-hidden="true"></canvas>
    <div class="d3-top"><button type="button" class="d3-btn d3-exit">Back to the guide</button><button type="button" class="d3-btn d3-sound"></button></div>
    <div class="d3-score" hidden><p class="d3-pts"><b>0</b> points<span></span></p></div>
    <div class="sd-meter" hidden><p></p><div><i></i></div></div>
    <div class="d3-ask" aria-live="polite" hidden><h2></h2><div><p></p><p></p><p></p></div></div>
    <p class="d3-toast" aria-live="polite" hidden></p><p class="d3-hint is-gone"></p>
    <div class="d3-steer" hidden><button type="button" class="d3-btn" data-go="left"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>Left</button><button type="button" class="d3-btn sd-jump" data-go="jump"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 15 8-8 8 8"/></svg>Jump</button><button type="button" class="d3-btn" data-go="right">Right<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button><button type="button" class="d3-btn sd-halt" data-go="stop" aria-pressed="false">Stop</button><button type="button" class="d3-btn sd-slide" data-go="slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 9 8 8 8-8"/></svg>Slide</button></div>
    <div class="sd-pick"><h2 tabindex="-1">Staff Dash</h2><h3 id="sdwho">Choose your runner</h3><div class="sd-who sd-people" role="radiogroup" aria-labelledby="sdwho"></div><h3 id="sdwhere">Choose your world</h3><div class="sd-who sd-where" role="radiogroup" aria-labelledby="sdwhere"></div><p class="sd-line" aria-live="polite"></p><div class="sd-start"><button type="button" class="d3-btn sd-how">How to play</button><button type="button" class="d3-btn sd-go"></button></div></div>
    <div class="sd-help" role="group" aria-labelledby="sdhelph" hidden><h2 id="sdhelph" tabindex="-1">How to play</h2><p class="sd-goal"></p><dl></dl><button type="button" class="d3-btn sd-ready"></button></div>
    <div class="d3-end" role="group" aria-labelledby="sdendh" hidden><h2 id="sdendh" tabindex="-1"></h2><p class="d3-big"><b></b> points</p><p class="d3-best"></p><ul></ul><div class="sd-top" aria-live="polite" hidden></div><button type="button" class="d3-btn d3-again">Run again</button><button type="button" class="d3-btn d3-look">Change runner or world</button></div>`;let a=N=>t.querySelector(N),o=a("canvas"),l;try{l=new ga({canvas:o,antialias:!0,powerPreference:"high-performance"})}catch{return null}document.body.appendChild(t);let u=document.body.style.overflow;document.body.style.overflow="hidden";let c=Math.min(devicePixelRatio||1,1.75);l.shadowMap.enabled=!0,l.shadowMap.type=Yl,l.toneMapping=Xn;let p=new xa;p.background=null,p.fog=new _a(16777215,80,250);let m=new sn(60,1,.2,1600),h=new Ra(16777215,14203024,1.75);p.add(h);let x=new Ca(16773336,2.1);x.castShadow=!0,x.shadow.mapSize.set(1024,1024),Object.assign(x.shadow.camera,{left:-9,right:9,top:16,bottom:-16,near:1,far:60}),x.shadow.bias=-8e-4,x.shadow.normalBias=.03,p.add(x,x.target);let _=null,f={},d=-9,v=70,y=new Ti(new Qt(1,1),new xn({side:Et}),v);y.frustumCulled=!1,y.visible=!e,p.add(y);let g=new _n,A=new rn,M=new Rn,w=new Rn;function R(N){_&&(p.remove(_),vc(_),Object.values(f).flat().forEach(C=>C.dispose())),s=N,r=ns[N];try{localStorage.setItem("cc27-dash-world",N)}catch{}_=_u(N),p.add(_),f={},Object.keys(r.things).forEach(C=>{f[C]=r.things[C].m.map(Se=>Yt(Se()))}),p.background&&p.background.dispose(),p.background=yc(4,512,(C,Se,S)=>{let U=C.createLinearGradient(0,0,0,S);U.addColorStop(0,r.sky[0]),U.addColorStop(.5,r.sky[1]),U.addColorStop(1,r.sky[1]),C.fillStyle=U,C.fillRect(0,0,Se,S)}),p.fog.color.set(r.sky[1]),h.color.set(r.amb[0]),h.groundColor.set(r.amb[1]),h.intensity=r.amb[2],x.color.set(r.sun[0]),x.intensity=r.sun[1],d=r.sun[2],y.material.color.set(r.fall[0]),Mr.forEach((C,Se)=>{D[C]&&(p.remove(D[C]),vc(D[C]));let S=hc(C,r.skins?parseInt(r.skins[Se%r.skins.length].slice(1),16):ru[Se],r.skins?1511951:[1511951,1511951,6965808,2759700][Se]);S.scale.multiplyScalar(xu),S.visible=!1,S.userData.s=S.scale.x,D[C]=S,p.add(S)})}let b=N=>yc(512,200,C=>{C.fillStyle="#0f5c3b",C.fillRect(0,0,512,200),C.strokeStyle="#f5f2ea",C.lineWidth=12,C.strokeRect(12,12,488,176),C.fillStyle="#ffffff",C.textAlign="center",C.textBaseline="middle";let Se=104;do C.font=`800 ${Se}px Montserrat, sans-serif`,Se-=4;while(C.measureText(N).width>440);C.fillText(N,256,106)}),E={},D={};kn.forEach(N=>{let C=hc(N);C.scale.multiplyScalar(xu),C.visible=!1,p.add(C),E[N]=C});let Y={},q=N=>{Y[N]=Y[N]||Yt(w_[N]());let C=new lt(Y[N],$n);return C.castShadow=!0,C},J=new Rt({roughness:.6,map:yc(1024,128*wr.length,N=>wr.forEach((C,Se)=>{N.fillStyle=C[3],N.fillRect(0,Se*128,1024,128),N.fillStyle=C[4],N.fillRect(0,Se*128+6,1024,5),N.fillRect(0,Se*128+117,1024,5),N.textAlign="center",N.textBaseline="middle";let S=C[5]?[C[5],C[0]]:C[0].length>8&&C[0].includes(" ")?[C[0].slice(0,C[0].lastIndexOf(" ")),C[0].slice(C[0].lastIndexOf(" ")+1)]:[C[0]];S.forEach((U,z)=>{let W=S.length>1?52:78;do N.font=`800 ${W}px Montserrat, sans-serif`,W-=3;while(N.measureText(U).width>300);for(let O of[0,256,512,768,1024].filter((L,se)=>se%2))N.fillText(U,O,Se*128+(S.length>1?39+z*50:67))})}))}),oe={},Q=N=>{if(!oe[N]){let[Se,S]=T_(wr[N]),U=S.attributes.uv;for(let z=0;z<U.count;z++)U.setY(z,1-(N+1-U.getY(z))/wr.length);oe[N]=[Yt(Se),S]}let C=new lt(oe[N][0],$n);return C.castShadow=!0,C.add(new lt(oe[N][1],J)),C},pe={};kn.forEach(N=>{let C=q(N);C.visible=!1,p.add(C),pe[N]=C});let j=new It;{let N=new Tn(.3,10,8);N.scale(1,.3,.6);let C=new Rt({color:6270524,roughness:.7}),Se=new Rt({color:10212958,roughness:.7});for(let S=0;S<16;S++){let U=new lt(N,S%2?C:Se),z=S/16*Math.PI*2;U.position.set(Math.cos(z)*1.35,1.1+Math.sin(z*3)*.65,Math.sin(z)*1.35),U.rotation.set(z,z*2,0),j.add(U)}j.visible=!1,p.add(j)}let me=new Ti(new Xt(.05,.05,3),new xn({color:16775146,transparent:!0,opacity:.75}),26);me.visible=!1,me.frustumCulled=!1,p.add(me);let Ae=new mt,de=null;try{de=localStorage.getItem("cc27-dash-who")}catch{}An[de]||(de="bruce");let Oe="pick",Me=null,ie=new It,re=0,De=0,ye=0,k=!1,B=!1;p.add(ie);let $=null,K=!0,F=null,Z="",P=0;try{K=localStorage.getItem("cc27-dash-sound")!=="0"}catch{}let ge=()=>{if(!(!K||k))try{$=$||new(window.AudioContext||window.webkitAudioContext),$.resume(),Z!==s&&(F&&F.stop(),F=hu($,s),Z=s,xe())}catch{}},ee=()=>{F&&F.stop(),F=null,Z=""},xe=()=>{F&&F.level(...Oe==="run"?[.5,.6]:Oe==="end"?[.28,.5]:[.34,.8])},ue=(N,C=.09,Se="triangle",S=.12,U)=>{if(K)try{$=$||new(window.AudioContext||window.webkitAudioContext),$.resume();let z=$.createOscillator(),W=$.createGain(),O=$.currentTime;z.type=Se,z.frequency.setValueAtTime(N,O),U&&z.frequency.exponentialRampToValueAtTime(U,O+C),W.gain.setValueAtTime(S,O),W.gain.exponentialRampToValueAtTime(.001,O+C),z.connect(W).connect($.destination),z.start(O),z.stop(O+C)}catch{}},Ie=(N,C)=>{let Se=a(".d3-toast");Se.hidden=!0,Se.offsetWidth,Se.textContent=N,Se.classList.toggle("is-bad",!!C),Se.hidden=!1,clearTimeout(Ie.t),Ie.t=setTimeout(()=>{Se.hidden=!0},C?700:1300)},be="",I=(N,C,Se,S,U,z=0)=>{let W=Di(N.filter(se=>se[0]!==be))||N[0];be=W[0],F&&K&&F.say(W[1],U,z);let O=new Rn(C,Se,S).project(m),L=document.createElement("p");L.className="sd-say",L.setAttribute("aria-hidden","true"),L.textContent=W[0],L.style.left=is((O.x+1)/2*pt,56,pt-56)+"px",L.style.top=is((1-O.y)/2*gt,gt*.53,gt*.74)+"px",L.style.animationDelay=z+"s",t.appendChild(L),setTimeout(()=>L.remove(),1e3+z*1e3)},T=(N,C)=>{let Se=[...A_,...Mu[s],...Mu[s]],S=Math.floor(en()*6);for(let U=0;U<C;U++)I(Se,N.l*Pt+(U?.8:-.6),2.3-U*.7,-N.s,S+U*3+U,U*.24)};function X(){t.querySelectorAll(".sd-say").forEach(N=>N.remove()),ie.traverse(N=>{N.userData.own&&(N.geometry.dispose(),N.material.map.dispose(),N.material.dispose())}),ie.clear()}function ne(){X();let N=[],C=[],Se=[],S=[],U=(ce,We,Ve=.95)=>{let Ge=q(de);Ge.scale.setScalar(.82),Ge.position.set(ce*Pt,Ve,-We),Ge.visible=!1,ie.add(Ge),N.push({m:Ge,l:ce,s:We,y:Ve,on:1})},z=(ce,We,Ve)=>{let Ge=new lt(Di(f[ce]),$n);Ge.castShadow=Ge.receiveShadow=!0,Ge.position.set(We*Pt,0,-Ve),Ge.visible=!1,ie.add(Ge),C.push({m:Ge,k:ce,l:We,s:Ve,low:!!r.things[ce].low,over:ce==="over",on:1,v:null})},W=(ce,We,Ve=4)=>{for(let Ge=0;Ge<Ve;Ge++)U(ce,We+(Ge-(Ve-1)/2)*1.9)},O=(ce,We)=>{for(let Ve=-1;Ve<=1;Ve++)U(ce,We+Ve*2.1,2.45-Ve*Ve*.55)},L=r.staff?kn.filter(ce=>ce!==de).sort(()=>en()-.5):Mr,se=(r.staff?[.16,.5,.82]:[.14,.47,.74,.88]).map(ce=>Math.round(ce*Ee)),Te=[.32,.65].map(ce=>Math.round(ce*Ee)),we=0;L.forEach((ce,We)=>Se.push({n:ce,o:E[ce]||D[ce],l:Di([-1,1]),s:se[We],on:1,t:0,side:We%2?-1:1,back:1.2+Math.floor(We/2)*2.2})),Se.forEach(ce=>W(ce.l,ce.s-7,3)),r.verses.forEach((ce,We)=>{let Ve=Te[We],Ge=new lt(Yt([...[-1.5,-.5,.5,1.5].map(je=>he(.09,.09,5.2,je*Pt,2.6,0,"#f5f2ea")),V(Pt*3+.4,.16,.16,0,5.2,0,"#f5f2ea")]),$n);Ge.position.z=-Ve,Ge.userData.own=0,ie.add(Ge);let vt=ce[1].map((je,Fe)=>{let st=new lt(new Qt(Pt-.24,.84),new xn({map:b(je),fog:!1}));return st.position.set((Fe-1)*Pt,4.66,-Ve+.05),st.userData.own=1,ie.add(st),st});S.push({s:Ve,v:ce,ms:vt,frame:Ge,on:1})});for(let ce=34;ce<Ee-34;){let We=ce/Ee;if(se.some(st=>Math.abs(st-ce)<15)||Te.some(st=>ce>st-52&&ce<st+14)){ce+=5;continue}let Ve=Di([-1,0,1]),Ge=[-1,0,1].filter(st=>st!==Ve),vt=()=>Di(r.tall),je=()=>Di(r.low),Fe=en();if(Fe<.2)en()<.45?(z("over",we,ce),W(we,ce,3)):(z(je(),we,ce),O(we,ce)),en()<We&&z(vt(),Di([-1,0,1].filter(st=>st!==we)),ce);else if(Fe<.55)Ge.forEach(st=>en()<.55+We*.4&&z(en()<.7?vt():je(),st,ce)),W(Ve,ce),we=Ve;else if(Fe<.75){let st=en()<.45;[-1,0,1].forEach(dt=>z(st?"over":je(),dt,ce)),st?W(Ve,ce,3):O(Ve,ce),we=Ve}else Fe<.9?(z(vt(),Ge[0],ce),z(je(),Ge[1],ce),W(Ve,ce,3),O(Ge[1],ce)):W(Ve,ce,5);ce+=Lt(21,17.5,We)+en()*3}let He=[],Ye=[...Mc[s],...Eu.slice().sort(()=>en()-.5).slice(0,7-Mc[s].length)].sort(()=>en()-.5);Ye.forEach((ce,We)=>{let Ve=50+(Ee-130)*We/Ye.length;for(let Ge=0;Ge<40;Ge++){let vt=Ve+en()*(Ee-130)/Ye.length,je=Di([-1,0,1]);if(C.some(st=>st.l===je&&Math.abs(st.s-vt)<6)||N.some(st=>st.l===je&&Math.abs(st.s-vt)<2.6)||Se.some(st=>Math.abs(st.s-vt)<4)||S.some(st=>Math.abs(st.s-vt)<5))continue;let Fe=Q(wr.indexOf(ce));Fe.position.set(je*Pt,1,-vt),Fe.visible=!1,ie.add(Fe),He.push({m:Fe,l:je,s:vt,n:ce[0],on:1});break}}),Me={drinks:He,sips:0,zip:0,s:0,lane:0,x:0,y:0,vy:0,v:0,t:0,pts:0,food:0,fill:0,pw:0,powers:0,met:0,right:0,bumps:0,joined:0,slow:0,sl:0,duck:0,halt:!1,spin:0,squash:0,items:N,blocks:C,meets:Se,gates:S,done:!1}}let le=N=>{let C=a(".d3-hint");C.textContent=N,C.classList.toggle("is-gone",!N)};function ae(){ne(),Oe="run",De=e?1:0,re=0,kn.forEach(N=>{E[N].visible=N===de,E[N].rotation.set(0,Math.PI,0),pe[N].visible=!1}),Mr.forEach(N=>{D[N].visible=!1}),Me.meets.forEach(N=>{N.o.position.set(N.l*(Pt+.9),0,-N.s),N.o.rotation.set(0,N.l*-.45,0)}),a(".d3-ask").hidden=!0,a(".sd-pick").hidden=a(".d3-end").hidden=!0,a(".d3-steer").hidden=a(".d3-score").hidden=a(".sd-meter").hidden=!1,le("Swipe left or right to switch lanes, up to jump, down to slide."),j.visible=me.visible=!1,nt(),Ne(),ue(520,.12),ge(),xe(),Be(),t.focus({preventScroll:!0})}let ke=()=>{let N=r.clock,C=N[1]+Math.floor(Me.t/Wa*12);return C<60?N[0]+":"+C:N[0]+1+":"+String(C-60).padStart(2,"0")},Ce="",Ne=()=>{let N=Me.pts+ke();if(N===Ce)return;Ce=N,a(".d3-pts b").textContent=Math.round(Me.pts).toLocaleString("en-US");let C=a(".d3-pts span");C.textContent=ke()+" "+r.clock[2],C.classList.toggle("is-late",Me.t>Wa)},nt=()=>{let N=An[de];a(".sd-meter p").textContent=Me.pw>0?N.power:`${N.food} ${Me.fill} of ${Er}`,a(".sd-meter i").style.transform=`scaleX(${Me.pw>0?Me.pw/vu:Me.fill/Er})`,a(".sd-meter").classList.toggle("is-on",Me.pw>0)};function _e(N){if(!(Oe!=="run"||!Me||Me.done)){if(N==="stop"){Me.halt=!Me.halt,Be(),ue(Me.halt?300:520,.1),Me.halt&&Ie("Stopped. The clock is still running");return}if(N==="slide"){if(de==="olivia"&&Me.pw>0)return;Me.y>.02&&(Me.vy=Math.min(Me.vy,-20)),Me.sl=.8,Me.slid||(Me.slid=1,le("")),ue(360,.18,"sine",.1,170);return}if(N==="jump")Me.sl=0,Me.y<=.02&&Me.vy<=0&&!(de==="olivia"&&Me.pw>0)&&(Me.vy=11.8,ue(300,.16,"sine",.12,620));else{let C=is(Me.lane+(N==="left"?-1:1),-1,1);C!==Me.lane&&(Me.lane=C,ue(420,.05))}Me.s>25&&le("")}}let Be=()=>{let N=a(".sd-halt"),C=!!(Me&&Me.halt);N.textContent=C?"Go":"Stop",N.setAttribute("aria-pressed",C)};function qe(N){let C=Me,Se=E[de],S=C.pw>0;C.t+=N,C.slow=Math.max(0,C.slow-N),C.sl=Math.max(0,C.sl-N),C.duck=Lt(C.duck,C.sl>0&&C.y<.4?1:0,1-Math.exp(-N*18));let U=C.halt?0:(C.slow>0?7:Lt(14.5,19,C.s/Ee))*(S?de==="bruce"?1.75:1.12:C.zip>0?1.3:1);if(C.v=Lt(C.v,U,1-Math.exp(-N*(C.halt?9:C.slow>0?12:3.2))),C.s+=C.v*N,C.x=Lt(C.x,C.lane*Pt,1-Math.exp(-N*13)),S&&de==="olivia"){let L=C.pw>.7?2.9:0;C.y=Lt(C.y,L,1-Math.exp(-N*6)),C.vy=0,C.spin+=N*(e?0:5.5)}else(C.y>0||C.vy>0)&&(C.vy-=31*N,C.y=Math.max(0,C.y+C.vy*N),C.y||(C.vy=0,C.squash=1,F&&F.land())),C.spin=Lt(C.spin,0,.2);S&&(C.pw-=N,C.pw<=0&&(C.pw=0,C.slow=0,j.visible=me.visible=!1,de==="olivia"&&(C.y=Math.max(0,C.y)),C.safe=.8),nt()),C.safe=Math.max(0,(C.safe||0)-N);for(let L of C.items){if(!L.on)continue;let se=L.s-C.s;if(L.m.visible=se<95&&se>-4,!L.m.visible)continue;L.m.rotation.y=re*2.4+L.s;let Te=S&&de==="ashleigh"&&se<17,we=S&&de==="olivia";if(Te){let He=1-Math.exp(-N*9);L.m.position.x=Lt(L.m.position.x,C.x,He),L.m.position.z=Lt(L.m.position.z,-C.s,He),L.m.position.y=Lt(L.m.position.y,1,He)}else L.m.position.y=L.y+(we?2.6:0)+(e?0:Math.sin(re*3+L.s)*.07);Math.abs(L.m.position.z+C.s)<1.1&&Math.abs(L.m.position.x-C.x)<1.05&&Math.abs(L.m.position.y-C.y-1)<1.35&&(L.on=0,L.m.visible=!1,C.food++,C.pts+=S?100:50,ue(640+C.fill*40,.08),S||(C.fill++,C.fill>=Er&&(C.fill=0,C.pw=vu,C.powers++,Ie(An[de].power+"!"),ue(440,.35,"sawtooth",.08,1320),j.visible=de==="caleb",me.visible=de==="bruce"&&!e)),nt())}C.zip=Math.max(0,C.zip-N);for(let L of C.drinks){if(!L.on)continue;let se=L.s-C.s;L.m.visible=se<95&&se>-4,L.m.visible&&(L.m.rotation.y=re*1.6+L.s,L.m.position.y=1+(S&&de==="olivia"?2.6:0)+(e?0:Math.sin(re*3+L.s)*.07),Math.abs(se)<1.1&&Math.abs(L.l*Pt-C.x)<1.05&&Math.abs(L.m.position.y-C.y-1)<1.35&&(L.on=0,L.m.visible=!1,C.sips++,C.pts+=100,C.zip=1.6,Ie(L.n+"! Quick boost"),F&&F.sip(),ue(700,.22,"triangle",.12,1250)))}for(let L of C.blocks){let se=L.s-C.s;if(L.v){L.v.y-=22*N,L.m.position.addScaledVector(L.v,N),L.join||(L.m.rotation.x+=N*5,L.m.rotation.z+=N*L.v.x*.6),L.m.visible=L.m.position.y>-4;continue}if(L.join){let Te=1-Math.exp(-N*4);L.m.position.x=Lt(L.m.position.x,C.x+L.dx,Te),L.m.position.z=Lt(L.m.position.z,-C.s+L.dz,Te),L.m.position.y=Math.abs(Math.sin(re*9+L.s))*.22,L.m.visible=!0,S||(L.join=0,L.on=0,L.v=new Rn(0,0,0),L.m.position.y=0,L.m.visible=!1);continue}if(L.hit>0&&(L.hit=Math.max(0,L.hit-N*1.6),L.m.rotation.z=Math.sin(L.hit*16)*.16*L.hit,L.m.position.x=Lt(L.m.position.x,L.l*Pt+(L.l*Pt>=C.x?1:-1)*.8,1-Math.exp(-N*7))),L.m.visible=se<170&&se>-6,L.over&&!C.slid&&L.on===1&&se<38&&se>0&&L.l===C.lane&&le("Swipe down to slide under it."),!(!L.on||Math.abs(se)>.95||Math.abs(L.l*Pt-C.x)>1.45)){if(S&&de==="ashleigh"&&L.k==="crowd"){L.on=0,L.join=1,L.m.castShadow=!1,L.dx=(C.joined%2?1:-1)*1.2,L.dz=1.7+C.joined%3*1.3,C.joined++,C.pts+=150,ue(780,.12),Ie("They\u2019re coming with you");continue}if(S&&de!=="olivia"){L.on=0,L.v=new Rn((L.l*Pt-C.x)*3+(en()-.5)*12,9+en()*4,-C.v*1.3),C.pts+=100,ue(150,.16,"square",.08,60),L.k==="crowd"&&T(L,1);continue}if(L.over&&C.sl>0&&C.y<.4||C.y>(L.low?.75:2.35)){L.on===1&&(L.on=2,C.pts+=25);continue}C.safe>0||C.slow>0||(L.on=0,L.v=new Rn((en()-.5)*5,5,-5),L.k==="crowd"?(L.v=null,L.hit=1,T(L,2)):I([["Oof!","oof"],["Ow!","ow"],["Ouch!","ouch"]],C.x,2.3,-C.s,{bruce:0,olivia:1,caleb:2,ashleigh:3}[de]),C.slow=.75,C.t+=2,C.bumps++,F&&F.crash(),C.safe=1.3,C.v=3,Ie(L.k==="crowd"?"Sorry! Lost time":"Lost time",1),ue(130,.25,"square",.1,55),navigator.vibrate&&navigator.vibrate(60))}}for(let L of C.meets){let se=L.o,Te=L.s-C.s;if(L.run){L.run+=N;let we=1-Math.exp(-N*3);se.position.x=Lt(se.position.x,L.side*(Pt*1.5+.85),we),se.position.z=-C.s+Math.min(L.back,L.run*4-1),se.rotation.y=Lt(se.rotation.y,Math.PI,we),se.pose(re+L.back,{run:1});continue}se.visible=Te<130&&Te>-8,se.visible&&(se.pose(re,{wave:1}),L.on&&Math.abs(Te)<1.2&&(L.on=0,C.lane===L.l&&(C.met++,C.pts+=250,Ie(r.friend(An[L.n]&&An[L.n].name)),ue(880,.2,"triangle",.14,1320),F&&F.cheer(),r.staff?L.t=1:L.run=.01)),se.position.y=L.t>0?Math.abs(Math.sin((L.t-=N)*6))*.5:0)}for(let L of C.gates){let se=L.s-C.s,Te=se<170&&se>-5;if(L.frame.visible=Te,L.ms.forEach(we=>{we.visible=Te}),!L.on){L.ask&&se<-16&&(L.ask=0,a(".d3-ask").hidden=!0);continue}if(se<78&&!L.ask){L.ask=1;let we=a(".d3-ask");we.classList.remove("is-no"),we.querySelector("h2").textContent=L.v[0],we.querySelectorAll("p").forEach((He,Ye)=>{He.textContent=L.v[1][Ye],He.className=""}),we.hidden=!1,ue(520,.15)}if(L.ask&&a(".d3-ask").querySelectorAll("p").forEach((we,He)=>we.classList.toggle("is-on",He===C.lane+1)),se<0){L.on=0;let we=C.lane+1===L.v[2],He=a(".d3-ask");He.querySelector("h2").textContent=L.v[0].replace("___",L.v[1][L.v[2]])+(/[.?!\u201d]$/.test(L.v[0])?" ":". ")+L.v[3],He.querySelectorAll("p").forEach((Ye,ce)=>{Ye.className=ce===L.v[2]?"is-ok":"is-off"}),He.classList.toggle("is-no",!we),we?(C.right++,C.pts+=500,Ie("Yes! +500"),ue(784,.3,"triangle",.14,1568)):ue(220,.25)}}Se.position.set(C.x,C.y,-C.s);let z=C.y>.05;Se.rotation.y=Math.PI-(C.lane*Pt-C.x)*.22+C.spin,Se.rotation.z=(C.lane*Pt-C.x)*-.07,C.ph=(C.ph||0)+N*is(C.v/16,.6,1.35),Se.pose(C.ph,{run:is(C.v/7,0,1)}),C.squash=Math.max(0,C.squash-N*6);let W=1+C.squash*.1,O=Se.userData.s;if(Se.scale.set(O*W*(1+C.duck*.1),O*(1-C.squash*.14)*(1-C.duck*.46),O*W*(1+C.duck*.1)),C.slow>0?Se.rotation.x=Math.sin(C.slow*12)*.12:Se.rotation.x=(z?.06:0)+C.duck*.34,j.visible&&(j.position.set(C.x,C.y,-C.s),j.rotation.y=re*(e?1:5)),me.visible){for(let L=0;L<26;L++){let se=L*2.4,Te=2+L%5*.5;Ae.makeTranslation(C.x*.7+Math.cos(se)*Te,1.8+Math.sin(se)*Te*.8,-C.s+5-((L*3.7+re*-60)%28+28)%28),me.setMatrixAt(L,Ae)}me.instanceMatrix.needsUpdate=!0}C.s>45&&!C.blocks.some(L=>L.over&&!C.slid&&L.on===1&&L.l===C.lane&&L.s>C.s&&L.s-C.s<38)&&le(""),Ne(),C.s>=Ee&&Ze()}function Ze(){let N=Me;N.done=!0,Oe="end",xe(),F&&(F.cheer(!0),F.bells()),ye=0;let C=Math.max(0,Math.round(Wa-N.t)),Se=N.t>Wa,S=C*30;N.pts=Math.round(N.pts+S),j.visible=me.visible=!1,N.blocks.forEach(L=>{L.m.visible=!1}),N.items.forEach(L=>{L.m.visible=!1}),a(".d3-ask").hidden=!0,N.gates.forEach(L=>{L.frame.visible=!1,L.ms.forEach(se=>{se.visible=!1})}),N.meets.forEach((L,se)=>{r.staff||(L.o.visible=!!L.run,L.o.rotation.set(0,0,0),L.o.position.set([-2,2,-.7,.7][se],1.25,-Ee-4.6))});let U=kn.filter(L=>L!==de);U.splice(1,0,de),U.forEach((L,se)=>{let Te=E[L];Te.visible=!0,Te.scale.setScalar(Te.userData.s),Te.rotation.set(0,(1.5-se)*.12,0),Te.position.set((se-1.5)*1.22,0,-Ee-2.4-(se%3?0:.35))}),a(".d3-steer").hidden=a(".d3-score").hidden=a(".sd-meter").hidden=!0,le("");let z=0,W="cc27-dash-best-"+de+"-"+s;try{z=+localStorage.getItem(W)||0,N.pts>z&&localStorage.setItem(W,N.pts)}catch{}n.scores&&n.scores.ran(),ze(),a("#sdendh").textContent=Se?r.late:r.made,a(".d3-big b").textContent=N.pts.toLocaleString("en-US"),a(".d3-best").textContent=N.pts>z?z?`Your best yet here as ${An[de].name}.`:`That\u2019s the score to beat here as ${An[de].name}.`:`Your best here as ${An[de].name} is ${z.toLocaleString("en-US")}.`;let O=An[de];a(".d3-end ul").innerHTML=[["Got there at",ke()+" "+r.clock[2]],[r.friends,N.met+" of "+N.meets.length],["Verses",N.right+" of 2"],[O.food,N.food],["Drinks",N.sips+" of "+N.drinks.length],["Bumps",N.bumps]].map(L=>`<li>${L[0]}<b>${L[1]}</b></li>`).join(""),ue(523,.2),setTimeout(()=>!k&&ue(784,.35),180),setTimeout(()=>{k||Oe!=="end"||(a(".d3-end").hidden=!1,a("#sdendh").focus({preventScroll:!0}))},e?200:900)}function ze(){let N=n.scores,C=a(".sd-top");if(!N||!N.on()){C.hidden=!0;return}let Se=N.top(),S=Se.findIndex(O=>O.me),U=(O,L)=>{let se=document.createElement("li"),Te=document.createElement("span"),we=document.createElement("b");return Te.textContent=L+1+". "+O.name,we.textContent=O.score.toLocaleString("en-US"),O.me&&(se.className="is-me"),se.append(Te,we),se};C.textContent="";let z=document.createElement("h3"),W=document.createElement("ol");if(z.textContent=Se.length?"Best runs from everyone":"No shared scores yet",Se.slice(0,3).forEach((O,L)=>W.append(U(O,L))),S>2&&W.append(U(Se[S],S)),C.append(z,W),!N.me()){let O=document.createElement("p");O.textContent="To get on this list, sign in at the Games Hub in the guide.",C.append(O)}C.hidden=!1,a(".d3-end").classList.add("has-top")}let at=(N,C,Se)=>t.querySelectorAll(N+" button").forEach(S=>{let U=S.dataset.v===C;S.setAttribute("aria-checked",U),S.tabIndex=U?0:-1,U&&Se&&S.focus()}),Je=!1;try{Je=localStorage.getItem("cc27-dash-told")==="1"}catch{}let ht=N=>{let C=An[de],Se=matchMedia("(pointer: fine)").matches;a(".sd-goal").textContent=`${r.goal} You have about a minute.`,a(".sd-help dl").innerHTML=[["Move",Se?"Left and right arrow keys":"Swipe left or right"],["Jump",Se?"Up arrow, over low things":"Swipe up, over low things"],["Slide",Se?"Down arrow, under bars":"Swipe down, under bars"],["Stop","Tap Stop. The clock keeps going"],["Grab",`${Er} ${C.many} for ${C.power}. Drinks give a quick boost`],["Meet","Run into anyone who waves at you"],["Verses","Run under the sign with the missing words"],["Avoid","Groups, carts and boxes. Each bump costs 2 seconds"],["Win","Beat the clock with the most points"]].map(S=>`<div><dt>${S[0]}</dt><dd>${S[1]}</dd></div>`).join(""),a(".sd-ready").textContent=N?"Start running":"Got it",ht.run=N,ht.h=a(".sd-pick").offsetHeight,a(".sd-pick").hidden=!0,a(".sd-help").hidden=!1,a(".sd-help").scrollTop=0,a("#sdhelph").focus({preventScroll:!0})},G=()=>{Je=!0;try{localStorage.setItem("cc27-dash-told","1")}catch{}a(".sd-help").hidden=!0,ht.run?ae():(a(".sd-pick").hidden=!1,a(".sd-how").focus({preventScroll:!0}))},Pe=()=>{let N=An[de];a(".sd-line").innerHTML=`${r.goal} <b>${N.fav} ${N.name}\u2019s favorite food.</b> Grab ${Er} for ${N.power}.`,a(".sd-go").textContent=`Run as ${N.name}`};function te(N,C){de=N;try{localStorage.setItem("cc27-dash-who",N)}catch{}at(".sd-people",N,C),Pe(),kn.forEach(Se=>{E[Se].visible=pe[Se].visible=Se===N}),re=0}function fe(N,C){(N!==s||!_)&&R(N),at(".sd-where",N,C),Pe(),re=0}function Ue(){Oe="pick",xe(),X(),Me=null,Mr.forEach(N=>{D[N]&&(D[N].visible=!1)}),me.visible=j.visible=!1,kn.forEach(N=>{let C=E[N];C.scale.setScalar(C.userData.s),C.position.set(0,0,-6),C.rotation.set(0,0,0)}),a(".d3-end").hidden=a(".d3-steer").hidden=a(".d3-score").hidden=a(".sd-meter").hidden=!0,a(".sd-pick").hidden=!1,le(""),fe(s),te(de)}kn.forEach(N=>{E[N].userData.s=E[N].scale.x;let C=document.createElement("button");C.type="button",C.className="d3-btn",C.dataset.v=N,C.setAttribute("role","radio"),C.textContent=An[N].name,a(".sd-people").appendChild(C)}),i.forEach(N=>{let C=document.createElement("button");C.type="button",C.className="d3-btn",C.dataset.v=N,C.setAttribute("role","radio"),C.innerHTML=`<svg viewBox="0 0 30 20" width="30" height="20" role="img" aria-label="${Su[N][0]}">${Su[N][1]}</svg><span>${ns[N].name}</span>`,a(".sd-where").appendChild(C)});let Re=new Rn,Qe=new Rn,pt=1,gt=1,ft=new Rn,Dt=()=>gt>pt;function fn(){pt=t.clientWidth,gt=t.clientHeight,l.setPixelRatio(c),l.setSize(pt,gt,!1),m.aspect=pt/gt,m.fov=Dt()?62:48,m.updateProjectionMatrix()}function Gs(N){re+=N;let C=0;if(Oe==="pick"){let S=E[de];S.pose(re,{wave:re<2.2?Math.min(1,re*4)*Math.min(1,(2.2-re)*4):0}),S.rotation.y=e?.6:Math.sin(re*.8)*.8;let U=pe[de];U.position.set(-1.05,1.55+(e?0:Math.sin(re*2)*.08),-5.6),U.rotation.y=e?.4:re*1.2,U.scale.setScalar(.85);let z=(a(".sd-pick").offsetHeight||ht.h||0)/gt;Dt()?(m.position.set(0,1.75,-.9+z*1.2),Re.set(0,1.35,-6),C=z/2-.04):(m.position.set(0,1.7,-.9),Re.set(0,1.2,-6),C=0)}if(Oe==="run"&&(qe(N),Oe==="run")){De=Math.min(1,De+N/1.5);let S=De*De*(3-2*De),U=(1-S)*Math.PI,z=Lt(4.6,Dt()?7.4:7,S);Qe.set(Me.x*.62*S+Math.sin(U)*z,Lt(1.8,4.7,S)+Me.y*.25,-Me.s+Math.cos(U)*z),ft.set(Me.x*.68,Lt(1.4,1.55,S)+Me.y*.25,-Me.s-6*S),m.position.copy(Qe),Re.copy(ft),Me.slow>.4&&!e&&(m.position.x+=Math.sin(re*60)*.06),m.fov=Lt(m.fov,(Dt()?62:48)+(Me.pw>0&&de==="bruce"&&!e?12:0),.08),m.updateProjectionMatrix()}if(Oe==="end"){ye+=N;let S=e?1:is(ye/1.1,0,1),U=S*S*(3-2*S);kn.forEach((W,O)=>{E[W].pose(re+O*.4,{wave:1}),E[W].position.y=W===de&&!e?Math.abs(Math.sin(re*5))*.35:0}),m.position.set(0,Lt(4.6,1.9,U),-Ee+Lt(9,Dt()?6.4:5.4,U)),Re.set(0,1.5,-Ee-2.4);let z=a(".d3-end");C=Dt()?.3*U:0,Dt()||(Re.x=m.position.x=1.6*U),m.fov=Dt()?62:48,m.updateProjectionMatrix()}m.lookAt(Re),C?m.setViewOffset(pt,gt,0,C*gt,pt,gt):m.clearViewOffset();let Se=Oe==="run"?-Me.s:Oe==="end"?-Ee-2:-6;if(x.target.position.set(0,0,Se-5),x.position.set(d,20,Se+9),_.userData.water&&!e&&(_.userData.water.material.map.offset.y=re*.012),F&&(F.pump(),Oe==="run"&&N&&Me.y<.05&&!Me.halt)){let S=Math.floor(Me.s/2.6);S!==P&&(P=S,F.step(S%2))}if(_.userData.anim.forEach(S=>S(e?0:re,m.position.z)),_.children.forEach(S=>{let U=S.userData.z;U&&(S.visible=U[1]>m.position.z-262&&U[0]<m.position.z+12)}),y.visible){let S=r.fall[1];for(let U=0;U<v;U++){let z=U*7.31%9,W=U*5.77%22-11,O=m.position.z-4-((U*3.9-m.position.z)%46+46)%46,L=9-(z+re*(.9+U%5*.16))%9;A.set(re*1.3+U,U,re+U*2),Ae.compose(w.set(W+Math.sin(re+U)*.5,L,O),g.setFromEuler(A),M.setScalar(S*(1+U%3*.4))),y.setMatrixAt(U,Ae)}y.instanceMatrix.needsUpdate=!0}l.render(p,m)}let ss=0,Mn=0,fi=0,Ws=N=>{if(ss=requestAnimationFrame(Ws),B){Mn=N;return}let C=(N-Mn)/1e3;Mn=N,C>.034&&C<.3&&Oe==="run"&&c>.8?++fi>40&&(fi=0,c=Math.max(.8,c*.8),fn()):fi&&(fi-=.5),Gs(is(C,0,.05))},Xs=[],yt=(N,C,Se,S)=>{N.addEventListener(C,Se,S),Xs.push(()=>N.removeEventListener(C,Se,S))};function rs(){k||(k=!0,cancelAnimationFrame(ss),clearTimeout(Ie.t),Xs.forEach(N=>N()),ee(),$&&$.close(),p.traverse(N=>{N.geometry&&N.geometry.dispose(),[].concat(N.material||[]).forEach(C=>{C.map&&C.map.dispose(),C.dispose()})}),p.background&&p.background.dispose(),Object.values(f).flat().concat(Object.values(Y),Object.values(oe).flat()).forEach(N=>N.dispose()),l.dispose(),l.forceContextLoss(),t.remove(),document.body.style.overflow=u,n.onClose&&n.onClose())}yt(window,"resize",fn),yt(document,"cc27board",()=>Oe==="end"&&ze()),yt(a(".d3-exit"),"click",()=>n.back?n.back():rs()),yt(a(".sd-go"),"click",()=>Je?ae():ht(!0)),yt(a(".sd-how"),"click",()=>ht(!1)),yt(a(".sd-ready"),"click",G),yt(a(".d3-again"),"click",ae),yt(a(".d3-look"),"click",()=>{Ue(),a(".sd-people [aria-checked=true]").focus({preventScroll:!0})}),[[".sd-people",kn,te,()=>de],[".sd-where",i,fe,()=>s]].forEach(([N,C,Se,S])=>{yt(a(N),"click",U=>{let z=U.target.closest("button");z&&(Se(z.dataset.v),ue(560,.08))}),yt(a(N),"keydown",U=>{let z={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[U.key];z&&(U.preventDefault(),U.stopPropagation(),Se(C[(C.indexOf(S())+z+C.length)%C.length],!0))})}),t.querySelectorAll("[data-go]").forEach(N=>{yt(N,"pointerdown",C=>{C.preventDefault(),_e(N.dataset.go)}),yt(N,"click",C=>{C.detail||_e(N.dataset.go)})});let Cn=null;yt(o,"pointerdown",N=>{Cn={x:N.clientX,y:N.clientY}}),yt(o,"pointermove",N=>{if(!Cn)return;let C=N.clientX-Cn.x,Se=N.clientY-Cn.y;Math.max(Math.abs(C),Math.abs(Se))<26||(Math.abs(C)>Math.abs(Se)?_e(C<0?"left":"right"):_e(Se<0?"jump":"slide"),Cn=null)}),yt(window,"pointerup",()=>{Cn=null}),yt(t,"keydown",N=>{let C={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right",ArrowUp:"jump",w:"jump"," ":"jump",ArrowDown:"slide",s:"slide",x:"stop",Enter:"stop"}[N.key];if(N.key==="Escape")return N.preventDefault(),n.back?n.back():rs();if(C&&Oe==="run"&&!((N.key===" "||N.key==="Enter")&&N.target.closest("button"))&&(N.preventDefault(),N.repeat||_e(C)),N.key==="Tab"){let Se=[...t.querySelectorAll("button")].filter(U=>U.offsetParent&&U.tabIndex>=0),S=Se.indexOf(document.activeElement);(N.shiftKey?S<=0:S===Se.length-1)&&(N.preventDefault(),Se[N.shiftKey?Se.length-1:0].focus())}}),yt(document,"visibilitychange",()=>{B=document.hidden,$&&(document.hidden?$.suspend():K&&$.resume())});let as=a(".d3-sound"),qs=()=>{as.textContent=K?"Sound on":"Sound off",as.setAttribute("aria-pressed",K)};return qs(),yt(as,"click",()=>{K=!K;try{localStorage.setItem("cc27-dash-sound",K?1:0)}catch{}qs(),K?ge():ee(),ue(660,.15)}),yt(t,"pointerdown",N=>{N.target.closest(".d3-sound")||ge()}),yt(t,"click",N=>{N.target.closest(".d3-sound")||ge()}),yt(t,"keydown",ge),fn(),Ue(),a(".sd-pick h2").focus({preventScroll:!0}),ss=requestAnimationFrame(N=>{Mn=N,Ws(N)}),{close:rs,isReading:()=>!1,closePanel(){},get g(){return Me},get mode(){return Oe},get place(){return _},turn:()=>E[de].rotation.y,go:_e,info:l.info,hold(N){B=N},tick(N,C=1/60,Se){for(let S=0;S<N&&Oe==="run"&&!(Se&&Se(Me,_e)===!0);S++)re+=C,qe(C);De=1,Gs(0)}}}return Pu(I_);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
